---
title: Công thức Taylor và khai triển Maclaurin
description: Đa thức Taylor, phần dư Peano và Lagrange, khai triển Maclaurin của các hàm cơ bản, dùng khai triển để tính giới hạn và tính gần đúng có đánh giá sai số.
minutes: 55
---

:::goals
- Viết được đa thức Taylor của một hàm tại một điểm và hiểu vì sao nó "bắt chước" hàm số.
- Phân biệt phần dư dạng Peano (để tính giới hạn) và dạng Lagrange (để đánh giá sai số).
- Thuộc khai triển Maclaurin của $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^\alpha$ và biết ghép chúng cho hàm hợp, hàm tích.
- Dùng khai triển để tính những giới hạn khó và tính gần đúng một giá trị với sai số cho trước.
:::

Máy tính bỏ túi không có một bảng ghi sẵn giá trị $\sin$ của mọi góc. Khi bạn bấm $\sin0{,}3$, máy chỉ làm cộng, trừ, nhân, chia trên một đa thức, và đa thức ấy đủ khéo để đúng đến chữ số cuối cùng trên màn hình. Câu hỏi của bài này là: làm sao tìm được đa thức "đóng thế" tốt nhất cho một hàm số, và nó sai bao nhiêu?

Ở bài trước, vi phân thay hàm số bằng một đường thẳng, đúng giá trị và đúng hệ số góc tại một điểm. Công thức Taylor đi tiếp: dùng parabol để khớp thêm độ cong, dùng đa thức bậc ba để khớp thêm sự thay đổi của độ cong, và cứ thế. Đây là chủ đề mà đề thi Giải tích I gần như năm nào cũng hỏi, vì nó vừa là công cụ tính giới hạn mạnh nhất, vừa là nền móng của các phương pháp tính gần đúng.

:::note Bài này trong đề cương
Ứng với mục công thức Taylor và Maclaurin trong chương 1 của học phần Giải tích I; ở MIT thuộc 18.01.
:::

## Đa thức Taylor

Giả sử ta muốn tìm đa thức $P$ bậc không quá $n$ sao cho $P$ và $f$ có cùng giá trị và cùng các đạo hàm đến cấp $n$ tại $x_0$. Viết $P(x)=a_0+a_1(x-x_0)+\dots+a_n(x-x_0)^n$ và đạo hàm $k$ lần rồi thay $x=x_0$, ta được $P^{(k)}(x_0)=k!\,a_k$. Muốn bằng $f^{(k)}(x_0)$ thì phải có $a_k=\dfrac{f^{(k)}(x_0)}{k!}$.

