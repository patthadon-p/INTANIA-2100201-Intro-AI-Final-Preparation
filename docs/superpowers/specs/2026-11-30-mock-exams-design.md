# Mock exams: design and plan

**Status:** Built on the branch `feat/mock-exams` (30 November 2026) with placeholder questions; the real questions are the content phase. Plan: [2026-11-30-mock-exams.md](../plans/2026-11-30-mock-exams.md).
**Scope:** Two full-length mock exams in the deck, built first with **placeholder questions**. The real questions will be written in a later task.
**Reserved routes:** `#m1-…` and `#m2-…` ([slide spec, "Next: mock exams"](../../html-slide-spec/README.md)).

## Why

The final is reported to have 50 four-choice questions in 2 hours, written mostly in Thai ([README, "Exam setup"](../../../README.md)). The weekly problem sets teach one idea at a time and give feedback immediately, but nothing in the deck lets a learner practise the whole paper: mixed topics, the pace of about 2.4 minutes per question, and no feedback until the end. The mock exams fill that gap. They are a rehearsal of the paper, followed by a review that points each missed question back to its lesson.

The student-reported exam date is 3 December 2026, so the deck is built first with placeholder questions and the real questions are added straight after.

## User decisions (30 November 2026)

| Decision | Detail |
| --- | --- |
| **Two sets first** | Mock 1 and Mock 2, each with 50 questions. A third set can follow later in the same format. |
| **Separate files** | Each mock builds to its own HTML file, as each week does, and `deck.html` combines every week and every mock. |
| **Split follows the real paper** | Each mock has 20 questions from Weeks 11–12 (lecturer-stated) and 30 from Weeks 8, 9, 10 and 13. **The build enforces this.** |
| **Proceed despite the date** | The work goes ahead before the exam. |
| **Placeholder questions only for now** | "Question 1", choices A–D. Real content is a separate, later task. |
| **Clock** | Counts down from 2 hours. Stops while the tab is closed. Never submits by itself: at zero it keeps counting and shows the time actually used. An untimed option is also offered. |

## Goals

- Rehearse the paper under exam conditions: 50 questions, a 2-hour clock, Thai first, one answer per question, no feedback until you submit.
- After you submit, show where marks were lost: overall score, the score for each lecturer's part (20 and 30 questions), the score for each week, and every wrong or unanswered question with its explanation and a link to its lesson.
- Open each mock on its own (`mock-01.html`) or inside `deck.html`, offline, with no external URLs.
- Make the 20/30 split impossible to break by accident: the build refuses a mock that does not follow it.

## Non-goals

- Writing the real questions. That is the content phase (see "Content phase").
- Randomizing question or choice order. Order stays fixed, so IDs, saved answers and both languages stay aligned, as in the weekly checks.
- Negative marking, accounts, leaderboards, or sharing scores between devices. Progress stays in the browser.
- Changing the weekly problem sets, their first-answer scoring or their saved-progress schema.

## Anti-goals (a failure even if it works)

- A mock that leaks answers before submission, through feedback, a lesson link, the topic label or the map.
- A mock whose split drifts from 20/30 as the questions are edited.
- Mock code that breaks or slows the weekly study route, or loses weekly progress.
- Placeholder questions that could be mistaken for real ones.

## Constraints from the project

- **Build:** standard-library Python, one self-contained HTML file per output, no external URLs (`BuildOutputTest`).
- **Questions come from Markdown.** As with the weekly checks, the build parses the questions from Markdown, never from code, and fails with the block's ID if a block is malformed.
- **Study pages:** the mock uses the Draft B study-page look (`docs/ux-ui/outline-practice-redesign.md`: teal palette, `.study` scope, Segoe UI and Leelawadee UI). Those pages already reflow at 390 and 360 px.
- **Weekly progress stays untouched.** The key `deck-2100201-v1` and its schema must be preserved (Draft B, "Production behavior").
- **Bilingual rules:** Thai first, an English toggle, and identical data, notation, choice order and answer in both languages (CLAUDE.md, "Storyboards").
- **Week numbers:** teaching Weeks 8–13 in all files and IDs.

## Approaches considered

