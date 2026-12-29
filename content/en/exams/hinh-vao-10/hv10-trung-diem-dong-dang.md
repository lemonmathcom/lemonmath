---
title: "Grade 10 entrance geometry: midpoints from parallels and bisectors"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: proving midpoints with similar triangles, parallels and angle bisectors."
minutes: 90
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Ở ý cuối của nhiều đề thi vào 10, bạn sẽ gặp yêu cầu chứng minh một điểm là trung điểm của đoạn thẳng nằm trên một đường song song. Lời giải của dạng này gần như luôn đi qua hai chặng: tìm một cặp phân giác trong và ngoài để có hai tỉ số bằng nhau, rồi dùng định lí Thalès để biến hai tỉ số ấy thành hai đoạn thẳng. Khi đã quen với khuôn này, bạn sẽ thấy những ý cuối tưởng rất khó hóa ra khá gọn gàng.

## Hai bổ đề then chốt

:::theorem Bổ đề 1: đường cao là phân giác của tam giác có đỉnh là ba chân đường cao
Cho tam giác nhọn $ABC$ có ba đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Khi đó $FC$ là tia phân giác của góc $\widehat{EFD}$.

*Chứng minh.* Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$ và $F$ cùng thuộc đường tròn đường kính $BC$. Do đó $\widehat{EFC} = \widehat{EBC}$ (hai góc nội tiếp cùng chắn cung $EC$). Vì $\widehat{BFH} = \widehat{BDH} = 90^\circ$ nên $F$ và $D$ cùng thuộc đường tròn đường kính $BH$. Do đó $\widehat{CFD} = \widehat{HFD} = \widehat{HBD}$ (cùng chắn cung $HD$). Mà $\widehat{EBC}$ và $\widehat{HBD}$ là cùng một góc, nên $\widehat{EFC} = \widehat{CFD}$.
:::

Tương tự, $DA$ là tia phân giác của góc $\widehat{EDF}$ và $EB$ là tia phân giác của góc $\widehat{DEF}$.

:::theorem Bổ đề 2: phân giác trong và phân giác ngoài cho cùng một tỉ số
Cho tam giác $FMD$ có $FM \ne FD$ và điểm $B$ nằm giữa $M$, $D$ sao cho $FB$ là tia phân giác của góc $\widehat{MFD}$. Đường thẳng qua $F$ vuông góc với $FB$ cắt đường thẳng $MD$ tại $C$. Khi đó
$$\dfrac{BM}{BD} = \dfrac{CM}{CD} = \dfrac{FM}{FD}.$$

*Chứng minh.* Đẳng thức $\dfrac{BM}{BD} = \dfrac{FM}{FD}$ là tính chất đường phân giác trong tam giác $FMD$. Ta xét trường hợp $FM > FD$, khi đó $C$ nằm trên tia đối của tia $DM$ (trường hợp $FM < FD$ làm tương tự, chỉ cần đổi vai trò của $M$ và $D$).

Lấy điểm $E$ trên tia đối của tia $FM$. Vì $\widehat{BFC} = 90^\circ$ nên $\widehat{CFE} = 90^\circ - \widehat{MFB}$ và $\widehat{CFD} = 90^\circ - \widehat{BFD}$. Hai góc $\widehat{MFB}$ và $\widehat{BFD}$ bằng nhau, nên $\widehat{CFE} = \widehat{CFD}$.

Qua $D$ kẻ đường thẳng song song với $FM$, cắt $FC$ tại $Y$. Khi đó $\widehat{DYF} = \widehat{YFE}$ (so le trong), nên $\widehat{DYF} = \widehat{DFY}$. Tam giác $DFY$ cân tại $D$, tức $DY = DF$. Áp dụng hệ quả của định lí Thalès cho tam giác $CMF$ với $DY \parallel MF$:
$$\dfrac{CD}{CM} = \dfrac{DY}{MF} = \dfrac{DF}{MF}.$$
:::

Bổ đề 2 nói rằng hai điểm $B$ và $C$ chia đoạn $MD$ theo cùng một tỉ số, một điểm ở trong và một điểm ở ngoài. Hai đường thẳng $FB$ và $FC$ vuông góc với nhau, nên bạn chỉ cần nhìn ra một tia phân giác là đã có cả cặp.

## Cách làm

