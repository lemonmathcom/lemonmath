---
title: Vectơ
slug: vecto-lop-10
grade: 10
chapter: vectors
description: Tóm tắt toàn bộ lí thuyết vectơ lớp 10, tám dạng toán có lời giải mẫu và bài luyện tập từ cơ bản đến vận dụng cao.
minutes: 150
---

:::goals
- Nhận biết hai vectơ cùng phương, cùng hướng, bằng nhau, đối nhau và tính độ dài vectơ trong các hình quen thuộc.
- Chứng minh đẳng thức vectơ bằng quy tắc ba điểm, quy tắc hình bình hành, quy tắc trừ, hệ thức trung điểm và trọng tâm.
- Phân tích một vectơ theo hai vectơ không cùng phương và dùng nó để chứng minh ba điểm thẳng hàng.
- Tính toạ độ của vectơ, của trung điểm, trọng tâm, đỉnh hình bình hành; tìm điểm thoả mãn điều kiện cho trước.
- Tính tích vô hướng, góc giữa hai vectơ, độ dài; xét hai vectơ vuông góc.
- Giải bài toán thực tế về hợp lực, vận tốc và công của một lực.
:::

Khi bạn nói "đi $300$ m", người nghe vẫn chưa biết bạn đi về đâu. Phải nói thêm "về hướng bắc" thì thông tin mới đủ. Vectơ là cách toán học ghi lại cả hai điều ấy cùng lúc: bao xa và về hướng nào. Nhờ vậy, những chuyện như hai lực cùng kéo một vật, chiếc thuyền vừa chèo vừa bị nước đẩy, hay một lực kéo chếch lên đã sinh công bao nhiêu, đều trở thành phép tính. Vectơ cũng là cầu nối giữa hình học và đại số: nhiều bài hình khó vẽ, khó nhìn, khi viết bằng vectơ hay bằng toạ độ lại chỉ còn là cộng, trừ, nhân.

Cẩm nang này gom cả chương Vectơ lớp 10 vào một chỗ. Bạn đọc phần Kiến thức cần nhớ trước, nhưng đừng đọc lướt: mỗi công thức đều có lí do của nó, và hiểu lí do thì nhớ lâu hơn. Sau đó bạn đi qua từng dạng toán, đọc phương pháp rồi theo dõi ví dụ mẫu thật chậm, nhất là cách trình bày. Cuối cùng là phần luyện tập: hãy tự làm ra giấy trước, chỉ mở gợi ý khi đã thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình.

## Kiến thức cần nhớ

### 1. Các khái niệm mở đầu

:::definition Vectơ
**Vectơ** là một đoạn thẳng có hướng. Vectơ có điểm đầu $A$, điểm cuối $B$ kí hiệu là $\overrightarrow{AB}$; vectơ cũng được kí hiệu bằng một chữ in thường như $\vec{a}$, $\vec{u}$.
- **Độ dài** của $\overrightarrow{AB}$ là độ dài đoạn thẳng $AB$: $|\overrightarrow{AB}|=AB$.
- **Vectơ-không** $\vec{0}$ là vectơ có điểm đầu trùng điểm cuối, chẳng hạn $\overrightarrow{AA}$; nó có độ dài $0$.
- **Giá** của vectơ $\overrightarrow{AB}$ (khác $\vec{0}$) là đường thẳng $AB$.
:::

:::definition Cùng phương, cùng hướng, bằng nhau, đối nhau
- Hai vectơ khác $\vec{0}$ **cùng phương** nếu giá của chúng song song hoặc trùng nhau. Hai vectơ cùng phương thì hoặc **cùng hướng**, hoặc **ngược hướng**.
- Hai vectơ **bằng nhau** nếu chúng cùng hướng và có cùng độ dài.
- **Vectơ đối** của $\vec{a}$, kí hiệu $-\vec{a}$, là vectơ cùng độ dài và ngược hướng với $\vec{a}$. Đặc biệt $\overrightarrow{BA}=-\overrightarrow{AB}$.
- Quy ước: $\vec{0}$ cùng phương, cùng hướng với mọi vectơ; mọi vectơ-không đều bằng nhau.
:::

Chỗ cần để ý: "cùng phương" chỉ nói hai vectơ nằm dọc những đường song song, chưa nói chúng chỉ về cùng một phía. Muốn bằng nhau thì phải đủ cả hai điều kiện: cùng hướng **và** cùng độ dài.

:::theorem Hình bình hành và vectơ bằng nhau
Với bốn điểm $A$, $B$, $C$, $D$ không cùng nằm trên một đường thẳng: $ABCD$ là hình bình hành $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$.
:::

### 2. Tổng và hiệu của hai vectơ

:::theorem Các quy tắc cộng, trừ
- **Quy tắc ba điểm:** với ba điểm bất kì $A$, $B$, $C$: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- **Quy tắc hình bình hành:** nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$.
- **Hiệu:** $\vec{a}-\vec{b}=\vec{a}+(-\vec{b})$; **quy tắc trừ:** với ba điểm bất kì $O$, $A$, $B$: $\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$.
:::

Quy tắc ba điểm dễ nhớ nếu bạn nghĩ đến hai chặng đường nối tiếp: đi từ $A$ đến $B$, rồi từ $B$ đến $C$, kết quả là đi từ $A$ đến $C$. Điều kiện là điểm cuối của vectơ thứ nhất trùng với điểm đầu của vectơ thứ hai. Quy tắc trừ thì ngược lại: hai vectơ **chung điểm đầu**, hiệu là vectơ đi từ điểm cuối của vectơ trừ đến điểm cuối của vectơ bị trừ.

| Tính chất của phép cộng | Viết bằng kí hiệu |
|---|---|
| Giao hoán | $\vec{a}+\vec{b}=\vec{b}+\vec{a}$ |
| Kết hợp | $(\vec{a}+\vec{b})+\vec{c}=\vec{a}+(\vec{b}+\vec{c})$ |
| Cộng với vectơ-không | $\vec{a}+\vec{0}=\vec{0}+\vec{a}=\vec{a}$ |
| Cộng với vectơ đối | $\vec{a}+(-\vec{a})=\vec{0}$ |

:::theorem Trung điểm và trọng tâm
- $I$ là trung điểm của đoạn thẳng $AB$ $\Leftrightarrow\overrightarrow{IA}+\overrightarrow{IB}=\vec{0}$.
- $G$ là trọng tâm của tam giác $ABC$ $\Leftrightarrow\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.
:::

### 3. Tích của một số với một vectơ

:::definition Tích của một số với một vectơ
Cho số $k\neq0$ và vectơ $\vec{a}\neq\vec{0}$. Tích $k\vec{a}$ là vectơ cùng hướng với $\vec{a}$ nếu $k>0$, ngược hướng với $\vec{a}$ nếu $k<0$, và có độ dài $|k\vec{a}|=|k|\cdot|\vec{a}|$. Quy ước $0\vec{a}=\vec{0}$, $k\vec{0}=\vec{0}$.
:::

Với mọi vectơ $\vec{a}$, $\vec{b}$ và mọi số $h$, $k$, phép nhân này tính như nhân số:
$$k(\vec{a}+\vec{b})=k\vec{a}+k\vec{b},\qquad (h+k)\vec{a}=h\vec{a}+k\vec{a},\qquad h(k\vec{a})=(hk)\vec{a},\qquad 1\vec{a}=\vec{a},\quad(-1)\vec{a}=-\vec{a}.$$

:::theorem Cùng phương và thẳng hàng
- Cho $\vec{a}\neq\vec{0}$. Vectơ $\vec{b}$ cùng phương với $\vec{a}$ $\Leftrightarrow$ có số $k$ sao cho $\vec{b}=k\vec{a}$.
- Ba điểm phân biệt $A$, $B$, $C$ thẳng hàng $\Leftrightarrow$ có số $k$ sao cho $\overrightarrow{AC}=k\overrightarrow{AB}$.
:::

:::theorem Trung điểm và trọng tâm theo một điểm bất kì
Với mọi điểm $M$:
- nếu $I$ là trung điểm của $AB$ thì $\overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}$;
- nếu $G$ là trọng tâm tam giác $ABC$ thì $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$.
:::

Vì sao? Chèn điểm $I$ vào: $\overrightarrow{MA}+\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})+(\overrightarrow{MI}+\overrightarrow{IB})=2\overrightarrow{MI}+\vec{0}$. Với trọng tâm làm y hệt. Hai hệ thức này rất hay dùng để gộp một tổng nhiều vectơ thành một vectơ duy nhất.

:::theorem Phân tích một vectơ theo hai vectơ không cùng phương
Nếu $\vec{a}$ và $\vec{b}$ không cùng phương thì mọi vectơ $\vec{x}$ đều viết được **duy nhất** dưới dạng $\vec{x}=h\vec{a}+k\vec{b}$.
:::

Chữ "duy nhất" là chìa khoá của nhiều bài: nếu $h\vec{a}+k\vec{b}=h'\vec{a}+k'\vec{b}$ thì $h=h'$ và $k=k'$, giống như so sánh hệ số.

