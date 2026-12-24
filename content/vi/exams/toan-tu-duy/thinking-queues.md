---
title: Toán tư duy: bài toán xếp hàng
description: "Toán tư duy lớp 2–3: vị trí từ đầu hàng, từ cuối hàng, số người ở giữa. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Trong bài toán xếp hàng, ta biết vị trí của một bạn (đếm từ đầu hàng, cuối hàng, từ trái hay từ phải) và phải tìm số người hoặc vị trí còn lại của bạn đó. Vẽ nhanh một hàng bằng các dấu chấm giúp ta không đếm một người hai lần và không bỏ sót ai.

Bài dành cho học sinh lớp 2–3, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- Nếu một bạn đứng thứ k tính từ đầu hàng và thứ m tính từ cuối hàng thì hàng có k + m − 1 người. (Bạn đó được đếm hai lần nên phải trừ 1.)
- Trong một hàng có n người, bạn đứng thứ k từ đầu hàng thì đứng thứ (n − k + 1) từ cuối hàng.
- Nếu hai bạn đứng ở vị trí a và b (đếm cùng một phía, a bé hơn b) thì giữa hai bạn có b − a − 1 người.
- "Sau An có 5 người" khác với "An đứng thứ 5 từ cuối hàng": trường hợp thứ nhất, An đứng thứ 6 từ cuối hàng.
- Một đội hình hình vuông có n hàng, mỗi hàng n người thì có n × n người. Vòng ngoài cùng có 4 × n − 4 người (4 người ở góc không được đếm hai lần).
- Trong một cuộc thi chạy, nếu em vượt bạn đang ở vị trí thứ 3 thì em lên vị trí thứ 3 (không phải thứ 2).

## Ví dụ mẫu

:::example Dễ
Lan đứng trong một hàng. Lan đứng thứ 6 tính từ đầu hàng và thứ 9 tính từ cuối hàng. Hàng có bao nhiêu người?

**Lời giải.**

![Hàng 14 bạn, Lan đứng thứ 6 từ đầu hàng và thứ 9 từ cuối hàng](/assets/img/toan-tu-duy/xep-hang-vi.svg)

1. Từ đầu hàng đến Lan có 6 người, kể cả Lan. Vậy trước Lan có 5 người.
2. Từ cuối hàng đến Lan có 9 người, kể cả Lan. Vậy sau Lan có 8 người.
3. Số người = 5 + 1 + 8 = 14. Hoặc dùng quy tắc: 6 + 9 − 1 = 14.

**Đáp số:** 14 người.
:::

:::example Vừa
Có 20 người xếp hàng chờ xe buýt. Minh đứng thứ 5 tính từ đầu hàng. Hoa đứng thứ 7 tính từ cuối hàng. Giữa Minh và Hoa có bao nhiêu người?

**Lời giải.**

1. Đổi về cùng tính từ đầu hàng. Hoa đứng thứ 7 từ cuối hàng nên tính từ đầu hàng, Hoa đứng thứ 20 − 7 + 1 = 14.
2. Minh đứng thứ 5, Hoa đứng thứ 14. Những người ở giữa đứng ở các vị trí 6, 7, ..., 13.
3. Số người ở giữa = 14 − 5 − 1 = 8.

**Đáp số:** 8 người.
:::

:::example Khó hơn
Học sinh xếp thành một đội hình hình vuông để dự lễ hội của trường: số hàng bằng số bạn trong mỗi hàng. Trong hàng của mình, Huy đứng thứ 4 tính từ trái sang và thứ 6 tính từ phải sang. Cả đội hình có bao nhiêu học sinh?

**Lời giải.**

1. Hàng của Huy có 4 + 6 − 1 = 9 bạn.
2. Đội hình hình vuông nên có 9 hàng, mỗi hàng 9 bạn.
3. Số học sinh = 9 × 9 = 81.

**Đáp số:** 81 học sinh.
:::

## Lỗi em hay gặp

:::warning
- Cộng hai vị trí mà quên trừ 1, nên đếm người ở giữa hai lần (6 + 9 = 15 thay vì 14).
- Lẫn lộn "tính từ đầu hàng" với "tính từ cuối hàng". Hãy đổi cả hai vị trí về cùng một phía rồi mới trừ.
- Tính vòng ngoài hình vuông là 4 × n. Người đứng ở góc thuộc cả hai cạnh nên phải là 4 × n − 4.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
An đứng thứ 8 tính từ đầu hàng. Sau An có 5 người. Hàng có bao nhiêu người?

::solution
Từ đầu hàng đến An có 8 người (kể cả An), sau An còn 5 người: 8 + 5 = 13.

**Đáp số:** 13 người.
:::

:::exercise
Bình đứng thứ 4 tính từ đầu hàng và cũng đứng thứ 4 tính từ cuối hàng. Hàng có bao nhiêu người?

::solution
4 + 4 − 1 = 7. Bình đứng chính giữa: trước 3 người, sau 3 người.

**Đáp số:** 7 người.
:::

:::exercise
Trong một cuộc thi chạy, Mai vượt qua bạn đang chạy ở vị trí thứ 3. Bây giờ Mai ở vị trí thứ mấy?
A. Thứ nhất
B. Thứ hai
C. Thứ ba
D. Thứ tư