| Approach | What it means | Verdict |
| --- | --- | --- |
| **A. A mock page type in the shared shell** | A new `mock.js` beside `checks.js`, mock routes and exam state in `core.js`, mock questions parsed from `docs/html-slide-spec/mock-0N.md`, and a separate storage key. Each mock builds to its own file and is also included in `deck.html`. | **Chosen (my call).** It reuses the build, the router, the study-page CSS, the language toggle and the revisit flow, and it keeps exam rules (answers counted at submission, a clock, feedback only afterwards) apart from practice rules (first checked answer counts, instant feedback). |
| B. Treat each mock as a 50-question "week" in `checks.js` | Add a fake week and reuse the problem set. | Rejected. Every rule differs: instant feedback, first-answer scoring, the seven-question map and results as a state of question 7. `checks.js` would fill with `if (mock)` branches, putting the weekly route at risk. |
| C. A separate mock app with its own template and JS | A stand-alone page outside the deck shell. | Rejected. It would duplicate the router, CSS and language toggle, and `deck.html` could not combine it cleanly with the weeks. |

## Design

### Files

| File | Role |
| --- | --- |
| `docs/html-slide-spec/mock-01.md`, `mock-02.md` | **Question source** for each mock: title, status, time limit, blueprint (the questions per week) and 50 question blocks. Like the weekly storyboards, these are the only place questions are edited. |
| `deck/build.py` | Parses and validates the mocks. Writes `dist/mock-01.html` and `dist/mock-02.html`, and includes every mock in `dist/deck.html`. A mock counts as built when its `mock-0N.md` exists. Adds `--mock N`. |
| `deck/src/shell/core.js` | Pure logic, tested in Node: mock route IDs and labels, the attempt state (start, answer, clear, flag, submit, expire), scoring by week and part, and restoring saved data. |
| `deck/src/shell/mock.js` *(new)* | The mock pages (start, question, submit dialog, results, review), the clock, outline and header integration, and the stand-alone file mode. Added to `JS_FILES` after `checks.js`. |
| `deck/src/shell/shell.css` | Exam styles under `.study`: the 50-key map, the clock bar, score breakdown and review marks. New font sizes use `--fs-*` tokens. |
| `deck/tests/` | Build tests in `test_build.py`, logic tests in `core.test.js`, and a new browser test `mock.test.mjs` (added to `npm run e2e`). |

```bash
python deck/build.py              # weeks, mock-01.html, mock-02.html, deck.html
python deck/build.py --mock 1     # mock-01.html (deck.html is always rewritten)
```

### Question source format

The weekly check block is reused unchanged, apart from the ID prefix, so `parse_checks` only needs its ID pattern widened. A question's **week is the week of its `Revisit` lesson**. That is what the blueprint counts and what the results group by.

```markdown
# Mock exam 1 · ข้อสอบเสมือนจริง ชุดที่ 1

**Status:** placeholder
**Time:** 120 minutes

## Blueprint

| Week | Topic | Part | Questions |
| --- | --- | --- | ---: |
| 8 | Naive Bayes | Other lecturers | 7 |
| 9 | Decision trees | Other lecturers | 8 |
| 10 | Clustering and dimensionality reduction | Other lecturers | 8 |
| 11 | Dense neural networks | Weeks 11–12 lecturer | 10 |
| 12 | Convolutional neural networks | Weeks 11–12 lecturer | 10 |
| 13 | Sequence models | Other lecturers | 7 |

## Questions

### m1-q01 · Answer A · Revisit w08-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ข้อที่ 1 (ตัวอย่าง) · Week 8 | Question 1 (placeholder) · Week 8 |
| A | ตัวเลือก A | Choice A |
| B | ตัวเลือก B | Choice B |
| C | ตัวเลือก C | Choice C |
| D | ตัวเลือก D | Choice D |
| Why A | คำอธิบายข้อ A (ยังไม่ได้เขียน) | Why A (not written yet) |
| If B | คำอธิบายข้อ B (ยังไม่ได้เขียน) | About B (not written yet) |
| If C | คำอธิบายข้อ C (ยังไม่ได้เขียน) | About C (not written yet) |
| If D | คำอธิบายข้อ D (ยังไม่ได้เขียน) | About D (not written yet) |
```

