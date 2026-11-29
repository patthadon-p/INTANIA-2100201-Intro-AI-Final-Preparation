# Week 10 · Finding patterns in unlabelled water-quality data

[Deck index](./README.md) · [Knowledge pool and worked cases](../../week-10-unsupervised-learning-and-clustering/knowledge-pool.md) · [Lecture transcript](../../week-10-unsupervised-learning-and-clustering/video_transcript.txt) · [Lecture PDF](../../week-10-unsupervised-learning-and-clustering/lecture-slide.pdf) · [Friend’s recap, §§5 and 13](../../2100201_Final_Exam_Knowledge_Base.md)

**Opening · `w10-title`**
**“How would you group 720 river-monitoring sites for follow-up?”** Plot the 720 synthetic sites on standardized conductivity and turbidity. The input panel names one monitoring project, 720 unlabelled sites and six original sensor measurements. The band reads **Group similar sites · Represent their readings**, and the caption says the same observations can support different comparisons. T 1–115; P 2–10; K §5.1; S.

## Main storyboard

The chapter follows one synthetic dataset of 720 monitoring sites through K-Means, PCA and t-SNE, and a second dataset of 480 curved points through hierarchical clustering. Both are fixed fixtures (see Source decisions). The rows are in teaching order. The route IDs keep their earlier topics, so `w10-c13`, `w10-c14` and `w10-c15` sit between older routes. Evidence uses T for transcript lines, P for one-based physical PDF pages, K for the secondary recap, and S for invented data, interactions or explanatory notation. Each interaction has Reset, and every drag has a keyboard or typed equivalent. Selecting a point or typing a site ID (for example W321) follows that site across views.

