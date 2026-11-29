# Week 11 · Dense neural networks for air-quality readings

[Deck index](./README.md) · [Knowledge pool and worked cases](../../week-11-neural-networks/knowledge-pool.md) · [Lecture transcript](../../week-11-neural-networks/video_transcript.txt) · [Lecture PDF](../../week-11-neural-networks/lecture-slide.pdf) · [Friend’s recap, §§6 and 13](../../2100201_Final_Exam_Knowledge_Base.md)

**Opening · `w11-title`**  
**“Follow one air-quality reading through a network.”** Show wind, humidity and satellite tiles feeding two unlit neurons, then a predicted particulate reading beside a station measurement. Caption: “The prediction comes first. The station reading shows how much it missed.” The three inputs and weights used below are scaled, invented examples. T 167–193, 595–649; P 19–26, 32–34, 64; K §§6.1, 6.6; S.

## Main storyboard

Evidence uses T for transcript lines, P for one-based physical PDF pages, K for the secondary recap, and S for invented data, fixed interactions or explanatory notation. Reset restores the displayed starting values. Give every plot control labelled keyboard stops.

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w11-c01 | Learn a pattern that survives new readings | Place eight toy days on wind and humidity axes. Use shapes for two air-quality bands. Show a straight boundary and a tightly winding one that wraps around a single unusual training point. | Toggle **New days**. Outline nearby held-out days on each side of that bend. Reveal how following a single unusual day can hurt predictions on new days. Hidden layers can learn combinations of inputs. | T 73–94, 118–161, 181–198; P 6–21; K §6.1; S |
| w11-c02 | Multiply, add the bias, then activate | Follow the pool’s scaled input x = [2,1,3]. Label neuron 1 weights [1,−1,1] and bias +1. Neuron 2 uses [−1,2,0] and bias −2. | Select each edge to accumulate products. Show z₁ = 2−1+3+1 = 5 and z₂ = −2+2+0−2 = −2. Apply ReLU, which keeps positive values and maps negatives to zero. Outputs [5,0]. The detail view marks z = −2 on ReLU (0), sigmoid (≈0.119) and tanh (≈−0.964). | T 167–193, 201–237, 244–253; P 19–28; K §§6.1–6.2; S |
| w11-c03 | Count one bias per output neuron | Reuse the labelled 3→2 layer. Display one sample and six edge tokens plus two bias tokens. The output has two entries. | Change batch size from 1 to 4 samples. Four columns produce a 2×4 output while the same eight parameters serve every sample. Expand the PDF convention: X is 3×4, W is 3×2, Z = WᵀX + b with b repeated across columns. | T 201–236, 783–807; P 22–26; K §6.1; S |
| w11-c04 | A hidden activation can bend a boundary | Draw four corners of the unit square. Opposite corners (1,0) and (0,1) share one band. A straight line leaves at least one point on the wrong side. | Toggle **Affine only / Hidden ReLU**. For the latter show h₁ = ReLU(x₁−x₂), h₂ = ReLU(x₂−x₁). Shade h₁+h₂ > 0.5 in two corners. Without activations the stacked weighted sums reduce to one affine map. | T 235–253; P 14–20, 25–28; K §§6.1–6.2; S |
| w11-c05 | Softmax turns scores into class probabilities | Three exclusive band labels sit under raw score bars (logits) [0, 0, ln 2]. A conversion strip shows exponentials [1,1,2] divided by their sum. | Reveal probabilities [¼,¼,½]. **Shift all logits +1** leaves the bars’ proportions and winning band unchanged because the same factor cancels. Explain that the highest score retains its rank. | T 254–269; P 29–30; K §6.2; S |
| w11-c06 | Cross-entropy follows the true class | Mark the station’s observed band as class 2. Use the PDF’s probabilities [0.3,0.2,0.5]. Put one marker on the curve L = −ln(p_true). | Select the true-class bar. Reveal −ln(0.2) ≈ 1.609. Switch all bars to [0.1,0.8,0.1] to move the marker to 0.223. Confidence assigned to the observed band increases as loss falls. | T 294–336; P 32–33; K §6.3; S |
| w11-c07 | A numeric reading needs a numeric error | Show measured vs predicted PM values on three days, in µg/m³: measured [20,30,40], predicted [22,29,37]. Lay the signed errors [+2,−1,−3] below the ruler. | Square each error to get [4,1,9]. Choose **Sum / Mean** to reveal SSE = 14 or MSE = 14/3 ≈ 4.67. An inset shows P 34’s half-sum across the outputs of one sample, using [2,−1,−3] as three output errors to give 7. | T 336–353; P 32–34; K §6.3; S |
| w11-c08 | Backpropagation computes the gradient | Start with one input x = 2, weight w = 0.5, zero bias, target 3. Arrange x → prediction → half-squared loss across the screen. | **Forward** shows prediction 1 and loss 2. **Backward** traces ∂L/∂prediction = −2 and ∂prediction/∂w = 2. Multiply to obtain gradient −4. Keep w fixed until **Optimizer step** uses rate 0.1 to move it to 0.9. | T 350–361, 412–432, 838–848; P 35–44; K §6.4; S |
| w11-c09 | The learning rate sets the step size | Plot L(w) = ½(w−1)² with start w = 3 and gradient +2. Draw separate, labelled arrows for gradient and proposed update. Keep the graph fixed between trials. | Choose rate 0.1, 1 or 2.5 and step from 3. First updates land at 2.8, 1 or −2. Step again to get 2.62, 1 or 5.5. Oversized steps can increase loss. Reset before comparing another rate. | T 350–420, 439–455, 535–549; P 35–41, 51–53; K §§6.4–6.5; S |
| w11-c10 | One epoch uses all training examples | Twelve training-day cards fill three trays of four in a fixed shuffled order. Tray 1 is highlighted. Place a parameter update counter beside the network. | Advance one mini-batch at a time. Each tray estimates a gradient and produces one update. After three trays the counter reads **3 updates · 1 epoch**. Change batch size to six and replay to get two updates. | T 516–537, 710–716; P 51–53, 62; K §§6.5–6.6; S |
| w11-c11 | Regularization changes how the network learns | Two weight settings [2,0] and [1,1] give the same prediction for x = [1,1]. Beside them, show a diagram of four active hidden units. | Toggle **L1 / L2**. Before multiplying by penalty strength, L1 gives 2 and 2, L2 gives 4 and 2. Add each penalty to fitting loss. Then switch the diagram to **Train** to cycle two fixed illustrative dropout masks; **Evaluate** restores all units. | T 469–515, 565–587; P 46–50, 56–57; K §6.5; S |
| w11-c12 | Use validation to select a checkpoint | At epochs 1–3, plot training loss [0.8,0.6,0.4] and validation loss [0.9,0.7,0.85]. Give each curve a distinct line style. Keep a later test period covered. | Select each epoch to read its two losses. **Show selected checkpoint** marks epoch 2 at 0.7, the lowest validation loss. Uncover the test period after that selection. The lecture’s rainfall lab uses June–August for training, September for validation and October for testing. | T 548–565, 689–690; P 54–55, 62–64; K §§6.5–6.6; S |