### 4. Vectơ trong mặt phẳng toạ độ

Trong mặt phẳng toạ độ $Oxy$, gọi $\vec{i}$, $\vec{j}$ là các vectơ đơn vị trên hai trục. Nếu $\vec{a}=x\vec{i}+y\vec{j}$ thì ta viết $\vec{a}=(x; y)$. Toạ độ của điểm $M$ là toạ độ của vectơ $\overrightarrow{OM}$.

Cho $\vec{a}=(x_1; y_1)$, $\vec{b}=(x_2; y_2)$, số $k$ và các điểm $A(x_A; y_A)$, $B(x_B; y_B)$, $C(x_C; y_C)$.

| Nội dung | Công thức |
|---|---|
| Hai vectơ bằng nhau | $\vec{a}=\vec{b}\Leftrightarrow x_1=x_2$ và $y_1=y_2$ |
| Tổng, hiệu | $\vec{a}\pm\vec{b}=(x_1\pm x_2;\ y_1\pm y_2)$ |
| Tích với một số | $k\vec{a}=(kx_1;\ ky_1)$ |
| Toạ độ của $\overrightarrow{AB}$ | $\overrightarrow{AB}=(x_B-x_A;\ y_B-y_A)$ (cuối trừ đầu) |
| Độ dài vectơ | $\lvert\vec{a}\rvert=\sqrt{x_1^2+y_1^2}$ |
| Khoảng cách hai điểm | $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ |
| Trung điểm $I$ của $AB$ | $I\left(\dfrac{x_A+x_B}{2};\ \dfrac{y_A+y_B}{2}\right)$ |
| Trọng tâm $G$ của tam giác $ABC$ | $G\left(\dfrac{x_A+x_B+x_C}{3};\ \dfrac{y_A+y_B+y_C}{3}\right)$ |
| Hai vectơ cùng phương | $\vec{a}$, $\vec{b}$ cùng phương $\Leftrightarrow x_1y_2-x_2y_1=0$ |

Điều kiện cùng phương viết dưới dạng tích $x_1y_2-x_2y_1=0$ an toàn hơn dạng tỉ số $\dfrac{x_1}{x_2}=\dfrac{y_1}{y_2}$, vì tỉ số không dùng được khi có toạ độ bằng $0$.

### 5. Tích vô hướng của hai vectơ

:::definition Góc giữa hai vectơ
Cho hai vectơ $\vec{a}$, $\vec{b}$ khác $\vec{0}$. Từ một điểm $O$ bất kì vẽ $\overrightarrow{OA}=\vec{a}$, $\overrightarrow{OB}=\vec{b}$. Góc $\widehat{AOB}$ gọi là góc giữa hai vectơ, kí hiệu $(\vec{a}, \vec{b})$, với $0^\circ\le(\vec{a}, \vec{b})\le180^\circ$. Nếu $(\vec{a}, \vec{b})=90^\circ$ thì ta nói hai vectơ **vuông góc**, kí hiệu $\vec{a}\perp\vec{b}$.
:::

Hai vectơ phải **chung điểm đầu** thì mới đọc được góc. Trong tam giác $ABC$, góc giữa $\overrightarrow{AB}$ và $\overrightarrow{AC}$ là $\widehat{A}$, nhưng góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BC}$ là $180^\circ-\widehat{B}$.

:::definition Tích vô hướng
$$\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cdot\cos(\vec{a}, \vec{b}).$$
Nếu $\vec{a}=\vec{0}$ hoặc $\vec{b}=\vec{0}$ thì $\vec{a}\cdot\vec{b}=0$. Tích vô hướng là một **số**. Đặc biệt $\vec{a}\cdot\vec{a}=\vec{a}^{\,2}=|\vec{a}|^2$.
:::

Dấu của tích vô hướng (với hai vectơ khác $\vec{0}$) chính là dấu của côsin:

| Góc $(\vec{a}, \vec{b})$ | $0^\circ\le\alpha<90^\circ$ | $\alpha=90^\circ$ | $90^\circ<\alpha\le180^\circ$ |
|---|---|---|---|
| $\cos\alpha$ | dương | $0$ | âm |
| $\vec{a}\cdot\vec{b}$ | $>0$ | $=0$ | $<0$ |

:::theorem Tính chất và các hằng đẳng thức
Với mọi vectơ $\vec{a}$, $\vec{b}$, $\vec{c}$ và số $k$:
- $\vec{a}\cdot\vec{b}=\vec{b}\cdot\vec{a}$; $\quad\vec{a}\cdot(\vec{b}+\vec{c})=\vec{a}\cdot\vec{b}+\vec{a}\cdot\vec{c}$; $\quad(k\vec{a})\cdot\vec{b}=k(\vec{a}\cdot\vec{b})$.
- $(\vec{a}\pm\vec{b})^2=|\vec{a}|^2\pm2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2$; $\quad(\vec{a}+\vec{b})\cdot(\vec{a}-\vec{b})=|\vec{a}|^2-|\vec{b}|^2$.
- Với $\vec{a}$, $\vec{b}$ khác $\vec{0}$: $\vec{a}\perp\vec{b}\Leftrightarrow\vec{a}\cdot\vec{b}=0$.
:::

:::theorem Biểu thức toạ độ của tích vô hướng
Với $\vec{a}=(x_1; y_1)$ và $\vec{b}=(x_2; y_2)$:
$$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2,\qquad \vec{a}\perp\vec{b}\Leftrightarrow x_1x_2+y_1y_2=0,$$
$$\cos(\vec{a}, \vec{b})=\dfrac{x_1x_2+y_1y_2}{\sqrt{x_1^2+y_1^2}\cdot\sqrt{x_2^2+y_2^2}}\quad(\vec{a}, \vec{b}\neq\vec{0}).$$
:::

Công thức toạ độ đến từ việc khai triển $(x_1\vec{i}+y_1\vec{j})\cdot(x_2\vec{i}+y_2\vec{j})$, với $\vec{i}^{\,2}=\vec{j}^{\,2}=1$ và $\vec{i}\cdot\vec{j}=0$.

### 6. Vectơ trong vật lí

| Đại lượng | Cách tính bằng vectơ |
|---|---|
| Hợp lực của $\vec{F_1}$, $\vec{F_2}$ | $\vec{F}=\vec{F_1}+\vec{F_2}$, $\lvert\vec{F}\rvert^2=\lvert\vec{F_1}\rvert^2+2\,\vec{F_1}\cdot\vec{F_2}+\lvert\vec{F_2}\rvert^2$ |
| Vật đứng cân bằng dưới tác dụng của ba lực | $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$ |
| Vận tốc thực của thuyền | $\vec{v}=\vec{v}_{\text{thuyền}}+\vec{v}_{\text{nước}}$ |
| Công của lực $\vec{F}$ làm vật dời theo $\vec{d}$ | $A=\vec{F}\cdot\vec{d}=\lvert\vec{F}\rvert\cdot\lvert\vec{d}\rvert\cdot\cos(\vec{F}, \vec{d})$ |

## Các dạng toán thường gặp

### Dạng 1. Xác định vectơ; hai vectơ cùng phương, cùng hướng, bằng nhau

**Phương pháp.**
1. Dựa vào tính chất của hình (song song, trung điểm, hình bình hành) để tìm các đoạn thẳng song song hoặc trùng giá.
2. Hai vectơ bằng nhau: kiểm tra đủ hai điều kiện cùng hướng và cùng độ dài; hay dùng $ABCD$ là hình bình hành $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$.
3. Hai vectơ đối nhau: cùng độ dài, ngược hướng.

:::example Vectơ trong hình bình hành
Cho hình bình hành $ABCD$ có tâm $O$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $CD$. Xét các vectơ có điểm đầu và điểm cuối là hai trong bảy điểm $A$, $B$, $C$, $D$, $O$, $M$, $N$.

a) Tìm các vectơ bằng vectơ $\overrightarrow{AM}$.

b) Tìm các vectơ đối của vectơ $\overrightarrow{MN}$.

**Lời giải.**
a) Vì $M$ là trung điểm của $AB$ nên $\overrightarrow{MB}$ cùng hướng với $\overrightarrow{AM}$ và $MB=AM$, do đó $\overrightarrow{MB}=\overrightarrow{AM}$.

Vì $ABCD$ là hình bình hành nên $DC\parallel AB$ và $DC=AB$, hai vectơ $\overrightarrow{DC}$ và $\overrightarrow{AB}$ cùng hướng. Mà $N$ là trung điểm của $DC$, nên $\overrightarrow{DN}$ và $\overrightarrow{NC}$ cùng hướng với $\overrightarrow{AM}$ và $DN=NC=\dfrac12DC=\dfrac12AB=AM$. Do đó $\overrightarrow{DN}=\overrightarrow{NC}=\overrightarrow{AM}$.

Ngoài ba vectơ này, trong bảy điểm đã cho không còn cặp điểm nào tạo thành vectơ vừa cùng hướng với $\overrightarrow{AM}$ vừa có độ dài bằng $AM$.

