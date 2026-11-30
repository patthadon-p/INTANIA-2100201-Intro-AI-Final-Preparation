# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this workspace is

This is a study and teaching project for the final exam of Chulalongkorn's 2100201 Introduction to AI course. Most deliverables are UTF-8 Markdown. The interactive deck in `deck/` is the only code:

- `week-NN-*/knowledge-pool.md`: one study pool per lecture, next to that lecture's sources. These are complete.
- `docs/html-slide-spec/`: the specification the deck is built from. `README.md` covers navigation, bilingual checks, and acceptance criteria. `week-NN.md` holds the per-week storyboards, which are also the source of each week's checks and term list. `source-audit.md` holds the evidence cross-check. These are complete.
- `docs/superpowers/`: design specs and plans for the knowledge pools, Draft C, the Week 9 pilot and expansion, the Week 10 redesign, Week 13, and the mock exams.
- `deck/`: the interactive HTML deck. All six weeks are built in the approved Draft C worked-example design (`docs/ux-ui/selected-design.md`). Week 9 also has phone layouts; Weeks 8 and 10–13 are desktop only. Two 50-question mock exams are built with **placeholder questions**; writing their real questions and the phone and polish phase come next (README.md, "Next steps").

Each week builds to its own HTML file, each mock exam to `mock-0N.html`, and `deck.html` combines every built week and mock into **one self-contained file**. The mock design is `docs/superpowers/specs/2026-11-30-mock-exams-design.md`.

## Deck: commands and architecture

**Build order (user decision, 28 November 2026): every week first, desktop only.** All six weeks now meet this bar at 1600×900; phone or portrait layouts, phone tests and pixel-level polish for Weeks 8 and 10–13 are a later phase. The minimum bar each week met:

- Convert its storyboard checks to the four-choice, Thai-first question format and add its English–Thai term list (the build refuses unconverted weeks).
- Write the lessons, title, and recap in the worked-example structure, with each widget's controls, equation and takeaway.
- The build passes, every route renders without script errors, each lesson's interactions show the storyboard's numbers, and content fits above the footer at 1600×900.
- Keep the existing test suite green. A few behaviour and number tests per week are enough; fuller layout tests come later.

```bash
python deck/build.py                  # write deck/dist/week-NN.html + deck/dist/deck.html
python deck/build.py --week 9         # one week (deck.html is always rewritten)
python deck/build.py --mock 1         # one mock exam (deck.html is always rewritten)
npm --prefix deck install             # once: playwright-core for browser tests
npm --prefix deck test                # node --test core.test.js week10.test.js + python unittest (test_build.py)
npm --prefix deck run e2e             # rebuild, then e2e.test.mjs, study-route.test.mjs and mock.test.mjs in the installed Chrome
node --test --test-name-pattern="c05" deck/tests/e2e.test.mjs   # one browser test (build first)
python -m unittest deck.tests.test_build -k terms                 # one build test
python deck/tools/generate_week10_data.py   # authoring only: regenerate Week 10's data.json
```

