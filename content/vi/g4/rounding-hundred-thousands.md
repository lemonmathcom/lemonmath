---
title: Làm tròn số đến hàng trăm nghìn. Làm quen với dãy số tự nhiên
description: Em học quy tắc làm tròn số đến hàng chục nghìn, hàng trăm nghìn, rồi làm quen với dãy số tự nhiên, số liền trước, số liền sau và số tự nhiên bé nhất.
minutes: 20
numbers: loose
---

:::goals
- Làm tròn số đến hàng nghìn, hàng chục nghìn, hàng trăm nghìn.
- Biết làm tròn số trong các tình huống thực tế và ước lượng kết quả.
- Nhận biết dãy số tự nhiên, số tự nhiên bé nhất và hai số tự nhiên liên tiếp.
- Biết không có số tự nhiên lớn nhất.
:::

Giả sử một thành phố có $2\,467\,891$ người. Em đọc trên báo thấy thành phố có khoảng $2\,500\,000$ người. Vì sao từ $2\,467\,891$ người, nhà báo lại viết gọn thành khoảng $2\,500\,000$ người?

Em hãy tìm hai số tròn trăm nghìn gần số dân ấy nhất. Sau khi học cách làm tròn, em sẽ khám phá dãy số tự nhiên.

## Làm tròn số đến hàng trăm nghìn

### Cùng khám phá

Trên tia số, $2\,467\,891$ nằm giữa hai số tròn trăm nghìn liên tiếp là $2\,400\,000$ và $2\,500\,000$. Em thử tính khoảng cách đến mỗi số nhé.

- Từ $2\,400\,000$ đến $2\,467\,891$ là $2\,467\,891-2\,400\,000=67\,891$.
- Từ $2\,467\,891$ đến $2\,500\,000$ là $2\,500\,000-2\,467\,891=32\,109$.

Vì $32\,109<67\,891$ nên số $2\,467\,891$ gần $2\,500\,000$ hơn. Em thấy rõ hơn trên tia số:

:::graph Trên tia số: $2\,467\,891$ nằm giữa $2\,400\,000$ và $2\,500\,000$, gần $2\,500\,000$ hơn
alt: Tia số từ 2 400 000 đến 2 500 000 với các điểm 2 400 000, 2 450 000, 2 467 891 và 2 500 000; điểm 2 467 891 nằm bên phải điểm giữa
x: 24..25
y: -1..1
segment: (24, 0) (25, 0)
point: (24, 0) "2 400 000" below
point: (24.5, 0) "2 450 000" above
point: (24.679, 0) "2 467 891" below
point: (25, 0) "2 500 000" above
:::

Điểm giữa của $2\,400\,000$ và $2\,500\,000$ là $2\,450\,000$. Số $2\,467\,891$ lớn hơn $2\,450\,000$ nên nằm về phía $2\,500\,000$. Ta làm tròn $2\,467\,891$ thành $2\,500\,000$ (làm tròn đến hàng trăm nghìn).

### Quy tắc làm tròn

:::theorem Làm tròn số
Để làm tròn một số đến một hàng nào đó, ta nhìn chữ số ở hàng ngay bên phải hàng đó:
1. Nếu chữ số đó bé hơn $5$ thì giữ nguyên chữ số ở hàng làm tròn, rồi thay các chữ số bên phải bằng chữ số $0$.
2. Nếu chữ số đó lớn hơn hoặc bằng $5$ thì tăng chữ số ở hàng làm tròn lên $1$ đơn vị, rồi thay các chữ số bên phải bằng chữ số $0$.
:::

Chữ số ngay bên phải hàng cần làm tròn cho em biết số đã cho nằm ở đâu so với điểm giữa. Nếu chữ số ấy bé hơn $5$, số đã cho nằm trước điểm giữa. Nếu chữ số ấy từ $5$ trở lên, số đã cho nằm đúng tại hoặc sau điểm giữa nên ta làm tròn lên.

Ta bắt đầu với phép làm tròn lên.

:::example Làm tròn lên
Làm tròn $2\,467\,891$ đến hàng trăm nghìn.

**Lời giải.** Hàng trăm nghìn của số này có chữ số $4$. Chữ số ở hàng chục nghìn, ngay bên phải, là $6$. Vì $6\geq5$ nên ta tăng chữ số $4$ lên $1$ thành $5$ và thay các chữ số bên phải bằng $0$.

