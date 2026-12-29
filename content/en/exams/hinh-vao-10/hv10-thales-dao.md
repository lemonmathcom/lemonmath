---
title: "Grade 10 entrance geometry: the converse of Thales and parallel lines"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: proving lines parallel with the converse of Thales."
minutes: 100
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Trong rất nhiều đề thi vào 10, ý cuối bất ngờ hỏi hai đoạn thẳng song song, trong khi hình vẽ toàn đường cao, đường kính và tứ giác nội tiếp. Lúc ấy, định lí Thalès đảo là chiếc cầu ngắn nhất: bạn chỉ cần hai tỉ số bằng nhau, và hai tỉ số ấy thường đến từ những cặp tam giác đồng dạng rất quen. Trang này cũng gom lại hai bổ đề về đường kính $AK$ và trực tâm $H$, vì chúng còn giúp bạn tính nhanh bán kính trong các ý tính toán.

## Định lí và hai bổ đề then chốt

Trong cả trang, tam giác $ABC$ nhọn nội tiếp đường tròn $(O; R)$, ba đường cao $AD$, $BE$, $CF$ cắt nhau tại trực tâm $H$.

:::theorem Định lí Thalès đảo
Cho tam giác $ABC$, điểm $M$ nằm trên cạnh $AB$ và điểm $N$ nằm trên cạnh $AC$. Nếu $\dfrac{AM}{AB} = \dfrac{AN}{AC}$ thì $MN \parallel BC$.

Trường hợp đặc biệt: khi $M$, $N$ là trung điểm của hai cạnh, $MN$ là đường trung bình nên $MN \parallel BC$ và $MN = \dfrac{BC}{2}$.
:::

:::theorem Bổ đề 1: đường kính $AK$ và hình bình hành $BHCK$
Vẽ đường kính $AK$ và gọi $L$ là trung điểm của $BC$. Khi đó $BHCK$ là hình bình hành, $L$ là trung điểm của $HK$ và $AH = 2OL$.

*Chứng minh.* Góc $\widehat{ACK}$ chắn nửa đường tròn nên $KC \perp AC$; mà $BH \perp AC$, nên $BH \parallel KC$. Tương tự, $KB \perp AB$ và $CH \perp AB$ nên $CH \parallel KB$. Vậy $BHCK$ là hình bình hành, hai đường chéo cắt nhau tại trung điểm $L$ của mỗi đường. Trong tam giác $AHK$, $OL$ nối trung điểm của $AK$ và $HK$ nên là đường trung bình, do đó $AH = 2OL$.
:::

:::theorem Bổ đề 2: $\widehat{BAD} = \widehat{CAK}$ và $AK \perp EF$
*Chứng minh.* Tam giác $ABD$ vuông tại $D$ nên $\widehat{BAD} = 90^\circ - \widehat{ABC}$. Tam giác $ACK$ vuông tại $C$ nên $\widehat{CAK} = 90^\circ - \widehat{AKC}$, mà $\widehat{AKC} = \widehat{ABC}$ (hai góc nội tiếp cùng chắn cung $AC$). Do đó $\widehat{BAD} = \widehat{CAK}$.

Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên đồng dạng, suy ra $\dfrac{AE}{AB} = \dfrac{AF}{AC}$. Hai tam giác $AEF$ và $ABC$ có tỉ số ấy và chung góc $A$, nên $\triangle AEF \backsim \triangle ABC$ (c.g.c), suy ra $\widehat{AEF} = \widehat{ABC}$. Gọi $J$ là giao điểm của $AK$ và $EF$, ta có $\widehat{AEJ} + \widehat{EAJ} = \widehat{ABC} + (90^\circ - \widehat{ABC}) = 90^\circ$, nên $\widehat{AJE} = 90^\circ$, tức $AK \perp EF$.
:::

Hệ quả hay dùng: đường tròn đi qua $A, E, H, F$ có đường kính $AH$, nên bán kính của nó bằng $\dfrac{AH}{2} = OL$. Muốn tính bán kính ấy, bạn chỉ cần tính khoảng cách từ $O$ tới $BC$.

## Cách dùng Thalès đảo trong bài thi

- Tìm một tam giác có chung một đỉnh chứa cả hai đoạn cần chứng minh song song. Chẳng hạn muốn có $PI \parallel HQ$ thì xét tam giác $AHQ$, với $P$ trên $AH$ và $I$ trên $AQ$.
- Viết hai tỉ số $\dfrac{AP}{AH}$ và $\dfrac{AI}{AQ}$, rồi đổi thành $\dfrac{AP}{AI}$ và $\dfrac{AH}{AQ}$: mỗi tỉ số mới thường là tỉ số đồng dạng của một cặp tam giác.
- Cho cả hai tỉ số cùng bằng một tỉ số trung gian, hay gặp nhất là $\dfrac{AE}{AB}$ (tỉ số đồng dạng của $\triangle AEF$ và $\triangle ABC$).
- Khi một điểm là trung điểm, hãy nghĩ ngay tới đường trung bình: đó là Thalès đảo với tỉ số $\dfrac{1}{2}$.

