---
title: "Grade 10 entrance geometry: the midpoint lemma"
description: "Vietnamese-language geometry set for the grade 10 entrance exam: the midpoint lemma with a diameter and two tangents, worked examples and exercises."
minutes: 150
type: pack
textlang: vi
---

:::note In Vietnamese
This topic set prepares students for Vietnam's grade 10 entrance exam, so it is written in Vietnamese only.
:::

<div lang="vi">

Trong rất nhiều đề thi vào 10, ý cuối của bài hình chỉ hỏi một câu ngắn: "chứng minh $N$ là trung điểm của $CH$". Câu hỏi ấy gần như luôn đứng trên cùng một khung hình, gồm một đường kính, hai tiếp tuyến và một đoạn vuông góc với đường kính. Khi đã thuộc bổ đề dưới đây, bạn sẽ thấy các ý trung điểm, thẳng hàng hay song song ở cuối đề chỉ là một bài toán quen khoác những chiếc áo khác nhau.

## Bổ đề then chốt

:::theorem Bổ đề 1: trung tuyến chia đôi mọi đoạn song song với cạnh đáy
Cho tam giác $BAD$ có $M$ là trung điểm của $AD$. Một đường thẳng song song với $AD$ cắt các đoạn $BA$, $BM$, $BD$ lần lượt tại $H$, $N$, $C$. Khi đó $N$ là trung điểm của $HC$.

*Chứng minh.* Vì $HN \parallel AM$ nên theo hệ quả của định lí Thalès trong tam giác $BAM$, ta có $\dfrac{HN}{AM} = \dfrac{BN}{BM}$. Tương tự, $NC \parallel MD$ nên trong tam giác $BMD$, ta có $\dfrac{NC}{MD} = \dfrac{BN}{BM}$. Do đó $\dfrac{HN}{AM} = \dfrac{NC}{MD}$; mà $AM = MD$ nên $HN = NC$.
:::

:::theorem Bổ đề 2: hai tiếp tuyến và đầu kia của đường kính
Cho đường tròn $(O)$ đường kính $AB$ và điểm $C$ thuộc đường tròn ($C$ khác $A$, $B$). Tiếp tuyến tại $A$ và tiếp tuyến tại $C$ cắt nhau tại $M$; đường thẳng $BC$ cắt tiếp tuyến tại $A$ ở $D$; $CH \perp AB$ tại $H$. Khi đó:

(i) $M$ là trung điểm của $AD$;

(ii) đường thẳng $MB$ đi qua trung điểm của $CH$.

*Chứng minh.* (i) Góc $\widehat{ACB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$, suy ra $\widehat{ACD} = 90^\circ$. Vì $MA = MC$ (tính chất hai tiếp tuyến cắt nhau) nên tam giác $MAC$ cân tại $M$, tức $\widehat{MAC} = \widehat{MCA}$. Tam giác $ACD$ vuông tại $C$ nên $\widehat{MDC} = 90^\circ - \widehat{MAC}$, còn $\widehat{MCD} = 90^\circ - \widehat{MCA}$. Do đó $\widehat{MDC} = \widehat{MCD}$, tam giác $MCD$ cân tại $M$, nên $MD = MC = MA$.

(ii) Hai đường thẳng $CH$ và $AD$ cùng vuông góc với $AB$ nên $CH \parallel AD$. Áp dụng Bổ đề 1 cho tam giác $BAD$ có trung tuyến $BM$, ta được $MB$ cắt $CH$ tại trung điểm của $CH$.
:::

Bổ đề 2 không cần đến góc tạo bởi tia tiếp tuyến và dây cung. Mọi bước đều là tam giác cân, góc nội tiếp chắn nửa đường tròn và định lí Thalès, nên bạn có thể chép lại nguyên vẹn vào bài thi.

## Dấu hiệu nhận ra và cách làm

- **Khung hình:** đường kính $AB$ cùng tiếp tuyến tại $A$; một tiếp tuyến khác (tiếp điểm $C$) cắt nó tại $M$; một đoạn từ $C$ vuông góc với $AB$. Khi thấy đủ ba thứ ấy, bạn hãy nghĩ ngay tới Bổ đề 2.
- **Bước 1: dựng điểm phụ.** Kéo dài $BC$ cắt tiếp tuyến tại $A$ ở $D$, rồi chứng minh $M$ là trung điểm của $AD$ bằng tam giác cân $MCD$.
- **Bước 2: dùng Thalès.** Vì $CH \parallel AD$, trung tuyến $BM$ của tam giác $BAD$ chia đôi $CH$.
- **Câu hỏi đội lốt.** Đề có thể hỏi "$A, I, M$ thẳng hàng", "$IM \parallel CD$", "$HI \perp AB$" hay "$E, C, D$ thẳng hàng". Bạn hãy quy về "đi qua trung điểm", rồi dùng đường trung bình hoặc dựng một giao điểm phụ và chứng minh nó trùng với điểm cần tìm.
- **Đường tròn ẩn.** Ở vài bài khó, khung hình trên nằm trong một đường tròn thứ hai mà đề không vẽ sẵn. Khi thấy hai đoạn bằng nhau xuất phát từ một điểm và vuông góc với hai bán kính, bạn hãy thử tìm đường tròn ấy.

:::tip Nghĩ ngược cho ý "trung điểm"
Trước khi viết, bạn ghi ra nháp: "$N$ là trung điểm của $HC$ $\Leftarrow \dfrac{HN}{AM} = \dfrac{NC}{MD}$ và $AM = MD$ $\Leftarrow CH \parallel AD$ và tam giác $MCD$ cân $\Leftarrow \widehat{ACD} = 90^\circ$ và $MA = MC$". Chuỗi ấy chạm tới giả thiết sau đúng ba bước.
:::

## Ví dụ minh họa

:::example
Cho đường tròn $(O)$ đường kính $AB$. Trên tiếp tuyến tại $A$ của đường tròn, lấy điểm $M$ khác $A$; từ $M$ kẻ tiếp tuyến thứ hai $MC$ với đường tròn ($C$ là tiếp điểm). Kẻ $CH \perp AB$ tại $H$. Đường thẳng $MB$ cắt đường tròn tại điểm thứ hai $K$ và cắt $HC$ tại $N$. Chứng minh rằng:

a) Bốn điểm $A, K, N, H$ cùng thuộc một đường tròn.

b) $BC^2 = BN \cdot BK$.

c) $N$ là trung điểm của $HC$.

![Đường tròn (O) đường kính AB, tiếp tuyến tại A và tiếp tuyến tại C cắt nhau tại M, CH vuông góc với AB tại H. Đường thẳng MB cắt đường tròn tại K và cắt CH tại N.](/assets/img/hinh-vao-10/td-1.svg)

**Lời giải.**

a) Góc $\widehat{AKB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{AKB} = 90^\circ$; vì $N$ nằm trên đoạn $KB$ nên $\widehat{AKN} = 90^\circ$. Lại có $\widehat{AHN} = 90^\circ$ vì $CH \perp AB$. Hai tam giác vuông $AKN$ và $AHN$ có chung cạnh huyền $AN$, nên $K$ và $H$ cùng thuộc đường tròn đường kính $AN$. Vậy bốn điểm $A, K, N, H$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $BC^2 = BN \cdot BK \Leftarrow BC^2 = BH \cdot BA$ và $BN \cdot BK = BH \cdot BA$ $\Leftarrow$ hai cặp tam giác vuông chung góc $B$.

Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Hai tam giác $BHC$ và $BCA$ có $\widehat{BHC} = \widehat{BCA} = 90^\circ$ và chung góc $B$, nên $\triangle BHC \backsim \triangle BCA$ (g.g). Suy ra $\dfrac{BH}{BC} = \dfrac{BC}{BA}$, tức $BC^2 = BH \cdot BA$. $\quad (1)$

Hai tam giác $BHN$ và $BKA$ có $\widehat{BHN} = \widehat{BKA} = 90^\circ$ và chung góc $B$, nên $\triangle BHN \backsim \triangle BKA$ (g.g). Suy ra $\dfrac{BH}{BK} = \dfrac{BN}{BA}$, tức $BN \cdot BK = BH \cdot BA$. $\quad (2)$

Từ $(1)$ và $(2)$ suy ra $BC^2 = BN \cdot BK$.

c) *Nghĩ ngược:* $NH = NC \Leftarrow \dfrac{NH}{MA} = \dfrac{NC}{MD}$ và $MA = MD$ $\Leftarrow CH \parallel AD$ và tam giác $MCD$ cân, với $D$ là giao điểm của $BC$ và $AM$.

Gọi $D$ là giao điểm của đường thẳng $BC$ với tiếp tuyến $AM$. Vì $\widehat{ACB} = 90^\circ$ nên $\widehat{ACD} = 90^\circ$. Ta có $MA = MC$ (tính chất hai tiếp tuyến cắt nhau), nên tam giác $MAC$ cân tại $M$ và $\widehat{MAC} = \widehat{MCA}$. Trong tam giác $ACD$ vuông tại $C$, ta có $\widehat{MDC} = 90^\circ - \widehat{MAC}$ và $\widehat{MCD} = 90^\circ - \widehat{MCA}$. Suy ra $\widehat{MDC} = \widehat{MCD}$, tức tam giác $MCD$ cân tại $M$, nên $MD = MC = MA$.