b) Từ câu a) ta có $\overrightarrow{AM}=\overrightarrow{DN}$, nên tứ giác $AMND$ là hình bình hành. Suy ra $\overrightarrow{MN}=\overrightarrow{AD}$.

Vectơ đối của $\overrightarrow{MN}$ phải cùng độ dài $AD$ và ngược hướng với $\overrightarrow{AD}$. Trong bảy điểm, các vectơ như vậy là $\overrightarrow{NM}$, $\overrightarrow{DA}$ và $\overrightarrow{CB}$ (vì $\overrightarrow{CB}=-\overrightarrow{BC}=-\overrightarrow{AD}$). Các vectơ $\overrightarrow{NO}$, $\overrightarrow{OM}$ cũng ngược hướng với $\overrightarrow{MN}$ nhưng chỉ dài bằng một nửa, vì $O$ là trung điểm của $MN$.

Vậy a) các vectơ bằng $\overrightarrow{AM}$ là $\overrightarrow{MB}$, $\overrightarrow{DN}$, $\overrightarrow{NC}$; b) các vectơ đối của $\overrightarrow{MN}$ là $\overrightarrow{NM}$, $\overrightarrow{DA}$, $\overrightarrow{CB}$.
:::

:::warning Cùng phương chưa phải là bằng nhau
Hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{CD}$ trong hình bình hành $ABCD$ có cùng độ dài và cùng phương, nhưng **ngược hướng**, nên $\overrightarrow{AB}=-\overrightarrow{CD}$, không phải $\overrightarrow{AB}=\overrightarrow{CD}$. Hãy đọc thứ tự chữ cái: hình bình hành $ABCD$ cho $\overrightarrow{AB}=\overrightarrow{DC}$.
:::

### Dạng 2. Chứng minh đẳng thức vectơ, rút gọn biểu thức vectơ

**Phương pháp.**
1. Biến đổi một vế thành vế kia, hoặc biến đổi tương đương về một đẳng thức đúng.
2. Dùng quy tắc ba điểm để "chèn điểm": $\overrightarrow{AB}=\overrightarrow{AX}+\overrightarrow{XB}$; dùng quy tắc trừ để gộp hai vectơ chung điểm đầu.
3. Gặp trung điểm, trọng tâm thì dùng $\overrightarrow{IA}+\overrightarrow{IB}=\vec{0}$, $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ hoặc các hệ thức với điểm $M$ bất kì.

:::example Chèn điểm
Cho bốn điểm $A$, $B$, $C$, $D$ bất kì. Chứng minh rằng $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$.

**Lời giải.** Vế phải có $\overrightarrow{AD}$, nên ta chèn điểm $D$ vào vectơ $\overrightarrow{AB}$. Theo quy tắc ba điểm, $\overrightarrow{AB}=\overrightarrow{AD}+\overrightarrow{DB}$.

Do đó
$$\begin{aligned}
\overrightarrow{AB}+\overrightarrow{CD}&=\overrightarrow{AD}+\overrightarrow{DB}+\overrightarrow{CD}\\
&=\overrightarrow{AD}+\left(\overrightarrow{CD}+\overrightarrow{DB}\right)\\
&=\overrightarrow{AD}+\overrightarrow{CB}.
\end{aligned}$$
Ở bước cuối ta dùng quy tắc ba điểm $\overrightarrow{CD}+\overrightarrow{DB}=\overrightarrow{CB}$.

Vậy $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$ với bốn điểm bất kì.
:::

:::warning Quy tắc trừ: thứ tự điểm
$\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$, không phải $\overrightarrow{AB}$. Mẹo kiểm tra: $\overrightarrow{OB}+\overrightarrow{BA}=\overrightarrow{OA}$ đúng theo quy tắc ba điểm. Ngoài ra, quy tắc trừ chỉ dùng khi hai vectơ **chung điểm đầu**; với $\overrightarrow{AB}-\overrightarrow{CB}$, hãy đổi thành $\overrightarrow{AB}+\overrightarrow{BC}$.
:::

### Dạng 3. Tính độ dài của vectơ tổng, hiệu

**Phương pháp.**
1. Dùng các quy tắc cộng, trừ, trung điểm, trọng tâm để gộp biểu thức thành **một** vectơ $\overrightarrow{XY}$.
2. Tính độ dài đoạn thẳng $XY$ bằng hệ thức lượng trong tam giác (định lí Pythagore, đường cao tam giác đều, định lí côsin...).
3. Nếu không gộp được, bình phương vô hướng rồi dùng tích vô hướng (xem Dạng 6).

:::example Trong tam giác đều
Cho tam giác đều $ABC$ có cạnh bằng $6$ và trọng tâm $G$. Tính độ dài của các vectơ sau:

a) $\overrightarrow{AB}+\overrightarrow{AC}$;

b) $\overrightarrow{AB}-\overrightarrow{AC}$;

c) $\overrightarrow{GA}+\overrightarrow{GB}-\overrightarrow{GC}$.

**Lời giải.** Gọi $M$ là trung điểm của $BC$. Vì tam giác $ABC$ đều cạnh $6$ nên trung tuyến $AM$ cũng là đường cao, và
$$AM=\frac{6\sqrt3}{2}=3\sqrt3.$$

a) Theo hệ thức trung điểm, $\overrightarrow{AB}+\overrightarrow{AC}=2\overrightarrow{AM}$. Suy ra
$$\left|\overrightarrow{AB}+\overrightarrow{AC}\right|=2AM=6\sqrt3.$$

b) Theo quy tắc trừ, $\overrightarrow{AB}-\overrightarrow{AC}=\overrightarrow{CB}$, nên $\left|\overrightarrow{AB}-\overrightarrow{AC}\right|=CB=6$.

c) Vì $G$ là trọng tâm nên $\overrightarrow{GA}+\overrightarrow{GB}=-\overrightarrow{GC}$. Do đó
$$\overrightarrow{GA}+\overrightarrow{GB}-\overrightarrow{GC}=-2\overrightarrow{GC}.$$
Trọng tâm nằm trên trung tuyến và cách đỉnh $\dfrac23$ độ dài trung tuyến; trung tuyến kẻ từ $C$ cũng dài $3\sqrt3$, nên $GC=\dfrac23\cdot3\sqrt3=2\sqrt3$. Suy ra độ dài cần tìm là $2GC=4\sqrt3$.

Vậy độ dài ba vectơ lần lượt là $6\sqrt3$, $6$ và $4\sqrt3$.
:::

:::warning Độ dài của tổng không phải tổng độ dài
$\left|\overrightarrow{AB}+\overrightarrow{AC}\right|$ không bằng $AB+AC=12$. Trong ví dụ trên, kết quả là $6\sqrt3\approx10{,}39$. Nói chung $|\vec{a}+\vec{b}|\le|\vec{a}|+|\vec{b}|$, dấu bằng chỉ xảy ra khi hai vectơ cùng hướng.
:::

### Dạng 4. Phân tích vectơ; chứng minh ba điểm thẳng hàng

**Phương pháp.**
1. Chọn hai vectơ không cùng phương làm "gốc", thường là hai cạnh xuất phát từ một đỉnh, chẳng hạn $\overrightarrow{AB}$ và $\overrightarrow{AC}$.
2. Dùng quy tắc ba điểm, tỉ số độ dài đã cho, hệ thức trung điểm và trọng tâm để viết các vectơ cần xét dưới dạng $h\overrightarrow{AB}+k\overrightarrow{AC}$.
3. Để chứng minh $X$, $Y$, $Z$ thẳng hàng, chỉ ra số $t$ sao cho $\overrightarrow{XZ}=t\overrightarrow{XY}$.

:::example Phân tích theo hai cạnh
Cho tam giác $ABC$. Điểm $M$ nằm trên cạnh $BC$ sao cho $MB=2MC$. Phân tích vectơ $\overrightarrow{AM}$ theo hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{AC}$.

**Lời giải.** Vì $M$ nằm trên cạnh $BC$ và $MB=2MC$ nên $BM=\dfrac23BC$, và $\overrightarrow{BM}$ cùng hướng với $\overrightarrow{BC}$. Suy ra $\overrightarrow{BM}=\dfrac23\overrightarrow{BC}$.

Theo quy tắc ba điểm và quy tắc trừ, ta có
$$\begin{aligned}
\overrightarrow{AM}&=\overrightarrow{AB}+\overrightarrow{BM}=\overrightarrow{AB}+\frac23\overrightarrow{BC}\\
&=\overrightarrow{AB}+\frac23\left(\overrightarrow{AC}-\overrightarrow{AB}\right)\\
&=\frac13\overrightarrow{AB}+\frac23\overrightarrow{AC}.
\end{aligned}$$

Vậy $\overrightarrow{AM}=\dfrac13\overrightarrow{AB}+\dfrac23\overrightarrow{AC}$.
:::

Kết quả này có một quy luật đáng nhớ: $M$ gần $C$ hơn thì hệ số của $\overrightarrow{AC}$ lớn hơn, và hai hệ số luôn có tổng bằng $1$.

