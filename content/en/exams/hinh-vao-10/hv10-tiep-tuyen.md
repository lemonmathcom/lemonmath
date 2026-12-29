---
title: "Grade 10 entrance geometry: two tangents and a secant"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: two tangents and a secant from an outside point, with worked examples and exercises."
minutes: 90
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Từ một điểm nằm ngoài đường tròn, ta kẻ hai tiếp tuyến và một cát tuyến: đây là hình quen thuộc bậc nhất của bài hình thi vào 10. Ý đầu thường hỏi bốn, năm điểm cùng thuộc một đường tròn; ý giữa hỏi một hệ thức tích; ý cuối hỏi một đường thẳng là tiếp tuyến. Khi đã nhìn ra ba hệ thức then chốt dưới đây, bạn sẽ thấy cả ba ý gần như nối tiếp nhau một cách tự nhiên.

## Ba hệ thức then chốt

Trong cả bài, $A$ là điểm nằm ngoài đường tròn $(O; R)$, $AB$ và $AC$ là hai tiếp tuyến ($B, C$ là tiếp điểm), $H$ là giao điểm của $AO$ và $BC$.

:::theorem Hệ thức 1: $OA$ là đường trung trực của $BC$
Vì $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC = R$ nên $A$ và $O$ cùng nằm trên đường trung trực của $BC$. Do đó $OA \perp BC$ tại trung điểm $H$ của $BC$.
:::

:::theorem Hệ thức 2: $OH \cdot OA = R^2$ và $AH \cdot AO = AB^2$
Hai tam giác vuông $OHB$ và $OBA$ có chung góc $O$ nên $\triangle OHB \backsim \triangle OBA$, suy ra $\dfrac{OH}{OB} = \dfrac{OB}{OA}$, tức $OH \cdot OA = OB^2 = R^2$. Làm tương tự với hai tam giác vuông $AHB$ và $ABO$ (chung góc $A$), ta được $AH \cdot AO = AB^2$.
:::

:::theorem Hệ thức 3: tích trên một cát tuyến
Một đường thẳng qua $A$ cắt đường tròn tại $M$ và $N$ ($M$ nằm giữa $A$ và $N$). Gọi $I$ là trung điểm của $MN$ thì $OI \perp MN$ và
$$AM \cdot AN = (AI - IM)(AI + IM) = AI^2 - IM^2 = (AO^2 - OI^2) - (R^2 - OI^2) = AO^2 - R^2 = AB^2.$$
:::

Hệ thức 3 chỉ cần định lí Pythagore, không cần đến góc tạo bởi tia tiếp tuyến và dây cung. Lời giải trong chuyên đề này cố ý chỉ dùng góc nội tiếp, tam giác đồng dạng và định lí Pythagore, nên học sinh học theo bộ sách nào cũng đọc được.

## Cách chứng minh một đường thẳng là tiếp tuyến

Muốn chứng minh $SF$ là tiếp tuyến tại điểm $F$ của đường tròn, ta cần $\widehat{OFS} = 90^\circ$. Trong mô hình này, góc vuông ấy hầu như luôn đến từ một cặp tam giác đồng dạng theo trường hợp cạnh – góc – cạnh:

- tìm một điểm $I$ trên đoạn $OS$ sao cho đã biết $\widehat{OIF} = 90^\circ$ (thường $I$ là trung điểm một dây);
- chứng minh $OI \cdot OS = R^2 = OF^2$, tức $\dfrac{OI}{OF} = \dfrac{OF}{OS}$;
- hai tam giác $OIF$ và $OFS$ có chung góc $O$ nên đồng dạng (c.g.c), suy ra $\widehat{OFS} = \widehat{OIF} = 90^\circ$.

Đẳng thức $OI \cdot OS = R^2$ lại thường có được nhờ Hệ thức 2 và một cặp tam giác vuông chung góc $O$. Đó chính là cách **nghĩ ngược**: đứng ở điều cần chứng minh rồi hỏi "muốn có điều này thì cần gì trước đó?", cho tới khi gặp giả thiết.

:::tip Nghĩ ngược trước khi viết
Trước khi đặt bút, bạn thử viết ra nháp một chuỗi ngắn theo chiều ngược: "$SF$ là tiếp tuyến $\Leftarrow \widehat{OFS} = 90^\circ \Leftarrow \triangle OIF \backsim \triangle OFS \Leftarrow OI \cdot OS = OF^2$". Khi chuỗi ấy chạm tới điều đã biết, lời giải chỉ còn là chép lại theo chiều xuôi.
:::

