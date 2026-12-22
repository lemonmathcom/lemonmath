---
title: "Hình chóp tam giác đều và hình chóp tứ giác đều"
slug: hinh-chop-tam-giac-deu-va-hinh-chop-tu-giac-deu-lop-8
grade: 8
chapter: g8-pyramids
description: "Toán lớp 8 • Hình chóp tam giác đều và hình chóp tứ giác đều. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Một chiếc phễu có miệng vuông cạnh $30$ cm, sâu $40$ cm và thu về một đỉnh. Nếu bịt kín đầu phễu, bạn có thể rót vào đó bao nhiêu lít nước?

Chiếc phễu ấy chính là một hình chóp tứ giác đều lộn ngược. Cẩm nang này giúp bạn nhận ra hình chóp đều và tính diện tích xung quanh, thể tích của nó.

## Kiến thức cần nhớ

:::definition Hình chóp tam giác đều
Hình chóp có đáy là tam giác đều và các mặt bên là những tam giác cân bằng nhau gọi là **hình chóp tam giác đều**. Chân đường cao của nó là **tâm của đáy**, tức giao điểm ba đường trung tuyến của tam giác đáy.
:::

:::theorem Diện tích và thể tích của hình chóp đều
Cho hình chóp đều có chu vi đáy $2p$, trung đoạn $d$, diện tích đáy $S_{\text{đáy}}$ và chiều cao $h$. Khi đó
- diện tích xung quanh: $S_{xq}=p\cdot d$;
- diện tích toàn phần: $S_{tp}=S_{xq}+S_{\text{đáy}}$;
- thể tích: $V=\dfrac13S_{\text{đáy}}\cdot h$.
:::

:::definition Hình chóp tứ giác đều
Hình chóp có đáy là hình vuông và các mặt bên là những tam giác cân bằng nhau gọi là **hình chóp tứ giác đều**. Chân đường cao là **tâm của đáy**, tức giao điểm hai đường chéo của hình vuông.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Tính diện tích xung quanh và thể tích

Bạn dùng dạng này khi đề cho đủ kích thước để tính diện tích xung quanh và thể tích.

:::example
Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy bằng $6$ cm và trung đoạn bằng $2$ cm. Tính diện tích xung quanh, chiều cao và thể tích của hình chóp (làm tròn thể tích đến hàng phần mười).

**Lời giải**

Nửa chu vi đáy là $p=\dfrac{3\cdot6}2=9$ cm. Diện tích xung quanh là
$$S_{xq}=p\cdot d=9\cdot2=18\ (\text{cm}^2).$$

Gọi $M$ là trung điểm $BC$ và $O$ là tâm của đáy. Ta có $AM=\sqrt{6^2-3^2}=3\sqrt3$ và $OM=\dfrac13AM=\sqrt3$. Xét tam giác $SOM$ vuông tại $O$, ta có
$$h=SO=\sqrt{SM^2-OM^2}=\sqrt{4-3}=1\ (\text{cm}).$$

Diện tích đáy là $S_{\text{đáy}}=\dfrac12\cdot6\cdot3\sqrt3=9\sqrt3$ cm². Thể tích là
$$V=\frac13\cdot9\sqrt3\cdot1=3\sqrt3\approx5{,}2\ (\text{cm}^3).$$

Vậy $S_{xq}=18$ cm², chiều cao bằng $1$ cm và $V\approx5{,}2$ cm³.
:::

### Dạng 2. Cho cạnh bên

Khi đề cho cạnh bên, bạn thường cần định lí Pythagore để tìm trung đoạn hay chiều cao.

:::example
Cho hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $10$ cm và cạnh bên $13$ cm. Tính diện tích xung quanh và diện tích toàn phần của hình chóp.

**Lời giải**

Gọi $M$ là trung điểm của $BC$. Tam giác $SBC$ cân tại $S$ nên $SM\perp BC$. Xét tam giác $SBM$ vuông tại $M$ có $BM=5$, $SB=13$, ta có
$$d=SM=\sqrt{13^2-5^2}=12\ (\text{cm}).$$