Muốn chứng minh $B$ là trung điểm của một đoạn $PQ$ song song với $AC$, bạn thường đi theo bốn bước:

- **Tìm một góc có hai tia phân giác vuông góc.** Trong tam giác có ba đường cao, đó là góc tại chân đường cao (Bổ đề 1), vì đường cao và cạnh tại đó vuông góc với nhau. Trong hình hai tiếp tuyến, đó là góc tại giao điểm $H$ của $OA$ và $BC$ (Ví dụ 2).
- **Viết hai tỉ số bằng nhau** theo Bổ đề 2, chẳng hạn $\dfrac{MB}{MC} = \dfrac{DB}{DC}$.
- **Dùng hệ quả của định lí Thalès hai lần** với đường song song đi qua $B$, để mỗi tỉ số trở thành tỉ số giữa một đoạn cần so sánh và cùng một đoạn $AC$.
- **Kết luận** $BP = BQ$. Nếu có thêm một đường thẳng vuông góc với $PQ$ tại $B$, bạn được ngay một tam giác cân.

:::tip Nghĩ ngược trước khi viết
Với ý "chứng minh $BP = BQ$", bạn thử viết ra nháp chuỗi: "$BP = BQ \Leftarrow \dfrac{BP}{AC} = \dfrac{BQ}{AC} \Leftarrow \dfrac{DB}{DC} = \dfrac{MB}{MC} \Leftarrow FB$, $FC$ là phân giác trong và ngoài của góc $\widehat{MFD}$". Khi chuỗi chạm tới một góc có hai tia vuông góc, phần còn lại chỉ là chép theo chiều xuôi.
:::

## Ví dụ minh họa

:::example
Cho tam giác $ABC$ có ba góc nhọn và $AB < AC$, nội tiếp đường tròn $(O)$. Hai đường cao $BE$, $CF$ cắt nhau tại $H$.

a) Chứng minh bốn điểm $B, F, E, C$ cùng thuộc một đường tròn.

b) Tia $EF$ cắt tia $CB$ tại $M$, tia $AH$ cắt $BC$ tại $D$. Đường thẳng đi qua $B$ và song song với $AC$ cắt tia $AD$ tại $P$, cắt đoạn $AM$ tại $Q$. Chứng minh $FC$ là tia phân giác của góc $\widehat{EFD}$ và $BP = BQ$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), hai đường cao BE, CF cắt nhau tại H, tia AH cắt BC tại D. Tia EF cắt tia CB tại M; đường thẳng qua B song song với AC cắt tia AD tại P và cắt đoạn AM tại Q.](/assets/img/hinh-vao-10/dd-1.svg)

**Lời giải.**

a) Vì $BE \perp AC$ và $CF \perp AB$ nên $\widehat{BEC} = \widehat{BFC} = 90^\circ$. Hai tam giác vuông $BEC$ và $BFC$ có chung cạnh huyền $BC$, nên $E$ và $F$ cùng thuộc đường tròn đường kính $BC$. Vậy bốn điểm $B, F, E, C$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $BP = BQ \Leftarrow \dfrac{BP}{AC} = \dfrac{BQ}{AC} \Leftarrow \dfrac{DB}{DC} = \dfrac{MB}{MC} \Leftarrow FB$ là phân giác của góc $\widehat{MFD}$ và $FC \perp FB$.

*Chứng minh $FC$ là tia phân giác của góc $\widehat{EFD}$.* Hai đường cao $BE$, $CF$ cắt nhau tại $H$ nên $H$ là trực tâm của tam giác $ABC$; do đó $AD \perp BC$. Theo ý a), $\widehat{EFC} = \widehat{EBC}$ (hai góc nội tiếp cùng chắn cung $EC$). Vì $\widehat{BFH} = \widehat{BDH} = 90^\circ$ nên $F$, $D$ thuộc đường tròn đường kính $BH$, suy ra $\widehat{CFD} = \widehat{HFD} = \widehat{HBD}$ (cùng chắn cung $HD$). Mà $\widehat{EBC} = \widehat{HBD}$, nên $\widehat{EFC} = \widehat{CFD}$. Vậy $FC$ là tia phân giác của góc $\widehat{EFD}$.