**What the build checks.** Any failure names the mock and the question ID.

1. Exactly 50 blocks, with IDs `mN-q01`…`mN-q50` in order, and the block format of the weekly checks.
2. Each `Revisit` and optional second target is a content slide of a built week.
3. **Split:** questions from Weeks 11 and 12 total **20**, and questions from Weeks 8, 9, 10 and 13 total **30**. These constants live in `build.py`, not in the Markdown, so editing the file cannot move them. Each of the six weeks has at least one question.
4. **Blueprint:** the counted questions per week equal the blueprint table.
5. **Answer spread:** each letter A–D is the answer to 10–15 of the 50 questions.
6. `Status` is `placeholder` or `ready`, and `Time` is a whole number of minutes.

**Questions run in course order** (Week 8 first, Week 13 last), as a paper set section by section might. *My call:* the real paper's order is unknown, and the build does not enforce order.

**Proposed blueprints** *(my call)*. The split of the 30 questions among Weeks 8, 9, 10 and 13 is unknown, so the two mocks try two plausible splits. Weeks 9 and 10 have the most lessons (19 and 15). The 20 questions from Weeks 11–12 are split evenly.

| Mock | W8 | W9 | W10 | W13 | Other lecturers | W11 | W12 | Weeks 11–12 lecturer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 7 | 8 | 8 | 7 | **30** | 10 | 10 | **20** |
| 2 | 8 | 7 | 7 | 8 | **30** | 10 | 10 | **20** |

### Data in the built file

`deck-data` gains `mocks`: one entry per built mock with `id` (`m1`), `title`, `status`, `minutes`, `blueprint`, `questions` (parsed as for the weekly checks, plus `week`), and `lessons`. `lessons` maps every revisit target to `{week, index, total, headline}`. The build reads the headline from the lesson's `.headline` in `slides.html`, so the stand-alone mock file can name lessons that are not in it.

### Routes and navigation

| Route | Screen |
| --- | --- |
| `#m1-title` | Start page: rules, blueprint, start or continue, past attempts. |
| `#m1-q01` … `#m1-q50` | During an attempt: the question. After submission: the review of that question. With no attempt started, the start page opens instead. |
| `#m1-results` | Results of the last submitted attempt. Opens the start page if no attempt has been submitted. |

- Mock routes join the router's known IDs but **not** the weekly Previous/Next chain, so leaving Week 13's results still goes to the course outline. Inside a mock, the footer's Previous and Next move through `title → q01 … q50`. The title's Previous is the outline, and the results' Next is the outline.
- Footer label: "Mock exam 1 · Question 5 of 50". The short phone form is "M1 · 5 / 50".
- Mock pages are study pages (`.is-page`) with the study header. **Practice** opens the current question (or the start page), and **Review** opens the results once an attempt has been submitted. **Outline** opens the quick outline, which shows the mock's status and actions.
- **Tools:** mock pages offer no Notes, Terms or Sources, as in an exam room. After submission the review links each question to its lesson instead.
- **Keyboard:** the Left and Right arrows move between questions, and radio buttons keep their own arrow behaviour (the existing `onKey` rules).

### Start page

```text
Mock exam 1 · ข้อสอบเสมือนจริง ชุดที่ 1
50 questions · 2 hours · Thai first, English on request
[ Placeholder questions: the real questions come later ]       ← only while Status is placeholder

Week 8  Naive Bayes ............ 7    Week 11 Dense neural networks ... 10
Week 9  Decision trees ......... 8    Week 12 CNN ..................... 10
Week 10 Clustering ............. 8    Week 13 Sequence models ......... 7
Other lecturers 30 · Weeks 11–12 lecturer 20

• Answer in any order, and change answers until you submit.
• ⚑ Flag questions to come back to.  • No feedback until you submit.
• Your answer at submission is the one that counts. Blank answers score 0.

[ Start timed attempt · 2:00:00 ]   [ Practise without a timer ]

Past attempts   30 Nov 14:05 · Timed · 36 / 50 · 1:42 used
```

With an attempt in progress, the actions become **Continue · 23 / 50 answered · 1:12:40 left** and **Start over** (which asks first). After a submission, they become **See results** and **Start a new attempt**.