## Ví dụ minh họa

:::example
Từ điểm $A$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm). Qua $A$ kẻ đường thẳng $d$ nằm giữa $AB$ và $AO$, cắt đường tròn tại $E$ và $F$ ($E$ nằm giữa $A$ và $F$). Gọi $H$ là trung điểm của $BC$, $I$ là trung điểm của $EF$. Đường thẳng vuông góc với $EF$ tại $I$ cắt đường thẳng $BC$ tại $S$. Chứng minh rằng:

a) Năm điểm $A, B, I, O, C$ cùng thuộc một đường tròn. Xác định tâm $M$ của đường tròn đó.

b) $OH \cdot OA = OE^2$.

c) $SF$ là tiếp tuyến của đường tròn $(O)$.

![Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến AEF tới đường tròn (O). H là trung điểm BC, I là trung điểm EF, OI cắt đường thẳng BC tại S.](/assets/img/hinh-vao-10/tt-1.svg)

**Lời giải.**

a) *Nghĩ ngược:* năm điểm cùng thuộc một đường tròn $\Leftarrow$ ba góc $\widehat{ABO}$, $\widehat{ACO}$, $\widehat{AIO}$ cùng vuông.

Vì $AB$, $AC$ là các tiếp tuyến tại $B$, $C$ nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Tam giác $OEF$ cân tại $O$ ($OE = OF = R$) có $OI$ là đường trung tuyến nên $OI$ cũng là đường cao, tức $\widehat{AIO} = 90^\circ$.

Ba tam giác $ABO$, $ACO$, $AIO$ vuông lần lượt tại $B$, $C$, $I$ và có chung cạnh huyền $AO$. Trung điểm $M$ của $AO$ cách đều $A, B, I, O, C$ (trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền). Vậy năm điểm ấy cùng thuộc đường tròn tâm $M$ là trung điểm của $AO$, bán kính $\dfrac{AO}{2}$.

b) *Nghĩ ngược:* $OH \cdot OA = OE^2 \Leftarrow OH \cdot OA = OB^2 \Leftarrow \triangle OHB \backsim \triangle OBA$.

Vì $AB = AC$ và $OB = OC$ nên $OA$ là đường trung trực của $BC$; do đó $OA \perp BC$ tại trung điểm $H$ của $BC$. Hai tam giác $OHB$ và $OBA$ có $\widehat{OHB} = \widehat{OBA} = 90^\circ$ và chung góc $O$, nên $\triangle OHB \backsim \triangle OBA$ (g.g). Suy ra $\dfrac{OH}{OB} = \dfrac{OB}{OA}$, tức $OH \cdot OA = OB^2$. Mà $OB = OE = R$, nên $OH \cdot OA = OE^2$. $\quad (1)$

c) *Nghĩ ngược:* $SF$ là tiếp tuyến $\Leftarrow \widehat{OFS} = 90^\circ \Leftarrow \triangle OIF \backsim \triangle OFS \Leftarrow OI \cdot OS = OF^2 \Leftarrow OI \cdot OS = OH \cdot OA$.

Đường thẳng vuông góc với $EF$ tại $I$ chính là đường thẳng $OI$, nên $S$ nằm trên đường thẳng $OI$. Hai tam giác $OHS$ và $OIA$ có $\widehat{OHS} = \widehat{OIA} = 90^\circ$ và chung góc $O$, nên $\triangle OHS \backsim \triangle OIA$ (g.g). Suy ra $\dfrac{OH}{OI} = \dfrac{OS}{OA}$, tức $OI \cdot OS = OH \cdot OA$. Kết hợp với $(1)$ và $OE = OF$, ta có $OI \cdot OS = OF^2$, hay $\dfrac{OI}{OF} = \dfrac{OF}{OS}$.

Hai tam giác $OIF$ và $OFS$ có $\dfrac{OI}{OF} = \dfrac{OF}{OS}$ và chung góc $\widehat{IOF}$, nên $\triangle OIF \backsim \triangle OFS$ (c.g.c). Suy ra $\widehat{OFS} = \widehat{OIF} = 90^\circ$, tức $SF \perp OF$ tại $F$. Vì $F$ thuộc đường tròn $(O)$ nên $SF$ là tiếp tuyến của đường tròn $(O)$.
:::

