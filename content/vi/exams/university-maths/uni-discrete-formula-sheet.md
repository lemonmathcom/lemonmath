---
title: Toán rời rạc, tờ công thức ôn thi
description: Các công thức và quy tắc cần thuộc của Toán rời rạc trên một trang: đếm, bù trừ, hệ thức truy hồi, đồng dư, quan hệ, đại số Boole và đồ thị.
minutes: 15
type: pack
---

Trang này gom các công thức và quy tắc quan trọng nhất của học phần Toán rời rạc, theo đúng thứ tự các bài trong khoá. Toán rời rạc ít công thức hơn Giải tích, nhưng mỗi công thức đi kèm một điều kiện dùng; nhầm điều kiện (có thứ tự hay không, có lặp hay không, có trọng số âm hay không) là sai cả bài.

Khi ôn, bạn hãy đọc kĩ cột "điều kiện" và "dấu hiệu" trong các bảng: đó chính là phần mà đề thi kiểm tra.

## Đếm

| | Có thứ tự | Không thứ tự |
|---|---|---|
| Không lặp | $A_n^k=\frac{n!}{(n-k)!}$ | $\binom nk=\frac{n!}{k!(n-k)!}$ |
| Có lặp | $n^k$ | $\binom{n+k-1}k$ |

- Hoán vị lặp: $\frac{n!}{n_1!\cdots n_k!}$; hoán vị vòng: $(n-1)!$.
- Nghiệm nguyên không âm của $x_1+\dots+x_n=k$: $\binom{n+k-1}{n-1}$; nghiệm nguyên dương: $\binom{k-1}{n-1}$.
- "Ít nhất một": đếm phần bù. Dirichlet: $n$ đồ vật, $k$ hộp có hộp chứa $\geq\left\lceil\frac nk\right\rceil$.

## Bù trừ và nhị thức

- $\lvert A\cup B\cup C\rvert=\sum\lvert A\rvert-\sum\lvert A\cap B\rvert+\lvert A\cap B\cap C\rvert$.
- Xếp sai chỗ $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$: $D_3=2$, $D_4=9$, $D_5=44$.
- Toàn ánh từ tập $n$ lên tập $m$: $\sum_{k=0}^m(-1)^k\binom mk(m-k)^n$.
- $(a+b)^n=\sum\binom nka^{n-k}b^k$; $\sum\binom nk=2^n$; $\sum(-1)^k\binom nk=0$; $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$.

## Hệ thức truy hồi

- $a_n=c_1a_{n-1}+c_2a_{n-2}$: giải $r^2-c_1r-c_2=0$; nghiệm phân biệt $Ar_1^n+Br_2^n$, nghiệm kép $(A+Bn)r^n$.
- Không thuần nhất: thêm nghiệm riêng cùng dạng vế phải, nhân $n^s$ khi trùng nghiệm đặc trưng.
- Quen thuộc: tháp Hà Nội $H_n=2^n-1$; xâu không có hai số $1$ liền nhau $b_n=F_{n+2}$.

## Số học đồng dư

- Euclid: $\gcd(a,b)=\gcd(b,a\bmod b)$; Bézout: $ax+by=\gcd(a,b)$.
- $a$ có nghịch đảo modulo $m$ khi và chỉ khi $\gcd(a,m)=1$; $ax\equiv b\pmod m$ có nghiệm khi $\gcd(a,m)\mid b$.
- Fermat: $a^{p-1}\equiv1\pmod p$ ($p$ nguyên tố, $p\nmid a$).
- RSA: $n=pq$, $\varphi=(p-1)(q-1)$, $ed\equiv1\pmod\varphi$, $c=m^e$, $m=c^d\bmod n$.

## Quan hệ

| Loại | Phản xạ | Đối xứng | Phản xứng | Bắc cầu |
|---|---|---|---|---|
| Tương đương | ✓ | ✓ | | ✓ |
| Thứ tự bộ phận | ✓ | | ✓ | ✓ |

- Số quan hệ trên tập $n$ phần tử: $2^{n^2}$; phản xạ $2^{n^2-n}$; đối xứng $2^{n(n+1)/2}$.

## Đại số Boole

- De Morgan $\overline{x+y}=\bar x\,\bar y$, $\overline{xy}=\bar x+\bar y$; hấp thụ $x+xy=x$; $x+\bar xy=x+y$.
- Chuẩn tắc tuyển: tổng tiểu hạng tại dòng $f=1$; chuẩn tắc hội: tích đại hạng tại dòng $f=0$.
- Bìa Karnaugh: thứ tự Gray $00,01,11,10$, cạnh đối diện kề nhau, nhóm $1,2,4,8$ ô.

## Đồ thị

- $\sum\deg v=2\lvert E\rvert$; $K_n$ có $\binom n2$ cạnh; cây $n$ đỉnh có $n-1$ cạnh; $K_n$ có $n^{n-2}$ cây khung.
- Euler (liên thông): mọi bậc chẵn thì có chu trình; đúng hai đỉnh lẻ thì có đường đi.
- Phẳng liên thông: $V-E+F=2$, $E\leq3V-6$.
- Dijkstra (trọng số không âm): cố định đỉnh nhãn nhỏ nhất, $d(v)=\min\{d(v),d(u)+w\}$.
- Kruskal: cạnh tăng dần, bỏ cạnh tạo chu trình; Prim: mở rộng cây bằng cạnh nhỏ nhất đi ra.

## Tự kiểm tra nhanh

:::quiz
::mc NB
Số cách chọn $3$ bạn (không phân biệt vai trò) từ $10$ bạn là
A. $720$.
B. $1000$.
C. $120$.
D. $30$.
::key C
$\binom{10}3=120$.

::mc TH
Nghịch đảo của $4$ modulo $9$ là
A. $2$.
B. $7$.
C. $5$.
D. $4$.
::key B
$4\cdot7=28=3\cdot9+1$.

::mc TH
Một đồ thị liên thông có các bậc $2,2,3,3,4$. Khẳng định nào đúng?
A. Có chu trình Euler.
B. Không có cả đường đi lẫn chu trình Euler.
C. Có đúng $6$ cạnh.
D. Có đường đi Euler nhưng không có chu trình Euler.
::key D
Đúng hai đỉnh lẻ; số cạnh là $\frac{14}2=7$.

::sa TH
Có bao nhiêu nghiệm nguyên dương của $x+y+z=8$?
::key 21
$\binom72=21$.

::sa VD
Giải $a_n=4a_{n-1}-3a_{n-2}$, $a_0=2$, $a_1=4$, rồi tính $a_3$.
::key 28
$a_n=1+3^n$: $a_3=28$. Kiểm tra bằng hệ thức: $a_2=16-6=10$, $a_3=40-12=28$.
:::
