---
title: "Grade 10 entrance geometry: mixed problems (part 2)"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: more mixed problems with full solutions."
minutes: 300
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Ở các đề thi vào 10, bài hình hiếm khi chỉ thuộc về một mô hình duy nhất. Một đề có thể mở đầu bằng hai tiếp tuyến, đi qua một cặp tam giác đồng dạng rồi kết thúc bằng một bộ ba điểm thẳng hàng. Trang này gom 21 bài như thế, để bạn luyện thói quen nhìn ra những mô hình quen đang nằm lẫn trong một hình vẽ mới.

## Trước khi bắt đầu

Đây là phần tiếp theo của trang [Bài tổng hợp (phần 1)](lesson:hv10-tong-hop-1), nên mọi công cụ vẫn là hộp công cụ quen thuộc của cả bộ chuyên đề. Với mỗi ý, bạn hãy dừng lại vài giây ở điều cần chứng minh và hỏi: "muốn có điều này thì ngay trước đó mình cần gì?". Khi chuỗi câu hỏi ấy chạm tới giả thiết hoặc một ý đã làm, lời giải gần như đã nằm sẵn trên nháp.

## Ví dụ minh họa

:::example
Cho đường tròn $(O)$ đường kính $AB$. Qua $A$ kẻ tiếp tuyến $Ax$ của đường tròn. Lấy điểm $M$ trên $Ax$ ($M$ khác $A$) và kẻ tiếp tuyến $MC$ với đường tròn ($C$ là tiếp điểm). Gọi $H$ là giao điểm của $OM$ và $AC$. Đường thẳng $MB$ cắt đường tròn tại điểm thứ hai $D$ ($D$ nằm giữa $M$ và $B$).

a) Chứng minh $OM \perp AC$ tại $H$.

b) Chứng minh $MD \cdot MB = MH \cdot MO$ và $\widehat{MHD} = \widehat{MBA}$.

c) Gọi $K$ là trung điểm của $BD$. Tiếp tuyến tại $B$ của đường tròn $(O)$ cắt đường thẳng $OK$ tại $E$. Chứng minh ba điểm $A, E, C$ thẳng hàng.

![Đường tròn (O) đường kính AB, tiếp tuyến Ax tại A. Từ M trên Ax kẻ tiếp tuyến MC; OM cắt AC tại H; MB cắt đường tròn tại D, K là trung điểm BD; tiếp tuyến tại B cắt OK tại E.](/assets/img/hinh-vao-10/g2-1.svg)

**Lời giải.**

a) Vì $MA = MC$ (tính chất hai tiếp tuyến cắt nhau) và $OA = OC$ nên $M$ và $O$ cùng nằm trên đường trung trực của $AC$. Do đó $OM$ là đường trung trực của $AC$, tức $OM \perp AC$ tại $H$ (và $H$ là trung điểm của $AC$).

b) *Nghĩ ngược:* $MD \cdot MB = MH \cdot MO \Leftarrow$ cả hai tích cùng bằng $MA^2$ $\Leftarrow$ hai cặp tam giác vuông đồng dạng.

Góc $\widehat{ADB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{ADB} = 90^\circ$, tức $AD \perp MB$. Hai tam giác $MDA$ và $MAB$ có $\widehat{MDA} = \widehat{MAB} = 90^\circ$ và chung góc $M$, nên $\triangle MDA \backsim \triangle MAB$ (g.g). Suy ra $\dfrac{MD}{MA} = \dfrac{MA}{MB}$, tức $MD \cdot MB = MA^2$.

Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $\triangle MHA \backsim \triangle MAO$ (g.g), suy ra $MH \cdot MO = MA^2$. Vậy $MD \cdot MB = MH \cdot MO$.

Từ đẳng thức này ta có $\dfrac{MH}{MB} = \dfrac{MD}{MO}$. Hai tam giác $MHD$ và $MBO$ có tỉ số ấy và chung góc $\widehat{DMH}$, nên $\triangle MHD \backsim \triangle MBO$ (c.g.c). Suy ra $\widehat{MHD} = \widehat{MBO} = \widehat{MBA}$.

c) *Nghĩ ngược:* $A, E, C$ thẳng hàng $\Leftarrow$ giao điểm $E'$ của $OK$ và $AC$ nằm trên tiếp tuyến tại $B$ $\Leftarrow \widehat{OBE'} = 90^\circ \Leftarrow \triangle OKB \backsim \triangle OBE' \Leftarrow OK \cdot OE' = OB^2$.

Gọi $E'$ là giao điểm của đường thẳng $OK$ với đường thẳng $AC$. Tam giác $OBD$ cân tại $O$ có $OK$ là đường trung tuyến nên $OK \perp BD$, tức $\widehat{OKM} = 90^\circ$. Theo ý a), $\widehat{OHE'} = 90^\circ$. Hai tam giác $OKM$ và $OHE'$ có góc vuông tại $K$, tại $H$ và chung góc $O$, nên $\triangle OKM \backsim \triangle OHE'$ (g.g). Suy ra $\dfrac{OK}{OH} = \dfrac{OM}{OE'}$, tức $OK \cdot OE' = OH \cdot OM$.

Hai tam giác vuông $OHA$ và $OAM$ có chung góc $O$ nên $OH \cdot OM = OA^2 = OB^2$. Do đó $OK \cdot OE' = OB^2$, hay $\dfrac{OK}{OB} = \dfrac{OB}{OE'}$.

Hai tam giác $OKB$ và $OBE'$ có tỉ số ấy và chung góc $\widehat{KOB}$, nên $\triangle OKB \backsim \triangle OBE'$ (c.g.c). Suy ra $\widehat{OBE'} = \widehat{OKB} = 90^\circ$, tức $E'$ nằm trên tiếp tuyến tại $B$. Như vậy $E'$ vừa thuộc đường thẳng $OK$ vừa thuộc tiếp tuyến tại $B$, nên $E'$ trùng với $E$. Vì $E'$ thuộc đường thẳng $AC$ nên ba điểm $A, E, C$ thẳng hàng.
:::

Ý c) vừa rồi dùng một cách làm rất đáng nhớ: muốn chứng minh ba điểm thẳng hàng, ta gọi giao điểm của hai đường rồi chứng minh giao điểm ấy chính là điểm đề cho. Ở ví dụ thứ hai, bạn sẽ gặp thêm một cách khác: chỉ ra hai tia trùng nhau nhờ hai góc bằng nhau.

:::example
Cho tam giác nhọn $ABC$ ($AB < AC$) nội tiếp đường tròn $(O)$. Kẻ đường cao $BH$ của tam giác ($H$ thuộc $AC$) và đường kính $AD$. Đường thẳng qua $B$ vuông góc với $AD$ tại $E$ cắt cạnh $AC$ tại $G$.

a) Chứng minh tứ giác $AHEB$ nội tiếp.

b) Gọi $M$ là trung điểm của $BC$. Chứng minh tam giác $BMH$ cân và ba điểm $H, E, M$ thẳng hàng.

c) Chứng minh $\dfrac{BC}{HE} - \dfrac{HC}{HG} = 1$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), AB nhỏ hơn AC, đường cao BH, đường kính AD. Đường thẳng qua B vuông góc với AD tại E cắt AC tại G; M là trung điểm BC.](/assets/img/hinh-vao-10/g2-2.svg)

**Lời giải.**

a) Vì $BH \perp AC$ và $BE \perp AD$ nên $\widehat{AHB} = \widehat{AEB} = 90^\circ$. Hai tam giác vuông $AHB$ và $AEB$ có chung cạnh huyền $AB$, nên $H$ và $E$ cùng thuộc đường tròn đường kính $AB$. Vậy tứ giác $AHEB$ nội tiếp.

b) *Nghĩ ngược:* $H, E, M$ thẳng hàng $\Leftarrow \widehat{EHC} = \widehat{MHC} \Leftarrow$ cả hai góc cùng bằng $\widehat{ACB}$.

Tam giác $BHC$ vuông tại $H$ có $HM$ là đường trung tuyến ứng với cạnh huyền, nên $HM = MB = MC = \dfrac{BC}{2}$. Vậy tam giác $BMH$ cân tại $M$.

Vì tam giác $MHC$ cân tại $M$ nên $\widehat{MHC} = \widehat{MCH} = \widehat{ACB}$. $\quad (1)$

Tứ giác $AHEB$ nội tiếp nên $\widehat{AHE} + \widehat{ABE} = 180^\circ$. Vì $H$ nằm giữa $A$ và $C$ nên $\widehat{EHC} = 180^\circ - \widehat{AHE} = \widehat{ABE}$.

Góc $\widehat{ABD}$ chắn nửa đường tròn nên $\widehat{ABD} = 90^\circ$, do đó $\widehat{BAD} = 90^\circ - \widehat{ADB}$. Mặt khác $\widehat{ADB} = \widehat{ACB}$ (hai góc nội tiếp cùng chắn cung $AB$). Trong tam giác $ABE$ vuông tại $E$ ta có
$$\widehat{ABE} = 90^\circ - \widehat{BAE} = 90^\circ - \widehat{BAD} = \widehat{ADB} = \widehat{ACB}.$$
Vậy $\widehat{EHC} = \widehat{ACB}$. $\quad (2)$

Từ $(1)$ và $(2)$ suy ra $\widehat{EHC} = \widehat{MHC}$. Hai điểm $E$ và $M$ nằm cùng phía đối với đường thẳng $AC$, nên hai tia $HE$ và $HM$ trùng nhau. Vậy ba điểm $H, E, M$ thẳng hàng.

c) *Nghĩ ngược:* đẳng thức chứa $HC$, $HG$, $HE$ và $BC = 2MC$ $\Leftarrow$ biểu diễn mọi đoạn qua hai độ dài $x$ và $MC$ $\Leftarrow$ kẻ một đường song song với $BC$ để dùng định lí Thalès.

Qua $G$ kẻ đường thẳng song song với $BC$, cắt đoạn $HM$ tại $T$. Đặt $TG = x$ và $MC = MB = MH = m$.

Vì $TG \parallel MC$ nên $\widehat{TGH} = \widehat{MCH}$ (hai góc đồng vị). Theo $(1)$, $\widehat{MCH} = \widehat{MHC} = \widehat{THG}$. Do đó tam giác $THG$ cân tại $T$, tức $TH = TG = x$.

Áp dụng định lí Thalès trong tam giác $HMC$ với $TG \parallel MC$: $\dfrac{HG}{HC} = \dfrac{TG}{MC} = \dfrac{x}{m}$, suy ra $\dfrac{HC}{HG} = \dfrac{m}{x}$.

Hai đường thẳng $BG$ và $TM$ cắt nhau tại $E$, với $TG \parallel MB$; theo hệ quả định lí Thalès, $\dfrac{ET}{EM} = \dfrac{TG}{MB} = \dfrac{x}{m}$. Vì $E$ nằm giữa $T$ và $M$, còn $TM = HM - HT = m - x$, nên
$$ET = \dfrac{x}{x + m} \cdot TM = \dfrac{x(m - x)}{x + m}.$$
Từ đó $HE = HT + TE = x + \dfrac{x(m - x)}{x + m} = \dfrac{2xm}{x + m}$. Vậy
$$\dfrac{BC}{HE} - \dfrac{HC}{HG} = \dfrac{2m(x + m)}{2xm} - \dfrac{m}{x} = \dfrac{x + m}{x} - \dfrac{m}{x} = 1.$$
:::

:::warning Chỗ dễ trượt
Ở ý b) của ví dụ 2, hai góc $\widehat{EHC}$ và $\widehat{MHC}$ bằng nhau vẫn chưa đủ để kết luận thẳng hàng. Bạn cần nói thêm rằng $E$ và $M$ nằm cùng phía đối với đường thẳng $AC$, vì nếu chúng nằm khác phía thì hai tia $HE$, $HM$ đối xứng nhau qua $AC$ chứ không trùng nhau.
:::

## Bài luyện tập

Mười chín bài dưới đây được chia thành ba nhóm theo khung hình chính, trong mỗi nhóm xếp từ quen đến khó dần. Trước khi mở gợi ý, bạn thử tự viết chuỗi nghĩ ngược cho ý cuối của từng bài.

### Nhóm 1: Tiếp tuyến, đường kính và các tích đoạn thẳng

