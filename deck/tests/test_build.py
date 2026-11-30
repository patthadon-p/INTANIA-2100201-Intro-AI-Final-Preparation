"""Tests for deck/build.py: storyboard parsing and the single-file output."""

import json
import re
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

DECK = Path(__file__).resolve().parents[1]
REPO = DECK.parent
sys.path.insert(0, str(DECK))

import build  # noqa: E402

WEEK9_MD = (REPO / "docs" / "html-slide-spec" / "week-09.md").read_text(encoding="utf-8")


class ParseChecksTest(unittest.TestCase):
    def test_week9_has_seven_checks_with_spread_answers(self):
        checks = build.parse_checks(WEEK9_MD)
        self.assertEqual([c["id"] for c in checks], [f"w09-q0{i}" for i in range(1, 8)])
        self.assertEqual("".join(c["answer"] for c in checks), "CABDCAB")
        self.assertEqual(checks[0]["revisit"], "w09-c02")

    def test_q04_choices_and_feedback_in_both_languages(self):
        q04 = build.parse_checks(WEEK9_MD)[3]
        self.assertEqual(q04["en"]["choices"]["D"], "About 0.311 bits")
        self.assertEqual(q04["th"]["choices"]["D"], "ประมาณ 0.311 บิต")
        self.assertEqual(sorted(q04["th"]["feedback"]), ["A", "B", "C"])
        self.assertIn("0.689", q04["en"]["why"])

    def test_inline_markdown_is_escaped_then_formatted(self):
        md = WEEK9_MD.replace("About 0.311 bits |", "About **0.311** <b> `bits` |", 1)
        q04 = build.parse_checks(md)[3]
        self.assertEqual(
            q04["en"]["choices"]["D"], "About <strong>0.311</strong> &lt;b&gt; <code>bits</code>"
        )

    def test_block_missing_a_feedback_row_is_rejected(self):
        broken = WEEK9_MD.replace(
            "| If B | การสร้างต้นไม้แบบ greedy", "| Note | การสร้างต้นไม้แบบ greedy", 1
        )
        with self.assertRaisesRegex(ValueError, "w09-q02"):
            build.parse_checks(broken)


class WeekPayloadTest(unittest.TestCase):
    def test_week9_payload_has_seven_checks_and_terms(self):
        payload = build.week_payload(9, "Decision trees", WEEK9_MD)
        self.assertEqual(len(payload["checks"]), 7)
        self.assertEqual(len(payload["terms"]), 17)

    def test_unconverted_storyboard_is_rejected(self):
        draft = WEEK9_MD.replace("## Conceptual exercises", "## Draft exercises", 1)
        with self.assertRaisesRegex(ValueError, r"week 9: expected 7 four-choice checks, found 0"):
            build.week_payload(9, "Decision trees", draft)

    def test_week10_revisit_targets(self):
        md = (REPO / "docs" / "html-slide-spec" / "week-10.md").read_text(encoding="utf-8")
        slides = (DECK / "src" / "weeks" / "week-10" / "slides.html").read_text(encoding="utf-8")
        checks = build.week_payload(10, "Clustering", md, build._content_ids(10, slides))["checks"]
        self.assertEqual([q["id"] for q in checks], [f"w10-q{i:02}" for i in range(1, 8)])
        self.assertEqual(checks[6]["revisit"], "w10-c15")
        self.assertEqual(checks[4]["revisit"], "w10-c06")
        self.assertEqual(checks[4]["related"], "w10-c07")
        self.assertEqual(checks[5]["related"], "w10-c10")
        self.assertEqual(checks[6]["related"], "w10-c12")

    def test_week13_checks_and_terms(self):
        md = (REPO / "docs" / "html-slide-spec" / "week-13.md").read_text(encoding="utf-8")
        chapter = build.week_payload(13, "Sequence models", md)
        self.assertEqual([q["id"] for q in chapter["checks"]], [f"w13-q{i:02}" for i in range(1, 8)])
        self.assertEqual([q["revisit"] for q in chapter["checks"]],
                         [f"w13-c{i:02}" for i in (2, 4, 6, 8, 9, 10, 11)])
        for q in chapter["checks"]:
            for lang in ("en", "th"):
                self.assertEqual(set(q[lang]["choices"]), set("ABCD"))
                self.assertEqual(set(q[lang]["feedback"]), set("ABCD") - {q["answer"]})
        terms = {term["en"]: term["slide"] for term in chapter["terms"]}
        self.assertEqual(terms["teacher forcing"], "w13-c08")
        self.assertEqual(terms["cross-attention"], "w13-c09")
        self.assertEqual(terms["causal mask"], "w13-c11")

    def test_secondary_revisit_outside_the_week_is_rejected(self):
        md = WEEK9_MD.replace("Revisit w09-c02", "Revisit w09-c02, w10-c02", 1)
        with self.assertRaisesRegex(ValueError, r"w09-q01: revisit w10-c02"):
            build.week_payload(9, "Decision trees", md)

    def test_revisit_outside_the_week_is_rejected(self):
        md = WEEK9_MD.replace("Revisit w09-c02", "Revisit w10-c02", 1)
        with self.assertRaisesRegex(ValueError, r"w09-q01: revisit w10-c02"):
            build.week_payload(9, "Decision trees", md)


