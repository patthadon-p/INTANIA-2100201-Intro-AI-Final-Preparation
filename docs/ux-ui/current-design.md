# Current UX/UI design of the review deck

> **Historical.** This describes the first Week 9 pilot. Its lessons were replaced by [Draft C](selected-design.md), implemented on 28 November 2026 and now used by all six weeks, and its outline, checks and results by the [Draft B study route](outline-practice-redesign.md) on 29 November 2026. See [implemented-c/](implemented-c/) and [implemented-b/](implemented-b/) for screenshots of the current deck.

This brief records the interactive deck as it is built today, at the Week 9 pilot on `main` (merge `5259873`). Use it as the starting point for a redesign. Rewrite the parts you want changed, then send the revised brief back so the deck can be rebuilt to match.

The screenshots in [`screens/`](screens/) come from the built file at 1600 × 900 (wide) and 390 × 844 (phone). Section 10 lists the problems already visible in them.

**How to use this brief**

1. Read sections 1–9 to see what exists.
2. Keep or change the fixed requirements in section 2. Say clearly when you drop one.
3. Write the new design using the checklist in section 12. A new document is fine. It does not need to edit this one.

---

## 1. Audience and job

| | Current answer |
| --- | --- |
| **Who uses it** | Thai engineering students, especially Environmental and Sustainability Engineering friends. They have basic algebra and no machine-learning background. They study alone, without a lecturer. |
| **Main job** | Prepare for the 2100201 final: 50 four-choice questions in 2 hours, mostly in Thai, with no coding. |
| **Second job** | The author can present a lesson to friends on a projector. |
| **Where it runs** | One HTML file opened directly in a browser. It works offline and is shared as a file. A laptop is the main device; phones must work. |
| **Content per week** | A title, 12 lessons, a recap, 7 practice questions, and a results panel. Six weeks in total; Week 9 (decision trees) is built. Two or three mock exams come later. |

## 2. Fixed requirements

These come from the slide specification (`docs/html-slide-spec/README.md`) and from decisions already made. A redesign can change them, but the change should be stated.

| Requirement | Where it comes from |
| --- | --- |
| Practice questions are four-choice and open in Thai, with a button to switch to English. The first checked answer counts. | Exam format; decided 28 Nov |
| Each week has 12 lessons and 7 questions, with links that stay stable (`#w09-c04`, `#w09-q02`). | Spec |
| The whole deck works as one self-contained file: offline, with no internet fonts, libraries or images. | Decided 28 Nov |
| Font: **TH SarabunPSK**, assumed to be installed. It is never embedded. | Spec and license check |
| Every example uses synthetic data and says so. | Spec and source audit |
| Every visual result also exists as text: a live caption plus a "Text version". | Spec, accessibility |
| Everything works with the keyboard, and motion stops when the system asks for reduced motion. | Spec, accessibility |
| Sources for each lesson are one click away. | Spec |
| Teaching slides and deck controls are in English; questions are Thai-first. | Spec |

## 3. Screens and flow

```text
Outline (landing page)
  └─ Week 9 Title ──► Lesson 1 … Lesson 12 ──► Recap ──► Question 1 … Question 7 ──► Results panel
                         ▲                                     │
                         └──── "Review this idea" ◄────────────┘   ("Back to check" returns to the question)
Overlays available on every screen: Outline · Terms · คำศัพท์ · Sources
```

| Screen | What it does | Screenshot |
| --- | --- | --- |
| Outline | Course title, Resume last slide, all six weeks (unbuilt ones say "Not built yet"), and Reset progress | [wide-01](screens/wide-01-outline.png) · [phone](screens/narrow-03-outline.png) |
| Week title | Hook quote, goal sentence, Start week | [wide-02](screens/wide-02-title.png) |
| Lesson (12 per week) | Headline, interactive figure, caption, side panel with text and controls | [wide-03 … wide-15](screens/) |
| Recap | Three-strip summary figure, Start check, Review slides, Terms | [wide-16](screens/wide-16-summary.png) |
| Question (7 per week) | Thai prompt, four choices, Check answer, feedback, English switch | [unanswered](screens/wide-17-check-unanswered.png) · [wrong](screens/wide-18-check-wrong.png) · [English](screens/wide-19-check-english.png) · [phone](screens/narrow-02-check.png) |
| Results panel | Counts (first-try correct, answered, unanswered, marked), the list of questions, next step | [wide-20](screens/wide-20-end-panel.png) |
| Terms drawer | English term, form heard in the lecture, Thai wording, Thai explanation, slide link | [wide-21](screens/wide-21-terms-drawer.png) |
| Sources drawer | Transcript lines, friend's recap section, synthetic-data note | [wide-22](screens/wide-22-sources-drawer.png) |

