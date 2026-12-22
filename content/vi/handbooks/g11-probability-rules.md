---
title: "Quy tắc tính xác suất"
slug: quy-tac-tinh-xac-suat-lop-11
grade: 11
chapter: probability-rules
description: "Toán lớp 11 • Quy tắc tính xác suất. Học qua 4 ví dụ và tự thử sức với 10 bài tập có gợi ý và lời giải từng bước."
---

## Mở đầu

Hai chuyến giao hàng độc lập có xác suất đến đúng giờ lần lượt là $92\%$ và $85\%$. Khả năng có đúng một chuyến đến muộn là bao nhiêu?

Để tính đúng, bạn cần biết khi nào cộng xác suất và khi nào nhân chúng. Cẩm nang này đi qua biến cố hợp, biến cố giao, biến cố độc lập cùng các công thức cộng và nhân xác suất.

## Kiến thức cần nhớ

:::definition Biến cố hợp, biến cố giao, biến cố đối
Cho hai biến cố $A$ và $B$ của cùng một phép thử.
- **Biến cố hợp** $A\cup B$ xảy ra khi **ít nhất một** trong hai biến cố $A$, $B$ xảy ra.
- **Biến cố giao** $A\cap B$ (còn viết $AB$) xảy ra khi **cả hai** biến cố $A$ và $B$ cùng xảy ra.
- **Biến cố đối** của $A$, kí hiệu $\overline A$, xảy ra khi $A$ không xảy ra.
:::

:::definition Hai biến cố xung khắc
Hai biến cố $A$ và $B$ gọi là **xung khắc** nếu chúng không thể cùng xảy ra, tức $A\cap B=\varnothing$. Khi đó $P(AB)=0$.
:::

:::definition Hai biến cố độc lập
Hai biến cố $A$ và $B$ gọi là **độc lập** nếu việc xảy ra hay không xảy ra của biến cố này không làm thay đổi xác suất của biến cố kia. Khi đó
$$P(AB)=P(A)\,P(B).$$
Ngược lại, nếu $P(AB)=P(A)\,P(B)$ thì $A$ và $B$ độc lập.
:::

:::theorem Công thức cộng xác suất
Với hai biến cố $A$ và $B$ bất kì của cùng một phép thử,
$$P(A\cup B)=P(A)+P(B)-P(AB).$$
:::

:::theorem Hai biến cố xung khắc và biến cố đối
- Nếu $A$ và $B$ xung khắc thì $P(A\cup B)=P(A)+P(B)$.
- Với mọi biến cố $A$, $P(\overline A)=1-P(A)$.
- Nếu $A$ và $B$ độc lập thì $P(A\cup B)=P(A)+P(B)-P(A)\,P(B)$.
:::

:::definition Hai biến cố độc lập
Hai biến cố $A$ và $B$ gọi là **độc lập** nếu việc xảy ra hay không xảy ra của biến cố này không làm thay đổi khả năng xảy ra của biến cố kia.
:::

:::theorem Công thức nhân cho hai biến cố độc lập
Hai biến cố $A$ và $B$ độc lập khi và chỉ khi

$$P(A\cap B)=P(A)P(B).$$

Vì thế, nếu đã biết $A$ và $B$ độc lập, xác suất để **cả hai** cùng xảy ra bằng tích hai xác suất. Ngược lại, khi biết ba xác suất, đẳng thức trên là tiêu chí kiểm tra tính độc lập.
:::

## Bốn dạng toán và ví dụ

### Dạng 1. Biến cố hợp, biến cố giao, biến cố độc lập

Bạn dùng dạng này khi cần phân biệt biến cố hợp, biến cố giao và nhận ra hai biến cố độc lập.

:::example
Xét tính đúng sai của các mệnh đề sau.

a) Biến cố $A\cup B$ xảy ra khi ít nhất một trong hai biến cố $A$, $B$ xảy ra.

b) Nếu $A\cap B=\varnothing$ thì $A$ và $B$ luôn độc lập.

c) Nếu $P(AB)=P(A)\,P(B)$ thì $A$ và $B$ độc lập.

d) Biến cố $A\cup B$ chỉ xảy ra khi cả $A$ và $B$ cùng xảy ra.

**Kiến thức:** các định nghĩa.

**Các bước gợi ý**
1. So từng mệnh đề với định nghĩa.
2. Phân biệt xung khắc và độc lập.

**Lời giải**