Nửa chu vi đáy là $p=\dfrac{4\cdot10}2=20$ cm, nên $S_{xq}=20\cdot12=240$ cm². Diện tích đáy là $10^2=100$ cm², nên $S_{tp}=240+100=340$ cm².

Vậy $S_{xq}=240$ cm² và $S_{tp}=340$ cm².

**Nhận xét.** Chiều cao cũng tìm được: $h=\sqrt{12^2-5^2}=\sqrt{119}\approx10{,}9$ cm.
:::

### Dạng 3. Đối xứng

Tính đối xứng của hình chóp đều giúp bạn biết những đoạn nào bằng nhau mà không cần đo.

:::example
Một hình chóp tứ giác đều có đáy cạnh $6$ cm và chiều cao $4$ cm. Tính diện tích toàn phần.

Dựng tam giác vuông có hai cạnh góc vuông là chiều cao và nửa cạnh đáy.

**Lời giải**

Trung đoạn bằng $\sqrt{4^2+3^2}=5$ cm. Bốn mặt bên có tổng diện tích $4\cdot6\cdot5/2=60$ cm². Cộng thêm đáy được $60+36=96$ cm².
:::

### Dạng 4. Hình chóp tam giác đều. Hình chóp tứ giác đều

Bạn nên phân biệt rõ hình chóp tam giác đều với hình chóp tứ giác đều trước khi chọn công thức.

:::example
Cho hình chóp tam giác đều có cạnh đáy $8$ cm và trung đoạn $3$ cm. Tính diện tích xung quanh.

**Kiến thức:** $S_{xq}=p\cdot d$ với $p$ là nửa chu vi đáy.

**Các bước gợi ý**
1. Tính nửa chu vi đáy.
2. Nhân với trung đoạn.

**Lời giải**

Gọi $S.ABC$ là hình chóp tam giác đều có cạnh đáy $8$ cm và trung đoạn $d=3$ cm.

Áp dụng công thức diện tích xung quanh của hình chóp đều: $S_{xq}=p\cdot d$, trong đó $p$ là nửa chu vi đáy và $d$ là trung đoạn.

Đáy là tam giác đều cạnh $8$ cm nên nửa chu vi đáy là
$$p=\frac{3\cdot8}{2}=12\ \text{(cm)}.$$

Thay $p=12$ và $d=3$ vào công thức, ta được
$$S_{xq}=12\cdot3=36\ \text{(cm}^2\text{)}.$$

Kiểm tra: mỗi mặt bên là tam giác cân có đáy $8$ cm và đường cao ứng với đáy là trung đoạn $3$ cm nên có diện tích $\dfrac12\cdot8\cdot3=12$ cm²; ba mặt bên có diện tích $3\cdot12=36$ cm².

Vậy diện tích xung quanh của hình chóp là $36$ cm².
:::

## Những lỗi dễ mắc

Đây là những bước dễ bị làm vội nhất trong chương. Bạn đọc chậm phần "Vì sao?" của từng lỗi, vì chính lí do ấy mới giúp mình nhớ lâu.

:::warning
**Dùng chiều cao thay cho trung đoạn.**

**Dễ nhầm.** Với chiếc lều ($a=4$, $h=1{,}5$), tính $S_{xq}=8\cdot1{,}5=12$ m².

**Vì sao?** Công thức dùng đường cao của mặt bên $SM$, không phải đường cao $SO$ của hình chóp.

**Sửa lại.** $d=2{,}5$ nên $S_{xq}=8\cdot2{,}5=20$ m².
:::

:::warning
**Quên hệ số $\dfrac13$ khi tính thể tích.**

**Dễ nhầm.** $V=4^2\cdot1{,}5=24$ m³.

**Vì sao?** Đó là thể tích hình hộp cùng đáy, cùng chiều cao.

