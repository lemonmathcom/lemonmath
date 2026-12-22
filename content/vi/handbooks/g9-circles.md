---
title: "Đường tròn"
slug: duong-tron-lop-9
grade: 9
chapter: g9-circles
description: "Toán lớp 9 • Đường tròn. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Từ đỉnh tháp cao $80$ m nhìn ra biển, bạn thấy đường chân trời. Làm sao ước tính khoảng cách từ mắt bạn đến đó?

Câu hỏi ấy dẫn ta tới tiếp tuyến của đường tròn, một trong những ý tưởng đẹp nhất của chương. Cẩm nang này đi từ đường tròn, cung và dây đến độ dài cung, diện tích hình quạt và vị trí tương đối của đường thẳng với đường tròn.

## Kiến thức cần nhớ

:::theorem Vị trí của điểm $M$ đối với đường tròn $(O; R)$
- $M$ nằm trên đường tròn khi và chỉ khi $OM=R$.
- $M$ nằm trong đường tròn khi và chỉ khi $OM<R$.
- $M$ nằm ngoài đường tròn khi và chỉ khi $OM>R$.
:::

:::definition Dây cung
Đoạn thẳng nối hai điểm phân biệt của một đường tròn gọi là **dây cung** (gọi tắt là **dây**). Dây đi qua tâm là đường kính.
:::

:::definition Góc ở tâm, cung nhỏ, cung lớn
Góc có đỉnh trùng với tâm đường tròn gọi là **góc ở tâm**. Với góc ở tâm $\widehat{AOB}$ ($0^\circ<\widehat{AOB}<180^\circ$), cung nằm bên trong góc là **cung nhỏ**, cung còn lại là **cung lớn**; cung nhỏ $AB$ gọi là **cung bị chắn** bởi góc $\widehat{AOB}$. Nếu $AB$ là đường kính thì mỗi cung là một **nửa đường tròn**.
:::

:::theorem Độ dài cung tròn
Trên đường tròn bán kính $R$, cung $n^\circ$ có độ dài
$$l=\frac{\pi Rn}{180}.$$
:::

:::theorem Diện tích hình quạt tròn
Hình quạt tròn bán kính $R$, cung $n^\circ$ có diện tích
$$S=\frac{\pi R^2n}{360}=\frac{lR}{2},$$
trong đó $l$ là độ dài cung của hình quạt.
:::

:::theorem Diện tích hình vành khuyên
Hình vành khuyên giới hạn bởi hai đường tròn $(O; R)$ và $(O; r)$ với $R>r$ có diện tích
$$S=\pi R^2-\pi r^2=\pi\left(R^2-r^2\right).$$
:::

:::theorem Vị trí tương đối của đường thẳng $a$ và đường tròn $(O; R)$
- $d<R$: $a$ và $(O)$ cắt nhau (có $2$ điểm chung);
- $d=R$: $a$ và $(O)$ tiếp xúc nhau (có $1$ điểm chung);
- $d>R$: $a$ và $(O)$ không giao nhau.
:::

:::theorem Tính chất và dấu hiệu nhận biết tiếp tuyến
- Nếu đường thẳng $a$ là tiếp tuyến của $(O)$ tại $A$ thì $a\perp OA$.
- Ngược lại, nếu đường thẳng $a$ đi qua điểm $A$ thuộc $(O)$ và $a\perp OA$ thì $a$ là tiếp tuyến của $(O)$ tại $A$.
:::

:::theorem Tính chất của hai tiếp tuyến cắt nhau
Nếu hai tiếp tuyến của $(O)$ tại $A$ và $B$ cắt nhau tại $M$ thì:
- $MA=MB$;
- $MO$ là tia phân giác của góc $\widehat{AMB}$;
- $OM$ là tia phân giác của góc $\widehat{AOB}$.
:::

