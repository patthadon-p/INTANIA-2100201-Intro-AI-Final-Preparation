# Week 12 · Convolutional neural networks

[Deck guide](README.md) · [Week 12 knowledge pool](../../week-12-cnn/knowledge-pool.md) · [Lecture transcript](../../week-12-cnn/video_transcript.txt) · [Lecture PDF](../../week-12-cnn/lecture-slide.pdf) · [Final exam recap, §§7 and 13](../../2100201_Final_Exam_Knowledge_Base.md)

Evidence uses transcript lines (T), physical PDF pages (P), and sections of the secondary recap (K). S marks supplemental teaching examples, controls, or notation. The canal images and numbers below are synthetic.

## Title slide

**w12-title · One detector along a canal bank**  
Show two drone-image tiles as simple pixel grids, with the same bright edge near opposite banks. Exact hook: “The edge moved four pixels. Your detector can move with it.” Goal: trace an edge score, count output positions and weights, and measure how much of the canal image one output sees. Offer **Outline**. On **Start week**, outline the identical patches and carry the second one into the first content slide. The edge is a clue for inspection. Its presence alone cannot identify debris. Evidence: T 28–46; P 3–5; K §7.1; S.

## Main content

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w12-c01 | Slide the same detector along the bank | Two identical bank edges on a pixel strip. One 3×3 outline and its nine numbered weight tiles sit over the left edge. | **Move right.** The same nine tiles land on the second edge. Both identical patches give the same response in different output cells. **Reset** returns to the left edge. | T 28–57; P 3–9; K §7.1; S |
| w12-c02 | One patch produces one score | Input rows [1,2,0] / [0,3,1] / [2,1,0]. Filter rows [0,0,0] / [−1,0,1] / [0,0,0]. Bias 0. The output cell is empty. | **Highlight the signed weights**, then **Sum**. Only the middle-left and middle-right inputs count. Show (−1×0)+(1×1)+0 = **1**. **Reset** hides the contributions. | T 40–57; P 4–8; K §7.1; S |
| w12-c03 | Count the places a window fits | Show a 5×5 single-channel grid, dotted zero padding P=1 on each side, 3×3 window and stride s=2. Label padded column indices 0–6. | **Step across** the top row. Mark starts 0, 2, 4. **Fill rows** gives 3×3 starts. Toggle P to 0 for starts 0, 2 (2×2), then **Reset**. Caption: apply floor((D+2P−K)/s)+1 to each axis, where D is input length and K is window length. | T 75–110; P 14–20; K §7.2; S |
| w12-c04 | Each filter writes a whole map | Keep the padded 5×5×1 grid. Show filter A, filter B under a closed tab, one blank 3×3 map, and a counter for learned values. Each filter has one bias. | **Add filter B.** Two filters give **3×3×2** outputs (height × width × channels). Open the weight drawer: 2×(3×3×1+1) = **20** parameters. Toggle input depth to 3: still two maps, now 2×(27+1) = 56 parameters. **Reset** restores one input channel and hides B. | T 75–129, 624–630; P 14–23, 75; K §§7.2–7.3; S |
| w12-c05 | Pool each channel separately | Two 3×3 feature maps. Highlight a 2×2 window [0,0] / [0,8] on one map. Label stride 1, padding 0. | **Switch max to mean.** The highlighted output changes from 8 to 2. **Trace all windows** shows 2×2 outputs per map, hence 2×2×2. Fixed pooling adds zero weights. **Reset** selects max. | T 57–74; P 10–13; K §7.2; S |
| w12-c06 | Trace one output back to the original image | Show an interior output from two 3×3 convolutions. Both strides start at 1. Draw aligned grids for input, first map and second map. | **Trace back** highlights 3×3 in the first map, then the union of 5×5 input pixels. **Set first stride to 2** spreads first-layer centers two input pixels apart: the same second-layer window spans 7×7. **Reset** restores stride 1. Optional per-axis shortcut: start r=j=1, set r←r+(K−1)j before j←j×s. Here r is span and j is center spacing. | T 130–154; P 24; K §7.4; S |
| w12-c07 | Turn a stack of maps into a decision | A strip follows the canal grid through convolution → ReLU → max pool → flatten → dense class scores. Show the 3×3×2 map and highlight a sample activation of −2. | **Follow one value** through ReLU (−2 becomes 0). **Open the head** unfolds 2×2×2 pooled values into eight features. Flatten only changes their arrangement. The dense head learns weights for “inspect” and “clear.” | T 160–161, 212–221, 254–281; P 27, 29; K §§7.2, 7.6; S |
| w12-c08 | Batch normalization changes the scale of activations | One channel has batch values [2,2,6,6]. Display two stacks of dots, mean 4 and standard deviation 2. Caption the toy calculation “unit scale, zero shift, tiny stability term ignored.” | **Standardize** shifts the stacks to −1 and +1. The two peaks remain. **Apply learned scale 2 and shift 1** moves them to −1 and +3. Training uses batch statistics. Ordinary evaluation uses running estimates. **Reset** restores the raw values. | T 162–203; P 25–26; K §7.6; S |
| w12-c09 | A 1×1 filter reads all channels at one pixel | Three feature maps at one location hold [2,1,4]. Show a 1×1×3 filter [1,0,−1], bias 0, stride 1, padding 0. Outline the same coordinate on every map. | **Mix channels** gives 2−4 = −2. **Add a filter** with weights [0,1,0], bias 0, to reveal a second output of 1. Adjacent pixels stay outside both windows. Height and width stay fixed. | T 303–314; P 30; K §7.3; S |
| w12-c10 | Recognize the architecture from its paths | Three labelled schematics show stacked 3×3 layers, parallel filters of different widths joined across channels, and a branch returning to a plus sign. | Select **VGG**, **Inception**, or **ResNet** to highlight the stack, the multiscale branches, or the shortcut respectively. A one-line caption explains what each junction passes to the next block. | T 353–388; P 35–37; K §7.7 |
| w12-c11 | A residual block adds its shortcut | Two aligned feature vectors enter a plus sign: input x=[2,1], learned change F(x)=[−1,3]. A dashed path bypasses the learned block. | **Join the paths.** Coordinate-wise addition gives [1,4]. **Change F to three channels.** The mismatch highlights the two channel counts. **Project shortcut** aligns its shape before addition. The shortcut also gives gradients a direct route. **Reset** returns to the two-channel case. | T 379–388, 419–425; P 37, 46; K §7.7; S |
| w12-c12 | Reuse an image model for canal inspection | A pretrained image backbone feeds a 1,000-class head. Beside it are canal labels “inspect” and “clear,” and a held-out set from another canal. | **Replace the head** to get two scores. **Compare training choices** shows correct predictions on the same 20 held-out images: from scratch 13, frozen backbone 15, fine-tuned backbone 17. Mark “toy validation” and select a model for this split. **Reset** restores the source model. | T 508–551; P 59–65; K §7.8; S |

