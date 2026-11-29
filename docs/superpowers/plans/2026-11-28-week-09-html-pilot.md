# Week 9 HTML Pilot Implementation Plan

**Status:** Implemented and merged on 28 November 2026 (merge `5259873`); the task checkboxes below were not ticked during execution. The [Draft C redesign](2026-11-28-draft-c-slide-redesign.md) later replaced its visual layout, the [Draft B study route](../../ux-ui/outline-practice-redesign.md) replaced its outline, check cards and end panel, and the [Week 9 expansion](2026-11-29-week-09-decision-tree-expansion.md) took the chapter from twelve lessons to nineteen. The build, routes, saved-progress schema and first-answer scoring it set up remain in use by all six weeks.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the shared deck shell and the complete Week 9 chapter as a single self-contained HTML file. The build must later combine all six weeks into one file.

**Architecture:** The shell (CSS, router, navigation, storage, check cards) and each week's content live in separate source files. A standard-library Python build script inlines them into `deck/dist/week-NN.html` and `deck/dist/deck.html`. The check questions and term lists are parsed from the storyboard Markdown, so the storyboard stays the single source of truth. Content slides are hand-written HTML, with one small JavaScript widget per interactive figure.

**Tech Stack:**
- Plain HTML, CSS, and ES2020 JavaScript, with no runtime dependencies.
- Python 3 standard library for the build script and its unit tests.
- `node --test` for the pure logic.
- `playwright-core` with the installed Chrome (`channel: "chrome"`) for browser tests. It is a dev dependency only.

**Spec:** [Interactive HTML slide specification](../../html-slide-spec/README.md) and the [Week 9 storyboard](../../html-slide-spec/week-09.md).

## Global Constraints

- **Font:** `font-family: "TH SarabunPSK", "Leelawadee UI", "Thonburi", "Noto Sans Thai", Tahoma, sans-serif`. No font files are embedded or committed.
- **Colors:**
  - canvas `#F5FAFC`
  - ink `#102B3F`
  - figure surface `#FFFFFF`
  - data or selection `#006C66`
  - contrasting result `#983A21`
  - secondary text and rules `#4D6875`
  - Always pair color with a mark, outline, or label.
- **Wide stage:** 1600 × 900.
  - Headline 64–72 px, explanation 38–42 px, diagram and controls 30–34 px, citation 26–30 px.
  - Line height 1.30 for English and 1.45 for Thai.
- **Narrow layout:** at most 899 CSS px wide, or portrait. Primary copy is at least 22 px. There is no horizontal page scroll at 360 px.
- **Routes:** `#outline`, `#wNN-title`, `#wNN-c01`…`#wNN-c12`, `#wNN-summary`, `#wNN-q01`…`#wNN-q07`. Mock exams later use `#m1-q01`. The end panel is a state of `qNN-q07`, not a route.
- **Checks:**
  - Each check opens in Thai.
  - The toggle reads **English** while Thai is shown and **ภาษาไทย** while English is shown.
  - The first checked answer counts.
  - The end panel shows correct-on-first-try, answered, unanswered, and marked counts.
- **Text budget:** a headline of at most 8 words and at most 35 words of always-visible teaching prose per content slide.
- **Interaction:** every example follows predict or inspect, then act, then reveal, then explain.
  - The controls are click and keyboard. A **Reset** control restores the starting state.
  - A live caption describes each state, and a **Text version** gives the result in words.
- **Output:** the build output is one HTML file with no external URLs. `deck/dist/` is git-ignored.

## Review Focus

- **Storage blocked** (private mode or `file://` quirks): the deck still works for the session. *Test:* e2e with `localStorage` throwing.
- **Unknown or malformed hash** (`#w09-c13`, `#foo`, `#w10-c01` before Week 10 is built): the deck goes to the outline with a short message. *Test:* e2e in Task 3.
- **Arrow keys inside radio groups or widget controls:** they must not change slides. *Test:* e2e in Task 4.
- **Language switch after checking an answer:** the selected choice, the result, and the feedback stay. Only the language changes. *Test:* e2e in Task 4.
- **Revisit and return:** the check's choice and result are restored after **Back to check**. *Test:* e2e in Task 4.