Ở ví dụ thứ hai, hình vẫn là hai tiếp tuyến và một cát tuyến, chỉ khác là cát tuyến đi qua đầu mút của một đường kính. Bạn thử để ý xem ý c) lặp lại đúng khuôn của ý c) vừa rồi như thế nào.

:::example
Cho đường tròn $(O)$ bán kính $R = 2$ cm và điểm $A$ nằm ngoài đường tròn. Từ $A$ vẽ các tiếp tuyến $AB$, $AC$ với đường tròn ($B$, $C$ là các tiếp điểm); $AO$ cắt $BC$ tại $D$.

a) Chứng minh bốn điểm $A, B, O, C$ cùng thuộc một đường tròn và $OA$ là đường trung trực của $BC$.

b) Vẽ đường kính $BE$ của đường tròn $(O)$; $AE$ cắt đường tròn $(O)$ tại điểm thứ hai $F$. Gọi $G$ là trung điểm của $EF$; đường thẳng $OG$ cắt đường thẳng $BC$ tại $H$. Tính tích $OA \cdot OD$ và chứng minh $OA \cdot OD = OG \cdot OH$.

c) Chứng minh $EH$ là tiếp tuyến của đường tròn $(O)$.

![Đường tròn (O) bán kính 2 cm, hai tiếp tuyến AB, AC; AO cắt BC tại D. Đường kính BE, AE cắt đường tròn tại F, G là trung điểm EF, OG cắt BC tại H.](/assets/img/hinh-vao-10/tt-2.svg)

**Lời giải.**

a) Vì $AB$, $AC$ là hai tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $AO$. Vậy bốn điểm $A, B, O, C$ cùng thuộc đường tròn đường kính $AO$.

Ngoài ra $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC = R$, nên $A$ và $O$ cùng nằm trên đường trung trực của $BC$. Vậy $OA$ là đường trung trực của $BC$.

b) *Nghĩ ngược:* $OA \cdot OD = OG \cdot OH \Leftarrow \dfrac{OG}{OD} = \dfrac{OA}{OH} \Leftarrow \triangle OGA \backsim \triangle ODH$.

Theo ý a), $OA \perp BC$ tại $D$. Hai tam giác vuông $ODB$ và $OBA$ có chung góc $O$ nên $\triangle ODB \backsim \triangle OBA$ (g.g), suy ra $\dfrac{OD}{OB} = \dfrac{OB}{OA}$, tức
$$OA \cdot OD = OB^2 = R^2 = 2^2 = 4 \ (\text{cm}^2).$$

Tam giác $OEF$ cân tại $O$ có $OG$ là đường trung tuyến nên $OG \perp EF$, tức $\widehat{OGA} = 90^\circ$. Hai tam giác $OGA$ và $ODH$ có $\widehat{OGA} = \widehat{ODH} = 90^\circ$ và chung góc $O$, nên $\triangle OGA \backsim \triangle ODH$ (g.g). Suy ra $\dfrac{OG}{OD} = \dfrac{OA}{OH}$, tức $OA \cdot OD = OG \cdot OH$.

c) *Nghĩ ngược:* $EH$ là tiếp tuyến $\Leftarrow \widehat{OEH} = 90^\circ \Leftarrow \triangle OEH \backsim \triangle OGE \Leftarrow OG \cdot OH = OE^2$.

Theo ý b), $OG \cdot OH = OA \cdot OD = R^2 = OE^2$, nên $\dfrac{OG}{OE} = \dfrac{OE}{OH}$. Hai tam giác $OGE$ và $OEH$ có tỉ số ấy và chung góc $\widehat{GOE}$, nên $\triangle OGE \backsim \triangle OEH$ (c.g.c). Suy ra $\widehat{OEH} = \widehat{OGE} = 90^\circ$, tức $HE \perp OE$ tại $E$. Vì $E$ thuộc đường tròn $(O)$ nên $EH$ là tiếp tuyến của đường tròn $(O)$.
:::

:::warning Chỗ dễ trượt
Khi viết "hai tam giác có chung góc $O$", bạn nhớ liếc lại hình để chắc rằng các điểm nằm đúng trên các tia xuất phát từ $O$. Chẳng hạn ở ví dụ 2, $D$ nằm trên tia $OA$ và $H$ nằm trên tia $OG$, nên góc $\widehat{GOA}$ và góc $\widehat{DOH}$ thực sự là một góc.
:::