:::exercise
Cho đường tròn $(O; R)$ đường kính $AB$. Kẻ tiếp tuyến $Ax$ của đường tròn tại $A$ và lấy điểm $K$ trên tia $Ax$ sao cho $AK > R$. Từ $K$ kẻ tiếp tuyến $KC$ với đường tròn ($C$ là tiếp điểm, $C$ khác $A$).

a) Chứng minh tứ giác $KAOC$ nội tiếp.

b) Gọi $D$ là giao điểm của tia $KC$ với đường thẳng $AB$. Chứng minh $DC^2 = DA \cdot DB$.

c) Gọi $M$ là giao điểm của $OK$ và $AC$. Chứng minh $BC \parallel OK$ và $\widehat{KBC} = \widehat{MBO}$.

![Đường tròn (O) đường kính AB, tiếp tuyến tại A chứa điểm K; tiếp tuyến KC cắt đường thẳng AB tại D; OK cắt AC tại M.](/assets/img/hinh-vao-10/g2-3.svg)

::hint
Ý b): viết cả hai vế qua $DO^2 - R^2$ bằng định lí Pythagore. Ý c): $\widehat{KBC} = \widehat{BKO}$ vì so le trong, còn $\widehat{MBO} = \widehat{OKB}$ nhờ $OM \cdot OK = OB^2$.

::solution
a) Vì $KA$, $KC$ là tiếp tuyến nên $\widehat{KAO} = \widehat{KCO} = 90^\circ$. Hai tam giác vuông $KAO$ và $KCO$ có chung cạnh huyền $KO$, nên $A$ và $C$ cùng thuộc đường tròn đường kính $KO$. Vậy tứ giác $KAOC$ nội tiếp.

b) *Nghĩ ngược:* $DC^2 = DA \cdot DB \Leftarrow$ cả hai vế cùng bằng $DO^2 - R^2$.

Tam giác $OCD$ vuông tại $C$ nên $DC^2 = DO^2 - OC^2 = DO^2 - R^2$. Trên hình, $B$ nằm giữa $O$ và $D$, nên $DA = DO + R$ và $DB = DO - R$. Do đó $DA \cdot DB = (DO + R)(DO - R) = DO^2 - R^2$. Vậy $DC^2 = DA \cdot DB$.

c) *Nghĩ ngược:* $\widehat{KBC} = \widehat{MBO} \Leftarrow \widehat{KBC} = \widehat{BKO}$ và $\widehat{MBO} = \widehat{BKO} \Leftarrow \triangle OMB \backsim \triangle OBK \Leftarrow OM \cdot OK = OB^2$.

Vì $KA = KC$ và $OA = OC$ nên $OK$ là đường trung trực của $AC$, tức $OK \perp AC$ tại $M$. Góc $\widehat{ACB}$ chắn nửa đường tròn nên $BC \perp AC$. Hai đường thẳng $BC$ và $OK$ cùng vuông góc với $AC$, nên $BC \parallel OK$.

Vì $BC \parallel OK$ và $C$, $O$ nằm khác phía đối với đường thẳng $KB$, nên $\widehat{KBC} = \widehat{BKO}$ (so le trong).

Hai tam giác vuông $OMA$ và $OAK$ có chung góc $O$ nên $\triangle OMA \backsim \triangle OAK$ (g.g), suy ra $OM \cdot OK = OA^2 = OB^2$, tức $\dfrac{OM}{OB} = \dfrac{OB}{OK}$. Hai tam giác $OMB$ và $OBK$ có tỉ số ấy và chung góc $\widehat{MOB}$, nên $\triangle OMB \backsim \triangle OBK$ (c.g.c). Suy ra $\widehat{OBM} = \widehat{OKB}$.

Vậy $\widehat{KBC} = \widehat{BKO} = \widehat{MBO}$.
:::

:::exercise
Cho nửa đường tròn $(O)$ đường kính $AB$. Lấy điểm $C$ trên nửa đường tròn sao cho $AC < BC$. Tiếp tuyến tại $B$ và tiếp tuyến tại $C$ của nửa đường tròn cắt nhau tại $D$; $AD$ cắt nửa đường tròn tại điểm thứ hai $E$.

a) Chứng minh tứ giác $OBDC$ nội tiếp.

b) Gọi $H$ là giao điểm của $OD$ và $BC$. Chứng minh $DH \cdot DO = DE \cdot DA$.

c) Kẻ $EK$ vuông góc với $AB$ tại $K$, $EK$ cắt $BC$ tại $I$. Chứng minh $I$ là trung điểm của $EK$.

![Nửa đường tròn (O) đường kính AB, C trên nửa đường tròn với AC nhỏ hơn BC. Tiếp tuyến tại B và tại C cắt nhau tại D, AD cắt nửa đường tròn tại E, OD cắt BC tại H, EK vuông góc với AB tại K cắt BC tại I.](/assets/img/hinh-vao-10/g2-4.svg)

::hint
Ý b): cả hai tích cùng bằng $DB^2$. Ý c): tính $IK$ và $EK$ theo $BK$ bằng ba cặp tam giác vuông đồng dạng, rồi dùng $OD \parallel AC$ để có $BD = \dfrac{OB \cdot BC}{AC}$.

::solution
a) Vì $DB$, $DC$ là tiếp tuyến nên $\widehat{OBD} = \widehat{OCD} = 90^\circ$. Hai tam giác vuông $OBD$ và $OCD$ có chung cạnh huyền $OD$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $OD$. Vậy tứ giác $OBDC$ nội tiếp.

b) *Nghĩ ngược:* $DH \cdot DO = DE \cdot DA \Leftarrow$ cả hai tích cùng bằng $DB^2$.

Vì $DB = DC$ và $OB = OC$ nên $OD$ là đường trung trực của $BC$, tức $OD \perp BC$ tại $H$. Hai tam giác vuông $DHB$ và $DBO$ có chung góc $D$ nên $\triangle DHB \backsim \triangle DBO$ (g.g), suy ra $DH \cdot DO = DB^2$.

Góc $\widehat{AEB}$ chắn nửa đường tròn nên $BE \perp AD$. Hai tam giác $DEB$ và $DBA$ có $\widehat{DEB} = \widehat{DBA} = 90^\circ$ và chung góc $D$, nên $\triangle DEB \backsim \triangle DBA$ (g.g), suy ra $DE \cdot DA = DB^2$. Vậy $DH \cdot DO = DE \cdot DA$.

c) *Nghĩ ngược:* $I$ là trung điểm của $EK \Leftarrow EK = 2IK \Leftarrow$ tính cả hai đoạn theo $BK$ $\Leftarrow \dfrac{AE}{BE} = \dfrac{2AC}{BC}$.

Hai tam giác $BKI$ và $BCA$ có $\widehat{BKI} = \widehat{BCA} = 90^\circ$ và chung góc $B$, nên $\triangle BKI \backsim \triangle BCA$ (g.g). Suy ra $\dfrac{IK}{AC} = \dfrac{BK}{BC}$, tức $IK = BK \cdot \dfrac{AC}{BC}$. $\quad (1)$

Hai tam giác $BKE$ và $BEA$ có $\widehat{BKE} = \widehat{BEA} = 90^\circ$ và chung góc $B$, nên $\dfrac{EK}{AE} = \dfrac{BK}{BE}$, tức $EK = BK \cdot \dfrac{AE}{BE}$. $\quad (2)$

Hai tam giác $AEB$ và $ABD$ có $\widehat{AEB} = \widehat{ABD} = 90^\circ$ và chung góc $A$, nên $\dfrac{AE}{AB} = \dfrac{BE}{BD}$, tức $\dfrac{AE}{BE} = \dfrac{AB}{BD}$. $\quad (3)$

Ở ý b) ta có $OD \perp BC$; góc $\widehat{ACB}$ chắn nửa đường tròn nên $AC \perp BC$. Do đó $OD \parallel AC$ và $\widehat{BOD} = \widehat{BAC}$ (đồng vị). Hai tam giác $OBD$ và $ACB$ có $\widehat{OBD} = \widehat{ACB} = 90^\circ$ và $\widehat{BOD} = \widehat{CAB}$, nên $\triangle OBD \backsim \triangle ACB$ (g.g). Suy ra $\dfrac{BD}{CB} = \dfrac{OB}{AC}$, tức $BD = \dfrac{OB \cdot BC}{AC}$. Vì $AB = 2OB$ nên từ $(3)$:
$$\dfrac{AE}{BE} = \dfrac{AB}{BD} = \dfrac{2OB \cdot AC}{OB \cdot BC} = \dfrac{2AC}{BC}.$$
Thay vào $(2)$ và so với $(1)$: $EK = BK \cdot \dfrac{2AC}{BC} = 2IK$. Vì $I$ nằm trên đoạn $EK$ nên $I$ là trung điểm của $EK$.
:::

:::exercise
Cho điểm $M$ nằm ngoài đường tròn $(O; R)$. Kẻ các tiếp tuyến $MA$, $MB$ với đường tròn ($A$, $B$ là các tiếp điểm).

a) Chứng minh bốn điểm $M, A, O, B$ cùng thuộc một đường tròn.

b) Đường thẳng $MO$ cắt $AB$ tại $H$ và cắt đường tròn $(O)$ tại $C$, $D$ ($MC < MD$). Chứng minh $AC$ là tia phân giác của góc $\widehat{MAH}$ và $DM \cdot CH = DH \cdot CM$.

c) Kẻ đường thẳng $d$ đi qua trung điểm của $MA$ và song song với $AB$. Lấy điểm $I$ bất kì trên $d$ và kẻ tiếp tuyến $IN$ với đường tròn ($N$ là tiếp điểm). Chứng minh $IM = IN$.

![Từ M kẻ hai tiếp tuyến MA, MB tới đường tròn (O); MO cắt AB tại H và cắt đường tròn tại C, D. Đường thẳng d qua trung điểm MA song song với AB; từ I trên d kẻ tiếp tuyến IN.](/assets/img/hinh-vao-10/g2-5.svg)

::hint
Ý b) phần hai: đặt mọi đoạn theo $MC$, $MD$, $MH$ và dùng $MC \cdot MD = MH \cdot MO = MA^2$. Ý c): gọi $G$ là giao điểm của $d$ với $MO$; viết $IM^2$ và $IN^2$ qua $IG^2$.

::solution
a) Vì $MA$, $MB$ là tiếp tuyến nên $\widehat{MAO} = \widehat{MBO} = 90^\circ$. Hai tam giác vuông $MAO$ và $MBO$ có chung cạnh huyền $MO$, nên $A$ và $B$ cùng thuộc đường tròn đường kính $MO$. Vậy bốn điểm $M, A, O, B$ cùng thuộc đường tròn đường kính $MO$.

b) *Nghĩ ngược:* $AC$ là phân giác $\Leftarrow \widehat{MAC} = \widehat{CAH} \Leftarrow$ cả hai góc cùng bằng $90^\circ - \widehat{OAC}$.

Vì $MA = MB$ và $OA = OB$ nên $MO$ là đường trung trực của $AB$, tức $MO \perp AB$ tại $H$. Trên hình, các điểm nằm theo thứ tự $M, C, H, O, D$.

Vì $\widehat{MAO} = 90^\circ$ nên $\widehat{MAC} = 90^\circ - \widehat{OAC}$. Tam giác $ACH$ vuông tại $H$ nên $\widehat{CAH} = 90^\circ - \widehat{ACH} = 90^\circ - \widehat{ACO}$. Tam giác $OAC$ cân tại $O$ nên $\widehat{ACO} = \widehat{OAC}$. Do đó $\widehat{MAC} = \widehat{CAH}$, tức $AC$ là tia phân giác của góc $\widehat{MAH}$.

*Nghĩ ngược:* $DM \cdot CH = DH \cdot CM \Leftarrow$ hiệu hai vế bằng $2(MH \cdot MO - MC \cdot MD) \Leftarrow MH \cdot MO = MC \cdot MD = MA^2$.

Hai tam giác vuông $MHA$ và $MAO$ có chung góc $M$ nên $MH \cdot MO = MA^2$. Theo định lí Pythagore, $MA^2 = MO^2 - R^2 = (MO - R)(MO + R) = MC \cdot MD$. Vậy $MH \cdot MO = MC \cdot MD$.

Vì $CH = MH - MC$, $DH = MD - MH$ và $MC + MD = 2MO$ ($O$ là trung điểm của $CD$), ta có
$$DM \cdot CH - DH \cdot CM = MD(MH - MC) - (MD - MH) MC = MH(MD + MC) - 2MC \cdot MD = 2(MH \cdot MO - MC \cdot MD) = 0.$$
Vậy $DM \cdot CH = DH \cdot CM$.

