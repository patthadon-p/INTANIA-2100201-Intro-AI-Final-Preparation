# Week 8 · Naive Bayes

[Shared design and navigation](README.md) · [Week 8 knowledge pool](../../week-08-naive-bayes/knowledge-pool.md) · [Lecture transcript](../../week-08-naive-bayes/video_transcript.txt) · [Friend’s exam recap, §3](../../2100201_Final_Exam_Knowledge_Base.md)

## Title

`w08-title` **Naive Bayes**  
Hook: “The sensor flagged 107 water samples. Eight of them actually needed a recheck.” Open on 107 flag marks with the eight rechecks outlined. Caption the image “A fictional campus water lab.” The learner will explain that fraction, build a classifier score and encode a maintenance message. T 241–318; K §3.1; S.

## Main content

T = local transcript line numbers. K = section in the friend’s secondary recap. S = invented case, teaching visual or supplemental method. R = Recheck and U = Routine in class-score diagrams. Label marks and bars with words as well as color.

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w08-c01 | Start with all 1,000 samples | Draw two trays for the actual outcomes. Recheck holds 10 samples and Routine holds 990. Hide sensor results. | Select **Show prior**. A pointer lands at 1% on a 0–100% strip. Before a reading arrives, 10 of 1,000 need rechecking. | T 13–35, 241–280; K §3.1; S |
| w08-c02 | The condition selects the group | Draw a two-way table. In the Flagged / Unflagged columns, Recheck has 8 / 2 and Routine has 99 / 891. Highlight the 8 at the intersection. | Select **Within rechecks** or **Within flagged**. Shade the matching margins and change the fraction from 8/10 = 80% to 8/107 ≈ 7.5%. The same numerator answers two different questions. | T 13–35, 249–280; K §3.1; S |
| w08-c03 | A flag can arrive by two routes | Start a split-flow diagram at 1,000. Label the recheck route 1% and the routine route 99%. Hold their flag branches closed. | Open both routes. Flag rates 80% and 10% yield 8 and 99 flags. Merge them into 107. The Bayes strip reads “posterior = likelihood × prior / probability of a flag” and shows .80 × .01 / .107 ≈ .075. | T 249–318; K §3.1; S |
| w08-c04 | Change the base rate, keep the sensor | Two-position control starts at 1% rechecks. Pin both flag rates and total 1,000. Show true flags, routine flags and their combined total. | Switch to **10% rechecks**. Counts shift from 8 + 99 to 80 + 90. The posterior rises from 8/107 to 80/170 ≈ 47.1% because the two source groups changed size. | T 301–337, 338–390; K §3.1; S |
| w08-c05 | Learn rates from labeled reports | New training batch, explicitly labeled “separate example”. Eight report cards show four R and four U. Two R and one U carry a flag. | Group by class and uncover the flag stamps. Priors are 4/8 each. The class-specific flag rates are 2/4 and 1/4. Each training count belongs to a particular denominator. | T 497–528, 590–660; K §3.2; S |
| w08-c06 | Multiply the evidence within each class | Begin with two score bars at ½. Park two cards labeled “Flag” (R ½, U ¼) and “Odor” (R ¾, U ¼). Each card describes an observed feature value. | Apply **Flag** then **Odor**. Scores move to ¼ vs ⅛, then 3/16 vs 1/32. Show “class score = prior × each observed likelihood.” Multiplying the likelihoods assumes conditional independence given the class. | T 529–590, 654–692; K §3.2; S |
| w08-c07 | Turn scores into probabilities | Freeze the two-feature bars at 3/16 and 1/32. Place a common total of 7/32 below them. Keep the class labels visible. | Toggle **Normalize**. R becomes 6/7 and U becomes 1/7. The bars sum to one and R still wins. Show the trace “score each class → choose largest → divide by positive total for probabilities.” | T 548–568, 664–692; K §3.2; S |
| w08-c08 | One measurement can appear twice | A single rain switch feeds two identical signals labeled “rain flag” and “derived runoff flag.” Start with equal priors and one observed flag with likelihoods .8 for R and .2 for U. | Select **Include duplicate**. Naively multiplying twice changes R from 80% to .64/(.64 + .04) ≈ 94.1%. Unplug the copy to return to 80%. A duplicate supplies no new observation within either class. | T 560–583; K §§3.1–3.2; S |
| w08-c09 | Give each training word a fixed column | Show labeled work orders “pump leak pump” and “filter leak.” Empty columns are already ordered [pump, leak, filter]. | Select each token in reading order to increment its column. The two vectors finish at [2,1,0] and [0,1,1]. A new message uses that same training vocabulary and column order. | T 723–794, 850–875; K §3.3; S |
| w08-c10 | A bag of words loses word order | Place “pump leak pump” above three numbered count columns initialized to [2,1,0]. | Select **Reorder** to show “leak pump pump” with identical counts. Select **Repeat leak** to reach [2,2,0]. The representation retains how often each token occurs while discarding its position. | T 751–814; K §3.3; S |
| w08-c11 | A zero count can silence a class | For one class, show four training tokens in the fixed vocabulary [pump, leak, filter], with counts [3,1,0]. The word “filter” currently contributes a factor of 0/4. | Switch on **Add one per word**. Counts become [4,2,1], total 7. The factor is now 1/7 and the probabilities sum to one. Caption the exact count-model formula as an extension of the lecturer’s zero-count discussion. | T 694–720; K §3.3; S |
| w08-c12 | Follow one message through the classifier | Two training orders carry labels: “pump leak pump” → Pump repair and “filter leak” → Filter service. Show three stations for a new order: counts → TF–IDF weights → fitted classifier. A side caption identifies the lecture’s Python text demo. | Advance the new order “leak filter”. Highlight counts [0,1,1], then precomputed weights [0,1,1.405], then the prediction Filter service. “Leak” appeared in both training documents; “filter” occurred in only one. At the final station show “reuse training vocabulary and weights.” | T 815–929; K §3.3; S |

