---
title: "Grade 10 entrance geometry: tangents and secants"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: tangents and secants solved without the tangent-chord angle theorem."
minutes: 100
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Từ một điểm nằm ngoài đường tròn, đề thi vào 10 rất hay kẻ tiếp tuyến và cát tuyến rồi hỏi một hệ thức tích, một tia phân giác hoặc một trung điểm. Nhiều lời giải quen thuộc dựa vào góc tạo bởi tia tiếp tuyến và dây cung, nhưng ở trang này mọi lời giải đều cố ý không dùng đến góc ấy. Chỉ với định lí Pythagore, góc nội tiếp và tam giác đồng dạng, bạn vẫn đi trọn được cả tám bài một cách chắc chắn.

## Ba hệ thức then chốt

Trong mục này, $M$ là điểm nằm ngoài đường tròn $(O; R)$ và $MT$ là một tiếp tuyến ($T$ là tiếp điểm).

:::theorem Hệ thức 1: $MA \cdot MB = MT^2 = MO^2 - R^2$
Một đường thẳng qua $M$ cắt đường tròn tại $A$ và $B$ ($A$ nằm giữa $M$ và $B$). Gọi $I$ là trung điểm của $AB$. Tam giác $OAB$ cân tại $O$ nên $OI \perp AB$ (khi $AB$ đi qua $O$ thì $I$ trùng $O$). Vì $IA = IB$ nên $MA = MI - IA$ và $MB = MI + IA$. Áp dụng định lí Pythagore cho hai tam giác vuông $MIO$ và $AIO$:
$$MA \cdot MB = MI^2 - IA^2 = (MO^2 - OI^2) - (R^2 - OI^2) = MO^2 - R^2.$$
Tam giác $MTO$ vuông tại $T$ nên $MT^2 = MO^2 - OT^2 = MO^2 - R^2$. Vậy $MA \cdot MB = MT^2 = MO^2 - R^2$.
:::

:::theorem Hệ thức 2: hai cát tuyến $MA \cdot MB = MC \cdot MD$
Hai đường thẳng qua $M$ cắt đường tròn lần lượt tại $A, B$ và $C, D$ ($A$ nằm giữa $M$ và $B$, $C$ nằm giữa $M$ và $D$). Hai góc nội tiếp $\widehat{ABC}$ và $\widehat{ADC}$ cùng chắn cung $AC$ nên bằng nhau, tức $\widehat{MBC} = \widehat{MDA}$. Hai tam giác $MBC$ và $MDA$ có thêm góc chung $M$, nên $\triangle MBC \backsim \triangle MDA$ (g.g). Suy ra $\dfrac{MB}{MD} = \dfrac{MC}{MA}$, tức $MA \cdot MB = MC \cdot MD$.
:::

Hệ thức 2 cũng suy ra ngay từ Hệ thức 1, vì hai tích đều bằng $MO^2 - R^2$. Dù vậy, cặp tam giác đồng dạng ở trên rất đáng nhớ, vì nó cho thêm cả các cặp góc bằng nhau.

:::theorem Hệ thức 3: đổi một góc "tiếp tuyến – dây"
Cho $CA$ là tiếp tuyến tại $C$ và $CE$ là một dây sao cho $\widehat{ACE}$ nhọn; $D$ là một điểm của đường tròn nằm trên cung lớn $CE$. Tam giác $OCE$ cân tại $O$ nên $\widehat{OCE} = \dfrac{180^\circ - \widehat{COE}}{2} = 90^\circ - \dfrac{\widehat{COE}}{2}$. Vì $OC \perp CA$ và tia $CE$ nằm giữa hai tia $CO$, $CA$ nên
$$\widehat{ACE} = 90^\circ - \widehat{OCE} = \dfrac{\widehat{COE}}{2} = \widehat{CDE}.$$
Như vậy, góc giữa tiếp tuyến và dây là **góc phụ với góc giữa bán kính và dây**, và nó bằng một góc nội tiếp chắn cung $CE$.
:::

Ngoài cách đi qua bán kính, bạn còn một cách thứ hai: nếu $A$ nằm trên tiếp tuyến tại $C$ và cát tuyến $AED$ ($E$ nằm giữa $A$ và $D$) thì $AE \cdot AD = AC^2$ theo Hệ thức 1. Khi đó hai tam giác $AEC$ và $ACD$ có $\dfrac{AE}{AC} = \dfrac{AC}{AD}$ và chung góc $A$, nên đồng dạng (c.g.c), suy ra $\widehat{ACE} = \widehat{ADC}$.

## Cách nhận ra và cách làm

- **Có tích hai đoạn trên một cát tuyến:** lấy trung điểm của dây rồi dùng Hệ thức 1, hoặc tìm một cặp tam giác đồng dạng có hai góc nội tiếp cùng chắn một cung như Hệ thức 2.
- **Có tích $MH \cdot MO$ với $H$ là chân đường vuông góc:** hai tam giác vuông chung một góc nhọn cho ngay $MH \cdot MO = MC^2$. Tích này thường nối với Hệ thức 1 qua cùng bình phương tiếp tuyến.
- **Cần góc giữa tiếp tuyến và dây:** đổi qua bán kính theo Hệ thức 3, hoặc đổi qua tích bằng tam giác đồng dạng c.g.c.
- **Cần chứng minh trung điểm của một đoạn tiếp tuyến:** chứng minh bình phương hai nửa đoạn cùng bằng một tích, chẳng hạn $IA^2 = IE \cdot IC = IB^2$.
- **Cần chứng minh một điểm là trung điểm của dây:** chứng minh góc nhìn từ điểm ấy tới tâm là góc vuông.

