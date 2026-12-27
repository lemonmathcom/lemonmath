---
title: Không gian vectơ và độc lập tuyến tính
description: Định nghĩa không gian vectơ qua các ví dụ quen thuộc, không gian con, tổ hợp tuyến tính và không gian sinh, độc lập và phụ thuộc tuyến tính cùng cách kiểm tra.
minutes: 55
---

:::goals
- Hiểu không gian vectơ là gì qua các ví dụ $\mathbb{R}^n$, ma trận, đa thức và hàm số.
- Kiểm tra một tập con có phải không gian con hay không.
- Biểu diễn một vectơ thành tổ hợp tuyến tính của các vectơ khác, hiểu không gian sinh.
- Xét một hệ vectơ độc lập hay phụ thuộc tuyến tính bằng định nghĩa, bằng định thức và bằng hạng.
:::

Ở lớp 10, vectơ là mũi tên trong mặt phẳng, cộng được với nhau theo quy tắc hình bình hành và nhân được với một số. Đến năm nhất, toán học làm một việc táo bạo: nó quên đi mũi tên, chỉ giữ lại hai phép toán và các quy tắc của chúng. Bất cứ thứ gì cộng được và nhân với số được theo đúng các quy tắc ấy đều gọi là vectơ.

Thoạt nghe thì trừu tượng, nhưng chính sự trừu tượng ấy làm nên sức mạnh. Ma trận, đa thức, hàm số, tín hiệu âm thanh, ảnh số đều trở thành "vectơ", và mọi điều ta biết về vectơ hình học, như phân tích một vectơ theo các phương, đều dùng được cho chúng. Bài này giới thiệu ngôn ngữ ấy và khái niệm quan trọng nhất của nó: **độc lập tuyến tính**.

:::note Bài này trong đề cương
Ứng với các mục không gian vectơ, không gian con và độc lập tuyến tính trong chương 3 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Không gian vectơ

:::definition Không gian vectơ
Một tập $V$ cùng với phép cộng $u+v$ và phép nhân với số thực $ku$ gọi là một **không gian vectơ** nếu, với mọi $u,v,w\in V$ và mọi số $k,l$:
1. $u+v=v+u$ và $(u+v)+w=u+(v+w)$;
2. có vectơ $0$ với $u+0=u$, và mỗi $u$ có vectơ đối $-u$ với $u+(-u)=0$;
3. $k(u+v)=ku+kv$, $(k+l)u=ku+lu$, $k(lu)=(kl)u$ và $1u=u$.
:::

Các ví dụ quan trọng:
- $\mathbb{R}^n$, gồm các bộ $n$ số $(x_1;\dots;x_n)$, cộng và nhân theo từng thành phần.
- $M_{m\times n}$, tập các ma trận cỡ $m\times n$, với phép cộng ma trận và nhân ma trận với số.
- $P_n$, tập các đa thức bậc không quá $n$, với phép cộng đa thức và nhân đa thức với số.
- Tập các hàm số liên tục trên $[a; b]$, với $(f+g)(x)=f(x)+g(x)$ và $(kf)(x)=kf(x)$.

Bạn không cần thuộc từng tiên đề; chúng chỉ nói rằng cộng và nhân với số "hoạt động như ta mong đợi". Điều cần nhớ là trong mọi không gian vectơ đều có vectơ $0$, và các phép toán không đưa ta ra ngoài $V$.

## Không gian con

:::theorem Tiêu chuẩn không gian con
Một tập con khác rỗng $W$ của không gian vectơ $V$ là **không gian con** (tức là tự nó là một không gian vectơ với các phép toán của $V$) khi và chỉ khi:
- $u,v\in W$ kéo theo $u+v\in W$;
- $u\in W$ và $k\in\mathbb{R}$ kéo theo $ku\in W$.
:::

Một hệ quả dùng để loại nhanh: không gian con luôn chứa vectơ $0$ (lấy $k=0$). Trong $\mathbb{R}^3$, các không gian con là: $\{0\}$, các đường thẳng qua gốc, các mặt phẳng qua gốc, và chính $\mathbb{R}^3$. Đường thẳng hay mặt phẳng không đi qua gốc thì không phải không gian con.

