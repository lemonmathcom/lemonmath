---
title: Phép biến hình trên mặt phẳng toạ độ (mở rộng)
description: Vẽ đa giác từ toạ độ các đỉnh, dùng quy tắc toạ độ cho phép tịnh tiến, phép đối xứng qua hai trục, phép quay quanh gốc toạ độ và phép vị tự.
minutes: 35
---

:::goals
- Vẽ đa giác khi biết toạ độ các đỉnh và tính độ dài các cạnh nằm ngang, thẳng đứng.
- Tìm ảnh của một điểm hay một hình qua phép tịnh tiến, phép đối xứng qua một trục toạ độ, phép quay $90^\circ$ hoặc $180^\circ$ quanh gốc toạ độ và phép vị tự tâm $O$.
- Giải thích vì sao phép tịnh tiến, phép đối xứng trục và phép quay giữ nguyên độ dài và số đo góc, còn phép vị tự nhân độ dài lên theo tỉ số của nó.
- Nhận ra phép biến hình biến hình này thành hình kia bằng cách so sánh toạ độ.
:::

Trong nhiều trò chơi điện tử đơn giản, một con tàu nhỏ được vẽ trên lưới ô vuông. Mỗi lần bạn bấm phím mũi tên, chương trình không hề vẽ lại con tàu bằng tay. Nó chỉ cộng một số cố định vào mọi toạ độ, và cả con tàu nhảy sang chỗ mới mà vẫn nguyên vẹn. Xoay, lật hay phóng to con tàu cũng làm theo cách tương tự, mỗi việc ứng với một quy tắc nhỏ. Vậy làm sao chỉ vài phép cộng và đổi dấu lại có thể dời cả một hình đi mà không làm nó méo mó?

Bài này đi thêm một bước so với chương trình Toán 8 của Việt Nam. Mô tả phép biến hình bằng toạ độ được học ở lớp 8 tại Hoa Kỳ và ở nhiều nước khác. Nó cũng nối rất tự nhiên phần tính đối xứng bạn gặp ở lớp 6 với mặt phẳng toạ độ mà bạn vẫn dùng để vẽ đồ thị.

## Cùng khám phá

Con tàu trong trò chơi là tam giác có các đỉnh $A(1; 1)$, $B(4; 1)$ và $C(1; 3)$. Người chơi bấm "sang phải" $5$ lần và "lên trên" $2$ lần, nên mỗi đỉnh dời sang phải $5$ đơn vị và lên trên $2$ đơn vị.

$$A(1; 1)\mapsto A'(6; 3),\qquad B(4; 1)\mapsto B'(9; 3),\qquad C(1; 3)\mapsto C'(6; 5).$$

:::diagram Con tàu trước và sau khi di chuyển
alt: Trên lưới ô vuông có hai trục toạ độ, tam giác ABC với các đỉnh (1; 1), (4; 1), (1; 3) và tam giác A'B'C' với các đỉnh (6; 3), (9; 3), (6; 5); một mũi tên đi từ A đến A' cho thấy bước dời 5 sang phải và 2 lên trên
point O 0,0 below-left
point A 1,1 below-left
point B 4,1 below-right
point C 1,3 above-left
point A' 6,3 below-left
point B' 9,3 below-right
point C' 6,5 above-left
axes
grid
polygon A B C
polygon A' B' C'
arrow A A'
:::

Nếu để ý kĩ, bạn sẽ thấy $AB$ và $A'B'$ cùng dài $3$ đơn vị, còn $AC$ và $A'C'$ cùng dài $2$ đơn vị. Con tàu đã di chuyển, nhưng không hề bị kéo giãn hay xoay đi. Mọi điểm đều đi đúng một quãng đường như nhau, và chính điều đó giữ cho hình dạng được nguyên vẹn.

## Đa giác trên mặt phẳng toạ độ

Để vẽ một đa giác khi biết toạ độ, ta lần lượt biểu diễn các đỉnh theo thứ tự rồi nối mỗi đỉnh với đỉnh kế tiếp. Cuối cùng, ta nối đỉnh cuối với đỉnh đầu tiên.

Khi hai điểm có **cùng tung độ**, đoạn thẳng nối chúng nằm ngang, và độ dài của nó là khoảng cách giữa hai hoành độ. Khi hai điểm có **cùng hoành độ**, đoạn thẳng nằm thẳng đứng, và độ dài của nó là khoảng cách giữa hai tung độ. Vì độ dài không thể âm, ta lấy toạ độ lớn trừ toạ độ nhỏ:
$$\text{độ dài}=\text{toạ độ lớn hơn}-\text{toạ độ nhỏ hơn}.$$

:::example Sơ đồ một mảnh vườn trên lưới ô vuông
Trên một sơ đồ mà mỗi đơn vị ứng với $1$ m, một luống rau là tứ giác $A(-3; -1)$, $B(4; -1)$, $C(4; 3)$, $D(-3; 3)$. Hãy cho biết đó là hình gì, rồi tính độ dài các cạnh, chu vi và diện tích của luống rau.

**Lời giải.** Hai điểm $A$ và $B$ có cùng tung độ $-1$, nên $AB$ nằm ngang và
$$AB=4-(-3)=7\ \text{(m)}.$$

