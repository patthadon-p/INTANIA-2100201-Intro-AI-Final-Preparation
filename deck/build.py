#!/usr/bin/env python3
"""Build the interactive deck into single, self-contained HTML files.

Usage:
    python deck/build.py              # every built week + the combined deck
    python deck/build.py --week 9     # only week-09.html (and deck.html)
    python deck/build.py --mock 1     # only mock-01.html (and deck.html)

A week counts as built when deck/src/weeks/week-NN/slides.html exists. The
check questions and term list are parsed from that week's storyboard in
docs/html-slide-spec/week-NN.md, so the storyboard stays the single source.
Lesson order follows slides.html. An optional data.json joins the week's payload.
A mock exam counts as built when docs/html-slide-spec/mock-NN.md exists; its 50
questions use the weekly check format and must follow the paper's 20/30 split.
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
JS_FILES = ["shell/core.js", "shell/figures.js", "shell/shell.js", "shell/checks.js", "shell/mock.js"]
LETTERS = "ABCD"
DEFAULT_CONTENT = 12
CHECKS_PER_WEEK = 7

CHECK_HEAD = re.compile(
    r"^### (w\d\d-q\d\d) · Answer ([A-D]) · Revisit (w\d\d-c\d\d)(?:, (w\d\d-c\d\d))?[ \t]*$", re.M
)
MOCK_HEAD = re.compile(
    r"^### (m\d-q\d\d) · Answer ([A-D]) · Revisit (w\d\d-c\d\d)(?:, (w\d\d-c\d\d))?[ \t]*$", re.M
)
# The final's split (README, "Exam setup"): the Weeks 11–12 lecturer sets 20 of
# the 50 questions (W12 T 624–630, P 75); the other lecturers set the other 30.
MOCK_QUESTIONS = 50
MOCK_PARTS = (("Weeks 11–12 lecturer", (11, 12), 20), ("Other lecturers", (8, 9, 10, 13), 30))
ANSWER_SPREAD = (10, 15)
HEADLINE = re.compile(r'<h2 class="headline" id="(w\d\d-c\d\d)-h"[^>]*>(.*?)</h2>', re.S)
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


def parse_checks(md: str, section_heading: str = "## Conceptual exercises", head=CHECK_HEAD) -> list[dict]:
    """Parse the four-choice check blocks of a storyboard (or of a mock exam)."""
    section = _section(md, section_heading)
    heads = list(head.finditer(section))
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


def _plain(fragment: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", fragment))).strip()


def lesson_index(weeks: list[int]) -> dict[str, dict]:
    """Every built lesson: its week, teaching position and headline text."""
    index = {}
    for w in weeks:
        slides = (week_dir(w) / "slides.html").read_text(encoding="utf-8")
        ids = _content_ids(w, slides)
        heads = {route: _plain(text) for route, text in HEADLINE.findall(slides)}
        for i, route in enumerate(ids, 1):
            index[route] = {"week": w, "index": i, "total": len(ids), "headline": heads.get(route, route)}
    return index


def _mock_field(md: str, name: str, pattern: str) -> str | None:
    m = re.search(rf"^\*\*{name}:\*\* {pattern}[ \t]*$", md, re.M)
    return m.group(1) if m else None


def mock_payload(set_no: int, md: str, lessons: dict[str, dict]) -> dict:
    """A mock exam's data, refusing files that break the paper's split or format."""
    mid = f"m{set_no}"

    def fail(message: str):
        raise ValueError(f"{mid}: {message}")

    title = re.search(r"^# (.+?)[ \t]*$", md, re.M)
    if not title:
        fail("missing the '# Mock exam N' title")
    status = _mock_field(md, "Status", r"(placeholder|ready)")
    if status is None:
        fail("expected a '**Status:** placeholder' or '**Status:** ready' line")
    minutes = _mock_field(md, "Time", r"(\d+) minutes")
    if minutes is None:
        fail("expected a '**Time:** N minutes' line")
    blueprint = []
    for row in _table_rows(_section(md, "## Blueprint")):
        if len(row) != 4 or not row[0].isdigit() or not row[3].isdigit():
            fail(f"malformed blueprint row {row}")
        blueprint.append({"week": int(row[0]), "topic": row[1], "part": row[2], "questions": int(row[3])})

    questions = parse_checks(md, "## Questions", MOCK_HEAD)
    if len(questions) != MOCK_QUESTIONS:
        fail(f"expected {MOCK_QUESTIONS} questions, found {len(questions)}")
    used = {}
    for i, q in enumerate(questions, 1):
        expected = f"{mid}-q{i:02d}"
        if q["id"] != expected:
            fail(f"expected question {expected}, found {q['id']}")
        for target in (q["revisit"], q.get("related")):
            if target is None:
                continue
            if target not in lessons:
                raise ValueError(f"{q['id']}: revisit {target} is not a built lesson")
            used[target] = lessons[target]
        q["week"] = lessons[q["revisit"]]["week"]

    counts = {}
    for q in questions:
        counts[q["week"]] = counts.get(q["week"], 0) + 1
    parts = []
    for label, weeks, total in MOCK_PARTS:
        found = sum(counts.get(w, 0) for w in weeks)
        if found != total:
            fail(f"{label} (Weeks {', '.join(map(str, weeks))}) has {found} questions; the paper has {total}")
        for w in weeks:
            if not counts.get(w):
                fail(f"week {w} has no questions")
        parts.append({"label": label, "weeks": list(weeks), "total": total})
    planned = {b["week"]: b["questions"] for b in blueprint}
    for w in sorted(set(planned) | set(counts)):
        if counts.get(w, 0) != planned.get(w, 0):
            fail(f"week {w} has {counts.get(w, 0)} questions, the blueprint says {planned.get(w, 0)}")
    low, high = ANSWER_SPREAD
    for letter in LETTERS:
        n = sum(q["answer"] == letter for q in questions)
        if not low <= n <= high:
            fail(f"answer {letter} is used {n} times; use each letter {low}–{high} times")
    return {
        "id": mid,
        "set": set_no,
        "title": title.group(1),
        "status": status,
        "minutes": int(minutes),
        "parts": parts,
        "blueprint": blueprint,
        "questions": questions,
        "lessons": used,
    }


def embed_json(obj) -> str:
    """JSON that is safe inside a <script> element."""
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")


def load_course() -> list[dict]:
    return json.loads((SRC / "course.json").read_text(encoding="utf-8"))


def week_dir(week: int) -> Path:
    return SRC / "weeks" / f"week-{week:02d}"


def is_built(week: int) -> bool:
    return (week_dir(week) / "slides.html").exists()


def built_weeks() -> list[int]:
    return [c["week"] for c in load_course() if is_built(c["week"])]


def mock_path(set_no: int) -> Path:
    return SPEC / f"mock-{set_no:02d}.md"


def built_mocks() -> list[int]:
    found = (re.fullmatch(r"mock-(\d\d)\.md", p.name) for p in SPEC.glob("mock-*.md"))
    return sorted(int(m.group(1)) for m in found if m)


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8") if path.exists() else ""


def _check_sections(week: int) -> str:
    return "\n".join(
        f'<section class="slide slide-check" id="w{week:02d}-q{i:02d}" data-kind="check" '
        f'data-week="{week}" aria-labelledby="w{week:02d}-q{i:02d}-h"></section>'
        for i in range(1, CHECKS_PER_WEEK + 1)
    )


def _mock_sections(mock: dict) -> str:
    routes = [f"{mock['id']}-title"] + [q["id"] for q in mock["questions"]] + [f"{mock['id']}-results"]
    return "\n".join(
        f'<section class="slide slide-mock" id="{r}" data-kind="mock" aria-labelledby="{r}-h"></section>' for r in routes
    )


def render(weeks: list[int], course: list[dict], mocks: list[int] = ()) -> str:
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
    exams = []
    if mocks:
        lessons = lesson_index([c["week"] for c in course if is_built(c["week"])])
        exams = [mock_payload(n, mock_path(n).read_text(encoding="utf-8"), lessons) for n in mocks]
    data = {
        "course": [
            {**c, "built": True, "contentIds": content[w]} if w in content else {**c, "built": False}
            for w, c in chapters.items()
        ],
        "weeks": payloads,
        "mocks": exams,
    }
    if len(weeks) == 1 and not mocks:
        title = f"Week {weeks[0]} · {data['weeks'][str(weeks[0])]['title']} · 2100201 Intro to AI"
    elif len(mocks) == 1 and not weeks:
        title = f"Mock exam {mocks[0]} · 2100201 Intro to AI"
    else:
        title = "2100201 Introduction to AI · Final review deck"
    slots = {
        "TITLE": html.escape(title),
        "CSS": "\n".join(_read(SRC / f) for f in CSS_FILES),
        "SLIDES": "\n".join(
            [source + "\n" + _check_sections(w) for w, source in slides.items()] + [_mock_sections(m) for m in exams]
        ),
        "DATA": embed_json(data),
        "JS": "\n".join(
            [_read(SRC / f) for f in JS_FILES] + [_read(week_dir(w) / "widgets.js") for w in weeks]
        ),
    }
    template = (SRC / "template.html").read_text(encoding="utf-8")
    return SLOT.sub(lambda m: slots[m.group(1) or m.group(2) or m.group(3)], template)


def build(weeks: list[int] | None, out_dir: Path, mocks: list[int] | None = None) -> list[Path]:
    """Write the selected week and mock files, then deck.html. No selection means all."""
    course = load_course()
    built = [c["week"] for c in course if is_built(c["week"])]
    exams = built_mocks()
    everything = weeks is None and mocks is None
    selected = built if everything else [w for w in weeks or [] if w in built]
    selected_mocks = exams if everything else [n for n in mocks or [] if n in exams]
    missing = sorted(set(weeks or []) - set(built))
    if missing:
        raise SystemExit(f"Not built yet (no slides.html): weeks {missing}")
    missing = sorted(set(mocks or []) - set(exams))
    if missing:
        raise SystemExit(f"No mock exam source (docs/html-slide-spec/mock-NN.md): mocks {missing}")
    out_dir.mkdir(parents=True, exist_ok=True)
    written = []
    for w in selected:
        path = out_dir / f"week-{w:02d}.html"
        path.write_text(render([w], course), encoding="utf-8", newline="\n")
        written.append(path)
    for n in selected_mocks:
        path = out_dir / f"mock-{n:02d}.html"
        path.write_text(render([], course, [n]), encoding="utf-8", newline="\n")
        written.append(path)
    deck = out_dir / "deck.html"
    deck.write_text(render(built, course, exams), encoding="utf-8", newline="\n")
    written.append(deck)
    return written


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--week", type=int, action="append", help="build only this week")
    parser.add_argument("--mock", type=int, action="append", help="build only this mock exam")
    parser.add_argument("--out", type=Path, default=DECK / "dist", help="output folder")
    args = parser.parse_args()
    for path in build(args.week, args.out, args.mock):
        print(f"wrote {path.relative_to(REPO) if path.is_relative_to(REPO) else path}")


if __name__ == "__main__":
    main()
