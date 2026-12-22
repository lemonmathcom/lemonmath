---
title: Lượng giác
slug: luong-giac-lop-11
grade: 11
chapter: trig-functions
description: Tóm tắt góc lượng giác, công thức lượng giác, hàm số và phương trình lượng giác cơ bản, 8 dạng toán có lời giải và 10 bài luyện tập.
minutes: 150
---

:::goals
- Đổi số đo giữa độ và radian, tính độ dài cung, xác định điểm biểu diễn của một góc lượng giác.
- Tính giá trị lượng giác nhờ bảng giá trị đặc biệt, dấu theo góc phần tư, hệ thức cơ bản và các góc liên quan.
- Dùng công thức cộng, nhân đôi, biến đổi tích và tổng để tính giá trị, rút gọn, chứng minh.
- Tìm tập xác định, tính chẵn lẻ, chu kì, tập giá trị của hàm số lượng giác.
- Giải phương trình lượng giác cơ bản và phương trình đưa về dạng cơ bản, chọn nghiệm trong một khoảng.
- Giải bài toán thực tế về dao động, vòng quay, độ dài ngày.
:::

Cabin của một vòng quay cứ lên rồi xuống, con lắc cứ qua rồi lại, ngày hè dài rồi ngắn dần vào đông. Những chuyển động lặp lại như vậy được mô tả bằng các hàm số lượng giác. Chương này nối dài những gì bạn biết về sin, cos của góc trong tam giác thành công cụ cho góc bất kì, rồi dùng nó để trả lời câu hỏi kiểu "cabin ở trên độ cao $46$ m trong bao lâu?". Đây cũng là nền móng cho đạo hàm và tích phân ở các lớp sau.

Bạn nên đọc phần kiến thức cần nhớ trước, chỗ nào còn mơ hồ thì mở lại bài học trên Lemonmath. Sau đó học từng dạng: đọc phương pháp, tự giải ví dụ trên giấy rồi mới so với lời giải. Ở phần luyện tập, hãy làm hết sức trước khi mở gợi ý, và chỉ mở lời giải khi đã có đáp số của riêng mình. Với phương trình, hãy tập thói quen thử lại một nghiệm bằng máy tính cầm tay.

## Kiến thức cần nhớ

### Góc lượng giác và số đo

:::definition Góc lượng giác
Cho hai tia $Ou$, $Ov$. Tia $Om$ quay quanh $O$ từ vị trí $Ou$ đến vị trí $Ov$ theo một chiều nhất định tạo nên góc lượng giác $(Ou, Ov)$, với tia đầu $Ou$ và tia cuối $Ov$. Chiều ngược chiều kim đồng hồ là chiều dương. Nếu một số đo của $(Ou, Ov)$ là $\alpha$ thì mọi số đo của nó có dạng $\alpha+k2\pi$ (hay $\alpha^\circ+k360^\circ$), $k\in\mathbb Z$.
:::

**Hệ thức Chasles.** Nếu góc $(Ou, Ov)$ có số đo $a$ và góc $(Ov, Ow)$ có số đo $b$ thì góc $(Ou, Ow)$ có số đo $a+b+k2\pi$, $k\in\mathbb Z$.

:::definition Radian
Góc ở tâm chắn một cung có độ dài bằng bán kính có số đo $1$ radian. Ta có $180^\circ=\pi$ rad, nên $1^\circ=\dfrac\pi{180}$ rad và $1$ rad $=\left(\dfrac{180}{\pi}\right)^\circ\approx57{,}3^\circ$.
:::

Cung tròn bán kính $R$ chắn góc ở tâm $\alpha$ (radian) có độ dài $l=R\alpha$. Công thức gọn này là lí do ta dùng radian; góc cho bằng độ phải đổi sang radian trước.

| Độ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|---|---|---|
| Radian | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ | $\dfrac{2\pi}3$ | $\dfrac{3\pi}4$ | $\dfrac{5\pi}6$ | $\pi$ |

### Giá trị lượng giác của góc lượng giác

:::definition Giá trị lượng giác
Trên đường tròn lượng giác (tâm $O$, bán kính $1$, chiều dương ngược chiều kim đồng hồ, điểm gốc $A(1; 0)$), gọi $M(x_M; y_M)$ là điểm biểu diễn góc lượng giác $\alpha$. Khi đó
$$\cos\alpha=x_M,\qquad \sin\alpha=y_M,\qquad \tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}\ (\cos\alpha\neq0),\qquad \cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}\ (\sin\alpha\neq0).$$
:::

- $-1\le\sin\alpha\le1$ và $-1\le\cos\alpha\le1$ với mọi $\alpha$.
- $\tan\alpha$ xác định khi $\alpha\neq\dfrac\pi2+k\pi$; $\cot\alpha$ xác định khi $\alpha\neq k\pi$ ($k\in\mathbb Z$).
- $\sin(\alpha+k2\pi)=\sin\alpha$, $\cos(\alpha+k2\pi)=\cos\alpha$, $\tan(\alpha+k\pi)=\tan\alpha$, $\cot(\alpha+k\pi)=\cot\alpha$.

Dấu của $\cos\alpha$ là dấu hoành độ của $M$, dấu của $\sin\alpha$ là dấu tung độ:

| Góc phần tư chứa $M$ | I | II | III | IV |
|---|---|---|---|---|
| $\sin\alpha$ | $+$ | $+$ | $-$ | $-$ |
| $\cos\alpha$ | $+$ | $-$ | $-$ | $+$ |
| $\tan\alpha$, $\cot\alpha$ | $+$ | $-$ | $+$ | $-$ |

| $\alpha$ | $0$ | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ |
|---|---|---|---|---|---|
| $\sin\alpha$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}2$ | $\dfrac{\sqrt3}2$ | $1$ |
| $\cos\alpha$ | $1$ | $\dfrac{\sqrt3}2$ | $\dfrac{\sqrt2}2$ | $\dfrac12$ | $0$ |
| $\tan\alpha$ | $0$ | $\dfrac{\sqrt3}3$ | $1$ | $\sqrt3$ | không xác định |
| $\cot\alpha$ | không xác định | $\sqrt3$ | $1$ | $\dfrac{\sqrt3}3$ | $0$ |

:::theorem Hệ thức lượng giác cơ bản
Với mọi $\alpha$ làm các biểu thức có nghĩa:
$$\sin^2\alpha+\cos^2\alpha=1,\qquad \tan\alpha\cdot\cot\alpha=1,\qquad 1+\tan^2\alpha=\dfrac1{\cos^2\alpha},\qquad 1+\cot^2\alpha=\dfrac1{\sin^2\alpha}.$$
:::

Hệ thức đầu tiên đến từ việc $M(\cos\alpha; \sin\alpha)$ nằm trên đường tròn $x^2+y^2=1$; chia hai vế cho $\cos^2\alpha$ hoặc $\sin^2\alpha$ ta được hai hệ thức cuối.