:::example Ba tập con, ba câu trả lời
Tập nào sau đây là không gian con của $\mathbb{R}^3$ hay $\mathbb{R}^2$?
$W=\{(x;y;z): x+y-2z=0\}$, $\quad U=\{(x;y;z): x+y=1\}$, $\quad S=\{(x;y): xy\geq0\}$.

**Lời giải.** Với $W$: lấy $u=(x_1;y_1;z_1)$ và $v=(x_2;y_2;z_2)$ thuộc $W$. Khi đó
$$(x_1+x_2)+(y_1+y_2)-2(z_1+z_2)=(x_1+y_1-2z_1)+(x_2+y_2-2z_2)=0,$$
nên $u+v\in W$; tương tự $ku\in W$. Vậy $W$ là không gian con, một mặt phẳng qua gốc.

Với $U$: vectơ $0=(0;0;0)$ không thoả mãn $x+y=1$, nên $U$ không phải không gian con.

Với $S$: $(1;0)$ và $(0;-1)$ đều thuộc $S$, nhưng tổng $(1;-1)$ có $xy=-1<0$. Phép cộng đưa ra ngoài $S$, nên $S$ không phải không gian con.

Vậy chỉ $W$ là không gian con. Tập $S$ chứa gốc và đóng với phép nhân với số, nhưng thiếu tính đóng với phép cộng.
:::

## Tổ hợp tuyến tính và không gian sinh

:::definition Tổ hợp tuyến tính và không gian sinh
Vectơ $u$ là một **tổ hợp tuyến tính** của $v_1,\dots,v_k$ nếu $u=c_1v_1+\dots+c_kv_k$ với các số $c_1,\dots,c_k$ nào đó. Tập mọi tổ hợp tuyến tính của $v_1,\dots,v_k$ là một không gian con, gọi là **không gian sinh** bởi chúng, kí hiệu $\operatorname{span}\{v_1,\dots,v_k\}$.
:::

Hỏi một vectơ có thuộc không gian sinh hay không chính là hỏi một hệ phương trình tuyến tính có nghiệm hay không, với ẩn là các hệ số $c_i$.

:::example Biểu diễn một vectơ
Biểu diễn $u=(1;7;-4)$ thành tổ hợp tuyến tính của $v_1=(1;-3;2)$ và $v_2=(2;-1;1)$, nếu được.

**Lời giải.** Cần tìm $a$, $b$ sao cho $av_1+bv_2=u$, tức là
$$\begin{cases}a+2b=1\\-3a-b=7\\2a+b=-4\end{cases}$$
Từ phương trình đầu, $a=1-2b$. Thay vào phương trình hai: $-3+6b-b=7$, nên $b=2$ và $a=-3$. Kiểm tra phương trình ba: $2(-3)+2=-4$, đúng.

Vậy $u=-3v_1+2v_2$. Ba phương trình mà chỉ hai ẩn, nên đáng lẽ hệ có thể vô nghiệm; việc nó có nghiệm cho biết $u$ nằm đúng trên mặt phẳng sinh bởi $v_1$ và $v_2$.
:::

## Độc lập và phụ thuộc tuyến tính

:::definition Độc lập tuyến tính
Hệ vectơ $v_1,\dots,v_k$ gọi là **độc lập tuyến tính** nếu
$$c_1v_1+\dots+c_kv_k=0\quad\text{kéo theo}\quad c_1=\dots=c_k=0.$$
Ngược lại, nếu có các $c_i$ không đồng thời bằng $0$ thoả mãn đẳng thức ấy, hệ gọi là **phụ thuộc tuyến tính**.
:::

Hệ phụ thuộc tuyến tính khi và chỉ khi có ít nhất một vectơ là tổ hợp tuyến tính của các vectơ còn lại, tức là nó "thừa". Với $k$ vectơ trong $\mathbb{R}^n$, lập ma trận có các vectơ là các hàng (hay các cột): hệ độc lập khi và chỉ khi hạng của ma trận bằng $k$. Riêng khi $k=n$, hệ độc lập khi và chỉ khi định thức khác $0$. Một hệ có nhiều hơn $n$ vectơ trong $\mathbb{R}^n$ luôn phụ thuộc.

:::example Hai hệ ba vectơ
Xét tính độc lập tuyến tính của hệ $(1;2;3)$, $(4;5;6)$, $(7;8;9)$ và của hệ $(1;1;0)$, $(0;1;1)$, $(1;0;1)$.