Vì $CH$ và $AD$ cùng vuông góc với $AB$ nên $CH \parallel AD$. Theo hệ quả của định lí Thalès, trong tam giác $BAM$ có $HN \parallel AM$ nên $\dfrac{HN}{AM} = \dfrac{BN}{BM}$; trong tam giác $BMD$ có $NC \parallel MD$ nên $\dfrac{NC}{MD} = \dfrac{BN}{BM}$. Do đó $\dfrac{HN}{AM} = \dfrac{NC}{MD}$; mà $AM = MD$ nên $HN = NC$. Vậy $N$ là trung điểm của $HC$.
:::

Ở ví dụ thứ hai, đề không cho hai tiếp tuyến mà cho một điểm $P$ khá lạ trên tiếp tuyến tại $A$. Bạn thử đoán xem $P$ thực chất là điểm nào, rồi đối chiếu với lời giải.

:::example
Cho đường tròn $(O; R)$ đường kính $AB$ và bán kính $OC \perp AB$. Lấy điểm $M$ bất kì trên cung nhỏ $AC$ ($M$ khác $A$ và $C$); $MB$ cắt $AC$ tại $H$. Gọi $K$ là hình chiếu của $H$ trên $AB$.

a) Chứng minh bốn điểm $C, B, H, K$ cùng thuộc một đường tròn.

b) Chứng minh $CA$ là tia phân giác của góc $\widehat{MCK}$.

c) Kẻ tiếp tuyến $Ax$ của đường tròn $(O)$ tại $A$ (tia $Ax$ và điểm $M$ cùng phía đối với $AB$). Lấy điểm $P$ trên $Ax$ sao cho $\dfrac{AP \cdot MB}{MA} = R$. Chứng minh $PB$ đi qua trung điểm của đoạn thẳng $HK$.

![Đường tròn (O) đường kính AB, bán kính OC vuông góc với AB, M thuộc cung nhỏ AC. MB cắt AC tại H, K là hình chiếu của H trên AB. Điểm P trên tiếp tuyến tại A, đường thẳng PB đi qua trung điểm N của HK.](/assets/img/hinh-vao-10/td-2.svg)

**Lời giải.**

a) Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$, tức $\widehat{HCB} = 90^\circ$. Lại có $\widehat{HKB} = 90^\circ$. Hai tam giác vuông $HCB$ và $HKB$ có chung cạnh huyền $HB$, nên $C$ và $K$ cùng thuộc đường tròn đường kính $HB$. Vậy bốn điểm $C, B, H, K$ cùng thuộc một đường tròn.

b) *Nghĩ ngược:* $\widehat{MCA} = \widehat{ACK} \Leftarrow \widehat{MCA} = \widehat{MBA}$ và $\widehat{ACK} = \widehat{HBK}$ $\Leftarrow$ góc nội tiếp trong hai đường tròn.

Trong đường tròn $(O)$, hai góc nội tiếp $\widehat{MCA}$ và $\widehat{MBA}$ cùng chắn cung $MA$, nên $\widehat{MCA} = \widehat{MBA}$. Trong đường tròn đường kính $HB$ (ý a), hai góc nội tiếp $\widehat{HCK}$ và $\widehat{HBK}$ cùng chắn cung $HK$, nên $\widehat{ACK} = \widehat{HCK} = \widehat{HBK} = \widehat{MBA}$. Do đó $\widehat{MCA} = \widehat{ACK}$.

Điểm $M$ nằm trên cung nhỏ $AC$, còn $K$ nằm trên đoạn $AB$, nên $M$ và $K$ nằm khác phía đối với đường thẳng $AC$. Vậy tia $CA$ nằm giữa hai tia $CM$, $CK$, và $CA$ là tia phân giác của góc $\widehat{MCK}$.

c) *Nghĩ ngược:* $PB$ đi qua trung điểm của $HK \Leftarrow P$ là trung điểm của $AQ$ (với $Q$ là giao điểm của $BM$ và $Ax$) $\Leftarrow OP \parallel BQ \Leftarrow \triangle PAO \backsim \triangle AMB$.

Từ giả thiết, $AP \cdot MB = R \cdot MA = AO \cdot MA$, nên $\dfrac{AP}{AO} = \dfrac{MA}{MB}$. Góc $\widehat{AMB}$ chắn nửa đường tròn nên $\widehat{AMB} = 90^\circ = \widehat{PAO}$. Hai tam giác $PAO$ và $AMB$ có $\widehat{PAO} = \widehat{AMB}$ và $\dfrac{AP}{AO} = \dfrac{MA}{MB}$, nên $\triangle PAO \backsim \triangle AMB$ (c.g.c). Suy ra $\widehat{AOP} = \widehat{ABM}$. Hai góc này ở vị trí đồng vị ($P$ và $M$ cùng phía đối với $AB$), nên $OP \parallel BM$.

Gọi $Q$ là giao điểm của đường thẳng $BM$ với $Ax$. Trong tam giác $ABQ$, $O$ là trung điểm của $AB$ và $OP \parallel BQ$, nên $P$ là trung điểm của $AQ$.

Vì $HK$ và $AQ$ cùng vuông góc với $AB$ nên $HK \parallel AQ$; hơn nữa $K$ nằm trên $BA$ và $H$ nằm trên $BQ$. Gọi $N$ là giao điểm của $PB$ và $HK$. Theo hệ quả của định lí Thalès, $\dfrac{KN}{AP} = \dfrac{BN}{BP} = \dfrac{NH}{PQ}$. Mà $AP = PQ$ nên $KN = NH$. Vậy $PB$ đi qua trung điểm $N$ của đoạn thẳng $HK$.

*Nhận xét.* Tam giác $AMQ$ vuông tại $M$ có $MP$ là đường trung tuyến, nên $PM = PA$. Khi đó $\triangle PMO = \triangle PAO$ (c.c.c), suy ra $\widehat{PMO} = 90^\circ$ và $PM$ cũng là tiếp tuyến của đường tròn. Điểm $P$ "lạ" trong đề thực chất là giao điểm của hai tiếp tuyến tại $A$ và $M$, đúng khung hình của Bổ đề 2.
:::

:::warning Chỗ dễ trượt
Điểm $D$ trong Bổ đề 2 (hay điểm $Q$ ở ví dụ 2) không có trong đề, nên bạn phải gọi tên nó rõ ràng trước khi dùng. Hai điều "$M$ là trung điểm của $AD$" và "$CH \parallel AD$" cũng không phải giả thiết: bạn cần viết đủ lí do (tam giác $MCD$ cân, hai đường cùng vuông góc với $AB$) thì mới được áp dụng Thalès.
:::

## Bài luyện tập

Mười hai bài dưới đây xếp từ quen đến khó dần. Ở mỗi bài, bạn hãy thử tìm khung hình của Bổ đề 2 (đường kính nào và tiếp tuyến nào) trước khi mở gợi ý.

:::exercise
Cho nửa đường tròn $(O)$ đường kính $AB$ và tiếp tuyến $Bx$ tại $B$ ($Bx$ và nửa đường tròn cùng thuộc một nửa mặt phẳng bờ $AB$). Qua điểm $C$ trên nửa đường tròn ($C$ khác $A$, $B$), kẻ tiếp tuyến với nửa đường tròn, cắt $Bx$ tại $M$; tia $AC$ cắt $Bx$ tại $D$.

a) Chứng minh $MB = MC$ và $AB^2 = AC \cdot AD$.

b) Kẻ $CH \perp AB$ ($H \in AB$), gọi $I$ là trung điểm của $CH$. Chứng minh $M$ là trung điểm của $BD$ và ba điểm $A, I, M$ thẳng hàng.

![Nửa đường tròn (O) đường kính AB, tiếp tuyến Bx. Tiếp tuyến tại C cắt Bx tại M, tia AC cắt Bx tại D, CH vuông góc với AB tại H và I là trung điểm của CH.](/assets/img/hinh-vao-10/td-3.svg)

::hint
Đây chính là Bổ đề 2 với vai trò của $A$ và $B$ đổi cho nhau. Ý b): chứng minh tam giác $MCD$ cân tại $M$, rồi gọi $I'$ là giao điểm của $AM$ và $CH$ và chứng minh $I'$ là trung điểm của $CH$.

::solution
a) $MB$ và $MC$ là hai tiếp tuyến cắt nhau tại $M$ nên $MB = MC$.

*Nghĩ ngược:* $AB^2 = AC \cdot AD \Leftarrow \dfrac{AC}{AB} = \dfrac{AB}{AD} \Leftarrow \triangle ACB \backsim \triangle ABD$.

Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$. Hai tam giác $ACB$ và $ABD$ có $\widehat{ACB} = \widehat{ABD} = 90^\circ$ và chung góc $A$, nên $\triangle ACB \backsim \triangle ABD$ (g.g). Suy ra $\dfrac{AC}{AB} = \dfrac{AB}{AD}$, tức $AB^2 = AC \cdot AD$.