*Chứng minh $BP = BQ$.* Vì $M$ nằm trên tia đối của tia $FE$ và $\widehat{BFC} = 90^\circ$ nên $\widehat{MFB} = 90^\circ - \widehat{CFE}$. Vì $D$ nằm giữa $B$ và $C$ nên $\widehat{BFD} = 90^\circ - \widehat{CFD}$. Hai góc $\widehat{CFE}$ và $\widehat{CFD}$ bằng nhau, do đó $\widehat{MFB} = \widehat{BFD}$, tức $FB$ là tia phân giác của góc $\widehat{MFD}$, với $B$ nằm giữa $M$ và $D$.

Đường thẳng $FC$ vuông góc với $FB$ và cắt đường thẳng $MD$ tại $C$. Áp dụng Bổ đề 2 cho tam giác $FMD$, ta có $\dfrac{BM}{BD} = \dfrac{CM}{CD}$, hay $\dfrac{MB}{MC} = \dfrac{DB}{DC}$. $\quad (1)$

Vì $BP \parallel AC$, áp dụng hệ quả của định lí Thalès cho tam giác $DAC$ (với $P$ thuộc đường thẳng $DA$, $B$ thuộc đường thẳng $DC$), ta có $\dfrac{BP}{AC} = \dfrac{DB}{DC}$. Vì $BQ \parallel AC$, áp dụng hệ quả ấy cho tam giác $MAC$, ta có $\dfrac{BQ}{AC} = \dfrac{MB}{MC}$. Kết hợp với $(1)$, suy ra $\dfrac{BP}{AC} = \dfrac{BQ}{AC}$, tức $BP = BQ$.
:::

Ở ví dụ thứ hai, cặp phân giác không đến từ ba đường cao mà đến từ một đẳng thức tích quen thuộc trong hình hai tiếp tuyến. Kết quả của ý c) dưới đây chính là chiếc chìa khóa cho bài luyện cuối trang.

:::example
Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Từ $A$ kẻ hai tiếp tuyến $AB$, $AC$ với đường tròn ($B$, $C$ là các tiếp điểm); gọi $H$ là giao điểm của $OA$ và $BC$. Vẽ đường kính $BD$; đoạn $AD$ cắt đường tròn $(O)$ tại điểm thứ hai $E$. Kẻ $OI$ vuông góc với $DE$ tại $I$.

a) Chứng minh năm điểm $A, B, O, I, C$ cùng thuộc một đường tròn.

b) Chứng minh $AB^2 = AE \cdot AD = AH \cdot AO$.

c) Chứng minh $HC$ là tia phân giác của góc $\widehat{DHE}$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Đường kính BD, đoạn AD cắt đường tròn tại E, I là chân đường vuông góc kẻ từ O tới DE. Hai đoạn HE và HD tạo với HC hai góc bằng nhau.](/assets/img/hinh-vao-10/dd-2.svg)

**Lời giải.**

a) Vì $AB$, $AC$ là các tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Theo cách vẽ, $\widehat{AIO} = 90^\circ$. Ba tam giác vuông $ABO$, $ACO$, $AIO$ có chung cạnh huyền $AO$, nên $B$, $C$, $I$ cùng thuộc đường tròn đường kính $AO$. Vậy năm điểm $A, B, O, I, C$ cùng thuộc đường tròn đường kính $AO$.

b) *Nghĩ ngược:* $AB^2 = AE \cdot AD \Leftarrow \triangle AEB \backsim \triangle ABD \Leftarrow BE \perp AD$.

Góc $\widehat{BED}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{BED} = 90^\circ$, tức $BE \perp AD$. Hai tam giác $AEB$ và $ABD$ có $\widehat{AEB} = \widehat{ABD} = 90^\circ$ và chung góc $A$, nên $\triangle AEB \backsim \triangle ABD$ (g.g). Suy ra $\dfrac{AE}{AB} = \dfrac{AB}{AD}$, tức $AB^2 = AE \cdot AD$.

Vì $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC$ nên $OA$ là đường trung trực của $BC$, suy ra $OA \perp BC$ tại $H$. Hai tam giác vuông $AHB$ và $ABO$ có chung góc $A$ nên $\triangle AHB \backsim \triangle ABO$ (g.g), suy ra $AB^2 = AH \cdot AO$. Vậy $AB^2 = AE \cdot AD = AH \cdot AO$.

