# Lecture Knowledge Pools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build six weekly knowledge pools for practical final exam review and for teaching the same concepts to friends through future interactive slides.

**Architecture:** Put one Markdown pool beside each lecture’s source files. Give all six the same section structure, source conventions, and activity IDs. Use Week 9 first to check that a single pool works for both study and teaching before applying the structure to the other weeks.

**Tech Stack:** UTF-8 Markdown, local Python for snippet checks, and the bundled `pypdf`/`pypdfium2` runtime for extracting text or inspecting slide pages.

**Spec:** [Lecture Knowledge Pools Design](../specs/2026-11-28-lecture-knowledge-pools-design.md)

## Global Constraints

- Create one `knowledge-pool.md` in each of the six Week 8–13 lecture folders.
- Use `video_transcript.txt` as the primary source for coverage and emphasis. Use `lecture-slide.pdf` where present to confirm notation, figures, calculations, and wording.
- Record missing lecture slides for Weeks 8 and 9. Record material source disagreements, unclear captions, and slide-only content with their provenance.
- Write the main explanations in plain English for friends new to computer science or engineering. Keep standard English technical terms and original Thai source titles where present.
- Prioritize short practical exercises, concise theory, and small Python tasks where useful. Treat likely coding coverage as a study assumption unless the course material confirms it.
- Treat the Week 12 exam guidance as applying to the lecturer’s neural network and CNN portion. Use concepts and hand calculations as the exam practice for those topics. Mark any code as an optional teaching aid.
- Keep the existing course-wide knowledge base and original source files intact. Review the pools before any interactive slide work begins.

## Review Focus

- **Exam scope (Tasks 1–6):** The Week 12 guidance applies to that lecturer’s portion. Label other exam priorities as study choices unless a direct course source confirms them.
- **Transcript-only weeks (Tasks 1–2):** Both Markdown files explain that no local slide deck was provided and substantiate each core topic from the transcript.
- **Unclear captions or incomplete PDF extraction (Tasks 3–6):** Check potentially ambiguous technical details against a specific slide or surrounding context. Retain an uncertainty note if the evidence remains unclear.
- **Short code tasks (Tasks 1–3 and 6):** Each solution runs from the stated input and returns the stated output. Give tie or shape rules when the result depends on them.
- **New learners and slide reuse (Tasks 1–7):** Every week has a concrete starting scenario and one activity that can be reconstructed from what to show, ask, reveal, and explain.

---

## File map and shared checks

| Output | Responsibility |
| --- | --- |
| `week-08-naive-bayes/knowledge-pool.md` | Probability updates and practical Naive Bayes classification. |
| `week-09-decision-tree/knowledge-pool.md` | Tree prediction, split selection, and model complexity. |
| `week-10-unsupervised-learning-and-clustering/knowledge-pool.md` | Clustering, dimensionality reduction, and interpretation. |
| `week-11-neural-networks/knowledge-pool.md` | Dense network calculations and the training workflow. |
| `week-12-cnn/knowledge-pool.md` | Spatial filters, shapes, parameters, and receptive fields. |
| `week-13-sequence-model/knowledge-pool.md` | Recurrence, sequence mapping, and attention. |

Each file consumes its matching transcript and available deck and produces the seven headings, source locators, practice and answer IDs, and activity fields specified in the design. Use original line numbers in UTF-8 source files. Use `pypdf.PdfReader` to extract page text and `pypdfium2` to inspect a page visually when text extraction obscures a diagram or formula. The course-wide knowledge base may point to leads for verification, but week-level claims should link to the lecture files. Keep temporary source extracts and snippet checks outside the deliverable folders. This workspace has no Git repository, so verification is done on the files directly.

### Task 1 — Week 9 decision tree pilot

**Files:** Create `week-09-decision-tree/knowledge-pool.md`.

- [x] Map the seven transcript sections, including entropy at lines 330–520, information gain at 521–1027, gain ratio at 1028–1105, Gini and pruning at 1106–1230, and the Python demo from 1231. Record the missing slide deck.
- [x] Draft the shared layout around a concrete decision, an entropy and split example, a short Python prediction trace, and a choose-the-split activity. Place gain ratio, Gini, and pruning at the depth the lecture supports. Give any scikit-learn example its input and required library.
- [x] Verify the pilot against all seven sections in the design. For the balanced four-record example, a pure-child split earns 1 bit and an evenly mixed-child split earns 0 bits. Run the provided Python solution and verify its predicted label.