:::example Ba điểm thẳng hàng
Cho tam giác $ABC$ có trọng tâm $G$. Lấy điểm $M$ trên cạnh $AB$ sao cho $AM=3MB$ và điểm $N$ trên cạnh $AC$ sao cho $2AN=3NC$. Chứng minh rằng ba điểm $M$, $G$, $N$ thẳng hàng.

**Lời giải.** Đặt $\vec{b}=\overrightarrow{AB}$, $\vec{c}=\overrightarrow{AC}$; hai vectơ này không cùng phương.

Vì $M$ nằm trên cạnh $AB$ và $AM=3MB$ nên $AM=\dfrac34AB$, suy ra $\overrightarrow{AM}=\dfrac34\vec{b}$. Vì $N$ nằm trên cạnh $AC$ và $2AN=3NC$ nên $AN=\dfrac35AC$, suy ra $\overrightarrow{AN}=\dfrac35\vec{c}$.

Vì $G$ là trọng tâm tam giác $ABC$, áp dụng hệ thức trọng tâm với điểm $A$, ta có
$$\overrightarrow{AA}+\overrightarrow{AB}+\overrightarrow{AC}=3\overrightarrow{AG},\quad\text{nên}\quad\overrightarrow{AG}=\frac13\vec{b}+\frac13\vec{c}.$$

Ta tính
$$\overrightarrow{GM}=\overrightarrow{AM}-\overrightarrow{AG}=\frac34\vec{b}-\frac13\vec{b}-\frac13\vec{c}=\frac{5}{12}\vec{b}-\frac13\vec{c},$$
$$\overrightarrow{GN}=\overrightarrow{AN}-\overrightarrow{AG}=\frac35\vec{c}-\frac13\vec{b}-\frac13\vec{c}=-\frac13\vec{b}+\frac{4}{15}\vec{c}.$$

Ta thấy
$$-\frac45\overrightarrow{GM}=-\frac45\cdot\frac{5}{12}\vec{b}+\frac45\cdot\frac13\vec{c}=-\frac13\vec{b}+\frac{4}{15}\vec{c}=\overrightarrow{GN}.$$
Do đó $\overrightarrow{GN}=-\dfrac45\overrightarrow{GM}$, hai vectơ $\overrightarrow{GM}$, $\overrightarrow{GN}$ cùng phương.

Vậy ba điểm $M$, $G$, $N$ thẳng hàng (và $G$ nằm giữa $M$, $N$ vì hệ số âm).
:::

:::warning Đổi tỉ số thành vectơ
"$AM=3MB$" là đẳng thức giữa độ dài. Muốn viết thành vectơ, bạn phải xác định hướng: $M$ nằm giữa $A$ và $B$ nên $\overrightarrow{AM}=3\overrightarrow{MB}$ và $\overrightarrow{AM}=\dfrac34\overrightarrow{AB}$. Nhiều bạn viết nhầm $\overrightarrow{AM}=\dfrac13\overrightarrow{AB}$ vì đọc vội tỉ số $3:1$.
:::

### Dạng 5. Toạ độ của vectơ và của điểm

**Phương pháp.**
1. Toạ độ vectơ: $\overrightarrow{AB}=(x_B-x_A;\ y_B-y_A)$; cộng, trừ, nhân với số theo từng toạ độ.
2. Trung điểm, trọng tâm: lấy trung bình cộng các toạ độ.
3. Đỉnh thứ tư $D$ của hình bình hành $ABCD$: giải $\overrightarrow{AB}=\overrightarrow{DC}$.
4. Ba điểm thẳng hàng, điểm chia đoạn: gọi toạ độ điểm cần tìm, viết điều kiện bằng vectơ rồi đổi sang toạ độ.

:::example Tam giác và hình bình hành
Trong mặt phẳng toạ độ $Oxy$, cho ba điểm $A(-1; 2)$, $B(3; 4)$, $C(4; -3)$.

a) Chứng minh rằng $A$, $B$, $C$ là ba đỉnh của một tam giác.

b) Tìm toạ độ trọng tâm $G$ của tam giác $ABC$ và tính độ dài cạnh $BC$.

c) Tìm toạ độ điểm $D$ sao cho $ABCD$ là hình bình hành.

**Lời giải.**
a) Ta có $\overrightarrow{AB}=(4; 2)$ và $\overrightarrow{AC}=(5; -5)$. Xét
$$4\cdot(-5)-5\cdot2=-30\neq0,$$
nên $\overrightarrow{AB}$ và $\overrightarrow{AC}$ không cùng phương. Do đó $A$, $B$, $C$ không thẳng hàng, tức là ba đỉnh của một tam giác.

b) Toạ độ trọng tâm là
$$x_G=\frac{-1+3+4}{3}=2,\qquad y_G=\frac{2+4+(-3)}{3}=1.$$
Ta có $\overrightarrow{BC}=(1; -7)$, nên $BC=\sqrt{1^2+(-7)^2}=\sqrt{50}=5\sqrt2$.

c) Gọi $D(x; y)$. Khi đó $\overrightarrow{DC}=(4-x; -3-y)$. Vì $A$, $B$, $C$ không thẳng hàng nên $ABCD$ là hình bình hành khi và chỉ khi $\overrightarrow{AB}=\overrightarrow{DC}$, tức là
$$\begin{cases}4-x=4\\-3-y=2\end{cases}\Leftrightarrow\begin{cases}x=0\\y=-5.\end{cases}$$

Vậy a) $A$, $B$, $C$ là ba đỉnh của một tam giác; b) $G(2; 1)$ và $BC=5\sqrt2$; c) $D(0; -5)$.
:::

:::example Điểm thẳng hàng và điểm chia đoạn
Cho hai điểm $A(1; -2)$ và $B(4; 4)$.

a) Tìm điểm $M$ trên trục hoành sao cho ba điểm $A$, $B$, $M$ thẳng hàng.

b) Tìm toạ độ điểm $N$ sao cho $\overrightarrow{NA}=-2\overrightarrow{NB}$.

**Lời giải.**
a) Vì $M$ nằm trên trục hoành nên gọi $M(x; 0)$. Ta có $\overrightarrow{AB}=(3; 6)$ và $\overrightarrow{AM}=(x-1; 2)$. Ba điểm $A$, $B$, $M$ thẳng hàng khi $\overrightarrow{AB}$ và $\overrightarrow{AM}$ cùng phương, tức là
$$3\cdot2-6(x-1)=0\Leftrightarrow12-6x=0\Leftrightarrow x=2.$$

b) Gọi $N(x; y)$. Ta có $\overrightarrow{NA}=(1-x; -2-y)$ và $\overrightarrow{NB}=(4-x; 4-y)$. Đẳng thức $\overrightarrow{NA}=-2\overrightarrow{NB}$ cho
$$\begin{cases}1-x=-2(4-x)\\-2-y=-2(4-y)\end{cases}\Leftrightarrow\begin{cases}3x=9\\3y=6\end{cases}\Leftrightarrow\begin{cases}x=3\\y=2.\end{cases}$$

Kiểm tra: $\overrightarrow{NA}=(-2; -4)$, $\overrightarrow{NB}=(1; 2)$, đúng là $\overrightarrow{NA}=-2\overrightarrow{NB}$.

Vậy a) $M(2; 0)$; b) $N(3; 2)$.
:::

:::warning Hình bình hành $ABCD$, không phải $ABDC$
Thứ tự đỉnh quyết định đẳng thức: $ABCD$ là hình bình hành thì $\overrightarrow{AB}=\overrightarrow{DC}$. Nếu viết nhầm $\overrightarrow{AB}=\overrightarrow{CD}$ thì bạn sẽ tìm ra đỉnh của hình bình hành $ABDC$, một điểm hoàn toàn khác.
:::

### Dạng 6. Tích vô hướng, góc giữa hai vectơ, độ dài

**Phương pháp.**
1. Biết độ dài và góc: dùng định nghĩa $\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cos(\vec{a}, \vec{b})$, nhớ đặt hai vectơ chung điểm đầu.
2. Biết toạ độ: dùng $x_1x_2+y_1y_2$ và công thức côsin của góc.
3. Tính độ dài một vectơ phức tạp: bình phương vô hướng, khai triển như hằng đẳng thức, rồi lấy căn.

:::example Độ dài cạnh và trung tuyến
Cho tam giác $ABC$ có $AB=4$, $AC=6$ và $\widehat{BAC}=120^\circ$. Gọi $M$ là trung điểm của $BC$.

a) Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.

b) Tính độ dài $BC$ và $AM$.

**Lời giải.**
a) Hai vectơ $\overrightarrow{AB}$, $\overrightarrow{AC}$ chung điểm đầu $A$, nên góc giữa chúng là $\widehat{BAC}=120^\circ$. Ta có
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=4\cdot6\cdot\cos120^\circ=24\cdot\left(-\frac12\right)=-12.$$