c) *Nghĩ ngược:* $IM = IN \Leftarrow IM^2 = IN^2 \Leftarrow GM^2 = GO^2 - R^2 \Leftarrow (GO - GM) \cdot MO = R^2 \Leftarrow OH \cdot OM = R^2$.

Gọi $P$ là trung điểm của $MA$ và $G$ là giao điểm của $d$ với $MO$. Trong tam giác $MAH$, đường thẳng $d$ đi qua trung điểm $P$ của $MA$ và song song với $AH$, nên $G$ là trung điểm của $MH$. Vì $AB \perp MO$ nên $d \perp MO$ tại $G$.

Áp dụng định lí Pythagore cho các tam giác vuông $IGM$, $IGO$ và tam giác $INO$ vuông tại $N$:
$$IM^2 = IG^2 + GM^2, \qquad IN^2 = IO^2 - R^2 = IG^2 + GO^2 - R^2.$$
Vì $G$ nằm giữa $M$ và $O$ nên $GO + GM = MO$ và $GO - GM = MO - 2GM = MO - MH = OH$. Do đó
$$GO^2 - GM^2 = (GO - GM)(GO + GM) = OH \cdot OM.$$
Hai tam giác vuông $OHA$ và $OAM$ có chung góc $O$ nên $OH \cdot OM = OA^2 = R^2$. Vậy $GO^2 - R^2 = GM^2$, suy ra $IN^2 = IG^2 + GM^2 = IM^2$, tức $IM = IN$.
:::

:::exercise
Cho đường tròn tâm $O$ đường kính $AB = 2R$. Lấy điểm $C$ trên đường tròn ($C$ khác $A$ và $B$). Tiếp tuyến của đường tròn tại $A$ cắt tia $BC$ tại $D$. Gọi $H$ là hình chiếu của $A$ trên đường thẳng $DO$; tia $AH$ cắt đường tròn tại điểm $F$ ($F$ khác $A$).

a) Chứng minh tứ giác $AHCD$ nội tiếp.

b) Chứng minh tam giác $CFH$ vuông.

c) Tính giá trị của biểu thức $S = \dfrac{BH \cdot BC}{BF}$ theo $R$.

![Đường tròn (O) đường kính AB, tiếp tuyến tại A cắt tia BC tại D; H là hình chiếu của A trên DO, tia AH cắt đường tròn tại F.](/assets/img/hinh-vao-10/g2-6.svg)

::hint
Ý b): tam giác vuông tại $C$; chứng minh $\widehat{HCA} = \widehat{BCF}$ bằng cách đi qua $\widehat{HDA}$ và $\widehat{OAH}$. Ý c): chứng minh $\triangle BAH \backsim \triangle BCF$; đáp số $S = 2R$.

::solution
a) Góc $\widehat{ACB}$ chắn nửa đường tròn nên $AC \perp BD$, tức $\widehat{ACD} = 90^\circ$. Theo cách dựng, $\widehat{AHD} = 90^\circ$. Hai tam giác vuông $ACD$ và $AHD$ có chung cạnh huyền $AD$, nên $C$ và $H$ cùng thuộc đường tròn đường kính $AD$. Vậy tứ giác $AHCD$ nội tiếp.

b) *Nghĩ ngược:* $\widehat{HCF} = 90^\circ \Leftarrow \widehat{HCB} + \widehat{BCF} = \widehat{HCB} + \widehat{HCA} \Leftarrow \widehat{BCF} = \widehat{HCA}$.

Trong đường tròn đường kính $AD$, $\widehat{HCA} = \widehat{HDA}$ (cùng chắn cung $HA$). Trong tam giác $DAO$ vuông tại $A$ có $\widehat{HDA} = 90^\circ - \widehat{AOD}$; trong tam giác $AHO$ vuông tại $H$ có $\widehat{OAH} = 90^\circ - \widehat{AOH}$. Do đó $\widehat{HDA} = \widehat{OAH}$. Trong đường tròn $(O)$, $\widehat{BAF} = \widehat{BCF}$ (cùng chắn cung $BF$). Từ đó
$$\widehat{HCA} = \widehat{HDA} = \widehat{OAH} = \widehat{BAF} = \widehat{BCF}.$$
Trên hình, tia $CH$ nằm giữa hai tia $CA$, $CB$ và tia $CB$ nằm giữa hai tia $CH$, $CF$. Vì vậy
$$\widehat{HCF} = \widehat{HCB} + \widehat{BCF} = \widehat{HCB} + \widehat{HCA} = \widehat{ACB} = 90^\circ.$$
Vậy tam giác $CFH$ vuông tại $C$.

c) *Nghĩ ngược:* tính $S \Leftarrow BH \cdot BC = BA \cdot BF \Leftarrow \triangle BAH \backsim \triangle BCF \Leftarrow \widehat{BAH} = \widehat{BCF}$ và $\widehat{AHB} = \widehat{CFB}$.

Hai tam giác vuông $OHA$ và $OAD$ có chung góc $O$ nên $OH \cdot OD = OA^2 = OB^2$, tức $\dfrac{OH}{OB} = \dfrac{OB}{OD}$. Hai tam giác $OHB$ và $OBD$ có tỉ số ấy và chung góc $\widehat{HOB}$, nên $\triangle OHB \backsim \triangle OBD$ (c.g.c). Suy ra $\widehat{OHB} = \widehat{OBD} = \widehat{ABC}$. Do đó
$$\widehat{AHB} = \widehat{AHO} + \widehat{OHB} = 90^\circ + \widehat{ABC}.$$
Tứ giác $ABFC$ nội tiếp đường tròn $(O)$ nên $\widehat{BFC} = 180^\circ - \widehat{BAC}$. Tam giác $ABC$ vuông tại $C$ nên $\widehat{BAC} = 90^\circ - \widehat{ABC}$, suy ra $\widehat{BFC} = 90^\circ + \widehat{ABC} = \widehat{AHB}$.

Hai tam giác $BAH$ và $BCF$ có $\widehat{BAH} = \widehat{BCF}$ (chứng minh ở ý b) và $\widehat{AHB} = \widehat{CFB}$, nên $\triangle BAH \backsim \triangle BCF$ (g.g). Suy ra $\dfrac{BH}{BF} = \dfrac{BA}{BC}$, tức $BH \cdot BC = BA \cdot BF$. Vậy
$$S = \dfrac{BH \cdot BC}{BF} = BA = 2R.$$
:::

:::exercise
Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Vẽ hai tiếp tuyến $AB$, $AC$ với đường tròn ($B$, $C$ là các tiếp điểm). Gọi $M$ là trung điểm của $AB$.

a) Chứng minh tứ giác $ABOC$ nội tiếp và xác định tâm $I$ của đường tròn đi qua bốn điểm ấy.

b) Gọi $G$ là trọng tâm của tam giác $ACM$. Chứng minh $AM \cdot AO = AB \cdot AI$ và $MG \parallel BC$.

c) Chứng minh $IG \perp CM$.

![Từ A kẻ hai tiếp tuyến AB, AC tới đường tròn (O); M là trung điểm AB, I là trung điểm AO, G là trọng tâm tam giác ACM.](/assets/img/hinh-vao-10/g2-7.svg)

::hint
Ý c) là ý khó. Gọi $H = AO \cap BC$, $N$ là trung điểm của $AC$, $K = MN \cap AO$ và $L$ là hình chiếu của $C$ trên $MN$. Hãy chứng minh $\triangle IKG \backsim \triangle MLC$ (hai tam giác vuông), nhờ hệ thức $HB^2 = HA \cdot HO$.

::solution
a) Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$, $C$ thuộc đường tròn đường kính $AO$. Vậy tứ giác $ABOC$ nội tiếp đường tròn có tâm $I$ là trung điểm của $AO$.

b) Vì $AM = \dfrac{AB}{2}$ và $AI = \dfrac{AO}{2}$ nên $AM \cdot AO = \dfrac{AB \cdot AO}{2} = AB \cdot AI$.

Gọi $N$ là trung điểm của $AC$. Trọng tâm $G$ của tam giác $ACM$ nằm trên đường trung tuyến $MN$. Trong tam giác $ABC$, $MN$ là đường trung bình nên $MN \parallel BC$. Vậy $MG \parallel BC$.

c) *Nghĩ ngược:* $IG \perp CM \Leftarrow \widehat{KIG} = \widehat{LMC}$ với $IK \perp ML$ $\Leftarrow \triangle IKG \backsim \triangle MLC \Leftarrow \dfrac{KG}{IK} = \dfrac{LC}{ML} \Leftarrow HB^2 = HA \cdot HO$.

Gọi $H$ là giao điểm của $AO$ và $BC$. Vì $AB = AC$ và $OB = OC$ nên $AO$ là đường trung trực của $BC$, tức $AO \perp BC$ tại trung điểm $H$ của $BC$. Hai tam giác vuông $HBA$ và $HOB$ có $\widehat{HBA} = \widehat{HOB}$ (cùng phụ với $\widehat{HBO}$), nên $\triangle HBA \backsim \triangle HOB$ (g.g), suy ra $HB^2 = HA \cdot HO$, tức $BC^2 = 4 \, HA \cdot HO$. $\quad (1)$

Gọi $K$ là giao điểm của $MN$ và $AO$. Vì $MN \parallel BC$ nên $MN \perp AO$, và $K$ là trung điểm của $AH$ và của $MN$ (Thalès trong các tam giác $ABH$, $ACH$). Do đó $MK = \dfrac{MN}{2} = \dfrac{BC}{4}$ và $AK = \dfrac{AH}{2}$.

Vì $G$ là trọng tâm tam giác $ACM$ nên $MG = \dfrac{2}{3} MN = \dfrac{BC}{3}$, suy ra $G$ nằm giữa $K$ và $N$ với $KG = \dfrac{BC}{3} - \dfrac{BC}{4} = \dfrac{BC}{12}$. Ngoài ra $IK = AI - AK = \dfrac{AO - AH}{2} = \dfrac{OH}{2}$.

Gọi $L$ là hình chiếu của $C$ trên đường thẳng $MN$. Tứ giác $KHCL$ có ba góc vuông nên là hình chữ nhật, do đó $CL = KH = \dfrac{AH}{2}$ và $KL = HC = \dfrac{BC}{2}$. Suy ra $ML = MK + KL = \dfrac{3BC}{4}$.

Từ đó và $(1)$:
$$\dfrac{KG}{IK} = \dfrac{BC}{6 \, OH} = \dfrac{BC^2}{6 \, OH \cdot BC} = \dfrac{4 \, AH \cdot OH}{6 \, OH \cdot BC} = \dfrac{2AH}{3BC} = \dfrac{AH/2}{3BC/4} = \dfrac{LC}{ML}.$$
Hai tam giác $IKG$ và $MLC$ vuông tại $K$ và $L$, có $\dfrac{KG}{IK} = \dfrac{LC}{ML}$, nên $\triangle IKG \backsim \triangle MLC$ (c.g.c). Suy ra $\widehat{KIG} = \widehat{LMC}$.

Gọi $X$ là giao điểm của $IG$ và $CM$. Vì $I$ và đoạn $CM$ cùng nằm về phía $BC$ đối với đường thẳng $MN$, điểm $X$ nằm trên tia $GI$; còn $M$ nằm trên tia $GK$. Trong tam giác $XGM$:
$$\widehat{XGM} + \widehat{XMG} = \widehat{IGK} + \widehat{LMC} = \widehat{IGK} + \widehat{KIG} = 90^\circ$$
(tam giác $IKG$ vuông tại $K$). Do đó $\widehat{GXM} = 90^\circ$, tức $IG \perp CM$.
:::

:::exercise
Cho nửa đường tròn $(O; R)$ đường kính $AB$. Lấy điểm $I$ trên đoạn $AO$ và điểm $K$ trên nửa đường tròn. Đường thẳng qua $K$ vuông góc với $KI$ cắt các tiếp tuyến tại $A$ và tại $B$ của nửa đường tròn lần lượt ở $C$ và $D$. Gọi $E$ là giao điểm của $AK$ và $CI$, $F$ là giao điểm của $BK$ và $DI$.

a) Chứng minh tứ giác $ACKI$ nội tiếp.

b) Chứng minh tam giác $CID$ vuông và $EF \parallel AB$.

c) Cho biết $EC \cdot EI = FD \cdot FI$. Chứng minh $AI = BD$.