## 4. Layout

### 4.1 Wide screens: a fixed 1600 × 900 stage

The whole screen is one stage that scales to fit the window, like a projected slide. Nothing scrolls except the side panel and the outline when they overflow.

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ Week 9 · Decision trees                         Outline  Terms·คำศัพท์  Sources │  top bar (28 px, grey)
├──────────────────────────────────────────────────────────────────────────────┤
│ Headline, 68 px bold                                                          │
│ ┌───────────────────────────────────────────┐  ┌──────────────────────────┐ │
│ │ Figure on graph paper        [Illustrative │  │ Lead text, 38 px         │ │
│ │ (SVG drawing or table)        example tag] │  │ (≤ 35 words)             │ │
│ │                                            │  │ Control group: [b][b]    │ │
│ │                                            │  │ [Primary] [Second] [Reset]│ │
│ └────────────────────────────────────────────┘  │ ▸ Why this works        │ │
│ ▌Caption, 32 px (changes after each action)     │ ▸ Text version          │ │
│                                                 └──────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────────┤
│ [Previous]                Week 9 · Content 4 of 12                   [Next]  │
└──────────────────────────────────────────────────────────────────────────────┘
          figure column ≈ 1020 px                     panel column 450 px
```

A question uses the same frame. Prompt and choices sit on the left. Check answer, Mark for review, Review this idea, and the feedback sit on the right.

### 4.2 Phones and portrait screens

This layout applies below 900 px wide or on tall screens. Everything stacks in one column: top bar, headline, figure, caption, panel text, controls, then the details. The navigation bar sticks to the bottom. Figures keep a minimum width of 600 px and scroll sideways inside their frame.

### 4.3 Reading order today

The eye has to visit five places: **headline → figure → caption under the figure → lead text at the top right → controls under the lead**. The explanation ("Why this works") and the plain-text version are closed by default.

## 5. Visual system

### 5.1 Colors

| Token | Hex | Used for |
| --- | --- | --- |
| canvas | `#F5FAFC` | Page background |
| ink | `#102B3F` | Main text, headlines |
| surface | `#FFFFFF` | Figure frame, cards, buttons |
| teal | `#006C66` | Data, selection, primary buttons, links, **the "Routine" class** |
| rust | `#983A21` | Results, numbers to notice, wrong answers, **the "Recheck" class** |
| slate | `#4D6875` | Secondary text, axis labels, rules |
| teal tint | `#E1EFED` | Pressed buttons, chosen rows, the selected choice |
| rust tint | `#F6E8E3` | A wrong checked choice |
| rule | `#C5D4DB` | Borders, dividers, inactive tree edges |
| grid | `#EBF2F5` | Graph-paper lines behind every figure |

### 5.2 Type

There is one family, TH SarabunPSK, in regular and bold. Code is the only exception and uses monospace.

| Role | Wide (stage px) | Phone (CSS px) |
| --- | --- | --- |
| Headline | 68 bold | 32 bold |
| Lead text | 38 | 24 |
| Figure text, captions | 32 | 22 |
| Controls (buttons) | 30 | 20 |
| Small labels, top bar, location | 28 | 20 |
| Question prompt | 44 bold | 24 bold |
| Answer choices | 34 | 22 |
| Labels inside SVG drawings | 24–32 (drawing units) | the same, scaled with the figure |

The line height is 1.30 for English and 1.45 for Thai.

### 5.3 Shapes and marks

