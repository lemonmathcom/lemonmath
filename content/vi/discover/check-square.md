---
title: Bình phương có luôn dương không?
slug: binh-phuong-co-luon-duong
description: Tìm một số khiến khẳng định x² > 0 sai. Dùng trường hợp bằng 0 để tìm giá trị nhỏ nhất của một biểu thức.
grade: 9
lesson: inequalities-and-properties
order: 2
minutes: 10
check: square
---

Bạn An thử bình phương vài số âm rồi vài số dương. Lần nào kết quả cũng dương. An viết vào vở rằng $x^2>0$ với mọi số thực $x$. Bạn có thể tìm một con số khiến An phải sửa lại dấu bất đẳng thức không?

## Tìm trường hợp còn thiếu

Chọn một giá trị để kiểm tra lời An. Tiếp theo, hãy dùng thanh trượt để dời điểm $x$ để làm cho $(x-4)^2+7$ nhỏ nhất. Hai việc này liên quan thế nào?

[[check-lab]]

Khi $x>0$, tích $x\cdot x$ dương. Khi $x<0$, tích hai số âm cũng dương. Còn $0^2=0$. Chỉ riêng số $0$ đã bác bỏ từ **mọi** trong lời An. Ta gọi một trường hợp bác bỏ một khẳng định chung là **phản ví dụ**.

:::theorem Dấu bằng xảy ra khi nào?
Với mọi số thực $u$, ta có $u^2\ge0$. Dấu bằng xảy ra khi và chỉ khi $u=0$.
:::

## Từ một phản ví dụ đến giá trị nhỏ nhất

Trên trục số, $|x-4|$ là khoảng cách từ $x$ đến $4$. Hai điểm $3$ và $5$ đều cách $4$ một đơn vị. Thế nên biểu thức cùng bằng $1^2+7=8$ ở hai điểm ấy.

Đặt $u=x-4$. Vì $u^2\ge0$ nên $(x-4)^2+7\ge7$. Giá trị $7$ đạt được khi $x-4=0$, tức là $x=4$. Vậy giá trị nhỏ nhất là $7$.

Bạn cần cả hai bước. Trước hết, hãy chứng minh biểu thức không thể nhỏ hơn số đã chọn. Sau đó tìm một giá trị của biến giúp biểu thức đạt đúng số ấy.

## Nếu không được chọn điểm gần nhất thì sao?

:::exercise
Tìm giá trị nhỏ nhất của $2(x+3)^2-5$ với $x$ là số thực. Giá trị ấy đạt được tại đâu?

::hint
Số $2$ dương. Khi nhân một bình phương với $2$, tích nhỏ nhất có thể bằng bao nhiêu?

::solution
Ta có $2(x+3)^2\ge0$ nên $2(x+3)^2-5\ge-5$. Dấu bằng xảy ra khi $x+3=0$ hay $x=-3$. Giá trị nhỏ nhất là $-5$.
:::

:::exercise
Trở lại $(x-4)^2+7$. Nếu chỉ được chọn $x\le2$ thì giá trị nhỏ nhất có còn là $7$ không?

::hint
Trong các điểm nằm bên trái hoặc trùng với $2$, điểm nào gần $4$ nhất?

::solution
Vì $x\le2$ nên $4-x\ge2$. Do đó $(x-4)^2=(4-x)^2\ge4$. Biểu thức có giá trị ít nhất là $4+7=11$. Tại $x=2$ ta đạt đúng $11$, nên đây là giá trị nhỏ nhất.
:::

**Tự hỏi khi kết thúc.** Điểm làm cho bình phương bằng $0$ có thuộc miền được phép chọn không?
