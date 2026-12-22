---
title: "Giới hạn và hàm số liên tục"
slug: gioi-han-va-ham-so-lien-tuc-lop-11
grade: 11
chapter: limits
description: "Toán lớp 11 • Giới hạn và hàm số liên tục. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Thả quả bóng từ độ cao $5$ m. Sau mỗi lần chạm đất, bóng nảy lên bằng $80\%$ độ cao trước đó. Trong mô hình này, vô số lần nảy có thể tạo nên một quãng đường hữu hạn không?

Câu trả lời là có, và ý tưởng giới hạn sẽ giải thích vì sao. Cẩm nang này đi qua giới hạn của dãy số, giới hạn của hàm số và tính liên tục.

## Kiến thức cần nhớ

:::theorem Các giới hạn cơ bản và quy tắc tính
1. $\lim c=c$ với $c$ là hằng số; $\lim\dfrac{1}{n^k}=0$ với $k>0$; $\lim q^n=0$ với $|q|<1$.
2. Nếu $\lim u_n=L$ và $\lim v_n=M$ thì
$$\lim(u_n\pm v_n)=L\pm M,\qquad\lim(u_nv_n)=LM,\qquad\lim\dfrac{u_n}{v_n}=\dfrac LM\ (M\ne0).$$
Nếu $u_n\ge0$ với mọi $n$ thì $L\ge0$ và $\lim\sqrt{u_n}=\sqrt L$.
:::

:::theorem Tổng của cấp số nhân lùi vô hạn
Cấp số nhân $(u_n)$ có $|q|<1$ có tổng
$$S=u_1+u_2+u_3+\dots=\lim S_n=\dfrac{u_1}{1-q}.$$
:::

:::definition Giới hạn hữu hạn của hàm số tại một điểm
Cho hàm số $f$ xác định trên một khoảng chứa $x_0$ (có thể trừ điểm $x_0$). Ta nói $f$ có **giới hạn** là $L$ khi $x$ dần tới $x_0$, viết $\lim\limits_{x\to x_0}f(x)=L$, nếu với mọi dãy số $(x_n)$ trong tập xác định thoả mãn $x_n\ne x_0$ và $\lim x_n=x_0$ thì $\lim f(x_n)=L$.
:::

:::theorem Quy tắc tính giới hạn
1. $\lim\limits_{x\to x_0}c=c$ và $\lim\limits_{x\to x_0}x=x_0$.
2. Nếu $\lim\limits_{x\to x_0}f(x)=L$ và $\lim\limits_{x\to x_0}g(x)=M$ thì
$$\lim(f\pm g)=L\pm M,\quad\lim(fg)=LM,\quad\lim\dfrac fg=\dfrac LM\ (M\ne0).$$
3. Với đa thức $P$ thì $\lim\limits_{x\to x_0}P(x)=P(x_0)$; với phân thức $\dfrac{P(x)}{Q(x)}$ mà $Q(x_0)\ne0$ thì $\lim\limits_{x\to x_0}\dfrac{P(x)}{Q(x)}=\dfrac{P(x_0)}{Q(x_0)}$.
:::

:::theorem Giới hạn và giới hạn một phía
$\lim\limits_{x\to x_0}f(x)=L$ khi và chỉ khi $\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=L$.
:::

:::definition Hàm số liên tục tại một điểm
Cho hàm số $y=f(x)$ xác định trên khoảng $K$ và $x_0\in K$. Hàm số $f$ **liên tục tại** $x_0$ nếu
$$\lim_{x\to x_0}f(x)=f(x_0).$$
Nếu $f$ không liên tục tại $x_0$ thì ta nói $f$ **gián đoạn** tại $x_0$.
:::

:::theorem Tính chất giá trị trung gian
Nếu hàm số $y=f(x)$ liên tục trên đoạn $[a; b]$ và $f(a)\cdot f(b)<0$ thì phương trình $f(x)=0$ có ít nhất một nghiệm trong khoảng $(a; b)$.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Giới hạn của dãy số

Bạn dùng dạng này khi một dãy số tiến dần về một giá trị, như tổng của cấp số nhân lùi vô hạn.

:::example
Tính a) $1+\dfrac13+\dfrac19+\dfrac1{27}+\dots$; b) viết $0{,}(6)=0{,}666\dots$ dưới dạng phân số.

