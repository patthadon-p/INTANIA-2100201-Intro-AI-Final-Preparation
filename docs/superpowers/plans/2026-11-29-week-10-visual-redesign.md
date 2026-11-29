# Week 10 Visual Redesign Implementation Plan

> Draft for review. Implementation begins only after the user authorizes it. Execute with the Superpowers planning and verification workflow and track progress in the checkboxes below.

**Goal** — Teach clustering and dimensionality reduction through 15 interactive lesson pages, with enough observations to show overlapping groups, sensitivity to starting centers, and misleading patterns in embeddings.

**Architecture** — Retain the offline Draft C deck. Use one large, linked water-quality dataset as the main example and one curved, uneven-density dataset as a stress test. Compute K-Means steps in the browser and embed reproducible results for the heavier comparisons.

**Tech stack** — Existing HTML, CSS, and JavaScript deck, browser-native Canvas for dense point plots, and the Python standard-library release build. An authoring-only generator can use pinned NumPy, SciPy, and scikit-learn versions to produce the committed data fixtures.

**Baseline** — [Current Week 10 storyboard](../../html-slide-spec/week-10.md) · [Draft C design](../../ux-ui/selected-design.md) · [Source audit](../../html-slide-spec/source-audit.md) · [Week 10 knowledge pool](../../../week-10-unsupervised-learning-and-clustering/knowledge-pool.md)

## Scope and design

- Count 15 teaching pages, plus the existing title and recap. Keep the seven Thai-first checks separate. Teaching copy and chart labels stay in English. This follows the existing distinction between content pages and checks.
- Use the existing 1600 × 900 desktop stage and type scale. Show one main teaching point per page. Move derivations, alternative linkage rules such as Ward, and supplementary metrics such as silhouette or ARI into Notes. Keep formulas needed to interpret the current action in the equation band.
- Considered giving each method its own dataset. That makes isolated effects easy to demonstrate and requires the learner to start over for each comparison. The proposed design keeps the row identities, readings, and follow-up questions constant across methods. The curved stress dataset is reserved for failures that are hard to see in the primary example.
- Use labels, center markers, and patterns as well as color. Keep point IDs off the dense plot until selected. Use a searchable site-ID picker and a narrow strip for the current measurements. Provide a text summary for Canvas plots and keep the sites out of the tab order. Give every drag, hover, and slider action a keyboard equivalent.
- Make the Week 10 version stand on its own in the new storyboard when implemented. Retain the existing plan history and original lecture materials. This planning pass creates only this file.

### Centroid slide layout

```text
Move the centers to their group means
Four groups in 720 standardized conductivity and turbidity readings

Center B     |                  2D scatter
x __  y __  |   ·  · ·     ◇ old ─────→ ◆ mean       · ·
Point count |   · · · ·        · ·             ·   · ·
Changed: …  |   Hover or focus a site to see its ID and distances

Mean of assigned points     |     Inertia before → after
[Assign points]    [Move to means]    [Next iteration]    [Reset]
One live takeaway describing the current step
```

The learner moves a **centroid**. Measured points stay fixed. Memberships may change when the assignments are recalculated. Show an old-center outline, a mean target, and the movement arrow on equal-unit axes so visual distance matches the calculation.

## Data and comparison rules

| Fixture | Size and design | Use |
| --- | --- | --- |
| Monitoring profiles | 720 synthetic samples with stable IDs from six features. Use conductivity, turbidity, temperature, dissolved oxygen, pH, and nitrate with units. Generate uneven groups of 270, 210, 150, and 90 points with overlap, one elongated group, and a few outliers. Keep known generating groups out of the learner’s default view. | Use conductivity and turbidity for the initial **2D K-Means** demonstration. Use all six standardized features for the paired **PCA and t-SNE** comparison. Maintain a point’s ID across every view. |
| Curved stress test | 480 points in two curved groups with unequal density and a small set of bridge points. Store the bridge points as a labelled subset for explanation. | Show where centroid-based partitions and single-link chaining can be misleading. Keep the same points while switching linkage rules. Retain a same-count K-Means snapshot for each planned cut comparison. |
| Arithmetic inset | One inspected point or a two-point centroid example. Reuse the old small cases in Notes where they support an existing check. | Let learners verify one calculation by hand alongside the full plot. |

Use a recorded generator seed for each dataset, stable IDs, reproducible preprocessing, and recorded model parameters. Freeze the exported fixtures only after checking that the specific teaching effects are visible. Display the resulting statistics instead of preselecting a variance percentage or elbow. For axes displayed in standardized units, use the same centering and sample SD convention throughout the example. If an inset uses a different preprocessing convention, identify it beside its values.

## 15 teaching pages

The first column is the visible lesson number. Route IDs preserve the existing deep links by topic, while their order follows this table.

