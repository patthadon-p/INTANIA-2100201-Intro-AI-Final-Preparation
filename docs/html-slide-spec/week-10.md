# Week 10 · Finding patterns in unlabelled water-quality data

[Deck index](./README.md) · [Knowledge pool and worked cases](../../week-10-unsupervised-learning-and-clustering/knowledge-pool.md) · [Lecture transcript](../../week-10-unsupervised-learning-and-clustering/video_transcript.txt) · [Lecture PDF](../../week-10-unsupervised-learning-and-clustering/lecture-slide.pdf) · [Friend’s recap, §§5 and 13](../../2100201_Final_Exam_Knowledge_Base.md)

**Opening · `w10-title`**  
**“Four river sites. No labels. Two ways to compare them.”** Show four monitoring cards A–D on a strip with one scaled sensor reading each, `0, 2, 8, 10`. Place a bracket marked *group* and a pair of axes marked *represent* below the strip. Highlight the same site B in both. Carry these letter labels through the deck. T 1–115; P 2–10; K §5.1; S.

## Main storyboard

Evidence uses T for transcript lines, P for one-based physical PDF pages, K for the secondary recap, and S for invented readings, interactions or explanatory notation. Each control starts in its stated first view. Provide Reset and keyboard-selectable stops for every draggable or hoverable item.

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w10-c01 | One site can have a group and a coordinate | Four rows of unlabelled measurements, columns for conductivity and dissolved oxygen. A site ID follows its row into two empty outputs. | Select **Group** to show cluster IDs. Select **Project** to place one dot per site on a two-axis view. Swapping group IDs preserves every membership. | T 86–119, 1270–1295; P 2–10, 78–80; K §5.1; S |
| w10-c02 | Assign each site to its nearest center | On the opening number line, mark centers at 0 and 8 with hollow diamonds. Highlight site B at 2 and draw its two distance segments. | Toggle **Distance / Squared distance**. B’s values change from 2 and 6 to 4 and 36. Select either center to inspect its distance. **Reveal assignments** shows A/B at center 0 and C/D at center 8. | T 175–245; P 12–15; K §5.2; S |
| w10-c03 | The mean moves between sites | Keep assignments visible. Add one movable diamond and two dot-to-center segments per group. First view shows inertia 8, the sum of the four squared distances. | Move each center to its group mean using drag or step buttons. Reveal 1 and 9, four unit segments, inertia 4. **Assign again** reproduces the groups. Other starting centers can reach other solutions. | T 175–193, 246–325; P 13–19; K §5.2; S |
| w10-c04 | Units can change the nearest neighbor | Two candidates differ from a reference site in conductivity (µS/cm) and temperature (°C). Show A’s differences (20, 0) and B’s (0, 2). | Toggle **Raw / Standardized**. Raw squared distances give 400 vs 4, favoring B. Divide differences by reference SDs (40, 1) to get 0.25 vs 4, favoring A. Caption the SDs and show each feature’s contribution. | T 716–778; P 42–45; K §5.2; S |
| w10-c05 | Extra centers always have a cost in complexity | Put a group strip beside a blank elbow chart. Use the four opening values, with the best inertia precomputed at each k. | Step through k = 1, 2, 3, 4. Plot 68, 4, 2, 0 and highlight the large first drop. Reveal **Silhouette** (cohesion and separation, −1 to 1) and **ARI** (agreement with independent labels, if available). An elbow suggests a choice. | T 325–351, 540–587, 685–716; P 19, 29–35, 42; K §5.2; S |
| w10-c06 | Linkage defines the next merge | Three sites from the strip sit at 0, 2, 8. All start as singletons. Animate the first join (0, 2) at height 2. Leave cross-pair distances 8 and 6 visible. | Select **Single**, **Complete** or **Average** to light the contributing pair(s) and give next heights 6, 8 or 7. Add captions for centroid (distance between means) and Ward (smallest increase in within-group squared error). | T 825–868, 923–951, 1087–1106; P 50–56, 66–69; K §5.3; S |
| w10-c07 | A horizontal cut selects a grouping | Draw the single-linkage tree for 0, 2, 8, 10. A/B and C/D join at height 2, then the two groups join at 6. Play A/B first to break the tie consistently. | Move the cut among 1, 4 and 7. Trace the branches to show 4, 2 and 1 groups. **Flip branch** swaps leaf order while the same labels stay connected at the same heights. | T 845–922; P 51–55; K §5.3; S |
| w10-c08 | Rotate an axis to capture the most variation | On centered, scaled conductivity and dissolved-solids axes, place three toy sites at (−1,−1), (0,0), (1,1). Start a projection line horizontally through the origin. | Rotate to 0°, 45° or 135°. Draw perpendicular drops. Sample variances of projected scores are 1, 2 and 0. Mark 45° as PC1 and draw the perpendicular PC2. | T 1400–1448, 1527–1547; P 88–96; K §5.4; S |
| w10-c09 | A direction belongs to a component. A score belongs to a site. | Keep the toy plot at 45°. Label PC1’s unit direction (1/√2, 1/√2) and mark the origin on its projected ruler. | Select the upper site (1,1). Reveal its signed score √2 along the ruler. **Reverse axis** negates the coefficients and all scores together while preserving projected positions in the original plot. | T 1465–1537; P 92–96; K §5.4; S |
| w10-c10 | Read the fraction of variance retained | A scree chart starts with the PDF’s component variances 15 and 3. The denominator strip contains all 18 units. | Select PC1 to shade 15/18 ≈ 83%. Switch to the pool example with shares 72%, 18%, 10%. Selecting the first two retains 90% and leaves 10% in the omitted direction. | T 1538–1585; P 94–97; K §5.4; S |
| w10-c11 | t-SNE redraws neighborhoods in two dimensions | Show two fixed illustrative layouts of 24 labelled sites and an original-feature neighbor list for B. Start at perplexity 5 with A, C and D beside B in both layouts, with the group in different corners. | Focus B, then switch **Start 1 / 2** to trace its three recurring neighbors. Switch perplexity from 5 to 12 to highlight a broader spread of neighbor weights in the input view. Store all four schematic layouts. Label perplexity as an effective neighborhood size and keep map axes unitless. | T 1752–1836, 1890–1917, 2045–2102; P 124–129, 145–150; K §5.5; S |
| w10-c12 | The field job determines what you need | Four job cards sit beside four thumbnails from the deck. Start with “Assign routine sampling groups” and the k-center strip. | Select a job card to reveal its output: fixed-k groups use K-Means, nested groups use a dendrogram, a compact linear summary uses PCA, and a neighbor map uses t-SNE. The map card also opens B’s original readings for comparison. | T 825–853, 1270–1295, 2045–2102; P 10–13, 50–55, 78–80, 124–129; K §§5.1–5.5; S |

