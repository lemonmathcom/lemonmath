---
title: Hình học và đo lường
description: "GCSE Maths mức Higher: góc trong đa giác, Pythagore và lượng giác, định lí sin, côsin, hình quạt, khối tròn xoay, đồng dạng, định lí đường tròn, véc-tơ."
minutes: 50
---

:::goals
- Tính góc trong đa giác; dùng định lí Pythagore, tỉ số lượng giác của góc nhọn và giá trị đúng của sin, cos, tan tại $0^\circ$, $30^\circ$, $45^\circ$, $60^\circ$, $90^\circ$.
- Dùng định lí sin, định lí côsin và công thức diện tích $\tfrac12ab\sin C$ cho tam giác không vuông.
- Tính độ dài cung, diện tích hình quạt, diện tích bề mặt và thể tích của lăng trụ, hình trụ, hình nón, hình cầu, hình chóp.
- Dùng tỉ số đồng dạng cho độ dài, diện tích và thể tích.
- Vận dụng các định lí về đường tròn có nêu lí do, mô tả đầy đủ phép biến hình, và dùng véc-tơ để chứng minh tính chất hình học.
:::

Hãy hình dung một chiếc bánh pizza còn nóng hổi, được cắt thành tám miếng bằng nhau. Phần viền bánh của một miếng dài bao nhiêu, và mặt bánh của miếng ấy rộng bao nhiêu? Chỉ cần hai dòng tính là trả lời được, miễn là bạn nhìn ra miếng bánh nhỏ kia chính là một hình quạt. Hình học GCSE phần lớn là như vậy: cái khó nằm ở chỗ nhận ra hình quen thuộc ẩn trong bài toán, còn sau đó công thức sẽ nhẹ nhàng làm nốt phần việc.

Hình học và đo lường có mặt trong cả ba bài thi GCSE, và ở mức Higher, đề không chỉ đòi bạn tính cho ra số. Bạn thường phải **nêu lí do** ("hai góc nội tiếp cùng chắn một cung thì bằng nhau") và viết những chứng minh ngắn. Vì vậy, với mỗi quy tắc trong bài này, ta sẽ cùng nhìn từ hai phía: dùng nó thế nào, và vì sao nó đúng. Khi đã hiểu được lí do từ bên trong, vào phòng thi bạn sẽ tự tin nêu đúng tên quy tắc mà không phải học vẹt.

## Góc, định lí Pythagore và lượng giác trong tam giác vuông

Tổng các góc trong của đa giác $n$ cạnh là $(n-2)\times180^\circ$, vì từ một đỉnh ta chia được đa giác thành $n-2$ tam giác. Tổng các góc ngoài của một đa giác lồi thì luôn là $360^\circ$: thử tưởng tượng bạn đi bộ một vòng quanh hình, khi về đến chỗ cũ bạn đã quay người đúng một vòng. Với **đa giác đều**, mỗi góc ngoài bằng $\dfrac{360^\circ}{n}$, và góc trong $+$ góc ngoài $=180^\circ$.

:::example Một đa giác đều
Mỗi góc trong của một đa giác đều bằng $156^\circ$. Đa giác đó có bao nhiêu cạnh?

**Lời giải.** Ta làm việc với góc ngoài, vì tổng các góc ngoài luôn bằng $360^\circ$.

Mỗi góc ngoài bằng $180^\circ-156^\circ=24^\circ$.

Số cạnh của đa giác là $n=\dfrac{360^\circ}{24^\circ}=15$.

Vậy đa giác có $15$ cạnh.
:::

Trong tam giác vuông, **định lí Pythagore** $a^2+b^2=c^2$ liên hệ ba cạnh, còn các tỉ số lượng giác liên hệ cạnh với góc (người Anh nhớ bằng chữ SOHCAHTOA):
$$\sin\theta=\frac{\text{đối}}{\text{huyền}},\qquad \cos\theta=\frac{\text{kề}}{\text{huyền}},\qquad \tan\theta=\frac{\text{đối}}{\text{kề}}.$$
Ở bài không máy tính, bạn cần đến **giá trị đúng**. Những giá trị ấy không cần học thuộc máy móc, vì chúng đến từ hai tam giác rất quen: nửa tam giác đều cạnh $2$ (góc $30^\circ$, $60^\circ$) và nửa hình vuông cạnh $1$ (góc $45^\circ$).

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | không xác định |

:::example Giá trị đúng, không dùng máy tính
Cho tam giác $PQR$ vuông tại $Q$, có $\widehat{P}=60^\circ$ và $PQ=4$ cm. Tính độ dài đúng của $QR$ và $PR$.