![Nửa đường tròn (O) đường kính AB, I trên AO, K trên nửa đường tròn. Đường thẳng qua K vuông góc với KI cắt tiếp tuyến tại A, tại B lần lượt ở C, D; AK cắt CI tại E, BK cắt DI tại F.](/assets/img/hinh-vao-10/g2-8.svg)

::hint
Ý b): hai tứ giác $ACKI$, $BDKI$ cùng nội tiếp; bốn điểm $I, E, K, F$ nằm trên đường tròn đường kính $EF$. Ý c): $EC \cdot EI = EA \cdot EK$, $FD \cdot FI = FB \cdot FK$, kết hợp với $EF \parallel AB$ để suy ra $KA = KB$.

::solution
a) Vì $AC$ là tiếp tuyến tại $A$ nên $\widehat{CAI} = 90^\circ$; theo cách dựng, $\widehat{CKI} = 90^\circ$. Hai tam giác vuông $CAI$ và $CKI$ có chung cạnh huyền $CI$, nên tứ giác $ACKI$ nội tiếp đường tròn đường kính $CI$.

b) *Nghĩ ngược:* $\widehat{CID} = 90^\circ \Leftarrow \widehat{ICD} + \widehat{IDC} = 90^\circ \Leftarrow \widehat{ICK} = \widehat{IAK}$, $\widehat{IDK} = \widehat{IBK}$ và $\widehat{KAB} + \widehat{KBA} = 90^\circ$.

Làm như ý a), tứ giác $BDKI$ nội tiếp đường tròn đường kính $DI$. Trong đường tròn đường kính $CI$, $\widehat{ICK} = \widehat{IAK}$ (cùng chắn cung $IK$); trong đường tròn đường kính $DI$, $\widehat{IDK} = \widehat{IBK}$. Góc $\widehat{AKB}$ chắn nửa đường tròn nên $\widehat{KAB} + \widehat{KBA} = 90^\circ$. Do đó
$$\widehat{ICD} + \widehat{IDC} = \widehat{IAK} + \widehat{IBK} = 90^\circ,$$
suy ra $\widehat{CID} = 90^\circ$. Vậy tam giác $CID$ vuông tại $I$.

*Nghĩ ngược:* $EF \parallel AB \Leftarrow \widehat{KFE} = \widehat{KBA} \Leftarrow \widehat{KFE} = \widehat{KIE} = \widehat{KAC} = \widehat{KBA}$.

Vì $\widehat{EKF} = \widehat{AKB} = 90^\circ$ và $\widehat{EIF} = \widehat{CID} = 90^\circ$, hai điểm $K$ và $I$ cùng thuộc đường tròn đường kính $EF$. Trong đường tròn ấy, $\widehat{KFE} = \widehat{KIE}$ (cùng chắn cung $KE$). Trong đường tròn đường kính $CI$, $\widehat{KIE} = \widehat{KIC} = \widehat{KAC}$ (cùng chắn cung $KC$). Vì $AC \perp AB$ nên $\widehat{KAC} = 90^\circ - \widehat{KAB} = \widehat{KBA}$. Vậy $\widehat{KFE} = \widehat{KBA}$; hai góc này ở vị trí đồng vị nên $EF \parallel AB$.

c) *Nghĩ ngược:* $AI = BD \Leftarrow \triangle KAI = \triangle KBD \Leftarrow KA = KB \Leftarrow EA \cdot EK = FB \cdot FK$ và $EF \parallel AB$.

Trong đường tròn đường kính $CI$, $\widehat{ECA} = \widehat{ICA} = \widehat{IKA} = \widehat{IKE}$ (cùng chắn cung $IA$); thêm hai góc đối đỉnh tại $E$, ta có $\triangle ECA \backsim \triangle EKI$ (g.g). Suy ra $\dfrac{EC}{EK} = \dfrac{EA}{EI}$, tức $EC \cdot EI = EA \cdot EK$. Tương tự, $FD \cdot FI = FB \cdot FK$. Từ giả thiết suy ra $EA \cdot EK = FB \cdot FK$.

Vì $EF \parallel AB$, theo định lí Thalès, $\dfrac{KE}{KA} = \dfrac{KF}{KB}$; gọi tỉ số chung là $t$. Khi đó $EK = t \cdot KA$, $EA = (1 - t) KA$, $FK = t \cdot KB$, $FB = (1 - t) KB$. Đẳng thức trên trở thành $t(1 - t) KA^2 = t(1 - t) KB^2$, nên $KA = KB$.

Tam giác $AKB$ vuông cân tại $K$, nên $\widehat{KAB} = \widehat{KBA} = 45^\circ$ và $\widehat{KBD} = 90^\circ - 45^\circ = 45^\circ$. Ngoài ra $\widehat{AKI} = 90^\circ - \widehat{IKB} = \widehat{BKD}$ (vì $\widehat{AKB} = \widehat{IKD} = 90^\circ$). Hai tam giác $KAI$ và $KBD$ có $KA = KB$, $\widehat{KAI} = \widehat{KBD}$, $\widehat{AKI} = \widehat{BKD}$, nên $\triangle KAI = \triangle KBD$ (g.c.g). Vậy $AI = BD$.
:::

:::exercise
Cho đường tròn $(O)$ và dây cung $AB$. Trên tia đối của tia $AB$ lấy điểm $C$. Từ điểm chính giữa $P$ của cung lớn $AB$, kẻ đường kính $PQ$ của đường tròn; $PQ$ cắt dây $AB$ tại $D$. Tia $CP$ cắt đường tròn tại điểm $I$ ($I$ khác $P$). Hai dây $AB$ và $QI$ cắt nhau tại $K$.

a) Chứng minh tứ giác $PDKI$ nội tiếp.

b) Chứng minh $CI \cdot CP = CK \cdot CD$ và $IC$ là tia phân giác của góc ngoài tại đỉnh $I$ của tam giác $AIB$.

c) Giả sử ba điểm $A, B, C$ cố định. Chứng minh rằng khi đường tròn $(O)$ thay đổi nhưng luôn đi qua $A$ và $B$ thì đường thẳng $QI$ luôn đi qua một điểm cố định.

![Đường tròn (O), dây AB, C trên tia đối của tia AB. P là điểm chính giữa cung lớn AB, đường kính PQ cắt AB tại D. Tia CP cắt đường tròn tại I, QI cắt AB tại K.](/assets/img/hinh-vao-10/g2-9.svg)

::hint
Ý b): $\triangle CIK \backsim \triangle CDP$; $IQ$ là tia phân giác của góc $\widehat{AIB}$ và $IC \perp IQ$. Ý c): chứng minh $CI \cdot CP = CA \cdot CB$, từ đó $CK = \dfrac{CA \cdot CB}{CD}$ không đổi.

::solution
a) Vì $P$ là điểm chính giữa cung lớn $AB$ nên $PA = PB$; cùng với $OA = OB$, ta có $PQ$ là đường trung trực của $AB$. Do đó $PQ \perp AB$ tại trung điểm $D$ của $AB$, tức $\widehat{PDK} = 90^\circ$. Góc $\widehat{PIQ}$ chắn nửa đường tròn nên $\widehat{PIK} = 90^\circ$. Hai tam giác vuông $PDK$ và $PIK$ có chung cạnh huyền $PK$, nên tứ giác $PDKI$ nội tiếp đường tròn đường kính $PK$.

b) *Nghĩ ngược:* $CI \cdot CP = CK \cdot CD \Leftarrow \triangle CIK \backsim \triangle CDP$.

Vì $I$ nằm giữa $C$ và $P$ nên $\widehat{CIK} = 180^\circ - \widehat{PIK} = 90^\circ$. Hai tam giác $CIK$ và $CDP$ có $\widehat{CIK} = \widehat{CDP} = 90^\circ$ và chung góc $C$, nên $\triangle CIK \backsim \triangle CDP$ (g.g). Suy ra $\dfrac{CI}{CD} = \dfrac{CK}{CP}$, tức $CI \cdot CP = CK \cdot CD$.

Vì $PQ$ là đường trung trực của $AB$ nên $QA = QB$. Hai góc nội tiếp $\widehat{AIQ}$ và $\widehat{QIB}$ chắn hai cung bằng nhau $QA$, $QB$, nên $\widehat{AIQ} = \widehat{QIB}$: tia $IQ$ là tia phân giác của góc $\widehat{AIB}$. Mặt khác $IC \perp IQ$ (vì $\widehat{PIQ} = 90^\circ$). Đường thẳng đi qua $I$ vuông góc với tia phân giác trong tại $I$ chính là đường phân giác của góc ngoài tại $I$. Vậy $IC$ là tia phân giác của góc ngoài tại đỉnh $I$ của tam giác $AIB$.

c) *Nghĩ ngược:* $QI$ đi qua điểm cố định $\Leftarrow K$ cố định $\Leftarrow CK = \dfrac{CI \cdot CP}{CD}$ không đổi $\Leftarrow CI \cdot CP = CA \cdot CB$.

Vì $D$ là trung điểm của $AB$, $OD \perp AB$, và $A$ nằm giữa $C$, $D$, ta có $CA = CD - DA$, $CB = CD + DB$, $DA = DB$. Áp dụng định lí Pythagore cho các tam giác vuông $ODC$ và $ODA$:
$$CA \cdot CB = CD^2 - DA^2 = (CO^2 - OD^2) - (R^2 - OD^2) = CO^2 - R^2,$$
với $R$ là bán kính đường tròn $(O)$. Làm tương tự với trung điểm của dây $IP$, ta được $CI \cdot CP = CO^2 - R^2$. Do đó $CI \cdot CP = CA \cdot CB$.

Kết hợp với ý b): $CK \cdot CD = CA \cdot CB$, tức $CK = \dfrac{CA \cdot CB}{CD}$. Vì $A, B, C$ cố định nên trung điểm $D$ của $AB$ cố định, và độ dài $CK$ không đổi. Điểm $K$ luôn nằm trên tia $CB$ cố định, cách $C$ một khoảng không đổi, nên $K$ là một điểm cố định. Vậy đường thẳng $QI$ luôn đi qua điểm cố định $K$.
:::

### Nhóm 2: Dây vuông góc với đường kính

Bốn bài trong nhóm này cùng dùng một khung: đường kính $AB$ vuông góc với một dây tại $H$, nên $A$ là điểm chính giữa của cung bị dây ấy chắn và $AM = AN$. Bạn hãy để ý xem hai bài cuối lặp lại khung của bài thứ hai như thế nào.

:::exercise
Cho đường tròn $(O)$ đường kính $AB$. Dây $MN$ vuông góc với $AB$ ($AM < BM$). Hai đường thẳng $BM$ và $NA$ cắt nhau tại $K$. Gọi $H$ là chân đường vuông góc kẻ từ $K$ đến đường thẳng $AB$.

a) Chứng minh tứ giác $AHKM$ nội tiếp.

b) Chứng minh $NB \cdot HK = AN \cdot HB$.

c) Chứng minh $HM$ là tiếp tuyến của đường tròn $(O)$.

![Đường tròn (O) đường kính AB, dây MN vuông góc với AB, AM nhỏ hơn BM. BM cắt NA tại K, H là chân đường vuông góc kẻ từ K tới AB.](/assets/img/hinh-vao-10/g2-10.svg)

::hint
Ý b): $\triangle BHK \backsim \triangle BNA$. Ý c): gọi $G$ là giao điểm của $MN$ và $AB$; chứng minh $\widehat{HMA} = \widehat{AMN}$ và $\widehat{AMO} = \widehat{GAM}$.

::solution
a) Góc $\widehat{AMB}$ chắn nửa đường tròn và $K$ nằm trên đường thẳng $BM$, nên $\widehat{AMK} = 90^\circ$. Theo cách dựng, $\widehat{AHK} = 90^\circ$. Hai tam giác vuông $AMK$ và $AHK$ có chung cạnh huyền $AK$, nên tứ giác $AHKM$ nội tiếp đường tròn đường kính $AK$.

b) *Nghĩ ngược:* $NB \cdot HK = AN \cdot HB \Leftarrow \dfrac{HK}{AN} = \dfrac{HB}{NB} \Leftarrow \triangle BHK \backsim \triangle BNA$.

