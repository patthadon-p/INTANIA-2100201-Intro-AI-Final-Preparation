# Interactive HTML slide specification

**Course:** 2100201 Introduction to Artificial Intelligence, teaching Weeks 8–13  
**Audience:** Engineering students, especially peers in Environmental and Sustainability Engineering. Assume basic algebra and no machine-learning background.  
**Status:** This folder is the specification the deck in `deck/` is built from. All six chapters are built, and the build reads each week’s checks and term list from its storyboard. Two mock exams are built with placeholder questions (see "Mock exams" below). The approved visual design is [Draft C, worked example](../ux-ui/selected-design.md): it supersedes the visual template, composition and type guidance below, which records the original pilot.

The deck should feel like an illustrated engineering field notebook. Use the same visual vocabulary throughout: labelled measurements, small datasets, annotated figures, and a result learners can check. Give the meaning of each technical term at first use. Make each screen useful when opened directly, without an instructor explaining the preceding slide. Design for a static HTML deck with project-local assets and browser-local progress, so learners can use a shared copy independently of the presenter.

## Deck map

Week 9 contains **19 content slides** and Week 10 contains **15**. The other weeks contain **12** each. Every week has one title, one conclusion, and **seven separate conceptual check cards**. The deck has **82 content slides and 42 bilingual four-choice questions**. Title, conclusion, and checks sit outside the content count.

| Week | Storyboard | Setting | Signature interaction |
| --- | --- | --- | --- |
| 8 | [Naive Bayes](week-08.md) | Water sample alerts and maintenance reports | Filter a sample population to reveal the posterior. |
| 9 | [Decision trees](week-09.md) | Water sample triage | Compare two ways of sorting the same reports and reveal the weighted impurity. |
| 10 | [Clustering and dimensionality reduction](week-10.md) | Monitoring-site profiles | Move centroids, cut a dendrogram, and compare mapped neighbors. |
| 11 | [Dense neural networks](week-11.md) | Air-quality features | Send values through a layer, then step through a weight update. |
| 12 | [Convolutional neural networks](week-12.md) | Canal drone imagery | Slide a filter and trace output size and receptive field. |
| 13 | [Sequence models](week-13.md) | Ordered rain readings and pump logs | Step through memory updates and inspect which time windows attention uses. |

The [source audit](source-audit.md) explains disagreements, inferred teaching choices, and exam evidence. Teaching-week numbering follows the folder names. All worked examples carrying an environmental scenario use synthetic data unless explicitly attributed to a lecture.

## Visual template

> **Superseded** for layout, color and type by [selected-design.md](../ux-ui/selected-design.md). Navigation, question behaviour and content rules in this document still apply.

| Role | Specification |
| --- | --- |
| Typeface | **TH SarabunPSK** regular and bold for English and Thai, including UI and diagrams. This is the family name verified from the local font files. Use real bold and live text. Set font support for math symbols as a glyph fallback only. |
| Font delivery | Assume every learner has TH SarabunPSK installed. Reference it by family name in CSS, and do not embed or commit font files. Use the fallback stack `"TH SarabunPSK", "Deck Symbols", "Leelawadee UI", "Thonburi", "Noto Sans Thai", Tahoma, sans-serif` so the deck stays readable without it. "Deck Symbols" draws only the characters TH SarabunPSK lacks (arrows, Greek letters, sub- and superscripts) from the installed Segoe UI; it embeds nothing. Verify both weights and Thai marks in the browser during implementation. **License:** the font files carry the DIP and SIPA *Font Computer Program License*. It allows free use, copying, and redistribution of the unmodified font, including bundled with software, but not sale of the font on its own. Subsetting or any other change counts as an adaptation, which requires written notice to DIP and SIPA and a different font name. Embedding the unmodified files would therefore be allowed if ever needed, but subsetting them is not. |
| Wide-view type | At a 1600 × 900 reference stage, 64–72 px for the headline, 38–42 px for explanations, 30–34 px for diagrams and controls, and 26–30 px for citation controls. Use roughly 1.30 line height in English and 1.45 in Thai. On small screens, reflow with at least 22 CSS px for primary copy and enough spacing for Thai vowels and tone marks. |
| Color | Canvas **#F5FAFC**, ink **#102B3F**, figure surface **#FFFFFF**, data or selection **#006C66**, contrasting result **#983A21**, and secondary text/rules **#4D6875**. Use marks, outlines, or text labels alongside color. |
| Composition | One headline, one dominant figure, one short takeaway. Use a wide figure with a slender right-hand panel for instructions or the reveal. Use full-width figures for route trees, heatmaps, and wide timelines. Left-align text, align numeric columns, and keep common figures in the same position as they change. |
| Text budget | Aim for a headline of up to 8 words and up to 35 words of always-visible teaching prose per content slide, excluding interactive labels, data, and the source control. Reveal one plain-language explanation and, when useful, one line of arithmetic. Expand technical detail in **Why this works**. |
| Diagrams and images | Prefer original vector diagrams with live labels for algorithms. Use a small original schematic or illustrative image only when the real-world scene helps explain the data, such as a canal edge or monitoring site. Keep the illustration optional when a plotted diagram carries the point. Mark any illustrative grid as synthetic. |