**Sửa lại.** $V=\dfrac13\cdot24=8$ m³.
:::

:::warning
**Cho rằng mặt bên là tam giác đều.**

**Dễ nhầm.** Hình chóp tam giác đều có ba mặt bên là ba tam giác đều.

**Vì sao?** Mặt bên chỉ là tam giác cân; ở ví dụ đầu, cạnh bên $\sqrt{13}\approx3{,}6$ cm khác cạnh đáy $6$ cm.

**Sửa lại.** Mặt bên là các tam giác cân bằng nhau.
:::

:::warning
**Nhầm khoảng cách $OM$.**

**Dễ nhầm.** ở hình chóp tam giác đều cạnh đáy $a$, lấy $OM=\dfrac a2$.

**Vì sao?** $\dfrac a2$ là $BM$; $O$ là trọng tâm nên $OM=\dfrac13AM=\dfrac{a\sqrt3}6$.

**Sửa lại.** Chỉ ở hình vuông mới có $OM=\dfrac a2$.
:::

## Tự luyện theo bốn mức

Các bài dưới đây đi dần từ nhận biết đến vận dụng cao. Trước khi mở lời giải, bạn thử tự viết vài dòng nháp xem ý tưởng của mình đi được tới đâu nhé.

**Tự kiểm tra.** Hãy vẽ riêng một mặt bên và một thiết diện qua đỉnh, tâm đáy, trung điểm cạnh đáy. Bạn cần chiều cao nào để tính diện tích, chiều cao nào để tính thể tích?

### Nhận biết

:::exercise Nhận biết
Mỗi khẳng định sau đúng hay sai?

a) Hình chóp tam giác đều có ba mặt bên là ba tam giác đều.

b) Chân đường cao của hình chóp tam giác đều là trọng tâm của tam giác đáy.

c) Các cạnh bên của hình chóp tứ giác đều bằng nhau.

d) Tứ diện đều là một hình chóp tam giác đều.

::hint
**Kiến thức:** định nghĩa hình chóp đều và tứ diện đều.

**Các bước gợi ý**
1. Nhớ các mặt bên của hình chóp đều là tam giác gì.
2. Với d), kiểm tra đáy và chân đường cao của tứ diện đều.

::solution
Nhắc lại: hình chóp tam giác đều có đáy là tam giác đều, các cạnh bên bằng nhau và chân đường cao là tâm của tam giác đáy; hình chóp tứ giác đều có đáy là hình vuông, các cạnh bên bằng nhau và chân đường cao là tâm của hình vuông đáy.

a) **Sai.** Mặt bên của hình chóp tam giác đều là tam giác cân tại đỉnh (có hai cạnh bên bằng nhau), còn cạnh đáy có thể khác cạnh bên. Chẳng hạn, hình chóp tam giác đều $S.ABC$ có $AB=BC=CA=6$ và chiều cao $SO=1$ thì $SA=SB=SC=\sqrt{13}$; mặt bên $SAB$ có ba cạnh $\sqrt{13}$, $\sqrt{13}$, $6$ không bằng nhau nên không phải là tam giác đều.

b) **Đúng.** Gọi $S.ABC$ là hình chóp tam giác đều và $SO$ là đường cao. Các tam giác vuông $SOA$, $SOB$, $SOC$ có chung cạnh $SO$ và $SA=SB=SC$ nên $OA=OB=OC$, tức là $O$ là tâm đường tròn ngoại tiếp tam giác đáy. Vì tam giác đáy là tam giác đều nên tâm đường tròn ngoại tiếp cũng chính là trọng tâm. Do đó chân đường cao là trọng tâm của tam giác đáy.

c) **Đúng.** Gọi $S.ABCD$ là hình chóp tứ giác đều. Theo định nghĩa, các mặt bên là những tam giác cân bằng nhau có chung đỉnh $S$, nên $SA=SB=SC=SD$. Cũng có thể thấy điều này như sau: $O$ là tâm hình vuông đáy nên $OA=OB=OC=OD$; các tam giác vuông $SOA$, $SOB$, $SOC$, $SOD$ có chung cạnh $SO$ nên bốn cạnh bên bằng nhau.