Use fixed cases in the order printed. Each interactive slide has **Reset** to its described first view and a keyboard-accessible action for every manipulation. The c12 toy uses raw counts times smoothed IDF, 1 + ln[(1 + document count)/(1 + documents containing the word)], with no vector-length normalization. Precompute the prediction using equal class priors and add-one multinomial Naive Bayes on those training weights.

## Week conclusion

`w08-summary` **Keep track of what you condition on.** Build one left-to-right strip with three labeled panels: “Population” (10/1,000 rechecks → 8/107 among flagged), “Model” (prior × within-class likelihoods → largest score), and “Message” (tokens → fixed columns → same scoring rule). Under the model, retain the small annotation “Check for duplicated evidence.” Caption: “To explain a prediction, name the group, the evidence and the assumption that connects them.”

**Conclusion evidence:** The population, model, and message panels recap w08-c02–c03, w08-c06–c08, and w08-c09–c12 respectively.

## Conceptual exercises

Each check opens in Thai and has an English view.

### w08-q01 · Answer C · Revisit w08-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | มีตัวอย่าง 8 ตัวอย่างที่ทั้งถูกแจ้งเตือนและต้องตรวจซ้ำจริง ตัวเลข 80% กับ 7.5% ใช้กลุ่มใดเป็นตัวหารตามลำดับ | Eight samples were flagged and needed rechecking. Which groups are the denominators for 80% and 7.5%, in that order? |
| A | ตัวอย่างที่ถูกแจ้งเตือน 107 ตัวอย่าง แล้วจึงเป็นตัวอย่างที่ต้องตรวจซ้ำ 10 ตัวอย่าง | 107 flagged samples, then 10 samples needing recheck |
| B | ตัวอย่างที่ต้องตรวจซ้ำ 10 ตัวอย่างทั้งสองครั้ง | 10 samples needing recheck both times |
| C | ตัวอย่างที่ต้องตรวจซ้ำ 10 ตัวอย่าง แล้วจึงเป็นตัวอย่างที่ถูกแจ้งเตือน 107 ตัวอย่าง | 10 samples needing recheck, then 107 flagged samples |
| D | ตัวอย่างทั้งหมด 1,000 ตัวอย่างทั้งสองครั้ง | All 1,000 samples both times |
| Why C | ในกลุ่มตรวจซ้ำ 10 ตัวอย่าง มี 8 ตัวอย่างที่ถูกแจ้งเตือน (80%) ในกลุ่มที่ถูกแจ้งเตือน 107 ตัวอย่าง มี 8 ตัวอย่างที่ต้องตรวจซ้ำ (ประมาณ 7.5%) | Among 10 rechecks, 8 were flagged (80%). Among 107 flags, 8 were rechecks (about 7.5%). |
| If A | ลำดับสลับกัน 8/107 ให้ประมาณ 7.5% ส่วน 8/10 ให้ 80% | The order is reversed. 8/107 gives about 7.5% and 8/10 gives 80%. |
| If B | ตัวหาร 10 ตอบคำถามภายในกลุ่มตรวจซ้ำ เมื่อทราบว่ามีสัญญาณเตือน ให้ใช้กลุ่มที่ถูกแจ้งเตือน 107 ตัวอย่าง | The denominator 10 answers a question within rechecks. Once the flag is given, use the 107 flagged samples. |
| If D | 8/1,000 ให้สัดส่วนของตัวอย่างที่มีทั้งสองเงื่อนไขในกลุ่มทั้งหมด | 8/1,000 gives the overall share that meets both conditions. |

