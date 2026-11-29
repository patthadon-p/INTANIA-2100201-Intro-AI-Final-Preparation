# Lecture Knowledge Pools Design

**Status:** Implemented on 28 November 2026 through the [authoring plan](../plans/2026-11-28-lecture-knowledge-pools.md); all six pools are complete. Later exam information replaces the coding assumption below: the final has no coding questions in any week, so the pools' Python is optional practice ([README, Exam setup](../../../README.md#exam-setup)).

The six weekly pools will support final exam practice and give the user material for future interactive lessons with friends who have no computer science or engineering background. Each week will have one `knowledge-pool.md` next to its source files. Teach each idea in plain English, then show how to work with it. Keep the original English technical terms and Thai source titles for lookup.

## Approaches considered

| Approach | Benefit | Tradeoff |
| --- | --- | --- |
| One structured Markdown pool per week (proposed) | Easy to study in order, check against the sources, and turn individual activities into slides. | A few shared concepts need cross-references between weeks. |
| Extend the existing consolidated knowledge base | Offers one searchable exam reference. | Makes individual lectures and their source trails harder to reuse independently. |
| Store each topic as a separate structured record | Offers a predictable import format. | Adds format overhead before the slide platform and interaction model are known. |

## Requirements

- Create one `knowledge-pool.md` in each of the six Week 8–13 lecture folders.
- Use `video_transcript.txt` as the primary source for coverage and emphasis. Use `lecture-slide.pdf` where present to confirm notation, figures, calculations, and wording.
- Record missing lecture slides for Weeks 8 and 9. Record material source disagreements, unclear captions, and slide-only content with their provenance.
- Write the main explanations in plain English for friends new to computer science or engineering. Keep standard English technical terms and original Thai source titles where present.
- Prioritize short practical exercises, concise theory, and small Python tasks where useful. Treat likely coding coverage as a study assumption unless the course material confirms it.
- Treat the Week 12 exam guidance as applying to the lecturer’s neural network and CNN portion. Use concepts and hand calculations as the exam practice for those topics. Mark any code as an optional teaching aid.
- Keep the existing course-wide knowledge base and original source files intact. Review the pools before any interactive slide work begins.

## Proposed structure

| Section | What the learner or slide author gets |
| --- | --- |
| Source and exam notes | Sources used and any gaps. Exam guidance is marked **Lecturer-stated**, **Study priority**, or **Enrichment**. Mark the basis of specific claims as transcript, slides, or supplemental. |
| Start here | Three to five learning goals, a concrete scenario, and any prerequisite explained in a sentence. |
| Core topics | A plain-language explanation before terminology or formulas. Add a formula, diagram description, or teaching example where it helps the learner do something. Mark deeper material **Optional**. |
| Worked example | At least one small example with inputs, steps, and a checkable result. Include the minimum theory needed to follow it. |
| Practice | Two to four short prompts. Include a predict, trace, complete, or debug Python task where useful. Use a hand calculation for dense networks and CNNs. Include at least one common mistake and a way to catch it. |
| Slide activity | One activity with a stable ID, what the audience sees, what they do, the answer to reveal, and feedback for a plausible wrong choice. Keep the activity independent of any slide platform. |
| Answer key | Answers and short explanations at the end. Tasks and activities link to answers by stable ID. Any Python snippet includes inputs and expected output. |

Use `w09-information-gain` style IDs for topics and append `-practice-1` or `-activity-1` as needed. Cite the transcript by filename and 1-based line range and the slide deck by filename and 1-based PDF page number. Put references beside the relevant content. Keep every section in Markdown and group extra depth inside its topic. When a caption clearly mishears a standard term, use the correct term. When it changes a formula, example, number, or exam claim in a material way, resolve it from the slides or nearby context and disclose the issue. Label a new teaching example or correction **Supplemental** and state whether the original wording is unresolved.

## Example of the activity format

| Field | Illustrative Week 9 entry |
| --- | --- |
| ID | `w09-information-gain-activity-1` |
| Show | Four files, two urgent and two routine. Split A groups them perfectly. Split B leaves one of each in both groups. |
| Ask | Which split would you use at the root of a decision tree? |
| Reveal | Split A. It gives pure groups, so the information gain is 1 bit. Split B leaves the original uncertainty and gains 0 bits. |
| Feedback | Both splits create two equally sized groups. The improvement comes from how mixed each group is. |

This sample uses an invented scenario. Its lecture anchor is the Week 9 transcript section on information gain and tree construction at lines 521–1027.

## Topic starting points

| Week | Coverage to confirm during extraction | Teaching and practice direction |
| --- | --- | --- |
| 8 | Bayes, conditional independence, and text classification. | Compare class scores for a small message, with short Python practice. |
| 9 | Tree decisions, entropy, information gain, gain ratio, Gini impurity, pruning, and the Python demo. | Pick a split and trace a prediction. |
| 10 | K-Means, agglomerative clustering, PCA, and t-SNE. | Move centroids, interpret a merge, and compare what two projections are useful for. |
| 11 | Dense networks, forward pass, activations, loss, training, and regularization. | Calculate a layer output and count weights and biases by hand. |
| 12 | Convolution, stride, padding, pooling, shape, parameters, receptive field, and architecture concepts that explain them. | Trace a filter movement and calculate shape, parameter count, or receptive field by hand. |
| 13 | RNNs, LSTMs, sequence-to-sequence, and Transformer attention. | Trace a short recurrence and explain what attention is selecting. |
