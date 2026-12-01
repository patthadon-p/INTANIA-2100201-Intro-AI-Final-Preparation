# Mock exam 2 · ข้อสอบเสมือนจริง ชุดที่ 2

**Status:** ready
**Time:** 120 minutes

This file is the question source for mock exam 2. The build reads the blueprint and the 50 question blocks below; edit questions here, never in code. Each block uses the weekly check format (see `README.md`, "Mock exams"). A question's week is the week of its `Revisit` lesson. The build requires 20 questions from Weeks 11–12 and 30 from Weeks 8, 9, 10 and 13, counts that match the blueprint, and each answer letter used 10–15 times. The questions below are **placeholders**: replace each block in place, then change `Status` to `ready`. Design: [mock exams design](../superpowers/specs/2026-11-30-mock-exams-design.md).

## Blueprint

| Week | Topic | Part | Questions |
| --- | --- | --- | ---: |
| 8 | Naive Bayes | Other lecturers | 8 |
| 9 | Decision trees | Other lecturers | 7 |
| 10 | Clustering and dimensionality reduction | Other lecturers | 7 |
| 11 | Dense neural networks | Weeks 11–12 lecturer | 10 |
| 12 | Convolutional neural networks | Weeks 11–12 lecturer | 10 |
| 13 | Sequence models | Other lecturers | 8 |

## Questions

### m2-q01 · Answer D · Revisit w08-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวอย่างน้ำ 48 ตัวอย่างแบ่งเป็นกลุ่มตรวจซ้ำ R จำนวน 18 ตัวอย่างและกลุ่มปกติ U จำนวน 30 ตัวอย่าง เซนเซอร์แจ้งเตือน 12 ตัวอย่าง โดย 3 ตัวอย่างอยู่ใน R ถ้าสุ่มจากทั้งชุดก่อนทราบผลแจ้งเตือน คู่ prior [P(R), P(U)] คือข้อใด | Of 48 water samples, 18 need rechecking (R) and 30 are routine (U). The sensor flags 12 samples, including 3 from R. When drawing from the full set before seeing the flag, what is the prior pair [P(R), P(U)]? |
| A | [1/16, 15/16] | [1/16, 15/16] |
| B | [1/6, 5/6] | [1/6, 5/6] |
| C | [1/4, 3/4] | [1/4, 3/4] |
| D | [3/8, 5/8] | [3/8, 5/8] |
| Why D | prior ใช้ตัวอย่างทั้งหมด 48 ตัวอย่าง จึงได้ P(R) = 18/48 = 3/8 และ P(U) = 30/48 = 5/8 ซึ่งเท่ากับ 1 − P(R) | The priors use all 48 samples. P(R) = 18/48 = 3/8 and P(U) = 30/48 = 5/8, which is 1 − P(R). |
| If A | 3/48 = 1/16 นับเฉพาะตัวอย่างที่ทั้งอยู่ใน R และถูกแจ้งเตือน ให้ใช้ตัวอย่างใน R ทั้ง 18 ตัวอย่างเพื่อหา prior | The joint fraction 3/48 = 1/16 counts samples that belong to R and were flagged. Use all 18 members of R for its prior. |
| If B | 3/18 = 1/6 คืออัตราแจ้งเตือนภายในกลุ่ม R สำหรับ prior ให้เทียบขนาดกลุ่ม R กับจำนวนตัวอย่างทั้งหมด | The fraction 3/18 = 1/6 is the flag rate within R. For the prior, compare the size of R with the total sample count. |
| If C | 3/12 = 1/4 คือ posterior ของ R เมื่อทราบว่าถูกแจ้งเตือน โจทย์ให้สุ่มก่อนเห็นผล จึงใช้ 18/48 | The fraction 3/12 = 1/4 is the posterior for R given a flag. Before the flag is known, use 18/48. |

### m2-q02 · Answer B · Revisit w08-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ให้ F หมายถึงตัวอย่างถูกแจ้งเตือน และ R หมายถึงตัวอย่างต้องตรวจซ้ำจริง ข้อใดอ่านความน่าจะเป็น P(F ∣ R) ได้ถูกต้อง | Let F mean that a sample is flagged and R mean that it actually needs rechecking. Which statement correctly reads P(F ∣ R)? |
| A | ในกลุ่มที่ถูกแจ้งเตือน สัดส่วนที่ต้องตรวจซ้ำ | Among flagged samples, the share that need rechecking |
| B | ในกลุ่มที่ต้องตรวจซ้ำ สัดส่วนที่ถูกแจ้งเตือน | Among samples that need rechecking, the share that were flagged |
| C | ในตัวอย่างทั้งหมด สัดส่วนที่ทั้งถูกแจ้งเตือนและต้องตรวจซ้ำ | Among all samples, the share that were flagged and need rechecking |
| D | ในตัวอย่างทั้งหมด สัดส่วนที่ถูกแจ้งเตือน | Among all samples, the share that were flagged |
| Why B | เหตุการณ์หลังเครื่องหมาย ∣ กำหนดกลุ่มที่พิจารณา จึงเริ่มจากกลุ่ม R แล้วดูว่าส่วนใดเกิด F | The event after ∣ sets the group. Start with samples in R and find the share that also satisfy F. |
| If A | ข้อนี้ใช้ F เป็นเงื่อนไข จึงอ่าน P(R ∣ F) ในโจทย์เงื่อนไขคือ R | This uses F as the condition and reads P(R ∣ F). The condition given here is R. |
| If C | ข้อนี้เป็นความน่าจะเป็นร่วมของ F และ R ในตัวอย่างทั้งหมด การมีเงื่อนไข R จำกัดกลุ่มให้เหลือเฉพาะตัวอย่างที่ต้องตรวจซ้ำ | This is the joint probability of F and R across all samples. Conditioning on R restricts the group to samples needing a recheck. |
| If D | ข้อนี้อ่าน P(F) ซึ่งใช้ตัวอย่างทั้งหมด สำหรับ P(F ∣ R) ให้จำกัดกลุ่มตาม R ก่อน | This reads P(F), which uses all samples. For P(F ∣ R), restrict the group to R first. |

### m2-q03 · Answer C · Revisit w08-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ชุด X มีตัวอย่างที่ต้องตรวจซ้ำ 20% ส่วนชุด Y มี 40% เซนเซอร์ตัวเดิมแจ้งเตือน 75% ของตัวอย่างที่ต้องตรวจซ้ำและ 25% ของตัวอย่างปกติในทั้งสองชุด สำหรับชุดใด ตัวอย่างที่ต้องตรวจซ้ำจริงมีสัดส่วนมากกว่าครึ่งในกลุ่มที่ถูกแจ้งเตือน | In batch X, 20% of samples need rechecking. In batch Y, 40% do. The same sensor flags 75% of rechecks and 25% of routine samples in both batches. In which batch do actual rechecks make up more than half of all flagged samples? |
| A | เฉพาะชุด X | Batch X only |
| B | ไม่มีชุดใด | Neither batch |
| C | เฉพาะชุด Y | Batch Y only |
| D | ทั้งสองชุด | Both batches |
| Why C | เทียบต่อตัวอย่าง 100 ตัวอย่าง ชุด X มีแจ้งเตือนจากกลุ่มตรวจซ้ำ 20 × 0.75 = 15 และจากกลุ่มปกติ 80 × 0.25 = 20 ส่วนชุด Y มี 40 × 0.75 = 30 และ 60 × 0.25 = 15 ตามลำดับ จึงมีเพียง Y ที่ตัวอย่างตรวจซ้ำคิดเป็นมากกว่าครึ่งของกลุ่มแจ้งเตือน | Per 100 samples, X has 20 × 0.75 = 15 recheck flags and 80 × 0.25 = 20 routine flags. Y has 40 × 0.75 = 30 recheck flags and 60 × 0.25 = 15 routine flags. Only Y has more recheck flags than routine flags. |
| If A | ข้อนี้สลับชุดที่มีอัตราฐานสูงกว่า ชุด Y มีตัวอย่างตรวจซ้ำให้เซนเซอร์แจ้งเตือนมากกว่า และมีตัวอย่างปกติที่อาจถูกแจ้งเตือนน้อยกว่า | This reverses the batches. Y has more rechecks to flag and fewer routine samples that could generate flags. |
| If B | prior ของกลุ่มตรวจซ้ำต่ำกว่าครึ่งในทั้งสองชุด หลังเห็นสัญญาณต้องคิดอัตราแจ้งเตือนของสองคลาสด้วย จึงได้ 30/45 ในชุด Y | The recheck prior is below half in each batch. After a flag, account for both flag rates, giving 30/45 in Y. |
| If D | 75% คืออัตราแจ้งเตือนภายในกลุ่มตรวจซ้ำ สำหรับชุด X กลุ่มปกติส่งสัญญาณ 20 ครั้ง ซึ่งมากกว่า 15 ครั้งจากกลุ่มตรวจซ้ำ | The 75% is the flag rate within rechecks. In X, 20 routine flags outnumber the 15 recheck flags. |

### m2-q04 · Answer A · Revisit w08-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | บันทึกฝึกมีรายงานตรวจซ้ำ R จำนวน 6 ฉบับ (พบกลิ่น 2 ฉบับ) และรายงานปกติ U จำนวน 14 ฉบับ (พบกลิ่น 3 ฉบับ) จากความถี่ในบันทึก ค่า [P(R), P(พบกลิ่น ∣ R)] เท่ากับเท่าใด | A training log contains 6 Recheck reports (R), 2 with odor, and 14 Routine reports (U), 3 with odor. What are the frequency estimates [P(R), P(odor ∣ R)]? |
| A | [3/10, 1/3] | [3/10, 1/3] |
| B | [3/10, 2/5] | [3/10, 2/5] |
| C | [1/3, 3/10] | [1/3, 3/10] |
| D | [7/10, 3/14] | [7/10, 3/14] |
| Why A | ในบันทึกทั้งหมด 6 + 14 = 20 ฉบับ กลุ่ม R มีสัดส่วน 6/20 = 3/10 ภายใน R พบกลิ่น 2 จาก 6 ฉบับ จึงได้ likelihood 2/6 = 1/3 | The log has 6 + 14 = 20 reports, so the prior for R is 6/20 = 3/10. Within R, 2 of the 6 reports have odor, giving likelihood 2/6 = 1/3. |
| If B | prior ถูกต้อง ส่วน 2/5 ใช้รายงานพบกลิ่นเป็นตัวหาร จึงเป็น P(R ∣ พบกลิ่น) ให้ใช้รายงาน R ทั้ง 6 ฉบับเพื่อหา likelihood | The prior is correct. The denominator of 5 uses all odor reports, giving P(R ∣ odor). Use the 6 Recheck reports for the likelihood. |
| If C | คู่นี้สลับ prior กับ likelihood ค่าที่ใช้รายงานทั้งหมดเป็นตัวหารต้องอยู่ตัวแรก | This reverses the prior and likelihood. Put the estimate based on all reports first. |
| If D | สองค่านี้คำนวณจากคลาส U ให้ใช้ 6 ฉบับของ R สำหรับ prior และ 2 ฉบับที่พบกลิ่นใน R สำหรับ likelihood | Both estimates come from class U. Use the 6 Recheck reports for the prior and the 2 Recheck reports with odor for the likelihood. |

### m2-q05 · Answer D · Revisit w08-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวอย่างน้ำมีทั้งสัญญาณขุ่นและสัญญาณอุ่น Naive Bayes ให้ prior ของคลาสตรวจซ้ำ R และคลาสปกติ U เท่ากับ 0.75 และ 0.25 โดย likelihood ของ [ขุ่น, อุ่น] ใน R คือ [0.80, 0.50] และใน U คือ [0.50, 0.90] คลาสใดมีคะแนนก่อน normalize สูงกว่า และสูงกว่าเท่าใด | A water sample has both a turbidity flag and a warmth flag. Naive Bayes uses priors 0.75 for Recheck (R) and 0.25 for Routine (U). Their likelihoods in order [turbidity flag, warmth flag] are [0.80, 0.50] for R and [0.50, 0.90] for U. Which class has the higher raw score, and by how much? |
| A | U, สูงกว่า 0.0500 | U, higher by 0.0500 |
| B | R, สูงกว่า 0.1125 | R, higher by 0.1125 |
| C | R, สูงกว่า 0.1500 | R, higher by 0.1500 |
| D | R, สูงกว่า 0.1875 | R, higher by 0.1875 |
| Why D | คะแนน R = 0.75 × 0.80 × 0.50 = 0.3000 ส่วน U = 0.25 × 0.50 × 0.90 = 0.1125 ดังนั้น R สูงกว่า 0.3000 − 0.1125 = 0.1875 | R scores 0.75 × 0.80 × 0.50 = 0.3000 and U scores 0.25 × 0.50 × 0.90 = 0.1125. R leads by 0.3000 − 0.1125 = 0.1875. |
| If A | 0.45 − 0.40 = 0.05 ใช้เฉพาะผลคูณของ likelihood ให้คูณด้วย prior ของแต่ละคลาสก่อนหาผลต่าง | The gap 0.45 − 0.40 = 0.05 uses only the products of the likelihoods. Include each class prior before finding the gap. |
| If B | R ชนะจริง ส่วน 0.1125 คือคะแนนของ U ให้ลบค่านี้จากคะแนนของ R เพื่อหาว่าชนะเท่าใด | R does win. The value 0.1125 is U’s score. Subtract it from R’s score to find the margin. |
| If C | 0.1500 มาจาก 0.75 × 0.50 − 0.25 × 0.90 ซึ่งใช้เฉพาะสัญญาณอุ่น ให้คูณ likelihood ของสัญญาณขุ่นในคะแนนของทั้งสองคลาสด้วย | The difference 0.75 × 0.50 − 0.25 × 0.90 uses the warmth flag alone. Include the turbidity likelihood in both scores. |

### m2-q06 · Answer A · Revisit w08-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดล Naive Bayes ใช้ทั้งคอลัมน์ “สัญญาณเตือนการนำไฟฟ้า” และ “สถานะปกติ” โดยสถานะปกติเป็นจริงก็ต่อเมื่อสัญญาณเตือนดับ และทั้งสองค่ามีการเปลี่ยนแปลงภายในแต่ละคลาส วิธีใดแก้การใช้หลักฐานซ้ำในกรณีนี้โดยตรง | A Naive Bayes model uses both a conductivity alarm and a “normal status” column. Normal status is true exactly when the alarm is off, and the flags vary within each class. Which change directly addresses the repeated evidence? |
| A | ใช้เพียงหนึ่งคอลัมน์เป็น feature | Use only one of the two columns as a feature. |
| B | ใช้ทั้งสองคอลัมน์แล้ว normalize คะแนน | Keep both columns and normalize the scores. |
| C | ใช้ทั้งสองคอลัมน์แล้วคัดลอกแถวฝึกเพิ่ม | Keep both columns and duplicate the training rows. |
| D | ใช้ทั้งสองคอลัมน์แล้วปรับ prior ให้เท่ากัน | Keep both columns and give the classes equal priors. |
| Why A | ภายในคลาสเดียวกัน ค่าหนึ่งกำหนดอีกค่าได้ จึงขัดกับ conditional independence การคูณ likelihood ทั้งสองอาจขยายความมั่นใจเกินจริง การเก็บคอลัมน์เดียวใช้สัญญาณนี้เพียงครั้งเดียว | Within a class, either feature determines the other, violating conditional independence. Multiplying both likelihoods can inflate confidence. One column records the signal once. |
| If B | การ normalize หารคะแนนทุกคลาสด้วยผลรวมเดียวกัน จึงคงอัตราส่วนคะแนนที่อาจถูกขยายไปแล้ว | Normalization divides all scores by the same total, preserving any inflated score ratio. |
| If C | การคัดลอกทุกแถวคงสัดส่วนเดิมไว้ และสัญญาณหนึ่งยังกำหนดอีกสัญญาณเหมือนเดิม | Copying the training rows preserves their proportions. Either flag still determines the other. |
| If D | การปรับ prior เปลี่ยนความน่าจะเป็นก่อนเห็นหลักฐาน ส่วนความสัมพันธ์ระหว่างสองคอลัมน์เกิดภายในแต่ละคลาส | Equalizing priors changes the probabilities before seeing evidence. The dependence occurs within each class. |

### m2-q07 · Answer D · Revisit w08-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใช้ bag of words แบบนับจำนวนกับบันทึกซ่อม M “check drain valve check”, N “check valve drain drain”, O “valve check check drain” และ P “check drain valve valve” โดยคอลัมน์เรียงเป็น [check, drain, valve] บันทึกคู่ใดได้เวกเตอร์เดียวกัน และข้อมูลใดหายไป | A count-based bag of words uses columns [check, drain, valve] for four service logs. M is “check drain valve check”, N is “check valve drain drain”, O is “valve check check drain”, and P is “check drain valve valve”. Which pair has the same vector, and what information is lost? |
| A | M กับ N, ลำดับคำ | M and N, word order |
| B | M กับ P, ลำดับคำ | M and P, word order |
| C | M กับ O, จำนวนครั้งของคำ | M and O, word counts |
| D | M กับ O, ลำดับคำ | M and O, word order |
| Why D | ทั้ง M และ O ให้เวกเตอร์ [2, 1, 1] เพราะมี check 2 ครั้ง, drain 1 ครั้ง และ valve 1 ครั้ง ผลนับเท่ากันแม้ลำดับคำต่างกัน | Both M and O give [2, 1, 1], with 2 occurrences of check, 1 of drain, and 1 of valve. The counts stay the same when the order changes. |
| If A | M และ N พบคำชุดเดียวกัน แต่ N มี drain 2 ครั้ง ส่วน M มี 1 ครั้ง ต้องเก็บจำนวนครั้งด้วย | M and N contain the same vocabulary words, but N has 2 occurrences of drain and M has 1. Count the repetitions. |
| If B | สามคำแรกของ M กับ P ตรงกัน คำสุดท้ายต่างกัน ทำให้จำนวน check และ valve ต่างกันตามไปด้วย | M and P share their first three words. The different final word changes both the check and valve counts. |
| If C | เลือกคู่ถูกแล้ว เวกเตอร์เก็บจำนวนครั้งของแต่ละคำ แต่ตำแหน่งของคำแต่ละครั้งหายไป | The pair is correct. The vector keeps each word’s count and discards the positions of its occurrences. |