Vì $AB \perp MN$ nên $AB$ là đường trung trực của $MN$ (đường kính vuông góc với dây), do đó tam giác $BMN$ cân tại $B$ và $\widehat{ABM} = \widehat{ABN}$. Hai tam giác $BHK$ và $BNA$ có $\widehat{BHK} = \widehat{BNA} = 90^\circ$ (góc $\widehat{ANB}$ chắn nửa đường tròn) và $\widehat{HBK} = \widehat{ABM} = \widehat{NBA}$, nên $\triangle BHK \backsim \triangle BNA$ (g.g). Suy ra $\dfrac{HK}{NA} = \dfrac{HB}{NB}$, tức $NB \cdot HK = AN \cdot HB$.

c) *Nghĩ ngược:* $HM$ là tiếp tuyến $\Leftarrow \widehat{HMO} = 90^\circ \Leftarrow \widehat{HMA} + \widehat{AMO} = \widehat{AMG} + \widehat{GAM}$.

Gọi $G$ là giao điểm của $MN$ và $AB$. Trong đường tròn đường kính $AK$, $\widehat{HMA} = \widehat{HKA}$ (cùng chắn cung $HA$). Vì $HK$ và $MN$ cùng vuông góc với $AB$ nên $HK \parallel MN$, suy ra $\widehat{HKA} = \widehat{ANM}$ (so le trong). Tam giác $AMN$ cân tại $A$ ($AM = AN$) nên $\widehat{ANM} = \widehat{AMN}$. Vậy $\widehat{HMA} = \widehat{AMN} = \widehat{AMG}$.

Tam giác $OAM$ cân tại $O$ nên $\widehat{AMO} = \widehat{OAM} = \widehat{GAM}$. Tam giác $AGM$ vuông tại $G$ nên $\widehat{AMG} + \widehat{GAM} = 90^\circ$. Vì tia $MA$ nằm giữa hai tia $MH$ và $MO$:
$$\widehat{HMO} = \widehat{HMA} + \widehat{AMO} = \widehat{AMG} + \widehat{GAM} = 90^\circ.$$
Vậy $HM \perp OM$ tại $M$ thuộc đường tròn, nên $HM$ là tiếp tuyến của đường tròn $(O)$.
:::

:::exercise
Cho đường tròn $(O)$ có đường kính $AB$ vuông góc với dây $MN$ tại $H$ ($H$ nằm giữa $O$ và $B$). Trên tia $MN$ lấy điểm $C$ nằm ngoài đường tròn sao cho đoạn $AC$ cắt đường tròn tại điểm $K$ ($K$ khác $A$). Hai dây $MN$ và $BK$ cắt nhau tại $E$.

a) Chứng minh tứ giác $AHEK$ nội tiếp.

b) Chứng minh $CH \cdot CE = CM \cdot CN$. Qua $N$ kẻ đường thẳng vuông góc với $AC$, cắt tia $MK$ tại $F$. Chứng minh $KC$ là đường trung trực của đoạn $NF$.

![Đường tròn (O) đường kính AB vuông góc với dây MN tại H nằm giữa O và B. C trên tia MN, ngoài đường tròn; AC cắt đường tròn tại K, BK cắt MN tại E. Đường thẳng qua N vuông góc với AC cắt MK tại F.](/assets/img/hinh-vao-10/g2-11.svg)

::hint
Ý b) phần một: cả hai tích cùng bằng $CK \cdot CA$, và $CK \cdot CA = CM \cdot CN = CO^2 - R^2$. Phần hai: chứng minh đường thẳng $AC$ là tia phân giác của góc $\widehat{NKF}$.

::solution
a) Theo giả thiết $\widehat{AHE} = 90^\circ$. Góc $\widehat{AKB}$ chắn nửa đường tròn nên $\widehat{AKE} = 90^\circ$. Hai tam giác vuông $AHE$ và $AKE$ có chung cạnh huyền $AE$, nên tứ giác $AHEK$ nội tiếp đường tròn đường kính $AE$.

b) *Nghĩ ngược:* $CH \cdot CE = CM \cdot CN \Leftarrow CH \cdot CE = CK \cdot CA$ và $CK \cdot CA = CM \cdot CN$.

Vì $K$ nằm giữa $A$ và $C$ nên $\widehat{CKE} = 90^\circ$. Hai tam giác $CHA$ và $CKE$ có $\widehat{CHA} = \widehat{CKE} = 90^\circ$ và chung góc $C$, nên $\triangle CHA \backsim \triangle CKE$ (g.g). Suy ra $\dfrac{CH}{CK} = \dfrac{CA}{CE}$, tức $CH \cdot CE = CK \cdot CA$.

Gọi $R$ là bán kính và $J$ là trung điểm của $AK$; khi đó $OJ \perp AK$. Vì $H$ là trung điểm của $MN$ và $N$ nằm giữa $H$, $C$, áp dụng định lí Pythagore:
$$CM \cdot CN = (CH + HN)(CH - HN) = CH^2 - HN^2 = (CO^2 - OH^2) - (R^2 - OH^2) = CO^2 - R^2.$$
Tương tự, $CK \cdot CA = (CJ - JK)(CJ + JA) = CJ^2 - JK^2 = CO^2 - R^2$. Vậy $CH \cdot CE = CK \cdot CA = CM \cdot CN$.

*Nghĩ ngược:* $KC$ là trung trực của $NF \Leftarrow$ tam giác $KNF$ cân tại $K$ có đường cao nằm trên $AC$ $\Leftarrow$ đường thẳng $AC$ là phân giác của góc $\widehat{NKF} \Leftarrow \widehat{FKA} = \widehat{NKA}$.

Trên hình, $F$ nằm trên tia $MK$ và $K$ nằm giữa $M$, $F$. Do đó $\widehat{FKA} = 180^\circ - \widehat{MKA}$. Ta có $\widehat{MKA} = \widehat{MNA}$ (cùng chắn cung $MA$). Tứ giác $AMNK$ nội tiếp nên $\widehat{NKA} = 180^\circ - \widehat{NMA}$. Vì $AB$ là đường trung trực của $MN$ nên $AM = AN$, suy ra $\widehat{NMA} = \widehat{MNA}$. Từ đó
$$\widehat{FKA} = 180^\circ - \widehat{MNA} = 180^\circ - \widehat{NMA} = \widehat{NKA}.$$
Gọi $X$ là giao điểm của $NF$ với $AC$. Hai tam giác vuông $KXN$ và $KXF$ có chung cạnh $KX$ và $\widehat{XKN} = \widehat{XKF}$ (bù với hai góc bằng nhau ở trên), nên $\triangle KXN = \triangle KXF$ (g.c.g). Suy ra $XN = XF$. Như vậy đường thẳng $KC$ vuông góc với $NF$ tại trung điểm $X$ của $NF$, tức $KC$ là đường trung trực của đoạn $NF$.
:::

:::exercise
Cho đường tròn $(O)$ có đường kính $AB$ vuông góc với dây $CD$ tại $K$ ($K$ nằm giữa $O$ và $B$). Trên tia $CD$ lấy điểm $E$ nằm ngoài đường tròn sao cho đoạn $AE$ cắt đường tròn tại $F$ ($F$ khác $A$). Hai dây $CD$ và $BF$ cắt nhau tại $H$.

a) Chứng minh tứ giác $AKHF$ nội tiếp.

b) Chứng minh $EK \cdot EH = EC \cdot ED$.

c) Qua $D$ kẻ đường thẳng vuông góc với $AE$, cắt tia $CF$ tại $G$. Chứng minh tam giác $EDG$ cân.

![Đường tròn (O) đường kính AB vuông góc với dây CD tại K nằm giữa O và B. E trên tia CD, ngoài đường tròn; AE cắt đường tròn tại F, BF cắt CD tại H. Đường thẳng qua D vuông góc với AE cắt tia CF tại G.](/assets/img/hinh-vao-10/g2-12.svg)

::hint
Đây là bài vừa rồi với tên điểm khác. Ý c): chứng minh $AE$ là đường trung trực của $DG$, rồi để ý rằng $E$ nằm trên đường trung trực ấy.

::solution
a) Theo giả thiết $\widehat{AKH} = 90^\circ$. Góc $\widehat{AFB}$ chắn nửa đường tròn nên $\widehat{AFH} = 90^\circ$. Hai tam giác vuông $AKH$ và $AFH$ có chung cạnh huyền $AH$, nên tứ giác $AKHF$ nội tiếp đường tròn đường kính $AH$.

b) *Nghĩ ngược:* $EK \cdot EH = EC \cdot ED \Leftarrow$ cả hai tích cùng bằng $EF \cdot EA$.

Vì $F$ nằm giữa $A$ và $E$ nên $\widehat{EFH} = 90^\circ$. Hai tam giác $EKA$ và $EFH$ có $\widehat{EKA} = \widehat{EFH} = 90^\circ$ và chung góc $E$, nên $\triangle EKA \backsim \triangle EFH$ (g.g), suy ra $EK \cdot EH = EF \cdot EA$.

Gọi $R$ là bán kính đường tròn. Vì $K$ là trung điểm của $CD$ và $D$ nằm giữa $K$, $E$, định lí Pythagore cho
$$EC \cdot ED = EK^2 - KD^2 = (EO^2 - OK^2) - (R^2 - OK^2) = EO^2 - R^2.$$
Làm tương tự với trung điểm của dây $AF$, ta được $EF \cdot EA = EO^2 - R^2$. Vậy $EK \cdot EH = EF \cdot EA = EC \cdot ED$.

c) *Nghĩ ngược:* $ED = EG \Leftarrow E$ thuộc đường trung trực của $DG \Leftarrow AE$ là đường trung trực của $DG \Leftarrow$ đường thẳng $AE$ là phân giác của góc $\widehat{DFG}$.

Trên hình, $F$ nằm giữa $C$ và $G$, nên $\widehat{GFA} = 180^\circ - \widehat{CFA}$. Ta có $\widehat{CFA} = \widehat{CDA}$ (cùng chắn cung $CA$). Tứ giác $ACDF$ nội tiếp nên $\widehat{DFA} = 180^\circ - \widehat{DCA}$. Vì $AC = AD$ ($AB$ là đường trung trực của $CD$) nên $\widehat{DCA} = \widehat{CDA}$. Do đó $\widehat{GFA} = \widehat{DFA}$.

Gọi $Y$ là giao điểm của $DG$ với $AE$. Hai tam giác vuông $FYD$ và $FYG$ có chung cạnh $FY$ và $\widehat{YFD} = \widehat{YFG}$, nên $\triangle FYD = \triangle FYG$ (g.c.g), suy ra $YD = YG$. Như vậy $AE$ vuông góc với $DG$ tại trung điểm $Y$, tức $AE$ là đường trung trực của $DG$. Điểm $E$ thuộc đường trung trực ấy nên $ED = EG$, và tam giác $EDG$ cân tại $E$.
:::

:::exercise
Cho đường tròn $(O; R)$ có đường kính $AB$ vuông góc với dây $MN$ tại $H$ ($H$ nằm giữa $O$ và $B$). Trên tia $MN$ lấy điểm $C$ nằm ngoài đường tròn sao cho đoạn $AC$ cắt đường tròn tại điểm $K$ khác $A$. Hai dây $MN$ và $BK$ cắt nhau tại $E$.

a) Chứng minh $AHEK$ là tứ giác nội tiếp.

b) Qua $N$ kẻ đường thẳng vuông góc với $AC$, cắt tia $MK$ tại $F$. Chứng minh tam giác $NFK$ cân.

c) Giả sử $KE = KC$. Chứng minh $OK \parallel MN$ và $KM^2 + KN^2 = 4R^2$.

![Đường tròn (O; R) đường kính AB vuông góc với dây MN tại H nằm giữa O và B. C trên tia MN, ngoài đường tròn; AC cắt đường tròn tại K, BK cắt MN tại E, và KE bằng KC. Đường thẳng qua N vuông góc với AC cắt tia MK tại F.](/assets/img/hinh-vao-10/g2-13.svg)

::hint
Ý a), b) làm như bài thứ hai của nhóm này. Ý c): tam giác $KEC$ vuông cân nên $\widehat{KCE} = 45^\circ$; với hệ thức, gọi $P$ là hình chiếu của $K$ trên $MN$ rồi dùng định lí Pythagore.

::solution
a) Ta có $\widehat{AHE} = 90^\circ$ và $\widehat{AKE} = 90^\circ$ (góc $\widehat{AKB}$ chắn nửa đường tròn). Hai tam giác vuông $AHE$, $AKE$ có chung cạnh huyền $AE$, nên tứ giác $AHEK$ nội tiếp đường tròn đường kính $AE$.

