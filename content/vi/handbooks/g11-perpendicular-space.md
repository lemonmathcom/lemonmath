---
title: "Quan hệ vuông góc: góc, khoảng cách, thể tích"
slug: quan-he-vuong-goc-goc-khoang-cach-the-tich-lop-11
grade: 11
chapter: perpendicular-space
description: "Toán lớp 11 • Quan hệ vuông góc: góc, khoảng cách, thể tích. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một mái nhà hình chóp tứ giác đều có đáy vuông cạnh $6$ m và cạnh bên dài $5$ m. Khoảng không dưới mái có thể tích bao nhiêu?

Để tính thể tích, ta cần chiều cao của hình chóp, và chiều cao ấy đến từ quan hệ vuông góc. Cẩm nang này đi qua các quan hệ vuông góc, phép chiếu vuông góc, góc và khoảng cách trong không gian.

## Kiến thức cần nhớ

:::definition Góc giữa hai đường thẳng trong không gian
Cho hai đường thẳng $a$, $b$ trong không gian. Lấy một điểm $O$ bất kì, qua $O$ kẻ $a'\parallel a$ và $b'\parallel b$. **Góc giữa** $a$ và $b$, kí hiệu $\widehat{(a, b)}$, là góc giữa $a'$ và $b'$ (số đo từ $0^\circ$ đến $90^\circ$). Nếu $a\parallel b$ hoặc $a\equiv b$ thì $\widehat{(a, b)}=0^\circ$.

Hai đường thẳng $a$, $b$ gọi là **vuông góc** nếu $\widehat{(a, b)}=90^\circ$; ta viết $a\perp b$.
:::

:::theorem Điều kiện để đường thẳng vuông góc với mặt phẳng
Nếu đường thẳng $d$ vuông góc với hai đường thẳng $a$, $b$ **cắt nhau** và cùng nằm trong $(P)$ thì $d\perp(P)$.
:::

:::definition Góc giữa đường thẳng và mặt phẳng
Cho đường thẳng $d$ và mặt phẳng $(P)$.
- Nếu $d\perp(P)$ thì góc giữa $d$ và $(P)$ bằng $90^\circ$.
- Nếu $d$ không vuông góc với $(P)$ thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu $d'$ của nó lên $(P)$. Kí hiệu $\widehat{(d, (P))}$.
- Nếu $d\parallel(P)$ hoặc $d\subset(P)$ thì quy ước góc bằng $0^\circ$.
:::

:::definition Góc phẳng nhị diện
Lấy $O\in d$. Trong $(\alpha)$ kẻ tia $Ox\perp d$, trong $(\beta)$ kẻ tia $Oy\perp d$. Góc $\widehat{xOy}$ gọi là **góc phẳng** của góc nhị diện, và **số đo của góc nhị diện** bằng số đo của $\widehat{xOy}$ (từ $0^\circ$ đến $180^\circ$).
:::

:::theorem Điều kiện để hai mặt phẳng vuông góc
Nếu mặt phẳng $(\alpha)$ chứa một đường thẳng $a$ vuông góc với mặt phẳng $(\beta)$ thì $(\alpha)\perp(\beta)$.
:::

:::definition Khoảng cách từ một điểm đến đường thẳng, đến mặt phẳng
- **Khoảng cách từ điểm $M$ đến đường thẳng $\Delta$** là độ dài đoạn $MH$, với $H$ là hình chiếu vuông góc của $M$ lên $\Delta$. Kí hiệu $d(M,\Delta)$.
- **Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$** là độ dài đoạn $MH$, với $H$ là hình chiếu vuông góc của $M$ lên $(P)$. Kí hiệu $d(M,(P))$.
:::

:::definition Khoảng cách giữa hai đường thẳng chéo nhau
Cho hai đường thẳng chéo nhau $a$ và $b$. Gọi $(Q)$ là mặt phẳng chứa $b$ và song song với $a$. **Khoảng cách giữa $a$ và $b$** bằng khoảng cách giữa $a$ và $(Q)$, kí hiệu $d(a,b)$.
:::

:::theorem Thể tích khối chóp
Khối chóp có diện tích đáy $B$ và chiều cao $h$ có thể tích
$$V=\frac13Bh.$$
:::

