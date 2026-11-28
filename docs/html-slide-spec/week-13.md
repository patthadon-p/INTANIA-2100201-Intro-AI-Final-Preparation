# Week 13 · Sequence models

[Deck guide](README.md) · [Week 13 knowledge pool](../../week-13-sequence-model/knowledge-pool.md) · [Lecture transcript](../../week-13-sequence-model/video_transcript.txt) · [Lecture PDF](../../week-13-sequence-model/lecture-slide.pdf) · [Final exam recap, §§8 and 13](../../2100201_Final_Exam_Knowledge_Base.md)

Evidence uses transcript lines (T), physical PDF pages (P), and sections of the secondary recap (K). S marks supplemental teaching examples, controls, or notation. The station readings, pump logs and numerical traces are synthetic.

## Title slide

**w13-title · A river gauge remembers the order**  
Show three hourly rain bars rising 1 → 2 → 3 mm next to bars falling 3 → 2 → 1 mm. Align both with a “next gauge reading” marker. Exact hook: “Both stations recorded 6 mm. Only one saw the heaviest rain in the last hour.” Goal: trace a recurrent state, follow a decoder input, and calculate how earlier readings contribute to one attention output. Offer **Outline**. **Start week** reveals a shared mean of 2 mm and leaves the two timelines visible. Evidence: T 6–55; P 2–3; K §8.1; S.