**Lời giải.** Xét góc $P$: cạnh $QR$ là cạnh đối, $PQ$ là cạnh kề, nên ta dùng tan:
$$QR=PQ\tan60^\circ=4\sqrt3\text{ cm}.$$

Cạnh huyền $PR$ liên hệ với cạnh kề qua cos:
$$PR=\frac{PQ}{\cos60^\circ}=\frac{4}{\tfrac12}=8\text{ cm}.$$

**Kiểm tra.** $4^2+(4\sqrt3)^2=16+48=64=8^2$, đúng với định lí Pythagore.

Vậy $QR=4\sqrt3$ cm và $PR=8$ cm.
:::

## Tam giác không vuông

Khi trong tam giác không còn góc vuông nào để dựa vào, ta kí hiệu các cạnh $a$, $b$, $c$ lần lượt đối diện các góc $A$, $B$, $C$.

:::theorem Định lí sin, định lí côsin và công thức diện tích
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C},\qquad a^2=b^2+c^2-2bc\cos A,\qquad S=\frac12ab\sin C.$$
:::

Vậy khi nào chọn công thức nào? Hãy dùng **định lí sin** khi biết một cạnh và góc đối diện nó (một "cặp tương ứng"). Dùng **định lí côsin** khi biết hai cạnh và góc xen giữa, hoặc biết cả ba cạnh. Công thức diện tích cần hai cạnh và **góc xen giữa**. Nhìn kĩ, bạn sẽ thấy định lí côsin chính là định lí Pythagore quen thuộc có thêm một số hạng hiệu chỉnh: khi $A=90^\circ$ thì $\cos A=0$ và ta được $a^2=b^2+c^2$.

:::example Biết ba cạnh
Một tam giác có ba cạnh $5$ cm, $7$ cm và $8$ cm. Tính góc đối diện cạnh $7$ cm và diện tích đúng của tam giác.

**Lời giải.** Biết ba cạnh nên ta dùng định lí côsin. Đặt $b=7$, $a=5$, $c=8$:
$$\cos B=\frac{a^2+c^2-b^2}{2ac}=\frac{25+64-49}{2\times5\times8}=\frac{40}{80}=\frac12.$$

Suy ra $B=60^\circ$.

Góc $B$ xen giữa hai cạnh $5$ cm và $8$ cm, nên
$$S=\frac12\times5\times8\times\sin60^\circ=20\times\frac{\sqrt3}{2}=10\sqrt3\text{ cm}^2.$$

Vậy góc cần tìm bằng $60^\circ$ và diện tích tam giác là $10\sqrt3$ cm$^2$.
:::

## Cung, hình quạt và các khối

Hình quạt có góc ở tâm $\theta$ chiếm $\dfrac{\theta}{360}$ cả hình tròn, nên
$$\text{độ dài cung}=\frac{\theta}{360}\times2\pi r,\qquad \text{diện tích hình quạt}=\frac{\theta}{360}\times\pi r^2.$$
Với một phần tám chiếc pizza bán kính $16$ cm, phần viền dài $\dfrac18\times32\pi=4\pi\approx12{,}6$ cm.

| Khối | Thể tích | Diện tích bề mặt |
|---|---|---|
| lăng trụ, hình trụ | diện tích mặt cắt $\times$ chiều dài; $\pi r^2h$ | hình trụ: $2\pi rh+2\pi r^2$ |
| hình chóp, hình nón | $\dfrac13\times$ diện tích đáy $\times$ chiều cao; $\dfrac13\pi r^2h$ | hình nón: diện tích xung quanh $\pi rl$ ($l$ là đường sinh) |
| hình cầu | $\dfrac43\pi r^3$ | $4\pi r^2$ |

Vì sao lại có $\dfrac13$? Có một hình ảnh rất đẹp giải thích điều này: ba hình chóp đáy vuông bằng nhau ghép lại vừa khít một hình lập phương, nên hình chóp chứa đúng một phần ba lăng trụ có cùng đáy và cùng chiều cao.

:::example Một khối ghép
Một món đồ chơi gồm một hình nón bán kính đáy $3$ cm, chiều cao $4$ cm ghép với một nửa hình cầu bán kính $3$ cm. Tính theo $\pi$:

a) thể tích món đồ chơi;

b) tổng diện tích bề mặt của món đồ chơi.

**Lời giải.** a) Thể tích hình nón là
$$\frac13\pi\times3^2\times4=12\pi\text{ cm}^3.$$

Thể tích nửa hình cầu bằng một nửa thể tích hình cầu:
$$\frac12\times\frac43\pi\times3^3=18\pi\text{ cm}^3.$$