:::theorem Giá trị lượng giác của các góc liên quan đặc biệt (cung liên kết)
- Góc đối nhau: $\sin(-\alpha)=-\sin\alpha$, $\cos(-\alpha)=\cos\alpha$, $\tan(-\alpha)=-\tan\alpha$, $\cot(-\alpha)=-\cot\alpha$.
- Góc bù nhau: $\sin(\pi-\alpha)=\sin\alpha$, $\cos(\pi-\alpha)=-\cos\alpha$, $\tan(\pi-\alpha)=-\tan\alpha$, $\cot(\pi-\alpha)=-\cot\alpha$.
- Góc hơn kém $\pi$: $\sin(\pi+\alpha)=-\sin\alpha$, $\cos(\pi+\alpha)=-\cos\alpha$, $\tan(\pi+\alpha)=\tan\alpha$, $\cot(\pi+\alpha)=\cot\alpha$.
- Góc phụ nhau: $\sin\left(\dfrac\pi2-\alpha\right)=\cos\alpha$, $\cos\left(\dfrac\pi2-\alpha\right)=\sin\alpha$, $\tan\left(\dfrac\pi2-\alpha\right)=\cot\alpha$, $\cot\left(\dfrac\pi2-\alpha\right)=\tan\alpha$.
:::

Mỗi dòng là một phép đối xứng điểm $M$: qua trục $Ox$ (góc đối), trục $Oy$ (góc bù), gốc $O$ (hơn kém $\pi$), đường thẳng $y=x$ (góc phụ).

### Công thức lượng giác

:::theorem Công thức cộng
$$\begin{aligned}\cos(a\pm b)&=\cos a\cos b\mp\sin a\sin b,\\ \sin(a\pm b)&=\sin a\cos b\pm\cos a\sin b,\\ \tan(a\pm b)&=\dfrac{\tan a\pm\tan b}{1\mp\tan a\tan b}\quad(\text{khi các biểu thức xác định}).\end{aligned}$$
:::

:::theorem Công thức nhân đôi và hạ bậc
$$\sin2a=2\sin a\cos a,\qquad \cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a,\qquad \tan2a=\dfrac{2\tan a}{1-\tan^2a},$$
$$\cos^2a=\dfrac{1+\cos2a}2,\qquad \sin^2a=\dfrac{1-\cos2a}2.$$
:::

:::theorem Công thức biến đổi tích thành tổng
$$\begin{aligned}\cos a\cos b&=\dfrac12\left[\cos(a-b)+\cos(a+b)\right],\\ \sin a\sin b&=\dfrac12\left[\cos(a-b)-\cos(a+b)\right],\\ \sin a\cos b&=\dfrac12\left[\sin(a-b)+\sin(a+b)\right].\end{aligned}$$
:::

:::theorem Công thức biến đổi tổng thành tích
$$\begin{aligned}\cos u+\cos v&=2\cos\dfrac{u+v}2\cos\dfrac{u-v}2, & \cos u-\cos v&=-2\sin\dfrac{u+v}2\sin\dfrac{u-v}2,\\ \sin u+\sin v&=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2, & \sin u-\sin v&=2\cos\dfrac{u+v}2\sin\dfrac{u-v}2.\end{aligned}$$
:::

Chỉ cần nhớ chắc công thức cộng: thay $b=a$ được công thức nhân đôi; cộng, trừ hai công thức cộng được công thức tích thành tổng; đọc ngược với $u=a+b$, $v=a-b$ được công thức tổng thành tích.

### Hàm số lượng giác

:::definition Hàm số tuần hoàn
Hàm số $y=f(x)$ có tập xác định $D$ là hàm số tuần hoàn nếu có số $T>0$ sao cho với mọi $x\in D$ thì $x\pm T\in D$ và $f(x+T)=f(x)$. Số $T$ dương nhỏ nhất như vậy (nếu có) là chu kì của hàm số.
:::

| | $y=\sin x$ | $y=\cos x$ | $y=\tan x$ | $y=\cot x$ |
|---|---|---|---|---|
| Tập xác định | $\mathbb R$ | $\mathbb R$ | $x\neq\dfrac\pi2+k\pi$ | $x\neq k\pi$ |
| Tập giá trị | $[-1; 1]$ | $[-1; 1]$ | $\mathbb R$ | $\mathbb R$ |
| Chẵn, lẻ | lẻ | chẵn | lẻ | lẻ |
| Chu kì | $2\pi$ | $2\pi$ | $\pi$ | $\pi$ |
| Đồng biến trên | $\left(-\dfrac\pi2+k2\pi; \dfrac\pi2+k2\pi\right)$ | $(-\pi+k2\pi; k2\pi)$ | $\left(-\dfrac\pi2+k\pi; \dfrac\pi2+k\pi\right)$ | không có |
| Nghịch biến trên | $\left(\dfrac\pi2+k2\pi; \dfrac{3\pi}2+k2\pi\right)$ | $(k2\pi; \pi+k2\pi)$ | không có | $(k\pi; \pi+k\pi)$ |

**Đồ thị, mô tả bằng lời.** Trên đoạn $[0; 2\pi]$, đồ thị $y=\sin x$ đi qua $(0; 0)$, $\left(\dfrac\pi2; 1\right)$, $(\pi; 0)$, $\left(\dfrac{3\pi}2; -1\right)$, $(2\pi; 0)$, có dạng một làn sóng. Đồ thị $y=\cos x$ có cùng hình dạng, dịch sang trái $\dfrac\pi2$ (vì $\cos x=\sin\left(x+\dfrac\pi2\right)$). Đồ thị $y=\tan x$ gồm các nhánh đi lên giữa hai tiệm cận đứng liên tiếp $x=\dfrac\pi2+k\pi$; đồ thị $y=\cot x$ gồm các nhánh đi xuống giữa hai tiệm cận $x=k\pi$. Đồ thị hàm lẻ đối xứng qua gốc $O$, đồ thị hàm chẵn đối xứng qua trục tung.

:::theorem Chu kì và tập giá trị của hàm số dạng mở rộng
Với $a\neq0$, $b\neq0$: hàm số $y=a\sin(bx+c)+d$ và $y=a\cos(bx+c)+d$ tuần hoàn với chu kì $T=\dfrac{2\pi}{|b|}$, có tập giá trị $[d-|a|; d+|a|]$. Hàm số $y=\tan(bx+c)$ và $y=\cot(bx+c)$ tuần hoàn với chu kì $\dfrac\pi{|b|}$.
:::

Vì sao? Khi $x$ tăng thêm $\dfrac{2\pi}{|b|}$ thì $bx+c$ thay đổi đúng $2\pi$, nên giá trị của sin, cos lặp lại.

### Phương trình lượng giác cơ bản

:::theorem Công thức nghiệm ($k\in\mathbb Z$)
- $\sin x=m$: vô nghiệm nếu $|m|>1$; nếu $|m|\le1$ và $\sin\alpha=m$ thì $x=\alpha+k2\pi$ hoặc $x=\pi-\alpha+k2\pi$.
- $\cos x=m$: vô nghiệm nếu $|m|>1$; nếu $|m|\le1$ và $\cos\alpha=m$ thì $x=\alpha+k2\pi$ hoặc $x=-\alpha+k2\pi$.
- $\tan x=m$ (mọi $m$): nếu $\tan\alpha=m$ thì $x=\alpha+k\pi$.
- $\cot x=m$ (mọi $m$): nếu $\cot\alpha=m$ thì $x=\alpha+k\pi$.
- Trường hợp đặc biệt: $\sin x=0\Leftrightarrow x=k\pi$; $\sin x=\pm1\Leftrightarrow x=\pm\dfrac\pi2+k2\pi$; $\cos x=0\Leftrightarrow x=\dfrac\pi2+k\pi$; $\cos x=1\Leftrightarrow x=k2\pi$; $\cos x=-1\Leftrightarrow x=\pi+k2\pi$.
:::

