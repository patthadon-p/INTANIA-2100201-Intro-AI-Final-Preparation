# Draft B — Diagram first

Status: proposed, not selected. Read with [the shared brief](../lecture-slide-redesign.md).

## Idea

Let one large diagram carry the explanation. Use nearby labels rather than an accompanying paragraph. This resembles a lecture slide where the lecturer points at the important part of a tree or plot.

```text
Entropy is greatest at an even mix
             [eight class marks]

  Pure: H = 0   [large curve]   Even mix: H = 1
                   [0 2 4 6 8]

An even mix has entropy 1 bit.
─────────────────────────────────────────────
Outline  Notes  Terms  Sources    4 / 12   Prev Next
```

## Composition

- One central figure across the content area. No explanatory left or right column.
- Allow two small figure annotations, each at most eight words, positioned near the object they describe. The complete interpretation is in the takeaway; fuller explanation remains in Notes.
- Avoid leader lines unless they identify a real object. Axis labels sit outside plotted paths; live value labels occupy their own reserved area.
- Controls form one centered row below the figure. The dominant visual does not have an enclosing card or graph-paper background.
- Calculation slides use a central equation below proportional groups. The diagram still dominates, but essential arithmetic is not hidden.
- Questions remain full-width, with one answer per row; recap uses a single left-to-right three-part diagram.

## Tokens

White `#FFFFFF` canvas; dark blue-green `#163F43` ink; `#006C66` controls and structural accent; pale teal `#E8F4F1` takeaway; secondary `#3D6467`; rules `#CCDEDC`. Recheck remains rust, Routine teal. Type follows the shared brief.

## Example treatment

- Tree: large node-and-branch diagram with input report just above the root; inline No/Yes labels, current path outlined.
- Entropy: eight class marks above a wide curve, with pure and mixed annotations near the endpoints and peak.
- Weighted entropy: groups sized according to 2/8 and 6/8, with their weight and entropy directly below them; equation centered below.
- Title: centered topic and a broad representative tree.
- Results: aligned rows and a short score sentence, not large statistic boxes.

On a phone: annotations become short captions immediately before their figure segment. The curve gets fewer ticks; trees wrap labels. Do not retain desktop label positioning when it makes text too small.

## Why choose it

Best if the current text volume is the main obstacle and the figures are the part the user wants to study. It gives graphs, trees and future CNN grids the most room. More prose must move into Notes, which makes strong captions essential for self-study.

Selection reference: **B**. Visual preview: [gallery](index.html?design=b&slide=entropy).