**Conclusion · `w11-summary`**  
**“Trace the prediction, then trace the learning.”** One diagram uses a solid forward path from readings → dense layer → prediction → loss, a dotted backward path carrying gradients and an optimizer arrow that changes the weights. A separate held-out station card feeds the checkpoint selector. Takeaway: “Predict with the current weights, update them using training examples, and choose the checkpoint using validation data.” T 412–432, 548–565, 838–848; P 41–44, 54–55; K §§6.4–6.5.

## Conceptual exercises

Seven four-choice checks in the shared [question format](README.md#question-format). Each card opens in Thai, and **English** switches the whole card. Select a choice and press **Check answer**: the study companion then shows the feedback for that choice and the explanation. The companion's **Review this lesson** opens the revisit slide, and **Back to check** returns to the same card.

### w11-q01 · Answer B · Revisit w11-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ชั้น dense ที่มี 3 อินพุตและ 2 นิวรอน (มี bias) รับข้อมูลอากาศพร้อมกันสี่รายการ ชั้นนี้ต้องเรียนรู้พารามิเตอร์กี่ตัว | A 3→2 dense layer with biases receives four weather records at once. How many parameters does it learn? |
| A | 6 ตัว เพราะเรียนรู้เฉพาะน้ำหนัก ส่วน bias คงที่ | 6, because only the weights are learned and the biases stay fixed |
| B | 8 ตัว เพราะนิวรอนทั้งสองมีน้ำหนัก 3 ตัวและ bias 1 ตัว | 8, because each of the two neurons has three weights and one bias |
| C | 32 ตัว เพราะต้องเก็บพารามิเตอร์ 8 ตัวซ้ำสำหรับข้อมูลแต่ละรายการ | 32, because the eight parameters are stored again for each of the four records |
| D | 24 ตัว เพราะข้อมูลแต่ละรายการต้องมีน้ำหนัก 3×2 ของตัวเอง | 24, because each of the four records needs its own 3×2 weights |
| Why B | แต่ละนิวรอนมีน้ำหนัก 3 ตัวและ bias 1 ตัว จึงได้ (3 + 1) × 2 = 8 ข้อมูลทั้งสี่รายการใช้พารามิเตอร์ 8 ตัวชุดเดียวกัน ขนาด batch เปลี่ยนแค่จำนวนเอาต์พุต (รายการละ 2 ค่า) | Each neuron has 3 weights and 1 bias, so (3 + 1) × 2 = 8. All four records share those same 8 values; the batch only changes how many outputs are computed (2 per record). |
| If A | bias ก็ต้องเรียนรู้เช่นกัน นับ bias หนึ่งตัวต่อนิวรอนเอาต์พุต: น้ำหนัก 6 + bias 2 = 8 | Biases are learned too. Count one bias per output neuron: 6 weights + 2 biases = 8. |
| If C | ขนาด batch ไม่ได้คูณจำนวนพารามิเตอร์ ข้อมูลทุกรายการใช้ค่า 8 ตัวชุดเดิม | The batch size does not multiply the parameters. Every record reuses the same 8 values. |
| If D | ข้อมูลทั้งสี่รายการใช้เมทริกซ์น้ำหนักร่วมกัน ขนาด batch เปลี่ยนจำนวนเอาต์พุต ไม่ได้เปลี่ยนจำนวนน้ำหนัก | The four records share one weight matrix. Batch size changes the number of outputs, not the number of weights. |

### w11-q02 · Answer D · Revisit w11-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ชั้น dense สองชั้นต่อกัน แต่ละชั้นคำนวณเพียงผลรวมถ่วงน้ำหนักกับ bias และไม่มี activation คั่นระหว่างชั้น เส้นแบ่งกลุ่มที่ได้เป็นแบบใด | Two stacked dense layers use only weighted sums and biases, with no activation between them. What kind of boundary can they draw? |
| A | เส้นโค้ง เพราะการมีสองชั้นเพิ่มความยืดหยุ่นเสมอ | A curved boundary, because two layers always add flexibility |
| B | เส้นที่หักมุมหนึ่งครั้ง เพราะแต่ละชั้นเพิ่มมุมหนึ่งมุม | A boundary with one bend, because each layer adds one corner |
| C | เส้นแบบใดก็ได้ ถ้าแต่ละชั้นมีนิวรอนมากพอ | Any boundary, given enough neurons in each layer |
| D | เส้นตรงเท่านั้น เพราะสองชั้นรวมกันเป็นผลรวมถ่วงน้ำหนักกับ bias ชุดเดียว | Only a straight boundary, because the two layers combine into one weighted sum plus bias |
| Why D | แทนชั้นแรกลงในชั้นที่สองจะได้ W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂) ซึ่งเป็น affine map เดียว ต้องมี activation ที่ไม่เป็นเชิงเส้นอย่าง ReLU เส้นแบ่งจึงจะหักได้ | Substituting the first layer into the second gives W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂), one affine map. A nonlinear hidden activation such as ReLU is what lets the boundary bend. |
| If A | เมื่อไม่มี activation ชั้นที่เพิ่มไม่ได้เพิ่มความยืดหยุ่น เพราะสองชั้นคูณรวมกันเป็นชั้นเดียว | Without an activation the extra layer adds no flexibility: the two maps multiply into one. |
| If B | มุมหักเกิดจาก activation ที่ไม่เป็นเชิงเส้นอย่าง ReLU ไม่ได้เกิดจากการซ้อนผลรวมถ่วงน้ำหนัก | Corners come from a nonlinear activation such as ReLU, not from stacking weighted sums. |
| If C | ถึงจะเพิ่มนิวรอน ชั้นที่เป็น affine ล้วนก็ยังรวมเป็น affine map เดียว เส้นแบ่งจึงยังเป็นเส้นตรง | More neurons in purely affine layers still give one affine map overall, so the boundary stays straight. |

