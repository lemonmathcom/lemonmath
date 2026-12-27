---
title: Giới hạn của dãy số
description: Định nghĩa giới hạn dãy bằng ε và N, định lí kẹp, dãy đơn điệu bị chặn, số e và lãi kép liên tục, cùng bảng các giới hạn cơ bản.
minutes: 50
---

:::goals
- Hiểu và dùng định nghĩa giới hạn dãy số bằng $\varepsilon$ và $N$.
- Tính giới hạn bằng các phép toán, nhân liên hợp và định lí kẹp.
- Chứng minh một dãy hội tụ nhờ tính đơn điệu và bị chặn, rồi tìm giới hạn của nó.
- Hiểu số $e$ là giới hạn của $\left(1+\frac1n\right)^n$ và nhận ra nó trong bài toán lãi kép.
:::

Bấm máy tính lần lượt các số $1{,}4$; $1{,}41$; $1{,}414$; $1{,}4142$; … bình phương của chúng ngày càng gần $2$. Ta nói dãy số ấy "tiến tới" $\sqrt2$. Ở lớp 11, cụm từ "tiến tới" được hiểu theo trực giác, và như vậy là đủ để tính nhiều giới hạn. Nhưng khi phải trả lời những câu như "dãy này có giới hạn không?" hay "vì sao hai dãy cùng tiến tới $0$ thì tổng của chúng cũng tiến tới $0$?", trực giác không còn đủ chắc.

Giáo trình đại học trả lời bằng một định nghĩa chính xác do Cauchy và Weierstrass hoàn thiện ở thế kỉ 19. Lúc đầu nó trông khá khó gần, nhưng ý tưởng bên trong rất đời thường: "gần bao nhiêu cũng được, miễn là đi đủ xa". Bài học này giúp bạn đọc hiểu định nghĩa ấy, dùng nó, và biết lúc nào có thể nhờ đến các định lí để tính nhanh hơn.

:::note Bài này trong đề cương
Ứng với mục dãy số và giới hạn dãy trong chương 1 (Phép tính vi phân hàm một biến) của học phần Giải tích I; ở MIT là phần đầu của 18.01.
:::

## Định nghĩa giới hạn bằng $\varepsilon$ và $N$

:::definition Dãy hội tụ
Dãy $(u_n)$ có giới hạn $L$ (hay hội tụ về $L$), viết $\displaystyle\lim_{n\to\infty}u_n=L$, nếu
$$\forall\varepsilon>0,\ \exists N\in\mathbb{N},\ \forall n>N:\ |u_n-L|<\varepsilon.$$
Dãy không hội tụ gọi là dãy phân kì.
:::

Hãy đọc định nghĩa như một cuộc thách đố. Người thách đố đưa ra một độ chính xác $\varepsilon$, nhỏ bao nhiêu tuỳ ý. Bạn phải trả lời bằng một chỉ số $N$, sao cho từ sau chỉ số ấy, **mọi** số hạng của dãy đều nằm trong dải $(L-\varepsilon; L+\varepsilon)$. Nếu với mỗi $\varepsilon$ bạn luôn tìm được một $N$ như vậy, dãy hội tụ về $L$. Thông thường $\varepsilon$ càng nhỏ thì $N$ càng phải lớn, nên $N$ phụ thuộc vào $\varepsilon$.

:::graph Các số hạng của $u_n=\dfrac{2n+1}{n+3}$ tiến dần về đường $y=2$
alt: Mười điểm của dãy nằm dưới đường nằm ngang y bằng 2 và tiến gần dần tới nó khi n tăng
shape: free
x: 0..11
y: 0..2.4
hline: 2 ; dashed
point: (1, 0.75)
point: (2, 1)
point: (3, 1.1667)
point: (4, 1.2857)
point: (5, 1.375)
point: (6, 1.4444)
point: (7, 1.5)
point: (8, 1.5455)
point: (9, 1.5833)
point: (10, 1.6154)
label: (9.5, 2.2) "y = 2"
:::

