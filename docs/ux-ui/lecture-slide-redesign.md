# Lecture-slide redesign — shared reference

Date: 28 November 2026  
Status: **Selection complete: Draft C — Worked example, chosen by the user on 28 November 2026.**  
Scope: design and disposable visual prototypes. No changes to the production deck.  
Implemented: Week 9 and the shared shell on 28 November 2026, then Weeks 8 and 10–13 (desktop) by 29 November 2026. See the selected design for the current scope.  
Later changes: the twelve-routes-per-week rule and the twelve-lesson preservation map below describe the deck at the time of this brief. Week 10 was later redesigned to fifteen lessons and Week 9 expanded to nineteen, and the outline, problem set and results moved to the [Draft B study route](outline-practice-redesign.md).

The canonical approved design is [selected-design.md](selected-design.md), with a [Claude implementation plan](../superpowers/plans/2026-11-28-draft-c-slide-redesign.md). This document preserves the shared exploration and four alternatives; use the selected design if anything conflicts.

## Intent

The user finds the current deck hard to read and use. Make it feel like a lecture slide: one teaching point, a large visual or worked example, a short explanation, and quiet navigation. Retain the existing teaching content. The selected design is now implemented in every week.

This is a new proposal, not a replacement for `current-design.md`, which records the old interface. Instructions inside that old document were treated as reference material. The user's request authorizes these new briefs and mockups, not a production rebuild.

## Choose between four real alternatives

| Draft | Structure | Advantage | Tradeoff |
| --- | --- | --- | --- |
| [A — Classic lecture](drafts/a-classic-lecture.md) | Title, short explanation on the left, diagram on the right, takeaway below | Familiar lecture-slide reading order; best general default | A smaller diagram than B |
| [B — Diagram first](drafts/b-diagram-first.md) | Title, large central diagram, labels beside the relevant objects, takeaway below | Best visual focus for trees, plots and image grids | Less room for explanatory prose |
| [C — Worked example](drafts/c-worked-example.md) | Title, premise, two aligned parts, a full-width calculation | Best for checking calculations and comparing alternatives | More formal, less spacious for large trees |
| [D — Progressive reveal](drafts/d-progressive-reveal.md) | One stable figure with Inspect, Calculate and Explain builds | Lowest initial reading load; closest to lecturer-paced explanation | Requires extra reveal actions |

The designer initially recommended A. The user subsequently selected **C**, without requesting a hybrid. That final selection replaces the provisional recommendation.

Compare the same entropy example in all four styles, then inspect the tree, weighted-entropy example and Thai question. These are variations in teaching composition, not merely palette changes.

## Preserve the content

- Keep all six planned weeks, twelve content routes per week, titles, recaps and seven four-choice checks. Keep route IDs and revisit mappings.
- Preserve every concept, assumption, number, formula, evidence citation and explanation in the existing storyboard and source audit. Headline and short summary wording may become plainer if the meaning stays the same.
- Keep the original four-report case, separate eight-report calculation, validation experiment, and Iris lecture example distinct. State transitions explicitly; do not pretend they are one dataset.
- Retain the Python/Iris explanation on lesson 12, including its optional/no-coding-exam context. Presentation cleanup does not authorize deleting it.
- Move repeated prose and derivations into readable notes, without deleting them. Essential interpretation and the result belong on the slide itself, never only in notes.
- Questions, choices, answer order and feedback come from the storyboard unchanged, in both languages. The prototype reads question 1 from that file rather than inventing a new question.

## What changes from the current design

| Current | Proposed in every draft |
| --- | --- |
| Permanent 450 px scrolling side panel | Teaching content composed within the slide; notes in an overlay |
| Figure, distant caption, lead, labels and closed explanation compete | Heading, one content area, one takeaway; action sits by the content |
| Graph paper behind every figure | Plain white drawing surface; axes only where needed |
| Separate caption repeating the explanation | One live takeaway combining the result and its meaning |
| Essential arithmetic hidden under “Why this works” | Central arithmetic visible on calculation slides |
| Tool links across the top of every slide | Quiet footer: Outline, Notes, Terms, Sources, Previous, Next |
| Arbitrary diagram minimum width of 600 px on phones | Recompose the drawing for the phone; no routine sideways scrolling |
| Dataset changes without explanation | Brief case cue when a dataset changes; a one-line bridge in notes |