### w11-q03 · Answer A · Revisit w11-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลจำแนกระดับคุณภาพอากาศทายถูกทั้งสองครั้ง ครั้งแรกให้ความน่าจะเป็นของระดับที่ถูก 0.6 ครั้งที่สองให้ 0.9 ครั้งใดมี cross-entropy loss ต่ำกว่า | A classifier picks the correct band twice, giving it probability 0.6 one time and 0.9 the other. Which prediction has the lower cross-entropy loss? |
| A | ครั้งที่ให้ 0.9 เพราะ −ln 0.9 ≈ 0.105 เทียบกับ −ln 0.6 ≈ 0.511 | The 0.9 prediction: −ln 0.9 ≈ 0.105, against −ln 0.6 ≈ 0.511 |
| B | ครั้งที่ให้ 0.6 เพราะ −ln 0.6 ≈ 0.511 เป็น loss ที่น้อยกว่า | The 0.6 prediction, because −ln 0.6 ≈ 0.511 is the smaller loss |
| C | เท่ากัน เพราะทั้งสองครั้งทายระดับที่ถูก | They are equal, because both predictions pick the correct band |
| D | ครั้งที่ให้ 0.9 เพราะ loss เท่ากับ 1 − 0.9 = 0.1 | The 0.9 prediction, because its loss is 1 − 0.9 = 0.1 |
| Why A | cross-entropy ของคลาสจริงหนึ่งคลาสคือ −ln(p_true) ซึ่งลดลงเมื่อความน่าจะเป็นของคลาสที่ถูกเพิ่มขึ้น: −ln 0.9 ≈ 0.105 และ −ln 0.6 ≈ 0.511 | Cross-entropy for one true class is −ln(p_true). It falls as the probability of the true class rises: −ln 0.9 ≈ 0.105 and −ln 0.6 ≈ 0.511. |
| If B | 0.511 เป็นค่าที่มากกว่า ยิ่งมั่นใจในคลาสที่ถูกมาก loss ยิ่งต่ำ | 0.511 is the larger number. More confidence in the true class means a lower loss. |
| If C | ความแม่นยำเท่ากัน แต่ cross-entropy ให้รางวัลกับความมั่นใจในคลาสที่ถูกด้วย loss จึงต่างกัน | Accuracy is equal, but cross-entropy also rewards confidence in the true class, so the losses differ. |
| If D | loss คือ −ln(p_true) ไม่ใช่ 1 − p ในข้อนี้ −ln 0.9 ≈ 0.105 | The loss is −ln(p_true), not 1 − p. Here −ln 0.9 ≈ 0.105. |

