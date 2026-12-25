---
title: Khối lập phương, khối hộp hình chữ nhật
description: Em nhận biết khối lập phương và khối hộp chữ nhật qua số mặt, đỉnh, cạnh và hình dạng các mặt, rồi giải bài toán xếp khối.
minutes: 15
---

:::goals
- Nhận biết khối lập phương và khối hộp chữ nhật.
- Nêu số mặt, số đỉnh, số cạnh và hình dạng các mặt của mỗi khối.
- Giải bài toán đơn giản về các mặt và về xếp khối.
:::

Nam cầm một con xúc xắc và một hộp phấn. Cả hai đều có các mặt phẳng. Nếu chỉ đếm số mặt, em có phân biệt được hai vật này không?

Em thử xoay từng vật trong tay. Đếm các mặt xong, em nhìn kĩ hình dạng và kích thước của từng mặt. Em nhận ra điểm gì khác nhau?

## Cùng khám phá

Em nhìn con xúc xắc trước nhé. Cả $6$ mặt đều là những hình vuông bằng nhau. Con xúc xắc có dạng **khối lập phương**.

Hộp phấn cũng có $6$ mặt. Em thấy mỗi mặt là một hình chữ nhật. Hộp phấn có dạng **khối hộp chữ nhật**.

:::diagram Khối lập phương
alt: Khối lập phương ABCD.A'B'C'D' vẽ theo kiểu hình hộp, các cạnh bị che khuất vẽ bằng nét đứt
point A 0,0 below-left
point B 3,0 below-right
point C 4.2,1.4 right
point D 1.2,1.4 above-left
point A' 0,3 left
point B' 3,3 above
point C' 4.2,4.4 above-right
point D' 1.2,4.4 above
segment A B
segment B C
segment C D dashed
segment D A dashed
segment A' B'
segment B' C'
segment C' D'
segment D' A'
segment A A'
segment B B'
segment C C'
segment D D' dashed
:::

Còn đỉnh và cạnh thì sao? Trên hình, em đếm được $8$ đỉnh, tức là $8$ góc của khối. Mỗi đoạn thẳng nối hai đỉnh là một cạnh, và có tất cả $12$ cạnh.

:::theorem Hai loại khối
- **Khối lập phương:** $6$ mặt đều là hình vuông bằng nhau; $8$ đỉnh; $12$ cạnh bằng nhau.
- **Khối hộp chữ nhật:** $6$ mặt là hình chữ nhật; $8$ đỉnh; $12$ cạnh. Hai mặt đối diện thì bằng nhau.
:::

Vậy hai khối giống nhau ở số mặt, số đỉnh và số cạnh. Chỗ khác nhau nằm ở hình dạng các mặt: một bên toàn hình vuông, một bên là hình chữ nhật. Đó cũng là câu trả lời cho Nam.

## Ví dụ

Ta bắt đầu bằng việc đếm các phần của khối lập phương, ngay trên con xúc xắc của Nam.

:::example Đếm mặt, đỉnh, cạnh
Khối lập phương có bao nhiêu mặt, bao nhiêu đỉnh, bao nhiêu cạnh?

**Lời giải.** Em đếm trên hình hoặc trên con xúc xắc: có $6$ mặt, $8$ đỉnh và $12$ cạnh.

Vậy khối lập phương có $6$ mặt, $8$ đỉnh, $12$ cạnh.
:::

Giờ em thử gọi tên khối cho vài đồ vật quen thuộc quanh mình. Cách làm vẫn là nhìn xem các mặt có hình gì.

:::example Gọi tên đồ vật
Mỗi vật sau có dạng khối gì: con xúc xắc, viên gạch, khối rubik?

**Lời giải.** Em xem các mặt của mỗi vật. Con xúc xắc và khối rubik có các mặt là hình vuông bằng nhau. Viên gạch có các mặt là hình chữ nhật.

Vậy con xúc xắc và khối rubik là khối lập phương; viên gạch là khối hộp chữ nhật.
:::

Em hãy nhìn một viên gạch hay hộp phấn: hai mặt đối diện của khối hộp chữ nhật bằng nhau. Nhờ vậy, biết kích thước của một mặt là ta biết luôn mặt đối diện với nó.

:::example Hai mặt đối diện
Một khối hộp chữ nhật có mặt đáy là hình chữ nhật dài $6$ cm, rộng $3$ cm. Mặt nắp đối diện với mặt đáy là hình gì và có kích thước bao nhiêu?