### m2-q08 · Answer C · Revisit w08-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | คำว่า “rattle” อยู่ใน training vocabulary ของ Naive Bayes แบบนับคำ แต่ไม่เคยพบในข้อความฝึกของคลาส R ข้อความใหม่มีคำนี้ โดย prior และ likelihood ของคำอื่นใน R เป็นบวก คะแนน R จะเป็นอย่างไรก่อน smoothing และการเติมจำนวนเล็กน้อยช่วยอย่างไร | The word “rattle” is in the training vocabulary of a count-based Naive Bayes model, but never appears in class R’s training messages. A new message contains it. The prior and all other word likelihoods for R are positive. What happens to R’s score before smoothing, and how does adding a small count help? |
| A | คะแนนเป็นบวก และ smoothing เพิ่ม prior ของ R | The score is positive, and smoothing raises R’s prior. |
| B | คะแนนเป็นบวก และ smoothing ข้ามคำที่ไม่พบใน R | The score is positive, and smoothing skips the unseen word in R. |
| C | คะแนนเป็นศูนย์ และ smoothing ทำให้ likelihood ของคำนั้นเป็นบวก | The score is zero, and smoothing gives the word a positive likelihood. |
| D | คะแนนเป็นศูนย์ และ smoothing ลบคำนี้ออกจาก vocabulary | The score is zero, and smoothing removes the word from the vocabulary. |
| Why C | คะแนน R เป็นผลคูณที่มีตัวประกอบ P(rattle ∣ R) = 0 จึงเป็นศูนย์ เมื่อเติมจำนวนเล็กน้อย ค่า likelihood นี้เป็นบวกและหลักฐานคำอื่นส่งผลต่อคะแนนได้อีกครั้ง | R’s score is a product that includes P(rattle ∣ R) = 0, so it is zero. A small added count makes the likelihood positive and lets the other word evidence affect the score. |
| If A | prior ที่เป็นบวกยังต้องคูณด้วย likelihood ที่เป็นศูนย์ การเติมจำนวนคำแก้ที่ likelihood | A positive prior still multiplies a zero likelihood. The added word count changes the likelihood. |
| If B | “rattle” อยู่ใน vocabulary จึงเป็นตัวประกอบของคะแนนใน R ก่อน smoothing ตัวประกอบนี้เป็นศูนย์ | Since “rattle” is in the vocabulary, it contributes a factor to R’s score. That factor is zero before smoothing. |
| If D | คำนี้ยังอยู่ใน vocabulary การปรับจำนวนทำให้ค่าที่ประมาณสำหรับคำนี้ใน R สูงกว่าศูนย์ | The word stays in the vocabulary. Adjusting the count gives it a positive likelihood estimate in R. |

### m2-q09 · Answer A · Revisit w09-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | รายงานสถานีสูบน้ำเก็บอัตราการไหล ค่าการสั่น และคำตัดสินของช่างว่า “ซ่อม” หรือ “ปกติ” ต้องการฝึก decision tree ให้ทำนายคำตัดสินจากค่าที่วัดก่อนช่างตรวจ ในรายงานฝึก ข้อใดคือ features และ label | A pump-station log records flow rate, vibration, and a technician’s “service” or “routine” decision. You want a decision tree to predict that decision using measurements recorded before inspection. In the training log, which are the features and the label? |
| A | features คืออัตราการไหลกับค่าการสั่น และ label คือคำตัดสิน | Features are flow and vibration. The label is the decision. |
| B | features คืออัตราการไหลกับคำตัดสิน และ label คือค่าการสั่น | Features are flow and the decision. The label is vibration. |
| C | features คือค่าการสั่นกับคำตัดสิน และ label คืออัตราการไหล | Features are vibration and the decision. The label is flow. |
| D | features คืออัตราการไหล ค่าการสั่น และคำตัดสิน และ label คือคำตัดสิน | Features are flow, vibration, and the decision. The label is the decision. |
| Why A | อัตราการไหลและค่าการสั่นเป็นข้อมูลที่ต้นไม้จะใช้ตอนทำนาย คำตัดสินที่ช่างให้เป็นคำตอบอ้างอิงในชุดฝึก จึงเป็น label | Flow and vibration are available when the tree makes a prediction. The recorded decision is the target, so it is the label. |
| If B | ค่าการสั่นเป็นข้อมูลที่วัดก่อนตรวจ โจทย์ให้ทำนายคำตัดสินของช่าง จึงใช้คำตัดสินเป็น label | Vibration is a measurement available before inspection. The tree is trained to predict the technician’s decision. |
| If C | อัตราการไหลเป็นข้อมูลนำเข้า เป้าหมายคือคลาส “ซ่อม” หรือ “ปกติ” ตามคำตัดสิน | Flow is an input measurement. The target is the technician’s “service” or “routine” class. |
| If D | การป้อนคำตัดสินเป็น feature จะให้คำตอบแก่โมเดลตั้งแต่ก่อนทำนาย เลือกเฉพาะค่าที่มีอยู่ก่อนช่างตรวจเป็น features | Using the decision as a feature would give the tree the answer in advance. Use the measurements that are available before inspection. |

### m2-q10 · Answer D · Revisit w09-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้นไม้สองต้นทำนายชุดฝึกได้ถูกทุกฉบับ ต้น X ใช้กฎจากค่าที่วัดเพียงกฎเดียว ต้น Y เพิ่มกิ่งข้อยกเว้นตามรหัสล็อตหลายกิ่ง ต้องนำไปใช้กับล็อตใหม่ เหตุผลใดสนับสนุนให้เริ่มพิจารณาต้น X | Two trees both classify every training report correctly. Tree X uses one measurement rule. Tree Y adds several exceptions based on lot codes. The tree will be used on new lots. Why is X a good starting choice? |
| A | คะแนนบนชุดฝึกที่เท่ากันรับประกันความแม่นยำเท่ากันบนล็อตใหม่ | Equal training accuracy guarantees equal accuracy on new lots. |
| B | ต้นที่ทำนายชุดฝึกถูกทุกฉบับพ้นความเสี่ยงที่จะ overfit แล้ว | A tree that classifies every training report correctly has avoided overfitting. |
| C | การเลือก split แบบ greedy รับประกันว่าต้น X ดีที่สุดบนล็อตใหม่ | Greedy split selection guarantees that X performs best on new lots. |
| D | กฎที่น้อยกว่าช่วยลดโอกาสจำข้อยกเว้นเฉพาะล็อตที่ใช้ฝึก | Fewer rules reduce the chance of memorizing quirks tied to the training lots. |
| Why D | การทายชุดฝึกได้เหมือนกันยังเปิดโอกาสให้ต้นไม้เรียนรู้กฎคนละแบบ กิ่งเฉพาะล็อตอาจจับรายละเอียดที่ไม่เกิดซ้ำ ต้น X เรียบง่ายกว่า แต่ต้องใช้ชุดตรวจสอบเพื่อประเมินผลกับล็อตใหม่ | The same training predictions can come from different rules. Lot-specific branches can fit patterns that fail to recur. X is simpler, and held-out data is needed to judge its performance on new lots. |
| If A | ความแม่นยำในชุดฝึกบอกผลเฉพาะตัวอย่างที่ใช้สร้างต้นไม้ ให้ใช้ล็อตที่กันไว้เปรียบเทียบการทำนายข้อมูลใหม่ | Training accuracy measures fit to the reports used to build the trees. Compare them on held-out lots to assess generalization. |
| If B | การได้คะแนนฝึกเต็มยังเกิดได้เมื่อจดจำข้อยกเว้นของข้อมูลฝึก ให้ตรวจว่ากฎยังใช้ได้กับข้อมูลที่กันไว้หรือไม่ | A perfect training score can come from memorizing exceptions. Check whether the rules work on held-out reports. |
| If C | greedy เลือก split ตามเกณฑ์ที่โหนดปัจจุบัน ความแม่นยำบนล็อตใหม่ต้องวัดแยก | A greedy algorithm selects a split by the current node’s criterion. Accuracy on new lots needs its own evaluation. |

### m2-q11 · Answer B · Revisit w09-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนด X, Y และ Z มีจำนวนรายงานตามคลาส [ตรวจซ้ำ, ปกติ] เท่ากับ [3, 6], [9, 18] และ [9, 0] ตามลำดับ ถ้า H แทน entropy ของการกระจายคลาส ข้อใดเปรียบเทียบ H ของสามโหนดได้ถูกต้อง | Nodes X, Y, and Z have [Recheck, Routine] counts [3, 6], [9, 18], and [9, 0], respectively. Let H be the entropy of the class distribution. Which comparison is correct? |
| A | H(Y) > H(X) > H(Z) = 0 | H(Y) > H(X) > H(Z) = 0 |
| B | H(X) = H(Y) > H(Z) = 0 | H(X) = H(Y) > H(Z) = 0 |
| C | H(X) > H(Y) > H(Z) = 0 | H(X) > H(Y) > H(Z) = 0 |
| D | H(Z) > H(X) = H(Y) | H(Z) > H(X) = H(Y) |
| Why B | X และ Y มีสัดส่วนคลาส [1/3, 2/3] เหมือนกัน จึงมี entropy เท่ากัน ส่วน Z มีคลาสเดียวจึงมี entropy 0 สำหรับสองคลาส entropy สูงสุดที่สัดส่วนเท่ากัน | X and Y have the same class proportions [1/3, 2/3], so their entropies match. Z is pure and has entropy 0. With two classes, entropy is highest when the proportions are equal. |
| If A | จำนวนรายงานใน Y มากกว่า แต่ทั้งสองคลาสเพิ่มในอัตราเดียวกัน entropy ใช้สัดส่วนคลาส | Y has more reports, but its counts grow by the same factor for each class. Entropy uses the class proportions. |
| If C | ตัวอย่างมากขึ้นอาจทำให้ประมาณสัดส่วนได้แม่นขึ้น ค่า entropy ของโหนดใช้สัดส่วนที่คำนวณได้ ซึ่งเท่ากันใน X และ Y | More reports can make proportions easier to estimate precisely. Node entropy uses the observed proportions, which are the same in X and Y. |
| If D | Z มีป้ายกำกับเพียงคลาสเดียว จึงทราบคลาสแน่นอนเมื่อสุ่มจากโหนดนี้ และ entropy เป็น 0 | Z has only one class. The label of a draw from the node is certain, so its entropy is 0. |

### m2-q12 · Answer B · Revisit w09-c15

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดแม่มีจำนวนรายงานตามคลาส [ตรวจซ้ำ, ปกติ] = [6, 6] การแบ่ง X ให้โหนดลูก [2, 0] กับ [4, 6] การแบ่ง Y ให้ [5, 1] กับ [1, 5] เกณฑ์ Gini reduction เลือกการแบ่งใด และลด impurity ได้เท่าใดเมื่อปัดเป็นทศนิยม 3 ตำแหน่ง | A parent has class counts [Recheck, Routine] = [6, 6]. Split X produces children [2, 0] and [4, 6]. Split Y produces [5, 1] and [1, 5]. Which split gives the larger Gini reduction, and what is that reduction to 3 decimal places? |
| A | X, ลดลง 0.100 | X, reduction 0.100 |
| B | Y, ลดลง 0.222 | Y, reduction 0.222 |
| C | X, ลดลง 0.260 | X, reduction 0.260 |
| D | Y, ลดลง 0.278 | Y, reduction 0.278 |
| Why B | Gini ของโหนดแม่เท่ากับ 0.5 การแบ่ง X เหลือ Gini ถ่วงน้ำหนัก (2/12) × 0 + (10/12) × 2 × (4/10) × (6/10) = 0.400 จึงลดลง 0.100 การแบ่ง Y เหลือ Gini เท่ากันทั้งสองลูก คือ 2 × (5/6) × (1/6) ≈ 0.278 จึงลดลงมากกว่าที่ 0.5 − 0.278 ≈ 0.222 | The parent’s Gini is 0.5. X leaves (2/12) × 0 + (10/12) × 2 × (4/10) × (6/10) = 0.400, a reduction of 0.100. Y’s children both have Gini 2 × (5/6) × (1/6) ≈ 0.278, so Y has the larger reduction, 0.5 − 0.278 ≈ 0.222. |
| If A | 0.100 เป็นผลลดของ X จริง เกณฑ์นี้เลือกการลดที่มากที่สุด ซึ่งคือ Y ที่ลดได้ 0.222 | X does reduce Gini by 0.100. Choose the larger reduction, which is Y’s 0.222. |
| If C | 0.260 ให้น้ำหนักลูกของ X เท่ากัน ให้ใช้ 2/12 สำหรับลูกบริสุทธิ์และ 10/12 สำหรับลูกที่มีคลาสผสม | The reduction 0.260 gives X’s children equal weight. Use 2/12 for the pure child and 10/12 for the mixed child. |
| If D | 0.278 เป็น Gini ถ่วงน้ำหนักที่ยังเหลือหลังแบ่ง Y ให้ลบออกจาก 0.5 ของโหนดแม่เพื่อหาผลลด | The value 0.278 is Y’s remaining weighted Gini. Subtract it from the parent’s 0.5 to find the reduction. |

### m2-q13 · Answer C · Revisit w09-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมหนึ่งให้คะแนนการแบ่งโหนดด้วย Gini impurity อีกทีมใช้ entropy ทั้งคู่พิจารณาโหนดที่มีได้สองคลาส ข้อใดอธิบายความสัมพันธ์ของสองเกณฑ์ได้ถูกต้อง | One team evaluates tree splits using Gini impurity. Another uses entropy. Both consider nodes with two possible classes. Which statement correctly relates the two measures? |
| A | ที่โหนดบริสุทธิ์ entropy เป็นศูนย์ ส่วน Gini impurity มีค่าสูงสุด | Entropy is zero at a pure node, and Gini impurity is highest there. |
| B | เมื่อทั้งคู่ให้ค่าต่ำกับโหนดบริสุทธิ์ ทั้งคู่จึงจัดอันดับ split เหมือนกันเสมอ | Since both score pure nodes low, they always rank splits identically. |
| C | ทั้งคู่เป็นศูนย์ที่โหนดบริสุทธิ์และสูงสุดเมื่อคลาสมีสัดส่วนเท่ากัน แต่ใช้คนละสเกล | Both are zero at pure nodes and peak at an even mix, on different scales. |
| D | เลือก split โดยเทียบผลลด Gini กับผลลด entropy จากคนละเกณฑ์ได้โดยตรง | Choose a split by comparing its numerical Gini reduction directly with an entropy reduction. |
| Why C | ทั้งสองเกณฑ์ให้ค่าความไม่บริสุทธิ์สูงขึ้นเมื่อคลาสผสมกันมากขึ้น ค่าสูงสุดของสองคลาสคือ 0.5 สำหรับ Gini และ 1 บิตสำหรับ entropy เมื่อต้องจัดอันดับ split ให้ใช้เกณฑ์เดียวกันตลอด | Both measures assign higher impurity to more mixed binary nodes. Their maxima are 0.5 for Gini and 1 bit for entropy. Use one criterion consistently when ranking splits. |
| If A | โหนดบริสุทธิ์มีสัดส่วน [1, 0] จึงได้ Gini = 1 − (1² + 0²) = 0 เช่นเดียวกับ entropy | A pure node has proportions [1, 0], giving Gini = 1 − (1² + 0²) = 0, the same as entropy. |
| If B | เกณฑ์ทั้งสองมักเห็นตรงกัน แต่รูปของฟังก์ชันต่างกันและอาจจัดอันดับผลรวมถ่วงน้ำหนักของลูกต่างกัน | The criteria often agree, but their curves differ and can rank weighted child impurities differently. |
| If D | ผลลดของทั้งสองเกณฑ์อยู่คนละสเกล ให้คำนวณทุก split ด้วย Gini หรือใช้ entropy กับทุก split | The reductions are on different scales. Evaluate all candidate splits using the same measure. |

