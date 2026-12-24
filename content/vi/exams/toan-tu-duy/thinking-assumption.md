---
title: Toán tư duy: gà và chó, giả thiết tạm
description: "Toán tư duy lớp 4–5: giả sử tất cả giống nhau rồi sửa phần chênh. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Trong các bài toán này có hai loại đối tượng trộn lẫn (gà và chó, xe đạp và xe ba bánh, câu đúng và câu sai). Ta biết tổng số đối tượng và thêm một tổng nữa (số chân, số bánh xe, số điểm). Ta giả sử tất cả đều cùng một loại, rồi sửa lại chỗ sai.

Bài dành cho học sinh lớp 4–5, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- Bước 1, giả sử: giả sử TẤT CẢ đều là loại thứ nhất. Tính tổng nhận được (ví dụ số chân).
- Bước 2, so sánh: tìm số chênh lệch giữa tổng thật và tổng giả sử.
- Bước 3, thay thế: thay một đối tượng loại thứ nhất bằng một đối tượng loại thứ hai thì tổng thay đổi một lượng cố định (thay 1 con gà bằng 1 con chó thì số chân tăng 4 − 2 = 2).
- Số đối tượng loại thứ hai = số chênh lệch : (lượng thay đổi sau một lần thay). Còn lại là loại thứ nhất.
- Gà và chó: số chó = (số chân − 2 × số đầu) : 2.
- Cách lập bảng: bắt đầu với tất cả cùng một loại, mỗi lần đổi một con. Mỗi dòng tổng thay đổi một lượng như nhau, nên ta có thể nhảy thẳng tới dòng đúng.

## Ví dụ mẫu

:::example Dễ
Trong sân có một số con gà và một số con chó. Đếm được tất cả 20 cái đầu và 56 cái chân. Hỏi có bao nhiêu con gà, bao nhiêu con chó?

**Lời giải.**

| Chó | Gà | Chân |
|---|---|---|
| 0 | 20 | 40 |
| 1 | 19 | 42 |
| 2 | 18 | 44 |
| … | … | … |
| **8** | **12** | **56** |

1. Giả sử cả 20 con đều là gà thì có 20 × 2 = 40 (chân).
2. Thực tế có 56 chân, nên số chân bị thiếu là 56 − 40 = 16 (chân).
3. Thay 1 con gà bằng 1 con chó thì số chân tăng thêm 4 − 2 = 2 (chân).
4. Số chó: 16 : 2 = 8 (con). Số gà: 20 − 8 = 12 (con).
5. Thử lại: 12 × 2 + 8 × 4 = 24 + 32 = 56. ✓

Cách lập bảng (bắt đầu với 0 con chó; thêm mỗi con chó thì số chân tăng 2): xem bảng ở trên. Dòng có 56 chân là dòng 8 con chó, vì 40 + 8 × 2 = 56.

**Đáp số:** 12 con gà, 8 con chó.
:::

:::example Trung bình
Một cửa hàng có 25 chiếc xe đạp hai bánh và xe ba bánh. Tất cả có 62 bánh xe. Hỏi cửa hàng có bao nhiêu chiếc xe ba bánh?

**Lời giải.**

1. Giả sử cả 25 chiếc đều là xe đạp hai bánh thì có 25 × 2 = 50 (bánh xe).
2. Số bánh xe bị thiếu: 62 − 50 = 12 (bánh).
3. Thay 1 xe hai bánh bằng 1 xe ba bánh thì số bánh xe tăng thêm 3 − 2 = 1 (bánh).
4. Số xe ba bánh: 12 : 1 = 12 (chiếc). Số xe hai bánh: 25 − 12 = 13 (chiếc).
5. Thử lại: 13 × 2 + 12 × 3 = 26 + 36 = 62. ✓

**Đáp số:** 12 xe ba bánh.
:::

:::example Khó hơn
Một cuộc thi có 20 câu hỏi. Mỗi câu trả lời đúng được 5 điểm, mỗi câu trả lời sai bị trừ 2 điểm. Minh trả lời tất cả các câu và được 72 điểm. Hỏi Minh trả lời đúng bao nhiêu câu?

**Lời giải.**

1. Giả sử cả 20 câu đều đúng thì được 20 × 5 = 100 (điểm).
2. Số điểm bị dư so với thực tế: 100 − 72 = 28 (điểm).
3. Đổi 1 câu đúng thành 1 câu sai: Minh mất 5 điểm của câu đó VÀ bị trừ thêm 2 điểm, nên số điểm giảm 5 + 2 = 7 (điểm).
4. Số câu sai: 28 : 7 = 4 (câu). Số câu đúng: 20 − 4 = 16 (câu).
5. Thử lại: 16 × 5 − 4 × 2 = 80 − 8 = 72. ✓