Vậy thể tích món đồ chơi là $12\pi+18\pi=30\pi$ cm$^3$.

b) Theo định lí Pythagore, đường sinh của hình nón là $l=\sqrt{3^2+4^2}=5$ cm, nên diện tích xung quanh của nó là $\pi\times3\times5=15\pi$ cm$^2$.

Mặt cong của nửa hình cầu bằng một nửa $4\pi r^2$, tức là $2\pi\times3^2=18\pi$ cm$^2$. Hai hình tròn phẳng đã dán vào nhau nên không nằm ở mặt ngoài.

Vậy diện tích bề mặt món đồ chơi là $15\pi+18\pi=33\pi$ cm$^2$.
:::

## Đồng dạng, định lí đường tròn, phép biến hình và véc-tơ

### Các hình đồng dạng
Nếu độ dài nhân với $k$ thì diện tích nhân với $k^2$ và thể tích nhân với $k^3$. Chẳng hạn, một chiếc hộp dài gấp đôi, rộng gấp đôi, cao gấp đôi sẽ cần lượng bìa gấp bốn nhưng lại chứa được gấp tám.

:::example Hai chai đồng dạng
Hai chiếc chai đồng dạng có thể tích $250$ cm$^3$ và $2000$ cm$^3$. Diện tích bề mặt chai nhỏ là $150$ cm$^2$. Tính diện tích bề mặt chai lớn.

**Lời giải.** Tỉ số thể tích là $\dfrac{2000}{250}=8$, nên tỉ số độ dài là $k=\sqrt[3]8=2$.

Tỉ số diện tích là $k^2=4$, nên diện tích bề mặt chai lớn là $150\times4=600$ cm$^2$.

Vậy chai lớn có diện tích bề mặt $600$ cm$^2$.
:::

### Các định lí về đường tròn
| Định lí | Lí do cần ghi |
|---|---|
| Góc ở tâm gấp đôi góc nội tiếp cùng chắn một cung. | góc ở tâm gấp đôi góc nội tiếp |
| Các góc nội tiếp cùng chắn một cung thì bằng nhau. | góc nội tiếp cùng chắn một cung |
| Góc nội tiếp chắn nửa đường tròn bằng $90^\circ$. | góc nội tiếp chắn nửa đường tròn |
| Hai góc đối của tứ giác nội tiếp có tổng $180^\circ$. | tứ giác nội tiếp |
| Tiếp tuyến vuông góc với bán kính tại tiếp điểm; hai tiếp tuyến kẻ từ một điểm thì bằng nhau. | tính chất tiếp tuyến; hai tiếp tuyến cắt nhau |
| Đường kính vuông góc với dây thì đi qua trung điểm của dây. | đường kính vuông góc với dây |
| Góc tạo bởi tiếp tuyến và dây cung bằng góc nội tiếp chắn cung nằm bên trong góc đó. | góc tạo bởi tiếp tuyến và dây cung |

:::diagram Góc ở tâm và góc nội tiếp
alt: Đường tròn tâm O; hai điểm A và B ở phần dưới đường tròn, điểm C ở trên cùng; các đoạn OA, OB, CA, CB; góc AOB ghi 130 độ, góc ACB ghi x
point O 0,0 below
point A -2.72,-1.27 below-left
point B 2.72,-1.27 below-right
point C 0,3 above
circle O 3
segment O A
segment O B
segment C A
segment C B
angle A O B "130°"
angle A C B "x"
:::

:::example Có nêu lí do
Trong hình vẽ, $A$, $B$, $C$ nằm trên đường tròn tâm $O$ và $\widehat{AOB}=130^\circ$. Tính $x=\widehat{ACB}$ và $\widehat{OAB}$. Nêu lí do cho mỗi bước.

**Lời giải.** Góc $AOB$ và góc $ACB$ cùng chắn cung $AB$, nên
$$x=\frac{130^\circ}{2}=65^\circ\quad(\text{góc ở tâm gấp đôi góc nội tiếp cùng chắn một cung}).$$

Tam giác $OAB$ cân tại $O$ vì $OA=OB$ (bán kính), nên hai góc ở đáy bằng nhau:
$$\widehat{OAB}=\frac{180^\circ-130^\circ}{2}=25^\circ\quad(\text{tổng ba góc trong tam giác bằng }180^\circ).$$

Vậy $x=65^\circ$ và $\widehat{OAB}=25^\circ$.
:::

