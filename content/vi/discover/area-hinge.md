---
title: Góc mở từ 30° đến 150°, vì sao diện tích trở lại như cũ?
slug: hai-goc-bu-cung-dien-tich
description: Giữ nguyên hai cạnh và thay đổi góc xen giữa. Tìm hai vị trí cho cùng diện tích rồi xác định lúc diện tích lớn nhất.
grade: 10
lesson: triangle-relations
order: 2
minutes: 12
area: hinge
---

Hai thanh dài $8$ cm và $6$ cm nối với nhau bằng một bản lề tại $A$. Giữ thanh $AB$ dài $8$ cm nằm ngang. Khi bạn mở dần thanh $AC$, đầu $C$ đi theo một cung tròn. Bạn căng một sợi chỉ nối $B$ với $C$. Khi nào tam giác tạo thành có diện tích lớn nhất?

## Qua góc vuông thì sao?

Thử lần lượt $30^\circ$, $90^\circ$ rồi $150^\circ$. Bạn để ý đầu $C$ cao bao nhiêu so với đường thẳng $AB$ ở mỗi lần.

[[area-lab]]

## Đo cả khi chân đường cao nằm ngoài đáy

Gọi $H$ là hình chiếu vuông góc của $C$ trên đường thẳng $AB$. Với góc $A$ nhọn, tam giác vuông $AHC$ cho $CH=6\sin A$.

Khi $A$ tù, chân $H$ nằm ngoài đoạn $AB$ về phía $A$. Góc $CAH$ bằng $180^\circ-A$. Hai góc bù nhau có cùng sin nên chiều cao vẫn bằng $6\sin A$. Nếu $A=90^\circ$ thì $H$ trùng $A$ và $CH=6$ cm.

:::theorem Hai cạnh và một góc
Với hai cạnh $b,c$ và góc xen giữa $A$, diện tích tam giác là $S=\frac12bc\sin A$.
:::

Ở bản lề này, $S=\frac12\cdot8\cdot6\sin A=24\sin A$ cm². Khi góc mở bằng $30^\circ$ hoặc $150^\circ$, chiều cao cùng bằng $3$ cm. Cả hai tam giác đều rộng $12$ cm².

Chiều cao lớn nhất bằng chính độ dài thanh $AC$. Điều này chỉ xảy ra khi hai thanh vuông góc. Diện tích lớn nhất là $24$ cm².

## Tìm ngược góc mở

:::exercise
Vẫn dùng hai thanh trên. Hãy tìm tất cả góc mở từ $0^\circ$ đến $180^\circ$ để diện tích bằng $12\sqrt3$ cm².

::hint
Chia diện tích cho $24$ rồi tìm một góc nhọn và một góc tù có cùng giá trị sin.

::solution
Từ $24\sin A=12\sqrt3$ ta được $\sin A=\frac{\sqrt3}{2}$. Trên nửa đường tròn đơn vị, đường ngang ở độ cao này gặp đường tròn tại hai điểm. Chúng ứng với $60^\circ$ và $120^\circ$.
:::

:::exercise
Một bạn muốn dùng hai thanh dài $5$ cm và $9$ cm để tạo tam giác diện tích $23$ cm². Bạn có cần thử từng góc không?

::hint
Chiều cao ứng với đáy $9$ cm có thể dài hơn thanh $5$ cm không?

::solution
Vì $\sin A\le 1$ nên $S\le\frac12\cdot5\cdot9=22{,}5$ cm². Ngay cả khi mở vuông góc, ta vẫn thiếu $0{,}5$ cm². Không có góc nào thỏa mãn.
:::

**Thử trên bàn.** Đặt hai chiếc bút chung một đầu. Giữ một bút cố định rồi tìm hai vị trí của bút kia sao cho đầu tự do nằm trên cùng một đường song song với bút cố định.