Hai điểm $B$ và $C$ có cùng hoành độ $4$, nên $BC$ thẳng đứng và
$$BC=3-(-1)=4\ \text{(m)}.$$

Tương tự, $DC=7$ m và $AD=4$ m. Các cạnh nằm ngang vuông góc với các cạnh thẳng đứng, nên $ABCD$ là hình chữ nhật.

Chu vi của luống rau là $2\cdot(7+4)=22$ (m) và diện tích là $7\cdot4=28$ (m²).

Vậy luống rau là hình chữ nhật kích thước $7$ m và $4$ m, có chu vi $22$ m và diện tích $28$ m².
:::

:::diagram Luống rau ABCD
alt: Trên lưới ô vuông có hai trục toạ độ, hình chữ nhật ABCD với A(-3; -1), B(4; -1), C(4; 3), D(-3; 3), cắt qua trục tung
point O 0,0 below-left
point A -3,-1 below-left
point B 4,-1 below-right
point C 4,3 above-right
point D -3,3 above-left
axes
grid
polygon A B C D
:::

## Dời hình bằng quy tắc toạ độ

### Phép tịnh tiến

Một **phép biến hình** đặt mỗi điểm của mặt phẳng tương ứng với một điểm mới, gọi là **ảnh** của nó. Ta kí hiệu ảnh của điểm $A$ là $A'$ (đọc là "$A$ phẩy").

:::definition Phép tịnh tiến
**Phép tịnh tiến** theo $a$ đơn vị theo phương ngang và $b$ đơn vị theo phương thẳng đứng dời mọi điểm đi cùng một lượng:
$$(x; y)\mapsto(x+a; y+b).$$
Khi $a$ dương thì điểm dời sang phải, $a$ âm thì dời sang trái; khi $b$ dương thì điểm dời lên trên, $b$ âm thì dời xuống dưới.
:::

:::example Tịnh tiến một tam giác
Tìm ảnh của tam giác $P(-2; 1)$, $Q(1; 1)$, $R(-2; 4)$ qua phép tịnh tiến sang phải $4$ đơn vị và xuống dưới $3$ đơn vị. So sánh độ dài $PQ$ và $P'Q'$.

**Lời giải.** Dời sang phải $4$ và xuống dưới $3$ nghĩa là $a=4$ và $b=-3$, nên ta dùng quy tắc $(x; y)\mapsto(x+4; y-3)$:
$$P'(2; -2),\qquad Q'(5; -2),\qquad R'(2; 1).$$

Ta có $P$ và $Q$ cùng tung độ, nên $PQ=1-(-2)=3$. Tương tự, $P'Q'=5-2=3$.

Vậy ảnh của tam giác là $P'(2; -2)$, $Q'(5; -2)$, $R'(2; 1)$, và $P'Q'=PQ=3$.
:::

### Phép đối xứng qua các trục toạ độ

Khi gấp tờ giấy kẻ ô theo trục hoành, mỗi điểm sẽ chồng lên một điểm "bạn đôi" nằm ở phía bên kia, cách trục một khoảng bằng nó. Điểm ấy giữ nguyên hoành độ, còn tung độ đổi dấu. Gấp theo trục tung thì ngược lại.

:::definition Phép đối xứng qua các trục toạ độ
- **Phép đối xứng trục $Ox$**: $(x; y)\mapsto(x; -y)$.
- **Phép đối xứng trục $Oy$**: $(x; y)\mapsto(-x; y)$.
:::

:::example Hai ảnh đối xứng của một tam giác
Lấy đối xứng tam giác $A(1; 2)$, $B(4; 2)$, $C(4; 5)$ qua trục $Ox$ ta được tam giác $A'B'C'$, qua trục $Oy$ ta được tam giác $A''B''C''$. Tìm toạ độ các đỉnh của hai ảnh.

**Lời giải.** Qua trục $Ox$, ta giữ nguyên $x$ và đổi dấu $y$:
$$A'(1; -2),\qquad B'(4; -2),\qquad C'(4; -5).$$

Qua trục $Oy$, ta đổi dấu $x$ và giữ nguyên $y$:
$$A''(-1; 2),\qquad B''(-4; 2),\qquad C''(-4; 5).$$

Vậy ảnh qua trục $Ox$ là $A'(1; -2)$, $B'(4; -2)$, $C'(4; -5)$, còn ảnh qua trục $Oy$ là $A''(-1; 2)$, $B''(-4; 2)$, $C''(-4; 5)$.
:::

:::diagram Một tam giác và hai ảnh đối xứng qua hai trục
alt: Trên lưới ô vuông có hai trục toạ độ, tam giác ABC ở góc phần tư thứ nhất, ảnh đối xứng A'B'C' của nó nằm dưới trục hoành và ảnh đối xứng A''B''C'' nằm bên trái trục tung
point O 0,0 below-left
point A 1,2 below-left
point B 4,2 below-right
point C 4,5 above-right
point A' 1,-2 above-left
point B' 4,-2 above-right
point C' 4,-5 below-right
point A'' -1,2 below-right
point B'' -4,2 below-left
point C'' -4,5 above-left
axes
grid
polygon A B C
polygon A' B' C'
polygon A'' B'' C''
:::

