# Mock exam question specification

**For:** the writer, human or AI, of the real questions for the two mock exams of Chulalongkorn's 2100201 Introduction to AI final.
**Output:** `docs/html-slide-spec/mock-01.md` and `docs/html-slide-spec/mock-02.md`, each with 50 finished questions that replace the placeholders.
**Status:** Ready to hand over, 30 November 2026. The slot plan in section 6 is fixed; the writer chooses the scenarios, numbers and wording inside each slot.

## 1. The task in brief

1. Write **50 four-choice questions for Mock 1**, then **50 for Mock 2**. Each question is bilingual: Thai first, with an English version of the same question.
2. Follow the **slot tables in section 6**. Each slot fixes the question ID, the **correct answer letter**, the lesson the question tests, the question type and a short brief. You write the prompt, the four choices, the explanation of the right answer and feedback for each wrong answer.
3. Use the **file format in section 4** exactly. A build script reads the files and refuses anything malformed.
4. Check every fact and number against the **sources in section 3**, and record the check in a `## Source notes` section at the end of each file.
5. Finish Mock 1 completely before you start Mock 2.

If you cannot open the repository files named in section 3, stop and ask for them. Do not write lecture content from memory or invent what a lecture said.

## 2. The exam the mocks simulate

| Fact | Evidence |
| --- | --- |
| 50 four-choice questions in 2 hours, about 2.4 minutes each, written mainly in Thai | Student-reported |
| No coding questions. At most a question may assume basic Python reading, and even that is unlikely | Student-reported |
| The Weeks 11–12 lecturer sets **20 questions**: theory and calculation on architectures, loss, training, regularization, input and output sizes, parameter counts and receptive fields | Lecturer-stated, Week 12 transcript lines 624–630 and Week 12 slide PDF page 75 |
| The other **30 questions** come from Weeks 8, 9, 10 and 13. How they split among those weeks is unknown | Unknown, so Mock 1 uses 7/8/8/7 and Mock 2 uses 8/7/7/8 |

The course has six post-midterm lectures, numbered as **teaching weeks 8–13** in every file and ID:

| Week | Topic | Lecturer part |
| --- | --- | --- |
| 8 | Naive Bayes | Other lecturers |
| 9 | Decision trees | Other lecturers |
| 10 | Clustering and dimensionality reduction (K-Means, hierarchical clustering, PCA, t-SNE) | Other lecturers |
| 11 | Dense neural networks | Weeks 11–12 lecturer |
| 12 | Convolutional neural networks | Weeks 11–12 lecturer |
| 13 | Sequence models (RNN, LSTM, encoder–decoder, attention, Transformer) | Other lecturers |

The learners are engineering students, many in Environmental and Sustainability Engineering, with basic algebra and no machine-learning background. The deck's examples use **synthetic** environmental scenarios: water samples, sensor flags and recheck reports (Weeks 8–9), monitoring-site profiles (Week 10), air-quality features (Week 11), canal drone images (Week 12), and rain readings and pump logs (Week 13). Reuse these settings or invent similar ones. They are teaching examples only. Do not attach real place names, real measurements or regulatory claims.

**How a question appears in the deck.** During an attempt the learner sees only the prompt and the four choices. After submitting, the review shows which answer was right, the **Why** explanation, the feedback for the choice they picked and a link to the question's lesson. The explanations are study material, so they must teach.

## 3. Sources and how to use them

| Source | Path | Use |
| --- | --- | --- |
| Lecture transcripts | `week-NN-*/video_transcript.txt` | **Primary evidence** of what was taught and emphasized. These are auto-generated Thai captions; they often mishear technical terms. Resolve unclear words from the slides or context. |
| Lecture slide PDFs | `week-10-*/lecture-slide.pdf` to `week-13-*/lecture-slide.pdf` | Notation, figures and formulas. **Weeks 8 and 9 have no slide PDF**; never cite slide pages for them. |
| Slide storyboards | `docs/html-slide-spec/week-NN.md` | The lesson for each `wNN-cNN` ID: what it shows, its numbers, its sources. Also each week's **Terms · คำศัพท์** table (the Thai forms of technical terms) and the 42 weekly checks the mocks must not repeat. |
| Knowledge pools | `week-NN-*/knowledge-pool.md` | Worked examples, practice and explanations for each topic. |
| Source audit | `docs/html-slide-spec/source-audit.md` | Corrections to the lecture slides and the verified numerical checkpoints. **Follow it where it disagrees with a slide.** |
| Friend's recap | `2100201_Final_Exam_Knowledge_Base.md` | A cross-check only. It does not establish what was taught or examined. |

Do not edit any source file. Edit only the two mock files.

**Known slide errors: do not reproduce them.**

