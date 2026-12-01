# Mock exam 1 · ข้อสอบเสมือนจริง ชุดที่ 1

**Status:** ready
**Time:** 120 minutes

This file is the question source for mock exam 1. The build reads the blueprint and the 50 question blocks below; edit questions here, never in code. Each block uses the weekly check format (see `README.md`, "Mock exams"). A question's week is the week of its `Revisit` lesson. The build requires 20 questions from Weeks 11–12 and 30 from Weeks 8, 9, 10 and 13, counts that match the blueprint, and each answer letter used 10–15 times. The questions below are **placeholders**: replace each block in place, then change `Status` to `ready`. Design: [mock exams design](../superpowers/specs/2026-11-30-mock-exams-design.md).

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

### m1-q01 · Answer C · Revisit w08-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตารางจำนวนตัวอย่างน้ำมีคอลัมน์ [แจ้งเตือน, ไม่แจ้งเตือน] แถวตรวจซ้ำคือ [6, 3] และแถวปกติคือ [9, 12] เมื่อสุ่มได้ตัวอย่างที่ถูกแจ้งเตือน ความน่าจะเป็นที่ตัวอย่างนั้นต้องตรวจซ้ำเท่ากับเท่าใด | A water-sample count table has columns [flagged, unflagged]. The Recheck row is [6, 3] and the Routine row is [9, 12]. What is the probability that a randomly selected flagged sample needs rechecking? |
| A | 1/5 | 1/5 |
| B | 3/10 | 3/10 |
| C | 2/5 | 2/5 |
| D | 2/3 | 2/3 |
| Why C | ในกลุ่มที่ถูกแจ้งเตือน 6 + 9 = 15 ตัวอย่าง มี 6 ตัวอย่างที่ต้องตรวจซ้ำ จึงได้ 6/15 = 2/5 | Of the 6 + 9 = 15 flagged samples, 6 need rechecking, so the probability is 6/15 = 2/5. |
| If A | 6/30 คือสัดส่วนที่ทั้งถูกแจ้งเตือนและต้องตรวจซ้ำในตัวอย่างทั้งหมด เงื่อนไขว่าถูกแจ้งเตือนทำให้ตัวหารเหลือ 15 | 6/30 is the joint share of all samples that were both flagged and rechecks. Conditioning on a flag narrows the denominator to 15. |
| If B | 9/30 คือสัดส่วนตรวจซ้ำในตัวอย่างทั้งหมด ให้จำกัดทั้งตัวเศษและตัวหารไว้ในกลุ่มแจ้งเตือน | 9/30 is the overall recheck rate. Restrict both counts to the flagged group. |
| If D | 6/9 คือ P(แจ้งเตือน ∣ ตรวจซ้ำ) เงื่อนไขในโจทย์คือแจ้งเตือน จึงต้องใช้ผลรวมของคอลัมน์แจ้งเตือน | 6/9 is P(flagged ∣ Recheck). The given condition is flagged, so use the flagged column total. |

### m1-q02 · Answer B · Revisit w08-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวอย่างน้ำ 40% ต้องตรวจซ้ำและ 60% เป็นกลุ่มปกติ เซนเซอร์แจ้งเตือน 50% ของกลุ่มตรวจซ้ำและ 20% ของกลุ่มปกติ ถ้าสุ่มตัวอย่างจากทั้งชุด ความน่าจะเป็นที่จะถูกแจ้งเตือนคือเท่าใด | Of all water samples, 40% need rechecking and 60% are Routine. The sensor flags 50% of Recheck samples and 20% of Routine samples. What is the probability that a sample drawn from the full set is flagged? |
| A | 20% | 20% |
| B | 32% | 32% |
| C | 40% | 40% |
| D | 70% | 70% |
| Why B | รวมโอกาสแจ้งเตือนจากสองกลุ่ม โดยถ่วงด้วย prior ของแต่ละกลุ่ม ได้ 0.40 × 0.50 + 0.60 × 0.20 = 0.32 หรือ 32% | Weight each flag rate by its class prior and add the two routes: 0.40 × 0.50 + 0.60 × 0.20 = 0.32, or 32%. |
| If A | 20% จาก 0.40 × 0.50 นับเฉพาะเส้นทางกลุ่มตรวจซ้ำ ยังเหลือ 0.60 × 0.20 จากกลุ่มปกติ | The 20% from 0.40 × 0.50 counts only the Recheck route. Add 0.60 × 0.20 from Routine. |
| If C | 40% คือ prior ของกลุ่มตรวจซ้ำ ให้ใช้อัตราแจ้งเตือนของทั้งสองกลุ่มเพื่อหาโอกาสเกิดสัญญาณ | 40% is the Recheck prior. Use the flag rates of both classes to find the chance of a flag. |
| If D | 50% + 20% เป็นการรวมอัตราที่มีคนละกลุ่มเป็นฐาน ให้ถ่วงด้วยสัดส่วนของแต่ละกลุ่มก่อนบวก | Adding 50% and 20% combines rates based on different groups. Weight each by its group share first. |

### m1-q03 · Answer D · Revisit w08-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในชุดตัวอย่างที่ผ่านการคัดกรองเบื้องต้น 25% ต้องตรวจซ้ำ เซนเซอร์แจ้งเตือน 60% ของกลุ่มตรวจซ้ำและ 5% ของกลุ่มปกติ เมื่อทราบว่าตัวอย่างถูกแจ้งเตือน ค่า posterior ที่ต้องตรวจซ้ำคือเท่าใด | In a prescreened batch, 25% of samples need rechecking. The sensor flags 60% of Recheck samples and 5% of Routine samples. Given a flag, what is the posterior probability that the sample needs rechecking? |
| A | 15% | 15% |
| B | 25% | 25% |
| C | 60% | 60% |
| D | 80% | 80% |
| Why D | ตามกฎของเบย์ โอกาสที่ต้องตรวจซ้ำเมื่อถูกแจ้งเตือนคือ (0.25 × 0.60) / (0.25 × 0.60 + 0.75 × 0.05) = 0.80 | By Bayes’ rule, the probability of rechecking given a flag is (0.25 × 0.60) / (0.25 × 0.60 + 0.75 × 0.05) = 0.80. |
| If A | 15% คือโอกาสที่ทั้งต้องตรวจซ้ำและถูกแจ้งเตือน ให้หารต่อด้วยโอกาสแจ้งเตือนจากทั้งสองกลุ่ม | 15% is the joint probability of a recheck and a flag. Divide by the probability of a flag from either class. |
| If B | 25% คือ prior ก่อนเห็นสัญญาณ ให้อัปเดตด้วยอัตราแจ้งเตือนของทั้งสองกลุ่ม | 25% is the prior before seeing the flag. Update it using the flag rates of both classes. |
| If C | 60% คือ likelihood ของการแจ้งเตือนเมื่อรู้ว่าต้องตรวจซ้ำ โจทย์ให้ทราบผลแจ้งเตือน จึงต้องหา posterior จากตัวอย่างที่ถูกแจ้งเตือน | 60% is the flag likelihood given a recheck. Here the flag is known, so find the posterior within flagged samples. |

### m1-q04 · Answer C · Revisit w08-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | Naive Bayes ใช้กลิ่นและสีของตัวอย่างน้ำเป็น features ในการจำแนกคลาส แบบจำลองตั้งสมมติฐานอะไรเกี่ยวกับสอง features นี้ | A Naive Bayes model classifies water samples using odor and color as features. What assumption does the model make about these two features? |
| A | เป็นอิสระต่อกันเมื่อรวมตัวอย่างจากทุกคลาส | They are independent across the pooled samples. |
| B | มีความสำคัญต่อการจำแนกเท่ากันในทุกคลาส | They contribute equally to the decision in every class. |
| C | เป็นอิสระต่อกันเมื่อกำหนดคลาสของตัวอย่าง | They are independent given the sample class. |
| D | มีการแจกแจงแบบปกติในแต่ละคลาส | They are normally distributed within each class. |
| Why C | สมมติฐาน conditional independence ให้คูณ likelihood ของกลิ่นและสีภายในคลาสเดียวกันเพื่อหา likelihood ร่วมของสอง features | Conditional independence lets the model multiply the odor and color likelihoods within a class to obtain their joint likelihood. |
| If A | การรวมทุกคลาสอาจทำให้เห็นความสัมพันธ์ระหว่าง features ให้พิจารณาความเป็นอิสระภายในคลาสที่กำหนด | Pooling classes can reveal an association between features. Evaluate independence within a given class. |
| If B | likelihood ของแต่ละ feature เปลี่ยนได้ตามค่าที่สังเกตและตามคลาส สมมติฐานนี้เกี่ยวกับการแยกตัวประกอบของ likelihood | Feature likelihoods can differ by observed value and class. The assumption concerns factoring the joint likelihood. |
| If D | การแจกแจงแบบปกติเป็นทางเลือกในการสร้าง likelihood สำหรับข้อมูลเชิงตัวเลข ส่วนสมมติฐานที่ใช้คูณ likelihood คือ conditional independence | A normal distribution is one choice for modeling numeric feature likelihoods. Conditional independence is the assumption that justifies multiplying them. |

### m1-q05 · Answer B · Revisit w08-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | Naive Bayes ให้คะแนนคลาสตรวจซ้ำ เก็บตัวอย่างใหม่ และปกติ เท่ากับ 0.04, 0.06 และ 0.10 ตามลำดับ หลัง normalize ความน่าจะเป็นของคลาสตรวจซ้ำเท่ากับเท่าใด | Naive Bayes gives Recheck, Resample, and Routine the scores 0.04, 0.06, and 0.10, respectively. After normalization, what is the probability of Recheck? |
| A | 0.04 | 0.04 |
| B | 0.20 | 0.20 |
| C | 0.25 | 0.25 |
| D | 0.50 | 0.50 |
| Why B | คะแนนรวมของทั้งสามคลาสคือ 0.04 + 0.06 + 0.10 = 0.20 จึงได้ความน่าจะเป็นของคลาสตรวจซ้ำเป็น 0.04/0.20 = 0.20 | The three scores sum to 0.04 + 0.06 + 0.10 = 0.20, so the Recheck probability is 0.04/0.20 = 0.20. |
| If A | 0.04 เป็นคะแนนก่อน normalize ให้หารด้วยผลรวมคะแนนทุกคลาส | 0.04 is the raw score. Divide it by the sum of all class scores. |
| If C | 0.25 มาจากการหารด้วย 0.06 + 0.10 ตัวหารต้องรวมคะแนน 0.04 ของคลาสตรวจซ้ำด้วย | 0.25 comes from dividing by 0.06 + 0.10. The denominator must also include the Recheck score of 0.04. |
| If D | 0.50 มาจาก 0.10/0.20 ซึ่งเป็นความน่าจะเป็นของคลาสปกติ ให้ใช้คะแนน 0.04 ในตัวเศษ | 0.50 comes from 0.10/0.20, the probability of Routine. Use 0.04 in the numerator. |

### m1-q06 · Answer A · Revisit w08-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | training vocabulary เรียงคอลัมน์เป็น [valve, seal, drain] จงแปลงข้อความ `drain valve clogged valve` เป็นเวกเตอร์ bag of words แบบนับจำนวน โดยข้ามคำที่อยู่นอก vocabulary | The training vocabulary fixes the column order [valve, seal, drain]. Encode `drain valve clogged valve` as a bag-of-words count vector, skipping words outside the vocabulary. |
| A | [2, 0, 1] | [2, 0, 1] |
| B | [1, 0, 1] | [1, 0, 1] |
| C | [1, 0, 2] | [1, 0, 2] |
| D | [2, 1, 1] | [2, 1, 1] |
| Why A | ข้อความมี valve 2 ครั้ง, seal 0 ครั้ง และ drain 1 ครั้ง ส่วน clogged ไม่มีคอลัมน์ใน vocabulary | The message has 2 occurrences of valve, 0 of seal, and 1 of drain. The vocabulary has no column for clogged. |
| If B | เวกเตอร์นี้บันทึกเพียงว่าพบคำหรือไม่ ให้เพิ่มค่าในคอลัมน์ valve ทุกครั้งที่คำนั้นปรากฏ | This vector records presence only. Increment the valve column each time the word occurs. |
| If C | ลำดับแรกเริ่มของคำในข้อความไม่กำหนดคอลัมน์ ให้ใช้ valve ที่คอลัมน์แรกและ drain ที่คอลัมน์ที่สามตาม training vocabulary | The order in which words first appear does not set the columns. Use the training vocabulary: valve first and drain third. |
| If D | คอลัมน์ seal นับเฉพาะคำว่า seal ให้ข้าม clogged ซึ่งอยู่นอก vocabulary | The seal column counts only seal. Skip clogged because it is outside the vocabulary. |

### m1-q07 · Answer A · Revisit w08-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | จัดคลาสข้อความ `stuck open` ด้วย Naive Bayes แบบคำ คลาส V (งานวาล์ว) มี prior 0.25 และ likelihood ของ [stuck, open] คือ [0.50, 0.40] คลาส F (งานไส้กรอง) มี prior 0.75 และ likelihood คือ [0.10, 0.20] คลาสใดชนะ และคะแนนก่อน normalize ตามลำดับ [V, F] คือเท่าใด | Classify `stuck open` using word-based Naive Bayes. Class V (valve service) has prior 0.25 and likelihoods [0.50, 0.40] for [stuck, open]. Class F (filter service) has prior 0.75 and likelihoods [0.10, 0.20]. Which class wins, and what are the raw scores in order [V, F]? |
| A | V, คะแนน [0.050, 0.015] | V, scores [0.050, 0.015] |
| B | F, คะแนน [0.100, 0.150] | F, scores [0.100, 0.150] |
| C | V, คะแนน [0.200, 0.020] | V, scores [0.200, 0.020] |
| D | F, คะแนน [0.250, 0.750] | F, scores [0.250, 0.750] |
| Why A | V ได้ 0.25 × 0.50 × 0.40 = 0.050 และ F ได้ 0.75 × 0.10 × 0.20 = 0.015 ดังนั้น V ชนะ | V scores 0.25 × 0.50 × 0.40 = 0.050 and F scores 0.75 × 0.10 × 0.20 = 0.015, so V wins. |
| If B | ผลคูณนี้ใช้ prior กับ open เท่านั้น การเพิ่ม likelihood ของ stuck ทำให้คะแนนของ V สูงกว่า F | These products use the prior and open alone. Including the likelihood for stuck makes V outscore F. |
| If C | ผลคูณนี้ใช้ likelihood ทั้งสองคำแล้ว ให้คูณด้วย prior ของแต่ละคลาสด้วย | These products include both word likelihoods. Multiply each by its class prior as well. |
| If D | ค่านี้ใช้เฉพาะ prior ให้คูณด้วย likelihood ของ stuck และ open ก่อนเปรียบเทียบ | These are the priors alone. Include the stuck and open likelihoods before comparing. |

