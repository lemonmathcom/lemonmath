---
title: "Grade 10 entrance geometry: altitudes and angle bisectors"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: the three altitudes of an acute triangle, the orthic triangle and its angle bisectors."
minutes: 70
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Rất nhiều bài hình thi vào 10 giấu bên trong một tam giác có ba đường cao, dù đề không hề nhắc tới chữ "trực tâm". Khi bạn nhận ra tam giác ẩn ấy, hàng loạt tứ giác nội tiếp, cặp tam giác đồng dạng và đường phân giác sẽ tự hiện ra. Trang này gom các kết quả quen thuộc nhất của mô hình, rồi luyện cách nhìn ra chúng trong những hình tưởng như không liên quan.

## Các kết quả then chốt

Trong mục này, tam giác $ABC$ nhọn có ba đường cao $AD$, $BE$, $CF$ cắt nhau tại trực tâm $H$.

:::theorem Kết quả 1: sáu tứ giác có hai góc vuông
Mỗi tứ giác dưới đây có hai đỉnh cùng nhìn một đoạn dưới góc vuông, nên nội tiếp đường tròn có đường kính là đoạn ấy:
$AEHF$ (đường kính $AH$), $BDHF$ (đường kính $BH$), $CDHE$ (đường kính $CH$), $BCEF$ (đường kính $BC$), $ACDF$ (đường kính $AC$), $ABDE$ (đường kính $AB$).
:::

:::theorem Kết quả 2: các cặp tam giác đồng dạng
Hai tam giác vuông $ABE$ và $ACF$ có chung góc $A$ nên $\dfrac{AE}{AB} = \dfrac{AF}{AC}$. Từ đó $\triangle AEF \backsim \triangle ABC$ (c.g.c), suy ra $\widehat{AEF} = \widehat{ABC}$ và $\widehat{AFE} = \widehat{ACB}$. Tương tự $\triangle BDF \backsim \triangle BAC$ và $\triangle CDE \backsim \triangle CAB$.

Hai tam giác vuông $AEH$ và $ADC$ có chung góc $A$ nên $AH \cdot AD = AE \cdot AC$; tương tự $AE \cdot AC = AF \cdot AB$.
:::

:::theorem Kết quả 3: trực tâm $H$ là giao các đường phân giác của tam giác $DEF$
*Chứng minh.* Tứ giác $BDHF$ nội tiếp đường tròn đường kính $BH$ nên $\widehat{HDF} = \widehat{HBF}$ (cùng chắn cung $HF$). Tứ giác $CDHE$ nội tiếp đường tròn đường kính $CH$ nên $\widehat{HDE} = \widehat{HCE}$. Mà $\widehat{HBF} = \widehat{EBA} = 90^\circ - \widehat{BAC}$ và $\widehat{HCE} = \widehat{FCA} = 90^\circ - \widehat{BAC}$. Do đó $\widehat{HDF} = \widehat{HDE}$: $DH$ là phân giác của góc $\widehat{EDF}$.

Làm tương tự ở hai đỉnh $E$, $F$, ta được $H$ là giao điểm ba đường phân giác của tam giác $DEF$, nên $H$ cách đều ba cạnh của tam giác ấy. Vì $BC \perp DH$ nên $BC$ là đường phân giác ngoài tại đỉnh $D$; tương tự với $CA$ và $AB$.
:::

:::theorem Bổ đề phân giác ngoài
Cho tam giác $MXY$ có $MU$ là đường phân giác trong ($U$ thuộc cạnh $XY$). Đường thẳng qua $M$ vuông góc với $MU$ cắt tia đối của tia $YX$ tại $V$. Khi đó
$$\dfrac{VY}{VX} = \dfrac{MY}{MX} = \dfrac{UY}{UX}.$$