- **W11 P 33** says cross-entropy is highest when the prediction matches the truth. It is the reverse: −ln p(true class) falls as p(true class) rises.
- **W11 P 34** treats SSE and MSE as the same. SSE is the sum of squared errors; MSE is their mean.
- **W11 P 54** says training loss always falls. It usually falls, with noise; it is not guaranteed.
- **W12 P 25** says BatchNorm makes activations Gaussian. It standardizes them with batch statistics and then applies a learned scale and shift; it does not change the shape of the distribution.
- **W10 P 15 and P 94** need care: K-Means uses squared Euclidean distance in its objective (the square root gives the same nearest-center ordering), and PCA's projected sum of squares is not the same as the sample variance (divide by n − 1).
- **Week 8 smoothing:** the lecture discusses zero counts and adding a small constant (T 694–720). The exact add-one formula is supplemental; ask about its effect, not its denominator.
- **Week 13:** in Transformer cross-attention the queries come from the decoder and the **keys and values come from the encoder outputs** (not a single "encoder vector").

## 4. File format: what the build accepts

Each mock file has this structure. **Keep the title, the `Time` line and the blueprint table exactly as they are.** Change `Status` from `placeholder` to `ready` only when all 50 questions are finished.

```markdown
# Mock exam 1 · ข้อสอบเสมือนจริง ชุดที่ 1

**Status:** ready
**Time:** 120 minutes

(an introductory paragraph; keep it)

## Blueprint
(the table, unchanged)

## Questions

### m1-q01 · Answer C · Revisit w08-c02
(the question table)

... 50 blocks in ID order ...

## Source notes
(your verification table; see below)
```

**A question block** is a heading, a blank line and a three-column table. The heading is `### mN-qNN · Answer X · Revisit wNN-cNN`; to add a second, related lesson, write `Revisit wNN-cNN, wNN-cNN`. The table rows come in this fixed order: `Prompt`, `A`, `B`, `C`, `D`, `Why X` (X is the correct letter), then one `If Y` row for each wrong letter in alphabetical order. A missing, extra or misordered row fails the build.

Here is a complete block, as a **format example only**. It is not one of the slots.

```markdown
### m1-q99 · Answer C · Revisit w11-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | Dense layer รับ input 5 ค่า และมี output neuron 3 ตัว โดยทุก neuron มี bias จะมี parameter ที่เรียนรู้ได้ทั้งหมดกี่ตัว | A dense layer takes 5 inputs and has 3 output neurons, each with a bias. How many learned parameters does it have? |
| A | 8 | 8 |
| B | 15 | 15 |
| C | 18 | 18 |
| D | 23 | 23 |
| Why C | weight มี 5 × 3 = 15 ตัว และมี bias หนึ่งตัวต่อ output neuron อีก 3 ตัว รวมเป็น 18 | There are 5 × 3 = 15 weights plus one bias per output neuron (3), so 18. |
| If A | 8 คือจำนวน input บวกจำนวน output neuron ไม่ใช่จำนวน parameter | 8 adds the inputs and the neurons; it does not count parameters. |
| If B | 15 นับเฉพาะ weight แต่ลืม bias ของ output neuron ทั้ง 3 ตัว | 15 counts only the weights and leaves out the 3 biases. |
| If D | 23 ให้ bias กับ input ด้วย แต่ bias มีหนึ่งตัวต่อ output neuron เท่านั้น | 23 also gives each input a bias; there is one bias per output neuron. |
```

**Rules for the text inside table cells.** The build reads each table line by splitting on `|`.

- **Never type the ASCII `|` inside a cell.** Write conditional probability as `P(A ∣ B)` with the divides sign `∣` (U+2223), or in words ("given").
- **No line breaks inside a cell.** Write matrices and grids inline, row by row: `[1, 0, 2; 0, 1, 1; 2, 1, 0]` is a 3 × 3 matrix. Write lists inline: `sites at 0, 3, 7`.
- The only markup is `**bold**` and `` `code` ``. HTML tags and LaTeX (`$…$`, `\frac`) appear as literal text, so do not use them.
- Use Unicode for mathematics: × ÷ − ± ≈ ≤ ≥ √ Σ ⌊ ⌋ ∣ → · ², ³, ¹⁰, subscripts such as h₀ and log₂, and Greek letters such as η, λ, γ, β, σ. Write time steps as h(t) and h(t−1).
- Keep each cell to the point. A prompt is usually one to three sentences plus the data it needs.

**The `## Source notes` section** goes after the last question. The build ignores it; reviewers use it to check your work. Add one row per question:

```markdown
## Source notes

| ID | Answer check | Sources |
| --- | --- | --- |
| m1-q01 | 12 flagged, 9 of them rechecks: 9/12 = 0.75 (C). | week-08 storyboard w08-c02; Week 8 T 120–180 |
```

The **Answer check** is your working: the calculation for a Calc question, or the deciding fact for a concept question. **Sources** cite the storyboard lesson and the transcript lines (T), slide pages (P, Weeks 10–13 only) or audit row you relied on. Mark an invented scenario as `S` (supplemental).

## 5. Writing rules

### What to test