b) *Nghĩ ngược:* $A, I, M$ thẳng hàng $\Leftarrow AM$ cắt $CH$ tại trung điểm của $CH$ $\Leftarrow CH \parallel BD$ và $MB = MD$.

Vì $D$ nằm trên tia $AC$, ngoài đoạn $AC$, nên $\widehat{BCD} = 90^\circ$. Tam giác $MBC$ cân tại $M$ nên $\widehat{MBC} = \widehat{MCB}$. Trong tam giác $BCD$ vuông tại $C$, ta có $\widehat{MDC} = 90^\circ - \widehat{MBC}$ và $\widehat{MCD} = 90^\circ - \widehat{MCB}$, nên $\widehat{MDC} = \widehat{MCD}$. Do đó $MD = MC = MB$, tức $M$ là trung điểm của $BD$.

Gọi $I'$ là giao điểm của $AM$ và $CH$. Vì $CH$ và $BD$ cùng vuông góc với $AB$ nên $CH \parallel BD$. Theo hệ quả của định lí Thalès, $\dfrac{I'H}{MB} = \dfrac{AI'}{AM} = \dfrac{I'C}{MD}$. Mà $MB = MD$ nên $I'H = I'C$, tức $I'$ là trung điểm của $CH$. Do đó $I'$ trùng với $I$, và ba điểm $A, I, M$ thẳng hàng.
:::

:::exercise
Cho nửa đường tròn $(O)$ đường kính $AB$. Kẻ hai tiếp tuyến $Ax$, $By$ của nửa đường tròn ($Ax$, $By$ và nửa đường tròn cùng thuộc một nửa mặt phẳng bờ $AB$). Qua điểm $E$ thuộc nửa đường tròn ($E$ khác $A$ và $B$), kẻ tiếp tuyến với nửa đường tròn, cắt tia $Ax$ và $By$ theo thứ tự tại $C$ và $D$.

a) Chứng minh $OC \perp OD$.

b) Kẻ $EH \perp AB$ ($H \in AB$); $CB$ cắt $EH$ tại $I$. Chứng minh $AB^2 = 4AC \cdot BD$.

c) Chứng minh $I$ là trung điểm của $EH$.

![Nửa đường tròn (O) đường kính AB, hai tiếp tuyến Ax, By. Tiếp tuyến tại E cắt Ax, By tại C, D; EH vuông góc với AB tại H, CB cắt EH tại I.](/assets/img/hinh-vao-10/td-5.svg)

::hint
Ý a): $OC$, $OD$ là phân giác của hai góc kề bù $\widehat{AOE}$, $\widehat{EOB}$. Ý b): trong tam giác vuông $COD$ có đường cao $OE$, chứng minh $CE \cdot ED = OE^2$. Ý c): Bổ đề 2 với hai tiếp tuyến tại $A$ và $E$, kéo dài $BE$ cắt $Ax$.

::solution
a) Theo tính chất hai tiếp tuyến cắt nhau, $OC$ là tia phân giác của góc $\widehat{AOE}$ và $OD$ là tia phân giác của góc $\widehat{EOB}$. Hai góc $\widehat{AOE}$ và $\widehat{EOB}$ kề bù, nên $\widehat{COD} = \dfrac{1}{2}\left(\widehat{AOE} + \widehat{EOB}\right) = 90^\circ$. Vậy $OC \perp OD$.

b) *Nghĩ ngược:* $AB^2 = 4AC \cdot BD \Leftarrow AC \cdot BD = R^2 \Leftarrow CE \cdot ED = OE^2 \Leftarrow \triangle CEO \backsim \triangle OED$.

Vì $CD$ là tiếp tuyến tại $E$ nên $OE \perp CD$. Hai tam giác $CEO$ và $OED$ có $\widehat{CEO} = \widehat{OED} = 90^\circ$ và $\widehat{OCE} = \widehat{DOE}$ (cùng phụ với góc $\widehat{COE}$), nên $\triangle CEO \backsim \triangle OED$ (g.g). Suy ra $\dfrac{CE}{OE} = \dfrac{OE}{ED}$, tức $CE \cdot ED = OE^2 = R^2$, với $R$ là bán kính.

Theo tính chất hai tiếp tuyến cắt nhau, $CE = CA$ và $DE = DB$. Do đó $AC \cdot BD = R^2 = \left(\dfrac{AB}{2}\right)^2$, tức $AB^2 = 4AC \cdot BD$.

c) *Nghĩ ngược:* $IE = IH \Leftarrow EH \parallel AT$ và $C$ là trung điểm của $AT$ (với $T$ là giao điểm của $BE$ và $Ax$) $\Leftarrow$ tam giác $CET$ cân.

Gọi $T$ là giao điểm của đường thẳng $BE$ với $Ax$. Góc $\widehat{AEB}$ chắn nửa đường tròn nên $\widehat{AEB} = 90^\circ$, suy ra $\widehat{AET} = 90^\circ$. Tam giác $CAE$ cân tại $C$ ($CA = CE$) nên $\widehat{CAE} = \widehat{CEA}$. Trong tam giác $AET$ vuông tại $E$, ta có $\widehat{CTE} = 90^\circ - \widehat{CAE}$ và $\widehat{CET} = 90^\circ - \widehat{CEA}$, nên $\widehat{CTE} = \widehat{CET}$. Do đó $CT = CE = CA$, tức $C$ là trung điểm của $AT$.

Vì $EH$ và $AT$ cùng vuông góc với $AB$ nên $EH \parallel AT$. Theo hệ quả của định lí Thalès, $\dfrac{IH}{CA} = \dfrac{BI}{BC} = \dfrac{IE}{CT}$. Mà $CA = CT$ nên $IH = IE$. Vậy $I$ là trung điểm của $EH$.
:::

:::exercise
Cho nửa đường tròn tâm $O$, bán kính $R$ ($AB = 2R$) và tia tiếp tuyến $Ax$ cùng phía với nửa đường tròn đối với $AB$. Từ điểm $M$ trên $Ax$, kẻ tiếp tuyến thứ hai $MC$ với nửa đường tròn ($C$ là tiếp điểm). $AC$ cắt $OM$ tại $E$; $MB$ cắt nửa đường tròn $(O)$ tại $D$ ($D \ne B$).

a) Chứng minh bốn điểm $A, M, C, O$ cùng thuộc một đường tròn.

b) Tính diện tích hình quạt $OCB$ theo $R$ trong trường hợp $\widehat{AMC} = 60^\circ$, và chứng minh $\widehat{ADE} = \widehat{ACO}$.

c) Gọi $H$ là hình chiếu của $C$ trên $AB$. Chứng minh $MB$ đi qua trung điểm của $CH$.

![Nửa đường tròn (O) đường kính AB, tiếp tuyến Ax. Tiếp tuyến tại C cắt Ax tại M, AC cắt OM tại E, MB cắt nửa đường tròn tại D, CH vuông góc với AB tại H.](/assets/img/hinh-vao-10/td-4.svg)

::hint
Ý b): bốn điểm $A, E, D, M$ cùng thuộc đường tròn đường kính $AM$, và $\widehat{AME} = \widehat{OAE}$ (cùng phụ với góc $\widehat{MAE}$). Ý c): đúng Bổ đề 2, gọi $T$ là giao điểm của $BC$ và $Ax$.

::solution
a) Vì $MA$, $MC$ là các tiếp tuyến nên $\widehat{MAO} = \widehat{MCO} = 90^\circ$. Hai tam giác vuông $MAO$ và $MCO$ có chung cạnh huyền $MO$, nên $A$ và $C$ cùng thuộc đường tròn đường kính $MO$. Vậy bốn điểm $A, M, C, O$ cùng thuộc một đường tròn.

b) *Tính diện tích.* Tứ giác $AMCO$ có $\widehat{MAO} = \widehat{MCO} = 90^\circ$ và $\widehat{AMC} = 60^\circ$, nên $\widehat{AOC} = 360^\circ - 90^\circ - 90^\circ - 60^\circ = 120^\circ$. Suy ra $\widehat{COB} = 180^\circ - 120^\circ = 60^\circ$. Diện tích hình quạt $OCB$ là
$$S = \dfrac{\pi R^2 \cdot 60}{360} = \dfrac{\pi R^2}{6}.$$

*Chứng minh $\widehat{ADE} = \widehat{ACO}$.* *Nghĩ ngược:* $\widehat{ADE} = \widehat{ACO} \Leftarrow \widehat{ADE} = \widehat{AME}$ và $\widehat{AME} = \widehat{OAC} \Leftarrow A, E, D, M$ cùng thuộc một đường tròn.