*Chứng minh.* Đặt $\widehat{XMU} = \widehat{UMY} = \alpha$. Qua $Y$ kẻ đường thẳng song song với $MX$, cắt $MV$ tại $P$; vì $Y$ nằm giữa $V$ và $X$ nên $P$ nằm giữa $V$ và $M$. Hai góc đồng vị cho $\widehat{VPY} = \widehat{VMX} = 90^\circ + \alpha$, nên $\widehat{MPY} = 90^\circ - \alpha$. Mặt khác $\widehat{PMY} = \widehat{VMU} - \widehat{UMY} = 90^\circ - \alpha$. Vậy tam giác $YMP$ cân tại $Y$, tức $YP = YM$.

Theo hệ quả của định lí Thalès, $\dfrac{VY}{VX} = \dfrac{YP}{XM} = \dfrac{MY}{MX}$. Theo tính chất đường phân giác trong, $\dfrac{UY}{UX} = \dfrac{MY}{MX}$. Ta được điều cần chứng minh.
:::

## Dấu hiệu nhận ra mô hình

- Đề có hai đường thẳng cùng vuông góc với hai cạnh của một tam giác (có khi tam giác ấy không được gọi tên): giao điểm của chúng là trực tâm, và đường thứ ba qua đó cũng vuông góc với cạnh còn lại.
- Đề hỏi một điểm **cách đều ba cạnh** hoặc một tia là **tia phân giác**: hãy thử xem điểm ấy có phải trực tâm của một tam giác nhọn, còn ba cạnh kia nối ba chân đường cao hay không (kết quả 3).
- Đề hỏi một đẳng thức dạng $DN \cdot CH = DH \cdot CN$ với bốn điểm thẳng hàng: đổi thành $\dfrac{DN}{DH} = \dfrac{CN}{CH}$, rồi tìm một điểm $M$ nhìn hai điểm $C$, $D$ dưới góc vuông và có $MD$ là phân giác. Đó chính là bổ đề phân giác ngoài.

:::tip Nghĩ ngược trước khi viết
Với câu hỏi "điểm $C$ cách đều ba cạnh của tam giác $DEK$", bạn thử viết ra nháp: "$C$ cách đều ba cạnh $\Leftarrow C$ là giao hai đường phân giác $\Leftarrow C$ là trực tâm của tam giác nào, nhận $D, E, K$ làm chân ba đường cao?". Câu hỏi cuối cùng thường chỉ ra ngay tam giác cần vẽ thêm.
:::

## Ví dụ minh họa

:::example
Cho đường tròn $(O; R)$ với dây $MN$ cố định ($MN < 2R$). Kẻ đường kính $AB$ vuông góc với dây $MN$ tại $E$ (điểm $A$ thuộc cung nhỏ $MN$). Lấy điểm $C$ thuộc dây $MN$ ($C$ khác $M$, $N$, $E$). Đường thẳng $BC$ cắt đường tròn $(O)$ tại điểm $K$ khác $B$.

a) Chứng minh $AKCE$ là tứ giác nội tiếp.

b) Chứng minh $BM^2 = BK \cdot BC$.

c) Gọi $I$ là giao điểm của hai đường thẳng $AK$ và $MN$, $D$ là giao điểm của hai đường thẳng $AC$ và $BI$. Chứng minh $C$ cách đều ba cạnh của tam giác $DEK$.

![Đường tròn (O) có đường kính AB vuông góc với dây MN tại E. C là một điểm trên dây MN, BC cắt đường tròn tại K, AK cắt đường thẳng MN tại I, AC cắt BI tại D.](/assets/img/hinh-vao-10/bc-1.svg)

**Lời giải.**

a) Góc $\widehat{AKB}$ chắn nửa đường tròn nên $\widehat{AKB} = 90^\circ$; vì $C$ nằm giữa $B$ và $K$ nên $\widehat{AKC} = 90^\circ$. Vì $AB \perp MN$ tại $E$ nên $\widehat{AEC} = 90^\circ$. Hai tam giác vuông $AKC$ và $AEC$ có chung cạnh huyền $AC$, nên $K$ và $E$ cùng thuộc đường tròn đường kính $AC$. Vậy $AKCE$ là tứ giác nội tiếp.