Tổng quát hơn, với $u$, $v$ là các biểu thức của $x$:
$$\sin u=\sin v\Leftrightarrow\left[\begin{aligned}u&=v+k2\pi\\ u&=\pi-v+k2\pi\end{aligned}\right.,\qquad \cos u=\cos v\Leftrightarrow\left[\begin{aligned}u&=v+k2\pi\\ u&=-v+k2\pi\end{aligned}\right.,$$
và $\tan u=\tan v\Leftrightarrow u=v+k\pi$ (khi $\tan u$, $\tan v$ xác định). Khi đề dùng độ, thay $\pi$ bằng $180^\circ$ và $2\pi$ bằng $360^\circ$; không viết lẫn độ với radian trong một công thức.

## Các dạng toán thường gặp

### Dạng 1. Đổi đơn vị, độ dài cung, số đo góc lượng giác

**Phương pháp.**
1. Đổi độ sang radian: nhân với $\dfrac\pi{180}$; đổi radian sang độ: nhân với $\dfrac{180}{\pi}$ (tức thay $\pi$ bằng $180^\circ$).
2. Độ dài cung: $l=R\alpha$ với $\alpha$ tính bằng radian.
3. Để biết điểm biểu diễn góc $\beta$, cộng hoặc trừ một bội của $2\pi$ để đưa $\beta$ về nửa khoảng $[0; 2\pi)$.

:::example Đổi đơn vị, độ dài cung và góc phần tư
a) Đổi $108^\circ$ sang radian và đổi $\dfrac{7\pi}{12}$ sang độ.

b) Một bánh xe có bán kính $30$ cm quay quanh trục một góc $150^\circ$. Tính quãng đường mà một điểm trên vành bánh xe đi được.

c) Điểm biểu diễn góc lượng giác có số đo $-\dfrac{25\pi}6$ nằm ở góc phần tư thứ mấy?

**Lời giải.**
a) Ta có $108^\circ=108\cdot\dfrac\pi{180}=\dfrac{3\pi}5$ và $\dfrac{7\pi}{12}=\dfrac{7\cdot180^\circ}{12}=105^\circ$.

b) Đổi góc sang radian: $150^\circ=\dfrac{5\pi}6$. Điểm trên vành đi được một cung tròn bán kính $R=30$ cm, nên quãng đường là
$$l=R\alpha=30\cdot\dfrac{5\pi}6=25\pi\approx78{,}54\ \text{(cm)}.$$

c) Ta có $-\dfrac{25\pi}6+3\cdot2\pi=\dfrac{11\pi}6$, nên góc $-\dfrac{25\pi}6$ có cùng điểm biểu diễn với góc $\dfrac{11\pi}6$. Vì $\dfrac{3\pi}2<\dfrac{11\pi}6<2\pi$ nên điểm đó thuộc góc phần tư thứ IV.

Vậy $108^\circ=\dfrac{3\pi}5$, $\dfrac{7\pi}{12}=105^\circ$; điểm trên vành đi được $25\pi\approx78{,}54$ cm; góc $-\dfrac{25\pi}6$ có điểm biểu diễn ở góc phần tư thứ IV.
:::

### Dạng 2. Tính giá trị lượng giác, rút gọn bằng các góc liên quan

**Phương pháp.**
1. Bỏ bớt bội của $2\pi$ (sin, cos) hoặc của $\pi$ (tan, cot), rồi dùng các góc liên quan để đưa về góc đặc biệt.
2. Biết một giá trị lượng giác: dùng hệ thức cơ bản tìm bình phương giá trị cần tìm, rồi chọn dấu theo góc phần tư.

:::example Góc lớn và biểu thức rút gọn
a) Tính $\cos\dfrac{17\pi}3$ và $\sin\left(-\dfrac{29\pi}6\right)$.

b) Rút gọn biểu thức $A=\sin(\pi+x)+\cos\left(\dfrac\pi2-x\right)+\cot(\pi-x)\tan x$ (với $x$ làm biểu thức có nghĩa).

**Lời giải.**
a) Ta có $\dfrac{17\pi}3=6\pi-\dfrac\pi3$, nên $\cos\dfrac{17\pi}3=\cos\left(-\dfrac\pi3\right)=\cos\dfrac\pi3=\dfrac12$.

Ta có $-\dfrac{29\pi}6=-6\pi+\dfrac{7\pi}6$ và $\dfrac{7\pi}6=\pi+\dfrac\pi6$, nên $\sin\left(-\dfrac{29\pi}6\right)=\sin\left(\pi+\dfrac\pi6\right)=-\sin\dfrac\pi6=-\dfrac12$.

b) Theo công thức các góc liên quan: $\sin(\pi+x)=-\sin x$, $\cos\left(\dfrac\pi2-x\right)=\sin x$, $\cot(\pi-x)=-\cot x$. Do đó
$$A=-\sin x+\sin x-\cot x\tan x=-1.$$

Vậy $\cos\dfrac{17\pi}3=\dfrac12$, $\sin\left(-\dfrac{29\pi}6\right)=-\dfrac12$ và $A=-1$.
:::

:::example Biết $\tan\alpha$, tính các giá trị còn lại
Cho $\tan\alpha=-2$ với $\dfrac\pi2<\alpha<\pi$.

a) Tính $\cos\alpha$, $\sin\alpha$ và $\cot\alpha$.

b) Tính $P=\dfrac{2\sin\alpha+\cos\alpha}{\sin\alpha-3\cos\alpha}$.

**Lời giải.**
a) Ta có $\cot\alpha=\dfrac1{\tan\alpha}=-\dfrac12$.

Từ $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$ suy ra $\cos^2\alpha=\dfrac1{1+4}=\dfrac15$. Vì $\dfrac\pi2<\alpha<\pi$ nên $\cos\alpha<0$, do đó $\cos\alpha=-\dfrac1{\sqrt5}=-\dfrac{\sqrt5}5$.

Suy ra $\sin\alpha=\tan\alpha\cdot\cos\alpha=(-2)\cdot\left(-\dfrac{\sqrt5}5\right)=\dfrac{2\sqrt5}5$ (dương, đúng với góc phần tư thứ II).

b) Vì $\cos\alpha\neq0$, chia cả tử và mẫu cho $\cos\alpha$:
$$P=\dfrac{2\tan\alpha+1}{\tan\alpha-3}=\dfrac{-4+1}{-2-3}=\dfrac35.$$

Vậy $\cos\alpha=-\dfrac{\sqrt5}5$, $\sin\alpha=\dfrac{2\sqrt5}5$, $\cot\alpha=-\dfrac12$ và $P=\dfrac35$.
:::

:::warning Quên chọn dấu
Hệ thức $\sin^2\alpha+\cos^2\alpha=1$ chỉ cho bình phương. Vì thế, bạn nên viết rõ một câu chọn dấu theo góc phần tư. Chỉ cần bỏ qua câu ấy là rất dễ để sót $\cos\alpha=\dfrac{\sqrt5}5$ trong khi $\alpha$ là góc tù.
:::