a) **Đúng.** Theo định nghĩa, biến cố hợp $A\cup B$ xảy ra khi và chỉ khi ít nhất một trong hai biến cố $A$, $B$ xảy ra.

b) **Sai.** Nếu $A\cap B=\varnothing$ (hai biến cố xung khắc) thì $P(AB)=0$. Hai biến cố độc lập khi $P(AB)=P(A)P(B)$; nếu $P(A)>0$ và $P(B)>0$ thì $P(A)P(B)>0$, khác $P(AB)=0$. Chẳng hạn, gieo một con xúc xắc cân đối với $A=\{1\}$, $B=\{2\}$: $A\cap B=\varnothing$ nhưng $P(AB)=0\ne\dfrac1{36}=P(A)P(B)$.

c) **Đúng.** Theo định nghĩa, hai biến cố $A$ và $B$ độc lập khi $P(AB)=P(A)\,P(B)$.

d) **Sai.** Biến cố $A\cup B$ xảy ra khi ít nhất một trong hai biến cố xảy ra, không nhất thiết cả hai cùng xảy ra. Biến cố "cả $A$ và $B$ cùng xảy ra" là biến cố giao $A\cap B$.

Vậy các mệnh đề a), c) đúng; các mệnh đề b), d) sai.

**Đáp số.** a) Đúng; b) Sai; c) Đúng; d) Sai.
:::

### Dạng 2. Công thức cộng xác suất

Công thức cộng xác suất cần trừ đi phần chung, nếu không phần ấy sẽ bị đếm hai lần.

:::example
Tung một đồng xu cân đối ba lần. Tính xác suất có ít nhất một lần ra mặt ngửa.

**Kiến thức:** dùng biến cố đối "cả ba lần đều sấp".

**Các bước gợi ý**
1. Tính xác suất ba lần đều sấp.
2. Lấy $1$ trừ đi.

**Lời giải**

Gọi $A$ là biến cố "Có ít nhất một lần ra mặt ngửa". Biến cố đối $\overline A$ là "Cả ba lần đều ra mặt sấp".

Đồng xu cân đối nên mỗi lần tung, xác suất ra mặt sấp là $\dfrac12$; các lần tung độc lập với nhau. Do đó
$$P(\overline A)=\frac12\cdot\frac12\cdot\frac12=\left(\frac12\right)^3=\frac18.$$

Suy ra $P(A)=1-P(\overline A)=1-\dfrac18=\dfrac78$.

Vậy xác suất để có ít nhất một lần ra mặt ngửa là $\dfrac78$.
:::

### Dạng 3. Công thức nhân xác suất cho hai biến cố độc lập

Công thức nhân chỉ dùng được khi hai biến cố thật sự độc lập, nên hãy kiểm tra điều ấy trước.

:::example
Một cầu thủ thực hiện hai cú sút độc lập. Xác suất ghi bàn ở cú thứ nhất là $0{,}75$, ở cú thứ hai là $0{,}6$. Tính xác suất cầu thủ ghi đúng một bàn.

**Kiến thức:** “đúng một” gồm hai trường hợp xung khắc: ghi bàn rồi không ghi, hoặc không ghi rồi ghi bàn.

**Các bước gợi ý**
1. Tính xác suất từng trường hợp bằng công thức nhân.
2. Cộng hai kết quả.

**Lời giải**

Gọi $A$ là biến cố "cú sút thứ nhất ghi bàn" và $B$ là biến cố "cú sút thứ hai ghi bàn". Hai cú sút độc lập, với $P(A)=0{,}75$ và $P(B)=0{,}6$. Suy ra $P(\overline A)=0{,}25$ và $P(\overline B)=0{,}4$.

Cầu thủ ghi đúng một bàn trong hai trường hợp xung khắc nhau:

- ghi bàn ở cú thứ nhất, không ghi bàn ở cú thứ hai: $P\left(A\cap\overline B\right)=0{,}75\cdot0{,}4=0{,}3$;
- không ghi bàn ở cú thứ nhất, ghi bàn ở cú thứ hai: $P\left(\overline A\cap B\right)=0{,}25\cdot0{,}6=0{,}15$.

Áp dụng công thức cộng cho hai biến cố xung khắc:
$$P(\text{đúng một bàn})=0{,}3+0{,}15=0{,}45.$$

Vậy xác suất cầu thủ ghi đúng một bàn là $0{,}45$.
:::

### Dạng 4. Rút một lá bài