**Kiến thức:** $S=\dfrac{u_1}{1-q}$ với $|q|<1$.

**Các bước gợi ý**
1. Xác định $u_1$ và $q$.
2. Với câu b, viết $0{,}6+0{,}06+\dots$.

**Lời giải**

Tổng của cấp số nhân lùi vô hạn (công bội $q$ thoả $|q|<1$) là $S=\dfrac{u_1}{1-q}$.

a) Các số hạng $1,\dfrac13,\dfrac19,\dfrac1{27},\dots$ lập thành cấp số nhân với $u_1=1$ và $q=\dfrac13$. Vì $|q|<1$ nên
$$S=\frac{1}{1-\frac13}=\frac{1}{\frac23}=\frac32.$$

b) Ta viết $0{,}(6)=0{,}6+0{,}06+0{,}006+\dots$. Đây là tổng của cấp số nhân lùi vô hạn có $u_1=0{,}6$ và $q=0{,}1$ ($|q|<1$). Do đó
$$0{,}(6)=\frac{0{,}6}{1-0{,}1}=\frac{0{,}6}{0{,}9}=\frac23.$$

Vậy a) tổng bằng $\dfrac32$; b) $0{,}(6)=\dfrac23$.
:::

### Dạng 2. Giới hạn của hàm số

Giới hạn của hàm số cho biết giá trị hàm tiến về đâu khi biến tiến gần một điểm, dù hàm có thể không xác định tại đó.

:::example
Với vật rơi tự do $s(t)=4{,}9t^2$ (mét), tính vận tốc tức thời tại $t=2$ giây bằng cách tính giới hạn của vận tốc trung bình trên đoạn $[2; 2+h]$ khi $h\to0$.

**Kiến thức:** $\dfrac{s(2+h)-s(2)}{h}$, rút gọn $h$ trước khi cho $h\to0$.

**Các bước gợi ý**
1. Khai triển $(2+h)^2=4+4h+h^2$.
2. Rút gọn rồi lấy giới hạn.

**Lời giải**

Vận tốc trung bình của vật trên đoạn $[2; 2+h]$ (với $h\ne0$) là
$$\bar v=\frac{s(2+h)-s(2)}{h}.$$

Thay $s(t)=4{,}9t^2$, ta được
$$\bar v=\frac{4{,}9(2+h)^2-4{,}9\cdot2^2}{h}=\frac{4{,}9\left(4+4h+h^2-4\right)}{h}=\frac{4{,}9\left(4h+h^2\right)}{h}=4{,}9(4+h)=19{,}6+4{,}9h.$$

Vận tốc tức thời tại $t=2$ là giới hạn của vận tốc trung bình khi $h\to0$:
$$v(2)=\lim_{h\to0}(19{,}6+4{,}9h)=19{,}6.$$

Vậy vận tốc tức thời của vật tại $t=2$ giây là $19{,}6$ m/s.
:::

### Dạng 3. Hàm số liên tục

Hàm số liên tục khi đồ thị liền một nét, và bạn kiểm tra điều ấy bằng cách so giới hạn với giá trị tại điểm.

:::example
Xét tính liên tục của hàm số
$$f(x)=\begin{cases}x^2-1&\text{nếu }x<2,\\2x-1&\text{nếu }x\ge2\end{cases}$$
tại $x=2$.

**Kiến thức:** so sánh giới hạn trái, giới hạn phải và $f(2)$.

**Các bước gợi ý**
1. Tính $f(2)$ bằng công thức thứ hai.
2. Tính hai giới hạn một bên.

**Lời giải**

Hàm số $f$ được cho bởi hai công thức khác nhau ở hai phía của $x=2$, nên ta tính $f(2)$ và hai giới hạn một bên tại $x=2$.

Vì $2\ge2$ nên $f(2)=2\cdot2-1=3$.

Giới hạn bên trái (với $x<2$, $f(x)=x^2-1$):
$$\lim_{x\to2^-}f(x)=\lim_{x\to2^-}\left(x^2-1\right)=2^2-1=3.$$

Giới hạn bên phải (với $x>2$, $f(x)=2x-1$):
$$\lim_{x\to2^+}f(x)=\lim_{x\to2^+}(2x-1)=2\cdot2-1=3.$$