:::theorem Vị trí tương đối của $(O; R)$ và $(O'; r)$, $R\geq r$, $d=OO'$
- **Cắt nhau** ($2$ điểm chung): $R-r<d<R+r$.
- **Tiếp xúc ngoài** ($1$ điểm chung): $d=R+r$.
- **Tiếp xúc trong** ($1$ điểm chung): $d=R-r>0$.
- **Ở ngoài nhau** ($0$ điểm chung): $d>R+r$.
- **Đựng nhau** ($0$ điểm chung): $d<R-r$; khi $d=0$ hai đường tròn **đồng tâm**.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Mở đầu về đường tròn

Bạn dùng dạng này khi cần xác định một điểm nằm trong, trên hay ngoài đường tròn bằng cách so khoảng cách với bán kính.

:::example
Một chiếc loa đặt tại $O$ nghe rõ trong bán kính $30$ m. Từ $O$, nhà $H_1$ ở $18$ m về phía đông rồi $24$ m về phía bắc; nhà $H_2$: $20$ m đông, $25$ m bắc; nhà $H_3$: $10$ m đông, $27$ m bắc. Nhà nào nghe rõ, nhà nào ở đúng biên, nhà nào ở ngoài vùng nghe rõ?

**Kiến thức:** định lí Pythagore; so sánh với $R=30$.

**Gợi ý.** Tính $OH_1$, $OH_2$, $OH_3$ rồi so sánh với $30$.

**Lời giải**

Ta có

$$OH_1=\sqrt{18^2+24^2}=30,\quad OH_2=\sqrt{1025}\approx32{,}0>30,\quad OH_3=\sqrt{829}\approx28{,}8<30.$$

Vậy $H_3$ nghe rõ, $H_1$ ở đúng biên, $H_2$ ở ngoài vùng nghe rõ.
:::

### Dạng 2. Cung và dây của một đường tròn

Dây càng gần tâm thì càng dài, và đường kính là dây dài nhất của đường tròn.

:::example
Cho đường tròn $(O; 13\text{ cm})$ và dây $AB=24$ cm. Tính khoảng cách từ $O$ đến $AB$.

**Kiến thức:** chân đường vuông góc $H$ là trung điểm của $AB$.

**Các bước gợi ý**
1. Tính $HA=12$ cm.
2. Dùng định lí Pythagore trong tam giác $OHA$.

**Lời giải**

Kẻ $OH\perp AB$, ta có $HA=\dfrac{24}{2}=12$ (cm). Xét tam giác $OHA$ vuông tại $H$, ta có $OH=\sqrt{13^2-12^2}=5$ (cm).

Vậy khoảng cách từ $O$ đến $AB$ là $5$ cm.
:::

### Dạng 3. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên

Độ dài cung và diện tích hình quạt đều tỉ lệ với số đo cung, nên bạn chỉ cần nhớ một ý tưởng chung.

:::example
Một cung $90^\circ$ có độ dài $4\pi$ cm. Tính bán kính của đường tròn.

**Kiến thức:** $l=\dfrac{\pi Rn}{180}$, suy ra $R=\dfrac{180l}{\pi n}$.

**Gợi ý.** Thay $l=4\pi$, $n=90$.

**Lời giải**

Gọi $R$ (cm) là bán kính của đường tròn ($R>0$).

Áp dụng công thức độ dài cung $l=\dfrac{\pi Rn}{180}$ với $l=4\pi$ và $n=90$, ta có
$$\frac{\pi R\cdot90}{180}=4\pi,\ \text{tức là}\ \frac{\pi R}{2}=4\pi.$$

Suy ra $R=8$.

Vậy bán kính của đường tròn là $8$ cm.

**Đáp số.** $R=8$ cm.
:::

### Dạng 4. Vị trí tương đối của đường thẳng và đường tròn

Vị trí tương đối của đường thẳng và đường tròn được quyết định bởi khoảng cách từ tâm đến đường thẳng.

:::example
Từ đỉnh $M$ của một tháp cao $80$ m, ta nhìn ra biển đến đường chân trời tại $A$, với $MA$ tiếp xúc với Trái Đất. Coi mặt cắt Trái Đất là đường tròn tâm $O$ bán kính $6400$ km. Tính $MA$ (làm tròn kết quả đến hàng đơn vị của ki-lô-mét).

**Kiến thức:** $OA\perp MA$; đổi $80$ m $=0{,}08$ km.

**Các bước gợi ý**
1. Tính $OM=6400+0{,}08$ (km).
2. Dùng định lí Pythagore trong tam giác $OAM$ vuông tại $A$.

**Lời giải**

Tia nhìn vừa chạm mặt biển tại chân trời. Bán kính đi qua tiếp điểm vuông góc với tia nhìn, tạo ra tam giác vuông cần tìm.

Ta có $OM=6400{,}08$ km, tam giác $OAM$ vuông tại $A$, nên

$$MA=\sqrt{6400{,}08^2-6400^2}\approx\sqrt{1024}=32\ \text{(km)}.$$

Vậy từ đỉnh tháp có thể nhìn xa khoảng $32$ km.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Quên nhân đôi khi tính dây.** Có bạn tính dây cách tâm $6$ cm của $(O; 10\text{ cm})$ dài $\sqrt{100-36}=8$ cm. Nhưng $8$ cm chỉ là nửa dây $HA$. Đúng là $AB=16$ cm.
:::

:::warning
**Nhầm hai công thức.** Có bạn viết cung $90^\circ$ của đường tròn bán kính $4$ dài $\dfrac{\pi\cdot4^2\cdot90}{360}=4\pi$. Đó là công thức diện tích hình quạt, không phải độ dài cung. Đúng là $l=\dfrac{\pi\cdot4\cdot90}{180}=2\pi$.
:::

:::warning
**Đo $d$ đến một điểm bất kì của đường thẳng.**

**Dễ nhầm.** "$M\in a$, $OM=7>5$ nên $a$ không giao $(O; 5)$".

**Vì sao?** $d=OH$ với $OH\perp a$, ngắn hơn $OM$.

**Sửa lại.** Tính $OH$.
:::

:::warning
**Chỉ xét tiếp xúc ngoài.** Chỗ này nhiều bạn hay quên một trường hợp. Sai: "Hai đường tròn bán kính $7$ và $3$ tiếp xúc nhau nên $OO'=10$". Lí do sai: còn trường hợp tiếp xúc trong. Đúng: $OO'=10$ hoặc $OO'=4$.
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Nối tâm với tiếp điểm hoặc trung điểm của một dây không đi qua tâm. Góc vuông vừa xuất hiện giúp bạn tìm độ dài nào?

### Nhận biết

:::exercise Nhận biết
Cho góc ở tâm $\widehat{AOB}=65^\circ$. Tính số đo cung nhỏ $AB$ và cung lớn $AB$.

::hint
**Kiến thức:** cung nhỏ bằng góc ở tâm; cung lớn bằng $360^\circ$ trừ cung nhỏ.

**Gợi ý.** Đọc số đo cung nhỏ, rồi lấy $360^\circ$ trừ đi.

::solution
Số đo của cung nhỏ bằng số đo của góc ở tâm chắn cung đó. Do đó
$$\text{sđ}\,\overset{\frown}{AB}_{\text{nhỏ}}=\widehat{AOB}=65^\circ.$$

Số đo của cung lớn bằng hiệu giữa $360^\circ$ và số đo của cung nhỏ có chung hai mút. Do đó
$$\text{sđ}\,\overset{\frown}{AB}_{\text{lớn}}=360^\circ-65^\circ=295^\circ.$$

Vậy cung nhỏ $AB$ có số đo $65^\circ$, cung lớn $AB$ có số đo $295^\circ$.
:::

:::exercise Nhận biết
Cho đường tròn $(O; 4\text{ cm})$ và ba điểm $A$, $B$, $C$ với $OA=3$ cm, $OB=4$ cm, $OC=4{,}5$ cm. Mỗi điểm nằm trong, nằm trên hay nằm ngoài đường tròn?

::hint
**Kiến thức:** so sánh khoảng cách đến tâm với $R$.

**Gợi ý.** So sánh $OA$, $OB$, $OC$ với $4$.

::solution
Ta so sánh khoảng cách từ tâm $O$ đến mỗi điểm với bán kính $R=4$ cm:

- Điểm $M$ nằm trong đường tròn khi $OM<R$;
- Điểm $M$ nằm trên đường tròn khi $OM=R$;
- Điểm $M$ nằm ngoài đường tròn khi $OM>R$.

Vì $OA=3<4$ nên điểm $A$ nằm trong đường tròn.

Vì $OB=4=R$ nên điểm $B$ nằm trên đường tròn.

Vì $OC=4{,}5>4$ nên điểm $C$ nằm ngoài đường tròn.

Vậy $A$ nằm trong, $B$ nằm trên và $C$ nằm ngoài đường tròn $(O; 4\text{ cm})$.

**Đáp số.** $A$ nằm trong, $B$ nằm trên, $C$ nằm ngoài đường tròn.
:::

### Thông hiểu

:::exercise Thông hiểu
Cho hai đường tròn $(O; 6\text{ cm})$ và $(O'; 4\text{ cm})$. Xác định vị trí tương đối của hai đường tròn trong mỗi trường hợp sau:

a) $OO'=11$ cm;
b) $OO'=10$ cm;
c) $OO'=5$ cm;
d) $OO'=2$ cm;
e) $OO'=1$ cm.