:::tip Nghĩ ngược trước khi viết
Bạn thử viết ra nháp: "$PI \parallel HQ \Leftarrow \dfrac{AP}{AH} = \dfrac{AI}{AQ} \Leftarrow \dfrac{AP}{AI} = \dfrac{AH}{AQ} \Leftarrow$ cả hai cùng bằng $\dfrac{AE}{AB}$". Khi chuỗi ấy dừng ở hai cặp tam giác đồng dạng quen thuộc, lời giải gần như đã xong.
:::

## Ví dụ minh họa

:::example
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$, các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Vẽ đường kính $AQ$ của đường tròn $(O)$, $AQ$ cắt cạnh $BC$ tại $I$.

a) Chứng minh bốn điểm $A, F, H, E$ cùng thuộc một đường tròn.

b) Gọi $P$ là giao điểm của $AH$ và $EF$. Chứng minh $\widehat{BAD} = \widehat{CAQ}$.

c) Chứng minh $\triangle AEP \backsim \triangle ABI$ và $PI \parallel HQ$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Đường kính AQ cắt BC tại I, AH cắt EF tại P; đoạn PI song song với HQ.](/assets/img/hinh-vao-10/ts-1.svg)

**Lời giải.**

a) Vì $BE \perp AC$ và $CF \perp AB$ nên $\widehat{AEH} = \widehat{AFH} = 90^\circ$. Hai tam giác vuông $AEH$ và $AFH$ có chung cạnh huyền $AH$, nên $E$ và $F$ cùng thuộc đường tròn đường kính $AH$. Vậy bốn điểm $A, F, H, E$ cùng thuộc đường tròn đường kính $AH$.

b) *Nghĩ ngược:* $\widehat{BAD} = \widehat{CAQ} \Leftarrow$ cùng bằng $90^\circ - \widehat{ABC} \Leftarrow \widehat{AQC} = \widehat{ABC}$.

Tam giác $ABD$ vuông tại $D$ nên $\widehat{BAD} = 90^\circ - \widehat{ABC}$. Góc $\widehat{ACQ}$ chắn nửa đường tròn nên tam giác $ACQ$ vuông tại $C$, suy ra $\widehat{CAQ} = 90^\circ - \widehat{AQC}$. Hai góc nội tiếp $\widehat{AQC}$ và $\widehat{ABC}$ cùng chắn cung $AC$ nên bằng nhau. Vậy $\widehat{BAD} = \widehat{CAQ}$.

c) *Nghĩ ngược:* $PI \parallel HQ \Leftarrow \dfrac{AP}{AH} = \dfrac{AI}{AQ} \Leftarrow \dfrac{AP}{AI} = \dfrac{AE}{AB} = \dfrac{AH}{AQ} \Leftarrow \triangle AEP \backsim \triangle ABI$ và $\triangle AEH \backsim \triangle ABQ$.

*Chứng minh $\triangle AEP \backsim \triangle ABI$.* Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên $\triangle ABE \backsim \triangle ACF$, suy ra $\dfrac{AE}{AF} = \dfrac{AB}{AC}$, tức $\dfrac{AE}{AB} = \dfrac{AF}{AC}$. Hai tam giác $AEF$ và $ABC$ có tỉ số ấy và chung góc $A$, nên $\triangle AEF \backsim \triangle ABC$ (c.g.c). Suy ra $\widehat{AEP} = \widehat{AEF} = \widehat{ABC} = \widehat{ABI}$.

Tam giác $ADC$ vuông tại $D$ nên $\widehat{EAP} = \widehat{CAD} = 90^\circ - \widehat{ACB}$. Góc $\widehat{ABQ}$ chắn nửa đường tròn nên $\widehat{BAI} = \widehat{BAQ} = 90^\circ - \widehat{AQB}$, mà $\widehat{AQB} = \widehat{ACB}$ (cùng chắn cung $AB$). Do đó $\widehat{EAP} = \widehat{BAI}$. Hai tam giác $AEP$ và $ABI$ có hai cặp góc bằng nhau nên $\triangle AEP \backsim \triangle ABI$ (g.g), suy ra $\dfrac{AP}{AI} = \dfrac{AE}{AB}$. $\quad (1)$

*Chứng minh $PI \parallel HQ$.* Hai tam giác $AEH$ và $ABQ$ có $\widehat{AEH} = \widehat{ABQ} = 90^\circ$ và $\widehat{EAH} = \widehat{BAQ}$ (cùng bằng $90^\circ - \widehat{ACB}$), nên $\triangle AEH \backsim \triangle ABQ$ (g.g). Suy ra $\dfrac{AH}{AQ} = \dfrac{AE}{AB}$. $\quad (2)$

Từ $(1)$ và $(2)$ ta có $\dfrac{AP}{AI} = \dfrac{AH}{AQ}$, tức $\dfrac{AP}{AH} = \dfrac{AI}{AQ}$. Trong tam giác $AHQ$, điểm $P$ nằm trên cạnh $AH$ và điểm $I$ nằm trên cạnh $AQ$, nên theo định lí Thalès đảo, $PI \parallel HQ$.
:::

Ở ví dụ thứ hai, tỉ số trung gian chỉ là $\dfrac{1}{2}$: hai đường cao kéo dài cắt đường tròn tại hai điểm đối xứng với $H$. Bạn để ý xem bổ đề 1 giúp ý c) gọn như thế nào.

:::example
Cho tam giác $ABC$ có ba góc nhọn, nội tiếp đường tròn $(O)$. Các đường cao $AD$, $BE$ của tam giác $ABC$ cắt nhau tại $H$ và lần lượt cắt đường tròn $(O)$ tại $M$, $N$ (khác $A$, $B$).