:::tip Nghĩ ngược trước khi viết
Khi thấy kết luận là một tích, bạn hãy hỏi ngay: "tích này bằng bình phương của đoạn nào?". Câu trả lời thường là một đoạn tiếp tuyến hoặc bán kính, và chuỗi nghĩ ngược chỉ còn một hai bước nữa là chạm giả thiết.
:::

## Ví dụ minh họa

:::example
Cho đường tròn $(O; R)$ và điểm $M$ nằm ngoài đường tròn. Từ $M$ kẻ hai tiếp tuyến $MC$, $MD$ ($C$, $D$ là tiếp điểm) và cát tuyến $MAB$ ($A$ nằm giữa $M$ và $B$, dây $AB$ không đi qua $O$). Gọi $I$ là trung điểm của $AB$, $H$ là giao điểm của $MO$ và $CD$.

a) Chứng minh $OI \perp AB$ và bốn điểm $I, O, C, D$ cùng nằm trên một đường tròn.

b) Chứng minh $IM$ là tia phân giác của $\widehat{CID}$ và $MA \cdot MB = MH \cdot MO$.

c) Giả sử $\widehat{CMD} = 60^\circ$ và $R = 5$ cm. Tính diện tích phần mặt phẳng giới hạn bởi cung nhỏ $CD$ và hai tiếp tuyến $MC$, $MD$.

![Từ M kẻ hai tiếp tuyến MC, MD và cát tuyến MAB tới đường tròn (O). I là trung điểm AB, H là giao điểm của MO và CD; năm điểm M, C, O, I, D cùng nằm trên đường tròn đường kính MO.](/assets/img/hinh-vao-10/ct-1.svg)

**Lời giải.**

a) Vì $OA = OB = R$ và dây $AB$ không đi qua $O$ nên tam giác $OAB$ cân tại $O$. Đường trung tuyến $OI$ cũng là đường cao, nên $OI \perp AB$, tức $\widehat{MIO} = 90^\circ$.

Vì $MC$, $MD$ là tiếp tuyến nên $\widehat{MCO} = \widehat{MDO} = 90^\circ$. Ba tam giác vuông $MIO$, $MCO$, $MDO$ có chung cạnh huyền $MO$, nên $I, C, D$ cùng thuộc đường tròn đường kính $MO$. Vậy bốn điểm $I, O, C, D$ cùng nằm trên đường tròn đường kính $MO$, và đường tròn này đi qua cả $M$.

b) *Nghĩ ngược:* $\widehat{CIM} = \widehat{MID} \Leftarrow \widehat{CIM} = \widehat{COM}$, $\widehat{MID} = \widehat{MOD}$ và $\widehat{COM} = \widehat{MOD}$.

Trong đường tròn đường kính $MO$, hai góc nội tiếp $\widehat{CIM}$ và $\widehat{COM}$ cùng chắn cung nhỏ $CM$, nên $\widehat{CIM} = \widehat{COM}$. Tương tự, $\widehat{MID} = \widehat{MOD}$ vì cùng chắn cung nhỏ $MD$. Theo tính chất hai tiếp tuyến cắt nhau, $OM$ là tia phân giác của $\widehat{COD}$, nên $\widehat{COM} = \widehat{MOD}$. Do đó $\widehat{CIM} = \widehat{MID}$, tức $IM$ là tia phân giác của $\widehat{CID}$.

*Nghĩ ngược:* $MA \cdot MB = MH \cdot MO \Leftarrow$ hai tích cùng bằng $MC^2$.

Theo Hệ thức 1, $MA \cdot MB = MC^2$. Vì $MC = MD$ và $OC = OD$ nên $MO$ là đường trung trực của $CD$, suy ra $MO \perp CD$ tại $H$. Hai tam giác vuông $MHC$ và $MCO$ có chung góc $M$, nên $\triangle MHC \backsim \triangle MCO$ (g.g). Suy ra $\dfrac{MH}{MC} = \dfrac{MC}{MO}$, tức $MH \cdot MO = MC^2$. Vậy $MA \cdot MB = MH \cdot MO$.

c) *Nghĩ ngược:* diện tích cần tìm $=$ diện tích tứ giác $MCOD$ $-$ diện tích hình quạt $COD$ $\Leftarrow$ cần $MC$ và $\widehat{COD}$.

Vì $MO$ là tia phân giác của $\widehat{CMD}$ nên $\widehat{CMO} = 30^\circ$, do đó trong tam giác vuông $MCO$ có $\widehat{MOC} = 60^\circ$. Gọi $N$ là trung điểm của $MO$; đường trung tuyến ứng với cạnh huyền cho $NC = NO = \dfrac{MO}{2}$. Tam giác $NCO$ cân tại $N$ và có một góc $60^\circ$ nên là tam giác đều, suy ra $\dfrac{MO}{2} = NO = OC = 5$, tức $MO = 10$ cm.