:::theorem Thể tích khối chóp cụt đều
Khối chóp cụt đều có diện tích hai đáy là $B$ và $B'$, chiều cao $h$ có thể tích
$$V=\frac13h\left(B+\sqrt{BB'}+B'\right).$$
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Hai đường thẳng vuông góc

Bạn dùng dạng này khi cần xác định góc giữa hai đường thẳng, kể cả khi chúng không cắt nhau.

:::example
Giả sử khung một giá sách có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với $AB=40$ cm, $AD=90$ cm, $AA'=30$ cm (số liệu giả định). Hai thanh chéo $AC$ (ở đáy) và $B'D'$ (ở mặt trên) hợp với nhau góc bao nhiêu (làm tròn đến hàng phần mười của độ)?

**Kiến thức:** $B'D'\parallel BD$; định lí côsin cho tam giác $OAB$ với $O$ là tâm hình chữ nhật.

**Các bước gợi ý**
1. Tính $AC$ và $OA$, $OB$.
2. Tính $\cos\widehat{AOB}$ rồi lấy góc nhọn.

**Lời giải**

Vì $B'D'\parallel BD$ nên $\widehat{(AC, B'D')}=\widehat{(AC, BD)}$. Gọi $O$ là giao điểm của $AC$ và $BD$; góc cần tìm là góc nhọn tạo bởi $AC$ và $BD$ tại $O$.

Đáy $ABCD$ là hình chữ nhật nên
$$AC=BD=\sqrt{AB^2+AD^2}=\sqrt{40^2+90^2}=\sqrt{9700}.$$
$O$ là trung điểm của $AC$ và $BD$ nên $OA=OB=\dfrac{\sqrt{9700}}{2}$, suy ra $OA^2=OB^2=\dfrac{9700}{4}=2425$.

Áp dụng định lí côsin trong tam giác $OAB$, ta có
$$\cos\widehat{AOB}=\frac{OA^2+OB^2-AB^2}{2\cdot OA\cdot OB}=\frac{2\cdot2425-40^2}{2\cdot2425}=\frac{3250}{4850}\approx0{,}6701.$$

Vì $\cos\widehat{AOB}>0$ nên $\widehat{AOB}$ là góc nhọn và $\widehat{AOB}\approx47{,}9^\circ$. Đây chính là góc giữa hai đường thẳng $AC$ và $BD$.

Vậy hai thanh chéo hợp với nhau góc khoảng $47{,}9^\circ$.
:::

### Dạng 2. Đường thẳng vuông góc với mặt phẳng

Đường thẳng vuông góc với mặt phẳng khi nó vuông góc với hai đường thẳng cắt nhau nằm trong mặt phẳng ấy.

:::example
Xét tính đúng sai của các mệnh đề sau. Cho hình chóp $S.ABCD$, đáy $ABCD$ là hình vuông, $SA\perp(ABCD)$.

a) $AC\perp(SBD)$.

b) $BD\perp(SAC)$.

c) $AD\perp(SCD)$.

d) $BC\perp(SAB)$.

**Kiến thức:** điều kiện vuông góc với hai đường cắt nhau; hai đường chéo hình vuông vuông góc.

**Các bước gợi ý**
1. Với mỗi câu, tìm hai đường thẳng cắt nhau trong mặt phẳng cần xét.
2. Kiểm tra từng đường có vuông góc với đường thẳng đã cho không.

**Lời giải**

Vì $ABCD$ là hình vuông nên $AC\perp BD$ và $AB\perp BC$. Vì $SA\perp(ABCD)$ nên $SA$ vuông góc với mọi đường thẳng nằm trong $(ABCD)$.

a) **Sai.** Nếu $AC\perp(SBD)$ thì $AC\perp SD$. Khi đó $AC$ vuông góc với hai đường thẳng $SA$ và $SD$ cắt nhau tại $S$ trong $(SAD)$, nên $AC\perp(SAD)$ và $AC\perp AD$. Điều này mâu thuẫn vì góc $CAD=45^\circ$. Vậy $AC$ không vuông góc với $(SBD)$.

