# Week 8 · Naive Bayes

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt). No local lecture slide PDF was provided. The clips cover Bayes’ theorem, a classifier, and text classification.
- **Study priority:** Read conditional probabilities in the right direction, update a prior, and compare class scores by hand. The final is four-choice, mostly in Thai, with no coding questions (student-reported). The transcript’s Python demonstration and this pool’s scoring task are optional practice in reading basic Python. How many questions come from this week is unknown.
- **Supplemental:** Counts, sensor readings, message examples, and exercises in this pool are invented. They illustrate probability and classification with no real-world alert thresholds.

## Start here

A turbidity sensor flags a water sample. How much should the flag change your belief that the sample needs a recheck? The answer depends on both how often the sensor flags recheck samples and how common rechecks were before you saw the flag.

After this lecture, you should be able to:

- Identify a prior, likelihood, and posterior in a simple story.
- Explain the conditional independence assumption in Naive Bayes.
- Compare class scores by hand and with a short Python expression.
- Turn short messages into word features and explain what information the representation loses.

## Core topics

<a id="w08-bayes-update"></a>
### Update belief when evidence arrives

`P(A | B)` means “among cases where B happened, how often did A happen?” The denominator is the population described after the bar. `P(flag | recheck)` looks only at samples that need rechecking. `P(recheck | flag)` looks at all flagged samples. The two groups usually have different sizes.

Bayes’ rule: `P(C | E) = P(E | C) × P(C) / P(E)`

- **Prior** `P(C)` is the starting probability of class C.
- **Likelihood** `P(E | C)` is how often the evidence appears within class C.
- **Posterior** `P(C | E)` is the updated probability after seeing the evidence.
- **Evidence probability** `P(E)` includes every way the evidence can occur: `Σ_c P(E | c) × P(c)` across mutually exclusive, exhaustive classes.

Rare events can stay uncommon even after a positive flag if false flags outnumber true ones. **Source:** แนะนำทฤษฎี Bayes and ตัวอย่างยอดฮิตของ Bayes Theorem in `video_transcript.txt:1–337`. The belief update (เปลี่ยนความเชื่อของคน) and Probability of Cheating clips provide further applications in `video_transcript.txt:338–496`.

<a id="w08-class-score"></a>
### Compare classes using several features

For an alert with features `x₁, …, xₖ`, Naive Bayes computes the score `P(c) × ∏ᵢ P(xᵢ | c)` for each candidate class `c`. It assumes the features are independent **within each class**, so the joint likelihood within that class can be expressed as a product. This is a modelling assumption. A rain flag and a high-runoff flag can carry overlapping information even within the same class.

The largest score gives the predicted class. If the problem asks for a probability, divide each score by the sum of all class scores, provided the sum is positive. With a count table, estimate a class prior by dividing its class count by the total. Estimate a feature likelihood by dividing the matching count within a class by that class’s count for a categorical feature. **Source:** `video_transcript.txt:497–722`.

<a id="w08-text-features"></a>
### Convert messages into features

Build a fixed **vocabulary** from training messages, assign one column to each selected word, and keep that column order for new messages. A **bag of words** records counts or presence in those columns, so changing word order alone keeps the representation the same. Tokenization decides what counts as a word. Preprocessing can drop selected common words or map word forms to a common form. The lecture moves from this representation to a Python classification demo with TF–IDF, which gives different weights to words based on how they occur across the collection. **Source:** the two Text Classification clips, `video_transcript.txt:723–814` and `video_transcript.txt:815–929`; TF–IDF near `video_transcript.txt:875–893`. Some tool names are garbled in the captions, so exact API names are omitted here.

**Optional · Supplemental.** A zero likelihood makes the whole unsmoothed class score zero. For a fixed vocabulary of size `V`, add-one smoothing of word counts uses `(word count in class + 1) / (all training word counts in class + V)`. That denominator is for a count-based word model. Different feature models have different denominators. Store log-scores for long products: multiplication becomes addition, and the largest score still wins.

## Worked example

**Supplemental · Read a positive sensor flag.** Imagine 1,000 samples. Ten need rechecking. A toy sensor flags 8 of those 10 and 99 of the 990 routine samples.

| Actual sample type | Flagged | Unflagged | Total |
| --- | ---: | ---: | ---: |
| Recheck | 8 | 2 | 10 |
| Routine | 99 | 891 | 990 |