c) *Nghĩ ngược:* $HC$ là phân giác $\Leftarrow \widehat{AHE} = \widehat{OHD} \Leftarrow$ cả hai cùng bằng $\widehat{ADO} \Leftarrow$ hai cặp tam giác đồng dạng suy từ $AE \cdot AD = AH \cdot AO$.

Từ ý b), $AE \cdot AD = AH \cdot AO$, nên $\dfrac{AE}{AO} = \dfrac{AH}{AD}$. Hai tam giác $AEH$ và $AOD$ có tỉ số ấy và chung góc $A$, nên $\triangle AEH \backsim \triangle AOD$ (c.g.c). Suy ra $\widehat{AHE} = \widehat{ADO}$. $\quad (1)$

Cũng từ đẳng thức trên, $\dfrac{AH}{AE} = \dfrac{AD}{AO}$, nên $\triangle AHD \backsim \triangle AEO$ (c.g.c), suy ra $\widehat{AHD} = \widehat{AEO}$. Vì $H$ nằm giữa $A$ và $O$, còn $E$ nằm giữa $A$ và $D$, ta có
$$\widehat{OHD} = 180^\circ - \widehat{AHD} = 180^\circ - \widehat{AEO} = \widehat{OED}.$$
Tam giác $OED$ cân tại $O$ nên $\widehat{OED} = \widehat{ODE} = \widehat{ADO}$. Kết hợp với $(1)$, ta được $\widehat{OHD} = \widehat{AHE}$. $\quad (2)$

Vì $OA \perp BC$ nên $\widehat{AHC} = \widehat{OHC} = 90^\circ$. Điểm $E$ thuộc cung nhỏ $BC$ nên tia $HE$ nằm giữa hai tia $HA$, $HC$; điểm $D$ thuộc cung lớn $BC$ và nằm cùng phía với $C$ đối với $OA$, nên tia $HD$ nằm giữa hai tia $HO$, $HC$. Do đó
$$\widehat{EHC} = 90^\circ - \widehat{AHE}, \qquad \widehat{DHC} = 90^\circ - \widehat{OHD}.$$
Từ $(2)$ suy ra $\widehat{EHC} = \widehat{DHC}$. Vậy $HC$ là tia phân giác của góc $\widehat{DHE}$.
:::

:::warning Chỗ dễ trượt
Ở Ví dụ 1, đề cho $FC$ là phân giác của góc $\widehat{EFD}$, nhưng Bổ đề 2 lại cần phân giác **trong** của tam giác $FMD$, tức tia $FB$. Nhiều bạn áp dụng tính chất đường phân giác ngay cho $FC$ trong tam giác $FED$ và đi lạc. Bạn nhớ xác định rõ: tam giác nào, phân giác tại đỉnh nào, chân phân giác nằm giữa hai điểm nào.
:::

## Bài luyện tập

Bốn bài dưới đây xếp từ quen đến khó dần. Bài 1 và bài 2 dùng đúng khuôn của Ví dụ 1, còn bài 4 cần đến kết quả của Ví dụ 2.

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$, các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$.

a) Chứng minh các tứ giác $BDHF$ và $BCEF$ nội tiếp.

b) Chứng minh $FC$ là tia phân giác của góc $\widehat{EFD}$.

c) Hai đường thẳng $EF$ và $BC$ cắt nhau tại $M$. Đường thẳng đi qua $B$ và song song với $AC$ cắt $AM$ tại $I$ và cắt $AH$ tại $K$. Chứng minh tam giác $HIK$ cân.

![Tam giác nhọn ABC với ba đường cao AD, BE, CF cắt nhau tại H. Đường thẳng EF cắt BC tại M; đường thẳng qua B song song với AC cắt AM tại I và cắt AH tại K.](/assets/img/hinh-vao-10/dd-3.svg)

::hint
Ý c): làm như Ví dụ 1 để có $BI = BK$, rồi để ý rằng $HB \perp AC$ nên $HB$ vuông góc với $IK$ tại trung điểm $B$.

::solution
a) Vì $\widehat{BFH} = \widehat{BDH} = 90^\circ$ nên $F$ và $D$ cùng thuộc đường tròn đường kính $BH$; vậy tứ giác $BDHF$ nội tiếp. Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$ và $F$ cùng thuộc đường tròn đường kính $BC$; vậy tứ giác $BCEF$ nội tiếp.

