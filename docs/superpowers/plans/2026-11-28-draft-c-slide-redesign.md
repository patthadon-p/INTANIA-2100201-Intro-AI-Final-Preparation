# Draft C Lecture Slide Redesign Implementation Plan

**Status:** Implemented for Week 9 and the shared shell on 28 November 2026 (Tasks 1–6; the checkboxes below were not ticked). Weeks 8 and 10–13 were then built in the same design by 29 November 2026, desktop-first as the scope update in the [selected design](../../ux-ui/selected-design.md) allows; phone support and polish for them come later. The outline, Question, Checked question and Results screens in this plan were later replaced by the [Draft B study route](../../ux-ui/outline-practice-redesign.md), and Week 9 has since grown to nineteen lessons.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. The user has chosen Claude for the later implementation session; this document does not start implementation or authorize delegation.

**Goal:** Recompose the existing offline HTML deck as the selected Draft C worked-example slides while preserving academic content, routes, interaction states and scored progress.

**Architecture:** Keep the Python build, vanilla JavaScript shell, hand-authored slide HTML and registered widgets. Change their presentation in place: a premise, aligned inputs/figure, equation or trace band, controls and one live takeaway. Reuse the existing dialog mechanism for Notes and long question feedback; retain the pure route/scoring model.

**Tech Stack:** Existing Python standard-library build; HTML/CSS/JavaScript without runtime dependencies; Node tests, Python unittest and the installed Chrome through the existing `playwright-core` dev dependency.

**Spec:** [Selected design — Draft C](../../ux-ui/selected-design.md). Read it first. The [original C brief](../../ux-ui/drafts/c-worked-example.md) and [interactive C preview](../../ux-ui/drafts/index.html?design=c&slide=entropy) illustrate composition, not production routing or initial widget values.

## Global constraints

- Reference stage: 1600 × 900, 16:9; proportional fit, letterbox when needed.
- Font: TH SarabunPSK regular/bold; no embedded or committed font files. Fallback stack: `"TH SarabunPSK", "Leelawadee UI", "Thonburi", "Noto Sans Thai", Tahoma, sans-serif`.
- Selected colors: white `#FFFFFF`, ink `#292848`, accent `#62539D`, tint `#F0EDF8`, secondary `#5A5972`, rule `#DCD8E8`. Routine remains teal `#006C66`; Recheck remains rust `#983A21`.
- Desktop heading 64 px, main copy/equation/takeaway 40 px, premise 36 px when useful, displayed diagram labels 32–36 px, controls 30–32 px, prompt/choices 40/32 px, footer 26–28 px. English/Thai line height 1.30/1.45.
- Reflow below 900 CSS px wide or on a portrait viewport. Phone: side margin 20 px, heading 32 px, body/equation/takeaway 24 px, labels/choices at least 22 px, touch targets at least 44 × 44 CSS px.
- Preserve all twelve Week 9 lessons, seven bilingual questions, title, recap and question-7 results state; keep the other weeks unbuilt. Preserve every route, revisit mapping, question datum, option order, answer and explanation.
- Keep the existing `deck-2100201-v1` storage key and progress schema. First checked answer counts; storage may be unavailable; deep links take priority over resume.
- One self-contained offline HTML file; no external fonts, libraries or images. Do not copy prototype routing, sample results or its default 4/8 entropy mixture into production.
- This plan supersedes the old pilot plan only for this redesign. The source audit and storyboards control content. The selected design controls presentation.

## Review focus

1. A two-line heading or the longest Thai choice/feedback must remain readable without clipping or smaller type — Tasks 1 and 4.
2. Existing saved answers, a direct question URL and blocked localStorage must keep working — Tasks 2 and 4.
3. A reveal followed by Reset, navigation away/back or a phone/desktop resize must not leave a stale equation or lost widget state — Tasks 2, 3 and 5.
4. A 0%/100% class mix must produce zero entropy without evaluating log(0); the reading exactly equal to 5 must follow No — Task 3.
5. Keyboard-only interaction inside widgets, a phone More menu and nested feedback/notes access must restore focus and never trigger accidental route navigation — Tasks 2, 4 and 5.

## Source files and boundaries