a) Chứng minh tứ giác $ABDE$ nội tiếp.

b) Chứng minh $DE \parallel MN$.

c) Chứng minh rằng khi điểm $C$ di chuyển trên cung lớn $AB$ (tam giác $ABC$ vẫn nhọn) thì bán kính đường tròn ngoại tiếp tam giác $CDE$ không đổi.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD, BE cắt nhau tại H và cắt đường tròn lần lượt tại M, N; đoạn DE song song với MN.](/assets/img/hinh-vao-10/ts-2.svg)

**Lời giải.**

a) Vì $\widehat{ADB} = \widehat{AEB} = 90^\circ$ nên $D$ và $E$ cùng thuộc đường tròn đường kính $AB$. Vậy tứ giác $ABDE$ nội tiếp.

b) *Nghĩ ngược:* $DE \parallel MN \Leftarrow DE$ là đường trung bình của tam giác $HMN \Leftarrow D$ là trung điểm $HM$, $E$ là trung điểm $HN \Leftarrow$ tam giác $BHM$ cân tại $B$.

Hai góc nội tiếp $\widehat{MBC}$ và $\widehat{MAC}$ cùng chắn cung $MC$ nên bằng nhau. Tam giác $ADC$ vuông tại $D$ nên $\widehat{MAC} = \widehat{DAC} = 90^\circ - \widehat{ACB}$. Tam giác $BEC$ vuông tại $E$ nên $\widehat{HBD} = \widehat{EBC} = 90^\circ - \widehat{ACB}$. Do đó $\widehat{HBD} = \widehat{MBD}$.

Tam giác $BHM$ có $BD$ vừa là đường cao ($BD \perp HM$) vừa là đường phân giác, nên cân tại $B$ và $BD$ cũng là đường trung tuyến: $D$ là trung điểm của $HM$. Làm tương tự với tam giác $AHN$, ta được $E$ là trung điểm của $HN$.

Trong tam giác $HMN$, ta có $\dfrac{HD}{HM} = \dfrac{HE}{HN} = \dfrac{1}{2}$, nên $DE$ là đường trung bình và $DE \parallel MN$.

c) *Nghĩ ngược:* bán kính không đổi $\Leftarrow$ đường tròn $(CDE)$ có đường kính $CH$ và $CH = 2OL$ với $L$ là trung điểm $AB$ cố định.

Vì $\widehat{CDH} = \widehat{CEH} = 90^\circ$ nên đường tròn ngoại tiếp tam giác $CDE$ là đường tròn đường kính $CH$, bán kính $\dfrac{CH}{2}$.

Vẽ đường kính $CK$ và gọi $L$ là trung điểm của $AB$. Áp dụng bổ đề 1 cho đỉnh $C$: $KA \perp AC$, $BH \perp AC$ nên $BH \parallel KA$; $KB \perp BC$, $AH \perp BC$ nên $AH \parallel KB$. Vậy $AHBK$ là hình bình hành, $L$ là trung điểm của $HK$. Trong tam giác $CHK$, $OL$ là đường trung bình nên $CH = 2OL$.

Do đó bán kính đường tròn ngoại tiếp tam giác $CDE$ bằng $OL$. Vì dây $AB$ cố định nên $OL \perp AB$ và $OL = \sqrt{R^2 - \dfrac{AB^2}{4}}$ (định lí Pythagore trong tam giác $OLA$) không đổi. Vậy bán kính ấy không đổi khi $C$ di chuyển.
:::

:::warning Chỗ dễ trượt
Định lí Thalès đảo chỉ dùng được khi hai điểm nằm trên **hai cạnh** của cùng một tam giác và các tỉ số lấy từ **cùng một đỉnh**. Viết $\dfrac{AP}{AH} = \dfrac{AI}{AQ}$ là đúng khuôn; còn $\dfrac{AP}{PH} = \dfrac{AI}{AQ}$ thì không kết luận được gì. Trước khi kết luận, bạn liếc lại hình để chắc $P$ nằm trên đoạn $AH$ và $I$ nằm trên đoạn $AQ$.
:::

## Bài luyện tập

Sáu bài dưới đây đi từ các ý tính toán quen thuộc tới hai bài Thalès đảo trọn vẹn. Trước khi mở lời giải, bạn thử tự viết chuỗi nghĩ ngược cho từng ý.

:::exercise
Cho tam giác $ABC$ có ba góc nhọn ($AB < AC$). Đường tròn tâm $O$ đường kính $BC$ cắt hai cạnh $AB$, $AC$ lần lượt tại $E$ và $F$ ($E$ khác $B$, $F$ khác $C$). Hai đoạn thẳng $BF$ và $CE$ cắt nhau tại $H$, tia $AH$ cắt $BC$ tại $K$.

a) Chứng minh bốn điểm $A, E, H, F$ cùng thuộc một đường tròn.

b) Gọi $D$ là giao điểm của $AH$ và đường tròn $(O)$ ($D$ nằm giữa $A$ và $H$). Chứng minh $BD^2 = BH \cdot BF$.

c) Trong trường hợp $\widehat{BAC} = 60^\circ$ và $BC = 6$ cm, tính độ dài đường tròn đi qua bốn điểm $A, E, H, F$.

