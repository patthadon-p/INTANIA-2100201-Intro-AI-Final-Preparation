# Week 10 · Clustering and dimensionality reduction

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt), with four clips on K-Means, agglomerative clustering, PCA, and t-SNE. **Supporting:** [Lecture slides](./lecture-slide.pdf). References use PDF page numbers because several printed slide numbers differ. The section title spells out PCA as “Principle”; the standard term is **Principal Component Analysis**.
- **Study priority:** Trace a K-Means iteration and a hierarchical merge, explain feature scaling, and interpret PCA and t-SNE plots. The final is four-choice, mostly in Thai, with no coding questions (student-reported). The short coding drill is optional practice in reading basic Python. How many questions come from this week is unknown.
- **Supplemental:** The monitoring sites and readings are invented. A group discovered by an algorithm is a pattern to investigate before assigning it an environmental meaning.

## Start here

You receive rows from water-quality monitoring sites. Each site has measurements such as conductivity, temperature, and dissolved oxygen, and none is labelled with a site type. You can group sites with similar profiles or summarize many measurements on a two-axis plot. These are two different questions.

After this lecture, you should be able to:

- Distinguish clustering from dimensionality reduction.
- Assign points to K-Means centers and compute one update.
- Follow a hierarchical merge and interpret a cut through its tree.
- Explain when scale matters and what PCA and t-SNE plots can tell you.

## Core topics

<a id="w10-k-means"></a>
### K-Means and feature scale

In **unsupervised learning**, training data has input measurements without target labels. **Clustering** assigns observations to groups based on a chosen similarity or distance. **Dimensionality reduction** represents each observation with fewer coordinates. A 2D plot can help inspect patterns without assigning a cluster.

In Euclidean K-Means, pick `k` centers. Assign each point to the nearest center, then replace each center with the mean of the points assigned to it. A **centroid** is this group average. Repeat until assignments or centers stabilize, or until a stopping limit. The objective is **inertia**, the sum of squared distances from each point to its assigned center. Starting centers can change which solution is reached. An elbow plot compares inertia for different `k` values and looks for diminishing returns. The bend can be ambiguous.

Scale matters. A feature with larger numeric differences can dominate Euclidean distance. Standardizing a feature usually subtracts its mean and divides by its standard deviation. Choose the scaling with the physical meaning of your features in mind. Inspect outliers, which can pull means toward them. **Sources:** `video_transcript.txt:1–824`, with center updates around `video_transcript.txt:175–301`, elbow around `video_transcript.txt:540–587`, and the scaling and pipeline demo around `video_transcript.txt:716–817`. `lecture-slide.pdf, pp. 11–20` and `lecture-slide.pdf, pp. 30–49`.

<a id="w10-hierarchical"></a>
### Agglomerative clustering and linkage

Begin with each site in its own cluster. Repeatedly merge the closest pair of clusters. Their distance depends on the **linkage** rule. **Single** uses the closest pair of observations across clusters, **complete** the farthest pair, and **average** the mean of all cross-cluster pair distances. **Centroid** linkage compares cluster centroids. **Ward** chooses a merge that adds the least within-cluster sum of squares under Euclidean geometry.

A **dendrogram** shows which groups merged and at what linkage height. Cutting the tree at a chosen height gives a partition. A high cut usually gives fewer groups. The left-to-right order of leaves can change when branches are flipped. Read the connections and heights. **Sources:** `video_transcript.txt:825–1269`, especially `video_transcript.txt:916–956` and `video_transcript.txt:1087–1106`. `lecture-slide.pdf, pp. 50–76`.

<a id="w10-pca"></a>
### PCA keeps directions with the greatest variance

Imagine a streak of points on a conductivity-versus-solids scatterplot. Center the points around their mean. Draw an axis along the streak and project the points onto it. That projection shows how the sites differ along one common pattern. **PC1** is the linear direction with the greatest variance in the projected data. Later components capture the greatest remaining variance in perpendicular directions.

**Scores** locate observations in the new coordinates. The component’s feature coefficients describe the direction, and the **explained variance ratio** is the fraction of total variance captured by a component. With different units or very different numerical spreads, decide whether to standardize before PCA. Large variance alone does not show what causes a pattern. **Optional:** Eigenvectors of the centered data’s covariance matrix give the component directions, and eigenvalues give their variances. **Sources:** `video_transcript.txt:1270–1731` and `lecture-slide.pdf, pp. 78–100`, `lecture-slide.pdf, pp. 105–116`.

<a id="w10-t-sne"></a>
### t-SNE emphasizes local neighbors

**t-SNE** makes a low-dimensional visualization that aims to retain local neighbor relationships from the original measurements. **Perplexity** influences the effective neighborhood size. Runs can produce different arrangements with different settings or starts. Check whether nearby points stay near each other. Treat axis directions, island area, and distances between far-apart islands with care. A visible island alone does not establish the number of true groups. **Sources:** `video_transcript.txt:1732–2164`, with perplexity around `video_transcript.txt:1890–1917`. `lecture-slide.pdf, pp. 124–132` and `lecture-slide.pdf, pp. 141–159`.

## Worked example

