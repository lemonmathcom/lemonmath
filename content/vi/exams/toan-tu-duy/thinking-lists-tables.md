---
title: Toán tư duy: lập danh sách, kẻ bảng
description: "Toán tư duy lớp 3–4: liệt kê có thứ tự, kẻ bảng, sơ đồ cây. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Nhiều bài toán hỏi "có bao nhiêu cách?". Nếu ta viết các cách ra theo một thứ tự nhất định, hoặc kẻ thành bảng, ta sẽ chắc chắn không bỏ sót cách nào và không viết một cách hai lần.

Bài dành cho học sinh lớp 3–4, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- Chọn một thứ tự và giữ đúng thứ tự đó. Với tiền: bắt đầu từ tờ tiền lớn nhất, dùng nhiều tờ nhất có thể, rồi mỗi lần bớt đi một tờ.
- Kẻ bảng, mỗi cột là một loại (mỗi loại tờ tiền, mỗi hàng chữ số). Mỗi hàng của bảng là một cách.
- Với "chọn một cái loại này VÀ một cái loại kia" (một áo và một quần): số cách = (số cách chọn thứ nhất) × (số cách chọn thứ hai). Sơ đồ cây cho ta thấy vì sao.
- Với các số lập từ những chữ số cho trước: điền hàng trăm trước. Chữ số đầu tiên không được là 0. Đọc kĩ đề xem một chữ số có được dùng lại hay không.
- Các cách khác nhau có thể cho cùng một kết quả (hai cặp phi tiêu khác nhau có thể cùng tổng điểm). Hãy đếm đúng thứ mà đề hỏi.
- Cuối cùng, kiểm tra: các hàng có khác nhau không? Mỗi hàng có đúng điều kiện của đề không?

## Ví dụ mẫu

:::example Dễ
Mai có 3 cái áo (đỏ, xanh, trắng) và 2 cái quần (quần đen, quần bò). Một bộ quần áo gồm một áo và một quần. Mai có thể mặc bao nhiêu bộ khác nhau?

**Lời giải.**

![Sơ đồ cây: 3 cái áo, mỗi áo đi với 2 cái quần](/assets/img/toan-tu-duy/so-do-cay-vi.svg)

Sơ đồ cây: với mỗi cái áo có 2 cách chọn quần.
1. Mỗi cái áo trong 3 cái áo đi được với 2 cái quần.
2. Số bộ quần áo = 3 × 2 = 6.

**Đáp số:** 6 bộ.
:::

:::example Vừa
Bình muốn trả đúng 20 nghìn đồng, chỉ dùng các tờ 10 nghìn, 5 nghìn và 2 nghìn. Bình có đủ nhiều tờ mỗi loại. Có bao nhiêu cách trả khác nhau?

**Lời giải.**

| Cách | Tờ 10 nghìn | Tờ 5 nghìn | Tờ 2 nghìn | Thử lại |
|---|---|---|---|---|
| 1 | 2 | 0 | 0 | 20 |
| 2 | 1 | 2 | 0 | 10 + 10 = 20 |
| 3 | 1 | 0 | 5 | 10 + 10 = 20 |
| 4 | 0 | 4 | 0 | 20 |
| 5 | 0 | 2 | 5 | 10 + 10 = 20 |
| 6 | 0 | 0 | 10 | 20 |

Bắt đầu với nhiều tờ 10 nghìn nhất, rồi bớt dần. Với mỗi số tờ 10 nghìn, thử số tờ 5 nghìn từ nhiều đến ít; phần còn lại phải trả bằng tờ 2 nghìn.
1. Hai tờ 10 nghìn: đã đủ 20 nghìn. Có 1 cách.
2. Một tờ 10 nghìn: còn thiếu 10 nghìn. Hai tờ 5 nghìn, hoặc không có tờ 5 nghìn và năm tờ 2 nghìn. (Một tờ 5 nghìn thì còn 5 nghìn, không trả được bằng tờ 2 nghìn.) Có 2 cách.
3. Không có tờ 10 nghìn: cần 20 nghìn. Bốn tờ 5 nghìn; hai tờ 5 nghìn và năm tờ 2 nghìn; mười tờ 2 nghìn. (Số tờ 5 nghìn lẻ thì phần còn lại là số lẻ, không trả được bằng tờ 2 nghìn.) Có 3 cách.
4. Tất cả: 1 + 2 + 3 = 6 (cách).

**Đáp số:** 6 cách.
:::