- Test the **slot's lesson and brief** (section 6). The brief names the idea, often suggests numbers and lists likely mistakes to use as distractors. You choose the scenario and exact numbers.
- Use only facts and methods in the sources. When the lectures and a slide disagree, follow the source audit.
- **Make it new.** Do not copy any of the 42 weekly checks (in `week-NN.md`, "Conceptual exercises") or a storyboard lesson's own worked numbers; where a brief names something to avoid, avoid it. Mock 1 and Mock 2 must not share a question, and no two questions in a mock may test the same calculation.
- **Hand calculation only.** A Calc question must be solvable with pen and paper in about 3 minutes. Choose numbers that give clean results. Put any logarithm, exponential or tanh value the solver needs in the prompt (for example "use log₂ 3 ≈ 1.585" or "e² ≈ 7.39"). If you round, say how ("to 3 decimal places").
- **No coding**, except slot `m1-q15`, which is the one question in either mock that asks the learner to read a short line of basic Python.
- **Weeks 11–12** follow the lecturer's scope: theory and calculation of architectures, loss, training, regularization, sizes, parameter counts and receptive fields. State conventions that change the answer, such as whether filters have biases, padding, stride and the height × width × channels order.
- Each question stands alone. Never refer to another question.

### The four choices

- **Exactly one correct choice.** The other three are plausible and each comes from a real mistake (the brief lists likely ones): an inverted ratio, a forgotten bias, an unweighted average, a swapped definition, a missing +1.
- **No** "all of the above", "none of the above", "both A and B" or joke choices.
- Keep the four choices **similar in length, grammar and units**, so the right one does not stand out.
- **The correct answer must sit at the slot's letter.** The answer key in section 6 is already balanced across A–D (the build requires each letter 10–15 times per mock). For numeric choices, list values in ascending order and pick distractor values that put the correct one at that letter.

### Thai and English

- **The Thai column comes first** and should read like a Thai university exam: Thai sentences that keep the English technical terms the lecture uses, such as entropy, information gain, Gini, K-Means, inertia, linkage, PCA, t-SNE, neuron, bias, ReLU, Softmax, cross-entropy, MSE, learning rate, epoch, batch, dropout, convolution, filter, padding, stride, pooling, receptive field, BatchNorm, residual, RNN, LSTM, gate, encoder, decoder, teacher forcing, attention, query, key and value. Each week's **Terms · คำศัพท์** table in its storyboard gives the Thai forms.
- **The English column** says the same thing in plain English.
- Both columns must have the **same data, notation, choice order and correct answer**. They are translations of one question, not two questions.

### Explanations

- **Why X**, one to three sentences, shows the reasoning. For a Calc question, show the substituted calculation.
- **If Y**, one or two sentences per wrong choice, names the mistake that leads to Y and how to avoid it. Never just "This is wrong."
- **Revisit** is the slot's lesson. Add a second, related lesson only when another lesson is the better review for a likely mistake.

## 6. The question slots

Each row fixes one question. **Answer** is the letter where the correct choice must go. **Revisit** is the lesson the question tests; the deck links to it in the review. **Type** is Calc (a hand calculation), Concept (an idea or definition) or Apply (read a scenario, table or trace and decide). **What to test** is the brief; the scenario and numbers are yours.

The lesson numbers are each lesson's position in its week's teaching order (Weeks 9 and 10 teach some lessons out of route-number order).

The two mocks differ in flavour on purpose: **Mock 1 leans on calculation** (34 Calc, 10 Concept, 6 Apply) and **Mock 2 on understanding** (20 Calc, 21 Concept, 9 Apply). Together they are about half calculation. Keep each slot's type.

### Mock 1

Blueprint: Week 8 · 7, Week 9 · 8, Week 10 · 8, Week 11 · 10, Week 12 · 10, Week 13 · 7. Weeks 11–12 = 20, the other weeks = 30.

#### Mock 1 · Week 8 · Naive Bayes (m1-q01 to m1-q07)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q01 | C | w08-c02 | 2. The condition selects the group | Calc | From a new 2 × 2 count table (flag × needs recheck), compute P(recheck ∣ flag). Distractors: the reversed conditional P(flag ∣ recheck), the joint share of all samples, the overall recheck rate. |
| m1-q02 | B | w08-c03 | 3. A flag can arrive by two routes | Calc | Total probability of a flag by two routes: P(flag) = P(flag ∣ R)·P(R) + P(flag ∣ U)·P(U), new rates. Distractors: one route only, the two likelihoods added without weights, the prior alone. |
| m1-q03 | D | w08-c04 | 4. Change the base rate, keep the sensor | Calc | Bayes' rule: P(R ∣ flag) from a prior and two likelihoods, chosen so the answer is a clean fraction. Distractor: the likelihood P(flag ∣ R) itself (base-rate neglect). |
| m1-q04 | C | w08-c06 | 6. Multiply the evidence within each class | Concept | What the 'naive' assumption is: features are conditionally independent given the class. Distractors: independent overall, equally important, normally distributed. |
| m1-q05 | B | w08-c07 | 7. Turn scores into probabilities | Calc | Normalize two or three class scores into probabilities (scores with an easy total, not 0.25 and 0.125). Distractors: the raw score, the wrong denominator, the other class. |
| m1-q06 | A | w08-c09 | 9. Give each training word a fixed column | Apply | Turn a short message into a count vector over a fixed training vocabulary (columns in a given order); a word outside the vocabulary is ignored. Use a different vocabulary from weekly check w08-q06. |
| m1-q07 | A | w08-c12 | 12. Follow one message through the classifier | Calc | Classify a short message: prior × word likelihoods (small table) for two classes, then compare. Choose numbers where the class with the lower prior wins, so the evidence decides. |