| File | Planned responsibility |
| --- | --- |
| `deck/src/template.html` | Footer tools; Notes, mobile tools and feedback dialog markup; no permanent top bar |
| `deck/src/shell/shell.css` | C tokens, stage grid, worked-example regions, button states, overlays and responsive layouts |
| `deck/src/shell/shell.js` | Notes and mobile tool actions, current-screen enablement, widget equation lifecycle, grouped outline/term presentation |
| `deck/src/shell/checks.js` | Full-width questions, checking actions, localized feedback overlay, readable real result rows |
| `deck/src/shell/figures.js` | Shared SVG label/mark helpers where adaptation is useful; preserve math helpers |
| `deck/src/weeks/week-09/slides.html` | All twelve lesson compositions, title, recap, preserved full notes and sources |
| `deck/src/weeks/week-09/widgets.js` | Current-state equations/traces, figure composition and responsive drawings; preserve algorithms/data |
| `deck/tests/e2e.test.mjs` | Behavioral regressions and representative layout checks; keep existing numerical assertions |
| `deck/tests/test_build.py` | Offline output/section integrity; change only if a structural assumption needs updating |
| `docs/html-slide-spec/README.md`, `CLAUDE.md` | Replace obsolete presentation guidance with a link to the selected design after implementation |

Do not change `core.js`, `core.test.js`, `build.py` or the storyboard questions unless a demonstrated need arises. Existing helpers and dependency order are sufficient. No new runtime modules or dependencies are planned.

## Task 1: Establish the C composition and tokens

**Files:** Modify `shell.css`, Week 9 `slides.html`; test in `e2e.test.mjs`.

**Interfaces:** Retain `.headline`, `.fig-body[data-widget]`, `.caption`, `[data-controls]` and `aside.sources`. Introduce `.premise`, `.working-area`, `.working-input`, `.equation-band` and hidden `.notes-content` as presentation hooks. `.caption` becomes the sole visible live takeaway. Do not remove DOM hooks that existing widgets/tests consume.

- [ ] Add a representative layout regression for `w09-c04` and a two-line heading: heading, premise, working area, equation, controls and takeaway are displayed in that order; visible content ends above the footer at 1600×900. Run it against the old layout and confirm the new composition assertion fails.
- [ ] Add C tokens and the open two-region layout. Make c04 the first reference implementation; remove its graph-paper treatment and permanent `.panel`. Preserve the original lead/detail copy in its premise/notes rather than deleting it. Keep full input controls.
- [ ] Render c04 at its original initial state and 4/8 revealed state. Inspect both: readable type, correct mixture, substituted arithmetic and no overlap. Set formula labels using a reliable subscript representation; avoid the prototype's font fallback artifacts.
- [ ] Run `python deck/build.py --week 9`, then the focused c04 browser tests. Expected: layout and existing `.811`/Reset assertions pass. Keep the reference screenshots for later comparison.
- [ ] Commit this cohesive reference layout when its checks pass, using `feat(slides): establish worked-example composition`.

## Task 2: Footer tools, Notes and equation lifecycle

**Files:** Modify `template.html`, `shell.js`, `shell.css`; test in `e2e.test.mjs`.

**Interfaces:** Move existing `#btn-outline`, `#btn-terms`, `#btn-sources`, `#nav-prev`, `#nav-next`, `#where` into the footer without changing IDs. Preserve `#crumb` as visually hidden metadata if current code still writes to it. Add `#btn-notes`, `#dlg-notes`, `#dlg-notes-body`, `#btn-more`, `#dlg-tools`. Reuse `openDialog(dlg, trigger)` and `setupDialog(dlg)` for focus management.

Extend the existing widget context with **`ctx.equation(text: string): void`**, setting the current slide's `.equation-band` text without a separate live announcement. `ctx.caption(text)` remains the live takeaway. Cache and restore equation content alongside figure/controls/caption in `mountSlide(section)` so Reset and reentry restore the same starting state. Widgets update both from the same render function.