class ParseTermsTest(unittest.TestCase):
    def test_week8_checks_and_terms(self):
        md = (REPO / "docs" / "html-slide-spec" / "week-08.md").read_text(encoding="utf-8")
        week = build.week_payload(8, "Naive Bayes", md)
        self.assertEqual([check["id"] for check in week["checks"]], [f"w08-q{i:02}" for i in range(1, 8)])
        self.assertEqual([check["revisit"] for check in week["checks"]],
                         [f"w08-c{i:02}" for i in (2, 4, 5, 7, 8, 10, 11)])
        for check in week["checks"]:
            for lang in ("th", "en"):
                self.assertEqual(set(check[lang]["choices"]), set("ABCD"))
                self.assertEqual(set(check[lang]["feedback"]), set("ABCD") - {check["answer"]})
        terms = {term["en"]: term for term in week["terms"]}
        self.assertEqual(terms["posterior probability"]["slide"], "w08-c02")
        self.assertEqual(terms["add-one smoothing"]["slide"], "w08-c11")

    def test_week9_terms(self):
        terms = build.parse_terms(WEEK9_MD)
        self.assertEqual(len(terms), 17)
        self.assertEqual(terms[0]["en"], "decision tree")
        self.assertEqual(terms[0]["slide"], "w09-c02")
        self.assertEqual(terms[-1]["en"], "pre-pruning, post-pruning")