### Dạng 3. Áp dụng công thức cộng, nhân đôi và công thức biến đổi

**Phương pháp.**
1. Tách góc thành tổng, hiệu các góc đặc biệt ($\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$...) rồi dùng công thức cộng; gặp góc gấp đôi hoặc bình phương thì dùng công thức nhân đôi, hạ bậc.
2. Gặp tích của sin, cos thì đổi thành tổng; gặp tổng hai sin (hai cos) thì đổi thành tích để rút gọn.

:::example Tính giá trị từ một giá trị cho trước
Cho $\sin a=\dfrac35$ với $0<a<\dfrac\pi2$. Tính $\sin2a$, $\cos2a$ và $\cos\left(a+\dfrac\pi3\right)$.

**Lời giải.**
Vì $0<a<\dfrac\pi2$ nên $\cos a>0$, do đó $\cos a=\sqrt{1-\dfrac9{25}}=\dfrac45$.

Theo công thức nhân đôi:
$$\sin2a=2\sin a\cos a=2\cdot\dfrac35\cdot\dfrac45=\dfrac{24}{25},\qquad \cos2a=1-2\sin^2a=1-\dfrac{18}{25}=\dfrac7{25}.$$

Theo công thức cộng:
$$\cos\left(a+\dfrac\pi3\right)=\cos a\cos\dfrac\pi3-\sin a\sin\dfrac\pi3=\dfrac45\cdot\dfrac12-\dfrac35\cdot\dfrac{\sqrt3}2=\dfrac{4-3\sqrt3}{10}.$$

Vậy $\sin2a=\dfrac{24}{25}$, $\cos2a=\dfrac7{25}$ và $\cos\left(a+\dfrac\pi3\right)=\dfrac{4-3\sqrt3}{10}$.
:::

:::example Biến đổi tích, tổng
a) Tính $\cos75^\circ\cos15^\circ$.

b) Chứng minh rằng $\dfrac{\sin3x+\sin x}{\cos3x+\cos x}=\tan2x$ với mọi $x$ làm hai vế có nghĩa.

**Lời giải.**
a) Theo công thức biến đổi tích thành tổng:
$$\cos75^\circ\cos15^\circ=\dfrac12\left[\cos60^\circ+\cos90^\circ\right]=\dfrac12\left(\dfrac12+0\right)=\dfrac14.$$

b) Biến đổi tử và mẫu thành tích:
$$\sin3x+\sin x=2\sin2x\cos x,\qquad \cos3x+\cos x=2\cos2x\cos x.$$
Khi hai vế có nghĩa thì $\cos2x\cos x\neq0$, nên
$$\dfrac{\sin3x+\sin x}{\cos3x+\cos x}=\dfrac{2\sin2x\cos x}{2\cos2x\cos x}=\dfrac{\sin2x}{\cos2x}=\tan2x.$$

Vậy $\cos75^\circ\cos15^\circ=\dfrac14$ và đẳng thức ở câu b) được chứng minh.
:::

### Dạng 4. Tập xác định, tính chẵn lẻ và chu kì của hàm số lượng giác

**Phương pháp.**
1. Tập xác định: mẫu khác $0$; biểu thức trong $\tan$ khác $\dfrac\pi2+k\pi$; biểu thức trong $\cot$ khác $k\pi$.
2. Tính chẵn lẻ: kiểm tra tập xác định đối xứng ($x\in D\Rightarrow -x\in D$), rồi so sánh $f(-x)$ với $f(x)$.
3. Chu kì: áp dụng $T=\dfrac{2\pi}{|b|}$ (sin, cos) hoặc $T=\dfrac\pi{|b|}$ (tan, cot).

:::example Tập xác định, tính chẵn lẻ và chu kì
a) Tìm tập xác định của hàm số $y=\tan\left(2x-\dfrac\pi3\right)$.

b) Xét tính chẵn lẻ của các hàm số $f(x)=\sin x\cos2x$ và $g(x)=\sin^2x+\cos x$.

c) Tìm chu kì của các hàm số $y=3\sin(2x+1)$ và $y=\tan\dfrac{x}3$.

**Lời giải.**
a) Hàm số xác định khi $2x-\dfrac\pi3\neq\dfrac\pi2+k\pi$, tức là $2x\neq\dfrac{5\pi}6+k\pi$, hay $x\neq\dfrac{5\pi}{12}+k\dfrac\pi2$ ($k\in\mathbb Z$).

b) Hai hàm số đều có tập xác định $\mathbb R$, là tập đối xứng. Với mọi $x\in\mathbb R$:
$$f(-x)=\sin(-x)\cos(-2x)=-\sin x\cos2x=-f(x),\qquad g(-x)=(-\sin x)^2+\cos x=g(x).$$
Do đó $f$ là hàm số lẻ, $g$ là hàm số chẵn.

c) Hàm số $y=3\sin(2x+1)$ có $b=2$, nên có chu kì $\dfrac{2\pi}2=\pi$. Hàm số $y=\tan\dfrac{x}3$ có $b=\dfrac13$, nên có chu kì $\dfrac\pi{1/3}=3\pi$.

Vậy tập xác định ở câu a) là $D=\mathbb R\setminus\left\{\dfrac{5\pi}{12}+k\dfrac\pi2 \mid k\in\mathbb Z\right\}$; $f$ lẻ, $g$ chẵn; hai hàm số ở câu c) có chu kì lần lượt là $\pi$ và $3\pi$.
:::

### Dạng 5. Tập giá trị, giá trị lớn nhất và nhỏ nhất

**Phương pháp.**
1. Xuất phát từ $-1\le\sin u\le1$, $-1\le\cos u\le1$ (hoặc $0\le\sin^2u\le1$), nhân, cộng từng bước để đánh giá $y$.
2. Với $y=a\sin x+b\cos x$, dùng công thức cộng viết về một hàm $\sqrt{a^2+b^2}\sin(x+\varphi)$.
3. Luôn chỉ ra $x$ để dấu bằng xảy ra rồi mới kết luận giá trị lớn nhất, nhỏ nhất.

:::example Tập giá trị của $y=\sin x+\sqrt3\cos x$
Tìm tập giá trị của hàm số $y=\sin x+\sqrt3\cos x$.

**Lời giải.**
Ta có
$$y=2\left(\dfrac12\sin x+\dfrac{\sqrt3}2\cos x\right)=2\left(\sin x\cos\dfrac\pi3+\cos x\sin\dfrac\pi3\right)=2\sin\left(x+\dfrac\pi3\right).$$
Vì $\sin\left(x+\dfrac\pi3\right)$ nhận mọi giá trị thuộc $[-1; 1]$ nên $y$ nhận mọi giá trị thuộc $[-2; 2]$; chẳng hạn $y=2$ khi $x=\dfrac\pi6$ và $y=-2$ khi $x=-\dfrac{5\pi}6$.

Vậy tập giá trị của hàm số là $[-2; 2]$; giá trị lớn nhất là $2$, giá trị nhỏ nhất là $-2$.
:::

### Dạng 6. Phương trình lượng giác cơ bản