Vậy $2\,467\,891$ làm tròn đến hàng trăm nghìn là $2\,500\,000$.
:::

Bây giờ là phép làm tròn xuống.

:::example Làm tròn xuống
Làm tròn $3\,241\,560$ đến hàng trăm nghìn.

**Lời giải.** Chữ số hàng trăm nghìn là $2$. Chữ số hàng chục nghìn là $4$. Vì $4<5$ nên ta giữ nguyên chữ số $2$ và thay các chữ số bên phải bằng $0$.

Vậy $3\,241\,560$ làm tròn đến hàng trăm nghìn là $3\,200\,000$.
:::

Nếu khoảng cách đến hai số tròn bằng nhau thì sao?

:::example Số nằm đúng giữa
Làm tròn $750\,000$ đến hàng trăm nghìn.

**Lời giải.** Chữ số hàng trăm nghìn là $7$. Chữ số hàng chục nghìn là $5$. Vì $5\geq5$ nên ta tăng chữ số $7$ lên $1$ thành $8$.

Vậy $750\,000$ làm tròn đến hàng trăm nghìn là $800\,000$. Khi chữ số bên phải đúng bằng $5$, ta luôn làm tròn lên.
:::

Mỗi lần làm tròn, em hãy bắt đầu từ số ban đầu.

:::example Làm tròn đến nhiều hàng
Làm tròn $468\,395$ đến hàng nghìn, đến hàng chục nghìn và đến hàng trăm nghìn.

**Lời giải.**
- Đến hàng nghìn: chữ số hàng nghìn là $8$, chữ số hàng trăm là $3$. Vì $3<5$ nên giữ nguyên $8$. Kết quả là $468\,000$.
- Đến hàng chục nghìn: chữ số hàng chục nghìn là $6$, chữ số hàng nghìn là $8$. Vì $8\geq5$ nên tăng $6$ lên $7$. Kết quả là $470\,000$.
- Đến hàng trăm nghìn: chữ số hàng trăm nghìn là $4$, chữ số hàng chục nghìn là $6$. Vì $6\geq5$ nên tăng $4$ lên $5$. Kết quả là $500\,000$.
:::

Em dùng làm tròn để ghi số liệu gọn hơn.

:::example Số khán giả
Một trận đấu (số liệu giả định) có $38\,460$ khán giả. Hãy làm tròn số khán giả đến hàng nghìn và đến hàng chục nghìn.

**Lời giải.** Đến hàng nghìn: chữ số hàng nghìn là $8$, chữ số hàng trăm là $4$. Vì $4<5$ nên giữ nguyên $8$, kết quả là $38\,000$.

Đến hàng chục nghìn: chữ số hàng chục nghìn là $3$, chữ số hàng nghìn là $8$. Vì $8\geq5$ nên tăng $3$ lên $4$, kết quả là $40\,000$.

Vậy có khoảng $38\,000$ khán giả (làm tròn đến hàng nghìn) và khoảng $40\,000$ khán giả (làm tròn đến hàng chục nghìn).
:::

Cuối cùng là một bài toán ước lượng. Ta làm theo bốn bước: hiểu đề, tìm cách giải, giải, nhìn lại.

:::example Tổng dân số hai tỉnh
Hai tỉnh (số liệu giả định) có dân số lần lượt là $1\,234\,567$ người và $2\,345\,678$ người. Hỏi tổng dân số của hai tỉnh khoảng bao nhiêu người (làm tròn đến hàng trăm nghìn)?

**Hiểu đề.** Đề cho dân số của hai tỉnh. Đề hỏi tổng dân số, làm tròn đến hàng trăm nghìn.

**Tìm cách giải.** Có hai cách: cộng chính xác rồi làm tròn tổng, hoặc làm tròn từng số rồi cộng. Ta thử cả hai cách rồi so sánh.

**Giải.**

Bài giải

Cách 1: tổng dân số của hai tỉnh là:
$$1\,234\,567+2\,345\,678=3\,580\,245\ \text{(người)}.$$
Chữ số hàng chục nghìn của tổng là $8$, và $8\geq5$ nên làm tròn tổng đến hàng trăm nghìn được $3\,600\,000$.