class ChapterSlidesTest(unittest.TestCase):
    CONTENT = [
        "w10-c01", "w10-c02", "w10-c03", "w10-c13", "w10-c14", "w10-c05", "w10-c04", "w10-c06",
        "w10-c07", "w10-c08", "w10-c09", "w10-c10", "w10-c11", "w10-c15", "w10-c12",
    ]
    STORYBOARD = WEEK9_MD.replace("w09-", "w10-")

    def fixture_slides(self, content=None):
        ids = self.CONTENT if content is None else content
        lessons = "\n".join(f"<section data-kind='content' id='{id}'></section>" for id in ids)
        return (
            '<section id="w10-title" data-kind="title"></section>\n'
            + lessons
            + '\n<!-- <section id="w10-c99" data-kind="content"></section> -->\n'
            + '<section id="w10-summary" data-kind="summary"></section>'
        )

    def render_fixture(self, slides, storyboard=None, dataset=None):
        with tempfile.TemporaryDirectory() as tmp:
            fixture = Path(tmp)
            week = fixture / "week-10"
            week.mkdir()
            (week / "slides.html").write_text(slides, encoding="utf-8")
            md = self.STORYBOARD if storyboard is None else storyboard
            (fixture / "week-10.md").write_text(md, encoding="utf-8")
            if dataset is not None:
                (week / "data.json").write_text(json.dumps(dataset), encoding="utf-8")
            with patch.object(build, "SPEC", fixture), patch.object(build, "week_dir", return_value=week):
                output = build.render([10], build.load_course())
        return json.loads(re.search(r'<script type="application/json" id="deck-data">(.*?)</script>', output, re.S).group(1))

    def test_chapter_metadata_preserves_rendered_section_order(self):
        data = self.render_fixture(self.fixture_slides())
        chapter = next(c for c in data["course"] if c["week"] == 10)
        self.assertEqual(chapter["contentIds"], self.CONTENT)
        self.assertNotIn("dataset", data["weeks"]["10"])

    def test_optional_chapter_dataset_is_embedded(self):
        dataset = {"samples": [{"id": "S01", "value": 2.5}], "escaped": "</script>"}
        data = self.render_fixture(self.fixture_slides(), dataset=dataset)
        self.assertEqual(data["weeks"]["10"]["dataset"], dataset)

    def test_duplicate_chapter_routes_are_rejected(self):
        slides = self.fixture_slides([*self.CONTENT, "w10-c05"])
        with self.assertRaisesRegex(ValueError, r"duplicate.*w10-c05"):
            self.render_fixture(slides)

    def test_invalid_content_routes_are_rejected(self):
        for invalid in ("w09-c13", "w10-c00", "w10-c1", "w10-c100", "w10-summary"):
            with self.subTest(invalid=invalid), self.assertRaisesRegex(ValueError, re.escape(invalid)):
                self.render_fixture(self.fixture_slides(self.CONTENT + [invalid]))

    def test_missing_title_or_summary_is_rejected(self):
        for kind in ("title", "summary"):
            with self.subTest(kind=kind), self.assertRaisesRegex(ValueError, f"w10-{kind}"):
                self.render_fixture(self.fixture_slides().replace(
                    f'<section id="w10-{kind}" data-kind="{kind}"></section>', ""
                ))

    def test_primary_revisit_needs_a_rendered_content_slide(self):
        slides = self.fixture_slides([id for id in self.CONTENT if id != "w10-c02"])
        with self.assertRaisesRegex(ValueError, "w10-q01: revisit w10-c02"):
            self.render_fixture(slides)

    def test_secondary_revisit_needs_a_rendered_content_slide(self):
        md = self.STORYBOARD.replace("Revisit w10-c02", "Revisit w10-c02, w10-c16", 1)
        with self.assertRaisesRegex(ValueError, "w10-q01: revisit w10-c16"):
            self.render_fixture(self.fixture_slides(), storyboard=md)

    def test_glossary_needs_a_rendered_content_slide(self):
        md, terms = self.STORYBOARD.split("## Terms", 1)
        md += "## Terms" + terms.replace("w10-c02", "w10-c16", 1)
        with self.assertRaisesRegex(ValueError, "term.*w10-c16"):
            self.render_fixture(self.fixture_slides(), storyboard=md)

    def test_check_ids_match_the_generated_routes(self):
        md = self.STORYBOARD.replace("### w10-q02", "### w10-q01", 1)
        with self.assertRaisesRegex(ValueError, "w10-q02.*w10-q01"):
            self.render_fixture(self.fixture_slides(), storyboard=md)


class BuildOutputTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.paths = build.build(None, Path(cls.tmp.name))
        cls.html = (Path(cls.tmp.name) / "week-09.html").read_text(encoding="utf-8")

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_writes_week_file_and_combined_deck(self):
        names = sorted(p.name for p in self.paths)
        expected = ["deck.html"]
        expected.extend(f"week-{c['week']:02}.html" for c in build.load_course() if build.is_built(c["week"]))
        expected.extend(f"mock-{n:02}.html" for n in build.built_mocks())
        self.assertEqual(names, sorted(expected))

    def test_output_has_no_external_references(self):
        self.assertNotRegex(self.html, r"""(?:src|href)\s*=\s*["']?https?://""")
        self.assertNotRegex(self.html, r"<link\b[^>]*stylesheet")
        self.assertNotRegex(self.html, r"<script\b[^>]*\bsrc=")

    def test_embedded_data_is_valid_json(self):
        m = re.search(
            r'<script type="application/json" id="deck-data">(.*?)</script>', self.html, re.S
        )
        self.assertIsNotNone(m)
        data = json.loads(m.group(1))
        self.assertEqual([w["week"] for w in data["course"]], [8, 9, 10, 11, 12, 13])
        self.assertEqual([w["built"] for w in data["course"]], [False, True] + [False] * 4)
        order = (1, 2, 3, 4, 13, 5, 6, 7, 8, 9, 10, 14, 15, 11, 12, 16, 17, 18, 19)
        self.assertEqual(data["course"][1]["contentIds"], [f"w09-c{i:02d}" for i in order])
        self.assertEqual(len(data["weeks"]["9"]["checks"]), 7)

    def test_script_close_inside_data_is_escaped(self):
        out = build.embed_json({"x": "</script><b>"})
        self.assertNotIn("</script>", out)
        self.assertEqual(json.loads(out), {"x": "</script><b>"})

    def test_no_template_slots_left(self):
        self.assertNotIn("{{", self.html)


def storyboard(week):
    return (REPO / "docs" / "html-slide-spec" / f"week-{week:02}.md").read_text(encoding="utf-8")


def slide_source(week):
    folder = DECK / "src" / "weeks" / f"week-{week:02}"
    return (folder / "slides.html").read_text(encoding="utf-8"), (folder / "widgets.js").read_text(encoding="utf-8")


def plain(text, markup=True):
    if markup:
        text = re.sub(r"<[^>]+>", " ", text)
    text = text.replace("&amp;", "&").replace("&nbsp;", " ").replace("\u00a0", " ")
    return re.sub(r"\s+", " ", text.replace("’", "'")).strip()


class StoryboardWordingTest(unittest.TestCase):
    """The storyboard is the main reference for on-screen wording."""

    HEADLINE_WEEKS = [8, 9, 10, 11, 12, 13]
    # Week 9's storyboard quotes have not yet been checked against its pilot slides.
    QUOTE_WEEKS = [8, 10, 11, 12, 13]

    def test_lesson_headlines_match_the_storyboard(self):
        for week in self.HEADLINE_WEEKS:
            want = dict(re.findall(r"^\| (w\d\d-c\d\d) \| ([^|]+?) \|", storyboard(week), re.M))
            html, _ = slide_source(week)
            got = {sid: plain(h) for sid, h in re.findall(r'<h2 class="headline" id="(w\d\d-c\d\d)-h"[^>]*>(.*?)</h2>', html, re.S)}
            self.assertEqual(sorted(want), sorted(build._content_ids(week, html)), f"week {week} storyboard rows")
            for sid, text in want.items():
                with self.subTest(sid=sid):
                    self.assertEqual(got.get(sid), text)

    def test_quoted_storyboard_wording_appears_on_the_slides(self):
        for week in self.QUOTE_WEEKS:
            md = storyboard(week).split("## Conceptual exercises")[0]
            html, widgets = slide_source(week)
            shown = (plain(html) + " " + plain(widgets, markup=False)).lower()
            for quote in re.findall(r"“([^”]+)”", md):
                with self.subTest(week=week, quote=quote):
                    self.assertIn(plain(quote).rstrip(".,").lower(), shown)


def font_file(names):
    """Find an installed font file by name, or None."""
    import os
    dirs = [Path(os.environ.get("WINDIR", r"C:\Windows")) / "Fonts",
            Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "Windows" / "Fonts",
            Path.home() / "Library" / "Fonts", Path("/Library/Fonts"), Path("/usr/share/fonts"), Path.home() / ".fonts"]
    for d in dirs:
        for name in names:
            if (d / name).is_file():
                return d / name
    return None


