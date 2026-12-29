---
title: "Grade 10 entrance geometry: collinear points (part 2)"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: more problems on proving three points are collinear."
minutes: 180
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Trang này là phần tiếp theo của chuyên đề chứng minh ba điểm thẳng hàng. Các cách chứng minh thẳng hàng đã được tóm tắt kĩ ở [phần 1](lesson:hv10-thang-hang-1), nên ở đây mình chỉ nhắc lại những kĩ thuật xuất hiện nhiều nhất trong các bài dưới đây. Phần lớn các bài là tam giác nhọn với các đường cao, và một bổ đề nhỏ về trung điểm của $EF$ sẽ giúp bạn giải liền một mạch ba bài cuối trang.

## Kĩ thuật then chốt và một bổ đề dùng nhiều lần

Trong phần này, ba điểm thẳng hàng hầu như luôn được chứng minh theo một trong bốn cách sau:

- **Hai tia trùng nhau.** Muốn có $M, K, D$ thẳng hàng, bạn chỉ ra hai tia $MK$ và $MD$ cùng tạo với một tia $Mx$ hai góc bằng nhau, đồng thời $K$ và $D$ nằm cùng phía đối với đường thẳng $Mx$.
- **Cùng vuông góc với một đường thẳng.** Nếu $AI \perp d$ và $AN \perp d$ thì $A, I, N$ thẳng hàng, vì qua $A$ chỉ có một đường thẳng vuông góc với $d$. Đường vuông góc ấy thường đến từ trực tâm của một tam giác hoặc từ góc nội tiếp chắn nửa đường tròn.
- **Cùng nằm trên một đường đã biết.** Ba điểm cùng cách đều hai đầu mút $E$, $F$ thì cùng nằm trên đường trung trực của $EF$.
- **Gọi tên giao điểm rồi chứng minh nó trùng với điểm cần xét.** Bạn lấy giao điểm của hai đường rồi chứng minh nó có đúng tính chất của điểm thứ ba, chẳng hạn là trung điểm hay chân đường vuông góc. Khi ấy hai điểm trùng nhau và ba điểm thẳng hàng.

Ba bài 9, 10 và 11 cùng dựa trên một hình: tam giác nhọn có hai đường cao, và một dây cung đi qua chân của một đường cao. Kết quả chung của chúng là bổ đề dưới đây.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H. Tia AH cắt đường tròn tại K, KE cắt đường tròn tại M, BM cắt EF tại N là trung điểm của EF.](/assets/img/hinh-vao-10/h2-0.svg)

:::theorem Bổ đề trung điểm của EF
Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O)$, hai đường cao $BE$, $CF$ cắt nhau tại $H$. Tia $AH$ cắt đường tròn tại $K$, đường thẳng $KE$ cắt đường tròn tại điểm thứ hai $M$, và $BM$ cắt $EF$ tại $N$. Khi đó $N$ là trung điểm của $EF$.

*Chứng minh.* Vì $H$ là trực tâm nên $AK \perp BC$. Hai góc $\widehat{BFC}$, $\widehat{BEC}$ vuông nên $B, C, E, F$ cùng thuộc đường tròn đường kính $BC$; hai góc $\widehat{AEH}$, $\widehat{AFH}$ vuông nên $A, E, H, F$ cùng thuộc đường tròn đường kính $AH$.

(i) Ta có $\widehat{BME} = \widehat{BMK} = \widehat{BAK} = 90^\circ - \widehat{ABC}$ và $\widehat{BEN} = \widehat{BEF} = \widehat{BCF} = 90^\circ - \widehat{ABC}$. Hai tam giác $BEN$ và $BME$ có thêm góc $B$ chung nên $\triangle BEN \backsim \triangle BME$ (g.g), suy ra $EN = \dfrac{ME \cdot BN}{BE}$.

(ii) Ta có $\widehat{FBN} = \widehat{ABM} = \widehat{AKM} = \widehat{HKE}$ (cùng chắn cung $AM$). Lại có $\widehat{AFE} = \widehat{AHE}$ (cùng chắn cung $AE$ của đường tròn đường kính $AH$), nên $\widehat{BFN} = 180^\circ - \widehat{AFE} = 180^\circ - \widehat{AHE} = \widehat{KHE}$. Do đó $\triangle BFN \backsim \triangle KHE$ (g.g), suy ra $FN = \dfrac{HE \cdot BN}{KE}$.

(iii) Hai tam giác vuông $AEH$ và $BEC$ có $\widehat{HAE} = \widehat{CBE}$ (cùng bằng $90^\circ - \widehat{ACB}$) nên đồng dạng, suy ra $HE \cdot BE = AE \cdot CE$. Hai tam giác $EAK$ và $EMC$ có $\widehat{AEK} = \widehat{MEC}$ (đối đỉnh) và $\widehat{EKA} = \widehat{ECM}$ (cùng chắn cung $AM$) nên đồng dạng, suy ra $ME \cdot KE = AE \cdot CE$. Vậy $ME \cdot KE = HE \cdot BE$, tức $\dfrac{ME}{BE} = \dfrac{HE}{KE}$.

Từ (i), (ii), (iii) ta được $EN = FN$, nên $N$ là trung điểm của $EF$.
:::

Đổi vai trò của $B$ và $C$, ta có kết quả tương tự: nếu $KF$ cắt đường tròn tại điểm thứ hai $M'$ thì $CM'$ cũng đi qua trung điểm của $EF$. Bổ đề không dùng góc tạo bởi tia tiếp tuyến và dây cung, nên bạn có thể chép nguyên chứng minh vào bài thi.

## Cách tìm hướng chứng minh thẳng hàng

- **Nhìn kết luận để chọn cách.** Nếu đề hỏi ba điểm thẳng hàng mà một điểm là trực tâm, chân đường cao hay đầu mút đường kính, bạn hãy nghĩ tới cách "cùng vuông góc". Nếu ba điểm cùng gắn với một đoạn có hai đầu cách đều, hãy nghĩ tới đường trung trực.
- **Tận dụng các ý trước.** Ý b) thường cho sẵn một cặp góc bằng nhau hay một tỉ số. Ý c) gần như luôn dùng lại kết quả ấy, nên bạn đừng bỏ qua ý b) dù không làm được trọn vẹn.
- **Đặt tên điểm phụ.** Khi đề cho một giao điểm khó nắm bắt (chẳng hạn $T$ là giao của $KI$ với $BC$), bạn hãy dựng điểm $T'$ có tính chất cần chứng minh, rồi chứng minh $T'$ nằm trên $KI$.

:::tip Nghĩ ngược trước khi viết
Với ý thẳng hàng, bạn hãy viết ra nháp một chuỗi như: "$I, A, N$ thẳng hàng $\Leftarrow AI \perp MH$ và $AN \perp MH$ $\Leftarrow \widehat{AIA'} = 90^\circ$ và $\triangle APN \backsim \triangle HCM$". Mỗi mắt xích là một điều nhỏ hơn và quen hơn, cho tới khi chạm vào giả thiết hoặc một ý đã chứng minh.
:::

## Ví dụ minh họa

:::example
Cho đường tròn $(O; R)$ có đường kính $AB$ cố định. Dây $CD$ vuông góc với $AB$ tại $H$, với $H$ nằm giữa $A$ và $O$. Lấy điểm $F$ thuộc cung nhỏ $AC$; $BF$ cắt $CD$ tại $I$, $AF$ cắt tia $DC$ tại $K$.

a) Chứng minh bốn điểm $A, H, I, F$ cùng nằm trên một đường tròn.

b) Chứng minh $HA \cdot HB = HI \cdot HK$.

c) Đường tròn ngoại tiếp tam giác $KIF$ cắt đường thẳng $AI$ tại $E$ (khác $I$). Chứng minh ba điểm $B, E, K$ thẳng hàng.

![Đường tròn (O) đường kính AB, dây CD vuông góc với AB tại H. F trên cung nhỏ AC, BF cắt CD tại I, AF cắt tia DC tại K. Đường tròn đường kính KI đi qua F và cắt AI kéo dài tại E nằm trên BK.](/assets/img/hinh-vao-10/h2-1.svg)

**Lời giải.**

a) Góc $\widehat{AFB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{AFB} = 90^\circ$; vì $I$ nằm trên đoạn $BF$ nên $\widehat{AFI} = 90^\circ$. Ngoài ra $\widehat{AHI} = 90^\circ$ vì $CD \perp AB$ tại $H$. Hai tam giác vuông $AFI$ và $AHI$ có chung cạnh huyền $AI$, nên $F$ và $H$ cùng thuộc đường tròn đường kính $AI$. Vậy bốn điểm $A, H, I, F$ cùng nằm trên đường tròn đường kính $AI$.

b) *Nghĩ ngược:* $HA \cdot HB = HI \cdot HK \Leftarrow \dfrac{HA}{HI} = \dfrac{HK}{HB} \Leftarrow \triangle HAK \backsim \triangle HIB$.

Tam giác $AFB$ vuông tại $F$ nên $\widehat{FAB} = 90^\circ - \widehat{FBA}$. Tam giác $HIB$ vuông tại $H$ nên $\widehat{HIB} = 90^\circ - \widehat{HBI} = 90^\circ - \widehat{FBA}$. Do đó $\widehat{HAK} = \widehat{HIB}$. Hai tam giác $HAK$ và $HIB$ cùng vuông tại $H$ và có thêm một cặp góc nhọn bằng nhau, nên $\triangle HAK \backsim \triangle HIB$ (g.g). Suy ra $\dfrac{HA}{HI} = \dfrac{HK}{HB}$, tức $HA \cdot HB = HI \cdot HK$.

c) *Nghĩ ngược:* $B, E, K$ thẳng hàng $\Leftarrow E$ là chân đường cao kẻ từ $A$ của tam giác $ABK$ $\Leftarrow I$ là trực tâm của tam giác $ABK$ và $\widehat{KEI} = 90^\circ$.