**Lời giải.** Với hệ thứ nhất:
$$\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=0,$$
nên hệ phụ thuộc tuyến tính. Cụ thể, $(1;2;3)-2(4;5;6)+(7;8;9)=(0;0;0)$: vectơ giữa là trung bình cộng của hai vectơ kia.

Với hệ thứ hai:
$$\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=1\cdot1-1\cdot(0-1)+0=2\neq0,$$
nên hệ độc lập tuyến tính.

Vậy hệ thứ nhất phụ thuộc, hệ thứ hai độc lập. Ba vectơ của hệ thứ nhất nằm trên một mặt phẳng qua gốc, còn ba vectơ của hệ thứ hai "chĩa" ra đủ ba chiều.
:::

:::example Pha trộn thực phẩm theo đúng chỉ tiêu
Giả sử mỗi khẩu phần của ba món ăn cung cấp lượng protein, chất béo và tinh bột (gam) lần lượt là $A=(10;2;20)$, $B=(5;10;5)$, $C=(0;5;30)$. Một chuyên gia dinh dưỡng muốn bữa ăn có đúng $(30;52;100)$ gam. Cần bao nhiêu khẩu phần mỗi món?

**Lời giải.** Cần tìm $a$, $b$, $c$ với $aA+bB+cC=(30;52;100)$:
$$\begin{cases}10a+5b=30\\2a+10b+5c=52\\20a+5b+30c=100\end{cases}$$
Từ phương trình đầu, $b=6-2a$. Thay vào hai phương trình sau:
$$2a+60-20a+5c=52\iff-18a+5c=-8,\qquad20a+30-10a+30c=100\iff10a+30c=70.$$
Từ phương trình cuối, $a=7-3c$; thay vào: $-126+54c+5c=-8$, nên $59c=118$, $c=2$, $a=1$, $b=4$.

Vậy cần $1$ khẩu phần món $A$, $4$ khẩu phần món $B$ và $2$ khẩu phần món $C$. Vì ba vectơ $A$, $B$, $C$ độc lập tuyến tính (định thức bằng $2950\neq0$), mọi chỉ tiêu trong $\mathbb{R}^3$ đều ứng với đúng một bộ số khẩu phần; nếu bộ số ấy có số âm thì chỉ tiêu không thực hiện được trong thực tế.
:::

:::warning Những chỗ hay nhầm
- **Quên kiểm tra vectơ $0$** khi xét không gian con; đó là cách loại nhanh nhất.
- **Nghĩ rằng hai vectơ khác $0$ thì độc lập.** $(1;2)$ và $(2;4)$ đều khác $0$ nhưng tỉ lệ, nên phụ thuộc.
- **Kết luận độc lập khi chỉ tìm được một bộ hệ số bằng $0$.** Bộ toàn số $0$ luôn thoả mãn; phải chứng minh nó là bộ duy nhất.
- **Dùng định thức cho hệ không vuông**, chẳng hạn hai vectơ trong $\mathbb{R}^3$. Khi đó dùng hạng.
:::

## Các dạng bài thường gặp trong đề thi

Chương không gian vectơ là chương "trừu tượng" đầu tiên, nhưng các câu hỏi trong đề thi lại khá quen thuộc. Gần như mọi câu đều quy về một hệ phương trình tuyến tính, và việc của bạn là viết đúng hệ đó.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Kiểm tra không gian con | "$W$ có là không gian con không?" | kiểm tra $0\in W$, đóng với phép cộng và nhân vô hướng; muốn bác bỏ, chỉ cần một phản ví dụ |
| Tổ hợp tuyến tính | "biểu diễn $u$ qua $v_1,\dots,v_k$" | đặt $u=\sum a_iv_i$, giải hệ theo $a_i$ |
| Thuộc bao tuyến tính | "tìm $m$ để $u\in\operatorname{span}\{\dots\}$" | hệ trên có nghiệm, tức $r(A)=r(\overline{A})$ |
| Độc lập tuyến tính | $n$ vectơ trong $\mathbb R^n$ | tính định thức của ma trận các vectơ: khác $0$ là độc lập |
| Độc lập, số vectơ khác $n$ | $k$ vectơ trong $\mathbb R^n$ với $k\neq n$ | tính hạng; độc lập khi hạng bằng $k$; nếu $k>n$ thì chắc chắn phụ thuộc |
| Chứng minh tổng quát | "cho $u$, $v$, $w$ độc lập, chứng minh..." | viết tổ hợp bằng $0$, gom hệ số theo $u$, $v$, $w$, cho từng hệ số bằng $0$ |

