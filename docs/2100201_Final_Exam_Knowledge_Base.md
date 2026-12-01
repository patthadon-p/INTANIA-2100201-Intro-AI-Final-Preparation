# 2100201 — Introduction to Artificial Intelligence

## Final Examination Knowledge Base

**Institution:** Chulalongkorn University, Faculty of Engineering  
**Semester:** 1, academic year 2569 (2026)  
**Final examination:** 3 December 2026 (student-reported)  
**Purpose:** Portable, self-contained course-specific reference for a receiving AI tutor.  
**Language:** English, retaining original technical terms and selected Thai lecture titles.

## 1. Course overview and examination boundary

### 1.1 Course identity

- Course code/name: 2100201, Introduction to Artificial Intelligence (ปัญญาประดิษฐ์เบื้องต้น).
- 3 credits; undergraduate engineering elective; three lecture hours per week.
- Instructors: Prof. Dr. Boonserm Kijsirikul (course head), Asst. Prof. Dr. Sukree Sinthupinyo, Asst. Prof. Dr. Peerapon Vateekul (ผศ.ดร.พีรพล เวทีกูล), รศ.ดร.ดวงดาว วิชาดากุล (Assoc. Prof. Dr. Duangdao Wichadakul), ผศ.ดร.เอกพล ช่วงสุวนิช (Asst. Prof. Dr. Ekapol Chuangsuwanich).
- Objectives: explain AI's meaning and benefits; explain the operation of AI algorithms; apply AI technology to engineering tasks.
- Teaching: lectures, programming practice, software demonstrations. Syllabus reference: T. Mitchell, _Machine Learning_, McGraw-Hill, 1997. No precise textbook chapters were assigned in the available information.
- Assessment: attendance 15%, in-class work 15%, homework 20%, midterm 25%, final 25%. Actual A cutoff and student scores are unknown. Student aims for A; 90% on final is a preparation target, not an official requirement.

### 1.2 Evidence and scope policy

Use these evidence labels throughout this document:

- **E — Explicit exam requirement:** directly stated in a lecturer's final-exam instruction.
- **L — Lecture content verified:** appears in an accessible lecture PDF or explicitly listed lecture topic; inclusion of every subtopic in the final is not independently established.
- **P — Provisional:** strongly relevant to the post-midterm sequence, but exact teaching or examination detail has not been verified against the original source.
- **S — Supplementary:** explanatory calculation, correction, conventional formulation or practice example introduced by the tutor. Use only to clarify the identified topics, not as evidence of examination coverage.

**Confirmed (E):** PDF `AI4ENG_CNN_2026_1-171879-17945449681267.pdf`, page 75, says the lecturer can speak only about the neural network part: theory only (no coding questions); key concepts are architectures, loss, training and regularization; understand dense and CNN computations, including input/output size, number of parameters, and receptive field.

**Provisional overall final scope:** teaching Weeks 8–13 below. The syllabus schedules these same subjects one calendar week later because it labels calendar Week 8 as the midterm. Use teaching-week numbering, which the student explicitly uses, when tutoring. The final is calendar Week 15 in the original plan; the student reports 3 December. No comprehensive final blueprint, item count, duration, allowed aids, or question distribution is available. Do not copy the midterm's 50-MCQ/2-hour/no-formula-sheet format into claims about the final.

| Teaching week | Original syllabus week | Subject                                | Evidence                                                              |
| ------------- | ---------------------: | -------------------------------------- | --------------------------------------------------------------------- |
| 8             |                      9 | Naive Bayes                            | L for video titles; P for specific details; transcripts not available |
| 9             |                     10 | Decision Tree Learning                 | L for syllabus topic; P for detailed coverage                         |
| 10            |                     11 | Unsupervised Learning                  | L for four techniques in 160-page PDF                                 |
| 11            |                     12 | Neural Networks                        | L for 64-page PDF; E for general neural-network concepts per CNN p75  |
| 12            |                     13 | Deep Learning / Convolutional Networks | L for 75-page PDF; E for dense/CNN computations and concepts          |
| 13            |                     14 | Sequence Models                        | L for 52-page PDF; exact question coverage unknown                    |

**Midterm-only material omitted from primary treatment:** AI history and philosophical foundations (Turing Test, Chinese Room); Vacuum World/state-space formulation, uninformed/informed search, BFS/DFS/IDS/UCS/Greedy/A\*, 8-puzzle heuristics, N-Queens, Hill Climbing, Simulated Annealing, Genetic Algorithms, full linear and logistic regression coefficient fitting and regression evaluation. This is a working exclusion based on the separation of the course into midterm and post-midterm units, not an explicit official final exclusion list. Necessary prerequisites are retained in Section 9. Full Naive Bayes theory was excluded from the earlier midterm review; it is now a post-midterm topic. Multiclass classification was excluded in that earlier review but Softmax is explicitly taught in the later neural network slides; it must not be discarded on the basis of midterm exclusions.

### 1.3 Source precedence and learner guidance

Prefer the actual lecturer's equations and explicit student clarifications over generic textbook conventions. Correct mathematical errors transparently and never silently replace them. The student is a third-year Environmental and Sustainable Engineering undergraduate who benefits from intuitive explanations, manual calculations, exam traps and environmental examples. Use these examples as synthetic illustrations, not real environmental thresholds or validated engineering models. Code is useful for understanding but not the priority for the confirmed theory-only neural-network portion. The receiving tutor should ask about new official exam guidance only if it affects a decision; do not assume unsupported coverage.

## 2. Final topic map and dependencies

```text
Probability and supervised classification
  W8 Naive Bayes
    Conditional probability → Bayes theorem → belief updating
    Conditional independence → class likelihoods → predicted class
    Text classification → Bag of Words → word likelihoods → smoothing
  W9 Decision Tree (details provisional)
    Nodes/branches/leaves → entropy → information gain → recursive splits
    Gini / numeric splits / stopping / pruning (verify lecture scope)
Unsupervised learning
  W10 Clustering
    K-Means → distances → assignment → centroid updates → evaluation / scaling
    Agglomerative → linkage → merges → dendrogram cut
  W10 Dimensionality reduction
    PCA → covariance → eigenvectors/eigenvalues → explained variance
    t-SNE → local similarities → nonlinear embedding → perplexity
Neural-network family
  W11 Dense networks
    Weighted sum → activation → forward pass → loss
    Gradient descent / backpropagation → optimizer → regularization
  W12 CNN
    Local filters + weight sharing → convolution → pooling → architecture
    Output shape / parameter count / receptive field
    BatchNorm → residual / multi-scale / separable architectures → transfer
  W13 Sequential models
    RNN recurrence → long-term dependency → LSTM gates
    Seq2Seq → encoder / decoder / teacher forcing
    Transformer → Q,K,V → scaled dot-product attention → multi-head attention
```

Cross-topic dependencies: probability and Softmax connect classification to attention; regression weighted sums and squared errors support neurons; optimization supports K-Means and neural-network training; scaling supports clustering and PCA and motivates BatchNorm (different operation); validation and generalization apply to supervised models; CNNs specialize neural networks for local structure, while recurrent and attention architectures specialize in sequence dependencies.

## 3. Teaching Week 8 — Naive Bayes

**Evidence:** listed seven videos (see Section 12). Topic sequence is known, but full transcripts and exact lecturer examples are unavailable. All numerical examples in this section are tutor-authored, and smoothing/variant-specific implementation details are supplementary unless confirmed by the videos.

### 3.1 Conditional probability and Bayes theorem

A probability is a number in [0,1]. Conditional probability changes the reference population: among cases where B occurred, what fraction also satisfy A?

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\quad P(B)>0.$$

By the multiplication rule, $P(A\cap B)=P(B\mid A)P(A)=P(A\mid B)P(B)$. Rearranging gives

$$\boxed{P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}}.$$

| Term         | Meaning                                             |
| ------------ | --------------------------------------------------- |
| $P(A)$       | Prior: belief before observing B                    |
| $P(B\mid A)$ | Likelihood: probability of observing B if A is true |
| $P(B)$       | Evidence/marginal probability of B                  |
| $P(A\mid B)$ | Posterior: updated belief after B                   |

For mutually exclusive exhaustive classes $C_j$, total probability is $P(B)=\sum_j P(B\mid C_j)P(C_j)$. Binary special case: $P(B)=P(B\mid A)P(A)+P(B\mid\neg A)(1-P(A))$. Never exchange the conditioning direction. An accurate test can have low positive predictive value when the condition is rare.

**Worked example (screening):** prevalence 1%, sensitivity 90%, false-positive rate 10%. Let D = disease, + = positive test. $P(+)=0.9(0.01)+0.1(0.99)=0.108$; $P(D\mid +)=0.009/0.108=0.08333$. In 10,000 people: 100 have disease, 90 of those test positive; 9,900 healthy, 990 test positive; 90 of 1,080 positive tests are true positives. The answer is 8.33%, not 90%. Connect to precision/recall prerequisites.

**Belief updating (video 3):** prior → observe evidence → posterior; posterior can become the next prior, using the correct likelihood conditional on earlier evidence. Do not double count dependent evidence. Supplementary odds form: posterior odds = prior odds × likelihood ratio $P(B\mid A)/P(B\mid\neg A)$.

**Probability of Cheating (video 4):** exact video scenario unavailable. Hypothetical: prior cheating probability 5%, flag rate among cheating cases 80%, among non-cheating cases 10%. $P(C\mid F)=0.8(0.05)/[0.8(0.05)+0.1(0.95)]=0.2963$. A flag alone is not proof. The main skill is identifying the event, condition, prior, likelihoods, evidence and posterior in the correct direction.

### 3.2 Naive Bayes classifier

Supervised classification: use labeled examples to estimate the probability of each class for a new feature vector $X=(x_1,\dots,x_n)$. Bayes theorem gives $P(C\mid X)=P(X\mid C)P(C)/P(X)$. The **naive assumption** is conditional independence of the features _given the class_, not unconditional independence:

$$P(X\mid C)=\prod_iP(x_i\mid C).$$

$$s_C=P(C)\prod_iP(x_i\mid C),\qquad \hat C=\arg\max_C s_C.$$

Normalization (if requested) is $P(C\mid X)=s_C/\sum_j s_{C_j}$, provided the denominator is nonzero. Raw class scores do not generally sum to one. Classification can skip normalization because all classes share the denominator. Model-estimated probabilities need not be calibrated.

**Training:** count class frequencies to estimate priors; estimate feature likelihoods within each class. **Prediction:** for each candidate class multiply prior by all feature likelihoods; compare; optionally normalize. For a categorical feature, estimate $P(x_i=v\mid C)=N(x_i=v,C)/N(C)$ before smoothing. Continuous features require a suitable likelihood model, not a literal count of exact real values.

**Worked example:** 10 water samples, 4 polluted and 6 clean. Among polluted: 3 high turbidity and 3 with odor; among clean: 2 high turbidity and 1 with odor. New sample = high turbidity, odor present. Polluted score $0.4(3/4)(3/4)=0.225$. Clean score $0.6(2/6)(1/6)=1/30=0.033333$. Predicted polluted. Normalized posterior $0.225/(0.225+1/30)=27/31=0.87097$; clean $4/31=0.12903$. Assumption concerns independence conditional on class; these are hypothetical training counts, not water-quality regulatory thresholds.

### 3.3 Text classification (videos 6–7)

Convert text into numbers by tokenization and Bag of Words (BoW), a vocabulary-indexed vector of counts. Word order is generally lost in unigram BoW. For Multinomial NB use counts of word occurrences, not counts of documents containing words. Class priors normally count documents, word likelihood denominators count tokens in that class. Zero-frequency problem: one unseen token with zero likelihood can zero the whole product.

**Supplementary smoothing:** Laplace/add-one smoothing (for fixed vocabulary V):

$$P(w\mid C)=\frac{N_{w,C}+1}{N_C^{tokens}+|V|}.$$