### m2-q14 · Answer C · Revisit w09-c16

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ค่าที่เรียงแล้วคือ [1, 3, 6, 10, 15, 21] โดยมีป้ายกำกับ [U, U, U, R, R, R] ตามลำดับ ต้นไม้พิจารณา threshold t ที่เป็นจุดกึ่งกลางระหว่างค่าติดกันเท่านั้น โดยส่งค่าที่ ≤ t ไปทางซ้าย ค่า t ข้อใดลด Gini impurity ได้มากที่สุด | The sorted readings are [1, 3, 6, 10, 15, 21], with labels [U, U, U, R, R, R] in that order. The tree tests only thresholds t midway between adjacent readings, sending values ≤ t left. Which t gives the greatest Gini reduction? |
| A | 4.5 | 4.5 |
| B | 6 | 6 |
| C | 8 | 8 |
| D | 12.5 | 12.5 |
| Why C | รอยต่อระหว่าง U ตัวสุดท้ายกับ R ตัวแรกอยู่ระหว่าง 6 และ 10 จึงเลือก (6 + 10)/2 = 8 ทั้งสองโหนดลูกบริสุทธิ์ ทำให้ Gini ถ่วงน้ำหนักเป็น 0 | The boundary between the last U and first R lies between 6 and 10. Their midpoint is (6 + 10)/2 = 8. Both children are pure, giving zero weighted Gini. |
| If A | 4.5 อยู่ระหว่างค่าที่เป็น U ทั้งคู่ จึงยังเหลือ U หนึ่งตัวปะปนกับ R ทางขวา | The midpoint 4.5 lies between two U readings. One U still shares the right child with the R readings. |
| If B | 6 เป็นค่าที่วัดได้ ค่า threshold ที่โจทย์กำหนดให้พิจารณาต้องเป็นจุดกึ่งกลางของค่าติดกัน | The value 6 is an observed reading. The candidate thresholds in the question are midpoints of adjacent values. |
| If D | 12.5 อยู่ในช่องว่างระหว่าง R สองตัว แม้ช่องว่างนี้กว้างกว่า แต่ยังมี R อยู่กับ U ทางซ้าย | The midpoint 12.5 lies in a wider gap between two R readings. It still puts one R together with the U readings on the left. |

### m2-q15 · Answer B · Revisit w09-c19

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมเทียบต้นไม้ที่จำกัดความลึก [2, 4, 6, 8] จำนวนที่ทายถูกจากชุดฝึก 100 ฉบับคือ [71, 82, 91, 96] และจากชุดตรวจสอบเดียวกัน 40 ฉบับคือ [30, 35, 33, 31] ตามลำดับ หากเลือกเพื่อให้ความแม่นยำบนข้อมูลใหม่สูง ควรจำกัดความลึกเท่าใด | A team compares tree depth caps [2, 4, 6, 8]. Correct counts on 100 training reports are [71, 82, 91, 96], and on the same 40 held-out validation reports they are [30, 35, 33, 31], respectively. Which depth cap should the team choose for accuracy on new reports? |
| A | ลึก 2 ชั้น | Depth 2 |
| B | ลึก 4 ชั้น | Depth 4 |
| C | ลึก 6 ชั้น | Depth 6 |
| D | ลึก 8 ชั้น | Depth 8 |
| Why B | ความลึก 4 ทำได้ดีที่สุดบนชุดตรวจสอบ คือ 35/40 เมื่อเพิ่มความลึกต่อไป ต้นไม้ทายข้อมูลฝึกถูกมากขึ้นแต่ทายชุดตรวจสอบถูกน้อยลง | Depth 4 does best on validation, with 35/40 correct. At greater depths, the trees get more training reports right while getting fewer validation reports right. |
| If A | ความลึก 2 เรียบง่ายที่สุด แต่ทายชุดตรวจสอบถูก 30 ฉบับ ความลึก 4 ทายถูก 35 ฉบับบนชุดเดียวกัน | Depth 2 is the simplest, with 30 correct validation reports. Depth 4 gets 35 right on that same set. |
| If C | ความลึก 6 ทายชุดฝึกถูกเกิน 90 ฉบับ แต่ได้เพียง 33/40 บนชุดตรวจสอบ ให้เลือกจากชุดตรวจสอบ | Depth 6 gets over 90 training reports right but only 33/40 on validation. Select the depth using validation performance. |
| If D | ความลึก 8 ให้คะแนนฝึกสูงสุด แต่ทายชุดตรวจสอบถูก 31/40 ซึ่งต่ำกว่าความลึก 4 | Depth 8 has the best training score, but its 31/40 on validation falls below depth 4. |

### m2-q16 · Answer D · Revisit w10-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมมีตารางค่าที่วัดหลายตัวแปรต่อสถานีและไม่มีป้ายกำกับ งาน X คือจัดสถานีที่คล้ายกันให้อยู่กลุ่มเดียวกัน งาน Y คือลดข้อมูลของแต่ละสถานีให้เหลือสองพิกัดสำหรับวาดกราฟ ควรใช้วิธีประเภทใดกับแต่ละงาน | A team has several measurements per monitoring site and no target labels. Task X is to group similar sites. Task Y is to represent each site with two coordinates for plotting. What approach fits each task? |
| A | X ใช้ dimensionality reduction และ Y ใช้ clustering | X uses dimensionality reduction. Y uses clustering. |
| B | X ใช้ clustering และ Y ใช้หมายเลขกลุ่มแทนพิกัดจากข้อมูล | X uses clustering. Y uses cluster IDs as data coordinates. |
| C | X ใช้ supervised classification และ Y ใช้ dimensionality reduction | X uses supervised classification. Y uses dimensionality reduction. |
| D | X ใช้ clustering และ Y ใช้ dimensionality reduction | X uses clustering. Y uses dimensionality reduction. |
| Why D | clustering ให้สมาชิกของแต่ละกลุ่ม ส่วน dimensionality reduction เช่น PCA สร้างพิกัดสรุปใหม่ให้แต่ละสถานี ทั้งสองวิธีทำงานกับข้อมูลที่ไม่มีป้ายกำกับได้ | Clustering assigns sites to groups. Dimensionality reduction such as PCA gives each site new summary coordinates. Both can work on unlabeled data. |
| If A | การลดมิติสร้างตัวแทนขนาดเล็กตามงาน Y ส่วนงาน X ต้องการจัดสมาชิกเข้ากลุ่ม | Dimensionality reduction gives the compact representation needed by Y. X requires group membership. |
| If B | หมายเลขกลุ่มใช้ระบุสมาชิกของกลุ่ม เปลี่ยนชื่อกลุ่มได้โดยไม่เปลี่ยนข้อมูล การลดมิติสร้างพิกัดให้แต่ละสถานี | Cluster IDs identify memberships and can be renamed freely. Dimensionality reduction computes coordinates for each site. |
| If C | การฝึกตัวจำแนกแบบ supervised ต้องมีป้ายกำกับเป้าหมาย งาน X มีเพียงค่าที่วัด จึงใช้ clustering เพื่อค้นหากลุ่ม | A supervised classifier needs target labels during training. X has measurements alone, so use clustering to find groups. |

### m2-q17 · Answer C · Revisit w10-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใช้พิกัด (ปริมาตรน้ำต่อวัน, ออกซิเจนละลายน้ำ) ของสถานี x = (120, 4) และ centroid J = (100, 8), K = (150, 5) ใช้ squared Euclidean distance เปรียบเทียบก่อนและหลังหารเฉพาะปริมาตรของทั้งสถานีและ centroid ด้วย 10 คู่ centroid ที่ใกล้ที่สุดตามลำดับ [ก่อน, หลัง] คือข้อใด | Use coordinates (daily water volume, dissolved oxygen) for site x = (120, 4) and centroids J = (100, 8) and K = (150, 5). Compare squared Euclidean distances before and after dividing just the volume coordinate of the site and both centroids by 10. Which centroids are closest in order [before, after]? |
| A | [J, J] | [J, J] |
| B | [K, J] | [K, J] |
| C | [J, K] | [J, K] |
| D | [K, K] | [K, K] |
| Why C | ก่อนปรับสเกล ระยะกำลังสองถึง J และ K คือ 20² + 4² = 416 และ 30² + 1² = 901 หลังหารเฉพาะผลต่างของปริมาตรด้วย 10 ได้ 2² + 4² = 20 และ 3² + 1² = 10 จึงเปลี่ยนจาก J เป็น K | Before scaling, the squared distances to J and K are 20² + 4² = 416 and 30² + 1² = 901. After scaling just the volume differences by 10, they are 2² + 4² = 20 and 3² + 1² = 10. The closest center switches from J to K. |
| If A | การหารทั้งสองพิกัดด้วยตัวเดียวกันจะคงลำดับเดิม โจทย์ลดสเกลเฉพาะปริมาตร จึงทำให้ K ใกล้กว่า | A common scale factor on both coordinates would preserve the ordering. Scaling just volume makes K closer here. |
| If B | ลำดับในคู่นี้กลับกัน จากข้อมูลดิบ 416 < 901 จึงเลือก J ส่วนหลังปรับสเกล 10 < 20 จึงเลือก K | The order is reversed. Before scaling, 416 < 901 favors J. After scaling, 10 < 20 favors K. |
| If D | ถ้าดูเฉพาะออกซิเจนละลายน้ำ K จะใกล้กว่าทั้งสองครั้ง ต้องนับผลต่างของปริมาตรด้วย โดยเฉพาะก่อนปรับสเกล | Dissolved oxygen by itself favors K both times. Include the volume differences, which matter especially before scaling. |

### m2-q18 · Answer C · Revisit w10-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมลอง K-Means บนข้อมูลสถานีชุดเดียวกันโดยคงการปรับสเกลเดิม ค่า inertia ที่ k = [1, 2, 3, 4, 5, 6] คือ [640, 330, 120, 105, 96, 90] ตามลำดับ ใช้เกณฑ์ elbow เพื่อหาจุดที่การเพิ่มกลุ่มเริ่มลด inertia ได้เพียงเล็กน้อย ควรเลือก k เท่าใด | A team fits K-Means to the same sites with the same scaling. For k = [1, 2, 3, 4, 5, 6], the respective inertia values are [640, 330, 120, 105, 96, 90]. Use the elbow criterion to locate the point after which adding clusters gives only small reductions. Which k should the team choose? |
| A | k = 1 | k = 1 |
| B | k = 2 | k = 2 |
| C | k = 3 | k = 3 |
| D | k = 6 | k = 6 |
| Why C | การเพิ่ม k ถึง 3 ลด inertia ครั้งละ 310 และ 210 หลังจากนั้นลดเพียง 15, 9 และ 6 จึงเห็นจุดศอกที่ k = 3 | The reductions up to k = 3 are 310 and 210. The next reductions are only 15, 9, and 6. The elbow is at k = 3. |
| If A | k = 1 ใช้กลุ่มน้อยที่สุด แต่การเพิ่มเป็น 2 หรือ 3 ยังช่วยลด inertia ได้มาก | The choice k = 1 uses the fewest groups. Increasing to 2 or 3 still lowers inertia substantially. |
| If B | การเพิ่มจาก 1 เป็น 2 ลดได้มากที่สุด แต่จาก 2 เป็น 3 ยังลดได้อีก 210 ให้หาจุดที่การลดเริ่มเล็กลงชัดเจน | The largest single drop is from 1 to 2, but going from 2 to 3 still saves 210. Look for the bend where the drops become much smaller. |
| If D | k = 6 ให้ inertia ต่ำที่สุดในชุดนี้ เกณฑ์ elbow ดูว่าการเพิ่มกลุ่มเริ่มให้ผลลดลงน้อยเมื่อใด | The choice k = 6 gives the lowest observed inertia. The elbow asks when adding another group starts to yield little improvement. |

### m2-q19 · Answer A · Revisit w10-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | dendrogram ของสถานี A–F รวม A กับ B ที่ความสูง 1, D กับ E ที่ 2, AB กับ C ที่ 3.5, DE กับ F ที่ 5 และ ABC กับ DEF ที่ 9 เมื่อตัดที่ความสูง 3.5 ให้นับว่าการรวมที่ความสูงเท่ากับรอยตัดเกิดแล้ว จะเหลือกี่กลุ่ม | A dendrogram of sites A–F merges A and B at height 1, D and E at 2, AB and C at 3.5, DE and F at 5, and ABC and DEF at 9. Cut at height 3.5, including merges exactly at the cut. How many clusters remain? |
| A | 3 กลุ่ม | 3 clusters |
| B | 4 กลุ่ม | 4 clusters |
| C | 5 กลุ่ม | 5 clusters |
| D | 6 กลุ่ม | 6 clusters |
| Why A | การรวมที่ความสูง 1, 2 และ 3.5 อยู่ที่หรือต่ำกว่ารอยตัด จึงเหลือกลุ่ม {A, B, C}, {D, E} และ {F} รวม 3 กลุ่ม | The merges at 1, 2, and 3.5 are at or below the cut. The remaining groups are {A, B, C}, {D, E}, and {F}, for 3 clusters. |
| If B | 4 กลุ่มนับเฉพาะการรวมต่ำกว่ารอยตัด ต้องรวม AB กับ C ที่ความสูง 3.5 ด้วย | Four clusters result from including only merges below the cut. Include the AB and C merge at 3.5 too. |
| If C | 5 กลุ่มเกิดหลังการรวมครั้งแรกเท่านั้น ที่รอยตัดนี้ยังรวม D กับ E และรวม AB กับ C ด้วย | Five clusters remain after the first merge alone. Also include the D and E merge and the AB and C merge. |
| If D | 6 คือจำนวนใบก่อนรวมกลุ่ม ให้ไล่ทุกการรวมจนถึงความสูงรอยตัด | Six is the number of leaves before any merges. Apply the merges up through the cut height. |

### m2-q20 · Answer D · Revisit w10-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | หลังลบค่าเฉลี่ยของแต่ละตัวแปรแล้ว สถานีหนึ่งมีเวกเตอร์ x = [−5, 10] ทิศทาง PC1 ที่มีความยาวหนึ่งหน่วยคือ u = [−3/5, 4/5] ค่า PC1 score ของสถานีนี้เท่ากับเท่าใด | After centering both features, a site has vector x = [−5, 10]. The unit-length PC1 direction is u = [−3/5, 4/5]. What is the site’s PC1 score? |
| A | 5 | 5 |
| B | 8 | 8 |
| C | 10 | 10 |
| D | 11 | 11 |
| Why D | ค่า score เป็น dot product ของข้อมูลที่ลบค่าเฉลี่ยแล้วกับทิศทาง PC1 ได้ (−5) × (−3/5) + 10 × (4/5) = 3 + 8 = 11 | The dot product of the centered record and the PC1 direction gives (−5) × (−3/5) + 10 × (4/5) = 3 + 8 = 11. |
| If A | ค่า 5 เกิดจากใช้ −3 ในพจน์แรก ตัวเลขติดลบสองตัวคูณกันให้ +3 | The value 5 uses −3 for the first term. Multiplying two negative factors gives +3. |
| If B | ค่า 8 เป็นส่วนจากตัวแปรที่สองเพียงตัวเดียว ให้บวกส่วนจากตัวแปรแรกด้วย | The value 8 is the second feature’s contribution alone. Add the first feature’s contribution too. |
| If C | ค่า 10 คือพิกัดที่สองของ x ให้คูณแต่ละพิกัดด้วยสัมประสิทธิ์ PC1 ที่ตรงกันแล้วรวม | The value 10 is x’s second coordinate. Multiply each coordinate by its PC1 coefficient and sum the products. |

### m2-q21 · Answer B · Revisit w10-c15

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมสร้างแผนภาพ t-SNE จากค่าที่วัดชุดเดิม เมื่อเปลี่ยน random seed เพื่อนบ้านของสถานีหนึ่งบนแผนภาพเปลี่ยนไปมาก ทีมควรตรวจอย่างไรก่อนสรุปว่าสถานีใดคล้ายกัน | A team builds t-SNE maps from the same measurements. Changing the random seed changes most of one site's plotted neighbors. How should the team check which sites are similar before drawing a conclusion? |
| A | เลือกเฉพาะรอบที่เห็นเกาะแยกชัดที่สุด แล้วอ่านกลุ่มจากแผนภาพนั้น | Keep the run with the clearest islands and read groups from that map. |
| B | เทียบเพื่อนบ้านในหลายรอบ เปลี่ยน seed หรือ perplexity ทีละอย่าง แล้วเทียบค่าที่วัดเดิม | Compare neighborhoods across runs, varying seed or perplexity one at a time. Check the original measurements. |
| C | จัดว่าคู่ที่มีพิกัดแกนนอนใกล้กันในแต่ละรอบมีค่าที่วัดคล้ายกัน | Treat similar horizontal coordinates across runs as evidence of similar measurement profiles. |
| D | เปลี่ยน seed กับ perplexity พร้อมกัน แล้วอธิบายทุกความต่างด้วย perplexity | Change both seed and perplexity at once and attribute all differences to perplexity. |
| Why B | seed และ perplexity ต่างมีผลต่อแผนภาพ การเปลี่ยนทีละอย่างช่วยให้เห็นว่ากลุ่มเพื่อนบ้านไวต่อการตั้งค่าใด ส่วนค่าที่วัดเดิมใช้ตรวจว่าความคล้ายเกิดขึ้นในข้อมูลเดิม | Seed and perplexity can both affect the map. Varying one at a time shows which setting affects a neighborhood. The original measurements help verify whether the sites have similar profiles. |
| If A | เกาะที่แยกชัดของรอบเดียวอาจเกิดจากการจัดวาง ให้ตรวจเพื่อนบ้านที่พบซ้ำในหลายรอบ | Well-separated islands in one run can reflect the layout. Check which neighbors recur across runs. |
| If C | พิกัดแกนนอนของ t-SNE เป็นค่าที่สร้างขึ้นสำหรับแต่ละแผนภาพ ให้เปรียบเทียบเพื่อนบ้านและค่าที่วัดเดิม | Each map constructs its own horizontal coordinates. Compare neighborhoods and the original measurements. |
| If D | เมื่อเปลี่ยนสองค่าในคราวเดียว ผลของสองปัจจัยปะปนกัน ให้คงค่าหนึ่งไว้ขณะเปลี่ยนอีกค่า | Changing both settings confounds their effects. Hold one setting fixed while varying the other. |