:::example Không gian con trong không gian đa thức (đề thi)
Trong $P_2$ (các đa thức bậc không quá $2$), tập nào sau đây là không gian con: $U=\{p: p(1)=0\}$, $V=\{p: p(0)=1\}$, $W=\{p: p(-x)=p(x)\}$?

**Lời giải.** *Tập $U$.* Đa thức $0$ thoả $0(1)=0$. Nếu $p(1)=q(1)=0$ thì $(p+q)(1)=0$ và $(kp)(1)=k\cdot0=0$. Vậy $U$ là không gian con.

*Tập $V$.* Đa thức $0$ có giá trị tại $0$ bằng $0\neq1$, nên $0\notin V$. Vậy $V$ không là không gian con.

*Tập $W$.* Đây là các đa thức chẵn, dạng $a+cx^2$. Tổng của hai đa thức chẵn và tích của một số với đa thức chẵn vẫn chẵn, và đa thức $0$ là chẵn. Vậy $W$ là không gian con.

Kết luận: $U$ và $W$ là không gian con, $V$ thì không. Nhận xét chung: điều kiện "bằng $0$" thường cho không gian con, còn điều kiện "bằng một số khác $0$" thì không, vì tập ấy không chứa vectơ $0$.
:::

:::example Tìm tham số để một vectơ thuộc bao tuyến tính (đề thi)
Cho $v_1=(1;2;1)$, $v_2=(2;1;-1)$ và $u=(1;m;2)$. Tìm $m$ để $u\in\operatorname{span}\{v_1,v_2\}$.

**Lời giải.** Ta cần tìm $a$, $b$ để $u=av_1+bv_2$, tức
$$\begin{cases}a+2b=1\\2a+b=m\\a-b=2\end{cases}$$
Từ phương trình một và ba: $3b=-1$, nên $b=-\frac13$, $a=\frac53$. Thay vào phương trình hai: $m=\frac{10}3-\frac13=3$.

Vậy $m=3$. Về hình học, $\operatorname{span}\{v_1,v_2\}$ là mặt phẳng qua gốc có phương trình $x-y+z=0$ (vectơ pháp tuyến là $v_1\times v_2$), và điều kiện $u$ nằm trên mặt phẳng ấy cũng cho $1-m+2=0$, tức $m=3$. Hai cách cho cùng một kết quả là dấu hiệu tốt để bạn yên tâm.
:::

## Thuật ngữ

:::terms
- không gian vectơ | vector space
- không gian con | subspace
- tổ hợp tuyến tính | linear combination
- không gian sinh | span
- độc lập tuyến tính | linearly independent
- phụ thuộc tuyến tính | linearly dependent
- vectơ không | zero vector
:::

## Tóm tắt

- Không gian vectơ: tập có phép cộng và nhân với số thoả mãn các quy tắc quen thuộc; ví dụ $\mathbb{R}^n$, $M_{m\times n}$, $P_n$, hàm liên tục.
- Không gian con: đóng với cộng và nhân với số; luôn chứa $0$.
- $u\in\operatorname{span}\{v_i\}$ khi và chỉ khi hệ $\sum c_iv_i=u$ có nghiệm.
- Độc lập: $\sum c_iv_i=0$ chỉ khi mọi $c_i=0$; kiểm tra bằng hạng (bằng số vectơ) hoặc định thức (khác $0$).

## Luyện tập

Với bài xét không gian con, bạn hãy thử vectơ $0$ trước, rồi mới kiểm tra tính đóng. Với bài độc lập tuyến tính, hãy nhìn xem có vectơ nào là bội hay tổng của các vectơ khác không.

:::exercise
Tập nào sau đây là không gian con của $\mathbb{R}^3$: $W_1=\{(x;y;z): 2x-y+z=0\}$, $W_2=\{(x;y;z): x=y^2\}$?

::hint
**Kiến thức:** tiêu chuẩn không gian con.

**Gợi ý các bước:**
1. Với $W_1$: kiểm tra tính đóng với phép cộng và nhân với số.
2. Với $W_2$: tìm một vectơ mà bội của nó ra ngoài tập.