Vì $MA = MC$ và $OA = OC$ nên $OM$ là đường trung trực của $AC$, suy ra $OM \perp AC$ tại $E$, tức $\widehat{AEM} = 90^\circ$. Góc $\widehat{ADB}$ chắn nửa đường tròn nên $\widehat{ADB} = 90^\circ$, suy ra $\widehat{ADM} = 90^\circ$. Hai tam giác vuông $AEM$ và $ADM$ có chung cạnh huyền $AM$, nên $A, E, D, M$ cùng thuộc đường tròn đường kính $AM$. Điểm $D$ và điểm $M$ nằm cùng phía đối với đường thẳng $AE$, nên hai góc nội tiếp $\widehat{ADE}$ và $\widehat{AME}$ cùng chắn cung $AE$, do đó $\widehat{ADE} = \widehat{AME}$.

Tam giác $AEM$ vuông tại $E$ nên $\widehat{AME} + \widehat{MAE} = 90^\circ$; lại có $\widehat{MAE} + \widehat{EAO} = \widehat{MAO} = 90^\circ$. Suy ra $\widehat{AME} = \widehat{EAO} = \widehat{CAO}$. Tam giác $OAC$ cân tại $O$ nên $\widehat{CAO} = \widehat{ACO}$. Vậy $\widehat{ADE} = \widehat{ACO}$.

c) *Nghĩ ngược:* $MB$ đi qua trung điểm của $CH \Leftarrow CH \parallel AT$ và $M$ là trung điểm của $AT$ $\Leftarrow$ tam giác $MCT$ cân.

Gọi $T$ là giao điểm của đường thẳng $BC$ với $Ax$. Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACT} = 90^\circ$. Tam giác $MAC$ cân tại $M$ nên $\widehat{MAC} = \widehat{MCA}$; trong tam giác $ACT$ vuông tại $C$, $\widehat{MTC} = 90^\circ - \widehat{MAC} = 90^\circ - \widehat{MCA} = \widehat{MCT}$. Do đó $MT = MC = MA$, tức $M$ là trung điểm của $AT$.

Gọi $N$ là giao điểm của $MB$ và $CH$. Vì $CH$ và $AT$ cùng vuông góc với $AB$ nên $CH \parallel AT$. Theo hệ quả của định lí Thalès, $\dfrac{NH}{MA} = \dfrac{BN}{BM} = \dfrac{NC}{MT}$. Mà $MA = MT$ nên $NH = NC$. Vậy $MB$ đi qua trung điểm $N$ của $CH$.
:::

:::exercise
Cho nửa đường tròn $(O)$ đường kính $AB$. Lấy điểm $C$ trên nửa đường tròn ($C$ khác $A$, $B$); gọi $K$ là trung điểm của dây $BC$. Tiếp tuyến tại $B$ của đường tròn cắt đường thẳng $OK$ tại $D$.

a) Chứng minh $DO \perp BC$ và tam giác $ABC$ vuông.

b) Chứng minh $DC$ là tiếp tuyến của đường tròn $(O)$.

c) Vẽ $CH \perp AB$ tại $H$; gọi $I$ là trung điểm của $CH$. Tiếp tuyến tại $A$ của đường tròn $(O)$ cắt đường thẳng $BI$ tại $E$. Chứng minh ba điểm $E, C, D$ thẳng hàng.

![Nửa đường tròn (O) đường kính AB, K là trung điểm dây BC, tiếp tuyến tại B cắt OK tại D. CH vuông góc với AB, I là trung điểm CH, tiếp tuyến tại A cắt BI tại E; ba điểm E, C, D thẳng hàng.](/assets/img/hinh-vao-10/td-9.svg)

::hint
Ý c): gọi $E'$ là giao điểm của đường thẳng $DC$ với tiếp tuyến tại $A$. Theo Bổ đề 2, $E'B$ đi qua trung điểm $I$ của $CH$; từ đó suy ra $E'$ trùng với $E$.

::solution
a) Tam giác $OBC$ cân tại $O$ ($OB = OC$) có $OK$ là đường trung tuyến nên $OK$ cũng là đường cao, tức $DO \perp BC$. Góc $\widehat{ACB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{ACB} = 90^\circ$, tức tam giác $ABC$ vuông tại $C$.

b) *Nghĩ ngược:* $DC$ là tiếp tuyến $\Leftarrow \widehat{DCO} = 90^\circ = \widehat{DBO} \Leftarrow \triangle DCO = \triangle DBO$.

Đường thẳng $OD$ vuông góc với $BC$ tại trung điểm $K$ nên $OD$ là đường trung trực của $BC$, suy ra $DB = DC$. Hai tam giác $DCO$ và $DBO$ có $DC = DB$, $OC = OB$ và chung cạnh $OD$, nên $\triangle DCO = \triangle DBO$ (c.c.c). Suy ra $\widehat{DCO} = \widehat{DBO} = 90^\circ$. Vậy $DC \perp OC$ tại $C$, tức $DC$ là tiếp tuyến của đường tròn $(O)$.

c) *Nghĩ ngược:* $E, C, D$ thẳng hàng $\Leftarrow E$ trùng với giao điểm $E'$ của $DC$ và tiếp tuyến tại $A$ $\Leftarrow E'B$ đi qua trung điểm của $CH$.

Gọi $E'$ là giao điểm của đường thẳng $DC$ với tiếp tuyến tại $A$, và $T$ là giao điểm của đường thẳng $BC$ với tiếp tuyến tại $A$. Theo ý b), $E'A$ và $E'C$ là hai tiếp tuyến của đường tròn, nên $E'A = E'C$ và tam giác $E'AC$ cân tại $E'$. Vì $\widehat{ACT} = 90^\circ$ nên $\widehat{E'TC} = 90^\circ - \widehat{E'AC} = 90^\circ - \widehat{E'CA} = \widehat{E'CT}$. Do đó $E'T = E'C = E'A$, tức $E'$ là trung điểm của $AT$.

Vì $CH$ và $AT$ cùng vuông góc với $AB$ nên $CH \parallel AT$. Gọi $I'$ là giao điểm của $E'B$ và $CH$. Theo hệ quả của định lí Thalès, $\dfrac{I'H}{E'A} = \dfrac{BI'}{BE'} = \dfrac{I'C}{E'T}$, mà $E'A = E'T$, nên $I'H = I'C$. Như vậy $I'$ là trung điểm của $CH$, tức $I'$ trùng với $I$.

Do đó đường thẳng $BI$ đi qua $E'$. Hai điểm $E$ và $E'$ đều là giao điểm của đường thẳng $BI$ với tiếp tuyến tại $A$, nên $E$ trùng với $E'$. Vậy ba điểm $E, C, D$ thẳng hàng.
:::

:::exercise
Từ điểm $A$ nằm ngoài đường tròn $(O; R)$, kẻ hai tiếp tuyến $AB$, $AC$ ($B$, $C$ là các tiếp điểm). Kẻ đường kính $CD$ của đường tròn và kẻ $BH$ vuông góc với $CD$ tại $H$. Gọi $I$ là giao điểm của $BH$ và $AD$, $M$ là giao điểm của $BC$ và $OA$. Chứng minh rằng:

a) $OA$ là đường trung trực của $BC$ và tứ giác $BMOH$ nội tiếp.

b) $OA \cdot BD = 2R^2$.

c) $IM \parallel CD$.

![Hai tiếp tuyến AB, AC của đường tròn (O), đường kính CD, BH vuông góc với CD tại H. AD cắt BH tại I, BC cắt OA tại M.](/assets/img/hinh-vao-10/td-6.svg)

::hint
Ý b): $BD \parallel OA$ vì cùng vuông góc với $BC$; xét hai tam giác vuông $DBC$ và $OCA$. Ý c): Bổ đề 2 với đường kính $CD$, hai tiếp tuyến tại $C$ và $B$ cắt nhau tại $A$; suy ra $I$ là trung điểm của $BH$, rồi dùng đường trung bình.

::solution
a) Vì $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC = R$ nên $A$ và $O$ cùng nằm trên đường trung trực của $BC$. Vậy $OA$ là đường trung trực của $BC$, và $OA \perp BC$ tại trung điểm $M$ của $BC$.

Ta có $\widehat{BMO} = 90^\circ$ và $\widehat{BHO} = 90^\circ$. Hai tam giác vuông $BMO$ và $BHO$ có chung cạnh huyền $BO$, nên $M$ và $H$ cùng thuộc đường tròn đường kính $BO$. Vậy tứ giác $BMOH$ nội tiếp.

b) *Nghĩ ngược:* $OA \cdot BD = 2R^2 = OC \cdot CD \Leftarrow \dfrac{BD}{OC} = \dfrac{CD}{OA} \Leftarrow \triangle DBC \backsim \triangle OCA$.

