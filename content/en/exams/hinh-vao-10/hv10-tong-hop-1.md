---
title: "Grade 10 entrance geometry: mixed problems (part 1)"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: mixed problems to practise spotting the right model."
minutes: 300
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Sau các trang mô hình, đây là lúc bạn tự nhận ra mô hình trong một đề chưa gắn nhãn. Hai mươi hai bài dưới đây được chọn từ các đề thi vào 10, mỗi bài pha trộn hai ba mô hình đã học. Khi luyện xong trang này, bạn sẽ thấy một đề hình lạ thật ra chỉ là vài mảnh quen ghép lại với nhau.

## Trước khi bắt đầu

**Đọc một đề hình ba ý như thế nào.** Bạn vẽ hình thật to, đánh dấu ngay mọi góc vuông có sẵn: tiếp tuyến với bán kính, góc nội tiếp chắn nửa đường tròn, đường nối tâm với trung điểm một dây. Ý a) gần như luôn là gom điểm vào một đường tròn bằng các góc vuông ấy. Ý b) thường là một hệ thức tích, và hệ thức này rất hay được dùng lại ở ý c). Vì vậy, trước khi làm ý c), bạn hãy đọc lại kết quả của hai ý trước và tự hỏi: "kết quả nào có thể nối vào điều cần chứng minh?".

**Nhận ra mô hình nào đang ẩn trong hình.**

- Có hai tiếp tuyến $AB$, $AC$ kẻ từ một điểm: vẽ ngay $OA \perp BC$ tại $H$ và ghi sẵn $OH \cdot OA = R^2$, $AH \cdot AO = AB^2$ (trang *Mô hình hai tiếp tuyến và cát tuyến*).
- Có một cát tuyến $AMN$: tích $AM \cdot AN = AO^2 - R^2$ chứng minh được bằng định lí Pythagore qua trung điểm của dây $MN$.
- Đề hỏi một điểm là trung điểm của đoạn nằm trên một đường vuông góc: nghĩ tới **bổ đề trung điểm**, tức là tính hai đoạn bằng một cặp tam giác vuông đồng dạng rồi so sánh.
- Đề hỏi hai đường thẳng song song hoặc một tỉ số: nghĩ tới **định lí Thalès** và Thalès đảo.
- Đề hỏi ba điểm thẳng hàng: chứng minh hai tia trùng nhau, hoặc chỉ ra một điểm có góc vuông nên phải nằm trên đường tròn.
- Có hai đường vuông góc cắt nhau trong một tam giác: đường thứ ba đi qua giao điểm ấy là **đường cao thứ ba**.

:::tip Nghĩ ngược vẫn là chìa khóa
Ở mỗi ý khó, bạn viết ra nháp chuỗi "điều cần chứng minh $\Leftarrow$ ... $\Leftarrow$ ..." cho tới khi gặp một điều đã biết. Trong lời giải dưới đây, dòng *Nghĩ ngược* đặt ngay đầu mỗi ý để bạn đối chiếu.
:::

## Ví dụ minh họa

:::example
Từ điểm $A$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm). Kẻ dây $BD$ song song với $OA$; đường thẳng $AD$ cắt đường tròn tại điểm thứ hai $E$.

a) Chứng minh tứ giác $ABOC$ nội tiếp.

b) Chứng minh $AB^2 = AD \cdot AE$.

c) Gọi $H$, $K$ lần lượt là giao điểm của $OA$ với $BC$ và với $BE$. Chứng minh $KA = KH$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); dây BD song song với OA, AD cắt đường tròn tại E. OA cắt BC tại H và cắt BE tại K, K là trung điểm AH.](/assets/img/hinh-vao-10/g1-1.svg)

**Lời giải.**

a) Vì $AB$, $AC$ là các tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $AO$. Vậy tứ giác $ABOC$ nội tiếp.

b) *Nghĩ ngược:* $AB^2 = AD \cdot AE \Leftarrow AE \cdot AD = AO^2 - R^2 \Leftarrow$ định lí Pythagore qua trung điểm của dây $DE$.

Gọi $J$ là trung điểm của $DE$. Tam giác $ODE$ cân tại $O$ nên $OJ \perp DE$. Vì $E$ nằm giữa $A$ và $D$ nên $AE = AJ - JE$ và $AD = AJ + JE$. Áp dụng định lí Pythagore cho các tam giác vuông $AJO$, $EJO$, $ABO$:
$$AE \cdot AD = AJ^2 - JE^2 = (AO^2 - OJ^2) - (R^2 - OJ^2) = AO^2 - R^2 = AB^2.$$

c) *Nghĩ ngược:* $KA = KH \Leftarrow KA^2 = KE \cdot KB = KH^2 \Leftarrow \triangle KAE \backsim \triangle KBA$ và $\triangle KHE \backsim \triangle KBH$.

*Chứng minh $KA^2 = KE \cdot KB$.* Từ ý b), $\dfrac{AB}{AD} = \dfrac{AE}{AB}$; hai tam giác $ABE$ và $ADB$ có chung góc $A$ nên $\triangle ABE \backsim \triangle ADB$ (c.g.c), suy ra $\widehat{ABE} = \widehat{ADB}$. Vì $BD \parallel OA$ nên $\widehat{KAE} = \widehat{ADB}$ (so le trong). Do đó $\widehat{KAE} = \widehat{KBA}$. Hai tam giác $KAE$ và $KBA$ có chung góc $K$ nên $\triangle KAE \backsim \triangle KBA$ (g.g), suy ra $KA^2 = KE \cdot KB$.

*Chứng minh $KH^2 = KE \cdot KB$.* Vì $AB = AC$ và $OB = OC$ nên $OA$ là đường trung trực của $BC$, tức $OA \perp BC$ tại $H$. Do $BD \parallel OA$ nên $BD \perp BC$, tức $\widehat{DBC} = 90^\circ$. Góc ở tâm $\widehat{DOC} = 2\widehat{DBC} = 180^\circ$, nên $DC$ là một đường kính.

Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$ nên $AH \cdot AO = AB^2 = AE \cdot AD$. Suy ra $\dfrac{AH}{AD} = \dfrac{AE}{AO}$; hai tam giác $AHE$ và $ADO$ có chung góc $A$ nên $\triangle AHE \backsim \triangle ADO$ (c.g.c), do đó $\widehat{AHE} = \widehat{ADO}$. Vì $O$ nằm trên đoạn $DC$ và $E$ nằm trên đoạn $DA$, ta có $\widehat{ADO} = \widehat{EDC}$. Hai góc nội tiếp $\widehat{EDC}$ và $\widehat{EBC}$ cùng chắn cung $EC$ nên bằng nhau. Như vậy $\widehat{KHE} = \widehat{KBH}$. Hai tam giác $KHE$ và $KBH$ có chung góc $K$ nên đồng dạng (g.g), suy ra $KH^2 = KE \cdot KB$.

Từ hai kết quả trên, $KA^2 = KH^2$, tức $KA = KH$.
:::

Ở ví dụ thứ hai, đường kính và tiếp tuyến tại một đầu mút tạo ra một cặp tam giác vuông đồng dạng. Cặp tam giác này sẽ còn trở lại ở rất nhiều bài luyện, nên bạn hãy đọc kĩ ý d).

:::example
Cho đường tròn $(O)$ đường kính $AB$ và điểm $C$ thuộc đường tròn sao cho $AC < BC$. Gọi $H$ là trung điểm của $BC$. Tiếp tuyến tại $B$ của đường tròn cắt đường thẳng $OH$ tại $D$.

a) Chứng minh $DH \cdot DO = DB^2$.

b) Chứng minh $DC$ là tiếp tuyến của đường tròn $(O)$.

c) Đường thẳng $AD$ cắt đường tròn tại $E$ ($E$ khác $A$); gọi $M$ là trung điểm của $AE$. Chứng minh bốn điểm $D, B, M, C$ cùng thuộc một đường tròn.

d) Gọi $I$ là trung điểm của $DH$; $BI$ cắt đường tròn tại $F$ ($F$ khác $B$). Chứng minh ba điểm $A, H, F$ thẳng hàng.

![Đường tròn (O) đường kính AB, H là trung điểm BC, tiếp tuyến tại B cắt OH tại D. AD cắt đường tròn tại E, M là trung điểm AE; I là trung điểm DH, BI cắt đường tròn tại F nằm trên đường thẳng AH.](/assets/img/hinh-vao-10/g1-2.svg)

**Lời giải.**

a) *Nghĩ ngược:* $DH \cdot DO = DB^2 \Leftarrow \triangle DHB \backsim \triangle DBO \Leftarrow$ hai tam giác vuông chung góc $D$.

Tam giác $OBC$ cân tại $O$ có $OH$ là đường trung tuyến nên $OH \perp BC$. Hai tam giác $DHB$ (vuông tại $H$) và $DBO$ (vuông tại $B$ vì $DB$ là tiếp tuyến) có chung góc $D$, nên $\triangle DHB \backsim \triangle DBO$ (g.g). Suy ra $\dfrac{DH}{DB} = \dfrac{DB}{DO}$, tức $DH \cdot DO = DB^2$.

b) Đường thẳng $OD$ vuông góc với $BC$ tại trung điểm $H$, nên $OD$ là đường trung trực của $BC$ và $DC = DB$. Hai tam giác $DCO$ và $DBO$ có $DC = DB$, $OC = OB$ và chung cạnh $OD$, nên chúng bằng nhau (c.c.c). Suy ra $\widehat{DCO} = \widehat{DBO} = 90^\circ$. Vậy $DC$ là tiếp tuyến của đường tròn $(O)$.

c) Tam giác $OAE$ cân tại $O$ có $OM$ là đường trung tuyến nên $OM \perp AE$, tức $\widehat{OMD} = 90^\circ$. Cùng với $\widehat{OBD} = \widehat{OCD} = 90^\circ$, ba tam giác vuông $OMD$, $OBD$, $OCD$ có chung cạnh huyền $OD$. Vậy $D, B, M, C$ cùng thuộc đường tròn đường kính $OD$.

d) *Nghĩ ngược:* $A, H, F$ thẳng hàng $\Leftarrow$ giao điểm thứ hai của $AH$ với đường tròn nằm trên $BI$ $\Leftarrow \widehat{HBI} = \widehat{CAH} \Leftarrow \triangle IHB \backsim \triangle HCA \Leftarrow \triangle DHB \backsim \triangle BCA$.

Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Vì $\widehat{DBO} = 90^\circ$ nên $\widehat{DBH} = 90^\circ - \widehat{OBC} = 90^\circ - \widehat{ABC} = \widehat{BAC}$. Hai tam giác vuông $DHB$ (tại $H$) và $BCA$ (tại $C$) có $\widehat{DBH} = \widehat{BAC}$, nên $\triangle DHB \backsim \triangle BCA$ (g.g). Suy ra $\dfrac{DH}{BC} = \dfrac{HB}{CA}$.

Vì $DH = 2IH$ và $BC = 2HC$ nên $\dfrac{IH}{HC} = \dfrac{HB}{CA}$, hay $\dfrac{IH}{HB} = \dfrac{HC}{CA}$. Hai tam giác vuông $IHB$ (tại $H$) và $HCA$ (tại $C$) có tỉ số hai cạnh góc vuông bằng nhau, nên $\triangle IHB \backsim \triangle HCA$ (c.g.c). Suy ra $\widehat{HBI} = \widehat{CAH}$.