b) *Nghĩ ngược:* $BM^2 = BK \cdot BC \Leftarrow BM^2$ và $BK \cdot BC$ cùng bằng $BE \cdot BA$.

Hai tam giác $BEC$ và $BKA$ có $\widehat{BEC} = \widehat{BKA} = 90^\circ$ và chung góc $B$, nên $\triangle BEC \backsim \triangle BKA$ (g.g). Suy ra $\dfrac{BE}{BK} = \dfrac{BC}{BA}$, tức $BK \cdot BC = BE \cdot BA$.

Góc $\widehat{AMB}$ chắn nửa đường tròn nên tam giác $AMB$ vuông tại $M$, có $ME$ là đường cao. Hai tam giác vuông $BEM$ và $BMA$ có chung góc $B$ nên đồng dạng, suy ra $\dfrac{BE}{BM} = \dfrac{BM}{BA}$, tức $BM^2 = BE \cdot BA$.

Vậy $BM^2 = BK \cdot BC$.

c) *Nghĩ ngược:* $C$ cách đều ba cạnh của tam giác $DEK \Leftarrow EC$, $KC$ là phân giác của các góc $\widehat{DEK}$, $\widehat{DKE} \Leftarrow C$ là trực tâm của tam giác $ABI$ và $D, E, K$ là ba chân đường cao.

*Tìm tam giác ẩn.* Trong tam giác $ABI$, ta có $IE \perp AB$ (vì $I$ nằm trên $MN$) và $BK \perp AI$ (vì $\widehat{AKB} = 90^\circ$ và $I$ nằm trên $AK$). Hai đường cao $IE$ và $BK$ cắt nhau tại $C$, nên $C$ là trực tâm của tam giác $ABI$. Do đó $AC \perp BI$ tại $D$, tức $AD$ là đường cao thứ ba.

*$EC$ là phân giác của góc $\widehat{DEK}$.* Vì $\widehat{BEC} = \widehat{BDC} = 90^\circ$ nên $E$, $D$ cùng thuộc đường tròn đường kính $BC$, suy ra $\widehat{CED} = \widehat{CBD}$ (cùng chắn cung $CD$). Theo ý a), $E$, $K$ cùng thuộc đường tròn đường kính $AC$, suy ra $\widehat{CEK} = \widehat{CAK}$ (cùng chắn cung $CK$). Tam giác $BKI$ vuông tại $K$ nên $\widehat{CBD} = \widehat{KBI} = 90^\circ - \widehat{AIB}$; tam giác $ADI$ vuông tại $D$ nên $\widehat{CAK} = \widehat{DAI} = 90^\circ - \widehat{AIB}$. Do đó $\widehat{CED} = \widehat{CEK}$.

*$KC$ là phân giác của góc $\widehat{DKE}$.* Vì $\widehat{CKI} = \widehat{CDI} = 90^\circ$ nên $K$, $D$ cùng thuộc đường tròn đường kính $CI$, suy ra $\widehat{CKD} = \widehat{CID}$. Mặt khác $\widehat{CKE} = \widehat{CAE}$ (đường tròn đường kính $AC$). Tam giác $BEI$ vuông tại $E$ nên $\widehat{CID} = \widehat{EIB} = 90^\circ - \widehat{ABI}$; tam giác $ADB$ vuông tại $D$ nên $\widehat{CAE} = \widehat{DAB} = 90^\circ - \widehat{ABI}$. Do đó $\widehat{CKD} = \widehat{CKE}$.

Hai đường phân giác $EC$ và $KC$ của tam giác $DEK$ cắt nhau tại $C$, nên $C$ là giao điểm ba đường phân giác của tam giác ấy. Vậy $C$ cách đều ba cạnh của tam giác $DEK$.
:::

Ở ví dụ thứ hai, tam giác ẩn là $ABC$ với hai đường cao $AE$, $BM$, còn ý c) cần đến cả đường phân giác trong lẫn phân giác ngoài. Bạn để ý xem bổ đề phân giác ngoài xuất hiện ở đâu.