Xét tam giác $ABK$. Vì $K$ nằm trên đường thẳng $CD$ nên $KH \perp AB$. Vì $F$ nằm trên $AK$ và $\widehat{AFB} = 90^\circ$ nên $BF \perp AK$. Hai đường cao $KH$ và $BF$ cắt nhau tại $I$, nên $I$ là trực tâm của tam giác $ABK$. Do đó $AI \perp BK$. Gọi $E'$ là giao điểm của hai đường thẳng $AI$ và $BK$, ta có $\widehat{KE'I} = 90^\circ$.

Vì $F$ nằm giữa $A$ và $K$ nên $\widehat{KFI} = 180^\circ - \widehat{AFI} = 90^\circ$. Như vậy đường tròn ngoại tiếp tam giác $KIF$ chính là đường tròn đường kính $KI$, và $E'$ nhìn $KI$ dưới góc vuông nên cũng nằm trên đường tròn này. Điểm $E'$ khác $I$: nếu $I$ thuộc $BK$ thì $I$ là giao điểm của $BK$ với đường thẳng $HK$, tức $I$ trùng $K$, điều này không xảy ra. Đường thẳng $AI$ cắt đường tròn đường kính $KI$ tại không quá hai điểm, một điểm là $I$, nên $E'$ trùng $E$. Vậy $E$ nằm trên $BK$, tức ba điểm $B, E, K$ thẳng hàng.
:::

Ở ví dụ thứ hai, đường thẳng không đến từ trực tâm nữa mà từ hai góc $45^\circ$ bằng nhau. Bạn hãy để ý cách lời giải chỉ ra hai điểm nằm cùng phía trước khi kết luận hai tia trùng nhau.

:::example
Cho đường tròn $(O)$ có hai đường kính $AB$ và $CD$ vuông góc với nhau. Lấy điểm $M$ trên cung nhỏ $AC$ ($M$ khác $A$ và $C$); $BM$ cắt $AC$ tại $H$. Gọi $K$ là hình chiếu của $H$ trên $AB$.

a) Chứng minh bốn điểm $C, B, K, H$ cùng thuộc một đường tròn.

b) Gọi $I$ là giao điểm của $MB$ và $OC$. Chứng minh $\widehat{ACM} = \widehat{ACK}$ và $MA \cdot MC = MK \cdot MI$.

c) Chứng minh $H$ là tâm đường tròn nội tiếp tam giác $MKC$ và ba điểm $D, M, K$ thẳng hàng.

![Đường tròn (O) với hai đường kính AB, CD vuông góc. M trên cung nhỏ AC, BM cắt AC tại H và cắt OC tại I, K là hình chiếu của H trên AB. Ba điểm D, M, K thẳng hàng.](/assets/img/hinh-vao-10/h2-2.svg)

**Lời giải.**

Trước hết, $\widehat{ACB} = 90^\circ$ (góc nội tiếp chắn nửa đường tròn) và $CA = CB$ (vì $C$ nằm trên đường trung trực $CD$ của $AB$). Vậy tam giác $ACB$ vuông cân tại $C$, nên $\widehat{CAB} = \widehat{CBA} = 45^\circ$. Tương tự, tam giác $ADB$ vuông cân tại $D$, nên $\widehat{DAB} = 45^\circ$.

a) Vì $H$ nằm trên $AC$ nên $\widehat{HCB} = \widehat{ACB} = 90^\circ$; lại có $\widehat{HKB} = 90^\circ$. Hai tam giác vuông $HCB$ và $HKB$ có chung cạnh huyền $HB$, nên $C$ và $K$ cùng thuộc đường tròn đường kính $HB$. Vậy bốn điểm $C, B, K, H$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $\widehat{ACM} = \widehat{ACK} \Leftarrow$ cả hai góc cùng bằng $\widehat{ABM}$.

Góc $\widehat{ACM}$ và góc $\widehat{ABM}$ là hai góc nội tiếp cùng chắn cung $AM$, nên $\widehat{ACM} = \widehat{ABM}$. Trong đường tròn đường kính $HB$ ở ý a), hai góc $\widehat{HCK}$ và $\widehat{HBK}$ cùng chắn cung $HK$, nên $\widehat{ACK} = \widehat{HCK} = \widehat{HBK} = \widehat{ABM}$. Vậy $\widehat{ACM} = \widehat{ACK}$.

*Nghĩ ngược:* $MA \cdot MC = MK \cdot MI \Leftarrow \dfrac{MA}{MK} = \dfrac{MI}{MC} \Leftarrow \triangle MAI \backsim \triangle MKC \Leftarrow \widehat{AMI} = \widehat{KMC} = 90^\circ$ và $\widehat{MIA} = \widehat{MCK}$.

*Hai góc vuông.* Góc $\widehat{AMB}$ chắn nửa đường tròn nên $\widehat{AMI} = \widehat{AMB} = 90^\circ$. Vì $\widehat{AMH} = \widehat{AKH} = 90^\circ$ nên $A, M, H, K$ cùng thuộc đường tròn đường kính $AH$; do đó $\widehat{KMH} = \widehat{KAH} = \widehat{BAC} = 45^\circ$ (cùng chắn cung $KH$). Mặt khác $\widehat{HMC} = \widehat{BMC} = \widehat{BAC} = 45^\circ$ (cùng chắn cung $BC$). Đường thẳng $BM$ cắt đoạn $AC$ tại $H$, nên $A$ và $C$ nằm khác phía đối với $BM$; đoạn $AK$ không chứa $B$ nên $K$ nằm cùng phía với $A$. Vì thế $K$ và $C$ nằm khác phía đối với $BM$, và $\widehat{KMC} = \widehat{KMH} + \widehat{HMC} = 90^\circ$.

*Hai góc bằng nhau.* Điểm $I$ nằm trên $CD$, là đường trung trực của $AB$, nên $IA = IB$ và $\widehat{IAB} = \widehat{IBA} = \widehat{ABM}$. Góc $\widehat{MIA}$ là góc ngoài tại $I$ của tam giác $IAB$, nên $\widehat{MIA} = \widehat{IAB} + \widehat{IBA} = 2\widehat{ABM}$. Hai điểm $M$ và $K$ nằm khác phía đối với $AC$, nên $\widehat{MCK} = \widehat{MCA} + \widehat{ACK} = 2\widehat{ACM} = 2\widehat{ABM}$. Do đó $\widehat{MIA} = \widehat{MCK}$.

Hai tam giác $MAI$ và $MKC$ có $\widehat{AMI} = \widehat{KMC} = 90^\circ$ và $\widehat{MIA} = \widehat{MCK}$, nên $\triangle MAI \backsim \triangle MKC$ (g.g). Suy ra $\dfrac{MA}{MK} = \dfrac{MI}{MC}$, tức $MA \cdot MC = MK \cdot MI$.

c) *Nghĩ ngược:* $D, M, K$ thẳng hàng $\Leftarrow \widehat{BMD} = \widehat{BMK} = 45^\circ$ và $D$, $K$ nằm cùng phía đối với $BM$.

Theo ý b), $\widehat{KMH} = \widehat{HMC} = 45^\circ$ nên $MH$ là tia phân giác của góc $\widehat{KMC}$; $\widehat{ACM} = \widehat{ACK}$ nên $CH$ là tia phân giác của góc $\widehat{MCK}$. Hai đường phân giác này cắt nhau tại $H$, nên $H$ là tâm đường tròn nội tiếp tam giác $MKC$.

Góc $\widehat{BMD}$ và góc $\widehat{BAD}$ cùng chắn cung $BD$, nên $\widehat{BMD} = \widehat{BAD} = 45^\circ$. Ta cũng có $\widehat{BMK} = \widehat{HMK} = 45^\circ$. Hai điểm $A$ và $D$ cùng thuộc cung $BM$ không chứa $C$, nên chúng nằm cùng phía đối với đường thẳng $BM$; theo ý b), $K$ cũng nằm cùng phía với $A$. Như vậy hai tia $MD$ và $MK$ cùng tạo với tia $MB$ một góc $45^\circ$ và nằm cùng một nửa mặt phẳng bờ $BM$, nên hai tia ấy trùng nhau. Vậy ba điểm $D, M, K$ thẳng hàng.
:::

:::warning Chỗ dễ trượt
Hai tia cùng tạo với tia $MB$ một góc $45^\circ$ chỉ trùng nhau khi chúng nằm cùng một nửa mặt phẳng bờ $MB$. Nếu bỏ qua điều kiện ấy, hai tia có thể đối xứng nhau qua $MB$ và ba điểm không hề thẳng hàng. Vì thế bạn luôn ghi một câu ngắn giải thích vì sao hai điểm nằm cùng phía, chẳng hạn chúng cùng thuộc một cung hoặc cùng nằm trên một đoạn không cắt bờ.
:::

## Bài luyện tập

Mười một bài dưới đây xếp từ quen đến khó dần. Ba bài đầu dùng chung một hình gốc, nên bạn có thể làm liền một lượt để thấy cùng một hình có thể hỏi theo ba cách khác nhau.

:::exercise
Cho đường tròn $(O; R)$ có hai đường kính $AB$ và $CD$ vuông góc với nhau tại $O$. Gọi $I$ là trung điểm của $OB$. Tia $CI$ cắt đường tròn $(O)$ tại $E$; $AE$ cắt $CD$ tại $H$.

a) Chứng minh bốn điểm $O, I, E, D$ cùng thuộc một đường tròn.

b) Gọi $K$ là hình chiếu của $O$ trên $BD$. Chứng minh $OA \cdot BI = OH \cdot AI$.

c) Chứng minh ba điểm $A, K, E$ thẳng hàng.

![Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H. K là hình chiếu của O trên BD, ba điểm A, K, E thẳng hàng.](/assets/img/hinh-vao-10/h2-3.svg)