Gọi $F'$ là giao điểm thứ hai của đường thẳng $AH$ với đường tròn. Điểm $H$ nằm trong đường tròn nên $H$ nằm giữa $A$ và $F'$. Góc $\widehat{AF'B}$ chắn nửa đường tròn nên tam giác $BHF'$ vuông tại $F'$, do đó $\widehat{HBF'} = 90^\circ - \widehat{BHF'} = 90^\circ - \widehat{AHC} = \widehat{CAH}$ (hai góc $\widehat{BHF'}$ và $\widehat{AHC}$ đối đỉnh). Vậy $\widehat{HBF'} = \widehat{HBI}$.

Mặt khác, $A$ và $O$ nằm cùng phía đối với $BC$, còn $H$ nằm giữa $O$ và $D$ (vì $OH < OB < OD$). Do đó $I$ và $F'$ cùng nằm trên nửa mặt phẳng bờ $BC$ không chứa $A$. Hai tia $BI$ và $BF'$ tạo với tia $BH$ hai góc bằng nhau trên cùng một nửa mặt phẳng, nên chúng trùng nhau. Vậy $F'$ chính là $F$, và ba điểm $A, H, F$ thẳng hàng.
:::

:::warning Chỗ dễ trượt
Khi dùng góc đối đỉnh hay "hai tia trùng nhau", bạn cần chỉ ra vị trí của các điểm, chẳng hạn $H$ nằm giữa $A$ và $F'$, hay $I$ và $F'$ cùng phía đối với $BC$. Thiếu một câu như vậy, lời giải dễ bị trừ điểm dù mọi phép tính đều đúng.
:::

## Bài luyện tập

Hai mươi bài dưới đây chia thành ba nhóm theo hình nền, trong mỗi nhóm xếp từ quen đến khó dần. Bạn thử tự viết dòng nghĩ ngược cho từng ý, rồi mới mở gợi ý và lời giải.

### Nhóm 1: Hai tiếp tuyến kẻ từ một điểm

:::exercise
Cho đường tròn $(O)$. Từ điểm $A$ ở ngoài đường tròn, vẽ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm); $OA$ cắt $BC$ tại $E$.

a) Chứng minh tứ giác $ABOC$ nội tiếp.

b) Chứng minh $BC \perp OA$ và $BA \cdot BE = AE \cdot BO$.

c) Gọi $I$ là một điểm thuộc đoạn $BE$. Đường thẳng qua $I$ vuông góc với $OI$ cắt các tia $AB$, $AC$ lần lượt tại $D$ và $F$. Chứng minh $I$ là trung điểm của $DF$.

![Hai tiếp tuyến AB, AC của đường tròn (O), OA cắt BC tại E. Điểm I trên đoạn BE; đường thẳng qua I vuông góc với OI cắt tia AB tại D và tia AC tại F.](/assets/img/hinh-vao-10/g1-3.svg)

::hint
Ý c): $O, I, B, D$ cùng thuộc đường tròn đường kính $OD$, còn $O, I, C, F$ cùng thuộc đường tròn đường kính $OF$. Hãy chứng minh tam giác $ODF$ cân tại $O$.

::solution
a) Vì $AB$, $AC$ là các tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$, $ACO$ có chung cạnh huyền $AO$, nên $B$, $C$ cùng thuộc đường tròn đường kính $AO$. Vậy tứ giác $ABOC$ nội tiếp.

b) Vì $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC$ nên $OA$ là đường trung trực của $BC$. Do đó $BC \perp OA$ tại $E$.

*Nghĩ ngược:* $BA \cdot BE = AE \cdot BO \Leftarrow \dfrac{BA}{BO} = \dfrac{AE}{BE} \Leftarrow \triangle AEB \backsim \triangle BEO$.

Ta có $\widehat{BAE} = 90^\circ - \widehat{ABE}$ và $\widehat{OBE} = \widehat{ABO} - \widehat{ABE} = 90^\circ - \widehat{ABE}$, nên $\widehat{BAE} = \widehat{OBE}$. Hai tam giác $AEB$ và $BEO$ vuông tại $E$ có thêm cặp góc ấy bằng nhau, nên $\triangle AEB \backsim \triangle BEO$ (g.g). Suy ra $\dfrac{BA}{BO} = \dfrac{AE}{BE}$, tức $BA \cdot BE = AE \cdot BO$.

c) *Nghĩ ngược:* $ID = IF \Leftarrow$ tam giác $ODF$ cân tại $O$ $\Leftarrow \widehat{ODI} = \widehat{OFI} \Leftarrow \widehat{ODI} = \widehat{OBI}$ và $\widehat{OFI} = \widehat{OCI}$.

Vì $\widehat{OID} = \widehat{OBD} = 90^\circ$ nên $I$, $B$ cùng thuộc đường tròn đường kính $OD$. Trên đường tròn này, $\widehat{ODI}$ và $\widehat{OBI}$ là hai góc nội tiếp cùng chắn cung $OI$, nên $\widehat{ODI} = \widehat{OBI}$. Tương tự, $\widehat{OIF} = \widehat{OCF} = 90^\circ$ nên $I$, $C$ cùng thuộc đường tròn đường kính $OF$, và $\widehat{OFI} = \widehat{OCI}$.

Tam giác $OBC$ cân tại $O$ và $I$ nằm trên đoạn $BC$, nên $\widehat{OBI} = \widehat{OCI}$. Do đó $\widehat{ODF} = \widehat{OFD}$, tam giác $ODF$ cân tại $O$. Trong tam giác cân này, $OI$ là đường cao nên cũng là đường trung tuyến. Vậy $I$ là trung điểm của $DF$.
:::

:::exercise
Cho đường tròn $(O)$ và dây $BC$ không đi qua tâm. Các tiếp tuyến tại $B$ và $C$ của đường tròn cắt nhau tại $A$.

a) Chứng minh tứ giác $BOCA$ nội tiếp.

b) Gọi $E$ là giao điểm của $BC$ và $OA$. Chứng minh $\dfrac{BA}{CO} = \dfrac{AE}{BE}$.

c) Gọi $I$ là trung điểm của $BE$; đường thẳng qua $I$ vuông góc với $OI$ cắt tia $AC$ tại $F$. Chứng minh $F$ là trung điểm của $AC$.

![Dây BC của đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại A, OA cắt BC tại E. I là trung điểm BE; đường thẳng qua I vuông góc với OI cắt tia AC tại F và cắt AB tại D.](/assets/img/hinh-vao-10/g1-4.svg)

::hint
Ý c): gọi $D$ là giao điểm của đường thẳng ấy với $AB$. Làm như ý c) của bài trước để có $ID = IF$, rồi chứng minh $EF \parallel AB$.

::solution
a) Vì $AB$, $AC$ là các tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Do đó $B$, $C$ cùng thuộc đường tròn đường kính $AO$, tức tứ giác $BOCA$ nội tiếp.

b) Như bài trước, $OA$ là đường trung trực của $BC$, nên $OA \perp BC$ tại trung điểm $E$ của $BC$. Hai tam giác vuông $AEB$ và $BEO$ có $\widehat{BAE} = \widehat{OBE}$ (cùng phụ với $\widehat{ABE}$), nên $\triangle AEB \backsim \triangle BEO$ (g.g). Suy ra $\dfrac{BA}{BO} = \dfrac{AE}{BE}$. Mà $BO = CO$, nên $\dfrac{BA}{CO} = \dfrac{AE}{BE}$.

c) *Nghĩ ngược:* $F$ là trung điểm $AC \Leftarrow EF \parallel AB \Leftarrow \triangle IBD = \triangle IEF \Leftarrow ID = IF$.

Gọi $D$ là giao điểm của đường thẳng qua $I$ vuông góc với $OI$ với đường thẳng $AB$. Vì $\widehat{OID} = \widehat{OBD} = 90^\circ$ nên $O, I, B, D$ cùng thuộc đường tròn đường kính $OD$, suy ra $\widehat{ODI} = \widehat{OBI}$ (cùng chắn cung $OI$). Tương tự, $O, I, C, F$ cùng thuộc đường tròn đường kính $OF$, nên $\widehat{OFI} = \widehat{OCI}$. Tam giác $OBC$ cân tại $O$ nên $\widehat{OBI} = \widehat{OCI}$. Do đó tam giác $ODF$ cân tại $O$ có $OI \perp DF$, suy ra $ID = IF$.

Hai tam giác $IBD$ và $IEF$ có $IB = IE$, $ID = IF$ và $\widehat{BID} = \widehat{EIF}$ (đối đỉnh), nên chúng bằng nhau (c.g.c). Suy ra $\widehat{IBD} = \widehat{IEF}$; hai góc này ở vị trí so le trong nên $EF \parallel BD$, tức $EF \parallel AB$.

Trong tam giác $ABC$, $E$ là trung điểm của $BC$ và $EF \parallel AB$ với $F$ thuộc $AC$. Theo định lí Thalès, $\dfrac{CF}{CA} = \dfrac{CE}{CB} = \dfrac{1}{2}$. Vậy $F$ là trung điểm của $AC$.
:::

:::exercise
Từ điểm $A$ ở ngoài đường tròn $(O)$, vẽ hai tiếp tuyến $AB$, $AC$ với đường tròn ($B$, $C$ là hai tiếp điểm). Gọi $H$ là giao điểm của $BC$ và $OA$. Vẽ đường kính $BM$ của đường tròn $(O)$.

a) Chứng minh bốn điểm $A, B, O, C$ cùng thuộc một đường tròn.

b) Gọi $N$ là giao điểm thứ hai của $AM$ với đường tròn $(O)$. Chứng minh $AN \cdot AM = AH \cdot AO$.

c) Gọi $E$ là giao điểm của $MA$ và $BC$, $I$ là giao điểm của $AO$ và $BN$. Chứng minh $EI \parallel BM$.

![Hai tiếp tuyến AB, AC của đường tròn (O), BC cắt OA tại H, BM là đường kính. AM cắt đường tròn tại N, cắt BC tại E; BN cắt AO tại I.](/assets/img/hinh-vao-10/g1-5.svg)

::hint
Ý c): trong tam giác $ABE$, hai đường $AH$ và $BN$ là hai đường cao.

::solution
a) Vì $\widehat{ABO} = \widehat{ACO} = 90^\circ$ nên $B$, $C$ cùng thuộc đường tròn đường kính $AO$. Vậy $A, B, O, C$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $AN \cdot AM = AH \cdot AO \Leftarrow$ cả hai tích cùng bằng $AB^2$.

Góc $\widehat{BNM}$ chắn nửa đường tròn nên $BN \perp AM$. Hai tam giác vuông $ANB$ (tại $N$) và $ABM$ (tại $B$) có chung góc $A$, nên $\triangle ANB \backsim \triangle ABM$ (g.g), suy ra $AN \cdot AM = AB^2$. Vì $OA$ là đường trung trực của $BC$ nên $OA \perp BC$ tại $H$. Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$, nên $AH \cdot AO = AB^2$. Vậy $AN \cdot AM = AH \cdot AO$.

c) *Nghĩ ngược:* $EI \parallel BM \Leftarrow EI \perp AB \Leftarrow I$ là trực tâm của tam giác $ABE$.

Xét tam giác $ABE$. Vì $E$ thuộc đường thẳng $BC$ và $AO \perp BC$ nên $AH$ là một đường cao. Vì $E$ thuộc đường thẳng $AM$ và $BN \perp AM$ nên $BN$ là một đường cao nữa. Hai đường cao này cắt nhau tại $I$, nên $I$ là trực tâm của tam giác $ABE$, suy ra $EI \perp AB$. Mặt khác $BM \perp AB$ (tiếp tuyến vuông góc với bán kính). Vậy $EI \parallel BM$.
:::