Theo định lí Pythagore, $MC = \sqrt{MO^2 - OC^2} = \sqrt{100 - 25} = 5\sqrt{3}$ cm. Hai tam giác vuông $MCO$ và $MDO$ bằng nhau, nên
$$S_{MCOD} = 2 \cdot \dfrac{1}{2} \cdot OC \cdot MC = 5 \cdot 5\sqrt{3} = 25\sqrt{3} \ (\text{cm}^2).$$
Tổng các góc của tứ giác $MCOD$ bằng $360^\circ$, nên $\widehat{COD} = 360^\circ - 90^\circ - 90^\circ - 60^\circ = 120^\circ$. Hình quạt $COD$ có diện tích $\dfrac{\pi \cdot 5^2 \cdot 120}{360} = \dfrac{25\pi}{3}$ (cm²). Vậy diện tích cần tìm là
$$S = 25\sqrt{3} - \dfrac{25\pi}{3} = \dfrac{25(3\sqrt{3} - \pi)}{3} \approx 17{,}12 \ (\text{cm}^2).$$
:::

Ở ví dụ thứ hai, chỗ khó nằm ở một góc "tiếp tuyến – dây". Bạn thử để ý cách mình đổi góc ấy sang một góc nội tiếp, chỉ bằng tam giác cân và bán kính.

:::example
Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Vẽ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là tiếp điểm); $OA$ cắt $BC$ tại $H$. Kẻ dây $CD$ song song với $AB$; $AD$ cắt đường tròn tại điểm thứ hai $E$; $CE$ cắt $AB$ tại $I$. Chứng minh rằng:

a) Bốn điểm $A, B, O, C$ cùng thuộc một đường tròn.

b) $AH \cdot AO = AE \cdot AD$.

c) $I$ là trung điểm của $AB$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Dây CD song song với AB, AD cắt đường tròn tại E, CE cắt AB tại I.](/assets/img/hinh-vao-10/ct-2.svg)

**Lời giải.**

a) Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $AO$. Vậy bốn điểm $A, B, O, C$ cùng thuộc đường tròn đường kính $AO$.

b) *Nghĩ ngược:* $AH \cdot AO = AE \cdot AD \Leftarrow$ hai tích cùng bằng $AB^2$.

Vì $AB = AC$ và $OB = OC$ nên $OA$ là đường trung trực của $BC$, suy ra $OA \perp BC$ tại $H$. Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$, nên $\triangle AHB \backsim \triangle ABO$ (g.g), suy ra $\dfrac{AH}{AB} = \dfrac{AB}{AO}$, tức $AH \cdot AO = AB^2$. Mặt khác, theo Hệ thức 1 cho cát tuyến $AED$, ta có $AE \cdot AD = AB^2$. Vậy $AH \cdot AO = AE \cdot AD$.

c) *Nghĩ ngược:* $IA = IB \Leftarrow IA^2 = IE \cdot IC = IB^2 \Leftarrow \triangle IAE \backsim \triangle ICA \Leftarrow \widehat{IAE} = \widehat{ICA}$.

*Đổi góc $\widehat{ICA}$.* Vì $E$ nằm giữa $I$ và $C$ nên $\widehat{ICA} = \widehat{ECA}$. Tia $CE$ nằm giữa hai tia $CO$ và $CA$, mà $OC \perp CA$, nên $\widehat{ECA} = 90^\circ - \widehat{OCE}$. Tam giác $OCE$ cân tại $O$ nên $\widehat{OCE} = 90^\circ - \dfrac{\widehat{COE}}{2}$. Do đó $\widehat{ECA} = \dfrac{\widehat{COE}}{2}$. Góc nội tiếp $\widehat{CDE}$ chắn cung nhỏ $CE$ nên cũng bằng $\dfrac{\widehat{COE}}{2}$. Vậy $\widehat{ICA} = \widehat{CDE}$.

*So sánh với $\widehat{IAE}$.* Vì $E$ nằm trên đoạn $AD$ nên $\widehat{CDE} = \widehat{CDA}$. Hai đường thẳng $CD$ và $AB$ song song, còn $B$ và $C$ nằm khác phía đối với đường thẳng $AD$, nên $\widehat{CDA} = \widehat{DAB}$ (so le trong). Mà $\widehat{DAB} = \widehat{IAE}$, nên $\widehat{IAE} = \widehat{ICA}$.

Hai tam giác $IAE$ và $ICA$ có chung góc $I$ và $\widehat{IAE} = \widehat{ICA}$, nên $\triangle IAE \backsim \triangle ICA$ (g.g). Suy ra $\dfrac{IA}{IC} = \dfrac{IE}{IA}$, tức $IA^2 = IE \cdot IC$.

Mặt khác, $IB$ là tiếp tuyến tại $B$ và $IEC$ là cát tuyến, nên theo Hệ thức 1 ta có $IB^2 = IE \cdot IC$. Do đó $IA^2 = IB^2$, tức $IA = IB$. Vì $I$ nằm trên đoạn $AB$ nên $I$ là trung điểm của $AB$.

*Cách khác để có $\widehat{ICA} = \widehat{ADC}$.* Từ ý b), $AE \cdot AD = AB^2 = AC^2$, nên $\dfrac{AE}{AC} = \dfrac{AC}{AD}$. Hai tam giác $AEC$ và $ACD$ có tỉ số ấy và chung góc $A$, nên $\triangle AEC \backsim \triangle ACD$ (c.g.c), suy ra $\widehat{ACE} = \widehat{ADC}$. Cách này dùng lại ngay ý b), rất hợp khi đi thi.
:::

:::warning Chỗ dễ trượt
Khi đổi góc qua bán kính, bạn nhớ kiểm tra tia $CE$ có nằm giữa hai tia $CO$ và $CA$ hay không. Nếu góc giữa tiếp tuyến và dây là góc tù thì phải viết $90^\circ + \widehat{OCE}$, và góc nội tiếp bằng nó lại nằm ở cung bên kia. Một hình vẽ đúng tỉ lệ sẽ giúp bạn tránh nhầm chỗ này.
:::