:::example
Trên đường tròn $(O; R)$ đường kính $AB$, lấy hai điểm $M$, $E$ theo thứ tự $A, M, E, B$ (hai điểm $M$, $E$ khác $A$, $B$). Đường thẳng $AM$ cắt $BE$ tại $C$; $AE$ cắt $BM$ tại $D$. Gọi $N$, $H$ lần lượt là giao điểm của đường thẳng $CD$ với $EM$ và $AB$.

a) Chứng minh $MCED$ là một tứ giác nội tiếp.

b) Gọi $I$ là trung điểm của $CD$. Chứng minh $IM$ là tiếp tuyến của đường tròn $(O)$.

c) Chứng minh $DN \cdot CH = DH \cdot CN$.

![Đường tròn (O) đường kính AB, hai điểm M, E nằm trên đường tròn theo thứ tự A, M, E, B. AM cắt BE tại C, AE cắt BM tại D; CD cắt EM tại N và cắt AB tại H, I là trung điểm CD.](/assets/img/hinh-vao-10/bc-2.svg)

**Lời giải.**

a) Các góc $\widehat{AMB}$ và $\widehat{AEB}$ chắn nửa đường tròn nên $AM \perp BM$ và $AE \perp BE$. Do đó $\widehat{CMD} = \widehat{CED} = 90^\circ$, nên $M$, $E$ cùng thuộc đường tròn đường kính $CD$. Vậy $MCED$ là tứ giác nội tiếp.

b) *Nghĩ ngược:* $IM$ là tiếp tuyến $\Leftarrow \widehat{IMO} = 90^\circ \Leftarrow \widehat{IMC} + \widehat{OMA} = 90^\circ \Leftarrow \widehat{ICM} + \widehat{CAH} = 90^\circ \Leftarrow CH \perp AB$.

Trong tam giác $ABC$, hai đường cao $AE$ và $BM$ cắt nhau tại $D$, nên $D$ là trực tâm; do đó $CD \perp AB$ tại $H$.

Tam giác $CMD$ vuông tại $M$ có $MI$ là đường trung tuyến ứng với cạnh huyền nên $IM = IC$, suy ra $\widehat{IMC} = \widehat{ICM}$. Tam giác $OAM$ cân tại $O$ nên $\widehat{OMA} = \widehat{OAM}$. Tam giác $CHA$ vuông tại $H$ nên $\widehat{ICM} + \widehat{OAM} = \widehat{HCA} + \widehat{HAC} = 90^\circ$. Suy ra $\widehat{IMC} + \widehat{OMA} = 90^\circ$.

Vì $M$ nằm giữa $A$ và $C$ nên $\widehat{IMO} = 180^\circ - (\widehat{IMC} + \widehat{OMA}) = 90^\circ$, tức $IM \perp OM$ tại $M$. Vậy $IM$ là tiếp tuyến của đường tròn $(O)$.

c) *Nghĩ ngược:* $DN \cdot CH = DH \cdot CN \Leftarrow \dfrac{CN}{CH} = \dfrac{DN}{DH} \Leftarrow MD$ là phân giác trong và $MC$ là phân giác ngoài của tam giác $MHN$.

*$MD$ là phân giác của góc $\widehat{NMH}$.* Vì $\widehat{AMD} = \widehat{AHD} = 90^\circ$ nên $M$, $H$ cùng thuộc đường tròn đường kính $AD$, suy ra $\widehat{DMH} = \widehat{DAH} = \widehat{EAB}$. Trong đường tròn $(O)$, hai góc nội tiếp $\widehat{BME}$ và $\widehat{BAE}$ cùng chắn cung $BE$, nên $\widehat{DMN} = \widehat{BME} = \widehat{BAE}$. Do đó $\widehat{DMN} = \widehat{DMH}$.