**Conclusion · `w10-summary`**  
**“Choose the comparison, then check the readings.”** One source table feeds two branches. *Group* leads to the k-center strip and cut tree. *Represent* leads to a PCA variance bar and B’s t-SNE neighbor list. All four point back to the same field measurements. Takeaway: “A model can suggest which sites to compare. The original measurements help explain their similarities.” T 86–119, 1538–1585, 2045–2102; P 6–10, 51–55, 97, 124–129; K §5; S.

## Conceptual exercises

### w10-q01 · Answer C · Revisit w10-c01

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | แผนที่สองฉบับใช้เลขกลุ่มต่างกัน แต่สถานีที่อยู่ด้วยกันในแผนที่หนึ่งยังอยู่ด้วยกันในอีกแผนที่ สิ่งใดเปลี่ยนไป | Two maps use different group numbers, but the same sites stay together. What changed? |
| A | ค่าที่วัดได้ของแต่ละสถานี | The measurements at each site |
| B | จำนวนสถานีในแต่ละกลุ่ม | The number of sites in each group |
| C | เลขที่ใช้เรียกแต่ละกลุ่ม | The numbers used to name the groups |
| D | คู่สถานีที่อยู่กลุ่มเดียวกัน | Which pairs of sites share a group |
| Why C | เลขกลุ่มเป็นชื่อที่ใช้เรียกกลุ่ม การเปลี่ยนเลขโดยคงสมาชิกเดิมไว้ให้ผลการจัดกลุ่มเหมือนเดิม | A group number is a label. Renaming the groups leaves the same sites together. |
| If A | การเปลี่ยนเลขกลุ่มไม่เปลี่ยนค่าที่วัดได้ของสถานี | Renaming a group leaves the site readings unchanged. |
| If B | ทุกกลุ่มยังมีสมาชิกชุดเดิม จึงมีจำนวนสถานีเท่าเดิม | Each group still contains the same sites and therefore has the same size. |
| If D | คู่สถานีที่อยู่ด้วยกันยังเหมือนเดิม เปลี่ยนเฉพาะชื่อกลุ่ม | The same pairs remain together. The group labels changed. |