Cách 2: làm tròn từng số được $1\,234\,567\approx1\,200\,000$ và $2\,345\,678\approx2\,300\,000$. Cộng lại được $1\,200\,000+2\,300\,000=3\,500\,000$.

Đáp số: khoảng $3\,600\,000$ người (theo cách 1).

**Nhìn lại.** Hai cách cho hai kết quả khác nhau: $3\,600\,000$ và $3\,500\,000$. Tổng chính xác là $3\,580\,245$, gần $3\,600\,000$ hơn $3\,500\,000$. Vậy cách 1 (cộng chính xác rồi mới làm tròn) cho kết quả đúng hơn, vì làm tròn từng số làm sai số cộng dồn.
:::

## Dãy số tự nhiên

Các số $0$, $1$, $2$, $3$, $4$, $5$, $\ldots$ là các số tự nhiên. Khi viết các số tự nhiên theo thứ tự từ bé đến lớn, ta được dãy số tự nhiên: $0$; $1$; $2$; $3$; $4$; $\ldots$

:::theorem Dãy số tự nhiên
- Số tự nhiên bé nhất là $0$.
- Hai số tự nhiên liên tiếp hơn kém nhau $1$ đơn vị. Số liền sau của một số hơn số đó $1$ đơn vị; số liền trước kém $1$ đơn vị. Số $0$ không có số liền trước.
- Không có số tự nhiên lớn nhất.
:::

Vì sao không có số tự nhiên lớn nhất? Giả sử có số tự nhiên lớn nhất là $n$. Thêm $1$ vào $n$ thì được $n+1$, vẫn là số tự nhiên và lớn hơn $n$. Điều này mâu thuẫn, vậy không có số tự nhiên lớn nhất. Dù em có viết một số rất lớn, ví dụ $1\,000\,000$ hay $100\,000\,000$, luôn có số lớn hơn nó.

Em viết các số liên tiếp trong dãy.

:::example Các số liên tiếp
Viết $5$ số tự nhiên liên tiếp sau số $99\,998$.

**Lời giải.** Mỗi số liền sau hơn số trước $1$ đơn vị:
$$99\,998+1=99\,999,\quad 99\,999+1=100\,000,\quad 100\,000+1=100\,001,$$
$$100\,001+1=100\,002,\quad 100\,002+1=100\,003.$$
Vậy $5$ số cần viết là $99\,999$; $100\,000$; $100\,001$; $100\,002$; $100\,003$.
:::

**Kết nối.** Dãy số tự nhiên gồm tất cả các số em đã dùng để đếm, đọc, viết và so sánh. Làm tròn số là một cách chọn số tròn gần nhất trong dãy này.

:::example Khán giả cả mùa giải bóng đá
Lượt đi của mùa giải, sân vận động đón $248\,600$ khán giả. Lượt về đón $362\,400$ khán giả. Làm tròn mỗi số đến hàng trăm nghìn rồi ước lượng tổng số khán giả của cả mùa giải.

**Lời giải.** Số $248\,600$ có chữ số hàng chục nghìn là $4$, bé hơn $5$ nên làm tròn xuống thành $200\,000$.

Số $362\,400$ có chữ số hàng chục nghìn là $6$, lớn hơn $5$ nên làm tròn lên thành $400\,000$.

Tổng số khán giả của cả mùa giải khoảng:
$$200\,000+400\,000=600\,000\ (\text{khán giả}).$$

Vậy cả mùa giải có khoảng $600\,000$ khán giả.
:::

:::warning Những lỗi em hay gặp
- **Nhìn sai chữ số.** **Dòng sai** làm tròn $2\,467\,891$ đến hàng trăm nghìn được $2\,400\,000$. **Vì sao?** Em nhìn chữ số hàng trăm nghìn là $4$, trong khi phải nhìn chữ số hàng chục nghìn là $6$. **Sửa lại** $2\,500\,000$.
- **Quên đổi chữ số bên phải thành $0$.** **Dòng sai** làm tròn $468\,395$ đến hàng chục nghìn được $470\,395$. **Vì sao?** Các chữ số bên phải hàng làm tròn phải thành $0$. **Sửa lại** $470\,000$.
- **Nói có số tự nhiên lớn nhất.** **Dòng sai** số tự nhiên lớn nhất là $999\,999\,999$. **Vì sao?** Thêm $1$ vào số này được số lớn hơn. **Sửa lại** Không có số tự nhiên lớn nhất.
:::