- **Figure frame:** a white rectangle with a 40 px graph-paper grid, a 2 px border and 6 px corners. A grey "Illustrative example · synthetic data" tag sits in the top-right corner.
- **Classes:** Recheck uses a rust **triangle ▲** with the word. Routine uses a teal **dot ●** with the word. An unknown outcome is a grey **?**.
- **Report card ("sample tag"):** a white tag with a clipped corner and a punch hole. It shows the ID, "Flagged: yes/no", "Morning: yes/no" and the outcome.
- **Tree:** test nodes are rectangles; leaves are pills with the class mark. A visited path is a thick teal outline and edge, and the current node has a teal tint.
- **Caption:** a sentence with a 6 px teal bar on its left.

### 5.4 Buttons and links

| Kind | Look | Where |
| --- | --- | --- |
| Primary | Teal fill, white text | Step, Sort reports, Subtract, Check answer, Next, Start |
| Secondary | White, teal border and text | Show path, Run all, Previous |
| Toggle in a group | Secondary, then a tint and a "✓" when pressed | Flag No/Yes, Recheck 0/2/4/6/8, Split on Flag/Morning |
| Reset | White, grey border | Last control in every example |
| Tool link | Underlined text, no box | Outline, Terms, Sources, English/ภาษาไทย |

## 6. Components

| Component | Behavior today |
| --- | --- |
| **Top bar** | The left side shows "Week 9 · Decision trees". The right side has three underlined tools. Terms and Sources are disabled on the outline. |
| **Navigation bar** | Previous on the left and Next on the right. The centre shows the location, for example "Week 9 · Content 4 of 12". On the title, Previous reads "Outline". |
| **Back to check** | A bar under the top bar. It appears after "Review this idea" and returns to the same question with its answer. |
| **Figure** | Each lesson has its own drawing. It is rebuilt from the start whenever the slide opens or Reset is pressed. |
| **Caption** | A live sentence that announces each state, for example "Leaf: Routine. Path: No, then No." |
| **Side panel** | Lead text, control groups with small grey labels, a Reset button, and two collapsible sections. The panel scrolls if it overflows. |
| **Question card** | It shows "ข้อ 1 จาก 7" and an English switch at the top. Check answer stays disabled until a choice is picked. After a check, the right answer is outlined with ✓, a wrong pick is tinted rust with ✗, and the feedback shows the result, the feedback for the picked choice, and "ทำไมจึงเป็น X". The card buttons change language with the card. |
| **Results panel** | Four big numbers, a two-column list of the questions with their status, then Review incorrect, Review marked, and Course outline or Next week. |
| **Drawers** | They slide in from the right with a dimmed backdrop and close with Escape or the Close button. Terms is a five-column table. Sources is a short bulleted list with the citation codes. |
| **Outline** | A long page with one row per week. The open week lists 21 links, and each question link shows ✓, ✗ or ·. |

## 7. Interaction patterns

- **Lesson rhythm:** predict, act, reveal, explain. The learner reads the lead, presses a control, watches the figure change, and reads the caption. "Why this works" holds the formula.
- **Controls:** buttons and toggles only; there are no sliders and no dragging. One report card on lesson 5 can also be clicked or focused with the keyboard.
- **Reset:** this restores the example's starting state. Progress is kept.
- **Keyboard:** Tab moves through controls. The left and right arrows change slides unless the focus is in a choice or a form control. Escape closes drawers. After every move, focus goes to the new headline.
- **Questions:** the first checked answer is scored. Later picks only show their feedback. Each question can be marked for review.
- **Progress:** the last slide and the answers are saved in the browser. If saving is blocked, the deck still works for the session.
- **Language:** questions open in Thai, and the switch only affects that card. Everything else is English, including lessons, captions, drawers and the results panel.

## 8. Week 9 lessons, one by one

The running example uses fictional water-sample reports. A and B are Recheck; C and D are Routine. E has an unknown outcome.