::solution
Với $W_1$: nếu $u$, $v$ thoả mãn $2x-y+z=0$ thì tổng và bội của chúng cũng thoả mãn, vì biểu thức là tuyến tính và vế phải bằng $0$. Vậy $W_1$ là không gian con.

Với $W_2$: $u=(1;1;0)\in W_2$ vì $1=1^2$, nhưng $2u=(2;2;0)$ có $2\neq2^2$. Vậy $W_2$ không đóng với phép nhân với số, không phải không gian con.

**Đáp số.** $W_1$ là không gian con; $W_2$ không phải.
:::

:::exercise
Chứng minh tập các ma trận đối xứng cấp $2$ là không gian con của $M_{2\times2}$.

::hint
**Kiến thức:** $A$ đối xứng khi $A^T=A$; $(A+B)^T=A^T+B^T$.

**Gợi ý các bước:**
1. Tập khác rỗng vì chứa ma trận $0$.
2. Kiểm tra tổng và bội.

::solution
Ma trận $0$ đối xứng, nên tập khác rỗng. Nếu $A^T=A$ và $B^T=B$ thì $(A+B)^T=A^T+B^T=A+B$ và $(kA)^T=kA^T=kA$. Vậy tổng và bội của ma trận đối xứng vẫn đối xứng.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Xét tính độc lập tuyến tính của hệ $v_1=(1;2;-1)$, $v_2=(2;1;1)$, $v_3=(3;0;3)$. Nếu phụ thuộc, chỉ ra một hệ thức.

::hint
**Kiến thức:** định thức của ma trận ba vectơ.

**Gợi ý các bước:**
1. Tính định thức.
2. Nếu bằng $0$, giải $av_1+bv_2+cv_3=0$.

::solution
Ta có
$$\begin{vmatrix}1&2&-1\\2&1&1\\3&0&3\end{vmatrix}=1(3-0)-2(6-3)+(-1)(0-3)=3-6+3=0,$$
nên hệ phụ thuộc tuyến tính. Giải $av_1+bv_2+cv_3=0$, ta được một nghiệm $(a;b;c)=(1;-2;1)$: thật vậy $v_1-2v_2+v_3=(1-4+3;2-2+0;-1-2+3)=(0;0;0)$.

**Đáp số.** Phụ thuộc; $v_1-2v_2+v_3=0$.
:::

:::exercise
Tìm $m$ để hệ $(1;1;m)$, $(1;m;1)$, $(m;1;1)$ phụ thuộc tuyến tính.

::hint
**Kiến thức:** ba vectơ trong $\mathbb{R}^3$ phụ thuộc khi và chỉ khi định thức bằng $0$.

**Gợi ý các bước:**
1. Cộng mọi cột vào cột $1$ để có nhân tử $m+2$.
2. Giải định thức bằng $0$.

::solution
Định thức của ba vectơ đã được tính ở bài hệ phương trình: $-(m+2)(m-1)^2$. Nó bằng $0$ khi $m=1$ hoặc $m=-2$.

Với $m=1$, ba vectơ trùng nhau; với $m=-2$, tổng của chúng bằng $(0;0;0)$.

**Đáp số.** $m=1$ hoặc $m=-2$.
:::

:::exercise
Trong $P_2$, biểu diễn $p(x)=3+2x+x^2$ thành tổ hợp tuyến tính của $1$, $1+x$, $1+x+x^2$.

::hint
**Kiến thức:** đồng nhất hệ số các luỹ thừa của $x$.

**Gợi ý các bước:**
1. Viết $p=a\cdot1+b(1+x)+c(1+x+x^2)$.
2. So hệ số của $x^2$, $x$ và hệ số tự do.

::solution
Viết $3+2x+x^2=a+b(1+x)+c(1+x+x^2)=(a+b+c)+(b+c)x+cx^2$. So hệ số: $c=1$; $b+c=2$ nên $b=1$; $a+b+c=3$ nên $a=1$.

Vậy $p=1\cdot1+1\cdot(1+x)+1\cdot(1+x+x^2)$.

**Đáp số.** $p=1+(1+x)+(1+x+x^2)$.
:::

:::exercise
Cho $u$, $v$, $w$ độc lập tuyến tính. Chứng minh $u+v$, $v+w$, $w+u$ cũng độc lập tuyến tính.

