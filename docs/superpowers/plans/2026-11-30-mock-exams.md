# Mock exams implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking. **No commits:** the user will commit, merge and push later (instruction of 30 November 2026), so this plan has no commit steps.

**Goal:** Two 50-question mock exams with placeholder questions, each built to its own HTML file and combined into `deck.html`. They have a 2-hour countdown that pauses while the tab is closed, no auto-submit, and results by part and by week.

**Architecture:** The questions live in `docs/html-slide-spec/mock-0N.md`, in the weekly check-block format. `build.py` parses and validates them (the 20/30 split, the blueprint and the answer spread) and embeds a `mocks` payload. The pure exam state and scoring go in `core.js`. A new `mock.js` renders the start, question, results and review pages through the existing router hooks. `shell.js` gains small integration points: mock routes, outline rail, tabs, quick outline and reset.

**Tech stack:** Python 3 standard library (build), plain ES5-style browser JS (shell), `node --test`, `unittest`, playwright-core 1.65.1 with the installed Chrome.

**Spec:** `docs/superpowers/specs/2026-11-30-mock-exams-design.md`

## Global constraints

- Output files have no external URLs. Links from a stand-alone mock to lessons are relative: `deck.html#wNN-cNN`.
- The weekly progress key `deck-2100201-v1` and its schema are unchanged. Mocks use `deck-2100201-mock-v1`.
- The split is 20 questions from Weeks 11 and 12 and 30 from Weeks 8, 9, 10 and 13. The constants live in `build.py`.
- 50 questions per mock, with IDs `mN-q01`…`mN-q50`. Routes are `mN-title`, `mN-q01…q50` and `mN-results`. Files are `mock-0N.md` and `mock-0N.html`.
- Each answer letter A–D answers 10–15 of the 50 questions.
- Clock: counts down from `Time` minutes and pauses while the page is closed (a gap of more than 120 000 ms between ticks is not counted). It never submits by itself. Untimed attempts count up.
- Thai first, with an English toggle per question. The page chrome is in English, as on the weekly study pages.
- Existing suites stay green: `npm --prefix deck test` and `npm --prefix deck run e2e`.

## Review focus

1. **Two tabs with the same attempt** (`deck.html` and `mock-01.html`): answers made in one must not be overwritten by the other, and time must not double-count. Every write re-reads storage first. *Test:* `core.test.js` checks a tick shared through `tickAt` (`mockTick` twice with the same `now` adds nothing).
2. **Reopening after a long close:** the clock resumes from its saved time and does not jump. *Test:* `core.test.js`, "a gap over two minutes is not counted". `mock.test.mjs`, "closing the page stops the clock".
3. **A deep link into a question with no attempt** must land on the start page and reveal nothing. *Test:* `mock.test.mjs`, "question routes need a started attempt".
4. **The stand-alone file has no weeks:** the outline, tabs and quick outline must not crash. *Test:* `mock.test.mjs`, "the stand-alone mock file works offline" (no page errors).
5. **Malformed saved data** (old shape, wrong types) becomes an empty mock state, and weekly progress is untouched. *Test:* `core.test.js`, "mockRestore rejects malformed data".

---

### Task 1: Placeholder question files

**Files:**
- Create: `docs/html-slide-spec/mock-01.md`, `docs/html-slide-spec/mock-02.md`, generated once by a scratchpad script that is not committed.

- [ ] Generate each file in the spec's format: `# Mock exam N · ข้อสอบเสมือนจริง ชุดที่ N`, `**Status:** placeholder`, `**Time:** 120 minutes`, the `## Blueprint` table (Week, Topic, Part, Questions) and `## Questions` with 50 blocks in course order. Use blueprints 7/8/8/10/10/7 for Mock 1 and 8/7/7/10/10/8 for Mock 2 (Weeks 8, 9, 10, 11, 12, 13). Answers cycle A, B, C, D. Revisit targets are spread evenly through each week's lessons in teaching order.
- [ ] Replace "Next: mock exams" in `docs/html-slide-spec/README.md` with "Mock exams": the format, the split rule and a link to the spec.

### Task 2: Build parses, validates and writes mocks

**Files:**
- Modify: `deck/build.py`
- Test: `deck/tests/test_build.py` (new `MockParseTest`, `MockBuildTest`, and the updated `test_writes_week_file_and_combined_deck`)