:::definition Đa thức Taylor
Nếu $f$ có đạo hàm đến cấp $n$ tại $x_0$, **đa thức Taylor bậc $n$** của $f$ tại $x_0$ là
$$T_n(x)=f(x_0)+\frac{f'(x_0)}{1!}(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\dots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n.$$
Khi $x_0=0$, ta gọi đó là đa thức **Maclaurin**.
:::

Với $n=1$, $T_1$ chính là tiếp tuyến, tức là xấp xỉ tuyến tính quen thuộc. Mỗi bậc thêm vào giúp đa thức bám sát hàm số trên một khoảng rộng hơn quanh $x_0$.

## Phần dư: đa thức sai bao nhiêu?

Hiệu $R_n(x)=f(x)-T_n(x)$ gọi là **phần dư**. Có hai cách mô tả nó, mỗi cách dùng cho một việc.

:::theorem Công thức Taylor với hai dạng phần dư
- **Dạng Peano.** Nếu $f$ có đạo hàm đến cấp $n$ tại $x_0$ thì $R_n(x)=o\left((x-x_0)^n\right)$ khi $x\to x_0$, nghĩa là $\dfrac{R_n(x)}{(x-x_0)^n}\to0$.
- **Dạng Lagrange.** Nếu $f$ có đạo hàm đến cấp $n+1$ trên một khoảng chứa $x_0$ và $x$ thì tồn tại $c$ nằm giữa $x_0$ và $x$ sao cho
$$R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.$$
:::

Dạng Peano chỉ nói phần dư "nhỏ hơn hẳn" số hạng cuối, đủ để tính giới hạn. Dạng Lagrange cho một con số cụ thể để chặn sai số, đủ để tính gần đúng. Với $n=0$, dạng Lagrange chính là định lí Lagrange ở bài trước.

:::example Tính số $e$ với sai số cho trước
Dùng đa thức Maclaurin bậc $5$ của $e^x$ để tính gần đúng $e$, và chứng tỏ sai số nhỏ hơn $0{,}005$.

**Lời giải.** Mọi đạo hàm của $e^x$ đều bằng $e^x$ và bằng $1$ tại $0$, nên
$$T_5(x)=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\frac{x^5}{5!}.$$
Thay $x=1$: $e\approx1+1+\dfrac12+\dfrac16+\dfrac1{24}+\dfrac1{120}\approx2{,}71667$.

Theo dạng Lagrange, sai số là $R_5(1)=\dfrac{e^c}{6!}$ với $0<c<1$. Vì $e^c<e<3$, ta có
$$0<R_5(1)<\frac{3}{720}\approx0{,}0042<0{,}005.$$

Vậy $e\approx2{,}71667$ với sai số dưới $0{,}005$. Giá trị đúng là $2{,}71828\ldots$, sai lệch thật chỉ khoảng $0{,}0016$.
:::

## Khai triển Maclaurin của các hàm cơ bản

Tính các đạo hàm tại $0$ như ví dụ trên, ta có bảng sau, tất cả khi $x\to0$. Bảng này cần thuộc như bảng cửu chương của năm nhất.

$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\dots+\frac{x^n}{n!}+o(x^n)$$
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\dots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+o\left(x^{2n+2}\right)$$
$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\dots+(-1)^n\frac{x^{2n}}{(2n)!}+o\left(x^{2n+1}\right)$$
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\dots+(-1)^{n-1}\frac{x^n}{n}+o(x^n)$$
$$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\dots+\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n+o(x^n)$$

Hai trường hợp riêng hay gặp: $\dfrac{1}{1-x}=1+x+x^2+\dots+x^n+o(x^n)$ và $\arctan x=x-\dfrac{x^3}{3}+\dfrac{x^5}{5}-\dots$. Để ý $\sin x$ chỉ có luỹ thừa lẻ vì nó là hàm lẻ, $\cos x$ chỉ có luỹ thừa chẵn vì nó là hàm chẵn.

Bạn không cần tính đạo hàm cấp cao của một hàm hợp. Hãy thay khai triển của hàm trong vào khai triển của hàm ngoài, rồi bỏ các luỹ thừa vượt quá bậc cần tìm.

:::example Khai triển hàm hợp
Khai triển Maclaurin hàm $f(x)=e^{\sin x}$ đến $x^4$.

**Lời giải.** Đặt $u=\sin x=x-\dfrac{x^3}{6}+o(x^4)$; khi $x\to0$ thì $u\to0$ và $u$ cùng bậc với $x$. Ta có
$$e^u=1+u+\frac{u^2}{2}+\frac{u^3}{6}+\frac{u^4}{24}+o(u^4).$$
Tính các luỹ thừa của $u$, chỉ giữ đến $x^4$: $u^2=x^2-\dfrac{x^4}{3}+o(x^4)$, $u^3=x^3+o(x^4)$, $u^4=x^4+o(x^4)$.

Thay vào và gom theo bậc:
$$e^{\sin x}=1+x+\frac{x^2}{2}+\left(-\frac16+\frac16\right)x^3+\left(-\frac16+\frac1{24}\right)x^4+o(x^4)=1+x+\frac{x^2}{2}-\frac{x^4}{8}+o(x^4).$$

Vậy $e^{\sin x}=1+x+\dfrac{x^2}{2}-\dfrac{x^4}{8}+o(x^4)$. Hệ số của $x^3$ bằng $0$, một điều khó đoán nếu chỉ nhìn biểu thức.
:::

## Tính giới hạn và tính gần đúng

Khi bảng vô cùng bé tương đương "thua" vì các số hạng đầu triệt tiêu nhau, khai triển Taylor giữ được số hạng kế tiếp. Quy tắc làm: khai triển tử và mẫu đến bậc thấp nhất mà không bị triệt tiêu hết.

:::example Giới hạn mà bảng tương đương không làm được
Tính $\displaystyle\lim_{x\to0}\frac{\cos x-e^{-\frac{x^2}{2}}}{x^4}$.

**Lời giải.** Mẫu là $x^4$ nên khai triển tử đến $x^4$. Ta có
$$\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}+o(x^4).$$
Với $e^u$ và $u=-\dfrac{x^2}{2}$:
$$e^{-\frac{x^2}{2}}=1-\frac{x^2}{2}+\frac12\cdot\frac{x^4}{4}+o(x^4)=1-\frac{x^2}{2}+\frac{x^4}{8}+o(x^4).$$
Trừ hai khai triển, các số hạng $1$ và $-\dfrac{x^2}{2}$ triệt tiêu:
$$\cos x-e^{-\frac{x^2}{2}}=\left(\frac1{24}-\frac18\right)x^4+o(x^4)=-\frac{x^4}{12}+o(x^4).$$