## Bài luyện tập

Bốn bài dưới đây xếp từ quen đến khó dần. Trước khi mở lời giải, bạn thử tự viết chuỗi nghĩ ngược cho từng ý, rồi mới đối chiếu.

:::exercise
Từ điểm $A$ ở ngoài đường tròn $(O; R)$ vẽ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm) và cát tuyến $AMN$ ($M$ nằm giữa $A$ và $N$) sao cho cung $MBN$ nhỏ hơn cung $MCN$. Gọi $H$ là trung điểm của đoạn $MN$. Đường thẳng $BC$ cắt đoạn $OA$ và tia $OH$ theo thứ tự tại $I$ và $L$. Chứng minh rằng:

a) Bốn điểm $B, H, O, C$ cùng nằm trên một đường tròn.

b) $R^2 = OH \cdot OL$ và $\widehat{MIN} = 2\widehat{MCN}$.

c) $LN$ là tiếp tuyến của đường tròn $(O)$.

![Hai tiếp tuyến AB, AC và cát tuyến AMN của đường tròn (O). H là trung điểm MN; BC cắt OA tại I và cắt tia OH tại L.](/assets/img/hinh-vao-10/tt-3.svg)

::hint
Ý a): ba góc $\widehat{ABO}$, $\widehat{ACO}$, $\widehat{AHO}$ cùng vuông. Ý b) phần hai: chứng minh $AI \cdot AO = AM \cdot AN$ (Hệ thức 2 và Hệ thức 3), từ đó có hai cặp tam giác đồng dạng $AMI$, $AON$ và $AIN$, $AMO$. Ý c): làm như ý c) của ví dụ 1.

::solution
a) Tam giác $OMN$ cân tại $O$ có $OH$ là đường trung tuyến nên $OH \perp MN$, tức $\widehat{AHO} = 90^\circ$. Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Ba tam giác vuông $AHO$, $ABO$, $ACO$ có chung cạnh huyền $AO$, nên $H, B, C$ cùng thuộc đường tròn đường kính $AO$. Vậy bốn điểm $B, H, O, C$ cùng nằm trên đường tròn đường kính $AO$.

b) *Chứng minh $R^2 = OH \cdot OL$.* Vì $OA$ là đường trung trực của $BC$ nên $OA \perp BC$ tại $I$. Hai tam giác vuông $OIB$ và $OBA$ có chung góc $O$, nên $\triangle OIB \backsim \triangle OBA$ (g.g), suy ra $OI \cdot OA = OB^2 = R^2$. $\quad (1)$

Hai tam giác $OHA$ và $OIL$ có $\widehat{OHA} = \widehat{OIL} = 90^\circ$ và chung góc $O$, nên $\triangle OHA \backsim \triangle OIL$ (g.g), suy ra $\dfrac{OH}{OI} = \dfrac{OA}{OL}$, tức $OH \cdot OL = OI \cdot OA$. $\quad (2)$

Từ $(1)$ và $(2)$ suy ra $R^2 = OH \cdot OL$.

*Chứng minh $\widehat{MIN} = 2\widehat{MCN}$.* Vì $H$ là trung điểm của $MN$ và $M$ nằm giữa $A$, $N$ nên $AM = AH - HM$, $AN = AH + HM$. Áp dụng định lí Pythagore cho các tam giác vuông $AHO$, $MHO$, $ABO$:
$$AM \cdot AN = AH^2 - HM^2 = (AO^2 - OH^2) - (R^2 - OH^2) = AO^2 - R^2 = AB^2.$$
Tương tự $(1)$, hai tam giác vuông $AIB$ và $ABO$ có chung góc $A$ nên $AI \cdot AO = AB^2$. Do đó $AI \cdot AO = AM \cdot AN$.

Từ đẳng thức này, $\dfrac{AM}{AO} = \dfrac{AI}{AN}$; hai tam giác $AMI$ và $AON$ có chung góc $A$ nên $\triangle AMI \backsim \triangle AON$ (c.g.c), suy ra $\widehat{AIM} = \widehat{ANO}$. Cũng từ đẳng thức ấy, $\dfrac{AI}{AM} = \dfrac{AN}{AO}$, nên $\triangle AIN \backsim \triangle AMO$ (c.g.c), suy ra $\widehat{AIN} = \widehat{AMO}$.