**Phương pháp.**
1. Đưa phương trình về dạng $\sin u=m$, $\cos u=m$, $\tan u=m$ hoặc $\cot u=m$; kiểm tra $|m|\le1$ với sin, cos.
2. Viết $m$ thành giá trị lượng giác của một góc $\alpha$ (góc đặc biệt, hoặc góc lấy từ máy tính).
3. Áp dụng công thức nghiệm cho $u$, rồi giải ra $x$: nhớ chia cả phần $k2\pi$ (hoặc $k\pi$) cho hệ số của $x$.

:::example Giải phương trình lượng giác cơ bản
Giải các phương trình sau:

a) $2\cos\left(2x-\dfrac\pi4\right)+\sqrt2=0$;

b) $\cot3x=-1$;

c) $\sin x=\dfrac13$.

**Lời giải.**
a) Phương trình tương đương với $\cos\left(2x-\dfrac\pi4\right)=-\dfrac{\sqrt2}2=\cos\dfrac{3\pi}4$. Do đó
$$\left[\begin{aligned}2x-\dfrac\pi4&=\dfrac{3\pi}4+k2\pi\\ 2x-\dfrac\pi4&=-\dfrac{3\pi}4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}2x&=\pi+k2\pi\\ 2x&=-\dfrac\pi2+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi2+k\pi\\ x&=-\dfrac\pi4+k\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

b) Điều kiện: $\sin3x\neq0$. Ta có $-1=\cot\dfrac{3\pi}4$, nên $3x=\dfrac{3\pi}4+k\pi$, tức là $x=\dfrac\pi4+k\dfrac\pi3$ ($k\in\mathbb Z$); các giá trị này thoả mãn điều kiện vì tại đó $\cot3x=-1$ xác định.

c) Vì $\left|\dfrac13\right|\le1$ nên có góc $\alpha$ thoả mãn $\sin\alpha=\dfrac13$ (máy tính cho $\alpha\approx0{,}3398$ rad, khoảng $19{,}47^\circ$). Khi đó $x=\alpha+k2\pi$ hoặc $x=\pi-\alpha+k2\pi$ ($k\in\mathbb Z$).

Vậy a) $x=\dfrac\pi2+k\pi$, $x=-\dfrac\pi4+k\pi$; b) $x=\dfrac\pi4+k\dfrac\pi3$; c) $x=\alpha+k2\pi$, $x=\pi-\alpha+k2\pi$ với $\sin\alpha=\dfrac13$ ($k\in\mathbb Z$).
:::

:::warning Nhầm công thức nghiệm giữa sin và cos
Với $\cos x=\cos\alpha$, hai họ nghiệm là $\pm\alpha+k2\pi$, không phải $\pi-\alpha+k2\pi$. Lỗi thứ hai hay gặp: giải $2x=\pi+k2\pi$ rồi viết $x=\dfrac\pi2+k2\pi$, quên chia $k2\pi$ cho $2$. Thử lại với $k=1$ sẽ thấy ngay mình mất nghiệm.
:::

### Dạng 7. Phương trình đưa về dạng cơ bản, chọn nghiệm trong khoảng

**Phương pháp.**
1. Dùng công thức (nhân đôi, cộng, tổng thành tích, góc phụ nhau) đưa về dạng $\sin u=\sin v$, $\cos u=\cos v$ hoặc dạng tích $A\cdot B=0$.
2. Phương trình bậc hai theo một hàm số lượng giác: đặt $t=\sin x$ (hoặc $\cos x$), điều kiện $-1\le t\le1$.
3. Chọn nghiệm trong một khoảng: thay từng họ nghiệm vào điều kiện, giải theo $k$, chọn $k$ nguyên.

:::example Đưa về dạng tích và dạng $\cos u=\cos v$
Giải các phương trình sau:

a) $\sin2x=\cos x$;

b) $\cos3x=\cos\left(x+\dfrac\pi4\right)$.

**Lời giải.**
a) Dùng công thức nhân đôi, phương trình trở thành $2\sin x\cos x-\cos x=0$, hay
$$\cos x(2\sin x-1)=0\Leftrightarrow\left[\begin{aligned}&\cos x=0\\ &\sin x=\dfrac12\end{aligned}\right..$$
Với $\cos x=0$ ta có $x=\dfrac\pi2+k\pi$. Với $\sin x=\dfrac12=\sin\dfrac\pi6$ ta có $x=\dfrac\pi6+k2\pi$ hoặc $x=\dfrac{5\pi}6+k2\pi$.

b) Theo công thức nghiệm của $\cos u=\cos v$:
$$\left[\begin{aligned}3x&=x+\dfrac\pi4+k2\pi\\ 3x&=-x-\dfrac\pi4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}2x&=\dfrac\pi4+k2\pi\\ 4x&=-\dfrac\pi4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi8+k\pi\\ x&=-\dfrac\pi{16}+k\dfrac\pi2\end{aligned}\right..$$

Vậy phương trình a) có nghiệm $x=\dfrac\pi2+k\pi$, $x=\dfrac\pi6+k2\pi$, $x=\dfrac{5\pi}6+k2\pi$; phương trình b) có nghiệm $x=\dfrac\pi8+k\pi$, $x=-\dfrac\pi{16}+k\dfrac\pi2$ ($k\in\mathbb Z$).
:::

:::example Tìm nghiệm thuộc một đoạn
Tìm các nghiệm thuộc đoạn $[0; 2\pi]$ của phương trình $\sin\left(2x+\dfrac\pi6\right)=\dfrac12$.

**Lời giải.**
Vì $\dfrac12=\sin\dfrac\pi6$ nên
$$\left[\begin{aligned}2x+\dfrac\pi6&=\dfrac\pi6+k2\pi\\ 2x+\dfrac\pi6&=\dfrac{5\pi}6+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=k\pi\\ x&=\dfrac\pi3+k\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

Với họ $x=k\pi$: $0\le k\pi\le2\pi\Leftrightarrow0\le k\le2$, nên $k\in\{0; 1; 2\}$, cho $x=0$, $x=\pi$, $x=2\pi$.

Với họ $x=\dfrac\pi3+k\pi$: $0\le\dfrac\pi3+k\pi\le2\pi\Leftrightarrow-\dfrac13\le k\le\dfrac53$, nên $k\in\{0; 1\}$, cho $x=\dfrac\pi3$, $x=\dfrac{4\pi}3$.

Vậy phương trình có $5$ nghiệm thuộc đoạn $[0; 2\pi]$ là $0$, $\dfrac\pi3$, $\pi$, $\dfrac{4\pi}3$, $2\pi$.
:::

:::warning Đoạn hay khoảng?
Đoạn $[0; 2\pi]$ lấy cả hai đầu mút, khoảng $(0; 2\pi)$ thì không. Trong ví dụ trên, nếu đề hỏi khoảng $(0; 2\pi)$ thì chỉ còn $3$ nghiệm. Đọc kĩ dấu ngoặc trước khi chọn $k$.
:::

### Dạng 8. Bài toán thực tế: vòng quay, dao động, độ dài ngày

**Phương pháp.**
1. Đọc ý nghĩa các đại lượng: biên độ $|a|$, giá trị trung bình $d$, chu kì $\dfrac{2\pi}{|b|}$, miền thời gian cho phép.
2. Câu hỏi "lớn nhất, nhỏ nhất" dùng tập giá trị của sin, cos; câu hỏi "khi nào bằng..." đưa về phương trình cơ bản.
3. Chọn nghiệm theo điều kiện thực tế và trả lời bằng đơn vị.

:::example Vật dao động
Li độ (cm) của một vật dao động theo thời gian $t$ (giây) là $x(t)=6\cos\left(\pi t+\dfrac\pi3\right)$, $t\ge0$.

a) Tìm chu kì dao động của vật.