### Task 2 — Week 8 Naive Bayes

**Files:** Create `week-08-naive-bayes/knowledge-pool.md`.

- [x] Map the introductory Bayes examples, classifier at lines 497–722, and text classification from line 723. Record the missing slide deck. Check classifier variants and smoothing against the text sections before marking them as lecture material.
- [x] Draft a prior-to-posterior example and a compare-the-class-scores Python task. Explain conditional independence in the classifier and show how a zero count affects an unsmoothed score if it is relevant to the example. Label any added smoothing explanation with its source status.
- [x] Verify that with equal priors of `0.5` and feature likelihoods of `0.5` and `0.25`, the scores are `0.25` and `0.125`. The first class wins. If the example reports posteriors, confirm that they sum to one. Run the Python solution against the same input.

### Task 3 — Week 10 unsupervised learning and clustering

**Files:** Create `week-10-unsupervised-learning-and-clustering/knowledge-pool.md`.

- [x] Use the four transcript segments beginning at lines 1, 825, 1270, and 1732 for K-Means, agglomerative clustering, PCA, and t-SNE. Check the matching slide pages for definitions, diagrams, and example settings.
- [x] Draft one core topic block per technique. Use a one-iteration K-Means Python task, a short hierarchical merge question, and a comparison of what PCA and t-SNE can show. Define distance and centroid in the learner’s terms.
- [x] Run the example with points `[0, 2, 8, 10]` and initial centers `[0, 8]`. The groups are `[0, 2]` and `[8, 10]`, and the new centers are `[1, 9]`. Verify that the projection question distinguishes PCA’s variance objective from t-SNE’s emphasis on local neighborhoods.

### Task 4 — Week 11 neural networks

**Files:** Create `week-11-neural-networks/knowledge-pool.md`.

- [x] Map the dense model, activations, loss, training, and regularization from the transcript and check the matching slide notation. Pin the exam practice guidance to Week 12 slide page 75 and the Week 11 parameter-count discussion around transcript lines 797–803.
- [x] Draft a tiny forward pass and a separate hand calculation for a dense layer. Explain what the loss measures and how training uses it. Use input, weight, bias, activation, and output consistently across the example.
- [x] Verify that a fully connected `3 → 2` layer with bias has six weights and two biases. Recalculate the forward pass independently. Check that any code is marked as optional teaching material and that every exam claim stays within its source scope.

### Task 5 — Week 12 CNN

**Files:** Create `week-12-cnn/knowledge-pool.md`.

- [x] Map convolution, padding, stride, pooling, output shape, parameter sharing, and receptive field from the transcript. Use the PDF to verify dimensions and diagrams. Anchor the exam note to PDF page 75 and transcript lines 624–630.
- [x] Draft a sliding-filter activity and hand calculations for output size, parameter count, and receptive field. State the number of input channels and filters, stride, padding, and whether filters have a bias.
- [x] Verify that a `5 × 5 × 1` input with two `3 × 3` filters, stride 2, padding 1, and one bias per filter yields `3 × 3 × 2` and 20 trainable parameters. Check that two successive `3 × 3` convolutions with stride 1 and no dilation give a `5 × 5` theoretical receptive field. Apply the same exam-scope check as Week 11.

### Task 6 — Week 13 sequence models

**Files:** Create `week-13-sequence-model/knowledge-pool.md`.

- [x] Map RNNs, LSTMs, sequence-to-sequence, and Transformer attention from the transcript. Check details on teacher forcing and query, key, and value against both available sources before assigning depth and provenance.
- [x] Draft a small recurrent-state trace and an activity that asks which earlier item to attend to. Make the trace a short predict-the-output Python task and mark the simplified recurrence as supplemental.
- [x] Run the recurrence `h = 2*h + x` from `h = 0` on `[1, 2, 3]`. Verify the successive states `[1, 4, 11]`. Check that the attention activity distinguishes what a query looks for, what a key matches, and what a value contributes.

### Task 7 — Review the six pools together

**Files:** Audit the six outputs in the file map.

- [x] Inventory the outputs with `rg --files -g knowledge-pool.md`. Expect one file in each of the six listed week folders.
- [x] Read all six against the design. Verify the seven headings, two to four prompts, answer IDs, activity fields, and source status. Confirm that week IDs are unique, source line and page numbers exist, and exercise answers follow from the visible inputs.
- [x] Recheck every snippet against its expected output and confirm that any dependency is declared. Provide a one-line topic summary and a link for each pool so the user can review the full set before slide work.