## Main content

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w13-c01 | Keep the time stamps on the measurements | Two plots show the title slide's 1,2,3 and 3,2,1 mm, with hourly labels and a mean line at 2 mm. | **Show only the mean** collapses both plots to the same point. **Restore time** separates rising from falling. A forecast can use the most recent observation and the earlier trend. | T 6–55; P 2–3; K §8.1; S |
| w13-c02 | Carry one state through the rain sequence | Three copies of one recurrent cell share the rule h←2h+x. Start h=0. Each station reading x enters from below. The next state exits right. | **Advance** through [1,2,3] to reveal states [1,4,11]. **Reverse and replay** yields [3,8,17]. The update rule stays fixed in this arithmetic toy. A learned RNN typically also uses a nonlinearity. **Reset** clears both traces. | T 56–135; P 4–6; K §8.1; S |
| w13-c03 | Place the output where the engineering decision occurs | Draw a pump run as four time steps with hidden-state arrows. Offer two briefs: “label the whole run” and “flag each interval.” | **Switch brief**. The first lights one final classification head (many-to-one). The second lights four aligned heads (many-to-many). Earlier observations can influence either kind of output. | T 136–207; P 7; K §8.1; S |
| w13-c04 | Trace the training signal back four steps | Start a unit gradient at the final output of an unrolled chain. Four backward arrows carry the same selectable multiplier, initially 1. | **Set factor 0.5, 1 or 1.5**, then **Step back**. At four steps the magnitudes are 0.0625, 1 and 5.0625 respectively. Small repeated factors weaken the signal that trains early steps. Large factors amplify it. **Reset** selects 1. | T 247–336; P 10–12; K §8.2; S |
| w13-c05 | An LSTM can keep a memory and control its use | Show two labeled tracks: cell state c (stored memory) and hidden state h (exposed signal). At each step, the forget gate scales old c, the input gate scales a new candidate and the output gate controls exposure. | **Trace a past storm** along the cell track. Set the conceptual keep preset f=1, i=0: stored c passes through unchanged. Close the output gate: h becomes 0 and c still travels forward. A forget gate near 1 can also preserve gradient along this route. | T 450–519, 558–610, 787–816; P 13–16, 19–24; K §8.3; S |
| w13-c06 | Keep, add, then expose | Scalar cell panel starts at old c=4, forget gate f=0.5, input gate i=0.8, tanh candidate g=0.5. Output gate o starts at the idealized endpoint 1. | **Keep** gives 0.5×4=2. **Add** gives c=2+0.8×0.5=2.4. **Expose** gives h=o×tanh(2.4)≈0.984. Toggle o to 0: h=0 while c=2.4. **Reset** returns to old c. The candidate is bounded by tanh and the cell accumulates additions. | T 669–792; P 20–23; K §8.3; S |
| w13-c07 | Encode a pump log, then decode its labels | Three recurrent encoder steps read [rain begins, level rises, pump starts]. The final state connects to a decoder with a start marker and empty output slots. | **Read events** in order, then **Decode** the toy sequence “Rain” → “Pumping” → END. Stop at END. Three input events have become two label tokens. The recurrent encoder's final state carries their context. | T 820–890; P 25–28; K §8.4; S |
| w13-c08 | Teacher forcing changes the next decoder input | Two lanes share a start marker and the same first prediction, “Dry.” Place the true first target “Rain” on a separate reference strip. Keep the step-two input hidden. | **Select training** and advance: teacher forcing feeds “Rain” at step two. **Select generation** and advance: feedback carries the generated “Dry.” An earlier error can now affect later predictions. **Reset** returns both lanes to the start marker. | T 890–932; P 29; K §8.4; S |
| w13-c09 | A Transformer decoder has two sources of context | Label two strips “source gauge readings” and “shifted target labels.” Show encoder self-attention → feed-forward on the first. Show masked self-attention → cross-attention → feed-forward on the second. | **Trace decoder self-attention**: Q (query), K (keys) and V (values) come from decoder representations. **Trace cross-attention**: Q comes from the decoder, K and V from the sequence of encoder outputs. One decoder step can consult several source times directly. | T 1038–1155, 1377–1393; P 31–35, 50–51; K §§8.5–8.7; S |
| w13-c10 | Match keys, then mix their values | Pin query [1,0] above two source cards. Rain key [2,0] carries value 6, routine key [0,2] carries value 2. Hide the weights and output at first. | **Compare scores**: dot products [2,0] divided by √2 give [1.414,0]. Row Softmax gives [0.804,0.196]. **Mix** gives 0.804×6+0.196×2≈5.22. **Swap values** gives ≈2.78 with the same weights. **Reset** restores the cards. | T 1197–1333; P 36–43; K §8.6; S |
| w13-c11 | Position tells when, a causal mask limits access | Show the decoder input row [START, Rain, Pumping], each with a position tag 1–3. A separate 3×3 grid labels rows as queries, columns as keys. Begin at row 2. | **Show positions** keeps slot identities visible. **Apply causal mask** crosses out column 3 for row 2 before Softmax. With equal allowed scores the row becomes [0.5,0.5,0]. Select row 1 for [1,0,0]. A position tag supplies order and the mask prevents future-target leakage. **Reset** selects row 2. | T 1013–1037, 1093–1121; P 30–34; K §§8.5, 8.7; S |
| w13-c12 | Different heads can attend to different times | Label source slots “earlier storm,” “middle reading,” “latest reading.” Show one decoder query and two tabs with fixed toy attention rows. | **Switch heads.** Head A weights [0.75,0.15,0.10] and favors the storm. Head B weights [0.10,0.20,0.70] and favors the latest reading. **Combine** joins the heads’ output vectors and applies a learned projection. Each head learns its own projections. These labels describe this example. | T 1334–1369; P 44–49; K §8.7; S |

## Conclusion slide

**w13-summary · Follow the information to the next label**  
One graphic splits the same monitoring timeline into two model routes. The recurrent route passes a state from hour to hour and insets an LSTM cell with separate arrows for c and h. The Transformer route draws one decoder Q pointing to several encoder K,V pairs. Both end at a “next label” box whose feedback arrow carries the previous true target during teacher-forced training or the previous generated token during generation. Exact takeaway: “Trace what is stored, which positions a prediction can read, and which token enters the next step.” Evidence: T 56–135, 669–792, 890–932, 1377–1393; P 4–7, 20–23, 29, 50–51; K §§8.1, 8.3–8.7; S.

**Start check** opens the first exercise. **Review slides** opens the week outline.

## Conceptual exercises