b) Trong đường tròn đường kính $BC$, $\widehat{EFC} = \widehat{EBC}$ (cùng chắn cung $EC$). Trong đường tròn đường kính $BH$, $\widehat{HFD} = \widehat{HBD}$ (cùng chắn cung $HD$). Mà $\widehat{EBC} = \widehat{HBD}$ và $\widehat{HFD} = \widehat{CFD}$, nên $\widehat{EFC} = \widehat{CFD}$. Vậy $FC$ là tia phân giác của góc $\widehat{EFD}$.

c) *Nghĩ ngược:* $HI = HK \Leftarrow HB$ là đường trung trực của $IK \Leftarrow BI = BK$ và $HB \perp IK \Leftarrow \dfrac{MB}{MC} = \dfrac{DB}{DC}$.

Vì $AB < AC$ nên $M$ nằm trên tia đối của tia $BC$ và $F$ nằm giữa $M$, $E$. Vì $\widehat{BFC} = 90^\circ$, ta có $\widehat{MFB} = 90^\circ - \widehat{CFE}$ và $\widehat{BFD} = 90^\circ - \widehat{CFD}$. Theo ý b), hai góc này bằng nhau, nên $FB$ là tia phân giác của góc $\widehat{MFD}$, với $B$ nằm giữa $M$ và $D$. Đường thẳng $FC$ vuông góc với $FB$ tại $F$, nên theo Bổ đề 2 cho tam giác $FMD$, ta có $\dfrac{MB}{MC} = \dfrac{DB}{DC}$.

Vì $BI \parallel AC$, hệ quả của định lí Thalès trong tam giác $MAC$ cho $\dfrac{BI}{AC} = \dfrac{MB}{MC}$. Vì $BK \parallel AC$, hệ quả ấy trong tam giác $DAC$ cho $\dfrac{BK}{AC} = \dfrac{DB}{DC}$. Do đó $BI = BK$, tức $B$ là trung điểm của $IK$.

Vì $BE \perp AC$ và $IK \parallel AC$ nên $HB \perp IK$ tại $B$. Như vậy $HB$ là đường trung trực của $IK$, suy ra $HI = HK$. Vậy tam giác $HIK$ cân tại $H$.
:::

Bài tiếp theo hỏi thẳng ý cuối, không còn các ý gợi mở. Trước khi mở gợi ý, bạn thử tự dựng lại chuỗi ý a), b) của bài 1.

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O)$, các đường cao $AD$, $BE$, $CF$ cắt nhau tại $H$. Hai đường thẳng $EF$ và $BC$ cắt nhau tại $M$. Đường thẳng đi qua $B$ và song song với $AC$ cắt $AM$, $AH$ lần lượt tại $I$, $K$. Chứng minh $HI = HK$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), ba đường cao AD, BE, CF cắt nhau tại H. EF cắt BC tại M; đường thẳng qua B song song với AC cắt AM tại I và cắt AH tại K.](/assets/img/hinh-vao-10/dd-4.svg)

::hint
Ba bước: $FC$ là phân giác của góc $\widehat{EFD}$ (Bổ đề 1), $FB$ là phân giác của góc $\widehat{MFD}$ nên $\dfrac{MB}{MC} = \dfrac{DB}{DC}$ (Bổ đề 2), rồi dùng hệ quả của định lí Thalès để có $BI = BK$.

::solution
*Nghĩ ngược:* $HI = HK \Leftarrow HB$ là đường trung trực của $IK \Leftarrow BI = BK \Leftarrow \dfrac{MB}{MC} = \dfrac{DB}{DC} \Leftarrow FB$ là phân giác của góc $\widehat{MFD} \Leftarrow FC$ là phân giác của góc $\widehat{EFD}$.

*Bước 1: $FC$ là tia phân giác của góc $\widehat{EFD}$.* Vì $\widehat{BEC} = \widehat{BFC} = 90^\circ$ nên $E$, $F$ thuộc đường tròn đường kính $BC$, suy ra $\widehat{EFC} = \widehat{EBC}$ (cùng chắn cung $EC$). Vì $\widehat{BFH} = \widehat{BDH} = 90^\circ$ nên $F$, $D$ thuộc đường tròn đường kính $BH$, suy ra $\widehat{CFD} = \widehat{HFD} = \widehat{HBD}$ (cùng chắn cung $HD$). Mà $\widehat{EBC} = \widehat{HBD}$, nên $\widehat{EFC} = \widehat{CFD}$.

