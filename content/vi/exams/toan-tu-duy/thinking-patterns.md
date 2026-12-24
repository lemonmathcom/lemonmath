---
title: Toán tư duy: tìm quy luật
description: "Toán tư duy lớp 2–4: dãy số, dãy hình, số còn thiếu. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Chủ đề này dạy cách tìm quy luật của một dãy số, dãy chữ hay dãy hình, rồi dùng quy luật đó để tìm số tiếp theo hoặc số ở rất xa. Kiến thức này giúp em dự đoán, tự kiểm tra và tìm cách tính nhanh.

Bài dành cho học sinh lớp 2–4, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- Xem hiệu của hai số liền nhau. Nếu hiệu luôn bằng nhau → dãy cộng (hoặc trừ) cùng một số.
- Nếu hiệu không đều, thử xem "gấp mấy lần": mỗi số × 2, × 3,...
- Nếu hiệu thay đổi, hãy xét dãy các hiệu (1, 2, 3, 4,... cũng là một quy luật). Thử cả số chính phương (1, 4, 9, 16,...) hoặc "mỗi số bằng tổng hai số đứng trước" (1, 1, 2, 3, 5, 8,...).
- Có thể hai dãy xen kẽ nhau: xét riêng các số ở vị trí thứ 1, 3, 5,... và các số ở vị trí thứ 2, 4, 6,...
- Dãy lặp lại theo nhóm k phần tử: muốn tìm phần tử thứ n, lấy n chia cho k. Số dư cho biết vị trí trong nhóm (dư 0 là phần tử cuối nhóm).
- Dãy cộng đều d: số thứ n = số đầu + (n − 1) × d.

## Ví dụ mẫu

:::example Dễ
Tìm hai số tiếp theo của dãy: 3, 7, 11, 15, ..., ...

**Lời giải.**

- Hiệu: 7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Mỗi số hơn số đứng trước 4 đơn vị.
- Số tiếp theo: 15 + 4 = 19, rồi 19 + 4 = 23.

**Đáp số:** 19, 23.
:::

:::example Trung bình
Mai xâu hạt cườm theo thứ tự lặp lại: đỏ, đỏ, xanh, vàng, đỏ, đỏ, xanh, vàng,... Hạt thứ 50 màu gì? Trong 50 hạt đầu tiên có bao nhiêu hạt màu xanh?

**Lời giải.**

- Nhóm "đỏ, đỏ, xanh, vàng" có 4 hạt.
- 50 = 12 × 4 + 2. Vậy có 12 nhóm đầy đủ (48 hạt), rồi thêm 2 hạt: đỏ, đỏ. Hạt thứ 50 màu đỏ.
- Mỗi nhóm có 1 hạt xanh, 12 nhóm có 12 hạt xanh. Hai hạt thừa là đỏ, đỏ (không có xanh). Vậy có 12 hạt xanh.

**Đáp số:** màu đỏ; 12 hạt xanh.
:::

:::example Khó hơn
Huy xếp que diêm thành một hàng hình vuông. Hai hình vuông cạnh nhau dùng chung một cạnh.

![Que diêm xếp thành 1, 2 và 3 hình vuông: 4 que, 7 que, 10 que](/assets/img/toan-tu-duy/que-diem-vi.svg)

(a) Một hàng 20 hình vuông cần bao nhiêu que? (b) Huy có đúng 100 que. Huy xếp được một hàng bao nhiêu hình vuông nếu dùng hết số que?

**Lời giải.**

- Hình vuông đầu cần 4 que. Mỗi hình vuông thêm vào chỉ cần 3 que (vì dùng chung một cạnh). Vậy n hình vuông cần 4 + (n − 1) × 3 = 3 × n + 1 que.
- (a) 20 hình vuông: 3 × 20 + 1 = 61 que.
- (b) 3 × n + 1 = 100, nên 3 × n = 99, n = 33 hình vuông.

**Đáp số:** (a) 61 que; (b) 33 hình vuông.
:::

## Lỗi em hay gặp

:::warning
- Chỉ xem hai số đầu đã kết luận. Phải thử quy luật với tất cả các cặp số đã cho.
- Tính số thứ n bằng n × khoảng cách thay vì (n − 1) × khoảng cách. Số đầu tiên chưa được cộng thêm lần nào.
- Trong dãy lặp, coi số dư 0 là phần tử đầu nhóm. Dư 0 nghĩa là phần tử cuối cùng của nhóm.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
Tìm số tiếp theo: 2, 5, 8, 11, ...

::solution
Mỗi số hơn số trước 3 đơn vị: 11 + 3 = 14.

**Đáp số:** 14.
:::