## Bài luyện tập

Sáu bài dưới đây xếp từ quen đến khó dần. Trước khi mở lời giải, bạn thử tự viết chuỗi nghĩ ngược cho từng ý, rồi mới đối chiếu.

:::exercise
Cho đường tròn $(O; R)$ và điểm $M$ nằm ngoài đường tròn. Qua $M$ kẻ hai tiếp tuyến $MA$, $MB$ ($A$, $B$ là tiếp điểm). Đoạn thẳng $OM$ cắt đường thẳng $AB$ tại $H$ và cắt đường tròn tại $I$.

a) Chứng minh bốn điểm $M, A, O, B$ cùng thuộc một đường tròn.

b) Kẻ đường kính $AD$ của đường tròn $(O)$. Đoạn thẳng $MD$ cắt đường tròn tại điểm $C$ khác $D$. Chứng minh $MA^2 = MH \cdot MO = MC \cdot MD$.

c) Chứng minh $IH \cdot IO = IM \cdot OH$.

![Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O); OM cắt AB tại H và cắt đường tròn tại I. Đường kính AD, MD cắt đường tròn tại C.](/assets/img/hinh-vao-10/ct-3.svg)

::hint
Ý b): góc $\widehat{ACD}$ chắn nửa đường tròn. Ý c): từ ý b) có $OH \cdot OM = R^2$; hãy viết $IH$, $IO$, $IM$ theo $R$, $OH$, $OM$.

::solution
a) Vì $MA$, $MB$ là tiếp tuyến nên $\widehat{MAO} = \widehat{MBO} = 90^\circ$. Hai tam giác vuông $MAO$ và $MBO$ có chung cạnh huyền $MO$, nên bốn điểm $M, A, O, B$ cùng thuộc đường tròn đường kính $MO$.

b) *Nghĩ ngược:* $MA^2 = MH \cdot MO \Leftarrow \triangle MHA \backsim \triangle MAO$; $MA^2 = MC \cdot MD \Leftarrow \triangle MCA \backsim \triangle MAD$.

Vì $MA = MB$ và $OA = OB$ nên $OM$ là đường trung trực của $AB$, suy ra $OM \perp AB$ tại $H$. Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$, nên $\triangle MHA \backsim \triangle MAO$ (g.g), suy ra $MA^2 = MH \cdot MO$.

Góc $\widehat{ACD}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{ACD} = 90^\circ$; vì $C$ nằm giữa $M$ và $D$ nên $\widehat{MCA} = 90^\circ$. Hai tam giác $MCA$ và $MAD$ có $\widehat{MCA} = \widehat{MAD} = 90^\circ$ và chung góc $M$, nên $\triangle MCA \backsim \triangle MAD$ (g.g). Suy ra $\dfrac{MC}{MA} = \dfrac{MA}{MD}$, tức $MA^2 = MC \cdot MD$. Vậy $MA^2 = MH \cdot MO = MC \cdot MD$.

c) *Nghĩ ngược:* $IH \cdot IO = IM \cdot OH \Leftarrow$ hai vế cùng bằng $R^2 - R \cdot OH \Leftarrow OH \cdot OM = R^2$.

Hai tam giác vuông $OHA$ và $OAM$ có chung góc $O$, nên $\triangle OHA \backsim \triangle OAM$ (g.g), suy ra $OH \cdot OM = OA^2 = R^2$. Vì $OM > R$ nên $OH = \dfrac{R^2}{OM} < R = OI$; như vậy trên đoạn $OM$, điểm $H$ nằm giữa $O$ và $I$. Do đó $IH = R - OH$, $IO = R$ và $IM = OM - R$. Ta có
$$IH \cdot IO = (R - OH) \cdot R = R^2 - R \cdot OH,$$
$$IM \cdot OH = (OM - R) \cdot OH = OM \cdot OH - R \cdot OH = R^2 - R \cdot OH.$$
Vậy $IH \cdot IO = IM \cdot OH$.

*Cách khác.* Đổi góc qua bán kính: $\widehat{MAI} = 90^\circ - \widehat{OAI} = 90^\circ - \widehat{OIA} = \widehat{IAH}$, nên $AI$ là tia phân giác của $\widehat{MAH}$. Theo tính chất đường phân giác, $\dfrac{IH}{IM} = \dfrac{AH}{AM}$; mà $\triangle OHA \backsim \triangle OAM$ cho $\dfrac{AH}{AM} = \dfrac{OH}{OA} = \dfrac{OH}{IO}$. Từ đó cũng có $IH \cdot IO = IM \cdot OH$.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn tâm $O$. Hai tiếp tuyến tại $B$ và $C$ của đường tròn $(O)$ cắt nhau tại $M$; tia $AM$ cắt đường tròn $(O)$ tại điểm $D$.

a) Chứng minh tứ giác $OBMC$ nội tiếp được đường tròn.

b) Chứng minh $MB^2 = MD \cdot MA$.

c) Gọi $E$ là trung điểm của đoạn thẳng $AD$; tia $CE$ cắt đường tròn $(O)$ tại điểm $F$. Chứng minh $BF \parallel AM$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai tiếp tuyến tại B và C cắt nhau tại M, tia AM cắt đường tròn tại D. E là trung điểm AD, tia CE cắt đường tròn tại F.](/assets/img/hinh-vao-10/ct-4.svg)

