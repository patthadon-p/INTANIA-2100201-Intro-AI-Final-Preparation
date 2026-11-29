# Week 13 HTML Deck Implementation Plan

**Status** — Implemented and merged on 29 November 2026 (merge `aec27f3`).

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans after implementation is authorized. Steps use checkbox syntax for tracking.

**Goal** — Build the desktop Sequence Models chapter for teaching Week 13 with 12 interactive lessons, a title, a recap, and seven Thai-first checks.

**Architecture** — Use the existing Draft C slide shell and offline build. Keep slides and widget state in the Week 13 source directory. Keep question and glossary content in the Week 13 storyboard for the existing Markdown parser.

**Tech stack** — Static HTML, browser JavaScript, the Python standard-library builder, and the existing Node.js and Playwright tests.

**References** — [Week 13 storyboard](../../html-slide-spec/week-13.md) · [Draft C design](../../ux-ui/selected-design.md) · [Source audit](../../html-slide-spec/source-audit.md) · [Week 13 knowledge pool](../../../week-13-sequence-model/knowledge-pool.md)

## Constraints

- Use teaching-week IDs `w13-title`, `w13-c01` through `w13-c12`, `w13-summary`, and `w13-q01` through `w13-q07`. The course outline already registers Week 13.
- Build for the 1600 × 900 desktop stage. Follow the existing Draft C typography, equations, Notes, and Sources sections. Phone and portrait layouts are deferred.
- Keep teaching slides in English. Checks open in Thai and switch to English on the same card. Both languages use the same data and answer order.
- Preserve the storyboard’s source markers. Use transcript line numbers and physical PDF pages. Label synthetic rainfall, pump logs, and arithmetic as teaching examples.
- Use keyboard-operable controls and the shared Reset. Keep each slide’s state local to its widget. Update the live takeaway when an action changes the result.
- Ship standalone and combined HTML files that open offline. Use the installed font or the shell’s fallback stack.

## 1. Convert checks and verify the payload

**Files** — `docs/html-slide-spec/week-13.md` and `deck/tests/test_build.py`.

- [x] Add a payload test for all seven IDs and the primary revisit sequence `c02, c04, c06, c08, c09, c10, c11`. Assert four choices and three wrong-choice feedback rows in each language. Assert that at least the teacher forcing, cross-attention, and causal mask terms link to their lessons. Run `python -m unittest deck.tests.test_build -k week13` and confirm the draft questions make it fail.
- [x] Convert the seven questions to the existing `## Conceptual exercises` format. Preserve the task and arithmetic in each prompt. Q06 uses its own weights of `0.75, 0.25` and results of `5, 3`. C10 uses weights of approximately `0.804, 0.196`.
- [x] Add `## Terms` and include recurrent state, unrolling, vanishing and exploding gradients, cell state, hidden state, the three LSTM gates, encoder, decoder, teacher forcing, query, key, value, self-attention, cross-attention, causal mask, and attention head. Run the payload test again.

## 2. Build the title, recurrence, and LSTM lessons

**Files** — `deck/src/weeks/week-13/slides.html`, `deck/src/weeks/week-13/widgets.js`, and `deck/tests/e2e.test.mjs`.

- [x] Add Week 13 browser tests using the current Week 10 Chrome harness and stable `data-role` selectors. Cover title navigation, the forward and reversed RNN traces, gradient extremes, LSTM memory after closing the output gate, and Reset. Confirm the tests fail before the Week 13 deck exists.
- [x] Reuse the Week 10 markup structure for the title and each lesson. Use `Deck.widget`, the existing figure helpers and the shared controls. Keep drawing and state local to Week 13. Show the title’s two rainfall plots and carry them directly into c01 when Start week opens it. Reveal the shared 2 mm mean there.
- [x] Implement the first six lessons and run the focused browser tests.

