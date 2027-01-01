---
title: Có mấy cách tách một phân số đơn vị?
slug: tach-phan-so-don-vi
description: Chọn một ước để tạo hai mẫu số nguyên dương. Dùng một tích để tìm hết các cách viết 1/n thành tổng hai phân số đơn vị.
grade: 8
lesson: add-subtract-algebraic-fractions
order: 9
minutes: 15
trial: pair
short: Phân số đơn vị
---

Hai miếng bánh bằng nhau, mỗi miếng bằng $\frac18$ chiếc bánh. Ghép lại ta được $\frac14$. Nếu hai miếng có kích thước khác nhau thì sao? Mỗi miếng vẫn phải là một **phân số đơn vị**, tức phân số có tử bằng $1$ và mẫu là số nguyên dương.

## Tìm hai mẫu số

Ta cần $\frac1x+\frac1y=\frac1n$. Chỉ xét $x\le y$ để mỗi cách được tính một lần. Hai mẫu được phép bằng nhau.

Giữ $n=4$. Đổi $d=x-4$ lần lượt từ $1$ đến $4$. Vì sao ở $d=3$ bạn phải loại một cặp? Hãy dự đoán số cặp trước khi xem danh sách.

[[trial-lab]]

Khi $d=1$ ta được $(5,20)$. Khi $d=2$ ta được $(6,12)$. Còn $d=3$ cho $y=4+\frac{16}3=\frac{28}3$, không nguyên. Cuối cùng $d=4$ cho $(8,8)$. Vậy có ba cách. Chẳng hạn, $\frac16+\frac1{12}=\frac3{12}=\frac14$.

## Vì sao không còn cặp nào khác?

Nhân hai vế với $nxy$ rồi chuyển vế, ta có $xy-nx-ny=0$. Thêm $n^2$ vào cả hai vế để nhóm thành tích.

:::theorem Từ tổng sang tích
Với các số nguyên dương $n,x,y$, phương trình ban đầu tương đương với
$$
(x-n)(y-n)=n^2.
$$
:::

Vì $\frac1x<\frac1n$ nên $x>n$. Tương tự $y>n$. Hai thừa số đều dương. Do $x\le y$, ta có $d=x-n\le y-n$ nên $d^2\le n^2$. Vậy $1\le d\le n$.

Chỉ cần thử các **ước** $d$ của $n^2$ trong đoạn ấy. Mỗi ước cho đúng một cặp $x=n+d$ và $y=n+\frac{n^2}d$. Các bước biến đổi đều đảo ngược được nên cặp nào tạo ra như vậy cũng thỏa mãn.

## Đếm có điều kiện

:::exercise
Viết $\frac13$ thành tổng hai phân số đơn vị theo mọi cách với $x\le y$. Nếu yêu cầu hai miếng bánh khác nhau thì còn mấy cách?

::hint
Tìm các ước của $9$ không vượt quá $3$.

::solution
Hai ước là $1$ và $3$. Ta có $(x,y)=(4,12)$ hoặc $(6,6)$. Nếu hai miếng khác nhau thì chỉ còn $\frac14+\frac1{12}=\frac13$.
:::

:::exercise
Với $n=6$, hãy tìm tất cả các cặp. Nếu tính cả thứ tự hai mẫu số thì có bao nhiêu cặp?

::hint
Mỗi cặp có hai mẫu khác nhau sẽ cho thêm một cặp khi đổi chỗ. Cặp hai mẫu bằng nhau thì sao?

::solution
Các ước của $36$ không vượt quá $6$ là $1,2,3,4,6$. Ta được $(7,42)$, $(8,24)$, $(9,18)$, $(10,15)$ và $(12,12)$. Có bốn cặp có thể đổi chỗ để tạo cặp mới. Khi tính thứ tự có $4\cdot2+1=9$ cặp.
:::

**Thử cùng bạn.** Một người chọn $n$. Người kia dự đoán cặp có hai mẫu bằng nhau trước khi dùng thanh trượt.