def font_cmap(path):
    """Code points in a TrueType font's cmap (formats 4 and 12)."""
    import struct
    d = Path(path).read_bytes()
    count = struct.unpack(">H", d[4:6])[0]
    tables = {d[12 + 16 * i:16 + 16 * i].decode("latin-1"): struct.unpack(">I", d[20 + 16 * i:24 + 16 * i])[0] for i in range(count)}
    base, codes = tables["cmap"], set()
    for i in range(struct.unpack(">H", d[base + 2:base + 4])[0]):
        sub = base + struct.unpack(">I", d[base + 8 + 8 * i:base + 12 + 8 * i])[0]
        fmt = struct.unpack(">H", d[sub:sub + 2])[0]
        if fmt == 4:
            seg2 = struct.unpack(">H", d[sub + 6:sub + 8])[0]
            ends = struct.unpack(f">{seg2 // 2}H", d[sub + 14:sub + 14 + seg2])
            starts = struct.unpack(f">{seg2 // 2}H", d[sub + 16 + seg2:sub + 16 + 2 * seg2])
            for s, e in zip(starts, ends):
                codes.update(range(s, e + 1))
        elif fmt == 12:
            for g in range(struct.unpack(">I", d[sub + 12:sub + 16])[0]):
                s, e, _ = struct.unpack(">III", d[sub + 16 + 12 * g:sub + 28 + 12 * g])
                codes.update(range(s, e + 1))
    return codes


class SymbolFaceTest(unittest.TestCase):
    """Characters TH SarabunPSK lacks render through the local "Deck Symbols" face."""

    CSS = (DECK / "src" / "shell" / "shell.css").read_text(encoding="utf-8")

    def symbol_ranges(self):
        faces = re.findall(r"@font-face\s*{([^}]*)}", self.CSS)
        ranges = set()
        for face in faces:
            if '"Deck Symbols"' not in face:
                continue
            spec = re.search(r"unicode-range:\s*([^;]+);", face).group(1)
            for part in spec.split(","):
                lo, _, hi = part.strip()[2:].partition("-")
                ranges.update(range(int(lo, 16), int(hi or lo, 16) + 1))
        return ranges

    def test_symbol_face_follows_sarabun_in_the_font_stack(self):
        self.assertRegex(self.CSS, r'--font:\s*"TH SarabunPSK", "Deck Symbols",')
        self.assertTrue(self.symbol_ranges())
        self.assertNotRegex(self.CSS, r"src:[^;]*url\(", "the symbol face must use installed fonts, not embedded files")

    def test_every_character_missing_from_sarabun_is_covered(self):
        font = font_file(["THSarabun.ttf", "THSarabunPSK.ttf"])
        if font is None:
            self.skipTest("TH SarabunPSK is not installed here")
        have = font_cmap(font) | self.symbol_ranges()
        text = ""
        for course in build.load_course():
            if build.is_built(course["week"]):
                html, widgets = slide_source(course["week"])
                text += html + widgets + storyboard(course["week"])
        for name in ("shell.js", "checks.js", "figures.js"):
            text += (DECK / "src" / "shell" / name).read_text(encoding="utf-8")
        missing = sorted({c for c in text if ord(c) > 0x7F and not "\u0e00" <= c <= "\u0e7f" and ord(c) not in have})
        self.assertEqual(missing, [])


MOCK_MD = {
    n: (REPO / "docs" / "html-slide-spec" / f"mock-{n:02}.md").read_text(encoding="utf-8") for n in (1, 2)
}


def deck_data(html):
    return json.loads(re.search(r'<script type="application/json" id="deck-data">(.*?)</script>', html, re.S).group(1))


MOCK1_BLUEPRINT = {8: 7, 9: 8, 10: 8, 11: 10, 12: 10, 13: 7}
MOCK_TOPICS = {
    8: "Naive Bayes", 9: "Decision trees", 10: "Clustering and dimensionality reduction",
    11: "Dense neural networks", 12: "Convolutional neural networks", 13: "Sequence models",
}