*Bước 2: $\dfrac{MB}{MC} = \dfrac{DB}{DC}$.* Vì $AB < AC$ nên $M$ nằm trên tia đối của tia $BC$ và $F$ nằm giữa $M$, $E$. Do $\widehat{BFC} = 90^\circ$, ta có $\widehat{MFB} = 90^\circ - \widehat{CFE} = 90^\circ - \widehat{CFD} = \widehat{BFD}$. Vậy $FB$ là tia phân giác của góc $\widehat{MFD}$ ($B$ nằm giữa $M$ và $D$), còn $FC \perp FB$. Theo Bổ đề 2 cho tam giác $FMD$, $\dfrac{BM}{BD} = \dfrac{CM}{CD}$, tức $\dfrac{MB}{MC} = \dfrac{DB}{DC}$.

*Bước 3: $HI = HK$.* Vì $BI \parallel AC$ và $BK \parallel AC$, hệ quả của định lí Thalès trong hai tam giác $MAC$ và $DAC$ cho
$$\dfrac{BI}{AC} = \dfrac{MB}{MC} = \dfrac{DB}{DC} = \dfrac{BK}{AC}.$$
Do đó $BI = BK$. Mặt khác $HB \perp AC$ (vì $BE$ là đường cao) và $IK \parallel AC$, nên $HB \perp IK$ tại trung điểm $B$ của $IK$. Vậy $HB$ là đường trung trực của $IK$, suy ra $HI = HK$.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$). Đường tròn $(O)$ đường kính $BC$ cắt các cạnh $AB$, $AC$ lần lượt tại $F$ và $E$ ($F$ khác $B$, $E$ khác $C$). $BE$ cắt $CF$ tại $H$; đường thẳng $AH$ cắt $EF$ và $BC$ lần lượt tại $I$ và $D$. Đường thẳng đi qua $I$ và song song với $BC$ cắt $AB$, $BE$ lần lượt tại $P$, $Q$. Tia $AQ$ cắt $BC$ tại $K$.

a) Chứng minh các tứ giác $AEHF$ và $ACDF$ nội tiếp.

b) Chứng minh $\dfrac{HI}{HD} = \dfrac{FI}{FD}$ và $D$ là trung điểm của $BK$.

![Tam giác ABC, đường tròn (O) đường kính BC cắt AB tại F, cắt AC tại E. BE cắt CF tại H; AH cắt EF tại I, cắt BC tại D. Đường thẳng qua I song song với BC cắt AB, BE tại P, Q; tia AQ cắt BC tại K.](/assets/img/hinh-vao-10/dd-5.svg)

::hint
Ý b): chứng minh $FH$ là phân giác của góc $\widehat{IFD}$, rồi dùng Bổ đề 2 cho tam giác $FID$ với cặp phân giác $FH$, $FA$. Để có $BD = DK$, hãy so $IQ$ với $BD$ (qua điểm $H$) và với $DK$ (qua điểm $A$).

::solution
a) Vì $E$, $F$ thuộc đường tròn đường kính $BC$ nên $\widehat{BEC} = \widehat{BFC} = 90^\circ$, suy ra $\widehat{AEH} = \widehat{AFH} = 90^\circ$. Hai tam giác vuông $AEH$, $AFH$ có chung cạnh huyền $AH$, nên tứ giác $AEHF$ nội tiếp đường tròn đường kính $AH$.

Hai đường cao $BE$, $CF$ của tam giác $ABC$ cắt nhau tại $H$, nên $H$ là trực tâm và $AD \perp BC$. Như vậy $\widehat{ADC} = \widehat{AFC} = 90^\circ$, nên tứ giác $ACDF$ nội tiếp đường tròn đường kính $AC$.

b) *Nghĩ ngược:* $\dfrac{HI}{HD} = \dfrac{FI}{FD} \Leftarrow FH$ là phân giác của góc $\widehat{IFD} \Leftarrow \widehat{EFC} = \widehat{CFD}$.