Góc $\widehat{CBD}$ chắn nửa đường tròn nên $BD \perp BC$; lại có $OA \perp BC$, nên $BD \parallel OA$. Vì $D$, $O$, $C$ thẳng hàng, $\widehat{BDC}$ và $\widehat{AOC}$ là hai góc đồng vị, nên $\widehat{BDC} = \widehat{AOC}$. Hai tam giác $DBC$ và $OCA$ có $\widehat{DBC} = \widehat{OCA} = 90^\circ$ và $\widehat{BDC} = \widehat{COA}$, nên $\triangle DBC \backsim \triangle OCA$ (g.g). Suy ra $\dfrac{BD}{OC} = \dfrac{DC}{OA}$, tức
$$OA \cdot BD = OC \cdot DC = R \cdot 2R = 2R^2.$$

c) *Nghĩ ngược:* $IM \parallel CD \Leftarrow IM$ là đường trung bình của tam giác $BHC$ $\Leftarrow I$ là trung điểm của $BH$ $\Leftarrow BH \parallel CT$ và $A$ là trung điểm của $CT$.

Gọi $T$ là giao điểm của đường thẳng $DB$ với $AC$. Vì $\widehat{CBD} = 90^\circ$ nên $\widehat{CBT} = 90^\circ$. Tam giác $ABC$ cân tại $A$ nên $\widehat{ACB} = \widehat{ABC}$; trong tam giác $CBT$ vuông tại $B$, $\widehat{ATB} = 90^\circ - \widehat{ACB} = 90^\circ - \widehat{ABC} = \widehat{ABT}$. Do đó $AT = AB = AC$, tức $A$ là trung điểm của $CT$.

Vì $BH$ và $CT$ cùng vuông góc với $CD$ nên $BH \parallel CT$. Theo hệ quả của định lí Thalès, $\dfrac{IH}{AC} = \dfrac{DI}{DA} = \dfrac{IB}{AT}$; mà $AC = AT$ nên $IH = IB$, tức $I$ là trung điểm của $BH$.

Trong tam giác $BHC$, $I$ là trung điểm của $BH$ và $M$ là trung điểm của $BC$, nên $IM$ là đường trung bình, suy ra $IM \parallel HC$. Vậy $IM \parallel CD$.
:::

:::exercise
Cho đường tròn $(O; R)$ và điểm $A$ nằm ngoài đường tròn. Từ $A$ kẻ hai tiếp tuyến $AB$, $AC$ với đường tròn ($B$, $C$ là các tiếp điểm).

a) Chứng minh bốn điểm $A, B, O, C$ cùng thuộc một đường tròn.

b) Kẻ đường kính $BD$ của đường tròn $(O)$. Gọi $H$ là giao điểm của $AO$ và $BC$. Chứng minh $HO \parallel CD$.

c) Kẻ $CK$ vuông góc với $BD$ tại $K$. Gọi $I$ là giao điểm của $AD$ và $CK$. Chứng minh $CK \cdot OC = AC \cdot KD$ và $HI \perp AB$.

![Hai tiếp tuyến AB, AC của đường tròn (O), đường kính BD, AO cắt BC tại H. CK vuông góc với BD tại K, AD cắt CK tại I.](/assets/img/hinh-vao-10/td-7.svg)

::hint
Ý c) phần đầu: $\triangle KDC \backsim \triangle COA$, nhờ $OA \parallel CD$. Phần sau: dùng đẳng thức vừa chứng minh và Thalès trong tam giác $DBA$ để có $KI = \dfrac{CK}{2}$, rồi dùng đường trung bình của tam giác $CBK$.

::solution
a) Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$ và $C$ cùng thuộc đường tròn đường kính $AO$. Vậy bốn điểm $A, B, O, C$ cùng thuộc một đường tròn.

b) Vì $AB = AC$ và $OB = OC$ nên $OA$ là đường trung trực của $BC$, suy ra $H$ là trung điểm của $BC$. Trong tam giác $BCD$, $H$ là trung điểm của $BC$ và $O$ là trung điểm của $BD$, nên $HO$ là đường trung bình. Vậy $HO \parallel CD$.

c) *Chứng minh $CK \cdot OC = AC \cdot KD$.* *Nghĩ ngược:* $CK \cdot OC = AC \cdot KD \Leftarrow \dfrac{KD}{OC} = \dfrac{KC}{CA} \Leftarrow \triangle KDC \backsim \triangle COA \Leftarrow \widehat{KDC} = \widehat{COA}$.

Theo ý b), $OA \parallel CD$, nên $\widehat{COA} = \widehat{OCD}$ (so le trong). Tam giác $OCD$ cân tại $O$ nên $\widehat{OCD} = \widehat{ODC} = \widehat{KDC}$. Do đó $\widehat{KDC} = \widehat{COA}$. Hai tam giác $KDC$ và $COA$ có $\widehat{CKD} = \widehat{ACO} = 90^\circ$ và $\widehat{KDC} = \widehat{COA}$, nên $\triangle KDC \backsim \triangle COA$ (g.g). Suy ra $\dfrac{KD}{CO} = \dfrac{KC}{CA}$, tức $CK \cdot OC = AC \cdot KD$.

*Chứng minh $HI \perp AB$.* *Nghĩ ngược:* $HI \perp AB \Leftarrow HI \parallel BD \Leftarrow I$ là trung điểm của $CK \Leftarrow KI = \dfrac{CK}{2}$.

Vì $CK$ và $AB$ cùng vuông góc với $BD$ nên $KI \parallel AB$. Theo hệ quả của định lí Thalès trong tam giác $DBA$, $\dfrac{KI}{BA} = \dfrac{DK}{DB}$, tức $KI = \dfrac{AB \cdot KD}{BD}$.

Từ phần đầu và $AC = AB$, $OC = \dfrac{BD}{2}$, ta có $CK = \dfrac{AC \cdot KD}{OC} = \dfrac{2AB \cdot KD}{BD}$. Do đó $KI = \dfrac{CK}{2}$; mà $I$ nằm trên đoạn $CK$, nên $I$ là trung điểm của $CK$.

Trong tam giác $CBK$, $H$ là trung điểm của $CB$ và $I$ là trung điểm của $CK$, nên $HI \parallel BK$, tức $HI \parallel BD$. Mà $BD \perp AB$ (vì $AB$ là tiếp tuyến tại $B$), nên $HI \perp AB$.
:::

:::exercise
Cho đường tròn $(O; R)$. Từ điểm $M$ nằm ngoài đường tròn, kẻ các tiếp tuyến $ME$ và $MF$ với đường tròn ($E$, $F$ là các tiếp điểm). Đoạn thẳng $OM$ cắt đường tròn tại $I$.

a) Chứng minh tứ giác $OEMF$ nội tiếp.

b) Chứng minh $I$ là tâm đường tròn nội tiếp tam giác $MEF$.

c) Kẻ đường kính $ED$, kẻ $FK$ vuông góc với $ED$ ($K \in ED$). Gọi $P$ là giao điểm của $MD$ và $FK$. Chứng minh $P$ là trung điểm của $FK$.

![Hai tiếp tuyến ME, MF của đường tròn (O), OM cắt đường tròn tại I. Đường kính ED, FK vuông góc với ED tại K, MD cắt FK tại P.](/assets/img/hinh-vao-10/td-8.svg)

::hint
Ý b): $MI$ là phân giác của góc $\widehat{EMF}$; còn lại cần $EI$ là phân giác của góc $\widehat{MEF}$, dùng tam giác cân $OEI$ và hai góc phụ nhau. Ý c): đúng Bổ đề 2 với đường kính $ED$ và hai tiếp tuyến tại $E$, $F$.

::solution
a) Vì $ME$, $MF$ là tiếp tuyến nên $\widehat{MEO} = \widehat{MFO} = 90^\circ$. Hai tam giác vuông $MEO$ và $MFO$ có chung cạnh huyền $MO$, nên $E$, $F$ cùng thuộc đường tròn đường kính $MO$. Vậy tứ giác $OEMF$ nội tiếp.

b) *Nghĩ ngược:* $I$ là tâm đường tròn nội tiếp $\Leftarrow MI$ và $EI$ là hai đường phân giác $\Leftarrow \widehat{MEI} = \widehat{IEF} \Leftarrow$ cùng bằng $90^\circ - \widehat{OIE}$.

Theo tính chất hai tiếp tuyến cắt nhau, $MO$ là tia phân giác của góc $\widehat{EMF}$, nên $MI$ là đường phân giác của tam giác $MEF$.

Gọi $H$ là giao điểm của $OM$ và $EF$. Vì $ME = MF$ và $OE = OF$ nên $OM$ là đường trung trực của $EF$, suy ra $EF \perp OM$ tại $H$. Hai tam giác vuông $OHE$ và $OEM$ có chung góc $O$ nên $OH \cdot OM = OE^2$, suy ra $OH = \dfrac{R^2}{OM} < R = OI$; do đó $H$ nằm giữa $O$ và $I$.

Tam giác $OEI$ cân tại $O$ nên $\widehat{OEI} = \widehat{OIE}$. Vì $\widehat{MEO} = 90^\circ$ nên $\widehat{MEI} = 90^\circ - \widehat{OEI}$. Trong tam giác $EHI$ vuông tại $H$, $\widehat{IEH} = 90^\circ - \widehat{EIH} = 90^\circ - \widehat{OIE}$. Do đó $\widehat{MEI} = \widehat{IEF}$, tức $EI$ là đường phân giác của góc $\widehat{MEF}$.