More generally replace 1 with positive $\alpha$, denominator with $N_C^{tokens}+\alpha|V|$. For word counts $n_w$, score is proportional to $P(C)\prod_{w\in V}P(w\mid C)^{n_w}$; the same multinomial coefficient cancels between classes. In software sum log probabilities to prevent numerical underflow; compare log scores (monotonic log). Terms with zero count contribute no factor. Unknown tokens outside the fitted vocabulary are typically ignored by CountVectorizer, not added to the training vocabulary during prediction.

**Worked text dataset:** spam messages `free prize`, `free win`, `win prize`; ham messages `meeting today`, `project meeting`, `project today`. Vocabulary size 6; each class has 6 word occurrences and prior 1/2. In spam free and prize each count 2: smoothed likelihood 3/12=0.25. In ham each count 0: smoothed likelihood 1/12. For `free prize`, spam score $0.5(1/4)^2=1/32$, ham $0.5(1/12)^2=1/288$; normalized spam $0.9$, ham $0.1$.

| Variant (supplementary) | Likelihood model                                                    |
| ----------------------- | ------------------------------------------------------------------- |
| GaussianNB              | Continuous features modeled by class-conditional Gaussian densities |
| MultinomialNB           | Nonnegative counts, e.g. word occurrences                           |
| BernoulliNB             | Binary presence/absence features (including absent-feature terms)   |

Gaussian formula need not be memorized unless the actual lecture requires it. Naive Bayes models class priors and feature distributions (generative); logistic regression models conditional class probabilities directly (discriminative). NB may perform well despite imperfect independence but correlated clues can be overcounted.

Illustrative implementation (not the original video demo):

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
X = ['free prize', 'free win', 'win prize', 'meeting today',
     'project meeting', 'project today']
y = ['Spam']*3 + ['Ham']*3
model = make_pipeline(CountVectorizer(), MultinomialNB(alpha=1.0))
model.fit(X, y)
print(model.predict(['free prize', 'project meeting']))
print(model.classes_, model.predict_proba(['free prize']))
# Expected: Spam, Ham; classes Ham, Spam; probabilities 0.1, 0.9
```

Fit vocabulary only on training data in real evaluations. Tiny demonstration is for checking arithmetic, not performance assessment. Key exam-style tasks: compute Bayes posterior, identify base-rate trap, compute two class scores, choose and normalize, explain naive assumption, calculate smoothed word likelihoods if taught. Exact examination scope P/S.

## 4. Teaching Week 9 — Decision Tree Learning

**Evidence:** course syllabus lists topic. No original Decision Tree slide deck or assignment is accessible in the conversation materials. Details below are the standard foundations taught by the tutor; all detailed examination scope remains provisional. Do not assert ID3/C4.5/CART, Gini, Gain Ratio or pruning algorithms are definitely examined.

### 4.1 Structure and intuition

A supervised tree predicts by asking sequential feature questions. Root = first split; internal node = further test; branch = outcome; leaf = prediction; depth = number of edges from root. Classification leaves predict a class (typically majority class); a squared-error regression leaf predicts the mean target. The learning process searches for locally useful splits, not a guaranteed globally optimal tree. A pure node has one class. Mixed nodes have impurity.

### 4.2 Entropy, weighted entropy, Information Gain (ID3-style)

$$H(S)=-\sum_{j=1}^k p_j\log_2p_j$$

$p_j=N_j/|S|$; take $0\log_2 0=0$. Binary entropy is 0 for pure nodes, 1 bit for a 50:50 split, 0.811278 for 75:25, 0.721928 for 80:20. Multiclass maximum is $\log_2 k$ for equal proportions, not always 1.

For candidate attribute A, split into subsets $S_v$:

$$H(S\mid A)=\sum_v\frac{|S_v|}{|S|}H(S_v),\qquad IG(S,A)=H(S)-H(S\mid A).$$

Choose maximum IG (equivalently minimum weighted child entropy for a fixed parent). Weight by sample count, not equally by branches unless branch sizes equal. Repeat recursively on each impure child. Stop when pure, no eligible useful split, minimum size, depth limit or another criterion is satisfied. If stopping at a mixed classification leaf, choose majority class; class proportions can estimate probabilities.

**Complete worked dataset (synthetic):**

|  ID | Turbidity | Odor | pH     | Class |
| --: | --------- | ---- | ------ | ----- |
|   1 | High      | Yes  | Low    | P     |
|   2 | High      | Yes  | Normal | P     |
|   3 | Low       | Yes  | Low    | P     |
|   4 | High      | No   | Low    | P     |
|   5 | High      | No   | Normal | C     |
|   6 | Low       | No   | Normal | C     |
|   7 | Low       | No   | Low    | C     |
|   8 | Low       | No   | Normal | C     |

P=Polluted, C=Clean. Parent entropy 1. Odor Yes subset 3P/0C entropy 0; No subset 1P/4C entropy 0.721928. Weighted $3/8(0)+5/8(0.721928)=0.451205$, IG=0.548795. Turbidity High 3P/1C, Low 1P/3C; weighted entropy 0.811278; IG=0.188722. pH Low 3P/1C, Normal 1P/3C; same gain 0.188722. Root Odor. For Odor No, splitting on Turbidity or pH ties: one branch has 1P/1C, the other 0P/3C; weighted entropy 0.4, IG=0.321928. Choose Turbidity by a tie-breaking convention; then split the mixed High branch by pH.

```text
Odor?
├── Yes → Polluted
└── No → Turbidity?
    ├── Low → Clean
    └── High → pH?
        ├── Low → Polluted
        └── Normal → Clean
```

This fits all eight training observations, not evidence of test accuracy. Multiple equally good trees can exist.

### 4.3 Alternative split criteria and numeric features (supplementary, verify scope)

$$Gini(S)=1-\sum_j p_j^2.$$

Pure = 0; binary equal proportions = 0.5; 75:25 = 0.375. Choose minimum weighted child Gini or maximum reduction. For Odor example parent Gini 0.5, Yes 0, No $1-(1/5)^2-(4/5)^2=0.32$; weighted 0.20; reduction 0.30.

A numeric feature can be split by a threshold $x\le t$ vs $x>t$, considering midpoints of distinct sorted values and selecting best impurity reduction. E.g. values 2,4,6,12,16,20 have candidate threshold 9 between 6 and 12. Threshold comes from data, not necessarily a legal environmental standard.

ID3: entropy/information gain, traditionally categorical splits. C4.5: extends ID3 using Gain Ratio, numerical features, pruning. Gain Ratio corrects information gain's preference for many-valued attributes by dividing by split information $-\sum_v q_v\log_2q_v$, $q_v=|S_v|/|S|$, where nonzero; exact selection details not taught in the available record. CART: binary splits, commonly Gini classification or squared-error regression. Do not memorize detailed algorithms unless confirmed. Regression leaf example target values [10,12,14] gives mean 12.

### 4.4 Generalization and implementation

Unrestricted trees may memorize training observations. Pre-pruning limits max depth, min samples to split or min leaf size; post-pruning removes branches after growing the tree. A tree with high training and poor validation/test accuracy may overfit; shallow trees may underfit. Tree interpretability is often useful for engineering decisions. A split is a learned association, not causal proof.

Illustrative code (not a lecturer assignment):

```python
import pandas as pd
from sklearn.tree import DecisionTreeClassifier, export_text
X = pd.DataFrame({'turbidity_high':[1,1,0,1,1,0,0,0],
                  'odor_yes':[1,1,1,0,0,0,0,0],
                  'ph_low':[1,0,1,1,0,0,1,0]})
