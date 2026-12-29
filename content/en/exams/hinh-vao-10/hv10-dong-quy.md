---
title: "Grade 10 entrance geometry: perpendicular bisectors and circumcentres"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: perpendicular bisectors, circle centres and fixed points."
minutes: 90
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Trong đề thi vào 10, trung điểm của một cạnh thường âm thầm đóng vai trò tâm của một đường tròn đi qua các chân đường vuông góc. Ý cuối khi ấy hỏi "chứng minh $N$ là tâm đường tròn ngoại tiếp tam giác $DEF$", hoặc "chứng minh đường tròn ấy có tâm cố định", hoặc "chứng minh một đường thẳng luôn đi qua một điểm cố định". Chìa khóa chung là đường trung trực: điểm nằm trên đường trung trực của một đoạn thẳng thì cách đều hai đầu đoạn ấy. Hai bổ đề nhỏ dưới đây sẽ giúp bạn tìm ra các đường trung trực cần thiết một cách nhanh chóng.

## Hai bổ đề then chốt

:::theorem Bổ đề 1: trung điểm cách đều hai hình chiếu
Cho đoạn thẳng $BC$ có trung điểm $N$ và một đường thẳng $d$. Gọi $E$, $F$ lần lượt là hình chiếu của $B$, $C$ trên $d$. Khi đó $NE = NF$.

*Chứng minh.* Nếu $E$ trùng $F$ thì không còn gì phải chứng minh. Ngược lại, vì $BE$ và $CF$ cùng vuông góc với $d$ nên $BE \parallel CF$. Gọi $T$ là giao điểm của đường thẳng $EN$ với đường thẳng $CF$. Hai tam giác $NBE$ và $NCT$ có $NB = NC$, $\widehat{BNE} = \widehat{CNT}$ (đối đỉnh) và $\widehat{NBE} = \widehat{NCT}$ (so le trong), nên $\triangle NBE = \triangle NCT$ (g.c.g). Suy ra $NE = NT$, tức $N$ là trung điểm của $ET$. Tam giác $ETF$ vuông tại $F$ có $FN$ là đường trung tuyến ứng với cạnh huyền, nên $NF = \dfrac{ET}{2} = NE$.
:::

Nói cách khác, $N$ nằm trên đường trung trực của $EF$. Bổ đề này đặc biệt hữu ích khi đề bài có "hình chiếu của $B$ và của $C$ trên cùng một đường thẳng".

:::theorem Bổ đề 2: đường thẳng qua tâm và vuông góc với dây là đường trung trực của dây
Cho $P$ là tâm của một đường tròn đi qua hai điểm $D$ và $F$. Nếu đường thẳng $\ell$ đi qua $P$ và vuông góc với $DF$ thì $\ell$ là đường trung trực của $DF$. Do đó mọi điểm $N$ nằm trên $\ell$ đều có $ND = NF$.

*Chứng minh.* Tam giác $PDF$ cân tại $P$ ($PD = PF$). Đường thẳng $\ell$ chứa đường cao kẻ từ $P$ của tam giác cân ấy, nên cũng chứa đường trung tuyến; vậy $\ell$ đi qua trung điểm của $DF$ và vuông góc với $DF$.
:::

Trong các bài dưới đây, đường tròn có tâm đã biết thường là đường tròn đường kính một cạnh của tam giác, xuất hiện nhờ hai góc vuông. Tâm $P$ của nó là trung điểm cạnh ấy, nên đường thẳng $\ell$ thường là một đường trung bình.

## Cách làm

Muốn chứng minh $N$ là tâm đường tròn ngoại tiếp tam giác $DEF$, bạn chỉ cần chỉ ra $N$ nằm trên hai trong ba đường trung trực của tam giác ấy:

- **Tìm cặp hình chiếu trên cùng một đường thẳng.** Nếu $E$, $F$ là hình chiếu của $B$, $C$ trên một đường thẳng và $N$ là trung điểm của $BC$, Bổ đề 1 cho ngay $NE = NF$.
- **Tìm đường tròn có tâm đã biết đi qua hai điểm còn lại.** Hai góc vuông cùng nhìn một cạnh cho bạn đường tròn đường kính cạnh đó, tâm là trung điểm $P$ của cạnh.
- **Chứng minh $PN$ vuông góc với dây.** Góc vuông này thường đến từ hai đường song song: $PN$ là đường trung bình song song với một cạnh, còn dây song song với một đường vuông góc với cạnh ấy (chẳng hạn một góc nội tiếp chắn nửa đường tròn).
- **Với câu hỏi điểm cố định**, bạn đoán điểm ấy trước: khi $B$, $C$ cố định, ứng viên số một là trung điểm của $BC$.