### w13-q01 · Answer C · Revisit w13-c02

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | เมื่อข้อมูลชุดเดิมเข้ามาในลำดับกลับกัน ทำไมโมเดลแบบวงกลับจึงอาจได้สถานะสุดท้ายต่างกันแม้ใช้ค่าน้ำหนักชุดเดิม? | The same readings arrive in reverse order. Why can a recurrent model end in a different state even when it reuses its weights? |
| A | ทุกขั้นเริ่มที่ศูนย์และใช้เฉพาะค่าที่อ่านได้ในขั้นนั้น | Each step restarts at zero and uses only the current reading |
| B | การกลับลำดับทำให้ค่าน้ำหนักเปลี่ยน แม้จะใช้กฎเดิม | Reversing the readings changes the weights despite using the same rule |
| C | แต่ละขั้นใช้ค่าปัจจุบันร่วมกับสถานะที่ได้จากขั้นก่อนหน้า | Each step uses the current reading and the state from the previous step |
| D | สถานะขึ้นกับผลรวมของค่าที่อ่านได้เพียงอย่างเดียว | The state depends only on the sum of the readings |
| Why C | แต่ละขั้นใช้ทั้งค่าที่อ่านได้ตอนนั้นและสถานะที่สะสมจากขั้นก่อนหน้า เมื่อเริ่มที่ศูนย์และใช้ h←2h+x ลำดับ [1,2,3] จบที่ 11 ส่วน [3,2,1] จบที่ 17 | Each step uses the current reading and the state left by the preceding steps. With h←2h+x from zero, [1,2,3] ends at 11 and [3,2,1] ends at 17. |
| If A | เริ่มที่ศูนย์แค่ก่อนอ่านค่าแรก จากนั้นส่งต่อ h ของขั้นก่อนหน้า | Start at zero before the first reading. Each later step receives the previous h. |
| If B | ตัวคูณของ h ยังเป็น 2 ทุกขั้น สิ่งที่เปลี่ยนคือลำดับของ x | The multiplier on h remains 2 at every step. The order of x changes. |
| If D | ผลรวมเป็น 6 ทั้งคู่ แต่ค่าที่เข้าก่อนถูกส่งผ่านการอัปเดตหลายครั้งกว่า | Both sums are 6, but earlier readings pass through more updates. |

### w13-q02 · Answer A · Revisit w13-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ถ้าเกรเดียนต์ลดลงครึ่งหนึ่งทุกครั้งที่ย้อนกลับหนึ่งขั้น ทำไม RNN พื้นฐานจึงอาจเรียนรู้ผลของพายุเมื่อหลายชั่วโมงก่อนได้ยาก? | Why can a basic RNN struggle to learn the effect of a storm many hours earlier if each backward step halves the gradient? |
| A | การคูณ 0.5 ซ้ำทำให้เกรเดียนต์ที่ถึงขั้นต้น ๆ เล็กลง | Repeated multiplication by 0.5 shrinks the gradient reaching earlier steps |
| B | การลดครึ่งหนึ่งทำให้เกรเดียนต์ทุกขั้นมีขนาดเท่ากัน | Halving the gradient makes its magnitude equal at every step |
| C | การย้อนขั้นเพิ่ม 0.5 เข้าไปในเกรเดียนต์แต่ละครั้ง | Each backward step adds 0.5 to the gradient |
| D | การลดครึ่งหนึ่งทำให้เกรเดียนต์ของขั้นต้น ๆ ใหญ่ขึ้น | Halving makes the gradient larger at earlier steps |
| Why A | การคูณซ้ำทำให้เกรเดียนต์ที่ไปถึงขั้นต้น ๆ เล็กลง หากเริ่มที่ 1 เมื่อย้อนสี่ขั้นจะเหลือ 1/16 สัญญาณที่ใช้เรียนรู้ผลของข้อมูลช่วงต้นผ่านเส้นทางนี้จึงอ่อนลง | Repeated multiplication shrinks the gradient reaching the early steps. Starting at 1, four steps leave 1/16, so early observations supply a weak training signal along this path. |
| If B | จาก 1 ย้อนสองขั้นได้ 0.5 แล้วเป็น 0.25 ขนาดจึงเปลี่ยนทุกขั้น | From 1, two backward steps give 0.5 and then 0.25, so the magnitude changes each time. |
| If C | การลดครึ่งหนึ่งคือการคูณด้วย 0.5 ในแต่ละขั้น | Halving means multiplying by 0.5 at each step. |
| If D | ตัวคูณ 0.5 ทำให้ขนาดลดลงทุกครั้ง หลังสี่ขั้นจะเหลือ 0.0625 | A factor of 0.5 reduces the magnitude at every step. Four steps leave 0.0625. |