:::exercise
Cho đường tròn $(O)$. Từ một điểm $M$ nằm ngoài đường tròn, kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là hai tiếp điểm). Kẻ đường kính $BE$ của đường tròn. Gọi $F$ là giao điểm thứ hai của đường thẳng $ME$ với đường tròn. Đường thẳng $AF$ cắt $MO$ tại $N$; gọi $H$ là giao điểm của $MO$ và $AB$.

a) Chứng minh tứ giác $MAOB$ nội tiếp.

b) Chứng minh $MO \parallel AE$ và $MA^2 = MF \cdot ME$.

c) Chứng minh $N$ là trung điểm của $HM$.

![Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O), BE là đường kính. ME cắt đường tròn tại F, AF cắt MO tại N, AB cắt MO tại H; N là trung điểm của HM.](/assets/img/hinh-vao-10/g1-6.svg)

::hint
Ý c): chứng minh cả $NM^2$ và $NH^2$ đều bằng $NF \cdot NA$, nhờ hai cặp tam giác $NMF$, $NAM$ và $NHF$, $NAH$.

::solution
a) Vì $\widehat{MAO} = \widehat{MBO} = 90^\circ$ nên $A$, $B$ cùng thuộc đường tròn đường kính $MO$. Vậy tứ giác $MAOB$ nội tiếp.

b) Góc $\widehat{BAE}$ chắn nửa đường tròn nên $AE \perp AB$. Vì $MA = MB$ và $OA = OB$ nên $MO$ là đường trung trực của $AB$, tức $MO \perp AB$. Do đó $MO \parallel AE$.

Góc $\widehat{BFE}$ chắn nửa đường tròn nên $BF \perp ME$. Hai tam giác vuông $MFB$ (tại $F$) và $MBE$ (tại $B$) có chung góc $M$, nên $\triangle MFB \backsim \triangle MBE$ (g.g), suy ra $MB^2 = MF \cdot ME$. Mà $MA = MB$, nên $MA^2 = MF \cdot ME$.

c) *Nghĩ ngược:* $NH = NM \Leftarrow NM^2 = NF \cdot NA = NH^2 \Leftarrow \triangle NMF \backsim \triangle NAM$ và $\triangle NHF \backsim \triangle NAH$.

*Chứng minh $NM^2 = NF \cdot NA$.* Từ ý b), $\dfrac{MA}{MF} = \dfrac{ME}{MA}$; hai tam giác $MAF$ và $MEA$ có chung góc $M$ nên $\triangle MAF \backsim \triangle MEA$ (c.g.c), suy ra $\widehat{MAF} = \widehat{MEA}$. Vì $MO \parallel AE$ nên $\widehat{NMF} = \widehat{AEF}$ (so le trong). Do đó $\widehat{NMF} = \widehat{MAF} = \widehat{NAM}$. Hai tam giác $NMF$ và $NAM$ có chung góc $N$, nên $\triangle NMF \backsim \triangle NAM$ (g.g), suy ra $NM^2 = NF \cdot NA$.

*Chứng minh $NH^2 = NF \cdot NA$.* Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $MH \cdot MO = MA^2 = MF \cdot ME$. Suy ra $\dfrac{MH}{ME} = \dfrac{MF}{MO}$; hai tam giác $MHF$ và $MEO$ có chung góc $M$ nên $\triangle MHF \backsim \triangle MEO$ (c.g.c), do đó $\widehat{MHF} = \widehat{MEO}$. Hai góc nội tiếp $\widehat{FEB}$ và $\widehat{FAB}$ cùng chắn cung $FB$ nên bằng nhau. Vì $N$ nằm trên đoạn $HM$, $F$ nằm trên đoạn $NA$, ta được $\widehat{NHF} = \widehat{MEO} = \widehat{FAB} = \widehat{NAH}$. Hai tam giác $NHF$ và $NAH$ có chung góc $N$, nên đồng dạng (g.g), suy ra $NH^2 = NF \cdot NA$.

Vậy $NH = NM$, tức $N$ là trung điểm của $HM$.
:::

:::exercise
Cho đường tròn $(O; R)$. Từ một điểm $M$ nằm ngoài đường tròn, kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm). Qua $A$ kẻ đường thẳng song song với $MO$, cắt đường tròn tại $E$ ($E$ khác $A$). Đường thẳng $ME$ cắt đường tròn tại $F$ ($F$ khác $E$), đường thẳng $AF$ cắt $MO$ tại $N$.

a) Chứng minh tứ giác $MAOB$ nội tiếp.

b) Chứng minh $MN^2 = NF \cdot NA$.

c) Gọi $H$ là giao điểm của $MO$ và $AB$. Chứng minh $MN = NH$ và $\dfrac{HB^2}{HF^2} - \dfrac{EF}{MF} = 1$.

![Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O). Qua A kẻ đường thẳng song song với MO cắt đường tròn tại E; ME cắt đường tròn tại F, AF cắt MO tại N, AB cắt MO tại H.](/assets/img/hinh-vao-10/g1-7.svg)

::hint
Trước hết chỉ ra $BE$ là đường kính; khi đó hình giống hệt bài trước. Phần cuối của ý c): chứng minh $\dfrac{HB}{MB} = \dfrac{HF}{MF} = \dfrac{R}{MO}$.

::solution
a) Vì $\widehat{MAO} = \widehat{MBO} = 90^\circ$ nên $A$, $B$ cùng thuộc đường tròn đường kính $MO$, tức tứ giác $MAOB$ nội tiếp.

b) Vì $MO$ là đường trung trực của $AB$ nên $MO \perp AB$; mà $AE \parallel MO$, nên $AE \perp AB$, tức $\widehat{BAE} = 90^\circ$. Góc ở tâm $\widehat{BOE} = 2\widehat{BAE} = 180^\circ$, nên $BE$ là một đường kính. Khi đó $\widehat{BFE} = 90^\circ$, và như bài trước, $\triangle MFB \backsim \triangle MBE$ cho $MA^2 = MB^2 = MF \cdot ME$.

Từ đó $\triangle MAF \backsim \triangle MEA$ (c.g.c), suy ra $\widehat{MAF} = \widehat{MEA}$. Vì $AE \parallel MO$ nên $\widehat{NMF} = \widehat{AEF}$ (so le trong). Do đó $\widehat{NMF} = \widehat{NAM}$, hai tam giác $NMF$ và $NAM$ có chung góc $N$ nên đồng dạng (g.g). Suy ra $MN^2 = NF \cdot NA$.

c) *Chứng minh $MN = NH$.* Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $MH \cdot MO = MA^2 = MF \cdot ME$. Suy ra $\triangle MHF \backsim \triangle MEO$ (c.g.c), nên $\widehat{MHF} = \widehat{MEO} = \widehat{FEB}$. Hai góc nội tiếp $\widehat{FEB}$ và $\widehat{FAB}$ cùng chắn cung $FB$, nên $\widehat{NHF} = \widehat{FAB} = \widehat{NAH}$. Do đó $\triangle NHF \backsim \triangle NAH$ (g.g), suy ra $NH^2 = NF \cdot NA = MN^2$. Vậy $MN = NH$.

*Chứng minh đẳng thức tỉ số.* *Nghĩ ngược:* $\dfrac{HB^2}{HF^2} = 1 + \dfrac{EF}{MF} = \dfrac{ME}{MF} = \dfrac{MB^2}{MF^2} \Leftarrow \dfrac{HB}{HF} = \dfrac{MB}{MF}$.

Hai tam giác vuông $MHB$ và $MBO$ có chung góc $M$ nên $\triangle MHB \backsim \triangle MBO$, suy ra $\dfrac{HB}{BO} = \dfrac{MB}{MO}$, tức $\dfrac{HB}{MB} = \dfrac{R}{MO}$. Từ $\triangle MHF \backsim \triangle MEO$ ta có $\dfrac{HF}{EO} = \dfrac{MF}{MO}$, tức $\dfrac{HF}{MF} = \dfrac{R}{MO}$. Do đó $\dfrac{HB}{HF} = \dfrac{MB}{MF}$.

Vì $F$ nằm giữa $M$ và $E$ nên
$$\dfrac{HB^2}{HF^2} = \dfrac{MB^2}{MF^2} = \dfrac{MF \cdot ME}{MF^2} = \dfrac{ME}{MF} = \dfrac{MF + FE}{MF} = 1 + \dfrac{EF}{MF}.$$
Vậy $\dfrac{HB^2}{HF^2} - \dfrac{EF}{MF} = 1$.
:::

:::exercise
Từ điểm $A$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $AB$ và $AC$ với đường tròn ($B$, $C$ là các tiếp điểm). Kẻ dây $BD$ song song với $OA$; $AD$ cắt đường tròn tại điểm thứ hai $E$.

a) Chứng minh bốn điểm $A, B, C, O$ cùng thuộc một đường tròn.

b) Đường thẳng qua $E$ vuông góc với $BC$ tại $M$ cắt $AB$ tại $N$. Chứng minh $AB^2 = AD \cdot AE$ và $E$ là trung điểm của $MN$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); dây BD song song với OA, AD cắt đường tròn tại E. Đường thẳng qua E vuông góc với BC tại M cắt AB tại N; BE cắt OA tại K.](/assets/img/hinh-vao-10/g1-8.svg)

::hint
Hình giống hệt Ví dụ 1. Gọi $H$, $K$ là giao điểm của $OA$ với $BC$ và $BE$; theo Ví dụ 1, $KA = KH$. Đoạn $NM$ song song với $AH$, nên chỉ cần định lí Thalès.

::solution
a) Vì $\widehat{ABO} = \widehat{ACO} = 90^\circ$ nên $B$, $C$ cùng thuộc đường tròn đường kính $AO$. Vậy $A, B, C, O$ cùng thuộc một đường tròn.

b) *Chứng minh $AB^2 = AD \cdot AE$.* Gọi $J$ là trung điểm của $DE$ thì $OJ \perp DE$. Vì $E$ nằm giữa $A$ và $D$, áp dụng định lí Pythagore như ý b) của Ví dụ 1:
$$AE \cdot AD = AJ^2 - JE^2 = AO^2 - R^2 = AB^2.$$

*Chứng minh $E$ là trung điểm của $MN$.* *Nghĩ ngược:* $EN = EM \Leftarrow \dfrac{NE}{AK} = \dfrac{EM}{KH}$ và $AK = KH$.

Gọi $H$, $K$ lần lượt là giao điểm của $OA$ với $BC$ và với $BE$. Hình này giống hệt Ví dụ 1, nên theo ý c) của ví dụ ấy, $KA = KH$.

Vì $MN \perp BC$ và $AH \perp BC$ nên $MN \parallel AH$. Trong tam giác $BAK$, $NE \parallel AK$ nên theo hệ quả của định lí Thalès, $\dfrac{NE}{AK} = \dfrac{BE}{BK}$. Trong tam giác $BKH$, $EM \parallel KH$ nên $\dfrac{EM}{KH} = \dfrac{BE}{BK}$. Do đó $\dfrac{NE}{AK} = \dfrac{EM}{KH}$; mà $AK = KH$, nên $NE = EM$. Vậy $E$ là trung điểm của $MN$.
:::

:::exercise
Từ một điểm $A$ ở ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm) và cát tuyến $ADE$ ($D$ nằm giữa $A$ và $E$) sao cho điểm $O$ nằm trong góc $EAB$. Gọi $I$ là trung điểm của $ED$.

a) Chứng minh bốn điểm $A, I, B, O$ cùng thuộc một đường tròn.