### m2-q22 · Answer B · Revisit w10-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | กลุ่ม X มีพิกัด [2, 4, 9] และกลุ่ม Y มีพิกัด [14, 18] บนแกนเดียว ระยะระหว่างจุดใช้ผลต่างสัมบูรณ์ ถ้าเหลือเพียงสองกลุ่มนี้ ค่า average linkage เท่าใด และจะรวมกลุ่มกันหรือไม่เมื่อตัด dendrogram ที่ความสูง 10 | Groups X and Y lie on one axis with locations [2, 4, 9] and [14, 18]. Point distance is the absolute difference. With just these two clusters left, what is their average-linkage distance, and do they merge by a dendrogram cut at height 10? |
| A | 5, รวมกัน | 5, merge |
| B | 11, ยังแยกกัน | 11, stay separate |
| C | 11, รวมกัน | 11, merge |
| D | 16, ยังแยกกัน | 16, stay separate |
| Why B | ระยะข้ามกลุ่มทั้ง 6 คู่คือ [12, 16, 10, 14, 5, 9] average linkage คือ 66/6 = 11 ซึ่งสูงกว่ารอยตัด 10 จึงยังแยกกัน | The 6 cross-group distances are [12, 16, 10, 14, 5, 9]. Average linkage is 66/6 = 11, above the cut at 10, so the groups stay separate. |
| If A | 5 เป็นระยะของคู่ที่ใกล้ที่สุด จึงเป็น single linkage ให้เฉลี่ยทุกคู่สำหรับ average linkage | Five is the closest cross-pair distance, which gives single linkage. Average linkage uses every cross pair. |
| If C | ระยะ 11 ถูกต้อง แต่การรวมที่สูงกว่ารอยตัด 10 ยังไม่เกิดในกลุ่มที่ได้จากการตัดนี้ | The distance 11 is correct. A merge above the cut at 10 lies outside the groups present at that cut. |
| If D | 16 เป็นระยะของคู่ที่ไกลที่สุด จึงเป็น complete linkage ให้ใช้ค่าเฉลี่ยของทั้ง 6 คู่ | Sixteen is the farthest cross-pair distance, which gives complete linkage. Take the mean of all 6 distances. |

### m2-q23 · Answer D · Revisit w11-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมแบ่งข้อมูลสถานีเป็นชุดฝึก ชุดตรวจสอบ และชุดทดสอบที่กันไว้ ต้องทำสามงานตามลำดับ ได้แก่ ปรับน้ำหนัก เลือกจำนวนหน่วยในชั้นซ่อน และรายงานความแม่นยำบนข้อมูลใหม่หลังเลือกโมเดลแล้ว ควรใช้ชุดใดในแต่ละงาน | A team splits its station data into training, validation, and held-out test sets. It needs to fit the weights, select the hidden-layer width, and report accuracy on new data after selection. Which sets should it use for those three tasks, in order? |
| A | [ชุดฝึก, ชุดทดสอบ, ชุดตรวจสอบ] | [training, test, validation] |
| B | [ชุดตรวจสอบ, ชุดฝึก, ชุดทดสอบ] | [validation, training, test] |
| C | [ชุดทดสอบ, ชุดตรวจสอบ, ชุดฝึก] | [test, validation, training] |
| D | [ชุดฝึก, ชุดตรวจสอบ, ชุดทดสอบ] | [training, validation, test] |
| Why D | ใช้ชุดฝึกปรับน้ำหนักและใช้ผลบนชุดตรวจสอบเลือกความกว้างของชั้นซ่อน เมื่อเลือกเสร็จแล้วให้ใช้ชุดทดสอบประเมินว่าโมเดลใช้กับข้อมูลใหม่ได้ดีเพียงใด | Fit weights on training data and use validation performance to choose the hidden-layer width. After selection, use the held-out test set to assess generalization. |
| If A | ถ้าใช้ชุดทดสอบเลือกความกว้าง ผลบนชุดนั้นจะมีส่วนกำหนดโมเดล ให้เลือกจากชุดตรวจสอบและเก็บชุดทดสอบไว้ประเมินภายหลัง | Using the test set to tune width makes its results part of model selection. Choose with validation and reserve the test set for final evaluation. |
| If B | การปรับน้ำหนักต้องใช้ชุดฝึก ใช้ชุดตรวจสอบที่แยกออกมาเพื่อเปรียบเทียบว่าความกว้างใดทำงานกับข้อมูลใหม่ได้ดีกว่า | Fit the weights on the training set. Use the separate validation set to compare widths on examples outside training. |
| If C | การฝึกด้วยชุดทดสอบจะใช้ข้อมูลที่กันไว้ในการปรับน้ำหนัก ให้ใช้ชุดฝึกปรับและใช้ชุดทดสอบประเมินโมเดลที่เลือกแล้ว | Fitting on the test set uses up the independent evaluation data. Fit on training data and evaluate the selected model on the test set. |

### m2-q24 · Answer D · Revisit w11-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | dense layer รับเวกเตอร์คอลัมน์ x = [4, 3] มี W = [2, 1; −1, −2] (หนึ่งแถวต่อนิวรอนเอาต์พุต) และ b = [1, −1] คำนวณ z = Wx + b แล้วใช้ ReLU กับแต่ละค่า เอาต์พุตตามลำดับนิวรอนคือข้อใด | A dense layer takes column vector x = [4, 3], with W = [2, 1; −1, −2] (one row per output neuron) and b = [1, −1]. Compute z = Wx + b and apply ReLU elementwise. What is the output in neuron order? |
| A | [6, 0] | [6, 0] |
| B | [11, 0] | [11, 0] |
| C | [12, −11] | [12, −11] |
| D | [12, 0] | [12, 0] |
| Why D | แถวแรกได้ 2 × 4 + 1 × 3 + 1 = 12 แถวสองได้ (−1) × 4 + (−2) × 3 − 1 = −11 จากนั้น ReLU คงค่า 12 และเปลี่ยน −11 เป็น 0 | The first row gives 2 × 4 + 1 × 3 + 1 = 12. The second gives (−1) × 4 + (−2) × 3 − 1 = −11. ReLU keeps 12 and maps −11 to 0. |
| If A | ค่านี้ใช้แต่ละคอลัมน์เป็นน้ำหนักหนึ่งชุด โจทย์จัดน้ำหนักของนิวรอนแต่ละตัวไว้คนละแถว | This treats each column as a neuron’s weights. In this question, each neuron’s weights occupy one row. |
| If B | 11 คือผลคูณแถวแรกกับ x ก่อนบวก bias ให้บวก 1 กับนิวรอนแรกก่อนใช้ ReLU | The value 11 is the first dot product before the bias. Add 1 to the first neuron before applying ReLU. |
| If C | คู่นี้เป็น z ก่อน activation จากนั้น ReLU จะเปลี่ยนค่าติดลบของนิวรอนที่สองเป็น 0 | This is z before activation. ReLU then maps the negative second entry to 0. |

### m2-q25 · Answer B · Revisit w11-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โครงข่าย dense มีขนาดเรียงจาก input ผ่านชั้นซ่อนสองชั้นไปยัง output เป็น 6 → 4 → 3 → 1 ทุกนิวรอนในชั้นซ่อนและชั้น output มี bias 1 ค่า พารามิเตอร์ที่เรียนรู้ได้รวมกี่ค่า | A dense network has sizes 6 → 4 → 3 → 1 from input through two hidden layers to output. Each hidden and output neuron has 1 bias. How many trainable parameters are there in total? |
| A | 39 ค่า | 39 parameters |
| B | 47 ค่า | 47 parameters |
| C | 53 ค่า | 53 parameters |
| D | 78 ค่า | 78 parameters |
| Why B | ชั้นซ่อนแรกมี (6 + 1) × 4 = 28 ค่า ชั้นซ่อนที่สองมี (4 + 1) × 3 = 15 ค่า และชั้น output มี (3 + 1) × 1 = 4 ค่า รวม 47 ค่า | The first hidden layer uses (6 + 1) × 4 = 28 parameters, the second uses (4 + 1) × 3 = 15, and the output layer uses (3 + 1) × 1 = 4. The total is 47. |
| If A | 39 นับเฉพาะน้ำหนักของชั้นทั้งสาม ให้บวก bias ของนิวรอนทั้ง 4 + 3 + 1 ตัว | The value 39 counts only weights. Add the bias for each of the 4 + 3 + 1 hidden and output neurons. |
| If C | 53 รวม bias เพิ่มให้อินพุตทั้ง 6 ค่า โจทย์ให้ bias เฉพาะนิวรอนในชั้นซ่อนและชั้น output | The value 53 adds a bias for each of the 6 inputs. Biases belong to the neurons in the hidden and output layers. |
| If D | 78 นับ bias หนึ่งค่าต่อเส้นเชื่อม ความจริงทุกเส้นที่เข้าถึงนิวรอนเดียวกันใช้ bias ของนิวรอนนั้นเพียงค่าเดียว | The value 78 counts one bias per connection. All connections entering a neuron share its single bias term. |

### m2-q26 · Answer A · Revisit w11-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ให้ z เป็นเวกเตอร์ logits ที่ทุกค่ามีค่าจำกัด ทีมลบ logit ที่มากที่สุดออกจากทุกค่าใน z ก่อนใช้ Softmax ตามสูตรคณิตศาสตร์ ผลความน่าจะเป็นเทียบกับการใช้ Softmax กับ z โดยตรงเป็นอย่างไร | Let z be a vector of finite logits. The team subtracts the largest logit from every entry before applying Softmax. How do the probabilities from the Softmax formula compare with applying it directly to z? |
| A | ความน่าจะเป็นเท่าเดิม ทุกค่าเป็นบวก ผลรวมเป็น 1 และลำดับคลาสคงเดิม | The probabilities are unchanged, all positive, sum to 1, and preserve class order. |
| B | คลาสที่มี logit สูงสุดได้ความน่าจะเป็น 0 และคลาสที่เหลือรวมกันได้ 1 | The class with the largest logit gets probability 0, and the remaining classes sum to 1. |
| C | ความน่าจะเป็นทุกคลาสลดลงเท่ากัน จึงคงลำดับคลาสเดิมไว้ | Every probability decreases by the same amount, preserving the class order. |
| D | ทุกความน่าจะเป็นเป็นบวกและรวมกันได้ 1 แต่จะใกล้เคียงกันมากขึ้น | The probabilities stay positive and sum to 1, but become more uniform. |
| Why A | ถ้า m คือ logit สูงสุด ค่า exp(zᵢ − m) เท่ากับ exp(zᵢ)/exp(m) ตัวประกอบร่วมจึงตัดกันระหว่างตัวเศษกับตัวหาร ทำให้ความน่าจะเป็นบวกชุดเดิมที่รวมได้ 1 และคงลำดับของ logits | If m is the maximum logit, exp(zᵢ − m) equals exp(zᵢ)/exp(m). This common factor cancels in normalization, preserving the positive probabilities, their sum of 1, and their logit order. |
| If B | logit สูงสุดกลายเป็น 0 แต่ exp(0) = 1 ค่านี้ยังถูกนำไป normalize และยังให้ความน่าจะเป็นสูงสุด | The largest shifted logit is 0, and exp(0) = 1. It still contributes to normalization and still has the largest probability. |
| If C | ค่าที่ถูกลบคือ logits ก่อนยกกำลัง การเปลี่ยนนี้คูณค่า exponential ทุกตัวด้วยตัวประกอบเดียวกันซึ่งตัดออกตอน normalize | The subtraction acts on logits. It multiplies all exponentials by a common factor, which cancels when they are normalized. |
| If D | การเลื่อน logits เท่ากันรักษาผลต่างระหว่างทุกคู่ อัตราส่วนของ exponential จึงเท่าเดิมและความน่าจะเป็นไม่กระจายเข้าใกล้กัน | A common shift preserves every logit difference. The exponential ratios and the resulting probabilities stay the same. |

### m2-q27 · Answer D · Revisit w11-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | งาน X ต้องให้ความน่าจะเป็นรวม 1 สำหรับสภาพเครื่องกรองที่เกิดได้ทีละคลาสเดียว งาน Y ต้องทำนายค่าความดันตกคร่อมหลังปรับสเกลเป็นจำนวนจริงหนึ่งค่า คู่ output layer และ loss ใดเหมาะกับสองงานนี้ | Task X needs probabilities summing to 1 for mutually exclusive filter conditions. Task Y predicts one real-valued scaled pressure drop. Which output layer and loss suit each task? |
| A | X ใช้ Softmax กับ MSE และ Y ใช้ linear กับ cross-entropy | X uses Softmax with MSE. Y uses linear output with cross-entropy. |
| B | X ใช้ linear กับ MSE และ Y ใช้ Softmax กับ cross-entropy | X uses linear output with MSE. Y uses Softmax with cross-entropy. |
| C | X และ Y ใช้ Softmax กับ cross-entropy ทั้งคู่ | X and Y both use Softmax with cross-entropy. |
| D | X ใช้ Softmax กับ cross-entropy และ Y ใช้ linear กับ MSE | X uses Softmax with cross-entropy. Y uses linear output with MSE. |
| Why D | Softmax สร้างความน่าจะเป็นรวม 1 สำหรับ X และ cross-entropy ให้ loss ต่ำลงเมื่อโมเดลให้ความน่าจะเป็นกับคลาสจริงสูงขึ้น สำหรับ Y เอาต์พุต linear ให้ค่าจำนวนจริงและ MSE เฉลี่ยกำลังสองของความคลาดเคลื่อน | Softmax gives X a probability distribution, and cross-entropy falls as the true class receives more probability. For Y, a linear output gives a real-valued prediction and MSE averages its squared errors. |
| If A | cross-entropy แบบจำแนกคลาสใช้ความน่าจะเป็นของคลาสจริง ส่วนเป้าหมายของ Y เป็นค่าที่วัดเชิงตัวเลข ให้ใช้ MSE วัดความคลาดเคลื่อนของค่านั้น | Classification cross-entropy uses the probability of the true class. Y has a numeric target, so use MSE to measure the error in that reading. |
| If B | คู่นี้สลับงานจำแนกคลาสกับงานทำนายตัวเลข X ต้องการผลรวมความน่าจะเป็น 1 และ Y ต้องการค่าจำนวนจริงหนึ่งค่า | This swaps the classification and regression setups. X needs probabilities that sum to 1, and Y needs a single real-valued prediction. |
| If C | Softmax ใช้กระจายความน่าจะเป็นข้ามคลาส ถ้ามีเพียงเอาต์พุตเดียวค่าจะเป็น 1 เสมอ ให้ใช้เอาต์พุต linear เพื่อทำนายค่าของ Y | Softmax distributes probability over classes. On a single score it always returns 1. Use a linear output for Y’s reading. |

### m2-q28 · Answer D · Revisit w11-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ความคลาดเคลื่อนหลังปรับสเกลแบบไร้หน่วยคือ [−1, 1, 1, 5] ให้ MAE เป็นค่าเฉลี่ยค่าสัมบูรณ์ของความคลาดเคลื่อน จงหา [MAE, MSE] และระบุว่า loss ใดเพิ่มขึ้นมากกว่าเมื่อเทียบกับกรณีที่ค่าตัวสุดท้ายเป็น 1 | The dimensionless scaled errors are [−1, 1, 1, 5]. MAE is the mean of the absolute errors. Find [MAE, MSE], and identify which loss increases more compared with a last error of 1. |
| A | [1.5, 7], MSE เพิ่มมากกว่า | [1.5, 7], MSE increases more |
| B | [2, 1], MAE เพิ่มมากกว่า | [2, 1], MAE increases more |
| C | [2, 4], MSE เพิ่มมากกว่า | [2, 4], MSE increases more |
| D | [2, 7], MSE เพิ่มมากกว่า | [2, 7], MSE increases more |
| Why D | MAE = (1 + 1 + 1 + 5)/4 = 2 และ MSE = (1 + 1 + 1 + 25)/4 = 7 ถ้าค่าท้ายเป็น 1 ทั้งสอง loss จะเท่ากับ 1 เมื่อค่าท้ายเป็น 5 จึงเพิ่มขึ้น 1 และ 6 ตามลำดับ ทำให้ MSE ไวต่อค่าผิดปกตินี้มากกว่า | MAE = (1 + 1 + 1 + 5)/4 = 2 and MSE = (1 + 1 + 1 + 25)/4 = 7. Both losses would be 1 if the last error were 1. They increase by 1 and 6, respectively, so MSE is more sensitive to this outlier. |
| If A | 1.5 คือค่าเฉลี่ยที่รวมเครื่องหมายของความคลาดเคลื่อน ให้ใช้ค่าสัมบูรณ์ของ −1 เป็น 1 ก่อนเฉลี่ย | The value 1.5 averages the signed errors. Take the absolute value of −1 before computing MAE. |
| If B | MSE = 1 ได้จากการละค่าผิดปกติออก ให้รวม 5² = 25 ในผลรวมและหารด้วย 4 | An MSE of 1 omits the outlier. Include 5² = 25 in the sum and divide by 4. |
| If C | 4 มาจากการยกกำลังสองหลังเฉลี่ยค่าสัมบูรณ์ สำหรับ MSE ให้ยกกำลังสองความคลาดเคลื่อนแต่ละตัวก่อนเฉลี่ย | The value 4 comes from squaring the mean absolute error. For MSE, square each error before taking the mean. |