b) *Nghĩ ngược:* tam giác $NFK$ cân tại $K \Leftarrow$ đường thẳng $AC$ vừa là đường cao vừa là phân giác từ $K \Leftarrow \widehat{FKA} = \widehat{NKA}$.

Vì $K$ nằm giữa $M$ và $F$ nên $\widehat{FKA} = 180^\circ - \widehat{MKA} = 180^\circ - \widehat{MNA}$ (cùng chắn cung $MA$). Tứ giác $AMNK$ nội tiếp nên $\widehat{NKA} = 180^\circ - \widehat{NMA}$. Mà $AM = AN$ nên $\widehat{NMA} = \widehat{MNA}$, suy ra $\widehat{FKA} = \widehat{NKA}$.

Gọi $X$ là giao điểm của $NF$ với $AC$. Hai tam giác vuông $KXN$ và $KXF$ có chung cạnh $KX$ và $\widehat{XKN} = \widehat{XKF}$ (bù với hai góc bằng nhau ở trên), nên $\triangle KXN = \triangle KXF$ (g.c.g). Suy ra $KN = KF$, tức tam giác $NFK$ cân tại $K$.

c) *Nghĩ ngược:* $OK \parallel MN \Leftarrow OK \perp AB \Leftarrow \widehat{AOK} = 90^\circ \Leftarrow \widehat{OAK} = \widehat{OKA} = 45^\circ \Leftarrow \widehat{KCE} = 45^\circ$.

Tam giác $KEC$ vuông tại $K$ ($\widehat{CKE} = 90^\circ$) và $KE = KC$, nên nó vuông cân và $\widehat{KCE} = 45^\circ$. Tam giác $AHC$ vuông tại $H$ nên $\widehat{HAC} = 90^\circ - 45^\circ = 45^\circ$, tức $\widehat{OAK} = 45^\circ$. Tam giác $OAK$ cân tại $O$ nên $\widehat{OKA} = 45^\circ$, suy ra $\widehat{AOK} = 90^\circ$. Hai đường thẳng $OK$ và $MN$ cùng vuông góc với $AB$, nên $OK \parallel MN$.

*Nghĩ ngược:* $KM^2 + KN^2 = 4R^2 \Leftarrow$ hạ $KP \perp MN$ rồi viết $KM^2 + KN^2 = 2KP^2 + PM^2 + PN^2$.

Gọi $P$ là hình chiếu của $K$ trên đường thẳng $MN$. Tứ giác $OHPK$ có ba góc vuông nên là hình chữ nhật, do đó $PH = OK = R$ và $KP = OH$. Vì $HN = HM < R$ nên $P$ nằm ngoài đoạn $MN$, về phía $N$, và
$$PM = R + HM, \qquad PN = R - HM.$$
Áp dụng định lí Pythagore cho các tam giác vuông $KPM$, $KPN$ và $OHM$:
$$KM^2 + KN^2 = 2KP^2 + (R + HM)^2 + (R - HM)^2 = 2OH^2 + 2R^2 + 2HM^2 = 2R^2 + 2OM^2 = 4R^2.$$
:::

### Nhóm 3: Tam giác nội tiếp, đường cao và đường kính

:::exercise
Cho tam giác $ABC$ vuông tại $A$ có $AB > AC$, đường cao $AH$ ($H$ thuộc $BC$). Trên cạnh $AB$ lấy điểm $M$ sao cho $AM = AC$. Kẻ $MK$ song song với $AC$ ($K$ thuộc $BC$) và $KI$ vuông góc với $AC$ tại $I$. Đường thẳng vuông góc với $BC$ tại $K$ cắt $AB$ tại $E$.

a) Chứng minh bốn điểm $A, I, H, K$ cùng thuộc một đường tròn.

b) Chứng minh $MK^2 = ME \cdot MB$ và $CH \cdot CB = CK \cdot HA$.

c) Chứng minh $\dfrac{1}{AC^2} = \dfrac{1}{BC^2} + \dfrac{1}{KC^2}$.

![Tam giác ABC vuông tại A, AB lớn hơn AC, đường cao AH. M trên AB với AM bằng AC, MK song song với AC (K trên BC), KI vuông góc với AC tại I, đường vuông góc với BC tại K cắt AB tại E.](/assets/img/hinh-vao-10/g2-14.svg)

::hint
Ý b): tứ giác $AMKI$ là hình chữ nhật nên $IK = AM = AC$; hai tích ở phần hai cùng bằng $AC^2$. Ý c): dùng $CB = \dfrac{AC^2}{CH}$ và $CK = \dfrac{AC^2}{AH}$ từ ý b).

::solution
a) Vì $\widehat{AIK} = 90^\circ$ và $\widehat{AHK} = 90^\circ$, hai tam giác vuông $AIK$ và $AHK$ có chung cạnh huyền $AK$. Vậy bốn điểm $A, I, H, K$ cùng thuộc đường tròn đường kính $AK$.

b) *Nghĩ ngược:* $MK^2 = ME \cdot MB \Leftarrow \triangle MEK \backsim \triangle MKB \Leftarrow KM$ là đường cao của tam giác vuông $EKB$.

Vì $MK \parallel AC$ và $AC \perp AB$ nên $MK \perp AB$. Tam giác $EKB$ vuông tại $K$ có $KM$ là đường cao. Hai tam giác vuông $MEK$ và $MKB$ có $\widehat{MEK} = \widehat{MKB}$ (cùng phụ với $\widehat{MBK}$), nên $\triangle MEK \backsim \triangle MKB$ (g.g). Suy ra $\dfrac{ME}{MK} = \dfrac{MK}{MB}$, tức $MK^2 = ME \cdot MB$.

*Nghĩ ngược:* $CH \cdot CB = CK \cdot HA \Leftarrow$ cả hai tích cùng bằng $AC^2$ $\Leftarrow IK = AC$ và $\triangle KIC \backsim \triangle AHC$.

Tứ giác $AMKI$ có ba góc vuông nên là hình chữ nhật, do đó $IK = AM = AC$. Hai tam giác $KIC$ và $AHC$ có $\widehat{KIC} = \widehat{AHC} = 90^\circ$ và chung góc $C$, nên $\triangle KIC \backsim \triangle AHC$ (g.g). Suy ra $\dfrac{KC}{AC} = \dfrac{IK}{HA}$, tức $CK \cdot HA = AC \cdot IK = AC^2$.

Hai tam giác vuông $CHA$ và $CAB$ có chung góc $C$ nên $\triangle CHA \backsim \triangle CAB$ (g.g), suy ra $CH \cdot CB = AC^2$. Vậy $CH \cdot CB = CK \cdot HA$.

c) Từ ý b), $CB = \dfrac{AC^2}{CH}$ và $CK = \dfrac{AC^2}{AH}$. Áp dụng định lí Pythagore cho tam giác $AHC$ vuông tại $H$:
$$\dfrac{1}{BC^2} + \dfrac{1}{KC^2} = \dfrac{CH^2}{AC^4} + \dfrac{AH^2}{AC^4} = \dfrac{CH^2 + AH^2}{AC^4} = \dfrac{AC^2}{AC^4} = \dfrac{1}{AC^2}.$$
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn, nội tiếp đường tròn $(O; R)$. Hai đường cao $BM$, $CN$ của tam giác cắt nhau tại $H$.

a) Chứng minh tứ giác $AMHN$ nội tiếp.

b) Đường thẳng $AH$ cắt $BC$ tại $D$ và cắt đường tròn $(O; R)$ tại điểm thứ hai $P$. Chứng minh $BC$ là tia phân giác của góc $\widehat{MBP}$.

c) Gọi $I$ là tâm đường tròn ngoại tiếp tứ giác $AMHN$, $F$ là giao điểm của $IM$ và $AB$. Chứng minh $FM^2 = FN \cdot FB$.

![Tam giác nhọn ABC nội tiếp đường tròn (O; R), hai đường cao BM, CN cắt nhau tại H; AH cắt BC tại D và cắt đường tròn tại P. I là trung điểm AH, IM cắt đường thẳng AB tại F.](/assets/img/hinh-vao-10/g2-15.svg)

::hint
Ý c): gọi $K$ là trung điểm của $BC$. Chứng minh $IM \perp KM$, rồi viết cả hai vế qua $FK^2 - KM^2$ (để ý $KN = KB = KM$).

::solution
a) Vì $\widehat{AMH} = \widehat{ANH} = 90^\circ$, hai tam giác vuông $AMH$ và $ANH$ có chung cạnh huyền $AH$. Vậy tứ giác $AMHN$ nội tiếp đường tròn đường kính $AH$, có tâm $I$ là trung điểm của $AH$.

b) *Nghĩ ngược:* $\widehat{MBC} = \widehat{CBP} \Leftarrow$ cả hai góc cùng bằng $90^\circ - \widehat{ACB}$.

Ba đường cao của tam giác đồng quy tại $H$, nên $AH \perp BC$ tại $D$. Trong tam giác $BMC$ vuông tại $M$: $\widehat{MBC} = 90^\circ - \widehat{ACB}$. Trong đường tròn $(O)$, $\widehat{CBP} = \widehat{CAP}$ (cùng chắn cung $CP$), và trong tam giác $ADC$ vuông tại $D$: $\widehat{CAP} = \widehat{CAD} = 90^\circ - \widehat{ACB}$. Do đó $\widehat{MBC} = \widehat{CBP}$, tức $BC$ là tia phân giác của góc $\widehat{MBP}$.

c) *Nghĩ ngược:* $FM^2 = FN \cdot FB \Leftarrow$ cả hai vế bằng $FK^2 - KM^2 \Leftarrow FM \perp KM$ và $KN = KM$.

Gọi $K$ là trung điểm của $BC$ và $L$ là trung điểm của $NB$. Trong các tam giác vuông $BMC$ và $BNC$, các đường trung tuyến ứng với cạnh huyền cho $KM = KN = KB = KC$.

Tam giác $IAM$ cân tại $I$ nên $\widehat{IMA} = \widehat{IAM}$; tam giác $KMC$ cân tại $K$ nên $\widehat{KMC} = \widehat{KCM}$. Tam giác $ADC$ vuông tại $D$ nên $\widehat{IAM} + \widehat{KCM} = \widehat{DAC} + \widehat{DCA} = 90^\circ$. Vì $M$ nằm giữa $A$ và $C$:
$$\widehat{IMK} = 180^\circ - \widehat{IMA} - \widehat{KMC} = 180^\circ - 90^\circ = 90^\circ.$$
Do đó tam giác $FMK$ vuông tại $M$ và $FM^2 = FK^2 - KM^2$.

Tam giác $KNB$ cân tại $K$ nên $KL \perp NB$. Trên hình, $N$ nằm giữa $F$ và $B$, nên $FN = FL - LN$ và $FB = FL + LB = FL + LN$. Áp dụng định lí Pythagore cho các tam giác vuông $KLF$, $KLN$:
$$FN \cdot FB = FL^2 - LN^2 = (FK^2 - KL^2) - (KN^2 - KL^2) = FK^2 - KN^2 = FK^2 - KM^2.$$
Vậy $FM^2 = FN \cdot FB$.
:::

:::exercise
Cho tam giác $ABC$. Đường tròn $(O)$ đường kính $BC$ cắt $AB$, $AC$ lần lượt tại $E$ và $D$; $CE$ cắt $BD$ tại $H$.

a) Chứng minh $AH$ vuông góc với $BC$ tại $F$.

b) Chứng minh tứ giác $BEHF$ nội tiếp.

c) Đường thẳng $EF$ cắt đường tròn $(O)$ tại $K$ ($K$ khác $E$). Chứng minh $DK \parallel AF$.

![Tam giác ABC, đường tròn (O) đường kính BC cắt AB, AC tại E, D; CE cắt BD tại H; AH cắt BC tại F; EF cắt đường tròn tại K.](/assets/img/hinh-vao-10/g2-16.svg)

::hint
Ý c): chứng minh $\widehat{EKD} = \widehat{EFA}$ (hai góc đồng vị), bằng cách đi qua $\widehat{EBD}$ trong đường tròn $(O)$ và qua đường tròn ngoại tiếp $BEHF$.

::solution
a) Các góc $\widehat{BEC}$ và $\widehat{BDC}$ chắn nửa đường tròn nên $CE \perp AB$ và $BD \perp AC$. Như vậy $CE$ và $BD$ là hai đường cao của tam giác $ABC$, cắt nhau tại trực tâm $H$. Đường cao thứ ba đi qua $H$, nên $AH \perp BC$ tại $F$.

