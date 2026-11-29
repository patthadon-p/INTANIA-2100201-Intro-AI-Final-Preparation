# Selected design — Draft C: Worked example

**Status: approved visual direction.**  
**Selected by the user:** “Okay, final decision. ‘Draft C’” — 28 November 2026.  
**Implementation plan:** [Draft C plan](../superpowers/plans/2026-11-28-draft-c-slide-redesign.md).  
**Implemented:** the shared shell and Week 9 on 28 November 2026 ([screenshots](implemented-c/)), then Weeks 8 and 10–13 at 1600 × 900 by 29 November 2026. All six weeks now use this design, including the lessons added later (Week 10's redesign to fifteen lessons and Week 9's expansion to nineteen).  
**Study pages:** the outline, problem set and results now follow the [Draft B study route](outline-practice-redesign.md), which supersedes the Outline, Question, Checked question and Results rows below; lessons, recaps, Notes, Terms and Sources keep this design.  
**Scope update (user decision, 28 November 2026):** the remaining weeks were built desktop-first at 1600 × 900. The phone and portrait requirements below are deferred to a later polish phase, together with detailed design perfection and full layout testing. Week 9 keeps the phone layout it already has; Weeks 8 and 10–13 do not have one yet.

## Decision and document authority

Use **C — Worked example**, including its white/purple visual system, composition and responsive behavior. No hybrid with A, B or D was requested. In particular, do not add D's mandatory three-stage reveal sequence.

This file is the canonical design for the redesign. It supersedes the layout, typography and color guidance in `current-design.md`, `docs/html-slide-spec/README.md`, the old Week 9 pilot plan and conflicting presentation guidance in `CLAUDE.md`. That earlier material remains a historical description or content reference. The [original C brief](drafts/c-worked-example.md) and [C preview](drafts/index.html?design=c&slide=entropy) supply visual references; this document resolves the implementation requirements.

Academic content, exact question copy, evidence and numerical accuracy remain governed by `docs/html-slide-spec/week-NN.md` and `docs/html-slide-spec/source-audit.md`. Change their presentation without silently dropping content. The approved choice changes the interface; it does not change the exam or teaching scope.

## Goal

Make the HTML deck read like a lecture slide working through an example: **premise → inputs and figure → calculation or trace → takeaway**. One slide teaches one point. The student should be able to follow it without a lecturer and without searching between a large figure and a scrolling side panel.

The four alternatives were A (explanation beside diagram), B (diagram first), C (worked example), and D (progressive reveal). The user chose C. Its advantage is explicit, aligned reasoning and arithmetic; its tradeoff is that large trees need a wider figure and a shorter input area. Do not force every lesson into equal columns.

## Desktop lesson composition

```text
Entropy is greatest at an even mix
Eight labels: 4 Recheck and 4 Routine.
─────────────────────────────────────────────────
Class mix                         Entropy curve
[four triangles, four circles]    [large plot]
p(Recheck) = 4/8 = 0.5             maximum at 0.5
─────────────────────────────────────────────────
H = −(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = 1 bit
[parameter controls]                         Reset
An even mix is the most uncertain binary case.
─────────────────────────────────────────────────
Outline  Notes  Terms  Sources   4 / 12   Previous Next
```

- Heading and one short premise span the slide width.
- Put inputs and a figure/comparison in two aligned working areas. Default split: about 43% / 57%, with a 46 px gap included in the available width. Adjust the ratio when the teaching figure needs more room.
- These are open areas divided by space or a light rule. Remove the permanent side panel, generic card framing and graph paper.
- A full-width pale-lavender band shows the substituted equation and result. On a nonnumeric lesson, show a meaningful trace, rule or comparison instead of inventing arithmetic.
- Put controls directly below the working example/band in one compact row. Parameters read left to right before the main action; Reset is a separate quiet action. Allow the row to wrap on a phone.
- One plain takeaway below the calculation explains its meaning. Avoid a second caption repeating the same sentence. This takeaway is also the live text result.
- Important interpretation and essential arithmetic belong on the slide. Put extended derivations, the full original explanation and the complete Text version in Notes.
- Preserve existing predict/reveal interactions where the lesson calls for them. Before a result is revealed, the band can show the operation with a blank result and an instruction to use the lesson's action; the result appears in that same band. Do not prefill every answer just because the comparison screenshot shows a completed state.
- No internal scrolling on a desktop lesson. Recompose overflowing content or move supporting detail to Notes; never solve overflow by reducing type below the agreed sizes.

## Stage, type and color