- [ ] Add regressions: Notes exposes the complete c04 explanation and Text version; Escape returns focus to Notes; lesson navigation changes Notes content; the outline disables lesson Notes; an open dialog cannot silently retain another slide's content. Verify these fail before adding the feature.
- [ ] Add footer tools and Notes. Keep one set of tool IDs; on mobile, More exposes the existing Terms/Sources controls. Close the tools dialog before opening another dialog and return focus to a connected visible trigger. Do not depend on two simultaneous modals or duplicate button IDs.
- [ ] Implement the context extension and original-markup restoration. Confirm Reset does not change `Deck.state().checks`. Preserve the existing route and storage code.
- [ ] Group outline links and remove duplicate item numbering. Render complete Terms entries as readable rows preserving every original field and slide link. Keep Sources' unavailable-PDF notice and question-to-lesson mapping.
- [ ] Check keyboard focus, More → Terms → Escape, blocked storage, resume, direct links and browser Back/Forward using existing/focused e2e tests. Expected: all pass and progress data is unchanged. Commit as `feat(slides): add footer notes and equation lifecycle`.

## Task 3: Apply C to all twelve lessons, title and recap

**Files:** Modify Week 9 `slides.html`, `widgets.js`; modify `figures.js` only for reusable drawing helpers; test in `e2e.test.mjs`.

**Interfaces:** Reuse the widget names registered through `Deck.widget(name, mount)` and existing `data-role` values. Use Task 1's markup and Task 2's context. Put formulas/traces in `.equation-band`; retain `.caption` for the result in words.

- [ ] Keep/add assertions for each row of the selected design's twelve-lesson checklist. In particular: c02 reading 5/6 → Routine/Recheck; c04 all five mixtures → 0/.811/1/.811/0; c06 equal/weighted → .459/.689; c07 gains 1/0/.311 on their stated parents; c10 `.811/.375` at 25%; c11 validation 70/85/65%; c12 R/U/R.
- [ ] Verify new equation/state assertions fail before wiring each widget. Preserve the existing successful numerical behavior; do not rewrite correct entropy, gain or scoring algorithms to fit the layout.
- [ ] Recompose c01–c12. Inputs belong on the left and figure/comparison on the right where useful; broad trees may use a narrower input area. Keep data transitions explicit, all role terminology accessible, and every original explanatory detail/citation in Notes/Sources.
- [ ] Update each render path to set its equation/trace plus takeaway. Show a prompt or unevaluated operation before an existing reveal; do not add D's global stages. For c06 clearly label the equal average as incorrect. For c07 distinguish the four-report and eight-report parents. At p=0 or 1, display zero's contribution without a log(0) term.
- [ ] Recompose title and recap; retain Start week, Start check, Review slides and Terms. Keep optional Iris/Python context on c12 and full pre-/post-pruning explanation on c11.
- [ ] Run all existing Week 9 widget e2e tests. Inspect initial/revealed desktop screenshots of c02, c04, c06, c07, c10–c12 and recap. Expected: numerical/interaction tests pass, equations agree with takeaways, effective labels remain at least 32 stage px and every region fits. Commit as `feat(slides): recompose week nine as worked examples`.

## Task 4: Full-width checks and real results

**Files:** Modify `checks.js`, `template.html`, `shell.css`; test in `e2e.test.mjs`.

**Interfaces:** Retain `[data-check-region]`, question radio names/values, `.lang-toggle`, action `data-role` values and results `[data-count]` hooks. Continue using `Core.recordAnswer`, `Core.toggleMark`, `Core.weekSummary` and `Deck.revisit`. Add a localized explanation control `[data-role="explanation"]` and a focus-managed `#dlg-feedback` whose content is rebuilt from the current question/language/latest answer.

- [ ] Add regressions for the full-width prompt/choices/action layout, longest Thai question and localized feedback opening. Assert incorrect-choice feedback, correct-answer explanation and any first-answer statement all remain accessible. Existing first-answer/language/revisit tests must stay green.
- [ ] Recompose `renderCard(section, qid, keepFocus)` into prompt, four answer rows, actions and brief result. Place the full feedback in the dialog without dropping any existing messages. Preserve the exact storyboard strings and radio behavior. Checking announces a short result; opening the explanation reveals the detailed reasoning.
- [ ] Verify wrong A → check → later C → check still records first=A, correct=false; language switch preserves the answer, result and mark. Review this idea and Back to check restore the same card. Test a reload with existing saved state and a fresh context where each card opens in Thai.
- [ ] Restyle `openEnd(qid)` using actual state, concise counts and seven linked rows with separate status text. Retain its q07 state and existing Next/Previous behavior; no new results route. Test all unanswered and all correct/unmarked cases: empty review actions explain why there is nothing to review.
- [ ] Run check-card/end-panel e2e tests and inspect Thai/English, correct/incorrect feedback and results screenshots. Expected: no clipped copy, no overwritten first score, all seven rows remain accessible. Commit as `feat(slides): simplify checks and results layout`.