### w13-q03 · Answer D · Revisit w13-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | หลังอัปเดต LSTM เก็บสถานะเซลล์ c=2.4 ถ้าปิดประตูเอาต์พุต ค่าที่ส่งออกเป็นสถานะซ่อนและค่าที่เก็บในเซลล์จะเป็นอย่างไร? | An LSTM stores c=2.4 after an update. If its output gate closes, what happens to the current hidden output and stored memory? |
| A | h เท่ากับ 0 และ c เท่ากับ 0 | h is 0 and c is 0 |
| B | h เท่ากับ tanh(2.4) และ c เท่ากับ 0 | h is tanh(2.4) and c is 0 |
| C | h เท่ากับ 2.4 และ c ยังเท่ากับ 2.4 | h is 2.4 and c stays at 2.4 |
| D | h เท่ากับ 0 และ c ยังเท่ากับ 2.4 | h is 0 and c stays at 2.4 |
| Why D | เมื่อถือว่าประตูมีค่าเป็น 0 จะได้ h=0×tanh(2.4)=0 ประตูนี้ควบคุมการส่งค่าออก ส่วนเซลล์ยังเก็บค่า 2.4 ไว้สำหรับการอัปเดตครั้งถัดไป | At the idealized gate value 0, h=0×tanh(2.4)=0. The output gate controls exposure. The cell still holds 2.4 for the next update. |
| If A | output gate คูณเฉพาะค่าที่ใช้คำนวณ h ส่วน c ถูกอัปเดตแล้ว | The output gate multiplies the term used for h. The cell state c has already been updated. |
| If B | เมื่อตั้ง o เป็น 0 จะได้ h = 0 × tanh(2.4) ส่วน c ยังคงเดิม | At o = 0, h = 0 × tanh(2.4), and c is unchanged. |
| If C | h ใช้ค่า tanh(c) คูณกับ o เมื่อ o เป็น 0 จึงได้ h เป็น 0 | The hidden output uses tanh(c) multiplied by o. With o at 0, h is 0. |

### w13-q04 · Answer B · Revisit w13-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวถอดรหัสทำนายป้ายแรกเป็น “Dry” แต่ป้ายจริงคือ “Rain” ขั้นที่สองจะรับป้ายใดเมื่อฝึกแบบ teacher forcing และเมื่อสร้างผลลัพธ์จริง? | The decoder predicted “Dry,” but the first true label is “Rain.” Which label does step two consume in teacher-forced training and in generation? |
| A | ตอนฝึกใช้ Dry ตอนสร้างใช้ Rain | Train with Dry. Generate with Rain. |
| B | ตอนฝึกใช้ Rain ตอนสร้างใช้ Dry | Train with Rain. Generate with Dry. |
| C | ทั้งสองกรณีใช้คำว่า Rain | Use Rain in both modes. |
| D | ทั้งสองกรณีใช้คำว่า Dry | Use Dry in both modes. |
| Why B | ตอนฝึกจะป้อนป้ายจริงของขั้นก่อนหน้าคือ “Rain” ตอนสร้างผลลัพธ์จะป้อนโทเคนที่โมเดลเพิ่งสร้างคือ “Dry” ความผิดพลาดครั้งแรกจึงอาจส่งผลต่อการทำนายครั้งถัดไป | Training feeds the previous true target “Rain.” Generation feeds the previous generated token “Dry,” so the first error can influence the next prediction. |
| If A | ลำดับสลับกัน ตอนฝึกแบบ teacher forcing ใช้ป้ายจริง Rain | The order is reversed. Teacher forcing uses the true label Rain. |
| If C | ตอนสร้างผลลัพธ์จะใช้คำที่เพิ่งทำนายคือ Dry | In generation, the next step uses the just-predicted token Dry. |
| If D | ตอนฝึกแบบ teacher forcing ใช้ Rain ซึ่งเป็นป้ายจริงของขั้นก่อนหน้า | In teacher-forced training, the next input is Rain, the previous true label. |