Explicitly superseded: the old slender right-panel composition and “illustrated field notebook” styling. No change is proposed to the offline file format, font delivery, academic content or scoring rules. The detailed layout and type rules below replace the old ones only after selection.

## Shared slide system

### Laptop and projector

- Reference stage: 1600 × 900, 16:9. Fit the stage proportionally in the available area; letterbox if needed. Do not stretch or crop.
- Use a 76 px horizontal safe area, 56 px above the heading, and a 72 px footer zone. The heading has an approximately 116 px zone; content occupies approximately 510 px; the takeaway has approximately 74 px. Allow the title to wrap to two lines by reducing content height deliberately, never by clipping.
- No scroll regions inside the slide. Put overflow detail in Notes. Long question feedback opens a full-height overlay with normal vertical scrolling.
- Use TH SarabunPSK regular/bold and the existing fallback stack. Do not embed font files. Math glyphs may use a glyph fallback.
- Stage typography: heading 64 px bold; main explanation 40 px; takeaway and equations 40 px; diagram labels 32–36 px; question prompt 40 px; choices 32 px; footer 26–28 px. Never rely on stage scaling to make already-small diagram text legible.
- Primary reading order is heading → content → takeaway. Footer controls are visually secondary. No permanent top application bar.
- Keep explanatory prose to roughly 35 words in the initial view, excluding data labels, questions and formulas. An incremental slide may have another short sentence in its explained state, but avoid simultaneous paragraphs.
- Use shape plus label to distinguish classes: triangle = Recheck, circle = Routine. Keep those class colors teal `#006C66` and rust `#983A21` in every option; the variant accent is for structure and controls, not class meaning.

### Portrait and phone

- Keep the selected composition's reading order, but reflow into a single column. **Do not shrink a complete desktop slide into a phone viewport.** Vertical page scrolling is permitted.
- At 390 × 844: 20 px side margins, 32 px heading, 24 px body/takeaway, 22 px data labels and answer choices, and at least 44 × 44 CSS px touch targets. Navigation remains at the bottom with space reserved below the content.
- Rebuild the entropy graph with fewer ticks and outside value labels. Stack the two weighted children. Fit the small tree using wrapped node labels; for a truly dense future tree, use a branch-focused phone view plus Text version.
- Never require horizontal page scrolling. A dense table can become labelled rows. If a future interaction inherently needs a two-dimensional pan view, offer a fit overview and an equivalent readable text view; do not silently reuse the current 600 px minimum.
- The footer exposes Outline, Notes and Previous/Next directly. Terms and Sources remain one tap from a small overflow menu; no hover dependency.

## Interaction and navigation

- Keep the existing Previous/Next sequence, hash routes, Back/Forward, resume, reset progress and Back to check behavior.
- Content controls are one compact row immediately under the relevant figure, or below the worked example. Use a solid primary button, outlined choice buttons with a real pressed border and `aria-pressed`, and a separate quiet Reset action. Do not use a checkmark glyph as the only selection indicator.
- Preserve per-lesson parameter choices and intermediate states. Do not replace exploratory controls with an animation that prevents changing the inputs.
- A/B/C open in the existing starting state and offer optional reveals. D groups each lesson into three unscored visual builds: Inspect → Calculate/Trace → Explain. Its **Reveal next** control advances the build; Next always changes the route. Previous build and Reset are separate. The user never has to guess which kind of Next is active.
- Direct content links open at the starting state. A revisit from a question restores the question afterward exactly as today. Widget reset leaves scored progress intact.
- Every result updates one live text takeaway with `aria-live="polite"`; every figure has a complete Text version available in Notes. Sources and Terms remain separate accessible overlays.
- Tab order follows the visible order. Left/Right navigation applies only outside widgets and form controls. Escape closes an overlay and returns focus to its trigger. Reduced motion removes transitions without hiding states. No autoplay.

## Screen families