:::example Chứng minh bằng định nghĩa
Dùng định nghĩa, chứng minh $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$. Với $\varepsilon=0{,}01$, hãy chỉ ra một chỉ số $N$ phù hợp.

**Lời giải.** Trước hết ta tính khoảng cách từ $u_n$ đến $2$:
$$\left|\frac{2n+1}{n+3}-2\right|=\left|\frac{2n+1-2n-6}{n+3}\right|=\frac{5}{n+3}.$$

Cho $\varepsilon>0$ bất kì. Ta có $\dfrac{5}{n+3}<\varepsilon\iff n>\dfrac5\varepsilon-3$. Chọn $N$ là một số tự nhiên lớn hơn $\dfrac5\varepsilon-3$. Khi đó với mọi $n>N$ ta có $n>\dfrac5\varepsilon-3$, nên $|u_n-2|<\varepsilon$.

Với $\varepsilon=0{,}01$, điều kiện là $n>500-3=497$, nên có thể chọn $N=497$.

Vậy $\displaystyle\lim_{n\to\infty}\frac{2n+1}{n+3}=2$. Nhận xét: ta không cần tìm $N$ nhỏ nhất, chỉ cần chỉ ra một $N$ chắc chắn dùng được.
:::

## Tính giới hạn bằng các định lí

Không ai dùng định nghĩa cho mọi bài. Định nghĩa được dùng một lần để chứng minh các quy tắc dưới đây, sau đó ta dùng quy tắc.

:::theorem Các phép toán và định lí kẹp
Nếu $u_n\to a$ và $v_n\to b$ thì $u_n\pm v_n\to a\pm b$, $u_nv_n\to ab$, và $\dfrac{u_n}{v_n}\to\dfrac ab$ khi $b\neq0$.

**Định lí kẹp.** Nếu $v_n\le u_n\le w_n$ với mọi $n$ đủ lớn và $\lim v_n=\lim w_n=L$ thì $\lim u_n=L$.
:::

Định lí kẹp đặc biệt hữu ích khi dãy có một phần "dao động" như $\sin n$ hay $(-1)^n$, mà ta chỉ biết nó bị chặn.

:::example Định lí kẹp
Tính $\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}$.

**Lời giải.** Với mọi $n\ge1$, ta có $-1\le\sin n\le1$, nên
$$-\frac1n\le\frac{\sin n}{n}\le\frac1n.$$

Vì $\displaystyle\lim_{n\to\infty}\left(-\frac1n\right)=\lim_{n\to\infty}\frac1n=0$, theo định lí kẹp, ta có $\displaystyle\lim_{n\to\infty}\frac{\sin n}{n}=0$.

Vậy giới hạn bằng $0$. Ta không cần biết $\sin n$ bằng bao nhiêu, chỉ cần biết nó bị chặn.
:::

:::example Dạng vô định $\infty-\infty$
Tính $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)$.

**Lời giải.** Cả hai số hạng đều tiến tới vô cực, nên chưa kết luận được. Nhân và chia với biểu thức liên hợp:
$$\sqrt{n^2+n}-n=\frac{(n^2+n)-n^2}{\sqrt{n^2+n}+n}=\frac{n}{\sqrt{n^2+n}+n}=\frac{1}{\sqrt{1+\frac1n}+1}.$$

Khi $n\to\infty$ thì $\dfrac1n\to0$, nên biểu thức tiến tới $\dfrac{1}{1+1}=\dfrac12$.

Vậy $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+n}-n\right)=\dfrac12$. Dù hai số hạng đều rất lớn, hiệu của chúng lại ổn định quanh một nửa.
:::

## Dãy đơn điệu bị chặn và số $e$

Có những dãy ta không đoán được giới hạn từ đầu, nhưng vẫn chứng minh được chúng hội tụ nhờ định lí sau. Nó dựa trên tính đầy đủ của tập số thực: trục số không có "lỗ hổng".

:::theorem Định lí Weierstrass về dãy đơn điệu
Một dãy tăng và bị chặn trên thì hội tụ. Một dãy giảm và bị chặn dưới thì hội tụ.
:::