::hint
Ý b): $EI$ là tia phân giác của góc $\widehat{AEB}$, và $\triangle AOH \backsim \triangle AEB$. Ý c): $K$ là trung điểm của $BD$ nên $KI$ là đường trung bình của tam giác $BOD$; hãy so sánh hai tam giác vuông $AOH$ và $AIK$.

::solution
a) Góc $\widehat{CED}$ chắn nửa đường tròn nên $\widehat{CED} = 90^\circ$, suy ra $\widehat{IED} = 90^\circ$. Vì $AB \perp CD$ nên $\widehat{IOD} = 90^\circ$. Hai tam giác vuông $IED$ và $IOD$ có chung cạnh huyền $ID$, nên $O, I, E, D$ cùng thuộc đường tròn đường kính $ID$.

b) *Nghĩ ngược:* $OA \cdot BI = OH \cdot AI \Leftarrow \dfrac{OH}{OA} = \dfrac{BI}{AI} \Leftarrow$ cả hai tỉ số cùng bằng $\dfrac{EB}{EA}$.

Điểm $C$ nằm trên đường trung trực $CD$ của $AB$ nên $CA = CB$; lại có $\widehat{ACB} = 90^\circ$. Vậy tam giác $ACB$ vuông cân tại $C$ và $\widehat{CAB} = \widehat{CBA} = 45^\circ$. Suy ra $\widehat{AEC} = \widehat{ABC} = 45^\circ$ (cùng chắn cung $AC$) và $\widehat{CEB} = \widehat{CAB} = 45^\circ$ (cùng chắn cung $CB$). Do đó $EI$ là tia phân giác của góc $\widehat{AEB}$, và theo tính chất đường phân giác trong tam giác $AEB$: $\dfrac{BI}{AI} = \dfrac{EB}{EA}$. $\quad (1)$

Góc $\widehat{AEB}$ chắn nửa đường tròn nên $\widehat{AEB} = 90^\circ$. Hai tam giác $AOH$ và $AEB$ có $\widehat{AOH} = \widehat{AEB} = 90^\circ$ và chung góc $A$, nên $\triangle AOH \backsim \triangle AEB$ (g.g). Suy ra $\dfrac{OH}{EB} = \dfrac{OA}{EA}$, tức $\dfrac{OH}{OA} = \dfrac{EB}{EA}$. $\quad (2)$

Từ $(1)$ và $(2)$ ta có $\dfrac{OH}{OA} = \dfrac{BI}{AI}$, tức $OA \cdot BI = OH \cdot AI$.

c) *Nghĩ ngược:* $A, K, E$ thẳng hàng $\Leftarrow A, H, K$ thẳng hàng $\Leftarrow \widehat{BAH} = \widehat{BAK} \Leftarrow \triangle AOH \backsim \triangle AIK \Leftarrow \dfrac{OH}{OA} = \dfrac{IK}{IA}$.

Tam giác $OBD$ cân tại $O$ có $OK$ là đường cao nên $K$ là trung điểm của $BD$. Vì $I$ là trung điểm của $OB$ nên $KI$ là đường trung bình của tam giác $BOD$: $KI \parallel OD$ và $KI = \dfrac{OD}{2} = \dfrac{R}{2}$. Mà $OD \perp AB$, nên $KI \perp AB$ tại $I$.

Ta có $BI = \dfrac{R}{2}$ và $AI = AO + OI = \dfrac{3R}{2}$, nên theo ý b), $\dfrac{OH}{OA} = \dfrac{BI}{AI} = \dfrac{1}{3}$. Mặt khác $IK = \dfrac{R}{2}$, nên $\dfrac{IK}{IA} = \dfrac{1}{3}$. Hai tam giác $AOH$ và $AIK$ vuông tại $O$ và $I$ có $\dfrac{OH}{OA} = \dfrac{IK}{IA}$, nên $\triangle AOH \backsim \triangle AIK$ (c.g.c). Suy ra $\widehat{OAH} = \widehat{IAK}$, tức $\widehat{BAH} = \widehat{BAK}$.

Hai điểm $H$ (trên đoạn $OD$) và $K$ (trên đoạn $BD$) nằm cùng phía với $D$ đối với $AB$, nên hai tia $AH$ và $AK$ trùng nhau. Vậy $A, H, K$ thẳng hàng; mà $E$ nằm trên đường thẳng $AH$, nên ba điểm $A, K, E$ thẳng hàng.
:::

:::exercise
Cho đường tròn $(O; R)$ có hai đường kính $AB$ và $CD$ vuông góc với nhau tại $O$. Gọi $I$ là trung điểm của $OB$. Tia $CI$ cắt đường tròn $(O)$ tại $E$; $AE$ cắt $CD$ tại $H$.

a) Chứng minh bốn điểm $O, I, E, D$ cùng thuộc một đường tròn.

b) Chứng minh $AH \cdot AE = 2R^2$ và $OA = 3OH$.

c) Gọi $K$ là hình chiếu của $O$ trên $BD$, $Q$ là giao điểm của $AD$ và $BE$. Chứng minh ba điểm $Q, K, I$ thẳng hàng.

![Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H. K là hình chiếu của O trên BD, AD cắt BE tại Q, ba điểm Q, K, I thẳng hàng.](/assets/img/hinh-vao-10/h2-4.svg)

::hint
Ý b): dùng $\triangle AOH \backsim \triangle AEB$ và tia phân giác $EI$ của góc $\widehat{AEB}$. Ý c): trước hết chứng minh $AE$ đi qua $K$, rồi nhận ra $K$ là trực tâm của tam giác $QAB$.

::solution
a) Vì $\widehat{IED} = \widehat{CED} = 90^\circ$ (góc nội tiếp chắn nửa đường tròn) và $\widehat{IOD} = 90^\circ$, hai tam giác vuông $IED$ và $IOD$ có chung cạnh huyền $ID$. Vậy $O, I, E, D$ cùng thuộc đường tròn đường kính $ID$.

b) *Nghĩ ngược:* $AH \cdot AE = 2R^2 = AO \cdot AB \Leftarrow \dfrac{AH}{AB} = \dfrac{AO}{AE} \Leftarrow \triangle AOH \backsim \triangle AEB$.

Góc $\widehat{AEB}$ chắn nửa đường tròn nên $\widehat{AEB} = 90^\circ$. Hai tam giác $AOH$ và $AEB$ có $\widehat{AOH} = \widehat{AEB} = 90^\circ$ và chung góc $A$, nên $\triangle AOH \backsim \triangle AEB$ (g.g). Suy ra $\dfrac{AH}{AB} = \dfrac{AO}{AE}$, tức $AH \cdot AE = AO \cdot AB = R \cdot 2R = 2R^2$.

Cũng từ cặp tam giác đồng dạng ấy, $\dfrac{OH}{EB} = \dfrac{OA}{EA}$, tức $\dfrac{OH}{OA} = \dfrac{EB}{EA}$. Tam giác $ACB$ vuông cân tại $C$ (vì $\widehat{ACB} = 90^\circ$ và $CA = CB$), nên $\widehat{AEC} = \widehat{ABC} = 45^\circ$ và $\widehat{CEB} = \widehat{CAB} = 45^\circ$. Do đó $EI$ là tia phân giác của góc $\widehat{AEB}$, và theo tính chất đường phân giác, $\dfrac{EB}{EA} = \dfrac{IB}{IA}$. Vì $IB = \dfrac{R}{2}$ và $IA = \dfrac{3R}{2}$ nên $\dfrac{EB}{EA} = \dfrac{1}{3}$. Vậy $\dfrac{OH}{OA} = \dfrac{1}{3}$, tức $OA = 3OH$.

c) *Nghĩ ngược:* $Q, K, I$ thẳng hàng $\Leftarrow QK \perp AB$ và $KI \perp AB$ $\Leftarrow K$ là trực tâm của tam giác $QAB$ $\Leftarrow K$ là giao điểm của $AE$ và $BD$.

*Bước 1: $KI \perp AB$ và $AE$ đi qua $K$.* Tam giác $OBD$ cân tại $O$ có $OK$ là đường cao, nên $K$ là trung điểm của $BD$. Khi đó $KI$ là đường trung bình của tam giác $BOD$, nên $KI \parallel OD$ và $KI = \dfrac{R}{2}$; mà $OD \perp AB$ nên $KI \perp AB$. Hai tam giác $AOH$ và $AIK$ vuông tại $O$ và $I$ có $\dfrac{OH}{OA} = \dfrac{1}{3}$ (ý b) và $\dfrac{IK}{IA} = \dfrac{R}{2} : \dfrac{3R}{2} = \dfrac{1}{3}$, nên $\triangle AOH \backsim \triangle AIK$ (c.g.c). Suy ra $\widehat{BAH} = \widehat{BAK}$. Hai điểm $H$, $K$ nằm cùng phía đối với $AB$, nên tia $AK$ trùng tia $AH$. Vậy $K$ nằm trên đường thẳng $AE$.

*Bước 2: $K$ là trực tâm của tam giác $QAB$.* Các góc $\widehat{ADB}$ và $\widehat{AEB}$ chắn nửa đường tròn nên $BD \perp AQ$ và $AE \perp BQ$. Như vậy $BD$ và $AE$ là hai đường cao của tam giác $QAB$, và chúng cắt nhau tại $K$. Do đó $K$ là trực tâm, nên $QK \perp AB$.

Hai đường thẳng $QK$ và $KI$ cùng đi qua $K$ và cùng vuông góc với $AB$, nên chúng trùng nhau. Vậy ba điểm $Q, K, I$ thẳng hàng.
:::

:::exercise
Cho đường tròn $(O; R)$ có hai đường kính $AB$ và $CD$ vuông góc với nhau. Gọi $I$ là trung điểm của $OB$. Tia $CI$ cắt đường tròn $(O; R)$ tại $E$. Đường thẳng $AE$ cắt $CD$ tại $H$ và cắt $BD$ tại $K$.