Wide view:

~~~text
Week 10 / Clustering                         Outline   Sources
Move the centers to their means
┌──────────────────────────────────────┬─────────────────────┐
│ Number line, sites and two centers   │ 1. Assign sites      │
│ from the preceding step              │ 2. Update centers   │
│                                      │ One result + reason │
└──────────────────────────────────────┴─────────────────────┘
Previous                    Content 3 of 12                    Next
~~~

Portrait order: headline, figure, action and result, then navigation. Figures can wrap labels or scroll horizontally within their own region when scale needs to be preserved. Main page controls remain usable at 360 CSS px without horizontal page scrolling. On a projector, favor the wide layout and keep supporting detail in the drawer.

## Slide behavior

| Screen | Required content and behavior |
| --- | --- |
| Week title | Name the topic, show one labelled engineering scene, and tell the learner what they will be able to do. Include **Start week** and access to the outline. |
| Content | Use the weekly storyboard’s initial figure and headline. Put one action or one reading task beside it. In an interactive example, keep the intermediate steps available after the reveal. A static labelled view and a text equivalent must communicate the same result. |
| Week conclusion | Show a three- or four-part recap graphic and one sentence that connects the ideas. Include **Start check** and **Review slides**. The review button opens this week’s outline, with links labelled by topic. |
| Concept check | Show one four-choice question at a time, opening in Thai, with answered progress and a seven-question map that can jump to any question. A study companion offers the related lesson before checking. The learner selects a choice and presses **Check answer**. The question then labels the checked choice and the correct answer, and the companion shows the feedback written for that choice and the correct answer's explanation. The first checked answer is the one that counts. Afterwards the learner can select other choices to read their feedback. **Mark for review** and the companion's **Review this lesson** link stay available. The explanation must make sense without a live lecturer. |
| End of check | **See results** (on any question) or the seventh question's results control opens the week’s results, even if some questions were skipped. Show correct-on-first-try, answered, unanswered, and marked counts, and group the questions into missed first try, unanswered, and correct first try with their lesson headlines. Offer **Review missed**, **Continue unanswered**, **Open marked** (review sessions whose Previous and Next stay in the group), and **Next week** when the following week is in the same file (Weeks 8–12 in `deck.html`), otherwise **Course outline**. |
| Week terms | Each week has an English–Thai term list. Open it from a **Terms · คำศัพท์** control on any slide in that week, and link to it from the conclusion. Each row gives the English term, the Thai form used in the lecture or in Thai exam wording, and a one-line Thai explanation. |