b) $BC$ cắt $OA$ tại $H$ và cắt $AE$ tại $K$. Chứng minh $AB^2 = AK \cdot AI$.

c) Tia $AO$ cắt đường tròn tại hai điểm $M$, $N$ ($M$ nằm giữa $A$ và $N$). Gọi $P$ là trung điểm của $HN$; đường thẳng vẽ từ $H$ vuông góc với $BP$ cắt tia $BM$ tại $S$. Chứng minh $MB = MS$.

![Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến ADE tới đường tròn (O); I là trung điểm DE, BC cắt OA tại H, cắt AE tại K. Tia AO cắt đường tròn tại M, N; P là trung điểm HN, đường thẳng qua H vuông góc với BP cắt tia BM tại S.](/assets/img/hinh-vao-10/g1-9.svg)

::hint
Ý c): lấy điểm $Q$ trên tia $HM$ sao cho $M$ là trung điểm của $HQ$. Từ $HB^2 = HM \cdot HN$, chứng minh $\widehat{PBQ} = 90^\circ$, rồi suy ra $HS \parallel BQ$.

::solution
a) Tam giác $ODE$ cân tại $O$ có $OI$ là đường trung tuyến nên $OI \perp DE$, tức $\widehat{AIO} = 90^\circ$. Cùng với $\widehat{ABO} = 90^\circ$, hai điểm $I$, $B$ thuộc đường tròn đường kính $AO$. Vậy $A, I, B, O$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $AK \cdot AI = AB^2 \Leftarrow AK \cdot AI = AH \cdot AO \Leftarrow \triangle AHK \backsim \triangle AIO$.

Vì $OA$ là đường trung trực của $BC$ nên $OA \perp BC$ tại $H$. Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$, nên $AH \cdot AO = AB^2$. Hai tam giác $AHK$ và $AIO$ vuông lần lượt tại $H$, $I$ và có chung góc $A$, nên $\triangle AHK \backsim \triangle AIO$ (g.g). Suy ra $\dfrac{AH}{AI} = \dfrac{AK}{AO}$, tức $AK \cdot AI = AH \cdot AO = AB^2$.

c) *Nghĩ ngược:* $MB = MS \Leftarrow \triangle MHS = \triangle MQB \Leftarrow HS \parallel QB \Leftarrow BQ \perp BP \Leftarrow \triangle PHB \backsim \triangle BHQ \Leftarrow HB^2 = HP \cdot HQ$.

Lấy điểm $Q$ trên tia đối của tia $MH$ sao cho $MQ = MH$. Góc $\widehat{MBN}$ chắn nửa đường tròn nên tam giác $MBN$ vuông tại $B$, có đường cao $BH$. Hai tam giác vuông $HMB$ và $HBN$ có $\widehat{HBM} = \widehat{HNB}$ (cùng phụ với $\widehat{HBN}$), nên $\triangle HMB \backsim \triangle HBN$ (g.g), suy ra $HB^2 = HM \cdot HN$. Vì $HN = 2HP$ và $HQ = 2HM$, ta được $HB^2 = HP \cdot HQ$, tức $\dfrac{HP}{HB} = \dfrac{HB}{HQ}$.

Hai tam giác vuông $PHB$ và $BHQ$ (cùng vuông tại $H$) có tỉ số ấy, nên $\triangle PHB \backsim \triangle BHQ$ (c.g.c). Suy ra $\widehat{HBP} = \widehat{HQB}$. Do đó $\widehat{HBP} + \widehat{HBQ} = \widehat{HQB} + \widehat{HBQ} = 90^\circ$. Vì $P$ và $Q$ nằm khác phía đối với $BH$ nên $\widehat{PBQ} = 90^\circ$, tức $BQ \perp BP$. Mà $HS \perp BP$, nên $HS \parallel BQ$.

Hai tam giác $MHS$ và $MQB$ có $MH = MQ$, $\widehat{HMS} = \widehat{QMB}$ (đối đỉnh) và $\widehat{MHS} = \widehat{MQB}$ (so le trong). Do đó $\triangle MHS = \triangle MQB$ (g.c.g), suy ra $MS = MB$.
:::

:::exercise
Từ điểm $M$ nằm ngoài đường tròn $(O)$, kẻ các tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm). Kẻ đường kính $AC$ của đường tròn. Đoạn thẳng $MC$ cắt $AB$ tại $K$ và cắt đường tròn tại điểm thứ hai $D$. Gọi $I$, $H$ lần lượt là giao điểm của $MO$ với $BD$ và với $AB$.

a) Chứng minh bốn điểm $M, A, O, B$ cùng thuộc một đường tròn.

b) Chứng minh $MO \parallel BC$ và $IM^2 = ID \cdot IB$.

c) Gọi $L$ là giao điểm của $IK$ và $HC$. Chứng minh ba điểm $M, B, L$ thẳng hàng.

![Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O), AC là đường kính. MC cắt AB tại K và cắt đường tròn tại D; MO cắt BD tại I, cắt AB tại H; IK cắt HC tại L nằm trên đường thẳng MB.](/assets/img/hinh-vao-10/g1-10.svg)

::hint
Ý b): $\triangle IMD \backsim \triangle IBM$. Ý c): chứng minh thêm $IH = IM$. Sau đó dùng định lí Thalès với $MH \parallel BC$ để thấy đường thẳng $IK$, và cả giao điểm của $MB$ với $HC$, đều nằm trên đường thẳng nối $I$ với trung điểm của $BC$.

::solution
a) Vì $\widehat{MAO} = \widehat{MBO} = 90^\circ$ nên $A$, $B$ cùng thuộc đường tròn đường kính $MO$.

b) Góc $\widehat{ABC}$ chắn nửa đường tròn nên $BC \perp AB$. Vì $MO$ là đường trung trực của $AB$ nên $MO \perp AB$. Do đó $MO \parallel BC$.

*Nghĩ ngược:* $IM^2 = ID \cdot IB \Leftarrow \triangle IMD \backsim \triangle IBM \Leftarrow \widehat{IMD} = \widehat{IBM}$.

Góc $\widehat{ADC}$ chắn nửa đường tròn nên $AD \perp MC$. Tam giác $MAC$ vuông tại $A$ có đường cao $AD$, nên $\triangle MDA \backsim \triangle MAC$, suy ra $MA^2 = MD \cdot MC$. Mà $MB = MA$, nên $\dfrac{MB}{MD} = \dfrac{MC}{MB}$; hai tam giác $MBD$ và $MCB$ có chung góc $M$ nên $\triangle MBD \backsim \triangle MCB$ (c.g.c). Suy ra $\widehat{MBD} = \widehat{MCB}$.

Vì $MO \parallel BC$ nên $\widehat{IMD} = \widehat{MCB}$ (so le trong). Do đó $\widehat{IMD} = \widehat{MBD} = \widehat{IBM}$, vì $D$ nằm trên đoạn $BI$. Hai tam giác $IMD$ và $IBM$ có chung góc $I$, nên đồng dạng (g.g), suy ra $IM^2 = ID \cdot IB$.

c) *Bước 1: $IH = IM$.* Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $MH \cdot MO = MA^2 = MD \cdot MC$. Suy ra $\triangle MHD \backsim \triangle MCO$ (c.g.c), nên $\widehat{MHD} = \widehat{MCO} = \widehat{DCA}$. Hai góc nội tiếp $\widehat{DCA}$ và $\widehat{DBA}$ cùng chắn cung $DA$ nên bằng nhau. Như vậy $\widehat{IHD} = \widehat{IBH}$, hai tam giác $IHD$ và $IBH$ có chung góc $I$ nên đồng dạng, suy ra $IH^2 = ID \cdot IB = IM^2$. Vậy $I$ là trung điểm của $MH$.

*Bước 2: đường thẳng $IK$ đi qua trung điểm $J$ của $BC$.* Gọi $J'$ là giao điểm của đường thẳng $IK$ với $BC$. Vì $MH \parallel BC$, theo hệ quả của định lí Thalès, $\dfrac{IM}{J'C} = \dfrac{KI}{KJ'} = \dfrac{IH}{J'B}$. Mà $IM = IH$, nên $J'B = J'C$, tức $J'$ trùng với $J$.

*Bước 3.* Gọi $L'$ là giao điểm của đường thẳng $MB$ với đường thẳng $HC$, và $J''$ là giao điểm của đường thẳng $L'I$ với $BC$. Lại do $MH \parallel BC$, ta có $\dfrac{IM}{J''B} = \dfrac{L'I}{L'J''} = \dfrac{IH}{J''C}$, nên $J''B = J''C$, tức $J''$ cũng trùng với $J$.

Như vậy $L'$ nằm trên đường thẳng $IJ$, cũng chính là đường thẳng $IK$. Điểm $L'$ lại nằm trên $HC$, nên $L'$ trùng với $L$. Vậy $L$ nằm trên đường thẳng $MB$, tức ba điểm $M, B, L$ thẳng hàng.
:::

### Nhóm 2: Đường kính và tiếp tuyến tại một đầu mút

:::exercise
Cho tam giác $ABC$ ($AB < AC$) nội tiếp đường tròn tâm $O$ đường kính $BC$. Đường thẳng qua $O$ vuông góc với $BC$ cắt $AC$ tại $D$.

a) Chứng minh tứ giác $ABOD$ nội tiếp.

b) Tiếp tuyến tại $A$ của đường tròn $(O)$ cắt đường thẳng $BC$ tại $P$ sao cho $PB = BO = 2$ cm. Tính độ dài đoạn $PA$ và số đo góc $\widehat{APC}$.

c) Chứng minh $\dfrac{PB}{PC} = \dfrac{AB^2}{AC^2}$.

![Tam giác ABC nội tiếp đường tròn (O) đường kính BC; đường thẳng qua O vuông góc với BC cắt AC tại D. Tiếp tuyến tại A cắt đường thẳng BC tại P, với PB = BO = 2 cm và góc APC bằng 30 độ.](/assets/img/hinh-vao-10/g1-11.svg)

::hint
Ý b): $B$ là trung điểm của cạnh huyền $PO$ trong tam giác vuông $PAO$. Ý c): chứng minh $PA^2 = PB \cdot PC$, rồi dùng $\triangle PAB \backsim \triangle PCA$.

::solution
a) Góc $\widehat{BAC}$ chắn nửa đường tròn nên $\widehat{BAD} = 90^\circ$; theo đề, $\widehat{BOD} = 90^\circ$. Hai tam giác vuông $BAD$ và $BOD$ có chung cạnh huyền $BD$, nên $A$, $O$ cùng thuộc đường tròn đường kính $BD$. Vậy tứ giác $ABOD$ nội tiếp.

b) Ta có $OA = OB = 2$ cm và $PO = PB + BO = 4$ cm. Tam giác $PAO$ vuông tại $A$ (tiếp tuyến), nên theo định lí Pythagore
$$PA^2 = PO^2 - OA^2 = 16 - 4 = 12, \quad PA = 2\sqrt{3} \ \text{cm}.$$
Trong tam giác vuông $PAO$, $AB$ là đường trung tuyến ứng với cạnh huyền nên $AB = \dfrac{PO}{2} = 2$ cm. Như vậy $AB = OB = OA$, tam giác $ABO$ đều, nên $\widehat{AOP} = 60^\circ$. Suy ra $\widehat{APC} = \widehat{APO} = 90^\circ - 60^\circ = 30^\circ$.