b) **Đúng.** Ta có $BD\perp AC$ và $BD\perp SA$ (do $SA\perp(ABCD)$ và $BD\subset(ABCD)$). Hai đường thẳng $AC$, $SA$ cắt nhau tại $A$ và cùng nằm trong $(SAC)$. Do đó $BD\perp(SAC)$.

c) **Sai.** Nếu $AD\perp(SCD)$ thì $AD\perp SD$. Nhưng tam giác $SAD$ vuông tại $A$ (vì $SA\perp AD$) nên góc $SDA$ nhọn, tức là $AD$ không vuông góc với $SD$. Vậy $AD$ không vuông góc với $(SCD)$.

d) **Đúng.** Ta có $BC\perp AB$ và $BC\perp SA$ (do $SA\perp(ABCD)$ và $BC\subset(ABCD)$). Hai đường thẳng $AB$, $SA$ cắt nhau tại $A$ và cùng nằm trong $(SAB)$. Do đó $BC\perp(SAB)$.

Vậy các mệnh đề b), d) đúng; các mệnh đề a), c) sai.

**Đáp số.** a) Sai; b) Đúng; c) Sai; d) Đúng.
:::

### Dạng 3. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng

Góc giữa đường thẳng và mặt phẳng được đo qua hình chiếu, nên bạn tìm hình chiếu trước tiên.

:::example
Xét tính đúng sai của các mệnh đề sau. Cho đường thẳng $d$ và mặt phẳng $(P)$.

a) Nếu $d\perp(P)$ thì góc giữa $d$ và $(P)$ bằng $90^\circ$.

b) Nếu $d\parallel(P)$ thì góc giữa $d$ và $(P)$ bằng $90^\circ$.

c) Góc giữa $d$ và $(P)$ có thể bằng $120^\circ$.

d) Nếu $d$ cắt $(P)$ mà không vuông góc thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu của nó lên $(P)$.

**Kiến thức:** định nghĩa góc giữa đường thẳng và mặt phẳng; góc thuộc đoạn từ $0^\circ$ đến $90^\circ$.

**Các bước gợi ý**
1. Xét từng trường hợp: vuông góc, song song, cắt.
2. Nhớ giới hạn của góc.

**Lời giải**

Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ được quy ước như sau: nếu $d\perp(P)$ thì góc bằng $90^\circ$; nếu $d\parallel(P)$ hoặc $d\subset(P)$ thì góc bằng $0^\circ$; nếu $d$ cắt $(P)$ và không vuông góc với $(P)$ thì góc bằng góc giữa $d$ và hình chiếu của $d$ lên $(P)$.

a) **Đúng.** Theo định nghĩa, khi $d\perp(P)$ thì góc giữa $d$ và $(P)$ bằng $90^\circ$.

b) **Sai.** Khi $d\parallel(P)$, góc giữa $d$ và $(P)$ bằng $0^\circ$, không phải $90^\circ$.

c) **Sai.** Góc giữa đường thẳng và mặt phẳng luôn thuộc đoạn $[0^\circ; 90^\circ]$, nên không thể bằng $120^\circ$.

d) **Đúng.** Theo định nghĩa, nếu $d$ cắt $(P)$ mà không vuông góc với $(P)$ thì góc giữa $d$ và $(P)$ là góc giữa $d$ và hình chiếu của nó lên $(P)$.

Vậy các mệnh đề a), d) đúng; các mệnh đề b), c) sai.

**Đáp số.** a) Đúng; b) Sai; c) Sai; d) Đúng.
:::

### Dạng 4. Hai mặt phẳng vuông góc

Hai mặt phẳng vuông góc khi mặt này chứa một đường thẳng vuông góc với mặt kia.

:::example
Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB=3$, $AD=4$, $SA\perp(ABCD)$ và $SA=4$. Mỗi khẳng định sau đúng hay sai?

a) $(SAB)\perp(ABCD)$.

b) $(SCD)\perp(SAD)$.

c) Góc giữa $(SBC)$ và $(ABCD)$ bằng $45^\circ$.

d) Góc giữa $(SCD)$ và $(ABCD)$ bằng $45^\circ$.

