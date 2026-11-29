# Week 9 · Decision trees

[Shared design and navigation](README.md) · [Week 9 knowledge pool](../../week-09-decision-tree/knowledge-pool.md) · [Lecture transcript](../../week-09-decision-tree/video_transcript.txt) · [Friend’s exam recap, §4](../../2100201_Final_Exam_Knowledge_Base.md) · [Terms](#terms--คำศัพท์)

## Title

`w09-title` **Decision trees**  
Hook: “Both rules split the four reports in half. Only one sorts them by outcome.” Show four sample cards above two folded branches labeled “Sensor flag” and “Morning shift”. Use the campus lab’s fictional records to connect a prediction path, the choice of a split and evidence that the tree generalizes. T 521–575, 601–663; K §4.2; S.

## Main content

T = local transcript line numbers. K = section in the friend’s secondary recap. S = invented case, teaching visual or supplemental method. Spell out R (Recheck) and U (Routine) at first use. Toy readings have no regulatory interpretation.

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w09-c01 | A labeled report has inputs and an outcome | Four cards list ID / flagged / morning / outcome: A yes/yes/R, B yes/no/R, C no/yes/U, D no/no/U. A fifth card E has measurements and a covered outcome. | Select **Separate inputs and label**. Bracket flag and shift as candidate predictors, outline the known outcomes as training labels and leave E’s outcome blank for prediction. IDs identify the cards. | T 10–46, 1328–1345, 1380–1405; K §4.1; S |
| w09-c02 | Follow one report from root to leaf | Draw a separate, given rule: “Flag present” at the root. Yes → Recheck. No → “Reading > 5”; its Yes → Recheck, No → Routine. Start with an unflagged report at 5. | Step along No → No → Routine. Change the reading to 6 and step along No → Yes → Recheck. Tag root, internal node, branch and leaf as each is visited. The equality case takes the lower branch. | T 10–96, 1328–1345; K §§4.1, 4.3; S |
| w09-c03 | Two trees can fit the same records | Return to A–D. Tree 1 splits on flag once. Tree 2 splits on shift first and tests flag in both children. Give the feature-test nodes square outlines and each leaf a class label. | Run A–D through each tree. Both predict all four labels. Tree 1 uses one test per report and Tree 2 uses two. Growing a tree greedily chooses a locally promising split without guaranteeing the smallest possible tree. | T 170–329; K §§4.1–4.2; S |
| w09-c04 | Entropy measures the mix of labels | Eight label tiles sit over a binary entropy curve. The x-axis is “fraction Recheck”, the y-axis is “entropy, bits”. Start at 0 R, 8 U. | Set R count to 0, 2, 4, 6 or 8. Highlight H = 0, .811, 1, .811 or 0 respectively. Expand “H = −Σ p log₂ p”. A missing class contributes zero; equal proportions give the greatest binary uncertainty. | T 330–370, 436–515; K §4.2; S |
| w09-c13 | Compute entropy from counts | A class table starts with 2 Recheck and 6 Routine. | Check a decimal answer or step through proportions, base-2 log terms and the sum. Switch to a pure node or three classes. Expected results are 0.811, 0 and 1.5 bits. | T 330–520; K §4.2; S |
| w09-c05 | Compare what each split leaves behind | Place A–D in a mixed parent above two labeled branch bins. Toggle between Flag and Morning. Keep the parent entropy of 1 bit visible. | Sort the four cards. Flag puts A+B and C+D together, giving child entropies 0 and 0. Morning puts A+C and B+D together, giving 1 and 1. Equal branch sizes still allow very different label mixtures. | T 521–575, 601–663; K §4.2; S |
| w09-c06 | Give the larger child its share | Switch to eight reports: four R, four U. A split sends 2 R left and 2 R + 4 U right. Display child entropies 0 and .9183 on two equal-width cards. | Select **Weight by reports**. Cards resize to 2/8 and 6/8 of the row. Weighted remainder = ¼ × 0 + ¾ × .9183 ≈ .689 bits. Equal weighting would give .459 bits and understate uncertainty. | T 529–570, 718–799; K §4.2; S |
| w09-c07 | Select the greatest reduction in entropy | A gain ledger has columns Parent, Weighted children and Gain. For A–D, Flag starts at 1 and leaves 0; Morning starts at 1 and leaves 1. Keep Gain closed. | Open **Subtract**. Flag gains 1 bit and Morning gains 0, so choose Flag. A second ledger line for the eight-report split gives 1 − .689 ≈ .311 bits. Compare competing candidates on the same parent. | T 624–722, 815–860; K §4.2; S |
| w09-c08 | Grow only the branch that still needs work | Reuse the eight-report tree. The left child holds 2 R. The right holds 2 R + 4 U. In that child, the two R have a high reading and the four U have a low reading. | Expand **Right child** to show two pure leaves. Switch to **Stop at depth 1** to collapse them into a Routine leaf by majority (4/6). The next split is evaluated using only the reports that reached that node. | T 850–1022, 1206–1226; K §§4.1–4.2, 4.4; S |
| w09-c09 | Gain ratio accounts for the number and sizes of branches | For A–D, draw Flag as two branches of two and ID as four branches of one. Both split into pure leaves and both have IG = 1 bit. | Reveal **Branch-size entropy**. Flag has 1 bit; ID has 2. Gain ratios IG / branch-size entropy are 1 and ½. Route a fresh ID E to show the ID split has no learned branch for E. | T 1028–1105; K §4.3; S |
| w09-c10 | Gini measures impurity on a different scale | Stack two plots of the same binary class mix with separate scales. Entropy runs 0–1 bit and Gini runs 0–.5. Both start at a pure node. | Move the shared cursor to 25% then 50% R. Read H ≈ .811 then 1 and Gini = .375 then .5. Reveal “Gini = 1 − Σ p².” Use the same criterion for all candidates when comparing their weighted impurity reductions. | T 1106–1121, 1231–1326; K §§4.2–4.3; S |
| w09-c14 | Compute Gini from counts | A class table starts with 2 Recheck and 6 Routine. The sum of squared proportions is subtracted from one. | Check the arithmetic and try the 3:5, pure and three-class examples. Gini is 0.375, 0.46875, 0 and 0.625, respectively. | T 1106–1121, 1231–1326; K §§4.2–4.3; S |
| w09-c15 | Choose a split from a count table | Parent 8 R and 4 U. A sends (4, 0) and (4, 4). B sends (7, 2) and (1, 2). | Enter both weighted remainders, then reveal class proportions, weights and gain in stages. A has information gain about 0.252 bits and Gini reduction about 0.111. | T 521–799, 1106–1121; K §§4.2–4.3; S |
| w09-c11 | A larger tree can learn training quirks | Three fictional depth settings 1, 2, 4 show training accuracy 75%, 90%, 100%. Keep their validation scores covered. A thumbnail shows a deep branch isolating a single report. | Reveal validation scores 70%, 85%, 65% on the same held-out reports. Select depth 2. Animate a growth cap at depth 2 for pre-pruning, then a grown branch being removed for post-pruning. Use validation performance when choosing the tree. | T 1121–1229; K §4.4; S |
| w09-c12 | Read a fitted tree like a small program | A diagram labels the Python lecture workflow “four Iris measurements + species → fit tree → inspect thresholds and class counts.” Beside it, show the separate water rule `flagged or reading > 5`. | Step through (true, 2), (false, 5), (false, 6). Highlight the tested condition, the matching branch and each output: Recheck, Routine, Recheck. A fitted tree can be inspected one prediction at a time. | T 1328–1417, 1480–1517, 1600–1626; K §§4.1, 4.4; S |
| w09-c16 | Find a threshold in 48 reports | Plot one marker per training report and shade the side that takes the threshold’s Yes branch. | Compare adjacent reading midpoints and the Flag and Shift tests. The best Gini split is at 5.5, with counts (4, 20) and (17, 7) and a reduction of about 0.147. | T 850–1027, 1240–1326; K §§4.2–4.3; S |
| w09-c17 | Grow a tree one node at a time | Start at the root and inspect each selected node’s training subset. | Preview a candidate or the greedy best choice, apply it, then inspect either child. Undo to try another rule. Stop at a pure, capped or unsplittable node. | T 850–1027, 1121–1229; K §§4.1–4.4; S |
| w09-c18 | Trace a report through a deeper tree | Show a fitted depth-3 tree with counts at each node and one report to trace. | Step through equality at 5.5 to a Recheck leaf (4 R, 2 U). For V21, the tree predicts Routine from (1 R, 5 U). Reveal the held-out Recheck label after following the path. | T 10–96, 1328–1417; K §§4.1, 4.4; S |
| w09-c19 | Does a deeper tree help? | Compare depth caps 1 to 4 on 48 training and 24 held-out reports. | Predict a cap, reveal the scores and inspect V14. Training improves from 43/48 at depth 3 to 45/48 at depth 4, while validation decreases from 22/24 to 21/24. | T 1121–1229; K §4.4; S |

Use fixed rows, scores and branch ordering throughout. Each activity has **Reset** to its first view. In the split visual, selecting a card highlights where the active rule sends it. **Show sorted groups** reveals all paths. Allow keyboard stepping through each applied rule.

## Week conclusion

`w09-summary` **A tree makes two kinds of decisions.** On one slide, join a training strip “Flag gains 1 bit → choose Flag” to a prediction strip “Report B is flagged → Recheck.” A final validation inset displays “depth 2: 85%; depth 4: 65%” from the separate depth experiment. Caption: “Choose splits on training reports, trace predictions one branch at a time and choose tree size on held-out reports.”

**Conclusion evidence:** The gain, routing, and validation panels recap w09-c07, w09-c02 and w09-c11 respectively. The Report B path ends at the same Recheck leaf used in the worked training example.

## Conceptual exercises

Seven four-choice checks in the shared [question format](README.md#question-format). Each card opens in Thai, and **English** switches the whole card. Select a choice and press **Check answer**: the study companion then shows the feedback for that choice and the explanation. The companion's **Review this lesson** opens the revisit slide, and **Back to check** returns to the same card.

### w09-q01 · Answer C · Revisit w09-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้นไม้ตัดสินใจต้นหนึ่งทดสอบที่ root ว่า “มีสัญญาณเตือนหรือไม่” (ใช่ → ตรวจซ้ำ) ถ้าไม่ใช่ จะทดสอบต่อว่า “ค่าที่อ่านได้ > 5 หรือไม่” (ใช่ → ตรวจซ้ำ, ไม่ใช่ → ปกติ) ตัวอย่างที่ไม่มีสัญญาณเตือนและอ่านค่าได้ 5 พอดี จะไปถึง leaf ใด | A tree tests “Flag present?” at the root (Yes → Recheck). If No, it tests “Reading > 5?” (Yes → Recheck, No → Routine). An unflagged sample reads exactly 5. Which leaf does it reach? |
| A | ตรวจซ้ำ เพราะค่า 5 ถึงเกณฑ์ของการทดสอบ “ค่าที่อ่านได้ > 5” แล้ว | Recheck, because 5 meets the threshold of the “Reading > 5” test |
| B | ตรวจซ้ำ เพราะตัวอย่างที่ไม่มีสัญญาณเตือนจะไปทางกิ่ง “ใช่” ของ root | Recheck, because an unflagged sample takes the root’s Yes branch |
| C | ปกติ เพราะทั้ง “มีสัญญาณเตือน” และ “ค่าที่อ่านได้ > 5” เป็นเท็จ | Routine, because “Flag present” and “Reading > 5” are both false |
| D | ไม่ถึง leaf ใดเลย เพราะค่าที่เท่ากับเกณฑ์ไม่มีกิ่งให้ไป | It reaches no leaf, because a value equal to the threshold has no branch |
| Why C | ตัวอย่างไม่มีสัญญาณเตือน จึงไปทางกิ่ง “ไม่ใช่” ที่ root และเนื่องจาก 5 ไม่มากกว่า 5 จึงไปทาง “ไม่ใช่” อีกครั้งและถึง leaf “ปกติ” | The sample has no flag, so it takes No at the root. 5 is not greater than 5, so it takes No again and reaches Routine. |
| If A | “> 5” คือมากกว่าอย่างเดียว (strict) ค่า 5 ไม่มากกว่า 5 การทดสอบจึงเป็นเท็จ และตัวอย่างไปทางกิ่ง “ไม่ใช่” | “> 5” is a strict test. 5 is not greater than 5, so the test is false and the sample takes the No branch. |
| If B | กิ่ง “ใช่” ของ root มีไว้สำหรับตัวอย่างที่มีสัญญาณเตือน ตัวอย่างนี้ไม่มี จึงไปทาง “ไม่ใช่” แล้วไปทดสอบค่าที่อ่านได้ต่อ | The root’s Yes branch is for flagged samples. This sample is unflagged, so it goes to No and on to the reading test. |
| If D | ทุกการทดสอบมีผลลัพธ์สองทางเสมอ ทุกตัวอย่างจึงไปถึง leaf หนึ่งใบพอดี ค่าที่เท่ากับเกณฑ์ทำให้ “> 5” เป็นเท็จ | Every test has two outcomes, so every sample reaches exactly one leaf. A value equal to the threshold makes “> 5” false. |

### w09-q02 · Answer A · Revisit w09-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้นไม้สองต้นทำนายรายงานในชุดฝึก (training set) ทั้งสี่ฉบับได้ถูกต้อง ต้นที่ 1 ใช้การทดสอบหนึ่งครั้งต่อรายงาน ส่วนต้นที่ 2 ใช้สองครั้ง ข้อใดถูกต้อง | Two trees predict all four training reports correctly. Tree 1 uses one test per report and Tree 2 uses two. Which statement is correct? |
| A | ต้นที่ 1 เรียบง่ายและไล่ตามได้ง่ายกว่า แต่ทั้งสองต้นยังต้องทดสอบกับรายงานใหม่ที่ทราบคำตอบ | Tree 1 is simpler to trace, but both trees still need testing on new labeled reports |
| B | ต้นที่ 1 รับประกันได้ว่าเป็นต้นไม้ที่เล็กที่สุดที่เป็นไปได้ จึงไม่ต้องตรวจสอบอะไรเพิ่ม | Tree 1 is guaranteed to be the smallest possible tree, so no further check is needed |
| C | ทั้งสองต้นจะทำงานกับรายงานใหม่ได้ดีเท่ากัน เพราะความแม่นยำบนชุดฝึกเท่ากัน | Both trees will do equally well on new reports, because their training accuracy is equal |
| D | ต้นที่ 2 จะทำนายรายงานใหม่ได้ดีกว่า เพราะการทดสอบที่มากกว่าเก็บข้อมูลได้มากกว่าเสมอ | Tree 2 will predict new reports better, because more tests always capture more information |
| Why A | เมื่อทำนายชุดฝึกได้เหมือนกัน ต้นที่ใช้การทดสอบน้อยกว่าเรียบง่ายกว่าและน่าเลือกกว่า แต่ความแม่นยำบนชุดฝึกอย่างเดียวไม่ได้บอกว่าต้นไม้จะทำงานกับรายงานใหม่ได้ดีแค่ไหน | With the same training predictions, the tree with fewer tests is simpler and preferred. Training accuracy alone does not show how a tree will do on new reports. |
| If B | การสร้างต้นไม้แบบ greedy เลือก split ที่ดี ณ แต่ละโหนด ไม่ได้รับประกันว่าจะได้ต้นที่เล็กที่สุด และต้นที่เล็กก็ยังต้องทดสอบกับข้อมูลใหม่ | Greedy tree growing picks a good split at each node without guaranteeing the smallest tree, and a small tree still needs testing on new data. |
| If C | ความแม่นยำบนชุดฝึกที่เท่ากันไม่ได้บอกอะไรเกี่ยวกับข้อมูลใหม่ ต้องใช้รายงานที่แยกไว้ (held-out) และทราบคำตอบจึงจะเห็นว่าต้นไม้ generalize ได้ดีแค่ไหน | Equal training accuracy says nothing about new data. Only held-out reports with known labels show how well each tree generalizes. |
| If D | การทดสอบที่เพิ่มขึ้นอาจไปจำลักษณะเฉพาะของชุดฝึก (overfit) จึงไม่ได้ทำให้ทำนายข้อมูลใหม่ได้ดีขึ้นเสมอไป | Extra tests can fit quirks of the training rows (overfitting), so they do not always improve predictions on new reports. |

### w09-q03 · Answer B · Revisit w09-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | รายงาน A–D มีสองฉบับที่ต้องตรวจซ้ำ (A, B) และสองฉบับที่ปกติ (C, D) การแบ่งตามสัญญาณเตือนได้กลุ่ม {A, B} และ {C, D} ส่วนการแบ่งตามกะเช้าได้ {A, C} และ {B, D} ทั้งสองแบบได้กลุ่มละสองฉบับ ทำไมการแบ่งตามสัญญาณเตือนจึงลดความไม่แน่นอนได้มากกว่า | Reports A and B are Recheck, and C and D are Routine. Splitting on Flag gives {A, B} and {C, D}. Splitting on Morning gives {A, C} and {B, D}. Both make two groups of two. Why does Flag remove more uncertainty? |
| A | การแบ่งตามสัญญาณเตือนได้กลุ่มที่ใหญ่กว่า entropy ของแต่ละกลุ่มจึงมีน้ำหนักมากกว่า | Flag makes larger groups, so each group’s entropy carries more weight |
| B | แต่ละกลุ่มของสัญญาณเตือนมีคลาสเดียว ส่วนแต่ละกลุ่มของกะเช้ามีคลาสละหนึ่งฉบับ | Each Flag group holds one class, while each Morning group holds one report of each class |
| C | สัญญาณเตือนอยู่คอลัมน์แรกของตาราง จึงได้ information gain มากกว่าตามกฎ | Flag is the first column in the table, so it gets the larger information gain by rule |
| D | กะเช้าลดความไม่แน่นอนได้มากกว่า แต่เลือกสัญญาณเตือนเพราะวัดได้ง่ายกว่า | Morning removes more uncertainty, but Flag is preferred because it is easier to measure |
| Why B | กลุ่มของสัญญาณเตือนเป็นกลุ่มบริสุทธิ์ (pure) entropy ถ่วงน้ำหนักจึงเป็น 0 และได้ information gain 1 บิต ส่วนกลุ่มของกะเช้าผสมกัน 50–50 entropy ถ่วงน้ำหนักยังเป็น 1 บิต จึงได้ gain 0 | Flag’s groups are pure, so their weighted entropy is 0 and the gain is 1 bit. Morning’s groups are 50–50, so their weighted entropy stays at 1 bit and the gain is 0. |
| If A | ทั้งสองแบบแบ่งเป็นกลุ่มละสองฉบับเท่ากัน ขนาดและน้ำหนักของกลุ่มจึงเท่ากัน สิ่งที่ต่างกันคือการผสมกันของคลาสในแต่ละกลุ่ม | Both splits make two groups of two, so the group sizes and weights are identical. The difference is the mix of labels inside each group. |
| If C | ลำดับคอลัมน์ไม่มีผล ต้นไม้เปรียบเทียบตัวเลือกจาก entropy ที่เหลือหลังแบ่ง ซึ่งเป็น 0 บิตสำหรับสัญญาณเตือนและ 1 บิตสำหรับกะเช้า | Column order has no effect. A tree compares candidates by the entropy they leave: 0 bits for Flag and 1 bit for Morning. |
| If D | การแบ่งตามกะเช้าทำให้แต่ละกลุ่มผสมกันเท่าๆ กัน entropy ถ่วงน้ำหนักเป็น 1 บิต information gain จึงเป็น 0 ส่วนสัญญาณเตือนได้ gain เต็ม 1 บิต | Morning leaves each group evenly mixed, with a weighted entropy of 1 bit, so its information gain is 0. Flag gains the full 1 bit. |

### w09-q04 · Answer D · Revisit w09-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | รายงานแปดฉบับแบ่งเป็นตรวจซ้ำสี่ฉบับและปกติสี่ฉบับ (entropy ของโหนดแม่ = 1 บิต) การแบ่งครั้งหนึ่งส่งตรวจซ้ำ 2 ฉบับไปทางซ้าย และส่งตรวจซ้ำ 2 ฉบับกับปกติ 4 ฉบับไปทางขวา entropy ของโหนดลูกขวาประมาณ 0.918 บิต information gain ของการแบ่งนี้เท่ากับเท่าใด | Eight reports are four Recheck and four Routine (parent entropy 1 bit). A split sends 2 Recheck left, and 2 Recheck and 4 Routine right. The right child’s entropy is about 0.918 bits. What is the information gain? |
| A | ประมาณ 0.541 บิต | About 0.541 bits |
| B | ประมาณ 0.689 บิต | About 0.689 bits |
| C | ประมาณ 0.082 บิต | About 0.082 bits |
| D | ประมาณ 0.311 บิต | About 0.311 bits |
| Why D | entropy ถ่วงน้ำหนักที่เหลือคือ (2/8) × 0 + (6/8) × 0.918 ≈ 0.689 บิต ดังนั้น information gain = 1 − 0.689 ≈ 0.311 บิต | The weighted remainder is (2/8) × 0 + (6/8) × 0.918 ≈ 0.689 bits, so the gain is 1 − 0.689 ≈ 0.311 bits. |
| If A | คำตอบนี้เฉลี่ยโหนดลูกสองโหนดเท่ากัน คือ 1 − (0 + 0.918)/2 ต้องถ่วงน้ำหนักแต่ละโหนดลูกตามสัดส่วนจำนวนรายงาน คือ 2/8 และ 6/8 | This averages the two children equally: 1 − (0 + 0.918)/2. Weight each child by its share of the reports, 2/8 and 6/8. |
| If B | 0.689 คือ entropy ถ่วงน้ำหนักที่เหลือหลังแบ่ง ต้องนำไปลบออกจาก 1 บิตของโหนดแม่ก่อนจึงได้ information gain | 0.689 is the weighted entropy left after the split. Subtract it from the parent’s 1 bit to get the information gain. |
| If C | คำตอบนี้ลบด้วย entropy ของโหนดลูกขวาโดยตรง คือ 1 − 0.918 โดยไม่คูณน้ำหนัก 6/8 | This subtracts the right child’s entropy directly, 1 − 0.918, without its 6/8 weight. |

### w09-q05 · Answer C · Revisit w09-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | สำหรับรายงาน A–D การแบ่งตามสัญญาณเตือนได้สองกิ่ง กิ่งละสองฉบับ ส่วนการแบ่งตามรหัสตัวอย่าง (ID) ได้สี่กิ่ง กิ่งละหนึ่งฉบับ ทั้งสองแบบได้ information gain 1 บิต gain ratio ของทั้งสองแบบเท่ากับเท่าใด | On reports A–D, Flag makes two branches of two reports, and sample ID makes four branches of one. Both have an information gain of 1 bit. What are their gain ratios? |
| A | สัญญาณเตือน ½ และ ID 1 เพราะทุกกิ่งของ ID เป็นกลุ่มบริสุทธิ์ | Flag ½ and ID 1, because every ID branch is pure |
| B | เท่ากับ 1 ทั้งคู่ เพราะ information gain เท่ากัน | Both 1, because their information gains are equal |
| C | สัญญาณเตือน 1 และ ID ½ เพราะ entropy ของขนาดกิ่งของ ID เท่ากับ 2 บิต | Flag 1 and ID ½, because ID’s branch-size entropy is 2 bits |
| D | สัญญาณเตือน 1 และ ID 2 เพราะ ID สร้างกิ่งมากกว่าสองเท่า | Flag 1 and ID 2, because ID creates twice as many branches |
| Why C | สัญญาณเตือนมีสองกิ่งขนาดเท่ากัน entropy ของขนาดกิ่ง (split information) จึงเป็น 1 บิต ได้ 1/1 = 1 ส่วน ID มีสี่กิ่ง กิ่งละหนึ่งฉบับ ได้ 2 บิต จึงได้ 1/2 = ½ gain ratio จึงลงโทษการแบ่งที่สร้างกิ่งเล็กๆ จำนวนมาก | Flag’s two equal branches have a branch-size entropy (split information) of 1 bit, so 1/1 = 1. ID’s four single-report branches have 2 bits, so 1/2 = ½. Gain ratio penalizes splits into many tiny branches. |
| If A | ค่าสลับกัน gain ratio หารด้วย entropy ของขนาดกิ่ง ซึ่งของ ID มากกว่า ID จึงได้ค่าน้อยกว่า | The values are swapped. Gain ratio divides by the branch-size entropy, which is larger for ID, so ID gets the smaller ratio. |
| If B | gain ratio ต้องหารด้วย entropy ของขนาดกิ่งด้วย ซึ่งเป็น 1 บิตสำหรับสัญญาณเตือนและ 2 บิตสำหรับ ID gain ที่เท่ากันจึงให้ ratio ต่างกัน | Gain ratio also divides by the branch-size entropy: 1 bit for Flag and 2 bits for ID. Equal gains therefore give different ratios. |
| If D | คำตอบนี้คูณด้วย entropy ของขนาดกิ่ง แต่ gain ratio ต้องหาร ID จึงได้ 1/2 = ½ | This multiplies by the branch-size entropy. Gain ratio divides by it, so ID gets 1/2 = ½. |

### w09-q06 · Answer A · Revisit w09-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดหนึ่งมีสองคลาส คือตรวจซ้ำและปกติ ในสัดส่วน 50–50 โหนดนี้มี entropy 1 บิต และ Gini impurity 0.5 ค่าทั้งสองบอกอะไร | A node holds Recheck and Routine reports 50–50. Its entropy is 1 bit and its Gini impurity is 0.5. What do these values show? |
| A | ทั้งสองค่าเป็นค่าสูงสุดของเกณฑ์นั้น โหนดนี้จึงผสมกันมากที่สุดเท่าที่โหนดสองคลาสจะเป็นได้ | Both are the maximum of their own measure, so the node is as mixed as a two-class node can be |
| B | Gini มองว่าโหนดนี้ผสมกันเพียงครึ่งเดียวของที่ entropy มอง สองเกณฑ์จึงขัดแย้งกัน | Gini rates the node half as mixed as entropy does, so the two measures disagree |
| C | ค่า entropy ผิด เพราะเกณฑ์วัด impurity มีค่าเกิน 0.5 ไม่ได้ | The entropy is wrong, because impurity measures cannot be larger than 0.5 |
| D | โหนดนี้บริสุทธิ์ เพราะ entropy เท่ากับ 1 หมายถึงมีคลาสเดียวทั้งโหนด | The node is pure, because an entropy of 1 means a single class fills the node |
| Why A | เมื่อมีสองคลาส entropy สูงสุดที่ 1 บิต และ Gini สูงสุดที่ 1 − (0.5² + 0.5²) = 0.5 ทั้งคู่เกิดที่สัดส่วน 50–50 เมื่อเปรียบเทียบ split ต่างๆ ให้ใช้เกณฑ์เดียวกันทั้งหมด เพราะสเกลต่างกัน | With two classes, entropy peaks at 1 bit and Gini at 1 − (0.5² + 0.5²) = 0.5, both at a 50–50 mix. Compare candidate splits with one criterion, because the scales differ. |
| If B | entropy และ Gini ใช้สเกลต่างกัน คือ 0 ถึง 1 บิต และ 0 ถึง 0.5 ในกรณีนี้ทั้งสองบอกตรงกันว่าผสมกันมากที่สุด | Entropy and Gini use different scales, 0 to 1 bit and 0 to 0.5. Here both say the same thing: the node is as mixed as possible. |
| If C | entropy ของสองคลาสมีค่าตั้งแต่ 0 ถึง 1 บิต ค่าสูงสุด 0.5 เป็นของ Gini เท่านั้น | Two-class entropy runs from 0 to 1 bit. The maximum of 0.5 belongs to Gini only. |
| If D | โหนดบริสุทธิ์มี entropy เท่ากับ 0 ไม่ใช่ 1 entropy 1 บิตหมายถึงสองคลาสผสมกันเท่าๆ กัน | A pure node has an entropy of 0, not 1. An entropy of 1 bit means the two classes are evenly mixed. |

### w09-q07 · Answer B · Revisit w09-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้นไม้ลึก 4 ชั้นได้ความแม่นยำ 100% บนชุดฝึก แต่ได้ 65% บนชุดตรวจสอบ (validation set) ส่วนต้นไม้ลึก 2 ชั้นได้ 90% และ 85% ตามลำดับ ควรเลือกต้นไม้ต้นใด และ pre-pruning กับ post-pruning ต่างกันอย่างไร | A depth-4 tree scores 100% on training reports but 65% on validation reports. A depth-2 tree scores 90% and 85%. Which tree should you keep, and how do pre-pruning and post-pruning differ? |
| A | ลึก 4 ชั้น เพราะทำนายชุดฝึกได้ถูกทั้งหมด การ pruning จำเป็นเฉพาะเมื่อความแม่นยำบนชุดฝึกต่ำ | Depth 4, because it fits every training report; pruning is needed only when training accuracy is low |
| B | ลึก 2 ชั้น โดย pre-pruning จำกัดการเติบโตระหว่างสร้างต้นไม้ ส่วน post-pruning ตัดกิ่งออกหลังต้นไม้โตเต็มที่แล้ว | Depth 2; pre-pruning limits growth while the tree is built, and post-pruning removes branches after it is grown |
| C | ลึก 2 ชั้น โดย pre-pruning ตัดกิ่งออกหลังต้นไม้โตเต็มที่แล้ว ส่วน post-pruning จำกัดการเติบโตระหว่างสร้างต้นไม้ | Depth 2; pre-pruning removes branches after the tree is grown, and post-pruning limits growth while it is built |
| D | ต้นใดก็ได้ เพราะความแม่นยำบนชุดตรวจสอบวัดสิ่งเดียวกับความแม่นยำบนชุดฝึก | Either tree, because validation accuracy measures the same thing as training accuracy |
| Why B | ต้นลึก 2 ชั้นทำได้ดีกว่าบนข้อมูลที่แยกไว้ (85% เทียบกับ 65%) จึงคาดว่าจะ generalize ได้ดีกว่า pre-pruning หยุดการเติบโตตั้งแต่ระหว่างสร้าง เช่น จำกัดความลึก ส่วน post-pruning ปล่อยให้ต้นไม้โตก่อนแล้วจึงตัดกิ่ง | Depth 2 does better on held-out reports (85% against 65%), so it should generalize better. Pre-pruning stops growth early, for example with a depth cap. Post-pruning grows the tree first and then cuts branches. |
| If A | ความแม่นยำบนชุดฝึกที่สมบูรณ์แต่ความแม่นยำบนชุดตรวจสอบต่ำกว่า คือสัญญาณของ overfitting ซึ่งเป็นกรณีที่ pruning มีไว้แก้ | Perfect training accuracy with weaker validation accuracy is the sign of overfitting, which is exactly what pruning addresses. |
| If C | นิยามสลับกัน “pre” ทำงานก่อนหรือระหว่างการเติบโต เช่น จำกัดความลึก ส่วน “post” ตัดแต่งต้นไม้ที่โตเต็มที่แล้ว | The definitions are swapped. “Pre” acts before or during growth, such as a depth cap. “Post” trims a fully grown tree. |
| If D | ชุดตรวจสอบไม่ได้ใช้ในการฝึก จึงใช้ประมาณประสิทธิภาพกับข้อมูลใหม่ได้ ความแม่นยำบนชุดฝึกบอก overfitting ไม่ได้ | Validation reports were not used for training, so they estimate performance on new data. Training accuracy alone cannot reveal overfitting. |

## Terms · คำศัพท์

Show these in the week’s **Terms · คำศัพท์** drawer. *Heard in lecture* gives the form found in the Week 9 transcript, in Thai or English. *Thai wording* is standard Thai for the deck (S). “ใช้คำภาษาอังกฤษ” means the English term is normally kept in Thai text.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| decision tree | ต้นไม้ตัดสินใจ, decision tree | ต้นไม้ตัดสินใจ | โมเดลที่ถามคำถามทีละข้อ แล้วส่งตัวอย่างไปตามกิ่งจนได้คำทำนาย | w09-c02 |
| attribute, feature | แอตทริบิวต์, ฟีเจอร์ | คุณลักษณะ | ข้อมูลนำเข้าที่ใช้ทดสอบ เช่น สัญญาณเตือนหรือค่าที่อ่านได้ | w09-c01 |
| class | คลาส | คลาส | คำตอบที่ต้นไม้ต้องทำนาย เช่น ตรวจซ้ำหรือปกติ | w09-c01 |
| training data | เทรน, training | ข้อมูลฝึก | ข้อมูลที่ทราบคำตอบและใช้สร้างต้นไม้ | w09-c01 |
| root node | รูทโหนด | โหนดราก | โหนดแรกที่ทุกตัวอย่างต้องผ่าน | w09-c02 |
| branch | กิ่ง | กิ่ง | ผลลัพธ์หนึ่งทางของการทดสอบที่โหนด | w09-c02 |
| leaf | leaf | โหนดใบ | ปลายทางของเส้นทางที่ให้คำทำนาย | w09-c02 |
| greedy | greedy | ใช้คำภาษาอังกฤษ | เลือก split ที่ดีที่สุด ณ โหนดปัจจุบัน โดยไม่รับประกันว่าจะได้ต้นไม้ที่เล็กที่สุด | w09-c03 |
| entropy | เอนโทรปี, entropy | เอนโทรปี | ความไม่แน่นอนของคลาสในกลุ่ม หน่วยเป็นบิต กลุ่มบริสุทธิ์มีค่า 0 | w09-c04 |
| split | แบ่ง, split | การแบ่ง | การแยกตัวอย่างตามผลการทดสอบหนึ่งครั้ง | w09-c05 |
| pure | เพียว | บริสุทธิ์ | กลุ่มที่มีคลาสเดียว | w09-c05 |
| information gain | information, เกน | ใช้คำภาษาอังกฤษ | entropy ของโหนดแม่ลบด้วย entropy ถ่วงน้ำหนักของโหนดลูก | w09-c07 |
| gain ratio | ratio | ใช้คำภาษาอังกฤษ | information gain หารด้วย entropy ของขนาดกิ่ง (split information) | w09-c09 |
| Gini impurity | จีนี่, impurity | ใช้คำภาษาอังกฤษ | 1 − Σp² มีค่า 0 เมื่อบริสุทธิ์ และสูงสุด 0.5 เมื่อสองคลาสผสมกันเท่าๆ กัน | w09-c10 |
| overfitting | overfit, overfitting | ใช้คำภาษาอังกฤษ | ต้นไม้จำรายละเอียดเฉพาะของข้อมูลฝึก จนทำนายข้อมูลใหม่ได้แย่ลง | w09-c11 |
| validation set | validation | ชุดข้อมูลตรวจสอบ | ข้อมูลที่ทราบคำตอบแต่ไม่ได้ใช้ฝึก ใช้เลือกขนาดของต้นไม้ | w09-c11 |
| pre-pruning, post-pruning | pruning | ใช้คำภาษาอังกฤษ | pre-pruning หยุดการเติบโตระหว่างสร้าง ส่วน post-pruning ตัดกิ่งหลังต้นไม้โตแล้ว | w09-c11 |

## Source reconciliation and omissions

The recap (§§4, 12–13) relied on the syllabus and tutoring examples. The local seven-clip transcript verifies tree structure, greedy search, entropy, information gain, gain ratio, Gini impurity, pruning and a Python/Iris demonstration. There is no local Week 9 lecture PDF. Lecture coverage of gain ratio, Gini, pruning and Python is verified; how many final questions they account for is unconfirmed. The campus reports and depth scores are synthetic. Regression trees, algorithm-family comparisons, library configuration and deployment are omitted so the learner can spend time on routing, split choice and validation.