| ID | On-screen headline | Visual and first view | Action and reveal | Evidence |
| --- | --- | --- | --- | --- |
| w10-c01 | One dataset, two questions | The 720 sites on standardized conductivity and turbidity. The input panel lists the selected site's six readings, W321 by default: conductivity 301.21 µS/cm, turbidity 14.12 NTU, temperature 21.61 °C, dissolved oxygen 8.22 mg/L, pH 7.49 and nitrate 2.08 mg/L. Start on **Original scatter**. | **Group** colors four K-Means clusters (W321 → cluster 1). **Swap cluster IDs** renames the clusters while every membership stays. **Project** places the same site at its PCA coordinates, W321 → (−0.74, 0.12). | T 86–119, 1270–1295; P 2–10, 78–80; K §5.1; S |
| w10-c02 | Assign each point to a center | The same scatter with four numbered centers from Start 1 and the memberships hidden. W321 shows its squared distances to its two nearest centers, C2 0.12 and C4 1.12. | Predict the nearest center, then **Assign points** colors all 720 sites. Drag a center, move its handle with the arrow keys, or type x and y. The distances update at once, and the colors on the next **Assign points**. Notes keep the hand check: point (1, 1) has squared distances 2 and 10 to centers (0, 0) and (4, 2). | T 175–245; P 12–15; K §5.2; S |
| w10-c03 | Move each center to its group mean | The assigned groups of 298, 163, 90 and 169 sites, with inertia 643.98. | **Move to means** shows each old center, its group mean and the move while memberships stay fixed. Inertia falls to 459.4. **Assign points** then counts the memberships that change. **Next iteration** reassigns and moves again: 97 change, the groups become 292, 76, 132 and 220, and inertia goes from 420.72 to 405.43. Notes keep the hand check: sites 0 and 2 average to 1, which cuts their squared distances from 4 to 2. | T 175–193, 246–325; P 13–19; K §5.2; S |
| w10-c13 | Inertia counts squared distances | A trial view with memberships held fixed. The band shows the selected site's squared distance to its center, its group's subtotal and the total inertia. | **Typical point** selects the median contribution and **Distant point** the largest: after **Move to means**, W293 contributes 6.42 to the C3 subtotal of 51.02. Dragging a center is a trial with fixed memberships; **Move to means** gives the fitted update. Notes keep the two-point check: for (0, 0) and (2, 2), moving the center from (0, 0) to (1, 1) cuts inertia from 8 to 4. | T 175–325; P 13–19; K §5.2; S |
| w10-c14 | Starting centers change the result | **Start 1** and **Start 2**, two fixed starting layouts on the same scatter, beside an inertia-by-step chart. Start 1 begins at 643.98 and Start 2 at 641.35. | Step with **Assign points**, **Move to means** and **Next iteration**, or **Run to stability**. Start 1 settles at 348.08 and Start 2 at 280.25. Both stop changing, yet one fit is better, so restarts help and a stable result is not necessarily the best one. | T 246–325, 540–587; P 13–19, 29–35; K §5.2; S |
| w10-c05 | Read the elbow on the scatter | A k = 3 fit of the 720 sites beside the inertia curve for k = 1 to 10. Each point on the curve is the best of 12 fixed starts, plus a warm start after k = 1. | Choose k to update the scatter, the group sizes, the inertia and the drop from k − 1 (k = 3: inertia 386.88, drop 453.01). **Curved groups** switches to the 480-point set, whose curve bends less clearly. Notes keep the four-site curve 68, 4, 2, 0 for the check, and define silhouette and ARI. | T 325–351, 540–587, 685–716; P 19, 29–35, 42; K §5.2; S |
| w10-c04 | Scaling can change the assignments | The sites in raw units, with means 497.36 µS/cm and 13.45 NTU and SDs 180.58 and 4.65. Site W001 is nearest center 3; its squared contributions are 410.873 and 121.22. | **Standardize** divides each feature's difference by its SD. W001's contributions become 0.146 and 0.208, and it moves to center 4. Both fits start from the same site IDs, and inertia is compared only within one scaling. Notes keep the hand check: raw squared distances 400 and 4 become 0.25 and 4. | T 716–778; P 42–45; K §5.2; S |
| w10-c06 | Linkage changes which groups merge | The 480 curved points with their 12 bridge points ringed, the two groups joined at one merge, and that merge on a dendrogram. Start with **Single** at merge 476 (height 0.1555). | **Single**, **Complete** or **Average** light the closest pair, the farthest pair or all cross pairs, and give that rule's merge height (0.1555, 2.6804 and 1.5366 at merge 476). **Earlier merge** and **Later merge** step through the tree. Notes keep the hand check: cross-pair distances 6 and 8 give 6, 8 and 7, and describe centroid and Ward linkage. | T 825–868, 923–951, 1087–1106; P 50–56, 66–69; K §5.3; S |
| w10-c07 | Cut the tree and inspect the groups | The single-linkage tree of all 480 points, condensed below the cut, beside the scatter. Start at three groups (cut 0.16111: 451, 28 and 1 points). | Choose 6, 5, 4, 3 or 2 groups and a **Linkage** rule; a merge exactly at the cut counts as joined. **Compare K-Means** shows a K-Means fit with the same number of groups, which divides the curves differently. Each linkage gives height its own meaning. | T 845–922; P 51–55; K §5.3; S |
| w10-c08 | Rotate an axis to capture more spread | The centered conductivity–turbidity scatter with a projection axis at 0° and eight highlighted projections. The sample variance of all 720 projected scores is 1. | Rotate the axis with the slider or arrow keys and watch the projected sample variance. **Reveal PC1 and PC2** sets PC1 at 45° (variance 1.075) and draws PC2 perpendicular to it. | T 1400–1448, 1527–1547; P 88–96; K §5.4; S |
| w10-c09 | Six measurements become two scores | All 720 sites on PC1 and PC2 beside the six signed PC1 coefficients. The input panel lists W321's standardized values and the term each contributes to its PC1 score. | The terms add to W321's PC1 score, −0.736. **Reverse PC1** negates every coefficient, term and score together (0.736). The plot shows the first two of six scores. | T 1465–1537; P 92–96; K §5.4; S |
| w10-c10 | Decide how much variance to keep | The PC1–PC2 scatter beside the six-component scree chart with its cumulative curve. W321's standardized profile sits beside its reconstruction. Start with two components: 73% retained. | Choose 1 to 6 components to update the retained share and the reconstruction. Notes keep the check's separate example: 72% + 18% = 90% measures retained spread and says nothing about causes. | T 1538–1585; P 94–97; K §5.4; S |
| w10-c11 | t-SNE maps local similarities | W321's conditional affinities to its nearest input neighbors beside a computed t-SNE map of all 720 sites (perplexity 30, seed 11). The original and map neighbors overlap 9 of 10. | **Show local affinities** turns W321's input distances into conditional affinities; the map is fitted to keep strong affinities close. Notes describe the symmetric input affinities, the heavy-tailed map distribution and the neighbor-overlap diagnostic. | T 1752–1836, 1890–1917, 2045–2102; P 124–129, 145–150; K §5.5; S |
| w10-c15 | Change one t-SNE setting at a time | Two maps of the same sites at perplexity 30, with seeds 11 and 29. W321 keeps all 10 map neighbors across them. | Change the **Perplexity** (5, 30 or 60) or the **Starting seed**, one factor at a time. **Stable example** and **Fragile example** pick calculated cases: W404 shares only 1 of 10 neighbors across the two seeds. Map axes are unitless; island gaps and sizes carry no physical meaning. | T 1890–1917, 2045–2102; P 124–129, 145–150; K §5.5; S |
| w10-c12 | Check the readings behind the map | The PCA and t-SNE maps with W321's nearest neighbor ringed in each (W516 and W612), beside W321's and W612's original readings. | Choose a job: **Sampling groups** (K-Means), **Nested groups** (dendrogram), **Variance retained** (PCA) or **Explore neighbors** (t-SNE). The two maps share 1 of W321's 10 neighbors, and the original distances to their nearest neighbors are 1.46 and 0.65, so check the profiles before trusting either map. | T 825–853, 1270–1295, 2045–2102; P 10–13, 50–55, 78–80, 124–129; K §§5.1–5.5; S |