:::tip Nghĩ ngược trước khi viết
Với ý "chứng minh $N$ là tâm đường tròn ngoại tiếp tam giác $DEF$", bạn thử viết ra nháp: "$N$ là tâm $\Leftarrow ND = NF$ và $NE = NF \Leftarrow MN$ là đường trung trực của $DF$, còn $E$, $F$ là hình chiếu của $B$, $C$ $\Leftarrow M$ là tâm đường tròn qua $D$, $F$ và $MN \perp DF$". Mỗi mũi tên ứng với đúng một bổ đề hoặc một cặp đường song song.
:::

## Ví dụ minh họa

:::example
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$. Kẻ đường cao $AD$ của tam giác $ABC$ và đường kính $AK$ của đường tròn $(O)$. Gọi $M$ là trung điểm của $AC$, $F$ là hình chiếu của $C$ trên $AK$.

a) Chứng minh tứ giác $ADFC$ nội tiếp.

b) Chứng minh $BK \parallel DF$.

c) Kẻ $BE$ vuông góc với $AK$ tại $E$; gọi $N$ là trung điểm của $BC$. Chứng minh $MN \perp DF$ và $N$ là tâm đường tròn ngoại tiếp tam giác $DEF$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), đường cao AD, đường kính AK. F và E là hình chiếu của C và B trên AK; M, N là trung điểm của AC, BC. Đường tròn tâm N đi qua D, E, F.](/assets/img/hinh-vao-10/dq-1.svg)

**Lời giải.**

a) Vì $AD \perp BC$ và $CF \perp AK$ nên $\widehat{ADC} = \widehat{AFC} = 90^\circ$. Hai tam giác vuông $ADC$, $AFC$ có chung cạnh huyền $AC$, nên $D$ và $F$ cùng thuộc đường tròn đường kính $AC$. Vậy tứ giác $ADFC$ nội tiếp đường tròn tâm $M$, bán kính $\dfrac{AC}{2}$.

b) *Nghĩ ngược:* $BK \parallel DF \Leftarrow \widehat{CDF} = \widehat{CBK} \Leftarrow$ cả hai cùng bằng $\widehat{CAK}$.

Trong đường tròn đường kính $AC$, $\widehat{CDF} = \widehat{CAF}$ (hai góc nội tiếp cùng chắn cung $CF$). Vì $F$ nằm trên đoạn $AK$ nên $\widehat{CAF} = \widehat{CAK}$. Trong đường tròn $(O)$, $\widehat{CAK} = \widehat{CBK}$ (cùng chắn cung $CK$). Do đó $\widehat{CDF} = \widehat{CBK}$. Hai góc này ở vị trí đồng vị ($D$ thuộc đoạn $BC$, còn $F$ và $K$ nằm cùng phía đối với $BC$), nên $DF \parallel BK$.

c) *Nghĩ ngược:* $N$ là tâm $\Leftarrow ND = NF$ và $NE = NF \Leftarrow MN$ là đường trung trực của $DF \Leftarrow MN \perp DF \Leftarrow MN \parallel AB$ và $DF \perp AB$.

*Chứng minh $MN \perp DF$.* Góc $\widehat{ABK}$ là góc nội tiếp chắn nửa đường tròn nên $AB \perp BK$. Theo ý b), $DF \parallel BK$, nên $DF \perp AB$. Mặt khác $MN$ là đường trung bình của tam giác $ABC$ nên $MN \parallel AB$. Vậy $MN \perp DF$.

*Chứng minh $ND = NF$.* Theo ý a), $M$ là tâm đường tròn đi qua $D$ và $F$. Đường thẳng $MN$ đi qua $M$ và vuông góc với $DF$, nên $MN$ là đường trung trực của $DF$ (Bổ đề 2). Vì $N$ thuộc $MN$ nên $ND = NF$.