::hint
Ý c): điểm $E$ cũng thuộc đường tròn đường kính $OM$. Hãy so sánh $\widehat{CEM}$ và $\widehat{CFB}$ qua cùng một góc $\widehat{COM}$.

::solution
a) Vì $MB$, $MC$ là tiếp tuyến nên $\widehat{OBM} = \widehat{OCM} = 90^\circ$. Hai tam giác vuông $OBM$ và $OCM$ có chung cạnh huyền $OM$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $OM$. Vậy tứ giác $OBMC$ nội tiếp đường tròn đường kính $OM$.

b) Tia $AM$ cắt đường tròn tại $D$ nên $MDA$ là một cát tuyến, $D$ nằm giữa $M$ và $A$. Theo Hệ thức 1 với tiếp tuyến $MB$, ta có $MD \cdot MA = MB^2$.

c) *Nghĩ ngược:* $BF \parallel AM \Leftarrow \widehat{CFB} = \widehat{CEM}$ (đồng vị) $\Leftarrow$ hai góc cùng bằng $\widehat{COM}$ $\Leftarrow E$ thuộc đường tròn đường kính $OM$.

Đường thẳng $OM$ là đường trung trực của $BC$. Nếu $AM$ đi qua $O$ thì $A$ nằm trên đường thẳng $OM$, khi đó $AB = AC$ trái với giả thiết. Vậy dây $AD$ không đi qua $O$. Tam giác $OAD$ cân tại $O$ có $OE$ là đường trung tuyến nên $OE \perp AD$, tức $\widehat{OEM} = 90^\circ$. Do đó $E$ cũng thuộc đường tròn đường kính $OM$, cùng với $B$ và $C$.

Trong đường tròn đường kính $OM$, hai góc nội tiếp $\widehat{CEM}$ và $\widehat{COM}$ cùng chắn cung nhỏ $CM$, nên $\widehat{CEM} = \widehat{COM}$. Theo tính chất hai tiếp tuyến cắt nhau, $OM$ là tia phân giác của $\widehat{BOC}$, nên $\widehat{COM} = \dfrac{\widehat{BOC}}{2}$.

Trong đường tròn $(O)$, điểm $F$ nằm trên cung lớn $BC$, nên góc nội tiếp $\widehat{CFB}$ bằng nửa góc ở tâm $\widehat{BOC}$. Do đó $\widehat{CFB} = \widehat{CEM}$.

Ba điểm $F, E, C$ thẳng hàng với $E$ nằm giữa $F$ và $C$, còn $B$ và $M$ nằm cùng phía đối với đường thẳng $FC$. Hai góc $\widehat{CFB}$ và $\widehat{CEM}$ ở vị trí đồng vị và bằng nhau, nên $FB \parallel EM$. Vậy $BF \parallel AM$.
:::

:::exercise
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O)$, hai đường cao $AD$ và $CE$. Tiếp tuyến của đường tròn $(O)$ tại $A$ cắt đường thẳng $BC$ tại $G$. Chứng minh rằng:

a) Tứ giác $AEDC$ nội tiếp.

b) $\dfrac{GB}{GC} = \dfrac{DB^2}{DE^2}$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao AD và CE. Tiếp tuyến tại A cắt đường thẳng BC tại G.](/assets/img/hinh-vao-10/ct-5.svg)

::hint
Ý b): tính riêng hai vế theo $\dfrac{AB}{AC}$. Vế trái dùng $GA^2 = GB \cdot GC$ và hai tam giác đồng dạng $GAB$, $GCA$; vế phải dùng hai tam giác đồng dạng $BDE$, $BAC$.

::solution
a) Vì $AD \perp BC$ và $CE \perp AB$ nên $\widehat{ADC} = \widehat{AEC} = 90^\circ$. Hai tam giác vuông $ADC$ và $AEC$ có chung cạnh huyền $AC$, nên $D$ và $E$ cùng thuộc đường tròn đường kính $AC$. Vậy tứ giác $AEDC$ nội tiếp.

b) *Nghĩ ngược:* $\dfrac{GB}{GC} = \dfrac{DB^2}{DE^2} \Leftarrow$ hai vế cùng bằng $\dfrac{AB^2}{AC^2} \Leftarrow \triangle GAB \backsim \triangle GCA$ và $\triangle BDE \backsim \triangle BAC$.

*Vế trái.* Điểm $G$ thuộc tiếp tuyến tại $A$ và khác $A$, nên $G$ nằm ngoài đường tròn; đường thẳng $GBC$ là một cát tuyến. Theo Hệ thức 1 với tiếp tuyến $GA$, ta có $GA^2 = GB \cdot GC$, hay $\dfrac{GA}{GB} = \dfrac{GC}{GA}$. Hai tam giác $GAB$ và $GCA$ có tỉ số ấy và chung góc $G$, nên $\triangle GAB \backsim \triangle GCA$ (c.g.c). Suy ra
$$\dfrac{GB}{GA} = \dfrac{GA}{GC} = \dfrac{AB}{CA}, \quad \text{do đó} \quad \dfrac{GB}{GC} = \dfrac{GB}{GA} \cdot \dfrac{GA}{GC} = \dfrac{AB^2}{AC^2}.$$

*Vế phải.* Hai tam giác vuông $BDA$ và $BEC$ có chung góc $B$, nên $\triangle BDA \backsim \triangle BEC$ (g.g), suy ra $\dfrac{BD}{BE} = \dfrac{BA}{BC}$, hay $\dfrac{BD}{BA} = \dfrac{BE}{BC}$. Hai tam giác $BDE$ và $BAC$ có tỉ số ấy và chung góc $B$, nên $\triangle BDE \backsim \triangle BAC$ (c.g.c). Suy ra $\dfrac{DE}{AC} = \dfrac{BD}{BA}$, tức $\dfrac{DB}{DE} = \dfrac{AB}{AC}$, nên $\dfrac{DB^2}{DE^2} = \dfrac{AB^2}{AC^2}$.