## Task 5: Recompose phone figures and harden accessibility

**Files:** Modify `shell.css`, Week 9 `widgets.js`, and `figures.js` as needed; test in `e2e.test.mjs`.

**Interfaces:** Use the production breakpoint `(max-width: 899px), (orientation: portrait)` for both CSS and any drawing selection. Keep one widget state and one accessible control set per slide. Recompose SVG geometry on breakpoint change without resetting inputs or progress; do not call the full widget Reset to resize it.

- [ ] Add phone layout assertions at 390×844 and 360×800: no horizontal page overflow; touch targets at least 44×44; effective SVG text (font size multiplied by its screen transform) at least 22 CSS px; bottom content can scroll entirely above fixed navigation.
- [ ] Add a state-preserving resize test: select c04 r=2, resize desktop → phone → desktop, and assert `.811` remains in both equation and takeaway. Repeat a representative tree path and reveal/Reset state. Test portrait 900×1200 and a wide laptop viewport to cover both breakpoint branches.
- [ ] Stack working regions, equation and controls; wrap arithmetic by complete terms. Redraw tree, entropy/Gini plots, weighted children and dense c12 elements for the available phone width. Use a branch-focused view where necessary and retain the full text equivalent. Do not use a 600 px minimum-width figure.
- [ ] Verify complete keyboard use, radio arrow behavior, Escape/trigger restoration, reduced motion and fonts with Thai tone marks. Check primary-disabled hover, selected-toggle borders and label/value placement. Fix inaccessible states without altering the academic content.
- [ ] Run focused responsive/accessibility e2e tests. Inspect c02/c04/c06/c10/c12 and the longest Thai question at both phone widths; also read Notes and feedback sheets to the bottom. Expected: all assertions pass and no content is hidden under navigation. Commit as `fix(slides): adapt worked examples for phone reading`.

## Task 6: Verify the build and leave one consistent handoff

**Files:** Existing tests; `docs/html-slide-spec/README.md`, `CLAUDE.md`; add implementation screenshots under a distinct directory such as `docs/ux-ui/implemented-c/`, not over the original draft references.

- [ ] Run `npm --prefix deck test`. Expected: Node and Python suites finish with zero failures.
- [ ] Run `npm --prefix deck run e2e`. Expected: the rebuilt Week 9 passes the existing behavioral/numerical suite and new layout/focus regressions in installed Chrome. If a selector or obsolete full-feedback placement assertion changed, adapt it while preserving the same user-behavior guarantee; never remove a numerical or scoring assertion to get a pass.
- [ ] Confirm both generated `week-09.html` and combined `deck.html` open via `file://`, include every original route and question, and make no external asset requests. Check core build invariants through `test_build.py`; add an assertion there only if coverage is actually missing.
- [ ] Review all twelve lessons against `selected-design.md`'s content checklist, plus full question copy, glossary and source notices. Compare the finished C layout against the selected reference, not A/B/D.
- [ ] Check future Week 12 dense-grid requirements from its existing storyboard against the chosen layout. Use a temporary synthetic layout fixture if needed, without creating a built week or new academic claims. Record any remaining layout limitation before rollout.
- [ ] Update shared visual-spec guidance and `CLAUDE.md` to point to `selected-design.md`. Keep `current-design.md` explicitly historical. Document what was implemented and the commands/screenshots actually verified. Commit as `docs(slides): record worked-example redesign verification`.

## Handoff to Claude

Suggested opening instruction:

> Implement the approved Draft C design in `docs/ux-ui/selected-design.md` using `docs/superpowers/plans/2026-11-28-draft-c-slide-redesign.md`. Start with the existing Week 9 deck and preserve all content, routes, question copy, scoring and saved progress. The prototypes under `docs/ux-ui/drafts/` are visual references only. Apply C's layout and palette; do not add other drafts' modes. Run the specified checks and show desktop/phone evidence before reporting completion.

The user has already chosen the design and Claude as implementer. Do not reopen the A/B/C/D choice or ask Codex to execute this plan. Meaningful implementation discoveries can be resolved within the selected design; changes to its content scope or visual direction need an explicit explanation.