*Chứng minh $NE = NF$.* Ta có $BE \perp AK$ và $CF \perp AK$ nên $BE \parallel CF$. Gọi $T$ là giao điểm của $EN$ và $CF$. Hai tam giác $NBE$ và $NCT$ có $NB = NC$, $\widehat{BNE} = \widehat{CNT}$ (đối đỉnh), $\widehat{NBE} = \widehat{NCT}$ (so le trong), nên $\triangle NBE = \triangle NCT$ (g.c.g), suy ra $NE = NT$. Tam giác $EFT$ vuông tại $F$ có $FN$ là đường trung tuyến ứng với cạnh huyền nên $NF = \dfrac{ET}{2} = NE$.

Vậy $ND = NE = NF$, tức $N$ là tâm đường tròn ngoại tiếp tam giác $DEF$.
:::

Ở ví dụ thứ hai, cũng hai bổ đề ấy giúp ta trả lời một câu hỏi về điểm cố định. Bạn để ý cách mình đoán điểm cố định trước rồi mới chứng minh.

:::example
Cho đường tròn tâm $O$ và dây $BC$ cố định không đi qua $O$. Lấy điểm $A$ bất kì trên cung lớn $BC$ sao cho tam giác $ABC$ nhọn và $AB < AC$. Kẻ các đường cao $AE$, $CF$ của tam giác $ABC$ và đường kính $AD$ của đường tròn $(O)$. Gọi $N$ là hình chiếu vuông góc của $C$ trên $AD$.

a) Chứng minh tứ giác $AENC$ nội tiếp.

b) Chứng minh $EN \parallel BD$ và $AB \cdot AC = AE \cdot AD$.

c) Chứng minh khi điểm $A$ di động trên cung lớn $BC$ và thỏa mãn điều kiện của đề bài thì đường thẳng $NF$ luôn đi qua một điểm cố định.

![Dây BC cố định của đường tròn (O), A trên cung lớn. Hai đường cao AE, CF của tam giác ABC, đường kính AD, N là hình chiếu của C trên AD, M là trung điểm của BC. Đường thẳng NF đi qua M.](/assets/img/hinh-vao-10/dq-2.svg)

**Lời giải.**

a) Vì $AE \perp BC$ và $CN \perp AD$ nên $\widehat{AEC} = \widehat{ANC} = 90^\circ$. Hai tam giác vuông $AEC$, $ANC$ có chung cạnh huyền $AC$, nên tứ giác $AENC$ nội tiếp đường tròn đường kính $AC$. Gọi $P$ là trung điểm của $AC$ thì $P$ là tâm đường tròn này; đường tròn ấy cũng đi qua $F$ vì $\widehat{AFC} = 90^\circ$.

b) *Chứng minh $EN \parallel BD$.* Trong đường tròn đường kính $AC$, $\widehat{CEN} = \widehat{CAN}$ (cùng chắn cung $CN$). Trong đường tròn $(O)$, $\widehat{CAD} = \widehat{CBD}$ (cùng chắn cung $CD$). Vì $N$ nằm trên đoạn $AD$ nên $\widehat{CAN} = \widehat{CAD}$. Do đó $\widehat{CEN} = \widehat{CBD}$; hai góc này ở vị trí đồng vị nên $EN \parallel BD$.

*Chứng minh $AB \cdot AC = AE \cdot AD$.* Góc $\widehat{ACD}$ chắn nửa đường tròn nên $\widehat{ACD} = 90^\circ$. Hai tam giác $ABE$ và $ADC$ có $\widehat{AEB} = \widehat{ACD} = 90^\circ$ và $\widehat{ABE} = \widehat{ADC}$ (cùng chắn cung $AC$), nên $\triangle ABE \backsim \triangle ADC$ (g.g). Suy ra $\dfrac{AB}{AD} = \dfrac{AE}{AC}$, tức $AB \cdot AC = AE \cdot AD$.

c) *Dự đoán.* Vì $B$, $C$ cố định nên trung điểm $M$ của $BC$ cố định. Ta chứng minh đường thẳng $NF$ luôn đi qua $M$.

