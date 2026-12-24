---
title: Toán tư duy: đếm hình, đếm số
description: "Toán tư duy lớp 2–4: đếm đoạn thẳng, tam giác, chữ nhật, bắt tay, chữ số. Có 3 ví dụ mẫu và bài luyện ba mức, kèm lời giải."
minutes: 45
type: pack
numbers: loose
---

Chủ đề này dạy cách đếm cẩn thận: đếm đoạn thẳng, tam giác, hình chữ nhật, số cái bắt tay, số chữ số dùng để đánh số trang và các số có một tính chất nào đó. Bí quyết là đếm theo thứ tự để không sót và không đếm trùng.

Bài dành cho học sinh lớp 2–4, em làm trong khoảng 45 phút. Em có thể chia ra hai buổi cho thong thả.

## Ý chính cần nhớ

- Đoạn thẳng: có n điểm trên một đường thẳng, lấy điểm thứ nhất nối với mọi điểm sau nó, rồi đến điểm thứ hai,... Số đoạn thẳng = (n − 1) + (n − 2) + ... + 2 + 1 = n × (n − 1) : 2.
- Bắt tay (hai người bất kì bắt tay nhau một lần) và thi đấu vòng tròn (hai đội bất kì gặp nhau một trận) cũng theo quy tắc đó: n × (n − 1) : 2.
- Tam giác "hình quạt": nếu từ đỉnh kẻ các đoạn xuống n điểm trên đáy (kể cả hai đầu mút của đáy), mỗi tam giác ứng với một đoạn thẳng trên đáy. Số tam giác = số đoạn thẳng trên đáy.
- Hình chữ nhật trong một hàng n ô vuông bằng nhau: 1 + 2 + ... + n. Với lưới ô vuông, đếm theo từng cỡ (1×1, 1×2, 2×1,...) rồi cộng lại.
- Số chữ số để đánh số trang từ trang 1: trang 1–9 dùng 9 chữ số, trang 10–99 dùng 90 × 2 = 180 chữ số, mỗi trang từ 100 đến 999 dùng 3 chữ số.
- Đếm các số cách đều: số các số = (số cuối − số đầu) : khoảng cách + 1.

## Ví dụ mẫu

:::example Dễ
![Năm điểm A, B, C, D, E trên một đường thẳng](/assets/img/toan-tu-duy/nam-diem-vi.svg)

Năm điểm A, B, C, D, E nằm trên một đường thẳng theo thứ tự đó. Có bao nhiêu đoạn thẳng có hai đầu là hai trong các điểm này?

**Lời giải.**

- Bắt đầu từ A: AB, AC, AD, AE (4 đoạn).
- Bắt đầu từ B (chỉ nối với các điểm sau B): BC, BD, BE (3 đoạn).
- Từ C: CD, CE (2 đoạn). Từ D: DE (1 đoạn).
- Tất cả: 4 + 3 + 2 + 1 = 10 đoạn. Kiểm tra: 5 × 4 : 2 = 10.

**Đáp số:** 10 đoạn thẳng.
:::

:::example Trung bình
![Tam giác ABC, từ A kẻ đoạn thẳng tới D, E, G trên cạnh BC](/assets/img/toan-tu-duy/hinh-quat-vi.svg)

Vẽ tam giác ABC, đỉnh A ở trên, cạnh BC ở dưới. Lấy ba điểm D, E, G trên cạnh BC sao cho thứ tự trên cạnh đáy là B, D, E, G, C. Nối A với D, A với E, A với G. Hình vẽ có bao nhiêu tam giác?

**Lời giải.**

- Mỗi tam giác trong hình đều có đỉnh A, còn cạnh đáy là một đoạn thẳng nằm trên BC.
- Vậy ta đếm số đoạn thẳng trên BC với 5 điểm B, D, E, G, C: 4 + 3 + 2 + 1 = 10 đoạn.
- Mỗi đoạn ứng với một tam giác, ví dụ đoạn BD ứng với tam giác ABD, đoạn DG ứng với tam giác ADG, đoạn BC ứng với tam giác ABC.