Bộ bài là ví dụ quen thuộc để luyện nhận ra những biến cố chồng lên nhau.

:::example
Rút ngẫu nhiên một lá từ bộ bài tây $52$ lá. Gọi $A$: "rút được lá cơ" và $B$: "rút được lá K". Tính $P(A\cup B)$ và $P(A\cap B)$.

**Lời giải**

Có $13$ lá cơ và $4$ lá K. Giao $A\cap B$ chỉ gồm lá K cơ, tức $1$ kết quả. Hợp $A\cup B$ gồm $13$ lá cơ và $3$ lá K còn lại (không phải cơ), tổng cộng $16$ kết quả. Vậy
$$P(A\cap B)=\frac1{52},\qquad P(A\cup B)=\frac{16}{52}=\frac4{13}.$$

Vậy $P(A\cap B)=\dfrac1{52}$ và $P(A\cup B)=\dfrac4{13}$.
:::

## Những lỗi dễ mắc

Những chỗ vướng dưới đây gặp ở rất nhiều bạn, kể cả khi đã thuộc quy tắc. Đọc qua một lần, lần sau bạn sẽ tự nhận ra khi mình sắp trượt.

:::warning
**Thấy từ “và” là nhân.** Công thức $P(A\cap B)=P(A)P(B)$ chỉ dùng khi $A$, $B$ độc lập. Hãy kiểm tra điều kiện của phép thử hoặc đẳng thức xác suất.
:::

:::warning
**Nhân để tính “ít nhất một”.** Tích là xác suất cả hai cùng xảy ra. Xác suất ít nhất một thường bằng $1-P(\overline A\cap\overline B)$.
:::

:::warning
**Coi xung khắc là độc lập.** Nếu $P(A)>0$, $P(B)>0$ và $A$, $B$ xung khắc thì $P(A\cap B)=0$ nhưng $P(A)P(B)>0$; chúng không độc lập.
:::

:::warning
**Mặc nhiên coi hai lần rút là độc lập.** Nếu không hoàn lại, lần đầu làm thay đổi thành phần của hộp, nên hai lần rút không độc lập.

Hai lỗi đầu là chỗ nhiều bạn hay vấp nhất. Trước khi nhân, bạn hãy tự hỏi: hai biến cố này có thật sự độc lập không?
:::

## Tự luyện theo bốn mức

Bốn mức dưới đây khó dần, nên bạn cứ bắt đầu ở mức thấy vừa sức. Dù chưa chắc hết các bước, việc tự nghĩ qua bài một lần vẫn giúp lời giải dễ nhớ hơn nhiều.

**Tự kiểm tra.** Thử vẽ hai biến cố bằng hai miền trên giấy. Khi cộng xác suất, phần nào có thể bị đếm hai lần?

### Nhận biết

:::exercise Nhận biết
Gieo một con xúc xắc cân đối. Tính xác suất số chấm là số chẵn hoặc chia hết cho $3$.

::hint
**Kiến thức:** $P(A\cup B)=P(A)+P(B)-P(AB)$.

**Các bước gợi ý**
1. Liệt kê $A=\{2,4,6\}$ và $B=\{3,6\}$.
2. Tìm giao rồi áp dụng công thức.

::solution
Gọi $A$ là biến cố "Số chấm là số chẵn" và $B$ là biến cố "Số chấm chia hết cho $3$". Con xúc xắc cân đối nên $6$ kết quả $1; 2; 3; 4; 5; 6$ có cùng khả năng xảy ra.

Ta có $A=\{2; 4; 6\}$ nên $P(A)=\dfrac36$; $B=\{3; 6\}$ nên $P(B)=\dfrac26$. Biến cố giao là $A\cap B=\{6\}$ nên $P(A\cap B)=\dfrac16$.

Áp dụng công thức cộng xác suất $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, ta có
$$P(A\cup B)=\frac36+\frac26-\frac16=\frac46=\frac23.$$

Vậy xác suất để số chấm là số chẵn hoặc chia hết cho $3$ bằng $\dfrac23$.
:::

:::exercise Nhận biết
Gieo một con xúc xắc cân đối. Gọi $A$: "số chấm chia hết cho $3$" và $B$: "số chấm lẻ". Mô tả $A\cup B$, $A\cap B$ và tính xác suất của chúng.

::hint
**Kiến thức:** liệt kê tập kết quả thuận lợi; hợp và giao.

