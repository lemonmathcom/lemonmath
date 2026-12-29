---
title: "Grade 10 entrance geometry: collinear points (part 1)"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: ways to prove three points are collinear, with worked examples and exercises."
minutes: 150
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Trong đề thi vào 10, câu "chứng minh ba điểm thẳng hàng" thường nằm ở ý cuối của bài hình, nơi phân loại học sinh rõ nhất. Đề hiếm khi cho sẵn một con đường thẳng tắp, vì vậy bạn cần biết trước vài cách quen thuộc để thử lần lượt. Khi đã nhận ra bài đang đi theo cách nào, phần lời giải thường chỉ còn vài dòng.

## Các cách chứng minh ba điểm thẳng hàng

Mỗi dòng dưới đây là một cách dùng được với kiến thức lớp 9; con số trong ngoặc là bài trên trang này dùng cách ấy.

- **Góc bẹt.** Chứng minh $\widehat{ABC} = 180^\circ$, thường bằng cách tách thành tổng hai góc kề nhau có tổng $180^\circ$.
- **Góc đối đỉnh.** Nếu $Bx$, $By$ là hai tia đối nhau, $\widehat{xBA} = \widehat{yBC}$ và $A$, $C$ nằm khác phía đối với đường thẳng $xy$ thì $A, B, C$ thẳng hàng (bài luyện 10, 11, 12).
- **Hai tia trùng nhau.** Nếu $\widehat{xAB} = \widehat{xAC}$ và $B$, $C$ nằm cùng phía đối với đường thẳng chứa tia $Ax$ thì tia $AB$ trùng tia $AC$ (bài luyện 7, 8, 13).
- **Cùng song song.** Nếu $AB \parallel d$ và $AC \parallel d$ thì $A, B, C$ thẳng hàng, theo tiên đề Euclid.
- **Cùng vuông góc.** Nếu $AB \perp d$ và $AC \perp d$ thì $A, B, C$ thẳng hàng. Chẳng hạn $\widehat{AMH} = \widehat{AMA'} = 90^\circ$ thì $M, H, A'$ thẳng hàng (ví dụ 2).
- **Cùng nằm trên một đường đặc biệt.** Ba điểm cùng cách đều hai đầu đoạn $PQ$ thì cùng nằm trên đường trung trực của $PQ$ (ví dụ 1); một điểm là trực tâm thì nằm trên đường cao thứ ba (bài luyện 5).
- **Đường chéo hình bình hành.** Nếu $ABCD$ là hình bình hành và $M$ là trung điểm của $AC$ thì $M$ cũng là trung điểm của $BD$, nên $B, M, D$ thẳng hàng (bài luyện 2, 3, 4).
- **Trùng điểm.** Gọi $X'$ là giao điểm của đường thẳng $AB$ với một đường đã biết, rồi chứng minh $X'$ trùng $X$ nhờ cùng một tỉ số hoặc cùng một độ dài trên một tia (ví dụ 2, bài luyện 9, 11).
- **Thalès đảo.** Dùng tỉ số để có hai đường thẳng song song, rồi quay về cách "cùng song song".

Hai bổ đề sau xuất hiện trong rất nhiều bài của trang này, nên bạn nên thuộc cả phần chứng minh.

:::theorem Bổ đề 1: trực tâm, đường kính và trung điểm
Tam giác $ABC$ nội tiếp đường tròn $(O)$ có trực tâm $H$; $AA'$ là đường kính và $M$ là trung điểm của $BC$. Khi đó $BHCA'$ là hình bình hành, ba điểm $H, M, A'$ thẳng hàng ($M$ là trung điểm của $HA'$) và $AH = 2\,OM$.

*Chứng minh.* Các góc $\widehat{ABA'}$, $\widehat{ACA'}$ chắn nửa đường tròn nên bằng $90^\circ$. Do đó $A'B \perp AB$ và $CH \perp AB$, suy ra $A'B \parallel CH$; tương tự $A'C \parallel BH$ (cùng vuông góc với $AC$). Vậy $BHCA'$ là hình bình hành, hai đường chéo $HA'$ và $BC$ cắt nhau tại trung điểm $M$ của mỗi đường. Trong tam giác $AHA'$, $OM$ là đường trung bình nên $AH = 2\,OM$.
:::

:::theorem Bổ đề 2: tích trên một cát tuyến
Điểm $K$ nằm ngoài đường tròn $(J; r)$. Một đường thẳng qua $K$ cắt đường tròn tại $X$ và $Y$ ($X$ nằm giữa $K$ và $Y$). Khi đó $KX \cdot KY = KJ^2 - r^2$. Do đó tích ấy như nhau với mọi đường thẳng qua $K$, và nếu $KT$ là tiếp tuyến thì $KX \cdot KY = KT^2$.

*Chứng minh.* Gọi $T'$ là trung điểm của $XY$ thì $JT' \perp XY$ (tam giác $JXY$ cân tại $J$). Theo định lí Pythagore,
$$KX \cdot KY = (KT' - T'X)(KT' + T'X) = KT'^2 - T'X^2 = (KJ^2 - JT'^2) - (r^2 - JT'^2) = KJ^2 - r^2.$$
Nếu $KT$ là tiếp tuyến thì tam giác $KTJ$ vuông tại $T$, nên $KT^2 = KJ^2 - r^2$.
:::

## Nhìn hình, chọn cách

- Thấy trực tâm $H$ và một điểm $M$ trên $(O)$ với $\widehat{AMH} = 90^\circ$: vẽ ngay đường kính $AA'$ rồi dùng Bổ đề 1.
- Thấy một điểm $M$ là giao của một cát tuyến với $(O)$ mà cần nó nằm trên một đường tròn khác: gọi giao điểm $M'$ với đường tròn kia, rồi dùng Bổ đề 2 để có $M' \equiv M$.
- Thấy hình chữ nhật hoặc nhiều tam giác cân chung một cạnh: nghĩ tới đường trung trực của cạnh ấy.
- Thấy một đường thẳng nối hai điểm đối xứng qua một trục: nghĩ tới hai góc đối đỉnh hoặc hai tia trùng nhau.

:::tip Nghĩ ngược cho bài thẳng hàng
Câu hỏi đầu tiên luôn là "ba điểm này cùng nằm trên đường nào đã quen?". Bạn thử viết ra nháp: "$K, I, J$ thẳng hàng $\Leftarrow$ cùng nằm trên đường trung trực của $OP$ $\Leftarrow$ $KO = KP$, $IO = IP$, $JO = JP$". Nếu chưa thấy đường quen thuộc, hãy chọn một điểm làm đỉnh và chuyển về một đẳng thức góc.
:::

## Ví dụ minh họa

:::example
Cho đường tròn $(O; R)$ đường kính $AB$. Kẻ tiếp tuyến $Ax$ của đường tròn, trên $Ax$ lấy điểm $P$ sao cho $AP > R$. Từ $P$ kẻ tiếp tuyến thứ hai $PM$ với đường tròn ($M$ là tiếp điểm).

a) Chứng minh tứ giác $APMO$ nội tiếp.

b) Chứng minh $BM \parallel OP$.

c) Đường thẳng vuông góc với $AB$ tại $O$ cắt $BM$ tại $N$. Đường thẳng $AN$ cắt $OP$ tại $K$, $PM$ cắt $ON$ tại $I$, $PN$ cắt $OM$ tại $J$. Chứng minh ba điểm $K, I, J$ thẳng hàng.

![Đường tròn (O) đường kính AB, tiếp tuyến tại A chứa điểm P, PM là tiếp tuyến thứ hai. Đường vuông góc với AB tại O cắt BM tại N; AN cắt OP tại K, PM cắt ON tại I, PN cắt OM tại J; ba điểm K, I, J nằm trên đường trung trực của OP.](/assets/img/hinh-vao-10/h1-1.svg)

**Lời giải.**

a) Vì $PA$, $PM$ là các tiếp tuyến nên $\widehat{PAO} = \widehat{PMO} = 90^\circ$. Hai tam giác vuông $PAO$ và $PMO$ có chung cạnh huyền $PO$, nên $A$ và $M$ cùng thuộc đường tròn đường kính $PO$. Vậy tứ giác $APMO$ nội tiếp.

b) *Nghĩ ngược:* $BM \parallel OP \Leftarrow BM$ và $OP$ cùng vuông góc với $AM$.

Vì $PA = PM$ (tính chất hai tiếp tuyến cắt nhau) và $OA = OM$ nên $OP$ là đường trung trực của $AM$, tức $OP \perp AM$. Góc $\widehat{AMB}$ chắn nửa đường tròn nên $BM \perp AM$. Do đó $BM \parallel OP$.

c) *Nghĩ ngược:* $K, I, J$ thẳng hàng $\Leftarrow$ cùng nằm trên đường trung trực của $OP$ $\Leftarrow KO = KP$, $IO = IP$, $JO = JP \Leftarrow APNO$ là hình chữ nhật.