y = ['Polluted']*4 + ['Clean']*4
m = DecisionTreeClassifier(criterion='entropy', max_depth=3, random_state=42)
m.fit(X,y)
print(export_text(m, feature_names=list(X.columns)))
print(m.predict(pd.DataFrame({'turbidity_high':[1], 'odor_yes':[0], 'ph_low':[1]})))
```

Scikit-learn default criterion is Gini; selecting entropy matches the manual example's criterion. Tie-breaking may yield a different equivalent tree. Main recommended exercises: compute entropy, weighted child entropy, IG, choose root, repeat on subsets; compare stopping/pruning and overfitting. No official question-level coverage known.

## 5. Teaching Week 10 — Unsupervised Learning

**Verified source L:** `2110574_AI_for_Engineers_UnsupervisedLearning.pdf`, 160 PDF pages, Duangdao Wichadakul. It is branded 2110574 AI for Engineers but was supplied by the student as the 2100201 Week 10 lecture. Page references here use PDF page indices, not the printed slide numbers (some printed slide numbers differ by 2–3). Four topics on PDF p10: K-Means, Hierarchical, PCA, t-SNE.

### 5.1 Fundamental distinction (pp1–10)

Supervised = find patterns for a prediction task using labeled targets; unsupervised = discover patterns/representations without target labels. Clustering assigns unlabeled data to similarity groups; within-cluster observations should be similar and between-cluster observations dissimilar. Examples: customer segmentation, gene expression, mobility, image segmentation, environmental/PM2.5 conditions. Cluster IDs are arbitrary, not automatically known labels. Ground-truth labels can be used after clustering for evaluation, without making training supervised.

### 5.2 K-Means (pp11–49)

K is user-specified number of clusters. Centroid is feature-wise mean of assigned observations; need not equal an observed point. Algorithm (p13): initialize K centroids; assign each observation to nearest centroid; recompute cluster means; repeat assignment/update until stopping criterion. This is iterative improvement, minimizing within-cluster squared distances. May reach local, not global, optimum; initialization matters. Multiple restarts can help (supplementary).

Euclidean/L2 distance in d dimensions (p14):

$$d(p,q)=\sqrt{\sum_{j=1}^d(p_j-q_j)^2}.$$

Squared distance gives identical nearest-centroid ranking. Slide p15 writes squared distances rather than taking roots. **Lecture example:** A=(7,2,0), C1=(1,5,6), C2=(8,1,3), C3=(6,7,5). Squared distances 81,11,51; distances 9,3.3166,7.1414; choose C2. Do not report 11 as ordinary Euclidean distance unless slide/question explicitly uses squared distance.

Centroid of cluster $C_k$: $\mu_k=(1/|C_k|)\sum_{x_i\in C_k}x_i$. Lecture p16: points (7,2,0),(3,3,1),(4,5,6),(6,1,5) → centroid (5,2.75,3). Example of a complete toy iteration: A=(1,1), B=(2,1), C=(8,8), D=(9,8); initial centers (1,2),(9,7); assignments A/B and C/D; means (1.5,1),(8.5,8); reassign unchanged; stop. Empty clusters require a handling strategy depending on implementation.

Stopping criteria (p18): assignments unchanged, centroids unchanged, desired distance/objective criterion, iteration limit. Stopping is not proof of best possible clustering. Weaknesses p49: must specify K; sensitive to outliers. Feature scale can dominate distances.

**Quality and model selection (pp19,29–35,42–48):**

$$\text{Inertia}=\sum_i\|x_i-\mu_{c(i)}\|^2.$$

Lower inertia is more compact for fixed K and dataset. Toy four-point example above: 4 squared distances of 0.25 → inertia=1. Inertia is nonnegative, not a percentage. Best achievable inertia never increases with K; K=N can yield zero, so choosing lowest inertia alone is not useful. Elbow method: run multiple K, plot inertia or distortion and look for diminishing returns (no guarantee of clear elbow). Distortion may be defined differently from inertia; check exact question convention.

Silhouette score ranges −1 to 1, closer to 1 generally better. Supplementary explicit formula: for point i let a(i) be mean distance to other members of its cluster; b(i) = minimum mean distance to another cluster; $s(i)=[b(i)-a(i)]/\max(a(i),b(i))$ when defined. Mean silhouette across points; near 0 boundary, negative possible misassignment. For singleton clusters implementations often set score 0; undefined in degenerate all-one/all-singleton cases at dataset level. Slides emphasize interpretation, not necessarily formula memorization. ARI (Adjusted Rand Index) if ground-truth labels exist: best 1, random agreement around 0, negative possible; not ordinary accuracy or inertia.

**Scaling (pp36–48):** Wine dataset 13 attributes, 3 known wine groups. Lecture p42 evaluates ARI; p43 standardization improves the demonstrated ARI from about 0.371 to 0.897; p44 illustrates no need to center for that particular K-Means example because subtracting a constant from all points does not affect Euclidean differences. Standardize features $z=(x-\mu)/\sigma$ (if $\sigma>0$). Example pH range 6–8 vs conductivity 100–2000: raw distances dominated by large-scale feature. Scaling can materially change results; mean subtraction alone preserves Euclidean distances. Pipeline applies scaling before clustering. Iris demo pp20–35: 150 samples, four features (sepal/petal length/width), three species (Setosa, Versicolor, Virginica); compare clusters with known labels after training; vary K using elbow. Code and datasets are demonstrations, not confirmed examination requirements.

### 5.3 Agglomerative Hierarchical Clustering (pp50–77)

Bottom-up algorithm: start with N singleton clusters; find closest pair of clusters; merge; update cluster distances; repeat until one cluster. Dendrogram depicts merge hierarchy; height indicates linkage distance (not every original pairwise distance preserved). Cut with horizontal line to select clusters; the number of intersected branches determines the number of clusters (away from merge ties). K need not be fixed before building full hierarchy. Ties may yield different valid merge sequences.

For clusters A and B and point distance d:

$$D_{single}(A,B)=\min_{a\in A,b\in B}d(a,b),\quad D_{complete}=\max_{a\in A,b\in B}d(a,b),$$
$$D_{average}(A,B)=\frac{\sum_{a\in A}\sum_{b\in B}d(a,b)}{|A||B|}.$$

Ward minimizes increase in within-cluster variance/SSE (related to K-Means); conventional increase for Euclidean coordinates is $\Delta SSE=\frac{|A||B|}{|A|+|B|}\|\mu_A-\mu_B\|^2$. This formula is supplementary; software may report transformed Ward linkage height. Single=MIN, Complete=MAX, Average=MEAN. Single can chain; complete tends to favor compact clusters; average balances; Ward tends to favor low-variance groups (tendencies, not guarantees).

Example: pairwise cross distances 2,8,4,6 → single 2, complete 8, average 5. Lecture p53 distance matrix, verified against the original figure:

|     |   A |   B |   C |   D |   E |
| --- | --: | --: | --: | --: | --: |
| A   |   0 |   1 |   2 |   3 |   4 |
| B   |   1 |   0 |   3 |   4 |   5 |
| C   |   2 |   3 |   0 |   4 |   5 |
| D   |   3 |   4 |   4 |   0 |   1 |
| E   |   4 |   5 |   5 |   1 |   0 |

Single linkage: A/B and D/E at 1 (tie); AB+C at 2; ABC+DE at 3. At cutoff between 2 and 3: clusters ABC and DE. To solve, update distances after each merge using chosen linkage, not original nearest individual only. Lecture stock-movement demo pp57–77: normalize movements, compare linkage, plot join distances to choose number of clusters, group companies by industry. No assertion of exact financial predictive power.

### 5.4 PCA — Principal Component Analysis (pp78–123)

PCA is linear dimensionality reduction, not classification or clustering. Goal: reduce redundant features, capture as much variance as possible along new orthogonal axes. Center data; if feature units/scales differ, standardization often appropriate (PCA itself does not inherently require unit variance). Slide p80 sequence: normalize → covariance matrix → eigenvectors/eigenvalues → sort and select top components.

For row samples matrix $X$ and centered $X_c$, covariance $\Sigma=X_c^TX_c/(n-1)$ (standard supplementary matrix convention). Eigenpairs $\Sigma v_j=\lambda_j v_j$; order $\lambda_1\ge\lambda_2\dots\ge0$. Eigenvector gives unit direction; eigenvalue gives variance of projected scores. PC1 maximizes variance subject to unit direction; PC2 maximizes remaining variance subject to orthogonality. Score coordinates are $X_cv_j$ (or standardized centered data if scaling used); principal components are linear combinations, not selected original columns. Sign of an eigenvector can flip without changing solution; repeated eigenvalues can allow nonunique axes.

Lecture mouse/gene example pp81–97: p94 PC1 direction proportional to (4,1), normalized by $\sqrt{17}\approx4.12$ to (0.970,0.242); coefficients called loading scores. The slide calls largest sum of squared projected distances an eigenvalue; strictly, covariance eigenvalue = projected SS/(n−1), while singular value squared equals projected SS. Use same normalization consistently; variance ratios unaffected. P97 explicitly divides SS by n−1 to compute variance. Projection and covariance eigenvectors correspond under standard PCA.

$$EVR_j=\frac{\lambda_j}{\sum_m\lambda_m},\qquad CumEVR_k=\sum_{j=1}^k EVR_j.$$

Lecture p97: variances 15 and 3; PC1 15/18=83.33%, PC2 16.67%; scree plot shows component contributions. If components explain 90% and 4%, retaining both retains 94% variance. A threshold such as 85% can be met by choosing the smallest k whose cumulative ratio reaches it. Explained variance is not prediction accuracy. PCA can discard low-variance but important predictive features.

PCA visualization: e.g. highly correlated PM2.5 and PM10 represented by diagonal principal axis; orthogonal secondary axis captures residual spread. Wine demo pp98–115: 13 dimensions; compare raw vs standardized PCA; different scales can make one component dominate. Eigenfaces pp116–123: 50×37 grayscale image = 1850 features; PCA with 5 components yields five 1850-dimensional component vectors. Compress individual images into five projection coordinates; components themselves still live in original feature space. Full eigenvalue derivations not confirmed as required exam calculations.

### 5.5 t-SNE (pp124–159)

T-distributed Stochastic Neighbor Embedding: nonlinear low-dimensional visualization, typically 2D, emphasizing preservation of local similarities. High-dimensional affinities use Gaussian probabilities; low-dimensional similarities use heavier-tailed Student t distribution to mitigate crowding. Gradient descent optimizes the embedding. Perplexity is related to effective neighborhood size: lower emphasizes local neighborhoods, higher considers wider neighborhoods (not a guaranteed global-distance preservation). Iterative optimization and initialization can produce different layouts across runs. Distances and sizes of widely separated groups and axes do not directly represent original units. Visual clusters alone do not establish true classes. Slides compare Wine PCA vs t-SNE pp139–140, different runs pp145–150, perplexity examples p150 (1 and 400 in demonstrated dataset); perplexity must be less than sample count in common implementations.

| Method       | Core purpose                  | Main mechanism                  | Important limitation                                         |
| ------------ | ----------------------------- | ------------------------------- | ------------------------------------------------------------ |
| K-Means      | Partition into K groups       | Nearest centroid/mean update    | K required; local optimum, outliers                          |
| Hierarchical | Discover nested groups        | Linkage and successive merges   | Linkage choice, scaling; early merges generally irreversible |
| PCA          | Linear feature compression    | Orthogonal directions, variance | Low variance may still be meaningful                         |
| t-SNE        | Visualize local neighborhoods | Nonlinear similarity embedding  | Layout sensitivity, global distance unreliable               |

Illustrative implementation (not verbatim lab):

```python
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
X = load_iris().data                       # shape (150,4)
Xs = StandardScaler().fit_transform(X)
km = KMeans(n_clusters=3, n_init=10, random_state=42)
labels = km.fit_predict(Xs)
print(km.inertia_)
pca = PCA(n_components=2)
Z = pca.fit_transform(Xs)                  # shape (150,2)
print(pca.explained_variance_ratio_)
```

Recommended exam skills: nearest-centroid assignment, centroid updates, stopping criteria, inertia, scaling/ARI/silhouette interpretation, elbow, linkage and dendrogram, PCA explained variance and components, t-SNE mechanism and perplexity. Exact final scope not specified in this PDF.

## 6. Teaching Week 11 — Neural Networks

**Verified source L:** `AI4Eng_NN1_2026.pdf` (64 pages). **E:** architecture, loss, training, regularization, dense computations are explicitly emphasized in the separate CNN lecture p75. The following formulas include explanations of standard mathematical operations where the slides rely on diagrams.

### 6.1 Motivation, linearity, and architecture (pp1–26)

Traditional ML often uses manually designed features before classification. Deep learning can jointly learn intermediate feature representations and a prediction function. Uses include image classification, OCR, speech and language understanding. The lecture uses height/weight dog/cat classification: $F(x_1,x_2)=x_1+x_2-5$; positive predicts dog, negative cat; boundary $F=0$ or $x_2=5-x_1$. A straight boundary can underfit nonlinear data; a highly complex boundary can overfit. Generalization is the goal, not perfect fit to training data.

Artificial neuron computes a weighted sum and activation:

$$z=\sum_{i=1}^{n} w_ix_i+b,\qquad a=h(z).$$

$x_i$ inputs, $w_i$ weights, $b$ bias, $z$ preactivation, $h$ activation, $a$ output. Weights and biases are trainable. In fully connected/feedforward multilayer perceptrons (MLP), every output neuron connects to every input in the preceding layer. Inputs → hidden layers → outputs; depth provides compositional representation. The slide informally equates NN/DNN/deep learning; strictly, a shallow neural network is not necessarily deep. Network families can be supervised, unsupervised, or other learning settings; not every network uses labels.

Lecture matrix notation pp22–25 uses **samples in columns**, feature rows; weight matrix W has input features in rows and neurons in columns. $Z=W^TX+b$ (broadcast biases by column). Example: 3 inputs, 4 samples, 2 output neurons: X shape 3×4, W shape 3×2, $W^TX$ shape 2×4, bias shape 2×1. Two layers as written in lecture: $h(W_2^T h(W_1^TX+b_1)+b_2)$. Some programming libraries instead represent samples as rows, so do not blindly transpose.

Dense trainable parameters: for $N_{in}$ inputs, $N_{out}$ output neurons, $N_{in}N_{out}$ weights + $N_{out}$ biases = $(N_{in}+1)N_{out}$. Exclude biases if absent. For 3→2→1 network: first layer 8, second 3, total 11. Input layer has no learned weights of its own. A batch size changes tensor shapes but not parameter counts.

**Why nonlinear activations:** stacking affine operations without nonlinearities yields $W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2)$, another affine map. Nonlinear activations enable complex decision boundaries. XOR (00→0, 01→1, 10→1, 11→0) cannot be separated by one line; a multilayer nonlinear network can learn it (supplementary demo).

### 6.2 Activation functions and Softmax (pp27–30)

| Activation | Formula                     | Range / intuition                                               |
| ---------- | --------------------------- | --------------------------------------------------------------- |
| Sigmoid    | $\sigma(z)=1/(1+e^{-z})$    | (0,1), $\sigma(0)=0.5$, useful for binary probability and gates |
| tanh       | $(e^z-e^{-z})/(e^z+e^{-z})$ | (−1,1), zero-centered; tanh(0)=0                                |
| ReLU       | $\max(0,z)$                 | [0,∞), zero when negative, unchanged when positive              |

For x=(2,3), w=(0.5,−0.2), b=1: z=1−0.6+1=1.4. ReLU=1.4; sigmoid≈0.8022. At z=−2, ReLU=0, sigmoid≈0.1192. ReLU often helps training compared with saturating activations but not a universal solution; negative inputs have zero derivative (at zero convention varies).

Supplementary derivatives for manual backprop: sigmoid derivative $\sigma(z)(1-\sigma(z))$; tanh derivative $1-\tanh^2(z)$; ReLU derivative 1 for positive z and 0 for negative z.

Softmax converts K logits to mutually exclusive class probabilities:

$$q_j=\frac{e^{z_j}}{\sum_{k=1}^{K}e^{z_k}},\qquad \sum_jq_j=1.$$

Lecture example: cat/dog/mouse logits −0.5, 0.5, 0.8. Exponentials 0.60653,1.64872,2.22554, sum 4.48079. Probabilities 0.13536,0.36795,0.49669. Predicted mouse. Slide approximations 0.14,0.37,0.49; retain full precision until final answer. Softmax preserves ranking, so argmax logits = argmax Softmax. Subtracting max logit before exponentiation produces same probabilities (stability). Sigmoid usually binary probability; Softmax for mutually exclusive classes. Softmax is reused for attention distributions, not just final classification.

### 6.3 Loss functions (pp31–34)

Loss/objective summarizes prediction quality as scalar; train to minimize. For one one-hot labeled classification sample:

$$L_{CE}=-\sum_{j=1}^K y_j\ln q_j=-\ln q_{true}.$$

Lecture p33: q=(0.3,0.2,0.5), true class 2 (y=(0,1,0)). Loss $-\ln0.2=1.60944$. At correct probability 0.9, loss 0.10536. As $q_{true}\to1$, loss →0; as it →0, loss diverges. **Slide error:** p33 wording says highest value when output matches truth; formula and intended minimization show the opposite (lowest). For usual CE, natural logarithm; do not confuse with decision-tree entropy base 2. Binary CE is $-[y\ln p+(1-y)\ln(1-p)]$. Negative log-likelihood links to logistic regression.

For one real-valued sample, slide p34 gives half-sum squared errors:

$$L=\frac12\sum_j(y_j-q_j(x,\theta))^2.$$

Here j indexes output dimension, q is prediction, not necessarily probability. Example y=40, prediction 34: loss 18; prediction 38: loss 2. The 1/2 cancels derivative factor 2. Slide heading calls it SSE (MSE); ordinary dataset-level MSE is $(1/N)\sum_i(y_i-\hat y_i)^2$, not half-SSE. Follow the given equation rather than name alone. Loss computed on one sample may be averaged/summed over batches as specified.

### 6.4 Gradient descent and backpropagation (pp35–44)

Gradient is direction of steepest local increase. Minimize by stepping opposite gradient. Lecturer uses r for learning rate:

$$\theta_{new}=\theta_{old}-r\nabla_\theta L.$$

Learning rate is step size, not gradient. Small rate generally slow; large rate can overshoot/oscillate/diverge. A positive derivative implies decreasing that parameter; negative derivative implies increasing it. Zero gradient alone does not establish global optimum. Neural losses can be nonconvex. Do not assume loss decreases every update, especially with stochastic batches.

Lecture quadratic form $L(x)=(x-a)^2$, derivative $2(x-a)$. Supplementary worked example a=3, initial x=0, r=0.2: step 1 gradient −6, x=1.2, loss 3.24 (from 9); step 2 gradient −3.6, x=1.92, loss 1.1664; step 3 x=2.352, loss 0.419904; step 4 x=2.6112, loss 0.15116544. For this specific quadratic error $x_t-a=(1-2r)^t(x_0-a)$: converges if 0<r<1, reaches minimum in one step r=0.5, oscillatory convergence if 0.5<r<1, persistent oscillation r=1, divergence r>1 (supplementary, not universal rate thresholds).

**Training algorithm:** initialize parameters → forward pass to compute predictions → evaluate loss → backward pass via chain rule to compute gradients → optimizer uses gradients to update parameters → repeat. Forward pass is also used at inference; no target/loss update required for ordinary inference. Backpropagation calculates gradients; it does not itself implement the parameter update. Chain rule:

$$\frac{\partial L}{\partial w}=\frac{\partial L}{\partial a}\frac{\partial a}{\partial z}\frac{\partial z}{\partial w},\quad z=wx+b,\ a=h(z).$$

For linear single neuron with no bias, x=2, w=0.5, y=3. Prediction 1, half-square loss 2. $\partial L/\partial \hat y=1-3=-2$, $\partial \hat y/\partial w=2$, gradient −4. Rate 0.1 → w=0.9; prediction 1.8, new loss 0.72. For a differentiable activated neuron, multiply by activation derivative as well. Training across multiple layers applies chain rule repeatedly; gradient contributions from different paths sum.

### 6.5 Regularization, SGD, validation (pp45–57)

Overfitting = learns sample-specific noise instead of patterns transferable to unseen data. Regularization typically trades some bias for lower variance and can improve generalization, especially with limited data. Explicit modifies loss; implicit modifies training/network behavior.

Lecture uses **C** (not necessarily inverse strength) for regularization coefficient:

$$L_{total}=L_{original}+C\sum_i|w_i|\quad (L1),$$
$$L_{total}=L_{original}+C\sum_iw_i^2\quad (L2).$$

L1 encourages sparsity (some weights exactly zero); L2 shrinks/distributes weights, typically nonzero. These are tendencies, not absolute guarantees. Both can be combined. Biases may be excluded depending on implementation/problem statement. Example p49 regression x=[3,2,1], y=10: several weight combinations produce approximately 10; penalty comparison (without C):

| Weights          |   L1 |                                                       L2 |
| ---------------- | ---: | -------------------------------------------------------: |
| (3,0.25,0.5)     | 3.75 |                                                   9.3125 |
| (5,−2,−1)        |    8 |                                                       30 |
| (3.33,0,0)       | 3.33 |                   11.0889 (slide 11.11 using exact 10/3) |
| (2.14,1.42,0.71) | 4.27 | 7.1001 (slide ~4.29/7.14 using unrounded optimal values) |

For the last row, exact minimum-L2 solution to $3w_1+2w_2+w_3=10$ is $(15/7,10/7,5/7)$, L1=30/7=4.2857, L2=50/7=7.1429. For L1, use magnitude on most effective input, $w_1=10/3,w_2=w_3=0$. These exact derivations are supplementary. L2 penalty is not always numerically larger than L1; depends on weights. Weight decay and L2 are closely related under standard SGD but not universally equivalent for adaptive optimizers.

Dropout: randomly zero activations during training; prevents dependence on specific co-adapted neurons; normally disabled at evaluation; framework handles scaling. Dropout rate is probability of dropping a unit, not retaining it; expected count rather than guaranteed exact count. Example six neurons, drop probability 1/3 → expected two dropped. Dropout introduces no trainable weights. Early stopping: monitor held-out validation and stop before worsening trend; training error and validation error can diverge. Training loss is not guaranteed monotonically decreasing (p54 wording simplifies this). Validation ≠ test; do not tune repeatedly on final test. Monitor loss and/or accuracy; may disagree and fluctuate, look at trends.

SGD (p51): objective computed on randomized subsets called mini-batches; lecture describes mini-batch SGD under SGD label. Full batch uses all examples, pure SGD one example, mini-batch a subset. Batch size (typical slide example 32–1024, not requirement), iteration = one update in ordinary loop; epoch = one pass through training data. If all N examples used, updates per epoch = $\lceil N/B\rceil$, multiplied by epochs; if dropping final incomplete batch use floor. Example 1000 observations, B=100, 20 epochs → 200 updates. 1050 with B=100 → 11 batches if remainder kept.

Learning rate scheduling (p53): start larger, reduce later (annealing/decay on plateau); Adam/AdamW are adaptive optimizers, not merely schedulers, and can still use scheduling. The slide recommends Adam plus LR decay on plateau as a beginner option. Very small rates may slow training but not automatically cause local minimum trapping; rate must match objective. Data splitting, early stopping, regularization improve generalization but not guaranteed.

### 6.6 Practical workflow (pp58–64)

Lecture introduces PyTorch toolkit and workflow: DataLoader → define network → optimizer/scheduler → training loop (forward, loss, zero gradients, backward, optimizer step). Lecture links TensorFlow Playground (`https://playground.tensorflow.org/`) and Colab (`https://colab.research.google.com/drive/1RuBC92_cnU-5DAK8lgqRLXEcWCNuDAzq?usp=sharing`). Exact code not required for confirmed neural-network exam part. The following XOR example is tutor-authored to demonstrate the mechanism, not lecturer's exact lab:

```python
import torch
from torch import nn
torch.manual_seed(42)
X = torch.tensor([[0.,0.],[0.,1.],[1.,0.],[1.,1.]])
y = torch.tensor([0,1,1,0])
model = nn.Sequential(nn.Linear(2,8), nn.ReLU(), nn.Linear(8,2))
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=.05)
for epoch in range(501):
    logits = model(X)
    loss = loss_fn(logits,y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
with torch.no_grad():
    print(model(X).argmax(dim=1))
```

`CrossEntropyLoss` consumes logits; no explicit Softmax beforehand. `loss.backward()` computes gradients; `optimizer.step()` updates. This example does not measure generalization. Exam priorities E: architecture, loss, training, regularization, dense computations; practice weighted sum/activation, Softmax, CE and squared error, gradient update, parameter counts, learning terminology. Detailed gradient derivations are helpful practice, but the slide does not specify the depth of derivation required.

## 7. Teaching Week 12 — Convolutional Networks (CNN)

**Verified source L:** `AI4ENG_CNN_2026_1-171879-17945449681267.pdf`, 75 pages; explicit E on final page. Use input/output sizes, parameters, receptive field as highest-priority numerical skills. Default convention here: H×W×C, stride S, symmetric padding P on each spatial side, dilation 1, ordinary fully connected convolution across channels, one bias per filter when specified.

### 7.1 Motivation and convolution (pp2–9)

An ordinary dense model must learn position-related patterns separately. CNN uses local connectivity and parameter sharing: the same small learned filter scans all positions, so it can detect a pattern wherever it occurs. This promotes translation equivariance (not automatic exact translation invariance; padding/stride/pooling/boundaries affect it). Each filter produces one feature map. Early layers can learn local edges/textures; later layers combine them into more complex features. Input channels e.g. RGB=3; each standard filter spans all input channels; number of filters determines output channels. Distinguish number of channels from width/height and kernel spatial dimensions.

At an output location, multiply corresponding kernel and input patch values, sum over spatial positions and channels, add bias if included. The usual deep learning operation without flipping kernel is technically cross-correlation; course calls it convolution. Use the given orientation for exam.

Lecture pp5–6 example filter:

$$K=\begin{bmatrix}0&1&-1\\1&0&1\\1&2&0\end{bmatrix},\quad X=\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}.$$

Output = 0+2−3+4+0+6+7+16+0=32. Shift one pixel to the right, patch [[2,3,1],[5,6,3],[8,9,8]] → 0+3−1+5+0+3+8+18+0=36. Bias assumed absent in these examples. ReLU can follow conv, setting negative activations to zero.

Lecture p9: input 100×100, three 3×3 filters, stride 1 no padding → 98×98×3. Filter weights learned by backprop/optimizer, not necessarily hand-designed edge detectors.

### 7.2 Pooling, stride, padding, output shape (pp10–23)

Pooling summarizes local windows per channel. Max pooling keeps strongest activation; average pooling keeps mean. Standard pooling has zero trainable parameters and ordinarily preserves channel count. Larger stride reduces spatial output; padding adds border (commonly zeros) and can preserve spatial size. A 3×3 pool over values 1..9 gives max 9 or mean 5. For input [[1,3,2,4],[5,6,1,2],[7,2,9,3],[4,8,5,6]], max pool 2×2 stride 2 no padding gives [[6,4],[8,9]].

$$\boxed{O=\left\lfloor\frac{I+2P-K}{S}\right\rfloor+1}$$

Apply independently to height and width; K kernel dimension, S stride, P padding per side. Valid for ordinary non-dilated conv/pooling and default floor mode. For dilation D, effective K=$D(K-1)+1$ (supplementary; slide p53 only lists dilation as other topic). If input too small for kernel with padding, configuration invalid, rather than negative output. SAME padding for odd K, stride 1, P=(K−1)/2 preserves size. Pooling examples usually no padding. Typical output channel count: conv = Cout; pool = Cin. Flatten converts H×W×C to HWC features, with no learned parameters.