## Thuật ngữ

:::terms
- làm tròn số | rounding
- hàng làm tròn | the place being rounded to
- số tròn trăm nghìn | a whole number of hundred thousands
- khoảng | approximately
- số tự nhiên | natural number
- dãy số tự nhiên | sequence of natural numbers
- số liền trước | the number before
- số liền sau | the number after
- tia số | number line
- số tự nhiên liên tiếp | consecutive natural numbers
:::

## Tóm tắt

- Làm tròn đến một hàng: nhìn chữ số ngay bên phải hàng đó. Bé hơn $5$ thì giữ nguyên; từ $5$ trở lên thì tăng $1$; các chữ số bên phải thành $0$.
- Nếu chữ số ngay bên phải là $5$, em làm tròn lên, kể cả khi số đã cho nằm đúng giữa.
- Dãy số tự nhiên: $0$; $1$; $2$; $3$; $\ldots$ Số tự nhiên bé nhất là $0$, hai số liên tiếp hơn kém $1$ đơn vị và không có số tự nhiên lớn nhất.
- Để làm tròn tổng, em tính tổng chính xác trước rồi mới làm tròn.

Làm tròn đến hàng trăm nghìn giúp em nói về số rất lớn một cách gọn. Em nhìn chữ số hàng chục nghìn để quyết định làm tròn lên hay xuống.

## Luyện tập

**Gợi ý cho bài đầu.** Em tìm hàng trăm nghìn rồi nhìn sang phải một hàng. Em thấy chữ số nào?

:::exercise
Làm tròn $5\,683\,200$ đến hàng trăm nghìn.

::hint
**Kiến thức:** nhìn chữ số hàng chục nghìn, ngay bên phải hàng trăm nghìn.

**Gợi ý các bước:**
1. Chỉ vào hàng trăm nghìn rồi đọc chữ số ngay bên phải.
2. So sánh chữ số hàng chục nghìn với $5$.

::solution
Để làm tròn $5\,683\,200$ đến hàng trăm nghìn, ta nhìn chữ số hàng trăm nghìn và chữ số ở hàng bên phải nó.

Chữ số hàng trăm nghìn là $6$, chữ số hàng chục nghìn là $8$.

Vì $8\geq5$ nên ta làm tròn lên: tăng $6$ lên $7$ và thay các chữ số bên phải bằng $0$.

Vậy số $5\,683\,200$ làm tròn đến hàng trăm nghìn là $5\,700\,000$.

**Đáp số.** $5\,700\,000$.
:::

:::exercise
Làm tròn $417\,305$ đến hàng trăm nghìn.

::hint
**Kiến thức:** chữ số hàng chục nghìn bé hơn $5$ thì giữ nguyên chữ số hàng trăm nghìn.

**Gợi ý các bước:**
1. Đọc lần lượt chữ số hàng trăm nghìn và hàng chục nghìn.
2. Làm tròn theo quy tắc.

::solution
Để làm tròn $417\,305$ đến hàng trăm nghìn, ta nhìn chữ số hàng trăm nghìn và chữ số hàng chục nghìn.

Chữ số hàng trăm nghìn là $4$, chữ số hàng chục nghìn là $1$.

Vì $1<5$ nên ta làm tròn xuống: giữ nguyên $4$ và thay các chữ số bên phải bằng $0$.

Vậy số $417\,305$ làm tròn đến hàng trăm nghìn là $400\,000$.

**Đáp số.** $400\,000$.
:::

:::exercise
Làm tròn $850\,000$ đến hàng trăm nghìn.

::hint
**Kiến thức:** chữ số bên phải đúng bằng $5$ thì làm tròn lên.

**Gợi ý các bước:**
1. Tìm chữ số hàng chục nghìn.
2. Chọn số tròn lớn hơn.

::solution
Để làm tròn $850\,000$ đến hàng trăm nghìn, ta nhìn chữ số hàng trăm nghìn và chữ số hàng chục nghìn.

Chữ số hàng trăm nghìn là $8$, chữ số hàng chục nghìn là $5$.

Vì $5\geq5$ nên ta làm tròn lên: tăng $8$ lên $9$ và thay các chữ số bên phải bằng $0$.

Vậy số $850\,000$ làm tròn đến hàng trăm nghìn là $900\,000$.

**Đáp số.** $900\,000$.
:::

