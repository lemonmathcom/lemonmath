---
title: Chia đôi mảnh đất tam giác bằng một đường thẳng
slug: chia-doi-dien-tich-tam-giac
description: Bạn chỉ được đo cạnh đáy của mảnh đất. Hãy tìm vị trí đóng cọc để hai phần có diện tích bằng nhau.
grade: 7
lesson: medians-angle-bisectors
order: 2
minutes: 10
area: median
---

Hai nhóm cùng trồng rau trên mảnh đất tam giác $ABC$. Hàng rào bắt đầu ở $A$ và kết thúc tại một cọc $M$ trên cạnh $BC$ dài $10$ m. Bạn có thước dây nhưng chỉ đi được dọc theo $BC$. Bạn sẽ đóng cọc ở đâu để hai nhóm nhận đất bằng nhau về diện tích?

## Thử dời cọc

Trong hình, khoảng cách từ $A$ đến đường thẳng $BC$ là $6$ m. Đặt cọc cách $B$ đúng $3$ m rồi dời thêm $1$ m về phía $C$. Mỗi lần như thế, phần đất bên trái tăng bao nhiêu?

[[area-lab]]

## Cùng một chiều cao

Hai tam giác $ABM$ và $AMC$ có đáy nằm trên cùng một đường thẳng. Từ $A$ chỉ có một đường vuông góc đến đường thẳng ấy. Vì vậy cả hai dùng chung chiều cao $h$.

$$S_{ABM}=\frac{BM\cdot h}{2},\qquad S_{AMC}=\frac{MC\cdot h}{2}.$$

Với $h=6$ m, cứ thêm $1$ m đáy thì diện tích tăng $3$ m². Khi $BM=MC=5$ m, mỗi nhóm nhận $15$ m².

:::theorem Chỉ cần đo đáy
Đường trung tuyến nối một đỉnh với trung điểm cạnh đối diện. Nó chia tam giác thành hai tam giác có diện tích bằng nhau.
:::

Ngay cả khi bạn chưa biết $h$, cách đóng cọc vẫn vậy. Bạn chỉ cần chia đôi cạnh $BC$. Hai phần đất có thể khác hình dạng dù diện tích bằng nhau.

## Nếu hai nhóm cần lượng đất khác nhau

:::exercise
Trên mảnh đất ban đầu, nhóm ở phía $B$ cần diện tích gấp đôi nhóm ở phía $C$. Cọc phải cách $B$ bao xa?

::hint
Nếu $BM$ gấp đôi $MC$ thì tỉ số hai diện tích bằng bao nhiêu?

::solution
Hai chiều cao bằng nhau nên tỉ số diện tích bằng $BM:MC$. Chia $10$ m thành ba phần bằng nhau và lấy hai phần từ $B$. Vậy $BM=\frac{20}{3}$ m. Khi đó nhóm bên $B$ nhận $20$ m² và nhóm bên $C$ nhận $10$ m².
:::

:::exercise
Một mảnh đất khác có diện tích $54$ m² và đáy $BC=12$ m. Nếu $BM=4$ m thì hai phần rộng bao nhiêu mét vuông?

::hint
Bạn có thể dùng tỉ số $BM:BC$ mà không cần tìm chiều cao.

::solution
Tam giác $ABM$ và tam giác $ABC$ có chung chiều cao ứng với hai đáy đã chọn. Vì $BM:BC=4:12=1:3$ nên $S_{ABM}=54:3=18$ m². Phần còn lại có diện tích $54-18=36$ m².
:::

**Thử đổi hình.** Trên giấy, bạn dời đỉnh $A$ sang một bên và giữ nguyên đáy. Hãy giải thích vì sao cọc ở trung điểm vẫn chia đều đất.