Trong đường tròn $(O)$, $\widehat{EFC} = \widehat{EBC}$ (cùng chắn cung $EC$). Trong đường tròn đường kính $AC$, $\widehat{CFD} = \widehat{CAD}$ (cùng chắn cung $CD$). Tam giác $BEC$ vuông tại $E$ nên $\widehat{EBC} = 90^\circ - \widehat{ACB}$; tam giác $ADC$ vuông tại $D$ nên $\widehat{CAD} = 90^\circ - \widehat{ACB}$. Do đó $\widehat{EFC} = \widehat{CFD}$, tức $FH$ là tia phân giác của góc $\widehat{IFD}$ (vì $I$ thuộc đoạn $FE$, $H$ thuộc đoạn $FC$). Trong tam giác $FID$ có $H$ nằm giữa $I$ và $D$, tính chất đường phân giác cho $\dfrac{HI}{HD} = \dfrac{FI}{FD}$. $\quad (1)$

*Nghĩ ngược:* $DB = DK \Leftarrow \dfrac{IQ}{DB} = \dfrac{IQ}{DK} \Leftarrow \dfrac{HI}{HD} = \dfrac{AI}{AD}$.

Vì $CF \perp AB$ nên $FA \perp FH$, và $A$ nằm trên đường thẳng $ID$. Theo Bổ đề 2 cho tam giác $FID$, ta có $\dfrac{AI}{AD} = \dfrac{FI}{FD}$. Kết hợp với $(1)$: $\dfrac{HI}{HD} = \dfrac{AI}{AD}$. $\quad (2)$

Vì $IQ \parallel BD$, với $Q$ thuộc đường thẳng $HB$ và $I$ thuộc đường thẳng $HD$, hệ quả của định lí Thalès cho $\dfrac{IQ}{BD} = \dfrac{HI}{HD}$. Trong tam giác $ADK$ có $IQ \parallel DK$, hệ quả ấy cho $\dfrac{IQ}{DK} = \dfrac{AI}{AD}$. Từ $(2)$ suy ra $\dfrac{IQ}{BD} = \dfrac{IQ}{DK}$, tức $BD = DK$. Hai điểm $B$ và $K$ nằm về hai phía của $D$ trên đường thẳng $BC$, nên $D$ là trung điểm của $BK$.
:::

:::exercise
Cho điểm $A$ nằm ngoài đường tròn $(O)$. Qua $A$ kẻ hai tiếp tuyến $AB$ và $AC$ với đường tròn ($B$, $C$ là các tiếp điểm). Kẻ đường kính $CF$; đoạn $AF$ cắt đường tròn $(O)$ tại điểm thứ hai $E$.

a) Chứng minh tứ giác $ABOC$ nội tiếp.

b) Gọi $H$ là giao điểm của $AO$ và $BC$. Chứng minh $BA^2 = AE \cdot AF$.

c) Đường thẳng đi qua $E$ và song song với $BF$ cắt đường thẳng $BC$ tại $K$. Đường thẳng $AK$ cắt đường thẳng $BF$ tại $M$. Chứng minh $MC = 2HF$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O), OA cắt BC tại H. Đường kính CF, AF cắt đường tròn tại E. Đường thẳng qua E song song với BF cắt BC tại K, AK cắt đường thẳng BF tại M.](/assets/img/hinh-vao-10/dd-6.svg)

::hint
Ý c): chứng minh $F$ là trung điểm của $BM$, khi đó $HF$ là đường trung bình của tam giác $BCM$. Làm như Ví dụ 2 để có $HB$ là phân giác của góc $\widehat{EHF}$ và $\dfrac{HE}{HF} = \dfrac{AE}{AF}$; sau đó so sánh $EK$ với $BF$ và với $FM$.

::solution
a) Vì $AB$, $AC$ là các tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$, $ACO$ có chung cạnh huyền $AO$, nên tứ giác $ABOC$ nội tiếp đường tròn đường kính $AO$.

b) Góc $\widehat{CEF}$ là góc nội tiếp chắn nửa đường tròn nên $CE \perp AF$. Hai tam giác $AEC$ và $ACF$ có $\widehat{AEC} = \widehat{ACF} = 90^\circ$ và chung góc $A$, nên $\triangle AEC \backsim \triangle ACF$ (g.g), suy ra $AC^2 = AE \cdot AF$. Mà $AB = AC$ (tính chất hai tiếp tuyến cắt nhau), nên $BA^2 = AE \cdot AF$.