d) **Đúng.** Gọi $ABCD$ là tứ diện đều (sáu cạnh bằng nhau), xét $D$ là đỉnh và $ABC$ là đáy. Đáy $ABC$ có ba cạnh bằng nhau nên là tam giác đều, và các cạnh bên $DA=DB=DC$ (cùng bằng cạnh của tứ diện). Theo lập luận ở ý b), chân đường cao hạ từ $D$ cách đều $A$, $B$, $C$ nên là tâm của tam giác đáy. Do đó tứ diện đều là một hình chóp tam giác đều.

Vậy các mệnh đề b), c), d) đúng; mệnh đề a) sai.

**Đáp số.** a) Sai; b) Đúng; c) Đúng; d) Đúng.
:::

:::exercise Nhận biết
Cho hình chóp tứ giác đều có cạnh đáy $8$ cm và trung đoạn $5$ cm. Tính diện tích xung quanh, diện tích toàn phần, chiều cao và thể tích.

::hint
**Kiến thức:** $S_{xq}=p\cdot d$; $d^2=h^2+\left(\dfrac a2\right)^2$; $V=\dfrac13a^2h$.

**Các bước gợi ý**
1. Tính $S_{xq}$ và $S_{tp}$.
2. Tìm $h$ từ tam giác vuông $SOM$ với $OM=4$, rồi tính $V$.

::solution
Gọi $S.ABCD$ là hình chóp tứ giác đều có cạnh đáy $8$ cm và trung đoạn $5$ cm; $O$ là tâm của hình vuông đáy, $M$ là trung điểm của một cạnh đáy, khi đó $SM=5$ cm và $SO=h$ là chiều cao.

Diện tích xung quanh. Nửa chu vi đáy là $p=\dfrac{4\cdot8}{2}=16$ cm. Áp dụng công thức $S_{xq}=p\cdot d$, ta có
$$S_{xq}=16\cdot5=80\ \text{(cm}^2\text{)}.$$

Diện tích toàn phần. Diện tích đáy là $8^2=64$ cm². Do đó
$$S_{tp}=S_{xq}+8^2=80+64=144\ \text{(cm}^2\text{)}.$$

Chiều cao. Vì $SO\perp(ABCD)$ nên tam giác $SOM$ vuông tại $O$. Vì $O$ là tâm hình vuông và $M$ là trung điểm của một cạnh nên $OM=\dfrac82=4$ cm. Theo định lí Pythagore,
$$h=SO=\sqrt{SM^2-OM^2}=\sqrt{5^2-4^2}=\sqrt{9}=3\ \text{(cm)}.$$

Thể tích. Thể tích hình chóp bằng $\dfrac13$ tích của diện tích đáy và chiều cao, nên
$$V=\frac13\cdot64\cdot3=64\ \text{(cm}^3\text{)}.$$

Vậy $S_{xq}=80$ cm²; $S_{tp}=144$ cm²; chiều cao $h=3$ cm; thể tích $V=64$ cm³.
:::

### Thông hiểu

:::exercise Thông hiểu
Một hình chóp tứ giác đều có thể tích $96$ cm³ và cạnh đáy $6$ cm. Tính chiều cao.
::hint
Dùng diện tích đáy để suy ra chiều cao từ thể tích.
::solution
Diện tích đáy bằng $6^2=36$ cm². Từ $96=36h/3$ suy ra $h=8$ cm. Thay lại được $36\cdot8/3=96$ cm³.
:::

:::exercise Thông hiểu
Cho hình chóp tam giác đều $S.ABC$ có cạnh đáy $6$ cm và chiều cao $1$ cm. Tính độ dài cạnh bên $SA$ (làm tròn đến hàng phần mười).

::hint
**Kiến thức:** $SA^2=h^2+OA^2$ với $OA=\dfrac{a\sqrt3}3$.