def fixture_mock(lessons, blueprint=MOCK1_BLUEPRINT):
    """A valid Mock 1 in the source format, independent of the real questions: answers
    cycle A–D from q01, and revisits spread through each week from its first lesson."""
    by_week = {}
    for route, lesson in lessons.items():
        by_week.setdefault(lesson["week"], []).append(route)
    part = lambda w: "Weeks 11–12 lecturer" if w in (11, 12) else "Other lecturers"
    out = [
        "# Mock exam 1 · ข้อสอบเสมือนจริง ชุดที่ 1", "", "**Status:** placeholder", "**Time:** 120 minutes", "",
        "## Blueprint", "", "| Week | Topic | Part | Questions |", "| --- | --- | --- | ---: |",
    ]
    out += [f"| {w} | {MOCK_TOPICS[w]} | {part(w)} | {k} |" for w, k in blueprint.items()]
    out += ["", "## Questions", ""]
    n = 0
    for w, k in blueprint.items():
        ids = by_week[w]
        for i in range(k):
            answer = "ABCD"[n % 4]
            n += 1
            out += [
                f"### m1-q{n:02d} · Answer {answer} · Revisit {ids[i * len(ids) // k]}", "",
                "| Part | ไทย (default) | English |", "| --- | --- | --- |",
                f"| Prompt | ข้อที่ {n} | Question {n} |",
            ]
            out += [f"| {x} | ตัวเลือก {x} | Choice {x} |" for x in "ABCD"]
            out += [f"| Why {answer} | เหตุผล {answer} | Why {answer} |"]
            out += [f"| If {x} | ข้อ {x} | About {x} |" for x in "ABCD" if x != answer] + [""]
    return "\n".join(out)


class MockParseTest(unittest.TestCase):
    """The build's mock rules, tested on a fixture so the real questions can change freely."""

    @classmethod
    def setUpClass(cls):
        cls.lessons = build.lesson_index(build.built_weeks())
        cls.fixture = fixture_mock(cls.lessons)

    def payload(self, md, n=1):
        return build.mock_payload(n, md, self.lessons)

    def test_mock_sources_parse_to_fifty(self):
        for n, md in MOCK_MD.items():
            p = self.payload(md, n)
            self.assertEqual(p["id"], f"m{n}")
            self.assertEqual(p["title"], f"Mock exam {n} · ข้อสอบเสมือนจริง ชุดที่ {n}")
            self.assertEqual([q["id"] for q in p["questions"]], [f"m{n}-q{i:02d}" for i in range(1, 51)])
            self.assertIn(p["status"], ("placeholder", "ready"))
            self.assertEqual(p["minutes"], 120)

    def test_fixture_parses(self):
        p = self.payload(self.fixture)
        self.assertEqual(p["questions"][0]["th"]["choices"]["A"], "ตัวเลือก A")
        self.assertEqual(p["questions"][0]["revisit"], "w08-c01")

    def test_split_counts_follow_the_paper(self):
        for n, md in MOCK_MD.items():
            p = self.payload(md, n)
            weeks = [q["week"] for q in p["questions"]]
            self.assertEqual(sum(w in (11, 12) for w in weeks), 20)
            self.assertEqual(sum(w in (8, 9, 10, 13) for w in weeks), 30)
            self.assertEqual(
                [(x["label"], x["weeks"], x["total"]) for x in p["parts"]],
                [("Weeks 11–12 lecturer", [11, 12], 20), ("Other lecturers", [8, 9, 10, 13], 30)],
            )
            self.assertEqual(sum(b["questions"] for b in p["blueprint"]), 50)

    def test_wrong_split_is_rejected(self):
        md = (
            self.fixture
            .replace("Revisit w11-c01", "Revisit w08-c03", 1)
            .replace("| 8 | Naive Bayes | Other lecturers | 7 |", "| 8 | Naive Bayes | Other lecturers | 8 |")
            .replace("| 11 | Dense neural networks | Weeks 11–12 lecturer | 10 |", "| 11 | Dense neural networks | Weeks 11–12 lecturer | 9 |")
        )
        with self.assertRaisesRegex(ValueError, r"m1: .*Weeks 11–12 lecturer.*20"):
            self.payload(md)

    def test_blueprint_mismatch_is_rejected(self):
        md = (
            self.fixture
            .replace("| 8 | Naive Bayes | Other lecturers | 7 |", "| 8 | Naive Bayes | Other lecturers | 6 |")
            .replace("| 9 | Decision trees | Other lecturers | 8 |", "| 9 | Decision trees | Other lecturers | 9 |")
        )
        with self.assertRaisesRegex(ValueError, r"m1: week 8 has 7 questions, the blueprint says 6"):
            self.payload(md)

    def test_unknown_revisit_is_rejected(self):
        md = self.fixture.replace("Revisit w08-c01", "Revisit w08-c99", 1)
        with self.assertRaisesRegex(ValueError, r"m1-q01: revisit w08-c99 is not a built lesson"):
            self.payload(md)

    def test_question_order_is_enforced(self):
        md = self.fixture.replace("### m1-q02 ·", "### m1-q03 ·", 1)
        with self.assertRaisesRegex(ValueError, r"expected question m1-q02, found m1-q03"):
            self.payload(md)

    def test_answer_spread_is_enforced(self):
        # The fixture uses each letter 12 or 13 times; a 13–15 rule rejects C and D.
        with patch.object(build, "ANSWER_SPREAD", (13, 15)):
            with self.assertRaisesRegex(ValueError, r"m1: answer C is used 12 times"):
                self.payload(self.fixture)

    def test_status_and_time_are_required(self):
        with self.assertRaisesRegex(ValueError, r"m1: .*Status"):
            self.payload(self.fixture.replace("**Status:** placeholder", "**Status:** draft"))
        with self.assertRaisesRegex(ValueError, r"m1: .*Time"):
            self.payload(self.fixture.replace("**Time:** 120 minutes", "**Time:** two hours"))

    def test_lessons_carry_headlines_in_teaching_order(self):
        self.assertEqual(
            self.lessons["w08-c02"],
            {"week": 8, "index": 2, "total": 12, "headline": "The condition selects the group"},
        )
        self.assertEqual(self.lessons["w09-c13"]["index"], 5)
        p = self.payload(MOCK_MD[1])
        self.assertEqual(set(p["lessons"]), {q["revisit"] for q in p["questions"]})


class MockBuildTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.out = Path(cls.tmp.name)
        cls.paths = build.build(None, cls.out)

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_writes_mock_files_and_deck_holds_both(self):
        self.assertEqual(build.built_mocks(), [1, 2])
        self.assertTrue({"mock-01.html", "mock-02.html", "deck.html"} <= {p.name for p in self.paths})
        deck = (self.out / "deck.html").read_text(encoding="utf-8")
        for route in ("m1-title", "m1-q01", "m1-q50", "m1-results", "m2-q01"):
            self.assertIn(f'id="{route}"', deck)
        self.assertEqual([m["id"] for m in deck_data(deck)["mocks"]], ["m1", "m2"])

    def test_standalone_mock_has_no_lessons_and_only_local_links(self):
        html = (self.out / "mock-01.html").read_text(encoding="utf-8")
        self.assertIn("<title>Mock exam 1 · 2100201 Intro to AI</title>", html)
        self.assertNotIn('data-kind="content"', html)
        self.assertNotIn('id="m2-q01"', html)
        data = deck_data(html)
        self.assertEqual([m["id"] for m in data["mocks"]], ["m1"])
        self.assertFalse(any(c["built"] for c in data["course"]))
        self.assertEqual(data["weeks"], {})
        self.assertNotRegex(html, r"""(?:src|href)\s*=\s*["']?https?://""")
        for href in re.findall(r'href="([^"]*)"', html):
            self.assertRegex(href, r"^(#|deck\.html#)")

    def test_week_file_holds_no_mock(self):
        html = (self.out / "week-09.html").read_text(encoding="utf-8")
        self.assertNotIn('id="m1-q01"', html)
        self.assertEqual(deck_data(html)["mocks"], [])

    def test_one_mock_can_be_built_alone(self):
        with tempfile.TemporaryDirectory() as tmp:
            paths = build.build(None, Path(tmp), mocks=[1])
            self.assertEqual(sorted(p.name for p in paths), ["deck.html", "mock-01.html"])
            with self.assertRaises(SystemExit):
                build.build(None, Path(tmp), mocks=[3])


if __name__ == "__main__":
    unittest.main()