| Item | Selected value |
| --- | --- |
| Reference stage | 1600 × 900, 16:9; proportional fit, letterbox when needed |
| Safe area | 76 stage px left/right, approximately 56 px above heading, 72–76 px footer |
| Body space | Flexible within the fixed stage; reserve room for premise, equation, controls and takeaway; a two-line title must not clip later content |
| Font | TH SarabunPSK regular/bold; no embedded or committed font files |
| Fallback stack | `"TH SarabunPSK", "Deck Symbols", "Leelawadee UI", "Thonburi", "Noto Sans Thai", Tahoma, sans-serif`. "Deck Symbols" is a local-only face that draws the characters TH SarabunPSK lacks (arrows, Greek letters, sub- and superscripts, ŷ) from the installed Segoe UI, scaled to Sarabun's Latin letters. |
| Heading | 64 stage px bold |
| Main copy / equation / takeaway | 40 stage px; short premise may use 36 px |
| Diagram labels | 32–36 stage px at the actual displayed size, not just the SVG's unscaled font attribute |
| Controls | 30–32 stage px |
| Question prompt / choices | 40 px / 32 px |
| Footer / metadata | 26–28 px |
| Line height | English 1.30; Thai 1.45 |
| Canvas | `#FFFFFF` |
| Main ink | `#292848` |
| Structural accent / primary action | `#62539D` |
| Equation band / selected tint | `#F0EDF8` |
| Secondary text | `#5A5972` |
| Rules | `#DCD8E8` |
| Routine class | Teal `#006C66`, circle plus label |
| Recheck class | Rust `#983A21`, triangle plus label |
| Correct / incorrect feedback | Teal / rust, always with explicit text or a mark |

Purple denotes interface hierarchy and selection, not a class or a correct answer. Keep synthetic-data labels unobtrusive and readable. Use HTML subscripts or reliable glyph fallback for mathematical notation; never display log₂ 0 as a defined arithmetic term. A zero-probability class contributes zero.

## Phone and portrait behavior (deferred for new weeks)

> Deferred by the scope update above: Week 9 meets these rules; the other weeks will adopt them in the later polish phase.

- Reflow below 900 CSS px wide or on a portrait viewport, consistent with the production deck's existing breakpoint. The prototype's narrower demonstration breakpoint is not the production requirement.
- Stack heading → premise → inputs → diagram → equation → controls → takeaway. Permit vertical page scrolling. Never shrink the entire 1600 × 900 slide into a portrait viewport.
- At 390 × 844 and 360 px width, use 20 px side margins, 32 px heading, 24 px body/equation/takeaway, at least 22 px diagram labels and answer text, and touch targets at least 44 × 44 CSS px.
- Redraw the entropy curve with fewer ticks and outside result labels. Recompose tree nodes/branches for the phone; wrap labels without shrinking their effective size. Stack weighted children or comparison rows.
- Wrap equations between complete terms or at operators, not inside a decimal or a logarithm. No horizontal page or routine equation scrolling.
- For future dense trees or grids, provide a legible branch-focused/simplified diagram and a complete Text version. A two-dimensional pan view needs a fit overview and must not be the only readable representation.
- Fix navigation at the bottom with enough content padding to let the final sentence scroll fully above it. Show Outline, Notes and Previous/Next directly; Terms and Sources are one tap away through More.

## Other screen families

| Screen | Selected composition and retained behavior |
| --- | --- |
| Outline | Course title, Resume, six week entries, only active week expanded. Group title, lessons, recap and checks. Keep all deep links, statuses and Reset progress with confirmation. Fix duplicate numbering. |
| Week title | Large topic, short goal/problem, representative input/output or tree, Start week. One column on phone. |
| Recap | The three or four parts of the week's storyboard conclusion, as one aligned table or graphic (Week 9: choose a split, trace a prediction, validate tree size). Show rule/example/conclusion. Keep Start check, Review slides and Terms. Stack on phone. |
| Question | Full-width Thai-first prompt, four vertically stacked answer rows, checking/review actions underneath. No right-hand companion panel. |
| Checked question | A brief inline result and a visible localized explanation control. The control opens complete selected-choice feedback, correct-answer explanation and first-answer statement in a scrollable overlay. Do not compress the question to fit feedback. |
| Results | Real first-try-correct, answered, unanswered and marked counts; seven readable question-status rows; Review incorrect, Review marked, and Next week/Course outline. No sample numbers in production. |
| Notes | Accessible overlay with current lesson's full explanation, derivation and Text version. Full-height sheet on phones. Keep the original lesson details in source markup so they remain maintainable. |
| Terms | Readable stacked entries preserving English, lecture wording, Thai term/explanation and lesson link. Preserve the complete glossary, not the preview's subset. |
| Sources | Current lesson's citations and synthetic-data note. Questions use their mapped lesson's sources. Retain the notice that Weeks 8 and 9 have no lecture slide PDF. |

All teaching slides, controls, captions and results stay English; questions open in Thai with the existing English/ภาษาไทย card-level toggle. Keep both versions' data, choice order, answer and feedback unchanged.

## Content and interaction invariants