### w08-q02 · Answer A · Revisit w08-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | อัตราการแจ้งเตือนในกลุ่มตรวจซ้ำและกลุ่มปกติคงที่ เมื่อสัดส่วนตัวอย่างที่ต้องตรวจซ้ำเพิ่มจาก 1% เป็น 10% ทำไมตัวอย่างที่ถูกแจ้งเตือนจึงมีโอกาสต้องตรวจซ้ำสูงขึ้น | The flag rate within each class stays fixed. Why does a flagged sample become more likely to need a recheck when the base rate goes from 1% to 10%? |
| A | ตัวอย่างที่ต้องตรวจซ้ำจริงมีสัดส่วนสูงขึ้นในกลุ่มที่ถูกแจ้งเตือน | True rechecks account for a larger share of flagged samples |
| B | เซนเซอร์แจ้งเตือนตัวอย่างที่ต้องตรวจซ้ำด้วยอัตราที่สูงขึ้น | The sensor flags rechecks at a higher rate |
| C | เซนเซอร์แจ้งเตือนตัวอย่างปกติด้วยอัตราที่ต่ำลง | The sensor flags routine samples at a lower rate |
| D | ทุกตัวอย่างที่ถูกแจ้งเตือนเป็นตัวอย่างที่ต้องตรวจซ้ำจริง | Every flagged sample needs rechecking |
| Why A | จำนวนที่ถูกแจ้งเตือนในกลุ่มตรวจซ้ำเพิ่มจาก 8 เป็น 80 ส่วนในกลุ่มปกติลดจาก 99 เป็น 90 สัดส่วนตรวจซ้ำในกลุ่มแจ้งเตือนจึงเพิ่มจาก 8/107 เป็น 80/170 | Recheck flags rise from 8 to 80 and routine flags fall from 99 to 90. The share of rechecks among flags rises from 8/107 to 80/170. |
| If B | อัตราแจ้งเตือนในกลุ่มตรวจซ้ำยังเป็น 80% จำนวนที่แจ้งเตือนเพิ่มขึ้นเพราะกลุ่มนี้ใหญ่ขึ้น | The flag rate within rechecks stays at 80%. More flags come from this class because it grew. |
| If C | อัตราแจ้งเตือนในกลุ่มปกติยังเป็น 10% จำนวนที่แจ้งเตือนลดลงเพราะกลุ่มนี้เล็กลง | The flag rate within routine samples stays at 10%. Fewer flags come from this class because it shrank. |
| If D | ตัวอย่างปกติยังถูกแจ้งเตือน 90 ตัวอย่าง จากสัญญาณเตือนทั้งหมด 170 ตัวอย่าง | Routine samples still account for 90 of the 170 flags. |

