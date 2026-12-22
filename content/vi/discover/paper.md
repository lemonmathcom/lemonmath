---
title: Tờ giấy gấp 42 lần và những tổng vô hạn
slug: to-giay-gap-42-lan
description: Gấp đôi một tờ giấy 42 lần, độ dày vượt quá khoảng cách tới Mặt Trăng. Rồi theo chiều ngược lại, cộng vô hạn những phần nhỏ dần có khi chỉ ra một số hữu hạn.
grade: 11
lesson: geometric-progressions
order: 1
minutes: 15
---

Một tờ giấy chỉ dày khoảng $0{,}1$ mm. Gấp đôi một lần, nó dày $0{,}2$ mm, chẳng đáng kể gì. Thế nhưng chỉ sau vài chục lần gấp, con số ấy lớn đến mức khó tin. Câu chuyện của tờ giấy dẫn bạn đi qua cả cấp số nhân lẫn những tổng vô hạn.

## Câu hỏi lớn

:::guess
Giả sử về lí thuyết bạn gấp đôi tờ giấy dày $0{,}1$ mm được $42$ lần. Độ dày lúc đó gần với cái gì nhất: chiều cao một toà nhà, chiều cao núi Phan Xi Păng, hay khoảng cách tới Mặt Trăng?
::reveal
Khoảng cách tới Mặt Trăng. Độ dày là $0{,}1\cdot2^{42}$ mm, khoảng $439\,805$ km, vượt cả khoảng cách trung bình từ Trái Đất tới Mặt Trăng (khoảng $384\,400$ km).
:::

## Cùng thử

Sau $n$ lần gấp, độ dày là $u_n=0{,}1\cdot2^n$ (mm). Đây là một cấp số nhân với công bội $q=2$.

:::warmup
? Sau $10$ lần gấp, tờ giấy dày bao nhiêu?
= $0{,}1\cdot2^{10}=102{,}4$ mm, khoảng một gang tay.
? Sau $41$ lần gấp thì sao?
= $0{,}1\cdot2^{41}$ mm, khoảng $219\,902$ km, chưa tới Mặt Trăng.
? Vậy cần ít nhất bao nhiêu lần gấp để vượt khoảng cách tới Mặt Trăng?
= $42$ lần, vì lần gấp thứ $42$ nhân đôi $219\,902$ km thành khoảng $439\,805$ km.
:::

Trên thực tế, kỉ lục gấp đôi một tờ giấy chỉ là $12$ lần, do Britney Gallivan lập năm 2001 với một cuộn giấy rất dài và mỏng ([Guinness World Records](https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth)). Mỗi lần gấp, lượng giấy uốn cong ở mép tăng rất nhanh, nên lần gấp sau khó hơn lần trước rất nhiều.

## Đi theo chiều ngược lại

Thay vì gấp, bạn cắt đôi tờ giấy, giữ một nửa, rồi lại cắt đôi phần còn lại. Các phần bạn giữ được lần lượt là $\dfrac12, \dfrac14, \dfrac18, \ldots$ tờ giấy. Cộng mãi các phần ấy, bạn không bao giờ vượt quá một tờ giấy:
$$\frac12+\frac14+\frac18+\ldots=1.$$

## Điều bạn vừa tìm ra

:::theorem Tổng của cấp số nhân lùi vô hạn
Nếu $|q|<1$ thì
$$u_1+u_1q+u_1q^2+\ldots=\frac{u_1}{1-q}.$$
Với $u_1=\dfrac12$ và $q=\dfrac12$, tổng bằng $1$.
:::

## Vì sao lại đúng, và một điều bất ngờ

Tổng của $n$ số hạng đầu là $S_n=\dfrac{u_1(1-q^n)}{1-q}$. Khi $|q|<1$, $q^n$ tiến về $0$, nên $S_n$ tiến về $\dfrac{u_1}{1-q}$.

Nhưng đừng vội kết luận rằng cộng vô hạn số dương nhỏ dần thì luôn ra một số hữu hạn. Tổng $1+\dfrac12+\dfrac13+\dfrac14+\ldots$ lớn mãi không dừng. Bạn có thể thấy điều đó bằng cách gom nhóm:
$$\frac13+\frac14>\frac12,\qquad \frac15+\frac16+\frac17+\frac18>\frac12,\ \ldots$$
Mỗi nhóm lớn hơn $\dfrac12$, mà có vô số nhóm. Các số hạng nhỏ dần chưa đủ, chúng phải nhỏ đi đủ nhanh.

## Thử thách thêm

:::exercise
Viết $0{,}999\ldots$ (chữ số $9$ lặp mãi) thành tổng của một cấp số nhân lùi vô hạn, rồi tính tổng đó.

::hint
**Gợi ý:** $0{,}999\ldots=\dfrac{9}{10}+\dfrac{9}{100}+\dfrac{9}{1\,000}+\ldots$

::solution
Đây là cấp số nhân lùi vô hạn với $u_1=\dfrac{9}{10}$, $q=\dfrac{1}{10}$.

Tổng bằng $\dfrac{9/10}{1-1/10}=\dfrac{9/10}{9/10}=1$. Vậy $0{,}999\ldots=1$.
:::

:::exercise
Một quả bóng rơi từ độ cao $10$ m. Mỗi lần chạm đất, nó nảy lên bằng một nửa độ cao vừa rơi. Tính tổng quãng đường bóng đi được cho tới khi dừng hẳn.

::hint
**Gợi ý:** ngoài lần rơi đầu tiên $10$ m, mỗi lần nảy bóng đi lên rồi rơi xuống cùng một độ cao.

::solution
Các độ cao nảy lên là $5, \dfrac52, \dfrac54, \ldots$ (m), tổng bằng $\dfrac{5}{1-1/2}=10$ (m).

Mỗi độ cao được đi hai lần (lên và xuống), nên quãng đường là $10+2\cdot10=30$ (m).
:::

## Nhìn lại

Bạn viết vào vở một câu về điều làm bạn bất ngờ nhất hôm nay: sức lớn của cấp số nhân khi $q=2$, hay việc một tổng vô hạn lại có thể bằng $1$.

**Dùng trên lớp:** cho mỗi nhóm một tờ giấy, thử gấp đôi nhiều lần nhất có thể, ghi lại số lần và độ dày đo được, rồi so với công thức.

**Cùng con 10 phút:** cùng con cắt đôi một tờ giấy nhiều lần, xếp các mảnh cạnh nhau, và hỏi con các mảnh có ghép lại vượt quá tờ ban đầu không.

Bài học liên quan: [Cấp số nhân](lesson:geometric-progressions).