Follow **predict or inspect → act → reveal → explain** for the hands-on slides. A learner may step through or reveal the next state immediately. Each state has a short caption, such as “New centers: 1 and 9.” Use click/keyboard controls for all examples, with drag or hover as optional shortcuts. **Reset** in the example restores its starting data, labels, and prompt while preserving general slide progress. For precomputed views, make the dataset, parameters, and seed fixed and disclose which controls switch snapshots. All teaching content is readable without autoplay, a device sensor, or a live model.

## Navigation

- **Course outline:** The full outline shows all six weeks in a rail and the active week as Learn (introduction and lesson list) → Recap → Practice. A quick outline with the same groups opens from any lesson or question. Each entry is an ordinary link with a readable label.
- **Sequential:** Persistent **Previous** and **Next** follow title → the week's content slides in teaching order → conclusion → checks 01–07 → results (the end panel). The results are a state of the last check, so they add no slide. Teaching order comes from the order of the sections in the week's `slides.html`; in Weeks 9 and 10 it differs from the route numbers. On the first and last page of the whole deck, provide a clear return to the outline. Show the current location by teaching position, such as “Week 10 · Content 4 of 15” or “Week 10 · Check 2 of 7.”
- **Direct links:** Use the precise storyboard IDs, such as `#w10-title`, `#w10-c04`, `#w10-summary`, and `#w10-q02`. The deck landing route is `#outline`. Browser Back and Forward restore the route. An unknown fragment returns to the outline with a short message.
- **Revisit:** The study companion's **Review this lesson** opens the question's first mapped teaching slide with **Back to check N** visible. If another target is listed, a second **Related lesson** link appears with the explanation after checking. Returning restores that exact question’s selected choice, result, and review mark. A direct content link normally opens with its original visual starting state.
- **Keyboard:** Tab reaches every control in reading order. Left/Right arrows navigate slides only when focus is on the slide shell or another non-editable area and a widget is not handling those keys. Escape closes the open drawer or dialog and returns focus to its trigger. On slide navigation move focus to the destination heading or prompt. No shortcut is required for completion.
- **Resume:** The outline offers **Resume last slide** when a previous position exists. Save progress locally in the browser when available. If storage is blocked, the deck still works for the active session. A shared deep link opens its own target before any resume action. A separate **Reset progress** asks once before clearing answers, review marks, and the last position.

## Thai and English question behavior

The final exam is written primarily in Thai, with four choices per question, so every check card opens in **Thai**. A visible language button beside the prompt reads **English** while the Thai version is active and **ภาษาไทย** while the English version is active, so it names the version it will switch to. Toggling applies to the current card. It switches the prompt, the four choices, the feedback for each choice, and the explanation together, and it preserves the selected choice, the result, and the review mark. On revisiting that card in the same session, retain its chosen language. The deck chrome and teaching slides are primarily English.

Write the Thai the way a Thai exam would: Thai sentences that keep standard English technical terms, such as entropy, information gain, or receptive field, where the lecture uses them. Keep the same question ID, data, notation, choice order, and correct answer in both languages. Set the correct `lang` on the question region, give the switch an accessible name, and keep focus on it after a switch. Use live text so Thai wraps and scales. The weekly storyboards contain the exact question copy. Content controls expose steps, alternate settings, or explanations without judging a learner’s choice. Any newly introduced question must have both language versions and the same toggle.

## Question format

Each storyboard lists its seven checks as blocks headed `wNN-qNN · Answer X · Revisit wNN-cNN`. An optional second target follows a comma and a space. That lesson appears as a link in the explanation. Each block is a table with Thai and English columns and these rows:

- **Prompt**
- **A** to **D**: the four choices
- **Why X**: the explanation of the correct choice
- **If Y**: one row for each wrong choice, with feedback that names the likely misconception

Write the choices to these rules:

- Give one clearly correct choice and three plausible wrong ones. Base each wrong choice on a real mistake, such as averaging children without weights, inverting a ratio, or swapping two definitions. Avoid "all of the above", "none of the above", and joke choices.
- Keep the choices similar in length and grammar so the correct one does not stand out.
- Spread the correct answers across A–D within each week. Keep the choice order fixed, so that IDs, saved state, and both languages stay aligned.
- Use only numbers that the content slides or the [source audit](source-audit.md) verify.