*Tứ giác $APNO$ là hình chữ nhật.* Vì $BN \parallel OP$ nên $\widehat{OBN} = \widehat{AOP}$ (hai góc đồng vị). Hai tam giác $PAO$ và $NOB$ có $\widehat{PAO} = \widehat{NOB} = 90^\circ$, $AO = OB = R$ và $\widehat{AOP} = \widehat{OBN}$, nên $\triangle PAO = \triangle NOB$ (g.c.g). Suy ra $AP = ON$. Mặt khác $AP \parallel ON$ (cùng vuông góc với $AB$) và $P$, $N$ nằm cùng phía đối với $AB$, nên $APNO$ là hình bình hành. Hình bình hành này có $\widehat{PAO} = 90^\circ$ nên là hình chữ nhật.

*Ba điểm cách đều $O$ và $P$.* Hai đường chéo $AN$ và $OP$ của hình chữ nhật cắt nhau tại trung điểm của mỗi đường, nên $KO = KP$.

Vì $AP \parallel ON$ nên $\widehat{APO} = \widehat{PON}$ (so le trong). Theo tính chất hai tiếp tuyến cắt nhau, $PO$ là tia phân giác của $\widehat{APM}$, nên $\widehat{APO} = \widehat{OPM}$. Điểm $I$ nằm trên đoạn $PM$ và trên đoạn $ON$, nên $\widehat{IPO} = \widehat{IOP}$. Tam giác $IOP$ cân tại $I$, tức $IO = IP$.

Vì $PN \parallel AO$ nên $\widehat{OPN} = \widehat{AOP}$ (so le trong). Theo tính chất hai tiếp tuyến cắt nhau, $OP$ là tia phân giác của $\widehat{AOM}$, nên $\widehat{AOP} = \widehat{POM}$. Điểm $J$ nằm trên tia $PN$ và tia $OM$, nên $\widehat{JPO} = \widehat{JOP}$. Tam giác $JOP$ cân tại $J$, tức $JO = JP$.

Ba điểm $K, I, J$ cùng cách đều $O$ và $P$, nên cùng nằm trên đường trung trực của $OP$. Vậy $K, I, J$ thẳng hàng.
:::

Ví dụ thứ hai là hình "tam giác nhọn với ba đường cao" quen thuộc. Bạn để ý cách hai bổ đề nối với nhau: Bổ đề 2 đưa $M$ lên đường tròn đường kính $AH$, còn Bổ đề 1 cho đường thẳng chứa $H$ và trung điểm $N$.

:::example
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O)$. Các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Tia $EF$ cắt tia $CB$ tại $K$.

a) Chứng minh tứ giác $BFEC$ nội tiếp và $KE \cdot KF = KB \cdot KC$.

b) Đường thẳng $KA$ cắt đường tròn $(O)$ tại điểm thứ hai $M$. Chứng minh tứ giác $AEFM$ nội tiếp.

c) Gọi $N$ là trung điểm của $BC$. Chứng minh ba điểm $M, H, N$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Tia EF cắt tia CB tại K, KA cắt đường tròn tại M, N là trung điểm BC, AA′ là đường kính; M, H, N, A′ thẳng hàng.](/assets/img/hinh-vao-10/h1-2.svg)

**Lời giải.**

a) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BFEC$ nội tiếp.

*Nghĩ ngược:* $KE \cdot KF = KB \cdot KC \Leftarrow \triangle KFB \backsim \triangle KCE \Leftarrow \widehat{KFB} = \widehat{KCE}$.

Tứ giác $BFEC$ nội tiếp nên $\widehat{BFE} + \widehat{BCE} = 180^\circ$. Vì $F$ nằm giữa $K$ và $E$ nên $\widehat{KFB} = 180^\circ - \widehat{BFE} = \widehat{BCE} = \widehat{KCE}$. Hai tam giác $KFB$ và $KCE$ có chung góc $K$ và $\widehat{KFB} = \widehat{KCE}$, nên $\triangle KFB \backsim \triangle KCE$ (g.g). Suy ra $\dfrac{KF}{KC} = \dfrac{KB}{KE}$, tức $KE \cdot KF = KB \cdot KC$. $\quad (1)$

b) *Nghĩ ngược:* $M$ thuộc đường tròn qua $A, E, F$ $\Leftarrow M$ trùng giao điểm $M'$ của tia $KA$ với đường tròn ấy $\Leftarrow KM \cdot KA = KM' \cdot KA$.

Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên $A, E, H, F$ cùng thuộc đường tròn $(I)$ đường kính $AH$. Gọi $M'$ là giao điểm thứ hai của tia $KA$ với $(I)$.

Điểm $K$ nằm ngoài $(I)$ vì $K$ không nằm giữa hai giao điểm $F$, $E$ của đường thẳng $KE$ với $(I)$. Theo Bổ đề 2 cho đường tròn $(I)$, $KM' \cdot KA = KF \cdot KE$. Tương tự, $K$ nằm ngoài $(O)$ và theo Bổ đề 2 cho đường tròn $(O)$, $KM \cdot KA = KB \cdot KC$. Kết hợp với $(1)$, ta được $KM' \cdot KA = KM \cdot KA$, nên $KM' = KM$.

Hai điểm $M$, $M'$ cùng nằm trên tia $KA$ và cách $K$ một khoảng như nhau, nên $M' \equiv M$. Vậy $M$ thuộc đường tròn $(I)$, tức tứ giác $AEFM$ nội tiếp.

c) *Nghĩ ngược:* $M, H, N$ thẳng hàng $\Leftarrow$ cả ba nằm trên đường thẳng $HA'$ $\Leftarrow \widehat{AMH} = \widehat{AMA'} = 90^\circ$ và Bổ đề 1.

Theo ý b), $M$ thuộc đường tròn đường kính $AH$, nên $\widehat{AMH} = 90^\circ$. Kẻ đường kính $AA'$ của $(O)$; góc $\widehat{AMA'}$ chắn nửa đường tròn nên $\widehat{AMA'} = 90^\circ$. Hai đường thẳng $MH$ và $MA'$ cùng vuông góc với $MA$ tại $M$, nên chúng trùng nhau, tức $M, H, A'$ thẳng hàng.

Theo Bổ đề 1, $H, N, A'$ thẳng hàng. Vậy bốn điểm $M, H, N, A'$ cùng nằm trên một đường thẳng, nói riêng $M, H, N$ thẳng hàng.
:::

:::warning Chỗ dễ trượt
Khi dùng cách "góc đối đỉnh" hay "hai tia trùng nhau", điều kiện về phía là một nửa của lời giải. Hai góc $\widehat{xBA}$ và $\widehat{yBC}$ bằng nhau mà $A$, $C$ lại nằm cùng phía đối với $xy$ thì $BA$ và $BC$ đối xứng nhau, chứ không thẳng hàng. Vì vậy bạn luôn viết rõ một câu "$A$ và $C$ nằm khác phía (hoặc cùng phía) đối với ..." kèm lí do.
:::

## Bài luyện tập

Mười ba bài dưới đây xếp từ quen đến khó dần. Những bài đầu dùng lại đúng khuôn của hai ví dụ, nên bạn hãy tự viết dòng nghĩ ngược trước rồi mới mở lời giải.

:::exercise
Từ điểm $M$ nằm ngoài đường tròn $(O)$, kẻ các tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm).

a) Chứng minh bốn điểm $M, A, O, B$ cùng thuộc một đường tròn.

b) Kẻ đường kính $AE$ của $(O)$. Đường thẳng qua $O$ vuông góc với $AE$ cắt đường thẳng $EB$ tại $N$. Chứng minh $MN \parallel OA$.

c) Gọi $H$ là giao điểm của $MN$ và $OB$, $G$ là giao điểm của $AN$ và $OM$, $K$ là giao điểm của $ON$ và $BM$. Chứng minh ba điểm $H, K, G$ thẳng hàng.

![Hai tiếp tuyến MA, MB của đường tròn (O), AE là đường kính. Đường thẳng qua O vuông góc với AE cắt EB tại N. MN cắt OB tại H, AN cắt OM tại G, ON cắt BM tại K.](/assets/img/hinh-vao-10/h1-3.svg)

::hint
Làm như ví dụ 1: chứng minh $AMNO$ là hình chữ nhật, rồi chỉ ra $H$, $K$, $G$ cùng cách đều $O$ và $M$.

::solution
a) Vì $MA$, $MB$ là các tiếp tuyến nên $\widehat{MAO} = \widehat{MBO} = 90^\circ$. Hai tam giác vuông $MAO$, $MBO$ có chung cạnh huyền $MO$, nên $A$, $B$ cùng thuộc đường tròn đường kính $MO$. Vậy $M, A, O, B$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $MN \parallel OA \Leftarrow AMNO$ là hình bình hành $\Leftarrow AM = ON$ và $AM \parallel ON \Leftarrow \triangle MAO = \triangle NOE$.

