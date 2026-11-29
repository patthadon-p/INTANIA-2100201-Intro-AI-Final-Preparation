# Course outline and problem set redesign

**Approved direction: Draft B — Study route.** The user selected B on 29 November 2026 for both the course outline and problem set. **Implemented** for all six weeks on branch `codex/study-route-migration` and merged into `main` on 29 November 2026 (merge `af13c2f`; [screenshots](implemented-b/)). This document is the production design brief for those surfaces. The interactive previews cover the [outline](outline-practice-drafts/index.html?draft=b&view=outline), [problem set](outline-practice-drafts/index.html?draft=b&view=practice), and [results](outline-practice-drafts/index.html?draft=b&view=results).

## What to build

### Full and quick outline

- Keep all six weeks visible in a compact rail on desktop. Use the active or most recently visited week as the initial selection when available. On phone, put a compact week chooser above the selected week. Choosing another week updates the content in place.
- Present the active week in three stages, **Learn → Recap → Practice**. Learn includes the week introduction and an expandable list of the week's real lesson titles in teaching order (twelve in most weeks, nineteen in Week 9 and fifteen in Week 10). Recap links to the existing summary. Practice shows the answered count and opens the first unanswered question. If every question has been checked, offer the week's results and let learners return to any question.
- Treat the stages as suggestions. A learner can open the recap, practice, or any lesson directly. Keep **Resume last slide** and the existing confirmed **Reset progress** in the full outline.
- The quick outline opens from a lesson or question. It gives the current week's introduction, lesson, recap, and practice links using the same three groups, plus an **Open full outline** link. Escape or Close returns focus to the trigger. Choosing a destination uses the actual deck route.

### Problem set

- Show one question at a time in a readable column. Above the question, show answered progress and a seven-question jump map. Each map item has a question number, a current-state indication and an accessible status that distinguishes unanswered, correct first try, missed first try, and marked. A learner can jump or skip without checking an answer.
- Place the **study companion** beside the question on desktop and below the answering controls on phone. Before checking, it offers the relevant lesson. After checking, it displays feedback for the checked answer, the correct answer with its reasoning, and any second relevant lesson. After a retry, it shows the first-answer scoring explanation where relevant.
- Show explicit labels for the checked choice and correct answer. Use native radio buttons for A–D, one **Check answer** action, and an independent **Mark for review** toggle. Keep the **English / ภาษาไทย** switch on the question and switch that question's feedback and companion copy with it.
- Use the existing lesson revisit flow. **Back to check** returns to the exact question with its selected choice, latest feedback, first score, review mark, and session language intact. Keep Previous, Next, and an easy way to reach results even when questions remain unanswered.

### Results and review

- Show first-try correct, answered, unanswered, and marked counts. Group question rows into **Missed first try**, **Unanswered**, and **Correct first try**. Use the related lesson headline or a faithful topic label alongside each question number. A review mark can appear in any group.
- Provide direct paths for missed, unanswered, and marked questions. Within a review group, keep the answer and feedback in view after checking. Use Previous and Next to move among the group's items, with a clear return to results. When a group is empty, tell the learner what is available and keep the other actions usable.
- Keep results as the existing state of the seventh check. Support opening and returning to that state from the new review controls. Preserve Next week or Course outline at the end.

### Appearance and responsive design

- Use B's palette on outline, practice, and results surfaces. Paper `#F1F6F4`, white `#FFFFFF`, ink `#142E2B`, teal `#146454`, mist `#E2F0EB`, rule `#CEDFD9`, dark week rail `#153B34`.
- Use a readable, responsive page layout with a main content width around 1232 CSS px and a narrower question measure. Preserve the local English/Thai font treatment shown in B for these surfaces, with local fallbacks. Use the approved Draft C layout and typography for lesson slides.
- At 390 and 360 CSS px, let the prompt, choices, companion and navigation flow vertically. Keep question jumps and language switching usable, with comfortable line spacing for Thai, visible keyboard focus, and touch targets at least 44 × 44 CSS px. Let the question map wrap when it needs room. Keep question choices, feedback, and next actions visible without horizontal scrolling.

### Production behavior

- Apply B to the shared shell across all six built weeks. The academic storyboards, exact Thai/English questions, choices, explanations and revisit targets remain the source of truth.
- Preserve existing week/lesson/check hashes, browser Back and Forward, the saved progress key `deck-2100201-v1` and its schema, first-answer scoring, session language, marking, confirmed reset and operation when storage is unavailable. Link original slides through the existing router.
- Keep the current build producing a self-contained offline HTML deck and the individual week files. Integrate B into the maintained shell and checks source. The gallery supplies visual examples and sample interactions for review.

### Acceptance

- All six weeks appear in both outlines, and every original lesson, recap, and check is reachable. Resume and deep links work after rebuilding. Verify that a question with a second linked lesson can return from either lesson.
- Check a wrong answer, switch languages, review its lesson, return, and retry with the correct choice. Feedback changes, the first score stays fixed, and the mark and language survive. Use the map to jump to a question that has yet to be checked.
- Verify the grouped results with no answers, partial answers, and all answers checked. Counts and review actions agree with actual stored state.
- Run `npm --prefix deck test` and `npm --prefix deck run e2e`. Verify the rebuilt combined file directly offline. Review desktop and phone screenshots of the full outline, quick outline, unanswered and checked questions, grouped results, and a long Thai prompt.

## What the deck made difficult before the migration

This section describes the deck as it was before the study route replaced its outline and problem set. The prototype review used `fbb996c`, where all six weeks were built. In that combined deck, one expanded week occupied about 558 CSS px on a 1440 × 900 viewport. Opening an early week pushed later weeks down. The standalone outline and the outline drawer used the same nested link groups. Start the migration from the latest local `main` and inspect the current shared shell before editing.