**Đáp số:** 10 tam giác.
:::

:::example Khó hơn
Minh đánh số các trang nhật kí từ trang 1 đến trang 128. Minh phải viết tất cả bao nhiêu chữ số?

**Lời giải.**

- Từ trang 1 đến trang 9: 9 trang × 1 chữ số = 9 chữ số.
- Từ trang 10 đến trang 99: 99 − 10 + 1 = 90 trang × 2 chữ số = 180 chữ số.
- Từ trang 100 đến trang 128: 128 − 100 + 1 = 29 trang × 3 chữ số = 87 chữ số.
- Tất cả: 9 + 180 + 87 = 276 chữ số.

**Đáp số:** 276 chữ số.
:::

## Lỗi em hay gặp

:::warning
- Đếm AB và BA là hai đoạn khác nhau (hoặc hai cái bắt tay). Chúng chỉ là một, nên mỗi điểm chỉ nối với các điểm đứng sau nó.
- Đếm số trang từ 10 đến 99 là 99 − 10 = 89 trang. Nhớ "+ 1": có 90 trang.
- Quên các hình lớn: trong hình quạt, chính tam giác ABC cũng được tính; trong một hàng ô vuông, cả hàng cũng là một hình chữ nhật.
:::

## Em luyện tập

### Mức 1: Khởi động

:::exercise
Bốn điểm M, N, P, Q nằm trên một đường thẳng theo thứ tự đó. Có bao nhiêu đoạn thẳng có hai đầu là hai trong bốn điểm này?

::solution
Từ M: MN, MP, MQ (3). Từ N: NP, NQ (2). Từ P: PQ (1). 3 + 2 + 1 = 6 đoạn.

**Đáp số:** 6 đoạn thẳng.
:::

:::exercise
![Băng giấy gồm 4 ô vuông trong một hàng](/assets/img/toan-tu-duy/bang-giay-vi.svg)

Một băng giấy gồm 4 ô vuông bằng nhau xếp thành một hàng (như hình trên). Có tất cả bao nhiêu hình chữ nhật? (Hình vuông cũng là hình chữ nhật.)

::solution
Theo cỡ: dài 1 ô: 4 hình; dài 2 ô: 3 hình; dài 3 ô: 2 hình; dài 4 ô: 1 hình. 4 + 3 + 2 + 1 = 10 hình.

**Đáp số:** 10 hình chữ nhật.
:::

:::exercise
Năm bạn gặp nhau ở cổng trường. Hai bạn bất kì bắt tay nhau một lần. Có tất cả bao nhiêu cái bắt tay?
A. 5
B. 10
C. 20
D. 25

::solution
Bạn thứ nhất bắt tay 4 bạn, bạn thứ hai bắt tay thêm 3 bạn mới, rồi 2, rồi 1: 4 + 3 + 2 + 1 = 10. (Hoặc 5 × 4 : 2 = 10.)

**Đáp số:** B (10).
:::

:::exercise
Từ 10 đến 50 (kể cả 10 và 50) có bao nhiêu số chẵn?

::solution
Các số 10, 12, ..., 50 cách nhau 2 đơn vị. Số các số = (50 − 10) : 2 + 1 = 20 + 1 = 21 số.

**Đáp số:** 21 số.
:::

### Mức 2: Luyện tập

:::exercise
Vẽ tam giác MNP, đỉnh M ở trên, cạnh NP ở dưới. Lấy hai điểm H và K trên cạnh NP sao cho thứ tự trên cạnh đáy là N, H, K, P. Nối M với H và M với K. Hình vẽ có bao nhiêu tam giác?

::solution
Trên NP có 4 điểm N, H, K, P nên có 3 + 2 + 1 = 6 đoạn thẳng, mỗi đoạn tạo với M một tam giác: MNH, MHK, MKP, MNK, MHP, MNP.

**Đáp số:** 6 tam giác.
:::

:::exercise
Một cuốn truyện có 75 trang, được đánh số từ 1 đến 75. Cần dùng bao nhiêu chữ số để đánh số tất cả các trang?