### m2-q29 · Answer A · Revisit w11-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในการฝึกหนึ่ง mini-batch ต้องทำสามงานตามลำดับ คือคำนวณคำทำนายกับ loss หาเกรเดียนต์ของ loss เทียบกับน้ำหนักแต่ละตัว และปรับน้ำหนักด้วยเกรเดียนต์ที่ได้ ขั้นตอนใดรับผิดชอบแต่ละงาน | Training on a mini-batch involves three tasks in order. Compute the predictions and loss, find the loss gradient for each weight, and use those gradients to update the weights. Which step carries out each task? |
| A | [forward pass, backpropagation, optimizer step] | [forward pass, backpropagation, optimizer step] |
| B | [forward pass, optimizer step, backpropagation] | [forward pass, optimizer step, backpropagation] |
| C | [backpropagation, forward pass, optimizer step] | [backpropagation, forward pass, optimizer step] |
| D | [optimizer step, backpropagation, forward pass] | [optimizer step, backpropagation, forward pass] |
| Why A | forward pass คำนวณคำทำนายและ loss ด้วยน้ำหนักปัจจุบัน backpropagation ใช้กฎลูกโซ่คำนวณเกรเดียนต์ย้อนจาก loss ผ่านชั้นต่าง ๆ แล้ว optimizer จึงใช้เกรเดียนต์ปรับน้ำหนัก | The forward pass evaluates predictions and loss at the current weights. Backpropagation applies the chain rule backward from the loss through the layers. The optimizer then uses those gradients to update the weights. |
| If B | optimizer ต้องรับเกรเดียนต์จาก backpropagation ก่อนจึงนำไปปรับน้ำหนักได้ | The optimizer needs the gradients computed by backpropagation before updating weights. |
| If C | ต้องคำนวณคำทำนายและ loss ไปข้างหน้าก่อน แล้วจึงย้อนหาเกรเดียนต์จาก loss | Compute predictions and loss in the forward pass first. Backpropagation then differentiates the loss backward. |
| If D | optimizer ปรับน้ำหนักหลังจากได้เกรเดียนต์ งานแรกคือใช้ค่าน้ำหนักปัจจุบันคำนวณคำทำนายแบบ forward pass | The optimizer updates the weights after gradients are available. The first task is a forward pass using the current weights. |

### m2-q30 · Answer B · Revisit w11-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | น้ำหนักปัจจุบันคือ w = 1.2 ได้เกรเดียนต์ ∂L/∂w = −4 และใช้ learning rate η = 0.15 หลังทำ gradient descent หนึ่งก้าว น้ำหนักใหม่เท่ากับเท่าใด | The current weight is w = 1.2. Its gradient is ∂L/∂w = −4 and the learning rate is η = 0.15. What is the weight after one gradient descent step? |
| A | 0.6 | 0.6 |
| B | 1.8 | 1.8 |
| C | 2.4 | 2.4 |
| D | 5.2 | 5.2 |
| Why B | ก้าว gradient descent ลบ learning rate คูณเกรเดียนต์ จึงได้ 1.2 − 0.15 × (−4) = 1.2 + 0.6 = 1.8 | Gradient descent subtracts the learning rate times the gradient. The new weight is 1.2 − 0.15 × (−4) = 1.2 + 0.6 = 1.8. |
| If A | 0.6 เกิดจากเดินตามทิศของเกรเดียนต์ เมื่อลบเกรเดียนต์ติดลบตามสูตร น้ำหนักจะเพิ่มขึ้น | The value 0.6 steps in the gradient’s direction. Subtracting the negative gradient term increases the weight. |
| If C | ค่านี้นับการเพิ่ม 0.6 สองครั้ง โจทย์ให้ปรับน้ำหนักเพียงก้าวเดียว | This applies the increase of 0.6 twice. The question asks for a single update. |
| If D | 5.2 ลบเกรเดียนต์เต็มค่า ให้คูณด้วย learning rate 0.15 ก่อนปรับ | The value 5.2 subtracts the full gradient. Scale it by the learning rate 0.15 before updating. |

### m2-q31 · Answer B · Revisit w11-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลมีแนวโน้ม overfit เมื่อฝึกกับข้อมูลจำนวนน้อย ข้อใดมีแต่แนวทางที่ใช้ลด overfitting ระหว่างฝึก | A model tends to overfit a small training set. Which group consists entirely of training-time strategies for limiting overfitting? |
| A | dropout, L2, เพิ่มจำนวน epoch โดยไม่ดู validation และ data augmentation ที่คงป้ายกำกับ | Dropout, L2, extra epochs regardless of validation, and label-preserving augmentation |
| B | dropout, L2, early stopping และ data augmentation ที่คงป้ายกำกับ | Dropout, L2, early stopping, and label-preserving augmentation |
| C | เพิ่ม learning rate อย่างเดียว, L2, early stopping และ data augmentation ที่คงป้ายกำกับ | A higher learning rate alone, L2, early stopping, and label-preserving augmentation |
| D | dropout, L2, early stopping และคัดลอกข้อมูลฝึกทุกแถวโดยคงค่าเดิม | Dropout, L2, early stopping, and unchanged copies of every training example |
| Why B | dropout สุ่มปิด activation ระหว่างฝึกและ L2 เพิ่มโทษให้น้ำหนักขนาดใหญ่ early stopping ใช้ชุดตรวจสอบกำหนดจุดหยุด ส่วน data augmentation เพิ่มความหลากหลายของตัวอย่างฝึกโดยคงป้ายกำกับ | Dropout masks activations during training and L2 penalizes large weights. Early stopping uses validation to decide when to stop, and label-preserving augmentation adds variety to the training examples. |
| If A | การฝึกนานขึ้นโดยไม่ดู validation อาจทำให้โมเดลจำรายละเอียดชุดฝึกมากขึ้น early stopping ใช้ผลบนข้อมูลที่กันไว้ช่วยกำหนดจุดหยุด | More epochs regardless of validation can let the model fit more training quirks. Early stopping uses held-out performance to decide when to stop. |
| If C | learning rate ควบคุมขนาดก้าวของ optimizer การเพิ่มค่านี้อย่างเดียวอาจทำให้การฝึกไม่เสถียร ให้เลือกวิธีที่ออกแบบมาลดการจำข้อมูลฝึก | The learning rate controls the optimizer’s step size. Raising it alone can destabilize training. Use a method designed to limit overfitting. |
| If D | การคัดลอกตัวอย่างแบบเดิมเพิ่มจำนวนแถวแต่ยังเป็นข้อมูลชุดเดิม augmentation ที่คงป้ายกำกับใช้รูปแบบที่เปลี่ยนจากต้นฉบับเพื่อเพิ่มความหลากหลาย | Exact copies add rows with the same information. Label-preserving augmentation introduces variations in the training examples. |

### m2-q32 · Answer C · Revisit w11-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | epoch 1 ถึง 5 มี training loss [1.00, 0.74, 0.61, 0.50, 0.46] และ validation loss [1.08, 0.82, 0.68, 0.75, 0.84] ตามลำดับ สัญญาณ overfitting เริ่มเห็นที่ epoch ใด ควรเก็บ checkpoint ใด และใช้ชุดทดสอบที่กันไว้เมื่อใด | For epochs 1 through 5, training loss is [1.00, 0.74, 0.61, 0.50, 0.46] and validation loss is [1.08, 0.82, 0.68, 0.75, 0.84]. When do signs of overfitting first appear, which checkpoint should you keep, and when should you use the held-out test set? |
| A | เริ่มรอบ 3 เก็บรอบ 2 และทดสอบหลังเลือก | Starts at 3, keep 2, test after selection |
| B | เริ่มรอบ 4 เก็บรอบ 3 และใช้ชุดทดสอบช่วยเลือก | Starts at 4, keep 3, use test data to select |
| C | เริ่มรอบ 4 เก็บรอบ 3 และทดสอบหลังเลือก | Starts at 4, keep 3, test after selection |
| D | เริ่มรอบ 5 เก็บรอบ 5 และทดสอบหลังเลือก | Starts at 5, keep 5, test after selection |
| Why C | รอบ 4 เป็นครั้งแรกที่ validation loss สูงขึ้นขณะที่ training loss ยังลดลง เก็บ checkpoint รอบ 3 ซึ่งให้ validation loss ต่ำสุด 0.68 แล้วใช้ชุดทดสอบเพียงครั้งเดียวกับโมเดลที่เลือกแล้ว | Epoch 4 is the first rise in validation loss while training loss is still falling. Keep epoch 3, where validation loss is lowest at 0.68. Use the test set once on the selected model. |
| If A | รอบ 3 ยังทำให้ loss ทั้งสองชุดลดลง สัญญาณเริ่มที่รอบ 4 และค่าต่ำสุดบนชุดตรวจสอบอยู่ที่รอบ 3 | Both losses still improve at epoch 3. The first rise is at epoch 4, and the lowest validation loss is at epoch 3. |
| If B | เลือกจุดเริ่มและ checkpoint ถูกต้อง ให้ใช้ชุดตรวจสอบเป็นข้อมูลเลือกและเก็บชุดทดสอบไว้รายงานผลหลังเลือก | The epoch and checkpoint are correct. Use validation for selection and reserve the test set for the final evaluation. |
| If D | รอบ 5 ให้ training loss ต่ำสุด แต่ validation loss เริ่มสูงขึ้นตั้งแต่รอบ 4 และต่ำสุดที่รอบ 3 | Epoch 5 has the lowest training loss. Validation loss started rising at epoch 4 and was lowest at epoch 3. |

### m2-q33 · Answer B · Revisit w12-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | เปรียบเทียบการประมวลผลภาพขนาดเล็กกับภาพที่สูงและกว้างขึ้นโดยมีจำนวนช่องสัญญาณเท่าเดิม วิธี X ใช้ convolution ที่ขนาดและจำนวน filter คงเดิม วิธี Y ใช้ dense layer รับภาพที่ flatten แล้ว โดยมีจำนวนนิวรอนเอาต์พุตคงเดิม จำนวนพารามิเตอร์ของแต่ละวิธีเปลี่ยนอย่างไร | Compare a small image with a taller and wider image that has the same number of channels. Method X uses a convolution with the same filter sizes and count. Method Y uses a dense layer on the flattened image, with the same number of output neurons. How do their parameter counts change? |
| A | X คงเดิม และ Y คงเดิม | X stays the same, and Y stays the same. |
| B | X คงเดิม และ Y เพิ่มขึ้น | X stays the same, and Y increases. |
| C | X เพิ่มขึ้น และ Y เพิ่มขึ้น | X increases, and Y increases. |
| D | X เพิ่มขึ้น และ Y คงเดิม | X increases, and Y stays the same. |
| Why B | convolution เลื่อน filter ชุดเดิมไปใช้ซ้ำ เมื่อภาพใหญ่ขึ้นจึงเพิ่มจำนวนตำแหน่งที่คำนวณ ส่วน dense รับเวกเตอร์ยาวขึ้นหลัง flatten นิวรอนหนึ่งตัวจึงต้องมีน้ำหนักเพิ่มตามจำนวนอินพุต | Convolution shares the same filters across positions. A larger image gives more positions to compute. Flattening gives the dense layer a longer vector, so each of its output neurons needs more input weights. |
| If A | จำนวนพารามิเตอร์ของ X คงเดิมจริง ส่วน Y ต้องมีเส้นเชื่อมจากทุกสมาชิกในเวกเตอร์ที่ยาวขึ้น | X’s parameter count stays the same. Y needs a connection from every entry in the longer flattened vector. |
| If C | ภาพใหญ่ขึ้นทำให้ X ใช้ filter ที่ตำแหน่งมากขึ้น แต่ตำแหน่งเหล่านั้นแชร์น้ำหนักชุดเดียวกัน | X applies its filters at more positions in the larger image. Those positions share the same filter weights. |
| If D | การใช้น้ำหนักซ้ำที่หลายตำแหน่งเป็นคุณสมบัติของ convolution ส่วน dense ต้องเพิ่มน้ำหนักเมื่อจำนวนอินพุตเพิ่ม | Convolution reuses weights across positions. A dense layer needs more weights when the input length increases. |

### m2-q34 · Answer A · Revisit w12-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | convolution ใช้ filter 7 × 7, stride 1 และไม่มี dilation ต้องการให้ความสูงและความกว้างของเอาต์พุตเท่าเดิม ควรเติม zero padding สมมาตรด้านละกี่พิกเซล | A convolution uses a 7 × 7 filter, stride 1, and no dilation. How many pixels of symmetric zero padding per side keep the output height and width unchanged? |
| A | 3 พิกเซล | 3 pixels |
| B | 4 พิกเซล | 4 pixels |
| C | 6 พิกเซล | 6 pixels |
| D | 7 พิกเซล | 7 pixels |
| Why A | สำหรับด้านยาว D เอาต์พุตมีขนาด D + 2P − 7 + 1 = D + 2P − 6 ให้เท่ากับ D จะได้ 2P = 6 จึงเติมด้านละ 3 พิกเซล | For input size D, the output size is D + 2P − 7 + 1 = D + 2P − 6. To keep size D, set 2P = 6, giving 3 pixels per side. |
| If B | การหาร 7 ด้วย 2 แล้วปัดขึ้นนับช่องตรงกลางเกินมา เมื่อ stride เป็น 1 ให้คิดจากช่วงที่เหลือข้างจุดกลางคือ (7 − 1)/2 | Rounding up half of 7 counts an extra position. Center the 7-wide window and use the (7 − 1)/2 positions on either side. |
| If C | 6 คือจำนวนที่เติมรวมสองด้านต่อหนึ่งแกน แบ่งเท่ากันเป็นข้างละ 3 | Six is the total padding along an axis. Divide it equally between its two sides. |
| If D | 7 คือความกว้างของ filter ส่วน padding ต่อด้านเท่ากับจำนวนตำแหน่งจากจุดกลางไปถึงขอบ filter | Seven is the filter width. The padding per side is the number of positions from its center to one edge. |

### m2-q35 · Answer C · Revisit w12-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพขนาด 18 × 22 × 3 (สูง × กว้าง × ช่องสัญญาณ) ผ่าน convolution มาตรฐานที่ใช้ filter 5 × 5 จำนวน 6 ตัว, stride 1, zero padding ข้างละ 2 ทุกด้าน และไม่มี dilation เอาต์พุตมีขนาดเท่าใด | An 18 × 22 × 3 image (height × width × channels) passes through a standard convolution with 6 filters of size 5 × 5, stride 1, 2 pixels of zero padding on each side, and no dilation. What is the output shape? |
| A | 14 × 18 × 6 | 14 × 18 × 6 |
| B | 18 × 22 × 3 | 18 × 22 × 3 |
| C | 18 × 22 × 6 | 18 × 22 × 6 |
| D | 22 × 26 × 6 | 22 × 26 × 6 |
| Why C | ความสูงคือ 18 + 2 × 2 − 5 + 1 = 18 และความกว้างคือ 22 + 2 × 2 − 5 + 1 = 22 filter แต่ละตัวให้หนึ่ง feature map จึงมี 6 ช่อง | The height is 18 + 2 × 2 − 5 + 1 = 18 and the width is 22 + 2 × 2 − 5 + 1 = 22. Each of the 6 filters writes one feature map. |
| If A | 14 × 18 เป็นขนาดเมื่อใช้ padding 0 โจทย์เติมขอบด้านละ 2 ทำให้ขนาดเชิงพื้นที่เท่าเดิม | The 14 × 18 grid comes from padding 0. With 2 pixels added on each side, the spatial dimensions stay the same. |
| If B | เลข 3 คือจำนวนช่องอินพุต แต่ละ filter รวมข้อมูลจากช่องอินพุตเพื่อให้หนึ่ง feature map จึงได้ 6 ช่องเอาต์พุต | Three is the input channel count. Each filter combines those input channels to produce one feature map, giving 6 output channels. |
| If D | 22 × 26 เป็นขนาดอินพุตหลังเติมขอบ ให้นับเฉพาะตำแหน่งที่วางหน้าต่าง 5 × 5 ได้ครบ | The 22 × 26 grid is the padded input size. Count just the positions where the full 5 × 5 window fits. |

