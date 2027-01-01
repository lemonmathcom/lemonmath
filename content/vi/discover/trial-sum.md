---
title: Tổng dài chỉ còn hai phân số
slug: tong-phan-so-triet-tieu
description: Đổi khoảng cách giữa hai thừa số rồi tách từng phân số. Ghép các số đối nhau để thấy hai số hạng còn lại.
grade: 7
lesson: rational-number-operations
order: 8
minutes: 12
trial: sum
short: Tổng phân số
---

Bạn được phép gạch đi hai số đối nhau mỗi lượt. Có cách nào tính tổng dưới đây mà không phải tìm mẫu chung của cả bốn phân số?

$$
\frac{2}{1\cdot3}+\frac{2}{3\cdot5}+\frac{2}{5\cdot7}+\frac{2}{7\cdot9}
$$

## Tìm bạn ghép cặp cho mỗi số hạng

Mỗi hàng trong hình là một đẳng thức. Hãy cộng các hàng với nhau. Số $-\frac13$ ở hàng đầu sẽ gặp số nào ở hàng tiếp theo? Thử đổi bước nhảy từ $2$ thành $3$ rồi tăng số hàng.

[[trial-lab]]

Khi bước nhảy là $2$, ta có $\frac11-\frac13=\frac{3-1}{1\cdot3}=\frac2{1\cdot3}$. Dòng kế tiếp bắt đầu bằng $+\frac13$. Cộng hai dòng thì $-\frac13$ và $+\frac13$ cho tổng bằng $0$.

Làm tiếp với $\frac15$ và $\frac17$. Hai số còn lại ở hai đầu cho kết quả $1-\frac19=\frac89$.

:::theorem Tách một phân số thành một hiệu
Với $a$ và $d$ là hai số nguyên dương, ta có
$$
\frac1a-\frac1{a+d}=\frac{d}{a(a+d)}.
$$
:::

Khi quy đồng, tử số mới là $(a+d)-a=d$. Để các số ở giữa triệt tiêu hết, phân số đứng sau dấu trừ của hàng này phải xuất hiện với dấu cộng ở đầu hàng kế tiếp. Nếu bỏ mất một hàng thì sao?

## Thử thay một chi tiết

:::exercise
Tính $\frac3{2\cdot5}+\frac3{5\cdot8}+\frac3{8\cdot11}$.

::hint
Bước nhảy bằng $3$. Hàng đầu bắt đầu bằng $\frac12$.

::solution
Ba hiệu lần lượt là $\frac12-\frac15$, $\frac15-\frac18$ và $\frac18-\frac1{11}$. Cộng lại ta được $\frac12-\frac1{11}=\frac9{22}$.
:::

:::exercise
Quay lại tổng bốn phân số đầu bài. Nếu thay cả bốn tử số $2$ bằng $1$ thì tổng mới bằng bao nhiêu?

::hint
So sánh từng số hạng mới với số hạng cũ.

::solution
Mỗi số hạng chỉ còn một nửa nên tổng mới là $\frac12\cdot\frac89=\frac49$. Thật vậy, ta phải viết $\frac1{a(a+2)}=\frac12\left(\frac1a-\frac1{a+2}\right)$. Hệ số $\frac12$ nhân với cả hiệu còn lại.
:::

**Thử cùng bạn.** Che một dòng ở giữa hình. Người kia chỉ ra hai phân số vừa mất bạn ghép cặp.