### w08-q03 · Answer D · Revisit w08-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | บันทึกมีตัวอย่างตรวจซ้ำ 4 ตัวอย่างและตัวอย่างปกติ 4 ตัวอย่าง ในกลุ่มตรวจซ้ำมี 2 ตัวอย่างที่ถูกแจ้งเตือน เศษส่วน 4/8 และ 2/4 ประมาณค่าอะไรตามลำดับ | A log has four rechecks and four routine cases. Two of the rechecks were flagged. What do 4/8 and 2/4 estimate, in that order? |
| A | โอกาสแจ้งเตือนเมื่อเป็นกลุ่มตรวจซ้ำ แล้วจึงเป็น prior ของกลุ่มตรวจซ้ำ | Flag likelihood within rechecks, then the recheck prior |
| B | prior ของกลุ่มตรวจซ้ำ แล้วจึงเป็นโอกาสต้องตรวจซ้ำเมื่อถูกแจ้งเตือน | Recheck prior, then the probability of recheck given a flag |
| C | โอกาสแจ้งเตือนในกลุ่มทั้งหมด แล้วจึงเป็นโอกาสแจ้งเตือนในกลุ่มปกติ | Overall flag probability, then flag likelihood within routine cases |
| D | prior ของกลุ่มตรวจซ้ำ แล้วจึงเป็นโอกาสแจ้งเตือนเมื่อเป็นกลุ่มตรวจซ้ำ | Recheck prior, then flag likelihood within rechecks |
| Why D | 4/8 ใช้บันทึกทั้งหมดเป็นตัวหาร ส่วน 2/4 ใช้เฉพาะกลุ่มตรวจซ้ำเป็นตัวหาร | 4/8 uses all reports as its denominator. 2/4 uses only rechecks. |
| If A | ตัวหาร 8 คือบันทึกทั้งหมด จึงใช้หาค่า prior ก่อน ส่วน likelihood นี้ใช้ตัวหาร 4 | The denominator 8 is the whole log, so the prior comes first. This likelihood uses the denominator 4. |
| If B | โอกาสต้องตรวจซ้ำเมื่อถูกแจ้งเตือนต้องหารด้วยจำนวนที่ถูกแจ้งเตือนทั้งหมด | The probability of recheck given a flag uses all flagged cases as its denominator. |
| If C | ตัวเศษ 4 นับตัวอย่างตรวจซ้ำ ส่วน 2/4 มาจากกลุ่มตรวจซ้ำเช่นกัน | The numerator 4 counts rechecks. 2/4 also comes from the recheck class. |

### w08-q04 · Answer B · Revisit w08-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | คะแนนของกลุ่มตรวจซ้ำและกลุ่มปกติคือ 0.25 และ 0.125 ตามลำดับ ควรรายงานผลทำนายและความน่าจะเป็นตามแบบจำลองอย่างไร | Recheck and Routine score 0.25 and 0.125, respectively. Which class is predicted and what is its model probability? |
| A | ตรวจซ้ำ ด้วยความน่าจะเป็น 0.25 | Recheck, with probability 0.25 |
| B | ตรวจซ้ำ ด้วยความน่าจะเป็น 2/3 | Recheck, with probability 2/3 |
| C | ปกติ ด้วยความน่าจะเป็น 1/3 | Routine, with probability 1/3 |
| D | ตรวจซ้ำ ด้วยความน่าจะเป็น 0.375 | Recheck, with probability 0.375 |
| Why B | เลือกตรวจซ้ำเพราะมีคะแนนสูงกว่า แล้วหารคะแนน 0.25 ด้วยผลรวม 0.375 ได้ 2/3 | Recheck has the larger score. Divide 0.25 by the total, 0.375, to get 2/3. |
| If A | 0.25 เป็นคะแนนก่อน normalize ให้หารด้วยผลรวมของสองคะแนน | 0.25 is the unnormalized score. Divide by the sum of both scores. |
| If C | 1/3 เป็นความน่าจะเป็นของกลุ่มปกติ แต่กลุ่มตรวจซ้ำมีคะแนนสูงกว่า | 1/3 is Routine’s probability, but Recheck has the larger score. |
| If D | 0.375 เป็นผลรวมคะแนน ใช้เป็นตัวหารเพื่อนำคะแนนของกลุ่มตรวจซ้ำมา normalize | 0.375 is the score total. Use it as the denominator to normalize the Recheck score. |

### w08-q05 · Answer A · Revisit w08-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ถ้าสัญญาณน้ำไหลบ่าคัดลอกมาจากสัญญาณฝนทุกครั้ง ทำไมการใช้ทั้งสองสัญญาณจึงอาจทำให้ Naive Bayes มั่นใจเกินไป | The runoff flag exactly copies the rain flag. Why can using both make Naive Bayes overconfident? |
| A | แบบจำลองคูณ likelihood ของข้อมูลเดิมซ้ำสองครั้ง | The model multiplies in the likelihood of the same observation twice |
| B | สัญญาณที่สองทำให้ prior ของกลุ่มตรวจซ้ำเพิ่มขึ้น | The second flag raises the prior for rechecks |
| C | เมื่อทราบคลาสแล้ว สัญญาณทั้งสองจะเป็นอิสระต่อกัน | The two flags become independent when the class is known |
| D | การ normalize ทำให้คะแนนของทั้งสองกลุ่มเท่ากัน | Normalization makes the class scores equal |
| Why A | แม้ดูเฉพาะข้อมูลในคลาสเดียวกัน เมื่อรู้สัญญาณแรกก็รู้สัญญาณที่สองทันที การคูณทั้งสอง likelihood จึงนับข้อมูลเดิมซ้ำ | Even within one class, knowing the first flag determines the second. Multiplying both likelihoods counts the same evidence twice. |
| If B | prior คือความน่าจะเป็นก่อนเห็นสัญญาณ การคัดลอกมีผลต่อส่วน likelihood ของคะแนน | The prior comes before either flag. The copy affects the likelihood part of the score. |
| If C | ภายในคลาสเดียวกัน ค่าของสัญญาณแรกยังกำหนดค่าของสัญญาณที่คัดลอกมา | Within either class, the first flag still determines the copied flag. |
| If D | การหารด้วยผลรวมเดียวกันคงอัตราส่วนระหว่างคะแนนทั้งสองกลุ่มไว้ | Dividing by the same total preserves the ratio of the two scores. |