:::exercise
Làm tròn $726\,481$ đến hàng nghìn, đến hàng chục nghìn và đến hàng trăm nghìn.

::hint
**Kiến thức:** mỗi lần em đều làm tròn từ số ban đầu.

**Gợi ý các bước:**
1. Làm tròn đến hàng nghìn.
2. Làm tròn đến hàng chục nghìn, rồi đến hàng trăm nghìn.

::solution
Ta làm tròn số $726\,481$ lần lượt đến từng hàng. Mỗi lần, ta nhìn chữ số ở hàng bên phải hàng cần làm tròn.

Làm tròn đến hàng nghìn: chữ số hàng nghìn là $6$, chữ số hàng trăm là $4$. Vì $4<5$ nên giữ nguyên $6$, được $726\,000$.

Làm tròn đến hàng chục nghìn: chữ số hàng chục nghìn là $2$, chữ số hàng nghìn là $6$. Vì $6\geq5$ nên tăng $2$ lên $3$, được $730\,000$.

Làm tròn đến hàng trăm nghìn: chữ số hàng trăm nghìn là $7$, chữ số hàng chục nghìn là $2$. Vì $2<5$ nên giữ nguyên $7$, được $700\,000$.

Vậy số $726\,481$ làm tròn đến hàng nghìn, hàng chục nghìn, hàng trăm nghìn lần lượt là $726\,000$, $730\,000$, $700\,000$.

**Đáp số.** $726\,000$; $730\,000$; $700\,000$.
:::

:::exercise
Một thành phố (số liệu giả định) có $3\,856\,000$ người. Hỏi thành phố có khoảng bao nhiêu người (làm tròn đến hàng trăm nghìn)?

::hint
**Kiến thức:** chữ số hàng chục nghìn quyết định làm tròn lên hay xuống.

**Gợi ý các bước:**
1. Em cần làm tròn đến hàng nào?
2. Tìm chữ số hàng trăm nghìn và hàng chục nghìn.
3. Làm tròn theo quy tắc.

::solution
Bài giải

Để làm tròn $3\,856\,000$ đến hàng trăm nghìn, ta nhìn chữ số hàng trăm nghìn và chữ số hàng chục nghìn.

Chữ số hàng trăm nghìn là $8$, chữ số hàng chục nghìn là $5$. Vì $5\geq5$ nên ta làm tròn lên: tăng $8$ lên $9$ và thay các chữ số bên phải bằng $0$.

Số người của thành phố khoảng:
$$3\,900\,000\ \text{(người)}.$$

Vậy thành phố có khoảng $3\,900\,000$ người.

**Đáp số.** Khoảng $3\,900\,000$ người.
:::

:::exercise
Hai trận đấu (số liệu giả định) có $41\,280$ khán giả và $57\,340$ khán giả. Hỏi cả hai trận có khoảng bao nhiêu khán giả (làm tròn đến hàng chục nghìn)?

::hint
**Kiến thức:** cộng chính xác trước, rồi làm tròn kết quả.

**Gợi ý các bước:**
1. Cộng số khán giả hai trận trước khi làm tròn.
2. Làm tròn tổng đến hàng chục nghìn.

::solution
Bài giải

Tổng số khán giả của cả hai trận là:
$$41\,280+57\,340=98\,620\ \text{(người)}.$$

Để làm tròn $98\,620$ đến hàng chục nghìn, ta nhìn chữ số hàng chục nghìn và chữ số hàng nghìn.

Chữ số hàng chục nghìn là $9$, chữ số hàng nghìn là $8$. Vì $8\geq5$ nên ta làm tròn lên: tăng $9$ lên $10$ (tức là $10$ chục nghìn) và thay các chữ số bên phải bằng $0$. Ta được $100\,000$.

Số khán giả khoảng:
$$100\,000\ \text{(người)}.$$

Vậy cả hai trận có khoảng $100\,000$ khán giả.

**Đáp số.** Khoảng $100\,000$ khán giả.
:::

:::exercise
Viết $6$ số tự nhiên liên tiếp sau số $999\,997$.

::hint
**Kiến thức:** mỗi số liền sau hơn số trước $1$ đơn vị.

**Gợi ý các bước:**
1. Viết số liền sau của $999\,997$.
2. Mỗi lần thêm $1$, em viết tiếp một số.

