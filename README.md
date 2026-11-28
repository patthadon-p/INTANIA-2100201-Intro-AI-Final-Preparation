# 2100201 Introduction to Artificial Intelligence · Final exam study project

This workspace turns six lectures from Chulalongkorn University’s introductory AI course into a study resource and a specification for an interactive HTML deck. It helps students prepare for the final exam and teach the same ideas to engineering friends, especially students in Environmental and Sustainability Engineering. The materials assume basic algebra and introduce machine-learning terms as they come up.

**Current status:** The six weekly knowledge pools, the six slide storyboards, the shared deck design, and the source audit are complete. The slide package is ready for review. The HTML deck is at the specification stage.

## What the project aims to teach

- Explain each method in everyday language and connect it to an engineering task.
- Work through a small example by hand, trace the input to the result, and explain what the result means.
- Practice concise Python where it helps. Use hand calculations and conceptual questions for the lecturer’s dense-network and CNN exam portion.
- Make key mechanisms visible through diagrams and controls, such as sorting water samples with a decision tree, moving clustering centers, and following a filter across a canal image.
- Support independent study with short explanations, bilingual knowledge checks, and direct links from each question to the relevant lesson.

Environmental readings, alert rules, thresholds, and model outputs used in the teaching examples are synthetic. They illustrate the algorithms and carry no regulatory or field-validation claims.

## Exam setup

The [course syllabus](Course%20Syllabus.pdf) lists this as a three-credit undergraduate engineering elective in Semester 1 of academic year 2569 (2026). It schedules the midterm in calendar Week 8 and the final in calendar Week 15. The project labels Naive Bayes as **teaching Week 8**, so teaching Weeks 8–13 correspond to **syllabus Weeks 9–14**. Use the teaching-week numbers when referring to the folders or slide storyboards.

| Assessment component | Course grade |
| --- | ---: |
| Attendance | 15% |
| In-class work | 15% |
| Homework | 20% |
| Midterm | 25% |
| Final | 25% |