Góc $\widehat{ABE}$ chắn nửa đường tròn nên $EB \perp AB$. Vì $MA = MB$ và $OA = OB$ nên $OM$ là đường trung trực của $AB$, tức $OM \perp AB$. Do đó $EB \parallel OM$, suy ra $\widehat{OEN} = \widehat{AOM}$ (hai góc đồng vị).

Hai tam giác $MAO$ và $NOE$ có $\widehat{MAO} = \widehat{NOE} = 90^\circ$, $AO = OE$ và $\widehat{AOM} = \widehat{OEN}$, nên $\triangle MAO = \triangle NOE$ (g.c.g). Suy ra $AM = ON$. Mặt khác $AM \parallel ON$ (cùng vuông góc với $AE$) và $M$, $N$ nằm cùng phía đối với $AE$, nên $AMNO$ là hình bình hành; nó có góc $A$ vuông nên là hình chữ nhật. Vậy $MN \parallel OA$.

c) *Nghĩ ngược:* $H, K, G$ thẳng hàng $\Leftarrow$ cùng nằm trên đường trung trực của $OM$ $\Leftarrow GO = GM$, $KO = KM$, $HO = HM$.

Hai đường chéo $AN$, $OM$ của hình chữ nhật $AMNO$ cắt nhau tại trung điểm của mỗi đường, nên $GO = GM$.

Vì $AM \parallel ON$ nên $\widehat{AMO} = \widehat{MON}$ (so le trong). Tia $MO$ là phân giác của $\widehat{AMB}$ nên $\widehat{AMO} = \widehat{OMB}$. Điểm $K$ nằm trên đoạn $MB$ và đoạn $ON$, nên $\widehat{KMO} = \widehat{KOM}$, suy ra $KO = KM$.

Vì $MN \parallel AO$ nên $\widehat{OMN} = \widehat{AOM}$ (so le trong). Tia $OM$ là phân giác của $\widehat{AOB}$ nên $\widehat{AOM} = \widehat{MOB}$. Điểm $H$ nằm trên tia $OB$ và tia $MN$, nên $\widehat{HMO} = \widehat{HOM}$, suy ra $HO = HM$.

Ba điểm $H, K, G$ cùng cách đều $O$ và $M$, nên cùng nằm trên đường trung trực của $OM$. Vậy $H, K, G$ thẳng hàng.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O; R)$. Các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Gọi $M$, $N$ lần lượt là giao điểm thứ hai của $(O)$ với các tia $BE$, $AD$.

a) Chứng minh tứ giác $ABDE$ nội tiếp và xác định tâm $I$ của đường tròn ngoại tiếp tứ giác đó.

b) Chứng minh $DE \parallel MN$.

c) Kẻ đường kính $CK$ của $(O)$. Chứng minh ba điểm $H, I, K$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Tia BE, AD cắt đường tròn tại M, N; I là trung điểm AB; CK là đường kính; H, I, K thẳng hàng.](/assets/img/hinh-vao-10/h1-4.svg)

::hint
Ý b): so sánh $\widehat{BED}$ và $\widehat{BMN}$ qua góc $\widehat{BAD}$. Ý c): làm như Bổ đề 1 với đỉnh $C$, chứng minh $AHBK$ là hình bình hành.

::solution
a) Vì $\widehat{ADB} = \widehat{AEB} = 90^\circ$ nên $D$, $E$ cùng thuộc đường tròn đường kính $AB$. Vậy tứ giác $ABDE$ nội tiếp, tâm $I$ là trung điểm của $AB$.

b) *Nghĩ ngược:* $DE \parallel MN \Leftarrow \widehat{BED} = \widehat{BMN}$ (đồng vị) $\Leftarrow$ cả hai cùng bằng $\widehat{BAD}$.

Trong đường tròn đường kính $AB$, hai góc nội tiếp $\widehat{BED}$ và $\widehat{BAD}$ cùng chắn cung $BD$, nên $\widehat{BED} = \widehat{BAD}$. Trong đường tròn $(O)$, hai góc nội tiếp $\widehat{BMN}$ và $\widehat{BAN}$ cùng chắn cung $BN$, nên $\widehat{BMN} = \widehat{BAN}$. Vì $N$ nằm trên tia $AD$ nên $\widehat{BAD} = \widehat{BAN}$. Do đó $\widehat{BED} = \widehat{BMN}$.

Điểm $E$ nằm giữa $B$ và $M$, còn $D$, $N$ nằm cùng phía đối với đường thẳng $BM$, nên $\widehat{BED}$ và $\widehat{BMN}$ là hai góc đồng vị. Vậy $DE \parallel MN$.

c) *Nghĩ ngược:* $H, I, K$ thẳng hàng $\Leftarrow I$ là trung điểm của $HK \Leftarrow AHBK$ là hình bình hành.

Các góc $\widehat{CAK}$, $\widehat{CBK}$ chắn nửa đường tròn nên bằng $90^\circ$. Ta có $KA \perp AC$ và $BH \perp AC$ nên $KA \parallel BH$; ta có $KB \perp BC$ và $AH \perp BC$ nên $KB \parallel AH$. Vậy $AHBK$ là hình bình hành. Trung điểm $I$ của đường chéo $AB$ cũng là trung điểm của đường chéo $HK$, nên $H, I, K$ thẳng hàng.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O; R)$. Hai đường cao $BE$, $CF$ cắt nhau tại $H$ ($E$ thuộc $AC$, $F$ thuộc $AB$).

a) Chứng minh bốn điểm $B, C, E, F$ cùng thuộc một đường tròn.

b) Gọi $M$ là trung điểm của $BC$. Chứng minh bán kính đường tròn ngoại tiếp tứ giác $AEHF$ bằng $OM$.

c) Gọi $P$ là giao điểm của $EF$ và $BC$. Chứng minh đường thẳng $PA$ cắt đường thẳng $MH$ tại một điểm nằm trên đường tròn $(O)$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, M là trung điểm BC. EF cắt BC tại P; PA cắt đường tròn tại N và N nằm trên đường thẳng MH.](/assets/img/hinh-vao-10/h1-5.svg)

::hint
Ý b): đường tròn ngoại tiếp $AEHF$ có đường kính $AH$, rồi dùng Bổ đề 1. Ý c): gọi $N$ là giao điểm thứ hai của $PA$ với $(O)$, rồi làm như ví dụ 2 để chứng minh $N$ nằm trên đường thẳng $MH$.

::solution
a) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BC$, tức $B, C, E, F$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* bán kính bằng $OM \Leftarrow AH = 2\,OM \Leftarrow$ Bổ đề 1.

Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên tứ giác $AEHF$ nội tiếp đường tròn đường kính $AH$, bán kính $\dfrac{AH}{2}$. Theo Bổ đề 1, $AH = 2\,OM$, nên bán kính ấy bằng $OM$.

c) *Nghĩ ngược:* giao điểm nằm trên $(O)$ $\Leftarrow$ giao điểm thứ hai $N$ của $PA$ với $(O)$ nằm trên $MH$ $\Leftarrow \widehat{ANH} = 90^\circ$ $\Leftarrow N$ thuộc đường tròn đường kính $AH$.

Gọi $N$ là giao điểm thứ hai của đường thẳng $PA$ với $(O)$, và $N'$ là giao điểm thứ hai của $PA$ với đường tròn $(I)$ đường kính $AH$ (đi qua $E$, $F$). Điểm $P$ nằm ngoài cả ba đường tròn $(O)$, $(I)$ và đường tròn đường kính $BC$, vì $P$ không nằm giữa $B$, $C$ và không nằm giữa $F$, $E$ (đường thẳng $EF$ cắt hai cạnh $AB$, $AC$ nên cắt đường thẳng $BC$ ở ngoài đoạn $BC$). Áp dụng Bổ đề 2:
$$PN \cdot PA = PB \cdot PC, \quad PB \cdot PC = PF \cdot PE, \quad PN' \cdot PA = PF \cdot PE.$$
Suy ra $PN = PN'$; hai điểm $N$, $N'$ cùng nằm trên tia $PA$ nên $N \equiv N'$. Vậy $N$ thuộc đường tròn đường kính $AH$, tức $\widehat{ANH} = 90^\circ$.

Kẻ đường kính $AA'$ của $(O)$ thì $\widehat{ANA'} = 90^\circ$. Hai đường thẳng $NH$, $NA'$ cùng vuông góc với $NA$ tại $N$ nên trùng nhau, tức $N, H, A'$ thẳng hàng. Theo Bổ đề 1, $H, M, A'$ thẳng hàng. Do đó $N$ nằm trên đường thẳng $MH$. Vậy đường thẳng $PA$ cắt đường thẳng $MH$ tại $N$, và $N$ nằm trên đường tròn $(O)$.
:::