Ta có $\lim_{x\to2^-}f(x)=\lim_{x\to2^+}f(x)=3$, nên $\lim_{x\to2}f(x)=3$. Giá trị này bằng $f(2)=3$.

Vậy $f$ liên tục tại $x=2$.
:::

### Dạng 4. Giới hạn của phân thức

Với giới hạn của phân thức, bạn so sánh bậc cao nhất của tử và mẫu để đoán kết quả.

:::example
Tính $\lim\dfrac{4n^2-3n+1}{2n^2+5}$.

**Lời giải**

Chia cả tử và mẫu cho $n^2$:
$$\lim\dfrac{4n^2-3n+1}{2n^2+5}=\lim\dfrac{4-\dfrac3n+\dfrac1{n^2}}{2+\dfrac5{n^2}}=\dfrac{4-0+0}{2+0}=2.$$
Vậy giới hạn bằng $2$.
:::

## Những lỗi dễ mắc

Nếu từng vấp ở một trong những chỗ dưới đây, bạn không hề đơn độc đâu. Mỗi lỗi đều kèm lí do và cách sửa, để bạn hiểu chứ không chỉ nhớ.

:::warning
**Cho rằng giới hạn là một số hạng của dãy.**

**Dễ nhầm.** $\lim\dfrac1n=0$ nên có số hạng $\dfrac1n=0$.

**Vì sao?** $\dfrac1n>0$ với mọi $n$.

**Sửa lại.** Giới hạn là giá trị mà dãy tiến tới, dãy không nhất thiết đạt tới.
:::

:::warning
**Cho rằng hàm số không xác định tại $x_0$ thì không có giới hạn tại $x_0$.**

**Dễ nhầm.** $f(x)=\dfrac{x^2-1}{x-1}$ không xác định tại $1$ nên không có giới hạn tại $1$.

**Vì sao?** Giới hạn chỉ xét các giá trị $x$ gần $x_0$ và khác $x_0$.

**Sửa lại.** $\lim\limits_{x\to1}f(x)=2$.
:::

:::warning
**Chỉ cần giới hạn tồn tại là liên tục.**

**Dễ nhầm.** $\lim_{x\to2}\dfrac{x^2-4}{x-2}=4$ nên hàm số liên tục tại $2$ (dù $f(2)=3$).

**Vì sao?** Phải có $\lim_{x\to2}f(x)=f(2)$, tức $4=3$, điều này sai.

**Sửa lại.** $f$ gián đoạn tại $2$.
:::

:::warning
**Coi hiệu của hai dãy cùng tiến ra vô cực là $0$.**

**Dễ nhầm.** $\lim(n^2-n)=\lim n^2-\lim n=\infty-\infty=0$.

**Vì sao?** $\infty-\infty$ không xác định được.

**Sửa lại.** $n^2-n=n^2\left(1-\dfrac1n\right)\to+\infty$.
:::

## Tự luyện theo bốn mức

Bạn cứ thong thả đi từ mức nhận biết lên dần. Một lần loay hoay thật sự trên giấy nháp sẽ làm lời giải sau đó sáng ra hơn hẳn.

**Tự kiểm tra.** Thử tiến đến cùng một điểm từ hai phía. Ngay cả khi hai giới hạn một bên bằng nhau, bạn còn phải kiểm tra gì để kết luận hàm số liên tục?

### Nhận biết

:::exercise Nhận biết
Cho hàm số $f(x)=x^2-3x+5$. Chứng minh rằng $f$ liên tục tại $x=2$.

::hint
**Kiến thức:** $f$ liên tục tại $x_0$ khi $\lim_{x\to x_0}f(x)=f(x_0)$.

**Các bước gợi ý**
1. Tính $f(2)$.
2. Tính $\lim_{x\to2}f(x)$ rồi so sánh.

::solution
Hàm số $f(x)=x^2-3x+5$ là hàm đa thức nên xác định trên $\mathbb{R}$, do đó xác định tại $x=2$. Hàm số $f$ liên tục tại $x=2$ khi và chỉ khi $\lim_{x\to2}f(x)=f(2)$.

Ta có $f(2)=2^2-3\cdot2+5=4-6+5=3$.

Mặt khác, vì $f$ là hàm đa thức nên
$$\lim_{x\to2}\left(x^2-3x+5\right)=2^2-3\cdot2+5=3.$$