### m1-q08 · Answer B · Revisit w09-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดรากถามว่า “ค่าการนำไฟฟ้าไม่เกิน 7 หน่วยใช่หรือไม่” ถ้าตอบไม่ใช่ ให้ส่งตรวจเครื่องมือ ถ้าตอบใช่ ให้ถามต่อว่า “อ่านฉลากตัวอย่างได้หรือไม่” (ใช่ → ตรวจซ้ำ, ไม่ใช่ → เก็บตัวอย่างใหม่) ตัวอย่างที่อ่านค่าได้ 7 หน่วยและอ่านฉลากไม่ได้ จะไปถึงผลลัพธ์ใด | The root asks “Is conductivity at most 7 units?” No leads to an instrument check. Yes leads to “Is the sample label legible?” (Yes → Recheck, No → Resample). A sample reads 7 units and its label is illegible. Where does it end up? |
| A | ตรวจซ้ำ | Recheck |
| B | เก็บตัวอย่างใหม่ | Resample |
| C | ส่งตรวจเครื่องมือ | Send for instrument check |
| D | หยุดที่โหนดตรวจฉลาก | Stop at the label test |
| Why B | 7 ตรงตามเงื่อนไข “ไม่เกิน 7” จึงไปทางใช่ที่โหนดราก แล้วไปทางไม่ใช่ที่โหนดตรวจฉลากจนถึงใบเก็บตัวอย่างใหม่ | A value of 7 satisfies “at most 7,” so take Yes at the root, then No at the label test to reach Resample. |
| If A | ใบตรวจซ้ำอยู่ทางใช่ของโหนดตรวจฉลาก ฉลากนี้อ่านไม่ได้จึงต้องไปทางไม่ใช่ | Recheck is the Yes leaf of the label test. An illegible label follows No. |
| If C | กิ่งส่งตรวจเครื่องมือใช้เมื่อค่ามากกว่า 7 ค่าเท่ากับ 7 อยู่ฝั่ง “ไม่เกิน 7” | The instrument-check branch is for readings above 7. Equality belongs to “at most 7.” |
| If D | โหนดตรวจฉลากยังเป็นโหนดทดสอบ ให้ตอบคำถามที่โหนดนี้แล้วตามกิ่งไปจนถึงใบ | The label test is an internal node. Answer its question and follow the branch to a leaf. |

### m1-q09 · Answer B · Revisit w09-c13

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดหนึ่งมีจำนวนตัวอย่างใน 3 คลาสเท่ากับ [2, 2, 2] จงหา entropy ของคลาสในโหนดนี้เป็นบิต ทศนิยม 3 ตำแหน่ง ให้ใช้ log₂ 3 ≈ 1.585 | A node has 3 classes with counts [2, 2, 2]. Find its class entropy in bits to 3 decimal places. Use log₂ 3 ≈ 1.585. |
| A | 0.667 บิต | 0.667 bits |
| B | 1.585 บิต | 1.585 bits |
| C | 2.585 บิต | 2.585 bits |
| D | 4.755 บิต | 4.755 bits |
| Why B | แต่ละคลาสมีสัดส่วน 2/6 = 1/3 จึงได้ entropy = −3 × (1/3) × log₂(1/3) = log₂ 3 ≈ 1.585 บิต | Each class has proportion 2/6 = 1/3, so entropy = −3 × (1/3) × log₂(1/3) = log₂ 3 ≈ 1.585 bits. |
| If A | ค่านี้มาจากสูตร Gini impurity คือ 1 − 3 × (1/3)² ส่วน entropy ใช้พจน์ −p log₂ p | This uses Gini impurity, 1 − 3 × (1/3)². For entropy, use terms of the form −p log₂ p. |
| If C | log₂ 6 คือ entropy เมื่อคิดแต่ละตัวอย่างเป็นผลลัพธ์แยกกัน โจทย์ถาม entropy ของคลาส จึงรวมตัวอย่างที่อยู่คลาสเดียวกันก่อน | log₂ 6 treats each record as its own outcome. The question asks for class entropy, so group records by class first. |
| If D | 3 × 1.585 ลืมถ่วง log ของแต่ละคลาสด้วยสัดส่วน 1/3 | The product 3 × 1.585 leaves out each class’s weight of 1/3. |

### m1-q10 · Answer A · Revisit w09-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดแม่มี 16 รายงานและ entropy 0.6962 บิต หลัง split โหนดลูกซ้ายมี 1 รายงานตรวจซ้ำและ 3 รายงานปกติ (entropy 0.8113 บิต) โหนดลูกขวามี 12 รายงานตรวจซ้ำ (entropy 0 บิต) entropy ถ่วงน้ำหนักของโหนดลูกเท่ากับเท่าใด ตอบเป็นทศนิยม 3 ตำแหน่ง | A parent has 16 reports and entropy 0.6962 bits. After a split, its left child has 1 Recheck and 3 Routine reports (entropy 0.8113 bits). Its right child has 12 Recheck reports (entropy 0 bits). Find the weighted child entropy to 3 decimal places. |
| A | 0.203 บิต | 0.203 bits |
| B | 0.406 บิต | 0.406 bits |
| C | 0.608 บิต | 0.608 bits |
| D | 0.696 บิต | 0.696 bits |
| Why A | ถ่วงน้ำหนักตามจำนวนรายงานที่ไปแต่ละโหนด ได้ (4/16) × 0.8113 + (12/16) × 0 = 0.202825 ≈ 0.203 บิต | Weight by the number of reports in each child: (4/16) × 0.8113 + (12/16) × 0 = 0.202825 ≈ 0.203 bits. |
| If B | ค่านี้ให้น้ำหนักโหนดลูกเท่ากัน โหนดซ้ายมีเพียง 4 จาก 16 รายงาน จึงมีน้ำหนัก 4/16 | This gives both children equal weight. The left child contains 4 of the 16 reports, so its weight is 4/16. |
| If C | 3/4 คือสัดส่วนคลาสปกติภายในโหนดซ้าย น้ำหนักของโหนดซ้ายใช้สัดส่วนของรายงานทั้งโหนดเทียบกับโหนดแม่ คือ 4/16 | The fraction 3/4 is the Routine share inside the left child. To weight the whole child, compare it with the parent using 4/16. |
| If D | 0.696 เป็น entropy ของโหนดแม่เมื่อปัดเศษ โจทย์ถามค่าเฉลี่ยถ่วงน้ำหนักจากโหนดลูกทั้งสอง | 0.696 is the rounded parent entropy. The question asks for the weighted average across the two children. |

### m1-q11 · Answer A · Revisit w09-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดแม่มีรายงานตรวจซ้ำ 9 ฉบับและปกติ 9 ฉบับ (entropy 1 บิต) จำนวนในโหนดลูกเรียงเป็น [ตรวจซ้ำ, ปกติ] split X ให้ [8, 1] และ [1, 8] (entropy 0.50326 บิตทั้งคู่) split Y ให้ [3, 0] และ [6, 9] (entropy 0 และ 0.97095 บิต ตามลำดับ) split ใดมี information gain สูงกว่า และ gain เท่าใดเมื่อปัดเป็นทศนิยม 3 ตำแหน่ง | A parent has 9 Recheck and 9 Routine reports (entropy 1 bit). Child counts are ordered [Recheck, Routine]. Split X gives [8, 1] and [1, 8] (entropy 0.50326 bits each). Split Y gives [3, 0] and [6, 9] (entropy 0 and 0.97095 bits, respectively). Which split has higher information gain, and what is its gain to 3 decimal places? |
| A | split X, 0.497 บิต | Split X, 0.497 bits |
| B | split X, 0.503 บิต | Split X, 0.503 bits |
| C | split Y, 0.515 บิต | Split Y, 0.515 bits |
| D | split Y, 1.000 บิต | Split Y, 1.000 bits |
| Why A | X ได้ gain = 1 − 0.50326 ≈ 0.497 บิต เพราะลูกทั้งสองมี entropy เท่ากัน ส่วน Y ได้ gain = 1 − [(3/18) × 0 + (15/18) × 0.97095] ≈ 0.191 บิต จึงเลือก X | X gains 1 − 0.50326 ≈ 0.497 bits because both children have the same entropy. Y gains 1 − [(3/18) × 0 + (15/18) × 0.97095] ≈ 0.191 bits, so choose X. |
| If B | 0.503 บิตคือ entropy ถ่วงน้ำหนักที่ยังเหลือหลัง split X ให้ลบค่านี้ออกจาก 1 บิตของโหนดแม่ | 0.503 bits is the weighted entropy left after split X. Subtract it from the parent’s 1 bit. |
| If C | ค่านี้มาจากการเฉลี่ย entropy ของลูกใน split Y แบบครึ่งต่อครึ่ง จริง ๆ แล้วโหนดลูกที่มีคลาสผสมมีน้ำหนัก 15/18 | This comes from giving Y’s children equal weights. The mixed child actually has weight 15/18. |
| If D | การดูเฉพาะลูกบริสุทธิ์ทำให้เข้าใจว่า entropy ที่เหลือเป็น 0 ให้รวม entropy ของลูกที่มี 15 รายงานด้วย | Looking only at the pure child gives a remainder of zero. Include the entropy of the child with 15 reports. |

### m1-q12 · Answer D · Revisit w09-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | มีรายงาน 8 ฉบับ การแบ่งตามจุดเก็บตัวอย่าง (Port) ให้ 2 กิ่ง กิ่งละ 4 ฉบับ ส่วนการแบ่งตามเลขประจำรายงาน (ID) ให้ 8 กิ่ง กิ่งละ 1 ฉบับ ทั้งสองแบบมี information gain 1 บิต เกณฑ์ gain ratio เลือกการแบ่งแบบใดและมีค่า gain ratio เท่าใด ใช้ log₂(1/2) = −1 และ log₂(1/8) = −3 | The 8 reports are split either by sampling port (Port), giving 2 branches of 4, or by report ID, giving 8 branches of 1. Both splits have information gain 1 bit. Which split does gain ratio prefer, and what is its gain ratio? Use log₂(1/2) = −1 and log₂(1/8) = −3. |
| A | Port, gain ratio 0 | Port, gain ratio 0 |
| B | ID, gain ratio 1/3 | ID, gain ratio 1/3 |
| C | Port, gain ratio 1/2 | Port, gain ratio 1/2 |
| D | Port, gain ratio 1 | Port, gain ratio 1 |
| Why D | split information ของ Port คือ −2 × (1/2) × (−1) = 1 บิต ของ ID คือ −8 × (1/8) × (−3) = 3 บิต ดังนั้น gain ratio เท่ากับ 1/1 = 1 และ 1/3 ตามลำดับ จึงเลือก Port | Port’s split information is −2 × (1/2) × (−1) = 1 bit. ID’s is −8 × (1/8) × (−3) = 3 bits. Their gain ratios are 1/1 = 1 and 1/3, so choose Port. |
| If A | 0 คือ entropy ของคลาสที่เหลือหลังแบ่งเป็นกิ่งบริสุทธิ์ ให้ใช้ information gain หารด้วย split information ที่คำนวณจากขนาดกิ่ง | Zero is the class entropy left in pure branches. Divide the information gain by the split information computed from branch sizes. |
| If B | 1/3 เป็น gain ratio ของ ID จริง เกณฑ์นี้เลือกค่าที่สูงกว่า ซึ่งคือ Port ที่ได้ 1 | ID’s gain ratio is 1/3. The criterion selects the higher ratio, which is 1 for Port. |
| If C | การหารด้วยจำนวนกิ่ง 2 ให้ 1/2 แต่ตัวหารที่ใช้คือ entropy ของสัดส่วนขนาดกิ่ง ซึ่งเท่ากับ 1 บิต | Dividing by the number of branches gives 1/2. Use the entropy of the branch-size proportions, which is 1 bit. |

### m1-q13 · Answer D · Revisit w09-c14

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โหนดหนึ่งมีจำนวนตัวอย่างในสามคลาสเท่ากับ [1, 3, 6] จงหา Gini impurity โดยตอบเป็นทศนิยม 3 ตำแหน่ง | A node has class counts [1, 3, 6]. Find its Gini impurity to 3 decimal places. |
| A | 0.000 | 0.000 |
| B | 0.444 | 0.444 |
| C | 0.460 | 0.460 |
| D | 0.540 | 0.540 |
| Why D | จากตัวอย่างทั้งหมด 10 ตัวอย่าง สัดส่วนคลาสคือ 0.1, 0.3 และ 0.6 ดังนั้น Gini impurity = 1 − (0.1² + 0.3² + 0.6²) = 0.540 | The 10 records give class proportions 0.1, 0.3, and 0.6. Gini impurity = 1 − (0.1² + 0.3² + 0.6²) = 0.540. |
| If A | 1 − (0.1 + 0.3 + 0.6) ได้ 0 เพราะสัดส่วนรวมกันเป็น 1 ให้ยกกำลังสองแต่ละสัดส่วนก่อนบวก | The expression 1 − (0.1 + 0.3 + 0.6) gives zero because the proportions sum to 1. Square each proportion before adding. |
| If B | ค่านี้ได้จากการตัดคลาสที่มี 1 ตัวอย่างออก แล้วคำนวณบน 9 ตัวอย่างที่เหลือ ให้ใช้จำนวนครบทั้งสามคลาส | This drops the one-record class and recomputes on the remaining 9. Use the counts from all three classes. |
| If C | 0.460 คือผลรวมกำลังสองของสัดส่วน ให้ลบผลรวมนั้นออกจาก 1 เพื่อหา impurity | The value 0.460 is the sum of squared proportions. Subtract that sum from 1 to get impurity. |

### m1-q14 · Answer C · Revisit w09-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมลองต้นไม้ที่ความลึก [1, 2, 3, 4, 5] ได้ training accuracy [72, 81, 89, 94, 98]% และ validation accuracy [71, 77, 84, 82, 75]% ตามลำดับ ควรเก็บต้นไม้ที่ความลึกใด และถ้าเริ่มจากต้นไม้ที่โตแล้ว ขั้นตอนใดคือ post-pruning | A team tries tree depths [1, 2, 3, 4, 5]. Training accuracies are [72, 81, 89, 94, 98]% and validation accuracies are [71, 77, 84, 82, 75]%, respectively. Which depth should the team keep, and what does post-pruning do when starting with a grown tree? |
| A | ลึก 1 ชั้น และตัดกิ่งจากต้นที่โตแล้ว | Depth 1, and remove branches from the grown tree |
| B | ลึก 3 ชั้น และจำกัดความลึกระหว่างสร้าง | Depth 3, and cap the depth during growth |
| C | ลึก 3 ชั้น และตัดกิ่งจากต้นที่โตแล้ว | Depth 3, and remove branches from the grown tree |
| D | ลึก 5 ชั้น และตัดกิ่งจากต้นที่โตแล้ว | Depth 5, and remove branches from the grown tree |
| Why C | ความลึก 3 ให้ validation accuracy สูงสุดที่ 84% การทำ post-pruning คือการตัดกิ่งจากต้นที่สร้างเสร็จแล้ว | Depth 3 has the highest validation accuracy, 84%. Post-pruning removes branches from an already grown tree. |
| If A | ต้นที่ตื้นที่สุดอาจพลาดรูปแบบสำคัญ ความลึก 1 ได้ 71% บนชุดตรวจสอบ ส่วนความลึก 3 ได้ 84% | The shallowest tree can miss useful patterns. Depth 1 scores 71% on validation, and depth 3 scores 84%. |
| If B | ความลึก 3 ถูกต้อง การจำกัดความลึกระหว่างสร้างคือ pre-pruning ส่วน post-pruning เริ่มจากต้นที่โตแล้ว | Depth 3 is the right choice. A cap during growth is pre-pruning. Post-pruning starts with a grown tree. |
| If D | ความลึก 5 ให้ training accuracy สูงสุด แต่ validation accuracy อยู่ที่ 75% ให้ใช้ผลบนชุดตรวจสอบเลือกความลึก | Depth 5 leads on training accuracy, but its validation accuracy is 75%. Choose the depth using validation performance. |