### Phép quay quanh gốc toạ độ

**Phép quay** xoay mọi điểm quanh một điểm cố định, gọi là **tâm quay**, đi cùng một góc. Ở bài này tâm quay là gốc toạ độ $O$, và nếu đề không nói gì thêm thì ta quay **ngược chiều kim đồng hồ**.

**Vì sao quy tắc quay $90^\circ$ lại có dạng như vậy?** Xét điểm $P(3; 1)$ và đường đi từ $O$ đến $P$: sang phải $3$ đơn vị tới $H(3; 0)$, rồi lên trên $1$ đơn vị. Bây giờ ta xoay cả đường đi ấy $90^\circ$ ngược chiều kim đồng hồ. Hướng "sang phải" trở thành "lên trên", còn "lên trên" trở thành "sang trái". Do đó đường đi mới lên trên $3$ đơn vị tới $H'(0; 3)$, rồi sang trái $1$ đơn vị, dừng ở $P'(-1; 3)$. Tổng quát, $x$ bước sang phải biến thành $x$ bước lên trên, còn $y$ bước lên trên biến thành $y$ bước sang trái.

:::diagram Xoay đường đi từ O đến P(3; 1) một góc 90°
alt: Trên lưới ô vuông có hai trục toạ độ, đường đi O đến H(3; 0) đến P(3; 1) và bản sao đã xoay O đến H'(0; 3) đến P'(-1; 3); hai đoạn OP và OP' dài bằng nhau và vuông góc với nhau
point O 0,0 below-left
point H 3,0 below
point P 3,1 right
point H' 0,3 right
point P' -1,3 above-left
axes
grid
segment O H
segment H P
segment O H' dashed
segment H' P' dashed
arrow O P
arrow O P'
right P O P'
:::

:::definition Phép quay quanh gốc toạ độ
- **Phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ**: $(x; y)\mapsto(-y; x)$.
- **Phép quay tâm $O$ góc $180^\circ$** (quay theo chiều nào cũng cho cùng kết quả): $(x; y)\mapsto(-x; -y)$.
:::

:::example Quay một tam giác
Tìm ảnh của tam giác $A(2; 1)$, $B(5; 1)$, $C(5; 3)$ qua phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ, và qua phép quay tâm $O$ góc $180^\circ$.

**Lời giải.** Với phép quay $90^\circ$ ngược chiều kim đồng hồ, hoành độ mới là tung độ cũ đổi dấu, còn tung độ mới là hoành độ cũ:
$$A'(-1; 2),\qquad B'(-1; 5),\qquad C'(-3; 5).$$

Với phép quay $180^\circ$, cả hai toạ độ đều đổi dấu:
$$A''(-2; -1),\qquad B''(-5; -1),\qquad C''(-5; -3).$$

**Kiểm tra.** Cạnh $AB$ nằm ngang, dài $5-2=3$; ảnh $A'B'$ của nó thẳng đứng, dài $5-2=3$. Cạnh ấy đã xoay đi một góc vuông nhưng vẫn giữ nguyên độ dài, đúng như một phép quay phải làm.

Vậy ảnh qua phép quay $90^\circ$ là $A'(-1; 2)$, $B'(-1; 5)$, $C'(-3; 5)$, còn ảnh qua phép quay $180^\circ$ là $A''(-2; -1)$, $B''(-5; -1)$, $C''(-5; -3)$.
:::

## Điều gì được giữ nguyên, và phép vị tự

Phép tịnh tiến, phép đối xứng trục và phép quay dời một hình đi mà không kéo giãn nó: mọi độ dài và mọi số đo góc đều giữ nguyên. Một phép biến hình như vậy được gọi là **phép dời hình**, và ảnh luôn **bằng** hình ban đầu, chẳng hạn $\triangle A'B'C'=\triangle ABC$.

**Phép vị tự** thì khác: nó phóng to hoặc thu nhỏ một hình.

:::definition Phép vị tự tâm O
**Phép vị tự** tâm $O$, **tỉ số** $k>0$ nhân cả hai toạ độ với $k$:
$$(x; y)\mapsto(kx; ky).$$
Mọi độ dài được nhân với $k$, mọi góc giữ nguyên, còn diện tích được nhân với $k^2$. Khi $k>1$ hình được phóng to; khi $0<k<1$ hình được thu nhỏ.
:::

:::example Phóng to con tàu
Người thiết kế trò chơi muốn con tàu $A(1; 1)$, $B(4; 1)$, $C(1; 3)$ to gấp đôi, nên dùng phép vị tự tâm $O$ tỉ số $2$. Tìm ảnh của con tàu, rồi so sánh độ dài các cạnh, góc tại $A$ và diện tích.

**Lời giải.** Ta nhân mọi toạ độ với $2$:
$$A'(2; 2),\qquad B'(8; 2),\qquad C'(2; 6).$$

Cạnh $AB$ nằm ngang, dài $4-1=3$, còn $A'B'=8-2=6$. Cạnh $AC$ thẳng đứng, dài $3-1=2$, còn $A'C'=6-2=4$. Cả hai độ dài đều được nhân với $2$.