### w08-q06 · Answer D · Revisit w08-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | เมื่อคอลัมน์เรียงเป็น [pump, leak, filter] ถ้าสลับคำใน “pump leak pump” แล้วเติม “filter” หนึ่งครั้ง เวกเตอร์หลังแต่ละขั้นเป็นอย่างไร | With columns [pump, leak, filter], reorder “pump leak pump” and then add one “filter.” What is the vector after each step? |
| A | [1,2,0] แล้วเป็น [1,2,1] | [1,2,0], then [1,2,1] |
| B | [2,1,0] แล้วเป็น [2,2,0] | [2,1,0], then [2,2,0] |
| C | [2,1,0] แล้วเป็น [2,1,0] | [2,1,0], then [2,1,0] |
| D | [2,1,0] แล้วเป็น [2,1,1] | [2,1,0], then [2,1,1] |
| Why D | การสลับคำคงจำนวน pump และ leak ไว้ การเพิ่ม filter หนึ่งครั้งจึงเพิ่มเฉพาะคอลัมน์ที่สาม | Reordering keeps the pump and leak counts. Adding one filter increases only the third column. |
| If A | คอลัมน์ผูกกับคำแต่ละคำ จำนวน pump ยังเป็น 2 และ leak ยังเป็น 1 หลังสลับลำดับ | The columns are tied to words. There are still two pumps and one leak after reordering. |
| If B | คอลัมน์ที่สองนับ leak คำที่เพิ่มคือ filter ซึ่งอยู่คอลัมน์ที่สาม | The second column counts leak. The added word is filter, which belongs in column three. |
| If C | คำว่า filter อยู่ใน vocabulary แล้ว การเติมคำนี้เพิ่มคอลัมน์ที่สามจาก 0 เป็น 1 | Filter is in the vocabulary. Adding it raises the third count from 0 to 1. |

### w08-q07 · Answer C · Revisit w08-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | คลาสหนึ่งมีจำนวนคำ [3,1,0] เมื่อใช้ add-one smoothing กับทั้งสามคำ เหตุใดความน่าจะเป็นของคำสุดท้ายจึงเป็น 1/7 | A class has counts [3,1,0]. With add-one smoothing on all three words, why does the last word have probability 1/7? |
| A | บวกหนึ่งให้เฉพาะคำสุดท้าย แล้วหารด้วยจำนวนคำเดิม | Add one only to the last word, then divide by the original token total |
| B | บวกหนึ่งให้ทุกคำ แต่หารด้วยขนาด vocabulary | Add one to every count, then divide by the vocabulary size |
| C | จำนวนใหม่เป็น [4,2,1] และรวมกันได้ 7 | The new counts are [4,2,1], which sum to 7 |
| D | เพิ่มผลรวมเป็น 7 โดยเก็บจำนวนของแต่ละคำไว้เท่าเดิม | Increase the total to 7 while keeping every original count |
| Why C | คำสุดท้ายมีจำนวนใหม่เป็น 1 และผลรวมเพิ่มจาก 4 เป็น 4 + 3 = 7 เพราะบวกหนึ่งให้ทุกคำ | The last word’s new count is 1. Adding one to each word raises the total from 4 to 4 + 3 = 7. |
| If A | add-one smoothing แบบนี้บวกหนึ่งให้ทั้งสามคำ ตัวหารจึงต้องรวมส่วนที่เพิ่มทุกคำ | This add-one rule adds to all three words. Include all three additions in the denominator. |
| If B | ขนาด vocabulary คือจำนวนที่เพิ่มเข้าไป ให้รวมกับจำนวน token เดิมเป็น 4 + 3 | The vocabulary size is the amount added. Combine it with the original token count to get 4 + 3. |
| If D | จำนวนของแต่ละคำต้องเพิ่มขึ้นด้วย คำสุดท้ายเปลี่ยนจาก 0 เป็น 1 | All the counts increase as well. The last count goes from 0 to 1. |