**Đáp số:** 16 câu đúng.
:::

## Lỗi em hay gặp

:::warning
- Chia số chênh lệch cho 4 (số chân của chó) thay vì chia cho 2 (hiệu 4 − 2).
- Ở bài có trừ điểm, dùng 5 − 2 = 3 cho một lần đổi. Thật ra phải là 5 + 2 = 7: vừa mất số điểm lẽ ra được cộng, vừa bị trừ điểm.
- Nhầm loại mình đã giả sử. Nếu giả sử tất cả là gà thì số tìm ra trước tiên là số chó.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
Một trang trại có vịt và lợn. Đếm được 15 cái đầu và 44 cái chân. Hỏi trang trại có bao nhiêu con lợn?

::solution
Giả sử toàn vịt: 15 × 2 = 30 (chân). Thiếu 44 − 30 = 14 (chân). Mỗi con lợn thêm 2 chân: 14 : 2 = 7 (con lợn), còn 8 con vịt. Thử lại: 16 + 28 = 44.

**Đáp số:** 7 con lợn.
:::

:::exercise
Một bãi đỗ xe có ô tô (mỗi xe 4 bánh) và xe máy (mỗi xe 2 bánh). Có tất cả 30 chiếc xe và 86 bánh xe. Hỏi có bao nhiêu chiếc xe máy?

::solution
Giả sử toàn xe máy: 30 × 2 = 60 (bánh). Thiếu 86 − 60 = 26 (bánh). Mỗi ô tô thêm 2 bánh: 26 : 2 = 13 (ô tô). Xe máy: 30 − 13 = 17 (chiếc). Thử lại: 52 + 34 = 86.

**Đáp số:** 17 xe máy.
:::

:::exercise
Lan có 12 tờ tiền, mỗi tờ là loại 2 nghìn đồng hoặc loại 5 nghìn đồng. Tất cả Lan có 39 nghìn đồng. Hỏi Lan có bao nhiêu tờ 5 nghìn đồng?

::solution
Giả sử toàn tờ 2 nghìn: 12 × 2 = 24 (nghìn đồng). Thiếu 39 − 24 = 15 (nghìn đồng). Mỗi tờ 5 nghìn hơn tờ 2 nghìn 3 nghìn đồng: 15 : 3 = 5 (tờ), còn 7 tờ 2 nghìn. Thử lại: 25 + 14 = 39.

**Đáp số:** 5 tờ.
:::

:::exercise
Trong một trận bóng rổ, một đội ném vào rổ 14 quả. Có quả được 2 điểm, có quả được 3 điểm. Cả đội được 33 điểm. Hỏi đội đó ném được bao nhiêu quả 3 điểm?
A. 4
B. 5
C. 9
D. 11

::solution
Giả sử toàn quả 2 điểm: 14 × 2 = 28 (điểm). Thiếu 33 − 28 = 5 (điểm). Mỗi quả 3 điểm thêm 1 điểm: có 5 quả 3 điểm, 9 quả 2 điểm. Thử lại: 15 + 18 = 33.

**Đáp số:** B (5).
:::

### Mức 2: Luyện tập

:::exercise
Ở bưu điện, Minh mua 18 con tem. Có loại giá 3 nghìn đồng một con, có loại giá 5 nghìn đồng một con. Minh trả 70 nghìn đồng. Hỏi Minh mua mỗi loại bao nhiêu con tem?

::solution
Giả sử toàn tem 3 nghìn: 18 × 3 = 54 (nghìn đồng). Thiếu 70 − 54 = 16 (nghìn đồng). Mỗi tem 5 nghìn đắt hơn tem 3 nghìn 2 nghìn đồng: 16 : 2 = 8 (tem 5 nghìn). Tem 3 nghìn: 18 − 8 = 10 (con). Thử lại: 30 + 40 = 70.

**Đáp số:** 10 tem loại 3 nghìn, 8 tem loại 5 nghìn.
:::

:::exercise
Một bài kiểm tra có 25 câu hỏi. Mỗi câu đúng được 4 điểm, mỗi câu sai bị trừ 1 điểm. Hoa làm hết các câu và được 70 điểm. Hỏi Hoa làm sai bao nhiêu câu?

::solution
Giả sử đúng hết: 25 × 4 = 100 (điểm). Dư 100 − 70 = 30 (điểm). Mỗi câu sai làm mất 4 + 1 = 5 (điểm): 30 : 5 = 6 (câu sai), 19 câu đúng. Thử lại: 76 − 6 = 70.

**Đáp số:** 6 câu sai.
:::