:::example Dãy cho bởi công thức truy hồi
Cho dãy $u_1=\sqrt2$, $u_{n+1}=\sqrt{2+u_n}$. Chứng minh dãy hội tụ và tìm giới hạn.

**Lời giải.** *Bị chặn trên bởi $2$.* Ta có $u_1=\sqrt2<2$. Nếu $u_k<2$ thì $u_{k+1}=\sqrt{2+u_k}<\sqrt4=2$. Theo quy nạp, $u_n<2$ với mọi $n$.

*Dãy tăng.* Với $0<u_n<2$, ta có $u_{n+1}^2-u_n^2=2+u_n-u_n^2=(2-u_n)(1+u_n)>0$, nên $u_{n+1}>u_n$.

Dãy tăng và bị chặn trên nên hội tụ về một số $L$, với $\sqrt2\le L\le2$. Chuyển qua giới hạn trong hệ thức truy hồi, ta được $L=\sqrt{2+L}$, tức là $L^2-L-2=0$, hay $(L-2)(L+1)=0$. Vì $L>0$ nên $L=2$.

Vậy dãy hội tụ và $\lim u_n=2$. Chú ý rằng ta chỉ được giải phương trình $L=\sqrt{2+L}$ **sau khi** đã biết dãy hội tụ.
:::

Cũng bằng định lí Weierstrass, người ta chứng minh được dãy $\left(1+\frac1n\right)^n$ tăng và bị chặn trên bởi $3$. Giới hạn của nó là một hằng số quan trọng bậc nhất của Toán học:
$$e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}71828.$$
Tổng quát hơn, $\left(1+\frac an\right)^n\to e^a$ với mọi số thực $a$.

:::example Lãi kép ghép càng dày thì sao
Bạn gửi $100$ triệu đồng với lãi suất danh nghĩa $6\%$ một năm. Nếu ngân hàng ghép lãi $n$ lần mỗi năm (mỗi lần với lãi suất $\frac{6\%}{n}$), số tiền sau một năm là $100\left(1+\frac{0{,}06}{n}\right)^n$ triệu đồng. Tính số tiền khi ghép lãi hằng tháng, và giới hạn của nó khi $n\to\infty$ (làm tròn đến hàng phần trăm).

**Lời giải.** Ghép lãi hằng tháng ứng với $n=12$:
$$100\left(1+\frac{0{,}06}{12}\right)^{12}=100\cdot1{,}005^{12}\approx106{,}17\ (\text{triệu đồng}).$$

Khi $n\to\infty$, áp dụng $\left(1+\frac an\right)^n\to e^a$ với $a=0{,}06$:
$$\lim_{n\to\infty}100\left(1+\frac{0{,}06}{n}\right)^n=100e^{0{,}06}\approx106{,}18\ (\text{triệu đồng}).$$

Vậy ghép lãi hằng tháng cho khoảng $106{,}17$ triệu đồng, và dù ghép dày đến đâu, số tiền cũng không vượt quá khoảng $106{,}18$ triệu đồng. Trường hợp giới hạn gọi là **lãi kép liên tục**.
:::

## Các giới hạn cơ bản cần nhớ

| Dãy | Giới hạn | Điều kiện |
|---|---|---|
| $q^n$ | $0$ | $\lvert q\rvert<1$ |
| $\sqrt[n]{a}$ | $1$ | $a>0$ |
| $\sqrt[n]{n}$ | $1$ | |
| $\dfrac{n^k}{a^n}$ | $0$ | $a>1$, $k$ cố định |
| $\dfrac{a^n}{n!}$ | $0$ | mọi $a$ |
| $\left(1+\dfrac an\right)^n$ | $e^a$ | mọi $a$ |

Hai dòng giữa bảng nói lên một "thứ bậc tăng trưởng": luỹ thừa của $n$ thua hàm mũ, và hàm mũ thua giai thừa. Ý này sẽ trở lại nhiều lần khi bạn học chuỗi số và quy tắc L'Hôpital.