b) Theo quy tắc trừ, $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$. Bình phương vô hướng hai vế, ta được
$$BC^2=AC^2-2\,\overrightarrow{AB}\cdot\overrightarrow{AC}+AB^2=36-2\cdot(-12)+16=76.$$
Suy ra $BC=\sqrt{76}=2\sqrt{19}$.

Vì $M$ là trung điểm của $BC$ nên $\overrightarrow{AM}=\dfrac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$. Do đó
$$AM^2=\frac14\left(AB^2+2\,\overrightarrow{AB}\cdot\overrightarrow{AC}+AC^2\right)=\frac14(16-24+36)=7,$$
suy ra $AM=\sqrt7$.

Vậy $\overrightarrow{AB}\cdot\overrightarrow{AC}=-12$, $BC=2\sqrt{19}$ và $AM=\sqrt7$.
:::

:::example Góc và diện tích từ toạ độ
Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ với $A(1; 1)$, $B(4; 2)$, $C(-1; 2)$.

a) Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và số đo góc $\widehat{BAC}$.

b) Tính độ dài $BC$ và diện tích tam giác $ABC$.

**Lời giải.**
a) Ta có $\overrightarrow{AB}=(3; 1)$, $\overrightarrow{AC}=(-2; 1)$. Suy ra
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot(-2)+1\cdot1=-5,\qquad AB=\sqrt{10},\qquad AC=\sqrt5.$$
Do đó
$$\cos\widehat{BAC}=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB\cdot AC}=\frac{-5}{\sqrt{10}\cdot\sqrt5}=\frac{-5}{5\sqrt2}=-\frac{\sqrt2}{2},$$
nên $\widehat{BAC}=135^\circ$.

b) Ta có $\overrightarrow{BC}=(-5; 0)$, nên $BC=5$.

Diện tích tam giác là
$$S=\frac12\,AB\cdot AC\cdot\sin\widehat{BAC}=\frac12\cdot\sqrt{10}\cdot\sqrt5\cdot\frac{\sqrt2}{2}=\frac12\cdot5\sqrt2\cdot\frac{\sqrt2}{2}=\frac52.$$

Vậy $\overrightarrow{AB}\cdot\overrightarrow{AC}=-5$, $\widehat{BAC}=135^\circ$, $BC=5$ và diện tích tam giác $ABC$ bằng $\dfrac52$.
:::

:::warning Hai vectơ nối đuôi nhau
Trong tam giác $ABC$, góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BC}$ **không phải** $\widehat{ABC}$ mà là $180^\circ-\widehat{ABC}$. Muốn dùng góc $\widehat{B}$ của tam giác, hãy viết $\overrightarrow{AB}\cdot\overrightarrow{BC}=-\overrightarrow{BA}\cdot\overrightarrow{BC}$.
:::

### Dạng 7. Bài toán tìm điểm trong mặt phẳng toạ độ

**Phương pháp.**
1. Gọi toạ độ điểm cần tìm; nếu điểm nằm trên trục thì đã biết một toạ độ, chẳng hạn $M(x; 0)$ hay $N(0; y)$.
2. Dịch từng điều kiện hình học sang vectơ: vuông góc thì tích vô hướng bằng $0$; thẳng hàng thì hai vectơ cùng phương; bằng nhau thì toạ độ bằng nhau.
3. Giải hệ phương trình, đối chiếu điều kiện của bài (điểm phải nằm trên cạnh, khác các đỉnh...).

:::example Trực tâm và chân đường cao
Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ với $A(-1; 4)$, $B(-3; -2)$, $C(3; 0)$.

a) Tìm toạ độ trực tâm $H$ của tam giác $ABC$.

b) Tìm toạ độ chân đường cao $K$ kẻ từ $B$ của tam giác $ABC$.

**Lời giải.**
a) Gọi $H(x; y)$. Ta có
$$\overrightarrow{AH}=(x+1; y-4),\quad\overrightarrow{BC}=(6; 2),\quad\overrightarrow{BH}=(x+3; y+2),\quad\overrightarrow{AC}=(4; -4).$$
$H$ là trực tâm khi $AH\perp BC$ và $BH\perp AC$, tức là
$$\begin{cases}6(x+1)+2(y-4)=0\\4(x+3)-4(y+2)=0\end{cases}\Leftrightarrow\begin{cases}3x+y=1\\x-y=-1\end{cases}\Leftrightarrow\begin{cases}x=0\\y=1.\end{cases}$$

b) Điểm $K$ nằm trên đường thẳng $AC$, nên $\overrightarrow{AK}$ cùng phương với $\overrightarrow{AC}$; ta đặt $\overrightarrow{AK}=t\overrightarrow{AC}=(4t; -4t)$, suy ra $K(-1+4t; 4-4t)$. Khi đó
$$\overrightarrow{BK}=(2+4t; 6-4t).$$
$BK\perp AC$ khi
$$4(2+4t)-4(6-4t)=0\Leftrightarrow32t-16=0\Leftrightarrow t=\frac12.$$
Suy ra $K(1; 2)$. Đây là trung điểm của $AC$; điều này hợp lí vì $BA=BC=\sqrt{40}$, tam giác cân tại $B$.

Vậy $H(0; 1)$ và $K(1; 2)$.
:::

### Dạng 8. Ứng dụng thực tế: hợp lực và công của lực

**Phương pháp.**
1. Biểu diễn mỗi lực, mỗi vận tốc, mỗi độ dời bằng một vectơ; xác định độ lớn và góc giữa chúng.
2. Hợp lực, vận tốc thực là **tổng** vectơ; độ lớn tính bằng bình phương vô hướng.
3. Công của lực là **tích vô hướng** của vectơ lực và vectơ độ dời.
4. Trả lời kèm đơn vị và làm tròn theo yêu cầu.

:::example Hợp lực của hai lực
Hai người cùng kéo một chiếc thuyền vào bờ bằng hai sợi dây. Lực kéo của họ là $\vec{F_1}$, $\vec{F_2}$ với $|\vec{F_1}|=30$ N, $|\vec{F_2}|=40$ N, và góc giữa hai dây là $60^\circ$. Tính độ lớn của hợp lực (làm tròn đến hàng phần mười của niutơn) và góc giữa hợp lực với $\vec{F_1}$ (làm tròn đến hàng phần mười của độ).

**Lời giải.** Hợp lực là $\vec{F}=\vec{F_1}+\vec{F_2}$. Ta có
$$\vec{F_1}\cdot\vec{F_2}=30\cdot40\cdot\cos60^\circ=600.$$

Bình phương vô hướng, ta được
$$|\vec{F}|^2=|\vec{F_1}|^2+2\,\vec{F_1}\cdot\vec{F_2}+|\vec{F_2}|^2=900+1200+1600=3700,$$
suy ra $|\vec{F}|=\sqrt{3700}=10\sqrt{37}\approx60{,}8$ (N).

Để tìm góc, ta tính
$$\vec{F}\cdot\vec{F_1}=|\vec{F_1}|^2+\vec{F_2}\cdot\vec{F_1}=900+600=1500,$$
$$\cos(\vec{F}, \vec{F_1})=\frac{1500}{10\sqrt{37}\cdot30}=\frac{5}{\sqrt{37}}\approx0{,}822,$$
nên $(\vec{F}, \vec{F_1})\approx34{,}7^\circ$.

Vậy hợp lực có độ lớn khoảng $60{,}8$ N và hợp với $\vec{F_1}$ một góc khoảng $34{,}7^\circ$.
:::

:::example Công của lực kéo vali
Một hành khách kéo chiếc vali trên sân ga bằng lực có độ lớn $40$ N, tay kéo hợp với phương ngang một góc $45^\circ$. Vali di chuyển thẳng theo phương ngang được $25$ m. Tính công của lực kéo (làm tròn đến hàng đơn vị của jun).

**Lời giải.** Gọi $\vec{F}$ là lực kéo và $\vec{d}$ là vectơ độ dời của vali. Ta có $|\vec{F}|=40$ N, $|\vec{d}|=25$ m và $(\vec{F}, \vec{d})=45^\circ$.

Công của lực kéo là
$$A=\vec{F}\cdot\vec{d}=40\cdot25\cdot\cos45^\circ=1000\cdot\frac{\sqrt2}{2}=500\sqrt2\approx707\ \text{(J)}.$$

Vậy công của lực kéo khoảng $707$ J.
:::

:::warning Công không phải là lực nhân quãng đường
Chỉ khi lực cùng hướng với chuyển động thì công mới bằng $|\vec{F}|\cdot|\vec{d}|$. Kéo chếch một góc $\alpha$ thì phải nhân thêm $\cos\alpha$; nếu $\alpha>90^\circ$ (lực cản) thì công âm.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Cho hình thoi $ABCD$ có tâm $O$. Xét tính đúng sai của các mệnh đề sau:

a) $\overrightarrow{AB}=\overrightarrow{DC}$.

b) $\overrightarrow{OA}=\overrightarrow{OC}$.

c) $\left|\overrightarrow{AB}\right|=\left|\overrightarrow{BC}\right|$.