### m1-q15 · Answer D · Revisit w09-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้นไม้ที่ฝึกแล้วเขียนเป็น Python ได้ว่า `"Recheck" if reading >= 9 else ("Routine" if seal_ok else "Resample")` ถ้า `reading = 7` และ `seal_ok = False` นิพจน์นี้ให้ค่าอะไร | A fitted tree is represented by the Python expression `"Recheck" if reading >= 9 else ("Routine" if seal_ok else "Resample")`. What does it return when `reading = 7` and `seal_ok = False`? |
| A | `"Recheck"` | `"Recheck"` |
| B | `"Routine"` | `"Routine"` |
| C | `False` | `False` |
| D | `"Resample"` | `"Resample"` |
| Why D | เงื่อนไข `7 >= 9` เป็นเท็จ จึงไปที่นิพจน์ในวงเล็บ เมื่อ `seal_ok` เป็น `False` จึงได้ `"Resample"` | The condition `7 >= 9` is false, so evaluate the parenthesized expression. With `seal_ok` set to `False`, the result is `"Resample"`. |
| If A | `"Recheck"` ใช้เมื่อค่าอ่านได้อย่างน้อย 9 ค่า 7 พาไปทาง `else` | `"Recheck"` applies to readings of at least 9. A reading of 7 takes the `else` branch. |
| If B | `"Routine"` ใช้เมื่อเงื่อนไขชั้นใน `seal_ok` เป็นจริง ค่าในโจทย์เป็น `False` | `"Routine"` requires the inner condition `seal_ok` to be true. The given value is `False`. |
| If C | `False` เป็นค่าของเงื่อนไขที่ใช้เลือกกิ่ง ให้คืนข้อความที่อยู่ปลายกิ่งนั้น | `False` is the condition used to select a branch. Return the string at the end of that branch. |

### m1-q16 · Answer B · Revisit w10-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | จุดแทนสถานีหนึ่งอยู่ที่ (2, 3) และ K-Means มี centroid J = (6, 3), K = (5, 5), L = (3, 7) สถานีนี้จะถูกจัดเข้า centroid ใด และมี squared Euclidean distance ถึง centroid นั้นเท่าใด | A monitoring site is at (2, 3). K-Means has centroids J = (6, 3), K = (5, 5), and L = (3, 7). Which centroid receives the site, and what is its squared Euclidean distance to that centroid? |
| A | J, ระยะกำลังสอง 4 | J, squared distance 4 |
| B | K, ระยะกำลังสอง 13 | K, squared distance 13 |
| C | J, ระยะกำลังสอง 16 | J, squared distance 16 |
| D | L, ระยะกำลังสอง 17 | L, squared distance 17 |
| Why B | ระยะกำลังสองถึง J, K, L คือ 4² + 0² = 16, 3² + 2² = 13 และ 1² + 4² = 17 ตามลำดับ K มีค่าน้อยที่สุด | The squared distances to J, K, and L are 4² + 0² = 16, 3² + 2² = 13, and 1² + 4² = 17, respectively. K has the smallest value. |
| If A | ระยะ 4 มาจากการบวกผลต่างสัมบูรณ์แบบ Manhattan ให้ยกกำลังสองผลต่างของแต่ละพิกัดก่อนบวก | The value 4 comes from adding absolute differences, as in Manhattan distance. Square each coordinate difference before adding. |
| If C | J มีพิกัดที่สองตรงกับสถานี แต่ต้องใช้ผลต่างทั้งสองพิกัด K มีระยะกำลังสอง 13 ซึ่งน้อยกว่า 16 | J matches the site on the second coordinate, but both coordinates contribute. K’s squared distance of 13 is smaller than 16. |
| If D | 17 เป็นระยะกำลังสองถึง L จริง แต่การกำหนดกลุ่มใช้ระยะที่น้อยที่สุด | 17 is L’s squared distance. Assignment uses the smallest distance. |

### m1-q17 · Answer C · Revisit w10-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | กลุ่มหนึ่งใน K-Means มี centroid เดิม (3, 4) หลังขั้นตอน assign กลุ่มนี้มีสมาชิก (2, 1), (4, 8) และ (12, 3) เมื่อคงสมาชิกชุดนี้ไว้ centroid ใหม่อยู่ที่ใด | A K-Means cluster starts with centroid (3, 4). After assignment it contains (2, 1), (4, 8), and (12, 3). With these memberships fixed, what is the updated centroid? |
| A | (3, 4) | (3, 4) |
| B | (4, 3) | (4, 3) |
| C | (6, 4) | (6, 4) |
| D | (7, 2) | (7, 2) |
| Why C | เฉลี่ยแยกแต่ละพิกัดจากสมาชิกทั้งสาม ได้ [(2 + 4 + 12)/3, (1 + 8 + 3)/3] = [6, 4] | Average each coordinate across all three sites: [(2 + 4 + 12)/3, (1 + 8 + 3)/3] = [6, 4]. |
| If A | (3, 4) คือ centroid ก่อน update ให้หาค่าเฉลี่ยจากสมาชิกที่เพิ่งถูกจัดเข้ากลุ่ม | (3, 4) is the old centroid. Use the mean of the newly assigned sites. |
| If B | (4, 3) ใช้มัธยฐานของแต่ละพิกัด ขั้น update ของ K-Means ใช้ค่าเฉลี่ยเลขคณิต | (4, 3) uses the coordinate-wise median. A K-Means update uses the arithmetic mean. |
| If D | (7, 2) คือจุดกึ่งกลางของสมาชิกที่มีพิกัดแรกต่ำสุดและสูงสุด การ update ต้องรวมจุด (4, 8) ด้วย | (7, 2) is the midpoint of the sites with the smallest and largest first coordinate. Include (4, 8) in the update as well. |

### m1-q18 · Answer B · Revisit w10-c13

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | สถานีมีพิกัดบนแกนเดียว จุด 0.5 และ 1.5 ถูกจัดเข้ากลุ่มที่มี centroid 1 ส่วนจุด 3.5 ถูกจัดเข้ากลุ่มที่มี centroid 3 เมื่อคงการจัดกลุ่มนี้ไว้ inertia รวมเท่ากับเท่าใด | Sites lie on one axis. Points at 0.5 and 1.5 are assigned to centroid 1, and the point at 3.5 is assigned to centroid 3. With these assignments fixed, what is the total inertia? |
| A | 0.25 | 0.25 |
| B | 0.75 | 0.75 |
| C | 1.50 | 1.50 |
| D | 6.75 | 6.75 |
| Why B | แต่ละจุดห่างจาก centroid ของกลุ่มตนเอง 0.5 จึงได้ inertia = 0.5² + 0.5² + 0.5² = 0.75 | Each point lies 0.5 from its assigned centroid, so inertia = 0.5² + 0.5² + 0.5² = 0.75. |
| If A | 0.25 เป็นค่าเฉลี่ยระยะกำลังสองต่อจุด inertia ใช้ผลรวมของทั้งสามจุด | 0.25 is the mean squared distance per point. Inertia uses the sum over all three points. |
| If C | 1.50 มาจากการบวกระยะทางโดยตรง ให้ยกกำลังสองระยะของแต่ละจุดก่อนบวก | 1.50 adds plain distances. Square each point’s distance before adding. |
| If D | 6.75 ใช้ centroid 1 กับทุกจุด ต้องวัดจุดที่ 3.5 จาก centroid 3 ตามกลุ่มที่กำหนด | 6.75 measures every point against centroid 1. Measure the point at 3.5 against its assigned centroid, 3. |

### m1-q19 · Answer D · Revisit w10-c14

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใน K-Means ทีมใช้ข้อมูลชุดเดิม สเกลเดิม และ k เดิม แต่เปลี่ยน centroid เริ่มต้น ผลแต่ละรอบหยุดที่การจัดกลุ่มต่างกัน ควรเลือกผลการจัดกลุ่มอย่างไรตาม objective ของ K-Means | A team runs K-Means with the same data, scaling, and k, but changes the initial centroids. The runs stabilize at different partitions. How should the team select a fit using the K-Means objective? |
| A | เลือกรอบที่มี inertia เริ่มต้นต่ำที่สุด | Keep the run with the lowest initial inertia. |
| B | เลือกรอบที่สมาชิกหยุดเปลี่ยนเร็วที่สุด | Keep the run whose assignments stabilize first. |
| C | ใช้ centroid เฉลี่ยจากผลของทุกรอบ | Use the average centroids across all runs. |
| D | เลือกรอบที่มี inertia สุดท้ายต่ำที่สุด | Keep the run with the lowest final inertia. |
| Why D | จุดเริ่มต้นต่างกันอาจพา K-Means ไปถึงคำตอบเฉพาะที่ต่างกัน จึงเปรียบเทียบ inertia หลังจบแต่ละรอบ แล้วเลือกค่าต่ำที่สุดในรอบที่ลอง | Different starts can reach different local solutions. Compare inertia after each run finishes and keep the lowest value among the runs tried. |
| If A | inertia เริ่มต้นวัดจุดตั้งต้น อีกจุดตั้งต้นอาจปรับแล้วได้ผลดีกว่า ให้เทียบค่าหลังจบรอบ | Initial inertia measures the starting configuration. A different start can finish with a better fit, so compare final values. |
| If B | การหยุดเร็วบอกว่ารอบนั้นถึงเงื่อนไขหยุด ให้เทียบค่า objective ของผลที่ได้ | Stabilizing early means the run reached its stopping condition. Compare the objective values of the resulting fits. |
| If C | centroid ที่มีหมายเลขเดียวกันในคนละรอบอาจแทนคนละกลุ่ม ให้เลือกทั้งผลการจัดกลุ่มจากรอบที่มี inertia สุดท้ายต่ำที่สุด | Centroids with the same index across runs can describe different groups. Keep the full partition from the run with the lowest final inertia. |

### m1-q20 · Answer A · Revisit w10-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในการจัดกลุ่มแบบลำดับชั้น กลุ่ม X มีพิกัด [1, 4] และกลุ่ม Y มีพิกัด [9, 14] บนแกนเดียว ใช้ผลต่างสัมบูรณ์เป็นระยะระหว่างจุด ระยะระหว่างสองกลุ่มตามลำดับ [single, complete, average] linkage คือเท่าใด | In hierarchical clustering, groups X and Y have one-dimensional coordinates [1, 4] and [9, 14]. Point distance is the absolute difference. What are the intergroup distances in order [single, complete, average] linkage? |
| A | [5, 13, 9] | [5, 13, 9] |
| B | [5, 13, 11.5] | [5, 13, 11.5] |
| C | [8, 13, 9] | [8, 13, 9] |
| D | [13, 5, 9] | [13, 5, 9] |
| Why A | ระยะทุกคู่ข้ามกลุ่มคือ 8, 13, 5 และ 10 ดังนั้น single ใช้ค่าต่ำสุด 5, complete ใช้ค่าสูงสุด 13 และ average ใช้ (8 + 13 + 5 + 10)/4 = 9 | The cross-group distances are 8, 13, 5, and 10. Single takes the minimum 5, complete takes the maximum 13, and average takes (8 + 13 + 5 + 10)/4 = 9. |
| If B | 11.5 เฉลี่ยเฉพาะสองระยะที่ไกลที่สุด (10 กับ 13) ให้ใช้ระยะทุกคู่ข้ามกลุ่มหา average linkage | 11.5 averages only the two longest distances, 10 and 13. Average linkage uses every cross-group pair. |
| If C | 8 คือระยะจากจุด 1 ไปยังสมาชิกที่ใกล้ที่สุดในกลุ่ม Y แต่ single ต้องตรวจทุกคู่ รวมถึง 4 กับ 9 ซึ่งห่าง 5 | The nearest point in Y to point 1 is at distance 8. Single linkage checks all cross pairs, including 4 and 9 at distance 5. |
| If D | ค่านี้สลับ single กับ complete ให้ใช้คู่ใกล้สุดสำหรับ single และคู่ไกลสุดสำหรับ complete | This swaps single and complete. Use the nearest pair for single and the farthest pair for complete. |

### m1-q21 · Answer C · Revisit w10-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ต้องการใช้ PCA กับข้อมูลสถานีที่มีตัวแปรหลายตัว ข้อใดอธิบายการเลือกทิศทาง PC1 และ PC2 ได้ถูกต้อง | You apply PCA to monitoring sites with several measured features. Which statement correctly describes the choice of the PC1 and PC2 directions? |
| A | PC1 ให้ความแปรปรวนหลังฉายน้อยที่สุด และ PC2 ตั้งฉากกับ PC1 | PC1 minimizes projected variance, and PC2 is perpendicular to PC1. |
| B | PC1 เลือกทิศทางที่แยกป้ายกำกับได้ดีที่สุด และ PC2 ตั้งฉากกับ PC1 | PC1 best separates the class labels, and PC2 is perpendicular to PC1. |
| C | PC1 ให้ความแปรปรวนหลังฉายมากที่สุด และ PC2 ตั้งฉากกับ PC1 | PC1 maximizes projected variance, and PC2 is perpendicular to PC1. |
| D | PC1 ให้ความแปรปรวนหลังฉายมากที่สุด และ PC2 ใช้ทิศทางเดียวกัน | PC1 maximizes projected variance, and PC2 uses the same direction. |
| Why C | PCA ใช้ข้อมูลที่ลบค่าเฉลี่ยแล้วโดยไม่ใช้ป้ายกำกับ PC1 คือทิศทางที่ทำให้ค่า score หลังฉายมีความแปรปรวนสูงสุด ส่วน PC2 จับความแปรปรวนที่เหลือในทิศตั้งฉาก | PCA uses centered measurements without class labels. PC1 maximizes the variance of the projected scores, and PC2 captures remaining variance in an orthogonal direction. |
| If A | ให้มองหาทิศที่ค่า score กระจายมากที่สุด การลดระยะคลาดเคลื่อนจากจุดถึงแกนสอดคล้องกับการเพิ่มความแปรปรวนตามแกน | Look for the direction in which the scores spread out most. Reducing reconstruction error to the axis corresponds to increasing variance along it. |
| If B | การแยกคลาสต้องอาศัยป้ายกำกับ เกณฑ์ของ PCA คือความแปรปรวนของข้อมูลหลังฉาย | Separating classes uses labels. PCA’s criterion is the variance of the projected data. |
| If D | PC2 จับการกระจายอีกทิศหนึ่งโดยมีเงื่อนไขว่าต้องตั้งฉากกับ PC1 | PC2 captures spread along a second direction constrained to be perpendicular to PC1. |