:::exercise
Trong một chiếc hộp có nhện (mỗi con 8 chân) và bọ cánh cứng (mỗi con 6 chân). Có tất cả 14 con và 96 cái chân. Hỏi có bao nhiêu con nhện, bao nhiêu con bọ cánh cứng?

::solution
Giả sử toàn bọ cánh cứng: 14 × 6 = 84 (chân). Thiếu 96 − 84 = 12 (chân). Mỗi con nhện thêm 2 chân: 12 : 2 = 6 (con nhện); bọ cánh cứng: 14 − 6 = 8 (con). Thử lại: 48 + 48 = 96.

**Đáp số:** 6 con nhện, 8 con bọ cánh cứng.
:::

:::exercise
Một lớp có 48 học sinh đi chèo thuyền trên hồ. Lớp thuê 10 chiếc thuyền: thuyền lớn chở 6 bạn, thuyền nhỏ chở 4 bạn. Thuyền nào cũng ngồi kín chỗ. Hỏi lớp thuê bao nhiêu thuyền lớn?
A. 4
B. 6
C. 8
D. 2

::solution
Giả sử toàn thuyền nhỏ: 10 × 4 = 40 (chỗ). Thiếu 48 − 40 = 8 (chỗ). Mỗi thuyền lớn thêm 2 chỗ: 8 : 2 = 4 (thuyền lớn), 6 thuyền nhỏ. Thử lại: 24 + 24 = 48.

**Đáp số:** A (4).
:::

### Mức 3: Thử thách

:::exercise
Trong vườn có gà và chó. Số gà nhiều hơn số chó 6 con. Tất cả có 84 cái chân. Hỏi có bao nhiêu con gà, bao nhiêu con chó?

::solution
Tách riêng 6 con gà nhiều hơn: chúng có 12 chân. Còn lại 84 − 12 = 72 (chân) là của số gà và số chó bằng nhau. Mỗi cặp 1 gà và 1 chó có 6 chân, nên có 72 : 6 = 12 (cặp). Số chó: 12 con, số gà: 12 + 6 = 18 (con). Thử lại: 36 + 48 = 84.

**Đáp số:** 18 con gà, 12 con chó.
:::

:::exercise
Một cửa hàng thuê một chú chở 200 cái cốc thuỷ tinh. Mỗi cốc đến nơi an toàn được trả 3 nghìn đồng. Mỗi cốc bị vỡ thì không được trả tiền mà còn phải đền cho cửa hàng 7 nghìn đồng. Cuối cùng chú nhận được 560 nghìn đồng. Hỏi có bao nhiêu cốc bị vỡ?

::solution
Nếu không vỡ cốc nào thì được 200 × 3 = 600 (nghìn đồng). Thiếu 600 − 560 = 40 (nghìn đồng). Mỗi cốc vỡ làm mất 3 + 7 = 10 (nghìn đồng): 40 : 10 = 4 (cốc vỡ). Thử lại: 196 × 3 − 4 × 7 = 588 − 28 = 560.

**Đáp số:** 4 cái cốc.
:::

:::exercise
Một trang trại có tất cả 50 con gà và chó. Số chân chó nhiều hơn số chân gà là 20 chân. Hỏi trang trại có bao nhiêu con chó?

::solution
Giả sử cả 50 con đều là gà: chân gà là 100, chân chó là 0, tức chân chó ít hơn 100. Mỗi lần thay 1 gà bằng 1 chó: chân chó tăng 4, chân gà giảm 2, nên chênh lệch thay đổi 6 chân về phía chó. Cần đi từ "chó ít hơn 100" tới "chó nhiều hơn 20": 100 + 20 = 120 (chân). Số chó: 120 : 6 = 20 (con), số gà 30 con. Thử lại: 80 − 60 = 20.

**Đáp số:** 20 con chó.
:::

:::exercise
Bình định mua 16 món đồ gồm vở giá 6 nghìn đồng một quyển và bút giá 4 nghìn đồng một cái, hết tất cả 84 nghìn đồng. Đến cửa hàng Bình nhầm số lượng: số vở Bình mua bằng số bút định mua, còn số bút Bình mua bằng số vở định mua. Hỏi Bình phải trả bao nhiêu tiền?

::solution
Dự định: nếu toàn bút thì hết 16 × 4 = 64 (nghìn đồng). Thiếu 84 − 64 = 20 (nghìn đồng). Mỗi quyển vở đắt hơn 1 cái bút 2 nghìn: 20 : 2 = 10, vậy định mua 10 quyển vở và 6 cái bút. Thực tế Bình mua 6 quyển vở và 10 cái bút: 6 × 6 + 10 × 4 = 36 + 40 = 76 (nghìn đồng).

**Đáp số:** 76 nghìn đồng.
:::