- **Build** (`deck/build.py`, standard library only) inlines `src/shell/*.css|js`, each built week's `slides.html` and `widgets.js`, and embedded JSON into `src/template.html`. The JSON holds the course, each week's lesson order, checks and terms, and the week's optional `data.json` fixture (Weeks 9 and 10), which widgets read from `Deck.data.weeks["N"].dataset`. Output must have no external URLs. A week counts as built when `src/weeks/week-NN/slides.html` exists.
- **Week 10's fixture** comes from `deck/tools/generate_week10_data.py`, which needs the pinned NumPy, SciPy and scikit-learn in `deck/tools/requirements-week10.txt`. Only authoring needs them; the build and the deck do not. `week10.test.js` runs Week 10's clustering, PCA and t-SNE helpers (exported from its `widgets.js` under Node) against the committed fixture.
- **The storyboard is the main reference for on-screen wording** (user decision, 29 November 2026): lesson headlines, hooks, quoted labels and takeaways match `docs/html-slide-spec/week-NN.md`. `StoryboardWordingTest` checks the headlines of every built week and the quoted phrases of every week except Week 9, whose storyboard quotes have not yet been checked against its slides.
- **Mock exams** (`docs/html-slide-spec/mock-0N.md`): each holds `**Status:** placeholder|ready`, `**Time:** N minutes`, a `## Blueprint` table and 50 blocks headed `mN-qNN · Answer X · Revisit wNN-cNN` in the weekly check format. A question's week is the week of its `Revisit` lesson. The build refuses a mock unless it has 50 questions in ID order, **20 from Weeks 11–12 and 30 from Weeks 8, 9, 10 and 13** (constants `MOCK_PARTS` in `build.py`), per-week counts equal to the blueprint, real revisit lessons and each answer letter used 10–15 times. Replace placeholder blocks in place and set `Status` to `ready`; no code changes. The question-writing brief, with a fixed slot (lesson, type, answer letter) per question, is `docs/html-slide-spec/mock-question-spec.md`. The mock tests read answers and wording from the built data, so real questions need no test changes. Routes are `#mN-title`, `#mN-q01`…`#mN-q50` and `#mN-results`; they stay out of the weekly Previous/Next order.
- **Checks and term lists are parsed from the storyboard Markdown** (`docs/html-slide-spec/week-NN.md`), so edit questions there, never in code. A malformed check block fails the build with its ID.
- **Shell** (`src/shell/`): `core.js` holds the pure logic (route order, hash parsing, labels, and progress state, where the first answer counts). It runs in Node tests and the browser. `shell.js` holds the router, navigation, the full and quick outline, drawers, keyboard, `localStorage` progress, and the widget lifecycle. It switches `#app` to page mode (`.is-page`) for the outline and question routes, which render as scrolling Draft B study pages under a header with Outline · Practice · Review; lessons keep the stage. `checks.js` holds the problem set (one Thai-first question, its seven-question map and study companion) and the grouped results, which stay a state of the week's seventh question, plus the session-only review groups (missed, unanswered, marked). `mock.js` holds the mock exams: start page, exam mode (answers saved on choice, flags, no feedback until submission), the clock (counts down from `Time`, stops while the page is closed, never submits by itself; untimed counts up), results by part and week, and the read-only review with lesson links (`deck.html#…` in a new tab from a stand-alone mock file). Attempts live under their own key `deck-2100201-mock-v1`, so weekly progress is untouched; the pure attempt, clock and scoring logic is in `core.js`. `figures.js` (`DeckFig`) holds the SVG helpers (`canvas`, `eq`, `text`, `segment`, `node`, `edge` and others), `entropy`/`gini`/`fmt`, report tags, and class markers (triangle = Recheck, dot = Routine).
- **Slides** are hand-written sections in `slides.html`, composed as worked examples: `.headline`, `.premise`, a `.working-area` holding `.working-input` (left) and `.fig-body[data-widget]` (right; `style="--split: 40%"` sets the input share, `.single` drops it), `.equation-band`, `[data-controls]`, the live `.caption` (the one takeaway), a hidden `.notes-content` (original lead, "Why this works" and the full Text version, shown by Notes) and a hidden `aside.sources`. There is no side panel.
- **Widgets** register with `Deck.widget(name, ctx => …)`. `ctx` gives `figure`, `input`, `controls`, `caption(text)`, `equation(html)`, `button(label, fn, {primary, pressed, role, label, parent})`, `group(label)`, `compact()` and `onLayout(fn)`. On every slide entry and every Reset the shell restores the original markup and calls the widget again. Keep state in the widget, render inputs, figure, equation and caption from it, and redraw the figure in `onLayout` without resetting state. Give interactive buttons a `role` (rendered as `data-role`); the e2e tests select by it.
- **Styling:** lesson slides follow `docs/ux-ui/selected-design.md` (white/purple palette, 64/40/36/32 px type on the 1600×900 stage). The outline, problem set and results follow `docs/ux-ui/outline-practice-redesign.md` (Draft B, teal palette, CSS-px page layout scoped under `.study`, local Segoe UI for English and Leelawadee UI for Thai). Desktop SVGs are drawn at natural size with `DeckFig.canvas` (one unit = one stage px, labels 32 px). Week 9 also has phone geometry (320 units, 22 px labels, breakpoint `(max-width: 899px), (orientation: portrait)`); new weeks draw desktop geometry only for now, and phones simply scale those drawings down. Equations come from `DeckFig.eq([...terms])` and break only between terms; join log terms with `&nbsp;`. New font sizes must use a `--fs-*` token, never a bare `calc(N * var(--u))`. TH SarabunPSK lacks arrows, Greek letters, sub- and superscripts and ŷ; the `Deck Symbols` face (second in `--font`) draws only those from the installed Segoe UI via `local()` and `unicode-range`. Write them as ordinary characters (h₀, →, Σ). If new content uses another character the font lacks, `SymbolFaceTest` names it; widen the range rather than embedding a font.
- **Tests:** hash routing is asynchronous, so in e2e tests wait with `settled(page, id)` or `shown(locator)` after a navigation, not `isVisible()`. Week 9 has full layout tests (stacking above the footer, `minSvgText` label sizes, phone overflow, touch targets); new weeks need only behaviour and number tests for now. Weeks 8, 10 and 13 also run `drawingProblems` over every state their buttons reach: it fails on shapes cut off at the drawing's edge, lines through labels, free labels resting on a box, arrowheads, labels or class marks painted over by a later shape, and class marks under 10 px. Draw arrows after the boxes they enter, or stop them short as Week 13's `arrow()` does, and add a week to that test once its drawings pass. Screenshot new slides at 1600×900, initial and revealed, before calling them done; phone screenshots are deferred. `study-route.test.mjs` covers the outline, quick outline, problem set, grouped results and review sessions at desktop, 390 and 360 px; it selects by `data-role` (`continue-practice`, `see-results`, `nav-results`, `review-missed`, `after-results` and others). `mock.test.mjs` covers the mock exams (start, exam mode, submission, results, review, the clock with `page.clock`, the stand-alone file and phones), selecting by `data-role` (`start-timed`, `submit-mock`, `confirm-submit`, `review-wrong`, `mock-revisit` and others).