## Terms · คำศัพท์

The third column gives the Thai wording used in this deck. A dash in the second column marks a teaching term or a transcript label that is unclear.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| prior probability | — | ความน่าจะเป็นก่อนเห็นหลักฐาน (prior) | สัดส่วนของคลาสก่อนทราบผลเซนเซอร์ เช่น 10/1,000 | w08-c01 |
| base rate | — | อัตราฐาน | สัดส่วนของเหตุการณ์ในกลุ่มทั้งหมดก่อนนำหลักฐานมาพิจารณา | w08-c01 |
| conditional probability | — | ความน่าจะเป็นแบบมีเงื่อนไข | ความน่าจะเป็นเมื่อทราบข้อมูลหนึ่งแล้ว ใช้กลุ่มที่ตรงตามเงื่อนไขเป็นตัวหาร | w08-c02 |
| likelihood | — | ความน่าจะเป็นของหลักฐานเมื่อทราบคลาส (likelihood) | ความถี่ของข้อมูลที่สังเกตได้ภายในคลาส เช่น 8/10 ในกลุ่มตรวจซ้ำ | w08-c02 |
| posterior probability | — | ความน่าจะเป็นหลังเห็นหลักฐาน (posterior) | ความน่าจะเป็นของคลาสภายในกลุ่มที่พบหลักฐาน เช่น 8/107 ในกลุ่มที่ถูกแจ้งเตือน | w08-c02 |
| Bayes’ rule | — | กฎของเบย์ | คูณ likelihood กับ prior แล้วหารด้วยความน่าจะเป็นรวมของหลักฐาน | w08-c03 |
| labeled training data | — | ข้อมูลฝึกที่มีป้ายกำกับ | ตัวอย่างฝึกที่ทราบคลาส ใช้นับสัดส่วนคลาสและความถี่ของหลักฐาน | w08-c05 |
| Naive Bayes | — | Naive Bayes | ตัวจำแนกที่คูณ prior กับ likelihood ของแต่ละคุณลักษณะภายในคลาส | w08-c06 |
| class score | — | คะแนนของคลาส | ผลคูณ prior และ likelihood ใช้เปรียบเทียบคลาสก่อน normalize | w08-c06 |
| conditional independence | — | ความเป็นอิสระแบบมีเงื่อนไข | สมมติฐานว่าภายในคลาสเดียวกัน การทราบค่าคุณลักษณะหนึ่งไม่เปลี่ยนความน่าจะเป็นของอีกคุณลักษณะ | w08-c06 |
| normalization | — | การปรับให้ผลรวมเป็นหนึ่ง | หารคะแนนของแต่ละคลาสด้วยผลรวมคะแนนเมื่อผลรวมมากกว่าศูนย์ | w08-c07 |
| training vocabulary | — | ชุดคำศัพท์จากข้อมูลฝึก | รายการคำและลำดับคอลัมน์ที่ใช้ร่วมกันทั้งตอนฝึกและตอนทำนาย | w08-c09 |
| bag of words | — | ถุงคำ (bag of words) | เวกเตอร์ที่เก็บจำนวนคำแต่ละคำโดยไม่เก็บตำแหน่งของคำ | w08-c09 |
| add-one smoothing | — | การปรับจำนวนแบบบวกหนึ่ง | บวกหนึ่งให้ทุกคำใน vocabulary เพื่อให้คำที่ไม่พบมี likelihood มากกว่าศูนย์ | w08-c11 |
| TF–IDF | TF–IDF | TF–IDF | น้ำหนักที่ใช้ความถี่ของคำในข้อความร่วมกับความแพร่หลายของคำนั้นในชุดฝึก | w08-c12 |



## Source reconciliation and omissions

The local transcript contains seven clip headers and supplies the lecture evidence that the recap (§§3, 12–13) lacked. Its final header at line 815 uses `fO7G_HFoGKQ`; the recap lists `ctaajmBl-ms`. Follow the local transcript for its text demo. There is no local Week 8 lecture PDF. The instructor discusses adjusting zero counts near lines 694–720. The exact add-one word-count normalization on c11 comes from the supplemental count model. The campus data, score trace and diagrams are teaching examples. Detailed library calls, Gaussian variants and log-space implementation are omitted to keep the focus on interpretation. How many final questions cover Week 8 is unconfirmed.