| # | Headline | Figure | Learner action | Result shown | Screenshot |
| --- | --- | --- | --- | --- | --- |
| Title | Decision trees | Four report cards above two folded sorting bins | Start week | — | [02](screens/wide-02-title.png) |
| 1 | A labeled report has inputs and an outcome | Five report cards A–E | Separate inputs and label | Bands mark the inputs and the label; E is the one to predict | [03](screens/wide-03-c01-after.png) |
| 2 | Follow one report from root to leaf | A 3-test tree and a report chip | Flag No/Yes, reading − / +, Step, Show path | The path is highlighted, with role tags: root, internal node, branch, leaf | [04](screens/wide-04-c02-start.png) · [05](screens/wide-05-c02-after.png) |
| 3 | Two trees can fit the same records | Two trees side by side | Run next report, Run all | Tally: Tree 1 uses 4 tests and Tree 2 uses 8 | [06](screens/wide-06-c03-after.png) |
| 4 | Entropy measures the mix of labels | 8 class tiles and the entropy curve | Recheck count 0/2/4/6/8 | A dot on the curve, for example H ≈ 0.811 | [07](screens/wide-07-c04-after.png) |
| 5 | Compare what each split leaves behind | Parent box, two bins, four cards | Split on Flag or Morning, then Sort reports | The cards move into the bins and each bin shows its entropy | [08](screens/wide-08-c05-after.png) |
| 6 | Give the larger child its share | Two child cards with tiles | Equal average or Weight by reports | The cards resize; 0.459 changes to 0.689 bits | [09](screens/wide-09-c06-after.png) |
| 7 | Select the greatest reduction in entropy | Gain table | Subtract | Gains 1, 0 and 0.311; Flag is marked chosen | [10](screens/wide-10-c07-after.png) |
| 8 | Grow only the branch that still needs work | Tree with a mixed right child | Expand right child, or Stop at depth 1 | Two pure leaves, or a Routine leaf right for 4 of 6 | [11](screens/wide-11-c08-after.png) |
| 9 | Gain ratio accounts for the number and sizes of branches | Flag split beside ID split | Reveal branch-size entropy, Route new report E | Gain ratio 1 against ½; ID has no branch for E | [12](screens/wide-12-c09-after.png) |
| 10 | Gini measures impurity on a different scale | Entropy and Gini curves stacked | Share 0/25/50/75/100% | Both readouts at the cursor | [13](screens/wide-13-c10-after.png) |
| 11 | A larger tree can learn training quirks | Training/validation bars and a pruning tree | Reveal validation; Pre- or Post-pruning | 70/85/65%, keep depth 2; the pruning picture changes | [14](screens/wide-14-c11-after.png) |
| 12 | Read a fitted tree like a small program | Iris workflow, a Python rule and a trace table | Next input, Show all | Outputs Recheck, Routine, Recheck | [15](screens/wide-15-c12-after.png) |
| Recap | A tree makes two kinds of decisions | Training, prediction and validation strips | Start check, Review slides, Terms | — | [16](screens/wide-16-summary.png) |

## 9. Copy rules in use

- **Headlines:** short English statements of up to about 8 words; lesson 9 has 10.
- **Lead text:** at most 35 words of English teaching text per lesson.
- **Captions:** one or two sentences that state the current result in numbers.
- **"Why this works":** the formula and the arithmetic.
- **"Text version":** the whole example as prose.
- **Terms:** introduced in English in the headline. The Thai term appears only in the Terms drawer and in the questions.
- **Questions:** Thai sentences that keep English technical terms, for example entropy and information gain.

## 10. Problems visible now

These are my observations from the screenshots and from your feedback, not decisions. They are grouped by the two problems you named.

### Hard to read

- **Too many places to read.** A lesson spreads its words over the headline, the caption under the figure, the lead text on the right, the small group labels, and two closed sections. Nothing says where to start, and the caption that explains the result sits far from the lead that sets up the task.
- **The lead text is a narrow column of large type.** At 38 px in a 450 px panel it wraps to 5–6 short lines of about 25 characters. Reading feels choppy, and on lessons 2 and 4 it pushes the controls down.
- **Labels inside drawings are small and often grey.** Axis numbers, edge labels such as Yes/No, and role tags are 24 px slate on graph paper. The graph paper adds noise behind the text. On lesson 10 the value labels sit on top of the curves.
- **Technical words lead.** Headlines open with entropy, information gain, gain ratio, Gini and pruning before any plain-language meaning. The Thai meaning hides in a drawer, even though the exam is in Thai.
- **The phone view is a long scroll.** Figures scroll sideways inside their frame, so the full drawing is never visible at once.