c) *Nghĩ ngược:* $\dfrac{PB}{PC} = \dfrac{AB^2}{AC^2} \Leftarrow \dfrac{AB}{AC} = \dfrac{PA}{PC} = \dfrac{PB}{PA} \Leftarrow \triangle PAB \backsim \triangle PCA \Leftarrow PA^2 = PB \cdot PC$.

Vì $B$ nằm giữa $P$ và $O$, còn $O$ nằm giữa $P$ và $C$, ta có $PB = PO - R$ và $PC = PO + R$. Do đó $PB \cdot PC = PO^2 - R^2 = PA^2$. Suy ra $\dfrac{PA}{PB} = \dfrac{PC}{PA}$; hai tam giác $PAB$ và $PCA$ có chung góc $P$ nên $\triangle PAB \backsim \triangle PCA$ (c.g.c). Do đó $\dfrac{AB}{CA} = \dfrac{PA}{PC} = \dfrac{PB}{PA}$, và
$$\dfrac{AB^2}{AC^2} = \dfrac{PA}{PC} \cdot \dfrac{PB}{PA} = \dfrac{PB}{PC}.$$
:::

:::exercise
Cho nửa đường tròn $(O)$ đường kính $BC$. Lấy điểm $A$ trên tia đối của tia $CB$. Kẻ tiếp tuyến $AF$ với nửa đường tròn ($F$ là tiếp điểm); tia $AF$ cắt tia tiếp tuyến $Bx$ của nửa đường tròn tại $D$ (tia $Bx$ nằm trên nửa mặt phẳng bờ $BC$ chứa nửa đường tròn). Gọi $H$ là giao điểm của $BF$ với $DO$; $K$ là giao điểm thứ hai của $DC$ với nửa đường tròn.

a) Chứng minh tứ giác $OBDF$ nội tiếp.

b) Chứng minh $DH \cdot DO = DK \cdot DC$.

c) Qua $O$ kẻ đường thẳng vuông góc với $BC$, cắt $AD$ tại $M$. Chứng minh $\dfrac{BD}{DM} - \dfrac{DM}{AM} = 1$.

![Nửa đường tròn (O) đường kính BC, A trên tia đối của tia CB. Tiếp tuyến AF cắt tiếp tuyến Bx tại D; BF cắt DO tại H, DC cắt nửa đường tròn tại K; đường thẳng qua O vuông góc với BC cắt AD tại M, với MO = MD.](/assets/img/hinh-vao-10/g1-12.svg)

::hint
Ý b): hai tích cùng bằng $DB^2$. Ý c): chứng minh tam giác $MOD$ cân tại $M$, rồi dùng định lí Thalès với $OM \parallel BD$.

::solution
a) Vì $DB$, $DF$ là các tiếp tuyến nên $\widehat{OBD} = \widehat{OFD} = 90^\circ$. Do đó $B$, $F$ cùng thuộc đường tròn đường kính $OD$, tức tứ giác $OBDF$ nội tiếp.

b) *Nghĩ ngược:* $DH \cdot DO = DK \cdot DC \Leftarrow$ cả hai tích cùng bằng $DB^2$.

Vì $DB = DF$ và $OB = OF$ nên $DO$ là đường trung trực của $BF$, tức $BF \perp DO$ tại $H$. Hai tam giác vuông $DHB$ và $DBO$ có chung góc $D$ nên $DH \cdot DO = DB^2$. Góc $\widehat{BKC}$ chắn nửa đường tròn nên $BK \perp DC$. Hai tam giác vuông $DKB$ (tại $K$) và $DBC$ (tại $B$) có chung góc $D$ nên $DK \cdot DC = DB^2$. Vậy $DH \cdot DO = DK \cdot DC$.

c) *Nghĩ ngược:* $\dfrac{BD}{DM} - \dfrac{DM}{AM} = 1 \Leftarrow \dfrac{BD}{DM} = \dfrac{AD}{AM} \Leftarrow MO = MD$ và $\dfrac{AM}{AD} = \dfrac{MO}{BD}$.

Vì $OM \perp BC$ và $DB \perp BC$ nên $OM \parallel BD$, suy ra $\widehat{MOD} = \widehat{ODB}$ (so le trong). Theo tính chất hai tiếp tuyến cắt nhau, $DO$ là tia phân giác của góc $\widehat{BDF}$, nên $\widehat{ODB} = \widehat{ODF} = \widehat{ODM}$. Do đó $\widehat{MOD} = \widehat{MDO}$, tam giác $MOD$ cân tại $M$, tức $MO = MD$.

Trong tam giác $ADB$ có $OM \parallel BD$, theo hệ quả của định lí Thalès, $\dfrac{AM}{AD} = \dfrac{MO}{BD}$, tức $\dfrac{BD}{MO} = \dfrac{AD}{AM}$. Thay $MO = DM$ và nhớ rằng $M$ nằm giữa $A$ và $D$:
$$\dfrac{BD}{DM} - \dfrac{DM}{AM} = \dfrac{AD}{AM} - \dfrac{DM}{AM} = \dfrac{AD - DM}{AM} = \dfrac{AM}{AM} = 1.$$
:::

:::exercise
Cho đường tròn $(O)$ đường kính $AB$. Trên tia đối của tia $AB$ lấy điểm $D$ ($D$ khác $A$). Kẻ tiếp tuyến $DC$ với đường tròn ($C$ là tiếp điểm); tiếp tuyến tại $B$ của đường tròn cắt đường thẳng $DC$ tại $E$.

a) Chứng minh tứ giác $BOCE$ nội tiếp.

b) Gọi $M$ là giao điểm của $BC$ và $OE$; $AE$ cắt đường tròn tại $H$ ($H$ khác $A$). Chứng minh $\widehat{EMH} = \widehat{HAB}$.

c) Đường thẳng vuông góc với $AB$ tại $O$ cắt $DE$ tại $K$. Chứng minh $\dfrac{EB}{EK} - \dfrac{KO}{KD} = 1$.

![Đường tròn (O) đường kính AB, D trên tia đối của tia AB, tiếp tuyến DC cắt tiếp tuyến tại B ở E. BC cắt OE tại M, AE cắt đường tròn tại H; đường thẳng vuông góc với AB tại O cắt DE tại K, với KO = KE.](/assets/img/hinh-vao-10/g1-13.svg)

::hint
Ý b): chứng minh $EM \cdot EO = EH \cdot EA$ (cùng bằng $EB^2$). Ý c) làm giống ý c) của bài trước.

::solution
a) Vì $EB$, $EC$ là các tiếp tuyến nên $\widehat{OBE} = \widehat{OCE} = 90^\circ$, do đó $B$, $C$ cùng thuộc đường tròn đường kính $OE$. Vậy tứ giác $BOCE$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{EMH} = \widehat{EAO} \Leftarrow \triangle EMH \backsim \triangle EAO \Leftarrow EM \cdot EO = EH \cdot EA$.

Vì $EB = EC$ và $OB = OC$ nên $OE$ là đường trung trực của $BC$, tức $OE \perp BC$ tại $M$. Hai tam giác vuông $EMB$ và $EBO$ có chung góc $E$ nên $EM \cdot EO = EB^2$. Góc $\widehat{AHB}$ chắn nửa đường tròn nên $BH \perp AE$. Hai tam giác vuông $EHB$ (tại $H$) và $EBA$ (tại $B$) có chung góc $E$ nên $EH \cdot EA = EB^2$.

Do đó $EM \cdot EO = EH \cdot EA$, tức $\dfrac{EM}{EA} = \dfrac{EH}{EO}$. Hai tam giác $EMH$ và $EAO$ có chung góc $E$, nên $\triangle EMH \backsim \triangle EAO$ (c.g.c). Suy ra $\widehat{EMH} = \widehat{EAO} = \widehat{HAB}$.

c) Vì $OK \perp AB$ và $EB \perp AB$ nên $OK \parallel EB$, suy ra $\widehat{KOE} = \widehat{OEB}$ (so le trong). Theo tính chất hai tiếp tuyến cắt nhau, $EO$ là tia phân giác của góc $\widehat{BEC}$, nên $\widehat{OEB} = \widehat{OEK}$. Do đó tam giác $KOE$ cân tại $K$, tức $KO = KE$.

Trong tam giác $DEB$ có $OK \parallel EB$, theo hệ quả của định lí Thalès, $\dfrac{DK}{DE} = \dfrac{KO}{EB}$, tức $\dfrac{EB}{KO} = \dfrac{DE}{DK}$. Vì $EK = KO$ và $K$ nằm giữa $D$ và $E$:
$$\dfrac{EB}{EK} - \dfrac{KO}{KD} = \dfrac{DE}{DK} - \dfrac{KE}{DK} = \dfrac{DE - KE}{DK} = 1.$$
:::

:::exercise
Cho đường tròn tâm $O$ đường kính $AB$, $C$ là điểm thuộc đường tròn sao cho $AC < BC$. Vẽ tiếp tuyến $Bx$ của đường tròn, cùng phía với $C$ đối với đường kính $AB$. Từ $O$ kẻ đường thẳng vuông góc với dây $BC$ tại $H$, cắt $Bx$ tại $D$; đường thẳng $AD$ cắt đường tròn tại điểm $E$.

a) Chứng minh tứ giác $BHED$ nội tiếp.

b) Chứng minh $DC$ là tiếp tuyến của đường tròn $(O)$ và $AE \cdot AD = 4\, OH \cdot OD$.

c) Gọi $I$ là trung điểm của $HD$, $BI$ cắt đường tròn tại điểm $F$. Chứng minh $HF \perp BI$.

![Đường tròn (O) đường kính AB, tiếp tuyến Bx cùng phía với C. Đường thẳng qua O vuông góc với BC tại H cắt Bx tại D; AD cắt đường tròn tại E; I là trung điểm HD, BI cắt đường tròn tại F, HF vuông góc với BI.](/assets/img/hinh-vao-10/g1-14.svg)

::hint
Ý c): hình giống Ví dụ 2. Theo ý d) của ví dụ ấy, $A, H, F$ thẳng hàng; còn $\widehat{AFB} = 90^\circ$.

::solution
a) Theo đề, $\widehat{BHD} = 90^\circ$. Góc $\widehat{AEB}$ chắn nửa đường tròn và $E$ nằm giữa $A$, $D$, nên $\widehat{BED} = 90^\circ$. Hai tam giác vuông $BHD$ và $BED$ có chung cạnh huyền $BD$, nên $H$, $E$ cùng thuộc đường tròn đường kính $BD$. Vậy tứ giác $BHED$ nội tiếp.

b) Tam giác $OBC$ cân tại $O$ có $OH \perp BC$ nên $H$ là trung điểm của $BC$, và $OD$ là đường trung trực của $BC$. Do đó $DC = DB$, hai tam giác $DCO$ và $DBO$ bằng nhau (c.c.c), suy ra $\widehat{DCO} = \widehat{DBO} = 90^\circ$. Vậy $DC$ là tiếp tuyến của đường tròn $(O)$.

*Nghĩ ngược:* $AE \cdot AD = 4\, OH \cdot OD \Leftarrow AE \cdot AD = AB^2 = 4R^2$ và $OH \cdot OD = R^2$.

Hai tam giác vuông $AEB$ (tại $E$) và $ABD$ (tại $B$) có chung góc $A$, nên $AE \cdot AD = AB^2 = 4R^2$. Hai tam giác vuông $OHB$ (tại $H$) và $OBD$ (tại $B$) có chung góc $O$, nên $OH \cdot OD = OB^2 = R^2$. Vậy $AE \cdot AD = 4\, OH \cdot OD$.