d) Hai vectơ $\overrightarrow{AB}$ và $\overrightarrow{CD}$ cùng hướng.

::hint
**Kiến thức:** hình thoi là hình bình hành có bốn cạnh bằng nhau; $ABCD$ là hình bình hành $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$; hai đường chéo cắt nhau tại trung điểm mỗi đường.

**Gợi ý các bước:**
1. Với a) và d), so sánh hướng của các cạnh đối.
2. Với b), xét vị trí của $O$ trên đoạn $AC$.
3. Với c), dùng bốn cạnh bằng nhau.

::solution
Hình thoi $ABCD$ là một hình bình hành có bốn cạnh bằng nhau, hai đường chéo cắt nhau tại trung điểm $O$ của mỗi đường.

a) Vì $ABCD$ là hình bình hành nên $\overrightarrow{AB}=\overrightarrow{DC}$. Mệnh đề **đúng**.

b) Vì $O$ là trung điểm của $AC$ nên $\overrightarrow{OA}$ và $\overrightarrow{OC}$ cùng độ dài nhưng ngược hướng, do đó $\overrightarrow{OA}=-\overrightarrow{OC}$. Mệnh đề **sai**.

c) Hình thoi có $AB=BC$, nên $\left|\overrightarrow{AB}\right|=\left|\overrightarrow{BC}\right|$. Mệnh đề **đúng**.

d) Ta có $\overrightarrow{CD}=-\overrightarrow{DC}=-\overrightarrow{AB}$, nên $\overrightarrow{AB}$ và $\overrightarrow{CD}$ ngược hướng. Mệnh đề **sai**.

Vậy a) đúng, b) sai, c) đúng, d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

:::exercise
Cho năm điểm $A$, $B$, $C$, $D$, $E$ bất kì. Rút gọn các vectơ sau:

a) $\vec{u}=\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DE}$;

b) $\vec{v}=\overrightarrow{AC}-\overrightarrow{DC}-\overrightarrow{AB}$.

::hint
**Kiến thức:** quy tắc ba điểm $\overrightarrow{XY}+\overrightarrow{YZ}=\overrightarrow{XZ}$; $-\overrightarrow{DC}=\overrightarrow{CD}$; quy tắc trừ $\overrightarrow{OA}-\overrightarrow{OB}=\overrightarrow{BA}$.

**Gợi ý các bước:**
1. Câu a): áp dụng quy tắc ba điểm liên tiếp từ trái sang phải.
2. Câu b): đổi $-\overrightarrow{DC}$ thành $\overrightarrow{CD}$, cộng với $\overrightarrow{AC}$, rồi dùng quy tắc trừ.

::solution
a) Áp dụng quy tắc ba điểm liên tiếp, ta có
$$\vec{u}=\left(\overrightarrow{AB}+\overrightarrow{BC}\right)+\overrightarrow{CD}+\overrightarrow{DE}=\overrightarrow{AC}+\overrightarrow{CD}+\overrightarrow{DE}=\overrightarrow{AD}+\overrightarrow{DE}=\overrightarrow{AE}.$$

b) Vì $-\overrightarrow{DC}=\overrightarrow{CD}$ nên
$$\vec{v}=\overrightarrow{AC}+\overrightarrow{CD}-\overrightarrow{AB}=\overrightarrow{AD}-\overrightarrow{AB}.$$
Theo quy tắc trừ, $\overrightarrow{AD}-\overrightarrow{AB}=\overrightarrow{BD}$.

Vậy $\vec{u}=\overrightarrow{AE}$ và $\vec{v}=\overrightarrow{BD}$.

**Đáp số.** a) $\vec{u}=\overrightarrow{AE}$; b) $\vec{v}=\overrightarrow{BD}$.
:::

:::exercise
Trong mặt phẳng toạ độ, cho $\vec{a}=(2; -1)$, $\vec{b}=(-3; 4)$ và $\vec{c}=(4; -2)$.

a) Tìm toạ độ của vectơ $3\vec{a}-2\vec{b}$.

b) Tính $|\vec{b}|$ và $\vec{a}\cdot\vec{b}$.

c) Hai vectơ $\vec{a}$ và $\vec{c}$ có cùng phương không? Nếu có, chúng cùng hướng hay ngược hướng?

::hint
**Kiến thức:** $k\vec{a}=(kx; ky)$; $|\vec{b}|=\sqrt{x^2+y^2}$; $\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2$; $\vec{c}=k\vec{a}$ với $k>0$ thì cùng hướng.

**Gợi ý các bước:**
1. Tính $3\vec{a}$, $2\vec{b}$ rồi trừ theo từng toạ độ.
2. Thay vào công thức độ dài và tích vô hướng.
3. Thử tìm số $k$ sao cho $\vec{c}=k\vec{a}$.

::solution
a) Ta có $3\vec{a}=(6; -3)$ và $2\vec{b}=(-6; 8)$. Suy ra
$$3\vec{a}-2\vec{b}=(6-(-6);\ -3-8)=(12; -11).$$

b) Ta có $|\vec{b}|=\sqrt{(-3)^2+4^2}=\sqrt{25}=5$ và
$$\vec{a}\cdot\vec{b}=2\cdot(-3)+(-1)\cdot4=-6-4=-10.$$

c) Ta thấy $\vec{c}=(4; -2)=2\cdot(2; -1)=2\vec{a}$. Vì $\vec{c}=2\vec{a}$ với $2>0$ nên $\vec{c}$ cùng phương và cùng hướng với $\vec{a}$.

Vậy $3\vec{a}-2\vec{b}=(12; -11)$, $|\vec{b}|=5$, $\vec{a}\cdot\vec{b}=-10$, và $\vec{a}$, $\vec{c}$ cùng hướng.

**Đáp số.** a) $(12; -11)$; b) $|\vec{b}|=5$, $\vec{a}\cdot\vec{b}=-10$; c) cùng phương, cùng hướng ($\vec{c}=2\vec{a}$).
:::

:::exercise
Cho hình vuông $ABCD$ có cạnh bằng $3$. Tính các tích vô hướng sau:

a) $\overrightarrow{AB}\cdot\overrightarrow{AC}$;

b) $\overrightarrow{AB}\cdot\overrightarrow{BD}$;

c) $\overrightarrow{AC}\cdot\overrightarrow{BD}$.

::hint
**Kiến thức:** $\vec{a}\cdot\vec{b}=|\vec{a}|\cdot|\vec{b}|\cos(\vec{a}, \vec{b})$; đường chéo hình vuông cạnh $3$ dài $3\sqrt2$, hợp với cạnh góc $45^\circ$; hai đường chéo vuông góc.

**Gợi ý các bước:**
1. Xác định góc giữa hai vectơ, nhớ đặt chung điểm đầu.
2. Với b), góc giữa $\overrightarrow{AB}$ và $\overrightarrow{BD}$ là $180^\circ-\widehat{ABD}$.

::solution
Hình vuông cạnh $3$ có đường chéo $AC=BD=3\sqrt2$; mỗi đường chéo hợp với cạnh một góc $45^\circ$, và hai đường chéo vuông góc với nhau.

a) Hai vectơ $\overrightarrow{AB}$, $\overrightarrow{AC}$ chung điểm đầu $A$, góc giữa chúng là $\widehat{BAC}=45^\circ$. Ta có
$$\overrightarrow{AB}\cdot\overrightarrow{AC}=3\cdot3\sqrt2\cdot\cos45^\circ=9\sqrt2\cdot\frac{\sqrt2}{2}=9.$$

b) Ta có $\overrightarrow{AB}\cdot\overrightarrow{BD}=-\overrightarrow{BA}\cdot\overrightarrow{BD}$. Hai vectơ $\overrightarrow{BA}$, $\overrightarrow{BD}$ chung điểm đầu $B$, góc giữa chúng là $\widehat{ABD}=45^\circ$. Suy ra
$$\overrightarrow{AB}\cdot\overrightarrow{BD}=-3\cdot3\sqrt2\cdot\cos45^\circ=-9.$$

c) Vì $AC\perp BD$ nên $\overrightarrow{AC}\cdot\overrightarrow{BD}=0$.

Vậy các tích vô hướng lần lượt bằng $9$, $-9$ và $0$.

**Đáp số.** a) $9$; b) $-9$; c) $0$.
:::

### Mức vận dụng

:::exercise
Cho tứ giác $ABCD$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $CD$. Chứng minh rằng
$$\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}.$$

::hint
**Kiến thức:** quy tắc ba điểm; $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$ và $\overrightarrow{CN}+\overrightarrow{DN}=\vec{0}$ khi $M$, $N$ là trung điểm.

**Gợi ý các bước:**
1. Chèn hai điểm $M$, $N$: $\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MN}+\overrightarrow{NC}$.
2. Viết tương tự cho $\overrightarrow{BD}$.
3. Cộng lại và dùng hệ thức trung điểm.

::solution
Theo quy tắc ba điểm, chèn hai điểm $M$ và $N$, ta có
$$\overrightarrow{AC}=\overrightarrow{AM}+\overrightarrow{MN}+\overrightarrow{NC},\qquad\overrightarrow{BD}=\overrightarrow{BM}+\overrightarrow{MN}+\overrightarrow{ND}.$$