![Tam giác nhọn ABC có góc A bằng 60 độ, BC bằng 6 cm. Đường tròn đường kính BC cắt AB, AC tại E, F; BF cắt CE tại H, tia AH cắt BC tại K và cắt đường tròn tại D.](/assets/img/hinh-vao-10/ts-3.svg)

::hint
Ý b): $H$ là trực tâm nên $AK \perp BC$; tìm hai tam giác $BDH$ và $BFD$ có chung góc $B$. Ý c): đường tròn cần tính có đường kính $AH$; tính $AH$ nhờ $\triangle AFH \backsim \triangle BFC$.

::solution
a) Các góc $\widehat{BEC}$ và $\widehat{BFC}$ chắn nửa đường tròn $(O)$ nên $CE \perp AB$ và $BF \perp AC$, tức $\widehat{AEH} = \widehat{AFH} = 90^\circ$. Do đó $E$ và $F$ cùng thuộc đường tròn đường kính $AH$: bốn điểm $A, E, H, F$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $BD^2 = BH \cdot BF \Leftarrow \dfrac{BD}{BF} = \dfrac{BH}{BD} \Leftarrow \triangle BDH \backsim \triangle BFD \Leftarrow \widehat{BDH} = \widehat{BFD}$.

Vì $BF$, $CE$ là hai đường cao của tam giác $ABC$ nên $H$ là trực tâm, suy ra $AK \perp BC$. Góc $\widehat{BDC}$ chắn nửa đường tròn nên tam giác $BDC$ vuông tại $D$, có $DK$ là đường cao. Do đó $\widehat{BDK} = 90^\circ - \widehat{DBC} = \widehat{BCD}$.

Vì $D$ nằm giữa $A$ và $H$ nên tia $DH$ trùng tia $DK$, suy ra $\widehat{BDH} = \widehat{BCD}$. Mặt khác $\widehat{BFD} = \widehat{BCD}$ (hai góc nội tiếp cùng chắn cung $BD$). Vậy $\widehat{BDH} = \widehat{BFD}$.

Hai tam giác $BDH$ và $BFD$ có chung góc $\widehat{DBF}$ và $\widehat{BDH} = \widehat{BFD}$, nên $\triangle BDH \backsim \triangle BFD$ (g.g). Suy ra $\dfrac{BD}{BF} = \dfrac{BH}{BD}$, tức $BD^2 = BH \cdot BF$.

c) Đường tròn đi qua $A, E, H, F$ có đường kính $AH$, nên ta cần tính $AH$.

Tam giác $ABF$ vuông tại $F$ có $\widehat{BAF} = 60^\circ$. Gọi $G$ là trung điểm của $AB$ thì $FG = GA$ (đường trung tuyến ứng với cạnh huyền), nên tam giác $AGF$ cân có một góc $60^\circ$, tức là tam giác đều. Suy ra $AF = AG = \dfrac{AB}{2}$. Theo định lí Pythagore, $BF^2 = AB^2 - AF^2 = 3AF^2$, nên $BF = AF\sqrt{3}$.

Hai tam giác $AFH$ và $BFC$ có $\widehat{AFH} = \widehat{BFC} = 90^\circ$ và $\widehat{FAH} = \widehat{FBC}$ (cùng bằng $90^\circ - \widehat{ACB}$), nên $\triangle AFH \backsim \triangle BFC$ (g.g). Suy ra
$$\dfrac{AH}{BC} = \dfrac{AF}{BF} = \dfrac{1}{\sqrt{3}}, \quad \text{nên } AH = \dfrac{6}{\sqrt{3}} = 2\sqrt{3} \ (\text{cm}).$$
Độ dài đường tròn đi qua $A, E, H, F$ là $\pi \cdot AH = 2\sqrt{3}\pi \approx 10{,}88$ (cm).
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O; R)$. Ba đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$ ($D \in BC$, $E \in AC$, $F \in AB$).

a) Chứng minh tứ giác $AEHF$ nội tiếp.

b) Kẻ đường kính $AK$ của đường tròn $(O)$. Chứng minh $AK \perp EF$.

c) Cho $\widehat{BAC} = 60^\circ$ và $R = 3$ cm. Tính chu vi (độ dài) đường tròn ngoại tiếp tam giác $EHF$.

![Tam giác nhọn ABC có góc A bằng 60 độ nội tiếp đường tròn (O) bán kính 3 cm, ba đường cao AD, BE, CF cắt nhau tại H, đường kính AK vuông góc với EF.](/assets/img/hinh-vao-10/ts-4.svg)

::hint
Ý b) chính là bổ đề 2. Ý c): đường tròn ngoại tiếp tam giác $EHF$ là đường tròn đường kính $AH$, và $AH = 2OL$ với $L$ là trung điểm $BC$ (bổ đề 1).

::solution
a) Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $AEHF$ nội tiếp.

b) *Nghĩ ngược:* $AK \perp EF \Leftarrow \widehat{AEF} + \widehat{EAK} = 90^\circ \Leftarrow \widehat{AEF} = \widehat{ABC}$ và $\widehat{CAK} = 90^\circ - \widehat{ABC}$.

Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên đồng dạng, suy ra $\dfrac{AE}{AB} = \dfrac{AF}{AC}$. Do đó $\triangle AEF \backsim \triangle ABC$ (c.g.c), nên $\widehat{AEF} = \widehat{ABC}$.