::solution
Số tự nhiên liền sau một số bằng số đó cộng thêm $1$. Ta lần lượt cộng thêm $1$ vào số $999\,997$.

Ta có $999\,997+1=999\,998$.

Tiếp theo $999\,998+1=999\,999$, rồi $999\,999+1=1\,000\,000$.

Tiếp tục: $1\,000\,000+1=1\,000\,001$, rồi $1\,000\,001+1=1\,000\,002$, rồi $1\,000\,002+1=1\,000\,003$.

Vậy $6$ số tự nhiên liên tiếp sau số $999\,997$ là $999\,998$; $999\,999$; $1\,000\,000$; $1\,000\,001$; $1\,000\,002$; $1\,000\,003$.

**Đáp số.** $999\,998$; $999\,999$; $1\,000\,000$; $1\,000\,001$; $1\,000\,002$; $1\,000\,003$.
:::

:::exercise
Em hãy nhớ lại bài so sánh các số có nhiều chữ số. So sánh $2\,467\,891$ với số làm tròn của nó đến hàng trăm nghìn. Số làm tròn lớn hơn hay bé hơn số ban đầu?

::hint
**Kiến thức:** từ trái sang phải, tìm cặp chữ số đầu tiên khác nhau.

**Gợi ý các bước:**
1. Viết số làm tròn của $2\,467\,891$ đến hàng trăm nghìn.
2. So sánh hai số.

::solution
Trước hết ta làm tròn $2\,467\,891$ đến hàng trăm nghìn. Chữ số hàng trăm nghìn là $4$, chữ số hàng chục nghìn là $6\geq5$ nên tăng $4$ lên $5$. Số làm tròn là $2\,500\,000$.

Bây giờ ta so sánh $2\,467\,891$ và $2\,500\,000$. Hai số đều có bảy chữ số.

Hàng triệu: $2=2$.

Hàng trăm nghìn: $4<5$.

Do đó $2\,467\,891<2\,500\,000$.

Vậy số làm tròn $2\,500\,000$ lớn hơn số ban đầu $2\,467\,891$.

**Đáp số.** Số làm tròn $2\,500\,000$ lớn hơn số ban đầu.
:::

:::exercise
Nam làm tròn $3\,548\,200$ đến hàng trăm nghìn được $3\,600\,000$. Em hãy kiểm tra kết quả của Nam. Nếu sai, em hãy sửa lại.

::hint
**Kiến thức:** nhìn chữ số ở hàng chục nghìn, ngay bên phải hàng trăm nghìn.

**Gợi ý các bước:**
1. Nam đã nhìn đúng chữ số hàng chục nghìn chưa?
2. Làm tròn lại cho đúng.

::solution
Ta làm tròn lại $3\,548\,200$ đến hàng trăm nghìn.

Chữ số hàng trăm nghìn là $5$, chữ số hàng chục nghìn là $4$.

Vì $4<5$ nên ta làm tròn xuống: giữ nguyên $5$ và thay các chữ số bên phải bằng $0$. Ta được $3\,500\,000$.

Kết quả của Nam là $3\,600\,000\ne3\,500\,000$ nên Nam sai. Nam đã nhìn chữ số hàng nghìn là $8$ (thay vì chữ số hàng chục nghìn là $4$) nên làm tròn lên sai.

Vậy Nam làm sai; kết quả đúng là $3\,500\,000$.

**Đáp số.** Nam sai; kết quả đúng là $3\,500\,000$.
:::

:::exercise Thử thách
Tìm số tự nhiên có sáu chữ số bé nhất và lớn nhất mà khi làm tròn đến hàng trăm nghìn thì được $500\,000$.

::hint
**Kiến thức:** các số làm tròn thành $500\,000$ có chữ số hàng chục nghìn thỏa mãn quy tắc.

**Gợi ý các bước:**
1. Với chữ số hàng trăm nghìn là $4$, số bé nhất nào làm tròn lên?
2. Với chữ số hàng trăm nghìn là $5$, số lớn nhất nào làm tròn xuống?

::solution
Ta tìm các số tự nhiên có sáu chữ số mà khi làm tròn đến hàng trăm nghìn thì được $500\,000$.

Số bé nhất: số đó bắt đầu bằng chữ số $4$ ở hàng trăm nghìn và phải làm tròn lên $5$, nên chữ số hàng chục nghìn phải từ $5$ trở lên. Số bé nhất là $450\,000$.