### m2-q36 · Answer A · Revisit w12-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ชั้น convolution แบบมาตรฐานรับ feature map 64 ช่อง ใช้ filter 3 × 3 จำนวน 128 ตัว แต่ละตัวมี bias 1 ค่า ใช้ stride 1, padding 1 ทุกด้าน และไม่มี dilation มีพารามิเตอร์ที่เรียนรู้ได้ทั้งหมดกี่ค่า | A standard convolution receives 64 input channels and uses 128 filters of size 3 × 3, with 1 bias per filter. It uses stride 1, padding 1 on each side, and no dilation. How many trainable parameters are there? |
| A | 73,856 ค่า | 73,856 parameters |
| B | 73,920 ค่า | 73,920 parameters |
| C | 74,880 ค่า | 74,880 parameters |
| D | 147,584 ค่า | 147,584 parameters |
| Why A | filter หนึ่งตัวรับครบ 64 ช่อง จึงมี 3 × 3 × 64 = 576 น้ำหนักและ bias 1 ค่า รวมทั้งชั้นเป็น (576 + 1) × 128 = 73,856 ค่า | Each filter spans all 64 input channels. It has 3 × 3 × 64 = 576 weights plus 1 bias, giving (576 + 1) × 128 = 73,856 parameters. |
| If B | 73,920 รวม bias เพิ่มให้ช่องอินพุตอีก 64 ค่า โจทย์ให้ bias เฉพาะตัวละ 1 ค่าสำหรับ filter ทั้ง 128 ตัว | The count 73,920 adds 64 extra biases for the inputs. The layer has one bias per filter, for 128 biases total. |
| If C | 74,880 นับ 9 bias ต่อ filter ตามตำแหน่งในหน้าต่าง 3 × 3 แต่ filter หนึ่งตัวรวมผลคูณแล้วบวก bias เพียง 1 ค่า | The count 74,880 uses 9 biases per filter, one per kernel position. A filter adds 1 bias to its combined response. |
| If D | 147,584 ใช้ 128 เป็นความลึกของ filter เลขนี้เป็นจำนวน filter ส่วนความลึกของแต่ละตัวเท่ากับ 64 ช่องอินพุต | The count 147,584 uses 128 as the filter depth. That is the number of filters. Each filter’s depth is the 64 input channels. |

### m2-q37 · Answer B · Revisit w12-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | tensor ขนาด 26 × 18 × 24 (สูง × กว้าง × ช่องสัญญาณ) ผ่าน max pooling มาตรฐานแบบหน้าต่าง 2 × 2, stride 2 และ padding 0 ขนาดเอาต์พุตและจำนวนพารามิเตอร์ที่เรียนรู้ได้ของขั้น pooling คือข้อใด | A 26 × 18 × 24 tensor (height × width × channels) passes through standard 2 × 2 max pooling, stride 2, with padding 0. What are the output shape and the number of trainable pooling parameters? |
| A | 13 × 9 × 1, 0 ค่า | 13 × 9 × 1, 0 parameters |
| B | 13 × 9 × 24, 0 ค่า | 13 × 9 × 24, 0 parameters |
| C | 13 × 9 × 24, 4 ค่า | 13 × 9 × 24, 4 parameters |
| D | 25 × 17 × 24, 0 ค่า | 25 × 17 × 24, 0 parameters |
| Why B | หน้าต่างไม่ทับกัน จึงได้ 26/2 = 13 แถวและ 18/2 = 9 คอลัมน์ต่อช่อง pooling ทำงานแยกครบ 24 ช่อง และการหาค่าสูงสุดไม่ต้องเรียนรู้น้ำหนัก | The nonoverlapping windows give 26/2 = 13 rows and 18/2 = 9 columns per channel. Pooling operates separately on all 24 channels, and the maximum rule has no trainable weights. |
| If A | การรวมช่องสัญญาณทั้งหมดเป็นช่องเดียวใช้การลดตามแกนช่อง แต่ max pooling นี้ทำแยกทีละช่อง | Collapsing to one channel would pool across channels. This max pooling acts on each channel separately. |
| If C | 4 คือจำนวนค่าที่อ่านในหน้าต่างหนึ่งชุด ขั้น max pooling เลือกค่าสูงสุดตามกฎคงที่โดยไม่มีน้ำหนักให้เรียนรู้ | Four is the number of values in a window. Max pooling selects the largest by a fixed rule with no learned weights. |
| If D | 25 × 17 เป็นขนาดเมื่อเลื่อนหน้าต่างทีละช่อง โจทย์ใช้ stride 2 จึงวางหน้าต่างทุกสองช่อง | The 25 × 17 shape uses one-cell steps. The given stride 2 places windows every two positions. |

### m2-q38 · Answer C · Revisit w12-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพผ่าน conv 3 × 3 (stride 1) → max pooling 2 × 2 (stride 2) → conv 3 × 3 (stride 1) ทุกชั้นใช้ padding 0 และไม่มี dilation เอาต์พุตหนึ่งตำแหน่งของชั้นสุดท้ายมี receptive field บนภาพต้นฉบับขนาดเท่าใด | An image passes through conv 3 × 3 (stride 1) → max pooling 2 × 2 (stride 2) → conv 3 × 3 (stride 1). All layers use padding 0 and no dilation. What is the receptive field on the original image for one output position in the final layer? |
| A | 5 × 5 พิกเซล | 5 × 5 pixels |
| B | 6 × 6 พิกเซล | 6 × 6 pixels |
| C | 8 × 8 พิกเซล | 8 × 8 pixels |
| D | 9 × 9 พิกเซล | 9 × 9 pixels |
| Why C | ต่อหนึ่งแกน conv แรกครอบคลุม 3 พิกเซล แล้ว pooling รวมสองตำแหน่งที่ห่างกัน 1 พิกเซล จึงครอบคลุม 3 + 1 = 4 พิกเซล หลัง pooling ตำแหน่งติดกันห่าง 2 พิกเซลบนภาพเดิม conv สุดท้ายจึงครอบคลุม 4 + (3 − 1) × 2 = 8 ต่อแกน | Along one axis, the first convolution covers 3 pixels. Pooling adds one adjacent position spaced 1 pixel away, taking the span to 3 + 1 = 4. Pooled positions are spaced 2 input pixels apart, so the final convolution spans 4 + (3 − 1) × 2 = 8 per axis. |
| If A | 5 × 5 คิดเฉพาะ conv สองชั้น ให้รวมทั้งหน้าต่าง pooling และผลของ stride 2 ต่อระยะระหว่างตำแหน่ง | A 5 × 5 field counts only the two convolutions. Include the pooling window and how stride 2 changes the spacing between positions. |
| If B | 6 × 6 เกิดจากใช้ระยะห่าง 1 ตลอด หลัง pooling ช่องติดกันบนแผนที่ห่างกัน 2 พิกเซลในภาพเดิม | A 6 × 6 field uses spacing 1 throughout. After pooling, adjacent map positions are 2 pixels apart on the original image. |
| If D | 9 × 9 เกิดจากใช้ระยะห่างหลัง pooling ไปคำนวณขนาดหน้าต่างของ pooling เอง ให้ใช้ระยะก่อนชั้นนั้น แล้วคูณ stride สำหรับชั้นถัดไป | A 9 × 9 field uses the spacing after pooling to count the pooling window itself. Use the spacing entering each layer, then apply its stride for later layers. |

### m2-q39 · Answer A · Revisit w12-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ก่อนส่ง feature map ขนาด 6 × 6 × 32 (สูง × กว้าง × ช่องสัญญาณ) เข้า dense head ที่มี 5 เอาต์พุตและ bias เอาต์พุตละ 1 ค่า ให้เปรียบเทียบ global average pooling ที่เฉลี่ยทุกตำแหน่งภายในแต่ละช่อง กับ flatten ที่เก็บทุกค่าไว้ จำนวนพารามิเตอร์ของ dense head ตามลำดับ [global average pooling, flatten] คือเท่าใด | A 6 × 6 × 32 feature map (height × width × channels) is pooled or flattened before a dense head with 5 outputs and 1 bias per output. Global average pooling averages the spatial positions in each channel. Flattening retains every entry. What are the dense-head parameter counts in order [global average pooling, flatten]? |
| A | [165, 5,765] ค่า | [165, 5,765] parameters |
| B | [165, 5,920] ค่า | [165, 5,920] parameters |
| C | [185, 5,765] ค่า | [185, 5,765] parameters |
| D | [5,765, 5,765] ค่า | [5,765, 5,765] parameters |
| Why A | global average pooling เหลือ 32 ค่า จึงมี 5 × (32 + 1) = 165 พารามิเตอร์ เมื่อ flatten ได้ 6 × 6 × 32 = 1,152 ค่า จึงมี 5 × (1,152 + 1) = 5,765 พารามิเตอร์ | Global average pooling keeps 32 values, giving 5 × (32 + 1) = 165 parameters. Flattening keeps 6 × 6 × 32 = 1,152 values, giving 5 × (1,152 + 1) = 5,765 parameters. |
| If B | ตัวเลขหลัง flatten ใช้ bias 32 ค่าต่อเอาต์พุตตามจำนวนช่อง dense head มี bias 1 ค่าต่อนิวรอนเอาต์พุต | The flatten count uses 32 biases per output, one per channel. The dense head uses 1 bias per output neuron. |
| If C | 185 ใช้อินพุต 36 ค่าจากการเฉลี่ยข้ามช่อง ณ ตำแหน่งเดิม โจทย์เฉลี่ยข้ามตำแหน่งในแต่ละช่อง จึงเหลือ 32 ค่า | The count 185 keeps 36 positions by averaging across channels. The stated pooling averages across positions within each channel, leaving 32 features. |
| If D | 5,765 ใช้จำนวนอินพุตเต็มหลัง flatten ทั้งสองครั้ง การทำ global average pooling เหลือหนึ่งค่าต่อช่องก่อนเข้า dense head | This uses the full flattened length for both designs. Global average pooling gives the dense head one input per channel. |

### m2-q40 · Answer C · Revisit w12-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | แบบร่าง X เป็นทางเดียวที่ซ้อน convolution 3 × 3 หลายชั้น แบบ Y ใช้ filter หลายขนาดขนานกันแล้วต่อผลตามช่อง แบบ Z มี shortcut นำอินพุตมาบวกกับผลของบล็อก สถาปัตยกรรมตามลำดับ [X, Y, Z] คือข้อใด | Sketch X stacks several 3 × 3 convolutions along one path. Sketch Y runs multiple filter sizes in parallel and concatenates their channels. Sketch Z adds a shortcut input to the block’s output. Which architectures match [X, Y, Z]? |
| A | [VGG, ResNet, Inception] | [VGG, ResNet, Inception] |
| B | [Inception, VGG, ResNet] | [Inception, VGG, ResNet] |
| C | [VGG, Inception, ResNet] | [VGG, Inception, ResNet] |
| D | [ResNet, Inception, VGG] | [ResNet, Inception, VGG] |
| Why C | จุดเด่นของ VGG คือการซ้อน convolution 3 × 3, Inception รวมผลจาก filter หลายขนาดที่ทำงานพร้อมกัน และ ResNet ใช้ shortcut แบบบวก | VGG stacks 3 × 3 convolutions. Inception joins outputs from parallel filters of different sizes. ResNet uses additive shortcuts. |
| If A | คู่นี้สลับสองแบบที่มีทางแยก ตรวจว่าจุดรวมเป็นการต่อช่องใน Inception หรือการบวกใน ResNet | This swaps the two branching designs. Inception concatenates channels, and ResNet adds a shortcut. |
| If B | VGG ใช้ convolution 3 × 3 ต่อเป็นลำดับ ส่วน Inception ใช้หลายขนาดทำงานขนานกัน | VGG sequences 3 × 3 convolutions. Inception runs multiple filter sizes in parallel. |
| If D | ทางลัดที่มาบวกเป็นลักษณะของ ResNet ใน Z ส่วน X เป็นการซ้อนชั้นแบบ VGG | The additive shortcut identifies Z as ResNet. X’s uniform stack matches VGG. |

### m2-q41 · Answer D · Revisit w12-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | residual block มีอินพุต x ขนาด 24 × 20 × 32 และทางหลักให้ F(x) ขนาด 12 × 10 × 64 (สูง × กว้าง × ช่องสัญญาณ) ต้องปรับ shortcut ของ x อย่างไรจึงบวกกับ F(x) ทีละตำแหน่งได้ | A residual block takes input x of shape 24 × 20 × 32. Its main path produces F(x) of shape 12 × 10 × 64 (height × width × channels). Which shortcut makes x compatible with elementwise addition to F(x)? |
| A | ส่ง x ผ่าน identity โดยคงทุกตำแหน่งและทุกช่อง | Use an identity shortcut that preserves all positions and channels. |
| B | ใช้ convolution 1 × 1 จำนวน 64 filter, stride 1, padding 0 | Use a 1 × 1 convolution with 64 filters, stride 1, padding 0. |
| C | ใช้ max pooling 2 × 2, stride 2, padding 0 | Use 2 × 2 max pooling, stride 2, padding 0. |
| D | ใช้ convolution 1 × 1 จำนวน 64 filter, stride 2, padding 0 | Use a 1 × 1 convolution with 64 filters, stride 2, padding 0. |
| Why D | stride 2 เลือกหนึ่งตำแหน่งจากทุกสองตำแหน่ง จึงเหลือ 12 × 10 ส่วน 64 filter ให้ 64 ช่อง ทำให้ shortcut มีขนาด 12 × 10 × 64 ตรงกับ F(x) | Stride 2 samples every other spatial position, giving a 12 × 10 grid. The 64 filters produce 64 channels, so the shortcut has shape 12 × 10 × 64 and matches F(x). |
| If A | identity คงขนาด 24 × 20 × 32 ต้องปรับทั้งขนาดเชิงพื้นที่และจำนวนช่องก่อนบวก | Identity keeps the 24 × 20 × 32 shape. Match both the spatial dimensions and the channel count before adding. |
| If B | วิธีนี้ให้ 64 ช่องตามต้องการ แต่ stride 1 คงแผนที่ 24 × 20 ให้ใช้ stride 2 | This gives the required 64 channels. Stride 1 keeps a 24 × 20 grid, so use stride 2. |
| If C | pooling ลดความสูงและความกว้างได้ตามต้องการ แต่ยังคง 32 ช่อง ต้องใช้การฉายที่ให้ 64 ช่องด้วย | Pooling gives the required height and width and leaves 32 channels. The shortcut also needs a projection to 64 channels. |

### m2-q42 · Answer D · Revisit w12-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมมีภาพคลองติดป้ายสามคลาสเพียงชุดเล็ก และมีโมเดลที่ pretrained บนภาพถ่ายที่เกี่ยวข้อง ทีมเปลี่ยน head ให้ตรงกับสามคลาสแล้ว วิธีเริ่มฝึกและตัดสินใจ fine-tune แบบใดเหมาะกับข้อมูลนี้ | A team has a small labeled canal-image set with three classes and a model pretrained on related photos. It has replaced the head to match the three classes. Which training and fine-tuning plan suits this dataset? |
| A | สุ่มน้ำหนัก backbone ใหม่ทั้งหมด แล้วฝึกทั้ง backbone และ head บนภาพคลอง | Reinitialize the entire backbone and train it together with the head on canal images. |
| B | ใช้ backbone เดิม แต่ปรับทุกชั้นทันที แล้วเลือกโมเดลตาม training accuracy | Start from pretrained weights, fine-tune all layers immediately, and select by training accuracy. |
| C | ตรึง backbone และ head ใหม่ไว้ แล้วใช้โมเดลทำนายภาพคลองทันที | Freeze the backbone and the new head, then predict on canal images immediately. |
| D | ตรึง backbone แล้วฝึก head ใหม่ ค่อยลองปรับชั้นท้ายเมื่อข้อมูลพอและ validation ดีขึ้น | Freeze the backbone and train the new head. Consider fine-tuning later layers if there is enough data and validation improves. |
| Why D | backbone มีตัวแทนภาพที่เรียนรู้ไว้แล้ว การตรึงไว้ในช่วงแรกช่วยจำกัดจำนวนพารามิเตอร์ที่ต้องฝึกด้วยภาพชุดเล็ก ให้ฝึก head กับป้ายกำกับใหม่ก่อน แล้วใช้ชุดตรวจสอบตัดสินว่าการปรับชั้นท้ายช่วยหรือไม่ | The backbone already contains learned image features. Freezing it initially limits how many parameters the small dataset must fit. Train the head on the new labels first, then use validation to judge whether tuning later layers helps. |
| If A | การสุ่มน้ำหนักใหม่ทิ้งตัวแทนภาพที่ได้จากการ pretrain ให้คง backbone เดิมไว้เป็นจุดเริ่มต้น | Reinitializing discards the pretrained features. Keep the pretrained backbone as the starting point. |
| If B | ปรับทุกชั้นทันทีเพิ่มจำนวนพารามิเตอร์ที่ฝึกบนข้อมูลน้อย และ training accuracy วัดการจำข้อมูลฝึกได้ ควรใช้ validation เปรียบเทียบการปรับชั้น | Tuning everything exposes more parameters to a small dataset, and training accuracy can reflect memorization. Compare tuning choices on validation data. |
| If C | head ใหม่ยังไม่ได้เรียนว่าตัวแทนภาพแต่ละแบบสัมพันธ์กับคลาสคลองใด ต้องฝึก head กับภาพที่ติดป้ายกำกับก่อนใช้ | The new head has yet to learn which features predict each canal class. Train it on the labeled images before using it to predict. |

