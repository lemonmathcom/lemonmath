---
title: Nối bốn tâm hình vuông được hình gì?
slug: bon-tam-hinh-vuong
description: Thay đổi hình bình hành rồi nối tâm bốn hình vuông dựng ra ngoài. Dùng một phần tư vòng quay để giải thích điều bạn thấy.
grade: 8
lesson: rhombuses-and-squares
order: 10
minutes: 15
trial: centres
short: Bốn tâm hình vuông
---

Vẽ hình bình hành $ABCD$ có đáy $AB=8$. Dựng ra ngoài một hình vuông trên mỗi cạnh. Gọi tâm của bốn hình vuông lần lượt là $P,Q,R,S$ theo thứ tự các cạnh $AB,BC,CD,DA$.

Khi bạn đẩy cạnh trên lệch sang một bên, hình bình hành trông rất nghiêng. Liệu bốn tâm có còn tạo thành một hình đặc biệt?

## Thử làm biến dạng hình ở giữa

Đặt độ lệch bằng $0$ và chiều cao bằng $8$. Nối các tâm. Tiếp theo, hạ chiều cao xuống $3$ rồi kéo độ lệch từ $-6$ đến $6$. Độ dài cạnh của $PQRS$ và góc tại $Q$ thay đổi thế nào?

[[trial-lab]]

Bạn có thể thấy độ dài cạnh thay đổi. Hình vẽ gợi ra một điều mạnh hơn việc bốn cạnh bằng nhau. Góc ở mỗi đỉnh dường như vẫn vuông. Ta sẽ giải thích điều đó mà không cần dựa vào kết quả đo làm tròn.

## Thử quay tờ giấy trong suốt

Đặt một tờ giấy trong suốt lên hình. Chép ba điểm $Q,B,P$ và nối $B$ với $P$. Giữ chặt tại $Q$ rồi quay tờ giấy một phần tư vòng theo chiều kim đồng hồ như khi nhìn hình trên.

1. Vì $Q$ là tâm hình vuông dựng trên $BC$, điểm $B$ đến đúng $C$.
2. Trong hai hình vuông dựng trên $AB$ và $CD$, các đoạn $BP$ và $CR$ là nửa đường chéo. Chúng dài bằng nhau vì $AB=CD$.
3. Tia $BP$ chếch xuống bên trái và tia $CR$ chếch lên bên trái. Mỗi tia hợp với hướng sang trái một góc $45^\circ$. Vì thế khi quay, đoạn $BP$ chuyển thành đoạn $CR$.

Vậy $P$ đến đúng $R$. Tâm quay $Q$ đứng yên nên $QP=QR$ và $\angle PQR=90^\circ$.

:::theorem Bốn tâm của bốn hình vuông
Khi dựng các hình vuông ra ngoài trên bốn cạnh của một hình bình hành, tâm của chúng theo thứ tự tạo thành một hình vuông.
:::

Xoay cả hình sao cho $BC$ nằm ngang và đóng vai trò đáy mới. Lập luận trên áp dụng cho đỉnh $R$. Đổi đáy thêm hai lần cho ta kết quả tương tự tại $S$ và $P$. Vậy $PQRS$ có bốn cạnh bằng nhau và bốn góc vuông.

## Khi hình ở giữa là hình chữ nhật

:::exercise
Cho hình chữ nhật có đáy $8$ và chiều cao $4$. Tính độ dài hai đường chéo $PR$ và $QS$ của hình vuông nối tâm.

::hint
Tâm hình vuông cách mỗi cạnh một nửa độ dài cạnh ấy. Đường chéo $PR$ đi qua trung điểm hai cạnh dài của hình chữ nhật.

::solution
Từ $P$ tới đáy là $4$ đơn vị. Đi tiếp qua chiều cao $4$ rồi thêm $4$ tới $R$. Vậy $PR=4+4+4=12$. Theo hướng ngang, $QS=2+8+2=12$.
:::

:::exercise
Thay hình chữ nhật bằng một hình chữ nhật khác có cùng chu vi $24$. Cạnh của hình vuông nối tâm có thay đổi không?

::hint
Gọi hai kích thước là $a$ và $b$. Viết đường chéo $PR$ theo $a,b$.

::solution
Ta có $PR=\frac a2+b+\frac a2=a+b=12$. Đường chéo của hình vuông giữ nguyên nên cạnh cũng giữ nguyên. Cụ thể, theo định lý Pythagore, $2PQ^2=12^2$ nên $PQ=6\sqrt2$.
:::

**Thử cùng bạn.** Một người giữ giấy tại $R$. Người kia dự đoán điểm nào sẽ tới $S$ sau một phần tư vòng quay theo chiều kim đồng hồ.
