---
title: Luật số lớn và định lí giới hạn trung tâm
description: Bất đẳng thức Markov và Chebyshev, luật số lớn, định lí giới hạn trung tâm và cách xấp xỉ tổng, trung bình của nhiều biến ngẫu nhiên bằng phân phối chuẩn.
minutes: 55
---

:::goals
- Dùng bất đẳng thức Markov và Chebyshev để chặn xác suất khi chỉ biết kì vọng và phương sai.
- Hiểu luật số lớn: vì sao trung bình của nhiều quan sát ổn định quanh kì vọng.
- Phát biểu và áp dụng định lí giới hạn trung tâm cho tổng và trung bình.
- Ước lượng số lần thử cần thiết để đạt một độ chính xác mong muốn.
:::

Tung một đồng xu một lần, bạn không thể đoán trước kết quả. Tung một triệu lần, bạn gần như chắc chắn tỉ lệ mặt ngửa rất gần $50\%$. Điều kì diệu ấy, sự hỗn loạn ở từng lần biến thành trật tự khi gộp lại, được hai định lí trong bài này mô tả chính xác. Chúng là lí do sòng bạc luôn thắng, bảo hiểm có thể tồn tại, và một cuộc thăm dò $1000$ người lại nói được điều gì đó về hàng triệu cử tri.

Luật số lớn trả lời câu hỏi "trung bình hội tụ về đâu", còn định lí giới hạn trung tâm trả lời "sai lệch quanh đó có dạng gì". Câu trả lời thứ hai đẹp đến bất ngờ: dù từng biến có phân phối ra sao, tổng của nhiều biến độc lập luôn xấp xỉ phân phối chuẩn. Đây là cây cầu nối phần xác suất với toàn bộ phần thống kê phía sau.

:::note Bài này trong đề cương
Ứng với phần luật số lớn và các định lí giới hạn ở cuối chương 2 hoặc chương 3 của học phần Xác suất thống kê, tuỳ trường; ở MIT thuộc 18.05.
:::

## Bất đẳng thức Markov và Chebyshev

Đôi khi ta không biết phân phối của $X$, chỉ biết kì vọng và phương sai. Hai bất đẳng thức sau cho một chặn trên của xác suất "đi xa".

**Bất đẳng thức Markov.** Nếu $X\geq0$ và $a>0$ thì
$$P(X\geq a)\leq\frac{E(X)}a.$$
**Bất đẳng thức Chebyshev.** Với mọi $\varepsilon>0$,
$$P\big(|X-E(X)|\geq\varepsilon\big)\leq\frac{V(X)}{\varepsilon^2},\qquad\text{tương đương}\qquad P\big(|X-E(X)|<\varepsilon\big)\geq1-\frac{V(X)}{\varepsilon^2}.$$
Ý nghĩa của Chebyshev: với $\varepsilon=k\sigma$, xác suất lệch khỏi kì vọng quá $k$ lần độ lệch chuẩn không vượt $\frac1{k^2}$. Chặn này đúng cho **mọi** phân phối, nên thường khá "thô": với phân phối chuẩn, con số thật nhỏ hơn nhiều.

:::example Chặn xác suất khi chỉ biết kì vọng và phương sai
Số khách vào một cửa hàng mỗi ngày có kì vọng $50$ và độ lệch chuẩn $5$, phân phối chưa biết. Đánh giá xác suất số khách trong một ngày nằm trong khoảng $(40;60)$.

**Lời giải.** Theo Chebyshev với $\varepsilon=10$:
$$P\big(|X-50|<10\big)\geq1-\frac{25}{100}=0{,}75.$$
Vậy xác suất ít nhất là $75\%$. Nếu biết thêm $X$ xấp xỉ chuẩn, xác suất thật là khoảng $P(|Z|<2)\approx0{,}954$. Chặn Chebyshev an toàn nhưng thận trọng: nó trả giá cho việc không biết gì về hình dạng phân phối.
:::