### Phép biến hình
Với câu hỏi về phép biến hình, giám khảo chỉ cho đủ điểm khi bạn **mô tả đầy đủ**, không thiếu một chi tiết nào. Phép đối xứng trục cần nêu trục ("qua đường thẳng $y=x$"). Phép quay cần góc, chiều quay và tâm ("$90^\circ$ cùng chiều kim đồng hồ quanh $(1; 2)$"). Phép tịnh tiến cần một véc-tơ cột. Phép vị tự cần tỉ số và tâm. Tỉ số nằm giữa $0$ và $1$ làm hình nhỏ đi; tỉ số âm đưa ảnh sang phía bên kia tâm và lộn ngược hình. Chẳng hạn, phép vị tự tâm $(0; 0)$ tỉ số $-2$ biến điểm $(1; 3)$ thành $(-2; -6)$.

### Véc-tơ trong chứng minh
Véc-tơ là một công cụ gọn gàng giúp ta chứng minh các tính chất về đường thẳng. Hai véc-tơ **cùng phương** khi véc-tơ này bằng một số nhân véc-tơ kia; nếu chúng còn có chung một điểm thì ba điểm **thẳng hàng**.

:::example Hai đường chéo hình bình hành
$OACB$ là hình bình hành với $\overrightarrow{OA}=\mathbf{a}$ và $\overrightarrow{OB}=\mathbf{b}$. $M$ là trung điểm của $AB$. Chứng minh rằng $O$, $M$, $C$ thẳng hàng và $M$ là trung điểm của $OC$.

**Lời giải.** Trong hình bình hành, $\overrightarrow{AC}=\overrightarrow{OB}=\mathbf{b}$, nên $\overrightarrow{OC}=\mathbf{a}+\mathbf{b}$.

Ta có $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$. Vì $M$ là trung điểm của $AB$ nên
$$\overrightarrow{OM}=\mathbf{a}+\frac12(\mathbf{b}-\mathbf{a})=\frac12\mathbf{a}+\frac12\mathbf{b}=\frac12(\mathbf{a}+\mathbf{b}).$$

Do đó $\overrightarrow{OM}=\dfrac12\overrightarrow{OC}$. Hai véc-tơ cùng phương và có chung điểm $O$, nên $O$, $M$, $C$ thẳng hàng và $OM$ bằng một nửa $OC$.

Vậy $M$ là trung điểm của $OC$: hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường.
:::

:::warning Những bẫy hay gặp
- **Đa giác:** $\dfrac{360}{n}$ là góc ngoài, không phải góc trong.
- **Giá trị đúng:** $\sin30^\circ=\dfrac12$ nhưng $\cos30^\circ=\dfrac{\sqrt3}{2}$; hãy kiểm tra bằng nửa tam giác đều thay vì đoán.
- **Định lí côsin:** góc phải là góc **xen giữa** hai cạnh đang dùng. Tính $2bc\cos A$ xong rồi mới trừ.
- **Hình đồng dạng:** không dùng tỉ số độ dài cho diện tích hay thể tích. Từ tỉ số thể tích, phải lấy căn bậc ba trước.
- **Định lí đường tròn:** viết "theo định lí đường tròn" không được điểm; phải gọi đúng tên định lí.
- **Hình nón:** diện tích xung quanh dùng đường sinh $l$, thể tích dùng chiều cao $h$.
:::

:::tip Kiểm tra nhanh
Ở bài có máy tính, trước khi bắt tay vào lượng giác, hãy xem máy đã để chế độ **độ** chưa (chữ D nhỏ trên màn hình). Trong một tam giác, cạnh dài nhất luôn đối diện góc lớn nhất: nếu đáp số của bạn trái với điều này, hãy bình tĩnh xem lại. Với véc-tơ, hãy đi vòng theo các cạnh đã biết và viết ra từng bước đi, như đang kể lại một hành trình nhỏ.
:::

:::terms
- góc trong / góc ngoài | interior / exterior angle
- đa giác đều | regular polygon
- cạnh huyền / cạnh đối / cạnh kề | hypotenuse / opposite / adjacent
- định lí sin / định lí côsin | sine rule / cosine rule
- góc xen giữa | included angle
- cung / hình quạt | arc / sector
- đường sinh | slant height
- đồng dạng / tỉ số đồng dạng | mathematically similar / scale factor
- tứ giác nội tiếp | cyclic quadrilateral
- định lí góc tạo bởi tiếp tuyến và dây cung | alternate segment theorem
- phép vị tự | enlargement
- thẳng hàng | collinear
:::

Hình học GCSE thường yêu cầu bạn nêu lí do cho mỗi góc tìm được. Bạn tập viết lí do bằng tiếng Anh chuẩn, chẳng hạn "angles on a straight line add to 180°".

## Bài tập tương tự

:::exercise
Mỗi góc trong của một đa giác đều bằng $162^\circ$.

a) Tìm số cạnh của đa giác.

