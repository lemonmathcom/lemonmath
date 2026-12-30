---
title: Một số tăng gấp mười, độ phân tán có đổi?
slug: khoang-bien-thien-va-tu-phan-vi
description: Đổi một rồi hai giá trị lớn nhất trong dãy. Quan sát khoảng biến thiên và khoảng tứ phân vị thay đổi ra sao.
grade: 10
lesson: dispersion
order: 4
minutes: 12
check: quartiles
---

Tám bạn ghi lại thời gian chờ xe buýt, tính bằng phút. Dãy đã sắp xếp là $1,\,2,\,3,\,4,\,5,\,6,\,7,\,8$. Một bạn đọc lại sổ và sửa số cuối từ $8$ thành $80$. Phần giữa của dãy có giãn ra theo không?

## Thử sửa từng số

Bạn dự đoán điều gì xảy ra sau lần sửa đầu tiên. Chọn từng bộ dữ liệu rồi theo dõi hai cặp số được dùng để tính tứ phân vị. Ở lần sửa thứ hai, giữ nguyên $80$ và đổi $7$ thành $70$.

[[check-lab]]

## Hai cách đo độ phân tán

**Khoảng biến thiên** $R$ là hiệu của giá trị lớn nhất và nhỏ nhất. Lúc đầu $R=8-1=7$ phút. Khi $8$ đổi thành $80$, khoảng biến thiên tăng lên $80-1=79$ phút.

**Khoảng tứ phân vị** đo độ rộng của phần giữa dãy. Với tám số đã sắp xếp, ta chia thành hai nửa có bốn số mỗi nửa. Tứ phân vị thứ nhất $Q_1$ là trung vị của nửa dưới. Tứ phân vị thứ ba $Q_3$ là trung vị của nửa trên.

:::theorem Chọn đúng vị trí
Với $x_1\le x_2\le\ldots\le x_8$, ta có
$$Q_1=\frac{x_2+x_3}{2},\qquad Q_3=\frac{x_6+x_7}{2}.$$
Khoảng tứ phân vị là $\Delta_Q=Q_3-Q_1$.
:::

Trong cả ba bộ dữ liệu, $Q_1=(2+3):2=2{,}5$ phút. Lần sửa đầu chỉ chạm tới vị trí thứ tám. Cặp số $6$ và $7$ vẫn cho $Q_3=6{,}5$ phút. Vì thế $\Delta_Q=6{,}5-2{,}5=4$ phút.

Sau lần sửa thứ hai, nửa trên là $5,\,6,\,70,\,80$. Bây giờ $Q_3=(6+70):2=38$ phút. Khoảng tứ phân vị tăng thành $38-2{,}5=35{,}5$ phút dù khoảng biến thiên vẫn là $79$ phút.

## Điều gì xảy ra khi thứ tự đổi?

:::exercise
Trở về dãy ban đầu. Thay $8$ bằng $6$ rồi tính lại $R$ và $\Delta_Q$.

::hint
Sắp xếp lại tám số trước khi chọn cặp số ở giữa mỗi nửa.

::solution
Dãy mới là $1,\,2,\,3,\,4,\,5,\,6,\,6,\,7$. Giá trị lớn nhất là $7$ nên $R=7-1=6$ phút. Ta có $Q_1=2{,}5$ và $Q_3=(6+6):2=6$. Vậy $\Delta_Q=6-2{,}5=3{,}5$ phút.
:::

:::exercise
Bảy thời gian đầu là $1,\,2,\,3,\,4,\,5,\,6,\,7$. Thời gian cuối là $m$ phút với $m\ge7$. Nếu $R=24$ phút thì $m$ bằng bao nhiêu? Tìm $\Delta_Q$.

::hint
Giá trị $m$ nằm ở vị trí thứ tám. Vị trí này tham gia công thức nào?

::solution
Từ $m-1=24$ ta được $m=25$. Hai cặp ở giữa vẫn là $2$ và $3$ ở nửa dưới cùng $6$ và $7$ ở nửa trên. Vì vậy $\Delta_Q=6{,}5-2{,}5=4$ phút.
:::

**Khi đọc dữ liệu**, bạn hãy hỏi số nào thay đổi và nó đứng ở vị trí nào sau khi sắp xếp. Chỉ nhìn vào độ lớn của con số mới có thể khiến ta đoán sai.