b) Vì $\widehat{BEH} = \widehat{BFH} = 90^\circ$, hai tam giác vuông $BEH$ và $BFH$ có chung cạnh huyền $BH$. Vậy tứ giác $BEHF$ nội tiếp đường tròn đường kính $BH$.

c) *Nghĩ ngược:* $DK \parallel AF \Leftarrow \widehat{FKD} = \widehat{EFA}$ (đồng vị) $\Leftarrow \widehat{EKD} = \widehat{EBD} = \widehat{EFH}$.

Trong đường tròn $(O)$, $\widehat{EKD} = \widehat{EBD}$ (cùng chắn cung $ED$). Trong đường tròn ngoại tiếp tứ giác $BEHF$, $\widehat{EBH} = \widehat{EFH}$ (cùng chắn cung $EH$). Vì $H$ nằm trên $BD$ và trên $AF$, ta có
$$\widehat{EKD} = \widehat{EBD} = \widehat{EBH} = \widehat{EFH} = \widehat{EFA}.$$
Điểm $F$ nằm trong đường tròn nên $F$ nằm giữa $E$ và $K$; do đó $\widehat{FKD} = \widehat{EKD}$. Hai đường thẳng $KD$ và $FA$ bị đường thẳng $KE$ cắt tạo ra hai góc đồng vị $\widehat{FKD}$ và $\widehat{EFA}$ bằng nhau ($D$ và $A$ nằm cùng phía đối với $KE$). Vậy $DK \parallel AF$.
:::

:::exercise
Cho tam giác $ABC$ vuông tại $A$ ($AB > AC$). Trên cạnh $AC$ lấy điểm $M$ ($M$ khác $A$ và $C$). Đường tròn đường kính $MC$ cắt $BC$ tại $E$ và cắt đường thẳng $BM$ tại $D$ ($E$ khác $C$, $D$ khác $M$).

a) Chứng minh tứ giác $ABCD$ nội tiếp.

b) Chứng minh $\widehat{ABD} = \widehat{MED}$.

c) Đường thẳng $AD$ cắt đường tròn đường kính $MC$ tại $N$ ($N$ khác $D$). Đường thẳng $MD$ cắt $CN$ tại $K$, $MN$ cắt $CD$ tại $H$. Chứng minh $KH \parallel NE$.

![Tam giác ABC vuông tại A, M trên cạnh AC; đường tròn đường kính MC cắt BC tại E, cắt BM tại D. AD cắt đường tròn tại N; MD cắt CN tại K, MN cắt CD tại H.](/assets/img/hinh-vao-10/g2-17.svg)

::hint
Ý c): $H$ là trực tâm của tam giác $KMC$, nên $KH \perp AC$. Còn lại, chứng minh $NE \parallel AB$ nhờ $\widehat{NEC} = \widehat{NDC} = \widehat{ABC}$.

::solution
a) Theo giả thiết $\widehat{BAC} = 90^\circ$. Góc $\widehat{MDC}$ chắn nửa đường tròn đường kính $MC$ nên $\widehat{BDC} = 90^\circ$. Hai tam giác vuông $BAC$ và $BDC$ có chung cạnh huyền $BC$, nên tứ giác $ABCD$ nội tiếp đường tròn đường kính $BC$.

b) Trong đường tròn đường kính $BC$, $\widehat{ABD} = \widehat{ACD}$ (cùng chắn cung $AD$). Trong đường tròn đường kính $MC$, $\widehat{MCD} = \widehat{MED}$ (cùng chắn cung $MD$). Vì $M$ nằm trên $AC$ nên $\widehat{ACD} = \widehat{MCD}$. Vậy $\widehat{ABD} = \widehat{MED}$.

c) *Nghĩ ngược:* $KH \parallel NE \Leftarrow$ cả hai cùng vuông góc với $AC \Leftarrow H$ là trực tâm tam giác $KMC$, và $NE \parallel AB$.

Trong đường tròn đường kính $MC$, các góc $\widehat{MDC}$ và $\widehat{MNC}$ chắn nửa đường tròn, nên $CD \perp MK$ tại $D$ và $MN \perp CK$ tại $N$. Như vậy $CD$ và $MN$ là hai đường cao của tam giác $KMC$, cắt nhau tại trực tâm $H$. Do đó $KH \perp MC$, tức $KH \perp AC$.

Trên hình, $D$ nằm giữa $A$ và $N$, nên $\widehat{NDC} = 180^\circ - \widehat{ADC}$. Tứ giác $ABCD$ nội tiếp nên $\widehat{ADC} = 180^\circ - \widehat{ABC}$, suy ra $\widehat{NDC} = \widehat{ABC}$. Trong đường tròn đường kính $MC$, $\widehat{NEC} = \widehat{NDC}$ (cùng chắn cung $NC$). Vậy $\widehat{NEC} = \widehat{ABC}$; hai góc này đồng vị nên $NE \parallel AB$, mà $AB \perp AC$, nên $NE \perp AC$.

Hai đường thẳng $KH$ và $NE$ cùng vuông góc với $AC$, nên $KH \parallel NE$.
:::

:::exercise
Cho tam giác $ABC$ có ba góc nhọn ($AB < AC$), nội tiếp đường tròn $(O; R)$. Vẽ $AH$ vuông góc với $BC$ tại $H$; từ $H$ vẽ $HP$ vuông góc với $AB$ tại $P$ và $HQ$ vuông góc với $AC$ tại $Q$. Vẽ đường kính $AE$ cắt $PQ$ tại $I$; tia $PQ$ cắt đường tròn $(O; R)$ tại $K$.

a) Chứng minh tứ giác $APHQ$ nội tiếp.

b) Chứng minh $AP \cdot AB = AQ \cdot AC$ và $\widehat{AQI} = \widehat{AEC}$.

c) Chứng minh $AH = AK$.

![Tam giác nhọn ABC nội tiếp đường tròn (O; R), AB nhỏ hơn AC, AH vuông góc với BC; HP, HQ vuông góc với AB, AC. Đường kính AE cắt PQ tại I, tia PQ cắt đường tròn tại K.](/assets/img/hinh-vao-10/g2-18.svg)

::hint
Ý c): từ ý b) suy ra $AE \perp PQ$ tại $I$. Sau đó $AK^2 = AI \cdot AE = AQ \cdot AC = AH^2$.

::solution
a) Vì $\widehat{APH} = \widehat{AQH} = 90^\circ$, hai tam giác vuông $APH$ và $AQH$ có chung cạnh huyền $AH$. Vậy tứ giác $APHQ$ nội tiếp đường tròn đường kính $AH$.

b) *Nghĩ ngược:* $AP \cdot AB = AQ \cdot AC \Leftarrow$ cả hai tích cùng bằng $AH^2$.

Hai tam giác vuông $APH$ và $AHB$ có chung góc $A$ nên $\triangle APH \backsim \triangle AHB$ (g.g), suy ra $AP \cdot AB = AH^2$. Tương tự, $AQ \cdot AC = AH^2$. Vậy $AP \cdot AB = AQ \cdot AC$.

Từ đẳng thức này, $\dfrac{AP}{AC} = \dfrac{AQ}{AB}$; hai tam giác $APQ$ và $ACB$ có chung góc $A$ nên $\triangle APQ \backsim \triangle ACB$ (c.g.c), suy ra $\widehat{AQP} = \widehat{ABC}$. Trong đường tròn $(O)$, $\widehat{AEC} = \widehat{ABC}$ (cùng chắn cung $AC$). Trên hình, $I$ nằm trên tia $QP$, nên $\widehat{AQI} = \widehat{AQP} = \widehat{ABC} = \widehat{AEC}$.

c) *Nghĩ ngược:* $AH = AK \Leftarrow AK^2 = AI \cdot AE = AQ \cdot AC = AH^2 \Leftarrow AE \perp PK$ tại $I$.

Hai tam giác $AQI$ và $AEC$ có chung góc $A$ và $\widehat{AQI} = \widehat{AEC}$, nên $\widehat{AIQ} = \widehat{ACE}$. Góc $\widehat{ACE}$ chắn nửa đường tròn nên $\widehat{ACE} = 90^\circ$, do đó $AE \perp PQ$ tại $I$.

Vì $\widehat{AIQ} = \widehat{ACE} = 90^\circ$ và chung góc $A$, ta có $\triangle AIQ \backsim \triangle ACE$ (g.g), suy ra $\dfrac{AI}{AC} = \dfrac{AQ}{AE}$, tức $AI \cdot AE = AQ \cdot AC = AH^2$.

Góc $\widehat{AKE}$ chắn nửa đường tròn nên tam giác $AKE$ vuông tại $K$, có $KI$ là đường cao ($KI \perp AE$). Hai tam giác vuông $AIK$ và $AKE$ có chung góc $A$, nên $\triangle AIK \backsim \triangle AKE$ (g.g), suy ra $AK^2 = AI \cdot AE$. Vậy $AK^2 = AH^2$, tức $AH = AK$.
:::

:::exercise
Cho tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$. Kẻ đường kính $AD$. Đường thẳng đi qua $B$ vuông góc với $AD$ tại $E$ và cắt $AC$ tại $F$. Gọi $H$ là hình chiếu vuông góc của $B$ trên $AC$ và $M$ là trung điểm của $BC$.

a) Chứng minh $CDEF$ là tứ giác nội tiếp.

b) Chứng minh $\widehat{MHC} + \widehat{BAD} = 90^\circ$.

c) Chứng minh $\dfrac{HC}{HF} + 1 = \dfrac{BC}{HE}$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), đường kính AD. Đường thẳng qua B vuông góc với AD tại E cắt AC tại F; H là hình chiếu của B trên AC, M là trung điểm BC.](/assets/img/hinh-vao-10/g2-19.svg)

::hint
Đây là hình của ví dụ 2 (điểm $F$ đóng vai điểm $G$). Hãy chứng minh lại $H, E, M$ thẳng hàng, rồi kẻ qua $F$ đường thẳng song song với $BC$ như ở ý c) của ví dụ ấy.

::solution
a) Góc $\widehat{ACD}$ chắn nửa đường tròn nên $\widehat{FCD} = 90^\circ$. Vì $BF \perp AD$ tại $E$ nên $\widehat{FED} = 90^\circ$. Hai tam giác vuông $FCD$ và $FED$ có chung cạnh huyền $FD$, nên tứ giác $CDEF$ nội tiếp đường tròn đường kính $DF$.

b) Tam giác $BHC$ vuông tại $H$ có $HM$ là đường trung tuyến ứng với cạnh huyền, nên $MH = MC$ và $\widehat{MHC} = \widehat{MCH} = \widehat{ACB}$. Góc $\widehat{ABD}$ chắn nửa đường tròn nên $\widehat{BAD} = 90^\circ - \widehat{ADB} = 90^\circ - \widehat{ACB}$ (vì $\widehat{ADB} = \widehat{ACB}$ cùng chắn cung $AB$). Vậy $\widehat{MHC} + \widehat{BAD} = 90^\circ$.

c) *Nghĩ ngược:* đẳng thức $\Leftarrow$ biểu diễn $HC$, $HF$, $HE$ qua $TF = x$ và $MC = m$ $\Leftarrow$ $H, E, M$ thẳng hàng và kẻ $FT \parallel BC$.

Vì $\widehat{AHB} = \widehat{AEB} = 90^\circ$ nên tứ giác $AHEB$ nội tiếp đường tròn đường kính $AB$, suy ra $\widehat{EHC} = 180^\circ - \widehat{AHE} = \widehat{ABE}$. Trong tam giác $ABE$ vuông tại $E$, $\widehat{ABE} = 90^\circ - \widehat{BAD} = \widehat{ACB}$ (theo ý b). Như vậy $\widehat{EHC} = \widehat{ACB} = \widehat{MHC}$. Vì $E$ và $M$ cùng phía đối với $AC$ nên $H, E, M$ thẳng hàng.

Qua $F$ kẻ đường thẳng song song với $BC$, cắt $HM$ tại $T$. Đặt $TF = x$, $MC = MB = MH = m$. Vì $\widehat{TFH} = \widehat{MCH} = \widehat{MHC}$ (đồng vị và tam giác $MHC$ cân) nên tam giác $THF$ cân tại $T$: $TH = x$.