## Luật số lớn

Cho $X_1,X_2,\dots,X_n$ độc lập, cùng phân phối, với kì vọng $\mu$ và phương sai $\sigma^2$. Trung bình cộng
$$\overline{X}_n=\frac{X_1+\dots+X_n}n$$
có $E\left(\overline{X}_n\right)=\mu$ và $V\left(\overline{X}_n\right)=\frac{\sigma^2}n$. Áp dụng Chebyshev:
$$P\left(\left|\overline{X}_n-\mu\right|\geq\varepsilon\right)\leq\frac{\sigma^2}{n\varepsilon^2}\xrightarrow[n\to\infty]{}0.$$
Đây là **luật số lớn**: khi $n$ lớn, trung bình mẫu gần kì vọng với xác suất gần $1$. Trường hợp đặc biệt quan trọng là **định lí Bernoulli**: tần suất $f_n$ của một biến cố trong $n$ phép thử độc lập hội tụ về xác suất $p$ của nó. Đây chính là cơ sở của định nghĩa thống kê của xác suất ở bài đầu tiên.

Lưu ý một hiểu lầm phổ biến, "ngụy biện con bạc": sau mười lần ra sấp liên tiếp, lần tiếp theo **không** có khả năng ra ngửa cao hơn. Luật số lớn không "bù" cho quá khứ; nó chỉ làm cho mười lần ấy trở nên không đáng kể khi chia cho một số $n$ rất lớn.

## Định lí giới hạn trung tâm

**Định lí giới hạn trung tâm.** Với $X_1,\dots,X_n$ độc lập, cùng phân phối, kì vọng $\mu$, phương sai $\sigma^2$ hữu hạn, khi $n$ đủ lớn (thực hành thường $n\geq30$):
$$S_n=X_1+\dots+X_n\approx N\left(n\mu;\,n\sigma^2\right),\qquad\overline{X}_n\approx N\left(\mu;\,\frac{\sigma^2}n\right).$$
Điều đáng kinh ngạc là định lí đúng **bất kể** phân phối ban đầu của từng $X_i$: đều, mũ, rời rạc hay một hình dạng lạ bất kì. Đó là lí do phân phối chuẩn xuất hiện khắp nơi: chiều cao, sai số đo, điểm thi đều là kết quả cộng dồn của rất nhiều yếu tố nhỏ.

Xấp xỉ nhị thức bằng chuẩn ở bài trước (định lí De Moivre–Laplace) chỉ là một trường hợp riêng: số lần thành công là tổng của $n$ biến chỉ nhận $0$ hoặc $1$.

:::graph Định lí giới hạn trung tâm: mật độ của trung bình $n$ biến đều trên $[0;1]$ hẹp dần và có dạng chuông khi $n$ tăng
alt: Ba đường cong hình chuông cùng tâm tại 0,5; đường nét đứt rộng và thấp ứng với n bằng 3, đường liền cao hơn ứng với n bằng 12, và đường cao, hẹp nhất ứng với n bằng 48
x: 0..1
y: 0..10
plot: exp(-(x-0.5)^2/(2/36))/sqrt(2*3.14159/36) ; 0..1 ; dashed
plot: exp(-(x-0.5)^2/(2/144))/sqrt(2*3.14159/144) ; 0..1
plot: exp(-(x-0.5)^2/(2/576))/sqrt(2*3.14159/576) ; 0..1
:::

:::example Thang máy có bị quá tải không
Một thang máy chịu tải tối đa $1000$ kg. Khối lượng mỗi người đi thang có kì vọng $75$ kg và độ lệch chuẩn $10$ kg, các người độc lập với nhau. Có $12$ người cùng vào thang. Tính xấp xỉ xác suất thang bị quá tải.