**Lời giải.** Mặt nắp đối diện với mặt đáy nên bằng mặt đáy.

Vậy mặt nắp là hình chữ nhật dài $6$ cm, rộng $3$ cm.
:::

Cuối cùng là một bài toán xếp khối. Em hình dung các khối được xếp thành từng lớp, rồi nghĩ xem nên cộng hay nhân.

:::example Xếp khối
Nam xếp các khối lập phương nhỏ thành $3$ lớp, mỗi lớp có $4$ khối. Nam đã dùng tất cả bao nhiêu khối?

![Các khối lập phương nhỏ xếp thành ba lớp, mỗi lớp bốn khối](/assets/img/g3/g3-cubes-and-cuboids-01.svg)

**Lời giải.** Có $3$ lớp, mỗi lớp $4$ khối, nên ta làm phép nhân:
$$4\times3=12\ \text{(khối)}.$$

Vậy Nam đã dùng $12$ khối.
:::

:::warning Những lỗi em hay gặp
- **Nhầm hình phẳng với khối.** **Dòng sai** "khối lập phương là hình vuông". **Vì sao?** Hình vuông là hình phẳng, còn khối lập phương có $6$ mặt là hình vuông. **Sửa lại** Mỗi mặt của khối lập phương là hình vuông.
- **Nhầm số đỉnh và số cạnh.** **Dòng sai** khối lập phương có $12$ đỉnh. **Vì sao?** $12$ là số cạnh. **Sửa lại** Có $8$ đỉnh và $12$ cạnh. Em đếm các góc và các đoạn thẳng riêng ra thì sẽ không lẫn.
- **Quên đơn vị.** Sai: "Đáp số: $12$". Đúng: "Đáp số: $12$ khối". Có đơn vị thì người đọc mới biết em đang đếm gì.
:::

## Thuật ngữ

:::terms
- khối lập phương | cube
- khối hộp chữ nhật | cuboid
- mặt | face
- đỉnh | vertex (corner)
- cạnh | edge
- mặt đối diện | opposite faces
- xúc xắc | dice
:::

## Tóm tắt

- Khối lập phương và khối hộp chữ nhật đều có $6$ mặt, $8$ đỉnh, $12$ cạnh.
- Các mặt của khối lập phương là hình vuông bằng nhau.
- Mỗi mặt của khối hộp chữ nhật là một hình chữ nhật. Hai mặt đối diện bằng nhau.
- Xếp $n$ lớp, mỗi lớp $m$ khối thì có $m\times n$ khối.

Quay lại câu hỏi của Nam: xúc xắc và hộp phấn giống nhau ở số mặt, số đỉnh, số cạnh, nhưng khác nhau ở hình dạng các mặt. Em nhớ nhìn các mặt trước, rồi làm vài bài Luyện tập cho quen mắt nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Em thử đếm từng cặp mặt đối diện của con xúc xắc. Có mặt nào bị đếm hai lần không?

:::exercise
Điền số vào chỗ trống: khối lập phương có $\ldots$ mặt, $\ldots$ đỉnh và $\ldots$ cạnh.

::hint
**Kiến thức:** khối lập phương có $6$ mặt, $8$ đỉnh, $12$ cạnh.

**Gợi ý các bước:**
1. Hình dung con xúc xắc.
2. Em đếm lần lượt số mặt, số đỉnh rồi số cạnh.

::solution
Bài giải

Em quan sát khối lập phương (như con xúc xắc): khối này có $6$ mặt là các hình vuông bằng nhau, có $8$ đỉnh và có $12$ cạnh.

Vậy khối lập phương có $6$ mặt, $8$ đỉnh và $12$ cạnh.

**Đáp số.** $6$; $8$; $12$.
:::

:::exercise
Mỗi vật sau có dạng khối gì:

a) con xúc xắc;

b) hộp phấn;

c) khối rubik?

::hint
**Kiến thức:** mặt hình vuông bằng nhau là khối lập phương; mặt hình chữ nhật là khối hộp chữ nhật.

**Gợi ý các bước:**
1. Nhìn các mặt của vật.
2. Tất cả các mặt có phải là những hình vuông bằng nhau không?

::solution
Bài giải

a) Con xúc xắc có $6$ mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.

b) Hộp phấn có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật.

c) Khối rubik có các mặt đều là hình vuông bằng nhau nên có dạng khối lập phương.