b) Trong khoảng thời gian $0\le t\le2$, vào những thời điểm nào vật có li độ $-3$ cm?

**Lời giải.**
a) Hàm số có dạng $a\cos(bt+c)$ với $b=\pi$, nên chu kì là $T=\dfrac{2\pi}{\pi}=2$ (giây).

b) Ta có $x(t)=-3\Leftrightarrow\cos\left(\pi t+\dfrac\pi3\right)=-\dfrac12=\cos\dfrac{2\pi}3$, nên
$$\left[\begin{aligned}\pi t+\dfrac\pi3&=\dfrac{2\pi}3+k2\pi\\ \pi t+\dfrac\pi3&=-\dfrac{2\pi}3+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}t&=\dfrac13+2k\\ t&=-1+2k\end{aligned}\right.\quad(k\in\mathbb Z).$$
Với $0\le t\le2$: họ thứ nhất cho $t=\dfrac13$ ($k=0$); họ thứ hai cho $t=1$ ($k=1$).

Vậy chu kì dao động là $2$ giây, và vật có li độ $-3$ cm tại $t=\dfrac13$ giây và $t=1$ giây.
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Cho $\cos\alpha=\dfrac23$ với $-\dfrac\pi2<\alpha<0$. Tính $\sin\alpha$, $\tan\alpha$ và $\cot\alpha$.

::hint
**Kiến thức:** $\sin^2\alpha+\cos^2\alpha=1$; dấu của $\sin\alpha$ ở góc phần tư thứ IV.

**Gợi ý các bước:**
1. Tính $\sin^2\alpha$, rồi chọn dấu của $\sin\alpha$.
2. Tính $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ và $\cot\alpha=\dfrac1{\tan\alpha}$.

::solution
Ta có $\sin^2\alpha=1-\cos^2\alpha=1-\dfrac49=\dfrac59$.

Vì $-\dfrac\pi2<\alpha<0$ nên điểm biểu diễn $\alpha$ thuộc góc phần tư thứ IV, do đó $\sin\alpha<0$ và $\sin\alpha=-\dfrac{\sqrt5}3$.

Suy ra $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=-\dfrac{\sqrt5}3\cdot\dfrac32=-\dfrac{\sqrt5}2$ và $\cot\alpha=\dfrac1{\tan\alpha}=-\dfrac2{\sqrt5}=-\dfrac{2\sqrt5}5$.

Vậy $\sin\alpha=-\dfrac{\sqrt5}3$, $\tan\alpha=-\dfrac{\sqrt5}2$, $\cot\alpha=-\dfrac{2\sqrt5}5$.

**Đáp số.** $\sin\alpha=-\dfrac{\sqrt5}3$; $\tan\alpha=-\dfrac{\sqrt5}2$; $\cot\alpha=-\dfrac{2\sqrt5}5$.
:::

:::exercise
Tính giá trị của các biểu thức sau mà không dùng máy tính:

a) $\sin\dfrac\pi{12}$;

b) $\cos^2\dfrac\pi8-\sin^2\dfrac\pi8$;

c) $\sin75^\circ+\sin15^\circ$.

::hint
**Kiến thức:** công thức cộng, công thức nhân đôi, công thức biến đổi tổng thành tích.

**Gợi ý các bước:**
1. Viết $\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$.
2. Nhận ra $\cos^2a-\sin^2a=\cos2a$.
3. Dùng $\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2$.

::solution
a) Theo công thức cộng:
$$\sin\dfrac\pi{12}=\sin\left(\dfrac\pi3-\dfrac\pi4\right)=\dfrac{\sqrt3}2\cdot\dfrac{\sqrt2}2-\dfrac12\cdot\dfrac{\sqrt2}2=\dfrac{\sqrt6-\sqrt2}4.$$

b) Theo công thức nhân đôi: $\cos^2\dfrac\pi8-\sin^2\dfrac\pi8=\cos\dfrac\pi4=\dfrac{\sqrt2}2$.

c) Theo công thức biến đổi tổng thành tích:
$$\sin75^\circ+\sin15^\circ=2\sin45^\circ\cos30^\circ=2\cdot\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2=\dfrac{\sqrt6}2.$$

Vậy các giá trị lần lượt là $\dfrac{\sqrt6-\sqrt2}4$, $\dfrac{\sqrt2}2$ và $\dfrac{\sqrt6}2$.

**Đáp số.** a) $\dfrac{\sqrt6-\sqrt2}4$; b) $\dfrac{\sqrt2}2$; c) $\dfrac{\sqrt6}2$.
:::

:::exercise
Giải các phương trình sau:

a) $\cos x=-\dfrac12$;

b) $\sin\left(x+\dfrac\pi6\right)=1$;

c) $\sqrt3\tan2x-1=0$.

::hint
**Kiến thức:** công thức nghiệm của phương trình lượng giác cơ bản và các trường hợp đặc biệt.

**Gợi ý các bước:**
1. Viết $-\dfrac12=\cos\dfrac{2\pi}3$.
2. $\sin u=1\Leftrightarrow u=\dfrac\pi2+k2\pi$.
3. Đưa về $\tan2x=\dfrac{\sqrt3}3=\tan\dfrac\pi6$, nhớ chia cả $k\pi$ cho $2$.

::solution
a) Ta có $\cos x=\cos\dfrac{2\pi}3\Leftrightarrow x=\pm\dfrac{2\pi}3+k2\pi$ ($k\in\mathbb Z$).

b) Ta có $\sin\left(x+\dfrac\pi6\right)=1\Leftrightarrow x+\dfrac\pi6=\dfrac\pi2+k2\pi\Leftrightarrow x=\dfrac\pi3+k2\pi$ ($k\in\mathbb Z$).

c) Điều kiện: $\cos2x\neq0$. Phương trình tương đương với $\tan2x=\dfrac1{\sqrt3}=\tan\dfrac\pi6$, nên $2x=\dfrac\pi6+k\pi$, tức là $x=\dfrac\pi{12}+k\dfrac\pi2$ ($k\in\mathbb Z$). Các giá trị này thoả mãn điều kiện vì tại đó $\tan2x$ xác định.

Vậy a) $x=\pm\dfrac{2\pi}3+k2\pi$; b) $x=\dfrac\pi3+k2\pi$; c) $x=\dfrac\pi{12}+k\dfrac\pi2$ ($k\in\mathbb Z$).

**Đáp số.** a) $x=\pm\dfrac{2\pi}3+k2\pi$; b) $x=\dfrac\pi3+k2\pi$; c) $x=\dfrac\pi{12}+k\dfrac\pi2$.
:::

### Mức vận dụng

:::exercise
a) Tìm tập xác định của hàm số $y=\dfrac{\tan x}{\cos x+1}$.

b) Tìm chu kì và tập giá trị của hàm số $y=2\sin\dfrac{x}2+1$.

::hint
**Kiến thức:** điều kiện xác định của $\tan$ và của phân thức; chu kì $T=\dfrac{2\pi}{|b|}$ và tập giá trị $[d-|a|; d+|a|]$.