**Lời giải.** Tổng khối lượng $S$ có kì vọng $12\cdot75=900$ kg và phương sai $12\cdot100=1200$, độ lệch chuẩn $\sqrt{1200}\approx34{,}6$ kg. Theo định lí giới hạn trung tâm,
$$P(S>1000)\approx1-\Phi\left(\frac{1000-900}{34{,}6}\right)=1-\Phi(2{,}89)\approx0{,}002.$$
Vậy xác suất quá tải chỉ khoảng $0{,}2\%$. Với $12$ người, xấp xỉ chuẩn đã khá tốt vì khối lượng người tự nó gần chuẩn; với các biến lệch nhiều, ta cần $n$ lớn hơn.
:::

:::example Cần tung đồng xu bao nhiêu lần
Muốn tần suất mặt ngửa lệch khỏi $0{,}5$ không quá $0{,}05$ với xác suất ít nhất $0{,}95$, cần tung đồng xu ít nhất bao nhiêu lần? Giải bằng bất đẳng thức Chebyshev, rồi bằng định lí giới hạn trung tâm.

**Lời giải.** Tần suất $f_n$ có kì vọng $0{,}5$ và phương sai $\frac{0{,}25}n$.

*Chebyshev:* cần $\frac{0{,}25}{n\cdot0{,}05^2}\leq0{,}05$, tức $n\geq2000$.

*Giới hạn trung tâm:* $f_n\approx N\left(0{,}5;\frac{0{,}25}n\right)$, nên cần $1{,}96\cdot\frac{0{,}5}{\sqrt n}\leq0{,}05$, tức $\sqrt n\geq19{,}6$, $n\geq385$.

Vậy Chebyshev đòi $2000$ lần, còn định lí giới hạn trung tâm chỉ cần $385$ lần. Sự chênh lệch cho thấy biết thêm hình dạng phân phối có giá trị đến thế nào. Con số $385$ cũng giải thích vì sao các cuộc thăm dò ý kiến thường hỏi vài trăm đến một nghìn người.
:::

## Các dạng bài thường gặp trong đề thi

Câu về định lí giới hạn gần như luôn có chung một kịch bản: nhiều đại lượng giống nhau, độc lập, được cộng lại hoặc lấy trung bình, và đề hỏi xác suất tổng vượt một ngưỡng. Việc của bạn là tính đúng kì vọng và phương sai của tổng, rồi chuẩn hoá.

| Dạng | Dấu hiệu nhận ra | Cách làm |
|---|---|---|
| Chặn bằng Chebyshev | "đánh giá", "ước lượng xác suất", không nói phân phối | $P(|X-EX|<\varepsilon)\geq1-\frac{V}{\varepsilon^2}$ |
| Chặn bằng Markov | biến không âm, chỉ biết kì vọng | $P(X\geq a)\leq\frac{EX}a$ |
| Tổng nhiều biến | "tổng khối lượng", "tổng tiền bồi thường" | $S\approx N\left(n\mu;n\sigma^2\right)$ |
| Trung bình mẫu | "trung bình của $n$ sản phẩm" | $\overline{X}\approx N\left(\mu;\frac{\sigma^2}n\right)$ |
| Tìm cỡ mẫu | "cần ít nhất bao nhiêu lần", "bao nhiêu sản phẩm" | giải $z\frac\sigma{\sqrt n}\leq\varepsilon$ |
| Số lần thành công lớn | $n$ lớn, nhị thức | De Moivre–Laplace, có thể hiệu chỉnh liên tục |

:::example Trung bình dung tích của các chai nước (đề thi)
Dung tích mỗi chai nước của một dây chuyền có kì vọng $500$ ml và độ lệch chuẩn $4$ ml. Kiểm tra ngẫu nhiên $100$ chai. Tính xấp xỉ xác suất dung tích trung bình của các chai kiểm tra nhỏ hơn $499$ ml.