Hai đường phân giác $MI$ và $EI$ của tam giác $MEF$ cắt nhau tại $I$, nên $I$ là tâm đường tròn nội tiếp tam giác $MEF$.

c) *Nghĩ ngược:* $PF = PK \Leftarrow FK \parallel ET$ và $M$ là trung điểm của $ET$ (với $T$ là giao điểm của $DF$ và $ME$) $\Leftarrow$ tam giác $MFT$ cân.

Gọi $T$ là giao điểm của đường thẳng $DF$ với $ME$. Góc $\widehat{EFD}$ chắn nửa đường tròn nên $\widehat{EFT} = 90^\circ$. Tam giác $MEF$ cân tại $M$ nên $\widehat{MEF} = \widehat{MFE}$; trong tam giác $EFT$ vuông tại $F$, $\widehat{MTF} = 90^\circ - \widehat{MEF} = 90^\circ - \widehat{MFE} = \widehat{MFT}$. Do đó $MT = MF = ME$, tức $M$ là trung điểm của $ET$.

Vì $FK$ và $ET$ cùng vuông góc với $ED$ nên $FK \parallel ET$. Theo hệ quả của định lí Thalès, $\dfrac{PK}{ME} = \dfrac{DP}{DM} = \dfrac{PF}{MT}$; mà $ME = MT$ nên $PK = PF$. Vậy $P$ là trung điểm của $FK$.
:::

:::exercise
Cho đường tròn $(O)$, từ điểm $A$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $AB$, $AC$ với $(O)$ ($B$, $C$ là các tiếp điểm). Kẻ đường kính $CE$; $AE$ cắt $OB$ tại $I$.

a) Chứng minh tứ giác $ABOC$ nội tiếp.

b) Chứng minh $BE \parallel OA$.

c) Qua $I$ kẻ đường thẳng song song với $OA$, cắt $AB$ và $CE$ lần lượt tại $K$ và $G$. Chứng minh $KG = 2IK$.

![Hai tiếp tuyến AB, AC của đường tròn (O), đường kính CE, AE cắt OB tại I. Đường thẳng qua I song song với OA cắt AB tại K và cắt CE tại G.](/assets/img/hinh-vao-10/td-11.svg)

::hint
Ý c): cần $IK = IG$. Viết $\dfrac{IK}{OA} = \dfrac{BI}{BO}$ và $\dfrac{IG}{OA} = \dfrac{EI}{EA}$, rồi dùng $BE \parallel OA$ để thấy hai tỉ số $\dfrac{BI}{BO}$, $\dfrac{EI}{EA}$ bằng nhau.

::solution
a) Vì $AB$, $AC$ là tiếp tuyến nên $\widehat{ABO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $ABO$ và $ACO$ có chung cạnh huyền $AO$, nên $B$, $C$ cùng thuộc đường tròn đường kính $AO$. Vậy tứ giác $ABOC$ nội tiếp.

b) Góc $\widehat{CBE}$ chắn nửa đường tròn nên $BE \perp BC$. Vì $AB = AC$ và $OB = OC$ nên $OA$ là đường trung trực của $BC$, tức $OA \perp BC$. Do đó $BE \parallel OA$.

c) *Nghĩ ngược:* $KG = 2IK \Leftarrow IK = IG$ và $I$ nằm giữa $K$, $G$ $\Leftarrow \dfrac{BI}{BO} = \dfrac{EI}{EA} \Leftarrow \dfrac{IB}{IO} = \dfrac{IE}{IA}$.

Vì $BE \parallel OA$ nên theo hệ quả của định lí Thalès, $\dfrac{IB}{IO} = \dfrac{IE}{IA}$. Điểm $I$ nằm giữa $B$ và $O$, đồng thời nằm giữa $E$ và $A$, nên từ tỉ lệ thức trên suy ra $\dfrac{IB}{IB + IO} = \dfrac{IE}{IE + IA}$, tức $\dfrac{BI}{BO} = \dfrac{EI}{EA}$.

Trong tam giác $BOA$ có $IK \parallel OA$ nên $\dfrac{IK}{OA} = \dfrac{BI}{BO}$. Trong tam giác $EOA$ có $IG \parallel OA$ nên $\dfrac{IG}{OA} = \dfrac{EI}{EA}$. Do đó $IK = IG$.

Đoạn $AE$ cắt đường thẳng $OB$ tại $I$ nên $A$ và $E$ nằm khác phía đối với đường thẳng $OB$. Điểm $K$ thuộc đoạn $BA$ nằm cùng phía với $A$, còn $G$ thuộc đoạn $OE$ nằm cùng phía với $E$; vì thế $I$ nằm giữa $K$ và $G$. Vậy $KG = IK + IG = 2IK$.
:::

:::exercise
Cho nửa đường tròn $(O)$ đường kính $AB$. Điểm $M$ nằm trên nửa đường tròn ($M$ khác $A$, $B$ và không phải điểm chính giữa của nửa đường tròn). Tiếp tuyến tại $M$ cắt các tiếp tuyến tại $A$ và $B$ của đường tròn $(O)$ lần lượt tại $C$ và $D$.

a) Chứng minh rằng tứ giác $ACMO$ nội tiếp.

b) Gọi $P$ là giao điểm của $CD$ và $AB$. Chứng minh $PA \cdot PO = PC \cdot PM$.

c) Gọi $E$ là giao điểm của $AM$ và $BD$; $F$ là giao điểm của $AC$ và $BM$. Chứng minh ba điểm $E, F, P$ thẳng hàng.

![Nửa đường tròn (O) đường kính AB, tiếp tuyến tại M cắt các tiếp tuyến tại A, B ở C, D và cắt đường thẳng AB tại P. AM cắt BD tại E, AC cắt BM tại F.](/assets/img/hinh-vao-10/td-10.svg)

::hint
Ý c): theo phần (i) của Bổ đề 2, $C$ là trung điểm của $AF$ và $D$ là trung điểm của $BE$. Gọi $E'$ là giao điểm của $PF$ với đường thẳng $BD$, rồi dùng Thalès hai lần để thấy $BE' = 2BD$.

::solution
a) Vì $CA$, $CM$ là tiếp tuyến nên $\widehat{CAO} = \widehat{CMO} = 90^\circ$. Hai tam giác vuông $CAO$ và $CMO$ có chung cạnh huyền $CO$, nên $A$, $M$ cùng thuộc đường tròn đường kính $CO$. Vậy tứ giác $ACMO$ nội tiếp.

b) *Nghĩ ngược:* $PA \cdot PO = PC \cdot PM \Leftarrow \dfrac{PA}{PM} = \dfrac{PC}{PO} \Leftarrow \triangle PAC \backsim \triangle PMO$.

Hai tam giác $PAC$ và $PMO$ có $\widehat{PAC} = \widehat{PMO} = 90^\circ$ và chung góc $P$, nên $\triangle PAC \backsim \triangle PMO$ (g.g). Suy ra $\dfrac{PA}{PM} = \dfrac{PC}{PO}$, tức $PA \cdot PO = PC \cdot PM$.

c) *Nghĩ ngược:* $E, F, P$ thẳng hàng $\Leftarrow PF$ cắt $BD$ tại đúng điểm $E$ $\Leftarrow \dfrac{BE}{AF} = \dfrac{BD}{AC} = \dfrac{PB}{PA}$ $\Leftarrow C$, $D$ lần lượt là trung điểm của $AF$, $BE$.

Góc $\widehat{AMB}$ chắn nửa đường tròn nên $\widehat{AMB} = 90^\circ$, suy ra $\widehat{BME} = 90^\circ$ và $\widehat{AMF} = 90^\circ$. Tam giác $DBM$ cân tại $D$ ($DB = DM$) nên $\widehat{DBM} = \widehat{DMB}$; trong tam giác $BME$ vuông tại $M$, $\widehat{DEM} = 90^\circ - \widehat{DBM} = 90^\circ - \widehat{DMB} = \widehat{DME}$. Do đó $DE = DM = DB$, tức $D$ là trung điểm của $BE$. Lập luận tương tự với tam giác cân $CAM$ và tam giác $AMF$ vuông tại $M$, ta được $C$ là trung điểm của $AF$.

Các đường thẳng $AC$ và $BD$ cùng vuông góc với $AB$ nên song song với nhau. Vì $P$, $C$, $D$ thẳng hàng và $P$, $A$, $B$ thẳng hàng, theo hệ quả của định lí Thalès, $\dfrac{PA}{PB} = \dfrac{AC}{BD}$.

Gọi $E'$ là giao điểm của đường thẳng $PF$ với đường thẳng $BD$. Vì $AF \parallel BE'$, cũng theo hệ quả của định lí Thalès, $\dfrac{PA}{PB} = \dfrac{AF}{BE'}$. Do đó $\dfrac{AF}{BE'} = \dfrac{AC}{BD}$, suy ra $BE' = \dfrac{AF \cdot BD}{AC} = 2BD = BE$.

