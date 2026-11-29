# Week 9 Decision Tree Expansion Plan

**Status** — Implemented and merged on 29 November 2026 (merge `afe694d`); the task checkboxes below were not ticked. Week 9 now teaches the 19 lessons in the order below, the fixture lives in `deck/src/weeks/week-09/data.json`, and the [Week 9 storyboard](../../html-slide-spec/week-09.md) and the [source audit](../../html-slide-spec/source-audit.md) record the lessons and their checkpoints.

**Goal** — Give students enough practice to calculate entropy and Gini by hand, then use those calculations to explain how a deeper decision tree is grown and evaluated.

**Design** — Keep the 12 current lessons in their relative order. Insert three calculation lessons where the concepts first come up and add a four-lesson tree lab before the recap. Keep the campus water-report setting and use the same synthetic reports throughout the lab. Extending the existing curve and tree demos alone would leave little room for students to try the calculations before seeing the answers. Putting all seven additions at the end would delay the arithmetic until after students had already used it.

**Stack** — Existing offline Draft C HTML, JavaScript and SVG. Use the current `Deck.widget` and `DeckFig` APIs, the builder’s optional chapter data, and the HTML-derived lesson order added for Week 10.

**References** — [Current Week 9 storyboard and checks](../../html-slide-spec/week-09.md) · [Week 9 knowledge pool and lecture references](../../../week-09-decision-tree/knowledge-pool.md) · [Original Week 9 implementation plan](2026-11-28-week-09-html-pilot.md) · [Week 10 redesign plan](2026-11-29-week-10-visual-redesign.md)

## Lesson sequence

Proposed scope is **19 teaching slides** with the existing title, recap, and seven Thai-first bilingual checks outside that total. Keep the existing topic routes and check IDs. The ordered lesson suffixes are `01, 02, 03, 04, 13, 05, 06, 07, 08, 09, 10, 14, 15, 11, 12, 16, 17, 18, 19`. Use the existing English teaching copy and give the three new calculation lessons short Thai equivalents for key exam terms in Notes. Treat the exercises as study practice. The exact exam questions are unconfirmed.

| Page | Route | New lesson | Learner action and feedback |
| --- | --- | --- | --- |
| 5 | `w09-c13` | **Compute entropy from counts**. Follow counts → proportions → log terms → sum. | Start with 2 Recheck and 6 Routine. Predict or enter the result, then reveal each line. Try a pure node and a three-class example. Show which term contributes zero in the pure case. |
| 12 | `w09-c14` | **Compute Gini from counts**. Show each proportion squared, the sum of the squares, and the subtraction from 1. | Use the same 2:6 mix for comparison, then try the fresh 3:5 mix. Include the pure and three-class cases so the scope of the binary curve is clear. |
| 13 | `w09-c15` | **Choose a split from an exam-style table**. Start with one parent and two candidate splits with unequal child sizes. | Pick entropy or Gini. Enter a weighted remainder for each candidate and predict the better split. Reveal probabilities, each child’s impurity, size weights, and gain. Change criteria independently and compare the results. |
| 16 | `w09-c16` | **Find a threshold in real-looking data**. Show all 48 training reports as grouped dots along a reading axis and place a movable threshold between adjacent distinct readings. | Pick a legal threshold, predict its effect, and reveal the two branches’ counts and weighted scores. Compare with the Flag and Shift candidates by the same criterion. Highlight that a threshold gets evaluated using the training reports at that node. |
| 17 | `w09-c17` | **Grow a tree one node at a time**. Expand a tree from the same 48 records and show the active node’s subset beside it. | Select a leaf, choose a candidate, and apply it. Compare a greedy split with a different eligible split. Continue to depth 3 and expose why a pure node, depth cap, or lack of a useful split ends a branch. |
| 18 | `w09-c18` | **Trace a report through several decisions**. Show the fitted depth-3 tree with each node’s training counts and a report beside it. | Predict the label and step down the highlighted path. Explain each comparison and the majority vote at the leaf. Try a route with exact equality at 5.5 and a held-out report the tree gets wrong. Reveal the held-out label after the prediction is made. |
| 19 | `w09-c19` | **Decide whether the deeper tree helps**. Compare depth caps 1–4 under one fixed training criterion. | Predict which cap will generalize best, then reveal correct counts on the same 24 held-out reports. Inspect a report whose prediction changes between depths 3 and 4, including the training leaf counts that caused the change. |

Give each new lesson a useful first view when opened by a deep link. Slides `c16`–`c19` use the same fixture and mount independent initial states. Keep the existing recap and add a short route into the lab if it fits the current layout.

### Tree lab layout

```text
Grow a tree one node at a time

Current node                    Reading ≤ 5.5?
24 reports · 17 Recheck       Yes /            \ No
Candidate          Gini gain    4 R / 20 U      17 R / 7 U ← selected
Sensor flag        …                             [candidate preview]
Shift              …

Parent Gini − weighted child Gini = reduction
[Apply split]  [Best split]  [Undo]  [Reset]
Only the reports that reached this node count toward its split.
```