::hint
**Kiến thức:** so sánh $d$ với $R+r=10$ và $R-r=2$.

**Gợi ý.** Tính $R+r$ và $R-r$, rồi so sánh với từng giá trị.

::solution
Ta có $R=6$ cm, $r=4$ cm, nên $R+r=10$ cm và $R-r=2$ cm. Ta so sánh đoạn nối tâm $d=OO'$ với $R+r$ và $R-r$.

a) $d=11>R+r=10$: hai đường tròn ở ngoài nhau.

b) $d=10=R+r$: hai đường tròn tiếp xúc ngoài.

c) $R-r=2<d=5<R+r=10$: hai đường tròn cắt nhau.

d) $d=2=R-r$: hai đường tròn tiếp xúc trong.

e) $d=1<R-r=2$: đường tròn $(O)$ đựng đường tròn $(O')$.

Vậy a) ở ngoài nhau; b) tiếp xúc ngoài; c) cắt nhau; d) tiếp xúc trong; e) đựng nhau.

**Đáp số.** a) ở ngoài nhau; b) tiếp xúc ngoài; c) cắt nhau; d) tiếp xúc trong; e) đựng nhau.
:::

:::exercise Thông hiểu
Đường tròn $(O; 9\text{ cm})$ tiếp xúc trong với đường tròn $(O'; r)$, $r<9$ cm, và $OO'=4$ cm. Tính $r$.

::hint
**Kiến thức:** tiếp xúc trong thì $d=R-r$.

**Gợi ý.** Giải phương trình $9-r=4$.

::solution
Hai đường tròn $(O; 9\text{ cm})$ và $(O'; r)$ với $r<9$ cm tiếp xúc trong, nên đoạn nối tâm bằng hiệu hai bán kính:
$$OO'=9-r.$$

Theo đề bài $OO'=4$ cm, nên $9-r=4$, suy ra $r=5$ cm.

Giá trị $r=5$ thoả mãn điều kiện $r<9$.

Vậy $r=5$ cm.
:::

:::exercise Thông hiểu
Từ điểm $M$ cách tâm $O$ là $15$ cm, kẻ tiếp tuyến $MA$ của đường tròn $(O; 9\text{ cm})$. Tính $MA$.

::hint
**Kiến thức:** $OA\perp MA$, tam giác $OAM$ vuông tại $A$.

**Gợi ý.** Dùng định lí Pythagore với cạnh huyền $OM$.

::solution
Vì $MA$ là tiếp tuyến của đường tròn $(O)$ tại $A$ nên $MA\perp OA$, tức là tam giác $OAM$ vuông tại $A$.

Trong tam giác $OAM$, ta có $OM=15$ cm và $OA=9$ cm (bán kính). Theo định lí Pythagore,
$$MA=\sqrt{OM^2-OA^2}=\sqrt{15^2-9^2}=\sqrt{144}=12\ \text{(cm)}.$$

Vậy $MA=12$ cm.
:::

### Vận dụng

:::exercise Vận dụng
Hai đường tròn $(O; 7\text{ cm})$ và $(O'; 3\text{ cm})$ tiếp xúc nhau. Tính $OO'$.

::hint
**Kiến thức:** tiếp xúc ngoài: $d=R+r$; tiếp xúc trong: $d=R-r$.

**Gợi ý.** Xét hai trường hợp.

::solution
Hai đường tròn tiếp xúc nhau có thể tiếp xúc ngoài hoặc tiếp xúc trong, nên ta xét hai trường hợp.

- Nếu hai đường tròn tiếp xúc ngoài thì đoạn nối tâm bằng tổng hai bán kính: $OO'=7+3=10$ (cm).
- Nếu hai đường tròn tiếp xúc trong thì đoạn nối tâm bằng hiệu hai bán kính: $OO'=7-3=4$ (cm).

Vậy $OO'=10$ cm (tiếp xúc ngoài) hoặc $OO'=4$ cm (tiếp xúc trong).

**Đáp số.** $OO'=10$ cm hoặc $OO'=4$ cm.
:::

:::exercise Vận dụng
Cho đường tròn $(O; 10\text{ cm})$ và dây $AB=16$ cm. Gọi $H$ là trung điểm của $AB$.

a) Chứng minh rằng $OH\perp AB$ và tính $OH$.

b) Tính số đo góc $\widehat{AOB}$ (làm tròn kết quả đến độ).

c) Tính số đo cung lớn $AB$.