### m1-q22 · Answer D · Revisit w10-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | PCA ของข้อมูลสถานีมี explained variance ratio ของ PC1 ถึง PC6 ตามลำดับ [38%, 24%, 15%, 12%, 7%, 4%] ต้องเก็บองค์ประกอบหลักอย่างน้อยกี่ตัวจากลำดับแรกจึงจะเก็บความแปรปรวนรวมได้อย่างน้อย 80% | A PCA on site data gives PC1 through PC6 the explained variance ratios [38%, 24%, 15%, 12%, 7%, 4%], respectively. What is the fewest leading components needed to retain at least 80% of total variance? |
| A | 1 องค์ประกอบ | 1 component |
| B | 2 องค์ประกอบ | 2 components |
| C | 3 องค์ประกอบ | 3 components |
| D | 4 องค์ประกอบ | 4 components |
| Why D | สามองค์ประกอบแรกเก็บได้ 38% + 24% + 15% = 77% เมื่อรวม PC4 ได้ 89% จึงถึงเกณฑ์ 80% ครั้งแรก | The first three components retain 38% + 24% + 15% = 77%. Including PC4 brings the total to 89%, the first total to reach 80%. |
| If A | PC1 เก็บความแปรปรวนได้มากที่สุดในบรรดาแต่ละแกน แต่มีเพียง 38% ให้บวกสัดส่วนของแกนถัดไปจนถึงเกณฑ์ | PC1 captures the most variance of any individual component, but contributes only 38%. Keep adding components to reach the threshold. |
| If B | การแสดงผลแบบสองมิติใช้สองแกนได้ แต่เก็บความแปรปรวนในโจทย์นี้เพียง 62% ให้ใช้เกณฑ์สะสม 80% | Two axes suffice for a 2-D plot, but retain only 62% here. Use the 80% cumulative threshold. |
| If C | 77% ยังต่ำกว่าเกณฑ์ ให้นับเพิ่มอีกหนึ่งองค์ประกอบก่อนตัดสินใจ | 77% falls short of the threshold. Include one more component before deciding. |

### m1-q23 · Answer B · Revisit w10-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | แผนภาพ t-SNE ของสถานีวัดแสดงให้เห็นสถานีสองแห่งอยู่ติดกัน และมีเกาะของจุดหลายขนาด ข้อใดเป็นการใช้แผนภาพที่เหมาะสม | A t-SNE map of monitoring sites shows two adjacent sites and islands of different sizes. Which use of the map is appropriate? |
| A | ประมาณความต่างของสองกลุ่มจากระยะระหว่างเกาะ | Estimate how different two groups are from the gap between their islands. |
| B | เลือกสถานีที่อยู่ติดกันเพื่อตรวจว่าค่าที่วัดเดิมคล้ายกันหรือไม่ | Pick adjacent sites and check whether their original measurements are similar. |
| C | ใช้พื้นที่ของเกาะเทียบความแปรปรวนของกลุ่มในข้อมูลเดิม | Compare original within-group variances using island areas. |
| D | อ่านค่าการนำไฟฟ้าของสถานีโดยตรงจากพิกัดแกนนอน | Read a site’s conductivity directly from its horizontal coordinate. |
| Why B | t-SNE เน้นความคล้ายในระดับเพื่อนบ้าน จุดที่อยู่ใกล้กันจึงเป็นคู่ที่ควรกลับไปเทียบข้อมูลวัดเดิม | t-SNE emphasizes neighborhood similarity. Nearby sites are a sensible pair to compare in the original measurements. |
| If A | ระยะระหว่างเกาะขึ้นกับการจัดวางบนแผนภาพ ให้คำนวณความต่างระหว่างกลุ่มจากข้อมูลเดิม | Inter-island gaps depend on the map layout. Assess between-group differences in the original data. |
| If C | ขนาดเกาะเปลี่ยนได้ตามการจัดวาง ให้คำนวณความแปรปรวนจากค่าที่วัดของสถานีในกลุ่ม | Island size can change with the layout. Calculate within-group variance from the sites’ measurements. |
| If D | พิกัด t-SNE เป็นค่าที่แบบจำลองสร้างเพื่อจัดวางจุด ให้ดูค่าการนำไฟฟ้าจากตารางข้อมูลเดิม | t-SNE coordinates are constructed to position points on the map. Read conductivity from the original table. |

### m1-q24 · Answer D · Revisit w11-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | นิวรอนหนึ่งรับ input x = [3, 2] มีน้ำหนัก w = [−2, 1] และ bias b = 1 ถ้า z เป็นผลรวมถ่วงน้ำหนักบวก bias ค่าคู่ [z, ReLU(z)] คือเท่าใด | A neuron receives x = [3, 2] with weights w = [−2, 1] and bias b = 1. If z is the weighted sum plus bias, what is [z, ReLU(z)]? |
| A | [−7, 0] | [−7, 0] |
| B | [−4, 0] | [−4, 0] |
| C | [−3, −3] | [−3, −3] |
| D | [−3, 0] | [−3, 0] |
| Why D | z = (−2 × 3) + (1 × 2) + 1 = −3 เมื่อ z ติดลบ ReLU(z) = max(0, −3) = 0 | The preactivation is z = (−2 × 3) + (1 × 2) + 1 = −3. ReLU(z) = max(0, −3) = 0. |
| If A | ค่านี้ใช้ −2 เป็นผลคูณจาก input ตัวที่สอง น้ำหนักตัวที่สองคือ +1 ผลคูณจึงเป็น +2 | This uses −2 for the second input’s contribution. Its weight is +1, so the contribution is +2. |
| If B | −4 คือผลรวมถ่วงน้ำหนักก่อนบวก bias ให้บวก 1 ก่อนส่งค่าเข้า ReLU | −4 is the weighted sum before the bias. Add 1 before applying ReLU. |
| If C | z = −3 ถูกต้อง ขั้น ReLU แทนค่าติดลบด้วย 0 | The preactivation z = −3 is correct. ReLU replaces a negative value with 0. |

### m1-q25 · Answer C · Revisit w11-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โครงข่าย dense มี input 5 ตัว ชั้นซ่อน 6 นิวรอน และชั้น output 4 นิวรอน แต่ละนิวรอนในชั้นซ่อนและชั้น output มี bias 1 ตัว โครงข่ายนี้มีพารามิเตอร์ที่เรียนรู้ได้ทั้งหมดกี่ตัว | A dense network has 5 inputs, 6 hidden neurons, and 4 output neurons. Each hidden and output neuron has 1 bias. How many trainable parameters are there in total? |
| A | 54 ตัว | 54 parameters |
| B | 60 ตัว | 60 parameters |
| C | 64 ตัว | 64 parameters |
| D | 69 ตัว | 69 parameters |
| Why C | ชั้นซ่อนมี (5 + 1) × 6 = 36 ตัว ชั้น output มี (6 + 1) × 4 = 28 ตัว รวม 36 + 28 = 64 ตัว | The hidden layer has (5 + 1) × 6 = 36 parameters and the output layer has (6 + 1) × 4 = 28, giving 36 + 28 = 64. |
| If A | 54 นับเฉพาะน้ำหนัก 5 × 6 + 6 × 4 ให้เพิ่ม bias ของนิวรอนซ่อน 6 ตัวและนิวรอน output 4 ตัว | 54 counts the weights, 5 × 6 + 6 × 4. Add one bias for each of the 6 hidden and 4 output neurons. |
| If B | 60 นับ bias ของชั้นซ่อนแล้ว ให้บวก bias ของชั้น output อีก 4 ตัว | 60 includes the hidden biases. Add the 4 biases of the output layer. |
| If D | 69 เพิ่ม bias ให้อินพุต 5 ตัวด้วย โครงข่ายนี้มี bias เฉพาะที่นิวรอนชั้นซ่อนและชั้น output | 69 adds biases for the 5 inputs. This network assigns biases to the hidden and output neurons. |

### m1-q26 · Answer C · Revisit w11-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวจำแนกใช้ค่าที่วัดได้เพียงตัวเดียว ส่งเข้า dense หลายชั้นที่ทำแค่ผลรวมถ่วงน้ำหนักบวก bias แล้วตัดสินด้วย threshold คงที่จากคะแนนสุดท้าย ทีมต้องการให้ค่าต่ำและค่าสูงเป็น “ตรวจซ้ำ” ส่วนค่าช่วงกลางเป็น “ปกติ” ควรเปลี่ยนอะไรเพื่อให้โมเดลแทนกฎนี้ได้ | A classifier takes one sensor reading through stacked dense layers that apply weighted sums plus biases. A fixed threshold on the final score determines the class. The goal is to label low and high readings Recheck and middle readings Routine. Which change lets the model represent this rule? |
| A | เพิ่ม dense อีกชั้นที่คำนวณผลรวมถ่วงน้ำหนักบวก bias | Add another dense layer that computes weighted sums plus biases. |
| B | เพิ่มนิวรอนในชั้นซ่อนโดยคงการคำนวณเดิม | Widen the hidden layers while keeping the same operations. |
| C | ใช้ชั้นซ่อนที่มีนิวรอนแบบ ReLU อย่างน้อยสองตัว | Use a hidden layer with at least two ReLU units. |
| D | ใส่ sigmoid ที่คะแนนสุดท้ายก่อนเทียบ threshold คงที่ | Apply sigmoid to the final score before a fixed threshold. |
| Why C | ReLU ทำให้คะแนนเปลี่ยนความชันได้ตามช่วงของ input นิวรอนสองตัวสามารถตอบสนองแยกกันต่อค่าที่ต่ำหรือสูงกว่าช่วงกลางได้ | ReLU lets the score change slope across input ranges. Two hidden units can respond separately to readings below or above the middle range. |
| If A | การต่อชั้นที่เป็นผลรวมถ่วงน้ำหนักบวก bias ยังยุบเป็น affine map เดียว threshold เดียวจึงแบ่งแกน input ได้ที่จุดเดียว | Stacking these layers still gives one affine map. A single threshold can then split the input axis at just one point. |
| If B | การเพิ่มจำนวนผลรวมถ่วงน้ำหนักในชั้นซ่อนยังให้ affine map เมื่อรวมกัน ต้องเพิ่ม activation ที่ทำให้คะแนนเปลี่ยนความชันได้ | Widening the hidden layer still combines affine maps into one affine map. Use an activation that lets the score change slope. |
| If D | sigmoid เป็นฟังก์ชันเพิ่มตามคะแนนเดิม การตัดด้วย threshold หลัง sigmoid จึงยังแยกค่าตามจุดตัดเดียว | Sigmoid increases monotonically with the original score. Thresholding its output still gives a single cutoff. |

### m1-q27 · Answer B · Revisit w11-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | logit ของคลาส [A, B, C] คือ [0, ln 2, ln 8] ตามลำดับ หลังใช้ Softmax ความน่าจะเป็นของคลาสที่มี logit สูงที่สุดเท่ากับเท่าใด ให้ใช้ e⁰ = 1, exp(ln 2) = 2 และ exp(ln 8) = 8 | Classes [A, B, C] have logits [0, ln 2, ln 8], respectively. After Softmax, what probability does the highest-logit class receive? Use e⁰ = 1, exp(ln 2) = 2, and exp(ln 8) = 8. |
| A | 2/11 | 2/11 |
| B | 8/11 | 8/11 |
| C | 3/4 | 3/4 |
| D | 4/5 | 4/5 |
| Why B | คลาส C มี logit สูงสุด และ Softmax ใช้ exponential ของทุกคลาส จึงได้ 8/(1 + 2 + 8) = 8/11 | Class C has the highest logit. Softmax uses the exponentials of all classes, giving 8/(1 + 2 + 8) = 8/11. |
| If A | 2/11 เป็นความน่าจะเป็นของคลาส B คลาสที่มี logit สูงสุดต้องใช้ 8 ในตัวเศษ | 2/11 is the probability of class B. The highest-logit class uses 8 in the numerator. |
| If C | 3/4 มาจากการหาร logit ดิบของ C ด้วยผลรวม logit (ln 8 = 3 × ln 2) ให้คำนวณ exponential ก่อน normalize | 3/4 comes from normalizing C’s raw logit (ln 8 = 3 × ln 2). Exponentiate the logits before normalizing. |
| If D | ค่านี้ละคลาสที่มี logit เป็น 0 ออกจากตัวหาร เพราะ e⁰ = 1 คลาส A จึงยังเพิ่ม 1 ในผลรวม | This drops the class with logit 0 from the denominator. Because e⁰ = 1, class A contributes 1 to the sum. |

### m1-q28 · Answer C · Revisit w11-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลให้ความน่าจะเป็นสำหรับคลาส [1, 2, 3] เท่ากับ [0.625, 0.250, 0.125] คลาสจริงคือ 2 จงหา cross-entropy loss ของตัวอย่างนี้เป็นทศนิยม 3 ตำแหน่ง ให้ใช้ ln(0.625) ≈ −0.470, ln(0.250) ≈ −1.386 และ ln(0.125) ≈ −2.079 | A model gives classes [1, 2, 3] probabilities [0.625, 0.250, 0.125]. The true class is 2. Find the cross-entropy loss for this example to 3 decimal places. Use ln(0.625) ≈ −0.470, ln(0.250) ≈ −1.386, and ln(0.125) ≈ −2.079. |
| A | −1.386 | −1.386 |
| B | 0.470 | 0.470 |
| C | 1.386 | 1.386 |
| D | 3.935 | 3.935 |
| Why C | คลาสจริงคือ 2 จึงใช้ p ของคลาส 2 ได้ loss = −ln(0.250) ≈ 1.386 ถ้า p ของคลาสจริงสูงขึ้น loss จะลดลง | Class 2 is the true class, so loss = −ln(0.250) ≈ 1.386. The loss decreases as the true-class probability increases. |
| If A | −1.386 เป็นค่า ln(0.250) โดยตรง สูตร loss มีเครื่องหมายลบหน้า ln จึงให้ค่าบวก | −1.386 is ln(0.250) itself. The loss formula negates that value. |
| If B | 0.470 ใช้ความน่าจะเป็นสูงสุดของคลาส 1 ให้ใช้คลาสจริง 2 แม้โมเดลจะทายคลาส 1 | 0.470 uses the largest probability, for class 1. Use the true class 2 even though the model predicts class 1. |
| If D | 3.935 รวม −ln ของทุกคลาส เมื่อมีคลาสจริงเพียงคลาสเดียว ป้ายกำกับของคลาสอื่นเป็น 0 จึงเหลือพจน์ของคลาส 2 | 3.935 sums the negative logs for all classes. With one true class, the other target entries are zero, leaving only the class 2 term. |

### m1-q29 · Answer A · Revisit w11-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ค่าที่วัดหลังปรับสเกล 4 ครั้งคือ [1.0, 2.0, 3.0, 4.0] โมเดลทำนายได้ [1.0, 2.5, 2.5, 4.5] ตามลำดับ MSE ของคำทำนายเท่ากับเท่าใด ตอบเป็นทศนิยม 4 ตำแหน่ง | The 4 scaled readings are [1.0, 2.0, 3.0, 4.0]. The corresponding predictions are [1.0, 2.5, 2.5, 4.5]. What is the MSE to 4 decimal places? |
| A | 0.1875 | 0.1875 |
| B | 0.3750 | 0.3750 |
| C | 0.4330 | 0.4330 |
| D | 0.7500 | 0.7500 |
| Why A | ความคลาดเคลื่อนคือ [0, 0.5, −0.5, 0.5] จึงได้ MSE = (0² + 0.5² + (−0.5)² + 0.5²)/4 = 0.1875 | The errors are [0, 0.5, −0.5, 0.5], so MSE = (0² + 0.5² + (−0.5)² + 0.5²)/4 = 0.1875. |
| If B | 0.3750 คือ MAE จากการเฉลี่ยค่าสัมบูรณ์ ให้ยกกำลังสองความคลาดเคลื่อนแต่ละค่าก่อนเฉลี่ยเพื่อหา MSE | 0.3750 is MAE, the mean absolute error. Square each error before averaging to obtain MSE. |
| If C | 0.4330 คือ RMSE จากการถอดรากที่สองของ MSE หยุดที่ค่าเฉลี่ยเดิมเมื่อต้องการ MSE | 0.4330 is RMSE, the square root of MSE. For MSE, stop at the mean of the squares. |
| If D | 0.7500 คือ SSE ซึ่งเป็นผลรวมกำลังสองของความคลาดเคลื่อน หารด้วยจำนวนคำทำนายทั้ง 4 ครั้งเพื่อหา MSE | 0.7500 is SSE, the sum of squared errors. Divide by all 4 predictions to get MSE. |