**Các bước gợi ý**
1. Tính $OA$.
2. Xét tam giác $SOA$ vuông tại $O$.

::solution
Gọi $O$ là tâm của tam giác đều $ABC$. Vì $S.ABC$ là hình chóp tam giác đều nên $SO\perp(ABC)$ và $SO=1$ cm.

Đường cao của tam giác đều cạnh $6$ cm là $\dfrac{6\sqrt3}{2}=3\sqrt3$ cm. Tâm $O$ cũng là trọng tâm nên $OA$ bằng $\dfrac23$ đường cao, tức là
$$OA=\frac23\cdot3\sqrt3=\frac{6\sqrt3}{3}=2\sqrt3\ \text{(cm)}.$$

Xét tam giác $SOA$ vuông tại $O$. Theo định lí Pythagore,
$$SA^2=SO^2+OA^2=1^2+\left(2\sqrt3\right)^2=1+12=13.$$

Suy ra $SA=\sqrt{13}\approx3{,}6$ (cm), làm tròn đến hàng phần mười.

Vậy cạnh bên $SA\approx3{,}6$ cm.
:::

:::exercise Thông hiểu
Nhớ lại định lí Pythagore. Cho hình chóp tứ giác đều có cạnh đáy $10$ cm và chiều cao $12$ cm. Tính trung đoạn, diện tích xung quanh và thể tích.

::hint
**Kiến thức:** $d^2=h^2+OM^2$ với $OM=\dfrac a2$.

**Các bước gợi ý**
1. Tính $d$ bằng tam giác vuông $SOM$.
2. Dùng các công thức của $S_{xq}$ và $V$.

::solution
Gọi $S.ABCD$ là hình chóp tứ giác đều có cạnh đáy $10$ cm và chiều cao $SO=12$ cm; $O$ là tâm của đáy, $M$ là trung điểm của một cạnh đáy.

Trung đoạn. Vì $O$ là tâm hình vuông và $M$ là trung điểm của một cạnh nên $OM=\dfrac{10}{2}=5$ cm. Tam giác $SOM$ vuông tại $O$, theo định lí Pythagore,
$$d=SM=\sqrt{SO^2+OM^2}=\sqrt{12^2+5^2}=\sqrt{169}=13\ \text{(cm)}.$$

Diện tích xung quanh. Nửa chu vi đáy là $p=\dfrac{4\cdot10}{2}=20$ cm, nên
$$S_{xq}=p\cdot d=20\cdot13=260\ \text{(cm}^2\text{)}.$$

Thể tích. Diện tích đáy là $10^2=100$ cm², nên
$$V=\frac13\cdot10^2\cdot12=400\ \text{(cm}^3\text{)}.$$

Vậy trung đoạn $d=13$ cm, diện tích xung quanh $S_{xq}=260$ cm² và thể tích $V=400$ cm³.
:::

### Vận dụng

:::exercise Vận dụng
Một khối thuỷ tinh có dạng hình chóp tam giác đều với cạnh đáy $12$ cm và chiều cao $5{,}5$ cm. Người ta dán giấy màu lên ba mặt bên. Tính diện tích giấy cần dùng và thể tích khối thuỷ tinh (làm tròn thể tích đến hàng phần mười).

::hint
**Kiến thức:** tìm trung đoạn từ $d^2=h^2+OM^2$ với $OM=\dfrac{a\sqrt3}6$.

**Các bước gợi ý**
1. Tính $OM$ rồi $d$.
2. Tính $S_{xq}$ và $V$.

::solution
Gọi $S.ABC$ là khối thuỷ tinh, $O$ là tâm của tam giác đều đáy $ABC$ cạnh $12$ cm, $M$ là trung điểm của $BC$; chiều cao $SO=5{,}5$ cm. Giấy màu dán lên ba mặt bên nên diện tích giấy cần dùng bằng diện tích xung quanh $S_{xq}$.