| Example                         | Spatial calculation | Output |
| ------------------------------- | ------------------- | ------ |
| 100, K3 S1 P0                   | (100−3)+1           | 98     |
| 32, K3 S1 P1                    | 32+2−3+1            | 32     |
| 32, K3 S2 P1                    | floor(31/2)+1       | 16     |
| 98, K3 S3 P0 pool (lecture p10) | floor(95/3)+1       | 32     |
| 4×4×1, five K3 S1 P1 filters    | (4+2−3)+1           | 4×4×5  |
| 4×4×3, five K3 S2 P1 filters    | floor(3/2)+1        | 2×2×5  |

In final example each kernel is 3×3×3. The number of filters (5), not input channels (3), determines output depth. Use floor, not rounding to nearest.

### 7.3 Trainable parameters (E)

Dense: $(N_{in}+1)N_{out}$ including biases. Conv standard (not grouped or depthwise):

$$\boxed{P_{conv}=(K_hK_wC_{in}+1)C_{out}}$$

Kernel weights = $K_hK_wC_{in}C_{out}$; biases = $C_{out}$. Ignore bias if explicitly disabled. Spatial size/stride/padding do not change weight count for fixed kernel and channel dimensions. E.g. five 3×3 RGB filters: 5(27+1)=140 parameters. 4×4×3 flattened to 48 inputs, 10 dense outputs → 490 parameters. These layers perform different operations; comparison illustrates parameter sharing. Activation, standard pooling, flatten, dropout have zero trainable parameters. BatchNorm has learnable scale and shift per feature/channel (2C), plus nontrainable running statistics in usual implementations.

1×1 convolution (p30) mixes channels at a spatial location without using neighboring positions. 32×32×64 to 16 channels with S1 P0 → 32×32×16, parameters $(64+1)16=1040$. Can expand or shrink channel count. It is not merely a scalar multiplication unless only one input channel.

### 7.4 Receptive field (p24, E)

Local RF = immediate input region of kernel; global RF = region in original input influencing a feature activation. Consecutive 3×3 S1 convs have global RF sizes 3,5,7, not 3,9,27. A useful supplementary general recurrence formalizes the figure:

$$r_0=j_0=1,\qquad r_l=r_{l-1}+(k_l-1)j_{l-1},\qquad j_l=j_{l-1}s_l.$$

r = side length of theoretical receptive field; j = spacing between neighboring activations measured in original input coordinates; apply separately per spatial axis. Pooling also changes receptive field; activation/BatchNorm typically no local kernel enlargement in the standard inference interpretation. Padding affects output positions and boundary coverage but not theoretical side-length recurrence. Dilation if explicitly asked: replace k by effective kernel size. Interior activation may depend on full r×r original region; at edges some receptive field is padding. For successive K3 S1, K2 pool S2, K3 S1: r=3,4,8; j=1,2,2. Do not confuse RF with feature map size.

### 7.5 Full integrated computation example (supplementary)

Input 32×32×3 → Conv1 (16 filters K3 S1 P1) → MaxPool (K2 S2 P0) → Conv2 (32 filters K3 S1 P1) → Flatten → Dense 10 outputs. Every conv/dense has bias. No dilation.

| Layer     | Output shape |        Parameters |   r |   j |
| --------- | ------------ | ----------------: | --: | --: |
| Input     | 32×32×3      |                 0 |   1 |   1 |
| Conv1     | 32×32×16     |     (27+1)×16=448 |   3 |   1 |
| Pool      | 16×16×16     |                 0 |   4 |   2 |
| Conv2     | 16×16×32     |   (144+1)×32=4640 |   8 |   2 |
| Flatten   | 8192         |                 0 |   — |   — |
| Dense     | 10           | (8192+1)×10=81930 |   — |   — |
| **Total** |              |         **87018** |     |     |

Exam procedure: write input H,W,C on each row; determine H,W using formula; set Cout to filter count or retain channels for pooling; calculate parameters with current input channel count; update r using previous j, then j; flatten before dense. Sum only trainable parameters asked for. Receptive field of dense output generally covers the whole connected preceding feature map; r=8 above is for Conv2, not entire classifier.

### 7.6 Batch Normalization and common architecture (pp25–30)

Slide p25: normalize each mini-batch at intermediate layer, then shift/scale with learned parameters. Standard formula including stability epsilon (supplementary):

$$\hat x=\frac{x-\mu_B}{\sqrt{\sigma_B^2+\epsilon}},\qquad y=\gamma\hat x+\beta.$$

Mean/variance per dimension (per channel across batch/spatial dimensions in typical conv BN). Gamma and beta are trainable; standardization alone does not guarantee Gaussian distribution despite slide wording. BN often placed before nonlinearities as taught; not universal. Improves training stability/speed and sometimes generalization. During ordinary evaluation use running statistics, unlike training batch statistics. Example x=7, mean=5, variance=4, epsilon neglected, gamma=2, beta=−1 → normalized 1, output 1. Dropout random zeroing during training vs BN normalization; not universally interchangeable. Slide p26 examples: hidden dropout 0–0.5, input 0–0.2; vision may use BatchNorm instead, mentions DropBlock for spatial leakage (recognition only, exact exam scope unknown).

Common architecture p29: Input → [Conv→ReLU→Pool]^N → [FC→ReLU]^M → FC. Conv layers learn local representations; dense layers map features to predictions. Modern networks may replace large flatten/dense stage with global average pooling; not explicitly required. Use lecture structure when given.

### 7.7 Historical architectures (pp31–55)

Focus on distinguishing ideas, not all layer diagrams. Slide p75 emphasizes architectures broadly; exact model list tested unknown.

| Architecture          | Key identifying mechanism                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LeNet                 | Early CNN for document/character recognition; conv/pool then dense, tanh-style activation                                                                           |
| AlexNet (2012)        | ImageNet milestone, ReLU, max pooling, GPU training, dropout, augmentation, SGD momentum                                                                            |
| ZFNet                 | Refining CNN hyperparameters                                                                                                                                        |
| VGG/VGG19             | Stacks small 3×3 convs; 19 weight-bearing layers in VGG19                                                                                                           |
| GoogLeNet / Inception | Parallel multi-scale convolution and pooling; 1×1 bottlenecks for computational efficiency                                                                          |
| ResNet                | Residual/skip addition: $y=F(x)+x$ when shapes compatible; gradient flow shortcut                                                                                   |
| Inception v2/v3       | Factorized conv: 5×5 via two 3×3; 3×3 via 3×1 then 1×3; BN, label smoothing mentioned                                                                               |
| Xception              | Depthwise separable conv (spatial per channel then 1×1 pointwise mixing)                                                                                            |
| Inception v4          | Reduction blocks for spatial grid size                                                                                                                              |
| Inception-ResNet      | Inception with residual connections and shape adjustments                                                                                                           |
| DenseNet              | Concatenate earlier feature maps rather than add; reuse features                                                                                                    |
| NASNet                | Neural architecture search using reinforcement learning; computational efficiency                                                                                   |
| Other items p53–54    | Dilated conv, mobile inverted bottleneck, squeeze-excitation, FPN, SqueezeNet, EfficientNetv2, ViT/Transformers; recognition only, no detailed derivations verified |

ResNet vs DenseNet: addition requires compatible shapes; 16 channels + 16 channels gives 16 channels, not 32. DenseNet-style concatenate 16 and 8 feature channels gives 24. Concatenation is not addition. Residual paths help optimization and mitigate vanishing gradients but do not guarantee no gradient problems. VGG example: two 3×3 S1 layers receptive field 5×5; compared to one 5×5 if equal C and no bias, $18C^2$ vs $25C^2$ weights; more nonlinearities possible (supplementary).

**Depthwise separable convolution (pp40–44):** depthwise K×K×1 independently per input channel (depth multiplier 1); pointwise 1×1×Cin mixes to Cout. Ignoring biases:

$$P_{standard}=K^2 C_{in}C_{out},\qquad P_{sep}=K^2C_{in}+C_{in}C_{out}.$$

If both stages have biases add Cin+Cout (depth multiplier 1); standard add Cout. For K3, Cin32, Cout64: standard 18432 kernel weights; depthwise 288 + pointwise 2048 = 2336, about 7.89× fewer. Do not use ordinary full-conv formula for depthwise stage. A backbone is a reusable feature extractor, often pretrained. Models can combine conv, dense and attention layers.

### 7.8 Transfer learning and model choice (pp56–74)

Instead of training from scratch, reuse useful feature representations learned on a large source dataset. Lecture pp62–64: source pretrained network (e.g. 1000-class ImageNet) → replace top layers to match target task → unfreeze/train all layers using SGD (fine-tune). Supplementary alternative: freeze backbone initially and train head, optionally unfreeze later. Transfer learning potential benefits (p65): higher starting performance, faster learning slope, higher asymptote with small data; not guaranteed if domains differ. Fine-tuning changes model parameters; LoRA (p66) uses low-rank trainable updates to reduce trainable parameters (base weights typically frozen). In-context learning (p67) uses examples/instructions at inference without updating weights; not parameter fine-tuning. No LoRA derivation required by available exam instruction.

Deep learning not always best: tabular small data may favor classical approaches (logistic, random forest, boosted trees). Images with spatial patterns suit CNN/transfer learning. Lecture pp68–74 compares model performance on tabular datasets and mentions Uber ETA example; model choice depends on data, validation performance, computation and engineering requirements, not novelty. Environmental example: classify waste photo categories with pretrained CNN, whereas a small numerical water-quality dataset may be better served by simpler baseline models. No actual deployment or assignment requirements verified.

## 8. Teaching Week 13 — Sequence Models

**Verified source L:** `Sequence_Model.pdf`, 52 pages, Boonserm Kijsirikul. Exact final exam emphasis not provided separately. Lecture includes RNN, LSTM, sequence-to-sequence, Transformer, attention; the following worked equations are consistent with diagrams and standard notation. RNN/LSTM formulas and numerical examples are partly supplementary formalizations; do not claim every derivation required.

### 8.1 Sequential data and RNN (pp1–9)

Order matters for trajectories, text, time series. Slide p2 predicts next basketball position from history; p3 next word. Standard feedforward model has no recurrent state. RNN has a loop allowing information to persist; unroll through time using same recurrent weights across steps. Current input $x_t$ and previous hidden state $h_{t-1}$ produce new state $h_t$:

$$h_t=f(W_x x_t+W_hh_{t-1}+b).$$

Typical output $y_t=g(W_yh_t+b_y)$ when output required; output layer may use Softmax. Hidden state summarizes prior input, not necessarily all history perfectly. Unrolling does not create new independent weights for each step. Conventional parameter count if asked (supplementary): input width d, hidden width H, one bias per hidden unit → $Hd+H^2+H$ recurrent-cell parameters; output layer add $(H+1)O$ if O outputs. Software may use two bias vectors; follow question.

| Lecture p7 pattern                        | Example                                                                                   |
| ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| One-to-one                                | Ordinary fixed input/output, e.g. image classification (not recurrent sequence necessary) |
| One-to-many                               | Image captioning                                                                          |
| Many-to-one                               | Sentiment classification                                                                  |
| Many-to-many (different lengths possible) | Translation                                                                               |
| Synchronized many-to-many                 | Video/frame sequence labeling                                                             |

Short-term dependency: clouds are in the sky (nearby words enough). Long-term: children grew up in Thailand; much later predict Thai language, needs distant evidence. Air-pollution forecasting similarly depends on temporal history.

### 8.2 Vanishing/exploding gradients (pp10–12)

Backpropagation Through Time (BPTT) uses chain rule through unrolled recurrence. Repeated multiplication of derivatives/recurrent weights can exponentially shrink or grow gradients. Simplified factor 0.5 repeated 10 times → 0.00097656 from 1; factor 2 → 1024. Vanishing gradient: early time steps receive weak training signal, learning long dependencies difficult. Exploding gradient: unstable large updates; lecture p10 mitigation gradient scaling/clipping. LSTM designed to mitigate vanishing gradients through memory path. ReLU referenced on p12; not a guaranteed solution for recurrent gradients. Clipping does not solve vanishing gradients. Hidden-state memory decay and gradient decay related but not identical.