Góc $\widehat{ACK}$ chắn nửa đường tròn nên $\widehat{CAK} = 90^\circ - \widehat{AKC} = 90^\circ - \widehat{ABC}$ (vì $\widehat{AKC} = \widehat{ABC}$ cùng chắn cung $AC$). Gọi $J$ là giao điểm của $AK$ và $EF$, ta có $\widehat{AEJ} + \widehat{EAJ} = \widehat{ABC} + 90^\circ - \widehat{ABC} = 90^\circ$, nên $\widehat{AJE} = 90^\circ$. Vậy $AK \perp EF$.

c) *Nghĩ ngược:* chu vi $= \pi \cdot AH \Leftarrow AH = 2OL \Leftarrow OL = \dfrac{R}{2}$.

Bốn điểm $A, E, H, F$ cùng thuộc đường tròn đường kính $AH$, nên đường tròn ngoại tiếp tam giác $EHF$ chính là đường tròn ấy.

Gọi $L$ là trung điểm của $BC$. Vì $KC \perp AC$ và $BH \perp AC$ nên $BH \parallel KC$; tương tự $CH \parallel KB$. Vậy $BHCK$ là hình bình hành, $L$ là trung điểm của $HK$. Trong tam giác $AHK$, $OL$ là đường trung bình nên $AH = 2OL$.

Góc ở tâm $\widehat{BOC} = 2\widehat{BAC} = 120^\circ$. Tam giác $BOC$ cân tại $O$ có $OL$ là đường trung tuyến nên $OL$ cũng là đường cao và đường phân giác, suy ra $\widehat{BOL} = 60^\circ$ và $\widehat{OBL} = 30^\circ$. Lấy trung điểm $G$ của $OB$ thì $LG = GO$ (trung tuyến ứng với cạnh huyền), tam giác $OLG$ cân có góc $60^\circ$ nên đều, do đó $OL = OG = \dfrac{OB}{2} = 1{,}5$ cm.

Suy ra $AH = 2OL = 3$ cm. Chu vi đường tròn ngoại tiếp tam giác $EHF$ là $\pi \cdot AH = 3\pi \approx 9{,}42$ (cm).
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O; R)$. Vẽ đường kính $AK$. Các đường cao $AD$, $BE$, $CF$ của tam giác cắt nhau tại $H$.

a) Chứng minh tứ giác $BCEF$ nội tiếp.

b) Chứng minh $\widehat{BAD} = \widehat{CAK}$ và $AK \perp EF$.

c) Giả sử $\widehat{BAC} = 45^\circ$. Tính bán kính đường tròn ngoại tiếp tam giác $AEF$ theo $R$.

![Tam giác nhọn ABC có góc A bằng 45 độ nội tiếp đường tròn (O; R), đường kính AK, ba đường cao AD, BE, CF cắt nhau tại H; đường tròn ngoại tiếp tam giác AEF có đường kính AH.](/assets/img/hinh-vao-10/ts-5.svg)

::hint
Ý b) là bổ đề 2. Ý c): tam giác $ABE$ vuông cân nên $AE = BE$; từ đó chứng minh $AH = BC$, còn $BC$ tính được nhờ góc ở tâm $\widehat{BOC} = 90^\circ$.

::solution
a) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BCEF$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{BAD} = \widehat{CAK} \Leftarrow$ cùng bằng $90^\circ - \widehat{ABC}$; $AK \perp EF \Leftarrow \widehat{AEF} = \widehat{ABC}$.

Tam giác $ABD$ vuông tại $D$ nên $\widehat{BAD} = 90^\circ - \widehat{ABC}$. Tam giác $ACK$ vuông tại $C$ (góc $\widehat{ACK}$ chắn nửa đường tròn) nên $\widehat{CAK} = 90^\circ - \widehat{AKC} = 90^\circ - \widehat{ABC}$, vì $\widehat{AKC} = \widehat{ABC}$ (cùng chắn cung $AC$). Vậy $\widehat{BAD} = \widehat{CAK}$.

Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên $\dfrac{AE}{AB} = \dfrac{AF}{AC}$, suy ra $\triangle AEF \backsim \triangle ABC$ (c.g.c) và $\widehat{AEF} = \widehat{ABC}$. Gọi $J$ là giao điểm của $AK$ và $EF$ thì $\widehat{AEJ} + \widehat{EAJ} = \widehat{ABC} + (90^\circ - \widehat{ABC}) = 90^\circ$, nên $AK \perp EF$ tại $J$.

c) *Nghĩ ngược:* bán kính $= \dfrac{AH}{2} \Leftarrow AH = BC \Leftarrow \triangle AEH = \triangle BEC \Leftarrow AE = BE$.

Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên đường tròn ngoại tiếp tam giác $AEF$ là đường tròn đường kính $AH$, bán kính $\dfrac{AH}{2}$.

Tam giác $ABE$ vuông tại $E$ có $\widehat{BAE} = 45^\circ$ nên vuông cân, suy ra $AE = BE$. Hai tam giác vuông $AEH$ và $BEC$ có $AE = BE$ và $\widehat{EAH} = \widehat{EBC}$ (cùng bằng $90^\circ - \widehat{ACB}$), nên $\triangle AEH = \triangle BEC$ (cạnh góc vuông và góc nhọn kề), suy ra $AH = BC$.