Đường cao $AM$ của tam giác đều cạnh $12$ cm là $\dfrac{12\sqrt3}{2}=6\sqrt3$ cm. Vì $O$ là trọng tâm nên
$$OM=\frac13AM=2\sqrt3\ \text{(cm)}.$$

Tam giác $SOM$ vuông tại $O$, theo định lí Pythagore, trung đoạn là
$$d=SM=\sqrt{SO^2+OM^2}=\sqrt{5{,}5^2+12}=\sqrt{42{,}25}=6{,}5\ \text{(cm)}.$$

Nửa chu vi đáy là $p=\dfrac{3\cdot12}{2}=18$ cm, nên diện tích giấy cần dùng là
$$S_{xq}=p\cdot d=18\cdot6{,}5=117\ \text{(cm}^2\text{)}.$$

Diện tích đáy là $\dfrac12\cdot12\cdot6\sqrt3=36\sqrt3$ cm². Thể tích khối thuỷ tinh là
$$V=\frac13\cdot36\sqrt3\cdot5{,}5=66\sqrt3\approx114{,}3\ \text{(cm}^3\text{)}.$$

Vậy diện tích giấy cần dùng là $117$ cm² và thể tích khối thuỷ tinh xấp xỉ $114{,}3$ cm³.

**Đáp số.** $117$ cm²; $\approx114{,}3$ cm³.
:::

:::exercise Vận dụng
Mái của một ngôi đình có dạng hình chóp tứ giác đều với cạnh đáy $6$ m và chiều cao $4$ m. Giả sử mỗi mét vuông mái lợp ngói hết $180\,000$ đồng. Tính chi phí lợp ngói cho bốn mặt của mái.

::hint
**Kiến thức:** diện tích mái là diện tích xung quanh; tìm trung đoạn trước.

**Các bước gợi ý**
1. Tính $d$ từ tam giác $SOM$ với $OM=3$.
2. Tính $S_{xq}$ rồi nhân với giá tiền.

::solution
Gọi $S.ABCD$ là hình chóp tứ giác đều biểu diễn mái đình, $O$ là tâm của hình vuông đáy, $M$ là trung điểm của một cạnh đáy. Khi đó $SO=4$ m, $OM=\dfrac62=3$ m và $SM=d$ là trung đoạn. Chi phí lợp ngói cho bốn mặt của mái tính theo diện tích xung quanh $S_{xq}$ (m²).

Tam giác $SOM$ vuông tại $O$, theo định lí Pythagore,
$$d=\sqrt{SO^2+OM^2}=\sqrt{4^2+3^2}=\sqrt{25}=5\ \text{(m)}.$$

Nửa chu vi đáy là $p=\dfrac{4\cdot6}{2}=12$ m, nên diện tích bốn mặt của mái là
$$S_{xq}=p\cdot d=12\cdot5=60\ \text{(m}^2\text{)}.$$

Gọi $T$ (đồng) là chi phí lợp ngói. Mỗi mét vuông lợp ngói hết $180\,000$ đồng nên
$$T=60\cdot180\,000=10\,800\,000\ \text{(đồng)}.$$

Vậy chi phí lợp ngói cho bốn mặt của mái là $10\,800\,000$ đồng.
:::

:::exercise Vận dụng
Một cái phễu có dạng hình chóp tứ giác đều đặt đỉnh xuống dưới, miệng phễu là hình vuông cạnh $30$ cm và chiều sâu của phễu là $40$ cm. Phễu chứa được tối đa bao nhiêu lít nước? ($1$ lít $=1000$ cm³.)

::hint
**Kiến thức:** $V=\dfrac13S_{\text{đáy}}\cdot h$; đổi cm³ ra lít.

**Các bước gợi ý**
1. Tính diện tích miệng phễu.
2. Tính $V$ rồi đổi đơn vị.

::solution

Hãy hình dung lật ngược chiếc phễu. Miệng vuông trở thành mặt đáy, còn chiều sâu chính là chiều cao của hình chóp.