### w10-q02 · Answer A · Revisit w10-c03

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ใน K-Means สถานีมีค่าที่ 0 กับ 2 ทำไมจุดศูนย์กลางของกลุ่มจึงอยู่ที่ 1 ได้ | In K-Means, sites are at 0 and 2. Why can their center sit at 1? |
| A | ค่าเฉลี่ยของสมาชิกอยู่ที่ 1 และให้ผลรวมระยะทางกำลังสองต่ำสุด | The member mean is 1 and minimizes the sum of squared distances |
| B | จุดศูนย์กลางต้องตรงกับสถานีหนึ่งแห่ง และ 1 คือค่าที่ปัดเศษแล้ว | The center must be a site, and 1 is the rounded reading |
| C | จุดศูนย์กลางคือผลรวมของสมาชิกหารด้วยจำนวนกลุ่มทั้งหมด | The center is the sum of member values divided by the number of groups |
| D | จุดศูนย์กลางเลือกจากสถานีที่อยู่ไกลที่สุดจากกลุ่ม | The center is the site farthest from the group |
| Why A | ค่าเฉลี่ยคือ (0 + 2)/2 = 1 เมื่ออยู่ที่ 1 ผลรวมระยะทางกำลังสองเป็น 1 + 1 = 2 เทียบกับ 4 เมื่ออยู่ที่ 0 | The mean is (0 + 2)/2 = 1. The squared distances sum to 1 + 1 = 2 there, versus 4 at center 0. |
| If B | centroid เป็นค่าเฉลี่ยของพิกัด จึงอยู่ระหว่างตำแหน่งที่วัดได้ | A centroid is an average of coordinates and can lie between measured values. |
| If C | ให้หารด้วยจำนวนสมาชิกในกลุ่มนั้น กลุ่มนี้มีสมาชิกสองสถานี | Divide by the number of members in this group, which is two. |
| If D | การอัปเดต centroid ใช้ค่าเฉลี่ยของสมาชิกในกลุ่ม | A centroid update uses the mean of the sites assigned to its group. |

### w10-q03 · Answer D · Revisit w10-c04

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | หลังปรับค่าการนำไฟฟ้าและอุณหภูมิให้เป็นมาตรฐาน สถานีที่ใกล้ที่สุดเปลี่ยนไป เพราะอะไร | After standardizing conductivity and temperature, the nearest site changes. Why can that happen? |
| A | การปรับมาตรฐานเปลี่ยนค่าที่เครื่องมือวัดจริง | Standardization changes the original instrument readings |
| B | การปรับมาตรฐานคูณระยะทางทุกคู่ด้วยตัวเลขเดียวกัน | Standardization multiplies all distances by one common factor |
| C | การปรับมาตรฐานจัดกลุ่มสถานีตามชื่อก่อนวัดระยะทาง | Standardization groups sites by name before measuring distance |
| D | การหารแต่ละตัวแปรด้วย SD ของตัวเองเปลี่ยนส่วนที่ตัวแปรนั้นมีต่อระยะทาง | Dividing each feature by its own SD changes its contribution to distance |
| Why D | ผลต่างแต่ละตัวแปรถูกหารด้วย SD ของตัวเอง ค่าที่วัดจริงคงเดิม แต่สัดส่วนที่ใช้คำนวณระยะเปลี่ยนได้ | Each feature difference is divided by its own SD. The original readings stay the same, but distance contributions can change. |
| If A | ค่าที่วัดยังเหมือนเดิม ขั้นตอนนี้เปลี่ยนสเกลที่ใช้เปรียบเทียบ | The observed readings stay the same. The comparison uses a different scale. |
| If B | แต่ละตัวแปรใช้ SD ของตัวเอง คู่สถานีที่ต่างกันคนละตัวแปรจึงได้รับผลไม่เท่ากัน | The SD differs by feature, so pairs that differ on different features can be affected differently. |
| If C | การคำนวณนี้ใช้ค่าการนำไฟฟ้าและอุณหภูมิ ชื่อสถานีใช้ระบุตัวอย่าง | The calculation uses conductivity and temperature. Site names identify the samples. |

