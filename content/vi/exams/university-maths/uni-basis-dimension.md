---
title: Cơ sở, số chiều và đổi toạ độ
description: Cơ sở và số chiều của không gian vectơ, toạ độ của vectơ theo một cơ sở, ma trận chuyển cơ sở, cơ sở của không gian sinh và của không gian nghiệm hệ thuần nhất.
minutes: 55
---

:::goals
- Kiểm tra một hệ vectơ có phải cơ sở hay không, và biết số chiều của các không gian quen thuộc.
- Tìm toạ độ của một vectơ theo một cơ sở cho trước.
- Dùng ma trận chuyển cơ sở để đổi toạ độ giữa hai cơ sở.
- Tìm cơ sở và số chiều của không gian sinh bởi một hệ vectơ và của không gian nghiệm hệ thuần nhất.
:::

Muốn chỉ đường cho một người lạ, bạn có thể nói "đi về hướng đông $300$ m rồi về hướng bắc $400$ m", hoặc "đi dọc phố này $500$ m". Cùng một điểm đến, nhưng hai cách mô tả dùng hai hệ trục khác nhau. Đại số tuyến tính gọi một hệ trục như thế là một **cơ sở**, và các con số $300$, $400$ là **toạ độ** theo cơ sở ấy.

Bài này trả lời ba câu hỏi. Một không gian vectơ cần ít nhất bao nhiêu vectơ để mô tả mọi vectơ của nó? Đó là **số chiều**, một con số đo "độ lớn" thật sự của không gian. Khi đã có một cơ sở, toạ độ của một vectơ được tìm thế nào? Và khi đổi sang cơ sở khác, toạ độ thay đổi theo quy luật gì?

:::note Bài này trong đề cương
Ứng với các mục cơ sở, số chiều, toạ độ và đổi cơ sở trong chương 3 của học phần Đại số; ở MIT thuộc 18.06.
:::

## Cơ sở và số chiều

:::definition Cơ sở và số chiều
Một hệ vectơ $\{e_1,\dots,e_n\}$ của không gian vectơ $V$ là một **cơ sở** của $V$ nếu nó vừa độc lập tuyến tính vừa sinh ra $V$. Mọi cơ sở của $V$ có cùng số vectơ; số ấy gọi là **số chiều** của $V$, kí hiệu $\dim V$.
:::

Cơ sở là một hệ "vừa đủ": bớt đi một vectơ thì không sinh ra được $V$ nữa, thêm vào một vectơ thì hệ phụ thuộc. Một số cơ sở và số chiều cần nhớ:
- $\mathbb{R}^n$: cơ sở chính tắc $e_1=(1;0;\dots;0)$, ..., $e_n=(0;\dots;0;1)$, nên $\dim\mathbb{R}^n=n$.
- $P_n$: cơ sở $1,x,x^2,\dots,x^n$, nên $\dim P_n=n+1$.
- $M_{m\times n}$: các ma trận có một phần tử bằng $1$, còn lại bằng $0$, nên $\dim M_{m\times n}=mn$.

Trong không gian $n$ chiều, một hệ gồm đúng $n$ vectơ là cơ sở khi và chỉ khi nó độc lập tuyến tính, và cũng khi và chỉ khi nó sinh ra không gian. Vì thế, để kiểm tra $n$ vectơ trong $\mathbb{R}^n$ có phải cơ sở không, chỉ cần tính một định thức.

## Toạ độ theo một cơ sở

:::theorem Toạ độ
Nếu $\{e_1,\dots,e_n\}$ là cơ sở của $V$ thì mỗi $x\in V$ viết được **duy nhất** dưới dạng $x=c_1e_1+\dots+c_ne_n$. Bộ số $(c_1;\dots;c_n)$ gọi là **toạ độ** của $x$ theo cơ sở ấy.
:::

Tính duy nhất đến từ tính độc lập: nếu có hai cách viết thì hiệu của chúng là một tổ hợp bằng $0$, nên mọi hệ số của hiệu phải bằng $0$.