## Week numbering

Folders and IDs use **teaching weeks 8–13**, which correspond to **syllabus weeks 9–14**. Naive Bayes is teaching Week 8. Always use teaching-week numbers in files and IDs.

## Source hierarchy (most important rule)

1. `video_transcript.txt` is the primary evidence for what a lecture covered and emphasized. The transcripts are auto-generated **Thai** captions with speaker prefixes and `===== <clip> =====` headers (Weeks 8–10 contain several clips). Captions often mishear terms. Resolve unclear wording from the slides or nearby context, and record the issue when it affects a formula, number, or exam claim.
2. `lecture-slide.pdf` confirms notation, figures, and wording. Only Weeks 10–13 have one. **Weeks 8 and 9 have no slide PDF**, and the materials must say so instead of inventing slide content.
3. `2100201_Final_Exam_Knowledge_Base.md` is a secondary, AI-assisted recap from a friend. Use it as a cross-check only. It **does not establish** lecture or exam coverage, and its "receiving AI" instructions describe that earlier compilation, not this project.

Leave the transcripts, PDFs, syllabus, and the friend's recap unchanged.

### Known source errors

`docs/html-slide-spec/source-audit.md` lists errors in the lecture slides and their corrections. Examples:

- W11 P 33 gets the direction of cross-entropy wrong.
- W11 P 34 conflates SSE and MSE.
- W12 P 25 says BatchNorm makes activations Gaussian.
- W10 uses squared-distance and eigenvalue wording that needs care.

Follow the audit and do not reintroduce these errors. The audit also has a **numerical checkpoint table** for each week. Recheck any edited arithmetic against it.

### Exam facts

The README "Exam setup" table is the reference. In summary:

- **Student-reported:** the final has 50 four-choice questions in 2 hours, written primarily in Thai, and **no coding questions in any week**. At most, a question may assume basic Python reading (if-else, loops, arithmetic, simple functions), and even that is unlikely.
- **Lecturer-stated** (W12 T 624–630 and W12 P 75): the part set by the Weeks 11–12 lecturer has 20 questions. They cover theory and calculation: architectures, loss, training, regularization, sizes, parameter counts, and receptive fields.
- The other 30 questions come from Weeks 8, 9, 10, and 13. Their split by topic, and the allowed aids, are unknown.

Practice material should therefore be concepts and hand calculations. Python is optional practice only.

## Citation and labelling conventions

The storyboards and audit use these citation codes:

| Code | Meaning |
| --- | --- |
| **T** | 1-based line number in that week's transcript, counting clip headers and blank lines. |
| **P** | 1-based *physical* PDF page, which can differ from the printed slide number. A prefixed week, such as `W12 P 75`, points to another week. |
| **K** | A section of the friend's recap. |
| **S** | Supplemental: an invented scenario, a numerical illustration, or a standard clarification. |

The pools cite sources inline, for example `video_transcript.txt:330–520`. They label claims as **Lecturer-stated**, **Study priority**, **Enrichment**, **Supplemental**, or **Optional**.

All environmental scenarios are synthetic: water samples, air quality, canal drone images, and rain or pump logs. They make no regulatory or field-validation claims. The Week 11 lab target was actually rainfall. The pool's air-quality case is a teaching adaptation.

## Structure invariants

### Knowledge pools

Every pool has the same seven `##` headings, in this order:

1. Source and exam notes
2. Start here
3. Core topics
4. Worked example
5. Practice
6. Slide activity
7. Answer key

IDs follow these patterns:

- Topic IDs: `wNN-<topic>`, such as `w09-information-gain`, set as `<a id="…">` anchors.
- Practice and activity IDs: `wNN-<topic>-practice-N` and `wNN-<topic>-activity-N`.
- Answer anchors: `answer-<id>`.

Each Python snippet runs on the Python 3 standard library unless it declares a dependency, and it includes its input and its expected output as a comment. Code is an optional teaching aid in every week, and exam-style practice uses hand calculation.