Các cạnh $AB$ và $AC$ lần lượt nằm ngang và thẳng đứng, $A'B'$ và $A'C'$ cũng vậy. Do đó góc tại $A$ và góc tại $A'$ đều là góc vuông.

Diện tích tam giác $ABC$ là $\dfrac12\cdot3\cdot2=3$, còn diện tích tam giác $A'B'C'$ là $\dfrac12\cdot6\cdot4=12$, gấp $2^2=4$ lần.

Vậy ảnh là $A'(2; 2)$, $B'(8; 2)$, $C'(2; 6)$; các cạnh dài gấp đôi, góc vuông được giữ nguyên, còn diện tích gấp $4$ lần.
:::

:::diagram Con tàu và ảnh của nó qua phép vị tự tỉ số 2
alt: Trên lưới ô vuông có hai trục toạ độ, tam giác nhỏ ABC với các đỉnh (1; 1), (4; 1), (1; 3) và tam giác lớn A'B'C' với các đỉnh (2; 2), (8; 2), (2; 6); các đường nét đứt xuất phát từ gốc toạ độ đi qua A và A', B và B', C và C'
point O 0,0 below-left
point A 1,1 below-right
point B 4,1 below
point C 1,3 left
point A' 2,2 below-right
point B' 8,2 below-right
point C' 2,6 above-left
axes
grid
polygon A B C
polygon A' B' C'
segment O B' dashed
segment O C' dashed
segment O A' dashed
:::

Ví dụ cuối cùng đi theo chiều ngược lại: ta được cho một hình và ảnh của nó, và phải tìm ra phép biến hình.

:::example Đó là phép biến hình nào?
Tam giác $A(2; 1)$, $B(5; 1)$, $C(2; 4)$ biến thành tam giác $A'(-2; -1)$, $B'(-5; -1)$, $C'(-2; -4)$. Phép biến hình nào trong bài này làm được điều đó?

**Lời giải.**

*Hiểu đề.* Ta biết ba điểm và ảnh của chúng, cần tìm một quy tắc đúng cho cả ba.

*Tìm cách giải.* So sánh từng toạ độ của ảnh với điểm ban đầu, rồi thử các quy tắc đã biết.

*Giải.* Ở mọi cặp điểm, cả hai toạ độ đều đổi dấu: $(2; 1)\mapsto(-2; -1)$, $(5; 1)\mapsto(-5; -1)$, $(2; 4)\mapsto(-2; -4)$. Đó là quy tắc $(x; y)\mapsto(-x; -y)$. Phép đối xứng trục $Ox$ sẽ biến $A$ thành $(2; -1)$, còn phép quay $90^\circ$ biến $A$ thành $(-1; 2)$, nên cả hai đều không phù hợp.

*Nhìn lại.* Lấy đối xứng qua trục $Ox$ rồi qua trục $Oy$ ta được $(x; y)\mapsto(x; -y)\mapsto(-x; -y)$, cùng một kết quả. Như vậy phép quay $180^\circ$ cũng có thể ghép từ hai phép đối xứng trục. Bạn thử nghĩ xem còn cặp phép biến hình nào khác cho cùng quy tắc này không?

Vậy đó là phép quay tâm $O$ góc $180^\circ$.
:::

:::warning Những sai lầm thường gặp
- **Đổi dấu nhầm toạ độ khi lấy đối xứng.** **Dòng sai** đối xứng $(3; -2)$ qua trục $Ox$ được $(-3; -2)$. **Vì sao?** Gấp theo trục hoành chỉ đưa điểm lên hoặc xuống, nên chỉ $y$ thay đổi. **Sửa lại** $(3; 2)$.
- **Quay nhầm chiều.** **Dòng sai** quay $(3; 1)$ một góc $90^\circ$ ngược chiều kim đồng hồ được $(1; -3)$. **Vì sao?** Quy tắc $(x; y)\mapsto(y; -x)$ là quay cùng chiều kim đồng hồ. **Sửa lại** $(-1; 3)$; một hình phác nhanh cho thấy điểm ở góc phần tư thứ nhất phải sang góc phần tư thứ hai.
- **Cộng thay vì nhân trong phép vị tự.** **Dòng sai** phép vị tự tỉ số $3$ biến $(2; 1)$ thành $(5; 4)$. **Vì sao?** Đó là phép tịnh tiến theo $(3; 3)$. **Sửa lại** $(6; 3)$.
- **Coi "sang trái" là dương.** **Dòng sai** "sang trái $4$ đơn vị" viết thành $(x+4; y)$. **Sửa lại** $(x-4; y)$.
:::

**Kết nối.** Phép đối xứng trục và phép quay $180^\circ$ chính là những phép dời hình đứng sau trục đối xứng và tâm đối xứng ở bài [hình có trục đối xứng, hình có tâm đối xứng](lesson:line-symmetry). Phép dời hình tạo ra các hình bằng nhau như ở bài [tam giác bằng nhau](lesson:congruent-triangles-sss), còn phép vị tự tạo ra các [hình đồng dạng](lesson:similar-shapes) mà bạn sẽ học ở cuối năm nay.

## Thuật ngữ