**Gợi ý các bước:**
1. Cần đồng thời $\cos x\neq0$ và $\cos x\neq-1$.
2. Xác định $a$, $b$, $d$.

::solution
a) Hàm số xác định khi $\cos x\neq0$ (để $\tan x$ có nghĩa) và $\cos x+1\neq0$. Ta có $\cos x\neq0\Leftrightarrow x\neq\dfrac\pi2+k\pi$ và $\cos x\neq-1\Leftrightarrow x\neq\pi+k2\pi$. Do đó tập xác định là
$$D=\mathbb R\setminus\left\{\dfrac\pi2+k\pi;\ \pi+k2\pi \mid k\in\mathbb Z\right\}.$$

b) Hàm số có dạng $a\sin(bx)+d$ với $a=2$, $b=\dfrac12$, $d=1$. Chu kì là $T=\dfrac{2\pi}{1/2}=4\pi$. Vì $-1\le\sin\dfrac{x}2\le1$ nên $-1\le y\le3$, và $y$ nhận mọi giá trị trong đoạn $[-1; 3]$.

Vậy a) $D=\mathbb R\setminus\left\{\dfrac\pi2+k\pi;\ \pi+k2\pi \mid k\in\mathbb Z\right\}$; b) chu kì $4\pi$, tập giá trị $[-1; 3]$.

**Đáp số.** a) $x\neq\dfrac\pi2+k\pi$ và $x\neq\pi+k2\pi$; b) $T=4\pi$, tập giá trị $[-1; 3]$.
:::

:::exercise
Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y=4\sin^2x-4\sin x+3$.

::hint
**Kiến thức:** đặt $t=\sin x$ thì $-1\le t\le1$.

**Gợi ý các bước:**
1. Viết $y=(2t-1)^2+2$, đánh giá $(2t-1)^2$ khi $-1\le t\le1$.
2. Chỉ ra $x$ để dấu bằng xảy ra.

::solution
Đặt $t=\sin x$, với $-1\le t\le1$. Ta có
$$y=4t^2-4t+3=(2t-1)^2+2.$$

Vì $-1\le t\le1$ nên $-3\le2t-1\le1$, suy ra $0\le(2t-1)^2\le9$, tức là $2\le y\le11$.

Ta có $y=2$ khi $t=\dfrac12$, tức $\sin x=\dfrac12$, chẳng hạn $x=\dfrac\pi6$. Ta có $y=11$ khi $t=-1$, tức $\sin x=-1$, chẳng hạn $x=-\dfrac\pi2$.

Vậy giá trị lớn nhất của hàm số là $11$, giá trị nhỏ nhất là $2$.

**Đáp số.** Giá trị lớn nhất $11$ (khi $\sin x=-1$), giá trị nhỏ nhất $2$ (khi $\sin x=\dfrac12$).
:::

:::exercise
Tìm các nghiệm thuộc khoảng $(-\pi; \pi)$ của phương trình $\tan\left(x-\dfrac\pi4\right)=-\sqrt3$, rồi tính tổng các nghiệm đó.

::hint
**Kiến thức:** $\tan u=\tan\alpha\Leftrightarrow u=\alpha+k\pi$; chọn $k$ nguyên từ bất phương trình.

**Gợi ý các bước:**
1. Viết $-\sqrt3=\tan\left(-\dfrac\pi3\right)$ và giải ra họ nghiệm.
2. Giải $-\pi<x<\pi$ theo $k$.

::solution
Ta có $-\sqrt3=\tan\left(-\dfrac\pi3\right)$, nên
$$x-\dfrac\pi4=-\dfrac\pi3+k\pi\Leftrightarrow x=-\dfrac\pi{12}+k\pi\quad(k\in\mathbb Z).$$

Điều kiện $-\pi<-\dfrac\pi{12}+k\pi<\pi\Leftrightarrow-\dfrac{11}{12}<k<\dfrac{13}{12}$. Vì $k$ nguyên nên $k\in\{0; 1\}$, cho $x=-\dfrac\pi{12}$ và $x=\dfrac{11\pi}{12}$.

Tổng hai nghiệm là $-\dfrac\pi{12}+\dfrac{11\pi}{12}=\dfrac{10\pi}{12}=\dfrac{5\pi}6$.

Vậy phương trình có hai nghiệm thuộc $(-\pi; \pi)$ là $-\dfrac\pi{12}$ và $\dfrac{11\pi}{12}$, tổng của chúng là $\dfrac{5\pi}6$.

**Đáp số.** $x=-\dfrac\pi{12}$, $x=\dfrac{11\pi}{12}$; tổng $\dfrac{5\pi}6$.
:::

:::exercise
Giải các phương trình sau:

a) $2\cos^2x+\cos x-1=0$;

b) $\sin2x=\cos\left(x+\dfrac\pi6\right)$.

::hint
**Kiến thức:** phương trình bậc hai theo $\cos x$; $\cos v=\sin\left(\dfrac\pi2-v\right)$.

**Gợi ý các bước:**
1. Đặt $t=\cos x$ ($-1\le t\le1$), giải phương trình bậc hai.
2. Đổi vế phải thành $\sin\left(\dfrac\pi3-x\right)$, rồi dùng công thức nghiệm của $\sin u=\sin v$.

::solution
a) Đặt $t=\cos x$, $-1\le t\le1$. Phương trình trở thành $2t^2+t-1=0$, có hai nghiệm $t=\dfrac12$ và $t=-1$, cả hai đều thuộc $[-1; 1]$.

Với $\cos x=\dfrac12=\cos\dfrac\pi3$ ta có $x=\pm\dfrac\pi3+k2\pi$. Với $\cos x=-1$ ta có $x=\pi+k2\pi$.

b) Ta có $\cos\left(x+\dfrac\pi6\right)=\sin\left(\dfrac\pi2-x-\dfrac\pi6\right)=\sin\left(\dfrac\pi3-x\right)$. Phương trình trở thành $\sin2x=\sin\left(\dfrac\pi3-x\right)$, nên
$$\left[\begin{aligned}2x&=\dfrac\pi3-x+k2\pi\\ 2x&=\pi-\dfrac\pi3+x+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi9+k\dfrac{2\pi}3\\ x&=\dfrac{2\pi}3+k2\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

Vậy phương trình a) có nghiệm $x=\pm\dfrac\pi3+k2\pi$, $x=\pi+k2\pi$; phương trình b) có nghiệm $x=\dfrac\pi9+k\dfrac{2\pi}3$, $x=\dfrac{2\pi}3+k2\pi$ ($k\in\mathbb Z$).

**Đáp số.** a) $x=\pm\dfrac\pi3+k2\pi$, $x=\pi+k2\pi$. b) $x=\dfrac\pi9+k\dfrac{2\pi}3$, $x=\dfrac{2\pi}3+k2\pi$.
:::

:::exercise
Ở một thành phố, số giờ có ánh sáng mặt trời trong một ngày giữa tháng thứ $t$ của năm ($t\in\{1; 2; \ldots; 12\}$) được mô hình hoá bởi
$$d(t)=12+1{,}5\sin\dfrac{\pi(t-3)}6.$$

a) Tháng nào có ngày dài nhất, tháng nào có ngày ngắn nhất? Khi đó ngày dài bao nhiêu giờ?

b) Vào những tháng nào thì $d(t)=12{,}75$ giờ?