c) *Nghĩ ngược:* $HF \perp BI \Leftarrow A, H, F$ thẳng hàng (vì $\widehat{AFB} = 90^\circ$) $\Leftarrow$ ý d) của Ví dụ 2.

Điểm $D$ ở đây cũng là giao điểm của đường thẳng $OH$ với tiếp tuyến tại $B$, nên hình trùng với hình của Ví dụ 2. Lặp lại lập luận ở ý d) của ví dụ ấy: $\triangle DHB \backsim \triangle BCA$, suy ra $\triangle IHB \backsim \triangle HCA$ và $\widehat{HBI} = \widehat{CAH}$; từ đó giao điểm thứ hai của $AH$ với đường tròn nằm trên tia $BI$. Vậy $A, H, F$ thẳng hàng.

Góc $\widehat{AFB}$ chắn nửa đường tròn nên $AF \perp BF$. Vì $H$ nằm trên $AF$ và $F$ nằm trên $BI$, ta được $HF \perp BI$.
:::

:::exercise
Từ điểm $M$ ở ngoài đường tròn $(O; R)$, vẽ hai tiếp tuyến $MB$, $MC$ với đường tròn ($B$, $C$ là hai tiếp điểm). Gọi $H$ là giao điểm của $MO$ và $BC$.

a) Chứng minh bốn điểm $M, B, O, C$ cùng thuộc một đường tròn.

b) Kẻ đường kính $BA$. Gọi $E$ là trung điểm của đoạn $MH$; $AH$ cắt đường tròn tại điểm thứ hai $D$. Chứng minh $\triangle MBH \backsim \triangle BAC$ và ba điểm $B, D, E$ thẳng hàng.

![Từ M kẻ hai tiếp tuyến MB, MC tới đường tròn (O), MO cắt BC tại H. BA là đường kính, E là trung điểm MH, AH cắt đường tròn tại D nằm trên đoạn BE.](/assets/img/hinh-vao-10/g1-15.svg)

::hint
Phần sau giống ý d) của Ví dụ 2: chứng minh $\triangle EHB \backsim \triangle HCA$, rồi chứng minh tia $BD$ trùng tia $BE$.

::solution
a) Vì $\widehat{MBO} = \widehat{MCO} = 90^\circ$ nên $B$, $C$ cùng thuộc đường tròn đường kính $MO$.

b) *Chứng minh $\triangle MBH \backsim \triangle BAC$.* Vì $MO$ là đường trung trực của $BC$ nên $MO \perp BC$ tại $H$, và $H$ là trung điểm của $BC$. Góc $\widehat{BCA}$ chắn nửa đường tròn nên $\widehat{BCA} = 90^\circ$. Vì $\widehat{MBO} = 90^\circ$ nên $\widehat{MBH} = 90^\circ - \widehat{CBA} = \widehat{BAC}$. Hai tam giác vuông $MBH$ (tại $H$) và $BAC$ (tại $C$) có $\widehat{MBH} = \widehat{BAC}$, nên $\triangle MBH \backsim \triangle BAC$ (g.g).

*Chứng minh $B, D, E$ thẳng hàng.* *Nghĩ ngược:* $B, D, E$ thẳng hàng $\Leftarrow \widehat{HBD} = \widehat{HBE}$ và $D$, $E$ cùng phía với $BC$ $\Leftarrow \widehat{HBE} = \widehat{CAH} \Leftarrow \triangle EHB \backsim \triangle HCA$.

Từ $\triangle MBH \backsim \triangle BAC$ ta có $\dfrac{MH}{BC} = \dfrac{BH}{AC}$. Vì $MH = 2EH$ và $BC = 2HC$ nên $\dfrac{EH}{HC} = \dfrac{BH}{AC}$, tức $\dfrac{EH}{BH} = \dfrac{HC}{AC}$. Hai tam giác vuông $EHB$ (tại $H$) và $HCA$ (tại $C$) có tỉ số ấy, nên đồng dạng (c.g.c). Suy ra $\widehat{HBE} = \widehat{CAH}$.

Góc $\widehat{ADB}$ chắn nửa đường tròn, và $H$ nằm giữa $A$ và $D$, nên tam giác $BDH$ vuông tại $D$. Do đó $\widehat{HBD} = 90^\circ - \widehat{BHD} = 90^\circ - \widehat{AHC} = \widehat{CAH}$ (hai góc $\widehat{BHD}$ và $\widehat{AHC}$ đối đỉnh). Vậy $\widehat{HBD} = \widehat{HBE}$.

Điểm $A$ cùng phía với $O$ đối với $BC$ (vì $O$ là trung điểm của $AB$), còn $O$ và $M$ khác phía (vì $H$ nằm giữa $M$ và $O$). Do $H$ nằm giữa $A$ và $D$ nên $D$ nằm cùng phía với $M$ đối với $BC$, tức cùng phía với $E$. Hai tia $BD$, $BE$ tạo với tia $BH$ hai góc bằng nhau trên cùng một nửa mặt phẳng, nên chúng trùng nhau. Vậy $B, D, E$ thẳng hàng.
:::

:::exercise
Cho nửa đường tròn tâm $O$ đường kính $AB$. Lấy điểm $C$ trên nửa đường tròn sao cho $CA < CB$. Tiếp tuyến tại $B$ và tại $C$ của nửa đường tròn cắt nhau tại $M$; $OM$ cắt $BC$ tại $H$ và cắt nửa đường tròn tại $K$.

a) Chứng minh tứ giác $OBMC$ nội tiếp.

b) Chứng minh $OK^2 = OH \cdot OM$ và $\dfrac{1}{KO} + \dfrac{1}{KM} = \dfrac{1}{KH}$.

c) $AH$ cắt nửa đường tròn tại $E$, $BE$ cắt $OM$ tại $I$. Chứng minh $I$ là trung điểm của $HM$.

![Nửa đường tròn (O) đường kính AB, tiếp tuyến tại B và tại C cắt nhau tại M; OM cắt BC tại H và cắt nửa đường tròn tại K. AH cắt nửa đường tròn tại E, đường thẳng BE cắt OM tại I là trung điểm của HM.](/assets/img/hinh-vao-10/g1-16.svg)

::hint
Ý b): $BK$ là tia phân giác của góc $\widehat{HBM}$. Ý c): tính cả $MH$ và $IH$ qua $HB$, $HC$, $CA$ nhờ hai cặp tam giác vuông đồng dạng, như ý d) của Ví dụ 2.

::solution
a) Vì $\widehat{OBM} = \widehat{OCM} = 90^\circ$ nên $B$, $C$ cùng thuộc đường tròn đường kính $OM$, tức tứ giác $OBMC$ nội tiếp.

b) Vì $MB = MC$ và $OB = OC$ nên $OM$ là đường trung trực của $BC$, tức $OM \perp BC$ tại trung điểm $H$ của $BC$. Hai tam giác vuông $OHB$ và $OBM$ có chung góc $O$, nên $OH \cdot OM = OB^2 = OK^2$.

*Nghĩ ngược:* $\dfrac{1}{KO} + \dfrac{1}{KM} = \dfrac{1}{KH} \Leftarrow \dfrac{KM}{KH} = \dfrac{OK + KM}{OK} = \dfrac{OM}{OK} \Leftarrow \dfrac{KH}{KM} = \dfrac{BH}{BM} = \dfrac{OB}{OM}$.

Tam giác $OBK$ cân tại $O$ nên $\widehat{OBK} = \widehat{OKB}$. Ta có $\widehat{KBM} = 90^\circ - \widehat{OBK}$; tam giác $BHK$ vuông tại $H$ nên $\widehat{KBH} = 90^\circ - \widehat{BKH} = 90^\circ - \widehat{OKB}$. Do đó $\widehat{KBM} = \widehat{KBH}$, tức $BK$ là tia phân giác của góc $\widehat{HBM}$. Theo tính chất đường phân giác trong tam giác $HBM$, $\dfrac{KH}{KM} = \dfrac{BH}{BM}$.

Hai tam giác vuông $BHM$ và $OBM$ có chung góc $M$ nên $\dfrac{BH}{BM} = \dfrac{OB}{OM}$. Vậy $\dfrac{KM}{KH} = \dfrac{OM}{OK} = \dfrac{OK + KM}{OK}$ (vì $K$ nằm giữa $O$ và $M$). Chia hai vế cho $KM$:
$$\dfrac{1}{KH} = \dfrac{OK + KM}{OK \cdot KM} = \dfrac{1}{KM} + \dfrac{1}{KO}.$$

c) *Nghĩ ngược:* $MH = 2IH \Leftarrow MH = \dfrac{BC \cdot HB}{CA}$ và $IH = \dfrac{HC \cdot HB}{CA} \Leftarrow \triangle MHB \backsim \triangle BCA$ và $\triangle IHB \backsim \triangle HCA$.

Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Vì $\widehat{MBO} = 90^\circ$ nên $\widehat{MBH} = 90^\circ - \widehat{ABC} = \widehat{BAC}$. Hai tam giác vuông $MHB$ và $BCA$ có cặp góc ấy bằng nhau nên đồng dạng, suy ra $\dfrac{MH}{BC} = \dfrac{HB}{CA}$, tức $MH = \dfrac{BC \cdot HB}{CA}$.

Góc $\widehat{AEB}$ chắn nửa đường tròn, $H$ nằm giữa $A$ và $E$, nên tam giác $BEH$ vuông tại $E$. Do đó $\widehat{HBE} = 90^\circ - \widehat{BHE} = 90^\circ - \widehat{AHC} = \widehat{CAH}$. Vì $I$ nằm trên tia $BE$ nên $\widehat{HBI} = \widehat{CAH}$. Hai tam giác vuông $IHB$ (tại $H$) và $HCA$ (tại $C$) đồng dạng, suy ra $\dfrac{IH}{HC} = \dfrac{HB}{CA}$, tức $IH = \dfrac{HC \cdot HB}{CA}$.

Vì $BC = 2HC$ nên $MH = 2IH$. Hơn nữa $E$ và $A$ nằm khác phía đối với $BC$, nên $E$ cùng phía với $M$. Do đó $I$ nằm trên tia $HM$. Vậy $I$ là trung điểm của $HM$.
:::

:::exercise
Cho nửa đường tròn tâm $O$ đường kính $AB = 2R$. Trên nửa đường tròn lấy điểm $C$ bất kì ($C$ khác $A$ và $B$). Tiếp tuyến tại $C$ và tiếp tuyến tại $A$ của nửa đường tròn cắt nhau tại $M$.

a) Chứng minh bốn điểm $O, A, M, C$ cùng thuộc một đường tròn.

b) $AC$ cắt $OM$ tại $H$. Chứng minh $AC \perp OM$ và $OH \cdot OM = R^2$.

c) Tia $BH$ cắt nửa đường tròn tại $D$. Chứng minh $\triangle ODM \backsim \triangle OHD$.

d) Tia $AD$ cắt $MH$ tại $I$. Chứng minh $I$ là trung điểm của $MH$.

![Nửa đường tròn (O) đường kính AB, tiếp tuyến tại C và tại A cắt nhau tại M; AC cắt OM tại H. Tia BH cắt nửa đường tròn tại D, tia AD cắt MH tại I là trung điểm của MH.](/assets/img/hinh-vao-10/g1-17.svg)

::hint
Ý d): tính $HI$ nhờ hai tam giác vuông $HAI$, $CBH$; tính $HM$ nhờ hệ thức $AH^2 = HM \cdot HO$; còn $OH$ là đường trung bình của tam giác $ABC$.

::solution
a) Vì $\widehat{OAM} = \widehat{OCM} = 90^\circ$ nên $A$, $C$ cùng thuộc đường tròn đường kính $OM$.