**Supplemental · One K-Means step.** Four sites have a single scaled feature with values `[0, 2, 8, 10]`. Start with `k = 2` and centers `[0, 8]`.

1. `0` and `2` are nearer to center 0. `8` and `10` are nearer to center 8.
2. Average each group. The new centers are `(0+2)/2 = 1` and `(8+10)/2 = 9`.
3. A second assignment gives the same memberships. Before the update, inertia was `0²+2²+0²+2² = 8`. With updated centers it is `1²+1²+1²+1² = 4`.
4. On the same line, agglomerative single linkage would first find two tied nearest pairs at distance 2. A deterministic tie policy can choose which one is drawn first.

## Practice

1. **Complete one K-Means update.** Assign `[0, 2, 8, 10]` to initial centers `[0, 8]` and update the two means. Use the first center for a tie. For an empty group keep its old center for this toy implementation. [Answer](#answer-w10-k-means-practice-1)
2. **Compare linkage.** Three sites lie at `0, 2, 8`. Which pair merges first? Once it has merged, what distance separates that cluster from site 8 under single linkage and under complete linkage? [Answer](#answer-w10-hierarchical-practice-1)
3. **Read a PCA plot.** PC1 explains 72% and PC2 explains 18% of variance. What percent does the 2D plot retain and what information about causes can you take from this alone? [Answer](#answer-w10-pca-practice-1)
4. **Inspect two t-SNE views.** In two runs the same four sites stay neighbors, but their island moves. Which observation is useful to check in the original measurements? [Answer](#answer-w10-t-sne-practice-1)

**Common mistake:** Calling clustering accuracy from the number of visible groups. Inspect the feature profiles or compare cluster assignments against independent information if you have it.

## Slide activity

- **ID:** `w10-k-means-activity-1`
- **Show:** A number line with four labeled sites at `0, 2, 8, 10` and two movable centers at `0` and `8`.
- **Ask:** Predict each assignment and drag the centers to the means. Offer click buttons as an alternative to dragging.
- **Reveal:** The assignments form `[0, 2]` and `[8, 10]`. The new centers are `[1, 9]` and inertia falls from `8` to `4`. [Answer and explanation](#answer-w10-k-means-activity-1)
- **Feedback:** “The next center is the average of the points in its group. It can land between two monitoring sites.”

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w10-k-means-activity-2` | A 2D scatterplot with an outlier just outside the main groups | Move the outlier or choose a different initialization. | Step through each update and compare the resulting centers and inertia. |
| `w10-k-means-activity-3` | Sites on two axes with very different numeric scales | Toggle raw and standardized distances before choosing the nearest site. | Show each feature’s contribution to squared distance. Let the class say when a larger contribution would make sense. |
| `w10-k-means-activity-4` | A set of precomputed cluster maps and an inertia curve | Move `k` and pick a bend before revealing where marginal improvements shrink. | An elbow is a heuristic. Two plausible values of `k` can tell different stories about the same data. |
| `w10-hierarchical-activity-5` | Three site groups with a bridge of intermediate points | Switch single, complete, or average linkage, then cut the dendrogram. | Animate which pair drives each merge. Single linkage can chain groups via nearby bridge points. |
| `w10-pca-activity-6` | A 2D site scatterplot and a rotatable line through its mean | Rotate the line and predict where projected variance is largest. | Drop perpendicular projection marks and reveal the PC1 direction at the peak. |
| `w10-t-sne-activity-7` | Three precomputed embeddings with different seeds or perplexities | Hover or focus a site and compare its highlighted nearest neighbors across views. | Some local relationships repeat while island placement changes. Check distances in the original feature space. |
| `w10-pca-activity-8` | PCA axes and a t-SNE view linked to the same site table | Match questions such as “How much variance was retained?” to the appropriate view. | Only the PCA panel reports component variance. Either plot can suggest where to inspect the original measurements. |

## Answer key

<a id="answer-w10-k-means-practice-1"></a>
**One K-Means update.** Python 3, standard library only. `min` over the center indices keeps the first index on ties. The empty-group rule keeps the old center.

```python
points = [0, 2, 8, 10]
centers = [0, 8]
groups = [[] for _ in centers]
for point in points:
    nearest = min(range(len(centers)), key=lambda j: abs(point - centers[j]))
    groups[nearest].append(point)
updated = [sum(group) / len(group) if group else center
           for group, center in zip(groups, centers)]
print(groups)
print(updated)
# Expected: "[[0, 2], [8, 10]]\n[1.0, 9.0]"
```

<a id="answer-w10-hierarchical-practice-1"></a>
**Compare linkage.** Merge 0 and 2 first. The cross-cluster distances to 8 are 8 and 6. Single linkage is `6` and complete linkage is `8`.

<a id="answer-w10-pca-practice-1"></a>
**Read a PCA plot.** The two components retain 90% of total variance under the preprocessing used. The plot alone gives no causal explanation.

<a id="answer-w10-t-sne-practice-1"></a>
**Inspect two t-SNE views.** Check whether the four sites are similar on the original features. Absolute island placement can change without changing local neighbors.

<a id="answer-w10-k-means-activity-1"></a>
**Center reveal.** Average 0 and 2 to get 1, and 8 and 10 to get 9. Each of the four points is now one unit from its center.