a) Chứng minh bốn điểm $O, E, I, D$ cùng thuộc một đường tròn.

b) Chứng minh $AH \cdot AE = 2R^2$ và tính tỉ số $\dfrac{OH}{OA}$.

c) Gọi $M$ là trung điểm của $AC$. Chứng minh ba điểm $K, O, M$ thẳng hàng.

![Đường tròn (O) với hai đường kính AB, CD vuông góc. I là trung điểm OB, tia CI cắt đường tròn tại E, AE cắt CD tại H và cắt BD tại K. M là trung điểm AC, ba điểm K, O, M thẳng hàng.](/assets/img/hinh-vao-10/h2-5.svg)

::hint
Ý c): chứng minh $K$ là trung điểm của $BD$ (gọi $K'$ là trung điểm của $BD$ rồi chứng minh $K'$ nằm trên $AE$). Khi đó $OK \perp BD$, $OM \perp AC$ và $AC \parallel BD$.

::solution
a) Vì $\widehat{IED} = \widehat{CED} = 90^\circ$ và $\widehat{IOD} = 90^\circ$, hai tam giác vuông $IED$ và $IOD$ có chung cạnh huyền $ID$. Vậy $O, E, I, D$ cùng thuộc đường tròn đường kính $ID$.

b) Góc $\widehat{AEB}$ chắn nửa đường tròn nên vuông. Hai tam giác $AOH$ và $AEB$ có $\widehat{AOH} = \widehat{AEB} = 90^\circ$ và chung góc $A$, nên $\triangle AOH \backsim \triangle AEB$ (g.g). Suy ra $\dfrac{AH}{AB} = \dfrac{AO}{AE}$, tức $AH \cdot AE = AO \cdot AB = 2R^2$, và $\dfrac{OH}{OA} = \dfrac{EB}{EA}$.

Tam giác $ACB$ vuông cân tại $C$, nên $\widehat{AEC} = \widehat{ABC} = 45^\circ$ và $\widehat{CEB} = \widehat{CAB} = 45^\circ$. Vậy $EI$ là tia phân giác của góc $\widehat{AEB}$, suy ra $\dfrac{EB}{EA} = \dfrac{IB}{IA} = \dfrac{R}{2} : \dfrac{3R}{2} = \dfrac{1}{3}$. Do đó $\dfrac{OH}{OA} = \dfrac{1}{3}$.

c) *Nghĩ ngược:* $K, O, M$ thẳng hàng $\Leftarrow OK \perp AC$ và $OM \perp AC$ $\Leftarrow OK \perp BD$ và $AC \parallel BD$ $\Leftarrow K$ là trung điểm của $BD$.

Gọi $K'$ là trung điểm của $BD$. Đoạn $K'I$ là đường trung bình của tam giác $BOD$, nên $K'I \parallel OD$ và $K'I = \dfrac{R}{2}$; vì $OD \perp AB$ nên $K'I \perp AB$. Hai tam giác $AOH$ và $AIK'$ vuông tại $O$ và $I$ có $\dfrac{OH}{OA} = \dfrac{1}{3}$ và $\dfrac{IK'}{IA} = \dfrac{R}{2} : \dfrac{3R}{2} = \dfrac{1}{3}$, nên $\triangle AOH \backsim \triangle AIK'$ (c.g.c). Suy ra $\widehat{BAH} = \widehat{BAK'}$, mà $H$, $K'$ nằm cùng phía đối với $AB$, nên $K'$ nằm trên đường thẳng $AH$. Như vậy $K'$ vừa thuộc $AE$ vừa thuộc $BD$, tức $K'$ trùng $K$. Vậy $K$ là trung điểm của $BD$.

Tam giác $OBD$ cân tại $O$ có $OK$ là đường trung tuyến nên $OK \perp BD$. Tương tự, tam giác $OAC$ cân tại $O$ có $OM$ là đường trung tuyến nên $OM \perp AC$. Tứ giác $ACBD$ có hai đường chéo $AB$, $CD$ cắt nhau tại trung điểm $O$ của mỗi đường, nên là hình bình hành; do đó $AC \parallel BD$, và $OK \perp AC$. Qua $O$ chỉ có một đường thẳng vuông góc với $AC$, nên $OK$ và $OM$ trùng nhau. Vậy ba điểm $K, O, M$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$. Hai đường cao $BE$ và $CF$ của tam giác $ABC$ cắt nhau tại $H$. Gọi $K$ là trung điểm của $BC$.

a) Chứng minh $\triangle AEF \backsim \triangle ABC$.

b) Chứng minh đường thẳng $OA$ vuông góc với đường thẳng $EF$.

c) Đường phân giác của góc $\widehat{FHB}$ cắt $AB$ và $AC$ lần lượt tại $M$ và $N$. Gọi $I$ là trung điểm của $MN$, $J$ là trung điểm của $AH$. Chứng minh tứ giác $AFHI$ nội tiếp và ba điểm $I, J, K$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, K là trung điểm BC. Phân giác của góc FHB cắt AB, AC tại M, N; I là trung điểm MN, J là trung điểm AH. Ba điểm I, J, K thẳng hàng.](/assets/img/hinh-vao-10/h2-6.svg)

::hint
Ý b): kẻ đường kính $AA'$ để có $\widehat{OAC} = 90^\circ - \widehat{ABC}$. Ý c): tam giác $AMN$ cân tại $A$, nên $AI \perp MN$. Ba điểm $I, J, K$ cùng cách đều $E$ và $F$.

::solution
a) Hai tam giác vuông $ABE$ (vuông tại $E$) và $ACF$ (vuông tại $F$) có chung góc $A$, nên $\triangle ABE \backsim \triangle ACF$ (g.g). Suy ra $\dfrac{AE}{AF} = \dfrac{AB}{AC}$, tức $\dfrac{AE}{AB} = \dfrac{AF}{AC}$. Hai tam giác $AEF$ và $ABC$ có tỉ số ấy và chung góc $A$, nên $\triangle AEF \backsim \triangle ABC$ (c.g.c).

b) *Nghĩ ngược:* $OA \perp EF \Leftarrow \widehat{OAE} + \widehat{AEF} = 90^\circ \Leftarrow \widehat{OAC} = 90^\circ - \widehat{ABC}$ và $\widehat{AEF} = \widehat{ABC}$.

Kẻ đường kính $AA'$ của đường tròn $(O)$. Góc $\widehat{ACA'}$ chắn nửa đường tròn nên vuông, và $\widehat{AA'C} = \widehat{ABC}$ (cùng chắn cung $AC$). Trong tam giác vuông $ACA'$, ta có $\widehat{OAC} = 90^\circ - \widehat{AA'C} = 90^\circ - \widehat{ABC}$. Theo ý a), $\widehat{AEF} = \widehat{ABC}$. Gọi $X$ là giao điểm của $OA$ và $EF$; trong tam giác $AXE$, $\widehat{XAE} + \widehat{AEX} = 90^\circ$, nên $\widehat{AXE} = 90^\circ$. Vậy $OA \perp EF$.

c) *Nghĩ ngược:* $AFHI$ nội tiếp $\Leftarrow \widehat{AIH} = 90^\circ \Leftarrow$ tam giác $AMN$ cân tại $A$ $\Leftarrow \widehat{AMN} = \widehat{ANM}$.

Vì $HM$ là tia phân giác nên $\widehat{FHM} = \widehat{MHB}$; lại có $\widehat{EHN} = \widehat{MHB}$ (đối đỉnh), nên $\widehat{FHM} = \widehat{EHN}$. Tam giác $HFM$ vuông tại $F$ cho $\widehat{FMH} = 90^\circ - \widehat{FHM}$, tam giác $HEN$ vuông tại $E$ cho $\widehat{ENH} = 90^\circ - \widehat{EHN}$. Do đó $\widehat{AMN} = \widehat{ANM}$, và tam giác $AMN$ cân tại $A$. Đường trung tuyến $AI$ cũng là đường cao và đường phân giác, nên $AI \perp MN$ và $\widehat{FAI} = \widehat{EAI}$.

Ba góc $\widehat{AIH}$, $\widehat{AFH}$, $\widehat{AEH}$ đều vuông, nên $I, F, E$ cùng thuộc đường tròn đường kính $AH$, có tâm $J$. Vậy tứ giác $AFHI$ nội tiếp.

*Nghĩ ngược:* $I, J, K$ thẳng hàng $\Leftarrow$ cả ba điểm nằm trên đường trung trực của $EF$ $\Leftarrow IE = IF$, $JE = JF$, $KE = KF$.

Ta có $JE = JF = \dfrac{AH}{2}$ (bán kính đường tròn đường kính $AH$). Hai tam giác $BEC$, $BFC$ vuông tại $E$, $F$ có chung cạnh huyền $BC$, nên $KE = KF = \dfrac{BC}{2}$. Trong đường tròn đường kính $AH$, ta có $\widehat{IFE} = \widehat{IAE}$ (cùng chắn cung $IE$) và $\widehat{IEF} = \widehat{IAF}$ (cùng chắn cung $IF$). Mà $\widehat{IAE} = \widehat{IAF}$, nên $\widehat{IFE} = \widehat{IEF}$ và tam giác $IEF$ cân tại $I$, tức $IE = IF$. Ba điểm $I, J, K$ cùng cách đều $E$ và $F$, nên cùng nằm trên đường trung trực của $EF$. Vậy $I, J, K$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn, $AB < AC$, nội tiếp đường tròn $(O)$. Các đường cao $AD$, $BE$ cắt nhau tại $H$.

a) Chứng minh tứ giác $ABDE$ nội tiếp đường tròn.

b) Kẻ $OM$ vuông góc với $BC$ tại $M$. Đường thẳng $OM$ cắt các đường thẳng $AB$, $AC$ theo thứ tự tại $P$, $Q$. Gọi $N$ là trung điểm của $PQ$. Chứng minh $\widehat{APQ} = \widehat{BED}$ và $\dfrac{AP}{CH} = \dfrac{PN}{CM}$.