Do đó giới hạn bằng $-\dfrac1{12}$. Nếu thay $\cos x\sim1$ và $e^{-x^2/2}\sim1$, bạn sẽ được $0$, sai, vì đó là thay tương đương trong một hiệu.
:::

:::example Con lắc và xấp xỉ $\sin\theta\approx\theta$
Trong Vật lí, chu kì con lắc đơn $T=2\pi\sqrt{\dfrac lg}$ được rút ra nhờ thay $\sin\theta$ bằng $\theta$ (radian) khi góc lệch nhỏ. Với góc lệch $10^\circ$, hãy chặn sai số tuyệt đối của phép thay ấy.

**Lời giải.** Ta có $10^\circ=\dfrac{\pi}{18}\approx0{,}1745$ rad. Khai triển Maclaurin của $\sin$ đến bậc $2$ là $T_2(\theta)=\theta$ (vì hệ số của $\theta^2$ bằng $0$). Theo dạng Lagrange, với $c$ nằm giữa $0$ và $\theta$:
$$\sin\theta-\theta=R_2(\theta)=\frac{-\cos c}{3!}\theta^3,\qquad\text{nên}\qquad|\sin\theta-\theta|\leq\frac{\theta^3}{6}.$$
Thay số: $\dfrac{0{,}1745^3}{6}\approx0{,}00089$.

Vậy sai số dưới $0{,}0009$, tức là khoảng $0{,}5\%$ của $\sin10^\circ\approx0{,}1736$. Đó là lí do sách Vật lí chỉ dùng công thức này khi góc lệch nhỏ, cỡ dưới $10^\circ$.
:::

:::warning Những chỗ hay nhầm
- **Khai triển không đủ bậc.** Nếu mẫu là $x^4$ mà tử chỉ khai triển đến $x^2$, các số hạng bị triệt tiêu hết và bạn còn lại $\dfrac{o(x^2)}{x^4}$, không kết luận được gì.
- **Khai triển quá bậc rồi giữ những số hạng không chính xác.** Khi tính $u^2$ với $u=x-\frac{x^3}{6}+o(x^4)$, mọi số hạng từ $x^5$ trở đi đều nằm trong $o(x^4)$.
- **Quên giai thừa ở mẫu**, chẳng hạn viết hệ số của $x^3$ trong $\sin x$ là $-\frac13$ thay vì $-\frac16$.
- **Dùng khai triển Maclaurin khi biến không tiến tới $0$.** Với $x\to1$, hãy đặt $t=x-1$ rồi mới khai triển theo $t$.
:::

## Các dạng bài thường gặp trong đề thi

