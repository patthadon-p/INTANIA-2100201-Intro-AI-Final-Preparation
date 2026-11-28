# Week 9 · Decision trees

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt). No local lecture slide PDF was provided. This pool follows the seven clips, from the tree introduction through the Python demo.
- **Study priority:** Trace decisions, calculate impurity and information gain, and explain why a tree that fits its training rows might fail on fresh rows. The final is four-choice, mostly in Thai, with no coding questions (student-reported). The Python demo and the tracing task are optional practice in reading basic Python. How many questions come from this week is unknown.
- **Supplemental:** The water-sample records, thresholds, exercises, and slide activities are invented for learning. Use the thresholds only to follow the toy tree.

## Start here

A campus water team receives sample reports. Some need a recheck and some are routine. A decision tree asks one question at a time, such as “Did the sensor flag this sample?” Each answer sends the report along a branch until it reaches a classification.

After this lecture, you should be able to:

- Read a tree and trace a new sample to a prediction.
- Measure how mixed a group is and compare two candidate splits.
- Explain how restricting or pruning a tree can help it generalize.
- Predict the result of a small Python function that follows tree rules.

## Core topics

<a id="w09-tree-rules"></a>
### Read the tree from the top

The **root** is the first test. An **internal node** tests a feature, a **branch** represents an answer, and a **leaf** gives a prediction, often the majority class among training rows that reached it. A feature is an input, such as turbidity or a sensor flag. A class label is the category the tree is trained to predict. Numeric split rules need an explicit boundary, such as “less than or equal to 5.” Read the Yes and No branches in the order shown.

Several different trees can classify the same training rows. The lecture’s discussion of smaller trees (Hypothesis Space และต้นไม้ต้นเล็กที่สุด) motivates preferring useful rules that describe several cases. A greedy tree builder picks a good split at the current node, then repeats the process in its children. Greedy choices do not guarantee the globally smallest tree. Typical stopping conditions include a pure node, no useful split, and a maximum depth. **Source:** `video_transcript.txt:1–329` and `video_transcript.txt:521–1027`.

<a id="w09-information-gain"></a>
### Measure what a split improves

**Entropy** measures uncertainty about the label. For class proportions `p(c)`, entropy is `H = −Σ p(c) log₂ p(c)` in bits. A pure group has entropy `0`. A group split evenly between two classes has entropy `1`. Treat a zero-count term as zero.

**Information gain** is the uncertainty removed by asking a question:

`IG = H(parent) − Σ (child size / parent size) × H(child)`

Weight each child by how many rows enter it. Otherwise a tiny pure group can appear to count as much as a large mixed one. For an entropy-based split, prefer the candidate with the larger information gain. **Source:** Entropy at `video_transcript.txt:330–520` and Information Gain และการสร้างต้นไม้ at `video_transcript.txt:521–1027`.

<a id="w09-impurity-and-pruning"></a>
### Compare split criteria and watch for overfitting

- **Gini impurity** is `1 − Σ p(c)²`. A pure group gives `0` and a balanced binary group gives `0.5`. A tree can choose the largest reduction in weighted Gini. Entropy and Gini use different scales, so compare candidates with the same criterion. **Source:** `video_transcript.txt:1106–1135` and the Python comparison near `video_transcript.txt:1240–1326`.
- **Overfitting** occurs when extra rules fit quirks of training examples and predictions get worse on unseen cases. **Pre-pruning** limits growth, for instance with a depth cap. **Post-pruning** grows the tree first and then removes branches that add too little benefit under the pruning rule. **Source:** `video_transcript.txt:1121–1229`.
- **Optional · Gain ratio.** An ID-like feature can create many tiny pure groups and get high information gain. Gain ratio divides information gain by the entropy of the **branch sizes**. A split into two equal branches has split information of one bit. **Supplemental edge case:** A split that sends everyone to one branch has denominator zero. Discard that candidate. **Source:** `video_transcript.txt:1028–1105`.
- **Optional · Python demo.** The lecture compares impurity curves, then uses a tree from scikit-learn on Iris measurements. The workflow is to fit on rows with labels and inspect the learned thresholds and class counts. Here we hand-code a tiny tree to make the path visible. **Source:** `video_transcript.txt:1231–1639`.

## Worked example

**Supplemental · Find a good first question.** Four reports have known labels.

| Report | Sensor flagged? | Morning shift? | Label |
| --- | --- | --- | --- |
| A | Yes | Yes | Recheck |
| B | Yes | No | Recheck |
| C | No | Yes | Routine |
| D | No | No | Routine |