Cộng vế theo vế, ta được
$$\overrightarrow{AC}+\overrightarrow{BD}=\left(\overrightarrow{AM}+\overrightarrow{BM}\right)+2\overrightarrow{MN}+\left(\overrightarrow{NC}+\overrightarrow{ND}\right).$$

Vì $M$ là trung điểm của $AB$ nên $\overrightarrow{MA}+\overrightarrow{MB}=\vec{0}$, suy ra $\overrightarrow{AM}+\overrightarrow{BM}=-\left(\overrightarrow{MA}+\overrightarrow{MB}\right)=\vec{0}$. Vì $N$ là trung điểm của $CD$ nên $\overrightarrow{NC}+\overrightarrow{ND}=\vec{0}$.

Do đó $\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}$.

Vậy đẳng thức được chứng minh.

**Đáp số.** Đã chứng minh $\overrightarrow{AC}+\overrightarrow{BD}=2\overrightarrow{MN}$.
:::

:::exercise
Cho tam giác $ABC$. Gọi $M$ là trung điểm của $BC$, $I$ là trung điểm của $AM$, và $K$ là điểm trên cạnh $AC$ sao cho $AK=\dfrac13AC$.

a) Phân tích các vectơ $\overrightarrow{BI}$ và $\overrightarrow{BK}$ theo hai vectơ $\overrightarrow{BA}$ và $\overrightarrow{BC}$.

b) Chứng minh rằng ba điểm $B$, $I$, $K$ thẳng hàng.

::hint
**Kiến thức:** $\overrightarrow{BI}=\dfrac12\left(\overrightarrow{BA}+\overrightarrow{BM}\right)$ vì $I$ là trung điểm của $AM$; ba điểm thẳng hàng khi $\overrightarrow{BK}=t\overrightarrow{BI}$.

**Gợi ý các bước:**
1. Viết $\overrightarrow{BM}=\dfrac12\overrightarrow{BC}$ rồi tính $\overrightarrow{BI}$.
2. Viết $\overrightarrow{BK}=\overrightarrow{BA}+\overrightarrow{AK}$ với $\overrightarrow{AK}=\dfrac13\overrightarrow{AC}=\dfrac13\left(\overrightarrow{BC}-\overrightarrow{BA}\right)$.
3. So sánh hệ số để tìm $t$.

::solution
a) Vì $M$ là trung điểm của $BC$ nên $\overrightarrow{BM}=\dfrac12\overrightarrow{BC}$. Vì $I$ là trung điểm của $AM$ nên, theo hệ thức trung điểm với điểm $B$,
$$\overrightarrow{BI}=\frac12\left(\overrightarrow{BA}+\overrightarrow{BM}\right)=\frac12\overrightarrow{BA}+\frac14\overrightarrow{BC}.$$

Vì $K$ nằm trên cạnh $AC$ và $AK=\dfrac13AC$ nên $\overrightarrow{AK}=\dfrac13\overrightarrow{AC}=\dfrac13\left(\overrightarrow{BC}-\overrightarrow{BA}\right)$. Do đó
$$\overrightarrow{BK}=\overrightarrow{BA}+\overrightarrow{AK}=\overrightarrow{BA}+\frac13\overrightarrow{BC}-\frac13\overrightarrow{BA}=\frac23\overrightarrow{BA}+\frac13\overrightarrow{BC}.$$

b) Ta có
$$\frac43\overrightarrow{BI}=\frac43\cdot\frac12\overrightarrow{BA}+\frac43\cdot\frac14\overrightarrow{BC}=\frac23\overrightarrow{BA}+\frac13\overrightarrow{BC}=\overrightarrow{BK}.$$
Suy ra $\overrightarrow{BK}=\dfrac43\overrightarrow{BI}$, nên hai vectơ $\overrightarrow{BI}$, $\overrightarrow{BK}$ cùng phương.

Vậy $\overrightarrow{BI}=\dfrac12\overrightarrow{BA}+\dfrac14\overrightarrow{BC}$, $\overrightarrow{BK}=\dfrac23\overrightarrow{BA}+\dfrac13\overrightarrow{BC}$, và ba điểm $B$, $I$, $K$ thẳng hàng.

**Đáp số.** a) $\overrightarrow{BI}=\dfrac12\overrightarrow{BA}+\dfrac14\overrightarrow{BC}$, $\overrightarrow{BK}=\dfrac23\overrightarrow{BA}+\dfrac13\overrightarrow{BC}$; b) $\overrightarrow{BK}=\dfrac43\overrightarrow{BI}$ nên $B$, $I$, $K$ thẳng hàng.
:::

:::exercise
Trong mặt phẳng toạ độ $Oxy$, cho ba điểm $A(1; 1)$, $B(4; -1)$, $C(6; 2)$.

a) Tìm toạ độ điểm $D$ sao cho $ABCD$ là hình bình hành.

b) Chứng minh rằng $ABCD$ là hình vuông và tính diện tích của nó.

::hint
**Kiến thức:** $ABCD$ là hình bình hành $\Leftrightarrow\overrightarrow{AB}=\overrightarrow{DC}$; hình bình hành có một góc vuông và hai cạnh kề bằng nhau là hình vuông.

**Gợi ý các bước:**
1. Kiểm tra $A$, $B$, $C$ không thẳng hàng, rồi giải $\overrightarrow{AB}=\overrightarrow{DC}$.
2. Tính $\overrightarrow{AB}\cdot\overrightarrow{AD}$, $AB$ và $AD$.

::solution
a) Ta có $\overrightarrow{AB}=(3; -2)$ và $\overrightarrow{AC}=(5; 1)$. Vì $3\cdot1-5\cdot(-2)=13\neq0$ nên $A$, $B$, $C$ không thẳng hàng.

Gọi $D(x; y)$, khi đó $\overrightarrow{DC}=(6-x; 2-y)$. $ABCD$ là hình bình hành khi $\overrightarrow{AB}=\overrightarrow{DC}$, tức là
$$\begin{cases}6-x=3\\2-y=-2\end{cases}\Leftrightarrow\begin{cases}x=3\\y=4.\end{cases}$$
Suy ra $D(3; 4)$.

b) Ta có $\overrightarrow{AD}=(2; 3)$. Khi đó
$$\overrightarrow{AB}\cdot\overrightarrow{AD}=3\cdot2+(-2)\cdot3=0,$$
nên $AB\perp AD$. Ngoài ra $AB=\sqrt{3^2+(-2)^2}=\sqrt{13}$ và $AD=\sqrt{2^2+3^2}=\sqrt{13}$, nên $AB=AD$.

Hình bình hành $ABCD$ có một góc vuông và hai cạnh kề bằng nhau, nên là hình vuông. Diện tích của nó là $AB^2=13$.

Vậy $D(3; 4)$, $ABCD$ là hình vuông và có diện tích bằng $13$.

**Đáp số.** a) $D(3; 4)$; b) hình vuông, diện tích $13$.
:::

:::exercise
Cho hai vectơ $\vec{a}$, $\vec{b}$ thoả mãn $|\vec{a}|=3$, $|\vec{b}|=2$ và $|\vec{a}+\vec{b}|=\sqrt7$.

a) Tính $\vec{a}\cdot\vec{b}$ và góc giữa hai vectơ $\vec{a}$, $\vec{b}$.

b) Tính $|2\vec{a}-3\vec{b}|$.

::hint
**Kiến thức:** $|\vec{a}+\vec{b}|^2=|\vec{a}|^2+2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2$; $\cos(\vec{a}, \vec{b})=\dfrac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}$.

**Gợi ý các bước:**
1. Bình phương $|\vec{a}+\vec{b}|$, thay số để tìm $\vec{a}\cdot\vec{b}$.
2. Tính côsin rồi suy ra góc.
3. Khai triển $(2\vec{a}-3\vec{b})^2$.

::solution
a) Ta có
$$|\vec{a}+\vec{b}|^2=|\vec{a}|^2+2\,\vec{a}\cdot\vec{b}+|\vec{b}|^2\Leftrightarrow7=9+2\,\vec{a}\cdot\vec{b}+4\Leftrightarrow\vec{a}\cdot\vec{b}=-3.$$
Suy ra
$$\cos(\vec{a}, \vec{b})=\frac{-3}{3\cdot2}=-\frac12,$$
nên $(\vec{a}, \vec{b})=120^\circ$.

b) Ta có
$$\begin{aligned}
|2\vec{a}-3\vec{b}|^2&=4|\vec{a}|^2-12\,\vec{a}\cdot\vec{b}+9|\vec{b}|^2\\
&=4\cdot9-12\cdot(-3)+9\cdot4=108.
\end{aligned}$$
Suy ra $|2\vec{a}-3\vec{b}|=\sqrt{108}=6\sqrt3$.

Vậy $\vec{a}\cdot\vec{b}=-3$, góc giữa hai vectơ bằng $120^\circ$ và $|2\vec{a}-3\vec{b}|=6\sqrt3$.