c) Gọi $I$ là giao điểm của tia $MH$ với đường tròn $(O)$. Chứng minh ba điểm $I, A, N$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD, BE cắt nhau tại H. Đường thẳng OM vuông góc với BC tại M, cắt đường thẳng AB tại P và cắt AC tại Q; N là trung điểm PQ. Tia MH cắt đường tròn tại I, ba điểm I, A, N thẳng hàng.](/assets/img/hinh-vao-10/h2-7.svg)

::hint
Ý b): chứng minh $\triangle APQ \backsim \triangle HCB$. Ý c): từ ý b) có $\triangle APN \backsim \triangle HCM$, suy ra $AN \perp MH$; kẻ đường kính $AA'$ thì $H, M, A'$ thẳng hàng, nên $AI \perp MH$.

::solution
a) Vì $\widehat{ADB} = \widehat{AEB} = 90^\circ$, hai tam giác vuông $ADB$ và $AEB$ có chung cạnh huyền $AB$. Vậy $D$, $E$ cùng thuộc đường tròn đường kính $AB$, tức tứ giác $ABDE$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{APQ} = \widehat{BED} \Leftarrow$ cả hai góc cùng bằng $90^\circ - \widehat{ABC}$.

Trong đường tròn đường kính $AB$, $\widehat{BED} = \widehat{BAD}$ (cùng chắn cung $BD$); tam giác $ABD$ vuông tại $D$ nên $\widehat{BAD} = 90^\circ - \widehat{ABC}$. Tam giác $OBC$ cân tại $O$ nên $M$ là trung điểm của $BC$. Trên hình, $A$ nằm giữa $B$ và $P$, còn $Q$ nằm giữa $P$ và $M$; tam giác $BMP$ vuông tại $M$ cho $\widehat{APQ} = \widehat{BPM} = 90^\circ - \widehat{ABC}$. Vậy $\widehat{APQ} = \widehat{BED}$.

*Nghĩ ngược:* $\dfrac{AP}{CH} = \dfrac{PN}{CM} \Leftarrow \dfrac{AP}{CH} = \dfrac{PQ}{CB} \Leftarrow \triangle APQ \backsim \triangle HCB$.

Vì $H$ là trực tâm nên $CH \perp AB$, do đó $\widehat{HCB} = 90^\circ - \widehat{ABC} = \widehat{APQ}$. Ta có $\widehat{AQP} = \widehat{CQM}$ (đối đỉnh) $= 90^\circ - \widehat{ACB}$ (tam giác $QMC$ vuông tại $M$), còn $\widehat{HBC} = 90^\circ - \widehat{ACB}$ (tam giác $EBC$ vuông tại $E$). Như vậy $\triangle APQ \backsim \triangle HCB$ (g.g), suy ra $\dfrac{AP}{CH} = \dfrac{PQ}{CB} = \dfrac{2PN}{2CM} = \dfrac{PN}{CM}$.

c) *Nghĩ ngược:* $I, A, N$ thẳng hàng $\Leftarrow AN \perp MH$ và $AI \perp MH$.

*Chứng minh $AN \perp MH$.* Hai tam giác $APN$ và $HCM$ có $\widehat{APN} = \widehat{HCM}$ và $\dfrac{AP}{PN} = \dfrac{CH}{CM}$ (ý b), nên $\triangle APN \backsim \triangle HCM$ (c.g.c). Suy ra $\widehat{ANP} = \widehat{HMC}$. Gọi $X$ là giao điểm của hai đường thẳng $AN$ và $MH$ (trên hình, $A$ nằm giữa $N$ và $X$). Vì $N$ nằm giữa $P$ và $M$ nên $\widehat{XNM} = 180^\circ - \widehat{ANP} = 180^\circ - \widehat{HMC} = \widehat{HMB}$. Tia $MH$ nằm trong góc vuông $\widehat{BMN}$, nên $\widehat{XMN} = 90^\circ - \widehat{HMB}$. Trong tam giác $XNM$, $\widehat{XNM} + \widehat{XMN} = 90^\circ$, nên $\widehat{NXM} = 90^\circ$. Vậy $AN \perp MH$.

*Chứng minh $AI \perp MH$.* Kẻ đường kính $AA'$. Các góc $\widehat{ABA'}$, $\widehat{ACA'}$ chắn nửa đường tròn nên $A'B \perp AB$ và $A'C \perp AC$. Mà $CH \perp AB$ và $BH \perp AC$, nên $CH \parallel A'B$ và $BH \parallel A'C$. Tứ giác $BHCA'$ là hình bình hành, nên trung điểm $M$ của đường chéo $BC$ cũng là trung điểm của đường chéo $HA'$. Như vậy đường thẳng $MH$ đi qua $A'$, và $I$ là giao điểm thứ hai của đường thẳng $A'H$ với đường tròn. Góc $\widehat{AIA'}$ chắn nửa đường tròn nên $AI \perp IA'$, tức $AI \perp MH$.

Hai đường thẳng $AN$ và $AI$ cùng đi qua $A$ và cùng vuông góc với $MH$, nên chúng trùng nhau. Vậy ba điểm $I, A, N$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn tâm $O$. Các đường cao $BE$, $CF$ của tam giác $ABC$ cắt nhau tại $H$. Các đường thẳng $BE$, $CF$ lần lượt cắt $(O)$ tại $M$ và $N$ ($M$ khác $B$, $N$ khác $C$). Gọi $D$ là điểm chính giữa cung nhỏ $BC$; $DM$ cắt $AC$ tại $K$ và $DN$ cắt $AB$ tại $Q$.

a) Chứng minh tứ giác $BFEC$ nội tiếp.

b) Chứng minh $HE = EM$ và $FB \cdot CK = BQ \cdot CE$.

c) Gọi $I$ là giao điểm của $AD$ và $BE$. Chứng minh ba điểm $K, H, Q$ thẳng hàng và $IK \parallel BC$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H và cắt đường tròn tại M, N. D là điểm chính giữa cung nhỏ BC, DM cắt AC tại K, DN cắt AB tại Q, AD cắt BE tại I.](/assets/img/hinh-vao-10/h2-8.svg)

::hint
Ý b): tam giác $CHM$ cân tại $C$; $MK$, $NQ$ là các tia phân giác, và $\triangle NFB \backsim \triangle MEC$. Ý c): $AC$ là đường trung trực của $HM$ nên $KH = KM$; tính tổng $\widehat{KHE} + \widehat{EHF} + \widehat{FHQ}$.

::solution
a) Vì $\widehat{BFC} = \widehat{BEC} = 90^\circ$, hai điểm $F$, $E$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BFEC$ nội tiếp.

b) *Nghĩ ngược:* $HE = EM \Leftarrow$ tam giác $CHM$ cân tại $C$ có đường cao $CE$ $\Leftarrow \widehat{CHM} = \widehat{CMH}$.

Ta có $\widehat{CMH} = \widehat{CMB} = \widehat{CAB}$ (cùng chắn cung $CB$). Tam giác $AFC$ vuông tại $F$ nên $\widehat{ACF} = 90^\circ - \widehat{BAC}$; tam giác $HEC$ vuông tại $E$ nên $\widehat{CHE} = 90^\circ - \widehat{HCE} = \widehat{BAC}$. Vì $E$ nằm giữa $H$ và $M$ nên $\widehat{CHM} = \widehat{CHE} = \widehat{CMH}$. Tam giác $CHM$ cân tại $C$ có $CE \perp HM$, nên $CE$ cũng là đường trung tuyến. Vậy $HE = EM$.

*Nghĩ ngược:* $FB \cdot CK = BQ \cdot CE \Leftarrow \dfrac{BF}{BQ} = \dfrac{CE}{CK} \Leftarrow \dfrac{NF}{NB} = \dfrac{ME}{MC}$ và tính chất đường phân giác.

Vì $D$ là điểm chính giữa cung nhỏ $BC$ nên $\widehat{BMD} = \widehat{DMC}$ (chắn hai cung bằng nhau), tức $MK$ là tia phân giác của góc $\widehat{EMC}$. Theo tính chất đường phân giác trong tam giác $EMC$, $\dfrac{KE}{KC} = \dfrac{ME}{MC}$, suy ra $\dfrac{CE}{CK} = \dfrac{KE + KC}{KC} = \dfrac{ME + MC}{MC}$. Tương tự, $NQ$ là tia phân giác của góc $\widehat{FNB}$, nên $\dfrac{QF}{QB} = \dfrac{NF}{NB}$ và $\dfrac{BF}{BQ} = \dfrac{NF + NB}{NB}$.

Hai tam giác $NFB$ và $MEC$ vuông tại $F$ và $E$, có $\widehat{FNB} = \widehat{CNB} = \widehat{CAB} = \widehat{BMC} = \widehat{EMC}$. Do đó $\triangle NFB \backsim \triangle MEC$ (g.g), suy ra $\dfrac{NF}{NB} = \dfrac{ME}{MC}$. Từ đó $\dfrac{BF}{BQ} = \dfrac{CE}{CK}$, tức $FB \cdot CK = BQ \cdot CE$.

c) *Nghĩ ngược:* $K, H, Q$ thẳng hàng $\Leftarrow \widehat{KHE} + \widehat{EHF} + \widehat{FHQ} = 180^\circ \Leftarrow \widehat{KHE} = \widehat{FHQ} = \dfrac{\widehat{BAC}}{2}$ và $\widehat{EHF} = 180^\circ - \widehat{BAC}$.

Theo ý b), $AC \perp HM$ tại trung điểm $E$ của $HM$, nên $AC$ là đường trung trực của $HM$ và $KH = KM$. Tam giác $KHM$ cân tại $K$, nên $\widehat{KHE} = \widehat{KME} = \dfrac{\widehat{EMC}}{2} = \dfrac{\widehat{BAC}}{2}$.