### m1-q30 · Answer A · Revisit w11-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลตัวแปรเดียวทำนาย ŷ = w × x โดยมี loss L = (ŷ − y)² ถ้า x = 3, w = 1 และ y = 5 เกรเดียนต์ ∂L/∂w จาก backpropagation คือเท่าใด | A one-input model predicts ŷ = w × x with loss L = (ŷ − y)². At x = 3, w = 1, and y = 5, what gradient ∂L/∂w does backpropagation compute? |
| A | −12 | −12 |
| B | −6 | −6 |
| C | −4 | −4 |
| D | +12 | +12 |
| Why A | ŷ − y = 1 × 3 − 5 = −2 และ ∂ŷ/∂w = 3 ใช้กฎลูกโซ่ได้ ∂L/∂w = 2 × (−2) × 3 = −12 | The prediction error is ŷ − y = 1 × 3 − 5 = −2, and ∂ŷ/∂w = 3. By the chain rule, ∂L/∂w = 2 × (−2) × 3 = −12. |
| If B | −6 ลืมตัวคูณ 2 จากการดิฟพจน์กำลังสอง loss ในโจทย์ไม่มีตัวคูณ 1/2 มาตัด 2 | −6 drops the factor 2 from differentiating the square. This loss has no factor of 1/2 to cancel it. |
| If C | −4 คือ ∂L/∂ŷ ต้องส่งเกรเดียนต์ผ่านขั้น ŷ = w × x ต่อ โดยคูณด้วย x = 3 | −4 is ∂L/∂ŷ. Continue through ŷ = w × x by multiplying by x = 3. |
| If D | +12 สลับเครื่องหมายของเกรเดียนต์ ค่าความคลาดเคลื่อนที่ใช้คือ ŷ − y = −2 จึงได้เกรเดียนต์ติดลบ | +12 reverses the gradient’s sign. The error is ŷ − y = −2, giving a negative gradient here. |

### m1-q31 · Answer D · Revisit w11-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทดลอง gradient descent แบบ full-batch จากจุดเริ่มต้นเดียวกัน โดยเปลี่ยนเฉพาะ learning rate ค่า loss จากจุดเริ่มต้นและสามก้าวถัดไปคือ P: [4.00, 3.96, 3.92, 3.88], Q: [4.00, 9.00, 20.25, 45.56], R: [4.00, 1.00, 0.25, 0.06] จับคู่รอบทดลองตามลำดับ [learning rate เล็กเกินไป, ใหญ่เกินไป, เหมาะสม] | Three full-batch gradient descent runs start at the same point and differ only in learning rate. Their losses at the start and after the next three steps are P: [4.00, 3.96, 3.92, 3.88], Q: [4.00, 9.00, 20.25, 45.56], R: [4.00, 1.00, 0.25, 0.06]. Match the runs in order [learning rate too small, too large, suitable]. |
| A | [R, P, Q] | [R, P, Q] |
| B | [P, R, Q] | [P, R, Q] |
| C | [Q, P, R] | [Q, P, R] |
| D | [P, Q, R] | [P, Q, R] |
| Why D | P ลดช้ามาก สอดคล้องกับก้าวเล็กเกินไป Q มี loss เพิ่มเร็วขึ้น สอดคล้องกับการก้าวเลยจุดต่ำสุด ส่วน R ลดลงมากอย่างต่อเนื่องในช่วงที่เห็น | P decreases very slowly, consistent with steps that are too small. Q’s accelerating loss is consistent with overshooting. R shows a substantial, steady decrease over the observed steps. |
| If A | การลดลงเร็วของ R แสดงว่าก้าวมีขนาดเหมาะสมในช่วงนี้ ส่วน P ลดลงเพียงเล็กน้อยในแต่ละก้าว | R’s rapid decrease indicates a suitable step size over this interval. P moves only slightly at each step. |
| If B | P สอดคล้องกับอัตราที่เล็กเกินไป ส่วน Q มี loss พุ่งสูงซึ่งบ่งชี้ว่าก้าวใหญ่เกินไป R ต่างหากที่ลดลงสม่ำเสมอ | P fits the small-rate case. Q’s rapidly rising loss indicates oversize steps, while R decreases steadily. |
| If C | อัตราที่เล็กมักทำให้ loss ลดช้าแบบ P การเพิ่มขึ้นของ Q บ่งชี้ว่าก้าวใหญ่เกินไป | A small rate can produce the slow decline seen in P. Q’s increase points to steps that are too large. |

### m1-q32 · Answer A · Revisit w11-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | มีข้อมูลฝึก 26 ตัวอย่าง ใช้ mini-batch ขนาด 8 และฝึก 3 epoch ในแต่ละ epoch ให้ใช้ทุกตัวอย่าง เก็บ batch สุดท้ายที่ไม่เต็มไว้เป็น batch เดียว และอัปเดตพารามิเตอร์หนึ่งครั้งต่อ batch จำนวนครั้งที่อัปเดตตามลำดับ [ต่อ epoch, ทั้งหมด] คือเท่าใด | A training set has 26 examples. Use mini-batches of size 8 for 3 epochs. Each epoch uses every example, retaining the final partial batch as one batch and updating once per batch. What are the update counts in order [per epoch, total]? |
| A | [4, 12] | [4, 12] |
| B | [5, 15] | [5, 15] |
| C | [8, 24] | [8, 24] |
| D | [26, 78] | [26, 78] |
| Why A | ในหนึ่ง epoch แบ่งได้เป็น 8 + 8 + 8 + 2 ตัวอย่าง จึงมี 4 batch และอัปเดตรวม 4 × 3 = 12 ครั้ง | Each epoch groups examples as 8 + 8 + 8 + 2, so there are 4 batches and 4 × 3 = 12 updates total. |
| If B | ค่านี้แยกตัวอย่างที่เหลือ 2 ตัวเป็นสอง batch โจทย์กำหนดให้รวมทั้งคู่ไว้ใน batch สุดท้ายเพียงชุดเดียว | This counts the 2 leftover examples as two separate batches. Keep both in a single final batch. |
| If C | 8 เป็นจำนวนตัวอย่างใน batch เต็ม ให้หาจำนวน batch ที่ใช้ครอบคลุมทั้ง 26 ตัวอย่าง | 8 is the number of examples in a full batch. Count how many batches cover the 26 examples. |
| If D | 26 × 3 นับจำนวนครั้งที่ใช้ตัวอย่าง โจทย์อัปเดตหนึ่งครั้งต่อ batch จึงต้องนับ batch | 26 × 3 counts example uses. Updates occur once per batch, so count batches. |

### m1-q33 · Answer D · Revisit w11-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ทีมฝึก dense network และต้องการเพิ่ม L2 regularization ให้ w แทนน้ำหนัก, a แทน activation และ λ > 0 คงที่ ควรบวกพจน์ใดเข้ากับ loss | A team trains a dense network and wants to add L2 regularization. Let w denote weights, a activations, and λ > 0 a fixed coefficient. Which term should be added to the loss? |
| A | λ × Σ abs(w) | λ × Σ abs(w) |
| B | λ × Σ a² | λ × Σ a² |
| C | λ × (Σ w)² | λ × (Σ w)² |
| D | λ × Σ w² | λ × Σ w² |
| Why D | L2 บวกผลรวมกำลังสองของน้ำหนักแต่ละตัวคูณ λ น้ำหนักที่มีขนาดใหญ่จึงเพิ่ม penalty มาก เกรเดียนต์จากพจน์นี้มีค่า 2λw สำหรับน้ำหนักแต่ละตัว จึงช่วยดึงน้ำหนักเข้าหาศูนย์เมื่อใช้ก้าว gradient descent ที่เหมาะสม | L2 adds λ times the sum of squared weights, penalizing large magnitudes more. Its gradient contribution is 2λw for each weight, so a suitably sized gradient descent step from this term pulls the weight toward zero. |
| If A | ผลรวมค่าสัมบูรณ์ของน้ำหนักเป็น L1 ส่วน L2 ใช้กำลังสองของแต่ละน้ำหนัก | A sum of absolute weights is L1. L2 squares each weight. |
| If B | พจน์นี้ลงโทษ activation ให้คำนวณ penalty จากพารามิเตอร์น้ำหนัก w | This penalizes activations. Compute the L2 weight penalty from the parameters w. |
| If C | การบวกก่อนยกกำลังสองเปิดให้น้ำหนักบวกและลบหักล้างกัน ให้ยกกำลังสองทีละน้ำหนักแล้วค่อยรวม | Summing before squaring lets positive and negative weights cancel. Square each weight before summing. |

### m1-q34 · Answer A · Revisit w12-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | patch ภาพช่องสัญญาณเดียวมีค่า [1, 3, 0; 2, 4, 1; 0, 2, 5] ใช้ filter [1, 0, −1; −1, 2, 0; 0, 0, −1] ตามทิศที่เขียนไว้ และ bias −2 ผล convolution ที่ตำแหน่งนี้ก่อน activation เท่ากับเท่าใด | A single-channel patch is [1, 3, 0; 2, 4, 1; 0, 2, 5]. Apply the filter [1, 0, −1; −1, 2, 0; 0, 0, −1] as written, with bias −2. What convolution value does this patch produce before activation? |
| A | 0 | 0 |
| B | 2 | 2 |
| C | 4 | 4 |
| D | 9 | 9 |
| Why A | คูณค่าที่อยู่ตำแหน่งเดียวกันและรวมพจน์ที่ไม่เป็นศูนย์ได้ 1 − 2 + 8 − 5 = 2 เมื่อบวก bias −2 ได้ผลลัพธ์ 0 | Multiply the aligned entries and sum the nonzero products: 1 − 2 + 8 − 5 = 2. Adding bias −2 gives 0. |
| If B | 2 เป็นผลรวมของผลคูณก่อนบวก bias ให้บวก −2 อีกหนึ่งครั้ง | 2 is the sum of products before the bias. Add −2 once. |
| If C | 4 มาจากการบวก +2 ให้เก็บเครื่องหมายของ bias แล้วบวก −2 | 4 adds +2. Keep the bias’s sign and add −2. |
| If D | 9 เกิดจากการหมุน filter 180 องศาก่อนคูณ โจทย์ให้คูณสมาชิกตำแหน่งเดียวกันตามทิศที่เขียน | 9 comes from rotating the filter by 180 degrees. The question uses the matching positions of the filter as written. |

### m1-q35 · Answer B · Revisit w12-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพมีความกว้าง 23 พิกเซล convolution ใช้ filter กว้าง 5 พิกเซล stride แนวนอน 1 ไม่มี padding หรือ dilation และนับเฉพาะหน้าต่างที่อยู่ในภาพครบทั้ง 5 ช่อง เอาต์พุตกว้างกี่พิกเซล | An image is 23 pixels wide. Convolution uses a 5-pixel-wide filter and horizontal stride 1, with no padding or dilation. Count only windows whose 5 columns fit inside the image. How many pixels wide is the output? |
| A | 18 พิกเซล | 18 pixels |
| B | 19 พิกเซล | 19 pixels |
| C | 20 พิกเซล | 20 pixels |
| D | 23 พิกเซล | 23 pixels |
| Why B | หน้าต่างเริ่มได้ตั้งแต่ตำแหน่ง 0 ถึง 23 − 5 = 18 โดยเลื่อนทีละ 1 จึงมี 18 − 0 + 1 = 19 ตำแหน่ง | The filter starts at positions 0 through 23 − 5 = 18 in steps of 1. There are 18 − 0 + 1 = 19 starts. |
| If A | 18 เป็นตำแหน่งเริ่มสุดท้ายเมื่อเริ่มนับจาก 0 ต้องนับตำแหน่ง 0 ด้วย | 18 is the last start index when counting from 0. Include position 0 in the count. |
| If C | ตำแหน่งเริ่มที่ 19 จะใช้ช่อง 19 ถึง 23 แต่พิกเซลสุดท้ายอยู่ที่ 22 จึงหยุดที่ตำแหน่งเริ่ม 18 | A start at 19 would require pixels 19 through 23. The last pixel is 22, so stop at start index 18. |
| If D | 23 คือความกว้างของ input ใช้ความกว้างของ filter ด้วยเพื่อนับตำแหน่งที่หน้าต่างวางได้ครบ | 23 is the input width. Account for the filter width when counting the starts where the window fits. |

### m1-q36 · Answer C · Revisit w12-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพกว้าง 10 พิกเซล ใช้ convolution ด้วย filter กว้าง 3 พิกเซล stride แนวนอน 2 และ zero padding ข้างละ 2 พิกเซล ไม่มี dilation เอาต์พุตกว้างเท่าใดเมื่อรับเฉพาะหน้าต่างที่วางได้ครบในแถวหลัง padding | An image is 10 pixels wide. Convolution uses a 3-pixel-wide filter, horizontal stride 2, and zero padding of 2 pixels on each side, without dilation. What is the output width if each window must fit inside the padded row? |
| A | 5 พิกเซล | 5 pixels |
| B | 5.5 พิกเซล | 5.5 pixels |
| C | 6 พิกเซล | 6 pixels |
| D | 7 พิกเซล | 7 pixels |
| Why C | หลังเติมขอบ แถวกว้าง 10 + 2 × 2 = 14 จึงเลื่อนครบได้ floor((14 − 3)/2) = 5 ครั้ง เมื่อนับตำแหน่งเริ่มแรกด้วยจะได้ 6 พิกเซล | The padded width is 10 + 2 × 2 = 14. There are floor((14 − 3)/2) = 5 full shifts. Including the initial position gives 6 output pixels. |
| If A | 5 นับเฉพาะการเลื่อนหลังวางหน้าต่างครั้งแรก ต้องนับตำแหน่งเริ่มแรกเป็นเอาต์พุตด้วย | 5 counts shifts after the first placement. The initial position produces an output too. |
| If B | 5.5 คือผลหารก่อนปัดและก่อนนับตำแหน่งเริ่มต้น ใช้เฉพาะการเลื่อนเต็ม 5 ครั้งแล้วบวก 1 | 5.5 is the raw quotient before flooring and counting the initial placement. Take the 5 full shifts, then add 1. |
| If D | การปัดขึ้นนับหน้าต่างเพิ่มที่เริ่มตำแหน่ง 12 ซึ่งจะเลยขอบแถว ให้ปัดจำนวนการเลื่อนลงก่อนบวก 1 | Rounding up adds a window starting at 12 that would extend beyond the padded row. Floor the number of shifts before adding 1. |