:::warning Những chỗ hay nhầm
- **Chọn $N$ không phụ thuộc $\varepsilon$.** Một con số $N$ cố định không thể dùng cho mọi $\varepsilon$; trong lời giải, $N$ phải được chọn **theo** $\varepsilon$.
- **Coi $\infty-\infty=0$ hay $\dfrac{\infty}{\infty}=1$.** Đó là các dạng vô định, phải biến đổi trước khi kết luận.
- **Nghĩ rằng bị chặn là đủ để hội tụ.** Dãy $(-1)^n$ bị chặn nhưng phân kì; cần thêm tính đơn điệu.
- **Giải phương trình $L=f(L)$ khi chưa biết dãy hội tụ.** Với $u_{n+1}=2u_n$, $u_1=1$, phương trình $L=2L$ cho $L=0$, trong khi dãy tiến tới vô cực.
:::

## Các dạng bài thường gặp trong đề thi

Đề thi Giải tích 1 thường có một câu giới hạn dãy, và câu ấy gần như luôn rơi vào một trong sáu dạng dưới đây. Nhận ra dạng ngay từ dòng đầu tiên giúp bạn chọn đúng công cụ, thay vì thử lần lượt từng cách.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Phân thức theo $n$ | tử, mẫu là đa thức hoặc căn của đa thức | chia tử và mẫu cho luỹ thừa cao nhất của $n$ |
| $\infty-\infty$ có căn | hiệu hai biểu thức chứa căn | nhân và chia với biểu thức liên hợp |
| Có phần dao động | xuất hiện $\sin n$, $\cos n$, $(-1)^n$ | chặn phần dao động rồi dùng định lí kẹp |
| Dạng $1^\infty$ | $(1+a_n)^{b_n}$ với $a_n\to0$, $b_n\to\infty$ | đưa về $e^{\lim a_nb_n}$ |
| Dãy truy hồi | $u_{n+1}=f(u_n)$ | chứng minh đơn điệu, bị chặn, rồi giải $L=f(L)$ |
| Tổng có $n$ số hạng | $\displaystyle\sum_{k=1}^n$ phụ thuộc $n$ | rút gọn tổng (tổng sai phân) hoặc kẹp giữa hai tổng dễ tính |

Dạng cuối cùng khó hơn cả, vì không được chuyển giới hạn vào từng số hạng: mỗi số hạng dần về $0$, nhưng số số hạng lại tăng lên. Hai ví dụ sau cho thấy hai cách xử lí.

:::example Tổng kẹp giữa hai tổng dễ tính (đề thi)
Tính $\displaystyle\lim_{n\to\infty}\left(\frac1{\sqrt{n^2+1}}+\frac1{\sqrt{n^2+2}}+\dots+\frac1{\sqrt{n^2+n}}\right)$.

**Lời giải.** Gọi $S_n$ là tổng đã cho; nó có $n$ số hạng. Số hạng nhỏ nhất là $\dfrac1{\sqrt{n^2+n}}$, số hạng lớn nhất là $\dfrac1{\sqrt{n^2+1}}$, nên
$$\frac{n}{\sqrt{n^2+n}}\le S_n\le\frac{n}{\sqrt{n^2+1}}.$$
Chia tử và mẫu cho $n$: $\dfrac{n}{\sqrt{n^2+n}}=\dfrac1{\sqrt{1+\frac1n}}\to1$ và $\dfrac{n}{\sqrt{n^2+1}}=\dfrac1{\sqrt{1+\frac1{n^2}}}\to1$.

Theo định lí kẹp, $\lim S_n=1$. Lưu ý: nếu "chuyển giới hạn vào từng số hạng" ta sẽ được $0+0+\dots=0$, một kết quả sai, vì số số hạng không cố định.
:::

:::example Tổng sai phân rút gọn được (đề thi)
Tính $\displaystyle\lim_{n\to\infty}\left(\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{n(n+1)}\right)$.

**Lời giải.** Mỗi số hạng tách được thành hiệu: $\dfrac1{k(k+1)}=\dfrac1k-\dfrac1{k+1}$. Khi cộng lại, các số hạng ở giữa triệt tiêu nhau:
$$S_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}.$$
Do đó $\lim S_n=1$.