:::exercise
Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O)$. Hai đường cao $AE$ và $CF$ cắt nhau tại $H$. Gọi $M$ là trung điểm của $AC$.

a) Chứng minh bốn điểm $B, E, H, F$ cùng nằm trên một đường tròn; xác định tâm $I$ của đường tròn đó.

b) Chứng minh $\widehat{ABH} = \widehat{ACH}$ và $MF$ là tiếp tuyến của đường tròn tâm $I$.

c) Đường tròn $(O)$ và đường tròn $(I)$ cắt nhau tại $N$ ($N$ khác $B$). Chứng minh ba điểm $M, H, N$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AE, CF cắt nhau tại H, M là trung điểm AC. Đường tròn tâm I đường kính BH cắt đường tròn (O) tại N; M, H, N thẳng hàng.](/assets/img/hinh-vao-10/h1-6.svg)

::hint
Ý b): hai góc cùng bằng $90^\circ - \widehat{BAC}$; dùng tam giác cân $IBF$ và $MFC$. Ý c): kẻ đường kính $BB'$ của $(O)$ rồi làm như ví dụ 2, ý c).

::solution
a) Vì $\widehat{BEH} = \widehat{BFH} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BH$. Vậy $B, E, H, F$ cùng nằm trên đường tròn tâm $I$ là trung điểm của $BH$.

b) Vì $H$ là trực tâm của tam giác $ABC$ nên $BH \perp AC$; gọi $D$ là giao điểm của $BH$ và $AC$. Trong tam giác $ABD$ vuông tại $D$, ta có $\widehat{ABH} = \widehat{ABD} = 90^\circ - \widehat{BAC}$. Trong tam giác $AFC$ vuông tại $F$, ta có $\widehat{ACH} = \widehat{ACF} = 90^\circ - \widehat{BAC}$. Vậy $\widehat{ABH} = \widehat{ACH}$.

*Nghĩ ngược:* $MF$ là tiếp tuyến $\Leftarrow \widehat{IFM} = 90^\circ \Leftarrow \widehat{IFB} = \widehat{MFH}$, vì $\widehat{IFB} + \widehat{IFH} = 90^\circ$.

Tam giác $BFH$ vuông tại $F$ có $FI$ là trung tuyến ứng với cạnh huyền nên $IF = IB$, suy ra $\widehat{IFB} = \widehat{IBF} = \widehat{ABH}$. Tam giác $AFC$ vuông tại $F$ có $FM$ là trung tuyến ứng với cạnh huyền nên $MF = MC$, suy ra $\widehat{MFC} = \widehat{MCF} = \widehat{ACH}$. Kết hợp với đẳng thức vừa chứng minh, $\widehat{IFB} = \widehat{MFC}$.

Tia $FC$ nằm giữa hai tia $FI$ và $FM$ ($I$ và $M$ nằm khác phía đối với $CF$), nên
$$\widehat{IFM} = \widehat{IFC} + \widehat{CFM} = \widehat{IFC} + \widehat{IFB} = \widehat{BFC} = 90^\circ.$$
Vậy $MF \perp IF$ tại $F$ thuộc đường tròn $(I)$, nên $MF$ là tiếp tuyến của đường tròn tâm $I$.

c) *Nghĩ ngược:* $M, H, N$ thẳng hàng $\Leftarrow$ cùng nằm trên đường thẳng $HB'$ $\Leftarrow \widehat{BNH} = \widehat{BNB'} = 90^\circ$ và $AHCB'$ là hình bình hành.

Điểm $N$ thuộc đường tròn đường kính $BH$ nên $\widehat{BNH} = 90^\circ$. Kẻ đường kính $BB'$ của $(O)$ thì $\widehat{BNB'} = 90^\circ$. Hai đường thẳng $NH$, $NB'$ cùng vuông góc với $NB$ tại $N$, nên $N, H, B'$ thẳng hàng.

Làm như Bổ đề 1 với đỉnh $B$: $B'A \perp AB$ và $CH \perp AB$ nên $B'A \parallel CH$; $B'C \perp BC$ và $AH \perp BC$ nên $B'C \parallel AH$. Vậy $AHCB'$ là hình bình hành, trung điểm $M$ của $AC$ cũng là trung điểm của $HB'$. Do đó $H, M, B'$ thẳng hàng. Bốn điểm $M, H, N, B'$ cùng nằm trên một đường thẳng, nên $M, H, N$ thẳng hàng.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O; R)$. Ba đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Đường thẳng $EF$ cắt đường thẳng $CB$ tại $Q$. Gọi $I$ là trung điểm của $BC$.

a) Chứng minh tứ giác $AEHF$ nội tiếp.

b) Chứng minh $QF \cdot QE = QB \cdot QC$.

c) Đường thẳng $QA$ cắt $(O)$ tại điểm thứ hai $N$. Chứng minh ba điểm $N, H, I$ thẳng hàng và $QH \perp AI$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. EF cắt đường thẳng CB tại Q, I là trung điểm BC, QA cắt đường tròn tại N; N, H, I thẳng hàng và QH vuông góc với AI.](/assets/img/hinh-vao-10/h1-7.svg)

::hint
Ý c) phần đầu giống ví dụ 2. Phần sau: trong tam giác $AQI$, hai đường $AD$ và $IN$ là hai đường cao.

::solution
a) Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $AH$. Vậy tứ giác $AEHF$ nội tiếp.

b) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ thuộc đường tròn đường kính $BC$, tâm $I$. Điểm $Q$ nằm trên đường thẳng $BC$ nhưng không nằm giữa $B$ và $C$, nên $Q$ nằm ngoài đường tròn ấy. Áp dụng Bổ đề 2 cho hai đường thẳng $QB$ và $QE$ qua $Q$, ta được $QF \cdot QE = QI^2 - IB^2 = QB \cdot QC$.

c) *Nghĩ ngược:* $N, H, I$ thẳng hàng $\Leftarrow \widehat{ANH} = 90^\circ$ và Bổ đề 1; $QH \perp AI \Leftarrow H$ là trực tâm của tam giác $AQI$.

Gọi $N'$ là giao điểm thứ hai của đường thẳng $QA$ với đường tròn đường kính $AH$. Điểm $Q$ nằm ngoài đường tròn này và ngoài $(O)$. Theo Bổ đề 2, $QN' \cdot QA = QF \cdot QE$ và $QN \cdot QA = QB \cdot QC$. Kết hợp với ý b), $QN' = QN$; hai điểm cùng nằm trên tia $QA$ nên $N' \equiv N$. Do đó $\widehat{ANH} = 90^\circ$.

Kẻ đường kính $AA'$ của $(O)$ thì $\widehat{ANA'} = 90^\circ$, nên hai đường thẳng $NH$, $NA'$ trùng nhau, tức $N, H, A'$ thẳng hàng. Theo Bổ đề 1, $H, I, A'$ thẳng hàng. Vậy $N, H, I$ thẳng hàng.

Xét tam giác $AQI$. Ta có $AD \perp QI$ (vì $D$, $Q$, $I$ cùng nằm trên $BC$). Đường thẳng $IN$ đi qua $H$ và $NH \perp NA$, nên $IN \perp AQ$. Hai đường cao $AD$ và $IN$ của tam giác $AQI$ cắt nhau tại $H$, nên $H$ là trực tâm của tam giác này. Do đó $QH \perp AI$.
:::

:::exercise
Cho đường tròn $(O; R)$ và dây $BC$ cố định. Điểm $A$ thay đổi trên cung lớn $BC$ sao cho $AB < AC$ và tam giác $ABC$ nhọn. Các đường cao $BE$, $CF$ của tam giác $ABC$ cắt nhau tại $H$. Gọi $K$ là giao điểm của $EF$ với $BC$.

a) Chứng minh tứ giác $BCEF$ nội tiếp.

b) Chứng minh $KB \cdot KC = KE \cdot KF$.

c) Gọi $M$ là giao điểm của $AK$ với $(O)$ ($M$ khác $A$). Chứng minh $MH \perp AK$.

![Đường tròn (O) có dây BC, tam giác nhọn ABC với AB nhỏ hơn AC, hai đường cao BE, CF cắt nhau tại H. EF cắt BC tại K, AK cắt đường tròn tại M và MH vuông góc với AK.](/assets/img/hinh-vao-10/h1-8.svg)

::hint
Ý b): Bổ đề 2 cho đường tròn đường kính $BC$. Ý c): chứng minh $M$ thuộc đường tròn đường kính $AH$, như ý b) của ví dụ 2.

::solution
a) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BCEF$ nội tiếp.