### m2-q43 · Answer A · Revisit w13-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมจะฝึกโมเดลทำนายระดับน้ำชั่วโมงถัดไปจากลำดับค่าที่วัดก่อนหน้า และต้องการทดสอบว่าทำนายช่วงเวลาหลังการฝึกได้ดีหรือไม่ ควรจัดลำดับข้อมูลในแต่ละช่วงและแบ่งชุดฝึกกับชุดทดสอบอย่างไร | A team will predict next-hour water level from a window of earlier readings. It wants to test performance on a period after the training period. How should it order readings within a window and divide the training and test sets? |
| A | เรียงในแต่ละช่วงตามเวลา ฝึกกับช่วงก่อนหน้า และทดสอบกับช่วงหลัง | Keep time order within windows. Train on earlier periods and test on a later one. |
| B | เรียงในแต่ละช่วงตามเวลา แล้วสุ่มหน้าต่างที่ทับซ้อนกันลงชุดฝึกหรือชุดทดสอบ | Keep time order within windows and randomly assign overlapping windows to training or test. |
| C | แทนค่าของแต่ละช่วงด้วยค่าเฉลี่ย ฝึกกับช่วงก่อนหน้า และทดสอบกับช่วงหลัง | Replace each window with its mean. Train on earlier periods and test on a later one. |
| D | เรียงในแต่ละช่วงตามเวลา ฝึกกับช่วงหลัง และทดสอบกับช่วงก่อนหน้า | Keep time order within windows. Train on later periods and test on an earlier one. |
| Why A | ลำดับเวลาช่วยให้เห็นว่าระดับน้ำกำลังเพิ่มขึ้นหรือลดลง แม้มีค่าเฉลี่ยเท่ากัน การกันช่วงเวลาหลังไว้ทดสอบจำลองการพยากรณ์ช่วงใหม่หลังฝึกได้ตรงกับโจทย์ | Time order distinguishes rising from falling water levels even when the windows have the same mean. Holding out a later period matches the intended use of forecasting after training. |
| If B | การสุ่มหน้าต่างที่ทับซ้อนอาจทำให้ข้อมูลช่วงเดียวกันปรากฏในทั้งสองชุด ให้แบ่งตามช่วงเวลาเพื่อทดสอบกับช่วงหลัง | Randomly splitting overlapping windows can put observations from the same period in both sets. Split chronologically to evaluate a later period. |
| If C | การแบ่งตามเวลาช่วยจำลองงานพยากรณ์ แต่ค่าเฉลี่ยทิ้งข้อมูลว่าค่าใดเกิดก่อนหรือหลัง ให้คงลำดับการวัดไว้ | The chronological split matches forecasting, but the mean drops the order of the readings. Keep the sequence of measurements. |
| If D | การฝึกจากช่วงหลังแล้วทดสอบช่วงก่อนหน้ากลับทิศของงานพยากรณ์ ให้ฝึกจากช่วงก่อนและประเมินกับช่วงที่เกิดทีหลัง | Training on later data and testing on earlier data reverses the forecasting setup. Fit on an earlier period and evaluate on a later one. |

### m2-q44 · Answer B · Revisit w13-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใช้ RNN cell ตัวเดิมรับลำดับความยาว 4 ขั้นหรือ 9 ขั้น แต่ละขั้นมีขนาด input เท่ากัน และขนาด hidden state คงเดิม เมื่อคลี่ตามเวลาไปถึง 9 ขั้น จะเกิดอะไรกับพารามิเตอร์ของ cell และ hidden state | The same RNN cell reads sequences of either 4 or 9 steps, with fixed input and hidden-state dimensions. When unrolled to 9 steps, what happens to the cell’s parameters and the hidden state? |
| A | จำนวนพารามิเตอร์เพิ่มขึ้น และใช้ hidden state เริ่มต้นใหม่ทุกขั้น | The parameter count increases, and each step restarts the hidden state. |
| B | จำนวนพารามิเตอร์เท่าเดิม และส่ง hidden state จากขั้นหนึ่งไปขั้นถัดไป | The parameter count stays the same, and the hidden state passes from one step to the next. |
| C | จำนวนพารามิเตอร์เท่าเดิม และใช้ hidden state เริ่มต้นใหม่ทุกขั้น | The parameter count stays the same, and each step restarts the hidden state. |
| D | จำนวนพารามิเตอร์เพิ่มขึ้น และส่ง hidden state จากขั้นหนึ่งไปขั้นถัดไป | The parameter count increases, and the hidden state passes from one step to the next. |
| Why B | การคลี่ตามเวลาแสดงการใช้ RNN cell ชุดเดิมซ้ำ จึงแชร์น้ำหนักและ bias ในทุกขั้น ส่วน hidden state เปลี่ยนตามข้อมูลและส่งต่อบริบทจากขั้นก่อนหน้า | Unrolling repeats the same cell, so all steps share its weights and biases. The hidden state changes with the data and carries information from earlier steps. |
| If A | การใช้งานเพิ่มขึ้นตามความยาวลำดับ แต่แต่ละขั้นใช้พารามิเตอร์ชุดเดียวกันและรับ hidden state ที่คำนวณจากขั้นก่อน | A longer sequence calls the cell more times. Each call uses the same parameters and receives the preceding hidden state. |
| If C | จำนวนพารามิเตอร์คงที่จริง แต่การเริ่ม hidden state ใหม่ทุกขั้นจะทิ้งข้อมูลจากลำดับก่อนหน้า | The parameter count does stay fixed. Restarting the hidden state at each step would discard earlier sequence information. |
| If D | hidden state ส่งต่อระหว่างขั้นจริง การคลี่ cell เพิ่มจำนวนขั้นคำนวณและยังใช้น้ำหนักชุดเดิม | The hidden state does pass between steps. Extra steps add computations using the same weights. |

### m2-q45 · Answer C · Revisit w13-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใน LSTM มีเส้นทางสำหรับ cell state c และ hidden state h ข้อใดแยกบทบาทของทั้งสองสถานะได้ถูกต้อง | An LSTM has separate paths for cell state c and hidden state h. Which statement correctly distinguishes their roles? |
| A | c ส่งออกจาก output gate ส่วน h เป็นหน่วยความจำระยะยาวที่ปรับด้วย forget gate และ input gate | c is exposed through the output gate. h is long-term memory updated by the forget and input gates. |
| B | c เก็บเฉพาะ candidate ปัจจุบัน ส่วน h รวมหน่วยความจำเดิมกับ candidate เพื่อเก็บต่อ | c keeps just the current candidate. h combines old memory and the candidate for storage. |
| C | c เป็นหน่วยความจำที่ปรับด้วย forget gate และ input gate ส่วน h เปิดเผยข้อมูลจาก c ผ่าน output gate | c is memory updated by the forget and input gates. h exposes information from c through the output gate. |
| D | c และ h เก็บค่าเดียวกันเมื่อ output gate เปิดเต็มที่ โดยทั้งสองเป็นค่าหน่วยความจำโดยตรง | c and h hold identical raw memory values whenever the output gate is fully open. |
| Why C | forget gate เลือกว่าจะเก็บ c เดิมไว้แค่ไหน และ input gate กำหนดส่วนของ candidate ที่เพิ่มเข้ามา จากนั้นคำนวณ h จาก tanh ของ c ใหม่คูณด้วย output gate | The forget gate controls how much old c to keep, and the input gate controls the candidate added to it. The new h is tanh of the updated c multiplied by the output gate. |
| If A | ข้อนี้สลับสองสถานะ เส้นทางหน่วยความจำคือ c ส่วนค่าที่ส่งออกจากเซลล์ผ่าน output gate คือ h | This reverses the states. The memory path carries c, and the exposed output through the output gate is h. |
| If B | การอัปเดต c รวมทั้งหน่วยความจำเดิมที่ยังเก็บไว้และส่วนของ candidate ที่ input gate ให้ผ่าน | The cell update combines the retained old memory with the portion of the candidate admitted by the input gate. |
| If D | แม้กำหนด output gate ให้เป็น 1 ในแบบจำลองอย่างง่าย h ก็เท่ากับ tanh(c) ซึ่งเป็นการแปลงค่าจาก c | Even if the output gate is set to 1 in a toy model, h is tanh(c), a transformation of the cell state. |

### m2-q46 · Answer A · Revisit w13-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | LSTM แบบสเกลาร์เริ่มจาก c(t−1) = 1 ให้ forget gate f = 0 พอดีในตัวอย่างนี้ input gate i = 0.50, candidate g = −0.80 และ output gate o = 0.25 คู่ [c(t), h(t)] เป็นเท่าใดเมื่อปัดเป็นทศนิยม 3 ตำแหน่ง ใช้ tanh(−0.40) ≈ −0.380 และ tanh(0.60) ≈ 0.537 | A scalar LSTM starts with c(t−1) = 1. In this toy example the forget gate is exactly f = 0, the input gate is i = 0.50, the candidate is g = −0.80, and the output gate is o = 0.25. What is [c(t), h(t)] to 3 decimal places? Use tanh(−0.40) ≈ −0.380 and tanh(0.60) ≈ 0.537. |
| A | [−0.400, −0.095] | [−0.400, −0.095] |
| B | [−0.400, 0.000] | [−0.400, 0.000] |
| C | [0.000, 0.000] | [0.000, 0.000] |
| D | [0.600, 0.134] | [0.600, 0.134] |
| Why A | forget gate ตัดเฉพาะสถานะเดิม จึงได้ c(t) = 0 × 1 + 0.50 × (−0.80) = −0.400 จากนั้น h(t) = 0.25 × tanh(−0.400) ≈ 0.25 × (−0.380) = −0.095 | The forget gate removes the old-state contribution, so c(t) = 0 × 1 + 0.50 × (−0.80) = −0.400. Then h(t) = 0.25 × tanh(−0.400) ≈ 0.25 × (−0.380) = −0.095. |
| If B | c(t) ถูกต้อง h(t) ใช้ output gate 0.25 คูณ tanh ของสถานะใหม่ การปิด forget gate ไม่ได้ปิดทางเอาต์พุต | The cell state is correct. For h(t), use output gate 0.25 times tanh of the updated cell state. The forget gate controls the old memory. |
| If C | f = 0 ลบเฉพาะส่วนจาก c(t−1) ยังต้องบวก i × g ซึ่งเท่ากับ −0.400 | The zero forget gate removes only the c(t−1) contribution. The new term i × g still adds −0.400. |
| If D | คู่นี้เก็บสถานะเดิม 1 ไว้ทั้งหมด ซึ่งตรงกับ f = 1 โจทย์กำหนด f = 0 จึงเริ่มจากส่วนเก่าเป็นศูนย์ | This keeps the full old state of 1, as if f = 1. With f = 0, its contribution is zero. |

### m2-q47 · Answer C · Revisit w13-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดล encoder–decoder แบบ recurrent รับบันทึกเหตุการณ์ปั๊มเป็นลำดับและต้องเขียนสรุปเป็นลำดับป้ายกำกับ ข้อใดอธิบายการอ่านบันทึกและการสร้างป้ายกำกับของโมเดลได้ถูกต้อง | A recurrent encoder–decoder reads a sequence of pump-log events and writes a summary as a sequence of labels. Which statement correctly describes how it reads the log and generates labels? |
| A | encoder อ่านบันทึกทั้งหมด และ decoder ต้องสร้างหนึ่งป้ายต่อเหตุการณ์หนึ่งรายการ | The encoder reads the whole log. The decoder must emit exactly one label per input event. |
| B | encoder อ่านเฉพาะเหตุการณ์สุดท้าย และ decoder สร้างป้ายจากเหตุการณ์นั้น | The encoder reads only the last event. The decoder generates labels from that event. |
| C | encoder อ่านบันทึกทั้งหมด และ decoder ใช้บริบทนั้นสร้างป้ายจนถึง END ความยาวอาจต่างกัน | The encoder reads the whole log. The decoder uses its context to generate labels until END, and the lengths can differ. |
| D | decoder อ่านบันทึกทั้งหมด และ encoder ใช้สถานะของ decoder สร้างป้ายจนถึง END | The decoder reads the whole log. The encoder uses its state to produce labels until END. |
| Why C | encoder รับทุกเหตุการณ์และส่งตัวแทนบริบทให้ decoder ซึ่งสร้างป้ายตามลำดับจนถึงสัญลักษณ์ END จำนวนป้ายจึงยาวหรือสั้นกว่าจำนวนเหตุการณ์นำเข้าได้ | The encoder processes every event and passes a context representation to the decoder. It generates labels in sequence until END, so the summary can be shorter or longer than the input. |
| If A | การให้ป้ายหนึ่งตัวต่อหนึ่งเหตุการณ์เป็นงานติดป้ายตามเวลา ส่วน decoder ของงานสรุปหยุดตามสัญลักษณ์ END | Emitting one label per event describes time-aligned labeling. A summary decoder stops when it produces END. |
| If B | สถานะสุดท้ายของ encoder มาจากการอ่านข้อมูลตามลำดับทั้งหมด จึงอาจรวมบริบทจากหลายเหตุการณ์ | The encoder’s final state comes from processing the entire sequence and can carry context from multiple events. |
| If D | ข้อนี้สลับบทบาทของสองส่วน encoder อ่านลำดับต้นทาง ส่วน decoder สร้างลำดับเป้าหมาย | This swaps the roles. The encoder reads the source sequence, and the decoder produces the target sequence. |

### m2-q48 · Answer D · Revisit w13-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | เมื่อมีเวกเตอร์อินพุตครบทั้งลำดับแล้ว เปรียบเทียบ full self-attention หนึ่งชั้นที่ไม่ใช้ mask กับ RNN ที่อ่านจากซ้ายไปขวา ข้อมูลจากต้นลำดับไปส่งผลต่อค่าท้ายลำดับอย่างไร และคำนวณแต่ละตำแหน่งพร้อมกันได้หรือไม่ | Once all input representations are available, compare one unmasked full self-attention layer with a left-to-right RNN. How can the first position influence the last, and can the outputs for different positions be computed in parallel? |
| A | ทั้งคู่ส่งสถานะไปทีละตำแหน่ง จึงต้องคำนวณตามลำดับเหมือนกัน | Both pass a state one position at a time, so both must compute outputs sequentially. |
| B | self-attention เข้าถึงเฉพาะตำแหน่งติดกัน ส่วน RNN เชื่อมจากต้นถึงท้ายได้โดยตรง | Self-attention reaches only adjacent positions. The RNN links the first and last directly. |
| C | self-attention เชื่อมจากต้นถึงท้ายโดยตรง แต่รวมทุกตำแหน่งเป็นเอาต์พุตเดียวของทั้งลำดับ | Self-attention links the first and last directly, but produces one pooled output for the whole sequence. |
| D | self-attention เชื่อมต้นกับท้ายโดยตรงและคำนวณแต่ละตำแหน่งขนานกันได้ ส่วน RNN ส่งสถานะทีละขั้น | Self-attention can link the first and last directly and compute positions in parallel. The RNN passes its state step by step. |
| Why D | query ของตำแหน่งท้ายเทียบกับ key ของตำแหน่งแรกได้ในชั้นเดียว และทุกตำแหน่งใช้ชุดเวกเตอร์อินพุตที่พร้อมแล้ว จึงคำนวณพร้อมกันได้ ส่วนสถานะของ RNN แต่ละขั้นต้องรอสถานะก่อนหน้า | The last query can match the first key in one layer. Each position can use the available input vectors, so their outputs can be computed in parallel. An RNN state depends on the preceding state. |
| If A | การรอสถานะก่อนหน้าเป็นลักษณะของ RNN ส่วน full self-attention ใช้ชุด input เดียวกันคำนวณแต่ละ query ได้โดยตรง | Waiting for the preceding state is an RNN dependency. Full self-attention can evaluate each query against the same available inputs. |
| If B | RNN ต้องส่งสถานะผ่านตำแหน่งที่อยู่ระหว่างต้นกับท้าย full self-attention ให้ query เทียบ key ได้ทุกตำแหน่งในชั้นเดียว | The RNN state passes through intermediate positions. Full self-attention lets every query compare against every key in one layer. |
| If C | self-attention ให้ผลรวมถ่วงน้ำหนักแยกสำหรับแต่ละ query ลำดับที่มีหลายตำแหน่งจึงมีเอาต์พุตหลายตำแหน่ง | Self-attention gives a separate weighted sum for each query, producing an output at each position. |

### m2-q49 · Answer B · Revisit w13-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | scaled dot-product attention มีความยาว key d_k = 4 และได้ dot product กับ key สองตัวตามลำดับเป็น [0, 4 × ln 2] หลัง scaling และ Softmax ข้อใดให้ [คะแนนที่ปรับแล้ว, น้ำหนัก] ถูกต้อง ให้ใช้ exp(0) = 1, exp(ln 2) = 2, exp(2 × ln 2) = 4 และ exp(4 × ln 2) = 16 | In scaled dot-product attention the key length is d_k = 4. The dot products with two keys, in order, are [0, 4 × ln 2]. Which choice gives the scaled scores and then the Softmax weights? Use exp(0) = 1, exp(ln 2) = 2, exp(2 × ln 2) = 4, and exp(4 × ln 2) = 16. |
| A | [0, ln 2] และ [1/3, 2/3] | [0, ln 2] and [1/3, 2/3] |
| B | [0, 2 × ln 2] และ [1/5, 4/5] | [0, 2 × ln 2] and [1/5, 4/5] |
| C | [0, 2 × ln 2] และ [4/5, 1/5] | [0, 2 × ln 2] and [4/5, 1/5] |
| D | [0, 4 × ln 2] และ [1/17, 16/17] | [0, 4 × ln 2] and [1/17, 16/17] |
| Why B | หารคะแนนด้วย √4 = 2 จึงได้ [0, 2 × ln 2] ค่า exponential คือ [1, 4] และผลรวมเป็น 5 จึงได้น้ำหนัก [1/5, 4/5] | Divide the scores by √4 = 2 to get [0, 2 × ln 2]. Their exponentials are [1, 4] and sum to 5, giving weights [1/5, 4/5]. |
| If A | ข้อนี้หารด้วย d_k = 4 ให้หารด้วยรากที่สองของ d_k คือ 2 ก่อนทำ Softmax | This divides by d_k = 4. The scaling factor is the square root of d_k, so divide by 2 before Softmax. |
| If C | คะแนนหลังปรับถูกต้อง แต่น้ำหนักสลับตำแหน่งกัน key ที่สองมีคะแนนสูงกว่าจึงได้ 4/5 | The scaled scores are right, but the weights are reversed. The second key has the larger score and gets 4/5. |
| If D | ค่านี้ทำ Softmax กับ dot product ดิบโดยใช้ exponential [1, 16] ให้หารด้วย 2 ก่อนเพื่อใช้ [1, 4] | This applies Softmax to the raw scores, with exponentials [1, 16]. Divide the scores by 2 first to get [1, 4] after exponentiation. |