Góc ở tâm $\widehat{BOC} = 2\widehat{BAC} = 90^\circ$, nên theo định lí Pythagore $BC = \sqrt{R^2 + R^2} = R\sqrt{2}$. Vậy $AH = R\sqrt{2}$ và bán kính đường tròn ngoại tiếp tam giác $AEF$ bằng $\dfrac{R\sqrt{2}}{2}$.
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn, nội tiếp đường tròn tâm $O$ bán kính $R$, và $AH$ là đường cao của tam giác $ABC$. Gọi $M$, $N$ lần lượt là chân các đường vuông góc kẻ từ $H$ đến $AB$ và $AC$.

a) Chứng minh tứ giác $AMHN$ nội tiếp.

b) Chứng minh $\widehat{ABC} = \widehat{ANM}$ và $OA \perp MN$.

c) Cho biết $AH = R\sqrt{2}$. Chứng minh ba điểm $M, O, N$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O; R), đường cao AH bằng R nhân căn hai; M, N là chân đường vuông góc kẻ từ H tới AB, AC. Đường thẳng MN đi qua O.](/assets/img/hinh-vao-10/ts-6.svg)

::hint
Ý b): $AM \cdot AB = AH^2 = AN \cdot AC$. Ý c): gọi $P$ là giao điểm của tia $AO$ với $MN$, rồi chứng minh $AP = R$ nhờ hai đẳng thức $AB \cdot AC = 2R \cdot AH$ và $AP = \dfrac{AH \cdot AN}{AB}$.

::solution
a) Vì $\widehat{AMH} = \widehat{ANH} = 90^\circ$ nên $M$, $N$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $AMHN$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{ANM} = \widehat{ABC} \Leftarrow \triangle AMN \backsim \triangle ACB \Leftarrow AM \cdot AB = AN \cdot AC \Leftarrow$ cùng bằng $AH^2$.

Hai tam giác vuông $AMH$ và $AHB$ có chung góc $A$ nên đồng dạng, suy ra $\dfrac{AM}{AH} = \dfrac{AH}{AB}$, tức $AM \cdot AB = AH^2$. Tương tự $AN \cdot AC = AH^2$. Do đó $AM \cdot AB = AN \cdot AC$, hay $\dfrac{AM}{AC} = \dfrac{AN}{AB}$. Hai tam giác $AMN$ và $ACB$ có tỉ số ấy và chung góc $A$, nên $\triangle AMN \backsim \triangle ACB$ (c.g.c), suy ra $\widehat{ANM} = \widehat{ABC}$.

Vẽ đường kính $AK$. Góc $\widehat{ACK}$ chắn nửa đường tròn nên $\widehat{CAK} = 90^\circ - \widehat{AKC} = 90^\circ - \widehat{ABC}$ (vì $\widehat{AKC} = \widehat{ABC}$ cùng chắn cung $AC$). Gọi $P$ là giao điểm của $AK$ và $MN$, ta có $\widehat{ANP} + \widehat{NAP} = \widehat{ABC} + 90^\circ - \widehat{ABC} = 90^\circ$, nên $\widehat{APN} = 90^\circ$. Vậy $OA \perp MN$ tại $P$.

c) *Nghĩ ngược:* $M, O, N$ thẳng hàng $\Leftarrow P$ trùng $O \Leftarrow AP = R \Leftarrow AP = \dfrac{AH^3}{AB \cdot AC}$ và $AB \cdot AC = 2R \cdot AH$.

Hai tam giác $ABH$ và $AKC$ có $\widehat{AHB} = \widehat{ACK} = 90^\circ$ và $\widehat{ABH} = \widehat{AKC}$, nên $\triangle ABH \backsim \triangle AKC$ (g.g). Suy ra $\dfrac{AB}{AK} = \dfrac{AH}{AC}$, tức $AB \cdot AC = AK \cdot AH = 2R \cdot AH$.

Hai tam giác $APN$ và $AHB$ có $\widehat{APN} = \widehat{AHB} = 90^\circ$ và $\widehat{ANP} = \widehat{ANM} = \widehat{ABH}$ (ý b), nên $\triangle APN \backsim \triangle AHB$ (g.g). Suy ra $\dfrac{AP}{AH} = \dfrac{AN}{AB}$, tức $AP = \dfrac{AH \cdot AN}{AB}$. Mà $AN = \dfrac{AH^2}{AC}$, nên
$$AP = \dfrac{AH^3}{AB \cdot AC} = \dfrac{AH^3}{2R \cdot AH} = \dfrac{AH^2}{2R} = \dfrac{2R^2}{2R} = R.$$
Điểm $P$ nằm trên tia $AO$ và $AP = R = AO$, nên $P$ trùng $O$. Vì $P$ thuộc $MN$ nên ba điểm $M, O, N$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$. Kẻ $AD$, $BE$, $CF$ là ba đường cao của tam giác $ABC$, cắt nhau tại $H$.

a) Chứng minh tứ giác $AFHE$ nội tiếp đường tròn.

b) Kẻ đường kính $AM$ của đường tròn $(O)$. Chứng minh $AD \cdot AM = AB \cdot AC$.