**Đáp số.** a) $\vec{a}\cdot\vec{b}=-3$, $(\vec{a}, \vec{b})=120^\circ$; b) $6\sqrt3$.
:::

:::exercise
Trong mặt phẳng toạ độ $Oxy$ (đơn vị trên mỗi trục là mét), một vật chuyển động thẳng từ điểm $A(1; 2)$ đến điểm $B(7; 5)$ dưới tác dụng của một lực không đổi $\vec{F}=(3; 4)$ (đơn vị: niutơn).

a) Tính công của lực $\vec{F}$ trên quãng đường đó.

b) Tính góc giữa lực $\vec{F}$ và hướng chuyển động (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** công $W=\vec{F}\cdot\overrightarrow{AB}$; $\cos(\vec{F}, \overrightarrow{AB})=\dfrac{\vec{F}\cdot\overrightarrow{AB}}{|\vec{F}|\cdot AB}$.

**Gợi ý các bước:**
1. Tìm toạ độ vectơ độ dời $\overrightarrow{AB}$.
2. Tính tích vô hướng để được công.
3. Tính $|\vec{F}|$, $AB$, rồi côsin của góc.

::solution
Vectơ độ dời của vật là $\overrightarrow{AB}=(6; 3)$.

a) Gọi $W$ là công của lực $\vec{F}$ (để khỏi trùng với tên điểm $A$). Ta có
$$W=\vec{F}\cdot\overrightarrow{AB}=3\cdot6+4\cdot3=30\ \text{(J)}.$$

b) Ta có $|\vec{F}|=\sqrt{3^2+4^2}=5$ và $AB=\sqrt{6^2+3^2}=\sqrt{45}=3\sqrt5$. Suy ra
$$\cos(\vec{F}, \overrightarrow{AB})=\frac{30}{5\cdot3\sqrt5}=\frac{2}{\sqrt5}\approx0{,}894,$$
nên $(\vec{F}, \overrightarrow{AB})\approx26{,}6^\circ$.

Vậy công của lực là $30$ J và lực hợp với hướng chuyển động một góc khoảng $26{,}6^\circ$.

**Đáp số.** a) $30$ J; b) khoảng $26{,}6^\circ$.
:::

### Mức vận dụng cao

:::exercise
Trong mặt phẳng toạ độ $Oxy$, cho ba điểm $A(1; 4)$, $B(-2; 2)$, $C(4; 3)$. Tìm điểm $M$ trên trục hoành sao cho độ dài của vectơ $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}$ nhỏ nhất, và tìm giá trị nhỏ nhất đó.

::hint
**Kiến thức:** nếu $G$ là trọng tâm tam giác $ABC$ thì $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$ với mọi điểm $M$.

**Gợi ý các bước:**
1. Kiểm tra $A$, $B$, $C$ không thẳng hàng và tìm trọng tâm $G$.
2. Đưa bài toán về tìm $M$ trên trục hoành sao cho $MG$ nhỏ nhất.
3. Gọi $M(x; 0)$, viết $MG^2$ theo $x$ và tìm giá trị nhỏ nhất.

::solution
Ta có $\overrightarrow{AB}=(-3; -2)$, $\overrightarrow{AC}=(3; -1)$ và $(-3)\cdot(-1)-3\cdot(-2)=9\neq0$, nên $A$, $B$, $C$ là ba đỉnh của một tam giác. Trọng tâm $G$ của tam giác có toạ độ
$$x_G=\frac{1+(-2)+4}{3}=1,\qquad y_G=\frac{4+2+3}{3}=3.$$

Với mọi điểm $M$, ta có $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$, nên
$$\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|=3MG.$$

Gọi $M(x; 0)$ trên trục hoành. Khi đó $\overrightarrow{MG}=(1-x; 3)$ và
$$MG^2=(1-x)^2+9\ge9,$$
dấu bằng xảy ra khi và chỉ khi $x=1$. Suy ra $MG\ge3$, và $MG$ nhỏ nhất bằng $3$ khi $M(1; 0)$. Khi đó độ dài cần tìm nhỏ nhất bằng $3\cdot3=9$.

Vậy điểm cần tìm là $M(1; 0)$ và giá trị nhỏ nhất bằng $9$.

**Đáp số.** $M(1; 0)$; giá trị nhỏ nhất bằng $9$.
:::

:::exercise
Một vật đứng yên dưới tác dụng của ba lực $\vec{F_1}$, $\vec{F_2}$, $\vec{F_3}$, tức là $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$. Biết $|\vec{F_1}|=30$ N, $|\vec{F_2}|=40$ N và $|\vec{F_3}|=50$ N.

a) Tính góc giữa hai lực $\vec{F_1}$ và $\vec{F_2}$.

b) Tính góc giữa $\vec{F_1}$ và $\vec{F_3}$, góc giữa $\vec{F_2}$ và $\vec{F_3}$ (làm tròn đến hàng phần mười của độ).

::hint
**Kiến thức:** $\vec{F_3}=-(\vec{F_1}+\vec{F_2})$, nên $|\vec{F_3}|^2=|\vec{F_1}+\vec{F_2}|^2$; tích vô hướng và côsin của góc.

**Gợi ý các bước:**
1. Bình phương $|\vec{F_1}+\vec{F_2}|=50$ để tìm $\vec{F_1}\cdot\vec{F_2}$.
2. Tính $\vec{F_1}\cdot\vec{F_3}=-\vec{F_1}\cdot(\vec{F_1}+\vec{F_2})$ và tương tự cho $\vec{F_2}\cdot\vec{F_3}$.
3. Chia cho tích độ lớn để được côsin.

::solution
Từ $\vec{F_1}+\vec{F_2}+\vec{F_3}=\vec{0}$ ta có $\vec{F_3}=-(\vec{F_1}+\vec{F_2})$.

a) Suy ra $|\vec{F_1}+\vec{F_2}|=|\vec{F_3}|=50$. Bình phương vô hướng, ta được
$$|\vec{F_1}|^2+2\,\vec{F_1}\cdot\vec{F_2}+|\vec{F_2}|^2=2500\Leftrightarrow900+2\,\vec{F_1}\cdot\vec{F_2}+1600=2500\Leftrightarrow\vec{F_1}\cdot\vec{F_2}=0.$$
Hai lực khác $\vec{0}$ nên $\vec{F_1}\perp\vec{F_2}$, góc giữa chúng bằng $90^\circ$.

b) Ta có
$$\vec{F_1}\cdot\vec{F_3}=-\vec{F_1}\cdot(\vec{F_1}+\vec{F_2})=-|\vec{F_1}|^2-\vec{F_1}\cdot\vec{F_2}=-900,$$
$$\cos(\vec{F_1}, \vec{F_3})=\frac{-900}{30\cdot50}=-0{,}6,$$
nên $(\vec{F_1}, \vec{F_3})\approx126{,}9^\circ$.

Tương tự,
$$\vec{F_2}\cdot\vec{F_3}=-\vec{F_1}\cdot\vec{F_2}-|\vec{F_2}|^2=-1600,\qquad\cos(\vec{F_2}, \vec{F_3})=\frac{-1600}{40\cdot50}=-0{,}8,$$
nên $(\vec{F_2}, \vec{F_3})\approx143{,}1^\circ$.

Kiểm tra: $90^\circ+126{,}9^\circ+143{,}1^\circ=360^\circ$. Điều này hợp lí: ba vectơ lực đặt nối đuôi nhau tạo thành một tam giác (có ba cạnh $30$, $40$, $50$), và ba góc giữa chúng là ba góc ngoài của tam giác ấy.

Vậy góc giữa $\vec{F_1}$ và $\vec{F_2}$ là $90^\circ$; góc giữa $\vec{F_1}$ và $\vec{F_3}$ khoảng $126{,}9^\circ$; góc giữa $\vec{F_2}$ và $\vec{F_3}$ khoảng $143{,}1^\circ$.

**Đáp số.** a) $90^\circ$; b) khoảng $126{,}9^\circ$ và $143{,}1^\circ$.
:::

## Lời nhắn cuối

Nếu chỉ được mang theo một điều từ chương này, bạn hãy nhớ: vectơ là một mũi tên, nên mọi phép tính với vectơ đều phải để ý đến hướng. Quy tắc ba điểm cần nối đuôi, quy tắc trừ cần chung gốc, góc giữa hai vectơ cần chung điểm đầu; phần lớn lỗi sai trong chương đều đến từ việc quên một trong ba điều ấy. Khi gặp chỗ còn lấn cấn, bạn có thể đọc lại bài [Tổng và hiệu của hai vectơ](lesson:vector-sum-difference), [Tích vectơ với một số](lesson:scalar-multiplication) hoặc [Tích vô hướng của hai vectơ](lesson:dot-product). Rồi quay lại làm thêm một lượt các bài luyện tập mà lần đầu bạn phải mở gợi ý. Làm lại chính những bài mình từng vấp là cách luyện chắc tay nhất.