**Lời giải.** $\overline{X}\approx N\left(500;\frac{16}{100}\right)$, độ lệch chuẩn $0{,}4$ ml. Do đó
$$P\left(\overline{X}<499\right)\approx\Phi\left(\frac{499-500}{0{,}4}\right)=\Phi(-2{,}5)\approx0{,}006.$$
Vậy xác suất chỉ khoảng $0{,}6\%$. Nếu kiểm tra thật sự thấy trung bình dưới $499$ ml, gần như chắc chắn dây chuyền đang chạy sai: đây chính là ý tưởng của kiểm định giả thuyết ở bài cuối.
:::

:::example Quỹ bảo hiểm có đủ chi trả không (đề thi)
Một công ty bảo hiểm có $10\,000$ hợp đồng, mỗi hợp đồng đóng phí $1$ triệu đồng một năm. Số tiền bồi thường cho mỗi hợp đồng trong năm là biến ngẫu nhiên có kì vọng $0{,}6$ triệu đồng và độ lệch chuẩn $20$ triệu đồng, các hợp đồng độc lập. Tính xấp xỉ xác suất tổng tiền bồi thường vượt tổng phí thu được.

**Lời giải.** Tổng bồi thường $S$ có kì vọng $10\,000\cdot0{,}6=6000$ triệu đồng và độ lệch chuẩn $\sqrt{10\,000}\cdot20=2000$ triệu đồng. Tổng phí là $10\,000$ triệu đồng. Do đó
$$P(S>10\,000)\approx1-\Phi\left(\frac{10\,000-6000}{2000}\right)=1-\Phi(2)\approx0{,}023.$$
Vậy xác suất công ty lỗ trong năm khoảng $2{,}3\%$. Dù từng hợp đồng rất bất định (độ lệch chuẩn gấp hơn $30$ lần kì vọng), gộp $10\,000$ hợp đồng lại thì rủi ro của cả công ty trở nên nhỏ và tính toán được.
:::

## Thuật ngữ

:::terms
- bất đẳng thức Markov | Markov's inequality
- bất đẳng thức Chebyshev | Chebyshev's inequality
- luật số lớn | law of large numbers
- định lí Bernoulli | Bernoulli's theorem
- định lí giới hạn trung tâm | central limit theorem
- trung bình mẫu | sample mean
- cỡ mẫu | sample size
- ngụy biện con bạc | gambler's fallacy
:::

## Tóm tắt

- Markov: $P(X\geq a)\leq\frac{EX}a$ ($X\geq0$). Chebyshev: $P(|X-EX|\geq\varepsilon)\leq\frac{V}{\varepsilon^2}$.
- $E\left(\overline{X}\right)=\mu$, $V\left(\overline{X}\right)=\frac{\sigma^2}n$; luật số lớn: $\overline{X}_n\to\mu$.
- Giới hạn trung tâm: $S_n\approx N\left(n\mu;n\sigma^2\right)$, $\overline{X}_n\approx N\left(\mu;\frac{\sigma^2}n\right)$, với mọi phân phối ban đầu.
- Cỡ mẫu: $n\geq\left(\frac{z\sigma}\varepsilon\right)^2$.

## Luyện tập

Ở mỗi bài, bạn hãy viết riêng một dòng kì vọng và phương sai của **tổng** (hoặc trung bình) trước khi chuẩn hoá. Phần lớn lỗi sai là nhân độ lệch chuẩn với $n$ thay vì với $\sqrt n$.

:::exercise
Biến ngẫu nhiên $X$ có $E(X)=10$, $V(X)=4$. Dùng bất đẳng thức Chebyshev, đánh giá $P\big(|X-10|\geq5\big)$.

::hint
**Kiến thức:** $P(|X-EX|\geq\varepsilon)\leq\frac V{\varepsilon^2}$.

**Gợi ý các bước:**
1. $\varepsilon=5$.
2. Thay số.

::solution
$P\big(|X-10|\geq5\big)\leq\frac4{25}=0{,}16$.

