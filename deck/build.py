#!/usr/bin/env python3
"""Build the interactive deck into single, self-contained HTML files.

Usage:
    python deck/build.py              # every built week + the combined deck
    python deck/build.py --week 9     # only week-09.html (and deck.html)

A week counts as built when deck/src/weeks/week-NN/slides.html exists. The
check questions and term list are parsed from that week's storyboard in
docs/html-slide-spec/week-NN.md, so the storyboard stays the single source.
Lesson order follows slides.html. An optional data.json joins the week's payload.
Only the Python standard library is used.
"""

from __future__ import annotations

import argparse
import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path

DECK = Path(__file__).resolve().parent
REPO = DECK.parent
SRC = DECK / "src"
SPEC = REPO / "docs" / "html-slide-spec"

CSS_FILES = ["shell/shell.css"]
JS_FILES = ["shell/core.js", "shell/figures.js", "shell/shell.js", "shell/checks.js"]
LETTERS = "ABCD"
DEFAULT_CONTENT = 12
CHECKS_PER_WEEK = 7

CHECK_HEAD = re.compile(
    r"^### (w\d\d-q\d\d) · Answer ([A-D]) · Revisit (w\d\d-c\d\d)(?:, (w\d\d-c\d\d))?[ \t]*$", re.M
)
SLOT = re.compile(r"/\*\{\{(\w+)\}\}\*/|<!--\{\{(\w+)\}\}-->|\{\{(\w+)\}\}")


def inline_md(text: str) -> str:
    """Escape a table cell, then apply **bold** and `code`."""
    out = html.escape(text.strip(), quote=False)
    out = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", out)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", out)


def _section(md: str, heading_prefix: str) -> str:
    start = md.find("\n" + heading_prefix)
    if start < 0:
        return ""
    end = md.find("\n## ", start + 1)
    return md[start : end if end >= 0 else len(md)]


def _table_rows(block: str) -> list[list[str]]:
    rows = []
    for line in block.splitlines():
        line = line.strip()
        if not line.startswith("|") or re.fullmatch(r"\|[\s\-:|]+\|", line):
            continue
        rows.append([cell.strip() for cell in line.strip("|").split("|")])
    return rows[1:]  # drop the header row


def parse_checks(md: str) -> list[dict]:
    """Parse the four-choice check blocks of a storyboard."""
    section = _section(md, "## Conceptual exercises")
    heads = list(CHECK_HEAD.finditer(section))
    checks = []
    for i, head in enumerate(heads):
        qid, answer, revisit, related = head.groups()
        block = section[head.end() : heads[i + 1].start() if i + 1 < len(heads) else len(section)]
        rows = _table_rows(block)
        labels = [r[0] for r in rows]
        expected = ["Prompt", *LETTERS, f"Why {answer}"]
        expected += [f"If {x}" for x in LETTERS if x != answer]
        if labels != expected or any(len(r) != 3 for r in rows):
            raise ValueError(f"{qid}: expected rows {expected}, found {labels}")
        by = {r[0]: r for r in rows}
        check = {"id": qid, "answer": answer, "revisit": revisit}
        if related:
            check["related"] = related
        for col, lang in ((1, "th"), (2, "en")):
            check[lang] = {
                "prompt": inline_md(by["Prompt"][col]),
                "choices": {x: inline_md(by[x][col]) for x in LETTERS},
                "why": inline_md(by[f"Why {answer}"][col]),
                "feedback": {
                    x: inline_md(by[f"If {x}"][col]) for x in LETTERS if x != answer
                },
            }
        checks.append(check)
    return checks


def parse_terms(md: str) -> list[dict]:
    """Parse the English–Thai term table of a storyboard."""
    rows = _table_rows(_section(md, "## Terms"))
    keys = ("en", "heard", "th", "explain", "slide")
    return [dict(zip(keys, (inline_md(c) for c in row))) for row in rows if len(row) == 5]


def week_payload(week: int, title: str, md: str, content_ids: list[str] | None = None) -> dict:
    """A built week's data, refusing storyboards that are not ready to ship."""
    checks = parse_checks(md)
    if len(checks) != CHECKS_PER_WEEK:
        raise ValueError(
            f"week {week}: expected {CHECKS_PER_WEEK} four-choice checks, found {len(checks)}. "
            "Convert the storyboard's checks to the question format first."
        )
    if content_ids is None:
        content_ids = [f"w{week:02d}-c{i:02d}" for i in range(1, DEFAULT_CONTENT + 1)]
    content = set(content_ids)
    for i, c in enumerate(checks, 1):
        expected = f"w{week:02d}-q{i:02d}"
        if c["id"] != expected:
            raise ValueError(f"expected check {expected}, found {c['id']}")
        for target in (c["revisit"], c.get("related")):
            if target is not None and target not in content:
                raise ValueError(f"{c['id']}: revisit {target} is not a week {week} content slide")
    terms = parse_terms(md)
    for term in terms:
        if term["slide"] not in content:
            raise ValueError(f"term {term['en']}: {term['slide']} is not a week {week} content slide")
    return {"title": title, "checks": checks, "terms": terms}


