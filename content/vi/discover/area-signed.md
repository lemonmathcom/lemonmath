---
title: Tích phân bằng 0, diện tích đi đâu?
slug: tich-phan-bang-khong-dien-tich
description: Dịch một đường thẳng qua trục hoành để thấy khi nào cần cộng hai diện tích và khi nào cần lấy hiệu.
grade: 12
lesson: integral-applications
order: 2
minutes: 15
area: signed
---

Một bạn tính $\int_0^6(x-3)\,dx=0$. Trên giấy vẫn còn hai tam giác rõ ràng. Nếu tô cả hai bằng mực, bạn sẽ phải tô bao nhiêu đơn vị diện tích?

## Dịch giao điểm

Xét đường thẳng $y=x-t$ trên đoạn $[0,6]$ với $0\le t\le6$. Hãy đưa giao điểm với trục hoành từ $t=2$ đến $t=4$. Tại sao tích phân đổi dấu trong khi tổng diện tích ở hai vị trí ấy bằng nhau?

[[area-lab]]

## Hai cách tính từ cùng một hình

Trên đoạn $[0,t]$, ta có $x-t\le0$. Tam giác bên trái có hai cạnh góc vuông dài $t$ nên diện tích là $L=\frac{t^2}{2}$.

Trên đoạn $[t,6]$, ta có $x-t\ge0$. Diện tích tam giác bên phải là $R=\frac{(6-t)^2}{2}$. Ở hai vị trí biên, một phần có diện tích bằng $0$.

Tích phân tính phần phía dưới với dấu âm. Do đó

$$I=R-L=18-6t.$$

Mực phủ lên cả hai phần. Diện tích cần tô là

$$S=R+L=(t-3)^2+9.$$

Khi $t=3$, mỗi tam giác có diện tích $\frac92$. Tích phân bằng $0$ còn diện tích cần tô bằng $9$. Đây cũng là diện tích nhỏ nhất vì $(t-3)^2\ge0$.

:::theorem Khi đồ thị đổi dấu
Với hàm liên tục $f$ trên $[a,b]$ và $a<b$, diện tích giữa đồ thị và trục hoành trên đoạn ấy là $S=\int_a^b |f(x)|\,dx$. Hãy chia đoạn tại những điểm hàm đổi dấu rồi tính từng phần.
:::

## Kiểm tra bằng một đường thẳng khác

:::exercise
Với $f(x)=2x-4$ trên $[0,5]$, bạn hãy tính tích phân và diện tích giữa đồ thị với trục hoành.

::hint
Đồ thị cắt trục hoành tại đâu? Hãy tính $f(0)$ và $f(5)$ để tìm hai chiều cao.

::solution
Ta có $2x-4=0$ khi $x=2$. Đầu trái có $f(0)=-4$ nên tam giác dưới trục có diện tích $\frac12\cdot2\cdot4=4$. Đầu phải có $f(5)=6$ nên tam giác trên trục có diện tích $\frac12\cdot3\cdot6=9$.

Vậy tích phân bằng $9-4=5$. Diện tích hai phần cộng lại bằng $9+4=13$ đơn vị diện tích.
:::

:::exercise
Trở lại $y=x-t$ trên $[0,6]$. Những giá trị nào của $t$ cho tổng diện tích bằng $13$? Tích phân tương ứng là bao nhiêu?

::hint
Hãy dùng dạng bình phương của $S$ để tìm cả hai giá trị.

::solution
Từ $(t-3)^2+9=13$ ta suy ra $(t-3)^2=4$. Vậy $t=1$ hoặc $t=5$. Cả hai đều thuộc $[0,6]$. Thay vào $I=18-6t$ ta lần lượt được $12$ và $-12$.
:::

**Tự kiểm tra.** Nếu bạn đặt dấu giá trị tuyệt đối bên ngoài tích phân thì khi $t=3$ bạn được bao nhiêu? So sánh với lượng mực cần dùng.