### w11-q04 · Answer C · Revisit w11-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | รายงานสองฉบับใช้ค่าความคลาดเคลื่อนกำลังสองชุดเดียวกัน คือ 4, 1 และ 9 ฉบับหนึ่งรายงาน loss เท่ากับ 14 อีกฉบับรายงานประมาณ 4.67 เพราะอะไร | Two reports use the same squared errors, 4, 1 and 9. One reports a loss of 14 and the other about 4.67. Why? |
| A | ฉบับหนึ่งยกกำลังสองค่าความคลาดเคลื่อนซ้ำสองครั้ง | One report squared the errors twice |
| B | ฉบับหนึ่งใช้ค่าสัมบูรณ์ของความคลาดเคลื่อนแทนกำลังสอง | One report used absolute errors instead of squared errors |
| C | ฉบับแรกใช้ผลรวม (SSE) ส่วนฉบับที่สองใช้ค่าเฉลี่ย (MSE = 14 ÷ 3) | The first sums the terms (SSE); the second averages them (MSE = 14 ÷ 3) |
| D | ฉบับที่สองรวม bias เข้าไปจึงทำให้ loss ลดลง | The second report included a bias term that lowers the loss |
| Why C | 4 + 1 + 9 = 14 คือผลรวมความคลาดเคลื่อนกำลังสอง (SSE) เมื่อหารด้วยจำนวน 3 ค่าจะได้ค่าเฉลี่ย (MSE) 14/3 ≈ 4.67 จึงต้องดูวิธีรวมและจำนวนค่าก่อนเปรียบเทียบ loss | 4 + 1 + 9 = 14 is the sum of squared errors. Dividing by the 3 terms gives the mean squared error, 14/3 ≈ 4.67. Check the reduction and the number of terms before comparing losses. |
| If A | ถ้ายกกำลังสองซ้ำจะได้ 16, 1 และ 81 ทั้งสองฉบับใช้ค่ากำลังสองชุดเดียวกัน ต่างกันแค่วิธีรวม | Squaring twice would give 16, 1 and 81. Both reports use the same squared errors; only the reduction differs. |
| If B | ค่าสัมบูรณ์ 2, 1 และ 3 รวมกันได้ 6 ซึ่งไม่ตรงกับทั้งสองค่า ทั้งสองฉบับใช้ค่ากำลังสอง | The absolute errors 2, 1 and 3 sum to 6, which is neither value. Both reports use squared errors. |
| If D | bias เป็นส่วนของโมเดล ไม่ใช่ส่วนของ loss ความต่างอยู่ที่การใช้ผลรวมกับค่าเฉลี่ย | A bias belongs to the model, not to the loss. The difference is sum versus mean. |