b) Tính tổng các góc trong của đa giác.

::hint
**Kiến thức:** góc ngoài $=180^\circ-$ góc trong; $n=\dfrac{360^\circ}{\text{góc ngoài}}$; tổng các góc trong $=(n-2)\times180^\circ$.

**Gợi ý các bước:**
1. Tính góc ngoài.
2. Lấy $360^\circ$ chia cho góc ngoài.
3. Dùng $(n-2)\times180^\circ$.

::solution
a) Mỗi góc ngoài bằng $180^\circ-162^\circ=18^\circ$.

Tổng các góc ngoài bằng $360^\circ$, nên $n=\dfrac{360^\circ}{18^\circ}=20$.

b) Tổng các góc trong là
$$(20-2)\times180^\circ=3240^\circ.$$

**Kiểm tra.** $20\times162^\circ=3240^\circ$, trùng kết quả.

Vậy đa giác có $20$ cạnh và tổng các góc trong bằng $3240^\circ$.

**Đáp số.** a) $20$; b) $3240^\circ$.
:::

:::exercise
Cho tam giác $ABC$ vuông tại $B$, có $\widehat{A}=60^\circ$ và $AC=10$ cm. Không dùng máy tính, tính độ dài đúng của $BC$ và $AB$.

::hint
**Kiến thức:** $\sin60^\circ=\dfrac{\sqrt3}{2}$, $\cos60^\circ=\dfrac12$.

**Gợi ý các bước:**
1. Xét góc $A$: $BC$ là cạnh đối, $AB$ là cạnh kề, $AC$ là cạnh huyền.
2. Dùng sin để tính $BC$, cos để tính $AB$.

::solution
Xét góc $A$, cạnh $BC$ là cạnh đối và $AC$ là cạnh huyền, nên
$$BC=AC\sin60^\circ=10\times\frac{\sqrt3}{2}=5\sqrt3\text{ cm}.$$

Cạnh $AB$ là cạnh kề góc $A$, nên
$$AB=AC\cos60^\circ=10\times\frac12=5\text{ cm}.$$

**Kiểm tra.** $5^2+(5\sqrt3)^2=25+75=100=10^2$.

Vậy $BC=5\sqrt3$ cm và $AB=5$ cm.

**Đáp số.** $BC=5\sqrt3$ cm, $AB=5$ cm.
:::

:::exercise
Một tam giác có ba cạnh $3$ cm, $5$ cm và $7$ cm.

a) Tính góc lớn nhất của tam giác.

b) Tính diện tích đúng của tam giác.

::hint
**Kiến thức:** góc lớn nhất đối diện cạnh dài nhất; định lí côsin $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$; $S=\dfrac12ab\sin C$, với $\sin120^\circ=\dfrac{\sqrt3}{2}$.

**Gợi ý các bước:**
1. Dùng định lí côsin cho góc đối diện cạnh $7$ cm.
2. Dùng hai cạnh ngắn và góc đó trong công thức diện tích.

::solution
a) Góc lớn nhất $C$ đối diện cạnh dài nhất $c=7$. Theo định lí côsin với $a=3$, $b=5$:
$$\cos C=\frac{3^2+5^2-7^2}{2\times3\times5}=\frac{9+25-49}{30}=\frac{-15}{30}=-\frac12.$$

Suy ra $C=120^\circ$. Côsin âm nên góc này là góc tù.

b) Góc $C$ xen giữa hai cạnh $3$ cm và $5$ cm, nên
$$S=\frac12\times3\times5\times\sin120^\circ=\frac{15}{2}\times\frac{\sqrt3}{2}=\frac{15\sqrt3}{4}\text{ cm}^2.$$

Vậy góc lớn nhất bằng $120^\circ$ và diện tích là $\dfrac{15\sqrt3}{4}\approx6{,}50$ cm$^2$.

**Đáp số.** a) $120^\circ$; b) $\dfrac{15\sqrt3}{4}$ cm$^2$.
:::

:::exercise
Một khối gồm hình trụ bán kính đáy $4$ cm, chiều cao $10$ cm và một nửa hình cầu bán kính $4$ cm đặt ở trên. Tính thể tích của khối theo $\pi$.

::hint
**Kiến thức:** hình trụ $\pi r^2h$; nửa hình cầu $\dfrac12\times\dfrac43\pi r^3=\dfrac23\pi r^3$.

**Gợi ý các bước:**
1. Tính thể tích từng phần.
2. Cộng lại, quy đồng mẫu.

::solution
Thể tích hình trụ là
$$\pi\times4^2\times10=160\pi\text{ cm}^3.$$

