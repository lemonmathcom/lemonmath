---
title: Đại số tuyến tính, tờ công thức ôn thi
description: Mọi định nghĩa, định lí và công thức cần thuộc của Đại số tuyến tính trên một trang, kèm điều kiện áp dụng, để in ra ôn trước kì thi cuối kì.
minutes: 15
type: pack
---

Trang này gom các kết quả quan trọng nhất của học phần Đại số, từ số phức, ma trận đến dạng toàn phương, theo thứ tự các bài trong khoá. Đại số tuyến tính có ít công thức tính toán hơn Giải tích, nhưng nhiều định lí "khi và chỉ khi" nối các khái niệm với nhau. Nắm được những mối nối ấy, bạn sẽ giải được phần lớn câu hỏi lí thuyết trong đề thi.

Khi ôn, hãy để ý mục cuối cùng: một danh sách các điều kiện tương đương với "ma trận khả nghịch". Gần như bài nào trong học phần cũng quay về danh sách ấy.

## Số phức

- $z=a+bi$, $\bar z=a-bi$, $|z|=\sqrt{a^2+b^2}$, $z\bar z=|z|^2$.
- Dạng lượng giác $z=r(\cos\varphi+i\sin\varphi)$; nhân thì nhân môđun, cộng acgumen.
- De Moivre: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.
- Căn bậc $n$: $\sqrt[n]r\left(\cos\dfrac{\varphi+2k\pi}n+i\sin\dfrac{\varphi+2k\pi}n\right)$, $k=0,1,\dots,n-1$.

## Ma trận

- $(AB)_{ij}$ = hàng $i$ của $A$ nhân cột $j$ của $B$; nhân được khi số cột của $A$ bằng số hàng của $B$.
- Nói chung $AB\neq BA$. $(AB)^T=B^TA^T$, $(AB)^{-1}=B^{-1}A^{-1}$.
- Ba phép biến đổi sơ cấp trên hàng: đổi chỗ hai hàng, nhân một hàng với số khác $0$, cộng vào một hàng bội của hàng khác.

## Định thức

- Khai triển theo hàng $i$: $\det A=\displaystyle\sum_ja_{ij}A_{ij}$, với $A_{ij}=(-1)^{i+j}M_{ij}$.
- Ma trận tam giác: định thức bằng tích các phần tử chéo.
- Đổi chỗ hai hàng: đổi dấu. Nhân một hàng với $k$: định thức nhân $k$. Cộng bội hàng này vào hàng khác: không đổi.
- $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det(kA)=k^n\det A$ với $A$ cấp $n$, $\det A^{-1}=\dfrac1{\det A}$.
- $|\det A|$ là diện tích (cấp $2$) hoặc thể tích (cấp $3$) của hình dựng trên các vectơ cột.

## Ma trận nghịch đảo và hạng

- $A$ khả nghịch khi và chỉ khi $\det A\neq0$; $A^{-1}=\dfrac1{\det A}C^T$ với $C$ là ma trận các phần bù đại số.
- Cấp hai: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
- Gauss–Jordan: biến đổi $(A\mid I)$ thành $(I\mid A^{-1})$.
- Hạng $r(A)$ = số hàng khác $0$ của dạng bậc thang = số cột (hoặc hàng) độc lập tuyến tính tối đa. Phép biến đổi sơ cấp không đổi hạng.

## Hệ phương trình tuyến tính

- **Kronecker–Capelli:** hệ $AX=b$ có nghiệm khi và chỉ khi $r(A)=r(A\mid b)$. Khi đó, nếu $r=n$ (số ẩn) thì nghiệm duy nhất, nếu $r<n$ thì vô số nghiệm với $n-r$ ẩn tự do.
- **Cramer:** nếu $\det A\neq0$ thì $x_j=\dfrac{\det A_j}{\det A}$, với $A_j$ là $A$ thay cột $j$ bằng $b$.
- Hệ thuần nhất $AX=0$ có nghiệm khác $0$ khi và chỉ khi $r(A)<n$; không gian nghiệm có số chiều $n-r(A)$.
- Nghiệm tổng quát của $AX=b$ = một nghiệm riêng + nghiệm tổng quát của $AX=0$.

## Không gian vectơ