b) Gọi $N$ là trung điểm của $BC$, tâm của đường tròn đường kính $BC$. Đường thẳng $EF$ cắt hai cạnh $AB$, $AC$ nên cắt đường thẳng $BC$ ở ngoài đoạn $BC$; vì thế $K$ nằm ngoài đường tròn này. Theo Bổ đề 2, $KB \cdot KC = KN^2 - NB^2 = KE \cdot KF$.

c) *Nghĩ ngược:* $MH \perp AK \Leftarrow \widehat{AMH} = 90^\circ \Leftarrow M$ thuộc đường tròn đường kính $AH$ $\Leftarrow KM \cdot KA = KM' \cdot KA$.

Vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$ nên $A, E, H, F$ thuộc đường tròn đường kính $AH$. Gọi $M'$ là giao điểm thứ hai của tia $KA$ với đường tròn này. Điểm $K$ nằm ngoài cả đường tròn đó và $(O)$, nên theo Bổ đề 2:
$$KM' \cdot KA = KF \cdot KE, \qquad KM \cdot KA = KB \cdot KC.$$
Kết hợp với ý b), $KM' = KM$. Hai điểm $M$, $M'$ cùng nằm trên tia $KA$ nên $M \equiv M'$. Do đó $M$ thuộc đường tròn đường kính $AH$, suy ra $\widehat{AMH} = 90^\circ$, tức $MH \perp AK$.
:::

:::exercise
Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O)$, đường cao $BE$. Gọi $H$ và $K$ lần lượt là chân các đường vuông góc kẻ từ $E$ đến $AB$ và $BC$.

a) Chứng minh tứ giác $BHEK$ nội tiếp.

b) Chứng minh $\triangle BHK \backsim \triangle BCA$.

c) Kẻ đường cao $CF$ của tam giác $ABC$ ($F \in AB$) và gọi $I$ là trung điểm của $EF$. Chứng minh ba điểm $H, I, K$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), đường cao BE và CF. H, K là chân đường vuông góc kẻ từ E tới AB, BC; I là trung điểm EF; H, I, K thẳng hàng.](/assets/img/hinh-vao-10/h1-9.svg)

::hint
Ý c): chứng minh hai tia $HI$ và $HK$ tạo với tia $HE$ cùng một góc, bằng $90^\circ - \widehat{ACB}$.

::solution
a) Vì $\widehat{BHE} = \widehat{BKE} = 90^\circ$ nên $H$, $K$ cùng thuộc đường tròn đường kính $BE$. Vậy tứ giác $BHEK$ nội tiếp.

b) *Nghĩ ngược:* $\triangle BHK \backsim \triangle BCA \Leftarrow \dfrac{BH}{BC} = \dfrac{BK}{BA} \Leftarrow BH \cdot BA = BK \cdot BC = BE^2$.

Hai tam giác vuông $BHE$ và $BEA$ có chung góc $B$ nên $\triangle BHE \backsim \triangle BEA$ (g.g), suy ra $BH \cdot BA = BE^2$. Tương tự, $\triangle BKE \backsim \triangle BEC$ nên $BK \cdot BC = BE^2$. Do đó $BH \cdot BA = BK \cdot BC$, tức $\dfrac{BH}{BC} = \dfrac{BK}{BA}$. Hai tam giác $BHK$ và $BCA$ có tỉ số ấy và chung góc $B$, nên $\triangle BHK \backsim \triangle BCA$ (c.g.c).

c) *Nghĩ ngược:* $H, I, K$ thẳng hàng $\Leftarrow$ tia $HI$ trùng tia $HK$ $\Leftarrow \widehat{IHE} = \widehat{KHE}$, với $I$, $K$ cùng phía đối với $HE$.

Tam giác $EHF$ vuông tại $H$ có $HI$ là trung tuyến ứng với cạnh huyền, nên $IH = IE$ và $\widehat{IHE} = \widehat{IEH} = \widehat{FEH} = 90^\circ - \widehat{EFH}$. Điểm $H$ nằm giữa $F$ và $A$, nên $\widehat{EFH} = \widehat{EFA}$. Tứ giác $BFEC$ nội tiếp (đường tròn đường kính $BC$) nên $\widehat{BFE} + \widehat{BCE} = 180^\circ$, suy ra $\widehat{EFA} = 180^\circ - \widehat{BFE} = \widehat{ACB}$. Vậy $\widehat{IHE} = 90^\circ - \widehat{ACB}$.

Theo ý b), $\widehat{BHK} = \widehat{BCA}$. Tia $HK$ nằm trong góc vuông $\widehat{BHE}$, nên $\widehat{KHE} = 90^\circ - \widehat{BHK} = 90^\circ - \widehat{ACB}$.

Do đó $\widehat{IHE} = \widehat{KHE}$. Hai điểm $I$, $K$ nằm cùng phía đối với đường thẳng $HE$, nên tia $HI$ trùng tia $HK$. Vậy $H, I, K$ thẳng hàng.
:::

Bài tiếp theo có cùng hình với bài vừa rồi. Lần này, bạn thử đo góc so với đường thẳng $AB$ thay vì so với $HE$, để thấy một bài có thể đi bằng hai lối.

:::exercise
Cho tam giác nhọn $ABC$ có đường cao $BE$. Gọi $H$, $K$ lần lượt là chân các đường vuông góc kẻ từ $E$ đến $AB$, $BC$.

a) Chứng minh tứ giác $BHEK$ nội tiếp.

b) Chứng minh $BH \cdot BA = BK \cdot BC$.

c) Gọi $F$ là chân đường vuông góc kẻ từ $C$ đến $AB$ và $I$ là trung điểm của đoạn $EF$. Chứng minh ba điểm $H, I, K$ thẳng hàng.

![Tam giác nhọn ABC, đường cao BE và CF. H, K là chân đường vuông góc kẻ từ E tới AB, BC; I là trung điểm EF; H, I, K thẳng hàng.](/assets/img/hinh-vao-10/h1-10.svg)

::hint
Ý c): hai góc $\widehat{IHB}$ và $\widehat{KHB}$ cùng bằng $\widehat{ACB}$; một góc nhờ tam giác cân $IHF$, góc kia nhờ ý b).

::solution
a) Vì $\widehat{BHE} = \widehat{BKE} = 90^\circ$ nên $H$, $K$ cùng thuộc đường tròn đường kính $BE$. Vậy tứ giác $BHEK$ nội tiếp.

b) Hai tam giác vuông $BHE$ và $BEA$ có chung góc $B$ nên $\triangle BHE \backsim \triangle BEA$ (g.g), suy ra $\dfrac{BH}{BE} = \dfrac{BE}{BA}$, tức $BH \cdot BA = BE^2$. Tương tự, $\triangle BKE \backsim \triangle BEC$ nên $BK \cdot BC = BE^2$. Vậy $BH \cdot BA = BK \cdot BC$.

c) *Nghĩ ngược:* $H, I, K$ thẳng hàng $\Leftarrow$ tia $HI$ trùng tia $HK \Leftarrow \widehat{IHB} = \widehat{KHB} = \widehat{ACB}$.

Từ ý b), $\dfrac{BH}{BC} = \dfrac{BK}{BA}$; hai tam giác $BHK$ và $BCA$ có chung góc $B$ nên $\triangle BHK \backsim \triangle BCA$ (c.g.c), suy ra $\widehat{KHB} = \widehat{ACB}$.

Tam giác $EHF$ vuông tại $H$ có $HI$ là trung tuyến ứng với cạnh huyền, nên $IH = IF$ và $\widehat{IHF} = \widehat{IFH}$. Vì $\widehat{BFC} = \widehat{BEC} = 90^\circ$ nên tứ giác $BFEC$ nội tiếp, do đó $\widehat{EFA} = 180^\circ - \widehat{BFE} = \widehat{ACB}$. Trên đường thẳng $AB$, điểm $F$ nằm giữa $B$ và $H$, còn $H$ nằm giữa $F$ và $A$. Vì thế $\widehat{IFH} = \widehat{EFA} = \widehat{ACB}$ và $\widehat{IHB} = \widehat{IHF} = \widehat{ACB}$.

Như vậy $\widehat{IHB} = \widehat{KHB}$, và $I$, $K$ nằm cùng phía đối với đường thẳng $AB$. Do đó tia $HI$ trùng tia $HK$, tức $H, I, K$ thẳng hàng.
:::

:::exercise
Cho đường tròn tâm $O$ có hai đường kính $AB$ và $MN$ vuông góc với nhau. Trên tia đối của tia $MA$ lấy điểm $C$ khác $M$. Kẻ $MH \perp BC$ ($H$ thuộc $BC$).

a) Chứng minh $BOMH$ là tứ giác nội tiếp.

b) Đường thẳng $MB$ cắt $OH$ tại $E$. Chứng minh $ME \cdot MH = BE \cdot HC$.

c) Đường tròn ngoại tiếp tam giác $MHC$ cắt đường tròn $(O)$ tại điểm thứ hai $K$ ($K$ khác $M$). Chứng minh ba điểm $C, K, E$ thẳng hàng.