Suy ra $\lim_{x\to2}f(x)=3=f(2)$.

Vậy $f$ liên tục tại $x=2$.
:::

:::exercise Nhận biết
Tính a) $\lim\limits_{x\to3}(x^2-2x+1)$; b) $\lim\limits_{x\to-1}\dfrac{2x+3}{x^2+2}$.

::hint
**Kiến thức:** đa thức và phân thức có mẫu khác $0$: thay $x=x_0$.

**Các bước gợi ý**
1. Thay giá trị $x_0$.
2. Với câu b, kiểm tra mẫu khác $0$.

::solution
a) Hàm số $x^2-2x+1$ là đa thức nên liên tục tại $x=3$. Do đó
$$\lim_{x\to3}(x^2-2x+1)=3^2-2\cdot3+1=9-6+1=4.$$

b) Hàm số $\dfrac{2x+3}{x^2+2}$ xác định tại $x=-1$ vì mẫu tại đó bằng $(-1)^2+2=3\ne0$. Áp dụng quy tắc giới hạn của thương, ta có
$$\lim_{x\to-1}\frac{2x+3}{x^2+2}=\frac{2\cdot(-1)+3}{(-1)^2+2}=\frac13.$$

Vậy a) giới hạn bằng $4$; b) giới hạn bằng $\dfrac13$.
:::

### Thông hiểu

:::exercise Thông hiểu
Tính a) $\lim\dfrac{2n+1}{n}$; b) $\lim\left(1-\dfrac3n\right)$; c) $\lim\dfrac{n+5}{2n-1}$.

::hint
**Kiến thức:** $\lim\dfrac1n=0$; chia tử và mẫu cho $n$.

**Các bước gợi ý**
1. Chia từng số hạng cho luỹ thừa cao nhất của $n$.
2. Thay $\dfrac1n\to0$.

::solution
Ta dùng $\lim\dfrac1n=0$ và các quy tắc giới hạn của tổng, hiệu, thương (với mẫu có giới hạn khác $0$).

a) Với $n\ge1$, ta có $\dfrac{2n+1}{n}=2+\dfrac1n$. Vì $\lim\dfrac1n=0$ nên
$$\lim\frac{2n+1}{n}=2+0=2.$$

b) Vì $\lim\dfrac3n=3\lim\dfrac1n=0$ nên
$$\lim\left(1-\frac3n\right)=1-0=1.$$

c) Với $n\ge1$ thì $2n-1\neq0$. Chia cả tử và mẫu cho $n$, ta được
$$\frac{n+5}{2n-1}=\frac{1+\frac5n}{2-\frac1n}.$$
Vì tử có giới hạn $1+0=1$ và mẫu có giới hạn $2-0=2\neq0$ nên
$$\lim\frac{n+5}{2n-1}=\frac12.$$

Vậy a) $2$; b) $1$; c) $\dfrac12$.
:::

:::exercise Thông hiểu
Tính $\lim\dfrac{2^n+5^n}{5^n+1}$.

::hint
**Kiến thức:** chia tử và mẫu cho $5^n$; $\lim q^n=0$ khi $|q|<1$.

**Gợi ý.** Chia cho $5^n$ rồi dùng $\left(\dfrac25\right)^n\to0$ và $\dfrac1{5^n}\to0$.

::solution
Trong tử và mẫu, số hạng lớn nhất là $5^n$, nên ta chia cả tử và mẫu cho $5^n>0$:
$$\frac{2^n+5^n}{5^n+1}=\frac{\left(\frac25\right)^n+1}{1+\frac1{5^n}}=\frac{\left(\frac25\right)^n+1}{1+\left(\frac15\right)^n}.$$

Vì $\left|\dfrac25\right|<1$ và $\left|\dfrac15\right|<1$ nên $\lim\left(\dfrac25\right)^n=0$ và $\lim\left(\dfrac15\right)^n=0$. Do đó tử có giới hạn $0+1=1$ và mẫu có giới hạn $1+0=1\neq0$, suy ra
$$\lim\frac{2^n+5^n}{5^n+1}=\frac{0+1}{1+0}=1.$$

Vậy $\lim\dfrac{2^n+5^n}{5^n+1}=1$.
:::

