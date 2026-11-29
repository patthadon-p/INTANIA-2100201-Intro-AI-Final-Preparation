"""Build the local design gallery from the course's existing source content."""
from pathlib import Path
import html
import re
import sys

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]
sys.path.insert(0, str(REPO / "deck"))
import build as deck

def plain(value):
    return html.unescape(re.sub(r"<[^>]+>", "", value)).strip()

def week_data(course):
    week = course["week"]
    folder = deck.week_dir(week)
    if not deck.is_built(week):
        return {**course, "built": False}
    markup = (folder / "slides.html").read_text(encoding="utf-8")
    source = (deck.SPEC / f"week-{week:02}.md").read_text(encoding="utf-8")
    payload = deck.week_payload(week, course["title"], source)
    lessons = []
    for section in re.findall(r"<section\b[^>]*>[\s\S]*?</section>", markup):
        route = re.search(r'<section\b[^>]*\bid="([^"]+)"', section)
        headline = re.search(r'<h[12]\b[^>]*class="headline"[^>]*>([\s\S]*?)</h[12]>', section)
        if not (route and headline):
            continue
        lead = re.search(r'<p\b[^>]*class="[^"]*\blead\b[^"]*"[^>]*>([\s\S]*?)</p>', section)
        lessons.append({"id": route[1], "title": plain(headline[1]), "summary": plain(lead[1]) if lead else ""})
    assert len([item for item in lessons if "-c" in item["id"]]) == 12, (week, lessons)
    return {**course, "built": True, "lessons": lessons, **payload}

data = [week_data(course) for course in deck.load_course()]
template = (HERE / "preview.html").read_text(encoding="utf-8")
slots = {
    "CONTENT": deck.embed_json(data),
    "STYLE": (HERE / "preview.css").read_text(encoding="utf-8"),
    "SCRIPT": (HERE / "preview.js").read_text(encoding="utf-8"),
}
output = re.sub(r"@@(CONTENT|STYLE|SCRIPT)@@", lambda match: slots[match[1]], template)
(HERE / "index.html").write_text(output, encoding="utf-8")
print(f"Built {len(data)} weeks and {sum(len(w.get('checks', [])) for w in data)} real bilingual questions.")