*Nghĩ ngược:* $F, M, N$ thẳng hàng $\Leftarrow \widehat{EMN} = \widehat{CMF}$ (hai góc đối đỉnh) $\Leftarrow$ hai tam giác cân $MEN$, $MCF$ có góc ở đáy bằng nhau $\Leftarrow ME = MN$, $MF = MC$ và $EN \parallel CF$.

*Tam giác $MCF$ cân tại $M$.* Tam giác $BFC$ vuông tại $F$ có $FM$ là đường trung tuyến ứng với cạnh huyền, nên $MF = MC$.

*Tam giác $MEN$ cân tại $M$.* Góc $\widehat{ABD}$ chắn nửa đường tròn nên $BD \perp AB$; theo ý b), $EN \parallel BD$, do đó $EN \perp AB$. Đoạn $PM$ là đường trung bình của tam giác $ABC$ nên $PM \parallel AB$, suy ra $PM \perp EN$. Theo ý a), $P$ là tâm đường tròn đi qua $E$ và $N$, nên $PM$ là đường trung trực của $EN$ (Bổ đề 2). Vậy $ME = MN$.

*Ba điểm $F, M, N$ thẳng hàng.* Vì $CF \perp AB$ và $EN \perp AB$ nên $EN \parallel CF$. Vì $AB < AC$ nên $EB^2 = AB^2 - AE^2 < AC^2 - AE^2 = EC^2$, tức $EB < EC$; do đó $E$ nằm giữa $B$ và $M$, và $M$ nằm giữa $E$ và $C$. Hai góc $\widehat{MEN}$ và $\widehat{MCF}$ ở vị trí so le trong nên bằng nhau. Hai tam giác cân $MEN$ và $MCF$ có góc ở đáy bằng nhau, nên góc ở đỉnh cũng bằng nhau: $\widehat{EMN} = \widehat{CMF}$. Hai tia $ME$, $MC$ đối nhau, còn $N$ và $F$ nằm khác phía đối với $BC$, nên hai tia $MN$ và $MF$ đối nhau. Vậy $F, M, N$ thẳng hàng.

Như vậy đường thẳng $NF$ luôn đi qua trung điểm $M$ của dây $BC$, là một điểm cố định.
:::

:::warning Chỗ dễ trượt
Muốn kết luận đường thẳng $\ell$ là đường trung trực của $DF$, bạn cần **cả hai** điều: $\ell$ vuông góc với $DF$ và $\ell$ đi qua một điểm cách đều $D$, $F$ (chẳng hạn tâm của đường tròn đi qua $D$, $F$). Chỉ có $MN \perp DF$ thôi thì chưa đủ, vì có vô số đường thẳng vuông góc với $DF$.
:::

## Bài luyện tập

Bốn bài dưới đây xếp từ quen đến khó dần. Bài 1 ôn lại cách chứng minh trung điểm bằng hình bình hành, bài 2 và bài 3 dùng đúng khuôn của Ví dụ 1, còn bài 4 là một bài tổng hợp về tỉ số.

:::exercise
Cho tam giác $ABC$ có ba góc nhọn nội tiếp đường tròn tâm $O$. Các đường cao $AD$, $BE$, $CF$ của tam giác $ABC$ cắt nhau tại $H$.

a) Chứng minh bốn điểm $A, B, D, E$ cùng thuộc một đường tròn.

b) Đường thẳng $AO$ cắt đường tròn tâm $O$ tại điểm $K$ khác $A$. Gọi $I$ là giao điểm của hai đường thẳng $HK$ và $BC$. Chứng minh $I$ là trung điểm của đoạn thẳng $BC$.

c) Tính $\dfrac{AH}{AD} + \dfrac{BH}{BE} + \dfrac{CH}{CF}$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. Đường kính AK, đoạn HK cắt BC tại I.](/assets/img/hinh-vao-10/dq-3.svg)

::hint
Ý b): chứng minh $BHCK$ là hình bình hành. Ý c): viết $\dfrac{HD}{AD}$ thành tỉ số diện tích của hai tam giác $HBC$ và $ABC$.

::solution
a) Vì $AD \perp BC$ và $BE \perp AC$ nên $\widehat{ADB} = \widehat{AEB} = 90^\circ$. Hai tam giác vuông $ADB$, $AEB$ có chung cạnh huyền $AB$, nên $A, B, D, E$ cùng thuộc đường tròn đường kính $AB$.

