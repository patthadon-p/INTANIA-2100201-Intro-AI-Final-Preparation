# Lecture-slide design drafts

**Status: Draft C — Worked example selected by the user on 28 November 2026.** It is now implemented in all six weeks of the production deck.

Use [the selected design](../selected-design.md) and [Claude implementation plan](../../superpowers/plans/2026-11-28-draft-c-slide-redesign.md) for implementation. The four alternatives remain here for reference.

Open [index.html](index.html) in a browser. It works directly from the file, offline. The top bar is only for comparing designs; it will not be part of the real deck.

| Option | Best reason to choose it | Brief |
| --- | --- | --- |
| A — Classic lecture | Familiar explanation beside a diagram | [A](a-classic-lecture.md) |
| B — Diagram first | Large visual with very little surrounding text | [B](b-diagram-first.md) |
| C — Worked example | Inputs, calculation and answer clearly separated | [C](c-worked-example.md) |
| D — Progressive reveal | One slide explained in three successive builds | [D](d-progressive-reveal.md) |

The [shared redesign brief](../lecture-slide-redesign.md) describes the content-preservation rules, all screen families, phone behavior, navigation and later Claude handoff. Making these drafts did not change `current-design.md` or the production `deck/` files.

## How to compare

1. Compare the entropy slide in all four drafts. They initially show the same 4-of-8 mixture. D's gallery thumbnail shows its explained state; Previous build lets you inspect the earlier states.
2. Use the Screen selector to see a tree, weighted calculation, Thai question, title, recap, results and outline. Each draft contains eight representative screens.
3. In D, use Reveal next to develop the slide; footer Next changes screens. In the other drafts, try the parameter controls and the tree path.
4. Try the question's English switch, check an answer, open its explanation and follow Review this idea / Back to check.
5. Resize to a phone width to see the reflowed layout and separate phone diagrams. Scroll vertically as needed. The final deck will also retain the complete per-lesson controls; these prototypes use a fixed unflagged report at reading 5 for the tree sample.

The initial entropy mixture of four and weighted comparison are chosen for visual comparison. Prototype Reset returns to that demonstration state. The production deck's original starting values remain specified in the storyboard and shared brief.

## What is and is not implemented

- These are disposable design prototypes, not production deck code. Navigation skips between representative samples.
- Real lesson notes, source citations and bilingual question 1 were extracted from the Week 9 pilot slides and the storyboard by `build_previews.py`. The compact Terms overlay is an illustrative subset, not the full production glossary.
- The sample results are illustrative and do not represent any user's answers. Saved progress and complete scoring live only in the production deck.
- Choosing a draft in the preview only changes its display. The saved user decision is C; the selector does not change that decision.

## Files and verification

- `preview-template.html`: editable mockup source.
- `build_previews.py`: inserts the source lesson/question copy and produces `index.html`.
- `review_previews.mjs`: renders desktop/phone examples and checks the prototype controls using the project's existing Playwright dependency.
- `previews/`: four desktop examples and four phone examples per draft, comparison image, and layout-check results.

The gallery was built from the repository root with:

```powershell
python docs/ux-ui/drafts/build_previews.py
node docs/ux-ui/drafts/review_previews.mjs
```

`build_previews.py` reads the pilot markup (`p.lead`, `details.why` and `details.textview` in Week 9's `slides.html`). Draft C moved that copy into each lesson's `.notes-content`, so the script no longer runs against the current deck. The committed `index.html` and `previews/` remain the record of the four drafts.

Review covered 32 desktop screens at 1600×900, 16 phone screens at 390×844, and entropy reflow at 360 px. It checked horizontal overflow, desktop stage/footer clipping, JavaScript errors, entropy updates, D's reveal sequence, Notes, question language/selection and revisit restoration. These checks validate the mockups only; the production deck has its own tests.

## Selection record

The user selected **C — Worked example** on 28 November 2026, with no hybrid or other changes requested. The final design is `../selected-design.md`; its implementation plan is `../../superpowers/plans/2026-11-28-draft-c-slide-redesign.md`. The selection itself did not change the production deck; Draft C was implemented afterwards.
