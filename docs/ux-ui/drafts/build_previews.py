"""Rebuild disposable design previews from the existing Week 9 content.

This does not import, build, or modify the production deck.
Run from any directory: python docs/ux-ui/drafts/build_previews.py
"""
from pathlib import Path
import html
import json
import re

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
slides = (ROOT / 'deck/src/weeks/week-09/slides.html').read_text(encoding='utf-8')
storyboard = (ROOT / 'docs/html-slide-spec/week-09.md').read_text(encoding='utf-8')

def plain(markup):
    return html.unescape(re.sub(r'<[^>]+>', '', markup)).strip()

lessons = {}
for number in (2, 4, 6):
    route = f'w09-c{number:02}'
    section = re.search(r'<section\b[^>]*id="' + route + r'"[\s\S]*?</section>', slides).group()
    lessons[str(number)] = {
        'id': route,
        'headline': plain(re.search(r'<h2[^>]*>([\s\S]*?)</h2>', section)[1]),
        'lead': plain(re.search(r'<p class="lead">([\s\S]*?)</p>', section)[1]),
        'why': re.search(r'<details class="why">[\s\S]*?</summary>([\s\S]*?)</details>', section)[1],
        'text': re.search(r'<details class="textview">[\s\S]*?</summary>([\s\S]*?)</details>', section)[1],
        'sources': re.search(r'<aside class="sources"[^>]*>([\s\S]*?)</aside>', section)[1],
    }
block = storyboard.split('### w09-q01')[1].split('### w09-q02')[0]
question = {}
for line in block.splitlines():
    if not line.startswith('|'):
        continue
    parts = [p.strip() for p in line.strip('|').split('|')]
    if len(parts) == 3 and parts[0] in ('Prompt', 'A', 'B', 'C', 'D', 'Why C', 'If A', 'If B', 'If D'):
        question[parts[0]] = {'th': parts[1], 'en': parts[2]}

data = json.dumps({'lessons': lessons, 'question': question}, ensure_ascii=False).replace('</', '<\\/')
template = (HERE / 'preview-template.html').read_text(encoding='utf-8')
(HERE / 'index.html').write_text(template.replace('/*__CONTENT__*/', data), encoding='utf-8')
print(f'Created {HERE / "index.html"} with 3 real lessons and bilingual question 1.')
