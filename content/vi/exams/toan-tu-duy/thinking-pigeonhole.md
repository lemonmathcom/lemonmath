---
title: Toán tư duy: nguyên lí Dirichlet
description: "Toán tư duy lớp 4–5: trường hợp kém may nhất, chia vào các ngăn. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Nếu số chim nhiều hơn số lồng thì phải có hai con chim ở chung một lồng. Ý tưởng đơn giản này giúp trả lời câu hỏi "Phải lấy ít nhất bao nhiêu để chắc chắn…?" và giúp ta giải thích vì sao một điều chắc chắn xảy ra.

Bài dành cho học sinh lớp 4–5, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- **Nguyên lý Dirichlet:** nếu xếp số đồ vật nhiều hơn số hộp thì có ít nhất một hộp chứa từ 2 đồ vật trở lên.
- **Dạng mạnh hơn:** nếu n hộp chứa nhiều hơn n × k đồ vật thì có một hộp chứa ít nhất k + 1 đồ vật.
- **Câu hỏi "để chắc chắn":** hãy tưởng tượng người kém may mắn nhất. Tìm số lớn nhất có thể lấy mà vẫn CHƯA được điều mình muốn. Đáp số là số đó cộng thêm 1.
- Để chắc chắn có k + 1 vật cùng màu: người kém may mắn lấy k vật của mỗi màu (hoặc lấy hết màu nào có ít hơn k vật), rồi lấy thêm 1.
- Để chắc chắn có ít nhất một vật của mỗi màu: người kém may mắn lấy hết các nhóm đông nhất trước. Đáp số = tổng số − số vật của nhóm ít nhất + 1.
- Để giải thích "vì sao": nói rõ đâu là "hộp", đâu là "đồ vật", rồi so sánh hai số.

## Ví dụ mẫu

:::example Dễ
Một túi có 5 viên bi đỏ và 7 viên bi xanh. Không nhìn vào túi, phải lấy ra ít nhất bao nhiêu viên bi để chắc chắn có 2 viên cùng màu?

**Lời giải.**

1. Các màu là các "hộp": có 2 màu.
2. Trường hợp kém may nhất: 2 viên đầu là 1 đỏ và 1 xanh. Chưa có 2 viên cùng màu.
3. Viên thứ 3 là đỏ hoặc xanh, nên cùng màu với một trong hai viên đã lấy.
4. Lấy 2 viên thì chưa chắc (có thể 1 đỏ, 1 xanh), nên 3 là số nhỏ nhất.

**Đáp số:** 3 viên bi.
:::

:::example Trung bình
Lớp 5B có 40 học sinh. Giải thích vì sao có ít nhất 4 bạn sinh cùng một tháng. Có chắc chắn có 5 bạn sinh cùng một tháng không?

**Lời giải.**

1. "Hộp": 12 tháng. "Đồ vật": 40 học sinh.
2. Giả sử tháng nào cũng có nhiều nhất 3 bạn. Khi đó lớp có nhiều nhất 12 × 3 = 36 bạn. Nhưng lớp có 40 > 36 bạn. Vậy có một tháng có ít nhất 4 bạn.
3. Không chắc chắn có 5 bạn. Ví dụ: 4 tháng mỗi tháng 4 bạn và 8 tháng mỗi tháng 3 bạn: 16 + 24 = 40 bạn, không tháng nào có 5 bạn.

**Đáp số:** Có ít nhất 4 bạn sinh cùng tháng; không chắc chắn có 5 bạn.
:::

:::example Khó hơn
Một hộp có 4 viên kẹo đỏ, 6 viên kẹo vàng và 9 viên kẹo xanh. Lấy kẹo mà không nhìn.
a) Phải lấy ít nhất bao nhiêu viên để chắc chắn có 3 viên cùng màu?
b) Phải lấy ít nhất bao nhiêu viên để chắc chắn có đủ cả ba màu?

**Lời giải.**

a) Trường hợp kém may nhất: 2 đỏ, 2 vàng, 2 xanh = 6 viên, chưa màu nào có 3 viên. Viên thứ 7 sẽ tạo thành 3 viên cùng một màu. Đáp số: 7.
b) Trường hợp kém may nhất: lấy hết 9 viên xanh và 6 viên vàng trước: 15 viên mà chưa có viên đỏ. Lúc này trong hộp chỉ còn kẹo đỏ, nên viên thứ 16 là kẹo đỏ. Đáp số: 16. (Tổng số − nhóm ít nhất + 1 = 19 − 4 + 1 = 16.)