**Kiến thức:** điều kiện hai mặt phẳng vuông góc; góc phẳng nhị diện qua giao tuyến.

**Các bước gợi ý**
1. a) $(SAB)$ chứa $SA$.
2. b) Chứng minh $CD\perp(SAD)$.
3. c), d) Tìm góc $\widehat{SBA}$ và $\widehat{SDA}$.

**Lời giải**

a) **Đúng.** Mặt phẳng $(SAB)$ chứa đường thẳng $SA$ và $SA\perp(ABCD)$. Do đó $(SAB)\perp(ABCD)$.

b) **Đúng.** Vì $ABCD$ là hình chữ nhật nên $CD\perp AD$. Vì $SA\perp(ABCD)$ nên $SA\perp CD$. Hai đường thẳng $AD$ và $SA$ cắt nhau trong $(SAD)$ nên $CD\perp(SAD)$. Mặt phẳng $(SCD)$ chứa $CD$ nên $(SCD)\perp(SAD)$.

c) **Sai.** Giao tuyến của $(SBC)$ và $(ABCD)$ là $BC$. Tương tự câu b), $BC\perp AB$ và $BC\perp SA$ nên $BC\perp(SAB)$, suy ra $BC\perp SB$. Góc phẳng nhị diện là $\widehat{SBA}$ với
$$\tan\widehat{SBA}=\frac{SA}{AB}=\frac43\ne1.$$
Do đó góc giữa $(SBC)$ và $(ABCD)$ không bằng $45^\circ$.

d) **Đúng.** Giao tuyến của $(SCD)$ và $(ABCD)$ là $CD$. Theo câu b), $CD\perp(SAD)$ nên $CD\perp SD$; lại có $CD\perp AD$. Vậy góc phẳng nhị diện là $\widehat{SDA}$ với
$$\tan\widehat{SDA}=\frac{SA}{AD}=\frac44=1,$$
suy ra $\widehat{SDA}=45^\circ$. Vậy góc giữa $(SCD)$ và $(ABCD)$ bằng $45^\circ$.

Vậy các mệnh đề a), b), d) đúng; mệnh đề c) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Sai; d) Đúng.
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Hai đường thẳng cùng vuông góc với đường thứ ba thì song song.**

**Dễ nhầm.** $AB\perp AA'$ và $AD\perp AA'$ nên $AB\parallel AD$.

**Vì sao?** Điều này chỉ đúng trong một mặt phẳng; trong không gian hai đường đó có thể cắt nhau hoặc chéo nhau.

**Sửa lại.** $AB$ và $AD$ cắt nhau và vuông góc với nhau.
:::

:::warning
**Chỉ cần vuông góc với một đường thẳng.**

**Dễ nhầm.** $d\perp a$ và $a\subset(P)$ nên $d\perp(P)$.

**Vì sao?** Một đường vuông góc có vô số vị trí nghiêng quanh nó.

**Sửa lại.** Cần $d$ vuông góc với hai đường thẳng cắt nhau trong $(P)$.
:::

:::warning
**Góc giữa đường thẳng và mặt phẳng là góc với một đường tuỳ ý của mặt phẳng.**

**Dễ nhầm.** Lấy một đường bất kì trong $(P)$ cắt $d$ rồi đo góc.

**Vì sao?** Mỗi đường trong $(P)$ cho một góc khác nhau.

**Sửa lại.** Dùng đường hình chiếu $d'$, vì đó là góc nhỏ nhất.
:::

:::warning
**Lấy hai đường thẳng tuỳ ý.**

**Dễ nhầm.** Góc giữa hai mặt phẳng bằng góc giữa hai đường thẳng bất kì, mỗi đường nằm trong một mặt phẳng.

**Vì sao?** Hai đường thẳng đó có thể không vuông góc với giao tuyến.

**Sửa lại.** Lấy hai đường thẳng cùng vuông góc với giao tuyến tại một điểm.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Trước khi tính khoảng cách, hãy chỉ ra chân đường vuông góc và giải thích vì sao nó nằm trên đường thẳng hoặc mặt phẳng cần xét.

### Nhận biết