*Áp dụng bổ đề phân giác ngoài.* Trong tam giác $MHN$, $MD$ là phân giác trong với $D$ nằm trên cạnh $NH$. Đường thẳng $MC$ vuông góc với $MD$ (vì $\widehat{CMD} = 90^\circ$) và cắt đường thẳng $NH$ tại $C$, nằm trên tia đối của tia $NH$. Theo bổ đề (với $X = H$, $Y = N$, $U = D$, $V = C$):
$$\dfrac{CN}{CH} = \dfrac{DN}{DH}, \quad \text{tức } DN \cdot CH = DH \cdot CN.$$
:::

:::warning Chỗ dễ trượt
Kết quả 3 chỉ đúng khi tam giác chứa trực tâm là tam giác **nhọn**, vì khi đó trực tâm nằm bên trong và các tia phân giác là phân giác trong. Trước khi kết luận "$C$ cách đều ba cạnh", bạn liếc lại hình để chắc $C$ nằm bên trong tam giác $DEK$, và hai điểm $D$, $K$ nằm khác phía đối với đường thẳng $EC$.
:::

## Bài luyện tập

Hai bài dưới đây dùng lại đúng hai công cụ của các ví dụ: tam giác vuông cân giấu trong nửa đường tròn, và cặp phân giác trong, ngoài trong một tam giác có ba đường cao.

:::exercise
Cho nửa đường tròn tâm $O$ đường kính $AB$. Gọi $M$ là điểm chính giữa cung $AB$, $E$ là điểm trên cung $AM$ ($E$ khác $A$ và $M$). Lấy điểm $F$ trên đoạn $BE$ sao cho $BF = AE$. Gọi $K$ là giao điểm của $MO$ và $BE$.

a) Chứng minh rằng $EAOK$ là tứ giác nội tiếp.

b) Chứng minh rằng tam giác $EMF$ vuông cân.

c) Hai đường thẳng $AE$ và $OM$ cắt nhau tại $D$. Chứng minh rằng $MK \cdot ED = MD \cdot EK$.

![Nửa đường tròn tâm O đường kính AB, M là điểm chính giữa cung AB, E nằm trên cung AM. F trên đoạn BE với BF bằng AE, MO cắt BE tại K, AE cắt OM tại D.](/assets/img/hinh-vao-10/bc-3.svg)

::hint
Ý b): $\triangle MAE = \triangle MBF$ (c.g.c) cho $ME = MF$, còn $\widehat{MEB} = \widehat{MAB} = 45^\circ$. Ý c): chứng minh $EM$ là phân giác của góc $\widehat{DEK}$ rồi dùng tính chất đường phân giác.

::solution
a) Góc $\widehat{AEB}$ chắn nửa đường tròn nên $\widehat{AEB} = 90^\circ$; vì $K$ nằm trên đoạn $EB$ nên $\widehat{AEK} = 90^\circ$. Vì $M$ là điểm chính giữa cung $AB$ nên $OM \perp AB$, tức $\widehat{AOK} = 90^\circ$. Hai tam giác vuông $AEK$ và $AOK$ có chung cạnh huyền $AK$, nên $E$, $O$ cùng thuộc đường tròn đường kính $AK$. Vậy $EAOK$ là tứ giác nội tiếp.

b) *Nghĩ ngược:* tam giác $EMF$ vuông cân $\Leftarrow ME = MF$ và $\widehat{MEF} = 45^\circ \Leftarrow \triangle MAE = \triangle MBF$ và $\widehat{MEB} = \widehat{MAB}$.

Vì $OM$ là đường trung trực của $AB$ nên $MA = MB$; góc $\widehat{AMB}$ chắn nửa đường tròn nên tam giác $AMB$ vuông cân tại $M$, suy ra $\widehat{MAB} = 45^\circ$.

Hai tam giác $MAE$ và $MBF$ có $MA = MB$, $AE = BF$ và $\widehat{MAE} = \widehat{MBF}$ (hai góc nội tiếp cùng chắn cung $ME$), nên $\triangle MAE = \triangle MBF$ (c.g.c). Suy ra $ME = MF$.