class _SlideSections(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sections = []
        self.depth = 0

    def handle_starttag(self, tag, attrs):
        if tag == "section":
            section = dict(attrs)
            if self.depth == 0 or "data-kind" in section:
                self.sections.append((self.depth, section))
            self.depth += 1

    def handle_endtag(self, tag):
        if tag == "section" and self.depth:
            self.depth -= 1


def _content_ids(week: int, slides: str) -> list[str]:
    parser = _SlideSections()
    parser.feed(slides)
    parser.close()
    prefix = f"w{week:02d}-"
    content_route = re.compile(prefix + r"c(0[1-9]|[1-9][0-9])")
    required = {prefix + "title", prefix + "summary"}
    seen = set()
    lessons = []
    for depth, section in parser.sections:
        kind = section.get("data-kind")
        route = section.get("id") or ""
        if depth:
            raise ValueError(f"week {week}: slide {route!r} must be a top-level section")
        if route in seen:
            raise ValueError(f"week {week}: duplicate slide route {route!r}")
        if kind == "content" and content_route.fullmatch(route):
            lessons.append(route)
        elif kind not in ("title", "summary") or route != prefix + kind:
            raise ValueError(f"week {week}: invalid slide route {route!r} for kind {kind!r}")
        seen.add(route)
    missing = required - seen
    if missing:
        raise ValueError(f"week {week}: missing slide routes {', '.join(sorted(missing))}")
    if not lessons:
        raise ValueError(f"week {week}: expected at least one content slide")
    return lessons


def embed_json(obj) -> str:
    """JSON that is safe inside a <script> element."""
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def load_course() -> list[dict]:
    return json.loads((SRC / "course.json").read_text(encoding="utf-8"))


def week_dir(week: int) -> Path:
    return SRC / "weeks" / f"week-{week:02d}"


def is_built(week: int) -> bool:
    return (week_dir(week) / "slides.html").exists()


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8") if path.exists() else ""


def _check_sections(week: int) -> str:
    return "\n".join(
        f'<section class="slide slide-check" id="w{week:02d}-q{i:02d}" data-kind="check" '
        f'data-week="{week}" aria-labelledby="w{week:02d}-q{i:02d}-h"></section>'
        for i in range(1, CHECKS_PER_WEEK + 1)
    )


def render(weeks: list[int], course: list[dict]) -> str:
    slides = {w: (week_dir(w) / "slides.html").read_text(encoding="utf-8") for w in weeks}
    content = {w: _content_ids(w, source) for w, source in slides.items()}
    chapters = {c["week"]: c for c in course}
    payloads = {}
    for w in weeks:
        md = (SPEC / f"week-{w:02d}.md").read_text(encoding="utf-8")
        payload = week_payload(w, chapters[w]["title"], md, content[w])
        dataset = week_dir(w) / "data.json"
        if dataset.exists():
            payload["dataset"] = json.loads(dataset.read_text(encoding="utf-8"))
        payloads[str(w)] = payload
    data = {
        "course": [
            {**c, "built": True, "contentIds": content[w]} if w in content else {**c, "built": False}
            for w, c in chapters.items()
        ],
        "weeks": payloads,
    }
    if len(weeks) == 1:
        title = f"Week {weeks[0]} · {data['weeks'][str(weeks[0])]['title']} · 2100201 Intro to AI"
    else:
        title = "2100201 Introduction to AI · Final review deck"
    slots = {
        "TITLE": html.escape(title),
        "CSS": "\n".join(_read(SRC / f) for f in CSS_FILES),
        "SLIDES": "\n".join(source + "\n" + _check_sections(w) for w, source in slides.items()),
        "DATA": embed_json(data),
        "JS": "\n".join(
            [_read(SRC / f) for f in JS_FILES] + [_read(week_dir(w) / "widgets.js") for w in weeks]
        ),
    }
    template = (SRC / "template.html").read_text(encoding="utf-8")
    return SLOT.sub(lambda m: slots[m.group(1) or m.group(2) or m.group(3)], template)


def build(weeks: list[int] | None, out_dir: Path) -> list[Path]:
    course = load_course()
    built = [c["week"] for c in course if is_built(c["week"])]
    selected = built if weeks is None else [w for w in weeks if w in built]
    missing = sorted(set(weeks or []) - set(built))
    if missing:
        raise SystemExit(f"Not built yet (no slides.html): weeks {missing}")
    out_dir.mkdir(parents=True, exist_ok=True)
    written = []
    for w in selected:
        path = out_dir / f"week-{w:02d}.html"
        path.write_text(render([w], course), encoding="utf-8", newline="\n")
        written.append(path)
    deck = out_dir / "deck.html"
    deck.write_text(render(built, course), encoding="utf-8", newline="\n")
    written.append(deck)
    return written


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--week", type=int, action="append", help="build only this week")
    parser.add_argument("--out", type=Path, default=DECK / "dist", help="output folder")
    args = parser.parse_args()
    for path in build(args.week, args.out):
        print(f"wrote {path.relative_to(REPO) if path.is_relative_to(REPO) else path}")


if __name__ == "__main__":
    main()