Tam giác $OMN$ cân tại $O$ nên $\widehat{OMN} = \widehat{ONM}$, góc này nhọn. Vì $M$ nằm giữa $A$ và $N$ nên $\widehat{AMO} = 180^\circ - \widehat{OMN}$, còn $\widehat{ANO} = \widehat{ONM}$. Như vậy $\widehat{AIM} < \widehat{AIN}$; mà $M$, $N$ nằm cùng phía đối với đường thẳng $OA$, nên tia $IM$ nằm giữa hai tia $IA$ và $IN$. Do đó
$$\widehat{MIN} = \widehat{AIN} - \widehat{AIM} = (180^\circ - \widehat{OMN}) - \widehat{ONM} = 180^\circ - 2\widehat{ONM} = \widehat{MON}.$$
Góc $\widehat{MCN}$ là góc nội tiếp chắn cung nhỏ $MN$ (cung chứa $B$), còn $\widehat{MON}$ là góc ở tâm chắn cung ấy, nên $\widehat{MON} = 2\widehat{MCN}$. Vậy $\widehat{MIN} = 2\widehat{MCN}$.

c) Theo ý b), $OH \cdot OL = R^2 = ON^2$, nên $\dfrac{OH}{ON} = \dfrac{ON}{OL}$. Hai tam giác $OHN$ và $ONL$ có tỉ số ấy và chung góc $\widehat{HON}$, nên $\triangle OHN \backsim \triangle ONL$ (c.g.c). Suy ra $\widehat{ONL} = \widehat{OHN} = 90^\circ$, tức $LN \perp ON$ tại $N$ thuộc đường tròn. Vậy $LN$ là tiếp tuyến của đường tròn $(O)$.
:::

:::exercise
Cho đường tròn $(O)$ đường kính $AB$, lấy điểm $C$ thuộc đường tròn sao cho $AC > BC$. Tiếp tuyến tại $A$ và tiếp tuyến tại $C$ của đường tròn $(O)$ cắt nhau tại $M$. Gọi $H$ là giao điểm của $OM$ và $AC$, $K$ là giao điểm của $AC$ và $MB$. Đường thẳng $MB$ cắt đường tròn $(O)$ tại điểm thứ hai $D$; gọi $I$ là trung điểm của $BD$.

a) Chứng minh tứ giác $OHKI$ nội tiếp.

b) Chứng minh $MD \cdot MB = MK \cdot MI$.

c) Tia $AC$ cắt tia $OI$ tại $N$. Chứng minh $BN$ là tiếp tuyến của đường tròn $(O)$.

![Đường tròn (O) đường kính AB, tiếp tuyến tại A và tại C cắt nhau tại M. OM cắt AC tại H, MB cắt AC tại K và cắt đường tròn tại D, I là trung điểm BD, tia OI cắt tia AC tại N.](/assets/img/hinh-vao-10/tt-4.svg)

::hint
Ý a): $H$ và $I$ cùng nhìn $OK$ dưới góc vuông. Ý b): ba tích $MD \cdot MB$, $MH \cdot MO$, $MK \cdot MI$ cùng bằng $MA^2$. Ý c): chứng minh $ON \cdot OI = OB^2$.

::solution
a) Vì $MA = MC$ (tính chất hai tiếp tuyến cắt nhau) và $OA = OC$ nên $OM$ là đường trung trực của $AC$, suy ra $OM \perp AC$ tại $H$, tức $\widehat{OHK} = 90^\circ$. Tam giác $OBD$ cân tại $O$ có $OI$ là đường trung tuyến nên $OI \perp BD$, tức $\widehat{OIK} = 90^\circ$. Hai tam giác vuông $OHK$ và $OIK$ có chung cạnh huyền $OK$, nên $H$ và $I$ cùng thuộc đường tròn đường kính $OK$. Vậy tứ giác $OHKI$ nội tiếp.