### Question page (during an attempt)

```text
Mock exam 1                                   ⏱ 1:12:40 left    [ Submit… ]
Answered 23 / 50  ▓▓▓▓▓▓▓▓▓░░░░░░░░░░
[ 1][ 2][ 3][ 4][ 5][ 6][ 7][ 8][ 9][10]     ● answered  ○ blank  ⚑ flagged
[11] …                                  [50]     current question outlined

ข้อ 24 / 50                                                  [ English ]
<prompt>
( ) A  …
( ) B  …
( ) C  …
( ) D  …
[ ⚑ Flag for review ]   [ Clear answer ]

[ ข้อก่อนหน้า ]                                          [ ข้อถัดไป ]
```

- Choosing a choice saves it immediately. There is no Check button. **Clear answer** returns the question to blank.
- There is no study companion, no lesson link and no week label during the attempt, so nothing hints at the topic or answer. The question uses the single-column study measure.
- The language toggle works as in the weekly checks, with the language kept per question for the session. *My call:* realism is the learner's choice, and the toggle helps friends who study in English.
- **Submit…** opens a dialog: "3 unanswered (Q12, Q31, Q40) and 2 flagged. Submit now?" The question numbers are links back. The buttons are **Submit** and **Keep working**. The last question's Next becomes **Review and submit**.
- **Phones (390/360 px):** the clock and Submit stay in a sticky bar, and the map wraps to five keys per row. Touch targets are at least 44 px.

### Clock (user decision, 30 November 2026)