| Page | Route | Teaching point and visual | Learner action and feedback |
| --- | --- | --- | --- |
| 1 | `w10-c01` | **One dataset, two questions.** Plot 720 samples on two named sensor axes and show the six-column row for one sample. | Select a point and follow its ID into a cluster assignment and into a lower-dimensional view. Explain that the initial scatter uses two measured features. Swap cluster IDs to demonstrate that a label change preserves membership. |
| 2 | `w10-c02` | **Assign points to their nearest center.** Show four movable diamonds and the unlabelled 2D cloud. Highlight one point, its two closest options, and their squared distances. | Predict its assignment, then reveal memberships for all 720 points. Drag a center or enter coordinates by keyboard. Preview distances and recompute memberships only when **Assign points** is pressed. |
| 3 | `w10-c03` | **Move each center to its group mean.** Keep the assigned points and their colors in place while showing old centers, mean targets, and travel arrows. | Move the centers to the means. Compare their old and new x and y coordinates, point counts, and inertia with that membership held fixed. Then reassign to show which points cross a boundary. |
| 4 | `w10-c13` | **Inertia counts every squared distance.** Link the scatter to a per-cluster subtotal and the total. Trace one selected point with a distance segment and a contribution value. | Inspect a typical point and a distant point. Drag one center with assignments fixed, then compare the trial against **Move to mean**. Keep trial inertia distinct from the fitted trace. |
| 5 | `w10-c14` | **Different starts can give different results.** Use two fixed starting layouts on the same cloud and show tracks for the centers beside an iteration chart. | Step through Assign and Move or run until the assignments stabilize. Compare counts and final inertia across starts. Explain how a restart can improve the result and why stabilization alone does not establish a global optimum. |
| 6 | `w10-c05` | **Read the elbow on the same scatter.** Put a fitted scatter next to the inertia curve for k = 1–10. | Select a k on the curve to update the scatter, counts, and marginal drop. Pick a reasonable k for a sampling brief, then switch to the curved stress case to inspect a less decisive curve. Label the values as the best observed fits under the stated restart protocol. |
| 7 | `w10-c04` | **Scaling changes which distances dominate.** Compare raw and standardized conductivity and turbidity on the same point IDs. | Switch preprocessing to compare the nearest center, distance contributions, and membership for the selected sample. Seed both fits from the same row IDs. Show the means and SDs used. Compare inertia only within the same data and preprocessing. |
| 8 | `w10-c06` | **Linkage changes which groups merge.** Plot the 480 curved points and highlight one merge in a tree. | Switch single, complete, or average. Show the closest pair, farthest pair, or mean over cross-cluster distances as appropriate. Keep the three-point hand example in Notes for the existing check. |
| 9 | `w10-c07` | **Cut a tree and compare a difficult shape.** Pair a condensed dendrogram based on all 480 points with the complete scatter. | Move a keyboard-accessible cut through preset heights and highlight memberships, including the bridge. At comparison stops with two to six groups, show a same-count K-Means fit on the same standardized coordinates. Read the cut height and membership separately, since switching linkage changes the meaning of a height. |
| 10 | `w10-c08` | **Rotate a PCA axis to capture spread.** Center the 720-point two-feature scatter and draw a candidate axis through its mean. | Rotate with a drag or arrow keys. Show perpendicular guides for up to eight representative points and a score strip. Compute the projected sample variance over all 720 points. Reveal PC1 at the maximum and PC2 perpendicular to it. |
| 11 | `w10-c09` | **Six measurements become component scores.** Link a PC1–PC2 scatter to a signed coefficient chart and the selected site’s six standardized values. | Select a point and reveal how its contributions sum to its score. Reverse one axis and keep the signs of the coefficients and corresponding scores synchronized. |
| 12 | `w10-c10` | **Decide how much variance to keep.** Show the six-axis scree chart, cumulative variance, and a two-axis view. | Toggle the retained component count from 1 to 6. In a dedicated original-feature inset, compare one site’s standardized values with the reconstruction from the chosen number of components. Show exactly which PCs the scatter uses and how much variance those two axes retain. |
| 13 | `w10-c11` | **t-SNE tries to keep similar observations nearby.** Link an original six-feature neighbor view to an actual embedding of the same 720 rows. | Select a site and reveal how its input-space distances become local affinities. Show that the map is adjusted to preserve strong affinities. Put the heavy-tailed map distribution and the loss in Notes. Display the overlap between its 10 original and 10 displayed nearest neighbors. |
| 14 | `w10-c15` | **Change the neighborhood scale or the starting point.** Compare embeddings side by side using the same points and selection. | Toggle perplexity 5, 30, or 60 and seeds 11 or 29, changing one factor at a time. Explain perplexity as an effective neighborhood scale that tunes the input affinities. Show a site with stable neighbors and one whose neighbors change, chosen from calculated overlaps. Keep aspect ratio within each view and label both axes unitless. |
| 15 | `w10-c12` | **Check the readings behind the map.** Pair PCA and t-SNE with a feature table. | Select a point that looks close to another in one map. Compare its original standardized distances, raw readings, and shared neighbors. Choose an output for sampling groups, nested groups, variance retention, or neighbor exploration. |

The title opens on the full scatter and a single question about sampling groups. The recap follows one monitoring site through the four tools and points back to its readings. Preserve the existing checks and answer keys so prior responses stay meaningful. Surface the old numeric examples in Notes on the lessons those checks revisit, including k = 2 versus k = 4 and the separate 90% PCA example.