b) *Nghĩ ngược:* $I$ là trung điểm của $BC \Leftarrow BHCK$ là hình bình hành $\Leftarrow BH \parallel CK$ và $CH \parallel BK$.

Góc $\widehat{ACK}$ chắn nửa đường tròn nên $KC \perp AC$; mà $BH \perp AC$, nên $BH \parallel CK$. Tương tự, $\widehat{ABK} = 90^\circ$ nên $KB \perp AB$; mà $CH \perp AB$, nên $CH \parallel BK$. Tứ giác $BHCK$ có các cặp cạnh đối song song nên là hình bình hành. Hai đường chéo $HK$ và $BC$ cắt nhau tại trung điểm của mỗi đường, nên $I$ là trung điểm của $BC$.

c) Hai tam giác $HBC$ và $ABC$ có chung đáy $BC$, đường cao tương ứng là $HD$ và $AD$, nên $\dfrac{HD}{AD} = \dfrac{S_{HBC}}{S_{ABC}}$. Tương tự, $\dfrac{HE}{BE} = \dfrac{S_{HCA}}{S_{ABC}}$ và $\dfrac{HF}{CF} = \dfrac{S_{HAB}}{S_{ABC}}$. Tam giác $ABC$ nhọn nên $H$ nằm trong tam giác, do đó $S_{HBC} + S_{HCA} + S_{HAB} = S_{ABC}$ và
$$\dfrac{HD}{AD} + \dfrac{HE}{BE} + \dfrac{HF}{CF} = 1.$$
Vì $H$ nằm giữa $A$ và $D$ nên $\dfrac{AH}{AD} = 1 - \dfrac{HD}{AD}$; tương tự cho hai tỉ số còn lại. Vậy
$$\dfrac{AH}{AD} + \dfrac{BH}{BE} + \dfrac{CH}{CF} = 3 - 1 = 2.$$
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$ đường kính $AD$. Vẽ đường cao $AH$ của tam giác. Gọi $E$, $F$ lần lượt là hình chiếu của $B$ và $C$ trên đường kính $AD$.

a) Chứng minh tứ giác $AEHB$ nội tiếp.

b) Gọi $P$, $Q$ lần lượt là trung điểm của $AB$, $BC$. Chứng minh $PQ$ vuông góc với $HE$.

c) Chứng minh $Q$ là tâm đường tròn ngoại tiếp tam giác $HEF$.

![Tam giác nhọn ABC nội tiếp đường tròn (O) đường kính AD, đường cao AH. E, F là hình chiếu của B, C trên AD; P, Q là trung điểm của AB, BC. Đường tròn tâm Q đi qua H, E, F.](/assets/img/hinh-vao-10/dq-4.svg)

::hint
Làm như Ví dụ 1 với vai trò của $B$ và $C$ đổi cho nhau: chứng minh $HE \parallel CD$, rồi dùng $CD \perp AC$ và $PQ \parallel AC$.

::solution
a) Vì $AH \perp BC$ và $BE \perp AD$ nên $\widehat{AHB} = \widehat{AEB} = 90^\circ$. Hai tam giác vuông $AHB$, $AEB$ có chung cạnh huyền $AB$, nên tứ giác $AEHB$ nội tiếp đường tròn đường kính $AB$, có tâm là trung điểm $P$ của $AB$.

b) *Nghĩ ngược:* $PQ \perp HE \Leftarrow PQ \parallel AC$ và $HE \perp AC \Leftarrow HE \parallel CD \Leftarrow \widehat{BHE} = \widehat{BCD}$.

Trong đường tròn đường kính $AB$, $\widehat{BHE} = \widehat{BAE}$ (cùng chắn cung $BE$). Vì $E$ nằm trên đoạn $AD$ nên $\widehat{BAE} = \widehat{BAD}$. Trong đường tròn $(O)$, $\widehat{BAD} = \widehat{BCD}$ (cùng chắn cung $BD$). Do đó $\widehat{BHE} = \widehat{BCD}$. Hai góc này ở vị trí đồng vị ($H$ thuộc đoạn $BC$, còn $E$ và $D$ nằm cùng phía đối với $BC$), nên $HE \parallel CD$.