### w11-q05 · Answer B · Revisit w11-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | เมื่อทำ backpropagation น้ำหนักที่มีค่า 2 ได้เกรเดียนต์ +3 และอัตราการเรียนรู้ (learning rate) เท่ากับ 0.1 ขั้นตอนใดเปลี่ยนค่าน้ำหนัก และได้ค่าใหม่เท่าใด | Backpropagation gives a weight of 2 a gradient of +3. The learning rate is 0.1. Which step changes the weight, and what is the new value? |
| A | backpropagation เปลี่ยนน้ำหนักเองเป็น 2 + 0.1 × 3 = 2.3 | Backpropagation itself changes the weight to 2 + 0.1 × 3 = 2.3 |
| B | ขั้นตอน gradient descent ของ optimizer: 2 − 0.1 × 3 = 1.7 | The optimizer’s gradient-descent step: 2 − 0.1 × 3 = 1.7 |
| C | ขั้นตอนของ optimizer: 2 − 3 = −1 เพราะใช้เกรเดียนต์เต็มค่า | The optimizer’s step: 2 − 3 = −1, because the gradient is applied in full |
| D | forward pass ทำให้น้ำหนักเป็น 2 × 0.1 = 0.2 | The forward pass, which makes the weight 2 × 0.1 = 0.2 |
| Why B | backpropagation คำนวณเกรเดียนต์เท่านั้น จากนั้น optimizer ปรับน้ำหนักในทิศตรงข้ามกับเกรเดียนต์: w ใหม่ = w − learning rate × เกรเดียนต์ = 2 − 0.1 × 3 = 1.7 | Backpropagation only computes the gradient. The optimizer then moves against it: new w = w − learning rate × gradient = 2 − 0.1 × 3 = 1.7. |
| If A | backpropagation คำนวณความชันแต่ไม่ได้เปลี่ยนน้ำหนัก และ gradient descent ต้องลบ ไม่ใช่บวก | Backpropagation computes the slope but does not change the weight, and gradient descent subtracts the step instead of adding it. |
| If C | learning rate ย่อขนาดก้าว: 0.1 × 3 = 0.3 ไม่ใช่ 3 เต็ม | The learning rate scales the step: 0.1 × 3 = 0.3, not the full 3. |
| If D | forward pass ใช้น้ำหนักปัจจุบันคำนวณคำทำนายและ loss ไม่ได้ปรับน้ำหนัก | The forward pass uses the current weight to compute a prediction and a loss; it does not update the weight. |