:::example Khó hơn
Từ các chữ số 0, 3, 5, 8, có thể viết được bao nhiêu số có ba chữ số khác nhau, nếu trong mỗi số không có chữ số nào được dùng hai lần?

**Lời giải.**

| Chữ số hàng trăm | Các số |
|---|---|
| 3 | 305, 308, 350, 358, 380, 385 |
| 5 | 503, 508, 530, 538, 580, 583 |
| 8 | 803, 805, 830, 835, 850, 853 |

1. Chữ số hàng trăm: không được là 0, nên là 3, 5 hoặc 8: có 3 cách chọn.
2. Chữ số hàng chục: một trong 3 chữ số chưa dùng (lúc này được chọn 0): có 3 cách chọn.
3. Chữ số hàng đơn vị: một trong 2 chữ số còn lại: có 2 cách chọn.
4. Số các số = 3 × 3 × 2 = 18. Danh sách được viết theo từng hàng như trên.

**Đáp số:** 18 số.
:::

## Lỗi em hay gặp

:::warning
- Viết các cách lộn xộn, rồi bỏ sót một cách hoặc viết một cách hai lần. Hãy giữ một thứ tự cố định (tờ tiền lớn trước, chữ số bé trước).
- Để số có ba chữ số bắt đầu bằng 0 ("035" không phải là số có ba chữ số).
- Đếm số cặp trong khi đề hỏi số tổng: 1 + 5 và 3 + 3 là hai cặp khác nhau nhưng cùng một tổng là 6.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
Lan có 2 cái mũ và 4 cái khăn quàng. Lan đội một cái mũ và quàng một cái khăn. Lan có bao nhiêu cách chọn khác nhau?

::solution
Mỗi cái mũ trong 2 cái mũ đi được với 4 cái khăn: 2 × 4 = 8 (cách).

**Đáp số:** 8 cách.
:::

:::exercise
Viết tất cả các số có hai chữ số khác nhau lấy từ các chữ số 4, 7, 9. Có bao nhiêu số như vậy?

::solution
Chữ số hàng chục là 4: 47, 49. Là 7: 74, 79. Là 9: 94, 97. Có 3 × 2 = 6 số.

**Đáp số:** 6 số.
:::

:::exercise
Có bao nhiêu cách khác nhau để có 6 nghìn đồng từ các tờ 5 nghìn, 2 nghìn và 1 nghìn? (Mỗi loại được dùng bao nhiêu tờ cũng được, không nhất thiết phải dùng đủ các loại.)

::solution
(tờ 5 nghìn, tờ 2 nghìn, tờ 1 nghìn): (1, 0, 1); (0, 3, 0); (0, 2, 2); (0, 1, 4); (0, 0, 6).

**Đáp số:** 5 cách.
:::

:::exercise
Một bảng phi tiêu có ba vòng, được 1, 3 và 5 điểm. Mai ném 2 phi tiêu và cả hai đều trúng bảng. Mai có thể được bao nhiêu tổng điểm khác nhau?
A. 4
B. 5
C. 6
D. 9

::solution
Các cặp: 1+1 = 2, 1+3 = 4, 1+5 = 6, 3+3 = 6, 3+5 = 8, 5+5 = 10. Có 6 cặp nhưng chỉ có 5 tổng khác nhau: 2, 4, 6, 8, 10.

**Đáp số:** B (5).
:::

### Mức 2: Luyện tập

:::exercise
Có bao nhiêu số có ba chữ số chỉ viết bằng các chữ số 2 và 5? (Một chữ số có thể dùng nhiều lần, ví dụ 222.) Hãy liệt kê.

::solution
Mỗi hàng trong 3 hàng có thể là 2 hoặc 5: 2 × 2 × 2 = 8. Danh sách: 222, 225, 252, 255, 522, 525, 552, 555.

**Đáp số:** 8 số.
:::

:::exercise
Có bao nhiêu cách khác nhau để có 10 nghìn đồng từ các tờ 5 nghìn, 2 nghìn và 1 nghìn? (Mỗi loại dùng bao nhiêu tờ cũng được, không nhất thiết phải dùng đủ các loại.)

::solution
Hai tờ 5 nghìn: 1 cách. Một tờ 5 nghìn (còn thiếu 5 nghìn): số tờ 2 nghìn là 2, 1 hoặc 0, phần còn lại là tờ 1 nghìn: 3 cách. Không có tờ 5 nghìn (cần 10 nghìn): số tờ 2 nghìn là 5, 4, 3, 2, 1 hoặc 0: 6 cách. Tất cả 1 + 3 + 6 = 10 (cách).

**Đáp số:** 10 cách.
:::