Góc $\widehat{ACD}$ chắn nửa đường tròn nên $CD \perp AC$, suy ra $HE \perp AC$. Đoạn $PQ$ là đường trung bình của tam giác $ABC$ nên $PQ \parallel AC$. Vậy $PQ \perp HE$.

c) *Nghĩ ngược:* $Q$ là tâm $\Leftarrow QH = QE$ và $QE = QF \Leftarrow PQ$ là đường trung trực của $HE$, còn $E$, $F$ là hình chiếu của $B$, $C$ trên $AD$.

Theo ý a), $P$ là tâm đường tròn đi qua $H$ và $E$; theo ý b), $PQ \perp HE$. Do đó $PQ$ là đường trung trực của $HE$ (Bổ đề 2), suy ra $QH = QE$.

Vì $BE \perp AD$ và $CF \perp AD$ nên $BE \parallel CF$. Gọi $T$ là giao điểm của $EQ$ và $CF$. Hai tam giác $QBE$ và $QCT$ có $QB = QC$, $\widehat{BQE} = \widehat{CQT}$ (đối đỉnh), $\widehat{QBE} = \widehat{QCT}$ (so le trong), nên $\triangle QBE = \triangle QCT$ (g.c.g), suy ra $QE = QT$. Tam giác $EFT$ vuông tại $F$ có $FQ$ là đường trung tuyến ứng với cạnh huyền nên $QF = QE$.

Vậy $QH = QE = QF$, tức $Q$ là tâm đường tròn ngoại tiếp tam giác $HEF$.
:::

:::exercise
Cho đường tròn tâm $O$ và dây $BC$ cố định không đi qua $O$. Trên cung lớn $BC$ lấy điểm $A$ sao cho tam giác $ABC$ nhọn và $AB < AC$. Kẻ đường kính $AK$; gọi $E$ là hình chiếu của $C$ trên $AK$ và $M$ là trung điểm của $BC$.

a) Chứng minh bốn điểm $C, E, M, O$ cùng thuộc một đường tròn.

b) Kẻ $AD \perp BC$ tại $D$. Chứng minh $AD \cdot AK = AB \cdot AC$ và tam giác $MDE$ cân.

c) Gọi $F$ là hình chiếu của $B$ trên $AK$. Chứng minh khi $A$ di chuyển trên cung lớn $BC$ (vẫn thỏa mãn điều kiện của đề bài) thì tâm đường tròn ngoại tiếp tam giác $DEF$ là một điểm cố định.

![Dây BC cố định của đường tròn (O), A trên cung lớn, đường kính AK. E, F là hình chiếu của C, B trên AK; AD vuông góc với BC tại D; M là trung điểm của BC. Đường tròn tâm M đi qua D, E, F.](/assets/img/hinh-vao-10/dq-5.svg)

::hint
Ý b): gọi $P$ là trung điểm của $AC$; chứng minh $PM$ là đường trung trực của $DE$ như ở Ví dụ 1. Ý c): tâm cần tìm là $M$.

::solution
a) Tam giác $OBC$ cân tại $O$ có $OM$ là đường trung tuyến nên $OM \perp BC$, tức $\widehat{OMC} = 90^\circ$. Vì $CE \perp AK$ và $O$ nằm trên $AK$ nên $\widehat{OEC} = 90^\circ$. Hai tam giác vuông $OMC$, $OEC$ có chung cạnh huyền $OC$, nên $C, E, M, O$ cùng thuộc đường tròn đường kính $OC$.

b) *Chứng minh $AD \cdot AK = AB \cdot AC$.* Góc $\widehat{ACK}$ chắn nửa đường tròn nên $\widehat{ACK} = 90^\circ$. Hai tam giác $ABD$ và $AKC$ có $\widehat{ADB} = \widehat{ACK} = 90^\circ$ và $\widehat{ABD} = \widehat{AKC}$ (cùng chắn cung $AC$), nên $\triangle ABD \backsim \triangle AKC$ (g.g). Suy ra $\dfrac{AB}{AK} = \dfrac{AD}{AC}$, tức $AD \cdot AK = AB \cdot AC$.

*Chứng minh tam giác $MDE$ cân.* *Nghĩ ngược:* $MD = ME \Leftarrow PM$ là đường trung trực của $DE \Leftarrow PM \perp DE \Leftarrow DE \parallel BK$.