Công thức Taylor là công cụ "vạn năng" của Giải tích 1: nó giải được những giới hạn mà bảng tương đương bó tay, và cho cả đạo hàm cấp cao mà không cần đạo hàm. Đề thi hay hỏi theo các dạng dưới đây.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Khai triển hàm hợp | $f(u(x))$ với $u\to0$ | khai triển $f(u)$, thay $u$ bằng khai triển của $u(x)$, bỏ các bậc thừa |
| Khai triển tích, thương | $e^x\sin x$, $\dfrac{\sin x}{1+x}$ | nhân hai khai triển, hoặc viết $\frac1{1+x}=1-x+x^2-\dots$ |
| Giới hạn $\frac00$ "khó" | tử là hiệu triệt tiêu đến bậc cao | khai triển tử và mẫu đến cùng bậc thấp nhất khác $0$ |
| Dạng $\infty-\infty$ | hiệu hai phân thức như $\frac1{\sin^2x}-\frac1{x^2}$ | quy đồng, rồi khai triển |
| Đạo hàm cấp cao tại $0$ | "tính $f^{(n)}(0)$" với $n$ lớn | đọc hệ số $a_n$ của $x^n$ rồi $f^{(n)}(0)=n!\,a_n$ |
| Tính gần đúng có sai số | "với sai số không quá…" | dùng phần dư Lagrange để chọn bậc |

:::example Đạo hàm cấp mười mà không cần đạo hàm (đề thi)
Cho $f(x)=x^2e^x$. Tính $f^{(10)}(0)$.

**Lời giải.** Khai triển $e^x=\displaystyle\sum_{k\ge0}\frac{x^k}{k!}$, nên
$$f(x)=x^2e^x=\sum_{k\ge0}\frac{x^{k+2}}{k!}.$$
Hệ số của $x^{10}$ ứng với $k=8$, tức $a_{10}=\dfrac1{8!}$. Vì hệ số Maclaurin là $a_n=\dfrac{f^{(n)}(0)}{n!}$, ta có
$$f^{(10)}(0)=10!\cdot\frac1{8!}=10\cdot9=90.$$

Vậy $f^{(10)}(0)=90$. So với việc đạo hàm mười lần (hoặc dùng công thức Leibniz), cách đọc hệ số nhanh hơn nhiều và ít nhầm hơn.
:::

:::example Dạng $\infty-\infty$ giải bằng Taylor (đề thi)
Tính $\displaystyle\lim_{x\to0}\left(\frac1{\sin^2x}-\frac1{x^2}\right)$.

**Lời giải.** Quy đồng:
$$\frac1{\sin^2x}-\frac1{x^2}=\frac{x^2-\sin^2x}{x^2\sin^2x}.$$
Từ $\sin x=x-\dfrac{x^3}6+o(x^3)$ ta có $\sin^2x=x^2-\dfrac{x^4}3+o(x^4)$, nên tử bằng $\dfrac{x^4}3+o(x^4)$. Mẫu $x^2\sin^2x\sim x^4$. Do đó
$$\lim_{x\to0}\frac{\frac{x^4}3+o(x^4)}{x^4}=\frac13.$$

Vậy giới hạn bằng $\dfrac13$. Thay $\sin x\sim x$ ngay từ đầu sẽ cho $0$, sai; dùng L'Hôpital thì phải đạo hàm bốn lần.
:::

:::graph Các đa thức Maclaurin bậc $1$, $3$, $5$ ôm sát $y=\sin x$ ngày càng rộng
alt: Đồ thị y bằng sin x cùng ba đa thức x, x trừ x mũ 3 chia 6, và x trừ x mũ 3 chia 6 cộng x mũ 5 chia 120; gần gốc toạ độ cả ba trùng với sin x, và đa thức bậc càng cao thì bám sát sin x trên khoảng càng rộng
x: -5..5
y: -2..2
plot: sin(x)
plot: x ; dashed
plot: x-x^3/6 ; dashed
plot: x-x^3/6+x^5/120 ; dashed
:::

## Thuật ngữ

:::terms
- đa thức Taylor | Taylor polynomial
- khai triển Maclaurin | Maclaurin expansion
- phần dư | remainder
- phần dư dạng Peano | Peano form of the remainder
- phần dư dạng Lagrange | Lagrange form of the remainder
- vô cùng bé bậc cao hơn | higher-order infinitesimal
- sai số tuyệt đối | absolute error
:::

## Tóm tắt