## Implementation tasks

### 1. Preserve links and support more than twelve lessons

**Files** — `deck/build.py`, `deck/src/shell/core.js`, `deck/src/shell/shell.js`, `deck/src/shell/checks.js`, and the existing build and browser tests.

- [ ] Add tests for the exact Week 10 order in the table, the last lesson at **15 / 15**, primary and secondary revisit targets, and a deep link to old `w10-c05` still opening the elbow. Confirm a standard 12-lesson chapter still navigates as before.
- [ ] Derive each built chapter’s ordered `contentIds` from its actual `slides.html` section order and embed them in the course metadata. Reject duplicates, invalid routes, and missing check or glossary targets. Use the existing defaults for callers testing unpublished chapters. Assert the expected order independently of the emitted metadata.
- [ ] Use the ordered IDs for Previous/Next, Outline, progress, Sources, Terms, and secondary review-link labels. Keep existing route IDs and saved question keys. Update shared docs that describe the current 12-lesson default after implementing Week 10’s exception.

### 2. Generate and verify the 2D K-Means story

**Files** — `deck/src/weeks/week-10/slides.html`, `deck/src/weeks/week-10/widgets.js`, `deck/src/weeks/week-10/data.json`, an authoring generator at `deck/tools/generate_week10_data.py`, and targeted tests. The builder embeds the fixture in the Week 10 payload read by the widgets. Reserve network and scientific dependencies for optional fixture regeneration.

- [ ] Create the deterministic datasets and plot them before locking the fixture. Verify point counts, stable IDs, the presence of overlap and bridge points, and one unambiguous example of a membership change after rescaling or moving a center.
- [ ] Build assignment and update as separate steps with explicit drag and keyboard equivalents. Resolve ties by stable center ID. Preserve an empty center, mark it empty, and let the learner reposition it. Add tests covering a tie, an empty group, a boundary crossing, and Reset.
- [ ] Pin arithmetic with a 2D hand check. The point (1, 1) has squared distances 2 and 10 to centers (0, 0) and (4, 2). For points (0, 0) and (2, 2), moving a single center from (0, 0) to (1, 1) reduces inertia from 8 to 4. Verify that total inertia equals the sum of per-cluster subtotals and that each ordinary Lloyd step is non-increasing within numerical tolerance. Manual drags may raise the trial value. [Lloyd’s least-squares quantization paper](https://doi.org/10.1109/TIT.1982.1056489)
- [ ] Store elbow fits for each k with twelve fixed start seeds per dataset and consistent stopping limits. For each k after the first, also try the previous winning centers plus a new center at their farthest observation. Keep the best candidate and label it as such. Verify k = 1 against the grand mean and keep the iteration curve separate from the elbow curve.

### 3. Link the hierarchical, PCA, and t-SNE views

- [ ] Compute the full hierarchical tree for the stress data, then condense the display without changing the cuts. Verify that higher cuts cannot increase group count for a fixed tree and that a merge at exactly the cut height counts as joined. Check single, complete, and average against cross-pair distances 6 and 8, which give 6, 8, and 7.
- [ ] Use the same standardization and stable point IDs for the six-feature PCA and t-SNE comparison. Verify orthogonal PCA directions, sample variance of projected scores, cumulative variance, and that a simultaneous sign flip leaves the reconstructed point unchanged. Label the eigendirection coefficients and observation scores distinctly. [PCA derivation and scaling discussion](https://doi.org/10.1098/rsta.2015.0202)
- [ ] Generate all six t-SNE views from the same standardized matrix with a pinned tool version, random initialization, a recorded iteration limit, and one change per comparison. Store the coordinates and settings. Calculate neighbor overlap as the intersection size of the two 10-nearest-neighbor sets divided by 10, excluding the selected point. Treat it as a local diagnostic. Keep numeric axes, area, and remote island gaps out of field claims. [Original t-SNE paper](https://jmlr.org/papers/v9/vandermaaten08a.html) · [Experiments on interpreting t-SNE](https://distill.pub/2016/misread-tsne/)
- [ ] Verify that clicking the same site in every projection opens its same raw sensor row. Check the original and displayed neighbor IDs independently, including the stable and fragile examples featured on pages 14–15. Ensure focus, selection, zoom or pan if used, and resets remain usable without a mouse.

### 4. Verify the full chapter

- [ ] Run `python deck/build.py`, `npm --prefix deck test`, and `npm --prefix deck run e2e`. Confirm that Week 10 has 25 standalone routes including Outline and that the combined deck picks up the three additional content routes. Open both files offline and check for external requests or script errors.
- [ ] Capture the initial, stepped, and comparison states at 1600 × 900 with the deck font and the fallback font. Check axis and caption readability, visible keyboard focus, selected point contrast, large-data drag responsiveness, and the fully rendered point count.
- [ ] Test navigation and revisit in both languages and restore a saved prior Week 10 answer in the revised deck. Confirm that the old deep links still land on the same subjects and that glossary lesson numbers reflect the new order.
