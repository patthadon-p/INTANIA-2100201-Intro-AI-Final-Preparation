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


if __name__ == "__main__":
    unittest.main()