- $T_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$; Maclaurin là trường hợp $x_0=0$.
- Phần dư Peano $o\left((x-x_0)^n\right)$ dùng để tính giới hạn.
- Phần dư Lagrange $\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}$ dùng để chặn sai số.
- Thuộc khai triển của $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, $(1+x)^\alpha$; hàm hợp thì thay khai triển vào nhau.
- Tính giới hạn: khai triển đến bậc thấp nhất không bị triệt tiêu hết.

## Luyện tập

Bạn hãy viết đủ phần $o(\cdot)$ ở mỗi khai triển; đó là thói quen giúp bạn không bao giờ giữ thừa hay thiếu số hạng.

:::exercise
Bằng cách tính đạo hàm, viết khai triển Maclaurin của $f(x)=\ln(1+x)$ đến $x^4$.

::hint
**Kiến thức:** hệ số $\dfrac{f^{(k)}(0)}{k!}$.

**Gợi ý các bước:**
1. Tính $f'$, $f''$, $f'''$, $f^{(4)}$.
2. Thay $x=0$ và chia cho giai thừa.

::solution
Ta có $f'(x)=\dfrac{1}{1+x}$, $f''(x)=-\dfrac{1}{(1+x)^2}$, $f'''(x)=\dfrac{2}{(1+x)^3}$, $f^{(4)}(x)=-\dfrac{6}{(1+x)^4}$.

Tại $0$: $f(0)=0$, $f'(0)=1$, $f''(0)=-1$, $f'''(0)=2$, $f^{(4)}(0)=-6$. Do đó
$$\ln(1+x)=x-\frac{x^2}{2}+\frac{2}{6}x^3-\frac{6}{24}x^4+o(x^4)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+o(x^4).$$

**Đáp số.** $x-\dfrac{x^2}{2}+\dfrac{x^3}{3}-\dfrac{x^4}{4}+o(x^4)$.
:::

:::exercise
Viết khai triển Taylor của $f(x)=\dfrac1x$ tại $x_0=1$ đến $(x-1)^3$.

::hint
**Kiến thức:** đặt $t=x-1$ rồi dùng khai triển của $\dfrac{1}{1+t}$.

**Gợi ý các bước:**
1. $\dfrac1x=\dfrac{1}{1+t}$ với $t=x-1\to0$.
2. Dùng $\dfrac{1}{1+t}=1-t+t^2-t^3+o(t^3)$.

::solution
Đặt $t=x-1$; khi $x\to1$ thì $t\to0$. Ta có $\dfrac1x=\dfrac{1}{1+t}=(1+t)^{-1}$. Theo khai triển của $(1+t)^\alpha$ với $\alpha=-1$:
$$\frac{1}{1+t}=1-t+t^2-t^3+o(t^3).$$

Vậy $\dfrac1x=1-(x-1)+(x-1)^2-(x-1)^3+o\left((x-1)^3\right)$.

**Đáp số.** $1-(x-1)+(x-1)^2-(x-1)^3+o\left((x-1)^3\right)$.
:::

:::exercise
Khai triển Maclaurin hàm $f(x)=\sin^2x$ đến $x^4$.

::hint
**Kiến thức:** hạ bậc $\sin^2x=\dfrac{1-\cos2x}{2}$; khai triển của $\cos u$.

**Gợi ý các bước:**
1. Khai triển $\cos2x$ đến $x^4$.
2. Thay vào công thức hạ bậc.

::solution
Ta có $\cos2x=1-\dfrac{(2x)^2}{2}+\dfrac{(2x)^4}{24}+o(x^4)=1-2x^2+\dfrac{2x^4}{3}+o(x^4)$. Do đó
$$\sin^2x=\frac{1-\cos2x}{2}=x^2-\frac{x^4}{3}+o(x^4).$$

**Đáp số.** $x^2-\dfrac{x^4}{3}+o(x^4)$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{\sin x-x+\frac{x^3}{6}}{x^5}$.

::hint
**Kiến thức:** khai triển $\sin x$ đến $x^5$.

**Gợi ý các bước:**
1. $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$.
2. Thay vào tử, rút gọn.