Theo định lí Thalès trong tam giác $HMC$: $\dfrac{HF}{HC} = \dfrac{TF}{MC} = \dfrac{x}{m}$, nên $\dfrac{HC}{HF} = \dfrac{m}{x}$. Theo hệ quả định lí Thalès với $TF \parallel MB$ và $E = BF \cap TM$: $\dfrac{ET}{EM} = \dfrac{x}{m}$. Vì $E$ nằm giữa $T$ và $M$ với $TM = m - x$, ta có $ET = \dfrac{x(m - x)}{x + m}$ và
$$HE = HT + TE = x + \dfrac{x(m - x)}{x + m} = \dfrac{2xm}{x + m}.$$
Do đó
$$\dfrac{BC}{HE} = \dfrac{2m(x + m)}{2xm} = \dfrac{x + m}{x} = 1 + \dfrac{m}{x} = 1 + \dfrac{HC}{HF}.$$
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$). Kẻ đường kính $AD$ của đường tròn ngoại tiếp $(O)$ của tam giác. Tiếp tuyến tại $D$ của đường tròn $(O)$ cắt đường thẳng $BC$ tại $K$. Tia $KO$ cắt $AB$ tại $M$, cắt $AC$ tại $N$. Gọi $H$ là trung điểm của $BC$. Chứng minh:

a) Tứ giác $OHDK$ nội tiếp.

b) $KD^2 = KB \cdot KC$.

c) $OM = ON$.

![Tam giác nhọn ABC nội tiếp đường tròn (O), AB nhỏ hơn AC, đường kính AD. Tiếp tuyến tại D cắt BC tại K; tia KO cắt AB tại M, cắt AC tại N; H là trung điểm BC.](/assets/img/hinh-vao-10/g2-20.svg)

::hint
Ý c): qua $C$ kẻ đường thẳng song song với $MN$, cắt $AD$ tại $Q$ và cắt $AB$ tại $P$. Chỉ cần chứng minh $Q$ là trung điểm của $CP$, tức $HQ \parallel AB$. Hãy dùng $\widehat{QCH} = \widehat{QDH}$ cùng hai cặp tam giác đồng dạng quanh giao điểm $S$ của $AD$ và $BC$.

::solution
a) Vì $H$ là trung điểm của dây $BC$ nên $OH \perp BC$, tức $\widehat{OHK} = 90^\circ$. Vì $KD$ là tiếp tuyến tại $D$ nên $\widehat{ODK} = 90^\circ$. Hai tam giác vuông $OHK$ và $ODK$ có chung cạnh huyền $OK$, nên tứ giác $OHDK$ nội tiếp đường tròn đường kính $OK$.

b) Gọi $R$ là bán kính đường tròn $(O)$. Tam giác $ODK$ vuông tại $D$ nên $KD^2 = KO^2 - R^2$. Trên hình, $C$ nằm giữa $H$ và $K$, nên $KB = KH + HB$, $KC = KH - HC$ với $HB = HC$. Áp dụng định lí Pythagore:
$$KB \cdot KC = KH^2 - HC^2 = (KO^2 - OH^2) - (R^2 - OH^2) = KO^2 - R^2.$$
Vậy $KD^2 = KB \cdot KC$.

c) *Nghĩ ngược:* $OM = ON \Leftarrow QP = QC$ (Thalès) $\Leftarrow HQ \parallel AB \Leftarrow \widehat{CHQ} = \widehat{CBA} = \widehat{CDQ} \Leftarrow \widehat{QCH} = \widehat{QDH}$.

Qua $C$ kẻ đường thẳng song song với $MN$, cắt $AD$ tại $Q$ và cắt $AB$ tại $P$.

*Bước 1.* Vì $CQ \parallel KO$ nên $\widehat{QCH} = \widehat{OKH}$ (đồng vị). Trong đường tròn đường kính $OK$, $\widehat{OKH} = \widehat{ODH}$ (cùng chắn cung $OH$). Vì $Q$ nằm trên đoạn $DO$ nên $\widehat{ODH} = \widehat{QDH}$. Vậy $\widehat{QCH} = \widehat{QDH}$.

*Bước 2.* Gọi $S$ là giao điểm của $AD$ và $BC$; trên hình, $S$ nằm giữa $H$, $C$ và nằm giữa $Q$, $D$. Hai tam giác $SQC$ và $SHD$ có $\widehat{SCQ} = \widehat{SDH}$ (bước 1) và $\widehat{QSC} = \widehat{HSD}$ (đối đỉnh), nên $\triangle SQC \backsim \triangle SHD$ (g.g). Suy ra $\dfrac{SQ}{SH} = \dfrac{SC}{SD}$, tức $\dfrac{SQ}{SC} = \dfrac{SH}{SD}$. Hai tam giác $SQH$ và $SCD$ có tỉ số ấy và $\widehat{QSH} = \widehat{CSD}$ (đối đỉnh), nên $\triangle SQH \backsim \triangle SCD$ (c.g.c). Suy ra $\widehat{SHQ} = \widehat{SDC}$, tức $\widehat{CHQ} = \widehat{QDC}$.

*Bước 3.* Trong đường tròn $(O)$, $\widehat{ADC} = \widehat{ABC}$ (cùng chắn cung $AC$). Do đó $\widehat{CHQ} = \widehat{ABC}$; hai góc này đồng vị nên $HQ \parallel AB$. Trong tam giác $CBP$, $H$ là trung điểm của $BC$ và $HQ \parallel BP$, nên $Q$ là trung điểm của $CP$: $QP = QC$.

*Bước 4.* Vì $MN \parallel PC$, áp dụng hệ quả định lí Thalès trong các tam giác $APQ$ và $AQC$:
$$\dfrac{OM}{QP} = \dfrac{AO}{AQ} = \dfrac{ON}{QC}.$$
Mà $QP = QC$, nên $OM = ON$.
:::

:::exercise
Cho tam giác nhọn $ABC$ nội tiếp đường tròn $(O)$. Đường phân giác $AD$ của tam giác ($D$ thuộc $BC$) cắt đường tròn $(O)$ tại $P$. Gọi $M$ là điểm thay đổi trên đoạn $AD$ ($M$ khác $A$, $D$); $E$ và $F$ lần lượt là hình chiếu vuông góc của $M$ trên $AB$, $AC$. Gọi $K$ là giao điểm của $AD$ và $EF$. Đường thẳng $PO$ cắt đường tròn $(O)$ tại $Q$.

a) Chứng minh tứ giác $AEMF$ nội tiếp.

b) Chứng minh $\widehat{MAF} = \widehat{MFE}$ và $EF \parallel AQ$.

c) Gọi $I$ là giao điểm của $PQ$ và $BC$; kẻ $IH$ vuông góc với $EF$ tại $H$. Chứng minh $AK \cdot PI = QI \cdot KM$ và ba điểm $M, H, Q$ thẳng hàng.

![Tam giác nhọn ABC nội tiếp đường tròn (O), phân giác AD cắt đường tròn tại P, PO cắt đường tròn tại Q. M trên AD; E, F là hình chiếu của M trên AB, AC; AD cắt EF tại K; PQ cắt BC tại I, IH vuông góc với EF tại H.](/assets/img/hinh-vao-10/g2-21.svg)

::hint
Ý c): cả hai tỉ số $\dfrac{AK}{KM}$ và $\dfrac{QI}{PI}$ đều là bình phương của một tỉ số, nhờ hai tam giác vuông $AEM$ và $QBP$ đồng dạng. Phần thẳng hàng: gọi $H'$ là giao điểm của $MQ$ với $EF$ rồi dùng định lí Thalès đảo trong tam giác $QMP$.

::solution
a) Vì $\widehat{AEM} = \widehat{AFM} = 90^\circ$, hai tam giác vuông $AEM$ và $AFM$ có chung cạnh huyền $AM$. Vậy tứ giác $AEMF$ nội tiếp đường tròn đường kính $AM$.

b) Trong đường tròn đường kính $AM$, $\widehat{MFE} = \widehat{MAE}$ (cùng chắn cung $ME$). Vì $AD$ là tia phân giác nên $\widehat{MAE} = \widehat{BAD} = \widehat{DAC} = \widehat{MAF}$. Vậy $\widehat{MAF} = \widehat{MFE}$.

Hai tam giác vuông $AEM$ và $AFM$ có chung cạnh huyền $AM$ và $\widehat{EAM} = \widehat{FAM}$, nên $\triangle AEM = \triangle AFM$, suy ra $AE = AF$ và $ME = MF$. Do đó $AM$ là đường trung trực của $EF$, tức $EF \perp AD$ tại $K$. Góc $\widehat{PAQ}$ chắn nửa đường tròn nên $AQ \perp AP$. Hai đường thẳng $EF$ và $AQ$ cùng vuông góc với $AD$, nên $EF \parallel AQ$.

c) *Nghĩ ngược:* $AK \cdot PI = QI \cdot KM \Leftarrow \dfrac{AK}{KM} = \dfrac{QI}{PI} \Leftarrow \dfrac{AE^2}{EM^2} = \dfrac{QB^2}{BP^2} \Leftarrow \triangle AEM \backsim \triangle QBP$.

Vì $\widehat{BAP} = \widehat{PAC}$ nên hai dây $PB$, $PC$ bằng nhau; cùng với $OB = OC$, ta có $PQ$ là đường trung trực của $BC$, tức $PQ \perp BC$ tại trung điểm $I$ của $BC$.

Tam giác $AEM$ vuông tại $E$ có $EK$ là đường cao. Hai cặp tam giác vuông $AKE$, $AEM$ (chung góc $A$) và $MKE$, $MEA$ (chung góc $M$) đồng dạng, nên $AK \cdot AM = AE^2$ và $MK \cdot MA = ME^2$. Suy ra $\dfrac{AK}{KM} = \dfrac{AE^2}{ME^2}$.

Góc $\widehat{QBP}$ chắn nửa đường tròn nên tam giác $QBP$ vuông tại $B$ có đường cao $BI$. Tương tự, $QI \cdot QP = QB^2$ và $PI \cdot PQ = PB^2$, nên $\dfrac{QI}{PI} = \dfrac{QB^2}{PB^2}$.

Hai tam giác $AEM$ và $QBP$ có $\widehat{AEM} = \widehat{QBP} = 90^\circ$ và $\widehat{EAM} = \widehat{BAP} = \widehat{BQP}$ (cùng chắn cung $BP$), nên $\triangle AEM \backsim \triangle QBP$ (g.g). Suy ra $\dfrac{AE}{EM} = \dfrac{QB}{BP}$. Do đó $\dfrac{AK}{KM} = \dfrac{QI}{PI}$, tức $AK \cdot PI = QI \cdot KM$.

*Nghĩ ngược:* $M, H, Q$ thẳng hàng $\Leftarrow$ giao điểm $H'$ của $MQ$ và $EF$ thỏa $IH' \perp EF \Leftarrow IH' \parallel MP \Leftarrow \dfrac{QH'}{QM} = \dfrac{QI}{QP}$.

Từ $\dfrac{AK}{KM} = \dfrac{QI}{IP}$, với $K$ nằm giữa $A$, $M$ và $I$ nằm giữa $Q$, $P$, ta được $\dfrac{AK}{AM} = \dfrac{QI}{QP}$.

Gọi $H'$ là giao điểm của $MQ$ với $EF$. Vì $KH' \parallel AQ$ (ý b), định lí Thalès trong tam giác $MAQ$ cho $\dfrac{MH'}{MQ} = \dfrac{MK}{MA}$, suy ra $\dfrac{QH'}{QM} = \dfrac{AK}{AM} = \dfrac{QI}{QP}$. Theo định lí Thalès đảo trong tam giác $QMP$, $IH' \parallel MP$, tức $IH' \parallel AD$. Mà $AD \perp EF$, nên $IH' \perp EF$. Do đó $H'$ chính là chân đường vuông góc $H$ kẻ từ $I$ xuống $EF$. Vậy ba điểm $M, H, Q$ thẳng hàng.
:::

Bạn đã đi qua 21 bài, và nếu để ý, phần lớn ý cuối đều quy về một vài động tác quen: hai tích cùng bằng một bình phương, một cặp tam giác đồng dạng cạnh – góc – cạnh, hay một giao điểm được chứng minh là điểm đề cho. Khi gặp một đề lạ, bạn hãy bình tĩnh viết chuỗi nghĩ ngược ra nháp: rất có thể chiếc chìa khóa là một mô hình bạn đã quen từ trước.

</div>