:::exercise Nhận biết
Cho hình chóp $S.ABC$ có $SA\perp(ABC)$, tam giác $ABC$ vuông tại $A$, $AB=15$, $AC=20$ và $SA=16$ (đơn vị tuỳ ý). Tính $d(A,BC)$ và $d(A,(SBC))$.

::hint
**Kiến thức:** đường cao trong tam giác vuông; dựng $AH\perp SK$ với $K$ là chân đường cao từ $A$ trong tam giác $ABC$.

**Các bước gợi ý**
1. Tính $BC$ rồi $AK$.
2. Chứng minh $BC\perp(SAK)$, kẻ $AH\perp SK$ và tính $AH$.

::solution
$BC=\sqrt{225+400}=25$ và $AK=\dfrac{15\cdot20}{25}=12$. Vậy $d(A,BC)=12$.

$BC\perp AK$ và $BC\perp SA$ nên $BC\perp(SAK)$. Kẻ $AH\perp SK$ thì $AH\perp BC$, do đó $AH\perp(SBC)$. Tam giác $SAK$ vuông tại $A$ có $SK=\sqrt{256+144}=20$, nên $AH=\dfrac{16\cdot12}{20}=9{,}6$.

**Đáp số.** $d(A,BC)=12$; $d(A,(SBC))=9{,}6$.
:::

:::exercise Nhận biết
Hai mặt phẳng $(\alpha)$ và $(\beta)$ cắt nhau theo đường thẳng $d$. Một góc nhị diện tạo bởi chúng có góc phẳng $135^\circ$. Tính góc giữa $(\alpha)$ và $(\beta)$.

::hint
**Kiến thức:** góc giữa hai mặt phẳng không vượt quá $90^\circ$; nếu góc phẳng $\varphi>90^\circ$ thì góc giữa là $180^\circ-\varphi$.

**Các bước gợi ý**
1. So sánh $135^\circ$ với $90^\circ$.
2. Lấy góc bù.

::solution
Góc giữa hai mặt phẳng cắt nhau là góc nhỏ nhất trong các góc phẳng nhị diện, nên không vượt quá $90^\circ$. Hai góc nhị diện tạo bởi $(\alpha)$ và $(\beta)$ có số đo bù nhau.

Vì $135^\circ>90^\circ$ nên góc nhị diện còn lại có góc phẳng là $180^\circ-135^\circ=45^\circ$.

Vậy góc giữa $(\alpha)$ và $(\beta)$ bằng $45^\circ$.
:::

### Thông hiểu

:::exercise Thông hiểu
Một khối lập phương có cạnh $4$. Tính thể tích. Một khối hộp chữ nhật có ba kích thước $3$, $4$, $12$: tính độ dài đường chéo và thể tích.

::hint
**Kiến thức:** $V=a^3$; $V=abc$; đường chéo $\sqrt{a^2+b^2+c^2}$.

**Các bước gợi ý**
1. Tính thể tích khối lập phương.
2. Tính đường chéo, rồi thể tích khối hộp chữ nhật.

::solution
Khối lập phương cạnh $a$ có thể tích $V=a^3$. Với $a=4$, ta có $V=4^3=64$.

Khối hộp chữ nhật có ba kích thước $a$, $b$, $c$ có đường chéo $d=\sqrt{a^2+b^2+c^2}$ và thể tích $V=abc$. Với $a=3$, $b=4$, $c=12$, ta có
$$d=\sqrt{3^2+4^2+12^2}=\sqrt{9+16+144}=\sqrt{169}=13,\qquad V=3\cdot4\cdot12=144.$$

Vậy khối lập phương có thể tích $64$; khối hộp chữ nhật có đường chéo $13$ và thể tích $144$.
:::

:::exercise Thông hiểu
Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật với $AB=3$, $AD=4$, $SA\perp(ABCD)$ và $SA=5$. Tính góc giữa $SC$ và $(ABCD)$, làm tròn đến hàng phần mười của độ.

::hint
**Kiến thức:** hình chiếu của $SC$ lên đáy là $AC$; tam giác $SAC$ vuông tại $A$.

**Các bước gợi ý**
1. Tính $AC$ bằng định lí Pythagore.
2. Tính $\tan\widehat{SCA}=\dfrac{SA}{AC}$.