Gọi $P$ là trung điểm của $AC$. Vì $\widehat{ADC} = \widehat{AEC} = 90^\circ$ nên $D$, $E$ thuộc đường tròn đường kính $AC$, tâm $P$. Trong đường tròn này, $\widehat{CDE} = \widehat{CAE}$ (cùng chắn cung $CE$). Vì $E$ nằm trên đoạn $AK$ nên $\widehat{CAE} = \widehat{CAK}$, và trong đường tròn $(O)$, $\widehat{CAK} = \widehat{CBK}$ (cùng chắn cung $CK$). Do đó $\widehat{CDE} = \widehat{CBK}$; hai góc này ở vị trí đồng vị ($D$ thuộc đoạn $BC$, còn $E$ và $K$ nằm cùng phía đối với $BC$), nên $DE \parallel BK$.

Góc $\widehat{ABK}$ chắn nửa đường tròn nên $BK \perp AB$, suy ra $DE \perp AB$. Đoạn $PM$ là đường trung bình của tam giác $ABC$ nên $PM \parallel AB$, do đó $PM \perp DE$. Vì $P$ là tâm đường tròn đi qua $D$ và $E$, nên $PM$ là đường trung trực của $DE$ (Bổ đề 2). Vậy $MD = ME$, tam giác $MDE$ cân tại $M$.

c) Ta có $BF \perp AK$ và $CE \perp AK$ nên $BF \parallel CE$. Gọi $T$ là giao điểm của $FM$ và $CE$. Hai tam giác $MBF$ và $MCT$ có $MB = MC$, $\widehat{BMF} = \widehat{CMT}$ (đối đỉnh), $\widehat{MBF} = \widehat{MCT}$ (so le trong), nên $\triangle MBF = \triangle MCT$ (g.c.g), suy ra $MF = MT$. Tam giác $FET$ vuông tại $E$ có $EM$ là đường trung tuyến ứng với cạnh huyền nên $ME = MF$.

Kết hợp với ý b), $MD = ME = MF$. Vậy tâm đường tròn ngoại tiếp tam giác $DEF$ là trung điểm $M$ của $BC$. Vì dây $BC$ cố định nên $M$ là một điểm cố định.
:::

:::exercise
Cho đường tròn $(O)$ và điểm $A$ nằm ngoài $(O)$. Kẻ tiếp tuyến $AB$ với $(O)$ ($B$ là tiếp điểm) và đường kính $BC$. Trên đoạn thẳng $CO$ lấy điểm $I$ ($I$ khác $C$ và $O$). Đường thẳng $AI$ cắt $(O)$ tại $D$ và $E$ ($D$ nằm giữa $A$ và $E$). Gọi $H$ là trung điểm của $DE$.

a) Chứng minh bốn điểm $A, B, O, H$ cùng nằm trên một đường tròn.

b) Chứng minh $\dfrac{AB}{AE} = \dfrac{BD}{BE}$.

c) Đường thẳng $d$ đi qua $E$ và song song với $AO$ cắt $BC$ tại $K$. Chứng minh $HK \parallel DC$.

![Tiếp tuyến AB của đường tròn (O), đường kính BC, điểm I trên đoạn CO. Đường thẳng AI cắt đường tròn tại D và E, H là trung điểm của DE. Đường thẳng qua E song song với AO cắt BC tại K.](/assets/img/hinh-vao-10/dq-6.svg)

::hint
Ý b): chứng minh $AB^2 = AD \cdot AE$ bằng định lí Pythagore như Hệ thức 3 ở trang hai tiếp tuyến. Ý c): dùng định lí Thalès đảo trong tam giác $IDC$, tức chứng minh $\dfrac{IH}{ID} = \dfrac{IK}{IC}$; ba cặp tam giác đồng dạng và một lần dùng hệ quả của định lí Thalès sẽ cho bạn đủ các tích cần thiết.

::solution
a) Vì $I$ khác $O$ nên đường thẳng $DE$ không đi qua $O$. Tam giác $ODE$ cân tại $O$ có $OH$ là đường trung tuyến nên $OH \perp DE$, tức $\widehat{AHO} = 90^\circ$. Vì $AB$ là tiếp tuyến nên $\widehat{ABO} = 90^\circ$. Hai tam giác vuông $AHO$, $ABO$ có chung cạnh huyền $AO$, nên $A, B, O, H$ cùng nằm trên đường tròn đường kính $AO$.