::hint
**Kiến thức:** định nghĩa độc lập tuyến tính.

**Gợi ý các bước:**
1. Giả sử $a(u+v)+b(v+w)+c(w+u)=0$; gom theo $u$, $v$, $w$.
2. Dùng tính độc lập của $u$, $v$, $w$ để có một hệ phương trình.

::solution
Giả sử $a(u+v)+b(v+w)+c(w+u)=0$. Gom lại: $(a+c)u+(a+b)v+(b+c)w=0$. Vì $u$, $v$, $w$ độc lập nên
$$a+c=0,\qquad a+b=0,\qquad b+c=0.$$
Cộng ba phương trình: $2(a+b+c)=0$, nên $a+b+c=0$. Trừ lần lượt từng phương trình được $b=0$, $c=0$, $a=0$.

Vậy hệ $u+v$, $v+w$, $w+u$ độc lập tuyến tính.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Tập $W=\{(x;y;z)\in\mathbb R^3: xy=0\}$ có là không gian con của $\mathbb R^3$ không?

::hint
**Kiến thức:** không gian con phải đóng với phép cộng; để bác bỏ, chỉ cần một phản ví dụ.

**Các bước:**
1. Chọn hai vectơ trong $W$, một có $x=0$, một có $y=0$.
2. Kiểm tra tổng của chúng.

::solution
Hai vectơ $(1;0;0)$ và $(0;1;0)$ đều thuộc $W$ vì $1\cdot0=0$ và $0\cdot1=0$. Nhưng tổng $(1;1;0)$ có $xy=1\neq0$, nên không thuộc $W$. Vậy $W$ không đóng với phép cộng. Về hình học, $W$ là hợp của hai mặt phẳng $x=0$ và $y=0$, và hợp của hai không gian con thường không là không gian con.

**Đáp số.** Không.
:::

:::exercise
Cho $u$, $v$ độc lập tuyến tính. Tìm $m$ để hai vectơ $u+mv$ và $mu+v$ độc lập tuyến tính.

::hint
**Kiến thức:** viết tổ hợp tuyến tính bằng $0$, gom hệ số theo $u$, $v$, dùng tính độc lập của $u$, $v$.

**Các bước:**
1. Giả sử $a(u+mv)+b(mu+v)=0$, gom theo $u$ và $v$.
2. Hệ thuần nhất theo $a$, $b$ chỉ có nghiệm $0$ khi định thức khác $0$.

::solution
Ta có $(a+mb)u+(ma+b)v=0$. Vì $u$, $v$ độc lập, $a+mb=0$ và $ma+b=0$. Hệ này chỉ có nghiệm $a=b=0$ khi và chỉ khi $\begin{vmatrix}1&m\\m&1\end{vmatrix}=1-m^2\neq0$. Với $m=1$, hai vectơ trùng nhau; với $m=-1$, chúng đối nhau.

**Đáp số.** $m\neq\pm1$.
:::

:::exercise Vận dụng
Một ly sinh tố pha từ chuối và sữa chua. Giả sử mỗi phần chuối có $1$ g protein và $27$ g tinh bột, mỗi phần sữa chua có $10$ g protein và $15$ g tinh bột. Một vận động viên muốn ly sinh tố có đúng $22$ g protein và $84$ g tinh bột. Cần bao nhiêu phần mỗi loại?

::hint
**Kiến thức:** biểu diễn vectơ $(22;84)$ thành tổ hợp tuyến tính của $(1;27)$ và $(10;15)$.

**Gợi ý các bước:**
1. Lập hệ $a+10b=22$, $27a+15b=84$.
2. Thế $a=22-10b$.

::solution
Cần $a(1;27)+b(10;15)=(22;84)$, tức là $a+10b=22$ và $27a+15b=84$. Thế $a=22-10b$ vào phương trình sau:
$$27(22-10b)+15b=84\iff594-255b=84\iff b=2.$$
Do đó $a=2$.

Vậy cần $2$ phần chuối và $2$ phần sữa chua. Hai vectơ dinh dưỡng độc lập tuyến tính, nên mọi chỉ tiêu (protein; tinh bột) đều có đúng một cách pha, miễn là các số tìm được không âm.

**Đáp số.** $2$ phần chuối, $2$ phần sữa chua.
:::