### No continuity for a non-technical learner

- **The example keeps changing shape.** Lessons 1–3 use four reports with flag and morning shift. Lesson 2 adds a reading threshold. Lessons 4 and 6 switch to eight anonymous tiles. Lesson 7 mixes both sets. Lesson 9 adds IDs and report E. Lesson 11 uses accuracy percentages. Lesson 12 switches to Python and Iris flowers. A learner cannot follow one story from start to end.
- **The visual language changes every slide:** report cards, then tiles, then tree nodes, then a table, then bar charts, then code. Each slide is self-contained, so nothing carries the eye from one slide to the next.
- **There is no "story so far" device.** Nothing on screen recalls what the previous slide found, except a few mentions such as "slide 6". The outline only lists headlines.
- **The controls are different on every slide** (Step, Sort reports, Subtract, Reveal, Run all, Expand…). Their placement is the same, but the learner relearns the interaction each time.
- **Two languages, two modes.** Lessons are English-only while questions are Thai-first, so a Thai learner switches language at the end of each week without having seen the Thai terms during the lessons.

### Smaller visual bugs to fix in any case

- The outline numbers each item twice ("2. 1. A labeled report…").
- After a click, a disabled primary button keeps its hover color, so it shows dark teal with dark text (lesson 7, Subtract).
- The pressed-toggle "✓" renders like a square-root sign "√" in TH SarabunPSK.
- On lesson 10, the readout numbers overlap the curves.
- Primary and secondary buttons look too similar, and Reset sits right next to the main action.

## 11. Limits a redesign should respect

| Easy to change | Harder to change | Fixed by the delivery format |
| --- | --- | --- |
| Colors, type sizes, spacing, borders. These are tokens in one CSS file. | The number of lessons and questions per week; it changes the routes and the storyboard format | One offline HTML file with no web fonts, libraries or remote images |
| Layout of the lesson screen: where the caption, lead, controls and figure go | The data model of the questions, which are parsed from the storyboard Markdown | Drawings are hand-made SVG or HTML, with no chart library |
| Wording of headlines, lead text and captions | Adding a new kind of interaction, such as dragging; each figure is custom code | Must open from a file (no server) and work with the keyboard |
| Whether lessons show Thai, for example a Thai line under each headline | A shared "running example" carried across slides; the figures need redrawing | TH SarabunPSK must be installed on the learner's device |
| The look of figures, as long as the arithmetic stays the same | Questions with more or fewer than four choices | — |

Every number in the lessons and questions is checked against the source audit, so the redesign can change how a number is shown, but not the number.

## 12. What to send back

A revised brief is ready to build when it answers these points. Short answers are fine.

1. **Reading order:** for a lesson screen, what the learner reads first, second and third. Where the instruction, the result and the explanation go, and whether the caption and lead text merge.
2. **Layout:** a sketch, in ASCII or words, for the lesson, title, recap, question and results screens on a laptop and on a phone.
3. **Continuity device:** how the learner keeps track of the story. For example: one running case through all 12 lessons, a "story so far" strip, a step tracker, or a recap line at the top of each lesson.
4. **Running example:** keep the water-sample reports for every lesson, or change the scenario. Say whether lessons 4, 6 and 11 should reuse the same reports instead of anonymous tiles.
5. **Language:** English only, Thai only, or both on lessons, and how technical terms are introduced, for example Thai first with the English term in brackets.
6. **Type and color:** keep or change the sizes and colors in section 5, and the minimum size for labels inside drawings.
7. **Controls:** one consistent control pattern for every lesson (for example always "Try it" then "Show answer"), or per-lesson actions as today.
8. **Figures:** keep the graph-paper background or not; how much text a drawing may carry.
9. **Phone behavior:** scroll the figure sideways as now, or redraw a simpler phone version.
10. **Anything to drop**, such as the role tags on lesson 2, the pruning drawing on lesson 11, or the Python code on lesson 12.

The revised brief can be used for Week 9 first. The same rules then apply to the five remaining weeks.