Vậy giới hạn bằng $1$. Kĩ thuật "tổng sai phân" này sẽ quay lại khi bạn học chuỗi số ở Giải tích 2: tổng vô hạn $\sum\frac1{k(k+1)}$ hội tụ và bằng đúng $1$.
:::

## Thuật ngữ

:::terms
- dãy số | sequence
- hội tụ / phân kì | convergent / divergent
- giới hạn | limit
- định lí kẹp | squeeze theorem
- dãy đơn điệu | monotonic sequence
- bị chặn trên / dưới | bounded above / below
- công thức truy hồi | recurrence relation
- dạng vô định | indeterminate form
- lãi kép liên tục | continuous compounding
:::

## Tóm tắt

- $\lim u_n=L$: với mọi $\varepsilon>0$ có $N$ để mọi $n>N$ đều có $|u_n-L|<\varepsilon$.
- Tính giới hạn bằng phép toán, nhân liên hợp, chia cho bậc cao nhất, định lí kẹp.
- Dãy đơn điệu và bị chặn thì hội tụ; với dãy truy hồi, chứng minh hội tụ trước rồi mới giải $L=f(L)$.
- $e=\lim\left(1+\frac1n\right)^n$ và $\left(1+\frac an\right)^n\to e^a$.

## Luyện tập

Ở mỗi bài, bạn thử viết đủ các bước như khi nộp bài kiểm tra, rồi mới mở lời giải để đối chiếu.

:::exercise
Dùng định nghĩa, chứng minh $\displaystyle\lim_{n\to\infty}\frac{3n-1}{n+2}=3$. Với $\varepsilon=0{,}001$, hãy chỉ ra một chỉ số $N$ phù hợp.

::hint
**Kiến thức:** định nghĩa giới hạn bằng $\varepsilon$ và $N$.

**Gợi ý các bước:**
1. Tính $\left|\dfrac{3n-1}{n+2}-3\right|$.
2. Giải bất phương trình theo $n$.

::solution
Ta có
$$\left|\frac{3n-1}{n+2}-3\right|=\left|\frac{3n-1-3n-6}{n+2}\right|=\frac{7}{n+2}.$$

Cho $\varepsilon>0$. Ta có $\dfrac{7}{n+2}<\varepsilon\iff n>\dfrac7\varepsilon-2$. Chọn $N$ là một số tự nhiên lớn hơn $\dfrac7\varepsilon-2$; khi đó mọi $n>N$ đều thoả mãn $\left|\dfrac{3n-1}{n+2}-3\right|<\varepsilon$.

Với $\varepsilon=0{,}001$, điều kiện là $n>7000-2=6998$, nên chọn được $N=6998$.

Vậy $\displaystyle\lim_{n\to\infty}\frac{3n-1}{n+2}=3$.

**Đáp số.** Đã chứng minh; với $\varepsilon=0{,}001$ chọn $N=6998$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\frac{2n^3-n+4}{5n^3+2n^2}$.

::hint
**Kiến thức:** chia cả tử và mẫu cho luỹ thừa cao nhất của $n$.

**Gợi ý các bước:**
1. Chia tử và mẫu cho $n^3$.
2. Dùng $\dfrac{1}{n^k}\to0$.

::solution
Chia cả tử và mẫu cho $n^3$, ta được
$$\frac{2n^3-n+4}{5n^3+2n^2}=\frac{2-\frac{1}{n^2}+\frac{4}{n^3}}{5+\frac2n}.$$

Khi $n\to\infty$, các số hạng $\dfrac1{n^2}$, $\dfrac4{n^3}$, $\dfrac2n$ đều tiến tới $0$, nên giới hạn bằng $\dfrac{2}{5}$.

Vậy $\displaystyle\lim_{n\to\infty}\frac{2n^3-n+4}{5n^3+2n^2}=\frac25$.

**Đáp số.** $\dfrac25$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+4n}-n\right)$.

::hint
**Kiến thức:** nhân và chia với biểu thức liên hợp để khử dạng $\infty-\infty$.