c) Gọi $P$ là giao điểm của $AH$ và $EF$, $I$ là giao điểm của $AM$ và $BC$, $K$ là trung điểm của $BC$. Chứng minh ba điểm $H, K, M$ thẳng hàng và $PI \parallel HK$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, đường kính AM. AH cắt EF tại P, AM cắt BC tại I, K là trung điểm BC; H, K, M thẳng hàng và PI song song với HK.](/assets/img/hinh-vao-10/ts-7.svg)

::hint
Ý c) phần đầu là bổ đề 1. Phần sau làm đúng như ý c) của ví dụ 1, với $M$ thay cho $Q$: đưa $\dfrac{AP}{AI}$ và $\dfrac{AH}{AM}$ về cùng tỉ số $\dfrac{AE}{AB}$.

::solution
a) Vì $\widehat{AFH} = \widehat{AEH} = 90^\circ$ nên $F$, $E$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $AFHE$ nội tiếp.

b) *Nghĩ ngược:* $AD \cdot AM = AB \cdot AC \Leftarrow \dfrac{AD}{AC} = \dfrac{AB}{AM} \Leftarrow \triangle ADB \backsim \triangle ACM$.

Góc $\widehat{ACM}$ chắn nửa đường tròn nên $\widehat{ACM} = 90^\circ = \widehat{ADB}$. Hai góc nội tiếp $\widehat{ABD} = \widehat{ABC}$ và $\widehat{AMC}$ cùng chắn cung $AC$ nên bằng nhau. Do đó $\triangle ADB \backsim \triangle ACM$ (g.g), suy ra $\dfrac{AD}{AC} = \dfrac{AB}{AM}$, tức $AD \cdot AM = AB \cdot AC$.

c) *Nghĩ ngược:* $H, K, M$ thẳng hàng $\Leftarrow K$ là trung điểm của $HM \Leftarrow BHCM$ là hình bình hành. Còn $PI \parallel HK \Leftarrow PI \parallel HM \Leftarrow \dfrac{AP}{AH} = \dfrac{AI}{AM}$.

Vì $MC \perp AC$ (góc $\widehat{ACM}$ vuông) và $BH \perp AC$ nên $BH \parallel MC$. Tương tự, $MB \perp AB$ và $CH \perp AB$ nên $CH \parallel MB$. Vậy $BHCM$ là hình bình hành, hai đường chéo $BC$ và $HM$ cắt nhau tại trung điểm $K$ của $BC$. Do đó $K$ là trung điểm của $HM$, nên $H, K, M$ thẳng hàng.

Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên $\dfrac{AE}{AB} = \dfrac{AF}{AC}$, suy ra $\triangle AEF \backsim \triangle ABC$ (c.g.c) và $\widehat{AEP} = \widehat{AEF} = \widehat{ABC} = \widehat{ABI}$. Ngoài ra $\widehat{EAP} = \widehat{CAD} = 90^\circ - \widehat{ACB}$ và $\widehat{BAI} = \widehat{BAM} = 90^\circ - \widehat{AMB} = 90^\circ - \widehat{ACB}$ (góc $\widehat{ABM}$ vuông, $\widehat{AMB} = \widehat{ACB}$ cùng chắn cung $AB$). Do đó $\triangle AEP \backsim \triangle ABI$ (g.g), suy ra $\dfrac{AP}{AI} = \dfrac{AE}{AB}$.

Hai tam giác $AEH$ và $ABM$ có $\widehat{AEH} = \widehat{ABM} = 90^\circ$ và $\widehat{EAH} = \widehat{BAM}$, nên $\triangle AEH \backsim \triangle ABM$ (g.g), suy ra $\dfrac{AH}{AM} = \dfrac{AE}{AB}$.

Từ hai kết quả trên, $\dfrac{AP}{AI} = \dfrac{AH}{AM}$, tức $\dfrac{AP}{AH} = \dfrac{AI}{AM}$. Trong tam giác $AHM$, $P$ thuộc cạnh $AH$ và $I$ thuộc cạnh $AM$, nên theo định lí Thalès đảo, $PI \parallel HM$. Vì $K$ nằm trên $HM$ nên $PI \parallel HK$.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O)$, các đường cao $AD$, $BE$, $CF$ đồng quy tại $H$.

a) Chứng minh tứ giác $AEHF$ nội tiếp.

b) Đường cao $CF$ cắt đường tròn $(O)$ tại điểm thứ hai $N$. Gọi $K$ là hình chiếu vuông góc của $A$ lên $EF$ và $I$ là trực tâm tam giác $AEF$. Chứng minh $BN \cdot BE = BF \cdot BA$ và tứ giác $EHFI$ là hình bình hành.

c) Gọi $M$ là trung điểm của $DK$. Chứng minh $AM$ đi qua trung điểm của $EF$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, CF cắt đường tròn tại N. K là hình chiếu của A trên EF, I là trực tâm tam giác AEF, M là trung điểm DK; AM đi qua trung điểm của EF.](/assets/img/hinh-vao-10/ts-8.svg)

::hint
Ý c): trung điểm của $EF$ cũng là trung điểm của $HI$ (hình bình hành $EHFI$). Điểm $H$ nằm trên $AD$, điểm $I$ nằm trên $AK$; hãy chứng minh $HI \parallel DK$ bằng Thalès đảo, với tỉ số trung gian $\dfrac{AE}{AB}$.