b) Góc $\widehat{ADB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{ADB} = 90^\circ$, tức $AD \perp MB$. Hai tam giác $MDA$ và $MAB$ có $\widehat{MDA} = \widehat{MAB} = 90^\circ$ và chung góc $M$, nên $\triangle MDA \backsim \triangle MAB$ (g.g), suy ra $MD \cdot MB = MA^2$. $\quad (1)$

Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $\triangle MHA \backsim \triangle MAO$ (g.g), suy ra $MH \cdot MO = MA^2$. $\quad (2)$

Hai tam giác $MHK$ và $MIO$ có $\widehat{MHK} = \widehat{MIO} = 90^\circ$ và chung góc $M$, nên $\triangle MHK \backsim \triangle MIO$ (g.g), suy ra $\dfrac{MH}{MI} = \dfrac{MK}{MO}$, tức $MH \cdot MO = MK \cdot MI$. $\quad (3)$

Từ $(1)$, $(2)$, $(3)$ suy ra $MD \cdot MB = MK \cdot MI$.

c) Hai tam giác $OIM$ và $OHN$ có $\widehat{OIM} = \widehat{OHN} = 90^\circ$ và chung góc $O$, nên $\triangle OIM \backsim \triangle OHN$ (g.g), suy ra $\dfrac{OI}{OH} = \dfrac{OM}{ON}$, tức $ON \cdot OI = OM \cdot OH$. Hai tam giác vuông $OHA$ và $OAM$ có chung góc $O$ nên $OM \cdot OH = OA^2 = OB^2$. Do đó $ON \cdot OI = OB^2$, hay $\dfrac{ON}{OB} = \dfrac{OB}{OI}$.

Hai tam giác $ONB$ và $OBI$ có tỉ số ấy và chung góc $\widehat{BON}$, nên $\triangle ONB \backsim \triangle OBI$ (c.g.c). Suy ra $\widehat{OBN} = \widehat{OIB} = 90^\circ$, tức $BN \perp OB$ tại $B$ thuộc đường tròn. Vậy $BN$ là tiếp tuyến của đường tròn $(O)$.
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$. Các đường cao $AD$, $BE$, $CF$ ($D \in BC$, $E \in AC$, $F \in AB$) cắt nhau tại $H$; $M$ là trung điểm của $BC$.

a) Chứng minh $AEHF$ là tứ giác nội tiếp.

b) Chứng minh các đường thẳng $ME$ và $MF$ là tiếp tuyến của đường tròn ngoại tiếp tứ giác $AEHF$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H, M là trung điểm BC. Đường tròn đường kính AH đi qua E và F.](/assets/img/hinh-vao-10/tt-5.svg)

::hint
Tâm của đường tròn ngoại tiếp $AEHF$ là trung điểm $I$ của $AH$. Hãy dùng hai tam giác cân $IAE$ và $MEC$, cùng với $\widehat{DAC} + \widehat{DCA} = 90^\circ$.

::solution
a) Vì $BE \perp AC$ và $CF \perp AB$ nên $\widehat{AEH} = \widehat{AFH} = 90^\circ$. Hai tam giác vuông $AEH$ và $AFH$ có chung cạnh huyền $AH$, nên $E$ và $F$ cùng thuộc đường tròn đường kính $AH$. Vậy $AEHF$ là tứ giác nội tiếp, đường tròn ngoại tiếp có tâm $I$ là trung điểm của $AH$.

b) Tam giác $BEC$ vuông tại $E$ có $EM$ là đường trung tuyến ứng với cạnh huyền nên $ME = MC = \dfrac{BC}{2}$. Do đó tam giác $MEC$ cân tại $M$, suy ra $\widehat{MEC} = \widehat{MCE}$.

Tam giác $IAE$ cân tại $I$ ($IA = IE$) nên $\widehat{IEA} = \widehat{IAE}$.

Tam giác $ADC$ vuông tại $D$ nên $\widehat{DAC} + \widehat{DCA} = 90^\circ$, tức $\widehat{IAE} + \widehat{MCE} = 90^\circ$. Suy ra $\widehat{IEA} + \widehat{MEC} = 90^\circ$.

Vì $E$ nằm giữa $A$ và $C$ nên $\widehat{IEA} + \widehat{IEM} + \widehat{MEC} = 180^\circ$, do đó $\widehat{IEM} = 90^\circ$, tức $ME \perp IE$ tại $E$. Vậy $ME$ là tiếp tuyến của đường tròn ngoại tiếp tứ giác $AEHF$.

Làm tương tự với tam giác vuông $BFC$, tam giác cân $IAF$ và tam giác vuông $ADB$, ta được $MF \perp IF$ tại $F$, nên $MF$ cũng là tiếp tuyến của đường tròn ấy.
:::