### 8.3 LSTM — Long Short-Term Memory (pp13–24)

LSTM is an RNN with a memory block (self-connected cell, three multiplicative gates). Maintains cell state $C_t$ (memory) and hidden state $h_t$ (exposed output). Gates use sigmoid and elementwise multiplication; candidate content uses tanh. Diagram p19–23: forget old information; decide new information; update memory; expose part of memory. Concatenate previous hidden state and current input $u_t=[h_{t-1},x_t]$.

$$f_t=\sigma(W_fu_t+b_f) \quad\text{Forget Gate},$$
$$i_t=\sigma(W_iu_t+b_i) \quad\text{Input Gate},$$
$$\tilde C_t=\tanh(W_cu_t+b_c) \quad\text{candidate content},$$
$$\boxed{C_t=f_t\odot C_{t-1}+i_t\odot\tilde C_t},$$
$$o_t=\sigma(W_ou_t+b_o) \quad\text{Output Gate},$$
$$\boxed{h_t=o_t\odot\tanh(C_t)}.$$

$\odot$ = elementwise multiply. Gate values near zero block, near one permit; f=0 forgets corresponding old memory; f=1 retains old contribution. Input gate controls how much candidate to store (candidate describes what); output gate controls how much transformed cell state to expose; output gate does not erase cell state. Cell state can exceed ±1 because additive updates; hidden state is bounded by tanh and gate. Three gates plus candidate transformation, not four gates. Sigmoid finite inputs give strictly (0,1), exact 0/1 conceptual endpoints. Standard LSTM gate equations are conventional, matched to slide diagrams; exact matrix transposes depend on notation.

**Worked example:** $C_{t-1}=0.5, f_t=0.8,i_t=0.6,\tilde C_t=0.3,o_t=0.9$. Retained=0.4, new=0.18; $C_t=0.58$, $h_t=0.9\tanh(0.58)\approx0.4704$ (approximately 0.471 if rounding tanh first). Distinguish C from h. Another: f=0.5, previous memory 0.8 → retained 0.4 (not necessarily entire new C). LSTM gradient p24: direct additive cell pathway has contribution controlled by forget gates; f near 1 helps preserve learning signal, but no guarantee gradient never vanishes or explodes. LSTM more parameters and sequential computation than simple RNN.

### 8.4 Sequence-to-Sequence and Teacher Forcing (pp25–29)

Map input sequence $(x_1,x_2,x_3)$ to output sequence $(y_1,y_2)$; lengths may differ. Traditional RNN/LSTM encoder processes input elements, final hidden state forms encoder/context vector summarizing input. Decoder receives context and generates tokens autoregressively, starting with a start symbol, continuing until end symbol (or implementation max length). Example English→Thai translation. Basic fixed context can bottleneck long sequences (supplementary motivation for attention).

Teacher Forcing p29: at training, pass ground-truth previous target token as next decoder input instead of model's previous prediction. If correct sequence "I am a student" but model predicts "and" instead of "am", next training step gets "am". During normal inference no ground-truth future token available; use generated history. Difference can cause exposure bias (supplementary). Teacher forcing does not mean feeding the future token being predicted as its own input; use appropriately shifted targets. Encoder ≠ decoder; context vector ≠ final answer.

### 8.5 Transformer architecture (pp30–35)

Attention models dependencies directly instead of passing hidden state sequentially. Slide p30 advantages: parallelization across positions, short/long-range dependencies, constant attention path length between positions, multiple heads, layer normalization and residual connections, explicit positional encodings. Clarifications: autoregressive generation remains sequential; full self-attention has quadratic pairwise-score cost in sequence length (supplementary limitation). Attention alone without positional information does not encode order; positional encodings supply token positions. Residual connections and normalization aid training. LayerNorm differs from BatchNorm (normalizes within representation rather than across batch in typical Transformer, supplementary).

Original encoder-decoder Transformer in pp31–35: six encoder blocks and six decoder blocks in example, not universal. Identical architecture of blocks does not mean shared weights. Input tokens embedded into vectors (example width 512). Encoder: self-attention → feed-forward network, with residual/normalization. Decoder: masked self-attention → encoder-decoder (cross-)attention → feed-forward network, with residual/normalization. Output projection and Softmax predict next token; generated token history conditions next step. Decoder-only and encoder-only architectures exist but are not a separate detailed syllabus topic; original slide architecture is encoder-decoder.

```text
source tokens → embedding + position → encoder blocks → encoder memory (K,V)
                                                               ↓
shifted target tokens → embedding + position → masked self-attention → cross-attention (decoder Q)
                                        → feed-forward → output logits → Softmax → next token
```

### 8.6 Self-Attention, Q/K/V and calculations (pp36–43)

Query = what current token looks for; Key = representation to compare relevance; Value = content retrieved/combined. Given row-stacked token embeddings X, learned projection matrices generate:

$$Q=XW^Q,\qquad K=XW^K,\qquad V=XW^V.$$

Compute dot products of each query with all keys, scale by $\sqrt{d_k}$ (key/query vector dimension, not number of tokens), apply row-wise Softmax, then weighted sum of values. Formula slide p43:

$$\boxed{Attention(Q,K,V)=Softmax(QK^T/\sqrt{d_k})V}.$$

Shape (supplementary): for n query tokens, m key/value tokens, Q n×dk, K m×dk, V m×dv, QK^T n×m, attention output n×dv. For self-attention n=m and Q,K,V from same sequence; cross-attention Q from decoder, K,V from encoder. Softmax row sums 1 over allowed keys. Scale prevents high-dimensional dot products from making Softmax too peaked; output is weighted sum of Values, not Keys or Queries. Attention weights are not automatically proof of human-interpretable causal reasoning.

**Lecture worked example pp38–40:** "Thinking Machines". For query of Thinking, dot products with Thinking and Machines keys are 112,96; dk=64, divide by 8 gives [14,12]; Softmax $[e^{14}/(e^{14}+e^{12}),e^{12}/(e^{14}+e^{12})]=[0.880797,0.119203]$. Weighted output $0.880797V_1+0.119203V_2$. Slide rounds ~0.88/0.12. Supplementary values $V_1=[2,0],V_2=[0,4]$ → [1.761594,0.476812]. Do not confuse attention weight with final class probability. Alternative practice scores [8,4], dk=16 → [2,1] → [0.731059,0.268941].

For matrix question: compute W projections if needed; compute every dot product; scale; apply Softmax separately for each query row; multiply weights by corresponding value vectors; check dimensions. For masks, disallowed score can be set to −∞ before Softmax → zero weight (at least one allowed key). Autoregressive decoder masking prevents attending to future output positions during training; it can see prior output positions and appropriate current shifted input. Positional encoding conveys order, masking enforces information constraint; not the same purpose.

### 8.7 Multi-Head Attention and decoding (pp44–51)

Several learned attention heads examine relationships in different representation subspaces. Lecture pp45–46 uses "I kicked the ball" to illustrate possible different focuses; not every head has a fixed grammatical role. Each head uses separate learned Q/K/V projections. Compute heads in parallel, concatenate outputs then project through learned $W^O$:

$$head_i=Attention(QW_i^Q,KW_i^K,VW_i^V),\quad MultiHead=Concat(head_1,\ldots,head_h)W^O.$$

Here Q,K,V in first expression can denote input representations before per-head projection; do not project twice if already head-specific. Lecture uses eight heads; not universal. Common original configuration dmodel=512, 8 heads each width64. Concatenation is not averaging, and head outputs are combined by projection. Decoder p50: encoder outputs transformed to K,V; decoder supplies Q for cross-attention. Decoder iterates until end-of-sequence symbol p51. Distinguish encoder self-attention, causal decoder self-attention, cross-attention.

|                                        | Standard RNN             | LSTM                                  | Transformer                                    |
| -------------------------------------- | ------------------------ | ------------------------------------- | ---------------------------------------------- |
| Core mechanism                         | Recurrent hidden state   | Recurrent hidden + cell state + gates | Attention                                      |
| Temporal dependency                    | Sequential               | Sequential                            | Direct attention between allowed positions     |
| Long-term learning                     | Can struggle             | Improved through memory pathway       | Direct long-range interaction                  |
| Parallel processing of input positions | Limited                  | Limited                               | More parallelizable                            |
| Weakness                               | Gradient decay/explosion | More parameters, still sequential     | Pairwise attention cost; generation sequential |

Exam-style practice priority (recommendation, not E): classify input/output structure; explain gradient problems; identify gates and calculate C,h; define teacher forcing; compare architectures; calculate dot products/scale/Softmax/value mixture; distinguish Q,K,V sources, multi-head concatenation, positional encoding, masking.

## 9. Prerequisite knowledge from the midterm (not primary final content)

Only retain the following because later units directly depend on them. Do not allocate a separate final-exam revision block to the full midterm curriculum unless the instructor confirms cumulative coverage.

| Prerequisite                        | Essential knowledge                                                                                                                                                                               | Later dependence                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Supervised vs unsupervised learning | Features X are inputs; labels/targets y are known for supervised training; unsupervised training discovers patterns without labels. Regression predicts numerical values, classification classes. | W8–13 model distinctions                                                |
| Training / validation / test        | Train parameters on training set; validation chooses hyperparameters/training duration; final test estimates unseen performance. Avoid leakage.                                                   | W8–12 model evaluation, W11 explicit held-out validation                |
| Generalization and overfitting      | Training performance alone is insufficient; excessive complexity can fit noise. Use separate validation, cross-validation, regularization.                                                        | W9 pruning, W11 dropout/L1/L2/early stopping, W12 transfer              |
| Cross-validation                    | k folds, each takes validation/test role once; LOOCV k=n for small dataset. In model selection keep a separate final test when possible.                                                          | Assess classifier models; not a standalone final topic unless confirmed |
| Confusion matrix                    | TP=predicted and actual positive; FP=predicted positive but actual negative; FN=predicted negative but actual positive; TN=correct negative.                                                      | W8 diagnostic Bayes examples, classifier evaluation                     |
| Basic probability                   | Conditional probability, proportions, complements, total probability.                                                                                                                             | W8, W11 Softmax, W13 attention                                          |
| Linear regression form              | $\hat y=\beta_0+\sum_j\beta_jx_j$; weights/bias; residual $y-\hat y$; least squares.                                                                                                              | W11 weighted sums and squared error                                     |
| Logistic regression                 | $z=w_0+\sum_jw_jx_j$, $p=1/(1+e^{-z})$; logit $\ln(p/(1-p))=z$; likelihood/log-likelihood.                                                                                                        | W11 sigmoid and cross-entropy; W13 LSTM gates                           |
| Optimization                        | Objective to minimize/maximize; repeated updates can reach local optimum, not necessarily global.                                                                                                 | W10 K-Means, W11 gradient descent                                       |
| Mean, variance, covariance, scaling | Mean, spread, standardization; covariance/correlation describe variation relationships.                                                                                                           | W10 centroid/PCA; W12 BatchNorm                                         |
| Vectors, matrices, calculus         | Dot product, transpose, matrix multiplication, derivative, chain rule.                                                                                                                            | W11 dense/backprop; W12 kernels; W13 attention                          |

Metrics reminder (prerequisite only):

$$Accuracy=\frac{TP+TN}{TP+TN+FP+FN},\quad Precision=\frac{TP}{TP+FP},\quad Recall=\frac{TP}{TP+FN},\quad F1=\frac{2PR}{P+R}.$$

Precision denominator = predicted positives, recall denominator = actual positives. $FP/(FP+FN)$ is not precision (explicitly clarified in tutoring). In a rare-positive screening problem high overall accuracy may conceal zero recall. Multi-class averaging only if needed for evaluation: macro arithmetic mean across classes; weighted macro weighted by support; micro aggregates counts first. Do not confuse model-estimated probabilities with accuracy.