## Conclusion slide

**w12-summary · Read a CNN from window to decision**  
One annotated flow: 5×5×1 input → two 3×3 filters, s=2, P=1 → **3×3×2 / 20 learned parameters** → 2×2 max pool, s=1 → **2×2×2 / 0 added parameters** → eight features → two class scores. Below it, use a *separate* pair of stride-1 convolutions to outline the 3×3 then 5×5 input footprints. Exact takeaway: “Count valid window positions for map size, unique weights for parameters, and covered input pixels for receptive field.” Evidence: T 57–154, 624–630; P 10–24, 75; K §§7.2–7.4; S.

**Start check** opens the first exercise. **Review slides** opens the week outline.

## Conceptual exercises

Seven four-choice checks in the shared [question format](README.md#question-format). Each card opens in Thai, and **English** switches the whole card. Select a choice and press **Check answer**: the study companion then shows the feedback for that choice and the explanation. The companion's **Review this lesson** opens the revisit slide, and **Back to check** returns to the same card.

### w12-q01 · Answer A · Revisit w12-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในภาพโดรนของคลอง ขอบที่มีค่าพิกเซลเหมือนเดิมทุกประการปรากฏอีกครั้งไกลออกไปตามแนวตลิ่ง ทำไม filter ตัวเดียวจึงตอบสนองต่อทั้งสองบริเวณได้ | In a canal drone image, an edge with exactly the same pixel values appears again farther along the bank. Why can one filter respond to both places? |
| A | filter เลื่อนไปทั่วภาพโดยใช้น้ำหนักชุดเดิมทุกตำแหน่ง หน้าต่างที่เหมือนกันจึงได้คะแนนเท่ากัน และถูกบันทึกไว้คนละตำแหน่งบน feature map | The filter slides across the image with the same weights at every position, so identical patches score the same, at different places in the feature map |
| B | โมเดลเรียนรู้ filter แยกหนึ่งชุดสำหรับแต่ละตำแหน่ง และบังเอิญที่สองชุดนั้นมีค่าเท่ากัน | The model learns a separate filter for each position, and those two copies happen to be equal |
| C | pooling ย้ายขอบที่สองกลับมาที่ตำแหน่งแรกก่อนที่ filter จะอ่าน | Pooling moves the second edge back to the first position before the filter reads it |
| D | filter อ่านทั้งภาพพร้อมกันและให้คะแนนเดียว จึงไม่สนใจว่าขอบอยู่ที่ใด | The filter reads the whole image at once and gives a single score, so where the edge sits does not matter |
| Why A | convolution ใช้ filter ชุดเดียว (น้ำหนัก 9 ค่าและ bias 1 ค่า) ซ้ำทุกตำแหน่ง หน้าต่างสองบริเวณที่มีค่าพิกเซลเหมือนกันจึงให้ผลคูณแล้วบวกเท่ากัน ผลทั้งสองถูกเขียนลงคนละช่องของ feature map แผนที่จึงยังบอกได้ว่าขอบอยู่ที่ใด | Convolution reuses one filter (nine weights and one bias) at every position. Two patches with the same pixel values give the same multiply-and-sum, written to different cells of the feature map, so the map still shows where each edge is. |
| If B | ตำแหน่งต่าง ๆ ไม่ได้มีน้ำหนักของตัวเอง การใช้น้ำหนักร่วมกัน (weight sharing) คือเหตุผลที่จำนวนพารามิเตอร์ไม่เพิ่มตามขนาดภาพ | Positions do not get their own weights. Sharing one set of weights is why the parameter count does not grow with the image size. |
| If C | pooling สรุปค่าในหน้าต่างเล็ก ๆ ของ feature map หลัง convolution ไม่ได้ย้ายวัตถุในภาพก่อนที่ filter จะอ่าน | Pooling summarizes small windows of a feature map after convolution. It does not move objects in the image before the filter reads it. |
| If D | filter อ่านทีละหน้าต่างขนาด 3×3 และให้คะแนนหนึ่งค่าต่อหนึ่งตำแหน่ง ผลลัพธ์จึงเป็นแผนที่ ไม่ใช่คะแนนเดียว | The filter reads one 3×3 window at a time and gives one score per position, so the result is a map, not a single score. |

### w12-q02 · Answer C · Revisit w12-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | แถวพิกเซลยาว 5 ช่องเติม padding ข้างละ 1 ช่อง จึงมี 7 ช่อง หมายเลข 0–6 หน้าต่างกว้าง 3 ช่องเลื่อนด้วย stride 2 แถวนี้ให้เอาต์พุตกี่ค่า | A 5-pixel row with padding 1 on each side has seven cells, numbered 0–6. A width-3 window moves with stride 2. How many outputs does this row give? |
| A | 2 ค่า เพราะหน้าต่างเริ่มที่ช่อง padding ไม่ได้ | 2, because a window cannot start on a padding cell |
| B | 4 ค่า เริ่มที่ช่อง 0, 2, 4 และ 6 | 4, starting at cells 0, 2, 4 and 6 |
| C | 3 ค่า เริ่มที่ช่อง 0, 2 และ 4 ถ้าเริ่มที่ช่อง 6 ต้องใช้ช่อง 7 และ 8 ซึ่งไม่มีอยู่ | 3, starting at cells 0, 2 and 4; a start at 6 would need cells 7 and 8, which do not exist |
| D | 7 ค่า หนึ่งค่าต่อหนึ่งช่องหลังเติม padding | 7, one for each cell after padding |
| Why C | floor((D + 2P − K)/s) + 1 = floor((5 + 2 − 3)/2) + 1 = 3 หน้าต่างที่เริ่มที่ 0, 2 และ 4 อยู่ในแถวครบทั้งสามช่อง จุดเริ่มถัดไปคือ 6 ต้องใช้ช่อง 6–8 จึงเกินขอบแถว | floor((D + 2P − K)/s) + 1 = floor((5 + 2 − 3)/2) + 1 = 3. Windows starting at 0, 2 and 4 fit inside the row; the next start, 6, would need cells 6–8 and runs past the end. |
| If A | ช่อง padding เป็นส่วนหนึ่งของแถวที่หน้าต่างวางทับได้ หน้าต่างแรกเริ่มที่ช่อง 0 ซึ่งเป็น padding คำตอบ 2 ค่าเป็นกรณีที่ไม่เติม padding (P = 0) | Padding cells are part of the row the window can cover; the first window starts on padding cell 0. Two outputs is the answer without padding (P = 0). |
| If B | หน้าต่างที่เริ่มที่ช่อง 6 ต้องใช้ช่อง 6, 7 และ 8 แต่แถวมีถึงช่อง 6 เท่านั้น นับเฉพาะหน้าต่างที่วางได้ครบ | A window starting at 6 needs cells 6, 7 and 8, but the row ends at 6. Count only windows that fit completely. |
| If D | stride 2 ทำให้หน้าต่างข้ามทีละ 2 ช่อง และหน้าต่างกว้าง 3 ช่อง จำนวนเอาต์พุตจึงไม่เท่ากับจำนวนช่อง | With stride 2 the window jumps two cells at a time, and it is three cells wide, so the outputs do not match the number of cells. |

### w12-q03 · Answer B · Revisit w12-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ภาพ 5×5×1 ผ่าน filter ขนาด 3×3 สองตัว (stride 2, padding 1, bias ตัวละ 1 ค่า) ได้เอาต์พุต 3×3×2 = 18 ค่า ชั้นนี้มีพารามิเตอร์ที่เรียนรู้กี่ค่า | A 5×5×1 image goes through two 3×3 filters (stride 2, padding 1, one bias each), giving 3×3×2 = 18 outputs. How many learned parameters does the layer have? |
| A | 18 ค่า หนึ่งค่าต่อหนึ่งเอาต์พุต | 18, one per output value |
| B | 20 ค่า เพราะแต่ละ filter มีน้ำหนัก 3×3×1 = 9 ค่าและ bias 1 ค่า รวม 2 × 10 | 20, because each filter has 3×3×1 = 9 weights and one bias: 2 × 10 |
| C | 180 ค่า เพราะเอาต์พุตแต่ละค่าใช้พารามิเตอร์ 10 ค่าของตัวเอง | 180, because each of the 18 outputs uses its own 10 parameters |
| D | 56 ค่า เพราะแต่ละ filter มีน้ำหนัก 3×3×3 = 27 ค่าและ bias 1 ค่า | 56, because each filter has 3×3×3 = 27 weights and one bias |
| Why B | นับพารามิเตอร์ต่อ filter: น้ำหนัก K × K × C_in = 3 × 3 × 1 = 9 ค่า บวก bias 1 ค่า เป็น 10 ค่า filter สองตัวจึงมี 2 × (9 + 1) = 20 ค่า แต่ละ filter ใช้ 10 ค่าชุดเดิมซ้ำทั้ง 9 ตำแหน่งบนแผนที่ของตน | Count per filter: K × K × C_in = 3 × 3 × 1 = 9 weights plus one bias makes 10. Two filters give 2 × (9 + 1) = 20, and each filter reuses its 10 values at all nine positions of its map. |
| If A | 18 คือจำนวนค่าเอาต์พุต (3×3×2) ไม่ใช่จำนวนค่าที่เรียนรู้ ค่าที่เรียนรู้คือน้ำหนักและ bias ของ filter | 18 is the number of output values (3×3×2), not of learned values. The learned values are the filters’ weights and biases. |
| If C | ทุกตำแหน่งใช้ filter ร่วมกัน (weight sharing) จึงนับน้ำหนักแต่ละค่าเพียงครั้งเดียว ไม่นับซ้ำตามจำนวนเอาต์พุต | All positions share each filter’s weights, so each weight is counted once, not once per output. |
| If D | 27 ค่าใช้กับภาพสามช่องสัญญาณ เช่น RGB ภาพนี้มีช่องสัญญาณเดียว แต่ละ filter จึงลึก 1 และมีน้ำหนัก 9 ค่า | 27 weights fit a three-channel input such as RGB. This image has one channel, so each filter is one deep, with 9 weights. |

### w12-q04 · Answer D · Revisit w12-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | หน้าต่าง 2×2 บน feature map มีค่า [0, 0; 0, 8] ข้อใดอธิบาย max pooling และ average pooling ของหน้าต่างนี้ได้ถูกต้อง | A 2×2 window of a feature map holds [0, 0; 0, 8]. Which statement about max pooling and average pooling of this window is correct? |
| A | max pooling ให้ 2 และ average pooling ให้ 8 | Max pooling gives 2 and average pooling gives 8 |
| B | ทั้งสองแบบให้ 8 เพราะ pooling เก็บค่าที่แรงที่สุดเสมอ | Both give 8, because pooling always keeps the strongest value |
| C | max pooling ให้ 8 และ average pooling ให้ 2 โดยทั้งสองแบบมีน้ำหนักที่เรียนรู้ระหว่างฝึก | Max pooling gives 8 and average pooling gives 2, and both have weights learned in training |
| D | max pooling ให้ 8 และ average pooling ให้ 8 ÷ 4 = 2 โดยไม่มีน้ำหนักที่ต้องเรียนรู้ | Max pooling gives 8 and average pooling gives 8 ÷ 4 = 2, with no weights to learn |
| Why D | max pooling คืนค่าที่มากที่สุด คือ 8 จึงเก็บความสูงของยอดไว้ average pooling นำผลรวม 8 หารด้วย 4 ช่อง ได้ 2 ทั้งสองแบบเป็นกฎที่กำหนดไว้ตายตัว จึงไม่เพิ่มพารามิเตอร์ | Max pooling returns the largest value, 8, so it keeps the peak’s height. Average pooling divides the total 8 by four cells, giving 2. Both are fixed rules, so they add no parameters. |
| If A | สลับกัน ค่ามากที่สุดคือ 8 ส่วนค่าเฉลี่ยคือ (0 + 0 + 0 + 8) ÷ 4 = 2 | These are swapped. The largest value is 8; the mean is (0 + 0 + 0 + 8) ÷ 4 = 2. |
| If B | เฉพาะ max pooling ที่เก็บค่าที่มากที่สุด average pooling เฉลี่ยค่าทั้งสี่ช่อง จึงได้ 2 | Only max pooling keeps the largest value. Average pooling averages all four cells, giving 2. |
| If C | ค่าถูกต้องแล้ว แต่ pooling ไม่มีน้ำหนักที่เรียนรู้ ทั้ง max และ average เป็นการคำนวณที่กำหนดไว้แล้ว | The values are right, but pooling learns no weights. Max and average are both fixed calculations. |

### w12-q05 · Answer A · Revisit w12-c06

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ชั้น convolution 3×3 สองชั้นที่ใช้ stride 1 ทั้งคู่ ทำให้เอาต์พุตกลางภาพหนึ่งค่ามี receptive field 5×5 ถ้าเปลี่ยนเฉพาะ stride ของชั้นแรกเป็น 2 receptive field จะเป็นเท่าไร | Two 3×3 convolution layers, both stride 1, give an interior output a 5×5 receptive field. If only the first layer’s stride changes to 2, what is the receptive field? |
| A | 7×7 เพราะชั้นที่สองอ่านสามช่องของชั้นแรก ซึ่งมีศูนย์กลางห่างกัน 2 พิกเซลในภาพต้นฉบับ: 3 + 2 + 2 = 7 | 7×7, because the second layer reads three first-layer cells whose centers are 2 input pixels apart: 3 + 2 + 2 = 7 |
| B | 5×5 เท่าเดิม เพราะ stride เปลี่ยนแค่ขนาดเอาต์พุต | Still 5×5, because stride changes only the output size |
| C | 10×10 เพราะ stride 2 ทำให้ receptive field เป็นสองเท่า | 10×10, because stride 2 doubles the receptive field |
| D | 9×9 เพราะแต่ละชั้นคูณความกว้างด้วยขนาด kernel คือ 3 | 9×9, because each layer multiplies the span by the kernel size, 3 |
| Why A | ในแต่ละแกน เอาต์พุตของชั้นที่สองอ่านสามช่องติดกันของชั้นแรก เมื่อชั้นแรกใช้ stride 2 ศูนย์กลางของสามช่องนั้นห่างกัน 2 พิกเซลในภาพต้นฉบับ หน้าต่างกว้าง 3 พิกเซลสามหน้าต่างจึงครอบคลุม 3 + 2 + 2 = 7 พิกเซล หรือใช้ r ← r + (K − 1) × j: 1 → 3 (แล้ว j = 2) → 3 + 2 × 2 = 7 | Along each axis, a second-layer output reads three neighboring first-layer cells. With first stride 2 their centers sit 2 input pixels apart, so three width-3 windows cover 3 + 2 + 2 = 7 pixels. With r ← r + (K − 1) × j: 1 → 3 (then j = 2) → 3 + 2 × 2 = 7. |
| If B | stride ของชั้นแรกทำให้ช่องที่อยู่ติดกันในชั้นแรกห่างกันมากขึ้นในภาพต้นฉบับ ชั้นที่สองจึงมองเห็นบริเวณที่กว้างขึ้นด้วย | The first stride also spreads neighboring first-layer cells farther apart in the input, so the second layer sees a wider area. |
| If C | receptive field ไม่ได้เพิ่มเป็นสองเท่าทั้งหมด ระยะห่างที่เพิ่มขึ้นมีผลเฉพาะการเลื่อนของชั้นที่สอง: 3 + 2 × 2 = 7 | The field does not simply double. The wider spacing affects only the second layer’s steps: 3 + 2 × 2 = 7. |
| If D | receptive field เพิ่มแบบบวก ไม่ใช่แบบคูณ แต่ละชั้นเพิ่ม (K − 1) × ระยะห่างของศูนย์กลางในขณะนั้น | Receptive fields grow by addition, not multiplication. Each layer adds (K − 1) × the current center spacing. |

### w12-q06 · Answer C · Revisit w12-c08

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ช่องสัญญาณหนึ่งใน batch มีค่า [2, 2, 6, 6] (ค่าเฉลี่ย 4 ส่วนเบี่ยงเบนมาตรฐาน 2) หลัง BatchNorm ปรับให้เป็นค่ามาตรฐานแล้ว ข้อใดถูกต้อง | One channel in a batch holds [2, 2, 6, 6] (mean 4, standard deviation 2). After BatchNorm standardizes them, which statement is correct? |
| A | ค่าจะกระจายเป็นรูประฆัง (Gaussian) เสมอ เพราะ BatchNorm ทำให้ activation มีการแจกแจงแบบปกติ | The values always form a bell curve, because BatchNorm makes activations Gaussian |
| B | ค่าเป็น [−1, −1, 1, 1] และหลังใช้ scale 2 กับ shift 1 ที่เรียนรู้ จะกลายเป็นรูประฆัง | The values become [−1, −1, 1, 1], and the learned scale 2 and shift 1 then make them bell-shaped |
| C | ค่าเป็น [−1, −1, 1, 1] มีค่าเฉลี่ย 0 และส่วนเบี่ยงเบนมาตรฐาน 1 แต่ยังมีสองระดับเหมือนเดิม จึงไม่จำเป็นต้องเป็นรูประฆัง | The values become [−1, −1, 1, 1]: mean 0 and standard deviation 1, but still two levels, so they need not form a bell curve |
| D | ค่าเป็น [−2, −2, 2, 2] เพราะ BatchNorm ลบค่าเฉลี่ยแต่ไม่หารด้วยส่วนเบี่ยงเบนมาตรฐาน | The values become [−2, −2, 2, 2], because BatchNorm subtracts the mean but does not divide by the standard deviation |
| Why C | (x − 4) ÷ 2 ให้ [−1, −1, 1, 1] ค่าเฉลี่ยเป็น 0 และส่วนเบี่ยงเบนมาตรฐานเป็น 1 แต่ยังมีสองยอดเหมือนข้อมูลเดิม BatchNorm กำหนดค่าเฉลี่ยและสเกล ไม่ได้กำหนดรูปร่างของการแจกแจง (ตัวอย่างนี้ไม่คิดค่า ε เล็ก ๆ ที่ใช้กันการหารด้วยศูนย์) | (x − 4) ÷ 2 gives [−1, −1, 1, 1]: mean 0 and standard deviation 1, but still two peaks like the raw values. BatchNorm sets the mean and scale, not the shape of the distribution. (This toy example ignores the tiny ε that prevents division by zero.) |
| If A | คำว่า Gaussian ในสไลด์หน้า 25 กว้างเกินไป การลบค่าเฉลี่ยและหารด้วยส่วนเบี่ยงเบนมาตรฐานไม่เปลี่ยนรูปร่าง ข้อมูลสองระดับยังคงเป็นสองระดับ | Page 25’s Gaussian wording is too broad. Subtracting the mean and dividing by the standard deviation keep the shape; two levels stay two levels. |
| If B | scale 2 และ shift 1 ให้ 2 × [−1, −1, 1, 1] + 1 = [−1, −1, 3, 3] ยังเป็นสองระดับ เพียงแต่ย้ายตำแหน่งและเปลี่ยนสเกล | Scale 2 and shift 1 give 2 × [−1, −1, 1, 1] + 1 = [−1, −1, 3, 3]: still two levels, only moved and rescaled. |
| If D | การปรับให้เป็นค่ามาตรฐานต้องหารด้วยส่วนเบี่ยงเบนมาตรฐานด้วย (x − 4) ÷ 2 จึงได้ ±1 ไม่ใช่ ±2 | Standardizing also divides by the standard deviation: (x − 4) ÷ 2 gives ±1, not ±2. |

### w12-q07 · Answer B · Revisit w12-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | โมเดลจำแนกภาพที่ฝึกไว้แล้ว (pretrained) มีเอาต์พุต 1,000 คลาส ถ้าต้องการจำแนกภาพคลองเป็นสองคลาส คือ “ตรวจสอบ” และ “ปกติ” ควรปรับโมเดลและตรวจว่าการถ่ายโอนช่วยได้อย่างไร | A pretrained image classifier has 1,000 output classes. To label canal images as “inspect” or “clear,” how should you adapt it and check that the transfer helps? |
| A | ใช้ส่วนหัว 1,000 คลาสเดิม แล้วจับคู่ชื่อคลาสเดิมกับสองคลาสใหม่ โดยไม่ต้องฝึกเพิ่ม | Keep the 1,000-class head and match its class names to the two canal labels, with no further training |
| B | เปลี่ยนส่วนหัวเป็นเอาต์พุต 2 คลาส ฝึกด้วยภาพคลองที่มีป้ายกำกับ แล้วเทียบกับโมเดลที่ฝึกจากศูนย์บนภาพคลองชุดเดียวกันที่กันไว้ประเมิน | Replace the head with a two-class output, train on labeled canal images, and compare with a model trained from scratch on the same held-out canal images |
| C | สุ่มน้ำหนักใหม่ทั้งหมดแล้วฝึกทั้งเครือข่ายด้วยภาพคลอง เพราะน้ำหนักเดิมใช้ได้เฉพาะกับคลาสเดิม | Re-initialize every weight and train the whole network on canal images, because the old weights only suit the old classes |
| D | เปลี่ยนส่วนหัวเป็น 2 คลาส แล้ววัดผลด้วยความแม่นยำบนภาพคลองชุดที่ใช้ฝึก | Replace the head with two classes, then judge it by accuracy on the canal images used for training |
| Why B | ส่วนหัว 1,000 คลาสไม่ตรงกับงานใหม่ จึงเปลี่ยนเป็นเอาต์พุต 2 คลาสแล้วฝึกด้วยภาพคลอง การเทียบกับโมเดลที่ฝึกจากศูนย์บนชุดประเมินเดียวกัน (เช่น 13 เทียบกับ 15 หรือ 17 จาก 20 ภาพในตัวอย่างสมมติ) บอกได้ว่าการถ่ายโอนช่วยหรือไม่ และอาจเทียบการตรึง backbone กับการ fine-tune เพิ่มเติม | The 1,000-class head does not match the new task, so replace it with two outputs and train on canal images. Comparing with a from-scratch model on the same held-out images (13 against 15 or 17 of 20 in the toy example) shows whether the transfer helps; freezing versus fine-tuning the backbone is a second comparison. |
| If A | คลาสเดิมไม่มีคลาส “ตรวจสอบ” หรือ “ปกติ” สำหรับคลอง ส่วนหัวต้องเปลี่ยนใหม่และฝึกด้วยข้อมูลของงานใหม่ | The original classes contain no “inspect” or “clear” for canals. The head must be replaced and trained on the new task’s data. |
| If C | การสุ่มน้ำหนักใหม่ทั้งหมดคือการฝึกจากศูนย์ ซึ่งทิ้งฟีเจอร์ภาพทั่วไป เช่น ขอบและพื้นผิว ที่ backbone เรียนรู้มาแล้ว | Re-initializing everything is training from scratch. It throws away the general image features, such as edges and textures, that the backbone has already learned. |
| If D | ความแม่นยำบนข้อมูลที่ใช้ฝึกไม่บอกว่าโมเดลทำงานกับภาพใหม่ได้ดีแค่ไหน ต้องประเมินบนภาพคลองที่กันไว้และไม่ได้ใช้ฝึก | Accuracy on the training images does not show how the model does on new images. Evaluate on held-out canal images that were not used for training. |

## Terms · คำศัพท์

Show these in the week’s **Terms · คำศัพท์** drawer. *Heard in lecture* gives the form found in the Week 12 transcript; the automatic captions garble many terms, and “—” means the term is not clear in them. *Thai wording* is standard Thai for the deck (S). “ใช้คำภาษาอังกฤษ” means the English term is normally kept in Thai text.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| convolutional neural network (CNN) | คอนโวลูชั่นเนเวอร์เน็ตเวิร์ดส์ | ใช้คำภาษาอังกฤษ | เครือข่ายที่เลื่อน filter ขนาดเล็กไปทั่วภาพเพื่อหารูปแบบเฉพาะที่ | w12-c01 |
| convolution layer | คอนโวลูชั่นเลเยอร์ | ใช้คำภาษาอังกฤษ | ชั้นที่ใช้ filter ชุดเดิมคูณแล้วบวกกับทุกหน้าต่างของอินพุต | w12-c01 |
| filter (kernel) | ฟิลเตอร์ | ใช้คำภาษาอังกฤษ | ชุดน้ำหนักขนาดเล็ก เช่น 3×3 ที่เลื่อนไปทั่วอินพุต | w12-c01 |
| weight sharing | — | การใช้น้ำหนักร่วมกัน | ใช้น้ำหนักชุดเดียวกันที่ทุกตำแหน่งของภาพ | w12-c01 |
| feature map | แผ่น | ใช้คำภาษาอังกฤษ | ผลลัพธ์ของ filter หนึ่งตัว มีหนึ่งค่าต่อหนึ่งตำแหน่ง | w12-c02 |
| bias | ไบแอส | ใช้คำภาษาอังกฤษ | ค่าคงที่หนึ่งค่าต่อ filter ที่บวกเข้ากับผลคูณแล้วบวก | w12-c02 |
| stride | สไตรค์, สไตล์ | ใช้คำภาษาอังกฤษ | ระยะที่หน้าต่างเลื่อนในแต่ละครั้ง | w12-c03 |
| padding | แพทดดิ้ง, แพต | ใช้คำภาษาอังกฤษ | การเติมขอบรอบภาพ มักเติมด้วยศูนย์ | w12-c03 |
| channel | แชนแนล, ชาแนล | ช่องสัญญาณ | ข้อมูลแต่ละแผ่น เช่น สีแดง เขียว น้ำเงิน หรือ feature map หนึ่งแผ่น | w12-c04 |
| parameter | พารามิเตอร์ | พารามิเตอร์ | ค่าที่เรียนรู้ระหว่างฝึก ได้แก่ น้ำหนักและ bias | w12-c04 |
| max pooling | แม็กซ์ | ใช้คำภาษาอังกฤษ | เลือกค่ามากที่สุดในแต่ละหน้าต่าง | w12-c05 |
| average pooling | เอเวอเรจพูล | ใช้คำภาษาอังกฤษ | ใช้ค่าเฉลี่ยของแต่ละหน้าต่าง | w12-c05 |
| receptive field | รีเซปทิฟฟิลด์ | ใช้คำภาษาอังกฤษ | บริเวณของภาพต้นฉบับที่มีผลต่อเอาต์พุตหนึ่งค่า | w12-c06 |
| ReLU | — | ใช้คำภาษาอังกฤษ | activation ที่เปลี่ยนค่าลบเป็น 0 และคงค่าบวกไว้ | w12-c07 |
| flatten | — | ใช้คำภาษาอังกฤษ | จัดเรียงค่าใหม่เป็นเวกเตอร์ยาวหนึ่งเส้น โดยไม่เพิ่มน้ำหนัก | w12-c07 |
| fully connected (dense) layer | ฟูลลี่คอนเนคเตอร์ | ใช้คำภาษาอังกฤษ | ชั้นที่ทุกอินพุตเชื่อมกับทุกเอาต์พุต ใช้เป็นส่วนหัวจำแนก | w12-c07 |
| batch normalization (BatchNorm) | แบตช์นอร์ม, แบชนอม | ใช้คำภาษาอังกฤษ | ปรับ activation ด้วยค่าเฉลี่ยและส่วนเบี่ยงเบนมาตรฐานของ batch แล้วใช้ scale และ shift ที่เรียนรู้ | w12-c08 |
| 1×1 convolution | หนึ่งคูณหนึ่งคอนโวลูชั่น | ใช้คำภาษาอังกฤษ | filter ขนาด 1×1 ที่ผสมทุกช่องสัญญาณ ณ ตำแหน่งเดียว | w12-c09 |
| VGG | วีจีจี | ใช้คำภาษาอังกฤษ | สถาปัตยกรรมที่ซ้อนชั้น 3×3 ต่อกันเป็นลำดับ | w12-c10 |
| Inception | อินเซปชัน | ใช้คำภาษาอังกฤษ | บล็อกที่มี filter หลายขนาดทำงานขนานกัน แล้วต่อผลลัพธ์ตามช่องสัญญาณ | w12-c10 |
| ResNet | เรสต์เน็ต, เลสเน็ต | ใช้คำภาษาอังกฤษ | สถาปัตยกรรมที่ใช้ residual connection ในทุกบล็อก | w12-c10 |
| residual (skip) connection | เรสซิเดลคอนเน็กชัน, สกิปคอนเนคชั่น | ใช้คำภาษาอังกฤษ | ทางลัดที่นำอินพุตของบล็อกมาบวกกับผลลัพธ์ของบล็อก | w12-c11 |
| transfer learning | ทรานส์เฟอร์เลิร์นนิ่ง | การเรียนรู้แบบถ่ายโอน | นำโมเดลที่ฝึกกับงานหนึ่งมาปรับใช้กับอีกงานหนึ่ง | w12-c12 |
| pretrained model | พรีเทรนโมเดล | โมเดลที่ฝึกไว้แล้ว | โมเดลที่มีน้ำหนักจากการฝึกบนข้อมูลชุดใหญ่มาก่อน | w12-c12 |
| fine-tuning | — | ใช้คำภาษาอังกฤษ | ฝึกน้ำหนักของ backbone ต่อด้วยข้อมูลของงานใหม่ | w12-c12 |
| freezing the backbone | — | การตรึงน้ำหนัก | ไม่ปรับน้ำหนักของ backbone และฝึกเฉพาะส่วนหัวใหม่ | w12-c12 |

## Source decisions

The captioned convolution puzzles occasionally garble channel counts. Physical pages 14–23 show the geometry and filter depth. Page 25's Gaussian wording describes standardization too broadly. Scaling and centering can preserve a two-peaked distribution. The general receptive-field recurrence is supplemental to the p. 24 diagram. Architecture names support recognition of mechanisms. The lecturer’s theory-only/no-coding statement covers their own 20-question neural-network and CNN portion, including architecture, loss, training, regularization, shapes, learned parameters and receptive field (T 624–630; P 75; K §13). The whole final is student-reported to have no coding questions. The historical timeline, lab walkthrough and architecture benchmarks stay in the sources for further reading.