#### Mock 1 · Week 9 · Decision trees (m1-q08 to m1-q15)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q08 | B | w09-c02 | 2. Follow one report from root to leaf | Apply | Trace one sample through a depth-2 or depth-3 tree whose tests are written in words (for example 'Turbidity > 5?'). Include a value equal to a threshold. Distractors: the wrong branch at equality, stopping at an internal node. |
| m1-q09 | B | w09-c13 | 5. Compute entropy from counts | Calc | Entropy in bits from counts with easy logarithms (for example 4:4, 1:1:2, or 1:3 with log₂ 3 ≈ 1.585 given in the prompt). Avoid the checkpoint counts (2, 6) and (2, 4, 2). |
| m1-q10 | A | w09-c06 | 7. Give the larger child its share | Calc | Weighted average child entropy after a split, weights = child sizes ÷ parent size. Distractors: the unweighted mean, within-child label fractions used as weights, the parent entropy. |
| m1-q11 | A | w09-c07 | 8. Select the greatest reduction in entropy | Calc | Information gain of two candidate splits of the same parent; choose the better split and its gain. Distractors: the split with one pure child but a large mixed child, gain without subtracting from the parent. |
| m1-q12 | D | w09-c09 | 10. Gain ratio accounts for the number and sizes of branches | Calc | Split information and gain ratio: for 8 records, a two-way 4/4 split (split information 1 bit) vs eight one-record branches (3 bits), with the same information gain. Ask for a gain ratio or which split gain ratio prefers. |
| m1-q13 | D | w09-c14 | 12. Compute Gini from counts | Calc | Gini impurity from counts, two or three classes (for example (3, 1) → 0.375). Avoid the checkpoint counts (2, 6), (3, 5), (2, 4, 2). Distractors: 1 − Σp without squaring, the entropy value, a class left out. |
| m1-q14 | C | w09-c11 | 14. A larger tree can learn training quirks | Apply | Overfitting and pruning: training vs validation accuracy at depths 1–5 (new numbers); which depth to keep and what pruning removes. Not the 100%/65% vs 90%/85% case of weekly check w09-q07. |
| m1-q15 | D | w09-c12 | 15. Read a fitted tree like a small program | Apply | The only Python-reading question in this mock: a fitted tree written as one short Python function or conditional expression in a `code` span (one line, basic syntax), and its output for one input record. |

#### Mock 1 · Week 10 · Clustering and dimensionality reduction (m1-q16 to m1-q23)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q16 | B | w10-c02 | 2. Assign each point to a center | Calc | Assign a 2-D point to the nearest of two or three centers by squared Euclidean distance (small integers; not the checkpoint point (1, 1)). Distractors: the farther center, a Manhattan-distance choice. |
| m1-q17 | C | w10-c03 | 3. Move each center to its group mean | Calc | Update a center to the mean of its assigned 2-D points (3 or 4 points). Distractors: the median, the midpoint of the two extremes, the old center. |
| m1-q18 | B | w10-c13 | 4. Inertia counts squared distances | Calc | Inertia (sum of squared distances to assigned centers) for a small fixed assignment. Distractors: unsquared distances, the mean instead of the sum, distances to the wrong center. |
| m1-q19 | D | w10-c14 | 5. Starting centers change the result | Concept | Different starting centers can end at different local solutions; with the same k, run several starts and keep the lowest inertia. |
| m1-q20 | A | w10-c06 | 8. Linkage changes which groups merge | Calc | Single, complete and average linkage between two small 1-D clusters (new numbers, not sites 0, 2, 8); ask which value each linkage gives or which pair merges next. |
| m1-q21 | C | w10-c08 | 10. Rotate an axis to capture more spread | Concept | PCA: the first component is the direction of greatest variance of the centered data, later components are orthogonal, and PCA uses no labels. Keep direction, score and variance distinct. |
| m1-q22 | D | w10-c10 | 12. Decide how much variance to keep | Calc | Explained variance: from component percentages (for example 45, 25, 15, 10, 5), the fewest components that keep at least 80%. Not the 72% + 18% checkpoint. |
| m1-q23 | B | w10-c11 | 13. t-SNE maps local similarities | Concept | t-SNE preserves local neighborhoods; distances between islands, island sizes and the axes carry no reliable meaning. |