::solution
Ta có $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$, nên tử bằng $\dfrac{x^5}{120}+o(x^5)$. Do đó
$$\lim_{x\to0}\frac{\sin x-x+\frac{x^3}{6}}{x^5}=\frac{1}{120}.$$

**Đáp số.** $\dfrac{1}{120}$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{e^x\sin x-x(1+x)}{x^3}$.

::hint
**Kiến thức:** nhân hai khai triển, chỉ giữ đến $x^3$.

**Gợi ý các bước:**
1. $e^x=1+x+\dfrac{x^2}{2}+o(x^2)$, $\sin x=x-\dfrac{x^3}{6}+o(x^3)$.
2. Nhân lại, tìm hệ số của $x^3$.

::solution
Nhân hai khai triển, giữ các số hạng đến $x^3$:
$$e^x\sin x=\left(1+x+\frac{x^2}{2}+o(x^2)\right)\left(x-\frac{x^3}{6}+o(x^3)\right)=x+x^2+\left(\frac12-\frac16\right)x^3+o(x^3).$$
Do đó $e^x\sin x-x-x^2=\dfrac{x^3}{3}+o(x^3)$, và giới hạn bằng $\dfrac13$.

**Đáp số.** $\dfrac13$.
:::

:::exercise
Dùng đa thức Maclaurin bậc $3$ của $\ln(1+x)$, tính gần đúng $\ln1{,}1$ và chặn sai số.

::hint
**Kiến thức:** phần dư Lagrange với $f^{(4)}(x)=-\dfrac{6}{(1+x)^4}$.

**Gợi ý các bước:**
1. Tính $T_3(0{,}1)$.
2. $|R_3(0{,}1)|=\dfrac{6}{(1+c)^4\cdot4!}\cdot0{,}1^4\leq\dfrac{0{,}1^4}{4}$.