:::exercise Thông hiểu
Cho $u_n=\dfrac{2n-1}{n}$. Chứng tỏ $\lim u_n=2$ và tìm số $n$ nhỏ nhất để $|u_n-2|<0{,}001$ với mọi số hạng kể từ $n$ đó trở đi.

::hint
**Kiến thức:** $|u_n-2|=\dfrac1n$.

**Các bước gợi ý**
1. Viết $u_n-2$.
2. Giải $\dfrac1n<0{,}001$.

::solution
Phần 1: chứng tỏ $\lim u_n=2$. Với $n\ge1$, ta có
$$u_n-2=\frac{2n-1}{n}-2=\frac{2n-1-2n}{n}=-\frac1n.$$
Do đó $|u_n-2|=\dfrac1n$. Vì $\lim\dfrac1n=0$ nên $\lim|u_n-2|=0$, suy ra $\lim u_n=2$.

Phần 2: tìm $n$ nhỏ nhất. Ta cần $|u_n-2|<0{,}001$, tức là
$$\frac1n<0{,}001\iff n>1000.$$

Số nguyên dương nhỏ nhất thoả mãn là $n=1001$. (Kiểm tra: với $n=1000$ thì $\dfrac1{1000}=0{,}001$, không nhỏ hơn $0{,}001$.) Vì $\dfrac1n$ giảm khi $n$ tăng nên với mọi $n\ge1001$ ta đều có $|u_n-2|<0{,}001$.

Vậy $\lim u_n=2$ và bất đẳng thức $|u_n-2|<0{,}001$ đúng với mọi số hạng từ số hạng thứ $1001$ trở đi.
:::

### Vận dụng

:::exercise Vận dụng
Một quả bóng được thả từ độ cao $5$ m; mỗi lần chạm đất, nó nảy lên đến $80\%$ độ cao của lần rơi trước. Tính tổng quãng đường quả bóng đi được cho đến khi dừng hẳn.

::hint
**Kiến thức:** các độ cao nảy lập thành cấp số nhân lùi vô hạn; mỗi độ cao đi hai lần.

**Các bước gợi ý**
1. Độ cao nảy đầu tiên là $4$ m, công bội $0{,}8$.
2. Tổng quãng đường $=5+2\cdot S$.

::solution

Hãy vẽ vài nhịp nảy và đánh dấu mỗi đoạn đi lên, đi xuống. Chỉ lần rơi đầu tiên là không có đoạn đi lên tương ứng.

Quãng đường gồm lần rơi đầu tiên $5$ m, rồi với mỗi lần nảy, bóng đi lên một đoạn và rơi xuống đúng đoạn đó.

Độ cao các lần nảy lần lượt là $5\cdot0{,}8=4$ (m), $4\cdot0{,}8=3{,}2$ (m), ... Chúng lập thành cấp số nhân lùi vô hạn có $u_1=4$ và $q=0{,}8$ ($|q|<1$). Tổng các độ cao nảy là
$$S=\frac{4}{1-0{,}8}=\frac{4}{0{,}2}=20\ \text{(m)}.$$

Mỗi độ cao nảy được đi hai lần (lên rồi xuống), nên tổng quãng đường là
$$5+2\cdot20=45\ \text{(m)}.$$

Vậy tổng quãng đường quả bóng đi được cho đến khi dừng hẳn là $45$ m.
:::

:::exercise Vận dụng
Tính $\lim\dfrac{6n^2+n}{2n^2-3}$.

::hint
**Kiến thức:** chia tử và mẫu cho $n^2$.

**Gợi ý.** Viết $\dfrac{6+\frac1n}{2-\frac3{n^2}}$.

::solution
Tử và mẫu đều có bậc cao nhất là $n^2$, nên ta chia cả tử và mẫu cho $n^2$ (với $n\ge2$ thì $2n^2-3\neq0$):
$$\frac{6n^2+n}{2n^2-3}=\frac{6+\frac1n}{2-\frac3{n^2}}.$$

Vì $\lim\dfrac1n=0$ và $\lim\dfrac3{n^2}=0$ nên tử có giới hạn $6$ và mẫu có giới hạn $2\neq0$. Do đó
$$\lim\frac{6n^2+n}{2n^2-3}=\frac62=3.$$

Vậy $\lim\dfrac{6n^2+n}{2n^2-3}=3$.
:::