#### Mock 1 · Week 11 · Dense neural networks (m1-q24 to m1-q33)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q24 | D | w11-c02 | 2. Multiply, add the bias, then activate | Calc | One neuron: z = w·x + b, then ReLU, with new numbers (not the pool's [2, 1, 3] example). Make z negative so the output is 0, with the negative z as a distractor. |
| m1-q25 | C | w11-c03 | 3. Count one bias per output neuron | Calc | Parameter count of a dense network, for example 4 → 8 → 3 with biases = 67. Distractors: weights only (56), output biases forgotten, neurons counted instead of parameters. |
| m1-q26 | C | w11-c04 | 4. A hidden activation can bend a boundary | Concept | Why a nonlinear activation is needed: without one, stacked dense layers equal a single linear map. Ask about XOR or what ReLU adds, not the boundary question of weekly check w11-q02. |
| m1-q27 | B | w11-c05 | 5. Softmax turns scores into class probabilities | Calc | Softmax of scores with easy exponentials (for example ln 3, 0, 0, or give eˣ values in the prompt); the probability of the top class. Distractor: each score divided by the sum of raw scores. |
| m1-q28 | C | w11-c06 | 6. Cross-entropy follows the true class | Calc | Cross-entropy −ln p(true class) for a probability vector where the true class is not the most likely one; give ln values. The loss rises as p(true) falls. W11 P 33 states this direction wrongly; follow the audit. |
| m1-q29 | A | w11-c07 | 7. A numeric reading needs a numeric error | Calc | MSE from three or four prediction–target pairs (new numbers, not squared errors 4, 1, 9). Distractors: SSE, MAE, RMSE. Keep SSE and MSE distinct (W11 P 34 conflates them). |
| m1-q30 | A | w11-c08 | 8. Backpropagation computes the gradient | Calc | Chain rule on a tiny computation, for example L = (w·x − y)², ∂L/∂w = 2(w·x − y)·x at given values. Distractors: the factor 2 dropped, the factor x dropped, the sign flipped. |
| m1-q31 | D | w11-c09 | 9. The learning rate sets the step size | Apply | Learning rate: from three described loss curves (or loss values per step), which rate is too large (overshoots or diverges), too small (barely moves) or suitable. |
| m1-q32 | A | w11-c10 | 10. One epoch uses all training examples | Calc | Updates per epoch and in total: N examples, batch size B, E epochs (N not divisible by B, so round up). Distractors: N × E, N ÷ B rounded down. |
| m1-q33 | D | w11-c11 | 11. Regularization changes how the network learns | Concept | L2 regularization (weight decay) adds λΣw² to the loss and pulls weights toward zero. Do not test dropout (weekly check w11-q06 does). |

#### Mock 1 · Week 12 · Convolutional neural networks (m1-q34 to m1-q43)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q34 | A | w12-c02 | 2. One patch produces one score | Calc | One convolution output: elementwise products of a 3 × 3 patch and a 3 × 3 filter, summed, plus a bias. Write matrices inline as [a, b, c; d, e, f; g, h, i]. |
| m1-q35 | B | w12-c03 | 3. Count the places a window fits | Calc | Output width without padding, ⌊(W − K)/S⌋ + 1, for example W = 32, K = 5, S = 1 → 28. Distractors: the +1 forgotten (27), W − K + 2, W ÷ S. |
| m1-q36 | C | w12-c03 | 3. Count the places a window fits | Calc | Output size with padding and a stride that does not divide exactly, ⌊(W − K + 2P)/S⌋ + 1, for example W = 8, K = 3, P = 1, S = 2 → ⌊7/2⌋ + 1 = 4. Distractors: 4.5 (no rounding), 5 (rounded up), 3 (the +1 forgotten). |
| m1-q37 | A | w12-c04 | 4. Each filter writes a whole map | Calc | Parameters of a convolution layer, (K·K·C_in + 1)·C_out, for example 3 × 3 filters on a 3-channel input with 16 filters → 448. Distractors: C_in forgotten (160), biases forgotten (432), a value that depends on image size. |
| m1-q38 | A | w12-c05 | 5. Pool each channel separately | Calc | 2 × 2 max pooling with stride 2 on a 4 × 4 single-channel map written inline: the output size and one output value. Pooling has no learned weights. |
| m1-q39 | B | w12-c06 | 6. Trace one output back to the original image | Calc | Receptive field of three stacked 3 × 3 convolutions, all stride 1 → 7 × 7. Distractors: 9 × 9 (3 × 3 multiplied), 5 × 5 (two layers), 3 × 3. Not the two-layer checkpoint. |
| m1-q40 | B | w12-c07 | 7. Turn a stack of maps into a decision | Calc | Flatten into a dense layer: a 7 × 7 × 64 feature map into 10 outputs has 7·7·64·10 + 10 = 31,370 parameters. Distractors: biases forgotten (31,360), 64·10 + 10, 7·7·10. |
| m1-q41 | C | w12-c08 | 8. Batch normalization changes the scale of activations | Concept | BatchNorm standardizes each channel with the batch mean and variance, then applies a learned scale γ and shift β. It does not make activations Gaussian (W12 P 25 overstates this). Do not repeat weekly check w12-q06's numbers. |
| m1-q42 | D | w12-c09 | 9. A 1×1 filter reads all channels at one pixel | Calc | A 1 × 1 convolution from 256 to 64 channels: 256·64 + 64 = 16,448 parameters, spatial size unchanged. Distractors: 1·1·64, the size halved, 256 + 64. |
| m1-q43 | D | w12-c11 | 11. A residual block adds its shortcut | Concept | A residual block outputs F(x) + x: the shortcut eases gradient flow and lets the block learn a change from identity; shapes must match. |