**Các bước gợi ý**
1. Liệt kê $A$ và $B$.
2. Tìm hợp, giao rồi chia cho $6$.

::solution
Không gian mẫu là $\Omega=\{1,2,3,4,5,6\}$ gồm $6$ kết quả đồng khả năng.

Biến cố $A$: "số chấm chia hết cho $3$" nên $A=\{3,6\}$. Biến cố $B$: "số chấm lẻ" nên $B=\{1,3,5\}$.

Biến cố hợp $A\cup B$ là biến cố "số chấm chia hết cho $3$ hoặc là số lẻ", gồm các kết quả thuộc ít nhất một trong hai tập: $A\cup B=\{1,3,5,6\}$.

Biến cố giao $A\cap B$ là biến cố "số chấm vừa chia hết cho $3$ vừa là số lẻ", gồm các kết quả thuộc cả hai tập: $A\cap B=\{3\}$.

Do đó $n(A\cup B)=4$ và $n(A\cap B)=1$, suy ra
$$P(A\cup B)=\frac46=\frac23,\qquad P(A\cap B)=\frac16.$$

Vậy $P(A\cup B)=\dfrac23$ và $P(A\cap B)=\dfrac16$.
:::

### Thông hiểu

:::exercise Thông hiểu
Gieo một con xúc xắc cân đối và tung một đồng xu cân đối. Tính xác suất để số chấm là bội của $3$ và đồng xu xuất hiện mặt sấp.

::hint
**Kiến thức:** kết quả của xúc xắc và đồng xu độc lập, nên xác suất của giao bằng tích hai xác suất.

**Các bước gợi ý**
1. Tính xác suất số chấm là $3$ hoặc $6$.
2. Nhân với xác suất xuất hiện mặt sấp.

::solution
Gọi $A$ là biến cố "số chấm xuất hiện trên con xúc xắc là bội của $3$" và $B$ là biến cố "đồng xu xuất hiện mặt sấp". Việc gieo xúc xắc và tung đồng xu không ảnh hưởng đến nhau nên $A$ và $B$ độc lập, do đó $P(A\cap B)=P(A)P(B)$.

Xúc xắc có $6$ mặt đồng khả năng; các số chấm là bội của $3$ là $3$ và $6$, tức là có $2$ kết quả thuận lợi. Suy ra $P(A)=\dfrac26=\dfrac13$.

Đồng xu cân đối nên $P(B)=\dfrac12$.

Áp dụng công thức nhân xác suất:
$$P(A\cap B)=P(A)\cdot P(B)=\frac13\cdot\frac12=\frac16.$$

Vậy xác suất để số chấm là bội của $3$ và đồng xu xuất hiện mặt sấp bằng $\dfrac16$.
:::

:::exercise Thông hiểu
Tung một đồng xu cân đối ba lần. Gọi $A$: "có ít nhất hai mặt ngửa" và $B$: "lần đầu ra mặt sấp". Tính $P(A\cup B)$ và $P(A\cap B)$.

::hint
**Kiến thức:** có $8$ kết quả đồng khả năng.

**Các bước gợi ý**
1. Liệt kê các kết quả thuận lợi cho $A$ và $B$ (N: ngửa, S: sấp).
2. Tìm hợp và giao.

::solution
Kí hiệu $N$ là mặt ngửa, $S$ là mặt sấp. Tung đồng xu cân đối ba lần có $2^3=8$ kết quả đồng khả năng.

Biến cố $A$: "có ít nhất hai mặt ngửa" nên $A=\{NNN,NNS,NSN,SNN\}$, có $4$ kết quả.

Biến cố $B$: "lần đầu ra mặt sấp" nên $B=\{SNN,SNS,SSN,SSS\}$, có $4$ kết quả.

Kết quả thuộc cả $A$ và $B$ chỉ có $SNN$, nên $A\cap B=\{SNN\}$ và $n(A\cap B)=1$.

Số kết quả của $A\cup B$ là $n(A\cup B)=4+4-1=7$.

Do đó
$$P(A\cup B)=\frac78,\qquad P(A\cap B)=\frac18.$$

Vậy $P(A\cup B)=\dfrac78$ và $P(A\cap B)=\dfrac18$.
:::

:::exercise Thông hiểu
Cho $P(A)=0{,}5$, $P(B)=0{,}4$ và $P(AB)=0{,}2$. Tính $P(A\cup B)$ và xác suất không có biến cố nào trong hai biến cố xảy ra.