Vậy con xúc xắc và khối rubik có dạng khối lập phương; hộp phấn có dạng khối hộp chữ nhật.

**Đáp số.** a) Khối lập phương; b) Khối hộp chữ nhật; c) Khối lập phương.
:::

:::exercise
Khối lập phương có cạnh $7$ cm. Mỗi mặt là hình vuông có cạnh dài bao nhiêu xăng-ti-mét?

::hint
**Kiến thức:** các cạnh của khối lập phương bằng nhau, mỗi mặt là hình vuông.

**Gợi ý các bước:**
1. Em chỉ vào một cạnh của mặt vuông. Đó cũng là cạnh của khối.
2. Ghi đáp số có đơn vị.

::solution
Bài giải

Mỗi mặt của khối lập phương là một hình vuông, và cạnh của hình vuông đó cũng là một cạnh của khối lập phương. Mọi cạnh của khối lập phương đều bằng nhau, mà khối này có cạnh $7$ cm.

Do đó mỗi cạnh của mặt hình vuông dài $7$ cm.

Vậy mỗi mặt là hình vuông có cạnh dài $7$ cm.

**Đáp số.** $7$ cm.
:::

:::exercise
Một khối hộp chữ nhật có mặt đáy là hình chữ nhật dài $8$ cm, rộng $5$ cm. Mặt nắp đối diện dài và rộng bao nhiêu xăng-ti-mét?

::hint
**Kiến thức:** hai mặt đối diện của khối hộp chữ nhật bằng nhau.

**Gợi ý các bước:**
1. Mặt nắp đối diện với mặt nào?
2. So sánh chiều dài và chiều rộng của nắp với đáy.

::solution
Bài giải

Trong khối hộp chữ nhật, hai mặt đối diện là hai hình chữ nhật bằng nhau. Mặt nắp đối diện với mặt đáy nên mặt nắp bằng mặt đáy.

Mặt đáy là hình chữ nhật dài $8$ cm, rộng $5$ cm, do đó mặt nắp cũng dài $8$ cm, rộng $5$ cm.

Vậy mặt nắp dài $8$ cm và rộng $5$ cm.

**Đáp số.** Dài $8$ cm, rộng $5$ cm.
:::

:::exercise
An xếp các khối lập phương nhỏ thành $4$ lớp, mỗi lớp có $6$ khối. An đã dùng tất cả bao nhiêu khối?

![Các khối lập phương nhỏ xếp thành bốn lớp, mỗi lớp sáu khối](/assets/img/g3/g3-cubes-and-cuboids-02.svg)

::hint
**Kiến thức:** $4$ lớp, mỗi lớp $6$ khối: dùng phép nhân.

**Gợi ý các bước:**
1. Em hình dung $4$ lớp xếp chồng lên nhau. Mỗi lớp có $6$ khối. Em chọn phép tính nào để đếm tất cả các khối?
2. Tính $6\times4$ và ghi đơn vị.

::solution
Bài giải

An xếp $4$ lớp, mỗi lớp có $6$ khối. Số khối An đã dùng là:
$$6\times4=24\ \text{(khối)}$$

Vậy An đã dùng tất cả $24$ khối lập phương nhỏ.

**Đáp số.** $24$ khối.
:::

:::exercise
Bình có $20$ khối lập phương nhỏ và xếp đều thành $4$ lớp. Mỗi lớp có bao nhiêu khối?

::hint
**Kiến thức:** chia đều $20$ khối cho $4$ lớp: dùng phép chia.

**Gợi ý các bước:**
1. Bình chia đều $20$ khối thành $4$ lớp. Em tìm số khối trong một lớp.
2. Tính $20:4$.

::solution
Bài giải

Bình có $20$ khối xếp đều thành $4$ lớp, nên số khối ở mỗi lớp là:
$$20:4=5\ \text{(khối)}$$

Thử lại: $5\times4=20$. Đúng.

Vậy mỗi lớp có $5$ khối.

**Đáp số.** $5$ khối.
:::

:::exercise
Em hãy nhớ lại bài trước: mỗi mặt của một khối lập phương là hình vuông có cạnh $3$ cm. Tổng độ dài bốn cạnh của một mặt là bao nhiêu xăng-ti-mét?

::hint
**Kiến thức:** hình vuông có $4$ cạnh bằng nhau; tổng độ dài bốn cạnh bằng cạnh nhân $4$.