- $W\subseteq V$ là không gian con khi $0\in W$ và $W$ đóng với phép cộng, phép nhân với số.
- $v_1,\dots,v_k$ độc lập tuyến tính khi $c_1v_1+\dots+c_kv_k=0$ chỉ có nghiệm $c_1=\dots=c_k=0$. Với $k$ vectơ trong $\mathbb{R}^n$: độc lập khi và chỉ khi ma trận lập từ chúng có hạng $k$.
- Cơ sở = hệ độc lập tuyến tính và sinh ra $V$. Mọi cơ sở có cùng số vectơ, gọi là $\dim V$. Trong không gian $n$ chiều, $n$ vectơ độc lập thì là cơ sở.
- $\dim\mathbb{R}^n=n$, $\dim P_n=n+1$, $\dim M_{m\times n}=mn$.
- Đổi cơ sở: $P$ có các cột là toạ độ của cơ sở mới $B'$ theo cơ sở cũ $B$; $[x]_B=P[x]_{B'}$, $[x]_{B'}=P^{-1}[x]_B$.

## Ánh xạ tuyến tính

- $f(u+v)=f(u)+f(v)$, $f(ku)=kf(u)$; luôn có $f(0)=0$.
- Ma trận của $f$: cột $j$ là toạ độ của $f(e_j)$. Hợp thành $g\circ f$ có ma trận $BA$.
- $\operatorname{Ker}f$ là không gian nghiệm của $AX=0$; $\operatorname{Im}f$ sinh bởi các cột của $A$, $\dim\operatorname{Im}f=r(A)$.
- Định lí số chiều: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$. $f$ đơn ánh khi và chỉ khi $\operatorname{Ker}f=\{0\}$.

## Trị riêng và chéo hoá

- $Av=\lambda v$, $v\neq0$; trị riêng là nghiệm của $\det(A-\lambda I)=0$.
- Cấp hai: $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$. Tổng trị riêng $=\operatorname{tr}A$, tích $=\det A$.
- Chéo hoá được khi và chỉ khi có $n$ vectơ riêng độc lập tuyến tính; đủ khi có $n$ trị riêng phân biệt. Với trị riêng bội $k$, cần $\dim E_\lambda=k$.
- $A=PDP^{-1}$ (cột của $P$ là vectơ riêng, đúng thứ tự với $D$); $A^n=PD^nP^{-1}$.

## Không gian Euclid

- $\|u\|=\sqrt{\langle u,u\rangle}$; Cauchy–Schwarz $|\langle u,v\rangle|\leq\|u\|\|v\|$; $\cos\theta=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$.
- Cơ sở trực chuẩn: $v=\sum\langle v,e_i\rangle e_i$.
- Gram–Schmidt: $v_j=u_j-\displaystyle\sum_{i<j}\frac{\langle u_j,v_i\rangle}{\langle v_i,v_i\rangle}v_i$, rồi chuẩn hoá.
- Hình chiếu lên đường thẳng sinh bởi $a$: $\dfrac{\langle b,a\rangle}{\langle a,a\rangle}a$.
- Bình phương tối thiểu: giải hệ chuẩn $A^TA\hat x=A^Tb$.
- Ma trận trực giao: $Q^TQ=I$, $Q^{-1}=Q^T$, $\|Qx\|=\|x\|$, $\det Q=\pm1$.

## Dạng toàn phương

- $q=x^TAx$ với $A$ đối xứng; phần tử ngoài đường chéo bằng nửa hệ số của $x_ix_j$.
- Ma trận đối xứng thực: trị riêng thực, vectơ riêng ứng với trị riêng khác nhau trực giao, $A=QDQ^T$.
- Đổi biến $x=Qy$: $q=\sum\lambda_iy_i^2$ (dạng chính tắc).
- Xác định dương khi và chỉ khi mọi trị riêng dương, khi và chỉ khi mọi định thức con chính $D_k>0$ (Sylvester). Xác định âm: $D_1<0$, $D_2>0$, $D_3<0$, …
- Trên $\|x\|=1$: $\lambda_{\min}\leq q(x)\leq\lambda_{\max}$.

## Các điều kiện tương đương với "khả nghịch"

Với $A$ vuông cấp $n$, các mệnh đề sau tương đương:
1. $A$ khả nghịch.
2. $\det A\neq0$.
3. $r(A)=n$.
4. Hệ $AX=0$ chỉ có nghiệm $X=0$.
5. Hệ $AX=b$ có nghiệm duy nhất với mọi $b$.
6. Các cột (hoặc các hàng) của $A$ độc lập tuyến tính, và lập thành cơ sở của $\mathbb{R}^n$.
7. $0$ không phải trị riêng của $A$.
8. Ánh xạ $x\mapsto Ax$ là song ánh.

## Tự kiểm tra nhanh

:::quiz
::mc NB
Với $A$, $B$ là ma trận vuông cấp $3$, $\det A=2$, $\det B=-3$, giá trị của $\det(2AB)$ là
A. $-12$.
B. $-48$.
C. $12$.
D. $-6$.
::key B
$\det(2AB)=2^3\cdot2\cdot(-3)=-48$.

::mc TH
Hệ thuần nhất $AX=0$ với $A$ cỡ $4\times6$, $r(A)=3$ có không gian nghiệm bao nhiêu chiều?
A. $1$.
B. $4$.
C. $3$.
D. $6$.
::key C
$n-r=6-3=3$.

::mc TH
Ma trận cấp $2$ có $\operatorname{tr}A=4$, $\det A=-5$. Các trị riêng của $A$ là
A. $5$ và $-1$.
B. $4$ và $-5$.
C. $1$ và $-5$.
D. $-5$ và $-1$.
::key A
Nghiệm của $\lambda^2-4\lambda-5=0$.

::sa TH
Tìm $\dim P_3$, số chiều của không gian các đa thức bậc không quá $3$.
::key 4
Cơ sở $\{1,x,x^2,x^3\}$ có $4$ vectơ.

::sa VD
Tìm $m$ để ma trận $\begin{pmatrix}1&2\\3&m\end{pmatrix}$ không khả nghịch.
::key 6
$\det=m-6=0$.
:::