### w11-q06 · Answer D · Revisit w11-c11

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | dropout ปิดนิวรอนในชั้นซ่อนหนึ่งตัวในการฝึกหนึ่งรอบ น้ำหนักของนิวรอนนั้นเป็นอย่างไร และตอนประเมินผลใช้นิวรอนนี้หรือไม่ | Dropout switches off a hidden unit in one training step. What happens to that unit’s weights, and is the unit used at evaluation? |
| A | น้ำหนักถูกลบทิ้ง และตอนประเมินใช้เครือข่ายที่เล็กลง | Its weights are deleted, and evaluation uses the smaller network |
| B | น้ำหนักถูกตั้งเป็นศูนย์ แล้วตอนประเมินจึงใช้นิวรอนนี้อีกครั้ง | Its weights are reset to zero, and evaluation uses the unit again |
| C | น้ำหนักยังอยู่ แต่ตอนประเมินใช้หน้ากากสุ่มชุดเดิม | Its weights stay, but evaluation keeps the same random mask |
| D | เอาต์พุตของนิวรอนถูกปิดเฉพาะรอบนั้น น้ำหนักยังอยู่ และตอนประเมินใช้เครือข่ายครบทุกนิวรอน | Its output is masked for that step only; its weights stay, and evaluation uses the full network |
| Why D | dropout ปิดค่าเอาต์พุตของนิวรอนเฉพาะในรอบฝึกนั้น น้ำหนักยังเป็นส่วนของโมเดล และตอนประเมินตามปกติจะปิด dropout แล้วใช้นิวรอนครบทุกตัว | Dropout masks the unit’s activation in that training step. Its weights remain part of the model, and standard evaluation turns dropout off and uses every unit. |
| If A | dropout ไม่ได้ลบน้ำหนัก หน้ากากมีผลแค่รอบฝึกเดียว | Dropout does not delete weights. The mask lasts for one training step only. |
| If B | น้ำหนักยังคงค่าเดิม มีเพียงเอาต์พุตของนิวรอนที่เป็นศูนย์ในรอบนั้น | The weights keep their values; only the unit’s output is set to zero for that step. |
| If C | ตอนประเมินไม่ใช้หน้ากากสุ่ม จะปิด dropout และใช้เครือข่ายเต็ม | Evaluation does not use a random mask. Dropout is switched off and the full network is used. |