![Đường tròn (O) có hai đường kính AB, MN vuông góc. C nằm trên tia đối của tia MA, MH vuông góc BC; MB cắt OH tại E. Đường tròn đường kính MC cắt (O) tại K; C, K, E, N thẳng hàng.](/assets/img/hinh-vao-10/h1-11.svg)

::hint
Ý b): $HO$ là tia phân giác của góc vuông $\widehat{MHB}$, và $HM^2 = HB \cdot HC$. Ý c): chứng minh cả $K$ và $E$ cùng nằm trên đường thẳng $CN$.

::solution
a) Vì $\widehat{BOM} = \widehat{BHM} = 90^\circ$ nên $O$, $H$ cùng thuộc đường tròn đường kính $BM$. Vậy $BOMH$ là tứ giác nội tiếp.

b) *Nghĩ ngược:* $ME \cdot MH = BE \cdot HC \Leftarrow \dfrac{EM}{EB} = \dfrac{HC}{HM} \Leftarrow \dfrac{EM}{EB} = \dfrac{HM}{HB}$ và $HM^2 = HB \cdot HC$.

Tam giác $MOB$ vuông cân tại $O$ nên $\widehat{OBM} = \widehat{OMB} = 45^\circ$. Trong đường tròn đường kính $BM$, $\widehat{MHO} = \widehat{MBO} = 45^\circ$ (cùng chắn cung $MO$) và $\widehat{OHB} = \widehat{OMB} = 45^\circ$ (cùng chắn cung $OB$). Vậy $HO$ là tia phân giác của $\widehat{MHB}$; nó cắt $MB$ tại $E$, nên theo tính chất đường phân giác, $\dfrac{EM}{EB} = \dfrac{HM}{HB}$. $\quad (1)$

Góc $\widehat{AMB}$ chắn nửa đường tròn, và $C$ nằm trên tia đối của tia $MA$, nên $\widehat{BMC} = 90^\circ$. Hai tam giác vuông $HMB$ và $HCM$ có $\widehat{HMB} = \widehat{HCM}$ (cùng phụ với $\widehat{MBC}$), nên $\triangle HMB \backsim \triangle HCM$ (g.g). Suy ra $\dfrac{HM}{HC} = \dfrac{HB}{HM}$, tức $\dfrac{HM}{HB} = \dfrac{HC}{HM}$.

Kết hợp với $(1)$, $\dfrac{EM}{EB} = \dfrac{HC}{HM}$, tức $ME \cdot MH = BE \cdot HC$.

c) *Nghĩ ngược:* $C, K, E$ thẳng hàng $\Leftarrow K$ và $E$ cùng nằm trên đường thẳng $CN$.

*Điểm $K$ nằm trên $CN$.* Vì $\widehat{MHC} = 90^\circ$ nên đường tròn ngoại tiếp tam giác $MHC$ có đường kính $MC$, do đó $\widehat{MKC} = 90^\circ$. Vì $MN$ là đường kính của $(O)$ nên $\widehat{MKN} = 90^\circ$. Hai đường thẳng $KC$, $KN$ cùng vuông góc với $KM$ tại $K$, nên $C, K, N$ thẳng hàng.

*Điểm $E$ nằm trên $CN$.* Góc $\widehat{MBN}$ chắn nửa đường tròn nên $BN \perp MB$; mà $MC \perp MB$, nên $MC \parallel BN$. Tam giác $BMN$ có $BO$ vừa là đường cao vừa là trung tuyến nên $BM = BN$. Hai điểm $C$, $N$ nằm khác phía đối với $MB$, nên đoạn $CN$ cắt đoạn $MB$ tại một điểm $E'$. Vì $MC \parallel BN$ nên $\triangle E'MC \backsim \triangle E'BN$, suy ra
$$\frac{E'M}{E'B} = \frac{MC}{BN} = \frac{MC}{MB}.$$
Mặt khác, hai tam giác vuông $HMB$ và $MCB$ có chung góc $B$ nên $\triangle HMB \backsim \triangle MCB$, suy ra $\dfrac{HM}{HB} = \dfrac{MC}{MB}$. Theo $(1)$, $\dfrac{EM}{EB} = \dfrac{MC}{MB} = \dfrac{E'M}{E'B}$. Hai điểm $E$, $E'$ cùng nằm trên đoạn $MB$ và chia đoạn ấy theo cùng một tỉ số, nên $E \equiv E'$.

Vậy $K$ và $E$ cùng nằm trên đường thẳng $CN$, tức ba điểm $C, K, E$ thẳng hàng.
:::

:::exercise
Cho đường tròn tâm $O$. Từ điểm $M$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $MC$, $MD$ và cát tuyến $MAB$ với đường tròn (tia $MA$ nằm giữa hai tia $MO$ và $MC$, $A$ nằm giữa $M$ và $B$). Gọi $I$ là trung điểm của $AB$, $H$ là giao điểm của $MO$ và $CD$.

a) Chứng minh bốn điểm $M, C, O, D$ cùng nằm trên một đường tròn.

b) Gọi $E$ là giao điểm của hai đường thẳng $CD$ và $OI$, $S$ là giao điểm của $MI$ và $EH$. Chứng minh $MO \perp CD$, $OS \perp EM$ và $MH \cdot MO + EI \cdot EO = ME^2$.

c) Kẻ dây $BN$ song song với $CD$. Chứng minh ba điểm $A, H, N$ thẳng hàng.

![Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O); I là trung điểm AB, H là giao điểm của MO và CD. CD cắt OI tại E, MI cắt EH tại S. Dây BN song song với CD; A, H, N thẳng hàng.](/assets/img/hinh-vao-10/h1-12.svg)

::hint
Ý b): $S$ là trực tâm của tam giác $OME$. Ý c): $MA \cdot MB = MH \cdot MO$ cho hai cặp tam giác đồng dạng; $N$ đối xứng với $B$ qua $MO$.

::solution
a) Vì $MC$, $MD$ là các tiếp tuyến nên $\widehat{MCO} = \widehat{MDO} = 90^\circ$, do đó $C$, $D$ cùng thuộc đường tròn đường kính $MO$. Vậy $M, C, O, D$ cùng nằm trên một đường tròn.

b) Vì $MC = MD$ và $OC = OD$ nên $MO$ là đường trung trực của $CD$, tức $MO \perp CD$ tại $H$.

Tam giác $OAB$ cân tại $O$ có $OI$ là trung tuyến nên $OI \perp AB$. Xét tam giác $OME$: vì $E$ nằm trên đường thẳng $OI$ nên $MI \perp OE$; vì $E$, $H$ cùng nằm trên $CD$ nên $EH \perp OM$. Hai đường cao $MI$, $EH$ cắt nhau tại $S$, nên $S$ là trực tâm của tam giác $OME$. Do đó $OS \perp EM$.

Gọi $K$ là giao điểm của $OS$ và $EM$. Hai tam giác vuông $MHE$ và $MKO$ có chung góc $M$ nên $\triangle MHE \backsim \triangle MKO$, suy ra $MH \cdot MO = MK \cdot ME$. Hai tam giác vuông $EIM$ và $EKO$ có chung góc $E$ nên $\triangle EIM \backsim \triangle EKO$, suy ra $EI \cdot EO = EK \cdot EM$. Vì $H$ nằm trên tia $MO$ và $I$ nằm trên tia $EO$, hai góc $\widehat{OME}$, $\widehat{OEM}$ đều nhọn, nên $K$ nằm giữa $M$ và $E$. Cộng hai đẳng thức:
$$MH \cdot MO + EI \cdot EO = ME \cdot (MK + KE) = ME^2.$$

c) *Nghĩ ngược:* $A, H, N$ thẳng hàng $\Leftarrow \widehat{MHA} = \widehat{OHN}$ với $A$, $N$ khác phía đối với $MO$ $\Leftarrow \widehat{MHA} = \widehat{MBO}$ và $\widehat{OHN} = \widehat{OHB} = \widehat{MBO}$.

Hai tam giác vuông $MHC$ và $MCO$ có chung góc $M$ nên $MH \cdot MO = MC^2$. Theo Bổ đề 2, $MA \cdot MB = MC^2$. Do đó $MA \cdot MB = MH \cdot MO$.

Từ đẳng thức này, $\dfrac{MA}{MO} = \dfrac{MH}{MB}$; hai tam giác $MAH$ và $MOB$ có chung góc $M$ nên $\triangle MAH \backsim \triangle MOB$ (c.g.c), suy ra $\widehat{MHA} = \widehat{MBO}$. Cũng từ đó, $\dfrac{MH}{MA} = \dfrac{MB}{MO}$, nên $\triangle MHB \backsim \triangle MAO$ (c.g.c), suy ra $\widehat{MHB} = \widehat{MAO}$.