1. Prior: `P(recheck) = 10/1000 = 1%`.
2. Likelihoods: `P(flag | recheck) = 8/10 = 80%` and `P(flag | routine) = 99/990 = 10%`.
3. Among the 107 flagged samples, 8 are rechecks. The posterior is `8/107 ≈ 7.5%`.
4. The flag raised the probability from 1% to about 7.5%. A decision to follow up also depends on the cost of a missed case, a separate decision from computing that probability.

## Practice

1. **Reverse the condition.** In the worked example, what are `P(flag | recheck)` and `P(recheck | flag)`? Name the group in the denominator for each. [Answer](#answer-w08-bayes-update-practice-1)
2. **Complete the Python score.** Recheck and Routine have priors of `0.5` each. The likelihood of a flag is `0.5` for Recheck and `0.25` for Routine. Complete the scoring rule, choose a winner, and calculate the normalized probability of Recheck. [Answer](#answer-w08-class-score-practice-1)
3. **Encode a work order.** Use vocabulary `[pump, leak, filter]` in that order. Give count vectors for “pump leak pump” and “filter leak.” What happens to the first vector if the words are reordered? [Answer](#answer-w08-text-features-practice-1)

**Common mistake:** Quoting the sensor’s 80% likelihood as the probability that a flagged sample needs rechecking. Point to the denominator in the table before answering.

## Slide activity

- **ID:** `w08-bayes-update-activity-1`
- **Show:** The worked example as 1,000 dots or a segmented count chart. Use separate labels for actual status and sensor flag.
- **Ask:** Guess the fraction of flagged samples needing a recheck, then toggle “Show only flagged” and count the two groups.
- **Reveal:** There are 8 true flags and 99 false flags, so the answer is about 7.5%. [Answer and explanation](#answer-w08-bayes-update-activity-1)
- **Feedback:** “80% answers how often a sample that needs rechecking gets flagged. Your current view contains all 107 flagged samples.”

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w08-bayes-update-activity-2` | A base-rate slider with fixed true and false flag rates | Lower the recheck rate and predict the new posterior. | The routine group creates more false flags relative to true flags as rechecks get rarer. Display expected counts if slider values create fractional counts. |
| `w08-bayes-update-activity-3` | The two-way table with clickable row and column headers | Choose a denominator for each conditional probability. | Highlight the row or column in the condition and its numerator cell. |
| `w08-class-score-activity-4` | Two class bars and evidence cards for a sample report | Add one evidence card at a time. | Multiply the corresponding likelihood into each score, then toggle normalized probabilities. Avoid using the same measurement twice. |
| `w08-class-score-activity-5` | A rain flag and a derived runoff flag from the same sensor signal | Toggle whether the model sees one flag or both. | Show a toy case where redundant evidence makes the conditional-independence model too confident. |
| `w08-text-features-activity-6` | A short maintenance message and word columns | Rearrange and repeat tokens. | Reordering leaves the count vector unchanged. Repetition increments only the corresponding column. |
| `w08-text-features-activity-7` | A vocabulary count table with one zero count | Toggle add-one smoothing. | The zero becomes positive and the denominator changes for the whole vocabulary. Show before and after scores. |

## Answer key

<a id="answer-w08-bayes-update-practice-1"></a>
**Reverse the condition.** `P(flag | recheck) = 8/10`, conditioned on the 10 recheck samples. `P(recheck | flag) = 8/107`, conditioned on the 107 flagged samples.

<a id="answer-w08-class-score-practice-1"></a>
**Complete the Python score.** Python 3, standard library only. Multiply prior by likelihood. The winner is Recheck, with posterior `0.25/(0.25 + 0.125) = 2/3`. There is no tie in this example.

```python
priors = {"Recheck": 0.5, "Routine": 0.5}
likelihood = {"Recheck": 0.5, "Routine": 0.25}
scores = {label: prior * likelihood[label] for label, prior in priors.items()}
winner = max(scores, key=scores.__getitem__)
posterior = scores[winner] / sum(scores.values())
print(scores)
print(f"{winner}: {posterior:.3f}")
# Expected: "{'Recheck': 0.25, 'Routine': 0.125}\nRecheck: 0.667"
```

<a id="answer-w08-text-features-practice-1"></a>
**Encode a work order.** `[2, 1, 0]` and `[0, 1, 1]`. Reordering the first message preserves its count vector.

<a id="answer-w08-bayes-update-activity-1"></a>
**Flag reveal.** The highlighted group contains 107 samples. It includes both rechecks and routine cases. Eight of those 107 need a recheck.