::solution
Ta có $T_3(x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$, nên
$$\ln1{,}1\approx0{,}1-0{,}005+0{,}000333\approx0{,}095333.$$

Theo dạng Lagrange, với $c\in(0; 0{,}1)$:
$$|R_3(0{,}1)|=\frac{6}{(1+c)^4}\cdot\frac{0{,}1^4}{24}\leq\frac{0{,}1^4}{4}=0{,}000025.$$

Vậy $\ln1{,}1\approx0{,}09533$ với sai số không quá $0{,}000025$. Giá trị đúng là $0{,}095310\ldots$

**Đáp số.** $\ln1{,}1\approx0{,}09533$, sai số không quá $0{,}000025$.
:::

:::exercise
Cho $f(x)=\arctan(x^2)$. Tính $f^{(6)}(0)$.

::hint
**Kiến thức:** $\arctan u=u-\dfrac{u^3}3+o(u^3)$; $f^{(n)}(0)=n!\,a_n$.

**Các bước:**
1. Thay $u=x^2$ để được khai triển đến $x^6$.
2. Đọc hệ số của $x^6$.

::solution
Thay $u=x^2$: $\arctan(x^2)=x^2-\dfrac{x^6}3+o(x^6)$. Hệ số của $x^6$ là $a_6=-\dfrac13$, nên
$$f^{(6)}(0)=6!\cdot\left(-\frac13\right)=-\frac{720}3=-240.$$

**Đáp số.** $-240$.
:::

:::exercise
Tính $\displaystyle\lim_{x\to0}\frac{\cos x-e^{-x^2/2}}{x^4}$.

::hint
**Kiến thức:** khai triển $\cos x$ và $e^u$ với $u=-\dfrac{x^2}2$ đến $x^4$.

**Các bước:**
1. Viết hai khai triển đến $x^4$.
2. Trừ cho nhau và chia cho $x^4$.

::solution
Ta có $\cos x=1-\dfrac{x^2}2+\dfrac{x^4}{24}+o(x^4)$ và
$$e^{-x^2/2}=1-\frac{x^2}2+\frac12\left(\frac{x^2}2\right)^2+o(x^4)=1-\frac{x^2}2+\frac{x^4}8+o(x^4).$$
Trừ cho nhau: $\cos x-e^{-x^2/2}=\left(\dfrac1{24}-\dfrac18\right)x^4+o(x^4)=-\dfrac{x^4}{12}+o(x^4)$. Do đó giới hạn bằng $-\dfrac1{12}$.

Hai hàm trùng nhau đến bậc hai, nên chỉ khai triển đến $x^2$ là chưa đủ để thấy sự khác biệt.

**Đáp số.** $-\dfrac1{12}$.
:::

:::exercise Vận dụng
Theo thuyết tương đối, động năng của một vật khối lượng $m$ chuyển động với tốc độ $v$ là $E=mc^2\left(\left(1-\dfrac{v^2}{c^2}\right)^{-\frac12}-1\right)$, với $c$ là tốc độ ánh sáng. Dùng khai triển của $(1+x)^\alpha$, chứng tỏ $E\approx\dfrac12mv^2$ khi $v$ nhỏ so với $c$, và cho biết số hạng hiệu chỉnh kế tiếp bằng bao nhiêu phần trăm của $\dfrac12mv^2$ khi $v=0{,}1c$.

::hint
**Kiến thức:** $(1+x)^\alpha=1+\alpha x+\dfrac{\alpha(\alpha-1)}{2}x^2+o(x^2)$ với $\alpha=-\dfrac12$, $x=-\dfrac{v^2}{c^2}$.

**Gợi ý các bước:**
1. Khai triển $(1-u)^{-\frac12}$ với $u=\dfrac{v^2}{c^2}$.
2. Nhân với $mc^2$ rồi so hai số hạng đầu.

::solution
Đặt $u=\dfrac{v^2}{c^2}$. Theo khai triển của $(1+x)^\alpha$ với $\alpha=-\dfrac12$ và $x=-u$:
$$(1-u)^{-\frac12}=1+\frac12u+\frac{\left(-\frac12\right)\left(-\frac32\right)}{2}u^2+o(u^2)=1+\frac12u+\frac38u^2+o(u^2).$$

Do đó
$$E=mc^2\left(\frac12\cdot\frac{v^2}{c^2}+\frac38\cdot\frac{v^4}{c^4}+\dots\right)=\frac12mv^2+\frac38\cdot\frac{mv^4}{c^2}+\dots$$
Khi $v$ nhỏ so với $c$, số hạng thứ hai rất nhỏ, nên $E\approx\dfrac12mv^2$, đúng công thức Vật lí lớp 10.

Tỉ số giữa số hạng hiệu chỉnh và $\dfrac12mv^2$ là $\dfrac34\cdot\dfrac{v^2}{c^2}$. Với $v=0{,}1c$, tỉ số bằng $\dfrac34\cdot0{,}01=0{,}0075$, tức là $0{,}75\%$.

**Đáp số.** $E\approx\dfrac12mv^2$; số hạng hiệu chỉnh khoảng $0{,}75\%$.
:::

:::exercise Thử thách
Tìm các hằng số $a$, $b$ để $x-(a+b\cos x)\sin x$ là vô cùng bé có bậc cao nhất có thể khi $x\to0$, và cho biết bậc ấy.

::hint
**Kiến thức:** khai triển $\sin x$ và $\cos x\sin x=\dfrac12\sin2x$.

**Gợi ý các bước:**
1. Khai triển $(a+b\cos x)\sin x$ đến $x^5$.
2. Cho hệ số của $x$ bằng $1$ và hệ số của $x^3$ bằng $0$.

::solution
Ta có $\sin x=x-\dfrac{x^3}{6}+\dfrac{x^5}{120}+o(x^5)$ và $\cos x\sin x=\dfrac12\sin2x=x-\dfrac{2x^3}{3}+\dfrac{2x^5}{15}+o(x^5)$. Do đó
$$(a+b\cos x)\sin x=(a+b)x-\left(\frac a6+\frac{2b}{3}\right)x^3+\left(\frac{a}{120}+\frac{2b}{15}\right)x^5+o(x^5).$$

Để hiệu với $x$ có bậc cao nhất, cần triệt tiêu hệ số của $x$ và $x^3$:
$$a+b=1,\qquad\frac a6+\frac{2b}{3}=0.$$
Từ phương trình thứ hai, $a=-4b$; thay vào phương trình đầu được $-3b=1$, nên $b=-\dfrac13$ và $a=\dfrac43$.

Khi đó hệ số của $x^5$ trong $(a+b\cos x)\sin x$ là $\dfrac{4/3}{120}-\dfrac{2}{45}=\dfrac{1}{90}-\dfrac{4}{90}=-\dfrac{1}{30}$, nên
$$x-\left(\frac43-\frac13\cos x\right)\sin x=\frac{x^5}{30}+o(x^5).$$

Vậy $a=\dfrac43$, $b=-\dfrac13$, và biểu thức là vô cùng bé bậc $5$.

**Đáp số.** $a=\dfrac43$, $b=-\dfrac13$; bậc $5$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khai triển Maclaurin của $e^x$ đến $x^3$ là
A. $1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}+o(x^3)$.
B. $1+x+x^2+x^3+o(x^3)$.
C. $x+\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$.
D. $1+x+\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$.
::key A
Hệ số của $x^k$ là $\frac{1}{k!}$. Phương án B là khai triển của $\frac{1}{1-x}$; phương án D nhầm $3!$ thành $3$.