c) *Nghĩ ngược:* $MC = 2HF \Leftarrow F$ là trung điểm của $BM \Leftarrow FM = BF \Leftarrow \dfrac{EK}{FM} = \dfrac{EK}{BF} \Leftarrow \dfrac{AE}{AF} = \dfrac{HE}{HF}$ và $\triangle HKE \backsim \triangle HBF$.

*Bước 1: hai cặp tam giác đồng dạng.* Như ở Ví dụ 2, $OA \perp BC$ tại $H$ và hai tam giác vuông $AHB$, $ABO$ đồng dạng, nên $AH \cdot AO = AB^2 = AE \cdot AF$. Từ $\dfrac{AE}{AO} = \dfrac{AH}{AF}$ và chung góc $A$ ta có $\triangle AEH \backsim \triangle AOF$ (c.g.c); từ $\dfrac{AH}{AE} = \dfrac{AF}{AO}$ và chung góc $A$ ta có $\triangle AHF \backsim \triangle AEO$ (c.g.c). Suy ra
$$\widehat{AHE} = \widehat{AFO}, \quad \dfrac{HE}{OF} = \dfrac{AE}{AO}, \qquad \widehat{AHF} = \widehat{AEO}, \quad \dfrac{HF}{OE} = \dfrac{AF}{AO}.$$
Vì $OE = OF$, chia hai tỉ số về độ dài cho nhau ta được $\dfrac{HE}{HF} = \dfrac{AE}{AF}$. $\quad (1)$

*Bước 2: $HB$ là tia phân giác của góc $\widehat{EHF}$.* Vì $H$ nằm giữa $A$ và $O$, $E$ nằm giữa $A$ và $F$, ta có
$$\widehat{OHF} = 180^\circ - \widehat{AHF} = 180^\circ - \widehat{AEO} = \widehat{OEF}.$$
Tam giác $OEF$ cân tại $O$ nên $\widehat{OEF} = \widehat{OFE} = \widehat{AFO} = \widehat{AHE}$. Vậy $\widehat{OHF} = \widehat{AHE}$. Điểm $E$ thuộc cung nhỏ $BC$, điểm $F$ thuộc cung lớn $BC$, cả hai nằm cùng phía với $B$ đối với $OA$. Do $\widehat{AHB} = \widehat{OHB} = 90^\circ$, suy ra $\widehat{EHB} = 90^\circ - \widehat{AHE} = 90^\circ - \widehat{OHF} = \widehat{FHB}$.

*Bước 3: $FM = BF$.* Góc $\widehat{CBF}$ chắn nửa đường tròn nên $BF \perp BC$; mà $EK \parallel BF$ nên $EK \perp BC$ tại $K$, với $K$ nằm trên đoạn $HB$. Hai tam giác $HKE$ và $HBF$ có $\widehat{HKE} = \widehat{HBF} = 90^\circ$ và $\widehat{EHK} = \widehat{FHB}$, nên $\triangle HKE \backsim \triangle HBF$ (g.g). Kết hợp với $(1)$:
$$\dfrac{EK}{BF} = \dfrac{HE}{HF} = \dfrac{AE}{AF}.$$
Mặt khác $A, E, F$ thẳng hàng, $A, K, M$ thẳng hàng và $EK \parallel FM$, nên theo hệ quả của định lí Thalès, $\dfrac{EK}{FM} = \dfrac{AE}{AF}$. Do đó $FM = BF$. Điểm $M$ khác $B$ (vì $K$ khác $B$), nên $F$ là trung điểm của $BM$.

*Bước 4: kết luận.* Trong tam giác $BCM$, $H$ là trung điểm của $BC$ (vì $OA$ là đường trung trực của $BC$) và $F$ là trung điểm của $BM$. Vậy $HF$ là đường trung bình của tam giác $BCM$, suy ra $MC = 2HF$.
:::

Cả sáu bài trên đều xoay quanh một ý giản dị: hai tia phân giác vuông góc cho hai tỉ số bằng nhau, còn đường song song biến hai tỉ số ấy thành hai đoạn thẳng. Lần tới gặp yêu cầu chứng minh trung điểm trên một đường song song, bạn hãy thử tìm ngay góc có hai tia vuông góc ấy trong hình nhé.

</div>