| Evidence | What to use for preparation |
| --- | --- |
| **Scheduled final** | The syllabus specifies calendar Week 15. The [combined recap](2100201_Final_Exam_Knowledge_Base.md) records **3 December 2026** as a student-reported date. The syllabus does not list a calendar date or time. |
| **Lecturer-confirmed portion** | The [Week 12 exam slide, PDF page 75](week-12-cnn/lecture-slide.pdf#page=75) and [transcript, lines 624–630](week-12-cnn/video_transcript.txt) specify concepts and calculations with no coding questions for that lecturer’s dense-network and CNN portion. Review architectures, loss, training, regularization, input and output sizes, parameter counts, and receptive fields. |
| **Project study scope** | The six post-midterm topics below are the working review scope. Short Python exercises are useful practice in Weeks 8, 9, 10, and 13. The available sources do not confirm coding questions in those weeks. |
| **Open exam details** | The overall question count, duration, allowed aids, format, and topic weights are unconfirmed in this workspace. Check current course announcements for these details. |

## Weekly materials

| Teaching week | Syllabus week | Topic and study focus | Materials |
| --- | ---: | --- | --- |
| 8 | 9 | **Naive Bayes.** Read a conditional probability, update a prior, compare class scores, and encode text. | [Knowledge pool](week-08-naive-bayes/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-08.md) |
| 9 | 10 | **Decision trees.** Trace a prediction, compare splits using entropy and information gain, and recognize overfitting. | [Knowledge pool](week-09-decision-tree/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-09.md) |
| 10 | 11 | **Unsupervised learning.** Step through K-Means, read a dendrogram, and interpret PCA and t-SNE views. | [Knowledge pool](week-10-unsupervised-learning-and-clustering/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-10.md) |
| 11 | 12 | **Dense neural networks.** Compute a forward pass, count parameters, and explain loss, training, and validation. | [Knowledge pool](week-11-neural-networks/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-11.md) |
| 12 | 13 | **Convolutional neural networks.** Trace filters and pooling, then calculate output dimensions, weights, and receptive fields. | [Knowledge pool](week-12-cnn/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-12.md) |
| 13 | 14 | **Sequence models.** Trace recurrent state, explain LSTM gates and teacher forcing, and work through attention. | [Knowledge pool](week-13-sequence-model/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-13.md) |

**For study**, open the week’s knowledge pool. Follow the worked example, attempt the practice prompts before opening the answers, and use the source locators when a detail matters. The pools contain **22 practice prompts**, **four short Python exercises**, and **47 teaching activity ideas**. The slide storyboards develop those ideas into the planned deck.

**For slide planning**, start with the [shared HTML slide specification](docs/html-slide-spec/README.md). It defines the visual system, navigation, interaction behavior, bilingual checks, and acceptance criteria. Each weekly storyboard identifies what is visible first, what the learner can do, what is revealed, and which source supports the lesson.

## Planned deck

- **Six chapters.** Each has one title slide, **12 teaching slides**, one conclusion, and **seven conceptual check cards**. Across the deck that is **72 teaching slides and 42 bilingual checks**. A check can link back to its teaching slide and restore the learner’s place on return.
- **Visual approach.** Use **TH SarabunPSK**, English teaching copy, a consistent academic layout, and one main figure per slide. Put calculations beside diagrams as they become relevant. Use compact explanations so students can follow the material without a lecturer.
- **Bilingual checks.** Every question opens in English. A visible language switch toggles the prompt and explanation between English and Thai. Switching preserves the question, answer reveal, and review state.
- **Flexible navigation.** Provide an outline, Previous and Next controls, direct links, keyboard navigation, source access, and a resume option. Each chapter ends with a recap and routes into its checks or back to its lessons.
- **Interaction and access.** Use small, reproducible examples with labelled states, a reset control, and a text or data equivalent. Ensure keyboard use and narrow-screen layouts are part of the implementation checks.

## Sources and evidence

Use each week’s **video transcript** as the main reference for lecture coverage and emphasis. Use the **lecture PDF** where available to confirm figures, wording, and notation. Weeks 8 and 9 have local transcripts and no local lecture PDF. The [combined recap](2100201_Final_Exam_Knowledge_Base.md) is an AI-assisted study summary supplied by a friend. It helps cross-check the topics but predates some material now in the workspace. Its tutor examples and instructions describe the earlier compilation.

The [source audit](docs/html-slide-spec/source-audit.md) records where the sources agree, where the plan corrects wording, and where a teaching example adds something new. Storyboard citations use **T** for transcript line numbers, **P** for physical PDF pages, **K** for recap sections, and **S** for supplemental material. Lecture coverage, exam requirements, and study priorities are separate claims.

## Workspace structure

~~~text
final/
├── README.md
├── Course Syllabus.pdf
├── 2100201_Final_Exam_Knowledge_Base.md
├── week-08-naive-bayes/
│   ├── video_transcript.txt
│   └── knowledge-pool.md
├── week-09-decision-tree/
│   ├── video_transcript.txt
│   └── knowledge-pool.md
├── week-10-unsupervised-learning-and-clustering/
│   ├── video_transcript.txt
│   ├── lecture-slide.pdf
│   └── knowledge-pool.md
├── week-11-neural-networks/
│   ├── video_transcript.txt
│   ├── lecture-slide.pdf
│   └── knowledge-pool.md
├── week-12-cnn/
│   ├── video_transcript.txt
│   ├── lecture-slide.pdf
│   └── knowledge-pool.md
├── week-13-sequence-model/
│   ├── video_transcript.txt
│   ├── lecture-slide.pdf
│   └── knowledge-pool.md
└── docs/
    ├── html-slide-spec/
    │   ├── README.md
    │   ├── source-audit.md
    │   ├── week-08.md
    │   ├── week-09.md
    │   ├── week-10.md
    │   ├── week-11.md
    │   ├── week-12.md
    │   └── week-13.md
    └── superpowers/
        ├── plans/
        │   └── 2026-11-28-lecture-knowledge-pools.md
        └── specs/
            └── 2026-11-28-lecture-knowledge-pools-design.md
~~~

The files under `docs/superpowers/` record the [knowledge-pool design](docs/superpowers/specs/2026-11-28-lecture-knowledge-pools-design.md) and [completed authoring plan](docs/superpowers/plans/2026-11-28-lecture-knowledge-pools.md). The slide package under `docs/html-slide-spec/` is the reference for a future HTML build.

## Before building

1. **Review the Week 9 storyboard with a friend.** Ask them to follow the split-sorting example and explain why one split removes more uncertainty. Use any points of confusion to refine the copy and diagram.
2. **Choose how to share the pilot.** Decide whether learners need a browser link, an offline copy, or both. Confirm how to include and test the TH SarabunPSK font for the chosen delivery method.
3. **Use Week 9 as the first HTML pilot once implementation is approved.** Verify that a friend can open a direct link, use the split diagram, switch a question to Thai, and return from a review link without losing their place. Test the same layout with Week 12’s denser diagrams before rolling it out to every chapter.