A practice question currently tells you its position and lets you move forward or back. An unanswered or marked question elsewhere in the set requires sequential navigation or a trip through the outline. The results screen lists “Check 1,” “Check 2,” and so on, so finding the concept you missed requires opening those rows. Full answer feedback lives behind a separate explanation action. On the largest screens the question uses a very wide text measure, which makes dense Thai prompts harder to track.

The redesign puts finding a relevant lesson, choosing where to practice, understanding feedback, and returning to the exact question first.

## Alternatives considered

| Draft | Outline and quick outline | Problem set and results | Best fit and tradeoff |
| --- | --- | --- | --- |
| **A · Week library** | All six weeks appear in a compact grid above one chapter detail. Its introduction, twelve lessons, recap, and practice have clear entry points. In practice, Outline opens a quick view for the current week. | One focused question at a time. The seven-question map shows the current, checked, missed, unanswered, and marked questions. Feedback appears beneath the answers. Results link to the idea behind each question. | A familiar default for students who think by week. The grid and chapter details occupy more vertical space on phone. |
| **B · Study route (selected)** | A week rail and three steps present Learn, Recap, then Practice. The twelve lesson links expand within Learn. The next unfinished question starts the practice session. | One question and a study companion. Before checking, the companion can open the relevant lesson. After checking, it displays the explanation, with the mobile companion below the answers. Results group missed, unanswered, and correct-first-try questions. | Best for a student who wants a suggested study order. It takes an additional expansion to scan every lesson. |
| **C · Topic index** | A searchable index uses real lesson headings, glossary terms and question prompts. Switch between Lessons and Questions. A blank search browses a chosen week. A typed search covers all six, including Thai text where available. | A scrollable worksheet shows all seven questions in one page. A numbered jump list gets you to any item. Each question checks independently and reveals its own explanation. Results have status filters. | Best when students know the concept they want to practice. Several long questions make the worksheet longer on mobile. |
| **D · Review desk** | The selected week shows an unfinished-work summary and a direct route to unanswered questions. The week list shows answered counts, with the current chapter details below. | A filterable question queue for all, missed, marked, and unanswered. The phone hides the queue behind a disclosure to give the question room. A question stays visible after checking, and the session can continue to the next queued item. Results reuse the same filters. | Best for the second pass before an exam. New students have less progress to act on, so week and lesson browsing remain available. |

## Prototype references

| Draft | Course outline | Problem set | Results |
| --- | --- | --- | --- |
| A | [Open](outline-practice-drafts/index.html?draft=a&view=outline) | [Try](outline-practice-drafts/index.html?draft=a&view=practice) | [See](outline-practice-drafts/index.html?draft=a&view=results) |
| B | [Open](outline-practice-drafts/index.html?draft=b&view=outline) | [Try](outline-practice-drafts/index.html?draft=b&view=practice) | [See](outline-practice-drafts/index.html?draft=b&view=results) |
| C | [Open](outline-practice-drafts/index.html?draft=c&view=outline) | [Try](outline-practice-drafts/index.html?draft=c&view=practice) | [See](outline-practice-drafts/index.html?draft=c&view=results) |
| D | [Open](outline-practice-drafts/index.html?draft=d&view=outline) | [Try](outline-practice-drafts/index.html?draft=d&view=practice) | [See](outline-practice-drafts/index.html?draft=d&view=results) |

The gallery is a snapshot of the deck at `fbb996c`: all six built weeks, 72 lesson headings (twelve per week at that time) and 42 real Thai/English questions. Use the three comparison tabs to see each screen family across all four drafts. It starts with sample Week 9 progress so missed and marked states are available immediately. The draft selector keeps demo answers in the current page session. Reloading starts from the sample again, and Reset demo progress restores that sample. An original-slide link opens the local built file from the lesson preview in a separate tab.

To compare the feedback flows, start with Week 9, Question 4. Choose A and check it, then choose D and check again. Open the linked lesson and close it to return to the answer. Open Review and see that the first attempt still counts. This route demonstrates the experience without adding or changing a practice question.

## Workspace files

- [Interactive comparison](outline-practice-drafts/index.html)
- [Desktop comparison image](outline-practice-drafts/previews/comparison.png)
- [Problem set comparison image](outline-practice-drafts/previews/comparison-practice.png)
- [Approved B outline on desktop](outline-practice-drafts/previews/b-outline.png) · [Approved B outline on phone](outline-practice-drafts/previews/b-outline-phone.png) · [Approved B results](outline-practice-drafts/previews/b-results.png)
- [Draft A practice](outline-practice-drafts/previews/a-practice.png) · [Draft B practice](outline-practice-drafts/previews/b-practice.png) · [Draft C practice](outline-practice-drafts/previews/c-practice.png) · [Draft D practice](outline-practice-drafts/previews/d-practice.png)
- [Draft A phone](outline-practice-drafts/previews/a-practice-phone.png) · [Draft B phone](outline-practice-drafts/previews/b-practice-phone.png) · [Draft C phone](outline-practice-drafts/previews/c-practice-phone.png) · [Draft D phone](outline-practice-drafts/previews/d-practice-phone.png)

The gallery was built with `python docs/ux-ui/outline-practice-drafts/build.py` from the repo root, and `node docs/ux-ui/outline-practice-drafts/review.mjs` regenerated the screenshots and exercised the prototypes in installed Chrome. `build.py` expects twelve lessons in every week, so it now stops at Week 9, which has nineteen (Week 10 has fifteen), and no longer rebuilds the gallery from the current deck. The committed `index.html` and screenshots remain the record of the drafts.