### m1-q37 · Answer A · Revisit w12-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | อินพุตมีขนาด 12 × 10 × 2 (สูง × กว้าง × ช่องสัญญาณ) ชั้น convolution มาตรฐานใช้ filter 3 × 3 จำนวน 4 ตัว โดยแต่ละตัวมี bias 1 ค่า ใช้ stride 1 ไม่มี padding หรือ dilation ชั้นนี้มีพารามิเตอร์ที่เรียนรู้กี่ค่า | The input is 12 × 10 × 2 (height × width × channels). A standard convolution uses 3 × 3 filters (4 in total) with 1 bias each, stride 1, and no padding or dilation. How many learned parameters does the layer have? |
| A | 76 ค่า | 76 parameters |
| B | 80 ค่า | 80 parameters |
| C | 148 ค่า | 148 parameters |
| D | 6,080 ค่า | 6,080 parameters |
| Why A | filter หนึ่งตัวครอบคลุมอินพุตทั้งสองช่อง จึงมี 3 × 3 × 2 = 18 น้ำหนักและ bias 1 ค่า รวม 4 × (18 + 1) = 76 ค่า | Each filter spans both input channels, giving 3 × 3 × 2 = 18 weights and one bias. All four filters have 4 × (18 + 1) = 76 parameters. |
| If B | 80 มาจากการนับ bias สองค่าต่อ filter ตามช่องสัญญาณเข้า โจทย์ให้ bias เพียง 1 ค่าต่อ filter | 80 counts two biases per filter, one for each input channel. The layer uses one bias per filter. |
| If C | 148 ใช้จำนวน filter 4 เป็นความลึกของแต่ละ filter ความลึกนี้ต้องเท่ากับจำนวนช่องสัญญาณเข้า คือ 2 | 148 uses the number of filters, 4, as the depth of each filter. Filter depth is the number of input channels, 2. |
| If D | 6,080 นับพารามิเตอร์ชุดใหม่ที่ทุกตำแหน่งใน feature map แต่ตำแหน่งต่าง ๆ ใช้น้ำหนักและ bias ของ filter ตัวเดิมร่วมกัน | 6,080 counts a fresh set of parameters at every feature-map position. The positions share the same filter weights and bias. |

### m1-q38 · Answer A · Revisit w12-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | feature map ช่องเดียวมีค่า [1, 5, 2, 7; 4, 0, 9, 3; 6, 1, 8, 4; 2, 3, 5, 6] ใช้ max pooling หน้าต่าง 2 × 2, stride 2 และ padding 0 เอาต์พุตมีขนาดเท่าใด (สูง × กว้าง × ช่องสัญญาณ) และช่องซ้ายบนมีค่าเท่าใด | A single-channel feature map is [1, 5, 2, 7; 4, 0, 9, 3; 6, 1, 8, 4; 2, 3, 5, 6]. Apply 2 × 2 max pooling with stride 2 and padding 0. What are the output shape (height × width × channels) and the top-left value? |
| A | 2 × 2 × 1, ค่าซ้ายบน 5 | 2 × 2 × 1, top-left value 5 |
| B | 2 × 2 × 1, ค่าซ้ายบน 9 | 2 × 2 × 1, top-left value 9 |
| C | 3 × 3 × 1, ค่าซ้ายบน 5 | 3 × 3 × 1, top-left value 5 |
| D | 4 × 4 × 1, ค่าซ้ายบน 1 | 4 × 4 × 1, top-left value 1 |
| Why A | stride 2 แบ่งแผนที่เป็น 2 หน้าต่างต่อแกน จึงได้ 2 × 2 × 1 หน้าต่างซ้ายบนคือ [1, 5; 4, 0] มีค่าสูงสุด 5 ขั้นตอนนี้ใช้กฎคงที่และไม่มีพารามิเตอร์ที่ต้องเรียนรู้ | Stride 2 fits two windows along each axis, giving 2 × 2 × 1. The top-left window is [1, 5; 4, 0], whose maximum is 5. This is a fixed rule with zero learned parameters. |
| If B | 9 อยู่ในหน้าต่างด้านขวาบน ต้องหาค่าสูงสุดแยกทีละหน้าต่าง | 9 belongs to the top-right window. Take the maximum separately within each window. |
| If C | 3 × 3 เป็นขนาดที่ได้จากการเลื่อนทีละ 1 โจทย์กำหนด stride 2 จึงมีสองตำแหน่งต่อแกน | A 3 × 3 grid uses stride 1. Stride 2 here gives two positions along each axis. |
| If D | การคงทั้ง 16 ช่องไว้เท่ากับส่งค่าเดิมผ่านต่อ โจทย์ต้องรวมแต่ละหน้าต่าง 2 × 2 ให้เหลือค่าสูงสุดหนึ่งค่า | Keeping all 16 cells just copies the input. Pool each 2 × 2 window to its single maximum. |

### m1-q39 · Answer B · Revisit w12-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพ 13 × 13 ผ่าน convolution 3 ชั้นต่อกัน ทุกชั้นใช้ filter 3 × 3, stride 1, padding 0 และไม่มี dilation เอาต์พุตหนึ่งตำแหน่งในชั้นที่ 3 มี receptive field บนภาพต้นฉบับขนาดเท่าใด | A 13 × 13 image passes through 3 convolution layers. Each uses a 3 × 3 filter, stride 1, padding 0, and no dilation. What is the receptive field on the original image for one spatial output in layer 3? |
| A | 5 × 5 พิกเซล | 5 × 5 pixels |
| B | 7 × 7 พิกเซล | 7 × 7 pixels |
| C | 9 × 9 พิกเซล | 9 × 9 pixels |
| D | 27 × 27 พิกเซล | 27 × 27 pixels |
| Why B | receptive field ต่อแกนเริ่มที่ 3 พิกเซลหลังชั้นแรก แต่ละชั้นถัดไปขยายช่วงเดิมอีก 3 − 1 = 2 พิกเซล เพราะตำแหน่งติดกันห่างเพียง 1 พิกเซล จึงได้ 3 + 2 + 2 = 7 ต่อแกน | The first layer covers 3 input pixels per axis. Each later layer adds 3 − 1 = 2 pixels because neighboring positions are one pixel apart. The span is 3 + 2 + 2 = 7 per axis. |
| If A | 5 × 5 คือ receptive field หลัง 2 ชั้น ให้ไล่ย้อนรวมทั้ง 3 ชั้น | 5 × 5 is the receptive field after two layers. Include all three layers in the trace. |
| If C | การบวกความกว้าง 3 ทีละชั้นนับช่วงซ้อนทับซ้ำ เมื่อ stride เป็น 1 แต่ละชั้นหลังชั้นแรกเพิ่ม 2 พิกเซลต่อแกน | Adding 3 per layer double-counts overlapping coverage. At stride 1, each layer after the first adds 2 pixels per axis. |
| If D | การคูณ 3 × 3 × 3 มองว่าหน้าต่างย่อยแยกกันทั้งหมด หน้าต่างของตำแหน่งข้างเคียงทับกัน จึงต้องนับช่วงที่ครอบคลุมจริง | Multiplying 3 × 3 × 3 treats the windows as disjoint. Neighboring windows overlap, so count the covered span. |

### m1-q40 · Answer B · Revisit w12-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | flatten แปลง feature map ขนาด 4 × 5 × 16 (สูง × กว้าง × ช่องสัญญาณ) เป็นเวกเตอร์เดียวที่ส่งเข้า dense layer ซึ่งมี output 6 นิวรอนและ bias นิวรอนละ 1 ค่า dense layer นี้มีพารามิเตอร์ที่เรียนรู้กี่ค่า | Flatten a 4 × 5 × 16 feature map (height × width × channels) into one vector and feed it to a dense layer with 6 output neurons and 1 bias per neuron. How many learned parameters does this dense layer have? |
| A | 1,920 ค่า | 1,920 parameters |
| B | 1,926 ค่า | 1,926 parameters |
| C | 2,040 ค่า | 2,040 parameters |
| D | 2,246 ค่า | 2,246 parameters |
| Why B | flatten ให้ 4 × 5 × 16 = 320 ค่า นิวรอนแต่ละตัวรับน้ำหนัก 320 ค่าและมี bias 1 ค่า จึงรวมเป็น 6 × (320 + 1) = 1,926 ค่า | Flattening yields 4 × 5 × 16 = 320 inputs. Each neuron has 320 input weights and one bias, giving 6 × (320 + 1) = 1,926 parameters. |
| If A | 1,920 คือ 320 × 6 น้ำหนัก ให้บวก bias ของ output 6 นิวรอนด้วย | 1,920 is the 320 × 6 weights. Add one bias for each of the 6 output neurons. |
| If C | 2,040 เพิ่ม bias ให้ทุกตำแหน่งบนแผนที่ในแต่ละนิวรอน จึงเกินไป dense layer มี bias หนึ่งค่าต่อ output นิวรอน | 2,040 adds a bias per spatial position for each neuron. The dense layer uses one bias per output neuron. |
| If D | 2,246 เพิ่ม bias ทั้ง 320 ค่าให้สมาชิกของเวกเตอร์ที่ flatten แล้วด้วย สมาชิกเหล่านี้เป็น input ของชั้น ให้เพิ่มเฉพาะ bias ของ output | 2,246 also adds 320 biases for the flattened entries. Those entries are inputs to the layer. Add only the output biases. |

### m1-q41 · Answer C · Revisit w12-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ระหว่างฝึก CNN ใช้ BatchNorm ที่เปิดให้เรียนรู้ scale γ และ shift β กับ feature map หลายช่อง BatchNorm ทำอะไรกับ activation | During CNN training, a BatchNorm layer with learnable scale γ and shift β receives multiple feature-map channels. What does it do to the activations? |
| A | รวมทุกช่องเพื่อหาค่าเฉลี่ยและความแปรปรวนชุดเดียว แล้วใช้ γ และ β | Pool all channels for one mean and variance, then apply γ and β. |
| B | ใช้สถิติของ batch แยกตามช่อง แล้วกำหนด γ = 1 และ β = 0 ตลอด | Use per-channel batch statistics, then keep γ = 1 and β = 0 fixed. |
| C | ใช้สถิติของ batch แยกตามช่อง แล้วใช้ γ และ β ที่เรียนรู้ | Use per-channel batch statistics, then apply the learned γ and β. |
| D | แปลงการแจกแจงแต่ละช่องให้เป็น Gaussian แล้วใช้ γ และ β | Convert each channel to a Gaussian distribution, then apply γ and β. |
| Why C | สำหรับแต่ละช่อง BatchNorm ลบค่าเฉลี่ยของ batch และหารด้วย √(ความแปรปรวน + ε) จากนั้นคูณด้วย γ และบวก β การปรับแบบนี้อาจคงรูปร่างการแจกแจง เช่น สองยอด ไว้ได้ | For each channel, BatchNorm subtracts its batch mean and divides by √(variance + ε). It then multiplies by γ and adds β. A distribution with two peaks can still have two peaks. |
| If A | ให้คำนวณค่าเฉลี่ยและความแปรปรวนของแต่ละช่องจากค่าของช่องนั้นใน batch | Compute each channel’s batch mean and variance from the values in that channel. |
| If B | การปรับเป็นมาตรฐานมาก่อน จากนั้น layer ที่เปิด affine parameters จะเรียนรู้ γ และ β | Standardization comes first. With affine parameters enabled, the layer learns γ and β. |
| If D | การลบค่าเฉลี่ยและหารด้วยสเกลเปลี่ยนตำแหน่งและการกระจายของค่า การแจกแจงที่มีสองยอดจึงอาจยังมีสองยอด | Centering and scaling change the location and spread of the values. A two-peaked distribution can retain both peaks. |

### m1-q42 · Answer D · Revisit w12-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | อินพุตขนาด 12 × 18 × 256 (สูง × กว้าง × ช่องสัญญาณ) ผ่าน convolution มาตรฐานที่มี filter 1 × 1 จำนวน 64 ตัว แต่ละตัวมี bias 1 ค่า ใช้ stride 1 และ padding 0 เอาต์พุตมีขนาดเท่าใดและมีพารามิเตอร์ที่เรียนรู้กี่ค่า | A 12 × 18 × 256 input (height × width × channels) goes through a standard convolution with 1 × 1 filters (64 in total), 1 bias each, stride 1, and padding 0. What are its output shape and number of learned parameters? |
| A | 12 × 18 × 64, 64 ค่า | 12 × 18 × 64, 64 parameters |
| B | 12 × 18 × 64, 320 ค่า | 12 × 18 × 64, 320 parameters |
| C | 6 × 9 × 64, 16,448 ค่า | 6 × 9 × 64, 16,448 parameters |
| D | 12 × 18 × 64, 16,448 ค่า | 12 × 18 × 64, 16,448 parameters |
| Why D | filter 1 × 1 อ่านทั้ง 256 ช่องที่พิกเซลเดียว แต่ละตัวจึงมี 256 น้ำหนักกับ bias 1 ค่า รวม 64 × (256 + 1) = 16,448 ค่า stride 1 วาง filter ได้ทุกพิกเซลและแต่ละ filter ให้หนึ่งช่อง เอาต์พุตจึงเป็น 12 × 18 × 64 | A 1 × 1 filter reads all 256 input channels at one pixel. Each has 256 weights and one bias, so there are 64 × (256 + 1) = 16,448 parameters. Stride 1 visits every pixel and each filter writes one channel, giving 12 × 18 × 64. |
| If A | 64 เท่ากับจำนวน filter ให้รวมหนึ่งน้ำหนักต่อช่อง input ทั้ง 256 ช่องและ bias สำหรับแต่ละ filter | 64 is the number of filters. Count a weight for each of the 256 input channels and a bias for every filter. |
| If B | 256 + 64 นับน้ำหนักเพียงชุดเดียวร่วมกันข้ามทุก filter ทั้ง 64 ตัว แต่ละ filter ต้องมีน้ำหนักของตนเอง 256 ค่า | 256 + 64 shares one weight vector across all 64 filters. Each filter has its own set of 256 weights. |
| If C | จำนวนพารามิเตอร์ถูกต้อง การลดสูงและกว้างครึ่งหนึ่งจะเกิดจากการเลื่อนแบบ stride 2 ในกรณีนี้ stride 1 จึงคงขนาดเชิงพื้นที่ไว้ | The parameter count is correct. Halving the grid here would require stride 2. Stride 1 preserves the spatial dimensions. |

### m1-q43 · Answer D · Revisit w12-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | residual block มี shortcut แบบ identity อินพุต x และผลจากทางหลัก F(x) มี shape เท่ากัน ที่จุดรวมสองทางใช้การคำนวณใด และ shortcut ช่วยการฝึกอย่างไร | A residual block has an identity shortcut. Its input x and transformed output F(x) have matching shapes. How do the paths join, and how does the shortcut help training? |
| A | ต่อ x กับ F(x) ตามช่องสัญญาณเพื่อเพิ่มความลึกของ feature map | Concatenate x and F(x) along channels to deepen the feature map. |
| B | เฉลี่ย x กับ F(x) เพื่อแบ่งน้ำหนักให้สองทางเท่ากัน | Average x and F(x) to weight the two paths equally. |
| C | คูณ x กับ F(x) ทีละตำแหน่งเพื่อให้ x ทำหน้าที่เป็น gate | Multiply x and F(x) elementwise so x acts as a gate. |
| D | บวก x กับ F(x) ทีละตำแหน่งเพื่อให้เกรเดียนต์ย้อนผ่าน shortcut ได้โดยตรง | Add x and F(x) elementwise so gradients can flow back along the shortcut. |
| Why D | เมื่อ shape ตรงกัน จุดรวมให้ F(x) + x ทาง identity นำ x ไปถึงจุดบวกโดยตรง ทำให้ F(x) เรียนรู้ส่วนปรับจาก x และเกรเดียนต์มีทางย้อนกลับเพิ่มอีกทาง | With matching shapes, the merge computes F(x) + x. The identity path carries x straight to the sum, letting F(x) learn a change from x and giving gradients a direct backward route. |
| If A | การต่อช่องสัญญาณวางผลสองทางไว้คนละช่อง residual block แบบนี้รวมสองค่าที่ตำแหน่งเดียวกันด้วยการบวก | Concatenation places the two paths in separate channels. This residual block adds values at matching positions. |
| If B | การเฉลี่ยเพิ่มการหารด้วย 2 ทาง identity ที่จุดรวมส่ง x เข้าผลบวกด้วยตัวคูณ 1 | An average introduces a division by 2. The identity shortcut contributes x to the sum with coefficient 1. |
| If C | การคูณจะให้ x ไปเปลี่ยนสเกลของ F(x) ทางลัดแบบ identity ส่ง x เข้าผลบวกโดยตรง | Multiplication would gate F(x) with x. The identity shortcut passes x directly into the sum. |