Odds prerequisite: $odds=p/(1-p)$, logit $=\ln(odds)$, OR=$e^w$ for one-unit increase in predictor holding others fixed. OR 0.45 means 55% lower odds, not probability decreasing 55%. Only relevant to W8 odds-form Bayes extension and W11 sigmoid; no requirement to relearn the logistic coefficient-fitting syllabus.

Mean $\bar x=\sum x_i/n$; sample variance $s^2=\sum_i(x_i-\bar x)^2/(n-1)$; sample covariance $cov(x,y)=\sum_i(x_i-\bar x)(y_i-\bar y)/(n-1)$. StandardScaler uses its implementation variance convention; exact denominator matters if a numerical question specifies sample vs population. PCA uses covariance convention consistently. Dot product $a\cdot b=\sum_j a_jb_j$; matrices multiply when inner dimensions match; transpose reverses axes. Derivative of $(x-a)^2$ is $2(x-a)$; chain rule $dL/dw=(dL/dz)(dz/dw)$.

## 10. Consolidated notation and conventions

Symbols are overloaded across weeks. Identify local context before calculating; don't assume the same letter has the same meaning everywhere.

| Symbol                   | Meaning and context                                                                                                                                                   |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| $A,B,C$                  | Events or class C in Bayes; A attribute in Decision Tree; A/B clusters in linkage; C regularization strength in W11 slides; C channel count in CNN; $C_t$ LSTM memory |
| $P(A\mid B)$             | Conditional probability, A given B, not B given A                                                                                                                     |
| $p_j,q_j$                | Class proportions in entropy/Gini; q predicted class probability in neural CE; q may also denote real output in regression loss                                       |
| $N,n,k,K$                | Observations or sample count; k classes, cluster count K, or kernel size K (CNN); context matters                                                                     |
| $S,S_v$                  | Node dataset/subset in trees; S stride in CNN                                                                                                                         |
| $H(S)$                   | Entropy in trees; H may also be hidden dimension or image height                                                                                                      |
| $\log_2,\ln$             | Tree entropy typically base 2; natural logarithm for CE, log-likelihood, logit; softmax uses base e                                                                   |
| $\mu_k,\mu,\sigma$       | Cluster centroid, feature mean, standard deviation; $\sigma(z)$ sigmoid in NN/LSTM                                                                                    |
| $\lambda_i,v_i$          | PCA covariance eigenvalue and eigenvector; generic regularization strength also denoted lambda, but NN slides use C                                                   |
| $X,W,b$                  | Feature/embedding matrix, weights, bias; W11 lecture uses feature rows/sample columns and $W^TX+b$; W13 attention stacks tokens as rows and $XW^Q$                    |
| $h(z),a,z$               | Activation function, activation output, preactivation in NN; $h_t$ recurrent hidden state in W13                                                                      |
| $\theta,r,\alpha$        | Parameter vector; learning rate r in lecture, alpha in standard notation; alpha can mean smoothing strength in W8                                                     |
| $L$                      | Loss (minimize); not probability; distinguish loss functions by context                                                                                               |
| $I,O,P,K,S$              | Input/output spatial sizes, padding per side, kernel size, stride; P here is padding, not probability                                                                 |
| $C_{in},C_{out}$         | Input/output channel counts; Cout = number of filters for standard conv                                                                                               |
| $r_l,j_l$                | Theoretical receptive field and effective spacing in CNN supplement, not W11 learning rate r                                                                          |
| $\gamma,\beta,\epsilon$  | BatchNorm trainable scale, shift, numerical-stability constant; beta not regression slope in this context                                                             |
| $x_t,h_t,C_t,\tilde C_t$ | Sequence input, hidden state, cell state, candidate memory                                                                                                            |
| $f_t,i_t,o_t,\odot$      | LSTM forget/input/output gates; element-wise multiplication                                                                                                           |
| $Q,K,V,d_k,W^O$          | Query, Key, Value, key-vector dimension, attention output projection; K not number of clusters or CNN kernel in this context                                          |

Other conventions: use natural e for sigmoid/Softmax; round only final result (retain more precision when comparing close choices). Matrix/tensor shape can be specified H×W×C in slides versus PyTorch N×C×H×W; don't conflate shape order and parameter count. Standard conv counts one bias per filter if included; no bias if specified. CNN floor convention assumes dilation 1, default pooling floor. For hierarchical clusters, distances symmetric, diagonal zero, ties can have multiple valid solutions. W10 PDF page number differs from printed slide labels; use PDF page index for references. Lecture approximations and mathematically corrected values are explicitly distinguished in each section.

## 11. Examination preparation reference

### 11.1 Priorities and status

| Unit | Representative numerical tasks                                            | Conceptual tasks                                                             | Status                                                              |
| ---- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| W8   | Bayes posterior, NB class score, normalized posterior, word probabilities | Prior/likelihood/evidence/posterior, conditional independence, BoW           | P beyond video titles; smoothing scope unknown                      |
| W9   | Entropy, weighted entropy, IG; Gini if taught                             | Tree structure, split logic, overfitting/pruning                             | P, missing original slide                                           |
| W10  | Euclidean distance, means, inertia, linkage, PCA variance                 | Stopping, K choice, scaling, dendrogram, ARI/silhouette, PCA vs t-SNE        | L, recommended tasks not official exam specification                |
| W11  | Neuron outputs, dense shape/parameter count, Softmax, loss, GD step       | Architecture, forward/backward, training, regularization, batches/validation | E broad categories; individual calculation details L/S              |
| W12  | Convolution, pooling, H/W/C, parameters, receptive field                  | Architectures, parameter sharing, BatchNorm, transfer                        | E explicitly size/parameters/RF and broad concepts                  |
| W13  | LSTM cell update; dot products, scaling, Softmax, weighted V              | Recurrence, gradients, gates, Seq2Seq, teacher forcing, attention/masking    | L topics, S calculations as marked; no separate confirmed blueprint |

For exam preparation, do not spend time coding the neural-network portion (explicit no coding requirement). Use coding demonstrations only for intuition. Other lecturers' coding examination policy is unknown. Theory can include numerical computation, so “theory only” does not mean no calculations.

### 11.2 Compact formula index

| Topic             | Formula                                                               |
| ----------------- | --------------------------------------------------------------------- | --- | --------------------------------- | --- | -------- |
| Bayes             | $P(A\mid B)=P(B\mid A)P(A)/P(B)$                                      |
| Total probability | $P(B)=\sum_jP(B\mid C_j)P(C_j)$                                       |
| NB                | $s_C=P(C)\prod_iP(x_i\mid C)$; posterior $s_C/\sum_j s_j$             |
| Text smoothing    | $(N\_{w,C}+1)/(N_C^{tokens}+                                          | V   | )$ (supplementary)                |
| Entropy           | $H=-\sum p_i\log_2p_i$                                                |
| Information gain  | $IG=H(parent)-\sum_v (                                                | S_v | /                                 | S   | )H(S_v)$ |
| Gini              | $1-\sum_i p_i^2$ (provisional coverage)                               |
| Euclidean         | $\sqrt{\sum_i(x_i-y_i)^2}$                                            |
| K-Means           | $\mu*k=\sum*{i\in C_k} x_i/                                           | C_k | $; $J=\sum_i\|x_i-\mu_{c(i)}\|^2$ |
| Scaling           | $z=(x-\mu)/\sigma$                                                    |
| Linkage           | single=min; complete=max; average=mean; Ward=min SSE increase         |
| PCA               | $EVR_i=\lambda_i/\sum_j\lambda_j$                                     |
| Neuron            | $z=\sum_i w_ix_i+b$, $a=h(z)$                                         |
| Activation        | sigmoid $1/(1+e^{-z})$; tanh; ReLU $\max(0,z)$                        |
| Softmax           | $q_i=e^{z_i}/\sum_j e^{z_j}$                                          |
| Cross-Entropy     | $-\sum_i y_i\ln q_i$; one-hot $-\ln q_{true}$                         |
| Half-SSE          | $\frac12\sum_j(y_j-\hat y_j)^2$                                       |
| GD                | $\theta_{new}=\theta_{old}-r\nabla L$                                 |
| L1/L2             | $L+C\sum_i                                                            | w_i | $, $L+C\sum_iw_i^2$               |
| Updates per epoch | $\lceil N/B\rceil$ if keep remainder                                  |
| CNN size          | $O=\lfloor(I+2P-K)/S\rfloor+1$                                        |
| Dense parameters  | $(N_{in}+1)N_{out}$ including bias                                    |
| Conv parameters   | $(K_hK_wC_{in}+1)C_{out}$ including bias                              |
| Separable weights | $K^2C_{in}+C_{in}C_{out}$ excluding biases, depth multiplier 1        |
| Receptive field   | $r_l=r_{l-1}+(k_l-1)j_{l-1}$, $j_l=j_{l-1}s_l$                        |
| BatchNorm         | $\hat x=(x-\mu_B)/\sqrt{\sigma_B^2+\epsilon}$; $y=\gamma\hat x+\beta$ |
| ResNet            | $y=F(x)+x$                                                            |
| RNN               | $h_t=f(W_xx_t+W_hh_{t-1}+b)$                                          |
| LSTM              | $C_t=f_t\odot C_{t-1}+i_t\odot\tilde C_t$; $h_t=o_t\odot\tanh C_t$    |
| Q/K/V             | $Q=XW^Q$, $K=XW^K$, $V=XW^V$                                          |
| Attention         | $Softmax(QK^T/\sqrt{d_k})V$                                           |
| Multi-head        | $Concat(head_1,\ldots,head_h)W^O$                                     |

### 11.3 Most important misconceptions

- Bayes: $P(B\mid A)$ ≠ $P(A\mid B)$ in general; include base rate; raw class scores are not normalized posteriors; conditional independence is given class.
- Trees: entropy low means pure; information gain high is desirable; weight branches by size; best split locally is not globally optimal tree; depth and accuracy are not monotonically linked on test data.
- Clustering: no training labels required; IDs arbitrary; centroid need not be observation; K-Means may converge locally; inertia tends downward as K grows, elbow balances complexity; single/min, complete/max, average/mean; Ward uses within-cluster variance; normalization can change distance rankings.
- PCA: orthogonal principal directions, eigenvector direction vs eigenvalue variance; combines features, not merely deletes columns; explained variance ≠ accuracy; t-SNE nonlinear, emphasis local not reliable global distances.
- Neural nets: stacked affine layers alone remain affine; ReLU negative→0; Softmax sum=1; CE lower is better (corrects slide p33); one-hot CE only true class term; backward computes gradient, optimizer updates; learning rate too large can diverge; epoch ≠ update; validation ≠ test; L1 absolute vs L2 squared; dropout train-time, not ordinary eval.
- CNN: count output channels from filters; kernel depth equals input channels for standard conv; no trainable parameters in standard pooling; floor spatial formula; biases once per output filter, not per pixel; receptive field ≠ feature map size; ResNet addition, DenseNet concatenation; depthwise independent spatial filtering + pointwise mixing; BatchNorm not same as dropout; pretraining vs fine-tuning vs in-context learning.
- Sequence: RNN passes recurrent hidden state; LSTM mitigates not guarantees no vanishing gradient; forget gate 1 retains; cell vs hidden; output gate controls exposed value; teacher forcing uses correct previous token; positional encoding supplies order; masking prevents future-output access; Q compares K, weights applied to V; divide by sqrt(key dimension), not key dimension or number of tokens; Softmax per query; heads concatenated and projected; transformer training can parallelize input positions, generation still autoregressive.

### 11.4 Self-contained mixed exercise bank (supplementary, not actual exam questions)