- **Timed** (the default, and the primary button) counts **down from 2:00:00** (the mock's `Time`). The clock shows `h:mm:ss`. A single polite announcement is made at 10 minutes left and another at zero. The visible clock is not read aloud every second.
- **The clock stops while the tab is closed.** Time counts only while a page holding the attempt is open. It resumes from the saved time when the mock is opened again. *My call:* a gap of more than 2 minutes between ticks, for example a sleeping laptop, is not counted. A hidden but open tab keeps counting.
- **The attempt never submits itself.** At zero the clock keeps going as extra time ("Over by 0:05:12"), and the learner submits when ready. The results show the **time actually used** and how far it went past the limit.
- **Untimed** counts up only, for information.
- The mode is chosen at the start and cannot change during the attempt.
- **Several open tabs:** each tick adds the time since the last tick by *any* tab, so two open tabs (for example `deck.html` and `mock-01.html`) do not double-count. Closing a page records its last tick and marks the clock as stopped.

### Results page

```text
Mock exam 1 · Results                 Timed · used 2:05:12 (0:05:12 over)
36 / 50 · 72%
Weeks 11–12 lecturer   15 / 20        Other lecturers   21 / 30

Week 8  Naive Bayes          5 / 7  ▓▓▓▓▓▓▓░░   Practise Week 8 →
Week 9  Decision trees       6 / 8  …
…
[ Review wrong · 11 ]  [ Review unanswered · 3 ]  [ Review flagged · 2 ]

Wrong (11)        Q4 · Week 8 · The condition selects the group · you B · answer C
Unanswered (3)    …
Correct (36)      ▸ show

[ Start a new attempt ]   [ Mock overview ]
Past attempts …
```

- **Score:** the answers at submission. Blank answers score zero, and there is no negative marking. This differs on purpose from weekly practice, where the first checked answer counts.
- A **review session** (wrong, unanswered or flagged) moves Previous and Next within its group and returns to the results, as the weekly review groups do.
- **Practise Week N** links to that week's practice route (`practiceTarget`).

### Review of a question (after submission)

This is the question page in read-only mode. It shows the week label, **Your answer** and **Correct answer** marks on the choices, and a companion with the result, the feedback for your choice, **Why X**, and **Review this lesson** (plus the related lesson if there is one). In `deck.html` the lesson link uses the existing revisit flow, with **Back to mock question N** in the back bar. The router's rule that clears `returnTo` when the week changes is relaxed for mock questions.

### Saved progress

The mocks use a **separate key, `deck-2100201-mock-v1`**, so the weekly key and its schema are untouched. The data is restored defensively: malformed or old data becomes an empty state, as `Core.restore` does now.

```json
{
  "v": 1,
  "sets": {
    "m1": {
      "attempt": {
        "mode": "timed", "limitMs": 7200000, "startedAt": 1764486000000,
        "elapsedMs": 1834000, "tickAt": 1764487834000,
        "answers": { "m1-q01": "C" }, "flags": ["m1-q07"], "submittedAt": null
      },
      "history": [
        { "mode": "timed", "limitMs": 7200000, "startedAt": 0, "submittedAt": 0,
          "usedMs": 6130000, "score": 36, "total": 50 }
      ]
    }
  }
}
```

- The `attempt` object is the attempt in progress, or the last submitted one (kept for review). `elapsedMs` is the time counted so far, and `tickAt` is the wall-clock time of the last tick, or `null` while the clock is stopped. `limitMs` is `null` for an untimed attempt.
- Submitting adds a summary to `history`, which keeps the 10 most recent. **Start a new attempt** replaces `attempt`, and it asks first if an unsubmitted attempt would be lost.
- Without storage, the mock works for the session, as the weekly checks do.
- **Reset progress** in the full outline clears both keys, and its confirmation text says that mock attempts are included.
- On `file://`, Chrome shares one storage area across local files, so `deck.html` and `mock-01.html` see the same attempt.

### Outline integration (`deck.html`)

- The week rail gets a **Mock exams** group under Week 13, with one item per mock and a status line ("Not started", "In progress · 23 / 50 · 1:12 left" or "Last 36 / 50"). Choosing an item replaces the week's route panel in place, as choosing a week does now, with the blueprint and the start page's actions.
- The quick outline on mock pages shows the same panel and **Open full outline**.

### Stand-alone mock file (`mock-01.html`)

- It contains the shell and that mock's data only, with no lesson slides or widgets. `#outline` shows the rail with the weeks marked "Not in this file" and the mock panel selected. The shell must cope with a file that has no built weeks.
- Lesson and weekly-practice links become relative links to `deck.html#w08-c02`, which open in a new tab. They work when the files sit together, as they do in `dist/`. If `deck.html` is missing, the review still shows the lesson number and headline as text.
- These relative links are not external URLs, so `BuildOutputTest` still passes, and a new test checks that every link is either `#…` or `deck.html#…`.

### Placeholder content

- A one-off script, kept in the scratchpad and not committed, writes `mock-01.md` and `mock-02.md` from the blueprints. Answers cycle A, B, C, D, and revisit targets spread through each week's lessons in teaching order. Only the Markdown is committed. It is then edited by hand like any storyboard.
- While `Status: placeholder`, a banner on the start, question and results pages reads "ข้อสอบตัวอย่าง ยังไม่ใช่ข้อจริง · Placeholder questions: the real questions come later".
- When a mock's real questions are written, its blocks are replaced in place and `Status` changes to `ready`. No code changes.

## Content phase (later, separate task)

The full brief for the question writer, with a fixed slot (lesson, type, answer letter and brief) for each of the 100 questions, is [mock-question-spec.md](../../html-slide-spec/mock-question-spec.md). The rules below summarize it.

These rules are for whoever writes the real questions. They extend the weekly "Question format" rules in `docs/html-slide-spec/README.md`.

- **Evidence:** the transcripts first, then the lecture PDFs (Weeks 10–13 only), with the knowledge pools and storyboards as the teaching record. Verify every number against the source audit's checkpoint table, and add a "Mock exams" checkpoint section for new numbers. Do not repeat the known slide errors (for example the direction of cross-entropy in W11 P 33, or SSE versus MSE in W11 P 34).
- **Weeks 11–12:** theory and calculation only, as the lecturer stated (W12 T 624–630, P 75): architectures, loss, training, regularization, input and output sizes, parameter counts, receptive fields.
- **Every week:** concepts and hand calculations that can be solved in 2–3 minutes. No coding. At most, basic Python reading, and rarely.
- **Wording:** Thai written as a Thai exam would be, keeping the lecture's English technical terms. The English column has the same data, notation, choice order and answer.
- **Choices:** one correct answer and three wrong ones, each based on a real mistake. Choices of similar length, and no "all of the above" or "none of the above".
- **Overlap:** new questions, not copies of the 42 weekly checks. Mock 1 and Mock 2 share no questions.
- **Order:** write Mock 1 first, so one complete mock is available as early as possible.

## Tests

| Layer | What it covers |
| --- | --- |
| `test_build.py` | Placeholder mocks parse to 50 questions. Blueprint counts match. A 21/29 split, a missing week, a bad ID order, an unknown revisit target and a skewed answer spread are each rejected with the ID. `mock-01.html` and `mock-02.html` are written. `deck.html` holds both mocks. The stand-alone file holds no lesson slides, and its links are only `#…` or `deck.html#…`. `--mock 1` works. |
| `core.test.js` | Mock IDs (`describe`, `parseHash`). Start, answer, clear, flag and submit. Score by week and by part. A timed attempt past its deadline restores as submitted with `timeUp`. History is capped at 10. Malformed saved data becomes an empty state. |
| `mock.test.mjs` *(new, e2e)* | An untimed attempt: answer, flag and clear, see the map states, reload and keep the answers. The submit dialog lists blank questions. The results numbers match the chosen answers. Review shows the marks, the explanation and a lesson link, and Back returns to the mock question. A timed attempt with `page.clock` fast-forwarded past 2:00:00 does not submit itself, shows "Over by", and its results report the time used. The clock does not count while the page is closed. Nothing is revealed before submitting. `mock-01.html` works offline and its links point to `deck.html`. The outline lists both mocks. At 390 and 360 px there is no horizontal overflow, and the map wraps and Submit stays reachable. No page errors anywhere. |
| Screenshots | At 1600×900 and 390 px: the start page, a question (blank, answered, flagged), the submit dialog, the results and a review. |

The existing suites stay green: `npm --prefix deck test` and `npm --prefix deck run e2e`.

## Delivery plan

Work is done on the branch `feat/mock-exams`, with one focused commit per step, and merged with `--no-ff`.

1. **Source.** Generate the placeholder `mock-01.md` and `mock-02.md`, and replace "Next: mock exams" in `docs/html-slide-spec/README.md` with the mock question format and a link here. *(docs(slides))*
2. **Build.** Parse and validate the mocks (the split, blueprint and answer-spread rules), build the `mocks` payload and its `lessons` map, write `mock-0N.html`, include the mocks in `deck.html`, and add `--mock`. Add the build tests. *(feat(build))*
3. **Core.** Add the mock IDs, attempt state, scoring and restore to `core.js`, with Node tests. *(feat(shell))*
4. **Shell.** Add `mock.js` (start, questions, submit, clock, results, review), the separate storage key, the outline, header and footer integration, the stand-alone file mode, and the CSS. *(feat(shell))*
5. **Browser tests and screenshots.** Add `mock.test.mjs` and its `e2e` script entry, and review the screenshots. *(test(shell))*
6. **Documents.** Update the README (deck section, next steps), CLAUDE.md and AGENTS.md together (files, commands, routes), and set this document's status to built. *(docs(readme))*
7. **Content phase (separate task).** Write Mock 1's real questions, then Mock 2's, add the audit checkpoints, and set each `Status` to `ready`.

Steps 1–6 produce working mocks with placeholder questions. Step 7 changes only Markdown.

## Calls made in this document

These are my calls, not user decisions. Any of them can be changed.

- Approach A: a mock page type in the shared shell.
- Clock details within the user's rules: a gap of more than 2 minutes between ticks is not counted, a hidden tab keeps counting, and announcements are made at 10 minutes left and at zero.
- Feedback only after submission, as the slide spec's mock plan already said.
- No week labels or lesson links during an attempt.
- The English toggle stays available during an attempt.
- Questions in course order. Blueprints 7/8/8/7 and 10/10 for Mock 1, and 8/7/7/8 and 10/10 for Mock 2.
- The answer spread: each letter answers 10–15 of the 50 questions.
- The same block format as the weekly checks, including a feedback row for each wrong choice.
- A separate storage key, and Reset progress clears both keys.
- Stand-alone mock files link to `deck.html` for lessons.
- Routes `mN-title`, `mN-q01…q50` and `mN-results`, with the files `mock-0N.html` and `mock-0N.md`.