**Conclusion · `w10-summary`**
**“Choose the comparison, then check the readings.”** A table follows W321 across the four views: K-Means puts it in group 1 at k = 4, a complete-linkage tree on standardized conductivity and turbidity puts it in group 1 at a four-group cut, PC1 and PC2 retain 73%, and its nearest t-SNE neighbor is W612. The band reads **Compare groups or coordinates, then verify the original readings**. Takeaway: “Return to the measured profile when making a sampling decision.” T 86–119, 1538–1585, 2045–2102; P 6–10, 51–55, 97, 124–129; K §5; S.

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

### w10-q07 · Answer D · Revisit w10-c15, w10-c12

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
| perplexity | — | perplexity | ค่าที่ควบคุมขนาดเพื่อนบ้านโดยประมาณในข้อมูลเดิม | w10-c15 |

## Source decisions

- The supplied 160-page PDF carries the 2110574 course label. The file position matters: physical P 19 shows footer 20, P 78 shows 81, and P 124 shows 127. Use **Principal Component Analysis**, as on P 79. How many final questions cover Week 10 is unconfirmed.
- P 14 describes Euclidean distance. P 15 sums squared coordinate differences and repeats some labels. For the displayed point A, squared distances to centers 1/2/3 are 81/11/51. Euclidean distances are 9/√11/√51. Both rankings choose center 2. Inertia specifically sums squared distances.
- P 94 loosely equates the largest projected sum of squares with the eigenvalue. For centered data with sample covariance, PC variance equals the covariance eigenvalue, projected SS/(n−1), as P 97 calculates. A shared normalization cancels in variance ratios.
- P 129 associates larger perplexity with broader neighborhoods. T 2045–2102 limits interpretation of axes, island size and separation. Settings can change nearby points too. Inspect whether neighbors repeat, then verify original features.
- The lessons use two synthetic fixtures from `deck/tools/generate_week10_data.py`, stored in `deck/src/weeks/week-10/data.json`. The 720 monitoring sites (seed 1041) have six features and hidden generating groups of 270, 210, 150 and 90. The 480 curved points (seed 1067) include 12 bridge points. Standardization subtracts each feature's mean and divides by its sample SD. K-Means uses Lloyd's algorithm with 12 k-means++ starts. The t-SNE maps use perplexity 5, 30 or 60 and seeds 11 or 29. The checks still use the earlier small examples (sites 0, 2, 8, 10; cross-pair distances 6 and 8; variance shares 72%, 18% and 10%), which now appear in the Notes of the lessons they revisit.
- The Iris, wine, stock, eigenfaces and digit walkthroughs remain in the sources. The storyboard uses invented monitoring sites to rehearse their operations. No programming assignment or exam coverage follows from these substitutions.