| Screen | Laptop | Phone |
| --- | --- | --- |
| Outline | Six week entries; expand only the selected week; title/lesson/recap/check groups; Resume | Same groups stacked; avoid a simultaneously expanded 126-link list |
| Week title | Large title, one goal, one representative tree, Start week | Title, goal, compact tree, Start week |
| Lesson | Variant composition; one main point and takeaway | Heading, explanation or premise, adapted figure, controls, takeaway |
| Recap | Three labelled parts: choose a split, trace a report, validate tree size | Same three parts stacked, then Start check |
| Question | Full-width prompt, four vertically stacked answers; Check answer under choices; feedback replaces or overlays a dedicated result region | Prompt and four answers in one column; Check answer; expandable full feedback |
| Results | Counts as a readable sentence/row; seven question rows with text status; review actions | Counts and seven question rows stacked; review actions below |
| Notes | Overlay with full explanation, derivation and Text version | Full-height sheet with vertical scrolling |
| Terms / Sources | Focus-managed overlay; readable rows rather than a five-column squeezed table | Stacked entries with ordinary links |

Questions retain Thai-first behavior and the per-card language switch. First checked answer counts. Later choices only reveal feedback. Mark for review and Review this idea remain available. Longer answer feedback must never compress the prompt and choices to unreadable type.

## Lesson-by-lesson preservation map

| Route | Main slide content | Detail that must survive in Notes / secondary build |
| --- | --- | --- |
| c01 | A–D inputs and outcomes; unknown E | Exact flag/shift values, role of IDs, training labels versus prediction |
| c02 | Flag then reading > 5; No/No reaches Routine | Root/internal node/branch/leaf terminology; reading 6; equality case |
| c03 | Two trees, same four correct labels; 4 versus 8 total tests | One versus two tests per report; greedy is not a minimum-size guarantee |
| c04 | Eight labels, entropy curve, 0/2/4/6/8 Recheck | 0/.811/1/.811/0 bits; formula and zero-contribution convention |
| c05 | A–D split by Flag versus Morning | Both groups have size two; child entropies 0/0 versus 1/1 |
| c06 | Two versus six reports; weighted remainder ≈ .689 bits | Equal average ≈ .459; child entropy .9183; exact weights 2/8 and 6/8 |
| c07 | Gain = parent − weighted remainder | A–D: Flag 1, Morning 0; separate eight-report gain ≈ .311; same-parent caveat |
| c08 | Recurse on mixed right child | Pure left child; right 2 R + 4 U; stop gives Routine majority 4/6 |
| c09 | Flag versus ID split; gain ratio 1 versus 1/2 | Both IG 1; branch entropy 1 versus 2; unseen ID E limitation |
| c10 | Same mixture, separate entropy/Gini scales | At 25%: .811/.375; at 50%: 1/.5; never compare unlike criteria |
| c11 | Training and validation by depth; keep depth 2 | Training 75/90/100%; validation 70/85/65%; pre- and post-pruning distinction |
| c12 | Read tree rules, three prediction traces | Outputs R/U/R, strict threshold, Iris workflow, optional code and exam context |

This map refers to `w09-cNN`. It changes presentation, not lesson order or counts. The existing storyboard, slide markup and source audit remain the authority for full content.

## Prototype boundaries

The gallery is `drafts/index.html`. It contains four disposable styles and eight representative screens in each: outline, title, route tracing, entropy, weighted entropy, Thai question, recap and results. Desktop images compare the same entropy state. Other lessons are covered by the preservation map, not implemented in the mockup.

The sample question is real source copy. The results panel uses **illustrative sample statuses**, and is not an assessment of the user. Prototype navigation moves between representative screens, not all twelve production routes. Prototype overlays show the sampled lesson's real explanation and sources. There is no production progress storage. The prototype's style picker is review chrome and must not appear in the final deck.

## Selection and Claude handoff

1. Completed: the user selected C on 28 November 2026.
2. Completed: the resolved design is saved as `docs/ux-ui/selected-design.md`.
3. Completed: the implementation handoff is saved as `docs/superpowers/plans/2026-11-28-draft-c-slide-redesign.md`. It was implemented for Week 9 on 28 November 2026, and all six weeks now use the design.
4. The selected design controls layout; the storyboards and source audit control facts. Resolve any conflict explicitly rather than silently deleting content.

Acceptance for the implementation (phone checks are deferred for Weeks 8 and 10–13; see the selected design): all original routes and questions work; all content in the preservation map survives; no permanent lesson side panel or figure grid; stage content fits at 1600×900; phone content reflows at 390×844 and 360 px without horizontal page overflow; full Thai copy and source notes remain accessible; first-answer scoring and revisit restoration remain correct; keyboard and reduced-motion behavior pass; Week 12's dense grid is checked before rolling out the remaining weeks.