Thể tích nửa hình cầu là
$$\frac23\pi\times4^3=\frac{128\pi}{3}\text{ cm}^3.$$

Quy đồng với mẫu $3$:
$$160\pi+\frac{128\pi}{3}=\frac{480\pi+128\pi}{3}=\frac{608\pi}{3}\text{ cm}^3.$$

Vậy thể tích của khối là $\dfrac{608\pi}{3}\approx637$ cm$^3$.

**Đáp số.** $\dfrac{608\pi}{3}$ cm$^3$.
:::

:::exercise
Hai chiếc bình đồng dạng; bình nhỏ cao $12$ cm, bình lớn cao $18$ cm.

a) Bình nhỏ chứa được $800$ cm$^3$. Tính dung tích bình lớn.

b) Diện tích bề mặt bình lớn là $900$ cm$^2$. Tính diện tích bề mặt bình nhỏ.

::hint
**Kiến thức:** tỉ số độ dài $k$, tỉ số diện tích $k^2$, tỉ số thể tích $k^3$.

**Gợi ý các bước:**
1. $k=\dfrac{18}{12}$.
2. Nhân với $k^3$ để tính dung tích; chia cho $k^2$ khi đi từ diện tích lớn về nhỏ.

::solution
Tỉ số độ dài từ bình nhỏ sang bình lớn là $k=\dfrac{18}{12}=1{,}5$.

a) Dung tích thay đổi theo $k^3=1{,}5^3=3{,}375$, nên bình lớn chứa
$$800\times3{,}375=2700\text{ cm}^3.$$

b) Diện tích thay đổi theo $k^2=2{,}25$. Đi từ bình lớn về bình nhỏ thì ta chia:
$$\frac{900}{2{,}25}=400\text{ cm}^2.$$

Vậy bình lớn chứa $2700$ cm$^3$ và bình nhỏ có diện tích bề mặt $400$ cm$^2$.

**Đáp số.** a) $2700$ cm$^3$; b) $400$ cm$^2$.
:::

## Bài tập vận dụng

:::exercise
Một bãi cỏ có dạng hình quạt bán kính $6$ m, góc ở tâm $120^\circ$. Người làm vườn viền nhựa quanh toàn bộ bãi cỏ, giá viền là $3{,}50$ bảng Anh mỗi mét.

a) Tính diện tích bãi cỏ (làm tròn đến hàng phần mười).

b) Tính tiền mua viền (làm tròn đến xu, tức hàng phần trăm của bảng Anh).

::hint
**Kiến thức:** diện tích hình quạt $\dfrac{\theta}{360}\pi r^2$; độ dài cung $\dfrac{\theta}{360}\times2\pi r$; chu vi hình quạt gồm cả hai bán kính.

**Gợi ý các bước:**
1. $\dfrac{120}{360}=\dfrac13$.
2. Chu vi $=$ cung $+\,6+6$.
3. Nhân chu vi với $3{,}50$ bảng Anh.

::solution
Hình quạt chiếm $\dfrac{120}{360}=\dfrac13$ hình tròn.

a) Diện tích bãi cỏ là
$$\frac13\pi\times6^2=12\pi\approx37{,}7\text{ m}^2.$$

b) Độ dài cung là $\dfrac13\times2\pi\times6=4\pi\approx12{,}566$ m.

Viền chạy dọc cung và hai bán kính, nên chiều dài viền là
$$4\pi+6+6\approx24{,}566\text{ m}.$$

Số tiền là $24{,}566\times3{,}50\approx85{,}98$ bảng Anh.

Vậy bãi cỏ rộng khoảng $37{,}7$ m$^2$ và tiền viền là $85{,}98$ bảng Anh.

**Đáp số.** a) $37{,}7$ m$^2$; b) $85{,}98$ bảng Anh.
:::

:::exercise
Hai trạm cứu hộ bờ biển $A$ và $B$ cách nhau $8$ km trên một bờ biển thẳng. Một con tàu $S$ ở ngoài khơi, với $\widehat{SAB}=52^\circ$ và $\widehat{SBA}=71^\circ$. Tính khoảng cách $AS$ (làm tròn đến $3$ chữ số có nghĩa).

::hint
**Kiến thức:** tổng ba góc trong tam giác bằng $180^\circ$; định lí sin $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$.

**Gợi ý các bước:**
1. Tính $\widehat{ASB}$.
2. $AS$ đối diện góc $B$; $AB$ đối diện góc $S$.

::solution
Tổng ba góc của tam giác $ASB$ bằng $180^\circ$, nên
$$\widehat{ASB}=180^\circ-52^\circ-71^\circ=57^\circ.$$