### w10-q04 · Answer B · Revisit w10-c05

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | สถานีสี่แห่งให้ inertia เป็น 0 เมื่อ k = 4 เหตุใดวิศวกรอาจเลือก k = 2 | Four sites give zero inertia at k = 4. Why might an engineer still choose k = 2? |
| A | k = 2 ให้ inertia ต่ำกว่า k = 4 | k = 2 has lower inertia than k = 4 |
| B | k = 2 ลด inertia ได้มากและยังรวมสถานีให้ใช้แผนเก็บตัวอย่างร่วมกันได้ | k = 2 captures most of the drop and gives sites shared sampling groups |
| C | k = 4 ใช้ไม่ได้เมื่อจำนวนกลุ่มเท่ากับจำนวนสถานี | k = 4 is invalid when the number of groups equals the number of sites |
| D | กราฟ elbow รับประกันว่า k = 2 เป็นค่าที่ดีที่สุดสำหรับทุกชุดข้อมูล | An elbow chart guarantees k = 2 is best for every dataset |
| Why B | inertia ลดจาก 68 ที่ k = 1 เป็น 4 ที่ k = 2 ส่วน k = 4 ให้ศูนย์ด้วยการให้ศูนย์กลางของตัวเองแก่ทุกสถานี | Inertia falls from 68 at k = 1 to 4 at k = 2. At k = 4 it reaches zero by giving every site its own center. |
| If A | ในตัวอย่างนี้ k = 2 ให้ 4 และ k = 4 ให้ 0 | Here k = 2 gives 4 and k = 4 gives 0. |
| If C | ให้หนึ่งศูนย์กลางต่อสถานีได้ แต่จะไม่ได้กลุ่มที่มีสถานีอยู่ร่วมกัน | One center per site is possible, but then no sites share a group. |
| If D | elbow ช่วยชี้ค่าที่ควรลอง ผลขึ้นกับข้อมูลและงานที่ต้องทำ | An elbow suggests a candidate. The choice depends on the data and the job. |

### w10-q05 · Answer C · Revisit w10-c06, w10-c07

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | สถานีที่มีค่า 0 กับ 2 รวมกลุ่มแล้ว เมื่อตัด dendrogram ที่ความสูง 7 ถ้าเปรียบเทียบ single กับ complete สถานีค่า 8 จะอยู่กลุ่มเดียวกันในวิธีใด | Sites 0 and 2 have merged. At cut height 7, which method joins site 8, single or complete linkage? |
| A | ทั้ง single และ complete | Both single and complete |
| B | เฉพาะ complete | Complete only |
| C | เฉพาะ single | Single only |
| D | ทั้ง single และ complete ยังแยกสถานี 8 ไว้ | Neither single nor complete |
| Why C | single ใช้ระยะที่ใกล้ที่สุดคือ 6 จึงรวมก่อนถึงรอยตัด ส่วน complete ใช้ระยะที่ไกลที่สุดคือ 8 จึงยังแยกอยู่ | Single uses the nearest distance, 6, which falls below the cut. Complete uses the farthest distance, 8, above the cut. |
| If A | complete รวมที่ 8 ซึ่งอยู่สูงกว่ารอยตัด | Complete joins at 8, above the cut. |
| If B | single ใช้ 6 และ complete ใช้ 8 จึงมีเพียง single ที่อยู่ต่ำกว่ารอยตัด | Single uses 6 and complete uses 8. Only single falls below the cut. |
| If D | สำหรับ single จุด 8 อยู่ห่างจุด 2 เพียง 6 จึงรวมก่อนถึงรอยตัด | Under single linkage the gap from 8 to 2 is 6, so the merge occurs below the cut. |

