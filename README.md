# 2100201 Introduction to Artificial Intelligence · Final exam study project

This workspace turns six lectures from Chulalongkorn University’s introductory AI course into a study resource and an interactive HTML deck. It helps students prepare for the final exam and teach the same ideas to engineering friends, especially students in Environmental and Sustainability Engineering. The materials assume basic algebra and introduce machine-learning terms as they come up.

**Current status:** The six weekly knowledge pools, the six slide storyboards, the shared deck design, and the source audit are complete. All six chapters are built as interactive HTML in `deck/`. Week 9 also has the phone layout; Weeks 8 and 10–13 are desktop-only for now. Two 50-question mock exams are built with placeholder questions; their real questions come next.

## What the project aims to teach

- Explain each method in everyday language and connect it to an engineering task.
- Work through a small example by hand, trace the input to the result, and explain what the result means.
- Practice with conceptual questions and hand calculations, which match the exam format. Treat Python as optional reading practice at the level of basic syntax.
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
| **Format** | Student-reported: **50 four-choice questions in 2 hours**, written primarily in **Thai**. That is about 2.4 minutes per question. |
| **Weeks 11–12 portion** | The lecturer of Weeks 11 and 12 says their part has **20 questions** on basic neural networks and their computations. The lecturer adds that they do not know the other lecturers’ parts ([transcript, lines 624–626](week-12-cnn/video_transcript.txt)). The [Week 12 exam slide, PDF page 75](week-12-cnn/lecture-slide.pdf#page=75) and transcript lines 627–630 specify theory and calculations only. Review architectures, loss, training, regularization, input and output sizes, parameter counts, and receptive fields. |
| **Coding** | Student-reported: the whole final has **no coding questions**. At most, a question may assume basic Python reading, such as if-else, loops, arithmetic, and simple function definitions, and even that is unlikely. The Python exercises in the knowledge pools are optional practice. |
| **Project study scope** | The six post-midterm topics below are the working review scope. The other **30 questions** come from the other lecturers’ parts (Weeks 8, 9, 10, and 13). How they divide among those weeks is unknown. |
| **Open exam details** | Allowed aids, the exact start time, and the topic split of the 30 questions outside Weeks 11–12 are unconfirmed in this workspace. Check current course announcements for these details. |

## Weekly materials

| Teaching week | Syllabus week | Topic and study focus | Materials |
| --- | ---: | --- | --- |
| 8 | 9 | **Naive Bayes.** Read a conditional probability, update a prior, compare class scores, and encode text. | [Knowledge pool](week-08-naive-bayes/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-08.md) |
| 9 | 10 | **Decision trees.** Trace a prediction, compare splits using entropy and information gain, and recognize overfitting. | [Knowledge pool](week-09-decision-tree/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-09.md) |
| 10 | 11 | **Unsupervised learning.** Step through K-Means, read a dendrogram, and interpret PCA and t-SNE views. | [Knowledge pool](week-10-unsupervised-learning-and-clustering/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-10.md) |
| 11 | 12 | **Dense neural networks.** Compute a forward pass, count parameters, and explain loss, training, and validation. | [Knowledge pool](week-11-neural-networks/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-11.md) |
| 12 | 13 | **Convolutional neural networks.** Trace filters and pooling, then calculate output dimensions, weights, and receptive fields. | [Knowledge pool](week-12-cnn/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-12.md) |
| 13 | 14 | **Sequence models.** Trace recurrent state, explain LSTM gates and teacher forcing, and work through attention. | [Knowledge pool](week-13-sequence-model/knowledge-pool.md) · [Slide storyboard](docs/html-slide-spec/week-13.md) |

**For study**, open the week’s knowledge pool. Follow the worked example, attempt the practice prompts before opening the answers, and use the source locators when a detail matters. The pools contain **22 practice prompts**, **four short Python exercises**, and **47 teaching activity ideas**. The slide storyboards develop those ideas into the deck’s lessons and checks.

**For changing the deck**, start with the [shared HTML slide specification](docs/html-slide-spec/README.md). It defines navigation, interaction behavior, bilingual checks, and acceptance criteria. The approved [Draft C design](docs/ux-ui/selected-design.md) sets the lessons’ layout, type, and colors, and the [Draft B study route](docs/ux-ui/outline-practice-redesign.md) sets the outline, problem set, and results. Each weekly storyboard identifies what is visible first, what the learner can do, what is revealed, and which source supports the lesson. The build reads each week’s checks and term list directly from its storyboard.

## The deck

- **Six chapters.** Each has one title slide, one conclusion, and **seven conceptual check cards**. Week 9 has **19 teaching slides**, Week 10 has **15**, and the other weeks each have **12**, for **82 teaching slides and 42 bilingual checks** overall. A check can link back to its teaching slide and restore the learner’s place on return.
- **Visual approach.** Each lesson is a worked example: a short premise, the inputs beside one main figure, a full-width band with the substituted equation or trace, the lesson’s controls, and a one-line takeaway. **Notes** holds the full explanation and a text version of the figure. Teaching copy is in English and set in **TH SarabunPSK**, so students can follow the material without a lecturer.
- **Bilingual four-choice checks.** Every check is a four-choice question that opens in Thai, matching the exam. The problem set shows one question at a time with answered progress and a seven-question map. A study companion beside the question (below it on phones) offers the related lesson before checking and the feedback and reasoning after. A visible language switch toggles the question and its companion between Thai and English, keeping the selected choice and result. The first checked answer is the one that counts. Results group the questions into missed first try, unanswered, and correct first try, and offer review sessions for the missed, unanswered, and marked questions. Each week also has an English–Thai term list.
- **Flexible navigation.** The full outline shows the six weeks in a rail and each week as Learn → Recap → Practice; a quick outline opens from any lesson or question. Previous and Next controls, direct links, keyboard navigation, source access, and a resume option remain. Each chapter ends with a recap and routes into its checks or back to its lessons.
- **Interaction and access.** Small, reproducible examples have labelled states, a reset control, and a text equivalent. Every week works with the keyboard. Only Week 9's lessons have a phone and portrait layout so far; the other weeks' lessons get theirs in the polish phase. The outline, problem set, and results are shared pages that reflow on phones in every week.
- **One-file delivery.** Each week builds to its own HTML file, and `deck.html` combines all six into one self-contained file. The per-week files stay in the directory.
- **Mock exams.** Two 50-question mock exams rehearse the paper: Thai first with an English toggle, 20 questions from Weeks 11–12 and 30 from Weeks 8, 9, 10 and 13 (the build enforces the split), and no feedback until you submit. A timed attempt counts down from 2:00:00, stops while the page is closed and never submits by itself; an untimed attempt counts up. Results show the score by part and by week, with reviews of wrong, unanswered and flagged questions that link to their lessons. Each mock builds to `mock-01.html` or `mock-02.html` and is also in `deck.html`. **The questions are placeholders for now** ([mock-01.md](docs/html-slide-spec/mock-01.md), [mock-02.md](docs/html-slide-spec/mock-02.md); [design](docs/superpowers/specs/2026-11-30-mock-exams-design.md)).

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
├── deck/
│   ├── build.py
│   ├── package.json     (test scripts; playwright-core for the browser tests)
│   ├── src/
│   │   ├── template.html
│   │   ├── course.json
│   │   ├── shell/       (core.js, shell.js, checks.js, mock.js, figures.js, shell.css)
│   │   └── weeks/       (week-08/ … week-13/: slides.html, widgets.js;
│   │                     data.json fixtures in week-09/ and week-10/)
│   ├── tools/           (authoring-only generator for Week 10's data.json)
│   ├── tests/
│   └── dist/            (build output, not committed)
└── docs/
    ├── html-slide-spec/
    │   ├── README.md
    │   ├── source-audit.md
    │   ├── week-08.md
    │   ├── week-09.md
    │   ├── week-10.md
    │   ├── week-11.md
    │   ├── week-12.md
    │   ├── week-13.md
    │   ├── mock-01.md     (mock exam 1 questions; placeholders for now)
    │   └── mock-02.md     (mock exam 2 questions; placeholders for now)
    ├── superpowers/
    │   ├── plans/
    │   │   ├── 2026-11-28-lecture-knowledge-pools.md
    │   │   ├── 2026-11-28-week-09-html-pilot.md
    │   │   ├── 2026-11-28-draft-c-slide-redesign.md
    │   │   ├── 2026-11-29-week-09-decision-tree-expansion.md
    │   │   ├── 2026-11-29-week-10-visual-redesign.md
    │   │   ├── 2026-11-29-week-13-html-deck.md
    │   │   └── 2026-11-30-mock-exams.md
    │   └── specs/
    │       ├── 2026-11-28-lecture-knowledge-pools-design.md
    │       └── 2026-11-30-mock-exams-design.md
    └── ux-ui/
        ├── selected-design.md          (approved Draft C design)
        ├── lecture-slide-redesign.md   (brief behind the four drafts)
        ├── current-design.md           (historical first pilot)
        ├── screens/                    (screenshots of the first pilot)
        ├── drafts/                     (design options A–D and previews)
        ├── implemented-c/              (screenshots of Week 9 in Draft C)
        ├── outline-practice-redesign.md  (approved Draft B study route)
        ├── outline-practice-drafts/    (study-route options A–D and previews)
        └── implemented-b/              (screenshots of the study route)
~~~

The files under `docs/superpowers/` record the [knowledge-pool design](docs/superpowers/specs/2026-11-28-lecture-knowledge-pools-design.md) and [completed authoring plan](docs/superpowers/plans/2026-11-28-lecture-knowledge-pools.md). The [Week 9 pilot plan](docs/superpowers/plans/2026-11-28-week-09-html-pilot.md) records how the build, shell, and first chapter were made, the [Draft C plan](docs/superpowers/plans/2026-11-28-draft-c-slide-redesign.md) records the redesign, and the [Week 13 plan](docs/superpowers/plans/2026-11-29-week-13-html-deck.md) records that chapter. The [Week 10 redesign plan](docs/superpowers/plans/2026-11-29-week-10-visual-redesign.md) records how Week 10 grew to fifteen lessons on a larger synthetic dataset, and the [Week 9 expansion plan](docs/superpowers/plans/2026-11-29-week-09-decision-tree-expansion.md) records the impurity practice and decision tree lab that took Week 9 to nineteen lessons. Weeks 8, 11 and 12, and the first version of Week 10, were built directly from their storyboards. The slide package under `docs/html-slide-spec/` remains the reference for every chapter.

## Build and test the deck

The build needs Python 3 only. The tests also need Node.js, and the browser tests need Google Chrome. Regenerating Week 10's data fixture (authoring only) needs the pinned packages in `deck/tools/requirements-week10.txt`; the committed fixture is enough to build and test.

~~~bash
python deck/build.py          # writes each built week, mock-01.html, mock-02.html and deck/dist/deck.html
npm --prefix deck install     # once, for the browser tests (playwright-core)
npm --prefix deck test        # logic, Week 10 model and build tests
npm --prefix deck run e2e     # rebuilds, then runs the browser tests in Chrome
~~~

Open `deck/dist/deck.html` directly in a browser. Lessons follow the approved [Draft C design](docs/ux-ui/selected-design.md), and the outline, problem set and results follow the [Draft B study route](docs/ux-ui/outline-practice-redesign.md). Screenshots are in [docs/ux-ui/implemented-c/](docs/ux-ui/implemented-c/) and [docs/ux-ui/implemented-b/](docs/ux-ui/implemented-b/). It is one self-contained file that works offline, so it can be shared as an attachment. Each `week-NN.html` holds a single chapter. The deck uses the TH SarabunPSK font installed on each learner’s device and does not embed it. The font’s license would allow bundling the unmodified files if that is ever needed.

## Next steps

1. **All six chapters are built (desktop, 1600×900).** Each has a title, its worked-example lessons (twelve in most weeks, nineteen in Week 9 and fifteen in Week 10), a recap, seven four-choice Thai-first checks and a term list. Weeks 11 and 12 cover their lecturer’s 20-question portion.
2. **Next phases:**
   - Write the real questions for Mock 1, then Mock 2, in `docs/html-slide-spec/mock-0N.md` (rules in the [mock exams design](docs/superpowers/specs/2026-11-30-mock-exams-design.md), "Content phase"), then set each file's `Status` to `ready`.
   - Phone and portrait layouts for every week, design polish and fuller layout tests. Week 9 already has these; the other weeks will follow the same rules.
3. **Try the deck with a friend** when convenient: opening a direct link, using an interactive figure, switching a question to English and back, and returning from a review link without losing their place.