b) Vì $MA = MC$ và $OA = OC$ nên $OM$ là đường trung trực của $AC$, tức $AC \perp OM$ tại trung điểm $H$ của $AC$. Hai tam giác vuông $OHA$ và $OAM$ có chung góc $O$, nên $OH \cdot OM = OA^2 = R^2$.

c) Vì $OD = R$ nên $OD^2 = OH \cdot OM$, tức $\dfrac{OD}{OH} = \dfrac{OM}{OD}$. Hai tam giác $ODM$ và $OHD$ có tỉ số ấy và chung góc $\widehat{DOM}$, nên $\triangle ODM \backsim \triangle OHD$ (c.g.c).

d) *Nghĩ ngược:* $HM = 2HI \Leftarrow HI = \dfrac{AH^2}{BC}$ và $HM = \dfrac{AH^2}{HO} = \dfrac{2AH^2}{BC}$.

Các góc $\widehat{ACB}$ và $\widehat{ADB}$ chắn nửa đường tròn nên đều bằng $90^\circ$. Hai góc nội tiếp $\widehat{CAD}$ và $\widehat{CBD}$ cùng chắn cung $CD$, nên $\widehat{HAI} = \widehat{CBH}$. Hai tam giác $HAI$ (vuông tại $H$ vì $I$ nằm trên $OM$) và $CBH$ (vuông tại $C$) có cặp góc ấy bằng nhau, nên đồng dạng. Suy ra $\dfrac{HI}{CH} = \dfrac{AH}{BC}$; mà $CH = AH$, nên $HI = \dfrac{AH^2}{BC}$.

Tam giác $MAO$ vuông tại $A$ có đường cao $AH$. Hai tam giác vuông $HAM$ và $HOA$ có $\widehat{HAM} = \widehat{HOA}$ (cùng phụ với $\widehat{HAO}$), nên đồng dạng, suy ra $AH^2 = HM \cdot HO$. Vì $O$, $H$ là trung điểm của $AB$, $AC$ nên $OH$ là đường trung bình của tam giác $ABC$, $HO = \dfrac{BC}{2}$. Do đó $HM = \dfrac{AH^2}{HO} = \dfrac{2AH^2}{BC} = 2HI$.

Điểm $D$ nằm khác phía với $B$ đối với $AC$ (vì $H$ nằm giữa $B$ và $D$), và $M$ cũng khác phía với $O$, tức khác phía với $B$. Do đó $I$ nằm trên tia $HM$. Vậy $I$ là trung điểm của $MH$.
:::

:::exercise
Cho nửa đường tròn tâm $O$ đường kính $AB = 2R$. Trên nửa mặt phẳng bờ $AB$ chứa nửa đường tròn, vẽ các tia tiếp tuyến $Ax$, $By$. Gọi $I$ là trung điểm của $AO$. Lấy hai điểm $P$, $Q$ lần lượt trên $Ax$, $By$ sao cho $\widehat{PIQ} = 90^\circ$. Gọi $H$ là hình chiếu vuông góc của $I$ lên $PQ$.

a) Chứng minh tứ giác $APHI$ nội tiếp.

b) Gọi $M$, $N$ lần lượt là giao điểm của $AH$ với $PI$ và của $BH$ với $IQ$. Chứng minh $MN \parallel AB$.

c) Chứng minh tích $AP \cdot BQ$ không đổi. Tìm giá trị nhỏ nhất của diện tích tam giác $PIQ$.

![Nửa đường tròn (O) đường kính AB, hai tia tiếp tuyến Ax, By; I là trung điểm AO. P trên Ax, Q trên By sao cho góc PIQ vuông, H là hình chiếu của I trên PQ; AH cắt PI tại M, BH cắt IQ tại N, MN song song với AB.](/assets/img/hinh-vao-10/g1-18.svg)

::hint
Ý b): chứng minh $\widehat{AHB} = 90^\circ$, để $M, H, N, I$ cùng thuộc đường tròn đường kính $MN$. Ý c): $\triangle API \backsim \triangle BIQ$; với diện tích, dùng $IP^2 = AP^2 + AI^2 \geq 2AP \cdot AI$.

::solution
a) Vì $\widehat{PAI} = 90^\circ$ (tiếp tuyến) và $\widehat{PHI} = 90^\circ$ nên $A$, $H$ cùng thuộc đường tròn đường kính $PI$. Vậy tứ giác $APHI$ nội tiếp.

b) *Nghĩ ngược:* $MN \parallel AB \Leftarrow \widehat{HMN} = \widehat{HAB} \Leftarrow \widehat{HMN} = \widehat{HIQ} = \widehat{HPI} = \widehat{HAI} \Leftarrow M, H, N, I$ cùng thuộc một đường tròn.

Tương tự ý a), $\widehat{QBI} = \widehat{QHI} = 90^\circ$ nên $B$, $H$ cùng thuộc đường tròn đường kính $QI$. Trên hai đường tròn này, $\widehat{AHI} = \widehat{API}$ (cùng chắn cung $AI$) và $\widehat{BHI} = \widehat{BQI}$ (cùng chắn cung $BI$). Vì $\widehat{PIQ} = 90^\circ$ nên $\widehat{AIP} + \widehat{BIQ} = 90^\circ$; từ hai tam giác vuông $PAI$ và $QBI$ suy ra $\widehat{API} + \widehat{BQI} = 90^\circ$. Do đó $\widehat{AHB} = \widehat{AHI} + \widehat{BHI} = 90^\circ$.

Như vậy $\widehat{MHN} = 90^\circ$ và $\widehat{MIN} = \widehat{PIQ} = 90^\circ$, nên $H$, $I$ cùng thuộc đường tròn đường kính $MN$. Trên đường tròn ấy, $\widehat{HMN} = \widehat{HIN}$ (cùng chắn cung $HN$). Trong tam giác $PIQ$ vuông tại $I$ có đường cao $IH$, $\widehat{HIQ} = \widehat{HPI}$ (cùng phụ với $\widehat{IQP}$). Trên đường tròn đường kính $PI$, $\widehat{HPI} = \widehat{HAI}$ (cùng chắn cung $HI$). Do đó $\widehat{HMN} = \widehat{HAB}$; hai góc này ở vị trí đồng vị nên $MN \parallel AB$.

c) Vì $\widehat{API}$ và $\widehat{BIQ}$ cùng phụ với $\widehat{AIP}$ nên $\widehat{API} = \widehat{BIQ}$. Hai tam giác vuông $PAI$ và $IBQ$ đồng dạng (g.g), suy ra $\dfrac{AP}{BI} = \dfrac{AI}{BQ}$, tức
$$AP \cdot BQ = AI \cdot BI = \dfrac{R}{2} \cdot \dfrac{3R}{2} = \dfrac{3R^2}{4},$$
là một số không đổi.

Diện tích tam giác $PIQ$ là $S = \dfrac{1}{2} IP \cdot IQ$. Vì $(AP - AI)^2 \geq 0$ nên $IP^2 = AP^2 + AI^2 \geq 2AP \cdot AI$; tương tự $IQ^2 \geq 2BQ \cdot BI$. Nhân vế theo vế:
$$IP^2 \cdot IQ^2 \geq 4 \cdot AP \cdot BQ \cdot AI \cdot BI = 4 \cdot \dfrac{3R^2}{4} \cdot \dfrac{3R^2}{4} = \dfrac{9R^4}{4},$$
nên $IP \cdot IQ \geq \dfrac{3R^2}{2}$ và $S \geq \dfrac{3R^2}{4}$. Dấu bằng xảy ra khi $AP = AI = \dfrac{R}{2}$ và $BQ = BI = \dfrac{3R}{2}$ (hai giá trị này thỏa mãn $AP \cdot BQ = \dfrac{3R^2}{4}$). Vậy diện tích tam giác $PIQ$ nhỏ nhất bằng $\dfrac{3R^2}{4}$.
:::

### Nhóm 3: Tam giác nội tiếp và các đường cao

:::exercise
Cho đường tròn $(O)$ đường kính $AB$, $C$ là một điểm thuộc đường tròn sao cho $AC < BC$. Lấy điểm $I$ thuộc đoạn $BC$ ($I$ khác $B$, $C$); $AI$ cắt đường tròn tại điểm thứ hai $D$. Gọi $H$ là hình chiếu của $I$ trên $AB$.

a) Chứng minh tứ giác $BDIH$ nội tiếp.

b) Đường thẳng $CH$ cắt đường tròn tại điểm thứ hai $K$. Chứng minh $BI \cdot BC = BH \cdot BA$ và $IH \parallel DK$.

![Đường tròn (O) đường kính AB, điểm I trên dây BC, AI cắt đường tròn tại D, H là hình chiếu của I trên AB, CH cắt đường tròn tại K; DK vuông góc với AB.](/assets/img/hinh-vao-10/g1-19.svg)

::hint
Phần cuối: chứng minh $DK \perp AB$. Hãy dùng đường tròn đường kính $AI$ để có $\widehat{BCK} = \widehat{BAD}$, rồi so sánh hai góc ở tâm $\widehat{BOK}$ và $\widehat{BOD}$.

::solution
a) Góc $\widehat{ADB}$ chắn nửa đường tròn và $I$ nằm trên đoạn $AD$, nên $\widehat{IDB} = 90^\circ$. Theo đề, $\widehat{IHB} = 90^\circ$. Do đó $D$, $H$ cùng thuộc đường tròn đường kính $BI$, tức tứ giác $BDIH$ nội tiếp.

b) Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Hai tam giác vuông $BHI$ (tại $H$) và $BCA$ (tại $C$) có chung góc $B$, nên $\triangle BHI \backsim \triangle BCA$ (g.g). Suy ra $\dfrac{BH}{BC} = \dfrac{BI}{BA}$, tức $BI \cdot BC = BH \cdot BA$.

*Nghĩ ngược:* $IH \parallel DK \Leftarrow DK \perp AB \Leftarrow OB$ là phân giác của $\widehat{DOK} \Leftarrow \widehat{BOK} = \widehat{BOD} \Leftarrow \widehat{BCK} = \widehat{BAD}$.

Vì $\widehat{ACI} = \widehat{AHI} = 90^\circ$ nên $C$, $H$ cùng thuộc đường tròn đường kính $AI$. Trên đường tròn này, $\widehat{ICH} = \widehat{IAH}$ (cùng chắn cung $IH$), tức $\widehat{BCK} = \widehat{BAD}$. Trên đường tròn $(O)$, góc ở tâm gấp đôi góc nội tiếp cùng chắn một cung, nên $\widehat{BOK} = 2\widehat{BCK} = 2\widehat{BAD} = \widehat{BOD}$.

Điểm $D$ nằm cùng phía với $C$ đối với $AB$, còn $K$ nằm khác phía (vì $H$ nằm giữa $C$ và $K$). Do đó tia $OB$ là tia phân giác của góc $\widehat{DOK}$. Tam giác $ODK$ cân tại $O$ nên tia phân giác ấy cũng là đường cao, tức $DK \perp AB$. Mà $IH \perp AB$, nên $IH \parallel DK$.
:::

:::exercise
Cho tam giác $ABC$ ($AB < AC$) nội tiếp đường tròn $(O; R)$ đường kính $BC$. Trên cung nhỏ $AC$ lấy điểm $D$; $BD$ cắt $AC$ tại $E$. Từ $E$ vẽ $EF \perp BC$ tại $F$.

a) Chứng minh tứ giác $BAEF$ nội tiếp.