Làm tương tự với đỉnh $B$: $\widehat{BNH} = \widehat{BNC} = \widehat{BAC}$ và $\widehat{BHN} = \widehat{BHF} = \widehat{CHE} = \widehat{BAC}$ (đối đỉnh), nên tam giác $BHN$ cân tại $B$. Đường cao $BF$ cũng là trung tuyến, nên $AB$ là đường trung trực của $HN$ và $QH = QN$. Suy ra $\widehat{FHQ} = \widehat{FNQ} = \dfrac{\widehat{FNB}}{2} = \dfrac{\widehat{BAC}}{2}$.

Ngoài ra $\widehat{EHF} = \widehat{BHC}$ (đối đỉnh) $= 180^\circ - \widehat{HBC} - \widehat{HCB} = 180^\circ - (90^\circ - \widehat{ACB}) - (90^\circ - \widehat{ABC}) = 180^\circ - \widehat{BAC}$. Ba góc $\widehat{KHE}$, $\widehat{EHF}$, $\widehat{FHQ}$ kề nhau liên tiếp và có tổng $\dfrac{\widehat{BAC}}{2} + 180^\circ - \widehat{BAC} + \dfrac{\widehat{BAC}}{2} = 180^\circ$, nên hai tia $HK$ và $HQ$ đối nhau. Vậy $K, H, Q$ thẳng hàng.

*Nghĩ ngược:* $IK \parallel BC \Leftarrow \dfrac{EI}{IB} = \dfrac{EK}{KC}$ (Thalès đảo trong tam giác $EBC$) $\Leftarrow$ cả hai tỉ số cùng bằng $\dfrac{AE}{AB} = \dfrac{HE}{HC}$.

Vì $D$ là điểm chính giữa cung $BC$ nên $\widehat{BAD} = \widehat{DAC}$, tức $AI$ là tia phân giác của góc $\widehat{BAE}$; trong tam giác $ABE$ ta có $\dfrac{EI}{IB} = \dfrac{AE}{AB}$. Mặt khác $\dfrac{EK}{KC} = \dfrac{ME}{MC} = \dfrac{HE}{HC}$, vì $ME = HE$ và $MC = HC$. Hai tam giác $AEB$ và $HEC$ vuông tại $E$ có $\widehat{BAE} = \widehat{BAC} = \widehat{CHE}$, nên đồng dạng, suy ra $\dfrac{AE}{AB} = \dfrac{HE}{HC}$. Do đó $\dfrac{EI}{IB} = \dfrac{EK}{KC}$, và theo định lí Thalès đảo, $IK \parallel BC$.
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn nội tiếp đường tròn $(O)$, $AB < AC$. Kẻ đường cao $BE$ và đường cao $CF$ của tam giác $ABC$; $BE$ và $CF$ cắt nhau tại $H$. Tia $AH$ cắt $BC$ tại $M$ và cắt $(O)$ tại $N$. Gọi $K$ là chân đường vuông góc kẻ từ $E$ đến $AB$.

a) Chứng minh tứ giác $BFHM$ nội tiếp.

b) Chứng minh $M$ là trung điểm của $HN$ và $\widehat{BAH} = \widehat{CAO}$.

c) Gọi $I$ là trung điểm của $EF$; $KI$ cắt $BC$ tại $T$. Chứng minh $ET$ vuông góc với $BC$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, AH cắt BC tại M và cắt đường tròn tại N. K là chân đường vuông góc từ E đến AB, I là trung điểm EF, KI cắt BC tại T.](/assets/img/hinh-vao-10/h2-9.svg)

::hint
Ý b): $CM$ là tia phân giác của góc $\widehat{HCN}$. Ý c): gọi $T'$ là chân đường vuông góc kẻ từ $E$ xuống $BC$, rồi chứng minh $K, I, T'$ thẳng hàng bằng cách so sánh hai góc $\widehat{BKT'}$ và $\widehat{BKI}$.

::solution
a) Vì $H$ là trực tâm của tam giác $ABC$ nên $AM \perp BC$, tức $\widehat{BMH} = 90^\circ$. Lại có $\widehat{BFH} = 90^\circ$. Hai tam giác vuông $BMH$ và $BFH$ có chung cạnh huyền $BH$, nên $M$, $F$ cùng thuộc đường tròn đường kính $BH$. Vậy tứ giác $BFHM$ nội tiếp.

b) *Nghĩ ngược:* $M$ là trung điểm của $HN \Leftarrow \triangle CMH = \triangle CMN \Leftarrow \widehat{MCN} = \widehat{MCH} \Leftarrow$ cả hai góc bằng $90^\circ - \widehat{ABC}$.

Góc $\widehat{BCN}$ và góc $\widehat{BAN}$ cùng chắn cung $BN$, nên $\widehat{BCN} = \widehat{BAN} = \widehat{BAM} = 90^\circ - \widehat{ABC}$ (tam giác $ABM$ vuông tại $M$). Tam giác $BCF$ vuông tại $F$ nên $\widehat{BCF} = 90^\circ - \widehat{ABC}$. Do đó $\widehat{MCN} = \widehat{MCH}$. Hai tam giác vuông $CMH$ và $CMN$ có cạnh $CM$ chung và $\widehat{MCH} = \widehat{MCN}$, nên $\triangle CMH = \triangle CMN$ (g.c.g). Suy ra $MH = MN$, tức $M$ là trung điểm của $HN$.

Kẻ đường kính $AA'$. Góc $\widehat{ACA'}$ chắn nửa đường tròn nên vuông, và $\widehat{AA'C} = \widehat{ABC}$ (cùng chắn cung $AC$). Do đó $\widehat{CAO} = 90^\circ - \widehat{ABC}$. Mà $\widehat{BAH} = \widehat{BAM} = 90^\circ - \widehat{ABC}$, nên $\widehat{BAH} = \widehat{CAO}$.

c) *Nghĩ ngược:* $ET \perp BC \Leftarrow T$ trùng chân $T'$ của đường vuông góc kẻ từ $E$ xuống $BC$ $\Leftarrow K, I, T'$ thẳng hàng $\Leftarrow \widehat{BKT'} = \widehat{BKI}$, với $I$, $T'$ cùng phía đối với $AB$.

Gọi $T'$ là chân đường vuông góc kẻ từ $E$ xuống $BC$. Vì $\widehat{BKE} = \widehat{BT'E} = 90^\circ$ nên $K$, $T'$ cùng thuộc đường tròn đường kính $BE$, suy ra $\widehat{BKT'} = \widehat{BET'}$ (cùng chắn cung $BT'$). Tam giác $BT'E$ vuông tại $T'$ cho $\widehat{BET'} = 90^\circ - \widehat{EBC}$, tam giác $BEC$ vuông tại $E$ cho $\widehat{ACB} = 90^\circ - \widehat{EBC}$. Vậy $\widehat{BKT'} = \widehat{ACB}$.

Tam giác $EKF$ vuông tại $K$ có $KI$ là đường trung tuyến ứng với cạnh huyền, nên $IK = IF$ và $\widehat{IKF} = \widehat{IFK} = \widehat{EFA}$. Tứ giác $BFEC$ nội tiếp đường tròn đường kính $BC$, nên $\widehat{BFE} + \widehat{BCE} = 180^\circ$, suy ra $\widehat{EFA} = 180^\circ - \widehat{BFE} = \widehat{ACB}$. Vì $EK \parallel CF$ (cùng vuông góc với $AB$), theo định lí Thalès $\dfrac{AK}{AF} = \dfrac{AE}{AC} < 1$, nên $K$ nằm giữa $A$ và $F$, và tia $KF$ trùng tia $KB$. Do đó $\widehat{BKI} = \widehat{IKF} = \widehat{ACB} = \widehat{BKT'}$.

Hai điểm $I$ và $T'$ nằm cùng phía với $C$ đối với $AB$, nên hai tia $KI$ và $KT'$ trùng nhau. Như vậy $T'$ nằm trên đường thẳng $KI$ và trên $BC$, tức $T'$ trùng $T$. Vậy $ET \perp BC$.
:::

:::exercise
Cho đường tròn $(O)$ và điểm $A$ nằm ngoài đường tròn. Dựng cát tuyến $AMN$ không đi qua $O$, với $M$ nằm giữa $A$ và $N$; dựng hai tiếp tuyến $AB$, $AC$ với $(O)$ ($B$, $C$ là hai tiếp điểm và $C$ thuộc cung nhỏ $MN$). Gọi $I$ là trung điểm của đoạn $MN$.

a) Chứng minh tứ giác $ABOI$ nội tiếp được đường tròn.

b) Tia $CI$ cắt $(O)$ tại $E$ ($E$ khác $C$). Chứng minh $OI$ vuông góc với $BE$.

c) Đường thẳng $OI$ cắt đường tròn $(O)$ tại $P$ và $Q$ ($I$ thuộc đoạn $OP$); $MN$ cắt $BC$ tại $F$; $T$ là giao điểm thứ hai của đường thẳng $PF$ với $(O)$. Chứng minh ba điểm $A, T, Q$ thẳng hàng.

![Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến AMN tới đường tròn (O), I là trung điểm MN, tia CI cắt đường tròn tại E. Đường thẳng OI cắt đường tròn tại P, Q; MN cắt BC tại F, PF cắt đường tròn tại T. Ba điểm A, T, Q thẳng hàng.](/assets/img/hinh-vao-10/h2-10.svg)

::hint
Ý b): chứng minh $BE \parallel MN$ nhờ cặp góc đồng vị $\widehat{CEB} = \widehat{CIA}$. Ý c): chứng minh $IF \cdot IA = IM^2 = IP \cdot IQ$, từ đó $\triangle IFP \backsim \triangle IQA$ và $PF \perp AQ$.