Use labelled branches, a visible selected-node outline, and text counts beside any color cues. Use a keyboard-accessible threshold stepper and real controls for selecting nodes. On narrow screens, stack the tree and the inspector and allow a branch to be inspected through a labelled node list. Show only the current derivation step in the equation band. Keep full substitutions available in the worked table or Notes. Depth starts at 0 for the root. The manual lab has a depth cap of 3. **Best split** selects a preview, **Apply split** grows the selected leaf, and **Undo** reverses the most recent applied split and returns focus to that leaf.

## Exam-style calculation details

For class `k`, display `pₖ = countₖ / node size`, `H = −Σ pₖ log₂(pₖ)` in bits, and `Gini = 1 − Σ pₖ²` without units. Count a missing class as a zero entropy contribution. For either impurity `I`, display `remainder = Σ (child size / parent size) × I(child)` and `reduction = I(parent) − remainder`. Call the entropy reduction **information gain**. Compare split scores within the selected criterion using unrounded values and show rounded numbers to three decimal places. Accept answers within `0.001` of the computed value. Offer separate controls for checking an attempt and revealing the solution, with feedback for a simple average of unequal children, a wrong denominator, and confusing the remainder with the reduction.

| Counts | Worked substitution or purpose | Expected result |
| --- | --- | --- |
| 2 R, 6 U | `H = −[(¼)log₂(¼) + (¾)log₂(¾)]` and `Gini = 1 − [(¼)² + (¾)²]` | `H ≈ 0.811` bits, `Gini = 0.375` |
| 3 R, 5 U | Fresh Gini practice with proportions `3/8` and `5/8` | `Gini = 0.46875 ≈ 0.469` |
| 0 R, 8 U | Pure node and zero entropy term | Both `0` |
| Three labels with counts 2, 4, 2 | One quarter, one half, one quarter | `H = 1.5` bits, `Gini = 0.625` |

The split exercise has the same parent for both candidates, `(8 R, 4 U)`, with `H ≈ 0.918296` and `Gini ≈ 0.444444`.

| Candidate | Children `(R, U)` and weights | Weighted entropy → information gain | Weighted Gini → Gini reduction |
| --- | --- | --- | --- |
| A | `(4, 0)`, `(4, 4)` with `4/12`, `8/12` | `0.666667 → 0.251629` | `0.333333 → 0.111111` |
| B | `(7, 2)`, `(1, 2)` with `9/12`, `3/12` | `0.802727 → 0.115568` | `0.370370 → 0.074074` |

Show the intermediate A calculation explicitly. Its Gini remainder is `(4/12) × 0 + (8/12) × 0.5 ≈ 0.333`, giving a reduction of `0.444… − 0.333… ≈ 0.111`. A wins on each criterion in this example. In Notes, give a second parent `(2 R, 10 U)`. Compare children `(0, 4)` and `(2, 6)` against `(1, 1)` and `(1, 9)`. The first split has more information gain (`0.109` vs `0.093` bits), while the second has more Gini reduction (`0.044` vs `0.028`).

## Tree lab fixture and checkpoints

Use synthetic, unitless readings, a sensor flag, and a shift. Each table cell gives **number of Recheck among two training reports / validation label for one separate report**. Add the remaining training rows as Routine, in the table’s reading and column order, with Recheck first. Give training and validation rows separate stable IDs `T01`–`T48` and `V01`–`V24`. Use only training rows when generating candidates or fitting a tree. Matching feature values are intentional and let students see why some leaves stay mixed.

| Reading | No flag, morning | No flag, evening | Flag, morning | Flag, evening |
| --- | --- | --- | --- | --- |
| 2 | 0 / U | 0 / U | 0 / U | 0 / U |
| 4 | 0 / U | 0 / U | 2 / R | 0 / U |
| 5 | 0 / U | 0 / U | 2 / R | 0 / U |
| 6 | 0 / U | 1 / R | 1 / R | 2 / R |
| 7 | 0 / U | 2 / R | 2 / R | 2 / R |
| 9 | 1 / R | 2 / R | 2 / R | 2 / R |

Candidate tests use `reading ≤ midpoint` on the left and `> midpoint` on the right, **No flag** on the left for Flag, and **Morning** on the left for Shift. Generate numeric midpoints from adjacent distinct readings in the active node. Require at least two training rows in each child and a positive gain greater than `1e-12` to apply a split. Resolve score ties within `1e-12` by numeric thresholds ascending, then Flag, then Shift. Use Routine on a tied leaf vote and label that convention. Disallow zero-size branches and handle pure nodes, constant predictors, and capped leaves with a text explanation.