:::example Kiểm tra cơ sở và tìm toạ độ
Chứng minh $B=\{(1;1;0),(0;1;1),(1;0;1)\}$ là một cơ sở của $\mathbb{R}^3$ và tìm toạ độ của $x=(2;3;5)$ theo $B$.

**Lời giải.** Định thức của ba vectơ bằng $2\neq0$ (đã tính ở bài trước), nên chúng độc lập tuyến tính. Ba vectơ độc lập trong không gian ba chiều là một cơ sở.

Tìm $a$, $b$, $c$ với $a(1;1;0)+b(0;1;1)+c(1;0;1)=(2;3;5)$:
$$a+c=2,\qquad a+b=3,\qquad b+c=5.$$
Cộng ba phương trình: $2(a+b+c)=10$, nên $a+b+c=5$. Lần lượt trừ: $b=5-2=3$, $c=5-3=2$, $a=5-5=0$.

Vậy toạ độ của $x$ theo $B$ là $(0;3;2)$. Kiểm tra: $3(0;1;1)+2(1;0;1)=(2;3;5)$.
:::

## Ma trận chuyển cơ sở

:::theorem Công thức đổi toạ độ
Cho hai cơ sở $B$ và $B'$ của $V$. Gọi $P$ là ma trận có các cột là toạ độ của các vectơ trong $B'$ theo $B$; $P$ gọi là **ma trận chuyển** từ $B$ sang $B'$. Khi đó, với mọi $x$:
$$[x]_B=P\,[x]_{B'},\qquad [x]_{B'}=P^{-1}[x]_B.$$
:::

Nói cách khác, biết toạ độ theo cơ sở mới thì nhân với $P$ để được toạ độ theo cơ sở cũ; chiều ngược lại cần $P^{-1}$. Ma trận chuyển luôn khả nghịch vì các cột của nó độc lập tuyến tính. Khi $B$ là cơ sở chính tắc của $\mathbb{R}^n$, cột của $P$ chính là các vectơ của $B'$.

:::example Toạ độ theo hướng đường phố
Trên bản đồ, một điểm được ghi theo toạ độ đông–bắc $(x;y)$ (mét). Một khu phố có các con đường chạy theo hướng các vectơ đơn vị $e'_1=\left(\frac35;\frac45\right)$ (dọc phố) và $e'_2=\left(-\frac45;\frac35\right)$ (ngang phố). Một cửa hàng ở vị trí $(100;200)$. Hỏi từ gốc, phải đi dọc phố bao nhiêu mét rồi rẽ ngang bao nhiêu mét?