### w10-q06 · Answer A · Revisit w10-c08, w10-c10

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | PCA สองแกนเก็บความแปรปรวนได้ 90% ตัวเลขนี้บอกอะไรเกี่ยวกับแหล่งมลพิษ | Two PCA components retain 90% of variance. What does this tell us about pollution sources? |
| A | บอกสัดส่วนความแปรปรวนที่เก็บไว้ ส่วนแหล่งมลพิษต้องตรวจจากหลักฐานอื่น | It measures retained spread. Identifying a source takes other evidence |
| B | ยืนยันว่าแหล่งมลพิษสองแห่งเป็นสาเหตุของความแปรปรวน | It confirms two pollution sources cause the spread |
| C | บอกว่า 90% ของสถานีอยู่ใกล้แหล่งมลพิษ | It shows that 90% of sites are near a source |
| D | บอกว่า PCA ระบุชนิดมลพิษได้ถูกต้อง 90% | It gives PCA 90% accuracy at identifying pollutant types |
| Why A | 90% คือสัดส่วนความแปรปรวนของตัวแปรที่นำมาวิเคราะห์ซึ่งสองแกนเก็บไว้ การสรุปแหล่งมลพิษต้องใช้ข้อมูลภาคสนามเพิ่มเติม | 90% is the fraction of the selected features’ variance preserved by the two axes. A source claim needs additional field evidence. |
| If B | จำนวนองค์ประกอบหลักเป็นจำนวนทิศทางที่ใช้สรุปข้อมูล | The number of components counts the directions used to summarize the data. |
| If C | ตัวหารคือความแปรปรวนรวมของข้อมูล จึงไม่ได้คำนวณจากจำนวนสถานีใกล้แหล่งมลพิษ | The denominator is the data’s total variance. It does not count stations near a source. |
| If D | ค่านี้มาจากสัดส่วนความแปรปรวน ไม่มีการนับคำทำนายที่ถูกต้อง | This value comes from a variance ratio, with no count of correct predictions. |

### w10-q07 · Answer D · Revisit w10-c11, w10-c12

| Part | ไทย (default) | English |
| --- | --- | --- |
| Prompt | ในภาพ t-SNE สองภาพ สี่สถานียังเป็นเพื่อนบ้านกัน แต่ย้ายไปคนละมุม ควรตรวจข้อมูลอะไรต่อ | Four sites stay neighbors in two t-SNE views, but move to a different corner. What would you inspect next? |
| A | ระยะทางจริงจากกลุ่มหนึ่งไปยังอีกกลุ่มจากแกนในภาพ | Physical distances between islands using the plot axes |
| B | พื้นที่จริงของกลุ่มสถานีจากขนาดของกลุ่มจุด | Physical footprint from the size of the plotted island |
| C | ทิศทางการไหลของน้ำจากมุมที่กลุ่มย้ายไป | Flow direction from the corner the island moved toward |
| D | ค่าที่วัดได้จริงของทั้งสี่สถานีเพื่อดูว่าคล้ายกันด้านใด | The four sites’ measured profiles to see how they are similar |
| Why D | การเป็นเพื่อนบ้านกันซ้ำชี้ว่าควรกลับไปเปรียบเทียบค่าที่วัด ตำแหน่งและระยะบนแผนภาพไม่มีหน่วยทางกายภาพ | The recurring neighborhood suggests checking the measured profiles. Positions and distances on the map carry no physical units. |
| If A | ระยะระหว่างกลุ่มในภาพไม่มีหน่วยระยะทางจริง ให้ดูค่าที่วัดหรือพิกัดภาคสนาม | Distances between islands have no physical units. Use readings or field coordinates for those comparisons. |
| If B | ขนาดกลุ่มจุดไม่ใช่ขนาดพื้นที่ภาคสนาม จึงควรตรวจข้อมูลเดิม | Island size does not measure the area covered by the sites. Check the underlying data. |
| If C | แกนของ t-SNE ไม่มีความหมายเป็นทิศทางการไหล | t-SNE axes do not represent flow direction. |

## Terms · คำศัพท์

The Thai column gives the wording used in this deck. The lecture terms are cross-referenced in the storyboard above.