---

## File map

| Path | Responsibility |
| --- | --- |
| `deck/build.py` | Parse the storyboards, inline the sources, and write `dist/`. |
| `deck/src/template.html` | The document skeleton, with `/*{{CSS}}*/`, `<!--{{SLIDES}}-->`, `{{DATA}}`, and `/*{{JS}}*/` slots. |
| `deck/src/course.json` | The six weeks, each with a number, folder slug, and title. |
| `deck/src/shell/shell.css` | Tokens, the stage and narrow layouts, chrome, drawers, cards, and shared figure styles. |
| `deck/src/shell/core.js` | Pure logic: IDs, routing, labels, and the progress state. It runs in Node and in the browser. |
| `deck/src/shell/figures.js` | DOM and SVG helpers, entropy and Gini, and report-card rendering. |
| `deck/src/shell/shell.js` | The router, navigation, outline, drawers, keyboard, storage, widget lifecycle, and revisit. |
| `deck/src/shell/checks.js` | The check card and the end panel. |
| `deck/src/weeks/week-09/slides.html` | The title, c01–c12, and summary sections, with sources and text versions. |
| `deck/src/weeks/week-09/widgets.js` | The twelve interactive figures. |
| `deck/tests/test_build.py` | Parser and output tests. |
| `deck/tests/core.test.js` | Tests for `core.js`. |
| `deck/tests/e2e.test.mjs` | Browser tests against `dist/week-09.html`. |
| `deck/package.json` | The dev dependency and the scripts. |

## Interfaces

- **`build.py`**
  - `parse_checks(md: str) -> list[dict]`. Each dict holds `{id, answer, revisit, th: {prompt, choices: {A..D}, why, feedback: {letter: text}}, en: {…}}`. Cell text is HTML-escaped, then `**b**` becomes `<strong>` and backticks become `<code>`.
  - `parse_terms(md: str) -> list[dict]`. Each dict holds `{en, heard, th, explain, slide}`.
  - `build(weeks: list[int] | None, out_dir: Path) -> list[Path]`.
- **Embedded data:** `<script type="application/json" id="deck-data">{"course": [{"week", "slug", "title", "built"}], "weeks": {"9": {"title", "checks", "terms"}}}</script>`. Every `</` is escaped as `<\/`.
- **`DeckCore`**
  - `weekIds(week)`
  - `parseHash(hash, known)`, which returns `{id, unknown}`
  - `neighbors(id, order)`, which returns `{prev, next}`
  - `describe(id)`, which returns `{week, kind, index, total, label}`, with labels such as `"Week 9 · Content 4 of 12"` and `"Week 9 · Check 2 of 7"`
  - `emptyState()`, `restore(raw)`, and `recordAnswer(state, qid, choice, correct)`, which keeps the first answer
  - `toggleMark(state, qid)` and `setLast(state, id)`
  - `weekSummary(state, qids)`, which returns `{correct, answered, unanswered, marked, incorrectIds, markedIds}`
- **Widgets:**
  - Register with `Deck.widget(name, mount)`. The `mount(ctx)` function receives `ctx = {figure, controls, caption(text), button(label, onClick, opts), slide}`.
  - The shell restores the original markup of `figure` and `controls`, then calls `mount` again on every slide entry and every **Reset**.

## Tasks

### Task 1: Build pipeline and storyboard parsing
- [ ] Write the failing tests in `test_build.py`:
  - Week 9 parses to 7 checks with answers `C A B D C A B`.
  - `w09-q04` has the English choice D `"About 0.311 bits"` and Thai feedback for A, B, and C.
  - The term list has 17 rows, and the first `en` is `decision tree`.
  - The output contains `id="deck-data"`, has no `http://` or `https://` in `src=` or `href=`, and has valid embedded JSON.