### m1-q44 · Answer A · Revisit w13-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | RNN แบบย่ออ่านค่าที่วัดจากสถานีหลังปรับสเกล [8, 2, 4] ตามลำดับเวลา เริ่มจาก h(0) = 0 แล้วอัปเดต h(t) = 0.5 × h(t−1) + x(t) ทุกขั้น ค่าสุดท้าย h(3) เท่ากับเท่าใด | A toy RNN reads scaled station measurements [8, 2, 4] in time order, starting at h(0) = 0. Each step uses h(t) = 0.5 × h(t−1) + x(t). What is the final state h(3)? |
| A | 7 | 7 |
| B | 9 | 9 |
| C | 10 | 10 |
| D | 14 | 14 |
| Why A | หลังอ่าน 8 ได้ h(1) = 8 หลังอ่าน 2 ได้ h(2) = 0.5 × 8 + 2 = 6 เมื่ออ่าน 4 จึงได้ h(3) = 0.5 × 6 + 4 = 7 | After reading 8, h(1) = 8. After reading 2, h(2) = 0.5 × 8 + 2 = 6. Reading 4 gives h(3) = 0.5 × 6 + 4 = 7. |
| If B | 9 มาจากการคูณสองค่าก่อนหน้าด้วย 0.5 เพียงครั้งเดียว ค่าแรกผ่านการลดทอนสองครั้งจึงมีตัวคูณ 0.5² | 9 discounts each earlier reading by 0.5 just once. The first reading passes through two later updates and gets a factor of 0.5². |
| If C | 10 เกิดจากการอ่านย้อนเป็น [4, 2, 8] ต้องอัปเดตตามลำดับ [8, 2, 4] | 10 comes from reading the sequence in reverse, [4, 2, 8]. Update in the stated time order [8, 2, 4]. |
| If D | 14 เป็นผลบวกข้อมูลทั้งสาม ซึ่งตรงกับกรณีตัวคูณสถานะเดิมเป็น 1 โจทย์ให้ใช้ 0.5 ทุกขั้น | 14 simply adds the three readings, as if the recurrent factor were 1. Use 0.5 at each step. |

### m1-q45 · Answer C · Revisit w13-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | RNN รับค่าออกซิเจนละลายน้ำชั่วโมงละหนึ่งค่าเป็นเวลา 6 ชั่วโมง งาน X ต้องประเมินสภาพน้ำโดยรวมตลอดช่วง งาน Y ต้องตัดสินว่าค่าที่อ่านได้ควรตรวจซ้ำหรือไม่ทันทีที่ได้รับข้อมูลของแต่ละชั่วโมง ควรวางเอาต์พุตของสองงานอย่างไร | An RNN reads one dissolved-oxygen measurement per hour for 6 hours. Task X assesses the water’s overall status across the window. Task Y decides whether each hourly reading needs rechecking as it arrives. How should the two tasks place their outputs? |
| A | X ให้หนึ่งป้ายหลังชั่วโมงที่ 1 Y ให้หกป้ายชั่วโมงละหนึ่ง | X emits one label after hour 1. Y emits six, one per hour. |
| B | X ให้หกป้ายชั่วโมงละหนึ่ง Y ให้หนึ่งป้ายหลังชั่วโมงสุดท้าย | X emits six labels, one per hour. Y emits one after the last hour. |
| C | X ให้หนึ่งป้ายหลังชั่วโมงสุดท้าย Y ให้หกป้ายชั่วโมงละหนึ่ง | X emits one label after the last hour. Y emits six, one per hour. |
| D | X ให้หนึ่งป้ายหลังชั่วโมงสุดท้าย Y ให้หนึ่งป้ายหลังชั่วโมงสุดท้าย | X emits one label after the last hour. Y emits one after the last hour. |
| Why C | X เป็น many-to-one ใช้สถานะหลังอ่านครบเพื่อให้ป้ายเดียว Y เป็น many-to-many แบบตรงเวลา ให้หนึ่งป้ายต่อหนึ่งชั่วโมงจนครบหกป้าย | X is many-to-one and uses the final state for one label. Y is time-aligned many-to-many, giving one label per hour for six labels. |
| If A | งาน X ต้องสรุปครบ 6 ชั่วโมง เอาต์พุตหลังชั่วโมงแรกยังอาศัยข้อมูลเพียงชั่วโมงเดียว | X summarizes all 6 hours. An output after hour 1 has seen only the first measurement. |
| If B | คู่นี้สลับตำแหน่งเอาต์พุตของสองงาน ให้ X สรุปทั้งช่วงและ Y ติดป้ายตามชั่วโมง | This swaps the output layouts. X summarizes the whole window and Y labels each hour. |
| If D | เอาต์พุตเดียวใช้กับงาน X ส่วนงาน Y ต้องส่งป้ายที่ตรงกับทุกชั่วโมง | A single output fits X. Y requires an aligned label at every hour. |

### m1-q46 · Answer A · Revisit w13-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในเส้นทาง backpropagation ของ RNN สมมุติให้ขนาดเกรเดียนต์เริ่มที่ 1 และแต่ละขั้นที่ย้อนกลับคูณด้วย 0.5 หลังย้อนกลับ 10 ขั้น ขนาดเกรเดียนต์เท่าใดและเกิดปรากฏการณ์ใด | Along one RNN backpropagation path, the gradient magnitude starts at 1 and is multiplied by 0.5 at each backward step. What is its magnitude after 10 steps, and what phenomenon does this illustrate? |
| A | 1/1,024, vanishing gradient | 1/1,024, vanishing gradient |
| B | 1/20, vanishing gradient | 1/20, vanishing gradient |
| C | 1/2, vanishing gradient | 1/2, vanishing gradient |
| D | 1,024, exploding gradient | 1,024, exploding gradient |
| Why A | ต้องคูณ 0.5 ซ้ำ 10 ครั้ง จึงได้ 1 × (1/2)¹⁰ = 1/1,024 สัญญาณที่ส่งไปถึงขั้นก่อนหน้าหดลงมาก เป็นตัวอย่างของ vanishing gradient | Multiply by 0.5 ten times: 1 × (1/2)¹⁰ = 1/1,024. The early step receives a much smaller signal, illustrating a vanishing gradient. |
| If B | 1/20 มาจากการหาร 0.5 ด้วยจำนวนขั้นเพียงครั้งเดียว ต้องคูณ 0.5 ต่อกันตามจำนวนขั้น | 1/20 divides 0.5 by the number of steps once. Multiply by 0.5 repeatedly, once for each step. |
| If C | 1/2 คือขนาดหลังย้อนขั้นแรก ให้คูณด้วย 0.5 อีก 9 ครั้ง | 1/2 is the magnitude after one backward step. Apply the factor nine more times. |
| If D | 1,024 จะเกิดถ้าคูณ 2 ทุกขั้น เกรเดียนต์ในโจทย์คูณ 0.5 จึงหดลงแทน | 1,024 would result from multiplying by 2 at each step. The given factor of 0.5 shrinks the gradient. |

### m1-q47 · Answer C · Revisit w13-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | LSTM แบบสเกลาร์มีสถานะเซลล์เดิม c(t−1) = 2, forget gate f = 0.25, input gate i = 0.50, candidate g = 0.50 และ output gate o = 0.40 จงหาคู่สถานะใหม่ [c(t), h(t)] เป็นทศนิยม 3 ตำแหน่ง ให้ใช้ tanh(0.25) ≈ 0.245 และ tanh(0.75) ≈ 0.635 | A scalar LSTM has previous cell state c(t−1) = 2, forget gate f = 0.25, input gate i = 0.50, candidate g = 0.50, and output gate o = 0.40. Find the new pair [c(t), h(t)] to 3 decimal places. Use tanh(0.25) ≈ 0.245 and tanh(0.75) ≈ 0.635. |
| A | [0.250, 0.098] | [0.250, 0.098] |
| B | [0.750, 0.159] | [0.750, 0.159] |
| C | [0.750, 0.254] | [0.750, 0.254] |
| D | [0.750, 0.300] | [0.750, 0.300] |
| Why C | c(t) = 0.25 × 2 + 0.50 × 0.50 = 0.750 แล้วส่งสถานะเซลล์ผ่าน tanh และคูณ output gate ได้ h(t) ≈ 0.40 × 0.635 = 0.254 | The new cell state is c(t) = 0.25 × 2 + 0.50 × 0.50 = 0.750. Apply tanh and then the output gate to get h(t) ≈ 0.40 × 0.635 = 0.254. |
| If A | ค่านี้นับเฉพาะ i × g ให้รวม f × c(t−1) = 0.50 ที่เก็บจากเซลล์เดิมด้วย | This retains only i × g. Include the old memory contribution f × c(t−1) = 0.50. |
| If B | c(t) ถูกต้อง แต่ 0.159 ใช้ forget gate 0.25 ไปคูณ tanh(c(t)) ขั้นส่งออกใช้ output gate 0.40 | The cell state is correct, but 0.159 uses forget gate 0.25 on tanh(c(t)). Use output gate 0.40 for the hidden state. |
| If D | 0.300 มาจาก 0.40 × 0.750 ให้ผ่าน tanh ก่อนคูณด้วย output gate | 0.300 comes from 0.40 × 0.750. Apply tanh before multiplying by the output gate. |

### m1-q48 · Answer B · Revisit w13-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | decoder สร้างลำดับป้ายเหตุการณ์จากบันทึกมิเตอร์ การทำนายผิดในขั้นหนึ่งอาจเปลี่ยนอินพุตของขั้นถัดไปตอนสร้างผลลัพธ์จริง การป้อนโทเคนกลับต่างกันอย่างไรระหว่างฝึกแบบ teacher forcing กับตอนสร้างผลลัพธ์แบบปกติ | A decoder generates event tags from a meter log. In ordinary generation, a wrong prediction can change the input to the next step. How does the token supplied to the decoder differ between teacher-forced training and ordinary generation? |
| A | ตอนฝึกใช้ป้ายจริงของขั้นปัจจุบัน ตอนสร้างใช้ป้ายที่โมเดลทำนายจากขั้นก่อนหน้า | Training uses the current true tag. Generation uses the previous predicted tag. |
| B | ตอนฝึกใช้ป้ายจริงจากขั้นก่อนหน้า ตอนสร้างใช้ป้ายที่โมเดลทำนายจากขั้นก่อนหน้า | Training uses the previous true tag. Generation uses the previous predicted tag. |
| C | ตอนฝึกใช้ป้ายที่โมเดลทำนายจากขั้นก่อนหน้า ตอนสร้างใช้ป้ายที่โมเดลทำนายจากขั้นก่อนหน้า | Training uses the previous predicted tag. Generation uses the previous predicted tag. |
| D | ตอนฝึกใช้ป้ายจริงจากขั้นก่อนหน้า ตอนสร้างใช้เฉพาะบริบทจาก encoder | Training uses the previous true tag. Generation uses only the encoder context. |
| Why B | teacher forcing ป้อนป้ายจริงของขั้นก่อนหน้าแทนผลทำนายของขั้นนั้น ตอนสร้างผลลัพธ์จะป้อนผลทำนายที่เพิ่งสร้างกลับเข้าไป ความผิดพลาดจึงอาจส่งต่อถึงขั้นถัดไป | Teacher forcing supplies the true tag from the previous step. Ordinary generation feeds back the tag just produced, so a prediction error can affect the following step. |
| If A | ป้ายจริงของขั้นปัจจุบันคือคำตอบที่ decoder กำลังเรียนรู้ที่จะทำนาย อินพุตที่ป้อนคือป้ายจริงของขั้นก่อนหน้า | The current true tag is the target the decoder is learning to predict. Supply the previous true tag as input. |
| If C | การป้อนผลทำนายกลับเองระหว่างฝึกทำให้ข้อผิดพลาดส่งผลต่ออินพุตถัดไปได้ teacher forcing ใช้ป้ายจริงจากขั้นก่อนหน้า | Feeding predictions back during training lets errors affect the next input. Teacher forcing supplies the previous true tag. |
| If D | บริบทจาก encoder เป็นข้อมูลจากต้นทาง decoder แบบสร้างทีละขั้นยังรับป้ายที่เพิ่งสร้างเป็นอินพุตขั้นถัดไป | Encoder context supplies source information. An autoregressive decoder also feeds the tag it just generated into the next step. |

### m1-q49 · Answer D · Revisit w13-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | scaled dot-product attention มี query [√2, √2], key ลำดับที่ 1 คือ [2, −2], key ลำดับที่ 2 คือ [ln 3, 0] และ value ตามลำดับ [2, 10] หาร dot product ด้วย √2 แล้วใช้ Softmax กับทั้งสอง key เอาต์พุตที่ได้จากการผสม value เท่ากับเท่าใด ใช้ e⁰ = 1 และ exp(ln 3) = 3 | Scaled dot-product attention uses query [√2, √2]. Key 1 is [2, −2], key 2 is [ln 3, 0], and their scalar values are [2, 10] in that order. Divide each dot product by √2 and apply Softmax across both keys. What is the mixed output? Use e⁰ = 1 and exp(ln 3) = 3. |
| A | 4 | 4 |
| B | 6 | 6 |
| C | 7.5 | 7.5 |
| D | 8 | 8 |
| Why D | dot product ได้ [0, √2 × ln 3] หลังหารด้วย √2 ได้ [0, ln 3] จึงมี Softmax weights [1/4, 3/4] เอาต์พุตคือ (1/4) × 2 + (3/4) × 10 = 8 | The dot products [0, √2 × ln 3] scale to [0, ln 3], giving Softmax weights [1/4, 3/4]. The output is (1/4) × 2 + (3/4) × 10 = 8. |
| If A | 4 สลับน้ำหนักของสอง value ให้จับน้ำหนัก 3/4 จาก key ที่สองคู่กับ value 10 | 4 swaps the two weights. Pair the second key’s weight, 3/4, with value 10. |
| If B | 6 ใช้น้ำหนักเท่ากันทั้งสอง value หลัง Softmax ต้องใช้น้ำหนัก 1/4 และ 3/4 | 6 averages the two values equally. Softmax gives weights of 1/4 and 3/4 here. |
| If C | 7.5 นับเฉพาะส่วนจาก value 10 ให้บวกส่วนจาก value 2 คือ (1/4) × 2 ด้วย | 7.5 includes only the contribution from value 10. Add (1/4) × 2 from the other value. |