Vì $H$ nằm giữa $M$ và $O$, còn $A$ nằm giữa $M$ và $B$, nên
$$\widehat{OHB} = 180^\circ - \widehat{MHB} = 180^\circ - \widehat{MAO} = \widehat{OAB} = \widehat{OBA} = \widehat{MBO}.$$

Vì $BN \parallel CD$ và $CD \perp MO$ nên $BN \perp MO$; đường thẳng $MO$ đi qua tâm nên là đường trung trực của dây $BN$. Suy ra $HB = HN$, $OB = ON$, và $\triangle HOB = \triangle HON$ (c.c.c), nên $\widehat{OHN} = \widehat{OHB} = \widehat{MHA}$.

Hai điểm $A$, $B$ nằm cùng phía đối với $MO$, còn $N$ đối xứng với $B$ qua $MO$, nên $A$ và $N$ nằm khác phía đối với $MO$. Do đó $\widehat{AHN} = \widehat{AHO} + \widehat{OHN} = \widehat{AHO} + \widehat{MHA} = 180^\circ$. Vậy $A, H, N$ thẳng hàng.
:::

:::exercise
Từ điểm $M$ nằm ngoài đường tròn $(O)$ vẽ các tiếp tuyến $MA$, $MB$ ($A$, $B$ là các tiếp điểm). Đường thẳng qua $B$ song song với $MA$ cắt đường tròn tại $D$; $MD$ cắt đường tròn tại điểm thứ hai $C$. Gọi $I$ là trung điểm của $CD$, $K$ là giao điểm của $MD$ và $AB$.

a) Chứng minh năm điểm $A, O, I, B, M$ cùng thuộc một đường tròn.

b) Chứng minh $IK$ là tia phân giác của $\widehat{AIB}$ và $AM \cdot BI = AI \cdot BD$.

c) Kẻ dây $DE$ song song với $AB$; $CE$ cắt $AB$ tại $F$. Chứng minh $OF \perp AB$.

![Hai tiếp tuyến MA, MB của đường tròn (O). Qua B kẻ đường song song với MA cắt đường tròn tại D, MD cắt đường tròn tại C, I là trung điểm CD, K là giao điểm của MD và AB. Dây DE song song với AB, CE cắt AB tại F và OF vuông góc với AB.](/assets/img/hinh-vao-10/h1-13.svg)

::hint
Ý b): hai góc $\widehat{AIM}$, $\widehat{BIM}$ cùng chắn hai cung bằng nhau; phần sau dùng $AM \parallel BD$. Ý c): gọi $F'$ là trung điểm của $AB$ và chứng minh $C, F', E$ thẳng hàng, như ý c) của bài trước.

::solution
a) Vì $\widehat{MAO} = \widehat{MBO} = 90^\circ$ (tính chất tiếp tuyến) và $\widehat{MIO} = 90^\circ$ (tam giác $OCD$ cân tại $O$ có $OI$ là trung tuyến), nên $A, B, I$ cùng thuộc đường tròn đường kính $MO$. Vậy năm điểm $A, O, I, B, M$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $IK$ là phân giác $\Leftarrow \widehat{AIM} = \widehat{BIM} \Leftarrow \widehat{ABM} = \widehat{BAM}$; $AM \cdot BI = AI \cdot BD \Leftarrow \dfrac{IA}{IB} = \dfrac{KA}{KB} = \dfrac{AM}{BD}$.

Trong đường tròn đường kính $MO$, $\widehat{AIM} = \widehat{ABM}$ (cùng chắn cung $AM$) và $\widehat{BIM} = \widehat{BAM}$ (cùng chắn cung $BM$). Vì $MA = MB$ nên $\widehat{ABM} = \widehat{BAM}$, do đó $\widehat{AIM} = \widehat{BIM}$: tia $IM$ là tia phân giác của $\widehat{AIB}$. Tia phân giác này cắt đoạn $AB$, mà đường thẳng $IM$ chỉ cắt đường thẳng $AB$ tại $K$, nên $K$ nằm trên tia $IM$. Vậy $IK$ là tia phân giác của $\widehat{AIB}$.

Theo tính chất đường phân giác trong tam giác $AIB$, $\dfrac{KA}{KB} = \dfrac{IA}{IB}$. Vì $AM \parallel BD$ và $K$ là giao điểm của $AB$ với $MD$, nên $\triangle KAM \backsim \triangle KBD$, suy ra $\dfrac{KA}{KB} = \dfrac{AM}{BD}$. Do đó $\dfrac{IA}{IB} = \dfrac{AM}{BD}$, tức $AM \cdot BI = AI \cdot BD$.

c) *Nghĩ ngược:* $OF \perp AB \Leftarrow F$ là trung điểm $F'$ của $AB$ $\Leftarrow C, F', E$ thẳng hàng $\Leftarrow \widehat{MF'C} = \widehat{OF'E}$ với $C$, $E$ khác phía đối với $MO$.

Gọi $F'$ là trung điểm của $AB$. Vì $MO$ là đường trung trực của $AB$ nên $F'$ nằm trên đoạn $MO$ và $MO \perp AB$ tại $F'$. Hai tam giác vuông $MF'A$ và $MAO$ có chung góc $M$, nên $MF' \cdot MO = MA^2$. Theo Bổ đề 2, $MC \cdot MD = MA^2$. Do đó $MF' \cdot MO = MC \cdot MD$.

Từ đẳng thức này, $\dfrac{MF'}{MD} = \dfrac{MC}{MO}$, nên $\triangle MF'C \backsim \triangle MDO$ (c.g.c, chung góc $M$), suy ra $\widehat{MF'C} = \widehat{MDO} = \widehat{CDO} = \widehat{OCD}$ (tam giác $OCD$ cân). Tương tự, $\dfrac{MF'}{MC} = \dfrac{MD}{MO}$ nên $\triangle MF'D \backsim \triangle MCO$, suy ra $\widehat{MF'D} = \widehat{MCO} = 180^\circ - \widehat{OCD}$ (vì $C$ nằm giữa $M$ và $D$). Vì $F'$ nằm giữa $M$ và $O$ nên $\widehat{OF'D} = 180^\circ - \widehat{MF'D} = \widehat{OCD} = \widehat{MF'C}$.

Vì $DE \parallel AB$ và $AB \perp MO$ nên $MO$ là đường trung trực của dây $DE$; do đó $\triangle F'OD = \triangle F'OE$ (c.c.c) và $\widehat{OF'E} = \widehat{OF'D} = \widehat{MF'C}$.

Hai điểm $C$, $D$ nằm cùng phía đối với $MO$ (đường thẳng $MD$ chỉ cắt $MO$ tại $M$), còn $E$ đối xứng với $D$ qua $MO$, nên $C$ và $E$ nằm khác phía đối với $MO$. Suy ra $\widehat{CF'E} = \widehat{CF'O} + \widehat{OF'E} = \widehat{CF'O} + \widehat{MF'C} = 180^\circ$, tức $C, F', E$ thẳng hàng.

Như vậy $F'$ là giao điểm của $CE$ với $AB$, tức $F' \equiv F$. Tam giác $OAB$ cân tại $O$ có $OF$ là trung tuyến nên $OF \perp AB$.
:::

:::exercise
Cho đường tròn $(O)$ và dây $CD$ cố định. Gọi $B$ là điểm chính giữa cung nhỏ $CD$; đường kính $AB$ cắt $CD$ tại $I$. Lấy điểm $H$ bất kì trên cung lớn $CD$; $HB$ cắt $CD$ tại $E$. Đường thẳng $AH$ cắt đường thẳng $CD$ tại $P$.

a) Chứng minh tứ giác $PHIB$ nội tiếp.

b) Chứng minh $AH \cdot AP = AI \cdot AB$.

c) Gọi $K$ là giao điểm của hai đường thẳng $AE$ và $BP$. Kẻ $KM \perp AB$ ($M$ thuộc $AB$), đường thẳng $KM$ cắt đường tròn $(O)$ tại $N$. Chứng minh ba điểm $N, I, H$ thẳng hàng.

![Đường tròn (O) có dây CD, B là điểm chính giữa cung nhỏ CD, đường kính AB cắt CD tại I. H trên cung lớn CD, HB cắt CD tại E, AH cắt đường thẳng CD tại P, AE cắt BP tại K. Đường vuông góc với AB kẻ từ K cắt AB tại M và cắt đường tròn tại N; N, I, H thẳng hàng.](/assets/img/hinh-vao-10/h1-14.svg)

::hint
Ý c): $E$ là trực tâm của tam giác $ABP$, nên $K$ nằm trên $(O)$ và $N$ đối xứng với $K$ qua $AB$. Sau đó chứng minh $\widehat{HIA} = \widehat{KIB}$ nhờ hai đường tròn đường kính $AE$ và $BE$.