b) Chứng minh $DB$ là tia phân giác của góc $\widehat{ADF}$.

c) Gọi $M$ là trung điểm của $EC$. Chứng minh $DM \cdot CA = CF \cdot CO$.

![Tam giác ABC nội tiếp đường tròn (O) đường kính BC, D trên cung nhỏ AC, BD cắt AC tại E, EF vuông góc với BC tại F, M là trung điểm EC; DB chia đôi góc ADF.](/assets/img/hinh-vao-10/g1-20.svg)

::hint
Bốn điểm $E, D, F, C$ cùng thuộc đường tròn đường kính $EC$, tâm $M$.

::solution
a) Góc $\widehat{BAC}$ chắn nửa đường tròn nên $\widehat{BAE} = 90^\circ$; theo đề, $\widehat{BFE} = 90^\circ$. Do đó $A$, $F$ cùng thuộc đường tròn đường kính $BE$, tức tứ giác $BAEF$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{ADB} = \widehat{BDF} \Leftarrow$ cả hai góc cùng bằng $\widehat{ACB}$.

Góc $\widehat{BDC}$ chắn nửa đường tròn nên $\widehat{EDC} = 90^\circ$; cùng với $\widehat{EFC} = 90^\circ$, hai điểm $D$, $F$ thuộc đường tròn đường kính $EC$. Trên đường tròn này, $\widehat{EDF} = \widehat{ECF}$ (cùng chắn cung $EF$). Vì $E$ nằm trên đoạn $DB$, ta được $\widehat{BDF} = \widehat{ACB}$.

Trên đường tròn $(O)$, hai góc nội tiếp $\widehat{ADB}$ và $\widehat{ACB}$ cùng chắn cung $AB$ nên bằng nhau. Do đó $\widehat{ADB} = \widehat{BDF}$, tức $DB$ là tia phân giác của góc $\widehat{ADF}$.

c) *Nghĩ ngược:* $DM \cdot CA = CF \cdot CO \Leftarrow 2DM \cdot CA = CF \cdot 2CO \Leftarrow CE \cdot CA = CF \cdot CB$.

Điểm $M$ là tâm của đường tròn đường kính $EC$ đi qua $D$, nên $DM = \dfrac{EC}{2}$. Hai tam giác vuông $CFE$ (tại $F$) và $CAB$ (tại $A$) có chung góc $C$, nên $\triangle CFE \backsim \triangle CAB$ (g.g). Suy ra $\dfrac{CF}{CA} = \dfrac{CE}{CB}$, tức $CF \cdot CB = CE \cdot CA$. Thay $CB = 2CO$ và $CE = 2DM$, ta được $CF \cdot CO = DM \cdot CA$.
:::

:::exercise
Cho tam giác $ABC$ không cân, nội tiếp đường tròn $(O)$ đường kính $AD$; $AH$ là đường cao của tam giác $ABC$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $BC$. Từ $B$ kẻ $BE \perp AD$ tại $E$.

a) Chứng minh tứ giác $ABHE$ nội tiếp.

b) Chứng minh $\widehat{BAD} = \widehat{HAC}$.

c) Chứng minh $HE \perp MN$.

![Tam giác ABC nội tiếp đường tròn (O) đường kính AD, đường cao AH, BE vuông góc với AD tại E; M, N là trung điểm của AB, BC. Hai góc BAD và HAC bằng nhau, HE vuông góc với MN.](/assets/img/hinh-vao-10/g1-21.svg)

::hint
Ý c): $MN \parallel AC$ (đường trung bình), nên chỉ cần chứng minh $HE \perp AC$. Hãy dùng góc nội tiếp $\widehat{AHE} = \widehat{ABE}$ trong đường tròn đường kính $AB$.

::solution
a) Vì $\widehat{AHB} = \widehat{AEB} = 90^\circ$ nên $H$, $E$ cùng thuộc đường tròn đường kính $AB$. Vậy tứ giác $ABHE$ nội tiếp.

b) Góc $\widehat{ABD}$ chắn nửa đường tròn nên tam giác $ABD$ vuông tại $B$, suy ra $\widehat{BAD} = 90^\circ - \widehat{ADB}$. Hai góc nội tiếp $\widehat{ADB}$ và $\widehat{ACB}$ cùng chắn cung $AB$ nên bằng nhau. Tam giác $AHC$ vuông tại $H$ nên $\widehat{HAC} = 90^\circ - \widehat{ACB}$. Do đó $\widehat{BAD} = \widehat{HAC}$.

c) *Nghĩ ngược:* $HE \perp MN \Leftarrow HE \perp AC \Leftarrow \widehat{AHE} + \widehat{HAC} = 90^\circ \Leftarrow \widehat{AHE} = \widehat{ABE} = 90^\circ - \widehat{BAD}$.

Vì $M$, $N$ là trung điểm của $AB$, $BC$ nên $MN$ là đường trung bình của tam giác $ABC$, $MN \parallel AC$. Trên đường tròn đường kính $AB$, hai góc nội tiếp $\widehat{AHE}$ và $\widehat{ABE}$ cùng chắn cung $AE$ nên bằng nhau. Tam giác $ABE$ vuông tại $E$ nên $\widehat{ABE} = 90^\circ - \widehat{BAE} = 90^\circ - \widehat{BAD}$. Theo ý b), $\widehat{AHE} = 90^\circ - \widehat{HAC}$.

Gọi $X$ là giao điểm của đường thẳng $HE$ với $AC$. Trong tam giác $AHX$, $\widehat{AHX} + \widehat{HAX} = 90^\circ$, nên $\widehat{AXH} = 90^\circ$, tức $HE \perp AC$. Vì $MN \parallel AC$ nên $HE \perp MN$.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O; R)$, các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$.

a) Chứng minh tứ giác $BFEC$ nội tiếp; xác định tâm và bán kính của đường tròn ngoại tiếp tứ giác $BFEC$.

b) Đường thẳng $EF$ cắt đường thẳng $BC$ tại $M$ và cắt đường tròn $(O)$ tại $K$ và $T$ ($K$ nằm giữa $M$ và $T$). Chứng minh $MK \cdot MT = ME \cdot MF$.

c) Gọi $I$ là tâm đường tròn ngoại tiếp tứ giác $BFEC$. Chứng minh $\triangle MDK \backsim \triangle MTI$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF. EF cắt BC tại M, cắt đường tròn tại K và T; I là trung điểm BC, tâm đường tròn qua B, F, E, C.](/assets/img/hinh-vao-10/g1-22.svg)

::hint
Ý b): cả hai tích cùng bằng $MI^2 - IB^2$, nhờ định lí Pythagore qua trung điểm một dây như Hệ thức 3. Ý c): chứng minh $ID \cdot IM = IE^2$ bằng cặp tam giác $IED$, $IME$, rồi suy ra $MD \cdot MI = MK \cdot MT$.

::solution
a) Vì $\widehat{BFC} = \widehat{BEC} = 90^\circ$ nên $F$, $E$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BFEC$ nội tiếp đường tròn có tâm $I$ là trung điểm của $BC$, bán kính $\dfrac{BC}{2}$.

b) *Nghĩ ngược:* $MK \cdot MT = ME \cdot MF \Leftarrow$ cả hai tích cùng bằng $MI^2 - IB^2$.

Nhắc lại: cho đường tròn tâm $X$ bán kính $r$ và điểm $M$ nằm ngoài đường tròn. Nếu một đường thẳng qua $M$ cắt đường tròn tại $U$, $V$ và $J$ là trung điểm của $UV$ thì $XJ \perp UV$ và
$$MU \cdot MV = MJ^2 - JU^2 = (MX^2 - XJ^2) - (r^2 - XJ^2) = MX^2 - r^2.$$

Áp dụng cho đường tròn $(O)$: $MK \cdot MT = MO^2 - R^2$. Vì $I$ là trung điểm của dây $BC$ nên $OI \perp BC$; theo định lí Pythagore, $MO^2 = MI^2 + OI^2$ và $R^2 = OB^2 = IB^2 + OI^2$. Do đó $MK \cdot MT = MI^2 - IB^2$. Áp dụng cho đường tròn tâm $I$ bán kính $IB$: $ME \cdot MF = MI^2 - IB^2$. Vậy $MK \cdot MT = ME \cdot MF$.

c) *Nghĩ ngược:* $\triangle MDK \backsim \triangle MTI \Leftarrow MD \cdot MI = MK \cdot MT = MI^2 - IB^2 \Leftarrow ID \cdot IM = IE^2 \Leftarrow \triangle IED \backsim \triangle IME \Leftarrow \widehat{IED} = \widehat{IME}$.

Đặt $\widehat{ABC} = \beta$, $\widehat{ACB} = \gamma$; vì $AB < AC$ nên $\gamma < \beta$, và $M$ nằm trên tia đối của tia $BC$.

*Tính $\widehat{IED}$.* Hai tam giác vuông $CDA$ và $CEB$ có chung góc $C$ nên $\dfrac{CD}{CE} = \dfrac{CA}{CB}$. Hai tam giác $CDE$ và $CAB$ có tỉ số ấy và chung góc $C$, nên $\triangle CDE \backsim \triangle CAB$ (c.g.c), suy ra $\widehat{CED} = \beta$. Tam giác $IEC$ cân tại $I$ nên $\widehat{IEC} = \gamma < \beta$; do đó tia $EI$ nằm giữa hai tia $ED$, $EC$ và $\widehat{IED} = \beta - \gamma$.

*Tính $\widehat{IME}$.* Tương tự, từ hai tam giác vuông $AFC$, $AEB$ ta có $\triangle AFE \backsim \triangle ACB$ (c.g.c), nên $\widehat{AFE} = \gamma$. Suy ra $\widehat{BFM} = \widehat{AFE} = \gamma$ (đối đỉnh). Trong tam giác $MBF$, $\widehat{MBF} = 180^\circ - \beta$ (kề bù với $\widehat{ABC}$), nên $\widehat{BMF} = 180^\circ - (180^\circ - \beta) - \gamma = \beta - \gamma$. Vì $B$ nằm trên tia $MI$ và $F$ nằm trên tia $ME$, ta được $\widehat{IME} = \beta - \gamma$.

Hai tam giác $IED$ và $IME$ có chung góc $I$ ($D$ nằm trên đoạn $MI$) và $\widehat{IED} = \widehat{IME}$, nên $\triangle IED \backsim \triangle IME$ (g.g). Suy ra $\dfrac{IE}{IM} = \dfrac{ID}{IE}$, tức $ID \cdot IM = IE^2 = IB^2$.

Vì $D$ nằm giữa $M$ và $I$ nên $MD \cdot MI = (MI - ID) \cdot MI = MI^2 - ID \cdot IM = MI^2 - IB^2$. Theo ý b), $MD \cdot MI = MK \cdot MT$, tức $\dfrac{MD}{MT} = \dfrac{MK}{MI}$. Hai tam giác $MDK$ và $MTI$ có tỉ số ấy và chung góc $M$, nên $\triangle MDK \backsim \triangle MTI$ (c.g.c).
:::

Hai mươi hai bài trên chỉ dùng một bộ công cụ nhỏ: góc vuông để gom điểm, cặp tam giác vuông chung góc để tạo hệ thức tích, và định lí Thalès để biến tỉ số thành song song hay trung điểm. Khi gặp một đề mới, bạn cứ bình tĩnh tìm những góc vuông có sẵn trước tiên rồi để chuỗi nghĩ ngược dẫn đường. Rất thường xuyên, chìa khóa của ý cuối đã nằm sẵn ở ý ngay trước nó.

</div>
