---
title: Khi nào parabol chỉ chạm trục hoành?
slug: parabol-va-so-nghiem
description: Dịch parabol lên xuống rồi so sánh vị trí đỉnh với dấu của biệt thức và số nghiệm thực.
grade: 10
lesson: sign-of-quadratic
order: 3
minutes: 12
check: parabola
---

Bạn vẽ parabol $y=(x-2)^2$ lên một tờ giấy trong. Giữ nguyên hệ trục trên bàn rồi trượt tờ giấy lên hoặc xuống. Có lúc đường cong cắt trục hoành ở hai điểm. Vào khoảnh khắc nào hai điểm ấy nhập làm một?

## Dịch đỉnh parabol

Đường cong trên màn hình có phương trình $y=(x-2)^2+k$. Mỗi nấc tăng của $k$ nâng toàn bộ đồ thị lên một đơn vị. Bạn hãy dự đoán rồi thử lần lượt $k=-1$, $k=0$ và $k=1$.

[[check-lab]]

Khi $k=-1$, đỉnh nằm dưới trục hoành. Hai giao điểm có hoành độ $1$ và $3$. Khi $k=0$, đỉnh chạm trục tại $(2;0)$. Khi $k=1$, ngay cả điểm thấp nhất của đồ thị cũng nằm phía trên trục.

## Đọc số nghiệm theo hai cách

**Nhìn vào bình phương.** Tại giao điểm với trục hoành, ta có $y=0$. Vì thế

$$(x-2)^2=-k.$$

Nếu $k<0$ thì $-k>0$. Hai nghiệm $x=2-\sqrt{-k}$ và $x=2+\sqrt{-k}$ cách đều $2$. Nếu $k=0$, hai nghiệm trùng nhau tại $x=2$. Còn khi $k>0$, một bình phương không thể bằng số âm.

**Nhìn vào biệt thức.** Khai triển phương trình, ta được $x^2-4x+4+k=0$. Biệt thức là

$$\Delta=(-4)^2-4(4+k)=-4k.$$

:::theorem Một điểm chung ứng với một nghiệm kép
Với họ parabol đang xét, $k<0$ cho $\Delta>0$ và hai nghiệm thực phân biệt. Khi $k=0$, ta có $\Delta=0$ và một nghiệm kép. Nếu $k>0$ thì $\Delta<0$ và phương trình vô nghiệm thực.
:::

Cách nhìn đỉnh vừa rồi dựa vào việc parabol mở lên. Nếu parabol mở xuống, đỉnh là điểm cao nhất. Bạn thử hình dung điều gì sẽ đổi trước khi làm bài thứ hai.

## Đổi vị trí và hướng mở

:::exercise
Với $y=(x-2)^2+k$, hai giao điểm trên trục hoành cách nhau $4$ đơn vị. Tìm $k$ và hoành độ của chúng.

::hint
Trục đối xứng là đường thẳng $x=2$. Mỗi giao điểm cách trục đối xứng bao xa?

::solution
Khoảng cách giữa hai giao điểm là $4$ nên mỗi điểm cách trục đối xứng $2$ đơn vị. Hai hoành độ là $2-2=0$ và $2+2=4$. Thay $x=0$ và $y=0$ vào phương trình cho $4+k=0$, suy ra $k=-4$.
:::

:::exercise
Parabol $y=-(x+1)^2+3$ có đỉnh ở đâu? Nó cắt trục hoành tại bao nhiêu điểm?

::hint
Xét dấu của hệ số trước bình phương rồi giải $y=0$.

::solution
Đỉnh $(-1;3)$ ở phía trên trục hoành. Parabol mở xuống. Đặt $y=0$, ta được $(x+1)^2=3$. Hai giao điểm có hoành độ $-1-\sqrt3$ và $-1+\sqrt3$.
:::

**Thử dự đoán thêm.** Nếu chỉ dời đồ thị sang trái hai đơn vị thì số giao điểm với trục hoành có thay đổi không? Độ cao của từng điểm vẫn giữ nguyên.