Hai góc nội tiếp $\widehat{MEB}$ và $\widehat{MAB}$ cùng chắn cung $MB$ nên $\widehat{MEF} = \widehat{MEB} = 45^\circ$. Tam giác $EMF$ cân tại $M$ có góc ở đáy bằng $45^\circ$, nên $\widehat{MFE} = 45^\circ$ và $\widehat{EMF} = 90^\circ$. Vậy tam giác $EMF$ vuông cân tại $M$.

c) *Nghĩ ngược:* $MK \cdot ED = MD \cdot EK \Leftarrow \dfrac{MK}{MD} = \dfrac{EK}{ED} \Leftarrow EM$ là phân giác của góc $\widehat{DEK} \Leftarrow \widehat{DEM} = \widehat{MEK} = 45^\circ$.

Vì $\widehat{AEB} = 90^\circ$ và $E$ nằm giữa $A$, $D$ nên $\widehat{DEB} = 90^\circ$. Theo ý b), $\widehat{MEK} = \widehat{MEB} = 45^\circ$, nên $\widehat{DEM} = \widehat{DEB} - \widehat{MEB} = 45^\circ = \widehat{MEK}$. Vậy $EM$ là phân giác của góc $\widehat{DEK}$ trong tam giác $DEK$, với $M$ nằm trên cạnh $DK$.

Theo tính chất đường phân giác, $\dfrac{MK}{MD} = \dfrac{EK}{ED}$, tức $MK \cdot ED = MD \cdot EK$.
:::

:::exercise
Cho đường tròn $(O; R)$ và dây $AB$ cố định ($AB$ không là đường kính). Gọi $N$ là trung điểm của $AB$. Qua $N$ kẻ đường kính $CD$ của đường tròn $(O)$ ($C$ thuộc cung nhỏ $AB$). Lấy điểm $M$ bất kì trên cung lớn $AB$ ($M \ne A$, $M \ne B$), $MC$ cắt $AB$ tại $F$. Hai đường thẳng $DM$ và $AB$ cắt nhau tại $E$.

a) Chứng minh bốn điểm $M, N, C, E$ cùng thuộc một đường tròn.

b) Hai đường thẳng $DF$ và $CE$ cắt nhau tại $I$, đường thẳng $MI$ cắt đường thẳng $CD$ tại $K$. Chứng minh $KI \cdot KM = KC \cdot KD$ và $NE$ là tia phân giác của góc $\widehat{MNI}$.

c) Chứng minh rằng $\dfrac{KC}{KD} = \dfrac{CN}{DN}$.

![Đường tròn (O), dây AB có trung điểm N, đường kính CD đi qua N. M trên cung lớn AB, MC cắt AB tại F, DM cắt AB tại E, DF cắt CE tại I, MI cắt CD tại K.](/assets/img/hinh-vao-10/bc-4.svg)

::hint
Tam giác ẩn là $CDE$: hai đường cao $EN$ và $CM$ cắt nhau tại $F$, nên $DI$ là đường cao thứ ba và $I$ nằm trên đường tròn $(O)$. Ý c): $MC$ là phân giác trong của tam giác $MKN$, còn $MD \perp MC$; hãy dùng bổ đề phân giác ngoài.

::solution
a) Góc $\widehat{CMD}$ chắn nửa đường tròn nên $CM \perp DE$, tức $\widehat{CME} = 90^\circ$. Vì $N$ là trung điểm của dây $AB$ (không đi qua tâm) nên $ON \perp AB$, tức $\widehat{CNE} = 90^\circ$. Hai tam giác vuông $CME$ và $CNE$ có chung cạnh huyền $CE$, nên bốn điểm $M, N, C, E$ cùng thuộc đường tròn đường kính $CE$.

b) *Nghĩ ngược:* $KI \cdot KM = KC \cdot KD \Leftarrow \triangle KDI \backsim \triangle KMC \Leftarrow \widehat{KDI} = \widehat{KMC} \Leftarrow I$ thuộc đường tròn $(O)$.