::solution
Mai chiếm đúng vị trí của bạn bị vượt. Bạn đó lùi xuống vị trí thứ tư.

**Đáp số:** C (thứ ba).
:::

:::exercise
15 bạn ngồi thành một hàng ngang. Lan ngồi thứ 6 tính từ trái sang. Tính từ phải sang, Lan ngồi thứ mấy?

::solution
15 − 6 + 1 = 10. (Thử lại: 6 + 10 − 1 = 15.)

**Đáp số:** thứ 10.
:::

### Mức 2: Luyện tập

:::exercise
Trong một dãy ghế, Huy ngồi thứ 7 tính từ trái sang, Nam ngồi thứ 12 tính từ trái sang. Giữa Huy và Nam có bao nhiêu người?

::solution
Những người ở giữa ngồi ở vị trí 8, 9, 10, 11: 12 − 7 − 1 = 4.

**Đáp số:** 4 người.
:::

:::exercise
25 học sinh xếp hàng vào lớp. Minh đứng thứ 9 tính từ đầu hàng. Hà đứng thứ 10 tính từ cuối hàng. Giữa Minh và Hà có bao nhiêu bạn?

::solution
Tính từ đầu hàng, Hà đứng thứ 25 − 10 + 1 = 16. Giữa vị trí 9 và 16 có 16 − 9 − 1 = 6 bạn.

**Đáp số:** 6 bạn.
:::

:::exercise
Để múa đồng diễn, các bạn đứng thành đội hình hình vuông gồm 6 hàng, mỗi hàng 6 bạn. Có bao nhiêu bạn đứng ở vòng ngoài cùng của hình vuông?

::solution
4 × 6 − 4 = 20. Hoặc: cả đội hình có 6 × 6 = 36 bạn, bớt hình vuông bên trong 4 × 4 = 16 bạn, còn 20 bạn.

**Đáp số:** 20 bạn.
:::

:::exercise
Trong một hàng, Tú đứng thứ 10 tính từ đầu hàng. Vy đứng sau Tú, giữa hai bạn có đúng 3 người. Vy đứng thứ 8 tính từ cuối hàng. Hàng có bao nhiêu người?

::solution
Tú đứng thứ 10, tiếp theo là 3 người, nên Vy đứng thứ 10 + 3 + 1 = 14 từ đầu hàng. Số người = 14 + 8 − 1 = 21.

**Đáp số:** 21 người.
:::

### Mức 3: Thử thách

:::exercise
Có 8 bạn tham gia một cuộc thi chạy. Phong đang ở vị trí thứ 6. Đầu tiên Phong vượt 3 bạn. Sau đó có 1 bạn vượt Phong. Rồi Phong vượt thêm 2 bạn nữa. Bây giờ Phong ở vị trí thứ mấy?

::solution
Thứ 6 → vượt 3 bạn → thứ 3 → bị 1 bạn vượt → thứ 4 → vượt 2 bạn → thứ 2.

**Đáp số:** thứ 2.
:::

:::exercise
Học sinh đứng thành đội hình hình vuông (số hàng bằng số bạn trong mỗi hàng). Vòng ngoài cùng có 36 bạn. Cả đội hình có bao nhiêu học sinh?

::solution
Vòng ngoài = 4 × n − 4 = 36, nên 4 × n = 40 và n = 10. Đội hình có 10 × 10 = 100 bạn. (Thử lại: 4 × 10 − 4 = 36.)

**Đáp số:** 100 học sinh.
:::

:::exercise
Các ô tô đỗ thành một hàng. Xe nhà Mai đứng thứ 5 tính từ trái sang và thứ 12 tính từ phải sang. Xe nhà Bình đỗ bên phải xe nhà Mai, cách xe nhà Mai 3 vị trí (giữa hai xe có 2 xe khác). Tính từ phải sang, xe nhà Bình đứng thứ mấy?

::solution
Dịch sang phải 3 vị trí thì gần đầu bên phải hơn 3 vị trí: 12 − 3 = 9. (Thử lại: có 5 + 12 − 1 = 16 xe; xe nhà Bình đứng thứ 8 từ trái sang, nên đứng thứ 16 − 8 + 1 = 9 từ phải sang.)

**Đáp số:** thứ 9.
:::

:::exercise
Các bạn nam và nữ đứng thành một hàng: nam, nữ, nam, nữ, ... Hàng bắt đầu bằng một bạn nam và kết thúc bằng một bạn nam. Lan là bạn nữ, đứng thứ 6 tính từ đầu hàng và thứ 8 tính từ cuối hàng. Hàng có bao nhiêu bạn nam?
A. 6
B. 7
C. 8
D. 13

::solution
Hàng có 6 + 8 − 1 = 13 bạn. Các bạn nam đứng ở vị trí 1, 3, 5, ..., 13 (Lan ở vị trí 6 là bạn nữ, đúng với đề). Vậy có (13 − 1) : 2 + 1 = 7 bạn nam và 6 bạn nữ.

**Đáp số:** B (7 bạn nam).
:::