**Đáp số.** Không vượt quá $0{,}16$.
:::

:::exercise
Thời gian hoàn thành một thủ tục (phút) là biến không âm có kì vọng $6$. Dùng bất đẳng thức Markov, chặn trên xác suất thủ tục kéo dài ít nhất $30$ phút.

::hint
**Kiến thức:** Markov chỉ cần $X\geq0$ và kì vọng.

**Gợi ý các bước:**
1. $a=30$.
2. $P(X\geq30)\leq\frac6{30}$.

::solution
$P(X\geq30)\leq0{,}2$.

**Đáp số.** Không vượt quá $0{,}2$.
:::

:::exercise
Thực hiện $1000$ phép thử độc lập, mỗi lần biến cố $A$ xảy ra với xác suất $p$ chưa biết. Dùng Chebyshev, chứng tỏ tần suất $f$ lệch khỏi $p$ quá $0{,}05$ với xác suất không vượt $0{,}1$.

::hint
**Kiến thức:** $V(f)=\frac{pq}n\leq\frac{1}{4n}$ vì $pq\leq\frac14$.

**Gợi ý các bước:**
1. $P(|f-p|\geq0{,}05)\leq\frac{pq}{1000\cdot0{,}0025}$.
2. Dùng $pq\leq\frac14$.

::solution
$$P(|f-p|\geq0{,}05)\leq\frac{pq}{2{,}5}\leq\frac{0{,}25}{2{,}5}=0{,}1.$$
Chặn này đúng với mọi $p$, nên dùng được ngay cả khi ta không biết $p$.

**Đáp số.** Đã chứng minh.
:::

:::exercise
Gieo $50$ con xúc xắc cân đối. Tính xấp xỉ xác suất tổng số chấm lớn hơn $190$.

::hint
**Kiến thức:** một xúc xắc có kì vọng $3{,}5$ và phương sai $\frac{35}{12}$.

**Gợi ý các bước:**
1. Tổng có kì vọng $175$, phương sai $50\cdot\frac{35}{12}$, độ lệch chuẩn khoảng $12{,}08$.
2. Chuẩn hoá.

::solution
$$P(S>190)\approx1-\Phi\left(\frac{190-175}{12{,}08}\right)=1-\Phi(1{,}24)\approx0{,}11.$$
Nếu dùng hiệu chỉnh liên tục (thay $190$ bằng $190{,}5$), ta được khoảng $0{,}10$.

**Đáp số.** Khoảng $0{,}11$.
:::

:::exercise
Một tổng thể có độ lệch chuẩn $12$. Lấy mẫu $36$ phần tử. Tính xấp xỉ xác suất trung bình mẫu lệch khỏi trung bình tổng thể ít hơn $3$.

::hint
**Kiến thức:** $\overline{X}\approx N\left(\mu;\frac{144}{36}\right)$, độ lệch chuẩn $2$.

**Gợi ý các bước:**
1. Chuẩn hoá $\varepsilon=3$ thành $z=1{,}5$.
2. $P=2\Phi(1{,}5)-1$.

::solution
$P\left(\left|\overline{X}-\mu\right|<3\right)\approx2\Phi(1{,}5)-1=2\cdot0{,}9332-1\approx0{,}866$.

**Đáp số.** Khoảng $0{,}866$.
:::

:::exercise
Một đại lượng có độ lệch chuẩn $5$. Cần lấy mẫu ít nhất bao nhiêu phần tử để trung bình mẫu lệch khỏi kì vọng ít hơn $1$ với xác suất $0{,}95$?

::hint
**Kiến thức:** cần $1{,}96\cdot\frac5{\sqrt n}\leq1$.

**Gợi ý các bước:**
1. $\sqrt n\geq9{,}8$.
2. Làm tròn lên.

::solution
$n\geq9{,}8^2=96{,}04$, nên cần ít nhất $97$ phần tử.