::hint
**Kiến thức:** công thức cộng; biến cố đối của hợp.

**Các bước gợi ý**
1. Tính $P(A\cup B)$.
2. Lấy $1$ trừ đi kết quả.

::solution
Áp dụng công thức cộng xác suất $P(A\cup B)=P(A)+P(B)-P(AB)$, ta có
$$P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7.$$

Biến cố "không có biến cố nào trong hai biến cố $A$, $B$ xảy ra" chính là biến cố đối của $A\cup B$, tức là $\overline{A\cup B}$. Do đó
$$P\left(\overline{A\cup B}\right)=1-P(A\cup B)=1-0{,}7=0{,}3.$$

Vậy $P(A\cup B)=0{,}7$ và xác suất không có biến cố nào trong hai biến cố xảy ra là $0{,}3$.
:::

### Vận dụng

:::exercise Vận dụng
Cho hai biến cố độc lập $A$, $B$ với $P(A)=0{,}3$ và $P(B)=0{,}8$. Mỗi khẳng định sau đúng hay sai?

a) $P(A\cap B)=0{,}24$.

b) $P(\overline A\cap B)=0{,}56$.

c) $P(A\cup B)=0{,}86$.

d) $A$ và $B$ là hai biến cố xung khắc.

::hint
**Kiến thức:** dùng công thức nhân cho giao và công thức cộng $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

**Các bước gợi ý**
1. Tính $P(A\cap B)$ và $P(\overline A\cap B)$.
2. Dùng công thức cộng cho hợp.
3. So sánh $P(A\cap B)$ với $0$ để xét xung khắc.

::solution
Vì $A$, $B$ độc lập nên $P(A\cap B)=P(A)P(B)$; đồng thời $\overline A$ và $B$ cũng độc lập.

a) **Đúng.** Ta có $P(A\cap B)=0{,}3\cdot0{,}8=0{,}24$.

b) **Đúng.** Ta có $P(\overline A)=1-0{,}3=0{,}7$. Vì $\overline A$, $B$ độc lập nên $P(\overline A\cap B)=0{,}7\cdot0{,}8=0{,}56$.

c) **Đúng.** Theo công thức cộng, $P(A\cup B)=P(A)+P(B)-P(A\cap B)=0{,}3+0{,}8-0{,}24=0{,}86$.

d) **Sai.** Hai biến cố xung khắc khi $P(A\cap B)=0$. Ở đây $P(A\cap B)=0{,}24>0$, nên $A$ và $B$ không xung khắc.

Vậy các mệnh đề a), b), c) đúng; mệnh đề d) sai.

**Đáp số.** a) Đúng; b) Đúng; c) Đúng; d) Sai.
:::

:::exercise Vận dụng
Hai chuyến giao hàng độc lập có xác suất đến đúng giờ lần lượt là $0{,}92$ và $0{,}85$. Xác suất có đúng một chuyến đến muộn là bao nhiêu phần trăm? Làm tròn đến hàng phần mười.

::hint
**Kiến thức:** “đúng một chuyến muộn” gồm: chuyến đầu đúng giờ, chuyến sau muộn; hoặc chuyến đầu muộn, chuyến sau đúng giờ.

**Các bước gợi ý**
1. Tính xác suất đến muộn của từng chuyến.
2. Tính và cộng xác suất hai trường hợp xung khắc.
3. Đổi sang phần trăm và làm tròn.

::solution

Cụm từ “đúng một” loại cả trường hợp hai chuyến cùng muộn. Ta xét riêng chuyến nào muộn và chuyến nào đúng giờ.

Gọi $A$ là biến cố "chuyến thứ nhất đến muộn" và $B$ là biến cố "chuyến thứ hai đến muộn". Hai chuyến độc lập, với xác suất đến đúng giờ lần lượt là $0{,}92$ và $0{,}85$. Suy ra $P(A)=1-0{,}92=0{,}08$ và $P(B)=1-0{,}85=0{,}15$.

Có đúng một chuyến đến muộn trong hai trường hợp xung khắc:

- chuyến thứ nhất đúng giờ, chuyến thứ hai muộn: $0{,}92\cdot0{,}15=0{,}138$;
- chuyến thứ nhất muộn, chuyến thứ hai đúng giờ: $0{,}08\cdot0{,}85=0{,}068$.

Do đó
$$P=0{,}138+0{,}068=0{,}206.$$