::solution
Đáy $ABCD$ là hình chữ nhật nên tam giác $ABC$ vuông tại $B$. Theo định lí Pythagore,
$$AC=\sqrt{AB^2+BC^2}=\sqrt{3^2+4^2}=\sqrt{25}=5.$$

Vì $SA\perp(ABCD)$ nên $A$ là hình chiếu của $S$ lên $(ABCD)$, và $C$ nằm trong $(ABCD)$. Do đó $AC$ là hình chiếu của $SC$ lên $(ABCD)$, và
$$\widehat{(SC,(ABCD))}=\widehat{SCA}.$$

Tam giác $SAC$ vuông tại $A$ (vì $SA\perp AC$) nên
$$\tan\widehat{SCA}=\frac{SA}{AC}=\frac55=1.$$
Suy ra $\widehat{SCA}=45^\circ$.

Vậy góc giữa $SC$ và $(ABCD)$ bằng $45^\circ$ (tức $45{,}0^\circ$ khi làm tròn đến hàng phần mười).
:::

:::exercise Thông hiểu
Cho hình lập phương $ABCD.A'B'C'D'$. Tính góc giữa:

a) $AB$ và $A'D'$.

b) $AC$ và $B'D'$.

c) $AB'$ và $A'D$.

::hint
**Kiến thức:** dời một đường thẳng về cắt đường kia; các đường chéo của mặt hình vuông bằng nhau.

**Các bước gợi ý**
1. Tìm đường thẳng song song với đường đã cho, đi qua một điểm của đường còn lại.
2. Xét tam giác tạo thành.

::solution
Góc giữa hai đường thẳng $a$, $b$ trong không gian là góc giữa hai đường thẳng $a'$, $b'$ cùng đi qua một điểm và lần lượt song song (hoặc trùng) với $a$, $b$.

a) Vì $A'D'\parallel AD$ nên
$$\widehat{(AB, A'D')}=\widehat{(AB, AD)}=\widehat{BAD}=90^\circ$$
(vì $ABCD$ là hình vuông).

b) Vì $B'D'\parallel BD$ nên $\widehat{(AC, B'D')}=\widehat{(AC, BD)}$. Hai đường chéo $AC$ và $BD$ của hình vuông $ABCD$ vuông góc với nhau nên $AC\perp B'D'$, tức góc giữa chúng bằng $90^\circ$.

c) Vì $A'D\parallel B'C$ (do $A'B'CD$ là hình bình hành) nên
$$\widehat{(AB', A'D)}=\widehat{(AB', B'C)}=\widehat{AB'C}.$$
Tam giác $AB'C$ có ba cạnh $AB'$, $B'C$, $AC$ là đường chéo của các mặt hình vuông bằng nhau nên $AB'=B'C=CA$, tức là tam giác đều. Do đó $\widehat{AB'C}=60^\circ$.

Vậy góc giữa $AB$ và $A'D'$ là $90^\circ$, giữa $AC$ và $B'D'$ là $90^\circ$, giữa $AB'$ và $A'D$ là $60^\circ$.
:::

### Vận dụng

:::exercise Vận dụng
Cho hình lập phương $ABCD.A'B'C'D'$. Chứng minh:

a) $AA'\perp(ABCD)$.

b) $BD\perp(ACC'A')$.

c) $A'C'\perp(BDD'B')$.

::hint
**Kiến thức:** điều kiện vuông góc với hai đường cắt nhau; nếu $a\parallel b$ và $a\perp(P)$ thì $b\perp(P)$.

**Các bước gợi ý**
1. Tìm hai đường thẳng cắt nhau trong mặt phẳng và vuông góc với đường đã cho.
2. Ở câu c, dời $A'C'$ về $AC$.

::solution
Ta dùng điều kiện nhận biết: nếu một đường thẳng vuông góc với hai đường thẳng cắt nhau cùng nằm trong một mặt phẳng thì nó vuông góc với mặt phẳng đó.

a) Các mặt bên của hình lập phương là hình vuông nên $AA'\perp AB$ và $AA'\perp AD$. Hai đường thẳng $AB$, $AD$ cắt nhau tại $A$ và cùng nằm trong $(ABCD)$. Do đó $AA'\perp(ABCD)$.