:::terms
- phép biến hình | transformation
- ảnh | image
- phép tịnh tiến | translation
- phép đối xứng trục | reflection
- phép quay | rotation
- tâm quay | centre of rotation
- ngược chiều kim đồng hồ | anticlockwise
- phép vị tự | dilation (enlargement)
- tỉ số vị tự | scale factor
- phép dời hình | isometry
- hình bằng nhau | congruent figures
:::

## Tóm tắt

- Cạnh nằm ngang: trừ hai hoành độ; cạnh thẳng đứng: trừ hai tung độ (lớn trừ nhỏ).
- Phép tịnh tiến: $(x; y)\mapsto(x+a; y+b)$.
- Đối xứng qua trục $Ox$: $(x; y)\mapsto(x; -y)$; qua trục $Oy$: $(x; y)\mapsto(-x; y)$.
- Phép quay tâm $O$: góc $90^\circ$ ngược chiều kim đồng hồ $(x; y)\mapsto(-y; x)$; góc $180^\circ$ $(x; y)\mapsto(-x; -y)$.
- Phép vị tự tâm $O$ tỉ số $k$: $(x; y)\mapsto(kx; ky)$; độ dài nhân $k$, diện tích nhân $k^2$.
- Phép tịnh tiến, đối xứng trục và phép quay giữ nguyên độ dài và góc; phép vị tự chỉ giữ nguyên góc.

Bạn thử nghĩ lại về con tàu nhỏ ở đầu bài. Dời, lật, xoay hay phóng to nó, rốt cuộc đều chỉ là một quy tắc ngắn áp dụng cho mọi điểm. Mỗi khi thấy một quy tắc dễ nhầm, bạn cứ thử nó trên một điểm và phác nhanh một hình. Hình vẽ sẽ cho bạn biết mình đã đi đúng hướng hay chưa.

## Luyện tập

Bạn hãy thử làm mỗi bài trên giấy kẻ ô trước nhé; tự tay biểu diễn các điểm sẽ giúp bạn nhớ từng quy tắc lâu hơn nhiều.

:::exercise
Trên một sơ đồ mà mỗi đơn vị ứng với $1$ m, một sân chơi là tứ giác $E(-4; -2)$, $F(3; -2)$, $G(3; 4)$, $H(-4; 4)$. Tính độ dài các cạnh, rồi tính chu vi và diện tích của sân chơi.

::hint
**Kiến thức:** hai điểm cùng tung độ cho một cạnh nằm ngang, hai điểm cùng hoành độ cho một cạnh thẳng đứng.

**Gợi ý các bước:**
1. Tính $EF$ và $FG$.
2. Nhận ra hình dạng, rồi tính chu vi và diện tích.

::solution
Hai điểm $E$ và $F$ có cùng tung độ, nên
$$EF=3-(-4)=7\ \text{(m)}.$$

Hai điểm $F$ và $G$ có cùng hoành độ, nên
$$FG=4-(-2)=6\ \text{(m)}.$$

Tương tự, $HG=7$ m và $EH=6$ m. Các cạnh nằm ngang hoặc thẳng đứng, nên $EFGH$ là hình chữ nhật.

Chu vi của sân chơi là $2\cdot(7+6)=26$ (m) và diện tích là $7\cdot6=42$ (m²).

Vậy sân chơi là hình chữ nhật kích thước $7$ m và $6$ m, có chu vi $26$ m và diện tích $42$ m².

**Đáp số.** $7$ m và $6$ m; chu vi $26$ m; diện tích $42$ m².
:::

:::exercise
Tính độ dài mỗi đoạn thẳng sau:

a) $PQ$ với $P(-4; 3)$ và $Q(6; 3)$;

b) $RS$ với $R(2; -5)$ và $S(2; 7)$.

::hint
**Kiến thức:** độ dài $=$ toạ độ lớn hơn $-$ toạ độ nhỏ hơn, theo phương mà hai điểm khác nhau.

**Gợi ý các bước:**
1. Xác định đoạn thẳng nằm ngang hay thẳng đứng.
2. Trừ hai toạ độ khác nhau.

::solution
a) Hai điểm $P$ và $Q$ có cùng tung độ, nên $PQ$ nằm ngang và
$$PQ=6-(-4)=10.$$

b) Hai điểm $R$ và $S$ có cùng hoành độ, nên $RS$ thẳng đứng và
$$RS=7-(-5)=12.$$

Vậy $PQ=10$ và $RS=12$.

**Đáp số.** a) $10$; b) $12$.
:::

:::exercise
Tam giác $K(-3; 2)$, $L(0; 2)$, $M(-3; -1)$ được tịnh tiến sang phải $5$ đơn vị và xuống dưới $4$ đơn vị.

a) Tìm toạ độ của $K'$, $L'$, $M'$.

b) Phép tịnh tiến nào đưa tam giác $K'L'M'$ trở về tam giác $KLM$?

::hint
**Kiến thức:** quy tắc tịnh tiến $(x; y)\mapsto(x+a; y+b)$.

**Gợi ý các bước:**
1. Dùng $a=5$, $b=-4$.
2. Muốn quay về, hãy làm ngược lại từng bước dời.

::solution
a) Ta dùng quy tắc $(x; y)\mapsto(x+5; y-4)$:
$$K'(2; -2),\qquad L'(5; -2),\qquad M'(2; -5).$$