### Storyboards

Each week has the following screens:

- One title, `wNN-title`
- Twelve content slides in most weeks, with 19 in Week 9 and 15 in Week 10. The builder derives lesson order from the HTML sections. In Weeks 9 and 10 the added lessons keep new route numbers, so route numbers no longer follow teaching order: Week 9 teaches `01–04, 13, 05–10, 14, 15, 11, 12, 16–19` and Week 10 teaches `01–03, 13, 14, 05, 04, 06–11, 15, 12`. On-screen labels use the teaching position ("Content 5 of 19"), not the route number.
- One conclusion, `wNN-summary`
- Seven conceptual checks, `wNN-q01`…`wNN-q07`

Across the deck that makes 82 content slides and 42 checks. The deck landing route is `#outline`. The two mock exams add 2 × 50 questions on their own routes.

Checks are **four-choice questions that open in Thai**, matching the exam, with an English toggle. Their storyboard format is defined in the "Question format" section of `docs/html-slide-spec/README.md`. Each check is a block headed `wNN-qNN · Answer X · Revisit wNN-cNN`, with Thai and English columns for the prompt, choices A–D, the explanation, and feedback for each wrong choice. All six weeks are converted (the build refuses an unconverted week). An optional second revisit target, `Revisit wNN-cNN, wNN-cNN`, appears as a link in the explanation. Each week also has an English–Thai term list.

Any new or edited check needs both languages, with the same data, notation, choice order, and answer in each. Thai copy keeps the English technical terms the lecture uses. The deck chrome and the teaching slides are in English.

The approved visual design for lessons is `docs/ux-ui/selected-design.md` (Draft C, worked example); the outline, problem set and results follow `docs/ux-ui/outline-practice-redesign.md` (Draft B, study route). Together they supersede the visual template in `docs/html-slide-spec/README.md`, and `docs/ux-ui/current-design.md` is historical. TH SarabunPSK is assumed to be installed on every learner's device. Reference it by name and never embed, subset, or commit the font files.

## Git workflow

The repository uses `main` with short-lived branches named `<type>/<topic>`, for example `docs/align-with-final-exam`. Merge them into `main` with `git merge --no-ff`, then delete the branch. Branches stay local.

- `main` is pushed to two GitHub remotes, `origin` and `intro-ai-final`. Push only when the user asks. Fetch both first and confirm local `main` is not behind either, then run `git push origin main` and `git push intro-ai-final main`.
- Commit messages follow Conventional Commits: `type(scope): subject`. Types in use are `docs`, `chore`, and later `feat` and `fix`. Scopes in use are `sources`, `pools`, `slides`, `audit`, and `readme`.
- Split work into focused commits, one logical change each. Never commit everything in one commit.
- `.gitattributes` normalizes text to LF. The transcripts were committed as LF without changing any line, so T line numbers are unaffected.
- `git merge -F -` cannot read the message from stdin. Write the merge message to a file in the scratchpad instead.
- Other agents may work in parallel. `git worktree list` shows their checkouts (for example under `~/.codex/worktrees/`). Leave those worktrees and their branches alone, and expect `main` to move while a branch is open: Weeks 8, 10 and 13 were merged while Week 11 was in progress.

## Working with the files

The shell is Windows with a path that contains spaces, so quote paths. For example:

```bash
cd "/c/Users/pun/Desktop/CU/CEDT-Y3-S1/2100201 Intro to AI/final"

# Look up a transcript citation (T 624–630)
sed -n '624,630p' week-12-cnn/video_transcript.txt

# Count the distinct storyboard screen IDs (expect 136 = 6 × (1 + 1 + 7) + 4 × 12 + 19 + 15)
grep -ohE 'w[0-9]{2}-(c[0-9]{2}|q[0-9]{2}|title|summary)' docs/html-slide-spec/week-*.md | sort -u | wc -l

# Find duplicate anchors across the pools (expect no output)
grep -ohE 'id="[^"]+"' week-*/knowledge-pool.md | sort | uniq -d
```

- Read Thai transcripts with the Read tool or Bash. PowerShell 5.1's default encoding can garble UTF-8 Thai text.
- The system Python (3.13) does **not** have `pypdf` or `pypdfium2`. Install them before extracting PDF text or rendering a page. `pypdf` page indices are 0-based, so physical page P is `reader.pages[P-1]`. Use `pypdfium2` to view a page when text extraction garbles a diagram or formula.
- `rg` is not on the Bash PATH, so use the Grep tool or `grep`.
- Keep scratch extracts and snippet test runs outside the week folders and `docs/`.
- `AGENTS.md` holds the same guidance for Codex. Edit `CLAUDE.md` and `AGENTS.md` together; only their title and opening line differ.