**Đáp số:** a) 7 viên; b) 16 viên.
:::

## Lỗi em hay gặp

:::warning
- Nghĩ đến trường hợp may mắn nhất ("có thể lấy ngay 2 viên đỏ, vậy đáp số là 2") thay vì trường hợp kém may nhất. "Để chắc chắn" luôn có nghĩa là xét trường hợp xấu nhất.
- Quên rằng màu có ít vật sẽ hết trước. Nếu chỉ có 2 quả bóng đỏ thì người kém may không thể lấy được 3 quả đỏ.
- Với câu hỏi "có đủ các màu", lại lấy các nhóm ít nhất trước. Người kém may sẽ lấy hết các nhóm đông nhất trước.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
Trong ngăn kéo có 6 chiếc tất trắng và 6 chiếc tất đen để lẫn lộn. Phòng tối. Huy phải lấy ít nhất bao nhiêu chiếc tất để chắc chắn có 2 chiếc cùng màu?

::solution
Có 2 màu. Hai chiếc đầu kém may là một trắng, một đen. Chiếc thứ 3 sẽ cùng màu với một trong hai chiếc đó.

**Đáp số:** 3 chiếc tất.
:::

:::exercise
Một hộp có nhiều chiếc bút gồm ba màu xanh, đỏ và đen (mỗi màu ít nhất 5 chiếc). Không nhìn, phải lấy ít nhất bao nhiêu chiếc bút để chắc chắn có 2 chiếc cùng màu?
A. 2
B. 3
C. 4
D. 6

::solution
Có 3 màu. Người kém may lấy 1 xanh, 1 đỏ, 1 đen: 3 chiếc, chưa có 2 chiếc cùng màu. Chiếc thứ 4 sẽ tạo thành 2 chiếc cùng màu.

**Đáp số:** C (4 chiếc bút).
:::

:::exercise
Một nhóm có 8 bạn nhỏ. Giải thích vì sao có ít nhất 2 bạn sinh vào cùng một thứ trong tuần (thứ Hai, thứ Ba, …, Chủ nhật).

::solution
"Hộp": 7 thứ trong tuần. "Đồ vật": 8 bạn. Nếu mỗi thứ có nhiều nhất 1 bạn thì chỉ có nhiều nhất 7 bạn. Nhóm có 8 bạn, nên có một thứ có ít nhất 2 bạn.

**Đáp số:** Vì 8 > 7.
:::

:::exercise
Một rổ có 3 quả táo đỏ và 5 quả táo xanh. Không nhìn, Mai lấy từng quả. Mai phải lấy ít nhất bao nhiêu quả để chắc chắn có một quả táo xanh?

::solution
Trường hợp kém may nhất: lấy được cả 3 quả đỏ trước. Quả thứ 4 chắc chắn là táo xanh.

**Đáp số:** 4 quả.
:::

### Mức 2: Luyện tập

:::exercise
Một ngăn kéo có 5 đôi găng tay đỏ và 5 đôi găng tay xanh để lẫn lộn. Như vậy có 20 chiếc găng: mỗi màu có 5 chiếc tay trái và 5 chiếc tay phải. Trong bóng tối, phải lấy ít nhất bao nhiêu chiếc để chắc chắn có một đôi đeo được: một chiếc tay trái và một chiếc tay phải cùng màu?

::solution
Nếu chưa có đôi đeo được thì mỗi màu chỉ có găng của một tay, tức là nhiều nhất 5 chiếc mỗi màu: 10 chiếc (ví dụ cả 10 chiếc tay trái). Lấy 11 chiếc thì có một màu có ít nhất 6 chiếc, mà màu đó chỉ có 5 chiếc mỗi tay, nên có cả tay trái lẫn tay phải.

**Đáp số:** 11 chiếc găng.
:::

:::exercise
30 học sinh làm một bài kiểm tra. Điểm của mỗi bạn là một số tự nhiên từ 1 đến 10. Tìm số k lớn nhất sao cho chắc chắn có ít nhất k bạn được cùng một điểm. Giải thích.

::solution
Có 10 mức điểm ("hộp"), 30 học sinh. Nếu mỗi mức điểm có nhiều nhất 2 bạn thì chỉ có nhiều nhất 20 bạn < 30. Vậy có một mức điểm có ít nhất 3 bạn. Không chắc có 4 bạn: có thể mỗi mức điểm đúng 3 bạn (10 × 3 = 30).