#### Mock 1 · Week 13 · Sequence models (m1-q44 to m1-q50)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m1-q44 | A | w13-c02 | 2. Carry one state through the rain sequence | Calc | A scalar recurrence such as h(t) = a·h(t−1) + x(t) over three inputs from h(0) = 0, new numbers (not [1, 2, 3] → [1, 4, 11]); ask for the last state. |
| m1-q45 | C | w13-c03 | 3. Place the output where the engineering decision occurs | Apply | Where the outputs go: one output after the whole sequence (many-to-one, for example 'flood risk for the day') vs an output at every step (many-to-many, for example a label per hour). |
| m1-q46 | A | w13-c04 | 4. Trace the training signal back four steps | Calc | Vanishing gradients: if each backward step multiplies the gradient by 0.5, the factor after 10 steps is 0.5¹⁰ = 1/1024 ≈ 0.001; contrast a factor above 1 (exploding). |
| m1-q47 | C | w13-c06 | 6. Keep, add, then expose | Calc | LSTM cell update c(t) = f·c(t−1) + i·g and h(t) = o·tanh(c(t)) with scalar gates (new numbers, not 0.5×4 + 0.8×0.5); give the tanh value you need in the prompt. |
| m1-q48 | B | w13-c08 | 8. Teacher forcing changes the next decoder input | Concept | Teacher forcing: in training the decoder's next input is the true previous label; in generation it is its own previous prediction. Use a new scenario, not weekly check w13-q04's Dry/Rain case. |
| m1-q49 | D | w13-c10 | 10. Match keys, then mix their values | Calc | Attention with one query and two keys: dot products, Softmax (give the e values), then the weighted sum of two scalar values. New numbers, not keys [2, 0] and [0, 2]. |
| m1-q50 | C | w13-c12 | 12. Different heads can attend to different times | Concept | Multi-head attention: several heads with their own projections can attend to different positions or relations; their outputs are concatenated and projected. |

### Mock 2

Blueprint: Week 8 · 8, Week 9 · 7, Week 10 · 7, Week 11 · 10, Week 12 · 10, Week 13 · 8. Weeks 11–12 = 20, the other weeks = 30.

#### Mock 2 · Week 8 · Naive Bayes (m2-q01 to m2-q08)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q01 | D | w08-c01 | 1. Start with all 1,000 samples | Calc | The base rate (prior) and its complement from population counts (new numbers); separate the prior from a conditional rate. |
| m2-q02 | B | w08-c02 | 2. The condition selects the group | Concept | P(A ∣ B) is not P(B ∣ A): choose the sentence that reads a given conditional probability correctly in words (flag vs recheck). |
| m2-q03 | C | w08-c04 | 4. Change the base rate, keep the sensor | Apply | With the sensor's likelihoods fixed, compare the posterior P(R ∣ flag) at two base rates (new numbers, not 1% and 10%). |
| m2-q04 | A | w08-c05 | 5. Learn rates from labeled reports | Calc | Estimate a prior and a class-conditional likelihood from a small labeled log, for example P(Recheck) and P(odor ∣ Recheck). |
| m2-q05 | D | w08-c06 | 6. Multiply the evidence within each class | Calc | Class score = prior × two feature likelihoods for two classes; which class scores higher, and by what score (new numbers). |
| m2-q06 | A | w08-c08 | 8. One measurement can appear twice | Concept | Duplicated or strongly correlated features break the independence assumption and make Naive Bayes overconfident; a sensible fix. Not the runoff/rain case of weekly check w08-q05. |
| m2-q07 | D | w08-c10 | 10. A bag of words loses word order | Apply | Bag of words: which pair of messages gets identical vectors (same words, different order), and what information is lost. |
| m2-q08 | C | w08-c11 | 11. A zero count can silence a class | Concept | A zero count makes the whole class product zero whatever the other evidence; adding a small constant prevents it (T 694–720). Ask about the effect, not the exact add-one denominator, which is supplemental. |

#### Mock 2 · Week 9 · Decision trees (m2-q09 to m2-q15)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q09 | A | w09-c01 | 1. A labeled report has inputs and an outcome | Concept | In a labeled record, tell the features (inputs) from the label (the outcome the tree predicts). |
| m2-q10 | D | w09-c03 | 3. Two trees can fit the same records | Concept | Several trees can fit the same training records; why the simpler one is preferred (it is more likely to generalize). A different angle from weekly check w09-q02. |
| m2-q11 | B | w09-c04 | 4. Entropy measures the mix of labels | Concept | What entropy measures: 0 for a pure node, largest for an even mix (1 bit for two classes, log₂ 3 for three); it depends on proportions, not counts. |
| m2-q12 | B | w09-c15 | 13. Choose a split from a count table | Calc | Choose the better of two splits from a count table by Gini reduction (new counts, not the (8, 4) checkpoint table). |
| m2-q13 | C | w09-c10 | 11. Gini measures impurity on a different scale | Concept | Gini vs entropy: both are 0 for a pure node and largest for an even mix, on different scales (two classes: 0.5 vs 1 bit); they usually rank splits alike. Not weekly check w09-q06's 50–50 example. |
| m2-q14 | C | w09-c16 | 16. Find a threshold in 48 reports | Calc | Thresholds for a numeric feature: candidates are midpoints between consecutive sorted values; pick the threshold that best separates a short sorted list of readings and labels. |
| m2-q15 | B | w09-c19 | 19. Does a deeper tree help? | Apply | Choose a tree depth by held-out accuracy while training accuracy keeps rising (new numbers, not the 48-report lab fixture). |