::hint
**Kiến thức:** tập giá trị của $\sin$; phương trình $\sin u=m$.

**Gợi ý các bước:**
1. $d$ lớn nhất khi $\sin\dfrac{\pi(t-3)}6=1$, nhỏ nhất khi bằng $-1$; chọn $t$ nguyên từ $1$ đến $12$.
2. Câu b) đưa về $\sin\dfrac{\pi(t-3)}6=\dfrac12$.

::solution
a) Vì $-1\le\sin\dfrac{\pi(t-3)}6\le1$ nên $10{,}5\le d(t)\le13{,}5$.

$d(t)=13{,}5$ khi $\dfrac{\pi(t-3)}6=\dfrac\pi2+k2\pi$, tức $t=6+12k$; với $1\le t\le12$ ta được $t=6$.

$d(t)=10{,}5$ khi $\dfrac{\pi(t-3)}6=-\dfrac\pi2+k2\pi$, tức $t=12k$; với $1\le t\le12$ ta được $t=12$.

b) Ta có $d(t)=12{,}75\Leftrightarrow\sin\dfrac{\pi(t-3)}6=\dfrac12=\sin\dfrac\pi6$, nên
$$\left[\begin{aligned}\dfrac{\pi(t-3)}6&=\dfrac\pi6+k2\pi\\ \dfrac{\pi(t-3)}6&=\dfrac{5\pi}6+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}t&=4+12k\\ t&=8+12k\end{aligned}\right.\quad(k\in\mathbb Z).$$
Với $1\le t\le12$ ta được $t=4$ và $t=8$.

Vậy tháng 6 có ngày dài nhất ($13{,}5$ giờ), tháng 12 có ngày ngắn nhất ($10{,}5$ giờ); $d(t)=12{,}75$ giờ vào tháng 4 và tháng 8.

**Đáp số.** a) Tháng 6: $13{,}5$ giờ; tháng 12: $10{,}5$ giờ. b) Tháng 4 và tháng 8.
:::

### Mức vận dụng cao

:::exercise
Một vòng quay quay đều, mỗi vòng hết $20$ phút. Độ cao (mét) của một cabin sau $t$ phút kể từ khi cabin ở vị trí thấp nhất là
$$h(t)=32-28\cos\dfrac{\pi t}{10},\qquad 0\le t\le20.$$
Trong vòng quay này, tổng thời gian cabin ở độ cao trên $46$ m là bao lâu?

::hint
**Kiến thức:** phương trình $\cos u=m$; trên đoạn $[0; \pi]$ hàm $\cos$ nghịch biến, trên $[\pi; 2\pi]$ hàm $\cos$ đồng biến.

**Gợi ý các bước:**
1. Giải $h(t)=46$ với $0\le t\le20$.
2. Dựa vào chiều biến thiên của $h$ trên $[0; 10]$ và $[10; 20]$, suy ra khoảng thời gian $h(t)>46$.

::solution
Đặt $u=\dfrac{\pi t}{10}$; khi $0\le t\le20$ thì $0\le u\le2\pi$.

Ta có $h(t)=46\Leftrightarrow\cos u=\dfrac{32-46}{28}=-\dfrac12$. Trên đoạn $[0; 2\pi]$, phương trình này có hai nghiệm $u=\dfrac{2\pi}3$ và $u=\dfrac{4\pi}3$, ứng với $t=\dfrac{20}3$ và $t=\dfrac{40}3$.

Trên $[0; \pi]$ (tức $0\le t\le10$), $\cos u$ nghịch biến nên $h$ đồng biến: cabin đi lên từ $4$ m đến $60$ m. Trên $[\pi; 2\pi]$ (tức $10\le t\le20$), $\cos u$ đồng biến nên $h$ nghịch biến: cabin đi xuống. Do đó $h(t)>46$ đúng khi và chỉ khi $\dfrac{20}3<t<\dfrac{40}3$.

Thời gian cabin ở trên độ cao $46$ m là $\dfrac{40}3-\dfrac{20}3=\dfrac{20}3$ phút, tức là $6$ phút $40$ giây.

Vậy trong một vòng quay, cabin ở độ cao trên $46$ m trong $\dfrac{20}3$ phút ($6$ phút $40$ giây).

**Đáp số.** $\dfrac{20}3$ phút ($6$ phút $40$ giây).
:::

:::exercise
Tìm tất cả các nghiệm thuộc đoạn $[0; \pi]$ của phương trình $\sin x+\sin3x=\sin2x$ và tính tổng của chúng.

::hint
**Kiến thức:** $\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2$; phương trình tích.

**Gợi ý các bước:**
1. Biến đổi vế trái thành $2\sin2x\cos x$, đặt nhân tử chung $\sin2x$.
2. Giải $\sin2x=0$ và $\cos x=\dfrac12$, chọn nghiệm trong $[0; \pi]$, không đếm trùng.

::solution
Theo công thức biến đổi tổng thành tích, $\sin3x+\sin x=2\sin2x\cos x$. Phương trình trở thành
$$2\sin2x\cos x-\sin2x=0\Leftrightarrow\sin2x(2\cos x-1)=0\Leftrightarrow\left[\begin{aligned}&\sin2x=0\\ &\cos x=\dfrac12\end{aligned}\right..$$

Với $\sin2x=0$: $2x=k\pi$, tức $x=k\dfrac\pi2$. Điều kiện $0\le k\dfrac\pi2\le\pi\Leftrightarrow0\le k\le2$, cho $x=0$, $x=\dfrac\pi2$, $x=\pi$.

Với $\cos x=\dfrac12$: $x=\pm\dfrac\pi3+k2\pi$. Trong $[0; \pi]$ chỉ có $x=\dfrac\pi3$ (họ $-\dfrac\pi3+k2\pi$ không có giá trị nào trong đoạn này). Giá trị này khác ba nghiệm ở trên.

Tổng các nghiệm là $0+\dfrac\pi3+\dfrac\pi2+\pi=\dfrac{11\pi}6$.

Vậy phương trình có $4$ nghiệm thuộc $[0; \pi]$ là $0$, $\dfrac\pi3$, $\dfrac\pi2$, $\pi$, với tổng bằng $\dfrac{11\pi}6$.

**Đáp số.** $0$; $\dfrac\pi3$; $\dfrac\pi2$; $\pi$; tổng $\dfrac{11\pi}6$.
:::

## Lời nhắn cuối

Cả chương bắt nguồn từ một điểm $M$ chạy trên đường tròn lượng giác: hoành độ là cos, tung độ là sin, đi hết một vòng thì mọi thứ lặp lại. Gặp công thức khó nhớ hay phương trình lạ, bạn hãy quay về hình ảnh ấy và tự hỏi điểm $M$ đang ở đâu. Chỗ nào chưa vững, bạn mở lại bài [Giá trị lượng giác của góc lượng giác](lesson:angle-trig-values), [Công thức lượng giác](lesson:trig-formulas), [Hàm số lượng giác](lesson:trig-function-graphs) và [Phương trình lượng giác cơ bản](lesson:basic-trig-equations). Mỗi ngày giải vài phương trình, tự thử lại nghiệm bằng máy tính, và bạn sẽ thấy câu hỏi "cabin ở trên độ cao $46$ m trong bao lâu?" trở thành việc quen tay.
