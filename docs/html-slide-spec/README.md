# Interactive HTML slide specification

**Course:** 2100201 Introduction to Artificial Intelligence, teaching Weeks 8–13  
**Audience:** Engineering students, especially peers in Environmental and Sustainability Engineering. Assume basic algebra and no machine-learning background.  
**Status:** Storyboard and source review for approval. The deliverables in this folder are Markdown specifications.

The deck should feel like an illustrated engineering field notebook. Use the same visual vocabulary throughout: labelled measurements, small datasets, annotated figures, and a result learners can check. Give the meaning of each technical term at first use. Make each screen useful when opened directly, without an instructor explaining the preceding slide. Design for a static HTML deck with project-local assets and browser-local progress, so learners can use a shared copy independently of the presenter.

## Deck map

Each week contains **12 content slides**, one title, one conclusion, and **seven separate conceptual check cards**. The deck has **72 content slides and 42 bilingual questions**. Title, conclusion, and checks sit outside the content count.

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

| Role | Specification |
| --- | --- |
| Typeface | **TH SarabunPSK** regular and bold for English and Thai, including UI and diagrams. This is the family name verified from the local font files. Use real bold and live text. Set font support for math symbols as a glyph fallback only. |
| Font delivery | In the later build, resolve the installed faces for local use. For a shareable copy, use project-local regular and bold font assets after verifying their redistribution terms, with TH SarabunPSK available without relying on the lecturer’s machine. The review package contains no binaries. Verify both weights and Thai marks in the browser during implementation. |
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
| Concept check | Show one prompt per card, default English, with **Show answer**, then a short explanation and **Got it / Review again**. Use self-assessment and a revisit link to the relevant content slide. Permit a reveal without typing. The explanation must make sense without a live lecturer. |
| End of check | **Next** from the seventh card opens the week’s end panel, even if some cards were skipped. Show reviewed, unanswered, and marked-for-review counts. Offer **Review marked** and **Next week** (Weeks 8–12) or **Course outline** (Week 13). No score or correctness estimate is inferred from self-assessment. |

Follow **predict or inspect → act → reveal → explain** for the hands-on slides. A learner may step through or reveal the next state immediately. Each state has a short caption, such as “New centers: 1 and 9.” Use click/keyboard controls for all examples, with drag or hover as optional shortcuts. **Reset** in the example restores its starting data, labels, and prompt while preserving general slide progress. For precomputed views, make the dataset, parameters, and seed fixed and disclose which controls switch snapshots. All teaching content is readable without autoplay, a device sensor, or a live model.

## Navigation

- **Course outline:** Open from any slide. Show all six weeks and the title, content, conclusion, and check list for the active week. Each row exposes an ordinary link with a readable label.
- **Sequential:** Persistent **Previous** and **Next** follow title → content 01–12 → conclusion → checks 01–07 → end panel. The end panel is a state of the last check, so it adds no slide. On the first and last page of the whole deck, provide a clear return to the outline. Show the current location, such as “Week 10 · Content 4 of 12” or “Week 10 · Check 2 of 7.”
- **Direct links:** Use the precise storyboard IDs, such as `#w10-title`, `#w10-c04`, `#w10-summary`, and `#w10-q02`. The deck landing route is `#outline`. Browser Back and Forward restore the route. An unknown fragment returns to the outline with a short message.
- **Revisit:** A question’s **Review this idea** opens its first mapped teaching slide with **Back to check** visible. If another target is listed, put a second topic link by the explanation. Returning restores that exact question’s reveal and self-assessment state. A direct content link normally opens with its original visual starting state.
- **Keyboard:** Tab reaches every control in reading order. Left/Right arrows navigate slides only when focus is on the slide shell or another non-editable area and a widget is not handling those keys. Escape closes the open drawer or dialog and returns focus to its trigger. On slide navigation move focus to the destination heading or prompt. No shortcut is required for completion.
- **Resume:** The outline offers **Resume last slide** when a previous position exists. Save progress locally in the browser when available. If storage is blocked, the deck still works for the active session. A shared deep link opens its own target before any resume action. A separate **Reset progress** asks once before clearing assessment marks and last position.

## Thai and English question behavior

Every conceptual check card carries a visible language button reading **ภาษาไทย** while the English prompt is active and **English** while the Thai prompt is active. The button is adjacent to the prompt and shows which version it will switch to. Each question opens in English on first view. Toggling applies to the current card and preserves selection, reveal, and self-assessment state. On revisiting that card in the same session, retain its chosen language. The deck chrome and teaching slides are primarily English.

Switch the prompt, the answer and rationale together. If a later revision introduces answer choices or hint text, translate those with the same toggle. Keep the same question ID, data, notation, and intended answer in both languages. Set the correct language on the question region, give the switch an accessible name, and keep focus on it after a switch. Use live text so Thai wraps and scales. The weekly tables contain the exact question and answer copy. Content controls expose steps, alternate settings, or explanations without judging a learner’s choice. Any newly introduced question or answer-check interaction must have both language versions and the same toggle.

## Build acceptance criteria

These checks apply to a future implementation.

- Every weekly route includes all 12 content IDs in order, one title, one conclusion, and seven check IDs. Review links land on content IDs and return to the originating check.
- Each check opens in English in a new session. Switching before and after an answer reveal changes the visible language, keeps the question identity and state, and leaves other cards’ default intact.
- Keyboard-only use covers navigation, outline, source panel, all interaction states, and the full check flow. Source panels and dialogs announce focus changes and close with Escape.
- At wide and narrow widths, the question, figure, controls, and Thai text are readable and not clipped. Verify regular and bold TH SarabunPSK, long Thai answers, keyboard focus, and high-contrast text. Respect reduced-motion settings, use shape/label in addition to color, and provide a text/data view for every visual result.
- Each main visual and quiz revisit agrees with its storyboard. Verify arithmetic against the source audit and identify synthetic or supplemental examples in the source drawer. Weeks 8 and 9 show unavailable slides as such. The exam statement applies to the lecturer’s dense-network and CNN portion only.

For the first implementation pass, use Week 9 to prove navigation, the language switch, and the reusable diagram pattern. Then test the same shell with Week 12’s denser grid before producing the rest of the deck.