::solution
a) Vì $AB$ là tiếp tuyến nên $\widehat{ABO} = 90^\circ$. Tam giác $OMN$ cân tại $O$ có $OI$ là đường trung tuyến (dây $MN$ không đi qua $O$), nên $OI \perp MN$ và $\widehat{AIO} = 90^\circ$. Hai tam giác vuông $ABO$ và $AIO$ có chung cạnh huyền $AO$, nên $B$, $I$ cùng thuộc đường tròn đường kính $AO$. Vậy tứ giác $ABOI$ nội tiếp; điểm $C$ cũng thuộc đường tròn này vì $\widehat{ACO} = 90^\circ$.

b) *Nghĩ ngược:* $OI \perp BE \Leftarrow BE \parallel MN \Leftarrow \widehat{CEB} = \widehat{CIA}$ (đồng vị).

Góc nội tiếp $\widehat{CEB}$ và góc ở tâm $\widehat{COB}$ cùng chắn cung $CB$, nên $\widehat{CEB} = \dfrac{\widehat{COB}}{2}$. Theo tính chất hai tiếp tuyến cắt nhau, $OA$ là tia phân giác của góc $\widehat{BOC}$, nên $\dfrac{\widehat{COB}}{2} = \widehat{COA}$. Trong đường tròn đường kính $AO$, $\widehat{COA} = \widehat{CIA}$ (cùng chắn cung $CA$). Do đó $\widehat{CEB} = \widehat{CIA}$.

Điểm $I$ nằm giữa $C$ và $E$, còn $A$ và $B$ nằm cùng phía đối với đường thẳng $CE$, nên $\widehat{CIA}$ và $\widehat{CEB}$ là hai góc đồng vị. Vậy $IA \parallel EB$, tức $BE \parallel MN$. Mà $OI \perp MN$, nên $OI \perp BE$.

c) *Nghĩ ngược:* $A, T, Q$ thẳng hàng $\Leftarrow PF \perp AQ$ tại một điểm của đường tròn $\Leftarrow \triangle IFP \backsim \triangle IQA \Leftarrow IF \cdot IA = IP \cdot IQ$.

Gọi $H$ là giao điểm của $AO$ và $BC$; vì $OA$ là đường trung trực của $BC$ nên $AO \perp BC$ tại $H$.

*Bước 1: $IF \cdot IA = IM^2$.* Hai tam giác vuông $AHF$ và $AIO$ có chung góc $A$, nên đồng dạng, suy ra $AF \cdot AI = AH \cdot AO$. Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$, nên $AH \cdot AO = AB^2$. Mặt khác $I$ là trung điểm của $MN$ và $M$ nằm giữa $A$ và $I$. Áp dụng định lí Pythagore cho các tam giác vuông $AIO$, $MIO$, $ABO$, ta được:
$$AM \cdot AN = (AI - IM)(AI + IM) = AI^2 - IM^2 = (AO^2 - OI^2) - (R^2 - OI^2) = AO^2 - R^2 = AB^2.$$
Do đó $AF \cdot AI = AI^2 - IM^2$, tức $IM^2 = AI \cdot (AI - AF) = AI \cdot IF$ (vì $F$ nằm giữa $A$ và $I$).

*Bước 2: $IP \cdot IQ = IM^2$.* Vì $I$ thuộc đoạn $OP$ nên $IP = R - OI$ và $IQ = R + OI$. Theo định lí Pythagore trong tam giác vuông $OIM$, $IP \cdot IQ = R^2 - OI^2 = IM^2$.

*Bước 3: $PF \perp AQ$.* Từ hai bước trên, $IF \cdot IA = IP \cdot IQ$, tức $\dfrac{IF}{IQ} = \dfrac{IP}{IA}$. Hai tam giác $IFP$ và $IQA$ có $\widehat{FIP} = \widehat{QIA} = 90^\circ$ và tỉ số ấy, nên $\triangle IFP \backsim \triangle IQA$ (c.g.c), suy ra $\widehat{IFP} = \widehat{IQA}$. Gọi $X$ là giao điểm của đường thẳng $PF$ và đoạn $AQ$. Vì $F$ nằm giữa $P$ và $X$, đồng thời nằm giữa $A$ và $I$, nên $\widehat{XFA} = \widehat{PFI}$ (đối đỉnh). Trong tam giác $XFA$:
$$\widehat{XFA} + \widehat{XAF} = \widehat{IQA} + \widehat{QAI} = 90^\circ,$$
nên $\widehat{FXA} = 90^\circ$, tức $\widehat{PXQ} = 90^\circ$.

Điểm $X$ nhìn đường kính $PQ$ dưới góc vuông nên $X$ thuộc đường tròn $(O)$. Như vậy $X$ là giao điểm thứ hai (khác $P$) của đường thẳng $PF$ với $(O)$, tức $X$ trùng $T$. Vì $X$ nằm trên $AQ$, ba điểm $A, T, Q$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$ và có hai đường cao $BE$, $CF$ cắt nhau tại $H$. $AH$ cắt $(O)$ tại $K$ khác $A$; $KE$ cắt $(O)$ tại $M$ khác $K$; $BM$ cắt $EF$ tại $N$.

a) Chứng minh tứ giác $BCEF$ nội tiếp.

b) Chứng minh $BM \cdot BN = BE^2$.

c) Chứng minh $N$ là trung điểm của $EF$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H. AH cắt đường tròn tại K, KE cắt đường tròn tại M, BM cắt EF tại N.](/assets/img/hinh-vao-10/h2-11.svg)

::hint
Ý b): $\triangle BEN \backsim \triangle BME$. Ý c) chính là Bổ đề trung điểm ở đầu trang; bạn thử tự viết lại chứng minh trước khi mở lời giải.

::solution
a) Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$, hai điểm $E$, $F$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BCEF$ nội tiếp.

b) *Nghĩ ngược:* $BM \cdot BN = BE^2 \Leftarrow \dfrac{BN}{BE} = \dfrac{BE}{BM} \Leftarrow \triangle BEN \backsim \triangle BME \Leftarrow \widehat{BEN} = \widehat{BME}$.

Vì $H$ là trực tâm nên $AK \perp BC$. Ta có $\widehat{BME} = \widehat{BMK} = \widehat{BAK} = 90^\circ - \widehat{ABC}$ (cùng chắn cung $BK$). Trong đường tròn đường kính $BC$, $\widehat{BEN} = \widehat{BEF} = \widehat{BCF} = 90^\circ - \widehat{ABC}$. Hai tam giác $BEN$ và $BME$ có $\widehat{BEN} = \widehat{BME}$ và chung góc $B$, nên $\triangle BEN \backsim \triangle BME$ (g.g). Suy ra $\dfrac{BN}{BE} = \dfrac{BE}{BM}$, tức $BM \cdot BN = BE^2$.

c) *Nghĩ ngược:* $EN = FN \Leftarrow EN = \dfrac{ME \cdot BN}{BE}$, $FN = \dfrac{HE \cdot BN}{KE}$ và $ME \cdot KE = HE \cdot BE$.

Từ cặp tam giác đồng dạng ở ý b), $\dfrac{EN}{ME} = \dfrac{BN}{BE}$, nên $EN = \dfrac{ME \cdot BN}{BE}$. $\quad (1)$

Bốn điểm $A, E, H, F$ cùng thuộc đường tròn đường kính $AH$, nên $\widehat{AFE} = \widehat{AHE}$. Suy ra $\widehat{BFN} = 180^\circ - \widehat{AFE} = 180^\circ - \widehat{AHE} = \widehat{KHE}$. Ngoài ra $\widehat{FBN} = \widehat{ABM} = \widehat{AKM} = \widehat{HKE}$ (cùng chắn cung $AM$). Do đó $\triangle BFN \backsim \triangle KHE$ (g.g), suy ra $\dfrac{FN}{HE} = \dfrac{BN}{KE}$, tức $FN = \dfrac{HE \cdot BN}{KE}$. $\quad (2)$

Hai tam giác vuông $AEH$ và $BEC$ có $\widehat{HAE} = \widehat{CBE} = 90^\circ - \widehat{ACB}$, nên đồng dạng, suy ra $HE \cdot BE = AE \cdot CE$. Hai tam giác $EAK$ và $EMC$ có $\widehat{AEK} = \widehat{MEC}$ (đối đỉnh) và $\widehat{EKA} = \widehat{ECM}$ (cùng chắn cung $AM$), nên đồng dạng, suy ra $ME \cdot KE = AE \cdot CE$. Vậy $ME \cdot KE = HE \cdot BE$, tức $\dfrac{ME}{BE} = \dfrac{HE}{KE}$. $\quad (3)$

Từ $(1)$, $(2)$, $(3)$ suy ra $EN = FN$. Vậy $N$ là trung điểm của $EF$.
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn nội tiếp đường tròn $(O; R)$. Các đường cao $AD$, $BF$, $CE$ của tam giác $ABC$ cắt nhau tại $H$.

a) Chứng minh tứ giác $BEHD$ nội tiếp một đường tròn.

b) Kéo dài $AD$ cắt đường tròn $(O)$ tại điểm thứ hai $K$. Kéo dài $KE$ cắt đường tròn $(O)$ tại điểm thứ hai $I$. Gọi $N$ là giao điểm của $CI$ và $EF$. Chứng minh $CE^2 = CN \cdot CI$.

c) Kẻ $OM$ vuông góc với $BC$ tại $M$. Gọi $P$ là tâm đường tròn ngoại tiếp tam giác $AEF$. Chứng minh ba điểm $M, N, P$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BF, CE cắt nhau tại H. AD cắt đường tròn tại K, KE cắt đường tròn tại I, CI cắt EF tại N; M là trung điểm BC, P là trung điểm AH. Ba điểm M, N, P thẳng hàng.](/assets/img/hinh-vao-10/h2-12.svg)