:::exercise
Cho đường tròn tâm $O$. Từ điểm $M$ nằm ngoài đường tròn kẻ hai tiếp tuyến $MC$, $MD$ và cát tuyến $MAB$ ($A, B, C, D$ thuộc đường tròn, dây $AB$ không đi qua $O$, $A$ nằm giữa $M$ và $B$). Gọi $I$ là trung điểm của $AB$, $H$ là giao điểm của $MO$ và $CD$.

a) Chứng minh năm điểm $M, O, I, C, D$ cùng nằm trên một đường tròn.

b) Gọi $E$ là giao điểm của hai đường thẳng $CD$ và $OI$, $S$ là giao điểm của $MI$ và $EH$, $K$ là giao điểm của hai đường thẳng $OS$ và $ME$. Chứng minh $OK \perp ME$.

c) Chứng minh $MH \cdot MO + EI \cdot EO = ME^2$.

![Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O); I là trung điểm AB, H là giao điểm của MO và CD. CD cắt OI tại E, MI cắt EH tại S, OS cắt ME tại K.](/assets/img/hinh-vao-10/tt-6.svg)

::hint
Ý b): trong tam giác $OME$, hai đường $MI$ và $EH$ là hai đường cao. Ý c): viết $MH \cdot MO = MK \cdot ME$ và $EI \cdot EO = EK \cdot EM$ rồi cộng lại.

::solution
a) Vì $MC$, $MD$ là tiếp tuyến nên $\widehat{MCO} = \widehat{MDO} = 90^\circ$. Tam giác $OAB$ cân tại $O$ có $OI$ là đường trung tuyến, và dây $AB$ không đi qua $O$, nên $OI \perp AB$, tức $\widehat{MIO} = 90^\circ$. Ba tam giác vuông $MCO$, $MDO$, $MIO$ có chung cạnh huyền $MO$, nên $C, D, I$ cùng thuộc đường tròn đường kính $MO$. Vậy năm điểm $M, O, I, C, D$ cùng nằm trên đường tròn đường kính $MO$.

b) Xét tam giác $OME$. Vì $OI \perp AB$ và $E$ nằm trên đường thẳng $OI$ nên $MI \perp OE$, tức $MI$ là một đường cao của tam giác $OME$. Vì $OM$ là đường trung trực của $CD$ nên $CD \perp OM$ tại $H$; mà $E$ thuộc $CD$, nên $EH \perp OM$, tức $EH$ là một đường cao nữa.

Hai đường cao $MI$ và $EH$ cắt nhau tại $S$, nên $S$ là trực tâm của tam giác $OME$. Do đó đường thẳng $OS$ là đường cao thứ ba, tức $OK \perp ME$.

c) Hai tam giác $MHE$ và $MKO$ có $\widehat{MHE} = \widehat{MKO} = 90^\circ$ và chung góc $M$, nên $\triangle MHE \backsim \triangle MKO$ (g.g), suy ra $\dfrac{MH}{MK} = \dfrac{ME}{MO}$, tức $MH \cdot MO = MK \cdot ME$.

Hai tam giác $EIM$ và $EKO$ có $\widehat{EIM} = \widehat{EKO} = 90^\circ$ và chung góc $E$, nên $\triangle EIM \backsim \triangle EKO$ (g.g), suy ra $EI \cdot EO = EK \cdot EM$.

Hai góc $\widehat{OME}$ và $\widehat{OEM}$ của tam giác $OME$ đều nhọn (vì $H$ nằm trên tia $MO$, $I$ nằm trên tia $EO$, nên hai góc ấy là góc nhọn của các tam giác vuông $MHE$ và $MIE$), nên chân đường cao $K$ nằm giữa $M$ và $E$. Cộng hai đẳng thức trên:
$$MH \cdot MO + EI \cdot EO = ME \cdot (MK + KE) = ME \cdot ME = ME^2.$$
:::

Cả sáu bài trong chuyên đề này đều xoay quanh ba hệ thức ở đầu trang và một cặp tam giác đồng dạng cạnh – góc – cạnh. Khi gặp một đề mới có hai tiếp tuyến, bạn hãy vẽ ngay $OA \perp BC$ tại $H$ và ghi sẵn $OH \cdot OA = R^2$ bên lề: rất có thể đó chính là chiếc chìa khóa của ý cuối.

</div>