- **Root threshold comparison.** Training totals are `21 R, 27 U`. The best Gini candidate is `≤ 5.5`, with left counts `(4, 20)` and right counts `(17, 7)`. Weighted Gini is `0.345486` and gain is `0.146701`. Threshold `≤ 6.5` has gain `0.140625`. The ranking and displayed counts should update from the actual rows.
- **Grow and trace.** With greedy Gini and depth 3, a flagged morning report at exactly `5.5` goes left at the root, then to Flagged, then Morning. Its leaf predicts Recheck from `4 R, 2 U`. Use `V21` (reading 9, no flag, morning) as the misclassification case. Its held-out label is Recheck and the depth-3 prediction is Routine from `1 R, 5 U`.
- **Evaluate.** Under greedy Gini and the stated tie rules, depth caps 1–4 give training scores `37/48`, `37/48`, `43/48`, and `45/48`. Validation scores are `20/24`, `18/24`, `22/24`, and `21/24`. Highlight `V14` (reading 6, no flag, evening), which changes from a correct Recheck at depth 3 to Routine at depth 4 when the new leaf ties `1 R, 1 U`. Label validation as the basis for choosing a depth in this exercise.

## Implementation tasks after approval

### 1. Establish the lesson order and preserve entry points

**Files** — `deck/src/weeks/week-09/slides.html`, `deck/tests/test_build.py`, `deck/tests/e2e.test.mjs`, and the counts in `README.md`, `docs/html-slide-spec/README.md`, and `docs/html-slide-spec/source-audit.md`.

- [ ] Pin the exact 19-lesson sequence in the build test. Update existing Week 9 browser assertions that assume 12 slides or a sequential route suffix, while retaining coverage for existing examples and current checks. Verify Next/Previous around the inserted slides, through the recap, and from Week 9 results to Week 10 in the combined deck.
- [ ] Add the seven specified HTML sections and use the existing builder’s ordered `contentIds`. Keep `docs/html-slide-spec/week-09.md` check and glossary entries, existing source lines, and saved check keys intact. Link to the added practice from the live calculation and recap content where useful.
- [ ] Update counts to 19 Week 9 teaching slides and 82 across the course. Assert 29 Week 9 routes including Outline and 137 combined routes including Outline. Verify an older saved Week 9 check result and direct links to `w09-c04` and `w09-c10`.

### 2. Add the arithmetic and exam practice

**Files** — `deck/src/weeks/week-09/slides.html`, `deck/src/weeks/week-09/widgets.js`, scoped CSS if needed in `deck/src/shell/shell.css`, and `deck/tests/e2e.test.mjs`.

- [ ] Reuse `DeckFig.entropy(counts)` and `DeckFig.gini(counts)` as the shared numerical source. Render counts, proportions, formula terms and results from the same inputs. Add qualitative feedback for empty or invalid answers, without treating them as zero.
- [ ] Implement the staged entropy, Gini and split reveals. Exercise pure, uneven binary and three-class inputs in the browser. Test the accepted rounded result, a wrong attempt with targeted feedback, a criterion switch and Reset. Confirm incomplete arithmetic answers never update saved conceptual-check scores.

### 3. Build and verify the interactive tree lab

**Files** — `deck/src/weeks/week-09/data.json`, `deck/src/weeks/week-09/widgets.js`, `deck/src/weeks/week-09/slides.html`, `deck/src/shell/shell.css`, and `deck/tests/e2e.test.mjs`.

- [ ] Add the fixed training and validation rows. Read the fixture from `Deck.data.weeks['9'].dataset`. Within the Week 9 widget code, use one candidate scorer and one prediction-path routine for the threshold explorer, the manual tree, and the depth comparison. Keep build, inspection, and validation of models on the same candidate and tie rules.
- [ ] Test the root counts and scores against the checkpoints, then apply another eligible threshold and verify the active branch’s subset drives the next candidate table. Verify ties, the equality branch, a pure or terminal node, blocked empty or undersized child groups, and Undo followed by a new choice. Test predictions from a fresh visit to the trace slide and the complete held-out result table.
- [ ] Render the tree and inspector within the shared responsive layout. Test selecting a threshold, a branch and a report by keyboard, and verify slide navigation does not trigger while editing an answer. Check tree node labels for depth 4 and keep the labels and exercise controls visible at narrow widths.

### 4. Verify the expansion before handoff

- [ ] Run `python deck/build.py`, `npm --prefix deck test`, and `npm --prefix deck run e2e`. Open the standalone Week 9 and combined files offline and check for external requests and script errors. Check that Week 10’s 15-lesson order is still correct.
- [ ] Inspect initial and revealed arithmetic, the deepest tree, the validation comparison, and all new lessons at 1600 × 900 with default and fallback fonts and at 360 px. Check the Thai check revisit and English toggle, visible keyboard focus, and that Reset or re-entry restores each activity’s default state.