1. **Bayes**: P(A)=0.2, P(B|A)=0.8, P(B|not A)=0.1. Find posterior. Answer: 0.16/(0.16+0.08)=2/3=66.67%.
2. **NB**: P(C)=0.4, likelihoods 0.5 and 0.8. Raw score 0.16. If other class score is 0.04, normalized C probability 0.8.
3. **Tree**: parent 5P/5C; split into 4P/1C and 1P/4C. Entropy parent=1, child=0.721928 each, gain=0.278072. Gini parent 0.5, child 0.32 each, reduction=0.18.
4. **K-Means**: points (2,4),(6,8) → mean (4,6); each squared distance 8, total inertia 16.
5. **Linkage**: cross distances 2,8,4,6 → min 2, max 8, mean 5.
6. **PCA**: eigenvalues 12,5,3 → 60%,25%,15%; keep two for 85% variance.
7. **Neuron**: x1=2,x2=3,w1=.5,w2=−1,b=2; z=0; ReLU=0, sigmoid=.5.
8. **CE**: true class probability .25 → −ln .25=1.386294. If .8 → .223144.
9. **Gradient Descent**: L(x)=(x−4)^2, x=2,r=.25; grad=−4, updated x=3, new loss 1.
10. **Regularization**: w=(3,−2,1); L1=6, L2=14; with C=.1 add .6 or 1.4 to original loss.
11. **Batches**: N=1000,B=125,3 epochs → 8×3=24 steps. N=1001 with same B → 9 per epoch if keep last batch.
12. **CNN**: 32×32×3 input, 8 K3 S1 P1 filters with bias → 32×32×8, (27+1)×8=224 parameters. Pool K2 S2 → 16×16×8, 0 parameters. RF after conv and pool=4, jump=2.
13. **Dense**: flatten 16×16×8=2048; dense 5 outputs → 2049×5=10245 parameters.
14. **LSTM**: previous C=.5, f=.8, i=.6, candidate=.3 → C=.58; with o=.9, h≈.4704.
15. **Attention**: raw scores [8,4], dk=16 → scaled [2,1], weights [0.731059,0.268941]. Values [2,0],[0,4] → output [1.462118,1.075764].

### 11.5 Preparation strategy (student goal: A; recommendations only)

Exam date 3 December 2026. The original six-day study plan (as of 26 Nov) allocates 27 Nov W8–9, 28 Nov W10, 29 Nov W11, 30 Nov W12, 1 Dec W13, 2 Dec timed mixed mock + error review. Prioritize active recall, manual calculations, mixed practice. Approx 3 h/day with breaks; ~35 min concept review, ~60 min calculations, ~50 min mixed questions, ~35 min recall/error log. Adjust to actual competing exams. Aim for >=85% topic-specific practice and >=90% mixed practice; 45/50 is a target for a _practice_ 50-question mock only, not official final format. No evidence of an actual final mock or past paper supplied. Record errors as conceptual, formula recall, arithmetic, question misreading. Redo missed examples without notes; retain precision until final result. For multiple-choice if format confirmed, use first pass easy questions, second longer calculations, last checking signs, units, logarithm bases, dimensions, biases and remaining questions. Do not guess exam length, allowed calculator, formula sheet, or A threshold from earlier exam.

## 12. Course material and topic traceability

The following identifiers are ordinary filenames/URLs, not platform-specific attachment references. All relevant knowledge has been reproduced in preceding sections so the receiving AI need not access them. Original PDF pages were reopened in the current working environment; selected visual examples were inspected, notably the W10 hierarchical matrix. Earlier tutoring summaries supply additional examples; not every original slide illustration was independently re-rendered in this compilation.

| Source                                                                                                 | Location / content                                                                                                                                                                                                                                           | Status                                                                                              |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `syllabus_Intro2AI_69_1-174259-17851343913618.pdf`                                                     | p1: course identity, objectives, official calendar weeks 9–14, assessment                                                                                                                                                                                    | Reopened and verified                                                                               |
| W8 video 1                                                                                             | แนะนำทฤษฎีของ Bayes — https://youtu.be/Di6DAJWBvIc                                                                                                                                                                                                           | Title supplied; transcript unavailable                                                              |
| W8 video 2                                                                                             | ตัวอย่างยอดฮิตของ Bayes Theorem — https://youtu.be/sy9kn1MM9Nc                                                                                                                                                                                               | Title supplied; exact example unknown                                                               |
| W8 video 3                                                                                             | เปลี่ยนความเชื่อของคน — https://youtu.be/TTk-WZepka0                                                                                                                                                                                                         | Title supplied                                                                                      |
| W8 video 4                                                                                             | Probability of Cheating — https://youtu.be/VB-nx-MQUeY                                                                                                                                                                                                       | Title supplied; exact scenario unknown                                                              |
| W8 video 5                                                                                             | Naive Bayes Classifier — https://youtu.be/hxkoUxUk7yw                                                                                                                                                                                                        | Title supplied                                                                                      |
| W8 video 6                                                                                             | Text Classification — https://youtu.be/J-oa40Vpe2Q                                                                                                                                                                                                           | Title supplied                                                                                      |
| W8 video 7                                                                                             | Text Classification Demo (Python) — https://youtu.be/ctaajmBl-ms                                                                                                                                                                                             | Title supplied; exact code unknown                                                                  |
| W9 Decision Tree                                                                                       | Syllabus calendar week 10 and tutoring example                                                                                                                                                                                                               | Original slides/exercises not located                                                               |
| `2110574_AI_for_Engineers_UnsupervisedLearning.pdf`                                                    | pp1–10 introduction; pp11–19 K-Means algorithm and metrics; pp20–35 Iris/elbow; pp36–49 Wine/scaling; pp50–56 hierarchical/dendrogram/linkage; pp57–77 stocks/linkage; pp78–97 PCA theory/gene example; pp98–115 Wine; pp116–123 Eigenfaces; pp124–159 t-SNE | Reopened; 160 pages; different course code on title; student supplied for this course               |
| `AI4Eng_NN1_2026.pdf`                                                                                  | pp1–17 motivation/classifiers; pp18–26 neuron/layers/matrices; pp27–30 activations/Softmax; pp31–34 losses; pp35–44 GD/backprop; pp45–50 regularization; pp51–57 SGD, validation, dropout; pp58–64 PyTorch and demos                                         | Reopened; 64 pages                                                                                  |
| `AI4ENG_CNN_2026_1-171879-17945449681267.pdf`                                                          | pp2–9 convolution; pp10–23 pooling/shape/channel puzzles; p24 RF; pp25–26 BN/dropout; pp27–30 architecture/1×1; pp31–55 architectures; pp56–67 transfer; pp68–74 model choice; **p75 explicit exam guidance**                                                | Reopened; 75 pages                                                                                  |
| `Sequence_Model.pdf`                                                                                   | pp1–9 examples/RNN; pp10–12 gradients; pp13–24 LSTM; pp25–29 Seq2Seq/teacher forcing; pp30–35 transformer; pp36–43 attention calculations; pp44–49 heads; pp50–51 decoding; p52 end                                                                          | Reopened; 52 pages                                                                                  |
| `midterm review-deck (1).pdf`, `midterm review-interactive (2).html` and previous midterm explanations | Earlier scope, evaluation metrics, linear/logistic weighted equations, optimization prerequisites                                                                                                                                                            | Available prior discussion; not used as proof of final scope; excluded from primary final treatment |
| T. Mitchell, _Machine Learning_, 1997                                                                  | Syllabus reference                                                                                                                                                                                                                                           | No chapter list or assigned excerpts verified                                                       |

Additional lecture demonstration links verified in text or earlier discussion: W10 Iris K-Means `https://colab.research.google.com/drive/1sbCaL2kZbBxh5Tm93uxd9Lebl_ELLhzg`; Wine K-Means `https://colab.research.google.com/drive/18ZJpaNipWbSfjVAUfFqM0xJmFpEcGfhZ`; PCA Wine `https://colab.research.google.com/drive/1rfjsRTTw5tT5qhfFpjBRfEqTR2WmcyRJ`; t-SNE visualization resource cited by lecture `https://distill.pub/2016/misread-tsne/`. W11 links appear in §6.6. These links are references only; notebook contents were not independently inspected in this compilation. No actual graded final assignments, solutions or past final papers were available. Code examples and numerical exercises not attributed to a lecture are tutor-generated and should never be represented as official assignments.

## 13. Uncertainties, corrections and limitations

1. Full final-exam scope, number/type of questions, duration, calculator/notes policy, grading cutoff, cumulative coverage and per-topic weights are not confirmed. CNN p75 covers only neural-network portion, not all lecturers or necessarily every Sequence Model detail.
2. W8 video transcripts and original examples could not be verified. W9 detailed slide deck is missing. Treat standard Naive Bayes and tree explanations as provisional learning reference rather than confirmed lecturer scope. In particular verify Gaussian NB, smoothing, specific tree algorithms, Gain Ratio, Gini and pruning depth if exam guidance arrives.
3. Original syllabus calendar numbering differs by one from the student's teaching-week labels. Preserve both; do not misidentify W8 as midterm when student says W8 Naive Bayes.
4. W10 material is from 2110574 AI for Engineers, used as supplied for 2100201. Avoid assuming every demonstration is assessed. Exact printed page numbers can differ from PDF page positions.
5. Mathematical/terminological corrections: W10 p15 uses squared distances rather than Euclidean roots; PCA p94 conflates projected sum of squares/eigenvalue unless normalization specified; W11 p33 CE wording inverted; p34 SSE/MSE naming inconsistent; p49 rounded numerical values differ from exact optimization; p54 training loss not guaranteed monotonically decreasing; W12 p25 normalization does not ensure Gaussian distribution. Details are retained beside each relevant formula. Some slide phrasing (e.g., all NN=deep learning, dropout replacement) is simplified, not a universal rule.
6. General CNN output and receptive-field recurrences, derivative identities, exact LSTM/RNN parameter equations, odds form, Ward formula, silhouette formula, numerical extensions, and programming details are supplementary where not explicitly derived in original lectures. They are included to support calculation and interpretation of the identified lecture topics, not to expand examination scope. Historical architecture names briefly shown in lecture are recognition-level unless instructor clarifies.
7. The accessible conversation history includes detailed recent tutoring answers and earlier summarized midterm material, not every historical message in full. The four later PDFs and current syllabus were reopened and text-extracted; selected figures and prior transcriptions were checked. Some earlier attachments, original video contents, and exercises could not be independently inspected. No claim of exhaustive access to all past course files or official answers is made.

## 14. Final verification checklist and guidance for the receiving AI

- All six identifiable post-midterm teaching units are represented with their mechanisms, definitions, calculations, worked problems and source mapping.
- Primary midterm-only units are omitted; necessary prerequisites isolated in Section 9.
- Confirmed examination guidance (E) is separated from lecture evidence (L), provisional (P) and supplementary (S) material. Overall final scope remains provisional.
- Course-specific matrix orientation, notation, exam terminology, slide discrepancies and page-number conventions are preserved or explicitly clarified.
- Exercises are identified as lecturer examples only where original lecture attribution is available; otherwise illustrative. No official final questions or assignments invented.
- Self-contained formulas, source-independent text, ASCII architectures, and examples are included. No dependency on chat history, platform memory, or attachment tokens.
- Numerical examples were checked for internal consistency; the source diagram of hierarchical clustering p53 was checked against the reproduced matrix.
- Limitations are explicitly stated; the receiving AI should update the evidence labels and scope if new official exam instructions are provided, rather than treating the provisional scope as certainty.

Suggested tutoring protocol: explain the core idea simply, then notation and why each formula works; walk through one complete manual problem; ask the learner to solve a new example without notes; review errors by type. Emphasize theory and calculations for the explicitly confirmed neural-network exam portion. For an A-grade preparation workflow, focus on accurate problem-solving rather than memorizing disconnected equations. Use engineering analogies as illustrations and never treat synthetic examples as empirical environmental standards.

**End of knowledge base.**