b) Vì $ABCD$ là hình vuông nên $BD\perp AC$ (hai đường chéo của hình vuông). Vì $AA'\perp(ABCD)$ và $BD\subset(ABCD)$ nên $BD\perp AA'$. Hai đường thẳng $AC$, $AA'$ cắt nhau tại $A$ và cùng nằm trong $(ACC'A')$. Do đó $BD\perp(ACC'A')$.

c) Tương tự, $AC\perp BD$ (hai đường chéo của hình vuông $ABCD$). Vì $BB'\parallel AA'$ và $AA'\perp(ABCD)$ nên $BB'\perp(ABCD)$, suy ra $AC\perp BB'$. Hai đường thẳng $BD$, $BB'$ cắt nhau tại $B$ và cùng nằm trong $(BDD'B')$. Do đó $AC\perp(BDD'B')$. Vì $A'C'\parallel AC$ nên $A'C'\perp(BDD'B')$.

Vậy cả ba mệnh đề a), b), c) đều đúng.

**Đáp số.** Cả ba mệnh đề đều đúng.
:::

:::exercise Vận dụng
Giả sử một mái chóp có dạng khối chóp đều $S.ABCD$ với đáy là hình vuông cạnh $6$ m và các cạnh bên bằng $5$ m (số liệu giả định). Tính thể tích khoảng không bên trong mái, làm tròn đến hàng phần mười của mét khối.

::hint
**Kiến thức:** chân đường cao là tâm $O$ của đáy; $SO=\sqrt{SA^2-OA^2}$.

**Các bước gợi ý**
1. Tính $OA$ rồi $SO$.
2. Dùng $V=\dfrac13Bh$.

::solution

Cạnh bên nối đỉnh với một góc của đáy. Nối góc ấy với tâm đáy, ta có ngay một tam giác vuông để tìm chiều cao.

Gọi $O$ là tâm của hình vuông $ABCD$. Vì $S.ABCD$ là khối chóp đều nên $SO\perp(ABCD)$, tức là $SO$ là chiều cao của khối chóp.

Đáy là hình vuông cạnh $6$ m nên đường chéo $AC=6\sqrt2$ và $OA=\dfrac{AC}{2}=3\sqrt2$ (m). Diện tích đáy là $B=6^2=36$ m$^2$.

Tam giác $SOA$ vuông tại $O$, có $SA=5$ nên theo định lí Pythagore,
$$SO=\sqrt{SA^2-OA^2}=\sqrt{25-18}=\sqrt7\ \text{(m)}.$$

Áp dụng công thức $V=\dfrac13Bh$, ta có
$$V=\frac13\cdot36\cdot\sqrt7=12\sqrt7\approx31{,}7\ \text{m}^3.$$

Vậy thể tích khoảng không bên trong mái khoảng $31{,}7$ m$^3$.
:::

:::exercise Vận dụng
Giả sử một mái chóp có dạng hình chóp $S.ABCD$ với đáy $ABCD$ là hình vuông cạnh $6$ m, các cạnh bên $SA=SB=SC=SD=5$ m (số liệu giả định). Gọi $O$ là tâm của hình vuông. Chứng minh $SO\perp(ABCD)$ và tính chiều cao $SO$ (làm tròn đến hàng phần mười của mét).

::hint
**Kiến thức:** tam giác cân có đường trung tuyến cũng là đường cao.

**Các bước gợi ý**
1. Chỉ ra $SO\perp AC$ và $SO\perp BD$.
2. Tính $OA$ rồi $SO$ trong tam giác $SOA$ vuông tại $O$.

::solution
Chứng minh $SO\perp(ABCD)$. Vì $ABCD$ là hình vuông tâm $O$ nên $O$ là trung điểm của $AC$ và của $BD$.

Tam giác $SAC$ có $SA=SC$ nên cân tại $S$, và $SO$ là trung tuyến nên cũng là đường cao: $SO\perp AC$. Tương tự, tam giác $SBD$ có $SB=SD$ nên cân tại $S$, và $SO$ là trung tuyến nên $SO\perp BD$. Hai đường thẳng $AC$, $BD$ cắt nhau tại $O$ và cùng nằm trong $(ABCD)$. Do đó $SO\perp(ABCD)$.