Hai điểm $E$ và $E'$ cùng nằm trên tia $BD$ (cùng phía với $C$, $F$, $D$ đối với $AB$) và $BE' = BE$, nên $E'$ trùng với $E$. Vậy ba điểm $E, F, P$ thẳng hàng.
:::

:::exercise
Cho điểm $C$ thuộc nửa đường tròn $(O; R)$ đường kính $MN$ ($C \ne M$, $C \ne N$) và $CM < CN$. Từ $M$ và $N$ kẻ các tiếp tuyến $Mx$, $Ny$ với $(O)$ sao cho các tia $Mx$, $Ny$ cùng phía với điểm $C$ so với đường thẳng $MN$. Tiếp tuyến tại $C$ của $(O)$ cắt $Mx$, $Ny$ lần lượt tại $A$, $B$.

a) Chứng minh tứ giác $AMOC$ nội tiếp.

b) Cho $OB = 2R$. Tính độ dài đoạn thẳng $BN$ theo $R$ và số đo góc $\widehat{NBC}$.

c) Gọi $I$ là giao điểm của $AN$ với $BM$. Chứng minh $CI \perp MN$.

d) Gọi $E$ là giao điểm của $OA$ với $CM$, $F$ là giao điểm của $OB$ với $CN$. Chứng minh ba điểm $E, I, F$ thẳng hàng.

![Nửa đường tròn (O) đường kính MN, tiếp tuyến tại C cắt hai tiếp tuyến Mx, Ny tại A, B. AN cắt BM tại I, OA cắt CM tại E, OB cắt CN tại F; CI vuông góc với MN và ba điểm E, I, F thẳng hàng.](/assets/img/hinh-vao-10/td-12.svg)

::hint
Ý c): $AM \parallel BN$ cho $\dfrac{IA}{IN} = \dfrac{AM}{BN} = \dfrac{AC}{CB}$, rồi dùng định lí Thalès đảo. Ý d): gọi $H$ là giao điểm của $CI$ và $MN$; chứng minh $I$ là trung điểm của $CH$, sau đó dùng đường trung bình của hai tam giác $CMH$ và $CNH$.

::solution
a) Vì $AM$, $AC$ là tiếp tuyến nên $\widehat{AMO} = \widehat{ACO} = 90^\circ$. Hai tam giác vuông $AMO$ và $ACO$ có chung cạnh huyền $AO$, nên $M$, $C$ cùng thuộc đường tròn đường kính $AO$. Vậy tứ giác $AMOC$ nội tiếp.

b) Tam giác $ONB$ vuông tại $N$, theo định lí Pythagore:
$$BN = \sqrt{OB^2 - ON^2} = \sqrt{4R^2 - R^2} = R\sqrt{3}.$$
Gọi $J$ là trung điểm của $OB$. Tam giác $ONB$ vuông tại $N$ có $NJ$ là đường trung tuyến ứng với cạnh huyền, nên $NJ = OJ = \dfrac{OB}{2} = R = ON$. Tam giác $ONJ$ có ba cạnh bằng nhau nên là tam giác đều, suy ra $\widehat{NOB} = 60^\circ$ và $\widehat{NBO} = 90^\circ - 60^\circ = 30^\circ$. Theo tính chất hai tiếp tuyến cắt nhau, $BO$ là tia phân giác của góc $\widehat{NBC}$, nên $\widehat{NBC} = 2 \cdot 30^\circ = 60^\circ$.

Vậy $BN = R\sqrt{3}$ và $\widehat{NBC} = 60^\circ$.

c) *Nghĩ ngược:* $CI \perp MN \Leftarrow CI \parallel BN \Leftarrow \dfrac{AI}{IN} = \dfrac{AC}{CB}$ (Thalès đảo) $\Leftarrow \dfrac{IA}{IN} = \dfrac{AM}{BN}$ và $AM = AC$, $BN = BC$.

Hai tia $Mx$, $Ny$ cùng vuông góc với $MN$ nên $AM \parallel BN$. Theo hệ quả của định lí Thalès, $\dfrac{IA}{IN} = \dfrac{AM}{BN}$. Theo tính chất hai tiếp tuyến cắt nhau, $AM = AC$ và $BN = BC$, nên $\dfrac{IA}{IN} = \dfrac{AC}{CB}$. Trong tam giác $ABN$, điểm $C$ thuộc cạnh $AB$ và điểm $I$ thuộc cạnh $AN$ thỏa mãn $\dfrac{AC}{CB} = \dfrac{AI}{IN}$, nên $CI \parallel BN$ (định lí Thalès đảo). Mà $BN \perp MN$, nên $CI \perp MN$.

d) *Nghĩ ngược:* $E, I, F$ thẳng hàng $\Leftarrow EI \parallel MN$ và $IF \parallel MN$ $\Leftarrow I$ là trung điểm của $CH$, $E$ là trung điểm của $CM$, $F$ là trung điểm của $CN$.

Gọi $H$ là giao điểm của $CI$ và $MN$; theo ý c), $CH \perp MN$ và $CH \parallel AM \parallel BN$. Đặt $a = AM$, $b = BN$; theo ý c), $\dfrac{IA}{IN} = \dfrac{a}{b}$, nên $\dfrac{NI}{NA} = \dfrac{b}{a + b}$ và $\dfrac{AI}{AN} = \dfrac{a}{a + b}$.

Trong tam giác $NAM$ có $IH \parallel AM$ nên $\dfrac{IH}{AM} = \dfrac{NI}{NA}$, tức $IH = \dfrac{ab}{a + b}$. Trong tam giác $ANB$ có $CI \parallel BN$ nên $\dfrac{CI}{BN} = \dfrac{AI}{AN}$, tức $CI = \dfrac{ab}{a + b}$. Do đó $IC = IH$, tức $I$ là trung điểm của $CH$.

Vì $AM = AC$ và $OM = OC$ nên $OA$ là đường trung trực của $MC$, suy ra $E$ là trung điểm của $CM$. Tương tự, $F$ là trung điểm của $CN$. Trong tam giác $CMH$, $EI$ là đường trung bình nên $EI \parallel MH$, tức $EI \parallel MN$. Trong tam giác $CNH$, $IF$ là đường trung bình nên $IF \parallel MN$. Qua điểm $I$ chỉ có một đường thẳng song song với $MN$, nên $E, I, F$ thẳng hàng.
:::

:::exercise
Cho tam giác $ABC$ nhọn ($AB < AC$) có đường cao $AD$ và đường phân giác trong $AO$ ($D$, $O$ thuộc cạnh $BC$). Kẻ $OM \perp AB$ tại $M$, $ON \perp AC$ tại $N$.

a) Chứng minh năm điểm $O, M, A, D, N$ cùng nằm trên một đường tròn.

b) Chứng minh $\widehat{BDM} = \widehat{ODN}$.

c) Qua $O$ kẻ đường thẳng vuông góc với $BC$, cắt $MN$ tại $I$; $AI$ cắt $BC$ tại $K$. Chứng minh $K$ là trung điểm của $BC$.

![Tam giác nhọn ABC có đường cao AD và phân giác AO, OM vuông góc với AB, ON vuông góc với AC. Đường thẳng qua O vuông góc với BC cắt MN tại I, AI cắt BC tại K là trung điểm BC.](/assets/img/hinh-vao-10/td-13.svg)

::hint
Ý c): qua $I$ kẻ đường thẳng song song với $BC$, cắt $AB$, $AC$ tại $P$, $Q$. Chứng minh $\triangle OMP = \triangle ONQ$ để có $OP = OQ$, suy ra $I$ là trung điểm của $PQ$. Cuối cùng, dùng Thalès như trong chứng minh Bổ đề 1 nhưng theo chiều ngược lại: $AI$ chia đôi $PQ$ thì cũng chia đôi $BC$.

::solution
a) Ta có $\widehat{AMO} = \widehat{ADO} = \widehat{ANO} = 90^\circ$. Ba tam giác vuông $AMO$, $ADO$, $ANO$ có chung cạnh huyền $AO$, nên $M, D, N$ cùng thuộc đường tròn đường kính $AO$. Vậy năm điểm $O, M, A, D, N$ cùng nằm trên đường tròn đường kính $AO$.

b) *Nghĩ ngược:* $\widehat{BDM} = \widehat{ODN} \Leftarrow \widehat{ADM} = \widehat{ADN} \Leftarrow \widehat{AOM} = \widehat{AON} \Leftarrow \triangle AOM = \triangle AON$.

Hai tam giác vuông $AOM$ và $AON$ có cạnh huyền $AO$ chung và $\widehat{MAO} = \widehat{NAO}$ ($AO$ là phân giác), nên $\triangle AOM = \triangle AON$ (cạnh huyền – góc nhọn). Suy ra $\widehat{AOM} = \widehat{AON}$ và $OM = ON$.