b) Để quay về, mỗi điểm phải dời sang trái $5$ đơn vị và lên trên $4$ đơn vị, tức là quy tắc $(x; y)\mapsto(x-5; y+4)$.

Vậy ảnh là $K'(2; -2)$, $L'(5; -2)$, $M'(2; -5)$, và phép tịnh tiến sang trái $5$, lên trên $4$ đưa nó trở về.

**Đáp số.** a) $K'(2; -2)$, $L'(5; -2)$, $M'(2; -5)$; b) sang trái $5$ đơn vị, lên trên $4$ đơn vị.
:::

:::exercise
Lấy đối xứng tam giác $D(2; -3)$, $E(6; -3)$, $F(2; 1)$ qua trục $Ox$, và riêng rẽ qua trục $Oy$. Tìm hai ảnh và kiểm tra rằng độ dài $DE$ được giữ nguyên.

::hint
**Kiến thức:** trục $Ox$: $(x; y)\mapsto(x; -y)$; trục $Oy$: $(x; y)\mapsto(-x; y)$.

**Gợi ý các bước:**
1. Áp dụng từng quy tắc cho ba đỉnh.
2. So sánh $DE$ với độ dài các ảnh của nó.

::solution
Lấy đối xứng qua trục $Ox$, ta giữ nguyên $x$ và đổi dấu $y$:
$$D'(2; 3),\qquad E'(6; 3),\qquad F'(2; -1).$$

Lấy đối xứng qua trục $Oy$, ta đổi dấu $x$ và giữ nguyên $y$:
$$D''(-2; -3),\qquad E''(-6; -3),\qquad F''(-2; 1).$$

Ta có $DE=6-2=4$, $D'E'=6-2=4$ và $D''E''=-2-(-6)=4$.

Vậy hai ảnh là $D'(2; 3)$, $E'(6; 3)$, $F'(2; -1)$ và $D''(-2; -3)$, $E''(-6; -3)$, $F''(-2; 1)$, độ dài $4$ được giữ nguyên.

**Đáp số.** $D'(2; 3)$, $E'(6; 3)$, $F'(2; -1)$; $D''(-2; -3)$, $E''(-6; -3)$, $F''(-2; 1)$.
:::

:::exercise
Tìm ảnh của $U(4; 2)$ và $V(-1; 5)$ qua phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ, và qua phép quay tâm $O$ góc $180^\circ$.

::hint
**Kiến thức:** quay $90^\circ$ ngược chiều kim đồng hồ: $(x; y)\mapsto(-y; x)$; quay $180^\circ$: $(x; y)\mapsto(-x; -y)$.

**Gợi ý các bước:**
1. Đổi chỗ hai toạ độ rồi đổi dấu toạ độ đứng đầu mới.
2. Với góc $180^\circ$, đổi dấu cả hai toạ độ.

::solution
Với phép quay $90^\circ$ ngược chiều kim đồng hồ, $(x; y)\mapsto(-y; x)$:
$$U(4; 2)\mapsto U'(-2; 4),\qquad V(-1; 5)\mapsto V'(-5; -1).$$

Với phép quay $180^\circ$, $(x; y)\mapsto(-x; -y)$:
$$U(4; 2)\mapsto U''(-4; -2),\qquad V(-1; 5)\mapsto V''(1; -5).$$

**Kiểm tra.** $U$ ở góc phần tư thứ nhất và $U'$ ở góc phần tư thứ hai, đúng như một phần tư vòng quay ngược chiều kim đồng hồ.

Vậy ảnh qua phép quay $90^\circ$ là $U'(-2; 4)$, $V'(-5; -1)$, còn ảnh qua phép quay $180^\circ$ là $U''(-4; -2)$, $V''(1; -5)$.

**Đáp số.** $U'(-2; 4)$, $V'(-5; -1)$; $U''(-4; -2)$, $V''(1; -5)$.
:::

:::exercise
Tam giác $A(2; 0)$, $B(4; 0)$, $C(2; 6)$ được biến đổi qua phép vị tự tâm $O$ tỉ số $\dfrac12$, và riêng rẽ qua phép vị tự tâm $O$ tỉ số $3$. Tìm hai ảnh và so sánh diện tích của chúng với diện tích tam giác $ABC$.

::hint
**Kiến thức:** quy tắc vị tự $(x; y)\mapsto(kx; ky)$; diện tích được nhân với $k^2$.

**Gợi ý các bước:**
1. Nhân mỗi toạ độ với $k$.
2. Dùng góc vuông tại $A$ để tính từng diện tích.

::solution
Với $k=\dfrac12$, ta được $A'(1; 0)$, $B'(2; 0)$, $C'(1; 3)$. Với $k=3$, ta được $A''(6; 0)$, $B''(12; 0)$, $C''(6; 18)$.

Tam giác $ABC$ có cạnh nằm ngang $AB=2$ và cạnh thẳng đứng $AC=6$, nên diện tích của nó là $\dfrac12\cdot2\cdot6=6$.

Với tam giác $A'B'C'$: $A'B'=1$, $A'C'=3$, nên diện tích là $\dfrac12\cdot1\cdot3=1{,}5$, bằng $\left(\dfrac12\right)^2=\dfrac14$ của $6$.