Phễu có dạng hình chóp tứ giác đều đặt đỉnh xuống dưới, miệng phễu là hình vuông đáy cạnh $30$ cm. Chiều sâu của phễu chính là chiều cao của hình chóp, bằng $40$ cm. Lượng nước tối đa phễu chứa được bằng thể tích $V$ (cm³) của hình chóp.

Diện tích miệng phễu (diện tích đáy) là $30^2=900$ cm².

Áp dụng công thức thể tích hình chóp:
$$V=\frac13\cdot900\cdot40=12\,000\ \text{(cm}^3\text{)}.$$

Đổi đơn vị: $1$ lít $=1000$ cm³ nên $12\,000$ cm³ $=12\,000:1000=12$ lít.

Vậy phễu chứa được tối đa $12$ lít nước.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Cho tứ diện đều $ABCD$ có cạnh bằng $6$. Tính chiều cao hạ từ đỉnh $D$ xuống mặt phẳng $(ABC)$ và thể tích của tứ diện (làm tròn đến hàng phần mười).

::hint
**Kiến thức:** tứ diện đều là hình chóp tam giác đều có cạnh bên bằng cạnh đáy; $DO^2=DA^2-OA^2$ với $OA=\dfrac{a\sqrt3}3$.

**Các bước gợi ý**
1. Tính $OA$ cho đáy $ABC$ có cạnh $6$.
2. Tính $h=DO$ rồi $V$.

::solution
Vì $ABCD$ là tứ diện đều cạnh $6$ nên $ABC$ là tam giác đều cạnh $6$ và $DA=DB=DC=6$; do đó $D.ABC$ là hình chóp tam giác đều. Gọi $O$ là tâm của tam giác đều $ABC$, khi đó $DO\perp(ABC)$ và $h=DO$ là chiều cao cần tìm.

Ta có $OA=\dfrac{6\sqrt3}{3}=2\sqrt3$ (bằng $\dfrac23$ đường cao $3\sqrt3$ của tam giác đều $ABC$).

Xét tam giác $DOA$ vuông tại $O$. Theo định lí Pythagore,
$$h=DO=\sqrt{DA^2-OA^2}=\sqrt{6^2-12}=\sqrt{24}=2\sqrt6\approx4{,}9.$$

Diện tích đáy là $\dfrac{\sqrt3}{4}\cdot6^2=9\sqrt3$. Thể tích của tứ diện là
$$V=\frac13\cdot9\sqrt3\cdot2\sqrt6=6\sqrt{18}=18\sqrt2\approx25{,}5.$$

Vậy chiều cao hạ từ $D$ là $h=2\sqrt6\approx4{,}9$ và thể tích tứ diện là $V=18\sqrt2\approx25{,}5$.
:::

:::exercise Vận dụng cao
Hình chóp tứ giác đều có cạnh đáy 12 cm, diện tích xung quanh 240 cm². Tính thể tích.
::hint
Tìm trung đoạn từ diện tích xung quanh rồi dùng Pythagore.
::solution
Gọi $d$ là trung đoạn. Mỗi mặt bên là tam giác có diện tích $12d/2$. Hình chiếu của trung đoạn xuống đáy dài bằng nửa cạnh đáy.

Trung đoạn $d=240/(4\cdot12/2)=10$. Chiều cao $h=\sqrt{10^2-6^2}=8$. Vậy $V=12^2\cdot8/3=384$ cm³. Kiểm tra: $4\cdot12\cdot10/2=240$ và $6^2+8^2=100$.
:::

## Học tiếp

Các ví dụ và bài luyện được biên tập từ bài học dưới đây. Bạn có thể mở lại bài để xem từng bước.

- [Hình chóp tam giác đều. Hình chóp tứ giác đều](lesson:regular-triangular-pyramids)

Mở bài học trên và làm bài kiểm tra cuối bài. Chọn mức luyện tập bên dưới để ôn thêm.