Đổi sang phần trăm: $0{,}206=20{,}6\%$ (đã ở hàng phần mười).

Vậy xác suất có đúng một chuyến đến muộn là $20{,}6\%$.
:::

:::exercise Vận dụng
Ôn lại phân số. Rút lần lượt hai lá từ bộ bài tây $52$ lá, mỗi lần rút xong đều trả lá bài về bộ. Tính xác suất cả hai lần đều rút được lá cơ.

::hint
**Kiến thức:** có hoàn lại thì hai lần rút độc lập.

**Các bước gợi ý**
1. Tính xác suất rút lá cơ ở một lần.
2. Nhân hai xác suất.

::solution
Gọi $A_1$ là biến cố "lần rút thứ nhất được lá cơ" và $A_2$ là biến cố "lần rút thứ hai được lá cơ".

Bộ bài có $52$ lá, trong đó có $13$ lá cơ. Mỗi lần rút xong đều trả lá bài về bộ nên bộ bài luôn đủ $52$ lá, và kết quả lần rút thứ hai không phụ thuộc lần thứ nhất. Do đó $A_1$ và $A_2$ độc lập và
$$P(A_1)=P(A_2)=\frac{13}{52}=\frac14.$$

Cả hai lần đều rút được lá cơ là biến cố $A_1A_2$, nên
$$P(A_1A_2)=P(A_1)\,P(A_2)=\frac14\cdot\frac14=\frac1{16}.$$

Vậy xác suất cả hai lần đều rút được lá cơ là $\dfrac1{16}$.
:::

### Vận dụng cao

:::exercise Vận dụng cao
Chứng minh rằng nếu $A$ và $B$ độc lập thì $A$ và $\overline B$ cũng độc lập.

::hint
**Kiến thức:** $A=AB\cup A\overline B$ và hai biến cố này xung khắc, nên $P(A)=P(AB)+P(A\overline B)$.

**Các bước gợi ý**
1. Biểu diễn $P(A\overline B)$ theo $P(A)$ và $P(AB)$.
2. Thay $P(AB)=P(A)P(B)$.

::solution
Giả sử $A$ và $B$ độc lập, tức là $P(AB)=P(A)\,P(B)$. Ta cần chứng minh $P(A\overline B)=P(A)\,P(\overline B)$.

Biến cố $A$ là hợp của hai biến cố xung khắc $AB$ và $A\overline B$ (tuỳ theo $B$ xảy ra hay không), nên
$$P(A)=P(AB)+P(A\overline B),\ \text{suy ra}\ P(A\overline B)=P(A)-P(AB).$$

Thay $P(AB)=P(A)\,P(B)$ vào, ta được
$$\begin{aligned}P(A\overline B)&=P(A)-P(A)\,P(B)\\&=P(A)\,\bigl(1-P(B)\bigr)\\&=P(A)\,P(\overline B).\end{aligned}$$

Vậy nếu $A$ và $B$ độc lập thì $A$ và $\overline B$ cũng độc lập.
:::

:::exercise Vận dụng cao
Túi có 4 bi đỏ, 5 bi xanh. Rút ngẫu nhiên 2 viên không hoàn lại. Xác suất đúng 1 đỏ?
::hint
Xét đỏ-xanh và xanh-đỏ; nhân trong từng trường hợp.
::solution
Có hai thứ tự thuận lợi là đỏ rồi xanh hoặc xanh rồi đỏ. Sau khi lấy viên đầu, còn tám viên và số viên màu kia vẫn giữ nguyên.

$P=\frac49\cdot\frac58+\frac59\cdot\frac48=\frac59$. Hai trường hợp rời nhau. Kiểm tra mẫu số lượt hai là 8.
:::

## Học tiếp

Nếu còn vướng ở một bước, bạn có thể xem lại đúng phần đó trong các bài học gốc của Lemonmath.

- [Biến cố hợp, biến cố giao, biến cố độc lập](lesson:union-intersection-events)
- [Công thức cộng xác suất](lesson:addition-rule)
- [Công thức nhân xác suất cho hai biến cố độc lập](lesson:multiplication-rule)

Khi đã tự giải được các ví dụ, bạn có thể thử sức với [bài kiểm tra ôn chương](review:probability-rules) hoặc chọn một mức luyện tập bên dưới. Dù kết quả thế nào, mỗi câu làm lại đều giúp bạn hiểu chương này sâu thêm một chút.