### w13-q05 · Answer C · Revisit w13-c09

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ระหว่างถอดรหัสป้ายสถานะปั๊ม query, key และ value ที่ใช้ใน cross-attention มาจากส่วนใด? | While decoding a pump label, where do the query, keys and values for cross-attention come from? |
| A | Q, K และ V มาจากตัวถอดรหัสทั้งหมด | Q, K, and V all come from the decoder |
| B | Q มาจากตัวเข้ารหัส ส่วน K และ V มาจากตัวถอดรหัส | Q comes from the encoder, and K and V come from the decoder |
| C | Q มาจากตัวถอดรหัส ส่วน K และ V มาจากตำแหน่งต่าง ๆ ของเอาต์พุตตัวเข้ารหัส | Q comes from the decoder, and K and V come from encoder output positions |
| D | Q, K และ V มาจากสถานะสุดท้ายของตัวเข้ารหัสทั้งหมด | Q, K, and V all come from the encoder’s final state |
| Why C | Q มาจากตัวแทนข้อมูลของตัวถอดรหัสที่ตำแหน่งปัจจุบัน ส่วนเอาต์พุตของตัวเข้ารหัสแต่ละตำแหน่งให้ K และ V ตัวถอดรหัสจึงเลือกให้น้ำหนักและผสมข้อมูลจากหลายตำแหน่งของลำดับต้นทางได้ | The current decoder representation supplies Q. Each encoder output supplies a K and V for its source position. The decoder can select and mix information across source readings. |
| If A | ตัวแทนฝั่งตัวถอดรหัสให้ Q, K และ V ใน decoder self-attention | Decoder self-attention takes all three from decoder representations. |
| If B | ตัวถอดรหัสส่ง Q ไปเปรียบเทียบกับ K จากตัวเข้ารหัส แล้วผสม V จากตัวเข้ารหัส | The decoder supplies Q, compares it with encoder keys, and mixes encoder values. |
| If D | cross-attention ใช้ Q ของตัวถอดรหัสกับ K และ V จากหลายตำแหน่งของตัวเข้ารหัส | Cross-attention uses a decoder query and key–value pairs from multiple encoder positions. |

### w13-q06 · Answer A · Revisit w13-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | หากน้ำหนัก attention เป็น 0.75 และ 0.25 สำหรับค่า 6 และ 2 ตามลำดับ แล้วสลับเฉพาะค่าทั้งสอง ผลจะเปลี่ยนอย่างไร เพราะอะไร? | With attention weights 0.75 and 0.25 on values 6 and 2, what changes if only the values swap? Why? |
| A | ผลผสมเปลี่ยนจาก 5 เป็น 3 แต่น้ำหนักคงเดิม | The mix goes from 5 to 3, while the weights stay the same |
| B | ผลผสมคงเป็น 5 แต่น้ำหนักสลับตำแหน่งตาม value | The mix stays at 5 because the weights swap with the values |
| C | ผลผสมเปลี่ยนจาก 5 เป็น 4 เพราะทั้งสอง value มีน้ำหนักเท่ากัน | The mix goes from 5 to 4 because the two values get equal weight |
| D | ผลผสมเปลี่ยนจาก 5 เป็น 3 เพราะคะแนนจาก Q และ K เปลี่ยน | The mix goes from 5 to 3 because the Q–K scores change |
| Why A | ผลรวมถ่วงน้ำหนักเปลี่ยนจาก 0.75×6+0.25×2=5 เป็น 0.75×2+0.25×6=3 เนื่องจาก query และ key คงเดิม คะแนนความสอดคล้องและน้ำหนักจึงคงเดิม | The mix changes from 0.75×6+0.25×2=5 to 0.75×2+0.25×6=3. The query and keys are fixed, so the matching scores and weights stay the same. |
| If B | น้ำหนักผูกกับคะแนนจาก Q และ K เมื่อสลับแค่ V น้ำหนักยังอยู่ตำแหน่งเดิม | The weights follow the Q–K scores. Swapping V alone leaves each weight in place. |
| If C | น้ำหนักยังเป็น 0.75 กับ 0.25 จึงได้ 0.75×2 + 0.25×6 = 3 | The weights are still 0.75 and 0.25, so the result is 0.75×2 + 0.25×6 = 3. |
| If D | Q และ K คงเดิม คะแนนจึงคงเดิม ผลต่างเกิดจากการจับคู่น้ำหนักเดิมกับ V ที่สลับกัน | Q and K stay fixed, so the scores stay fixed. The difference comes from mixing swapped values. |

