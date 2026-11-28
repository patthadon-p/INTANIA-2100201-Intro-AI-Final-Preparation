# Draft C — Worked example

Status: **Selected by the user on 28 November 2026.** This original brief is retained as a visual reference. Use [the canonical selected design](../selected-design.md) and [Claude implementation plan](../../superpowers/plans/2026-11-28-draft-c-slide-redesign.md) for the resolved requirements.

## Idea

Compose the slide like a lecturer working through a calculation: show the inputs, show the operation, then state the answer. Make comparisons explicit and keep related numbers aligned.

```text
Entropy is greatest at an even mix
Eight labels: 4 Recheck and 4 Routine.
─────────────────────────────────────────────
Class mix                   Entropy curve
[eight class marks]          [plot]
p(R) = 4/8 = 0.5             maximum at 0.5
─────────────────────────────────────────────
H = −(0.5 log₂ 0.5 + 0.5 log₂ 0.5) = 1 bit
An even mix is the most uncertain binary case.
─────────────────────────────────────────────
Outline  Notes  Terms  Sources    4 / 12   Prev Next
```

## Composition

- Heading and one premise span the width.
- Two aligned, unequal or equal working areas occupy the middle depending on the example. They are open regions separated by space or a rule, not generic cards.
- One full-width equation band sits below. On non-numeric slides this becomes a trace such as No → No → Routine.
- The takeaway explains the calculation; it does not repeat the same number without meaning.
- Parameters sit by the input region. A reveal exposes the calculation when the lesson calls for predicting first.
- Questions use the same alignment discipline: prompt, four rows, one checking action, feedback. No companion panel.

## Tokens

White `#FFFFFF` canvas; dark ink `#292848`; purple `#62539D` structural accent and primary control; pale lavender `#F0EDF8` equation area; secondary `#5A5972`; rules `#DCD8E8`. Semantic class colors remain shared teal and rust. TH SarabunPSK for all teaching copy; formulas use glyph fallback only where needed.

## Example treatment

- Tree: input report on the left, tree on the right, evaluated condition trace below.
- Entropy: class counts and probabilities on the left, curve on the right, substituted formula below.
- Weighted entropy: equal-average mistake on one side and correct weighted result on the other, explicitly labelled; 0.459 and 0.689 are not presented as equivalent alternatives.
- Recap: three aligned statements showing rule, example and conclusion.
- Title: a short problem statement with a sample input/output.
- Results: concise count row and question-status table.

On a phone: stack premise, inputs, diagram, equation and takeaway. Wrap arithmetic at logical operators, not in the middle of numeric terms. There is no horizontal equation scrolling.

## Why choose it

Strongest for exam preparation involving entropy, gain, dimensions and parameter counts. It exposes the arithmetic that the current interface hides. Large trees may need a wider working area and shorter input block; do not force every lesson into equal halves.

Selection reference: **C**. Visual preview: [gallery](index.html?design=c&slide=entropy).