**Interfaces (produces):**
- `parse_checks(md, section="## Conceptual exercises", head=CHECK_HEAD) -> list[dict]`. Same output as now.
- `lesson_index(weeks: list[int]) -> dict[str, dict]` maps `"w08-c02"` to `{"week": 8, "index": 2, "total": 12, "headline": "The condition selects the group"}`. Index and total follow teaching order.
- `mock_payload(set_no: int, md: str, lessons: dict) -> dict` returns `{"id": "m1", "set": 1, "title", "status", "minutes", "parts": [{"label", "weeks", "total"}], "blueprint": [{"week", "topic", "part", "questions"}], "questions": [check + "week"], "lessons": {target: lesson}}`. Raises `ValueError` naming the mock and question.
- `built_mocks() -> list[int]`. `build(weeks, out_dir, mocks=None)`. CLI `--mock N`.
- Data: `deck-data` gains `"mocks": [payload, ...]`. Sections: `<section class="slide slide-mock" id="m1-…" data-kind="mock" aria-labelledby="m1-…-h"></section>` for the title, the 50 questions and the results.

- [ ] Write the failing tests:
  - `test_placeholder_mocks_parse_to_fifty` checks 50 questions, the IDs in order, `status == "placeholder"` and `minutes == 120`.
  - `test_split_counts_follow_the_paper` checks that the Weeks 11 and 12 questions total 20 and the others 30, in both mocks.
  - `test_wrong_split_is_rejected` moves one question from Week 11 to Week 8 and expects a `ValueError` matching `20`.
  - `test_blueprint_mismatch_is_rejected`, `test_unknown_revisit_is_rejected` (`w08-c99`), `test_question_order_is_enforced` (swapped IDs) and `test_answer_spread_is_enforced` (all A).
  - `test_lessons_carry_headlines` checks `lessons["w08-c02"]["headline"] == "The condition selects the group"`.
  - `test_writes_mock_files_and_deck_holds_both` checks that `mock-01.html` and `mock-02.html` are written and that `deck.html` holds `id="m1-q50"` and `id="m2-q01"`.
  - `test_standalone_mock_has_no_lessons_and_only_local_links` checks that `mock-01.html` has no `data-kind="content"` and that every `href` starts with `#` or `deck.html#`.
- [ ] Run `python -m unittest deck.tests.test_build -k Mock` and expect FAIL.
- [ ] Implement it, reusing `_table_rows`, `inline_md` and the check-block parser. Read headlines with `re.findall(r'<h2 class="headline" id="(w\d\d-c\d\d)-h"[^>]*>(.*?)</h2>', slides, re.S)`, stripping tags and unescaping. Stand-alone mock files render with no weeks. Their title is `Mock exam N · 2100201 Intro to AI`.
- [ ] Run `python -m unittest discover -s deck/tests` and expect PASS (all build tests).

### Task 3: Exam state, clock and scoring in `core.js`

**Files:**
- Modify: `deck/src/shell/core.js`
- Test: `deck/tests/core.test.js`

**Interfaces (produces).** All functions are pure and return new state.
- `describe("m1-q05")` returns `{week: null, mock: "m1", kind: "mock-question", index: 5, total: 50, label: "Mock exam 1 · Question 5 of 50"}`. The kinds are `mock-title` (label "Mock exam 1 · Start") and `mock-results` (label "Mock exam 1 · Results").
- `mockIds(mid, n)` returns `[mid-title, mid-q01 … mid-qNN, mid-results]`.
- `mockEmpty()` returns `{v: 1, sets: {}}`. `mockRestore(raw)` returns a validated copy or an empty state.
- `mockAttempt(state, mid)` returns the attempt or null. `mockStatus(state, mid)` returns `"none" | "active" | "submitted"`.
- `mockStart(state, mid, mode, limitMs, now)` takes `mode` `"timed"` or `"untimed"`, and `limitMs` null when untimed.
- `mockAnswer(state, mid, qid, letterOrNull)` and `mockFlag(state, mid, qid)`. Both are no-ops unless the attempt is active.
- `mockTick(state, mid, now)` adds `now - tickAt` when `0 < gap <= 120000`, then sets `tickAt = now`. `mockStop(state, mid, now)` ticks, then sets `tickAt = null`.
- `mockSubmit(state, mid, questions, parts, now)` sets `submittedAt` and pushes `{mode, limitMs, startedAt, submittedAt, usedMs, score, total}` to `history`, which is capped at 10 (newest last).
- `mockScore(attempt, questions, parts)` returns `{score, total, answered, byWeek: [{week, correct, total}], byPart: [{label, correct, total}], wrongIds, unansweredIds, correctIds, flaggedIds}`.
- `clockText(ms)` gives `"2:00:00"` and uses the absolute value. `mockClock(attempt)` returns `{usedMs, leftMs | null, over: bool}`.