:::exercise
Huy có 3 cái áo (đỏ, xanh, trắng), 2 cái quần (quần đen, quần bò) và 2 đôi giày (giày thể thao, dép xăng-đan). Một bộ gồm một áo, một quần và một đôi giày. Huy không bao giờ mặc áo đỏ với quần bò. Huy có thể mặc bao nhiêu bộ khác nhau?

::solution
Nếu không có điều kiện: 3 × 2 × 2 = 12 (bộ). Số bộ có áo đỏ và quần bò: 1 × 1 × 2 = 2 (ứng với 2 đôi giày). Vậy có 12 − 2 = 10 (bộ).

**Đáp số:** 10 bộ.
:::

:::exercise
Trong giải bóng đá của trường, thắng được 3 điểm, hoà được 1 điểm, thua được 0 điểm. Đội lớp 4A đã đá 5 trận và được 7 điểm. Hãy liệt kê mọi khả năng về số trận thắng, hoà, thua. Có bao nhiêu khả năng?

::solution
Thử theo số trận thắng. Thắng 3 trận = 9 điểm, quá nhiều. Thắng 2 trận = 6 điểm, cần 1 trận hoà, còn 5 − 2 − 1 = 2 trận thua. Thắng 1 trận = 3 điểm, cần 4 trận hoà, thua 0 trận. Không thắng trận nào thì cần 7 trận hoà, nhưng chỉ đá 5 trận. Vậy có: (thắng 2, hoà 1, thua 2) và (thắng 1, hoà 4, thua 0).

**Đáp số:** 2 khả năng.
:::

### Mức 3: Thử thách

:::exercise
Từ các chữ số 0, 1, 2, 3, viết được bao nhiêu số CHẴN có ba chữ số, nếu trong mỗi số không có chữ số nào được dùng hai lần?

::solution
Chữ số hàng đơn vị là 0 hoặc 2. Tận cùng là 0: hàng trăm là 1, 2 hoặc 3 (3 cách), hàng chục là một trong 2 chữ số còn lại: 3 × 2 = 6 số. Tận cùng là 2: hàng trăm là 1 hoặc 3 (không được là 0): 2 cách, hàng chục là một trong 2 chữ số còn lại: 2 × 2 = 4 số. Tất cả 10 số: 102, 120, 130, 132, 210, 230, 302, 310, 312, 320.

**Đáp số:** 10 số.
:::

:::exercise
Bốn bạn An, Bình, Chi, Dũng ngồi trên một chiếc ghế dài có 4 chỗ xếp thành một hàng. An và Bình muốn ngồi cạnh nhau. Có bao nhiêu cách xếp chỗ ngồi cho bốn bạn?

::solution
An và Bình có thể ngồi ở ghế 1–2, 2–3 hoặc 3–4: 3 vị trí. Ở mỗi vị trí hai bạn có thể đổi chỗ cho nhau: × 2. Chi và Dũng ngồi vào 2 chỗ còn lại theo 2 cách: × 2. Tất cả 3 × 2 × 2 = 12 (cách).

**Đáp số:** 12 cách.
:::

:::exercise
Minh trả đúng 20 nghìn đồng bằng các tờ 10 nghìn, 5 nghìn, 2 nghìn và 1 nghìn. Minh dùng không quá 5 tờ tiền. Có bao nhiêu cách trả khác nhau? (Chỉ tính số tờ mỗi loại, không tính thứ tự đưa tiền.)

::solution
Liệt kê theo số tờ 10 nghìn. Hai tờ 10 nghìn (2 tờ). Một tờ 10 nghìn và hai tờ 5 nghìn (3 tờ). Một tờ 10 nghìn, một tờ 5 nghìn, hai tờ 2 nghìn và một tờ 1 nghìn (5 tờ). Không có tờ 10 nghìn: bốn tờ 5 nghìn (4 tờ). Mọi cách khác đều cần hơn 5 tờ (ví dụ một tờ 10 nghìn và năm tờ 2 nghìn là 6 tờ; không có tờ 10 nghìn mà ít hơn bốn tờ 5 nghìn thì cần ít nhất 6 tờ).

**Đáp số:** 4 cách.
:::

:::exercise
Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 9?
A. 8
B. 9
C. 10
D. 18

::solution
Chữ số hàng chục từ 1 đến 9, chữ số hàng đơn vị = 9 − chữ số hàng chục: 18, 27, 36, 45, 54, 63, 72, 81, 90. Đừng quên số 90. (09 không phải là số có hai chữ số.)

**Đáp số:** B (9).
:::