Cạnh $AS$ đối diện góc $B$, cạnh đã biết $AB=8$ km đối diện góc $S$. Theo định lí sin,
$$\frac{AS}{\sin71^\circ}=\frac{8}{\sin57^\circ},\qquad AS=\frac{8\sin71^\circ}{\sin57^\circ}\approx9{,}02\text{ km}.$$

Vậy con tàu cách trạm $A$ khoảng $9{,}02$ km.

**Đáp số.** $9{,}02$ km.
:::

:::exercise
$ABCD$ là tứ giác nội tiếp, có $\widehat{ABC}=(3x+10)^\circ$ và $\widehat{ADC}=(2x+20)^\circ$. Đường thẳng $TA$ là tiếp tuyến của đường tròn tại $A$, $\widehat{TAB}=48^\circ$, với $T$ và $C$ nằm khác phía đối với $AB$.

a) Tìm $x$ và số đo $\widehat{ABC}$.

b) Tính $\widehat{ACB}$. Nêu lí do.

::hint
**Kiến thức:** hai góc đối của tứ giác nội tiếp có tổng $180^\circ$; góc tạo bởi tiếp tuyến và dây cung.

**Gợi ý các bước:**
1. Lập phương trình ẩn $x$.
2. Góc giữa tiếp tuyến $TA$ và dây $AB$ bằng góc nội tiếp chắn cung $AB$, tức là góc tại $C$.

::solution
a) $\widehat{ABC}$ và $\widehat{ADC}$ là hai góc đối của tứ giác nội tiếp, nên tổng của chúng bằng $180^\circ$:
$$(3x+10)+(2x+20)=180.$$

Suy ra $5x+30=180$, nên $5x=150$ và $x=30$.

Khi đó $\widehat{ABC}=3\times30+10=100^\circ$.

b) Góc giữa tiếp tuyến $TA$ và dây $AB$ bằng $48^\circ$. Góc $ACB$ là góc nội tiếp chắn cung $AB$ nằm trong góc đó, nên
$$\widehat{ACB}=48^\circ\quad(\text{góc tạo bởi tiếp tuyến và dây cung}).$$

Vậy $x=30$, $\widehat{ABC}=100^\circ$ và $\widehat{ACB}=48^\circ$.

**Đáp số.** a) $x=30$, $\widehat{ABC}=100^\circ$; b) $48^\circ$.
:::

:::exercise
Trong tam giác $OAB$, $\overrightarrow{OA}=\mathbf{a}$ và $\overrightarrow{OB}=\mathbf{b}$. $M$ là trung điểm của $OB$. $P$ là điểm trên $AB$ sao cho $AP:PB=2:1$. $C$ là điểm sao cho $O$ là trung điểm của $AC$.

a) Biểu diễn $\overrightarrow{MP}$ theo $\mathbf{a}$ và $\mathbf{b}$.

b) Chứng minh rằng $M$, $P$, $C$ thẳng hàng.

::hint
**Kiến thức:** $\overrightarrow{OP}=\overrightarrow{OA}+\dfrac23\overrightarrow{AB}$; $\overrightarrow{OC}=-\mathbf{a}$; hai véc-tơ cùng phương có chung một điểm thì ba điểm thẳng hàng.

**Gợi ý các bước:**
1. Tính $\overrightarrow{OP}$, rồi $\overrightarrow{MP}=\overrightarrow{OP}-\overrightarrow{OM}$.
2. Tính $\overrightarrow{MC}=\overrightarrow{OC}-\overrightarrow{OM}$ và so sánh với $\overrightarrow{MP}$.

::solution
a) Ta có $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ và $AP$ bằng $\dfrac23$ đoạn $AB$, nên
$$\overrightarrow{OP}=\mathbf{a}+\frac23(\mathbf{b}-\mathbf{a})=\frac13\mathbf{a}+\frac23\mathbf{b}.$$

Vì $\overrightarrow{OM}=\dfrac12\mathbf{b}$ nên
$$\overrightarrow{MP}=\frac13\mathbf{a}+\frac23\mathbf{b}-\frac12\mathbf{b}=\frac13\mathbf{a}+\frac16\mathbf{b}.$$

b) $O$ là trung điểm của $AC$ nên $\overrightarrow{OC}=-\mathbf{a}$ và
$$\overrightarrow{MC}=-\mathbf{a}-\frac12\mathbf{b}=-3\left(\frac13\mathbf{a}+\frac16\mathbf{b}\right)=-3\,\overrightarrow{MP}.$$

Do đó $\overrightarrow{MC}$ cùng phương với $\overrightarrow{MP}$, và hai đường thẳng $MC$, $MP$ cùng đi qua $M$.