- Keep twelve content lessons (nineteen in Week 9, fifteen in Week 10) and seven checks per week, plus title and recap. All six weeks are built, each from its own storyboard.
- Keep `#outline`, `#wNN-title`, `#wNN-c01`…`#wNN-c12` (to `c19` in Week 9 and `c15` in Week 10), `#wNN-summary`, `#wNN-q01`…`#wNN-q07`. Lessons added later keep new route numbers and take their teaching position from the order of the sections in `slides.html`. Results remain a state of question 7, not a new route.
- Preserve Previous/Next, browser Back/Forward, resume, locally saved progress and operation when browser storage is blocked. Preserve the existing storage schema/key so existing answers are not erased by the redesign.
- The first checked answer counts. Later picks reveal feedback without replacing that score. Mark/review, per-card language and selected answer survive a lesson revisit; Back to check returns to the exact question.
- Preserve every lesson's input settings, intermediate states, Reset and initial state. The entropy prototype opens at 4/8 for comparison, but production opens and resets at 0/8 as before. The tree prototype's fixed input is not a reason to remove production flag/reading controls.
- Every visual result also exists as a live text takeaway and a complete Text version. Update equation and takeaway from the same widget state; avoid multiple competing live announcements.
- All actions work with the keyboard. Tab follows the visible reading order. Left/Right navigate only when a widget or form control is not consuming them. Navigation focuses the new heading. Escape closes overlays and returns focus to the trigger.
- Respect reduced motion, keep focus visible, and do not use autoplay. Primary, secondary, selected, disabled and Reset styles must be visibly distinct. Disabled hover must not produce dark text on a dark fill; selection must not depend on a checkmark rendered incorrectly by the font.

## Week 9 content-preservation checklist

This checklist covers the twelve lessons the redesign recomposed. The seven lessons added later, `c13`–`c19` (count practice for entropy, Gini and a split, then the 48-report tree lab), are specified in the [Week 9 storyboard](../html-slide-spec/week-09.md) and the [Week 9 expansion plan](../superpowers/plans/2026-11-29-week-09-decision-tree-expansion.md).

| Route | Preserve on the slide or in its full notes |
| --- | --- |
| c01 | A–D input values and outcomes; unknown E; inputs versus labels; IDs only identify reports |
| c02 | Given flag / reading > 5 tree; root/internal node/branch/leaf; unflagged reading 5 → Routine, 6 → Recheck; equality is not greater than |
| c03 | Both trees fit A–D; one/two tests per report, four/eight total; greedy does not guarantee the smallest tree |
| c04 | Eight labels; 0/2/4/6/8 Recheck → 0/.811/1/.811/0 bits; substituted formula; missing class contributes zero |
| c05 | Flag: {A,B}/{C,D}, entropies 0/0; Morning: {A,C}/{B,D}, entropies 1/1; equal branch sizes do not imply equal purity |
| c06 | Separate eight-report case; left 2 R, right 2 R + 4 U; child entropy .9183; weights 2/8 and 6/8; incorrect equal average .459, correct weighted remainder .689 |
| c07 | Gain = parent − weighted remainder; A–D Flag 1, Morning 0; separate eight-report gain .311; only compare candidates sharing a parent |
| c08 | Pure left child; mixed right child; expand only that node into pure leaves or stop at a Routine majority leaf correct for 4/6 |
| c09 | Flag/ID both gain 1; branch entropy 1/2; gain ratios 1/½; unseen ID E has no learned ID branch |
| c10 | Entropy/Gini separate scales; at 25%: .811/.375; at 50%: 1/.5; formula and same-criterion caveat |
| c11 | Depths 1/2/4; training 75/90/100%; validation 70/85/65%; keep depth 2; pre-/post-pruning distinction |
| c12 | Iris lecture workflow; separate water rule; three outputs Recheck/Routine/Recheck; optional Python and no-coding-exam context |

The four-report case, eight-report calculation, validation experiment and Iris demonstration are distinct examples. Identify a change of dataset in a short cue and explain the bridge in Notes. Preserve original citations and all synthetic-data disclosures. This checklist summarizes content; the original storyboard, notes and audit supply the complete detail.

## Scope and acceptance

The shared shell and all Week 9 screens were implemented first, then the other five weeks. Week 12's dense grids, a padded 7 × 7 input and an 11 × 11 receptive-field trace, fit the wide layout at full label size.

The production version must have no draft/style picker, sample scoring, prototype navigation shortcuts, grid background or permanent lesson side panel. It must remain one self-contained offline HTML file with no internet fonts, libraries or images. Build from maintained source files, not by copying `drafts/index.html` into `deck/`.

Acceptance requires: all original routes and behavior pass; every lesson retains its content and controls; desktop equations and takeaways fit at 1600×900; phone content at 390×844 and 360 px has no horizontal overflow (Week 9 now; the other weeks in the polish phase); Thai copy and effective diagram type are readable; Notes/Terms/Sources and feedback remain accessible; scores and revisit restoration remain correct; keyboard, blocked storage and reduced motion are verified. Keep screenshots of initial and revealed states, not only the attractive completed examples.