### m1-q50 · Answer C · Revisit w13-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลลำดับค่าระดับน้ำใช้ multi-head attention เพื่อให้แต่ละ head มองหาความสัมพันธ์ได้ต่างกัน แต่ละ head สร้างผลลัพธ์อย่างไร และรวมผลจากทุก head อย่างไร | A water-level sequence model uses multi-head attention so different heads can look for different relationships. How are the head outputs produced and combined? |
| A | ทุก head ใช้ projection ของ Q, K และ V ชุดเดียวกัน แล้วเฉลี่ยผลลัพธ์ | All heads share their Q, K, and V projections. Average their outputs. |
| B | แต่ละ head ใช้ projection ของตน แล้วส่งต่อเฉพาะ head ที่ให้น้ำหนักสูงสุด | Each head has its own projections. Keep only the head with the largest attention weight. |
| C | แต่ละ head ใช้ projection ของตน นำผลลัพธ์มาต่อกันแล้วผ่าน output projection | Each head has its own projections. Concatenate their outputs and apply an output projection. |
| D | แบ่งลำดับเป็นช่วงเวลาที่แยกกันให้แต่ละ head แล้วนำผลจากแต่ละช่วงมาต่อกัน | Give each head a separate time segment. Concatenate the outputs from those segments. |
| Why C | แต่ละ head เรียนรู้การฉาย Q, K และ V ของตน จึงให้น้ำหนักตำแหน่งหรือความสัมพันธ์ต่างกันได้ จากนั้นนำผลลัพธ์ของทุก head มาต่อกันแล้วคูณด้วยเมทริกซ์ output projection ที่เรียนรู้ | Each head learns its own Q, K, and V projections and can emphasize different positions or relationships. The model concatenates the head outputs and applies a learned output projection. |
| If A | ความต่างระหว่าง head มาจาก projection ที่เรียนรู้แยกกัน ผลลัพธ์ถูกต่อกันก่อนผ่าน output projection | Separate learned projections let heads differ. Concatenate the outputs before the output projection. |
| If B | น้ำหนักใช้รวม value ภายใน head แต่ละตัว ขั้นรวม head ใช้เวกเตอร์ผลลัพธ์จากทุก head | Attention weights combine values within each head. The output stage uses the vectors from every head. |
| If D | สิ่งที่แยกกันคือ projection ที่เรียนรู้ในแต่ละ head แต่ละ head เข้าถึงตำแหน่งที่อนุญาตในลำดับได้ | Heads differ in their learned projections. Each head can attend to allowed positions in the sequence. |

## Source notes

| ID | Answer check | Sources |
| --- | --- | --- |
| m1-q01 | Flagged-column total = 6 + 9 = 15. Six flagged rechecks give 6/15 = 2/5 (C). | w08-c02, W8 T 13–35 and 249–280, audit W8 checkpoint (denominators), S counts. |
| m1-q02 | Per 100 samples, 20 Recheck flags plus 12 Routine flags give 32/100 (B). | w08-c03, W8 T 249–318, audit W8 coverage, S rates. |
| m1-q03 | Per 400 samples, 100 rechecks give 60 flags and 300 routine samples give 15. Posterior = 60/75 = 80% (D). | w08-c04, W8 T 249–337, audit W8 checkpoint (posterior versus likelihood), S rates. |
| m1-q04 | Multiplying feature likelihoods within a specified class uses conditional independence (C). | w08-c06, W8 T 529–590 and 654–692, audit W8 coverage, S features. |
| m1-q05 | Rescale scores to weights 4, 6, 10. The Recheck share is 4/20 = 0.20 (B). | w08-c07, W8 T 548–568 and 664–692, audit W8 checkpoint (normalization), S scores. |
| m1-q06 | Tally only matching tokens in training column order: valve → 2, seal → 0, drain → 1 (A). | w08-c09, W8 T 742–778 and 850–865, audit W8 coverage, S vocabulary and text. |
| m1-q07 | V = 0.050 and F = 0.015. Independently, V/F score ratio = (1/3) × 5 × 2 = 10/3, so V wins (A). The prompt supplies word likelihoods directly. | w08-c12 (text pipeline), w08-c06 (scoring rule), W8 T 573–590, 654–692 and 850–869, audit W8 coverage, S count-model example. |
| m1-q08 | 7 is at most 7, so follow Yes, then No because the label is illegible. This ends at the Resample leaf (B). | w09-c02, W9 T 10–96 and 1498–1507, audit W9 coverage, S tree and record. |
| m1-q09 | Uniform over 3 class outcomes, so H = log₂ 3 ≈ 1.585 bits (B). | w09-c13, W9 T 330–520, audit W9 checkpoint (counts to proportions), S counts. |
| m1-q10 | Exactly one quarter of the reports inherit 0.8113 bits of uncertainty and the rest inherit zero. 0.8113/4 ≈ 0.203 bits (A). | w09-c06, W9 T 656–670 and 718–799, audit W9 checkpoint (child-size weights), S split. |
| m1-q11 | Out of 18 reports, X leaves 18 × 0.50326 bits in total, while Y leaves 15 × 0.97095. Dividing by 18 and subtracting X's remainder from 1 yields 0.497 bits (A). | w09-c07, W9 T 624–722 and 815–860, audit W9 checkpoint (gain from weighted entropy), S splits. |
| m1-q12 | A uniform branch assignment has split information log₂(number of branches): 1 for Port and 3 for ID. With gains of 1, Port scores 1 and ID scores 1/3, so Port is preferred (D). | w09-c09, W9 T 1028–1105, audit W9 coverage, S splits. |
| m1-q13 | Independent check by probability of drawing different classes with replacement: 2 × (1 × 3 + 1 × 6 + 3 × 6)/10² = 54/100 (D). | w09-c14, W9 T 1298–1306 clarifies the square after the log wording at T 1111–1114, audit W9 checkpoint (Gini), S counts. |
| m1-q14 | Validation accuracy peaks at 84% at depth 3. Post-pruning removes branches after growth (C). | w09-c11, W9 T 1121–1229, especially 1199–1208, audit W9 coverage, S scores. |
| m1-q15 | A 7 takes the below-9 route. False seal status selects the Resample leaf (D). | w09-c12, W9 T 1328–1345 and 1498–1517, audit W9 coverage (Python tree demo), S fitted rule and inputs. |
| m1-q16 | With the site translated to the origin, squared radii are 16, 13, 17 for J, K, L. K is nearest (B). Manhattan distances 4, 5, 5 would incorrectly choose J. | w10-c02, W10 T 175–245, P 13–15, audit W10 coverage and checkpoint (squared Euclidean), S coordinates. |
| m1-q17 | Relative to (6, 4) the coordinate offsets sum to (−4 − 2 + 6, −3 + 4 − 1) = (0, 0), confirming the mean (C). | w10-c03, W10 T 246–275, P 13–16, audit W10 checkpoint (centroid update), S coordinates. |
| m1-q18 | Group subtotals are 2 × (1/2)² = 1/2 and 1 × (1/2)² = 1/4. Total 3/4 = 0.75 (B). | w10-c13, W10 T 175–325 and 553–554, P 13–19, audit W10 coverage and checkpoint (inertia), S assignments. |
| m1-q19 | Stability can occur at distinct local solutions. At fixed k, compare their final inertia and take the lowest observed value (D). | w10-c14, W10 T 298–311 and 540–587, P 13–19 (stopping and inertia), audit W10 checkpoint (different starts), S runs. |
| m1-q20 | Ordered cross distances are [5, 8, 10, 13]. The nearest and farthest pairs give 5 and 13, and the distances pair to 18 + 18, giving mean 9 (A). | w10-c06, W10 T 923–951, P 50–56 and 67, audit W10 checkpoint (cross-pair linkage), S coordinates. |
| m1-q21 | PC1 is a unit direction maximizing projected variance of centered, unlabeled data. Scores are the projected coordinates and PC2 is orthogonal to PC1 (C). | w10-c08, W10 T 1400–1448 and 1527–1547, P 88–97, audit W10 coverage (variance, scores and directions), S site scenario. |
| m1-q22 | Three components leave 12% + 7% + 4% = 23% unretained. Four leave only 7% + 4% = 11%, meeting the allowed loss of 20% (D). | w10-c10, W10 T 1538–1585, P 94–97, audit W10 checkpoint (variance ratios), S shares. |
| m1-q23 | t-SNE is intended for local comparisons. Original profiles can confirm a nearby pair (B), and map axes, island gaps and island areas lack direct measurement interpretations. | w10-c11, W10 T 1752–1836 and 2045–2102, P 124–129 and 145–150, audit W10 coverage, S map. |
| m1-q24 | Weighted terms are −6 and +2, and adding +1 leaves −3. Since the positive part of −3 is zero, the pair is [−3, 0] (D). | w11-c02, W11 T 219–228 and 235–253, P 22–28, audit W11 checkpoint (preactivation and ReLU), S neuron. |
| m1-q25 | The layer connections contribute 30 + 24 = 54 weights. The ten non-input neurons contribute ten biases. Total 64 (C). | w11-c03, W11 T 788–800, P 22–26, audit W11 coverage (one bias per output), S network. |
| m1-q26 | A threshold on an affine score has at most one cutoff. A hidden ReLU pair with opposing hinge directions can respond at the two ends of the input range (C). | w11-c04, W11 T 235–253, P 25–28, audit W11 coverage, S classification rule. |
| m1-q27 | Exponential ratios are 1:2:8. There are 11 shares and class C takes 8 of them (B). | w11-c05, W11 T 254–269, P 29–30, audit W11 coverage, S logits. |
| m1-q28 | The one-hot target [0, 1, 0] selects −ln(1/4) = ln 4 ≈ 1.386 (C). Greater true-class probability lowers the loss. | w11-c06, W11 T 294–336, P 32–33, audit W11 coverage correction (cross-entropy direction), S probabilities. |
| m1-q29 | Three of four records have error magnitude 1/2, so MSE = (3/4) × (1/2)² = 3/16 = 0.1875 (A). | w11-c07, W11 T 336–353, P 32–34, audit W11 coverage correction (SSE versus MSE), S readings. |
| m1-q30 | Expanding L = (3w − 5)² gives 9w² − 30w + 25, so the derivative at w = 1 is 18 − 30 = −12 (A). | w11-c08, W11 T 350–365 and 424–432, P 35 and 42–44, audit W11 coverage, S computation. |
| m1-q31 | P barely decreases, Q diverges, and R decreases rapidly. In this controlled example those patterns map to too small, too large and suitable (D). | w11-c09, W11 T 416–422 and 535–549, P 37–41 and 51–55, audit W11 coverage correction (training loss can rise), S traces. |
| m1-q32 | Three batches cover 24, leaving 2 for a fourth. Across all epochs there are 9 full batches plus 3 partial batches, so [4, 12] (A). | w11-c10, W11 T 521–534, P 51–53, audit W11 coverage (training), S batch sizes. |
| m1-q33 | L2 penalizes each weight’s square, λ × Σw². For positive λ this adds a gradient in the sign of w, so a descent step from the penalty shrinks the magnitude at a suitable rate (D). | w11-c11, W11 T 469–493, P 46–50, audit W11 coverage (regularization). |
| m1-q34 | Row product sums are 1, 6 and −5. Adding their total of 2 to the bias −2 gives 0 before activation (A). | w12-c02, W12 T 40–57, P 4–8, audit W12 coverage (convolution), S patch and filter. |
| m1-q35 | Enumerating legal right edges gives 4 through 22, hence 19 windows. Equivalently (23 − 5)/1 + 1 = 19 (B). | w12-c03, W12 T 40–57 and 75–90, P 5–6 and 14–20, audit W12 checkpoint (output size), S width. |
| m1-q36 | In the padded width of 14, starts at 0, 2, 4, 6, 8, 10 fit. The next start, 12, would require index 14 and crosses the boundary (C). | w12-c03, W12 T 75–110, P 14–20, audit W12 checkpoint (output size and padding), S width and settings. |
| m1-q37 | Four filters each use two 9-weight planes, so weights = 8 × 9 = 72. Four filter biases give 76 (A). | w12-c04, W12 T 112–129, P 21–23 and 75, audit W12 coverage and checkpoint (full channel depth and bias), S layer. |
| m1-q38 | Pooling the four nonoverlapping tiles gives one channel with entries [5, 9; 6, 8]. Shape 2 × 2 × 1 and top-left 5 (A). | w12-c05, W12 T 57–74, P 10–13, audit W12 coverage (pooling and shapes), S map. |
| m1-q39 | Along either axis a layer-3 output at index u depends on input indices u through u + 6: three window offsets of 0 through 2 add to offsets 0 through 6. The footprint is 7 × 7 (B). | w12-c06, W12 T 130–154, P 24 (global spans 3, 5, 7), audit W12 checkpoint (receptive field), S input size. |
| m1-q40 | Each of 16 channels contributes 20 input entries to each of 6 neurons. That gives 16 × 20 × 6 = 1,920 connections and 6 biases, so 1,926 (B). | w12-c07, W12 T 212–221 and 254–281, P 27 and 29, w11-c03 (dense bias count), audit W12 coverage, S map and head. |
| m1-q41 | Training BatchNorm uses channel-wise batch statistics plus a learned affine transform, leaving open the distribution's shape (C). | w12-c08, W12 T 182–198, P 25–26, audit W12 coverage correction (Gaussian wording). |
| m1-q42 | At each of the 12 × 18 locations the channel map has a 64 × 256 weight matrix and 64 biases shared across locations. This gives 16,384 + 64 = 16,448 parameters and output shape 12 × 18 × 64 (D). | w12-c09, W12 T 303–314, P 30, audit W12 coverage (filter depth), S layer and grid. |
| m1-q43 | The direct path contributes x to the elementwise sum. Its derivative contributes the identity, giving a shortcut for gradients. Matching shapes allow the sum (D). | w12-c11, W12 T 379–388, P 37 and 46, audit W12 coverage (residual architecture). |
| m1-q44 | Unroll the last state: 8 × (1/2)² + 2 × (1/2) + 4 = 2 + 1 + 4 = 7 (A). | w13-c02, W13 T 56–135, especially 85–96, P 4–6, audit W13 checkpoint (recurrence), S readings and coefficients. |
| m1-q45 | X needs one label once all inputs arrive. Y needs six labels aligned to the six input steps (C). | w13-c03, W13 T 136–207, P 7, audit W13 coverage, S tasks. |
| m1-q46 | Two blocks of five steps each multiply by 1/32, so the factor is 1/(32 × 32) = 1/1,024 (A). A per-step factor greater than 1 amplifies the signal. | w13-c04, W13 T 247–336, especially 301–324, P 10–12, audit W13 coverage (gradients), S path. |
| m1-q47 | One quarter of the old 2 is 1/2, and half of the candidate 1/2 is 1/4. The new state is 3/4. Exposing 40% of tanh(3/4) gives 0.254 (C). | w13-c06, W13 T 669–792, P 20–23, audit W13 coverage and checkpoint (bounded candidate and separate states), S states and gates. |
| m1-q48 | During teacher forcing, target t−1 supplies input at step t. During ordinary generation, the generated token at t−1 plays that role (B). | w13-c08, W13 T 890–932, P 29, audit W13 coverage (previous true target), S meter-log scenario. |
| m1-q49 | Scaling the query by 1/√2 gives [1, 1], so scores are 0 and ln 3. Exponential ratio 1:3 means the output is one share of 2 and three of 10: (2 + 30)/4 = 8 (D). | w13-c10, W13 T 1197–1333, P 36–43, audit W13 checkpoint (scaled scores and value mixture), S vectors and values. |
| m1-q50 | Each head uses its own learned projections. Different attention patterns can arise, and the joint outputs are concatenated and linearly projected (C). | w13-c12, W13 T 1334–1369, P 44–49, audit W13 coverage (attention), S water-level scenario. |