Số lớn nhất: số đó bắt đầu bằng chữ số $5$ ở hàng trăm nghìn và phải làm tròn xuống, nên chữ số hàng chục nghìn phải bé hơn $5$. Số lớn nhất là $549\,999$.

*Thử lại.* Số $449\,999$ làm tròn thành $400\,000$ và số $550\,000$ làm tròn thành $600\,000$, đều khác $500\,000$. Vậy không có số nào bé hơn $450\,000$ hay lớn hơn $549\,999$ thỏa mãn.

Vậy số bé nhất là $450\,000$ và số lớn nhất là $549\,999$.

**Đáp số.** $450\,000$ và $549\,999$.
:::

## Kiểm tra mini

:::quiz
::mc TH
Làm tròn $2\,467\,891$ đến hàng trăm nghìn được
A. $2\,400\,000$.
B. $2\,470\,000$.
C. $2\,000\,000$.
D. $2\,500\,000$.
::key D
Chữ số hàng chục nghìn là $6\geq5$ nên tăng chữ số hàng trăm nghìn $4$ lên $5$: $2\,500\,000$. Phương án A nhìn sai chữ số, phương án B làm tròn đến hàng chục nghìn, phương án C làm tròn đến hàng triệu.

::mc TH
Làm tròn $468\,395$ đến hàng chục nghìn được
A. $470\,000$.
B. $468\,000$.
C. $460\,000$.
D. $500\,000$.
::key A
Chữ số hàng nghìn là $8\geq5$ nên tăng chữ số hàng chục nghìn $6$ lên $7$: $470\,000$. Phương án B làm tròn đến hàng nghìn, phương án C làm tròn xuống sai, phương án D làm tròn đến hàng trăm nghìn.

::mc NB
Số liền trước của $100\,000$ là
A. $100\,001$.
B. $99\,999$.
C. $99\,000$.
D. $90\,000$.
::key B
Số liền trước kém số đó $1$ đơn vị: $100\,000-1=99\,999$. Phương án A là số liền sau, phương án C và D sai giá trị.

::mc TH
Phát biểu nào sau đây đúng?
A. Số tự nhiên lớn nhất là $999\,999$.
B. Số $0$ không phải là số tự nhiên.
C. Không có số tự nhiên lớn nhất.
D. Số tự nhiên bé nhất là $1$.
::key C
Thêm $1$ vào bất kì số tự nhiên nào cũng được số tự nhiên lớn hơn, nên không có số tự nhiên lớn nhất. Số $0$ là số tự nhiên bé nhất.

::tf TH TH TH TH
Em xét số $3\,548\,200$.
a) Làm tròn đến hàng trăm nghìn được $3\,500\,000$.
b) Làm tròn đến hàng chục nghìn được $3\,540\,000$.
c) Làm tròn đến hàng triệu được $3\,000\,000$.
d) Làm tròn đến hàng nghìn được $3\,549\,000$.
::key Đ S S S
a) Đúng: chữ số hàng chục nghìn là $4<5$. b) Sai: chữ số hàng nghìn là $8\geq5$ nên được $3\,550\,000$. c) Sai: chữ số hàng trăm nghìn là $5\geq5$ nên được $4\,000\,000$. d) Sai: chữ số hàng trăm là $2<5$ nên được $3\,548\,000$.

::sa TH
Làm tròn $749\,999$ đến hàng trăm nghìn được số có chữ số hàng trăm nghìn là chữ số nào?
::key 7
Chữ số hàng chục nghìn là $4<5$ nên giữ nguyên chữ số $7$, được $700\,000$.

::sa TH
Số liền sau của $4\,999\,999$ có bao nhiêu chữ số $0$?
::key 6
Số liền sau là $5\,000\,000$, có sáu chữ số $0$.

::sa TH
Một bài hát thiếu nhi có $1\,260\,000$ lượt nghe. Bạn Lan làm tròn đến hàng trăm nghìn rồi viết lên báo tường: "Khoảng … trăm nghìn lượt nghe". Hỏi số cần điền vào chỗ chấm là số nào?
::key 13
Chữ số hàng chục nghìn là $6$ nên làm tròn lên, được $1\,300\,000$. Số này gồm $13$ trăm nghìn. Số cần điền là $13$.
:::