### w11-q07 · Answer A · Revisit w11-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | loss ของชุดฝึกลดลงทั้งสามรอบ (epoch) แต่ loss ของชุดตรวจสอบเป็น 0.9, 0.7 และ 0.85 ควรเก็บโมเดลจากรอบใด และควรใช้ข้อมูลช่วงทดสอบเมื่อใด | Training loss falls for three epochs, but validation loss is 0.9, 0.7, then 0.85. Which checkpoint would you keep, and when would you use the test period? |
| A | รอบที่ 2 ที่ loss ของชุดตรวจสอบต่ำที่สุด และใช้ช่วงทดสอบหลังเลือกโมเดลแล้วเท่านั้น | Epoch 2, with the lowest validation loss; use the test period only after choosing it |
| B | รอบที่ 3 ที่ loss ของชุดฝึกต่ำที่สุด และใช้ช่วงทดสอบเพื่อเลือกระหว่างรอบต่างๆ | Epoch 3, with the lowest training loss; use the test period to choose between epochs |
| C | รอบที่ 1 เพราะ loss ของชุดตรวจสอบสูงที่สุด โมเดลจึง overfit น้อยที่สุด | Epoch 1, because its validation loss is highest and the model is least overfitted |
| D | รอบที่ 2 แล้วปรับแต่งต่อบนช่วงทดสอบจนกว่า loss จะต่ำที่สุด | Epoch 2, then keep tuning on the test period until its loss is lowest |
| Why A | loss ของชุดตรวจสอบต่ำที่สุดในรอบที่ 2 (0.7) จึงเก็บโมเดลรอบนั้น ส่วนข้อมูลช่วงทดสอบที่แยกไว้ใช้ประเมินโมเดลที่เลือกแล้วเพียงครั้งเดียว | Validation loss is lowest at epoch 2 (0.7), so keep that checkpoint. The held-out test period evaluates the chosen model once, after selection. |
| If B | loss ของชุดฝึกที่ลดลงอย่างเดียวบอก overfitting ไม่ได้ และห้ามใช้ช่วงทดสอบในการเลือกโมเดล งานนั้นเป็นหน้าที่ของชุดตรวจสอบ | Falling training loss alone cannot show overfitting, and the test period must not be used for choosing; that is the job of the validation data. |
| If C | loss ของชุดตรวจสอบที่สูงที่สุดคือรอบที่แย่ที่สุด ไม่ใช่รอบที่ปลอดภัยที่สุด ให้เลือกรอบที่ loss ของชุดตรวจสอบต่ำที่สุด | The highest validation loss marks the worst checkpoint, not the safest. Choose the lowest validation loss. |
| If D | การปรับแต่งบนช่วงทดสอบทำให้ช่วงทดสอบกลายเป็นชุดตรวจสอบ จึงไม่ใช่การประเมินสุดท้ายที่เป็นกลางอีกต่อไป | Tuning on the test period turns it into validation data, so it no longer gives an unbiased final estimate. |

## Terms · คำศัพท์

Show these in the week’s **Terms · คำศัพท์** drawer. *Heard in lecture* gives the form found in the Week 11 transcript; the automatic captions garble many terms, and “—” means the term is not clear in them. *Thai wording* is standard Thai for the deck (S). “ใช้คำภาษาอังกฤษ” means the English term is normally kept in Thai text.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| overfitting | โอเวอร์ฟิต | ใช้คำภาษาอังกฤษ | โมเดลจำรายละเอียดของข้อมูลฝึกจนทำนายข้อมูลใหม่ได้แย่ลง | w11-c01 |
| dense (fully connected) layer | เลเยอร์ | ใช้คำภาษาอังกฤษ | ชั้นที่ทุกอินพุตเชื่อมกับทุกนิวรอนเอาต์พุต | w11-c02 |
| neuron | นิวร่อน | นิวรอน | หน่วยที่คำนวณผลรวมถ่วงน้ำหนักบวก bias แล้วผ่าน activation | w11-c02 |
| weight | เวท, เวต | น้ำหนัก | ค่าที่คูณกับอินพุตแต่ละตัว และเรียนรู้ระหว่างฝึก | w11-c02 |
| bias | — | ใช้คำภาษาอังกฤษ | ค่าคงที่ที่บวกเพิ่มในแต่ละนิวรอน เรียนรู้เช่นเดียวกับน้ำหนัก | w11-c02 |
| activation function | แอคติเวชัน | ฟังก์ชันกระตุ้น | ฟังก์ชันหลังผลรวมถ่วงน้ำหนัก เช่น ReLU, sigmoid และ tanh | w11-c02 |
| ReLU, sigmoid, tanh | ซิกมอย, แทนเอช | ใช้คำภาษาอังกฤษ | ReLU = max(0, z); sigmoid บีบค่าเป็น 0 ถึง 1; tanh บีบค่าเป็น −1 ถึง 1 | w11-c02 |
| parameter | พารามิเตอร์ | พารามิเตอร์ | น้ำหนักและ bias ที่โมเดลเรียนรู้ ชั้น 3→2 มี (3 + 1) × 2 = 8 ตัว | w11-c03 |
| hidden layer | — | ชั้นซ่อน | ชั้นระหว่างอินพุตกับเอาต์พุตที่เรียนรู้คุณลักษณะขั้นกลาง | w11-c04 |
| softmax, logit | ซอฟต์แม็กซ์ | ใช้คำภาษาอังกฤษ | แปลงคะแนนดิบ (logit) เป็นความน่าจะเป็นที่รวมกันได้ 1 | w11-c05 |
| loss | ลอส | ใช้คำภาษาอังกฤษ | ค่าที่วัดว่าคำทำนายพลาดจากค่าจริงเท่าใด | w11-c06 |
| cross-entropy | — | ใช้คำภาษาอังกฤษ | −ln(p_true) ลดลงเมื่อความน่าจะเป็นของคลาสที่ถูกเพิ่มขึ้น | w11-c06 |
| squared error (SSE, MSE) | สแควร์เออเร่อ | ความคลาดเคลื่อนกำลังสอง | SSE คือผลรวม ส่วน MSE คือค่าเฉลี่ยของความคลาดเคลื่อนกำลังสอง | w11-c07 |
| gradient | เกรเดียน | เกรเดียนต์ | ความชันของ loss เทียบกับพารามิเตอร์แต่ละตัว | w11-c08 |
| backpropagation | แบ็กพร็อพ | ใช้คำภาษาอังกฤษ | การคำนวณเกรเดียนต์ย้อนกลับผ่านชั้นต่างๆ ด้วยกฎลูกโซ่ | w11-c08 |
| learning rate | เลิร์นนิ่งเรท | อัตราการเรียนรู้ | ตัวคูณที่กำหนดขนาดก้าวในการปรับน้ำหนัก | w11-c09 |
| epoch, mini-batch | อีป็อก, มินิแบด | ใช้คำภาษาอังกฤษ | หนึ่ง epoch ใช้ข้อมูลฝึกครบทุกตัว แบ่งเป็น mini-batch ซึ่งแต่ละชุดให้การปรับหนึ่งครั้ง | w11-c10 |
| regularization (L1, L2) | — | ใช้คำภาษาอังกฤษ | บทลงโทษที่บวกเพิ่มใน loss: L1 ใช้ผลรวมค่าสัมบูรณ์ L2 ใช้ผลรวมกำลังสองของน้ำหนัก | w11-c11 |
| dropout | ดรอปเอาท์ | ใช้คำภาษาอังกฤษ | ปิดเอาต์พุตของนิวรอนแบบสุ่มระหว่างฝึก และใช้ครบทุกตัวตอนประเมิน | w11-c11 |
| validation set, test set | เทสต์ | ชุดข้อมูลตรวจสอบ, ชุดข้อมูลทดสอบ | ชุดตรวจสอบใช้เลือก checkpoint ส่วนชุดทดสอบใช้ประเมินครั้งสุดท้าย | w11-c12 |