**Gợi ý các bước:**
1. Nhân với $\dfrac{\sqrt{n^2+4n}+n}{\sqrt{n^2+4n}+n}$.
2. Chia tử và mẫu cho $n$.

::solution
Nhân và chia với biểu thức liên hợp, ta có
$$\sqrt{n^2+4n}-n=\frac{(n^2+4n)-n^2}{\sqrt{n^2+4n}+n}=\frac{4n}{\sqrt{n^2+4n}+n}=\frac{4}{\sqrt{1+\frac4n}+1}.$$

Khi $n\to\infty$ thì $\dfrac4n\to0$, nên biểu thức tiến tới $\dfrac{4}{1+1}=2$.

Vậy $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+4n}-n\right)=2$.

**Đáp số.** $2$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\frac{3n+(-1)^n}{n+1}$.

::hint
**Kiến thức:** $(-1)^n$ bị chặn; định lí kẹp hoặc chia cho $n$.

**Gợi ý các bước:**
1. Chia tử và mẫu cho $n$.
2. Chứng minh $\dfrac{(-1)^n}{n}\to0$ bằng định lí kẹp.

::solution
Chia cả tử và mẫu cho $n$, ta được
$$\frac{3n+(-1)^n}{n+1}=\frac{3+\frac{(-1)^n}{n}}{1+\frac1n}.$$

Vì $-\dfrac1n\le\dfrac{(-1)^n}{n}\le\dfrac1n$ và hai dãy ở hai đầu cùng tiến tới $0$, theo định lí kẹp, $\dfrac{(-1)^n}{n}\to0$.

Do đó giới hạn bằng $\dfrac{3+0}{1+0}=3$.

Vậy $\displaystyle\lim_{n\to\infty}\frac{3n+(-1)^n}{n+1}=3$.

**Đáp số.** $3$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\left(1+\frac2n\right)^{3n}$.

::hint
**Kiến thức:** $\left(1+\frac an\right)^n\to e^a$; tính liên tục của hàm $t\mapsto t^3$.

**Gợi ý các bước:**
1. Viết $\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac2n\right)^n\right]^3$.
2. Áp dụng giới hạn với $a=2$.

::solution
Ta có
$$\left(1+\frac2n\right)^{3n}=\left[\left(1+\frac2n\right)^{n}\right]^3.$$

Theo giới hạn cơ bản với $a=2$, ta có $\left(1+\frac2n\right)^n\to e^2$. Vì hàm $t\mapsto t^3$ liên tục, nên
$$\lim_{n\to\infty}\left(1+\frac2n\right)^{3n}=\left(e^2\right)^3=e^6.$$

Vậy giới hạn bằng $e^6$.

**Đáp số.** $e^6$.
:::

:::exercise
Cho dãy $u_1=1$, $u_{n+1}=\sqrt{u_n+6}$. Chứng minh dãy hội tụ và tìm giới hạn của nó.

::hint
**Kiến thức:** định lí Weierstrass; chứng minh bằng quy nạp.

**Gợi ý các bước:**
1. Chứng minh $0<u_n<3$ với mọi $n$.
2. Chứng minh dãy tăng, rồi giải $L=\sqrt{L+6}$.

::solution
*Bị chặn.* Ta có $0<u_1=1<3$. Nếu $0<u_k<3$ thì $0<u_{k+1}=\sqrt{u_k+6}<\sqrt9=3$. Theo quy nạp, $0<u_n<3$ với mọi $n$.

*Dãy tăng.* Với $0<u_n<3$, ta có
$$u_{n+1}^2-u_n^2=u_n+6-u_n^2=(3-u_n)(u_n+2)>0,$$
nên $u_{n+1}>u_n$.

Dãy tăng và bị chặn trên nên hội tụ về một số $L$ với $1\le L\le3$. Chuyển qua giới hạn: $L=\sqrt{L+6}$, suy ra $L^2-L-6=0$, hay $(L-3)(L+2)=0$. Vì $L>0$ nên $L=3$.

Vậy dãy hội tụ và $\lim u_n=3$.