*$I$ thuộc đường tròn $(O)$.* Trong tam giác $CDE$, ta có $EN \perp CD$ và $CM \perp DE$. Hai đường cao này cắt nhau tại $F$, nên $F$ là trực tâm; do đó $DF \perp CE$ tại $I$. Vì $\widehat{CID} = 90^\circ$ nên $I$ thuộc đường tròn đường kính $CD$, tức đường tròn $(O)$.

*Chứng minh $KI \cdot KM = KC \cdot KD$.* Hai góc nội tiếp $\widehat{CDI}$ và $\widehat{CMI}$ cùng chắn cung $CI$ nên bằng nhau. Vì $C$ nằm giữa $K$ và $D$, $I$ nằm giữa $K$ và $M$, nên $\widehat{KDI} = \widehat{CDI}$ và $\widehat{KMC} = \widehat{IMC}$. Hai tam giác $KDI$ và $KMC$ có chung góc $K$ và $\widehat{KDI} = \widehat{KMC}$, nên $\triangle KDI \backsim \triangle KMC$ (g.g). Suy ra $\dfrac{KD}{KM} = \dfrac{KI}{KC}$, tức $KI \cdot KM = KC \cdot KD$.

*$NE$ là phân giác của góc $\widehat{MNI}$.* Theo ý a), $\widehat{ENM} = \widehat{ECM}$ (cùng chắn cung $EM$ của đường tròn đường kính $CE$). Vì $\widehat{DNE} = \widehat{DIE} = 90^\circ$ nên $N$, $I$ cùng thuộc đường tròn đường kính $DE$, suy ra $\widehat{ENI} = \widehat{EDI}$. Tam giác $CME$ vuông tại $M$ nên $\widehat{ECM} = 90^\circ - \widehat{CED}$; tam giác $DIE$ vuông tại $I$ nên $\widehat{EDI} = 90^\circ - \widehat{CED}$. Do đó $\widehat{ENM} = \widehat{ENI}$, tức $NE$ là tia phân giác của góc $\widehat{MNI}$.

c) *Nghĩ ngược:* $\dfrac{KC}{KD} = \dfrac{CN}{DN} \Leftarrow MC$ là phân giác trong và $MD$ là phân giác ngoài của tam giác $MKN \Leftarrow \widehat{CMK} = \widehat{CMN}$.

*$MC$ là phân giác của góc $\widehat{KMN}$.* Theo ý a), $\widehat{CMN} = \widehat{CEN}$ (cùng chắn cung $CN$). Theo ý b), $\widehat{CMK} = \widehat{CMI} = \widehat{CDI}$. Tam giác $CNE$ vuông tại $N$ nên $\widehat{CEN} = 90^\circ - \widehat{DCE}$; tam giác $CID$ vuông tại $I$ nên $\widehat{CDI} = 90^\circ - \widehat{DCE}$. Do đó $\widehat{CMK} = \widehat{CMN}$.

*Áp dụng bổ đề phân giác ngoài.* Trong tam giác $MKN$, $MC$ là phân giác trong với $C$ nằm trên cạnh $KN$. Đường thẳng $MD$ vuông góc với $MC$ và cắt đường thẳng $KN$ tại $D$, nằm trên tia đối của tia $NK$. Theo bổ đề (với $X = K$, $Y = N$, $U = C$, $V = D$):
$$\dfrac{DN}{DK} = \dfrac{CN}{CK}, \quad \text{tức } \dfrac{KC}{KD} = \dfrac{CN}{DN}.$$
:::

Cả bốn bài đều xoay quanh một câu hỏi: tam giác nào đang giấu ba đường cao của nó trong hình? Khi đã tìm ra tam giác ấy, bạn hãy ghi sẵn bên lề các tứ giác có hai góc vuông và cặp phân giác trong, ngoài tại mỗi chân đường cao, rồi đối chiếu với điều đề hỏi.

</div>