**Lời giải.** Ma trận chuyển từ cơ sở chính tắc sang $B'=\{e'_1,e'_2\}$ có các cột là $e'_1$, $e'_2$:
$$P=\begin{pmatrix}\frac35&-\frac45\\\frac45&\frac35\end{pmatrix}.$$
Hai cột vuông góc và có độ dài $1$, nên $P^{-1}=P^T$ (bạn có thể kiểm tra $P^TP=I$). Do đó
$$[x]_{B'}=P^T\begin{pmatrix}100\\200\end{pmatrix}=\begin{pmatrix}\frac35\cdot100+\frac45\cdot200\\-\frac45\cdot100+\frac35\cdot200\end{pmatrix}=\begin{pmatrix}220\\40\end{pmatrix}.$$

Vậy phải đi dọc phố $220$ m rồi rẽ ngang $40$ m. Khoảng cách tới gốc vẫn là $\sqrt{220^2+40^2}=\sqrt{100^2+200^2}\approx224$ m, vì đổi sang một hệ trục vuông góc khác không làm thay đổi độ dài.
:::

## Cơ sở của không gian sinh và không gian nghiệm

Số chiều của $\operatorname{span}\{v_1,\dots,v_k\}$ bằng hạng của ma trận có các hàng là $v_1,\dots,v_k$. Để tìm một cơ sở, khử Gauss rồi lấy các hàng khác $0$, hoặc chọn ra các vectơ ban đầu ứng với chúng.

Với hệ thuần nhất $AX=0$ gồm $n$ ẩn, tập nghiệm là một không gian con của $\mathbb{R}^n$ có số chiều bằng $n-r(A)$, đúng bằng số ẩn tự do. Một cơ sở của nó gồm các nghiệm có được bằng cách lần lượt cho một ẩn tự do bằng $1$, các ẩn tự do còn lại bằng $0$.

:::example Hai không gian con của $\mathbb{R}^4$
Tìm cơ sở và số chiều của $U=\operatorname{span}\{v_1,v_2,v_3,v_4\}$ với $v_1=(1;2;0;1)$, $v_2=(2;4;1;3)$, $v_3=(1;2;1;2)$, $v_4=(0;0;1;1)$, và của không gian nghiệm $W$ của hệ $\begin{cases}x_1+2x_2-x_3+x_4=0\\2x_1+4x_2-x_3+3x_4=0\end{cases}$

**Lời giải.** Với $U$, nhìn kĩ thấy $v_3=v_2-v_1$ và $v_4=v_3-v_1=v_2-2v_1$. Hai vectơ $v_1$, $v_2$ không tỉ lệ nên độc lập. Do đó $\{v_1,v_2\}$ là một cơ sở và $\dim U=2$.

Với $W$, khử: lấy phương trình hai trừ hai lần phương trình đầu được $x_3+x_4=0$. Đặt $x_2=s$, $x_4=t$ là ẩn tự do; ta có $x_3=-t$ và $x_1=-2s+x_3-x_4=-2s-2t$. Do đó
$$(x_1;x_2;x_3;x_4)=s(-2;1;0;0)+t(-2;0;-1;1).$$

Vậy $\dim U=2$ với cơ sở $\{v_1,v_2\}$, và $\dim W=4-2=2$ với cơ sở $\{(-2;1;0;0),(-2;0;-1;1)\}$. Cả hai đều là "mặt phẳng" trong không gian bốn chiều.
:::

:::warning Những chỗ hay nhầm
- **Nhầm thứ tự trong công thức đổi toạ độ.** Ma trận chuyển $P$ đổi toạ độ **mới** thành toạ độ **cũ**: $[x]_B=P[x]_{B'}$.
- **Nghĩ rằng $\dim P_n=n$.** Đa thức bậc không quá $n$ có $n+1$ hệ số, nên $\dim P_n=n+1$.
- **Lấy các hàng của dạng bậc thang làm cơ sở cho không gian nghiệm.** Các hàng ấy sinh ra không gian hàng; cơ sở của không gian nghiệm phải tìm từ các ẩn tự do.
- **Quên rằng thứ tự các vectơ trong cơ sở quan trọng** đối với toạ độ: đổi thứ tự cơ sở thì đổi thứ tự toạ độ.
:::

## Các dạng bài thường gặp trong đề thi

Cơ sở và số chiều là trái tim của chương không gian vectơ. Câu hỏi trong đề thi thường xoay quanh việc "tìm một cơ sở và số chiều" của một không gian cho dưới nhiều hình thức khác nhau, nên bạn cần biết cách chuyển mỗi hình thức về một ma trận.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Không gian sinh bởi các vectơ | $\operatorname{span}\{v_1,\dots,v_k\}$ | xếp các vectơ thành hàng, đưa về bậc thang; các hàng khác $0$ là một cơ sở |
| Không gian nghiệm | $\{x: Ax=0\}$ | giải hệ, mỗi ẩn tự do cho một vectơ cơ sở; số chiều bằng số ẩn trừ $r(A)$ |
| Không gian cho bằng điều kiện | đa thức, ma trận có ràng buộc | viết phần tử tổng quát theo các tham số tự do, tách thành tổ hợp tuyến tính |
| Toạ độ, ma trận chuyển | "toạ độ theo cơ sở $B$" | giải hệ, hoặc dùng $[x]_B=P^{-1}[x]_E$ |
| Bổ sung thành cơ sở | "bổ sung để được cơ sở của $\mathbb R^n$" | thêm các vectơ chính tắc phù hợp, kiểm tra định thức khác $0$ |
| Tổng và giao | $U+V$, $U\cap V$ | $U+V$ sinh bởi hợp hai cơ sở; dùng $\dim(U+V)=\dim U+\dim V-\dim(U\cap V)$ |

:::example Tổng và giao của hai không gian con (đề thi)
Cho $U=\operatorname{span}\{(1;0;1),(0;1;1)\}$ và $V=\operatorname{span}\{(1;1;0),(1;2;1)\}$ trong $\mathbb R^3$. Tìm số chiều của $U+V$ và một cơ sở của $U\cap V$.

**Lời giải.** Mỗi không gian là một mặt phẳng qua gốc. Tích có hướng của hai vectơ sinh cho vectơ pháp tuyến: $U$ có phương trình $x+y-z=0$, $V$ có phương trình $x-y+z=0$.

Hai mặt phẳng khác nhau, nên $U+V$ chứa thực sự $U$, do đó $\dim(U+V)=3$, tức $U+V=\mathbb R^3$. Theo công thức số chiều:
$$\dim(U\cap V)=\dim U+\dim V-\dim(U+V)=2+2-3=1.$$
Giải hệ $x+y-z=0$, $x-y+z=0$: cộng lại được $x=0$, rồi $y=z$. Vậy $U\cap V=\operatorname{span}\{(0;1;1)\}$.

Kết luận: $\dim(U+V)=3$, và $U\cap V$ có cơ sở $\{(0;1;1)\}$, chính là giao tuyến của hai mặt phẳng.
:::

:::example Bổ sung thành một cơ sở (đề thi)
Bổ sung hệ $u_1=(1;2;0;1)$, $u_2=(0;1;1;0)$ thành một cơ sở của $\mathbb R^4$.

**Lời giải.** Hai vectơ không tỉ lệ nên độc lập. Ta thử thêm $e_3=(0;0;1;0)$ và $e_4=(0;0;0;1)$, rồi xét định thức của ma trận có bốn hàng là bốn vectơ:
$$\begin{vmatrix}1&2&0&1\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{vmatrix}=1\cdot1\cdot1\cdot1=1\neq0,$$
vì đây là ma trận tam giác trên.

Vậy $\{u_1,u_2,e_3,e_4\}$ là một cơ sở của $\mathbb R^4$. Mẹo chọn: nhìn vị trí phần tử đầu tiên khác $0$ (phần tử "trụ") của các vectơ đã có, ở đây là cột một và cột hai, rồi thêm các vectơ chính tắc ứng với các cột còn thiếu.
:::

## Thuật ngữ

:::terms
- cơ sở | basis
- cơ sở chính tắc | standard basis
- số chiều | dimension
- toạ độ | coordinates
- ma trận chuyển cơ sở | change-of-basis matrix
- không gian nghiệm | solution space
- không gian hàng | row space
:::

## Tóm tắt

- Cơ sở: độc lập tuyến tính và sinh ra $V$; số vectơ của nó là $\dim V$.
- $\dim\mathbb{R}^n=n$, $\dim P_n=n+1$, $\dim M_{m\times n}=mn$.
- Toạ độ theo cơ sở là duy nhất; tìm bằng cách giải hệ phương trình.
- $[x]_B=P[x]_{B'}$, với $P$ có các cột là toạ độ của $B'$ theo $B$.
- $\dim\operatorname{span}=$ hạng; không gian nghiệm của $AX=0$ có số chiều $n-r(A)$.

## Luyện tập

Với bài tìm toạ độ, sau khi giải xong hãy nhân ngược lại để kiểm tra. Với bài cơ sở, hãy đếm số vectơ so với số chiều trước khi tính toán.

:::exercise
Chứng minh $\{1,1+x,(1+x)^2\}$ là một cơ sở của $P_2$ và tìm toạ độ của $p(x)=2-x+3x^2$ theo cơ sở ấy.

::hint
**Kiến thức:** ba vectơ trong không gian ba chiều là cơ sở khi chúng độc lập; đồng nhất hệ số.

**Gợi ý các bước:**
1. Viết $p=a+b(1+x)+c(1+2x+x^2)$.
2. So hệ số $x^2$, $x$, hệ số tự do; cách giải duy nhất chứng tỏ hệ là cơ sở.

::solution
Viết $2-x+3x^2=a+b(1+x)+c(1+2x+x^2)=(a+b+c)+(b+2c)x+cx^2$. So hệ số: $c=3$; $b+2c=-1$ nên $b=-7$; $a+b+c=2$ nên $a=6$.

Hệ luôn giải được duy nhất với mọi $p$ (ma trận hệ số tam giác với đường chéo khác $0$), nên ba đa thức sinh ra $P_2$ và độc lập; chúng là một cơ sở. Toạ độ của $p$ là $(6;-7;3)$.

Thú vị là $6=p(-1)$, $-7=p'(-1)$ và $3=\dfrac{p''(-1)}{2}$: đây chính là khai triển Taylor của $p$ tại $x=-1$.

**Đáp số.** $(6;-7;3)$.
:::

:::exercise
Tìm số chiều và một cơ sở của $W=\{(x;y;z;t): x+y+z+t=0\}$.

::hint
**Kiến thức:** không gian nghiệm của một phương trình thuần nhất bốn ẩn.

**Gợi ý các bước:**
1. Hạng bằng $1$, nên có $3$ ẩn tự do.
2. Đặt $y$, $z$, $t$ tự do.

::solution
$W$ là không gian nghiệm của một phương trình, hạng $1$, nên $\dim W=4-1=3$. Đặt $y=s$, $z=u$, $t=v$, ta có $x=-s-u-v$, và
$$(x;y;z;t)=s(-1;1;0;0)+u(-1;0;1;0)+v(-1;0;0;1).$$

**Đáp số.** $\dim W=3$; cơ sở $\{(-1;1;0;0),(-1;0;1;0),(-1;0;0;1)\}$.
:::

:::exercise
Tìm số chiều của không gian sinh bởi $(1;1;1)$, $(1;2;3)$, $(2;3;4)$.

::hint
**Kiến thức:** số chiều bằng hạng.

**Gợi ý các bước:**
1. Nhận ra vectơ thứ ba bằng tổng hai vectơ đầu.
2. Hai vectơ đầu không tỉ lệ.

::solution
Ta có $(2;3;4)=(1;1;1)+(1;2;3)$, còn $(1;1;1)$ và $(1;2;3)$ không tỉ lệ. Do đó hạng bằng $2$ và không gian sinh có số chiều $2$, là một mặt phẳng qua gốc.

**Đáp số.** $2$.
:::

:::exercise
Cho cơ sở $B=\{u_1=(1;2),u_2=(3;5)\}$ của $\mathbb{R}^2$. Dùng ma trận chuyển, tìm toạ độ của $x=(4;7)$ theo $B$.

::hint
**Kiến thức:** $[x]_B=P^{-1}x$ với $P$ có các cột là $u_1$, $u_2$.

**Gợi ý các bước:**
1. $P=\begin{pmatrix}1&3\\2&5\end{pmatrix}$, $\det P=-1$.
2. Tính $P^{-1}$ rồi nhân.

::solution
Ta có $P=\begin{pmatrix}1&3\\2&5\end{pmatrix}$, $\det P=5-6=-1$, nên $P^{-1}=\begin{pmatrix}-5&3\\2&-1\end{pmatrix}$. Do đó
$$[x]_B=\begin{pmatrix}-5&3\\2&-1\end{pmatrix}\begin{pmatrix}4\\7\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}.$$
Kiểm tra: $u_1+u_2=(4;7)$.

**Đáp số.** $(1;1)$.
:::

:::exercise
Tìm số chiều và một cơ sở của không gian các ma trận đối xứng cấp $2$.

::hint
**Kiến thức:** ma trận đối xứng cấp $2$ có dạng $\begin{pmatrix}a&b\\b&c\end{pmatrix}$.

**Gợi ý các bước:**
1. Tách theo $a$, $b$, $c$.
2. Kiểm tra ba ma trận thu được độc lập.

::solution
Mọi ma trận đối xứng cấp $2$ viết được
$$\begin{pmatrix}a&b\\b&c\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+c\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$
Ba ma trận này sinh ra không gian, và tổ hợp bằng ma trận $0$ chỉ khi $a=b=c=0$, nên chúng độc lập.

**Đáp số.** Số chiều bằng $3$, với cơ sở là ba ma trận trên.
:::

:::exercise
Ma trận chuyển từ cơ sở chính tắc $E$ của $\mathbb{R}^2$ sang cơ sở $B=\{(1;1),(1;-1)\}$ là gì? Tìm toạ độ của $(5;1)$ theo $B$.

::hint
**Kiến thức:** cột của ma trận chuyển là các vectơ của $B$.

**Gợi ý các bước:**
1. $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
2. Giải $a+b=5$, $a-b=1$.

::solution
Ma trận chuyển là $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Toạ độ $(a;b)$ của $(5;1)$ thoả mãn $P\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}5\\1\end{pmatrix}$, tức là $a+b=5$, $a-b=1$, nên $a=3$, $b=2$.

**Đáp số.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; toạ độ $(3;2)$.
:::

:::exercise
Tìm một cơ sở và số chiều của không gian nghiệm của hệ $\begin{cases}x+2y-z+t=0\\2x+4y+z-t=0\end{cases}$

::hint
**Kiến thức:** số chiều không gian nghiệm bằng số ẩn trừ hạng của ma trận hệ số; mỗi ẩn tự do cho một vectơ cơ sở.

**Các bước:**
1. Khử bằng $h_2-2h_1$.
2. Chọn ẩn tự do, lần lượt cho mỗi ẩn bằng $1$, các ẩn tự do khác bằng $0$.

::solution
Sau $h_2-2h_1$: $3z-3t=0$, tức $z=t$. Từ phương trình đầu: $x=-2y+z-t=-2y$. Chọn $y=s$, $t=r$ tự do:
$$(x;y;z;t)=s(-2;1;0;0)+r(0;0;1;1).$$
Hạng bằng $2$, có $4$ ẩn, nên số chiều bằng $2$.

**Đáp số.** Số chiều $2$, một cơ sở là $\{(-2;1;0;0),(0;0;1;1)\}$.
:::

:::exercise
Tìm số chiều và một cơ sở của $W=\{p\in P_3: p(1)=p(-1)=0\}$.

::hint
**Kiến thức:** đa thức nhận $1$ và $-1$ làm nghiệm thì chia hết cho $x^2-1$.

**Các bước:**
1. Viết $p(x)=(x^2-1)(a+bx)$.
2. Khai triển, tách theo $a$ và $b$.

::solution
Vì $p(1)=p(-1)=0$, $p$ chia hết cho $(x-1)(x+1)=x^2-1$, và $p$ có bậc không quá $3$, nên $p(x)=(x^2-1)(a+bx)=a(x^2-1)+b(x^3-x)$. Hai đa thức $x^2-1$ và $x^3-x$ có bậc khác nhau nên độc lập tuyến tính.

**Đáp số.** $\dim W=2$, một cơ sở là $\{x^2-1,\ x^3-x\}$.
:::

:::exercise Vận dụng
Với khu phố trong ví dụ (dọc phố $e'_1=\left(\frac35;\frac45\right)$, ngang phố $e'_2=\left(-\frac45;\frac35\right)$), một người đi dọc phố $100$ m rồi rẽ ngược hướng ngang phố $50$ m, tức là toạ độ theo khu phố là $(100;-50)$. Hỏi người ấy đang ở vị trí đông–bắc nào?

::hint
**Kiến thức:** $[x]_E=P[x]_{B'}$.

**Gợi ý các bước:**
1. Nhân $P$ với $(100;-50)$.
2. Kiểm tra độ dài được bảo toàn.

::solution
Ta có
$$[x]_E=P\begin{pmatrix}100\\-50\end{pmatrix}=\begin{pmatrix}\frac35\cdot100-\frac45\cdot(-50)\\\frac45\cdot100+\frac35\cdot(-50)\end{pmatrix}=\begin{pmatrix}100\\50\end{pmatrix}.$$

Vậy người ấy ở vị trí $100$ m về phía đông và $50$ m về phía bắc. Kiểm tra: $\sqrt{100^2+50^2}=\sqrt{100^2+(-50)^2}$, độ dài không đổi.

**Đáp số.** $(100;50)$.
:::

:::exercise Thử thách
Chứng minh rằng hai mặt phẳng phân biệt đi qua gốc toạ độ trong $\mathbb{R}^3$ luôn cắt nhau theo một đường thẳng qua gốc.

::hint
**Kiến thức:** bốn vectơ trong $\mathbb{R}^3$ luôn phụ thuộc tuyến tính.

**Gợi ý các bước:**
1. Lấy cơ sở $\{u_1,u_2\}$ của mặt phẳng thứ nhất và $\{w_1,w_2\}$ của mặt phẳng thứ hai.
2. Từ một hệ thức phụ thuộc giữa bốn vectơ, dựng một vectơ khác $0$ thuộc cả hai mặt phẳng.

::solution
Gọi $\{u_1,u_2\}$ là cơ sở của mặt phẳng $U$ và $\{w_1,w_2\}$ là cơ sở của mặt phẳng $W$. Bốn vectơ trong $\mathbb{R}^3$ phụ thuộc tuyến tính, nên có các số không đồng thời bằng $0$ với
$$a_1u_1+a_2u_2+b_1w_1+b_2w_2=0.$$
Đặt $v=a_1u_1+a_2u_2=-(b_1w_1+b_2w_2)$. Vectơ $v$ thuộc cả $U$ lẫn $W$. Nếu $v=0$ thì $a_1=a_2=0$ (vì $u_1$, $u_2$ độc lập) và $b_1=b_2=0$, mâu thuẫn. Vậy $v\neq0$, và đường thẳng qua gốc theo phương $v$ nằm trong cả hai mặt phẳng.

Giao của $U$ và $W$ là không gian con chứa $v$; nó không thể là cả mặt phẳng vì $U\neq W$. Do đó giao chính là đường thẳng ấy.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
Số chiều của $\mathbb{R}^4$ là
A. $1$.
B. $2$.
C. $4$.
D. $16$.
::key C
Cơ sở chính tắc có $4$ vectơ.

::mc TH
Số chiều của $P_3$, không gian các đa thức bậc không quá $3$, là
A. $1$.
B. $2$.
C. $3$.
D. $4$.
::key D
Cơ sở $1$, $x$, $x^2$, $x^3$ có $4$ vectơ.

::mc TH
Toạ độ của $(3;1)$ theo cơ sở $\{(1;1),(1;-1)\}$ là
A. $(2;1)$.
B. $(1;2)$.
C. $(3;1)$.
D. $(4;2)$.
::key A
$a+b=3$ và $a-b=1$ cho $a=2$, $b=1$.

::mc VD
Một hệ thuần nhất $3$ ẩn có ma trận hệ số hạng $1$. Không gian nghiệm có số chiều
A. $1$.
B. $2$.
C. $3$.
D. $0$.
::key B
$n-r=3-1=2$.

::tf NB TH TH VD
Cho $B=\{(1;0;0),(1;1;0),(1;1;1)\}$. Xét tính đúng sai của các mệnh đề sau:
a) $B$ là một cơ sở của $\mathbb{R}^3$.
b) Toạ độ của $(1;1;1)$ theo $B$ là $(0;0;1)$.
c) Toạ độ của $(3;2;1)$ theo $B$ là $(1;1;1)$.
d) Thêm vectơ $(0;0;1)$ vào $B$, hệ bốn vectơ vẫn độc lập tuyến tính.
::key Đ Đ Đ S
a) Đúng: định thức bằng $1$. b) Đúng. c) Đúng: tổng ba vectơ bằng $(3;2;1)$. d) Sai: bốn vectơ trong $\mathbb{R}^3$ luôn phụ thuộc.

::sa TH
Tính số chiều của $M_{2\times3}$, không gian các ma trận cỡ $2\times3$.
::key 6
$\dim M_{m\times n}=mn=6$.

::sa VD
Với khu phố trong ví dụ, một quán ăn ở vị trí đông–bắc $(50;100)$ (mét). Từ gốc, phải đi dọc phố bao nhiêu mét?
::key 110
Toạ độ dọc phố là $\frac35\cdot50+\frac45\cdot100=110$ m.
:::