:::exercise Thử thách
Trong không gian các hàm số trên $\mathbb{R}$, chứng minh ba hàm $e^x$, $e^{2x}$, $e^{3x}$ độc lập tuyến tính.

::hint
**Kiến thức:** nếu một tổ hợp tuyến tính bằng hàm $0$ thì mọi đạo hàm của nó cũng bằng $0$; định thức Vandermonde.

**Gợi ý các bước:**
1. Giả sử $ae^x+be^{2x}+ce^{3x}=0$ với mọi $x$; đạo hàm hai lần.
2. Thay $x=0$ được một hệ ba phương trình với ma trận Vandermonde.

::solution
Giả sử $ae^x+be^{2x}+ce^{3x}=0$ với mọi $x$. Đạo hàm một lần và hai lần:
$$ae^x+2be^{2x}+3ce^{3x}=0,\qquad ae^x+4be^{2x}+9ce^{3x}=0.$$
Thay $x=0$ vào cả ba đẳng thức:
$$a+b+c=0,\qquad a+2b+3c=0,\qquad a+4b+9c=0.$$
Ma trận hệ số là ma trận Vandermonde với $1$, $2$, $3$, có định thức $(2-1)(3-1)(3-2)=2\neq0$. Do đó hệ chỉ có nghiệm $a=b=c=0$.

Vậy ba hàm độc lập tuyến tính. Cách làm tương tự cho thấy $e^{k_1x},\dots,e^{k_nx}$ với các $k_i$ khác nhau luôn độc lập, điều rất quan trọng khi giải phương trình vi phân.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Tập nào sau đây là không gian con của $\mathbb{R}^2$?
A. $\{(x;y): x+y=1\}$.
B. $\{(x;0): x\in\mathbb{R}\}$.
C. $\{(x;y): x\geq0\}$.
D. $\{(x;y): y=x^2\}$.
::key B
Trục hoành là đường thẳng qua gốc. Phương án A không chứa $0$; phương án C không đóng với phép nhân với $-1$; phương án D không đóng với phép cộng.

::mc TH
Hệ vectơ nào sau đây phụ thuộc tuyến tính?
A. $(1;0)$, $(0;1)$.
B. $(1;1)$, $(1;-1)$.
C. $(2;1)$, $(1;2)$.
D. $(1;2)$, $(2;4)$.
::key D
$(2;4)=2(1;2)$.

::mc TH
Viết $(3;5)=a(1;1)+b(1;2)$. Khi đó $(a;b)$ bằng
A. $(2;1)$.
B. $(3;5)$.
C. $(1;2)$.
D. $(5;3)$.
::key C
$a+b=3$ và $a+2b=5$ cho $b=2$, $a=1$.

::mc VD
Hai vectơ $(1;m)$ và $(m;4)$ phụ thuộc tuyến tính khi
A. $m=\pm2$.
B. $m=4$.
C. $m=0$.
D. $m=\pm4$.
::key A
$\begin{vmatrix}1&m\\m&4\end{vmatrix}=4-m^2=0$.

::tf NB TH TH VD
Cho $u=(1;0;1)$, $v=(0;1;1)$, $w=(1;1;2)$. Xét tính đúng sai của các mệnh đề sau:
a) $w=u+v$.
b) Hệ $u$, $v$, $w$ độc lập tuyến tính.
c) Hệ $u$, $v$ độc lập tuyến tính.
d) Vectơ $(2;3;5)$ thuộc $\operatorname{span}\{u,v\}$.
::key Đ S Đ Đ
a) Đúng. b) Sai: suy ra từ a). c) Đúng: hai vectơ không tỉ lệ. d) Đúng: $2u+3v=(2;3;5)$.

::sa TH
Viết $(5;7)=a(1;1)+b(1;2)$. Tìm $a$.
::key 3
$a+b=5$ và $a+2b=7$ cho $b=2$, $a=3$.

::sa VD
Một ly nước cam pha từ hai loại nước ép. Giả sử mỗi phần loại thứ nhất có $(2;30)$ (mg vitamin C; kcal), mỗi phần loại thứ hai có $(5;20)$. Muốn ly nước có đúng $(14;100)$, cần bao nhiêu phần loại thứ hai?
::key 2
$2a+5b=14$ và $30a+20b=100$ cho $a=2$, $b=2$.
:::
