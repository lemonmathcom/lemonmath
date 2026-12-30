---
title: Một nhát cắt giúp tính nhanh 103² − 97²
slug: hieu-hai-binh-phuong-bang-hinh
description: Xoay một mảnh bìa hình chữ nhật để nhìn ra hai thừa số của hiệu hai bình phương.
grade: 8
lesson: factorising-polynomials
order: 2
minutes: 12
area: tiles
---

Nếu tính $103^2-97^2$ bằng cách bình phương từng số, bạn phải làm việc với hai số khá lớn. Thử nghĩ đến một tấm bìa bị khoét mất một góc. Có cách nào đọc ngay diện tích còn lại từ hai cạnh của một hình chữ nhật không?

## Từ chữ L thành hình chữ nhật

Tấm bìa hình vuông có cạnh $10$ cm. Cắt bỏ một hình vuông cạnh $b$ cm ở góc trên bên phải. Khi $b=4$, bạn đoán hình chữ nhật ghép lại có hai cạnh dài bao nhiêu?

[[area-lab]]

Trên phần bìa hình chữ L, cắt ngang từ góc lõm sang trái. Dải dưới dài $10$ cm và rộng $10-b$ cm. Mảnh phía trên rộng $10-b$ cm và cao $b$ cm.

Xoay mảnh trên một góc vuông rồi ghép vào đầu bên phải của dải dưới. Cả hai mảnh giờ cùng chiều cao $10-b$ cm. Chiều dài mới là $10+b$ cm. Với $b=4$, diện tích còn lại là $6\cdot14=84$ cm².

## Nhìn ra hai thừa số

Thay $10$ bằng $a$ với $a>b>0$. Trước khi ghép, ta lấy diện tích hình vuông lớn trừ diện tích hình vuông nhỏ. Sau khi ghép, ta nhân hai cạnh của hình chữ nhật.

:::theorem Hiệu hai bình phương
$$a^2-b^2=(a-b)(a+b).$$
:::

Hình vẽ dùng độ dài dương. Để kiểm tra với mọi số thực, bạn nhân phân phối. Hai hạng tử $ab$ và $-ab$ triệt tiêu nhau.

Trở lại phép tính ban đầu, hiệu hai số là $6$ và tổng là $200$. Vậy $103^2-97^2=6\cdot200=1\,200$.

## Đổi chiều suy nghĩ

:::exercise
Không nhân dài, hãy tính $48\cdot52$.

::hint
Hai số này cùng cách $50$ bao nhiêu đơn vị?

::solution
Ta có $48=50-2$ và $52=50+2$. Do đó $48\cdot52=50^2-2^2=2\,500-4=2\,496$.
:::

:::exercise
Bạn Bình viết $9x^2-25=(3x-5)^2$. Hãy dùng một giá trị của $x$ để kiểm tra rồi phân tích đúng thành nhân tử.

::hint
Thử $x=0$. Sau đó viết mỗi hạng tử dưới dạng bình phương.

::solution
Với $x=0$, vế trái bằng $-25$ còn vế phải bằng $25$. Hai biểu thức không đồng nhất. Vì $9x^2=(3x)^2$ và $25=5^2$ nên $9x^2-25=(3x-5)(3x+5)$.
:::

**Thử cùng bạn học.** Một người chọn hai số cùng cách $100$ một khoảng. Người kia tính tích bằng cách nhẩm xem phải bớt bao nhiêu khỏi $10\,000$.