#### Mock 2 · Week 10 · Clustering and dimensionality reduction (m2-q16 to m2-q22)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q16 | D | w10-c01 | 1. One dataset, two questions | Concept | Clustering groups records; dimensionality reduction makes fewer summary variables; both are unsupervised (no labels). |
| m2-q17 | C | w10-c04 | 7. Scaling can change the assignments | Calc | Scaling: find the nearest center before and after dividing one large-unit feature by its scale; the answer changes. Use different features from weekly check w10-q03. |
| m2-q18 | C | w10-c05 | 6. Read the elbow on the scatter | Apply | Read the elbow from inertia values for k = 1 to 6 (new numbers) and choose k. |
| m2-q19 | A | w10-c07 | 9. Cut the tree and inspect the groups | Apply | Cut a dendrogram, given as a list of merges and their heights, at a stated height; count the clusters. |
| m2-q20 | D | w10-c09 | 11. Six measurements become two scores | Calc | A PCA score is the dot product of a centered 2-D record with a unit-length component direction (new numbers). |
| m2-q21 | B | w10-c15 | 14. Change one t-SNE setting at a time | Concept | t-SNE settings (perplexity, random seed) change the map; compare several runs and check the original readings before concluding. Not weekly check w10-q07's scenario. |
| m2-q22 | B | w10-c06 | 8. Linkage changes which groups merge | Calc | Average linkage between two small 1-D clusters (the mean of all pairwise distances), compared with single and complete linkage. |

#### Mock 2 · Week 11 · Dense neural networks (m2-q23 to m2-q32)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q23 | D | w11-c01 | 1. Learn a pattern that survives new readings | Concept | The roles of training, validation and test data; a model must work on new readings, not memorize the training set. |
| m2-q24 | D | w11-c02 | 2. Multiply, add the bias, then activate | Calc | A dense layer with two outputs: W·x + b, then ReLU, with W written as [a, b; c, d] (one row per output neuron). |
| m2-q25 | B | w11-c03 | 3. Count one bias per output neuron | Calc | Parameter count of a network with two hidden layers, for example 10 → 16 → 8 → 1 with biases. |
| m2-q26 | A | w11-c05 | 5. Softmax turns scores into class probabilities | Concept | Softmax properties: outputs are positive and sum to 1, keep the score order, and do not change if the same constant is added to every score. |
| m2-q27 | D | w11-c06 | 6. Cross-entropy follows the true class | Apply | Match the output layer and loss to the task: Softmax with cross-entropy for classes, a linear output with MSE for a numeric reading. |
| m2-q28 | D | w11-c07 | 7. A numeric reading needs a numeric error | Calc | MAE vs MSE on errors with one outlier: compute both and say which the outlier affects more. |
| m2-q29 | A | w11-c08 | 8. Backpropagation computes the gradient | Concept | Backpropagation computes the gradient of the loss for every weight by the chain rule, from the output backward; gradient descent then uses it. Tell forward pass, backpropagation and the update apart. |
| m2-q30 | B | w11-c09 | 9. The learning rate sets the step size | Calc | One gradient-descent update w ← w − η·∂L/∂w with a negative gradient (new numbers, not w = 2, g = +3, η = 0.1). |
| m2-q31 | B | w11-c11 | 11. Regularization changes how the network learns | Concept | Which techniques regularize (dropout, L2/weight decay, early stopping, data augmentation) and which do not (a larger learning rate, more epochs). |
| m2-q32 | C | w11-c12 | 12. Use validation to select a checkpoint | Apply | From training and validation loss per epoch (new numbers), find where overfitting starts and which checkpoint to keep; the test set is used once at the end. |

#### Mock 2 · Week 12 · Convolutional neural networks (m2-q33 to m2-q42)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q33 | B | w12-c01 | 1. Slide the same detector along the bank | Concept | Weight sharing: one filter's weights are reused at every position, so the parameter count does not depend on image size (contrast a dense layer on the flattened image). |
| m2-q34 | A | w12-c03 | 3. Count the places a window fits | Calc | Padding that keeps the size at stride 1: P = (K − 1)/2, for example K = 5 needs P = 2. |
| m2-q35 | C | w12-c04 | 4. Each filter writes a whole map | Calc | Output volume of a convolution layer, H × W × number of filters, for example a 32 × 32 × 3 input with ten 5 × 5 filters, stride 1, padding 2 → 32 × 32 × 10. |
| m2-q36 | A | w12-c04 | 4. Each filter writes a whole map | Calc | Parameters with many input channels: 3 × 3 filters on 64 channels, 128 filters → (3·3·64 + 1)·128 = 73,856. Distractors: 1,280 (C_in forgotten), 73,728 (biases forgotten). |
| m2-q37 | B | w12-c05 | 5. Pool each channel separately | Calc | Pooling output and parameters: 2 × 2 max pooling, stride 2, on 28 × 28 × 32 → 14 × 14 × 32 with 0 learned parameters. |
| m2-q38 | C | w12-c06 | 6. Trace one output back to the original image | Calc | Receptive field through conv 3 × 3 (stride 1) → max pool 2 × 2 (stride 2) → conv 3 × 3 (stride 1) = 8 × 8, using r ← r + (k − 1)·j, where j is the product of the earlier strides (3, then 4, then 8). |
| m2-q39 | A | w12-c07 | 7. Turn a stack of maps into a decision | Calc | Global average pooling vs flatten before a dense layer, 7 × 7 × 512 → 10 classes: 512·10 + 10 = 5,130 vs 25,088·10 + 10 = 250,890 parameters. |
| m2-q40 | C | w12-c10 | 10. Recognize the architecture from its paths | Concept | Recognize architectures by their idea: VGG stacks 3 × 3 convolutions, Inception runs parallel filter sizes, ResNet adds shortcuts. |
| m2-q41 | D | w12-c11 | 11. A residual block adds its shortcut | Apply | A residual shortcut must match the output shape; when channels change (64 → 128) or stride 2 halves the size, use a 1 × 1 convolution (with that stride) on the shortcut. |
| m2-q42 | D | w12-c12 | 12. Reuse an image model for canal inspection | Apply | Transfer learning with a small labeled canal dataset: keep the pretrained feature extractor, replace the head with the new classes, fine-tune later layers only if data allows. Not weekly check w12-q07's decision. |