**Đáp số.** $97$.
:::

:::exercise
Tung một đồng xu cân đối $1000$ lần. Tính xấp xỉ xác suất số lần ngửa từ $480$ đến $520$.

::hint
**Kiến thức:** De Moivre–Laplace: $X\approx N(500;250)$; hiệu chỉnh liên tục.

**Gợi ý các bước:**
1. $\sigma=\sqrt{250}\approx15{,}81$.
2. $P\approx2\Phi\left(\frac{20{,}5}{15{,}81}\right)-1$.

::solution
$$P(480\leq X\leq520)\approx2\Phi(1{,}30)-1\approx0{,}81.$$
Dù chỉ cách $500$ tới $20$ lần mỗi bên, vẫn có khoảng $19\%$ khả năng số ngửa nằm ngoài khoảng ấy.

**Đáp số.** Khoảng $0{,}81$.
:::

:::exercise
Cộng $100$ số thực, mỗi số được làm tròn đến hàng đơn vị. Sai số làm tròn mỗi số có phân phối đều trên $[-0{,}5;0{,}5]$, độc lập. Tính xấp xỉ xác suất sai số của tổng vượt quá $5$ (về giá trị tuyệt đối).

::hint
**Kiến thức:** phân phối đều trên đoạn độ dài $1$ có phương sai $\frac1{12}$.

**Gợi ý các bước:**
1. Tổng sai số có kì vọng $0$, phương sai $\frac{100}{12}$, độ lệch chuẩn khoảng $2{,}89$.
2. $P(|S|>5)\approx2\big(1-\Phi(1{,}73)\big)$.

::solution
$$P(|S|>5)\approx2\big(1-\Phi(1{,}73)\big)\approx0{,}083.$$
Trường hợp xấu nhất, sai số tổng có thể lên đến $50$, nhưng thực tế các sai số bù trừ nhau, nên chỉ khoảng $8\%$ khả năng vượt $5$.

**Đáp số.** Khoảng $0{,}083$.
:::

:::exercise Vận dụng
Để kiểm tra một con xúc xắc có cân đối không, một bạn gieo $600$ lần và thấy mặt sáu xuất hiện $120$ lần. Nếu xúc xắc cân đối, tính xấp xỉ xác suất mặt sáu xuất hiện từ $120$ lần trở lên. Bạn có nên nghi ngờ con xúc xắc không?

::hint
**Kiến thức:** nếu cân đối, số mặt sáu $X\sim B\left(600;\frac16\right)\approx N(100;83{,}3)$.

**Gợi ý các bước:**
1. $\sigma\approx9{,}13$.
2. $P(X\geq120)\approx1-\Phi\left(\frac{119{,}5-100}{9{,}13}\right)$.

::solution
$$P(X\geq120)\approx1-\Phi(2{,}14)\approx0{,}016.$$
Nếu xúc xắc cân đối, chỉ có khoảng $1{,}6\%$ khả năng ra từ $120$ mặt sáu trở lên. Kết quả hiếm như vậy là lí do hợp lí để nghi ngờ con xúc xắc thiên về mặt sáu. Đây chính là cách lập luận của kiểm định giả thuyết mà bạn sẽ học ở bài cuối.

**Đáp số.** Khoảng $0{,}016$; nên nghi ngờ.
:::

:::exercise Thử thách
Chứng minh bất đẳng thức Markov cho biến liên tục $X\geq0$ có mật độ $f$, rồi suy ra bất đẳng thức Chebyshev.

::hint
**Kiến thức:** bỏ bớt phần tích phân trên $[0;a)$; áp dụng Markov cho $(X-EX)^2$.

**Gợi ý các bước:**
1. $E(X)=\int_0^\infty xf\geq\int_a^\infty xf\geq a\int_a^\infty f$.
2. Đặt $Y=(X-EX)^2\geq0$ và $a=\varepsilon^2$.