Vậy $\dfrac{GB}{GC} = \dfrac{DB^2}{DE^2}$.
:::

:::exercise
Cho đường tròn tâm $O$ đường kính $AB = 2R$. Gọi $C$ là trung điểm của $OA$; đường thẳng qua $C$ vuông góc với $OA$ cắt đường tròn tại hai điểm phân biệt $M$ và $N$. Trên cung nhỏ $BM$ lấy điểm $K$ ($K$ khác $B$ và $M$); trên tia $KN$ lấy điểm $I$ sao cho $KI = KM$. Gọi $H$ là giao điểm của $AK$ và $MN$. Chứng minh rằng:

a) Tứ giác $BCHK$ nội tiếp.

b) $AK \cdot AH = R^2$ và $NI = BK$.

![Đường tròn (O) đường kính AB, C là trung điểm OA, dây MN vuông góc với AB tại C. K thuộc cung nhỏ BM, I trên KN với KI bằng KM, AK cắt MN tại H.](/assets/img/hinh-vao-10/ct-6.svg)

::hint
Ý b) phần hai: tam giác $MOA$ đều, từ đó tam giác $MBN$ và tam giác $MKI$ cùng là tam giác đều. Hai tam giác bằng nhau cần tìm là $MKB$ và $MIN$.

::solution
a) Vì $MN \perp AB$ tại $C$ và $H$ thuộc $MN$ nên $\widehat{BCH} = 90^\circ$. Góc $\widehat{AKB}$ chắn nửa đường tròn nên $\widehat{AKB} = 90^\circ$; vì $H$ nằm trên đoạn $AK$ nên $\widehat{BKH} = 90^\circ$. Hai tam giác vuông $BCH$ và $BKH$ có chung cạnh huyền $BH$, nên $C$ và $K$ cùng thuộc đường tròn đường kính $BH$. Vậy tứ giác $BCHK$ nội tiếp.

b) *Nghĩ ngược:* $AK \cdot AH = R^2 \Leftarrow AK \cdot AH = AC \cdot AB \Leftarrow \triangle ACH \backsim \triangle AKB$.

Hai tam giác $ACH$ và $AKB$ có $\widehat{ACH} = \widehat{AKB} = 90^\circ$ và chung góc $A$, nên $\triangle ACH \backsim \triangle AKB$ (g.g). Suy ra $\dfrac{AC}{AK} = \dfrac{AH}{AB}$, tức $AK \cdot AH = AC \cdot AB = \dfrac{R}{2} \cdot 2R = R^2$.

*Nghĩ ngược:* $NI = BK \Leftarrow \triangle MIN = \triangle MKB$ (c.g.c) $\Leftarrow MI = MK$, $MN = MB$, $\widehat{IMN} = \widehat{KMB} \Leftarrow$ hai tam giác $MKI$ và $MBN$ đều.

*Tam giác $MBN$ đều.* Đường thẳng $MC$ vuông góc với $OA$ tại trung điểm $C$, nên $MA = MO = R = OA$; tam giác $MOA$ đều và $\widehat{MOC} = 60^\circ$. Tam giác $OMN$ cân tại $O$ có $OC \perp MN$, nên $C$ là trung điểm của $MN$ và $OC$ là tia phân giác của $\widehat{MON}$; do đó $\widehat{MON} = 120^\circ$. Góc nội tiếp $\widehat{MBN}$ chắn cung nhỏ $MN$ nên $\widehat{MBN} = \dfrac{\widehat{MON}}{2} = 60^\circ$. Mặt khác $AB$ là đường trung trực của $MN$ nên $BM = BN$. Tam giác cân $MBN$ có một góc $60^\circ$ nên là tam giác đều, suy ra $MB = MN$ và $\widehat{BMN} = 60^\circ$.

*Tam giác $MKI$ đều.* Hai điểm $K$ và $B$ nằm cùng phía đối với $MN$, nên hai góc nội tiếp $\widehat{MKN}$ và $\widehat{MBN}$ cùng chắn cung $MN$ và bằng nhau, tức $\widehat{MKI} = 60^\circ$. Tam giác $MKI$ cân tại $K$ ($KI = KM$) có một góc $60^\circ$ nên là tam giác đều, suy ra $MI = MK$ và $\widehat{KMI} = 60^\circ$.

Vì $\widehat{KMI} = \widehat{BMN} = 60^\circ$ nên $\widehat{KMB} = \widehat{IMN}$, vì cùng bằng $60^\circ - \widehat{BMI}$. Hai tam giác $MKB$ và $MIN$ có $MK = MI$, $\widehat{KMB} = \widehat{IMN}$ và $MB = MN$, nên $\triangle MKB = \triangle MIN$ (c.g.c). Vậy $NI = BK$.
:::

:::exercise
Từ điểm $A$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là tiếp điểm) và cát tuyến $ADE$ sao cho $AD < AE$.

a) Chứng minh bốn điểm $A, B, O, C$ cùng thuộc một đường tròn và xác định tâm $M$ của đường tròn này.

b) Trong đường tròn $(O)$ kẻ dây $BF \parallel DE$; $FC$ cắt $AE$ tại $I$. Chứng minh tứ giác $ABIC$ nội tiếp và $I$ là trung điểm của $DE$.