::solution
a) Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $AEHF$ nội tiếp.

b) *Nghĩ ngược:* $BN \cdot BE = BF \cdot BA \Leftarrow \dfrac{BF}{BE} = \dfrac{BN}{BA} \Leftarrow \triangle BFN \backsim \triangle BEA \Leftarrow \widehat{FBN} = \widehat{EBA}$.

Hai góc nội tiếp $\widehat{ABN}$ và $\widehat{ACN}$ cùng chắn cung $AN$ nên bằng nhau. Tam giác $AFC$ vuông tại $F$ nên $\widehat{ACN} = \widehat{ACF} = 90^\circ - \widehat{BAC}$. Tam giác $ABE$ vuông tại $E$ nên $\widehat{EBA} = 90^\circ - \widehat{BAC}$. Do đó $\widehat{FBN} = \widehat{EBA}$.

Hai tam giác $BFN$ và $BEA$ có $\widehat{BFN} = \widehat{BEA} = 90^\circ$ và $\widehat{FBN} = \widehat{EBA}$, nên $\triangle BFN \backsim \triangle BEA$ (g.g). Suy ra $\dfrac{BF}{BE} = \dfrac{BN}{BA}$, tức $BN \cdot BE = BF \cdot BA$.

Vì $I$ là trực tâm tam giác $AEF$ nên $EI \perp AF$, tức $EI \perp AB$; mà $FH \perp AB$, nên $EI \parallel FH$. Tương tự $FI \perp AC$ và $EH \perp AC$ nên $FI \parallel EH$. Tứ giác $EHFI$ có các cặp cạnh đối song song nên là hình bình hành.

c) *Nghĩ ngược:* $AM$ đi qua trung điểm của $EF$ $\Leftarrow AM$ đi qua trung điểm của $HI \Leftarrow HI \parallel DK \Leftarrow \dfrac{AH}{AD} = \dfrac{AI}{AK} \Leftarrow \dfrac{AK}{AD} = \dfrac{AE}{AB} = \dfrac{AI}{AH}$.

Theo Bổ đề 2 (hoặc như ví dụ 1), $\triangle AEF \backsim \triangle ABC$ nên $\widehat{AEF} = \widehat{ABC}$. Tam giác $AEF$ có ba góc bằng ba góc của tam giác nhọn $ABC$ nên cũng nhọn; vì thế $K$ nằm giữa $E$, $F$ và trực tâm $I$ nằm trên đoạn $AK$.

*Tỉ số $\dfrac{AK}{AD}$.* Hai tam giác $AKE$ và $ADB$ có $\widehat{AKE} = \widehat{ADB} = 90^\circ$ và $\widehat{AEK} = \widehat{AEF} = \widehat{ABC} = \widehat{ABD}$, nên $\triangle AKE \backsim \triangle ADB$ (g.g). Suy ra $\dfrac{AK}{AD} = \dfrac{AE}{AB}$.

*Tỉ số $\dfrac{AI}{AH}$.* Tam giác $AKE$ vuông tại $K$ nên $\widehat{IAE} = \widehat{KAE} = 90^\circ - \widehat{AEK} = 90^\circ - \widehat{ABC}$; tam giác $ADB$ vuông tại $D$ nên $\widehat{HAB} = \widehat{DAB} = 90^\circ - \widehat{ABC}$. Vậy $\widehat{IAE} = \widehat{HAB}$. Vì $EI \perp AB$ nên $\widehat{AEI} = 90^\circ - \widehat{BAC}$; vì $BH \perp AC$ nên $\widehat{ABH} = 90^\circ - \widehat{BAC}$. Vậy $\widehat{AEI} = \widehat{ABH}$. Do đó $\triangle AIE \backsim \triangle AHB$ (g.g), suy ra $\dfrac{AI}{AH} = \dfrac{AE}{AB}$.

Từ hai kết quả trên, $\dfrac{AK}{AD} = \dfrac{AI}{AH}$, tức $\dfrac{AH}{AD} = \dfrac{AI}{AK}$. Trong tam giác $ADK$, $H$ thuộc cạnh $AD$ và $I$ thuộc cạnh $AK$, nên theo định lí Thalès đảo, $HI \parallel DK$.

Gọi $J$ là giao điểm của $AM$ và $HI$. Vì $HJ \parallel DM$ và $JI \parallel MK$, theo hệ quả của định lí Thalès:
$$\dfrac{HJ}{DM} = \dfrac{AJ}{AM} = \dfrac{JI}{MK}.$$
Mà $DM = MK$ nên $HJ = JI$, tức $J$ là trung điểm của $HI$. Hai đường chéo của hình bình hành $EHFI$ cắt nhau tại trung điểm của mỗi đường, nên $J$ cũng là trung điểm của $EF$. Vậy $AM$ đi qua trung điểm của $EF$.
:::

Qua tám bài, bạn có thể thấy Thalès đảo ít khi đứng một mình: nó luôn đi cùng một cặp tam giác đồng dạng cho ra tỉ số $\dfrac{AE}{AB}$, hoặc một trung điểm cho ra tỉ số $\dfrac{1}{2}$. Khi gặp đề có đường kính $AK$ và trực tâm $H$, bạn hãy vẽ ngay hình bình hành $BHCK$ ra nháp, vì rất có thể đó chính là chìa khóa của ý cuối.

</div>