Với tam giác $A''B''C''$: $A''B''=6$, $A''C''=18$, nên diện tích là $\dfrac12\cdot6\cdot18=54$, gấp $3^2=9$ lần $6$.

Vậy hai diện tích là $1{,}5$ và $54$, tức là bằng $\dfrac14$ và gấp $9$ lần diện tích ban đầu $6$.

**Đáp số.** $A'(1; 0)$, $B'(2; 0)$, $C'(1; 3)$, diện tích $1{,}5$; $A''(6; 0)$, $B''(12; 0)$, $C''(6; 18)$, diện tích $54$.
:::

:::exercise
Hãy gọi tên phép biến hình trong mỗi trường hợp.

a) $(1; 4)\mapsto(-4; 1)$ và $(3; 2)\mapsto(-2; 3)$.

b) $(2; 5)\mapsto(2; -5)$ và $(-3; 4)\mapsto(-3; -4)$.

::hint
**Kiến thức:** các quy tắc toạ độ trong bài.

**Gợi ý các bước:**
1. Quan sát mỗi toạ độ thay đổi thế nào.
2. Đối chiếu với các quy tắc đã học.

::solution
a) Ở cả hai cặp, hai toạ độ đổi chỗ cho nhau và toạ độ đứng đầu mới mang dấu ngược lại: $(x; y)\mapsto(-y; x)$. Đó là phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ.

b) Ở cả hai cặp, $x$ giữ nguyên còn $y$ đổi dấu: $(x; y)\mapsto(x; -y)$. Đó là phép đối xứng trục $Ox$.

Vậy a) là phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ, b) là phép đối xứng trục $Ox$.

**Đáp số.** a) phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ; b) phép đối xứng trục $Ox$.
:::

:::exercise
Một robot giao hàng trong nhà kho di chuyển trên lưới mà mỗi đơn vị ứng với $1$ m. Robot xuất phát tại $(-3; 2)$, đi sang phải $4$ m và lên trên $1$ m, rồi đi sang phải $2$ m và xuống dưới $5$ m. Robot dừng ở đâu? Phép tịnh tiến nào đưa robot đến đó chỉ trong một lần?

::hint
**Kiến thức:** mỗi lần di chuyển là một phép tịnh tiến; hai phép tịnh tiến liên tiếp cộng dồn các bước dời.

**Gợi ý các bước:**
1. Áp dụng lần di chuyển thứ nhất, rồi lần thứ hai.
2. Cộng các bước theo phương ngang và theo phương thẳng đứng.

::solution
Sau lần di chuyển thứ nhất, $(x; y)\mapsto(x+4; y+1)$, robot ở $(-3+4; 2+1)=(1; 3)$.

Sau lần di chuyển thứ hai, $(x; y)\mapsto(x+2; y-5)$, robot ở $(1+2; 3-5)=(3; -2)$.

Tổng cộng robot đi sang phải $4+2=6$ m, và theo phương thẳng đứng $1-5=-4$, tức là xuống dưới $4$ m. Kiểm tra: $(-3+6; 2-4)=(3; -2)$.

Vậy robot dừng ở $(3; -2)$, và phép tịnh tiến cần tìm là sang phải $6$ m, xuống dưới $4$ m.

**Đáp số.** $(3; -2)$; sang phải $6$ m, xuống dưới $4$ m.
:::

:::exercise Thử thách
a) Chứng minh rằng lấy đối xứng một điểm qua trục $Ox$ rồi lấy đối xứng ảnh vừa nhận được qua trục $Oy$ cho cùng kết quả với phép quay tâm $O$ góc $180^\circ$.

b) Chứng minh rằng thực hiện liên tiếp hai phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ cũng cho phép quay $180^\circ$.

c) Kiểm tra cả hai điều trên với điểm $(2; 5)$.

::hint
**Kiến thức:** áp dụng lần lượt các quy tắc cho một điểm tổng quát $(x; y)$.

**Gợi ý các bước:**
1. Viết ảnh sau phép biến hình thứ nhất.
2. Áp dụng quy tắc thứ hai cho ảnh đó.

::solution
a) Lấy đối xứng $(x; y)$ qua trục $Ox$ ta được $(x; -y)$. Lấy đối xứng $(x; -y)$ qua trục $Oy$ ta được $(-x; -y)$. Đây đúng là quy tắc của phép quay $180^\circ$.

b) Phép quay $90^\circ$ ngược chiều kim đồng hồ biến $(x; y)$ thành $(-y; x)$. Áp dụng quy tắc ấy cho $(-y; x)$, hoành độ mới là $-x$ và tung độ mới là $-y$, nên ta được $(-x; -y)$. Đây lại là phép quay $180^\circ$.

c) Với điểm $(2; 5)$: hai phép đối xứng cho $(2; -5)$ rồi $(-2; -5)$; hai phép quay một phần tư vòng cho $(-5; 2)$ rồi $(-2; -5)$; còn quy tắc quay $180^\circ$ cho ngay $(-2; -5)$.

Vậy cả hai cách ghép đều trùng với phép quay tâm $O$ góc $180^\circ$.

**Đáp số.** Cả hai đều cho $(x; y)\mapsto(-x; -y)$; với $(2; 5)$ kết quả là $(-2; -5)$.
:::