### w13-q07 · Answer D · Revisit w13-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ตัวถอดรหัสมีข้อมูลตำแหน่งอยู่แล้ว ทำไมยังต้องใช้ causal mask เมื่อฝึกด้วยลำดับเป้าหมายที่มีข้อมูลครบทุกตำแหน่ง? | A decoder already has position tags. Why does it still need a causal mask when training on a complete target sequence? |
| A | causal mask ใช้ใส่เลขตำแหน่งหลังคำนวณ Softmax | The causal mask adds position numbers after Softmax |
| B | ข้อมูลตำแหน่งทำให้น้ำหนักของตำแหน่งอนาคตเป็นศูนย์อยู่แล้ว | Position information already makes future positions get zero weight |
| C | causal mask ตัดตำแหน่งก่อนหน้าเพื่อให้โมเดลอ่านเฉพาะอนาคต | The causal mask blocks earlier positions so the model reads only future ones |
| D | causal mask ตัดตำแหน่งอนาคตก่อน Softmax ขณะที่ข้อมูลตำแหน่งบอกลำดับ | The causal mask excludes future positions before Softmax, while position information gives the order |
| Why D | ข้อมูลตำแหน่งบอกว่าแต่ละโทเคนอยู่ที่ใด ส่วน mask ตัดตำแหน่งในอนาคตออกจากการคำนวณ Softmax ของแต่ละ query จึงทำนายโดยอาศัยเฉพาะส่วนต้นที่อนุญาตของลำดับเป้าหมายที่เลื่อนสำหรับเป็นอินพุตแล้ว | Tags tell the model where each token sits. The mask excludes future positions from each query’s Softmax, so a prediction can use only the allowed prefix of shifted target inputs. |
| If A | ข้อมูลตำแหน่งระบุลำดับ ส่วน mask กำหนดว่า Softmax ใช้ตำแหน่งใดได้ | Position information gives the order. The mask determines which positions enter Softmax. |
| If B | การรู้เลขตำแหน่งอย่างเดียวไม่ได้ห้าม query อ่านอนาคต ต้องกำหนด mask แยก | Knowing a position number does not block a query from reading the future. The mask supplies that restriction. |
| If C | mask เปิดให้แต่ละ query อ่านตำแหน่งของตนเองและตำแหน่งก่อนหน้า | The mask allows a query to read its own position and earlier positions. |

## Terms · คำศัพท์