### m2-q50 · Answer A · Revisit w13-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใน Transformer ของข้อมูลเซนเซอร์ encoder ต้องใช้ข้อมูลได้ทั้งลำดับและแยกแยะค่าชุดเดียวกันที่มาในลำดับต่างกัน ระหว่างฝึก decoder ต้องถูกจำกัดให้มองไม่เห็นอินพุตฝั่ง decoder ที่อยู่ในอนาคต ควรใช้กลไกใดสำหรับข้อกำหนดสองข้อนี้ตามลำดับ | In a sensor Transformer, the encoder can use the whole input sequence and must distinguish the same readings in different orders. During training, the decoder must be prevented from seeing future decoder inputs. Which mechanisms address these requirements, in order? |
| A | encoder ใช้ positional encoding และ decoder ใช้ causal mask | Use positional encoding for the encoder and a causal mask for the decoder. |
| B | encoder ใช้ causal mask และ decoder ใช้ positional encoding | Use a causal mask for the encoder and positional encoding for the decoder. |
| C | encoder และ decoder ใช้ positional encoding แก้ทั้งสองข้อ | Use positional encoding in both the encoder and the decoder for the two requirements. |
| D | encoder และ decoder ใช้ causal mask แก้ทั้งสองข้อ | Use a causal mask in both the encoder and the decoder for the two requirements. |
| Why A | positional encoding ให้ข้อมูลว่าค่าที่วัดแต่ละค่าอยู่ตำแหน่งใด ส่วน causal mask กันตำแหน่งฝั่ง decoder ที่อยู่ถัดจาก query ออกจากการคำนวณ attention | Positional encoding supplies each reading’s position. A causal mask excludes decoder positions later than the current query from attention. |
| If B | ข้อนี้สลับหน้าที่ของสองกลไก ใช้ positional encoding เพื่อระบุลำดับและ causal mask เพื่อกันตำแหน่งข้างหน้า | This swaps the roles. Positional encoding identifies order, and causal masking blocks future positions. |
| If C | การรู้ตำแหน่งช่วยแยกขั้นเวลา แต่ decoder ยังอาจอ่านทุกตำแหน่งได้ ต้องใช้ mask เพื่อยกเว้นตำแหน่งอนาคต | Position information distinguishes time steps. The decoder can still read all positions unless a mask excludes future ones. |
| If D | causal mask จะจำกัดตำแหน่งที่ encoder อ่านได้ด้วย โจทย์ต้องการให้ encoder อ่านได้ทั้งลำดับและรู้ลำดับผ่าน positional encoding | A causal mask would also restrict what the encoder can read. Use positional encoding to supply order while keeping the full input available. |

## Source notes

| ID | Answer check | Sources |
| --- | --- | --- |
| m2-q01 | The whole-set shares 18/48 and 30/48 simplify to 3/8 and 5/8, and the two shares sum to 1 (D). | w08-c01, W8 T 13–35 and 249–280, audit W8 checkpoint (whole-population denominator), S sample counts. |
| m2-q02 | F is the event being measured within the group R, which is specified after the conditional bar (B). | w08-c02, W8 T 13–35 and 249–280, audit W8 checkpoint (conditional direction). |
| m2-q03 | Posterior odds equal prior odds times the likelihood ratio 3. X gives (1/4) × 3 = 3/4 and Y gives (2/3) × 3 = 2, so only Y has a recheck majority among flags (C). | w08-c04, W8 T 249–337, audit W8 checkpoint (two flag sources), S scenarios. |
| m2-q04 | The table margins give 6/20 = 3/10 for the R prior. Two of its six members have odor, so its likelihood is 1/3 (A). | w08-c05, W8 T 497–528 and 590–660, audit W8 coverage (classifier), S log. |
| m2-q05 | As fractions the R score is (3/4) × (4/5) × (1/2) = 24/80 and U is (1/4) × (1/2) × (9/10) = 9/80. The gap is 15/80 = 0.1875 in favor of R (D). | w08-c06, W8 T 529–590 and 654–692, audit W8 coverage (class scores), S flag rates. |
| m2-q06 | Perfectly complementary flags encode the same observation within either class. Using one feature avoids multiplying the same evidence twice (A). | w08-c08, W8 T 560–583, audit W8 coverage, S complementary flags. |
| m2-q07 | The vectors for M, N, O and P are [2, 1, 1], [1, 2, 1], [2, 1, 1] and [1, 1, 2]. M and O match because only order changed (D). | w08-c10, W8 T 751–814, audit W8 coverage (text classification), S text and counts. |
| m2-q08 | A product with one zero factor is zero. An added positive count makes that factor positive. The other word factors can influence the resulting positive score (C). | w08-c11, W8 T 694–720, audit W8 coverage correction (smoothing), S vocabulary. |
| m2-q09 | The supervised target is the decision the technician recorded. The measurements available before inspection are the predictors (A). | w09-c01, W9 T 10–46 and 1380–1405, audit W9 coverage (tree inputs and labels), S pump log. |
| m2-q10 | Identical training labels can be fitted with either a reusable rule or lot-specific exceptions. The simpler hypothesis gives fewer ways to memorize quirks, subject to validation (D). | w09-c03, W9 T 170–329 and 1121–1136, audit W9 coverage (hypotheses and held-out validation), S trees. |
| m2-q11 | Y is a threefold replication of X's counts, so both have class fractions 1/3 and 2/3. A draw from Z has certain class and zero entropy (B). | w09-c04, W9 T 330–370 and 436–515, audit W9 checkpoint (class proportions), S nodes. |
| m2-q12 | Count unlike-class ordered pairs in each child, divide by child size, and aggregate over all 12 reports. The remainder is 48/10/12 = 0.400 for X and (10/6 + 10/6)/12 = 5/18 for Y. Y reduces 1/2 − 5/18 = 2/9 ≈ 0.222 (B). | w09-c15, W9 T 656–670 and 1297–1310, audit W9 checkpoint (weighted Gini reduction), S count table. |
| m2-q13 | Pure labels give both criteria zero. Equal proportions maximize both, with binary peaks 0.5 and 1 bit. Their reductions use different scales (C). | w09-c10, W9 T 1297–1326, audit W9 checkpoint (squared class proportions), T 1111–1114 contains ambiguous log wording. |
| m2-q14 | Midpoint candidates are [2, 4.5, 8, 12.5, 18]. Only 8 separates the 3 U and 3 R reports into two pure children, dropping Gini from 0.5 to zero (C). | w09-c16, W9 T 847–864 and 1499–1507, audit W9 checkpoint (threshold lab), S readings and labels. |
| m2-q15 | All depths are evaluated on the same 40 held-out reports. The maximum correct count is 35 at cap 4 (B). | w09-c19, W9 T 1121–1136 and 1198–1211, audit W9 coverage and checkpoint (held-out accuracy), S scores. |
| m2-q16 | Clustering produces memberships. PCA and other dimensionality reduction methods give lower-dimensional site representations. Neither task needs a target label (D). | w10-c01, W10 T 86–119 and 1270–1295, P 2–10 and 78–80, audit W10 coverage, S site tasks. |
| m2-q17 | Before scaling, the volume penalty favors J by 30² − 20² = 500, larger than K's oxygen advantage of 4² − 1² = 15. After scaling, that volume advantage of J is just 3² − 2² = 5, so K wins (C). | w10-c04, W10 T 716–778, P 42–45, audit W10 coverage (distance convention), S coordinates. |
| m2-q18 | Drops [310, 210, 15, 9, 6] steeply flatten after the solution with 3 clusters (C). This is a heuristic on the given curve. | w10-c05, W10 T 540–587, P 19 and 31–35, audit W10 coverage, S inertia series. |
| m2-q19 | Six singleton clusters lose one cluster per binary merge. Three merges occur by the stated cut, so 6 − 3 = 3 (A). | w10-c07, W10 T 845–922, P 51–55, audit W10 coverage (hierarchical clustering), S dendrogram heights. |
| m2-q20 | u has norm 1 because (3/5)² + (4/5)² = 1. The signed coordinate of x along u is 3 + 8 = 11 (D), a projected coordinate. | w10-c09, W10 T 1465–1537, P 92–96, audit W10 coverage (directions, scores and variance), S vectors. |
| m2-q21 | A change in seed or perplexity can alter local relationships. Vary one setting at a time and check original profiles for any claimed similarity (B). | w10-c15, W10 T 1890–1917 and 2045–2102, P 124–129 and 145–150, audit W10 coverage (t-SNE interpretation), S run comparison. |
| m2-q22 | With Y wholly to the right of X, the mean difference equals mean(Y) − mean(X) = 16 − 5 = 11. This exceeds the cut. Single and complete distances are 5 and 16 (B). | w10-c06 and w10-c07, W10 T 923–951, P 55 and 67, audit W10 checkpoint (linkage), S coordinates and cut. |
| m2-q23 | Training fits model parameters. Validation selects hyperparameters. The untouched test set estimates performance on new readings after selection (D). | w11-c01 and w11-c12, W11 T 118–161, 548–565 and 689–690, P 13–17 and 54–55, audit W11 coverage, S data split. |
| m2-q24 | Sum the scaled columns 4 × [2, −1] + 3 × [1, −2] = [11, −10]. The bias adds [1, −1], so ReLU outputs [12, 0] (D). | w11-c02, W11 T 201–243, P 22–28, audit W11 coverage (matrix convention), S input and row-oriented weights. |
| m2-q25 | Count 24 + 12 + 3 = 39 connections and 4 + 3 + 1 = 8 biased neurons, giving 47 parameters (B). | w11-c03, W11 T 783–807, P 22–26, audit W11 checkpoint (one bias per output), S network. |
| m2-q26 | Multiplying all exponentials by the same positive factor preserves their normalized shares and rank, with all shares positive and total 1 (A). | w11-c05, W11 T 254–269, P 29–30, audit W11 coverage, S max-subtraction framing. |
| m2-q27 | Mutually exclusive labels call for a normalized distribution and loss based on the true class. A real-valued measurement uses a linear head and a squared error averaged over examples (D). | w11-c06 and w11-c07, W11 T 294–353, P 29–34, audit W11 corrections (cross-entropy and MSE), S prediction tasks. |
| m2-q28 | Changing the last error from 1 to 5 adds (5 − 1)/4 = 1 to MAE and (25 − 1)/4 = 6 to MSE. Both began at 1, so [2, 7] and MSE is more sensitive (D). | w11-c07, W11 T 336–353, P 32–34, audit W11 coverage (mean squared errors), S supplied MAE definition and outlier. |
| m2-q29 | The forward pass evaluates the loss, backpropagation differentiates it via the chain rule, and the optimizer applies a parameter update using the gradients (A). | w11-c08, W11 T 412–432, P 37–44, audit W11 coverage (training). |
| m2-q30 | The update is in the positive direction. The step length is 15/100 × 4 = 0.6, so 1.2 becomes 1.8 (B). | w11-c09, W11 T 412–422, P 35–41, audit W11 coverage (gradient descent), S weight and gradient. |
| m2-q31 | Dropout masks activations, L2 penalizes weights, validation-based stopping limits fitting duration, and label-preserving augmentation varies training inputs (B). | w11-c11 and w11-c12, W11 T 469–515 and 548–587, W11 P 46–50 and 54–56, W12 P 26 (augmentation), audit W11 coverage. |
| m2-q32 | Validation loss is minimized at epoch 3. The first divergence is at epoch 4, when training loss falls by 0.11 and validation loss rises by 0.07. Test the chosen checkpoint after selection (C). | w11-c12, W11 T 548–565 and 689–690, P 54–55, audit W11 coverage (validation and noisy training), S loss series. |
| m2-q33 | Convolution learns one bank of weights shared over spatial locations. The flattened dense input gains connections as the grid grows, at fixed output width (B). | w12-c01, W12 T 28–57 and 112–124, P 3–9, audit W12 coverage (filter sharing), S image comparison. |
| m2-q34 | An odd width of 7 covers one center and three cells to either side. Three padded cells on each side let a window center at every original position (A). | w12-c03, W12 T 75–91, P 14–17, audit W12 checkpoint (symmetric padding), S kernel. |
| m2-q35 | A 5-wide window has two cells on each side of its center, so P = 2 and stride 1 preserve all 18 × 22 center positions. Six filters give six maps, for 18 × 22 × 6 (C). | w12-c04, W12 T 75–129, P 14–23, audit W12 checkpoint (shape and channels), S input and layer. |
| m2-q36 | The weights alone are 9 × (64 × 128) = 9 × 8,192 = 73,728. One bias for each of 128 filters gives 73,856 (A). | w12-c04, W12 T 112–129, P 21–23, audit W12 coverage (full filter depth), S layer. |
| m2-q37 | Each original channel tiles into 13 × 9 nonoverlapping windows. Return one maximum per tile on each of 24 channels and learn zero values (B). | w12-c05, W12 T 57–74, P 10–13, audit W12 coverage (pooling), S tensor. |
| m2-q38 | Tracing one axis backward, the last conv reads pooled positions 0 through 2, which read first-conv positions 0 through 5. Their input windows reach from 0 through 7, yielding 8 × 8 (C). | w12-c06, W12 T 130–154, P 24, audit W12 coverage (receptive-field recurrence), S layer chain. |
| m2-q39 | Both heads have 5 biases. Averaging spatial positions within 32 channels gives 32 × 5 weights. Flattening retains 36 positions per channel, giving 36 × 32 × 5 weights. Add the biases to get 165 and 5,765 (A). | w12-c07 and w12-c05, W12 T 69–74 and 212–221, P 13, 27 and 29, w11-c03 (dense head), audit W12 coverage, S map and head. |
| m2-q40 | The junctions are a sequential stack for VGG, concatenated parallel scales for Inception, and a shortcut sum for ResNet (C). | w12-c10, W12 T 353–388, P 35–37, audit W12 coverage (architecture ideas). |
| m2-q41 | The even spatial dimensions halve with the stride-2 1 × 1 projection, and 64 filters set the output depth to 64. All dimensions then match for the sum (D). | w12-c11 and w12-c09, W12 T 303–314 and 379–388, P 30, 37 and 46, audit W12 coverage, S shapes. |
| m2-q42 | Reusing pretrained features and fitting the target head is a suitable first stage with few labels. Held-out results can support selective later fine-tuning (D). | w12-c12, W12 T 508–551, P 59–66, audit W12 coverage (transfer), S canal classes and training stages. |
| m2-q43 | Ordered inputs preserve trends and recency. Training on earlier targets and testing on later targets mirrors the forecast setting and avoids random overlap across target periods (A). | w13-c01, W13 T 6–55, P 2–3, w11-c12 and W11 T 689–690 (chronological split), audit W13 coverage, S forecast design. |
| m2-q44 | Unrolling repeats the same cell computation without adding parameters. The passed hidden state is specific to the data and step (B). | w13-c02, W13 T 56–135, P 4–6 and 17, audit W13 checkpoint (recurrent update), S sequence lengths. |
| m2-q45 | c carries memory via the forget and input gate updates. h is the output-gated tanh of c (C). | w13-c05, W13 T 450–519 and 770–792, P 13–16 and 19–23, audit W13 coverage (separate states). |
| m2-q46 | With retention zero, the cell is half of the candidate −0.8, giving −0.4. The hidden output is one quarter of −0.380, or −0.095 (A). The exact zero gate is an idealization. | w13-c06, W13 T 669–792, P 20–23, audit W13 coverage and checkpoint (bounded candidate and gate roles), S states and gates. |
| m2-q47 | The recurrent encoder processes all source events. The decoder conditions on their representation and generates until END, with an independently determined length (C). | w13-c07, W13 T 820–890, P 25–28, audit W13 coverage (recurrent encoder–decoder), S pump log. |
| m2-q48 | A full attention layer forms matches across all inputs for each query and can compute all query rows together. The left-to-right RNN must propagate h through earlier time steps (D). | w13-c10 and w13-c02, W13 T 56–135, 1018–1030 and 1309–1325, P 4–6, 30 and 36–43, audit W13 coverage, S layer comparison. |
| m2-q49 | The unscaled exponent ratio is 16:1. Dividing both logits by 2 makes the exponential ratio its square root, 4:1, giving weights [1/5, 4/5] with scores [0, 2 × ln 2] (B). | w13-c10, W13 T 1264–1282 and 1309–1333, P 38–43, audit W13 checkpoint (scaling before Softmax), S scores. |
| m2-q50 | Position information and attention permissions solve separate requirements. Encode position for the full-context encoder and use a mask over future decoder positions (A). | w13-c11, W13 T 1013–1037 and 1093–1121, P 30–34, audit W13 coverage (positional information and masking), S sensor design. |