| English term | Heard in lecture | Thai wording | คำอธิบาย | First slide |
| --- | --- | --- | --- | --- |
| cluster | — | กลุ่ม | ชุดสถานีที่ถูกจัดให้อยู่ด้วยกันตามเกณฑ์ความคล้าย | w10-c01 |
| projection | — | การฉายข้อมูล | การแทนข้อมูลด้วยพิกัดในปริภูมิใหม่ | w10-c01 |
| centroid | — | จุดศูนย์กลางกลุ่ม | ค่าเฉลี่ยพิกัดของสมาชิกกลุ่มใน K-Means | w10-c02 |
| Euclidean distance | — | ระยะทางแบบยูคลิด | รากที่สองของผลรวมกำลังสองของผลต่างแต่ละพิกัด | w10-c02 |
| inertia | — | ผลรวมระยะทางกำลังสองภายในกลุ่ม | ผลรวมระยะทางกำลังสองจากแต่ละจุดถึง centroid ของกลุ่มตนเอง | w10-c03 |
| standardization | — | การปรับให้เป็นมาตรฐาน | ลบค่าเฉลี่ยและหารด้วยส่วนเบี่ยงเบนมาตรฐานแยกตามตัวแปร | w10-c04 |
| elbow | — | จุดศอก | ตำแหน่งบนกราฟที่การเพิ่ม k เริ่มลด inertia ได้น้อยลง | w10-c05 |
| silhouette | — | silhouette | คะแนนตั้งแต่ −1 ถึง 1 ที่เปรียบเทียบความแน่นภายในกลุ่มกับความแยกจากกลุ่มอื่น | w10-c05 |
| adjusted Rand index (ARI) | — | ดัชนี Rand แบบปรับแก้ | เปรียบเทียบการจัดกลุ่มสองชุดโดยปรับการตรงกันที่อาจเกิดจากความบังเอิญ | w10-c05 |
| linkage | — | เกณฑ์วัดระยะระหว่างกลุ่ม | กติกาเลือกว่าจะใช้ระยะใดเมื่อรวมกลุ่มแบบลำดับชั้น | w10-c06 |
| dendrogram | — | แผนผังต้นไม้แสดงการรวมกลุ่ม | กิ่งและความสูงแสดงว่ากลุ่มใดรวมกันและรวมที่ระดับใด | w10-c07 |
| principal component | — | องค์ประกอบหลัก | ทิศทางที่ PCA เลือกเพื่อจับความแปรปรวนตามลำดับ | w10-c08 |
| component score | — | คะแนนบนองค์ประกอบหลัก | พิกัดมีเครื่องหมายของสถานีหลังฉายลงบนแกน PCA | w10-c09 |
| explained variance ratio | — | สัดส่วนความแปรปรวนที่อธิบายได้ | ความแปรปรวนบนแกนที่เลือกหารด้วยความแปรปรวนรวม | w10-c10 |
| t-SNE | — | t-SNE | วิธีสร้างแผนภาพมิติต่ำเพื่อสำรวจเพื่อนบ้านจากข้อมูลเดิม | w10-c11 |
| perplexity | — | perplexity | ค่าที่ควบคุมขนาดเพื่อนบ้านโดยประมาณในข้อมูลเดิม | w10-c11 |

## Source decisions

- The supplied 160-page PDF carries the 2110574 course label. The file position matters: physical P 19 shows footer 20, P 78 shows 81, and P 124 shows 127. Use **Principal Component Analysis**, as on P 79. How many final questions cover Week 10 is unconfirmed.
- P 14 describes Euclidean distance. P 15 sums squared coordinate differences and repeats some labels. For the displayed point A, squared distances to centers 1/2/3 are 81/11/51. Euclidean distances are 9/√11/√51. Both rankings choose center 2. Inertia specifically sums squared distances.
- P 94 loosely equates the largest projected sum of squares with the eigenvalue. For centered data with sample covariance, PC variance equals the covariance eigenvalue, projected SS/(n−1), as P 97 calculates. A shared normalization cancels in variance ratios.
- P 129 associates larger perplexity with broader neighborhoods. T 2045–2102 limits interpretation of axes, island size and separation. Settings can change nearby points too. Inspect whether neighbors repeat, then verify original features.
- The Iris, wine, stock, eigenfaces and digit walkthroughs remain in the sources. The storyboard uses invented monitoring sites to rehearse their operations. No programming assignment or exam coverage follows from these substitutions.