:::exercise Vận dụng
Cấp số nhân $(u_n)$ có $u_1=4$ và $q=\dfrac12$. Dùng công thức tổng ở bài cấp số nhân, tính $S_5$. Tìm tổng $S=\lim S_n$ và số $n$ nhỏ nhất để $|S-S_n|<0{,}01$.

::hint
**Kiến thức:** $S_n=\dfrac{u_1(1-q^n)}{1-q}$; $S=\dfrac{u_1}{1-q}$.

**Các bước gợi ý**
1. Tính $S_5$ và $S$.
2. $S-S_n=\dfrac{u_1q^n}{1-q}$.

::solution
Tổng $n$ số hạng đầu của cấp số nhân là $S_n=\dfrac{u_1\left(1-q^n\right)}{1-q}$.

Tính $S_5$. Với $u_1=4$, $q=\dfrac12$, ta có
$$S_5=\frac{4\left(1-\frac1{32}\right)}{\frac12}=8\cdot\frac{31}{32}=\frac{31}{4}=7{,}75.$$

Tìm $S$. Vì $|q|=\dfrac12<1$ nên $\lim q^n=0$ và
$$S=\lim S_n=\frac{u_1}{1-q}=\frac{4}{\frac12}=8.$$

Tìm $n$ nhỏ nhất. Ta có $S_n=8\left(1-\dfrac1{2^n}\right)$ nên
$$S-S_n=8-8\left(1-\frac1{2^n}\right)=\frac{8}{2^n}.$$

Biểu thức này dương, nên $|S-S_n|<0{,}01\iff\dfrac8{2^n}<0{,}01\iff2^n>800$. Vì $2^9=512<800<1024=2^{10}$ nên số nguyên dương $n$ nhỏ nhất thoả mãn là $n=10$. (Kiểm tra: $n=9$ cho $\dfrac8{512}=0{,}015625>0{,}01$; $n=10$ cho $\dfrac8{1024}=0{,}0078125<0{,}01$.)

Vậy $S_5=7{,}75$; $S=8$; và $n=10$ là số nhỏ nhất để $|S-S_n|<0{,}01$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Tính $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-\sqrt{1-x}}{x}$.

::hint
**Kiến thức:** nhân tử và mẫu với $\sqrt{1+x}+\sqrt{1-x}$.

**Các bước gợi ý**
1. Tử số thành $(1+x)-(1-x)=2x$.
2. Rút gọn $x$.

::solution
Khi $x\to0$, cả tử lẫn mẫu đều tiến tới $0$. Với $x\ne0$ gần $0$ (cụ thể $|x|<1$), ta nhân cả tử và mẫu với biểu thức liên hợp $\sqrt{1+x}+\sqrt{1-x}$ (dương nên khác $0$):
$$\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\frac{(1+x)-(1-x)}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2x}{x\left(\sqrt{1+x}+\sqrt{1-x}\right)}=\frac{2}{\sqrt{1+x}+\sqrt{1-x}}.$$

Do đó
$$\lim_{x\to0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}=\lim_{x\to0}\frac{2}{\sqrt{1+x}+\sqrt{1-x}}=\frac{2}{1+1}=1.$$

Vậy giới hạn cần tìm bằng $1$.
:::

:::exercise Vận dụng cao
Cho $f(x)=\frac{x^2+ax-6}{x-2}$ khi $x\ne2$, $f(2)=5$. Tìm $a$ để liên tục tại 2.
::hint
Cho tử bằng 0 tại 2, rồi rút gọn.
::solution
Mẫu tiến về 0. Để thương có giới hạn hữu hạn, tử cũng phải tiến về 0. Điều kiện này cần được kiểm tra lại sau khi rút gọn.

$4+2a-6=0\Rightarrow a=1$. Tử thành $(x-2)(x+3)$; giới hạn bằng $5=f(2)$. Kiểm tra hai giới hạn một phía đều bằng 5.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Giới hạn của dãy số](lesson:sequence-limits)
- [Giới hạn của hàm số](lesson:function-limits)
- [Hàm số liên tục](lesson:continuity)

Khi các ví dụ đã trở nên quen tay, [bài kiểm tra ôn chương](review:limits) là chỗ tốt để bạn tự soi lại mình. Nếu muốn đi chậm hơn, bạn cứ chọn một mức luyện tập bên dưới.