Tính $SO$. Hình vuông cạnh $6$ m có đường chéo $AC=6\sqrt2$ m, nên $OA=\dfrac{AC}{2}=3\sqrt2$ và $OA^2=18$. Vì $SO\perp(ABCD)$ và $OA\subset(ABCD)$ nên tam giác $SOA$ vuông tại $O$. Theo định lí Pythagore,
$$SO^2=SA^2-OA^2=25-18=7\Rightarrow SO=\sqrt7\approx2{,}6.$$

Vậy $SO\perp(ABCD)$ và chiều cao $SO$ khoảng $2{,}6$ m.

**Đáp số.** $SO\perp(ABCD)$; $SO\approx2{,}6$ m.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Giả sử một khung mái hình lăng trụ tam giác đều $ABC.A'B'C'$ có tất cả các cạnh bằng $3$ m (số liệu giả định). Tính góc giữa thanh $AB'$ và thanh $A'C'$ (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** $A'C'\parallel AC$; các mặt bên là hình vuông, nên $AB'=B'C=3\sqrt2$.

**Các bước gợi ý**
1. Dời $A'C'$ về $AC$ và xét tam giác $AB'C$.
2. Dùng định lí côsin.

::solution
Vì $A'C'\parallel AC$ (hai cạnh đối của hình chữ nhật $AA'C'C$) nên
$$\widehat{(AB', A'C')}=\widehat{(AB', AC)}=\widehat{B'AC}.$$

Lăng trụ tam giác đều có tất cả các cạnh bằng $3$ nên các mặt bên là hình vuông cạnh $3$. Mặt $ABB'A'$ là hình vuông cạnh $3$ nên $AB'=3\sqrt2$. Mặt $BCC'B'$ là hình vuông cạnh $3$ nên $B'C=3\sqrt2$. Ngoài ra $AC=3$.

Áp dụng định lí côsin trong tam giác $B'AC$, ta có
$$\cos\widehat{B'AC}=\frac{AB'^2+AC^2-B'C^2}{2\cdot AB'\cdot AC}=\frac{18+9-18}{2\cdot3\sqrt2\cdot3}=\frac{\sqrt2}{4}\approx0{,}3536.$$

Suy ra $\widehat{B'AC}\approx69{,}3^\circ$. Góc này nhọn nên đó là góc giữa $AB'$ và $A'C'$.

Vậy góc giữa thanh $AB'$ và thanh $A'C'$ khoảng $69{,}3^\circ$.
:::

:::exercise Vận dụng cao
Lập phương $ABCD.A'B'C'D'$ cạnh 6. Tính góc giữa $AC'$ và đáy, $d(A,(BCC'B'))$, $V_{A.BCC'}$.
::hint
Chiếu $AC'$ thành $AC$; $AB$ vuông góc mặt bên.
::solution
Hình chiếu của $AC'$ lên đáy là $AC$ có độ dài $6\sqrt2$. Vì $AB$ vuông góc với cả $BC$ và $BB'$, nó là chiều cao ứng với đáy $BCC'$.

$\tan\alpha=CC'/AC=1/\sqrt2$, nên $\alpha\approx35,3^\circ$. $d=AB=6$. Diện tích $BCC'=18$, nên $V=\frac13\cdot18\cdot6=36$. Kiểm tra chiều cao là $AB$.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Hai đường thẳng vuông góc](lesson:perpendicular-lines-space)
- [Đường thẳng vuông góc với mặt phẳng](lesson:line-perpendicular-plane)
- [Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng](lesson:orthogonal-projection-angle)
- [Hai mặt phẳng vuông góc](lesson:perpendicular-planes)
- [Khoảng cách trong không gian](lesson:distances-space)
- [Thể tích](lesson:volumes)

Lúc tự giải được các ví dụ mà không cần nhìn lời giải, bạn hãy thử [bài kiểm tra ôn chương](review:perpendicular-space). Còn nếu thấy chưa chắc, một mức luyện tập vừa sức bên dưới sẽ giúp bạn vững dần.