**Đáp số.** $\lim u_n=3$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\left(\frac1{n^2+1}+\frac2{n^2+2}+\dots+\frac{n}{n^2+n}\right)$.

::hint
**Kiến thức:** định lí kẹp; $1+2+\dots+n=\dfrac{n(n+1)}2$.

**Các bước:**
1. Thay mẫu của mọi số hạng bằng $n^2+n$ (mẫu lớn nhất) để được cận dưới, bằng $n^2+1$ để được cận trên.
2. Tính giới hạn của hai cận.

::solution
Với $1\le k\le n$ ta có $n^2+1\le n^2+k\le n^2+n$, nên
$$\frac{1+2+\dots+n}{n^2+n}\le S_n\le\frac{1+2+\dots+n}{n^2+1},$$
tức là
$$\frac{n(n+1)}{2(n^2+n)}=\frac12\le S_n\le\frac{n(n+1)}{2(n^2+1)}.$$
Cận trên dần về $\dfrac12$ khi $n\to\infty$. Theo định lí kẹp, $\lim S_n=\dfrac12$.

**Đáp số.** $\dfrac12$.
:::

:::exercise
Tính $\displaystyle\lim_{n\to\infty}\left(\frac{n+1}{n-1}\right)^n$.

::hint
**Kiến thức:** dạng $1^\infty$; $\left(1+\dfrac a{m}\right)^m\to e^a$.

**Các bước:**
1. Viết $\dfrac{n+1}{n-1}=1+\dfrac2{n-1}$.
2. Đưa về dạng $e^{\lim a_nb_n}$.

::solution
Ta có $\dfrac{n+1}{n-1}=1+\dfrac2{n-1}$, với $a_n=\dfrac2{n-1}\to0$ và $b_n=n\to\infty$. Do đó
$$\lim_{n\to\infty}\left(1+\frac2{n-1}\right)^n=e^{\lim\frac{2n}{n-1}}=e^2.$$

**Đáp số.** $e^2$.
:::

:::exercise Vận dụng
Giả sử một bệnh nhân uống $100$ mg thuốc mỗi sáng, và trong một ngày cơ thể đào thải $40\%$ lượng thuốc đang có. Gọi $u_n$ là lượng thuốc (mg) trong cơ thể ngay sau liều thứ $n$, ta có $u_1=100$ và $u_{n+1}=0{,}6u_n+100$.

a) Chứng minh $u_n=250-150\cdot0{,}6^{\,n-1}$.

b) Về lâu dài, lượng thuốc ngay sau mỗi liều tiến tới bao nhiêu?

::hint
**Kiến thức:** quy nạp; $0{,}6^n\to0$.

**Gợi ý các bước:**
1. Kiểm tra công thức với $n=1$, rồi chứng minh bước quy nạp.
2. Cho $n\to\infty$.

::solution
a) Với $n=1$: $250-150\cdot0{,}6^0=100=u_1$, đúng.

Giả sử $u_k=250-150\cdot0{,}6^{\,k-1}$. Khi đó
$$u_{k+1}=0{,}6\left(250-150\cdot0{,}6^{\,k-1}\right)+100=150-150\cdot0{,}6^{\,k}+100=250-150\cdot0{,}6^{\,k}.$$
Đây đúng là công thức với $n=k+1$. Theo quy nạp, công thức đúng với mọi $n\ge1$.

b) Vì $|0{,}6|<1$ nên $0{,}6^{\,n-1}\to0$, do đó
$$\lim_{n\to\infty}u_n=250-150\cdot0=250.$$

Vậy về lâu dài, lượng thuốc ngay sau mỗi liều tiến tới $250$ mg. Các dược sĩ gọi đây là trạng thái ổn định: lượng đào thải mỗi ngày ($40\%$ của $250$, tức là $100$ mg) vừa bằng một liều.

**Đáp số.** a) Đã chứng minh; b) $250$ mg.
:::

:::exercise Thử thách
Dùng định nghĩa, chứng minh dãy $u_n=(-1)^n$ không hội tụ.

::hint
**Kiến thức:** phủ định của định nghĩa hội tụ; bất đẳng thức tam giác $|a-b|\le|a-L|+|L-b|$.