c) Gọi $G$ là giao điểm của $BC$ và $ED$. Chứng minh $AD \cdot GE = ID \cdot GA$.

![Từ A kẻ hai tiếp tuyến AB, AC và cát tuyến ADE tới đường tròn (O). Dây BF song song với DE, FC cắt AE tại I, BC cắt DE tại G.](/assets/img/hinh-vao-10/ct-7.svg)

::hint
Ý b): gọi $H$ là giao điểm của $AO$ và $BC$, $G$ là giao điểm của $BC$ và $DE$. Chứng minh $\widehat{AIC} = \widehat{ACB}$, rồi $AI \cdot AG = AC^2 = AH \cdot AO$ để có $\widehat{AIO} = 90^\circ$. Ý c): viết $GE = AE - AG$ và $ID = AI - AD$.

::solution
a) Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên bốn điểm $A, B, O, C$ cùng thuộc đường tròn tâm $M$ là trung điểm của $AO$, bán kính $\dfrac{AO}{2}$.

b) *Nghĩ ngược:* $I$ là trung điểm của $DE$ và $ABIC$ nội tiếp $\Leftarrow \widehat{AIO} = 90^\circ \Leftarrow \triangle AIO \backsim \triangle AHG \Leftarrow AI \cdot AG = AH \cdot AO = AC^2 \Leftarrow \triangle AIC \backsim \triangle ACG \Leftarrow \widehat{AIC} = \widehat{ACB}$.

Gọi $H$ là giao điểm của $AO$ và $BC$, $G$ là giao điểm của $BC$ và $DE$ (cũng là điểm $G$ ở ý c). Vì $OA$ là đường trung trực của $BC$ nên $OA \perp BC$ tại $H$.

*Bước 1: $\widehat{AIC} = \widehat{ACB}$.* Điểm $I$ nằm giữa $F$ và $C$; hai đường thẳng $FB$ và $IA$ song song, còn $B$ và $A$ nằm cùng phía đối với đường thẳng $FC$. Do đó $\widehat{BFC}$ và $\widehat{AIC}$ là hai góc đồng vị, nên $\widehat{AIC} = \widehat{BFC}$. Điểm $F$ nằm trên cung lớn $BC$, nên góc nội tiếp $\widehat{BFC} = \dfrac{\widehat{BOC}}{2} = \widehat{AOC}$ (vì $OA$ là tia phân giác của $\widehat{BOC}$). Trong hai tam giác vuông $ACO$ và $AHC$, ta có $\widehat{AOC} = 90^\circ - \widehat{CAO}$ và $\widehat{ACH} = 90^\circ - \widehat{CAH}$, nên $\widehat{AOC} = \widehat{ACB}$. Vậy $\widehat{AIC} = \widehat{ACB}$.

*Bước 2: $AI \cdot AG = AC^2$.* Điểm $G$ nằm giữa $A$ và $I$, nên hai tam giác $AIC$ và $ACG$ có chung góc $A$; thêm $\widehat{AIC} = \widehat{ACG}$ nên $\triangle AIC \backsim \triangle ACG$ (g.g). Suy ra $\dfrac{AI}{AC} = \dfrac{AC}{AG}$, tức $AI \cdot AG = AC^2$.

*Bước 3: $\widehat{AIO} = 90^\circ$.* Hai tam giác vuông $AHC$ và $ACO$ có chung góc $A$ nên $AH \cdot AO = AC^2$. Do đó $AI \cdot AG = AH \cdot AO$, hay $\dfrac{AI}{AO} = \dfrac{AH}{AG}$. Hai tam giác $AIO$ và $AHG$ có tỉ số ấy và chung góc $A$, nên $\triangle AIO \backsim \triangle AHG$ (c.g.c), suy ra $\widehat{AIO} = \widehat{AHG} = 90^\circ$.

Như vậy $I$ nhìn $AO$ dưới góc vuông, nên $I$ thuộc đường tròn đường kính $AO$ cùng với $B$ và $C$; tứ giác $ABIC$ nội tiếp. Ngoài ra $OI \perp DE$, mà tam giác $ODE$ cân tại $O$, nên đường cao $OI$ cũng là đường trung tuyến. Vậy $I$ là trung điểm của $DE$.

c) *Nghĩ ngược:* $AD \cdot GE = ID \cdot GA \Leftarrow AD \cdot AE - AD \cdot AG = AI \cdot AG - AD \cdot AG \Leftarrow AD \cdot AE = AI \cdot AG$.

Theo Hệ thức 1, $AD \cdot AE = AC^2$; theo ý b), $AI \cdot AG = AC^2$. Do đó $AD \cdot AE = AI \cdot AG$.

Điểm $G$ nằm giữa $A$ và $E$, nên $GE = AE - AG$; điểm $D$ nằm giữa $A$ và $I$ (vì $I$ là trung điểm của $DE$), nên $ID = AI - AD$. Vậy
$$AD \cdot GE = AD \cdot AE - AD \cdot AG = AI \cdot AG - AD \cdot AG = AG \cdot (AI - AD) = ID \cdot GA.$$
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn ($AB < AC$). Ba đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$.

a) Chứng minh tứ giác $BFEC$ nội tiếp. Xác định tâm $O$ của đường tròn ngoại tiếp tứ giác $BFEC$.

b) Gọi $I$ là trung điểm của $AH$. Chứng minh $IE$ là tiếp tuyến của đường tròn $(O)$.