::hint
Ý b): $\triangle CEN \backsim \triangle CIE$. Ý c): $P$ là trung điểm của $AH$; ba điểm $M, N, P$ cùng cách đều $E$ và $F$. Để có $NE = NF$, bạn làm như Bổ đề trung điểm với đỉnh $C$ thay cho đỉnh $B$.

::solution
a) Vì $\widehat{BEH} = \widehat{BDH} = 90^\circ$, hai điểm $E$, $D$ cùng thuộc đường tròn đường kính $BH$. Vậy tứ giác $BEHD$ nội tiếp.

b) *Nghĩ ngược:* $CE^2 = CN \cdot CI \Leftarrow \dfrac{CE}{CI} = \dfrac{CN}{CE} \Leftarrow \triangle CEN \backsim \triangle CIE \Leftarrow \widehat{CEN} = \widehat{CIE}$.

Bốn điểm $A, E, H, F$ cùng thuộc đường tròn đường kính $AH$ (vì $\widehat{AEH} = \widehat{AFH} = 90^\circ$), nên $\widehat{CEN} = \widehat{HEF} = \widehat{HAF} = \widehat{DAC}$ (cùng chắn cung $HF$). Vì $E$ nằm giữa $I$ và $K$ nên $\widehat{CIE} = \widehat{CIK} = \widehat{CAK} = \widehat{DAC}$ (cùng chắn cung $CK$). Hai tam giác $CEN$ và $CIE$ có $\widehat{CEN} = \widehat{CIE}$ và chung góc $C$, nên $\triangle CEN \backsim \triangle CIE$ (g.g). Suy ra $\dfrac{CE}{CI} = \dfrac{CN}{CE}$, tức $CE^2 = CN \cdot CI$.

c) *Nghĩ ngược:* $M, N, P$ thẳng hàng $\Leftarrow$ cả ba điểm nằm trên đường trung trực của $EF$ $\Leftarrow PE = PF$, $ME = MF$, $NE = NF$.

Đường tròn ngoại tiếp tam giác $AEF$ là đường tròn đường kính $AH$, nên tâm $P$ là trung điểm của $AH$ và $PE = PF$. Tam giác $OBC$ cân tại $O$ nên $M$ là trung điểm của $BC$; hai tam giác $BEC$, $BFC$ vuông tại $E$, $F$ nên $ME = MF = \dfrac{BC}{2}$.

Còn lại phải chứng minh $NE = NF$.

- Từ ý b), $\dfrac{EN}{IE} = \dfrac{CN}{CE}$, nên $EN = \dfrac{IE \cdot CN}{CE}$.
- Ta có $\widehat{FCN} = \widehat{ACI} = \widehat{AKI} = \widehat{HKE}$ (cùng chắn cung $AI$). Lại có $\widehat{AFE} = \widehat{AHE}$ (cùng chắn cung $AE$ của đường tròn đường kính $AH$), nên $\widehat{CFN} = 180^\circ - \widehat{AFE} = 180^\circ - \widehat{AHE} = \widehat{KHE}$. Do đó $\triangle CFN \backsim \triangle KHE$ (g.g), suy ra $FN = \dfrac{HE \cdot CN}{KE}$.
- Hai tam giác vuông $EAH$ và $ECB$ có $\widehat{EAH} = \widehat{ECB} = 90^\circ - \widehat{ABC}$, nên đồng dạng, suy ra $EH \cdot EC = EA \cdot EB$. Hai tam giác $EAK$ và $EIB$ có $\widehat{AEK} = \widehat{IEB}$ (đối đỉnh) và $\widehat{EAK} = \widehat{EIB}$ (cùng chắn cung $BK$), nên đồng dạng, suy ra $EI \cdot EK = EA \cdot EB$. Vậy $EI \cdot EK = EH \cdot EC$, tức $\dfrac{IE}{CE} = \dfrac{HE}{KE}$.

Từ ba điều trên ta được $EN = FN$. Ba điểm $M, N, P$ cùng cách đều $E$ và $F$, nên cùng nằm trên đường trung trực của $EF$. Vậy $M, N, P$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$. Các đường cao $AD$, $BE$ và $CF$ của tam giác $ABC$ cắt nhau tại $H$.

a) Chứng minh tứ giác $BFEC$ nội tiếp.

b) Chứng minh $BH \cdot BE = BD \cdot BC$ và hai tam giác $BFE$, $DHE$ đồng dạng.

c) Gọi giao điểm của $AD$ với $(O)$ là $I$ ($I \ne A$), $IE$ cắt $(O)$ tại $K$ ($K \ne I$), $M$ là trung điểm của $EF$. Chứng minh ba điểm $B, M, K$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. AD cắt đường tròn tại I, IE cắt đường tròn tại K, M là trung điểm EF. Ba điểm B, M, K thẳng hàng.](/assets/img/hinh-vao-10/h2-13.svg)

::hint
Ý b): dùng hai tứ giác nội tiếp $BFEC$ và $CDHE$. Ý c): gọi $N$ là giao điểm của $BK$ và $EF$, rồi chứng minh $N$ là trung điểm của $EF$ như trong Bổ đề trung điểm.

::solution
a) Vì $\widehat{BFC} = \widehat{BEC} = 90^\circ$, hai điểm $F$, $E$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BFEC$ nội tiếp.

b) *Nghĩ ngược:* $BH \cdot BE = BD \cdot BC \Leftarrow \dfrac{BD}{BE} = \dfrac{BH}{BC} \Leftarrow \triangle BDH \backsim \triangle BEC$.

Hai tam giác $BDH$ và $BEC$ vuông tại $D$ và $E$, có chung góc $B$, nên $\triangle BDH \backsim \triangle BEC$ (g.g). Suy ra $\dfrac{BD}{BE} = \dfrac{BH}{BC}$, tức $BH \cdot BE = BD \cdot BC$.

*Nghĩ ngược:* $\triangle BFE \backsim \triangle DHE \Leftarrow \widehat{BFE} = \widehat{DHE}$ và $\widehat{BEF} = \widehat{DEH}$.

Vì $\widehat{CDH} = \widehat{CEH} = 90^\circ$ nên $C, D, H, E$ cùng thuộc đường tròn đường kính $CH$. Tứ giác $BFEC$ nội tiếp nên $\widehat{BFE} = 180^\circ - \widehat{BCE}$; tứ giác $CDHE$ nội tiếp nên $\widehat{DHE} = 180^\circ - \widehat{DCE}$. Mà $\widehat{BCE} = \widehat{DCE} = \widehat{ACB}$, nên $\widehat{BFE} = \widehat{DHE}$. Ngoài ra $\widehat{BEF} = \widehat{BCF}$ (cùng chắn cung $BF$ của đường tròn đường kính $BC$) và $\widehat{DEH} = \widehat{DCH}$ (cùng chắn cung $DH$ của đường tròn đường kính $CH$), mà $\widehat{BCF} = \widehat{DCH}$, nên $\widehat{BEF} = \widehat{DEH}$. Vậy $\triangle BFE \backsim \triangle DHE$ (g.g).

c) *Nghĩ ngược:* $B, M, K$ thẳng hàng $\Leftarrow$ giao điểm $N$ của $BK$ và $EF$ là trung điểm của $EF$ $\Leftarrow EN = \dfrac{KE \cdot BN}{BE}$, $FN = \dfrac{HE \cdot BN}{IE}$ và $KE \cdot IE = HE \cdot BE$.

Gọi $N$ là giao điểm của $BK$ và $EF$.

- Ta có $\widehat{BKE} = \widehat{BKI} = \widehat{BAI} = \widehat{BAD} = 90^\circ - \widehat{ABC}$ (cùng chắn cung $BI$) và $\widehat{BEN} = \widehat{BEF} = \widehat{BCF} = 90^\circ - \widehat{ABC}$. Hai tam giác $BEN$ và $BKE$ có chung góc $B$, nên $\triangle BEN \backsim \triangle BKE$ (g.g), suy ra $EN = \dfrac{KE \cdot BN}{BE}$.
- Ta có $\widehat{FBN} = \widehat{ABK} = \widehat{AIK} = \widehat{HIE}$ (cùng chắn cung $AK$). Bốn điểm $A, F, H, E$ cùng thuộc đường tròn đường kính $AH$, nên $\widehat{AFE} = \widehat{AHE}$ và $\widehat{BFN} = 180^\circ - \widehat{AFE} = 180^\circ - \widehat{AHE} = \widehat{IHE}$. Do đó $\triangle BFN \backsim \triangle IHE$ (g.g), suy ra $FN = \dfrac{HE \cdot BN}{IE}$.
- Hai tam giác vuông $AEH$ và $BEC$ có $\widehat{HAE} = \widehat{CBE} = 90^\circ - \widehat{ACB}$, nên $HE \cdot BE = AE \cdot CE$. Hai tam giác $EAI$ và $EKC$ có $\widehat{AEI} = \widehat{KEC}$ (đối đỉnh) và $\widehat{EAI} = \widehat{EKC}$ (cùng chắn cung $CI$), nên $IE \cdot KE = AE \cdot CE$. Vậy $KE \cdot IE = HE \cdot BE$, tức $\dfrac{KE}{BE} = \dfrac{HE}{IE}$.

Từ ba điều trên, $EN = FN$, nên $N$ là trung điểm của $EF$, tức $N$ trùng $M$. Vậy $M$ nằm trên $BK$, hay ba điểm $B, M, K$ thẳng hàng.
:::

Nếu để ý, bạn sẽ thấy mười bốn câu trong trang này chỉ xoay quanh vài ý quen thuộc. Một trực tâm cho ta đường vuông góc; một đường trung trực gom các điểm cách đều; hai góc bằng nhau nằm cùng phía cho ta hai tia trùng nhau. Mỗi khi gặp một câu thẳng hàng mới, bạn hãy bình tĩnh tự hỏi điểm nào đang đóng vai trò đặc biệt nhất trong hình, rồi đi ngược từ đó về giả thiết.

</div>