::hint
**Kiến thức:** trong tam giác cân, đường trung tuyến cũng là đường cao, đường phân giác.

**Các bước gợi ý**
1. Dùng tam giác $OAB$ cân, rồi định lí Pythagore.
2. Tính $\tan\widehat{AOH}$, suy ra $\widehat{AOB}=2\widehat{AOH}$.
3. Lấy $360^\circ$ trừ số đo cung nhỏ.

::solution
a) Tam giác $OAB$ cân tại $O$ có $OH$ là trung tuyến nên cũng là đường cao, do đó $OH\perp AB$. Ta có $HA=8$ cm, suy ra $OH=\sqrt{10^2-8^2}=6$ (cm).

b) Xét tam giác $OHA$ vuông tại $H$, ta có $\tan\widehat{AOH}=\dfrac{8}{6}$, suy ra $\widehat{AOH}\approx53{,}13^\circ$. Do $OH$ là tia phân giác nên $\widehat{AOB}\approx106{,}26^\circ\approx106^\circ$.

c) Số đo cung lớn $AB$ là $360^\circ-106{,}26^\circ\approx254^\circ$.

Vậy $OH=6$ cm, $\widehat{AOB}\approx106^\circ$, cung lớn $AB$ khoảng $254^\circ$.
:::

:::exercise Vận dụng
Từ điểm $M$ ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $MA$, $MB$ với $MA=10$ cm. Tiếp tuyến tại điểm $C$ trên cung nhỏ $AB$ cắt $MA$, $MB$ lần lượt tại $D$, $E$. Tính chu vi tam giác $MDE$.