c) Vẽ $CI$ cắt đường tròn $(O)$ tại $M$ ($M$ khác $C$); $EF$ cắt $AD$ tại $K$. Chứng minh ba điểm $B$, $K$, $M$ thẳng hàng.

![Tam giác nhọn ABC, ba đường cao AD, BE, CF cắt nhau tại H; đường tròn đường kính BC đi qua E, F. I là trung điểm AH, CI cắt đường tròn tại M, EF cắt AD tại K.](/assets/img/hinh-vao-10/ct-8.svg)

::hint
Ý b): $I$ là tâm đường tròn đi qua $A, E, H$; dùng hai tam giác cân $IAE$, $OEC$ và $\widehat{DAC} + \widehat{DCA} = 90^\circ$. Ý c): chứng minh $IK \cdot ID = IE^2 = IM \cdot IC$, rồi suy ra $\widehat{IMK} = 90^\circ$.

::solution
a) Vì $BE \perp AC$ và $CF \perp AB$ nên $\widehat{BEC} = \widehat{BFC} = 90^\circ$. Hai tam giác vuông $BEC$ và $BFC$ có chung cạnh huyền $BC$, nên $E$ và $F$ cùng thuộc đường tròn đường kính $BC$. Vậy tứ giác $BFEC$ nội tiếp đường tròn có tâm $O$ là trung điểm của $BC$.

b) *Nghĩ ngược:* $IE$ là tiếp tuyến $\Leftarrow \widehat{IEO} = 90^\circ \Leftarrow \widehat{IEA} + \widehat{OEC} = 90^\circ \Leftarrow \widehat{IAE} + \widehat{OCE} = 90^\circ$.

Tam giác $AEH$ vuông tại $E$ có $EI$ là đường trung tuyến ứng với cạnh huyền, nên $IE = IA = \dfrac{AH}{2}$. Tam giác $IAE$ cân tại $I$, suy ra $\widehat{IEA} = \widehat{IAE}$. Tam giác $OEC$ cân tại $O$ ($OE = OC$), suy ra $\widehat{OEC} = \widehat{OCE}$.

Tam giác $ADC$ vuông tại $D$ nên $\widehat{DAC} + \widehat{DCA} = 90^\circ$, tức $\widehat{IAE} + \widehat{OCE} = 90^\circ$. Do đó $\widehat{IEA} + \widehat{OEC} = 90^\circ$. Vì $E$ nằm giữa $A$ và $C$ nên $\widehat{IEA} + \widehat{IEO} + \widehat{OEC} = 180^\circ$, suy ra $\widehat{IEO} = 90^\circ$. Vậy $IE \perp OE$ tại $E$ thuộc đường tròn $(O)$, nên $IE$ là tiếp tuyến của đường tròn $(O)$.

c) *Nghĩ ngược:* $B, K, M$ thẳng hàng $\Leftarrow KM \perp IC$ và $BM \perp IC \Leftarrow \widehat{IMK} = 90^\circ \Leftarrow \triangle IKM \backsim \triangle ICD \Leftarrow IK \cdot ID = IM \cdot IC$.

*Bước 1: $IK \cdot ID = IE^2$.* Tương tự ý b), $IF = IA = IE$; lại có $OE = OF$. Vậy $I$ và $O$ cùng nằm trên đường trung trực của $EF$, nên $OI \perp EF$ tại trung điểm $T$ của $EF$. Hai tam giác vuông $ITE$ và $IEO$ có chung góc $I$, nên $\triangle ITE \backsim \triangle IEO$ (g.g), suy ra $IE^2 = IT \cdot IO$. Hai tam giác $ITK$ và $IDO$ có $\widehat{ITK} = \widehat{IDO} = 90^\circ$ và chung góc $I$, nên $\triangle ITK \backsim \triangle IDO$ (g.g), suy ra $\dfrac{IT}{ID} = \dfrac{IK}{IO}$, tức $IK \cdot ID = IT \cdot IO = IE^2$.

*Bước 2: $IM \cdot IC = IE^2$.* Theo ý b), $IE$ là tiếp tuyến của đường tròn $(O)$, còn $IMC$ là một cát tuyến với $M$ nằm giữa $I$ và $C$. Theo Hệ thức 1, $IM \cdot IC = IE^2$.

*Bước 3.* Từ hai bước trên, $IK \cdot ID = IM \cdot IC$, hay $\dfrac{IK}{IC} = \dfrac{IM}{ID}$. Hai tam giác $IKM$ và $ICD$ có tỉ số ấy và chung góc $I$, nên $\triangle IKM \backsim \triangle ICD$ (c.g.c). Suy ra $\widehat{IMK} = \widehat{IDC} = 90^\circ$, tức $KM \perp IC$.

Mặt khác, $\widehat{BMC}$ là góc nội tiếp chắn nửa đường tròn $(O)$ nên $BM \perp IC$. Qua điểm $M$ chỉ có một đường thẳng vuông góc với $IC$, nên hai đường thẳng $MK$ và $MB$ trùng nhau. Vậy ba điểm $B$, $K$, $M$ thẳng hàng.
:::

Gặp tiếp tuyến và cát tuyến, bạn hãy ghi ngay bên lề "bình phương tiếp tuyến bằng tích trên cát tuyến" và đánh dấu sẵn trung điểm của dây. Còn khi một góc "tiếp tuyến – dây" xuất hiện, chỉ cần nối thêm bán kính là góc ấy hiện ra thành một góc nội tiếp quen thuộc.

</div>