| Lesson | Interaction | Verification |
| --- | --- | --- |
| c01 · Order | Switch to mean-only and restore the hourly plots. | Both means are 2 mm. Restoring the plots distinguishes rising `[1,2,3]` and falling `[3,2,1]`. |
| c02 · Recurrence | Advance one reading at a time. Reverse and replay from zero. | With the shared toy rule `h ← 2h + x`, forward states are `[1,4,11]` and reversed states are `[3,8,17]`. Reset clears both traces. |
| c03 · Output placement | Switch from the run-level brief to the interval-level brief. | One output head appears after the four-step pump run. The other mode shows four heads aligned with their steps. |
| c04 · Gradients | Select `0.5`, `1`, or `1.5`, then step backward through four edges. | From a starting magnitude of 1, the fourth-step magnitudes are `0.0625`, `1`, and `5.0625`. Reset restores factor 1 and zero backward steps. The factors apply to this toy path. |
| c05 · LSTM tracks | Trace a storm through c. Use the idealized keep preset and close the output gate. | The preset `f=1, i=0` carries c forward. At idealized `o=0`, h is zero and c is still retained. |
| c06 · LSTM arithmetic | Keep, add, and expose in order. Toggle the output gate. | Kept content is `2`, the candidate contribution is `0.4`, and the new c is `2.4`. With idealized `o=1`, h is about `0.984`. Closing o makes h zero while c stays `2.4`. |

## 3. Build decoding, attention, and the recap

**Files** — The same Week 13 slide and widget files and `deck/tests/e2e.test.mjs`.

- [x] Add browser assertions for the stopped decoder trace, the two token-feedback modes, the cross-attention sources, unchanged weights after swapping values, the causal-mask rows, and the recap’s Start check link. Confirm the new assertions fail before these lessons are added.
- [x] Implement lessons c07–c12 and the recap. Keep diagrams legible when the fallback font runs wider. Show c and h on separate tracks, and label Q, K, and V wherever their source matters.
- [x] Run the focused browser tests. Verify that a checked answer and language survive opening its revisit lesson and returning.

| Lesson | Interaction | Verification |
| --- | --- | --- |
| c07 · Recurrent encoder–decoder | Read three events, then decode one token at a time. | “Rain”, “Pumping”, END. Decoding stops at END, leaving two labels for three inputs. |
| c08 · Teacher forcing | Advance the training and generation views to step two. | Both first predict “Dry”. Training feeds the true previous label “Rain”. Generation feeds “Dry”. |
| c09 · Context sources | Trace decoder self-attention and cross-attention separately. | Self-attention takes Q/K/V from decoder representations. Cross-attention takes Q from the decoder and K/V from individual encoder positions. |
| c10 · Scaled attention | Compare scores, reveal the weighted mix, and swap values. | Dot products are `[2,0]`, scaled scores are about `[1.414,0]`, and weights are about `[0.804,0.196]`. The result changes from `5.22` to `2.78` with identical weights. Round only for display. |
| c11 · Positions and mask | Show positions, apply the causal mask, and select rows. | With equal allowed logits, row 2 becomes `[0.5,0.5,0]` and row 1 becomes `[1,0,0]`. Explain that position marks encode order and the mask restricts access before Softmax. Reset starts on row 2. |
| c12 · Multiple heads | Switch the two fixed heads, then combine their outputs. | Head A favors the earlier storm and Head B the latest reading. Combine concatenates head outputs and applies a learned projection. Keep the weights as illustrative rows. |
| Recap | Follow the same timeline through both routes, then open the checks. | The recurrent route passes state, the Transformer route reads encoder positions, and the feedback arrow distinguishes true targets from generated tokens. Start check opens `w13-q01`. |

## 4. Verify the complete chapter

- [x] Run `python deck/build.py`, `npm --prefix deck test`, and `npm --prefix deck run e2e`. The Week 13 standalone file has 22 routes including Outline. The combined file includes every built week available on the branch.
- [x] Open the standalone and combined files with the browser offline. Visit every Week 13 route and watch for script errors. Check all seven cards in both languages, the glossary, and direct links. Exercise Reset and keyboard controls for each interaction.
- [x] Capture each initial and revealed lesson at 1600 × 900. Check the selected font and fallback for clipped labels, diagram overlap, and teaching content entering the footer. Keep mathematical labels in the diagrams and extended explanation in Notes.
- [x] Run `git diff --check` and review the changes against the storyboard before committing the implementation on `feat/week-13`.