#### Mock 2 · Week 13 · Sequence models (m2-q43 to m2-q50)

| ID | Answer | Revisit | Lesson | Type | What to test |
| --- | :---: | --- | --- | --- | --- |
| m2-q43 | A | w13-c01 | 1. Keep the time stamps on the measurements | Concept | Order and time stamps carry information in sequence data; split training and test by time rather than shuffling time steps across the split. |
| m2-q44 | B | w13-c02 | 2. Carry one state through the rain sequence | Concept | An RNN reuses the same weights at every step, so its parameter count does not depend on sequence length; the hidden state carries information forward. |
| m2-q45 | C | w13-c05 | 5. An LSTM can keep a memory and control its use | Concept | LSTM cell state vs hidden state: the cell state is the long-term memory updated by the forget and input gates; the hidden state is the exposed output. |
| m2-q46 | A | w13-c06 | 6. Keep, add, then expose | Calc | LSTM arithmetic with the forget gate at 0 (memory reset) or 1 (kept): compute c(t) and h(t) = o·tanh(c(t)), giving the tanh value in the prompt. |
| m2-q47 | C | w13-c07 | 7. Encode a pump log, then decode its labels | Concept | Encoder–decoder: the encoder reads the whole input sequence; the decoder generates an output sequence whose length can differ. |
| m2-q48 | D | w13-c10 | 10. Match keys, then mix their values | Concept | Attention links any two positions in one step and computes all positions in parallel, unlike the step-by-step chain of an RNN. |
| m2-q49 | B | w13-c10 | 10. Match keys, then mix their values | Calc | Scaled dot-product attention: divide the scores by √d_k (d_k = 4, so by 2) before Softmax; compute the scaled scores and the weights from given e values. |
| m2-q50 | A | w13-c11 | 11. Position tells when, a causal mask limits access | Concept | Attention alone ignores order, so positional encodings add position; a causal mask is a separate step that blocks future positions. Not weekly check w13-q07's framing. |

## 7. How to work and hand back

**If you are working in the repository** (recommended):

1. Read `AGENTS.md` (or `CLAUDE.md`), then this specification. Create a branch such as `docs/mock-01-questions`.
2. In `docs/html-slide-spec/mock-01.md`, replace the 50 placeholder blocks in order. Keep each heading's ID, answer letter and revisit lesson as the slot table gives them.
3. Add the `## Source notes` section, then change `Status` to `ready`.
4. Run the checks. Fix the Markdown, never the build code or the tests:

   ```bash
   python deck/build.py           # format, split, blueprint, revisit and answer-spread checks
   npm --prefix deck test         # logic and build tests
   npm --prefix deck run e2e      # browser tests (needs Chrome; run `npm --prefix deck install` once)
   ```

5. Open `deck/dist/mock-01.html` in a browser and read a few questions in both languages, including one after submitting.
6. Commit with a Conventional Commit message such as `docs(slides): write the Mock 1 questions`. Do not merge or push; the owner does that.
7. Repeat for Mock 2 on its own branch or commit.

**If you cannot work in the repository**, return each finished file as one Markdown code block containing the complete file, in the format above, ready to replace `mock-01.md` or `mock-02.md`.

## 8. Checklist before handing back

- [ ] 50 blocks in ID order; every heading's answer letter and revisit lesson match the slot table.
- [ ] `Status` is `ready`, and the title, `Time` line and blueprint are unchanged.
- [ ] Every calculation redone from scratch; the correct choice is at the slot's letter, and exactly one choice is correct.
- [ ] Each wrong choice comes from a nameable mistake, and its `If` row names it.
- [ ] The Thai and English columns match in data, notation, choice order and answer; the Thai keeps the lecture's English terms.
- [ ] No ASCII `|`, line breaks, HTML or LaTeX inside a cell.
- [ ] Choices are similar in length; numeric choices are in ascending order with matching units.
- [ ] No copy of a weekly check, a lesson's own worked numbers or another mock question.
- [ ] No known slide error reproduced (section 3).
- [ ] Any value the solver needs (log, e, tanh) is given in the prompt.
- [ ] A `## Source notes` row for every question.
- [ ] `python deck/build.py` succeeds, and the test suites pass.