- [ ] Implement the parser, the template, `course.json`, and the build. The command `python deck/build.py` writes `deck/dist/week-09.html` and `deck/dist/deck.html`. Ignore `deck/dist/` and `node_modules/`.
- [ ] Run `python -m unittest discover -s deck/tests -v`. All tests pass. Commit `feat(build): …`.

### Task 2: Core logic
- [ ] Write the failing tests in `core.test.js`:
  - `weekIds(9)` has length 21, starts with `w09-title`, and ends with `w09-q07`.
  - `parseHash("#w09-c13", known)` returns `{id: "outline", unknown: true}`, and `parseHash("", known)` returns `{id: "outline", unknown: false}`.
  - `describe("w09-c04").label` is `"Week 9 · Content 4 of 12"`.
  - `recordAnswer` keeps the first answer and correctness after a second answer.
  - `restore("{bad")` returns the empty state.
  - The `weekSummary` counts are right.
- [ ] Implement `core.js` as a browser global that also sets `module.exports`.
- [ ] Run `node --test deck/tests/core.test.js`. All tests pass. Commit `feat(shell): …`.

### Task 3: Shell, layout, and navigation
- [ ] Write the e2e tests:
  - The landing page is the outline. It shows six weeks, and Week 9 is linked.
  - Next and Previous follow the sequence, and the location label updates.
  - An unknown hash shows the outline message.
  - The arrow keys navigate from the shell.
  - **Escape** closes the Sources drawer and returns focus to its trigger.
  - **Resume last slide** appears after a visit.
  - Blocked storage still allows navigation.
  - At 360 px, `scrollWidth <= clientWidth`.
- [ ] Implement `shell.css`, `shell.js`, and `figures.js` to the constraints above.
- [ ] Run `npm --prefix deck test`. All tests pass. Commit.

### Task 4: Check cards and end panel
- [ ] Write the e2e tests:
  - `#w09-q01` opens in Thai (`lang="th"`), with the toggle reading `English`.
  - Selecting C and checking it shows the correct result. Switching to English keeps C selected and shows the English explanation.
  - On `w09-q04`, a first answer of A, then D, records an incorrect first try.
  - **Next** from q07 opens the end panel with the expected counts.
  - **Review this idea** goes to `w09-c06` and shows **Back to check**, which restores the answer.
  - The arrow keys inside the radio group do not change the slide.
- [ ] Implement `checks.js`.
- [ ] Run the tests. All pass. Commit.

### Task 5: Week 9 title, c01–c06, and summary
- [ ] Write the e2e tests for each widget's final caption:
  - c02: `Routine` at reading 5 and `Recheck` at 6.
  - c03: 4 and 8 tests.
  - c04: `0.811` at 2 R.
  - c05: Flag gives children `0` and `0`.
  - c06: weighted `0.689`.
- [ ] Implement the slides and widgets from the storyboard rows. Use the synthetic E card: flagged No, Morning Yes.
- [ ] Run the tests. All pass. Commit.

### Task 6: Week 9 c07–c12
- [ ] Write the e2e tests:
  - c07: gains `1`, `0`, and `0.311`.
  - c08: majority Routine `4/6`.
  - c09: gain ratios `1` and `½`.
  - c10: Gini `0.375` at 25%.
  - c11: validation `85%` at depth 2.
  - c12: outputs `Recheck`, `Routine`, `Recheck`.
- [ ] Implement them.
- [ ] Run the tests. All pass. Commit.

### Task 7: Visual review and docs
- [ ] Screenshot every Week 9 route at 1600 × 900 and at 390 × 844. Fix clipping, overlap, and text-budget overruns.
- [ ] Update README "Before building" and add the build and test commands to `CLAUDE.md`. Commit, then merge `feat/week-09-pilot` into `main` with `--no-ff`.
