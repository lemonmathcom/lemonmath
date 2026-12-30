---
title: Dấu trừ trước ngoặc làm đổi những dấu nào?
slug: dau-tru-truoc-ngoac
description: Tìm dòng sai trong một phép bỏ ngoặc. Thay số để bắt lỗi rồi dùng phép nhân với −1 để giải thích.
grade: 8
lesson: polynomials-several-variables
order: 3
minutes: 10
check: brackets
---

Bạn có $12$ nghìn đồng. Ba chiếc bút cùng giá $x$ nghìn đồng mỗi chiếc. Cửa hàng giảm $5$ nghìn đồng cho cả đơn. So với lúc chưa được giảm giá, bạn phải còn **nhiều hơn** hay **ít hơn** $5$ nghìn đồng?

## Tìm dòng đầu tiên bị sai

Minh viết ba dòng để tính số tiền còn lại. Bạn chọn dòng đầu tiên làm thay đổi giá trị biểu thức. Sau đó thử $x=3$ để kiểm tra bằng tiền thật.

[[check-lab]]

Nếu mỗi chiếc bút giá $3$ nghìn đồng thì bạn trả $9-5=4$ nghìn đồng. Trong túi còn $12-4=8$ nghìn đồng. Dòng cuối của Minh lại cho $7-9=-2$. Minh đã tính khoản giảm giá như một khoản phải trả thêm.

## Vì sao phải đổi cả hai dấu?

Đặt $x=0$ chỉ để kiểm tra đẳng thức trên giấy. Lúc này ta không xét chuyện mua bút. Biểu thức ban đầu cho $12-(-5)=17$. Dòng cuối cho $7$. Chỉ một giá trị như vậy đã đủ bác bỏ đẳng thức.

Muốn giải thích cho mọi $x$, hãy viết phép trừ thành phép cộng với số đối. Nhân từng hạng tử trong ngoặc với $-1$, ta được

$$-(3x-5)=-3x+5.$$

Vì thế $12-(3x-5)=12-3x+5$. Gộp $12$ và $5$, ta được $17-3x$. Khi $x=3$, kết quả là $8$ như lúc tính tiền.

:::theorem Dấu trừ tác động lên cả ngoặc
Với mọi biểu thức $A,B,C$ xác định, ta có $A-(B-C)=A-B+C$. Bạn có thể kiểm tra từng dấu bằng cách nhân cả ngoặc với $-1$.
:::

## Thử với ngoặc dài hơn

:::exercise
Rút gọn $20-(4x-3+2y)$. Sau đó kiểm tra kết quả tại $x=2$ và $y=1$.

::hint
Bạn thử ghi riêng ba tích của $-1$ với $4x$, $-3$ và $2y$.

::solution
Ba tích lần lượt là $-4x$, $3$ và $-2y$. Biểu thức trở thành $20-4x+3-2y$. Gộp hai số hạng không chứa biến, ta được $23-4x-2y$.

Tại $x=2$ và $y=1$, biểu thức ban đầu bằng $20-(8-3+2)=13$. Dạng rút gọn cũng cho $23-8-2=13$.
:::

:::exercise
Lan thử $x=0$ và thấy $9-(2x+4)$ bằng $5+2x$. Như vậy đã đủ để kết luận hai biểu thức bằng nhau với mọi $x$ chưa?

::hint
Thử thêm $x=1$ rồi tự bỏ ngoặc.

::solution
Khi $x=0$, hai biểu thức cùng bằng $5$. Nhưng tại $x=1$, biểu thức thứ nhất bằng $3$ còn biểu thức thứ hai bằng $7$. Vì vậy kết luận của Lan sai. Bỏ ngoặc đúng ta được $9-2x-4=5-2x$.
:::

**Điều cần nhớ.** Một lần thử sai đủ để bác bỏ một đẳng thức. Một lần thử đúng chưa đủ để chứng minh nó.