**Đáp số:** k = 3.
:::

:::exercise
Một hộp có 5 quả bóng đỏ, 8 quả bóng xanh và 10 quả bóng vàng. Không nhìn, phải lấy ít nhất bao nhiêu quả để chắc chắn có 4 quả cùng màu?

::solution
Màu nào cũng có ít nhất 3 quả. Trường hợp kém may nhất: 3 đỏ, 3 xanh, 3 vàng = 9 quả, chưa có 4 quả cùng màu. Quả thứ 10 sẽ tạo thành 4 quả cùng màu.

**Đáp số:** 10 quả.
:::

:::exercise
Dùng hộp bóng ở Bài 7 (5 đỏ, 8 xanh, 10 vàng). Phải lấy ít nhất bao nhiêu quả để chắc chắn có đủ cả ba màu?
A. 3
B. 11
C. 19
D. 23

::solution
Trường hợp kém may nhất: lấy hết 10 quả vàng và 8 quả xanh trước: 18 quả, chưa có quả đỏ. Quả thứ 19 chắc chắn là quả đỏ. 23 − 5 + 1 = 19.

**Đáp số:** C (19 quả).
:::

### Mức 3: Thử thách

:::exercise
Có 12 tấm thẻ ghi các số 1, 2, 3, …, 12, mỗi thẻ một số. Bình rút thẻ mà không nhìn. Bình phải rút ít nhất bao nhiêu thẻ để chắc chắn có hai thẻ có tổng bằng 13?

::solution
Lập 6 "hộp" là các cặp có tổng 13: (1, 12), (2, 11), (3, 10), (4, 9), (5, 8), (6, 7). Rút 6 thẻ thì chưa chắc: 1, 2, 3, 4, 5, 6 không có hai thẻ nào tổng bằng 13. Rút 7 thẻ thì có hai thẻ cùng một cặp, tổng của chúng bằng 13.

**Đáp số:** 7 thẻ.
:::

:::exercise
Giải thích vì sao: trong 5 số tự nhiên bất kì, luôn chọn được hai số có hiệu chia hết cho 4.

::solution
Một số tự nhiên chia cho 4 có số dư là 0, 1, 2 hoặc 3: có 4 "hộp". Có 5 số nên có hai số cùng số dư. Lấy hiệu hai số đó thì phần dư mất đi, nên hiệu chia hết cho 4. (Ví dụ: 13 và 25 đều chia 4 dư 1; 25 − 13 = 12 = 4 × 3.)

**Đáp số:** Có hai số cùng số dư khi chia cho 4.
:::

:::exercise
Một túi có 2 viên bi đỏ, 6 viên bi xanh dương và 7 viên bi xanh lá. Không nhìn:
a) phải lấy ít nhất bao nhiêu viên để chắc chắn có 3 viên cùng màu?
b) phải lấy ít nhất bao nhiêu viên để chắc chắn có 4 viên cùng màu?

::solution
a) Kém may nhất: 2 đỏ, 2 xanh dương, 2 xanh lá = 6 viên, viên thứ 7 tạo thành 3 viên cùng màu.
b) Chỉ có 2 viên đỏ. Kém may nhất: 2 đỏ, 3 xanh dương, 3 xanh lá = 8 viên, chưa có 4 viên cùng màu. Viên thứ 9 là xanh dương hoặc xanh lá và tạo thành 4 viên. (Đáp số sai hay gặp là 3 × 3 + 1 = 10.)

**Đáp số:** a) 7 viên; b) 9 viên.
:::

:::exercise
6 người gặp nhau trong một bữa tiệc. Một số cặp bắt tay nhau; hai người bắt tay nhau nhiều nhất một lần. Giải thích vì sao luôn có hai người có số lần bắt tay bằng nhau.

::solution
Mỗi người bắt tay 0, 1, 2, 3, 4 hoặc 5 lần: 6 số. Nhưng 0 và 5 không thể cùng xảy ra: người bắt tay 5 lần đã bắt tay với tất cả mọi người, nên không ai có 0 lần. Vậy 6 người chỉ dùng nhiều nhất 5 số khác nhau ("hộp"), nên có hai người có số lần bắt tay bằng nhau.

**Đáp số:** Trong một bữa tiệc chỉ có nhiều nhất 5 số lần bắt tay khác nhau, nên có hai trong 6 người có cùng số lần bắt tay.
:::