::solution
$$E(X)=\int_0^{+\infty}xf(x)\,dx\geq\int_a^{+\infty}xf(x)\,dx\geq a\int_a^{+\infty}f(x)\,dx=aP(X\geq a).$$
Chia cho $a$ được Markov. Áp dụng cho $Y=(X-EX)^2$ với $a=\varepsilon^2$:
$$P\big(|X-EX|\geq\varepsilon\big)=P\left(Y\geq\varepsilon^2\right)\leq\frac{E(Y)}{\varepsilon^2}=\frac{V(X)}{\varepsilon^2}.$$

**Đáp số.** Đã chứng minh.
:::

## Kiểm tra mini

:::quiz
::mc NB
$X_1,\dots,X_n$ độc lập, cùng phương sai $\sigma^2$. Phương sai của trung bình $\overline{X}$ là
A. $\dfrac{\sigma^2}n$.
B. $n\sigma^2$.
C. $\sigma^2$.
D. $\dfrac\sigma{\sqrt n}$.
::key A
$V\left(\overline{X}\right)=\frac1{n^2}\cdot n\sigma^2=\frac{\sigma^2}n$.

::mc TH
Theo bất đẳng thức Chebyshev, xác suất một biến lệch khỏi kì vọng từ $3$ lần độ lệch chuẩn trở lên không vượt quá
A. $\dfrac13$.
B. $\dfrac19$.
C. $0{,}003$.
D. $\dfrac16$.
::key B
$\varepsilon=3\sigma$ cho chặn $\frac{\sigma^2}{9\sigma^2}=\frac19$.

::mc TH
Tổng của $25$ biến độc lập, mỗi biến có kì vọng $4$ và độ lệch chuẩn $2$, có độ lệch chuẩn bằng
A. $50$.
B. $100$.
C. $10$.
D. $2$.
::key C
Phương sai tổng là $25\cdot4=100$, độ lệch chuẩn $10$.

::mc VD
Sau $10$ lần tung đồng xu cân đối đều ra sấp, xác suất lần thứ $11$ ra ngửa là
A. lớn hơn $0{,}5$ vì luật số lớn.
B. nhỏ hơn $0{,}5$ vì đang có xu hướng ra sấp.
C. không xác định được.
D. bằng $0{,}5$.
::key D
Các lần tung độc lập; luật số lớn không "bù" cho các lần trước.

::tf NB TH TH VD
Mỗi gói kẹo có khối lượng kì vọng $100$ g, độ lệch chuẩn $3$ g, độc lập. Một thùng chứa $36$ gói. Xét tính đúng sai của các mệnh đề sau:
a) Khối lượng kẹo trong thùng có kì vọng $3600$ g.
b) Khối lượng kẹo trong thùng có độ lệch chuẩn $108$ g.
c) Khối lượng trung bình một gói trong thùng có độ lệch chuẩn $0{,}5$ g.
d) Xác suất khối lượng trung bình một gói trong thùng dưới $99$ g khoảng $2{,}3\%$.
::key Đ S Đ Đ
a) Đúng. b) Sai: $\sqrt{36}\cdot3=18$ g. c) Đúng: $\frac3{\sqrt{36}}$. d) Đúng: $\Phi(-2)\approx0{,}023$.

::sa TH
$X\geq0$ có kì vọng $5$. Theo bất đẳng thức Markov, $P(X\geq20)$ không vượt quá bao nhiêu?
::key 0,25
$\frac5{20}=0{,}25$.

::sa VD
Cần khảo sát ít nhất bao nhiêu người để tỉ lệ ước lượng lệch khỏi tỉ lệ thật không quá $0{,}03$ với xác suất $0{,}95$, trong trường hợp xấu nhất $p=0{,}5$?
::key 1068
$1{,}96\cdot\frac{0{,}5}{\sqrt n}\leq0{,}03$ cho $n\geq1067{,}1$, nên cần $1068$ người.
:::