b) *Nghĩ ngược:* $\dfrac{AB}{AE} = \dfrac{BD}{BE} \Leftarrow \triangle ABD \backsim \triangle AEB \Leftarrow AB^2 = AD \cdot AE$.

Vì $H$ là trung điểm của $DE$ và $D$ nằm giữa $A$, $E$ nên $AD = AH - HD$ và $AE = AH + HD$. Áp dụng định lí Pythagore cho các tam giác vuông $AHO$, $DHO$, $ABO$ (gọi $R$ là bán kính):
$$AD \cdot AE = AH^2 - HD^2 = (AO^2 - OH^2) - (R^2 - OH^2) = AO^2 - R^2 = AB^2.$$
Suy ra $\dfrac{AB}{AD} = \dfrac{AE}{AB}$. Hai tam giác $ABD$ và $AEB$ có tỉ số ấy và chung góc $A$, nên $\triangle ABD \backsim \triangle AEB$ (c.g.c). Do đó $\dfrac{BD}{EB} = \dfrac{AB}{AE}$.

c) *Nghĩ ngược:* $HK \parallel DC \Leftarrow \dfrac{IH}{ID} = \dfrac{IK}{IC} \Leftarrow$ ba đẳng thức $IH \cdot IA = IO \cdot IB$, $ID \cdot IE = IB \cdot IC$ và $\dfrac{IK}{IO} = \dfrac{IE}{IA}$.

*Đẳng thức thứ nhất.* Điểm $H$ nằm trên đoạn $AI$ và điểm $O$ nằm trên đoạn $IB$. Hai tam giác $IHO$ và $IBA$ có $\widehat{IHO} = \widehat{IBA} = 90^\circ$ và chung góc $I$, nên $\triangle IHO \backsim \triangle IBA$ (g.g). Suy ra $\dfrac{IH}{IB} = \dfrac{IO}{IA}$, tức $IH \cdot IA = IO \cdot IB$. $\quad (1)$

*Đẳng thức thứ hai.* Hai tam giác $IDB$ và $ICE$ có $\widehat{IDB} = \widehat{ICE}$ (hai góc nội tiếp cùng chắn cung $BE$) và $\widehat{DIB} = \widehat{CIE}$ (đối đỉnh), nên $\triangle IDB \backsim \triangle ICE$ (g.g). Suy ra $\dfrac{ID}{IC} = \dfrac{IB}{IE}$, tức $ID \cdot IE = IB \cdot IC$. $\quad (2)$

*Đẳng thức thứ ba.* Hai điểm $A$, $E$ nằm trên một đường thẳng qua $I$; hai điểm $O$, $K$ nằm trên đường thẳng $BC$ cũng qua $I$; và $EK \parallel AO$. Theo hệ quả của định lí Thalès, $\dfrac{IK}{IO} = \dfrac{IE}{IA}$. $\quad (3)$

*Kết luận.* Từ $(3)$ và $(1)$:
$$\dfrac{IK}{IC} = \dfrac{IO \cdot IE}{IA \cdot IC} = \dfrac{IH \cdot IE}{IB \cdot IC}.$$
Theo $(2)$, $IB \cdot IC = ID \cdot IE$, nên $\dfrac{IK}{IC} = \dfrac{IH \cdot IE}{ID \cdot IE} = \dfrac{IH}{ID}$.

Trong tam giác $IDC$, điểm $H$ nằm trên cạnh $ID$ và điểm $K$ nằm trên cạnh $IC$ thỏa mãn $\dfrac{IH}{ID} = \dfrac{IK}{IC}$. Theo định lí Thalès đảo, $HK \parallel DC$.
:::

Sáu bài trên cho thấy trung điểm của một cạnh hay ẩn mình làm tâm đường tròn qua các chân đường vuông góc. Lần tới gặp các hình chiếu lên cùng một đường thẳng, bạn hãy đánh dấu ngay trung điểm và tìm hai đường trung trực đi qua nó: rất có thể đó là lối vào của ý cuối.

</div>