:::exercise
(Ôn lại bài [hệ số góc của đường thẳng](lesson:gradient-of-a-line).) Đường thẳng $y=2x+1$ đi qua $(0; 1)$ và $(1; 3)$. Tịnh tiến đường thẳng này lên trên $3$ đơn vị. Tìm ảnh của hai điểm đó, phương trình của đường thẳng mới, và so sánh hai hệ số góc.

::hint
**Kiến thức:** phép tịnh tiến $(x; y)\mapsto(x; y+3)$; hệ số góc của đường thẳng qua hai điểm là $\dfrac{y_2-y_1}{x_2-x_1}$.

**Gợi ý các bước:**
1. Tịnh tiến cả hai điểm.
2. Tìm hệ số góc và tung độ gốc của đường thẳng đi qua hai ảnh.

::solution
Dùng quy tắc $(x; y)\mapsto(x; y+3)$, hai ảnh là $(0; 4)$ và $(1; 6)$.

Hệ số góc của đường thẳng mới là
$$\frac{6-4}{1-0}=2,$$
và đường thẳng đi qua $(0; 4)$ nên tung độ gốc là $4$. Đường thẳng mới là $y=2x+4$.

Hai đường thẳng có cùng hệ số góc $2$: phép tịnh tiến biến một đường thẳng thành một đường thẳng song song với nó.

Vậy ảnh của đường thẳng là $y=2x+4$, với cùng hệ số góc $2$.

**Đáp số.** $(0; 4)$ và $(1; 6)$; $y=2x+4$; hệ số góc vẫn là $2$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Ảnh của điểm $(3; -2)$ qua phép đối xứng trục $Oy$ là
A. $(3; 2)$.
B. $(-3; 2)$.
C. $(-3; -2)$.
D. $(-2; 3)$.
::key C
Qua trục $Oy$ chỉ có $x$ đổi dấu. A là đối xứng qua trục $Ox$, B đổi dấu cả hai (phép quay $180^\circ$), D đổi chỗ hai toạ độ.

::mc TH
Ảnh của $(2; 5)$ qua phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ là
A. $(-5; 2)$.
B. $(5; -2)$.
C. $(-2; -5)$.
D. $(-2; 5)$.
::key A
$(x; y)\mapsto(-y; x)$ cho $(-5; 2)$. B là quy tắc quay cùng chiều kim đồng hồ, C là phép quay $180^\circ$, D là đối xứng qua trục $Oy$.

::mc TH
Một phép tịnh tiến biến $(1; 4)$ thành $(-2; 6)$. Phép tịnh tiến này dời mọi điểm
A. sang phải $3$ và xuống dưới $2$.
B. sang trái $1$ và lên trên $10$.
C. sang trái $2$ và lên trên $6$.
D. sang trái $3$ và lên trên $2$.
::key D
$-2-1=-3$ và $6-4=2$: sang trái $3$, lên trên $2$. A trừ ngược chiều, B cộng hai toạ độ, C lấy ảnh làm bước dời.

::mc VD
Phép biến hình nào có thể làm thay đổi độ dài của một đoạn thẳng?
A. Phép tịnh tiến sang phải $2$, xuống dưới $1$.
B. Phép vị tự tâm $O$ tỉ số $2$.
C. Phép đối xứng trục $Oy$.
D. Phép quay tâm $O$ góc $90^\circ$.
::key B
Phép vị tự nhân độ dài với tỉ số của nó. Phép tịnh tiến, phép đối xứng trục và phép quay là phép dời hình nên giữ nguyên mọi độ dài.

::tf NB TH TH VD
Cho tam giác $A(1; 1)$, $B(4; 1)$, $C(1; 5)$. Xét tính đúng sai của các mệnh đề sau:
a) Cạnh $AB$ có độ dài bằng $3$.
b) Ảnh của $C$ qua phép đối xứng trục $Ox$ là $(-1; 5)$.
c) Qua phép vị tự tâm $O$ tỉ số $2$, ảnh của đoạn $AB$ có độ dài bằng $6$.
d) Qua phép quay tâm $O$ góc $180^\circ$, ảnh của $B$ là $(-4; -1)$.
::key Đ S Đ Đ
a) Đúng: $4-1=3$. b) Sai: ảnh là $(1; -5)$ vì chỉ $y$ đổi dấu. c) Đúng: $2\cdot3=6$. d) Đúng: cả hai toạ độ đổi dấu.

::sa VD
Tính chu vi của hình chữ nhật có các đỉnh $(-2; 1)$, $(5; 1)$, $(5; 4)$, $(-2; 4)$.
::key 20
Các cạnh dài $5-(-2)=7$ và $4-1=3$, nên chu vi là $2\cdot(7+3)=20$.

::sa VD
Một tấm ảnh kỉ niệm kích thước $6$ cm và $4$ cm được phóng to để dán lên bảng tin của lớp bằng phép vị tự tỉ số $2{,}5$. Diện tích tấm ảnh sau khi phóng to là bao nhiêu xentimét vuông?
::key 150
Các cạnh trở thành $15$ cm và $10$ cm, nên diện tích là $150$ cm², gấp $2{,}5^2=6{,}25$ lần diện tích ban đầu $24$ cm².
:::
