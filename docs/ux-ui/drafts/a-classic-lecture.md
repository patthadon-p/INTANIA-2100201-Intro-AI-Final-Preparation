# Draft A — Classic lecture

Status: proposed, not selected. Read with [the shared brief](../lecture-slide-redesign.md).

## Idea

Make it look immediately like a university lecture slide. A clear statement at the top, a short explanation on the left, and one large diagram on the right. The bottom sentence tells the student what to remember.

```text
Entropy is greatest at an even mix
─────────────────────────────────────────────
One class: no uncertainty.   [eight labels]
                            [entropy curve]
Even mix: most uncertainty.  [value + controls]

An even mix has entropy 1 bit.
─────────────────────────────────────────────
Outline  Notes  Terms  Sources    4 / 12   Prev Next
```

## Composition

- Content width: 1448 stage px. The lesson body has 38% text and 62% figure, with a 56 px gap included in that width. Left-align heading, explanation and takeaway.
- At most two short teaching statements on the left. No text cards, rounded side panel, or vertically scrolling column.
- Diagram labels live in the figure; result lives in the takeaway. A formula can sit below the two statements when it is central to the lesson.
- Interaction controls sit immediately under the diagram. A pressed parameter has a strong outline and filled tint, not a font-dependent tick.
- Questions use the full width; they do not inherit the text/diagram columns.

## Tokens

White `#FFFFFF` canvas; navy `#18334D` ink and primary controls; blue `#315E9D` structural accent; pale blue `#EDF3FA` takeaway; secondary `#42566B`; rules `#D2DDE8`. Class marks retain the shared teal/rust meaning. Type follows the shared brief, using TH SarabunPSK.

## Example treatment

- Tree: left text explains that each test chooses a branch; right tree highlights No then No for reading 5.
- Entropy: left explains pure versus mixed; right shows eight labels and the curve. All five class-count settings remain available.
- Weighted entropy: left explains why the larger group counts more; right shows groups of two and six. The weighted equation is visible.
- Recap: three open columns, aligned like a lecturer's summary slide.
- Title: large topic on the left, representative tree on the right, one goal below.
- Results: simple question list and review actions, with no dashboard cards.

On a phone: title → two short statements → simplified diagram → controls → takeaway. No squeezed two-column layout. Shared overlays and navigation apply unchanged.

## Why choose it

The most familiar structure and the least relearning. Good for independent reading and projection. Compared with B, the diagram gives up some width; compared with D, the initial explanation is more complete without reveal clicks.

Selection reference: **A**. Visual preview: [gallery](index.html?design=a&slide=entropy).