The Thai wording is used in this deck. Source references for the concepts appear in the lesson storyboard.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| recurrent state | — | สถานะที่ส่งต่อ | ค่าที่สะสมข้อมูลจากขั้นก่อนหน้าและใช้คำนวณขั้นถัดไป | w13-c02 |
| unrolling | — | การคลี่ตามเวลา | แสดงการคำนวณของเซลล์เดียวกันแยกตามแต่ละขั้น โดยใช้พารามิเตอร์ร่วมกัน | w13-c02 |
| vanishing gradient | — | เกรเดียนต์หดเล็กลง | สัญญาณการเรียนรู้ลดลงมากเมื่อส่งย้อนหลายขั้น | w13-c04 |
| exploding gradient | — | เกรเดียนต์โตเกินไป | สัญญาณการเรียนรู้ขยายมากเมื่อส่งย้อนหลายขั้น | w13-c04 |
| cell state | — | สถานะเซลล์ | หน่วยความจำ c ที่ LSTM ส่งต่อไปยังขั้นถัดไป | w13-c05 |
| hidden state | — | สถานะซ่อน | สัญญาณ h ที่เซลล์ส่งออก ใน LSTM คำนวณจาก c และ output gate | w13-c05 |
| forget gate | — | ประตูลืม | กำหนดว่าจะเก็บสถานะเซลล์เดิมไว้มากเท่าใด | w13-c05 |
| input gate | — | ประตูอินพุต | กำหนดว่าจะเพิ่มค่าที่เสนอใหม่เข้าไปในเซลล์มากเท่าใด | w13-c05 |
| output gate | — | ประตูเอาต์พุต | กำหนดว่าจะส่งสัญญาณจากเนื้อหาเซลล์ออกเป็น h มากเท่าใด | w13-c05 |
| encoder | — | ตัวเข้ารหัส | แปลงลำดับข้อมูลเข้าเป็นตัวแทนที่ตัวถอดรหัสใช้ | w13-c07 |
| decoder | — | ตัวถอดรหัส | ใช้ตัวแทนข้อมูลและโทเคนก่อนหน้าเพื่อสร้างลำดับผลลัพธ์ | w13-c07 |
| teacher forcing | — | teacher forcing | ตอนฝึก ป้อนโทเคนเป้าหมายจริงของขั้นก่อนหน้าเป็นอินพุตขั้นถัดไป | w13-c08 |
| query | — | คิวรี | เวกเตอร์ Q ที่ใช้ระบุว่าตำแหน่งหนึ่งกำลังค้นหาข้อมูลแบบใด | w13-c09 |
| key | — | คีย์ | เวกเตอร์ K ที่นำไปเทียบกับ query เพื่อคำนวณคะแนน | w13-c09 |
| value | — | ค่า | ข้อมูล V ที่นำมารวมโดยใช้น้ำหนักจาก attention | w13-c09 |
| self-attention | — | self-attention | Q, K, V มาจากลำดับตัวแทนข้อมูลชุดเดียวกัน | w13-c09 |
| cross-attention | — | cross-attention | ตัวถอดรหัสให้ Q และตำแหน่งฝั่งตัวเข้ารหัสให้ K กับ V | w13-c09 |
| positional information | — | ข้อมูลตำแหน่ง | บอกลำดับหรือตำแหน่งของโทเคนในลำดับข้อมูล | w13-c11 |
| causal mask | — | causal mask | กันตำแหน่งอนาคตออกก่อนคำนวณ Softmax ของ query แต่ละตำแหน่ง | w13-c11 |
| attention head | — | หัว attention | ชุดการฉายและคำนวณ attention หนึ่งชุดที่สร้างผลลัพธ์ของตัวเอง | w13-c12 |

## Source decisions

The recurrent encoder on P 26–28 supplies a final context vector. For Transformer cross-attention, T 1377–1393 and physical P 50 show the decoder consulting keys and values from encoder positions. The bounded candidate 0.5 on slide w13-c06 follows the corrected pool example and the tanh branch on P 21. The exact scalar arithmetic, gate endpoints, rain traces and attention distributions illustrate the mechanism. The head count and embedding widths in the PDF are examples. The pool's optional Python trace becomes a replayable hand trace here. T 624–630 in **Week 12** concerns that lecturer’s own NN/CNN portion. The student-reported format (four-choice, mostly Thai, no coding) applies to the whole final. The local Week 13 material says nothing more about its questions (K §§8, 13).