::solution
Trang 1–9: 9 chữ số. Trang 10–75: 75 − 10 + 1 = 66 trang × 2 = 132 chữ số. 9 + 132 = 141 chữ số.

**Đáp số:** 141 chữ số.
:::

:::exercise
Lan viết các số từ 1 đến 60. Trong các số đó, có bao nhiêu số có ít nhất một chữ số 5?

::solution
Chữ số hàng đơn vị là 5: 5, 15, 25, 35, 45, 55 (6 số). Chữ số hàng chục là 5: từ 50 đến 59 (10 số). Số 55 có mặt ở cả hai nhóm nên chỉ tính một lần: 6 + 10 − 1 = 15 số.

**Đáp số:** 15 số.
:::

:::exercise
Sáu đội tham gia giải bóng đá của trường. Hai đội bất kì gặp nhau đúng một trận. Có tất cả bao nhiêu trận đấu?
A. 12
B. 15
C. 30
D. 36

::solution
Giống bài bắt tay: 6 × 5 : 2 = 15 (hoặc 5 + 4 + 3 + 2 + 1 = 15) trận.

**Đáp số:** B (15).
:::

### Mức 3: Thử thách

:::exercise
Bình đánh số trang một quyển vở, bắt đầu từ trang 1, và viết tất cả 252 chữ số. Quyển vở có bao nhiêu trang?

::solution
Trang 1–99 dùng 9 + 180 = 189 chữ số. Còn lại 252 − 189 = 63 chữ số. Mỗi trang có 3 chữ số: 63 : 3 = 21 trang, đó là các trang từ 100 đến 120.

**Đáp số:** 120 trang.
:::

:::exercise
![Hình chữ nhật chia thành 2 hàng, 3 cột ô vuông](/assets/img/toan-tu-duy/luoi-2x3-vi.svg)

Một hình chữ nhật được chia thành 2 hàng và 3 cột ô vuông nhỏ bằng nhau (tất cả 6 ô vuông nhỏ), như hình trên. Hình vẽ có tất cả bao nhiêu hình chữ nhật? (Hình vuông cũng được tính là hình chữ nhật.)

::solution
Đếm theo cỡ (số hàng × số cột): 1×1: 6; 1×2: 4; 1×3: 2; 2×1: 3; 2×2: 2; 2×3: 1. Tất cả 6 + 4 + 2 + 3 + 2 + 1 = 18 hình.

**Đáp số:** 18 hình chữ nhật.
:::

:::exercise
![Tam giác ABC có D, E trên BC, đoạn MN song song với BC cắt AD tại P, cắt AE tại Q](/assets/img/toan-tu-duy/tam-giac-mn-vi.svg)

Vẽ tam giác ABC, đỉnh A ở trên. Lấy D và E trên cạnh BC sao cho thứ tự trên đáy là B, D, E, C, rồi nối AD và AE. Sau đó kẻ đoạn MN song song với BC (nằm ngang, ở khoảng giữa tam giác), M nằm trên AB, N nằm trên AC. Đoạn MN cắt AD tại P và cắt AE tại Q, nên thứ tự trên MN là M, P, Q, N. Hình vẽ có bao nhiêu tam giác?

::solution
Mỗi tam giác đều có đỉnh A, cạnh đáy nằm trên MN hoặc trên BC. Trên MN có 4 điểm M, P, Q, N: 6 đoạn, cho 6 tam giác nhỏ. Trên BC có 4 điểm B, D, E, C: 6 đoạn, cho 6 tam giác lớn. 6 + 6 = 12 tam giác.

**Đáp số:** 12 tam giác.
:::

:::exercise
Trong buổi tiệc sinh nhật của Huy, hai khách bất kì bắt tay nhau đúng một lần. Có tất cả 28 cái bắt tay. Hỏi có bao nhiêu khách?
A. 7
B. 8
C. 14
D. 28

::solution
n khách thì có n × (n − 1) : 2 cái bắt tay, nên n × (n − 1) = 56 = 8 × 7. Vậy có 8 khách. Thử lại: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28.

**Đáp số:** B (8).
:::