- [ ] Write the failing tests:
  - "describe labels mock routes" and "mockIds lists title, 50 questions, results".
  - "start, answer, clear, flag, submit". After submitting, answers are locked.
  - "score by week and part" (the fixture covers 6 weeks, with known correct answers).
  - "a tick adds time once even from two tabs" and "a gap over two minutes is not counted".
  - "a stopped clock resumes without counting the closed time".
  - "the timed clock goes past zero without submitting": `over` is true and the status is still `active`.
  - "history keeps the last 10" and "mockRestore rejects malformed data".
- [ ] Run `node --test deck/tests/core.test.js` and expect FAIL.
- [ ] Implement it.
- [ ] Run `node --test deck/tests/core.test.js` and expect PASS.

### Task 4: Mock pages (`mock.js`) and shell integration

**Files:**
- Create: `deck/src/shell/mock.js` (add it to `JS_FILES` after `checks.js`).
- Modify: `deck/src/shell/shell.js`, `deck/src/shell/shell.css`.

**Interfaces.**
- `shell.js` exposes `Deck.addRoutes(ids)`, and `hooks.tabs` (`fn(id, tabs)` returns true when it sets the tabs).
- `mock.js` sets `Deck.mockPanel(mid) -> Element`, `Deck.mockTarget(mid) -> route id` (the current question or the title) and `Deck.resetMocks()`.
- Shell changes:
  - Mock kinds render as study pages.
  - Mock routes don't set `state.last`.
  - `returnTo` survives week changes when it is a mock question, and the back bar reads "Back to mock question N".
  - `shortLabel` gives "M1 · 5 / 50", "M1 · Start" and "M1 · Results".
  - The rail has a "Mock exams" group, using `data-mock`, not `data-week`.
  - When the outline selection is a mock ID, the route panel is `Deck.mockPanel`. With no built weeks, the outline selects the first mock.
  - On mock pages the quick outline shows the mock panel.
  - The Review tab follows its href on mock pages.
  - Reset also calls `Deck.resetMocks()`, and its text reads "This clears your answers, review marks, last position and mock exam attempts."
- Page behaviour follows the spec's sketches: the start page, the question page (map of 50, clock bar, Submit dialog, Clear answer, Flag), the results and the read-only review. Lesson links use `Deck.revisit` when the target is in this file, or else `deck.html#target` with `target="_blank"`. Selectors use `data-role`: `start-timed`, `start-untimed`, `continue-mock`, `restart-mock`, `mock-clock`, `submit-mock`, `confirm-submit`, `keep-working`, `clear-answer`, `flag`, `mock-results`, `review-wrong`, `review-unanswered`, `review-flagged`, `mock-revisit`, `new-attempt`.

- [ ] Implement the shell hooks, then `mock.js`, then the CSS (map of 10 columns, or 5 under 710 px; sticky clock bar; `.mock-*` classes under `.study`).
- [ ] Build and smoke-test: `python deck/build.py`, then open `deck/dist/deck.html#m1-title` and `deck/dist/mock-01.html` and check that the console shows no errors.

### Task 5: Browser tests and screenshots

**Files:**
- Create: `deck/tests/mock.test.mjs`. Modify: `deck/package.json` (`e2e` script).

- [ ] Write the tests:
  - "the outline lists both mocks and opens a mock panel".
  - "question routes need a started attempt".
  - "an untimed attempt keeps answers, flags and clears across a reload, and reveals nothing".
  - "the submit dialog lists blank questions; results match the answers by part and week".
  - "review shows marks, explanation and a lesson link that returns to the mock question".
  - "the timed clock counts down, passes zero without submitting, and results report time used" (with `page.clock`).
  - "closing the page stops the clock".
  - "the stand-alone mock file works offline and links lessons to deck.html".
  - "phones: no horizontal overflow at 390 and 360, the map wraps, Submit reachable".
- [ ] Run `npm --prefix deck run e2e` and expect PASS (the existing suites too).
- [ ] Take screenshots at 1600×900 and 390 px of the start page, a question, the submit dialog, the results and a review, in the scratchpad, and inspect them.

### Task 6: Documents

- [ ] Update `README.md` (deck section, structure, next steps), `CLAUDE.md` and `AGENTS.md` together (files, commands, routes, tests), and set the spec's status to built with placeholder questions.