::hint
**Kiến thức:** tính chất hai tiếp tuyến cắt nhau tại $D$ và tại $E$.

**Gợi ý.** Chỉ ra $DC=DA$, $EC=EB$, rồi viết chu vi theo $MA$, $MB$.

::solution
Ta có $DC=DA$ (hai tiếp tuyến từ $D$) và $EC=EB$ (hai tiếp tuyến từ $E$). Do đó

$$MD+DE+EM=MD+DC+CE+EM=(MD+DA)+(EB+EM)=MA+MB=20\ \text{(cm)}.$$

Vậy chu vi tam giác $MDE$ bằng $20$ cm.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Hai đường tròn $(O; 9\text{ cm})$ và $(O'; 4\text{ cm})$ tiếp xúc ngoài. Một tiếp tuyến chung tiếp xúc với $(O)$ tại $B$ và với $(O')$ tại $C$, không đi qua tiếp điểm của hai đường tròn. Tính $BC$.

::hint
**Kiến thức:** $OB\perp BC$, $O'C\perp BC$ (tính chất tiếp tuyến).

**Các bước gợi ý**
1. Kẻ $O'K\perp OB$ tại $K$; chỉ ra $BCO'K$ là hình chữ nhật.
2. Tính $OK$, $OO'$, rồi $O'K$ theo định lí Pythagore.

::solution
Ta có $OB\perp BC$ và $O'C\perp BC$, nên $OB\parallel O'C$. Kẻ $O'K\perp OB$ tại $K$, tứ giác $BCO'K$ có ba góc vuông nên là hình chữ nhật. Suy ra $BC=O'K$ và $BK=O'C=4$ cm, nên $OK=9-4=5$ cm. Hai đường tròn tiếp xúc ngoài nên $OO'=9+4=13$ cm. Xét tam giác $OKO'$ vuông tại $K$, ta có

$$O'K=\sqrt{13^2-5^2}=12\ \text{(cm)}.$$

Vậy $BC=12$ cm.
:::

:::exercise Vận dụng cao
Một đường tròn có hai dây song song dài 16 và 12, khác phía tâm, cách nhau 14. Tính bán kính $R$.
::hint
Kẻ đường vuông góc từ tâm tới hai dây.
::solution
Gọi $a,b$ là khoảng cách tới dây dài, ngắn. Ta có $a+b=14$, $R^2=a^2+64=b^2+36$. Suy ra $b-a=28/14=2$, nên $a=6,b=8,R=10$. Kiểm tra $6^2+8^2=100$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Mở đầu về đường tròn](lesson:intro-to-circles)
- [Cung và dây của một đường tròn](lesson:arcs-and-chords)
- [Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên](lesson:arc-length-sector-area)
- [Vị trí tương đối của đường thẳng và đường tròn](lesson:line-circle-positions)
- [Vị trí tương đối của hai đường tròn](lesson:two-circle-positions)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:g9-circles) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