All six storyboards use this format. The build stops on a malformed block and names its ID.

## Mock exams

Two 50-question mock exams rehearse the whole paper. They are specified in the [mock exams design](../superpowers/specs/2026-11-30-mock-exams-design.md). Each mock's questions live in [mock-01.md](mock-01.md) and [mock-02.md](mock-02.md), which hold placeholder questions until the real ones are written. Each mock builds to its own `mock-0N.html`, and `deck.html` holds every mock. The brief for writing the real questions, with a slot for every question, is [mock-question-spec.md](mock-question-spec.md).

- **Routes:** `#mN-title` is the start page, `#mN-q01` to `#mN-q50` are the questions, and `#mN-results` is the results page.
- **Exam mode:** questions open in Thai with an English toggle. Learners can answer in any order, flag a question, and change answers until they submit. There is no feedback before submission, and the answer at submission is the one that counts.
- **Clock:** a timed attempt counts down from the mock's `Time`. The clock stops while the tab is closed and never submits by itself; past zero it shows the extra time. An untimed attempt counts up.
- **Results:** the overall score, the Weeks 11–12 lecturer's part (20 questions) and the other lecturers' part (30), a score for each week, and reviews of wrong, unanswered and flagged questions. Each reviewed question links to its lesson.
- **Question format:** each mock file has `**Status:** placeholder` or `ready`, `**Time:** N minutes`, a `## Blueprint` table (Week, Topic, Part, Questions) and a `## Questions` section. The questions use the same blocks as the weekly checks, with IDs `mN-q01` to `mN-q50`. A question's week is the week of its `Revisit` lesson.
- **What the build refuses:** a mock that does not have exactly 50 questions in ID order, 20 from Weeks 11 and 12 and 30 from Weeks 8, 9, 10 and 13, per-week counts equal to the blueprint, revisit targets that are real lessons, and each answer letter used 10 to 15 times.

## Build acceptance criteria

The built deck is checked against these criteria. The automated tests (`npm --prefix deck test` and `npm --prefix deck run e2e`) cover the routes, the check cards and end panel, and each week’s numbers. Week 9 also has full layout tests at wide and phone sizes, and the shared outline, problem set and results are tested at 390 and 360 px. Narrow-width lesson checks for Weeks 8 and 10–13 come with the polish phase.

- Every weekly route includes all content IDs in teaching order, one title, one conclusion, and seven check IDs. Review links land on content IDs and return to the originating check.
- Each check opens in Thai in a new session. Switching language before and after checking an answer changes the prompt, choices, feedback, and explanation together. It keeps the selected choice and result and leaves the other cards’ default intact. Selecting and checking a choice works with the keyboard alone, and the end panel’s counts match the cards’ states.
- Keyboard-only use covers navigation, outline, source panel, all interaction states, and the full check flow. Source panels and dialogs announce focus changes and close with Escape.
- At wide and narrow widths (narrow widths are deferred for weeks after Week 9; see the scope update in [selected-design.md](../ux-ui/selected-design.md)), the question, figure, controls, and Thai text are readable and not clipped. Verify regular and bold TH SarabunPSK, long Thai answers, keyboard focus, and high-contrast text. Respect reduced-motion settings, use shape/label in addition to color, and provide a text/data view for every visual result.
- Each main visual and quiz revisit agrees with its storyboard. Verify arithmetic against the source audit and identify synthetic or supplemental examples in the source drawer. Weeks 8 and 9 show unavailable slides as such. Exam claims follow the source audit. The 20-question statement for Weeks 11–12 comes from the lecturer. The overall format and the course-wide no-coding expectation are student-reported.

Week 9 was built first to prove navigation, the language switch, and the reusable diagram pattern. The other five weeks then reused the same shell. Week 12’s denser grids, a padded 7 × 7 input and an 11 × 11 receptive-field trace, fit the wide layout at full label size.