Trong đường tròn đường kính $AO$, hai góc nội tiếp $\widehat{ADM}$ và $\widehat{AOM}$ cùng chắn cung $AM$, nên $\widehat{ADM} = \widehat{AOM}$. Tương tự, $\widehat{ADN} = \widehat{AON}$. Do đó $\widehat{ADM} = \widehat{ADN}$.

Vì $AD \perp BC$ nên $\widehat{BDM} = 90^\circ - \widehat{ADM}$ và $\widehat{ODN} = 90^\circ - \widehat{ADN}$. Vậy $\widehat{BDM} = \widehat{ODN}$.

c) *Nghĩ ngược:* $KB = KC \Leftarrow IP = IQ$ với $PQ \parallel BC$ qua $I$ $\Leftarrow OP = OQ$ và $OI \perp PQ$ $\Leftarrow \triangle OMP = \triangle ONQ$.

Qua $I$ kẻ đường thẳng song song với $BC$, cắt $AB$, $AC$ lần lượt tại $P$, $Q$. Vì $OI \perp BC$ nên $OI \perp PQ$.

Ta có $\widehat{OMP} = \widehat{OIP} = 90^\circ$, nên $M$ và $I$ cùng thuộc đường tròn đường kính $OP$. Hai góc nội tiếp $\widehat{MOP}$ và $\widehat{MIP}$ cùng chắn cung $MP$, nên $\widehat{MOP} = \widehat{MIP}$. Tương tự, $N$ và $I$ cùng thuộc đường tròn đường kính $OQ$, nên $\widehat{NOQ} = \widehat{NIQ}$. Mà $\widehat{MIP} = \widehat{NIQ}$ (hai góc đối đỉnh), nên $\widehat{MOP} = \widehat{NOQ}$.

Hai tam giác $OMP$ và $ONQ$ có $\widehat{OMP} = \widehat{ONQ} = 90^\circ$, $OM = ON$ và $\widehat{MOP} = \widehat{NOQ}$, nên $\triangle OMP = \triangle ONQ$ (g.c.g). Suy ra $OP = OQ$. Tam giác $OPQ$ cân tại $O$ có $OI$ là đường cao, nên $OI$ cũng là đường trung tuyến, tức $IP = IQ$.

Vì $PQ \parallel BC$, theo hệ quả của định lí Thalès, $\dfrac{IP}{KB} = \dfrac{AI}{AK} = \dfrac{IQ}{KC}$. Mà $IP = IQ$ nên $KB = KC$. Vậy $K$ là trung điểm của $BC$.
:::

:::exercise
Cho đường tròn $(O)$ đường kính $AB$ và một điểm $C$ thuộc đường tròn ($C$ khác $A$, $B$) sao cho $AC > BC$. Qua $O$ vẽ đường thẳng vuông góc với dây $AC$ tại $H$. Tiếp tuyến tại $A$ của đường tròn $(O)$ cắt tia $OH$ tại $D$. Đoạn thẳng $DB$ cắt đường tròn $(O)$ tại $E$ khác $B$.

a) Chứng minh tam giác $AEB$ vuông, bốn điểm $E, H, A, D$ cùng thuộc một đường tròn và $DH \cdot DO = DE \cdot DB$.

b) Trên tia đối của tia $EA$ lấy điểm $F$ sao cho $E$ là trung điểm của $AF$. Từ $F$ vẽ đường thẳng vuông góc với đường thẳng $AD$ tại $K$. Đoạn thẳng $FK$ cắt tia $BC$ tại $M$. Chứng minh $M$ là trung điểm của $KF$.

![Đường tròn (O) đường kính AB, OH vuông góc với dây AC tại H, tiếp tuyến tại A cắt OH tại D, DB cắt đường tròn tại E. E là trung điểm AF, FK vuông góc với AD tại K, FK cắt tia BC tại M.](/assets/img/hinh-vao-10/td-14.svg)

::hint
Ý b) giấu khung hình của Bổ đề 2 trong một đường tròn thứ hai. Gọi $Q$ là giao điểm của $BC$ và $AD$: chứng minh $D$ là trung điểm của $AQ$ và $DF = DA$. Khi đó đường tròn tâm $D$ đường kính $AQ$ đi qua $F$, còn $BA$, $BF$ là hai tiếp tuyến của nó.

::solution
a) Góc $\widehat{AEB}$ là góc nội tiếp chắn nửa đường tròn nên $\widehat{AEB} = 90^\circ$, tức tam giác $AEB$ vuông tại $E$. Vì $E$ nằm trên đoạn $DB$ nên $\widehat{AED} = 90^\circ$; lại có $\widehat{AHD} = 90^\circ$. Hai tam giác vuông $AED$ và $AHD$ có chung cạnh huyền $AD$, nên $E, H, A, D$ cùng thuộc đường tròn đường kính $AD$.

*Nghĩ ngược:* $DH \cdot DO = DE \cdot DB \Leftarrow$ cả hai cùng bằng $DA^2$ $\Leftarrow$ hai cặp tam giác vuông chung góc $D$.

Hai tam giác $DHA$ và $DAO$ có $\widehat{DHA} = \widehat{DAO} = 90^\circ$ và chung góc $D$, nên $\triangle DHA \backsim \triangle DAO$ (g.g), suy ra $DH \cdot DO = DA^2$. Hai tam giác $DEA$ và $DAB$ có $\widehat{DEA} = \widehat{DAB} = 90^\circ$ và chung góc $D$, nên $\triangle DEA \backsim \triangle DAB$ (g.g), suy ra $DE \cdot DB = DA^2$. Vậy $DH \cdot DO = DE \cdot DB$.

b) *Nghĩ ngược:* $MK = MF \Leftarrow KF \parallel AT$ và $B$ là trung điểm của $AT$ (với $T$ là giao điểm của $QF$ và $AB$) $\Leftarrow BA$, $BF$ là hai tiếp tuyến của đường tròn $(D)$ đường kính $AQ$.

*Bước 1: $D$ là trung điểm của $AQ$.* Gọi $Q$ là giao điểm của đường thẳng $BC$ với $AD$. Tam giác $OAC$ cân tại $O$ có $OH$ là đường cao nên $H$ là trung điểm của $AC$; do đó $OD$ là đường trung trực của $AC$ và $DA = DC$. Góc $\widehat{ACB}$ chắn nửa đường tròn nên $\widehat{ACQ} = 90^\circ$. Tam giác $DAC$ cân tại $D$ nên $\widehat{DAC} = \widehat{DCA}$; trong tam giác $ACQ$ vuông tại $C$, $\widehat{DQC} = 90^\circ - \widehat{DAC} = 90^\circ - \widehat{DCA} = \widehat{DCQ}$. Suy ra $DQ = DC = DA$, tức $D$ là trung điểm của $AQ$.

*Bước 2: $BA$ và $BF$ là hai tiếp tuyến của đường tròn $(D; DA)$.* Vì $AE \perp DB$ tại $E$ và $E$ là trung điểm của $AF$, nên $DB$ là đường trung trực của $AF$, suy ra $DF = DA$ và $BF = BA$. Hai tam giác $DFB$ và $DAB$ có ba cặp cạnh bằng nhau nên $\triangle DFB = \triangle DAB$ (c.c.c), suy ra $\widehat{DFB} = \widehat{DAB} = 90^\circ$. Như vậy đường tròn tâm $D$ bán kính $DA$ đi qua $A$, $Q$, $F$, nhận $AQ$ làm đường kính, và $BA \perp DA$, $BF \perp DF$.

*Bước 3: lặp lại Bổ đề 2 trong đường tròn $(D)$.* Gọi $T$ là giao điểm của đường thẳng $QF$ với $AB$. Góc $\widehat{AFQ}$ chắn nửa đường tròn $(D)$ nên $\widehat{AFT} = 90^\circ$. Tam giác $BAF$ cân tại $B$ nên $\widehat{BAF} = \widehat{BFA}$; trong tam giác $AFT$ vuông tại $F$, $\widehat{BTF} = 90^\circ - \widehat{BAF} = 90^\circ - \widehat{BFA} = \widehat{BFT}$. Do đó $BT = BF = BA$, tức $B$ là trung điểm của $AT$.

Vì $FK \perp AD$ và $AB \perp AD$ nên $KF \parallel AT$. Điểm $M$ là giao điểm của $FK$ với đường thẳng $BC$, tức với đường thẳng $QB$. Theo hệ quả của định lí Thalès, $\dfrac{KM}{AB} = \dfrac{QM}{QB} = \dfrac{MF}{BT}$. Mà $AB = BT$ nên $KM = MF$. Vậy $M$ là trung điểm của $KF$.
:::

Mười bốn bài trên thực ra chỉ xoay quanh hai bổ đề ngắn ở đầu trang. Lần tới gặp một đề có đường kính và hai tiếp tuyến, bạn hãy kéo dài ngay đường nối tiếp điểm với đầu kia của đường kính. Giao điểm phụ ấy rất có thể là chìa khóa của cả ý cuối.

</div>
