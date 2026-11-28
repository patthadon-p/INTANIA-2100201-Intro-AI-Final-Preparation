# Draft D — Progressive reveal

Status: proposed, not selected. Read with [the shared brief](../lecture-slide-redesign.md).

## Idea

Give the lesson the pace of a lecturer building up a slide. Show the data first, add the reasoning, then reveal the conclusion. Keep the figure in the same place so each step feels like the same slide developing.

```text
Entropy is greatest at an even mix
Inspect       Calculate       Explain
─────────────────────────────────────────────
              [eight labels]
       [same central figure each build]

        [Previous build] [Reveal next] [Reset]
One short instruction or result for this build.
─────────────────────────────────────────────
Outline  Notes  Terms  Sources    4 / 12   Prev Next
```

## Composition

- Heading and a three-stage learning sequence on top. This numbering reflects an actual sequence, not decoration.
- A single central visual holds its location across builds. Only relevant layers appear; no simultaneous explanatory paragraph.
- Inspect: show data and a short unscored prompt. Calculate/Trace: show the operation or visited path. Explain: reveal the result and why it matters.
- **Reveal next** advances a build. **Next** in the footer always changes slides. At the final build, Reveal next is disabled and visibly says “Fully revealed.” Previous build remains available.
- Preserve parameter controls. Changing a parameter recalculates the visible layers at the current build. Reset restores the original parameter and first build.
- Complete explanation and Text version remain readable in Notes at any build, so the activity is not a gate to the content.
- Recap is fully visible by default; title, outline, question and results do not acquire pointless builds.

## Tokens

White `#FFFFFF` canvas; deep blue `#193452` ink; blue `#2458A6` primary controls; pale blue `#EAF1FC` active build; neutral `#465C73`; rules `#D2DEED`. An amber `#9A6500` underline can distinguish the active build. Class colors remain shared teal and rust. Type follows the shared brief.

## Example treatment

- Tree: inspect unflagged report at 5 → trace No at Flag → reveal No at reading and Routine leaf, with full role terminology in Notes.
- Entropy: inspect labels → add curve and current proportions → show formula result and interpretation.
- Weighted entropy: inspect group sizes → attach 2/8 and 6/8 weights → show 0.689 and explain why equal averaging understates uncertainty.
- Title and recap stay quiet and fully readable. Question checking stays exactly as specified in the existing deck.

On a phone: keep the build sequence compact above the figure. Reveal controls sit immediately below the figure; route navigation stays at the bottom. The learner must never need to scroll to discover whether a button reveals content or leaves the slide.

## Why choose it

Closest to a lecturer guiding attention through a slide. It minimizes what must be read at once. It also adds reveal clicks and requires careful focus/live-caption handling; users who want quick review may prefer A or C.

Selection reference: **D**. Visual preview: [gallery](index.html?design=d&slide=entropy). Use Reveal next twice to compare the completed state with A–C.