**Gợi ý các bước:**
1. Giả sử dãy hội tụ về $L$ và chọn $\varepsilon=1$.
2. Xét một chỉ số chẵn và một chỉ số lẻ lớn hơn $N$.

::solution
Giả sử ngược lại, dãy hội tụ về một số $L$. Chọn $\varepsilon=1$, khi đó tồn tại $N$ sao cho $|u_n-L|<1$ với mọi $n>N$.

Lấy một số chẵn $m>N$ và một số lẻ $k>N$. Ta có $u_m=1$ và $u_k=-1$, nên $|1-L|<1$ và $|-1-L|<1$.

Theo bất đẳng thức tam giác,
$$2=|1-(-1)|\le|1-L|+|L-(-1)|<1+1=2,$$
tức là $2<2$, vô lí.

Vậy dãy $(-1)^n$ không hội tụ, dù nó bị chặn.

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
$\displaystyle\lim_{n\to\infty}\frac{4n^2-1}{2n^2+n}$ bằng
A. $4$.
B. $2$.
C. $-1$.
D. $0$.
::key B
Chia tử và mẫu cho $n^2$: giới hạn là tỉ số các hệ số cao nhất, $\frac42=2$. Phương án C là tỉ số các hệ số tự do.

::mc TH
Dãy nào sau đây hội tụ?
A. $u_n=\dfrac{(-1)^n}{n}$.
B. $u_n=(-1)^n$.
C. $u_n=2^n$.
D. $u_n=\dfrac{2^n}{n}$.
::key A
Theo định lí kẹp, $\frac{(-1)^n}{n}\to0$. Dãy B dao động giữa $1$ và $-1$; hai dãy C, D tiến tới vô cực.

::mc TH
$\displaystyle\lim_{n\to\infty}\left(\sqrt{n^2+2n}-n\right)$ bằng
A. $0$.
B. $2$.
C. $+\infty$.
D. $1$.
::key D
Nhân liên hợp: $\frac{2n}{\sqrt{n^2+2n}+n}\to\frac{2}{2}=1$. Phương án A là kết quả của lối nghĩ sai "$\infty-\infty=0$".

::mc VD
$\displaystyle\lim_{n\to\infty}\left(1-\frac1n\right)^n$ bằng
A. $1$.
B. $e$.
C. $\dfrac1e$.
D. $0$.
::key C
Áp dụng $\left(1+\frac an\right)^n\to e^a$ với $a=-1$, được $e^{-1}=\frac1e$. Phương án A sai vì đây là dạng vô định $1^\infty$.

::tf TH TH TH VD
Cho dãy $u_n=\dfrac{n+1}{n}$. Xét tính đúng sai của các mệnh đề sau:
a) Dãy $(u_n)$ là dãy giảm.
b) Dãy $(u_n)$ bị chặn.
c) $\lim u_n=1$.
d) Với $\varepsilon=0{,}01$, mọi $n>50$ đều thoả mãn $|u_n-1|<\varepsilon$.
::key Đ Đ Đ S
a) Đúng: $u_n=1+\frac1n$ giảm. b) Đúng: $1<u_n\le2$. c) Đúng. d) Sai: $|u_n-1|=\frac1n<0{,}01$ cần $n>100$; chẳng hạn $n=60$ cho $\frac1{60}\approx0{,}017$.

::sa TH
Tính $\displaystyle\lim_{n\to\infty}\frac{5n-2}{2n+3}$.
::key 2,5
Chia tử và mẫu cho $n$: giới hạn bằng $\frac52=2{,}5$.

::sa VD
Mỗi ngày một người uống $40$ mg một loại vitamin, và đến liều hôm sau thì cơ thể đã đào thải $80\%$ lượng vitamin đang có. Về lâu dài, lượng vitamin ngay sau mỗi liều tiến tới bao nhiêu miligam?
::key 50
Ta có $u_{n+1}=0{,}2u_n+40$. Giới hạn $L$ thoả mãn $L=0{,}2L+40$, nên $L=50$ mg.
:::