::solution
a) Vì $B$ là điểm chính giữa cung nhỏ $CD$ nên $BC = BD$; lại có $OC = OD$, nên $OB$ là đường trung trực của $CD$, tức $AB \perp CD$ tại $I$. Góc $\widehat{AHB}$ chắn nửa đường tròn nên $\widehat{AHB} = 90^\circ$, suy ra $\widehat{PHB} = 90^\circ$. Vì $\widehat{PHB} = \widehat{PIB} = 90^\circ$ nên $H$, $I$ cùng thuộc đường tròn đường kính $PB$. Vậy tứ giác $PHIB$ nội tiếp.

b) Hai tam giác $AHB$ và $AIP$ có $\widehat{AHB} = \widehat{AIP} = 90^\circ$ và chung góc $A$, nên $\triangle AHB \backsim \triangle AIP$ (g.g). Suy ra $\dfrac{AH}{AI} = \dfrac{AB}{AP}$, tức $AH \cdot AP = AI \cdot AB$.

c) *Nghĩ ngược:* $N, I, H$ thẳng hàng $\Leftarrow \widehat{HIA} = \widehat{NIB}$ với $H$, $N$ khác phía đối với $AB$ $\Leftarrow \widehat{HIA} = \widehat{KIB}$ $\Leftarrow \widehat{EIH} = \widehat{EIK}$.

*Điểm $K$ nằm trên $(O)$.* Trong tam giác $ABP$, $BH \perp AP$ và $PI \perp AB$; hai đường cao này cắt nhau tại $E$, nên $E$ là trực tâm. Do đó $AE \perp BP$ tại $K$, tức $\widehat{AKB} = 90^\circ$, nên $K$ thuộc đường tròn đường kính $AB$, chính là $(O)$.

*Điểm $N$ đối xứng với $K$ qua $AB$.* Dây $KN$ vuông góc với đường kính $AB$, nên $AB$ là đường trung trực của $KN$ (tam giác $OKN$ cân tại $O$ có $OM$ là đường cao). Suy ra $IK = IN$, $BK = BN$, nên $\triangle IKB = \triangle INB$ (c.c.c) và $\widehat{KIB} = \widehat{NIB}$.

*Chứng minh $\widehat{HIA} = \widehat{KIB}$.* Vì $\widehat{AHE} = \widehat{AIE} = 90^\circ$ nên $A, H, E, I$ thuộc đường tròn đường kính $AE$, do đó $\widehat{EIH} = \widehat{EAH}$ (cùng chắn cung $EH$). Vì $\widehat{BKE} = \widehat{BIE} = 90^\circ$ nên $B, K, E, I$ thuộc đường tròn đường kính $BE$, do đó $\widehat{EIK} = \widehat{EBK}$ (cùng chắn cung $EK$). Trong tam giác $AKP$ vuông tại $K$, $\widehat{EAH} = \widehat{KAP} = 90^\circ - \widehat{APB}$; trong tam giác $BHP$ vuông tại $H$, $\widehat{EBK} = \widehat{HBP} = 90^\circ - \widehat{APB}$. Vậy $\widehat{EIH} = \widehat{EIK}$, suy ra
$$\widehat{HIA} = 90^\circ - \widehat{EIH} = 90^\circ - \widehat{EIK} = \widehat{KIB}.$$

*Kết luận.* Ta có $\widehat{HIA} = \widehat{NIB}$, hai tia $IA$, $IB$ đối nhau. Điểm $P$ nằm trên tia $AH$ và $K$ nằm trên đoạn $BP$, nên $K$ nằm cùng phía với $H$ đối với $AB$; do đó $N$ nằm khác phía với $H$. Vì thế $\widehat{HIN} = \widehat{HIB} + \widehat{BIN} = \widehat{HIB} + \widehat{HIA} = 180^\circ$. Vậy $N, I, H$ thẳng hàng.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O; R)$. Các tiếp tuyến tại $B$ và $C$ của đường tròn cắt nhau tại $N$; $NO$ cắt $BC$ tại $H$. Qua $A$ kẻ đường thẳng song song với $BC$, cắt đường tròn tại điểm thứ hai $M$.

a) Chứng minh tứ giác $BOCN$ nội tiếp.

b) Đường thẳng $AH$ cắt $(O)$ tại $K$ ($K \ne A$). Chứng minh $HA \cdot HK = HB^2$.

c) Chứng minh ba điểm $N, M, K$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại N, NO cắt BC tại H. Đường thẳng qua A song song với BC cắt đường tròn tại M, AH cắt đường tròn tại K; N, M, K thẳng hàng.](/assets/img/hinh-vao-10/h1-15.svg)

::hint
Ý c): chứng minh $NO$ là tia phân giác của cả $\widehat{ANK}$ và $\widehat{ANM}$. Muốn vậy, dùng $HA \cdot HK = HO \cdot HN$ để có hai cặp tam giác đồng dạng.

::solution
a) Vì $NB$, $NC$ là các tiếp tuyến nên $\widehat{OBN} = \widehat{OCN} = 90^\circ$, do đó $B$, $C$ cùng thuộc đường tròn đường kính $ON$. Vậy tứ giác $BOCN$ nội tiếp.

b) Vì $NB = NC$ và $OB = OC$ nên $ON$ là đường trung trực của $BC$; do đó $H$ là trung điểm của $BC$ và $ON \perp BC$ tại $H$.

Hai tam giác $HAB$ và $HCK$ có $\widehat{AHB} = \widehat{CHK}$ (đối đỉnh) và $\widehat{HAB} = \widehat{KAB} = \widehat{KCB} = \widehat{HCK}$ (cùng chắn cung $KB$), nên $\triangle HAB \backsim \triangle HCK$ (g.g). Suy ra $\dfrac{HA}{HC} = \dfrac{HB}{HK}$, tức $HA \cdot HK = HB \cdot HC = HB^2$.

c) *Nghĩ ngược:* $N, M, K$ thẳng hàng $\Leftarrow$ tia $NM$ trùng tia $NK$ $\Leftarrow \widehat{ONM} = \widehat{ONA} = \widehat{ONK}$, với $M$, $K$ cùng phía đối với $ON$.

Tam giác $OBN$ vuông tại $B$ có đường cao $BH$; hai tam giác vuông $HOB$ và $HBN$ có $\widehat{HBO} = \widehat{HNB}$ (cùng phụ với $\widehat{HBN}$), nên $\triangle HOB \backsim \triangle HBN$, suy ra $HO \cdot HN = HB^2$. Kết hợp với ý b), $HA \cdot HK = HO \cdot HN$.

Điểm $H$ nằm giữa $O$ và $N$ (vì $O$ cùng phía với $A$, còn $N$ khác phía với $A$ đối với $BC$), và $H$ nằm giữa $A$ và $K$. Từ $\dfrac{HA}{HO} = \dfrac{HN}{HK}$ và $\widehat{AHN} = \widehat{OHK}$ (đối đỉnh), ta có $\triangle HAN \backsim \triangle HOK$ (c.g.c), suy ra $\widehat{HNA} = \widehat{HKO}$. Từ $\dfrac{HA}{HN} = \dfrac{HO}{HK}$ và $\widehat{AHO} = \widehat{NHK}$ (đối đỉnh), ta có $\triangle HAO \backsim \triangle HNK$ (c.g.c), suy ra $\widehat{HNK} = \widehat{HAO}$.

Tam giác $OAK$ cân tại $O$ nên $\widehat{HAO} = \widehat{OAK} = \widehat{OKA} = \widehat{HKO}$. Do đó $\widehat{HNA} = \widehat{HNK}$, tức $\widehat{ONA} = \widehat{ONK}$.

Vì $AM \parallel BC$ và $ON \perp BC$ nên $ON \perp AM$; đường thẳng $ON$ đi qua tâm nên là đường trung trực của dây $AM$. Suy ra $NA = NM$ và $\widehat{ONM} = \widehat{ONA}$ (tam giác $NAM$ cân tại $N$ có $NO$ là đường trung trực của đáy). Vậy $\widehat{ONM} = \widehat{ONK}$.

Điểm $A$ và $K$ nằm khác phía đối với $ON$ (vì $H$ nằm giữa $A$ và $K$); $A$ và $M$ cũng nằm khác phía (đối xứng qua $ON$, và $A \ne M$ vì $AB < AC$). Do đó $M$ và $K$ nằm cùng phía đối với $ON$, nên tia $NM$ trùng tia $NK$. Vậy $N, M, K$ thẳng hàng.
:::

Qua mười lăm bài, bạn có thể thấy hầu hết các câu thẳng hàng đều quy về vài lối quen: một đường trung trực, một hình bình hành, hai góc vuông chung đỉnh, hoặc một cặp góc bằng nhau kèm điều kiện về phía. Mỗi khi gặp một đề mới, bạn hãy thử lần lượt từng lối ấy trên nháp, và lối phù hợp thường lộ ra rất sớm.

</div>