::mc TH
Hệ số của $x^3$ trong khai triển Maclaurin của $\sin x$ là
A. $\dfrac16$.
B. $-\dfrac13$.
C. $-\dfrac16$.
D. $0$.
::key C
$\sin x=x-\frac{x^3}{3!}+\dots$, và $3!=6$.

::mc TH
$\displaystyle\lim_{x\to0}\frac{1-\cos x-\frac{x^2}{2}}{x^4}$ bằng
A. $\dfrac1{24}$.
B. $0$.
C. $-\dfrac12$.
D. $-\dfrac1{24}$.
::key D
$1-\cos x=\frac{x^2}{2}-\frac{x^4}{24}+o(x^4)$, nên tử bằng $-\frac{x^4}{24}+o(x^4)$.

::mc VD
Hàm số $f$ có khai triển $f(x)=2-3x+5x^2+o(x^2)$ khi $x\to0$. Giá trị $f''(0)$ là
A. $5$.
B. $10$.
C. $\dfrac52$.
D. $-3$.
::key B
Hệ số của $x^2$ là $\frac{f''(0)}{2!}=5$, nên $f''(0)=10$.

::tf NB TH TH VD
Cho $f(x)=e^{2x}$. Xét tính đúng sai của các mệnh đề sau:
a) Đa thức Maclaurin bậc $1$ của $f$ là $1+2x$.
b) Hệ số của $x^2$ trong khai triển Maclaurin của $f$ là $2$.
c) $f'''(0)=6$.
d) Dùng đa thức Maclaurin bậc $2$, $e^{0{,}2}\approx1{,}22$.
::key Đ Đ S Đ
a) Đúng: $f(0)=1$, $f'(0)=2$. b) Đúng: $\frac{(2x)^2}{2}=2x^2$. c) Sai: $f'''(0)=8$. d) Đúng: thay $x=0{,}1$ được $1+0{,}2+0{,}02=1{,}22$.

::sa TH
Tính $\displaystyle\lim_{x\to0}\frac{\ln(1+x)-x}{x^2}$.
::key -0,5
$\ln(1+x)-x=-\frac{x^2}{2}+o(x^2)$, nên giới hạn bằng $-\frac12=-0{,}5$.

::sa VD
Đứng trên một ngọn đồi cao $h=0{,}1$ km nhìn ra biển, khoảng cách tới đường chân trời là $d=\sqrt{2Rh+h^2}$, với bán kính Trái Đất $R=6371$ km. Vì $h$ rất nhỏ so với $R$, bỏ số hạng $h^2$ để được $d\approx\sqrt{2Rh}$. Tính $d$ theo xấp xỉ ấy, làm tròn đến hàng đơn vị của km.
::key 36
$d\approx\sqrt{2\cdot6371\cdot0{,}1}=\sqrt{1274{,}2}\approx35{,}7$ km, làm tròn được $36$ km.
:::