1. The parent has two of each label, so `H(parent) = 1` bit.
2. **Sensor flagged?** gives two pure children. The weighted child entropy is `(2/4)×0 + (2/4)×0 = 0`. Information gain is `1` bit.
3. **Morning shift?** puts one of each label in each child. The weighted child entropy is `(2/4)×1 + (2/4)×1 = 1`. Information gain is `0`.
4. Choose the sensor flag for this training set. Check performance on separate reports before treating it as reliable.

## Practice

1. **Weighted split.** Eight reports are balanced overall. A split sends two recheck reports left and six reports right. The right group has two recheck and four routine reports. What is the information gain to three decimals? [Answer](#answer-w09-information-gain-practice-1)
2. **Trace Python.** For pairs `(flagged, turbidity)`, follow this tree: flagged reports go to Recheck. For unflagged reports, a reading greater than 5 goes to Recheck, and 5 or below goes to Routine. Predict the results for `(True, 2)`, `(False, 5)`, and `(False, 6)`. [Answer](#answer-w09-tree-rules-practice-1)
3. **Spot the overfit.** A tree creates one branch per unique sample ID and gets every training row right. New samples have unseen IDs. What would you change and what data would you use to compare the trees? [Answer](#answer-w09-impurity-and-pruning-practice-1)

**Common mistake:** Averaging child entropies as if both children contained the same number of reports. Write the counts beside each branch before calculating.

## Slide activity

- **ID:** `w09-information-gain-activity-1`
- **Show:** The four worked-example cards and two empty pairs of branch bins, one pair for Sensor flagged and one for Morning shift. Use both text labels and color for the class.
- **Ask:** Choose a first split and sort the reports into its bins. Commit to a prediction about which split removes more uncertainty before revealing the numbers.
- **Reveal:** Sensor flagged gives `1` bit of gain. Morning shift gives `0`. [Answer and explanation](#answer-w09-information-gain-activity-1)
- **Feedback:** “Both splits made equally sized groups. Compare which labels are mixed inside each group.”

**More HTML slide concepts.** Each row is a separate activity that can reuse the same small data table where appropriate.

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w09-tree-rules-activity-2` | A tree and one incoming report | Click the branch taken at each node. | Highlight the full path. At the reading of exactly 5, show why “greater than 5” takes the No branch. |
| `w09-information-gain-activity-3` | An entropy curve and eight label tiles | Swap labels to move the class balance. | Mark the two pure endpoints and the peak at a 50–50 mix. |
| `w09-information-gain-activity-4` | One pure child and one mixed child | Move a branch-size slider while keeping each child’s label proportions fixed. | Animate the contribution of each child to weighted residual entropy. Larger branches count more. |
| `w09-impurity-and-pruning-activity-5` | A branch per unique ID beside a split on a real feature | Try both splits on one new report. | The ID split memorizes training rows and offers no learned rule for the new ID. Reveal the candidate’s gain ratio as a second comparison. |
| `w09-impurity-and-pruning-activity-6` | Three precomputed trees of increasing depth and train/validation scores | Pick a tree, then reveal results on a held-out set. | Show a case where perfect training accuracy coincides with weaker validation performance. |
| `w09-impurity-and-pruning-activity-7` | Overlapping Gini and entropy curves with their own scales labeled | Move the class-mix slider and predict where both are highest. | Both are highest at a balanced mix. Their peak values differ because they are different measures. |

## Answer key

<a id="answer-w09-information-gain-practice-1"></a>
**Weighted split.** The left entropy is `0`. The right entropy is approximately `0.9183`. Information gain is `1 − (2/8 × 0 + 6/8 × 0.9183) ≈ 0.311` bits.

<a id="answer-w09-tree-rules-practice-1"></a>
**Trace Python.** Python 3, standard library only. Equality takes the Routine branch when there is no flag.

```python
def classify(flagged, turbidity):
    if flagged or turbidity > 5:
        return "Recheck"
    return "Routine"


reports = [(True, 2), (False, 5), (False, 6)]
print([classify(flagged, value) for flagged, value in reports])
# Expected: "['Recheck', 'Routine', 'Recheck']"
```

<a id="answer-w09-impurity-and-pruning-practice-1"></a>
**Spot the overfit.** Remove the unique ID as a feature. Compare shallower or pruned trees on validation reports whose labels are known and whose rows were not used for training.

<a id="answer-w09-information-gain-activity-1"></a>
**Sorting activity.** A and B go to the flagged branch, C and D to the unflagged branch. Each branch is pure. The morning split produces A with C and B with D, with mixed labels in both branches.