## Source decisions

- P 22–25 put each neuron’s weights in a column, giving WᵀX + b. The pool uses one row per neuron and writes Wx + b for one sample. Both conventions give (number of inputs + 1) × number of output neurons with a bias per neuron. Use layer dimensions to resolve the garbled lab parameter-count captions at T 783–807.
- P 33 says “highest value” for a matching prediction. T 294–336 explains minimizing −ln(p_true), which approaches zero as the true-class probability approaches one. P 34’s heading combines SSE and MSE. Its figure explicitly gives **½Σ of squared errors over outputs of one sample**. An ordinary mean divides by the number of terms.
- P 52’s small-rate wording and P 54’s claim of continually decreasing training loss simplify training. A small rate can make progress slow. Large steps can overshoot, and mini-batch losses can fluctuate. Use held-out validation to choose a checkpoint. P 54–55 and T 548–565 distinguish this from the final test.
- The pool describes the lecture lab as air-quality modelling. T 598–618, 624–640 and 811 identify its target as rainfall from satellite patches and station observations. The deck adapts the pool’s air-quality toy case. T 689–690 gives the lab’s month split. Framework syntax and cloud setup stay in the source walkthrough.
- The lecturer’s **theory-only, no-coding** statement covers their 20-question basic neural-network and CNN portion, including architecture, loss, training, regularization, dimensions, parameters and receptive fields. The whole final is student-reported to have no coding questions. [Week 12 PDF, physical P 75](../../week-12-cnn/lecture-slide.pdf#page=75) · [Week 12 transcript, T 624–630](../../week-12-cnn/video_transcript.txt)