:::exercise
Tìm số tiếp theo: 1, 2, 4, 8, 16, ...

::solution
Mỗi số gấp đôi số đứng trước: 16 × 2 = 32.

**Đáp số:** 32.
:::

:::exercise
Tìm số tiếp theo: 40, 36, 32, 28, ...

::solution
Mỗi số kém số đứng trước 4 đơn vị: 28 − 4 = 24.

**Đáp số:** 24.
:::

:::exercise
Chữ cái nào viết tiếp theo? A, C, E, G, ...
A. H
B. I
C. J
D. K

::solution
Dãy cách một chữ cái: A (B) C (D) E (F) G (H) I.

**Đáp số:** B (I).
:::

### Mức 2: Luyện tập

:::exercise
Tìm hai số tiếp theo: 1, 10, 2, 20, 3, 30, ..., ...

::solution
Các số ở vị trí lẻ: 1, 2, 3, tiếp theo là 4. Các số ở vị trí chẵn: 10, 20, 30, tiếp theo là 40.

**Đáp số:** 4, 40.
:::

:::exercise
Số nào viết tiếp theo? 1, 4, 9, 16, 25, ...
A. 30
B. 34
C. 36
D. 49

::solution
1 = 1 × 1, 4 = 2 × 2, 9 = 3 × 3, 16 = 4 × 4, 25 = 5 × 5. Tiếp theo: 6 × 6 = 36. (Hoặc: các hiệu là 3, 5, 7, 9, tiếp theo là 11; 25 + 11 = 36.)

**Đáp số:** C (36).
:::

:::exercise
Trong dãy sau, mỗi số (kể từ số thứ ba) bằng tổng hai số đứng ngay trước nó: 2, 3, 5, 8, 13, ... Số tiếp theo là số nào?

::solution
8 + 13 = 21.

**Đáp số:** 21.
:::

:::exercise
Trong một tháng, các ngày thứ Hai là ngày 3, 10, 17 và 24. Các ngày thứ Sáu của tháng đó là những ngày nào?

::solution
Thứ Sáu cách thứ Hai 4 ngày: 3 + 4 = 7. Cứ cộng thêm 7: 14, 21, 28. Số tiếp theo là 35, nhưng không tháng nào có 35 ngày. (Trước ngày 7 không có thứ Sáu nào, vì 7 − 7 = 0 không phải là một ngày.)

**Đáp số:** 7, 14, 21, 28.
:::

### Mức 3: Thử thách

:::exercise
Dãy số 4, 7, 10, 13, ... tiếp tục theo cùng quy luật. Số thứ 25 của dãy là số nào?

::solution
Mỗi lần cộng 3. Số thứ 25 = 4 + (25 − 1) × 3 = 4 + 72 = 76.

**Đáp số:** 76.
:::

:::exercise
Số nào viết tiếp theo? 1, 2, 4, 7, 11, 16, ...
A. 20
B. 21
C. 22
D. 23

::solution
Các hiệu là 1, 2, 3, 4, 5. Hiệu tiếp theo là 6: 16 + 6 = 22.

**Đáp số:** C (22).
:::

:::exercise
Lan viết lặp đi lặp lại các chữ số của số 2026, liền nhau: 2 0 2 6 2 0 2 6 2 0 2 6 ... (a) Chữ số thứ 75 là chữ số nào? (b) Tổng của 75 chữ số đầu tiên bằng bao nhiêu?

::solution
Nhóm "2 0 2 6" có 4 chữ số, tổng bằng 10. 75 = 18 × 4 + 3. (a) Chữ số thứ 3 của nhóm là 2. (b) 18 nhóm có tổng 18 × 10 = 180; 3 chữ số thừa có tổng 2 + 0 + 2 = 4. Tổng là 184.

**Đáp số:** (a) 2; (b) 184.
:::

:::exercise
![Ba hình bậc thang bằng chấm tròn: 1, 3 và 6 chấm](/assets/img/toan-tu-duy/bac-thang-vi.svg)

Bình vẽ các chấm tròn thành hình bậc thang. Hình 1 có 1 hàng gồm 1 chấm. Hình 2 có 2 hàng: 1 chấm rồi 2 chấm. Hình 3 có 3 hàng: 1, 2, 3 chấm. Mỗi hình sau thêm một hàng dài hơn ở dưới cùng (xem hình vẽ ở trên). Hình 10 có bao nhiêu chấm?

::solution
Hình 10 có các hàng 1, 2, 3, ..., 10 chấm. Ghép cặp: (1 + 10) + (2 + 9) + (3 + 8) + (4 + 7) + (5 + 6) = 5 × 11 = 55.

**Đáp số:** 55 chấm.
:::