Vậy $M$, $P$, $C$ thẳng hàng.

**Đáp số.** a) $\overrightarrow{MP}=\dfrac13\mathbf{a}+\dfrac16\mathbf{b}$; b) $\overrightarrow{MC}=-3\,\overrightarrow{MP}$ nên ba điểm thẳng hàng.
:::

:::exercise Thử thách
Một chiếc ly hình nón đặt đỉnh hướng xuống, sâu $12$ cm, miệng ly có bán kính $6$ cm. Người ta rót nước vào đến độ sâu $8$ cm.

a) Nước chiếm bao nhiêu phần thể tích ly?

b) Tính thể tích nước theo $\pi$.

::hint
**Kiến thức:** phần nước là một hình nón đồng dạng với cả ly; tỉ số thể tích là $k^3$.

**Gợi ý các bước:**
1. Tỉ số độ dài $k=\dfrac{8}{12}$.
2. Thể tích ly $\dfrac13\pi r^2h$, rồi nhân với $k^3$.

::solution
a) Phần nước là một hình nón nhỏ đồng dạng với ly, tỉ số độ dài
$$k=\frac{8}{12}=\frac23.$$

Tỉ số thể tích là $k^3=\dfrac{8}{27}$, nên nước chiếm $\dfrac{8}{27}$ thể tích ly, chưa tới một phần ba. Hai phần ba chiều sâu chỉ chứa chưa tới một phần ba thể tích, vì ly hẹp dần về phía đáy.

b) Thể tích cả ly là
$$\frac13\pi\times6^2\times12=144\pi\text{ cm}^3.$$

Thể tích nước là
$$\frac{8}{27}\times144\pi=\frac{128\pi}{3}\approx134\text{ cm}^3.$$

Vậy nước chiếm $\dfrac{8}{27}$ thể tích ly, tức là $\dfrac{128\pi}{3}$ cm$^3$.

**Đáp số.** a) $\dfrac{8}{27}$; b) $\dfrac{128\pi}{3}$ cm$^3$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Mỗi góc ngoài của lục giác đều bằng
A. $120^\circ$
B. $60^\circ$
C. $720^\circ$
D. $30^\circ$
::key B
$\dfrac{360^\circ}{6}=60^\circ$. Phương án A là góc trong, C là tổng các góc trong.

::mc NB
Giá trị đúng của $\cos30^\circ$ là
A. $\dfrac12$
B. $\dfrac{\sqrt2}{2}$
C. $\dfrac{\sqrt3}{2}$
D. $\sqrt3$
::key C
Trong nửa tam giác đều cạnh $2$, cạnh kề góc $30^\circ$ dài $\sqrt3$. Phương án A là $\sin30^\circ$, D là $\tan60^\circ$.

::mc TH
Phép vị tự tâm $(0; 0)$ tỉ số $-2$ biến điểm $(1; 3)$ thành điểm
A. $(2; 6)$
B. $(-1; -3)$
C. $(-2; 6)$
D. $(-2; -6)$
::key D
Nhân cả hai toạ độ với $-2$. Phương án A bỏ quên dấu trừ.

::mc VD
Hai khối đồng dạng có tỉ số độ dài $2:3$. Khối nhỏ có thể tích $40$ cm$^3$. Thể tích khối lớn là
A. $135$ cm$^3$
B. $60$ cm$^3$
C. $90$ cm$^3$
D. $270$ cm$^3$
::key A
$40\times\left(\dfrac32\right)^3=40\times\dfrac{27}{8}=135$. Phương án B dùng tỉ số độ dài, C dùng tỉ số diện tích.

::tf NB NB TH NB
Xét tính đúng sai của các mệnh đề sau:
a) Góc ở tâm bằng một nửa góc nội tiếp cùng chắn một cung.
b) Góc nội tiếp chắn nửa đường tròn bằng $90^\circ$.
c) Hai góc đối của tứ giác nội tiếp có tổng bằng $180^\circ$.
d) Tiếp tuyến vuông góc với bán kính tại tiếp điểm.
::key S Đ Đ Đ
a) Sai: góc ở tâm **gấp đôi** góc nội tiếp. b), c), d) là các định lí về đường tròn.

::sa TH
Thể tích hình cầu bán kính $3$ cm là $k\pi$ cm$^3$. Tìm $k$.
::key 36
$\dfrac43\pi\times27=36\pi$.

::sa VD
Một tam giác có hai cạnh $5$ cm và $8$ cm, góc xen giữa bằng $60^\circ$. Tính độ dài cạnh thứ ba (đơn vị cm).
::key 7
$c^2=25+64-2\times5\times8\times\dfrac12=49$, nên $c=7$.
:::