**Gợi ý các bước:**
1. Em chỉ đếm các cạnh của một mặt. Mặt đó có hình gì?
2. Tính $3\times4$.

::solution
Bài giải

Mặt của khối lập phương là hình vuông. Hình vuông có $4$ cạnh bằng nhau, mỗi cạnh dài $3$ cm. Tổng độ dài bốn cạnh của một mặt là:
$$3\times4=12\ \text{(cm)}$$

Vậy tổng độ dài bốn cạnh của một mặt là $12$ cm.

**Đáp số.** $12$ cm.
:::

:::exercise Thử thách
Một con xúc xắc có $6$ mặt, tổng số chấm của hai mặt đối diện luôn bằng $7$. Tổng số chấm của cả $6$ mặt là bao nhiêu?

::hint
**Kiến thức:** $6$ mặt chia thành các cặp mặt đối diện.

**Gợi ý các bước:**
1. Ghép các mặt đối diện. Em được bao nhiêu cặp?
2. Mỗi cặp góp $7$ chấm vào tổng số chấm.

::solution
Bài giải

Con xúc xắc có $6$ mặt. Hai mặt đối diện thành một cặp, nên $6$ mặt chia thành $3$ cặp mặt đối diện.

Mỗi cặp mặt đối diện có tổng số chấm là $7$. Tổng số chấm của cả $6$ mặt là:
$$7\times3=21\ \text{(chấm)}$$

Kiểm tra: các mặt có lần lượt $1$, $2$, $3$, $4$, $5$, $6$ chấm nên $1+2+3+4+5+6=21$. Khớp với kết quả trên.

Vậy tổng số chấm của cả $6$ mặt là $21$ chấm.

**Đáp số.** $21$ chấm.
:::

## Kiểm tra mini

:::quiz
::mc NB
Khối lập phương có bao nhiêu mặt?
A. $4$.
B. $6$.
C. $8$.
D. $12$.
::key B
Khối lập phương có $6$ mặt. Phương án C là số đỉnh, phương án D là số cạnh.

::mc NB
Mỗi mặt của khối lập phương là hình gì?
A. Hình tam giác.
B. Hình chữ nhật có hai cạnh khác nhau.
C. Hình vuông.
D. Hình tròn.
::key C
Các mặt của khối lập phương đều là hình vuông bằng nhau. Phương án B là mặt của khối hộp chữ nhật.

::mc TH
Khối hộp chữ nhật có mặt đáy là hình chữ nhật dài $9$ cm, rộng $4$ cm. Mặt nắp đối diện có kích thước là
A. dài $9$ cm, rộng $4$ cm.
B. dài $9$ cm, rộng $9$ cm.
C. dài $4$ cm, rộng $4$ cm.
D. dài $13$ cm, rộng $4$ cm.
::key A
Hai mặt đối diện bằng nhau nên mặt nắp cũng dài $9$ cm, rộng $4$ cm. Phương án D là lỗi cộng hai số.

::mc TH
Xếp các khối nhỏ thành $3$ lớp, mỗi lớp $5$ khối. Có tất cả bao nhiêu khối?
A. $8$.
B. $15$.
C. $53$.
D. $10$.
::key B
$5\times3=15$ (khối). Phương án A là lỗi cộng $5+3$.

::tf NB NB NB NB
Em xét khối lập phương.
a) Có $6$ mặt.
b) Mỗi mặt là hình vuông.
c) Có $6$ đỉnh.
d) Có $12$ cạnh.
::key Đ Đ S Đ
a) Đúng. b) Đúng: các mặt đều là hình vuông. c) Sai: có $8$ đỉnh. d) Đúng: có $12$ cạnh.

::sa NB
Khối lập phương có bao nhiêu đỉnh?
::key 8
Khối lập phương có $8$ đỉnh.

::sa TH
Xếp các khối lập phương nhỏ thành $3$ lớp, mỗi lớp $9$ khối. Có tất cả bao nhiêu khối?
::key 27
$9\times3=27$ (khối).

::sa VD
Bình làm $5$ khung đèn lồng hình lập phương bằng que tre, mỗi cạnh một que. Bình đã có $52$ que. Hỏi Bình cần thêm bao nhiêu que nữa?
::key 8
Khối lập phương có $12$ cạnh nên mỗi khung cần $12$ que. Năm khung cần $12\times5=60$ (que). Bình cần thêm $60-52=8$ (que).
:::
