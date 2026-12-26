---
title: Phép cộng và phép trừ phân số
description: Cộng, trừ hai phân số cùng mẫu và khác mẫu, tìm số đối của một phân số, dùng tính chất của phép cộng và quy tắc dấu ngoặc để tính nhanh.
minutes: 30
---

:::goals
- Cộng được hai phân số cùng mẫu và hai phân số khác mẫu.
- Tìm được số đối của một phân số và đổi phép trừ thành phép cộng với số đối.
- Dùng tính chất giao hoán, kết hợp và quy tắc dấu ngoặc để tính hợp lí.
- Giải được bài toán thực tế có cộng, trừ phân số và hỗn số.
:::

Bình đang có $\dfrac{1}{3}$ lít nước cam. Bạn rót thêm $\dfrac{1}{4}$ lít. Một bạn đoán trong bình bây giờ có $\dfrac{2}{7}$ lít. Bạn có thể kiểm tra dự đoán ấy mà chưa cần tính tổng không?

**Khoan tính tổng.** Sau khi rót thêm, lượng nước cam phải lớn hơn $\dfrac{1}{3}$ lít. Hãy viết lượng nước ban đầu và lượng nước bạn vừa đoán dưới dạng hai phân số có mẫu là hai mươi mốt.

$\dfrac{2}{7}=\dfrac{6}{21}<\dfrac{7}{21}=\dfrac{1}{3}$. Vậy $\dfrac{2}{7}$ lít còn ít hơn lượng nước ban đầu. Ta có thể loại đáp số ấy ngay.

**Vì sao cộng hai tử và cộng hai mẫu lại sai?** Một phần ba lít và một phần tư lít là hai lượng khác nhau. Nếu gọi cả hai là “một phần” rồi đếm thành “hai phần”, ta vẫn chưa biết mỗi phần lớn bao nhiêu. Muốn đếm chung, mình cần một đơn vị đo chung.

Hãy tưởng tượng bình có vạch chia mỗi $\dfrac{1}{12}$ lít. Lượng nước lúc đầu chiếm 4 khoảng vì $\dfrac{1}{3}=\dfrac{4}{12}$. Lượng rót thêm chiếm 3 khoảng vì $\dfrac{1}{4}=\dfrac{3}{12}$. Cả hai lần ta đều đếm theo cùng một cỡ, mỗi khoảng là $\dfrac{1}{12}$ lít.

$\dfrac{1}{3}+\dfrac{1}{4}=\dfrac{4}{12}+\dfrac{3}{12}=\dfrac{7}{12}$ lít.

Thử rót ra đúng $\dfrac{1}{4}$ lít vừa thêm. Ta còn $\dfrac{7}{12}-\dfrac{3}{12}=\dfrac{4}{12}$ lít, đúng bằng $\dfrac{1}{3}$ lít ban đầu.

**Đến lượt bạn.** Bình có $\dfrac{1}{2}$ lít nước, bạn rót thêm $\dfrac{1}{3}$ lít. Chưa tính tổng, bạn có thể loại ngay đáp số $\dfrac{2}{5}$ lít bằng cách nào?

**Đối chiếu sau khi thử.** $\dfrac{2}{5}<\dfrac{1}{2}$ nên không thể đúng. Tính theo từng $\dfrac{1}{6}$ lít, bạn được $\dfrac{3}{6}+\dfrac{2}{6}=\dfrac{5}{6}$ lít.

## Cộng hai phân số cùng mẫu

Khi hai phân số cùng mẫu, các phần có cùng kích thước. $\dfrac{2}{7}$ là $2$ phần, $\dfrac{3}{7}$ là $3$ phần, mỗi phần đều là một phần bảy. Gộp lại được $5$ phần như thế, tức là $\dfrac{5}{7}$.

:::theorem Cộng hai phân số cùng mẫu
Muốn cộng hai phân số có cùng mẫu, ta cộng các tử và giữ nguyên mẫu:
$$\dfrac{a}{m}+\dfrac{b}{m}=\dfrac{a+b}{m}.$$
:::

Quy tắc này đúng cả khi tử là số âm, vì khi đó ta cộng hai số nguyên. Ví dụ $\dfrac{-5}{9}+\dfrac{2}{9}=\dfrac{-5+2}{9}=\dfrac{-3}{9}=\dfrac{-1}{3}$. Kết quả nên được rút gọn về tối giản.

## Cộng hai phân số khác mẫu

Viết lại phép đo ở bình nước cam bằng kí hiệu toán học. Chia mỗi lít thành mười hai phần bằng nhau chính là cách **quy đồng mẫu** trong ví dụ này.
$$\dfrac13+\dfrac14=\dfrac{4}{12}+\dfrac{3}{12}=\dfrac{7}{12}.$$

Trong bình có $\dfrac{7}{12}$ lít nước cam, nhiều hơn mỗi lần rót. Kết quả này hợp lí.

![Ba thanh cùng chia thành 12 phần bằng nhau. Bốn phần màu xanh và ba phần màu cam hợp thành bảy phần mười hai.](/assets/img/lesson-figures/fraction-addition.svg)

:::theorem Cộng hai phân số khác mẫu
Muốn cộng hai phân số không cùng mẫu, ta viết chúng dưới dạng hai phân số có cùng một mẫu dương rồi cộng các tử và giữ nguyên mẫu chung.
:::

## Tính chất của phép cộng và số đối

Phép cộng phân số có đủ các tính chất như phép cộng số nguyên: **giao hoán** $\dfrac{a}{b}+\dfrac{c}{d}=\dfrac{c}{d}+\dfrac{a}{b}$, **kết hợp**, và **cộng với số $0$** không làm thay đổi phân số. Nhờ đó, khi cộng nhiều phân số, ta được đổi chỗ và nhóm những phân số "hợp nhau" lại.

:::definition Số đối của một phân số
Hai phân số được gọi là **đối nhau** nếu tổng của chúng bằng $0$. Số đối của phân số $\dfrac{a}{b}$ kí hiệu là $-\dfrac{a}{b}$, và
$$-\dfrac{a}{b}=\dfrac{-a}{b}=\dfrac{a}{-b}.$$
:::

Ví dụ: số đối của $\dfrac{3}{5}$ là $\dfrac{-3}{5}$, vì $\dfrac35+\dfrac{-3}{5}=\dfrac{0}{5}=0$. Trên trục số, hai số đối nhau nằm về hai phía của điểm $0$ và cách đều điểm $0$, giống hệt như với số nguyên.

## Phép trừ phân số

Với số nguyên, ta đã biết trừ là cộng với số đối. Phân số cũng vậy.

:::theorem Quy tắc trừ hai phân số
Muốn trừ một phân số cho một phân số, ta cộng số bị trừ với **số đối** của số trừ:
$$\dfrac{a}{b}-\dfrac{c}{d}=\dfrac{a}{b}+\left(-\dfrac{c}{d}\right).$$
:::

Quy tắc dấu ngoặc cũng giữ nguyên: bỏ ngoặc có dấu "$-$" đằng trước thì đổi dấu tất cả các số hạng trong ngoặc. Như vậy, mọi điều bạn đã học về cộng, trừ số nguyên đều dùng lại được. Cái mới duy nhất là bước quy đồng mẫu.

:::tip Ba bước khi cộng, trừ phân số
1. Đưa các phân số về mẫu dương.
2. Quy đồng mẫu (nếu khác mẫu), dùng BCNN của các mẫu.
3. Cộng, trừ các tử như cộng, trừ số nguyên, rồi rút gọn kết quả.
:::

## Ví dụ

Ta bắt đầu với hai phân số cùng mẫu.

:::example Cộng hai phân số cùng mẫu
Tính:

a) $\dfrac{-5}{9}+\dfrac{2}{9}$;

b) $\dfrac{7}{12}+\dfrac{-11}{12}$.

**Lời giải.**

a) Hai phân số có cùng mẫu $9$. Ta cộng hai tử và giữ nguyên mẫu:
$$\dfrac{-5}{9}+\dfrac{2}{9}=\dfrac{-5+2}{9}=\dfrac{-3}{9}=\dfrac{-1}{3}.$$

b) Tương tự, ta có
$$\dfrac{7}{12}+\dfrac{-11}{12}=\dfrac{7+(-11)}{12}=\dfrac{-4}{12}=\dfrac{-1}{3}.$$

Vậy cả hai tổng đều bằng $\dfrac{-1}{3}$.
:::

Khi khác mẫu, việc đầu tiên là quy đồng.

:::example Cộng hai phân số khác mẫu
Tính:

a) $\dfrac{-3}{4}+\dfrac{5}{6}$;

b) $\dfrac{2}{-5}+\dfrac{-3}{10}$.

**Lời giải.**

a) Ta có $\text{BCNN}(4, 6)=12$. Quy đồng mẫu rồi cộng:
$$\dfrac{-3}{4}+\dfrac{5}{6}=\dfrac{-9}{12}+\dfrac{10}{12}=\dfrac{1}{12}.$$

b) Trước hết đưa về mẫu dương: $\dfrac{2}{-5}=\dfrac{-2}{5}$. Ta có $\text{BCNN}(5, 10)=10$, nên
$$\dfrac{-2}{5}+\dfrac{-3}{10}=\dfrac{-4}{10}+\dfrac{-3}{10}=\dfrac{-7}{10}.$$

Vậy a) $\dfrac{1}{12}$; b) $\dfrac{-7}{10}$.
:::

Bạn hãy đổi phép trừ thành phép cộng với số đối và viết rõ bước này trong những bài đầu tiên.

:::example Trừ hai phân số
Tính:

a) $\dfrac{1}{3}-\dfrac{5}{6}$;

b) $\dfrac{-2}{5}-\left(\dfrac{-3}{4}\right)$.

**Lời giải.**

a) Ta có
$$\dfrac{1}{3}-\dfrac{5}{6}=\dfrac{1}{3}+\dfrac{-5}{6}=\dfrac{2}{6}+\dfrac{-5}{6}=\dfrac{-3}{6}=\dfrac{-1}{2}.$$

b) Số đối của $\dfrac{-3}{4}$ là $\dfrac{3}{4}$. Do đó
$$\dfrac{-2}{5}-\left(\dfrac{-3}{4}\right)=\dfrac{-2}{5}+\dfrac{3}{4}=\dfrac{-8}{20}+\dfrac{15}{20}=\dfrac{7}{20}.$$

Vậy a) $\dfrac{-1}{2}$; b) $\dfrac{7}{20}$.
:::

Với nhiều phân số, bạn hãy tìm những cặp cùng mẫu hoặc đối nhau trước khi quy đồng tất cả.

:::example Tính một cách hợp lí
Tính:

a) $\dfrac{-5}{7}+\dfrac{3}{8}+\dfrac{5}{7}+\dfrac{-11}{8}$;

b) $\left(\dfrac{2}{3}-\dfrac{5}{11}\right)-\left(\dfrac{-1}{3}+\dfrac{6}{11}\right)$.

**Lời giải.**

a) Dùng tính chất giao hoán và kết hợp, ta nhóm các phân số cùng mẫu:
$$\begin{aligned}
\dfrac{-5}{7}+\dfrac{3}{8}+\dfrac{5}{7}+\dfrac{-11}{8}&=\left(\dfrac{-5}{7}+\dfrac{5}{7}\right)+\left(\dfrac{3}{8}+\dfrac{-11}{8}\right)\\
&=0+\dfrac{-8}{8}\\
&=-1.
\end{aligned}$$

b) Bỏ dấu ngoặc: ngoặc thứ nhất giữ nguyên dấu, ngoặc thứ hai có dấu "$-$" đằng trước nên đổi dấu các số hạng:
$$\begin{aligned}
\left(\dfrac{2}{3}-\dfrac{5}{11}\right)-\left(\dfrac{-1}{3}+\dfrac{6}{11}\right)&=\dfrac{2}{3}-\dfrac{5}{11}+\dfrac{1}{3}-\dfrac{6}{11}\\
&=\left(\dfrac{2}{3}+\dfrac{1}{3}\right)-\left(\dfrac{5}{11}+\dfrac{6}{11}\right)\\
&=1-1\\
&=0.
\end{aligned}$$

Vậy a) $-1$; b) $0$.

**Nhận xét.** Nếu quy đồng cả bốn phân số ở câu a) với mẫu $56$, ta vẫn ra $-1$ nhưng mất nhiều công hơn hẳn.
:::

Cuối cùng là một bài toán chi tiêu, nơi phân số giúp ta nhìn tổng thể.

:::example Tiền tiêu vặt của Hà
Tháng này, Hà dùng $\dfrac25$ số tiền tiêu vặt để mua sách và $\dfrac14$ số tiền để ăn sáng. Hỏi Hà còn lại bao nhiêu phần số tiền tiêu vặt?

**Lời giải.**

*Hiểu đề.* Coi toàn bộ số tiền tiêu vặt là $1$. Hà đã chi hai khoản là $\dfrac25$ và $\dfrac14$. Cần tìm phần còn lại.

*Tìm cách giải.* Lấy $1$ trừ đi hai khoản đã chi. Ba số có mẫu $1$; $5$; $4$, mẫu chung là $20$.

*Giải.* Phần tiền còn lại là
$$\begin{aligned}
1-\dfrac{2}{5}-\dfrac{1}{4}&=\dfrac{20}{20}-\dfrac{8}{20}-\dfrac{5}{20}\\
&=\dfrac{20-8-5}{20}\\
&=\dfrac{7}{20}.
\end{aligned}$$

Vậy Hà còn lại $\dfrac{7}{20}$ số tiền tiêu vặt.

*Nhìn lại.* Nếu tiền tiêu vặt của Hà là $200$ nghìn đồng thì sao? Khi đó $\dfrac{1}{20}$ là $10$ nghìn đồng, và Hà còn $70$ nghìn đồng. Phân số cho ta câu trả lời đúng với mọi mức tiền; con số cụ thể chỉ cần thay vào ở bước cuối.
:::

:::warning Những chỗ hay nhầm
- **Cộng tử với tử, mẫu với mẫu.** **Dòng sai** $\dfrac13+\dfrac14=\dfrac27$. **Vì sao?** Kết quả còn nhỏ hơn $\dfrac13$ dù vừa rót thêm nước. Một phần ba lít và một phần tư lít có kích thước khác nhau. **Sửa lại** $\dfrac13+\dfrac14=\dfrac{4}{12}+\dfrac{3}{12}=\dfrac{7}{12}$.
- **Quên đổi dấu khi trừ số âm.** **Dòng sai** $\dfrac{-2}{5}-\left(\dfrac{-3}{4}\right)=\dfrac{-2}{5}-\dfrac{3}{4}$. **Vì sao?** Trừ $\dfrac{-3}{4}$ là cộng với số đối của nó, tức là cộng $\dfrac34$. **Sửa lại** $\dfrac{-2}{5}+\dfrac34=\dfrac{7}{20}$.
- **Quy đồng mà quên nhân tử.** **Dòng sai** $\dfrac{-3}{4}+\dfrac56=\dfrac{-3}{12}+\dfrac{5}{12}$. **Vì sao?** Khi nhân mẫu với thừa số phụ thì tử cũng phải nhân. **Sửa lại** $\dfrac{-9}{12}+\dfrac{10}{12}$.
- **Không rút gọn kết quả.** **Dòng sai** để đáp số là $\dfrac{-4}{12}$. **Vì sao?** Đáp số nên viết ở dạng tối giản để dễ đọc và dễ so sánh. **Sửa lại** $\dfrac{-4}{12}=\dfrac{-1}{3}$.
:::

## Thuật ngữ

:::terms
- phép cộng phân số | addition of fractions
- phép trừ phân số | subtraction of fractions
- cùng mẫu | same denominator
- khác mẫu | different denominators
- quy đồng mẫu | finding a common denominator
- số đối | opposite number
- tính chất giao hoán | commutative property
- tính chất kết hợp | associative property
- quy tắc dấu ngoặc | bracket rule
:::

## Tóm tắt

- Cùng mẫu: $\dfrac{a}{m}+\dfrac{b}{m}=\dfrac{a+b}{m}$.
- Khác mẫu: quy đồng về cùng một mẫu dương rồi cộng các tử.
- Phép cộng phân số có tính giao hoán, kết hợp; cộng với $0$ không đổi.
- Số đối của $\dfrac{a}{b}$ là $-\dfrac{a}{b}=\dfrac{-a}{b}$; hai số đối nhau có tổng bằng $0$.
- Trừ là cộng với số đối: $\dfrac{a}{b}-\dfrac{c}{d}=\dfrac{a}{b}+\left(-\dfrac{c}{d}\right)$; quy tắc dấu ngoặc giữ nguyên như với số nguyên.

Trong bình có $\dfrac{7}{12}$ lít nước cam. Ta đã loại được dự đoán $\dfrac27$ lít ngay từ đầu vì lượng nước phải tăng sau khi rót thêm. Khi cộng hai phân số dương, hãy kiểm tra xem tổng có lớn hơn từng số hạng không. Bài sau, ta học [phép nhân và phép chia phân số](lesson:g6-multiply-divide-fractions).

## Luyện tập

**Gợi ý cho bài đầu.** Hãy tìm các mẫu số âm. Với mỗi phân số như vậy, bạn cần đổi dấu những gì để mẫu dương mà giá trị phân số vẫn giữ nguyên?

:::exercise
Tính:

a) $\dfrac{3}{11}+\dfrac{-8}{11}$;

b) $\dfrac{-7}{15}+\dfrac{-4}{15}$;

c) $\dfrac{5}{-9}+\dfrac{2}{9}$.

::hint
**Kiến thức:** $\dfrac{a}{m}+\dfrac{b}{m}=\dfrac{a+b}{m}$.

**Gợi ý các bước:**
1. Đưa về mẫu dương nếu cần.
2. Cộng hai tử, giữ nguyên mẫu, rút gọn.

::solution
a) Ta có $\dfrac{3}{11}+\dfrac{-8}{11}=\dfrac{3+(-8)}{11}=\dfrac{-5}{11}$.

b) Ta có $\dfrac{-7}{15}+\dfrac{-4}{15}=\dfrac{(-7)+(-4)}{15}=\dfrac{-11}{15}$.

c) Ta có $\dfrac{5}{-9}=\dfrac{-5}{9}$, nên
$$\dfrac{-5}{9}+\dfrac{2}{9}=\dfrac{-5+2}{9}=\dfrac{-3}{9}=\dfrac{-1}{3}.$$

Vậy kết quả lần lượt là $\dfrac{-5}{11}$; $\dfrac{-11}{15}$; $\dfrac{-1}{3}$.

**Đáp số.** a) $\dfrac{-5}{11}$; b) $\dfrac{-11}{15}$; c) $\dfrac{-1}{3}$.
:::

:::exercise
Tính:

a) $\dfrac{2}{3}+\dfrac{-1}{4}$;

b) $\dfrac{-5}{6}+\dfrac{4}{9}$;

c) $\dfrac{-3}{8}+\dfrac{-5}{12}$.

::hint
**Kiến thức:** khác mẫu thì quy đồng mẫu bằng BCNN rồi cộng các tử.

**Gợi ý các bước:**
1. Tìm BCNN của hai mẫu.
2. Quy đồng, cộng hai tử.

::solution
a) Ta có $\text{BCNN}(3, 4)=12$, nên
$$\dfrac{2}{3}+\dfrac{-1}{4}=\dfrac{8}{12}+\dfrac{-3}{12}=\dfrac{5}{12}.$$

b) Ta có $\text{BCNN}(6, 9)=18$, nên
$$\dfrac{-5}{6}+\dfrac{4}{9}=\dfrac{-15}{18}+\dfrac{8}{18}=\dfrac{-7}{18}.$$

c) Ta có $\text{BCNN}(8, 12)=24$, nên
$$\dfrac{-3}{8}+\dfrac{-5}{12}=\dfrac{-9}{24}+\dfrac{-10}{24}=\dfrac{-19}{24}.$$

Vậy kết quả lần lượt là $\dfrac{5}{12}$; $\dfrac{-7}{18}$; $\dfrac{-19}{24}$.

**Đáp số.** a) $\dfrac{5}{12}$; b) $\dfrac{-7}{18}$; c) $\dfrac{-19}{24}$.
:::

:::exercise
Tìm số đối của mỗi số sau: $\dfrac{4}{7}$; $\dfrac{-5}{9}$; $\dfrac{3}{-8}$; $0$.

::hint
**Kiến thức:** số đối của $\dfrac{a}{b}$ là $\dfrac{-a}{b}$; hai số đối nhau có tổng bằng $0$.

**Gợi ý các bước:**
1. Đưa phân số về mẫu dương.
2. Đổi dấu tử.

::solution
Số đối của $\dfrac{4}{7}$ là $\dfrac{-4}{7}$.

Số đối của $\dfrac{-5}{9}$ là $\dfrac{5}{9}$.

Ta có $\dfrac{3}{-8}=\dfrac{-3}{8}$, nên số đối của nó là $\dfrac{3}{8}$.

Số đối của $0$ là $0$.

Vậy các số đối lần lượt là $\dfrac{-4}{7}$; $\dfrac{5}{9}$; $\dfrac{3}{8}$; $0$.

**Đáp số.** $\dfrac{-4}{7}$; $\dfrac{5}{9}$; $\dfrac{3}{8}$; $0$.
:::

:::exercise
Tính:

a) $\dfrac{3}{4}-\dfrac{5}{6}$;

b) $\dfrac{-2}{9}-\dfrac{1}{6}$;

c) $\dfrac{1}{2}-\left(\dfrac{-2}{3}\right)$.

::hint
**Kiến thức:** $\dfrac{a}{b}-\dfrac{c}{d}=\dfrac{a}{b}+\left(-\dfrac{c}{d}\right)$.

**Gợi ý các bước:**
1. Đổi phép trừ thành phép cộng với số đối.
2. Quy đồng mẫu rồi cộng.

::solution
a) Ta có $\text{BCNN}(4, 6)=12$, nên
$$\dfrac{3}{4}-\dfrac{5}{6}=\dfrac{9}{12}+\dfrac{-10}{12}=\dfrac{-1}{12}.$$

b) Ta có $\text{BCNN}(9, 6)=18$, nên
$$\dfrac{-2}{9}-\dfrac{1}{6}=\dfrac{-4}{18}+\dfrac{-3}{18}=\dfrac{-7}{18}.$$

c) Số đối của $\dfrac{-2}{3}$ là $\dfrac23$, nên
$$\dfrac{1}{2}-\left(\dfrac{-2}{3}\right)=\dfrac{1}{2}+\dfrac{2}{3}=\dfrac{3}{6}+\dfrac{4}{6}=\dfrac{7}{6}.$$

Vậy kết quả lần lượt là $\dfrac{-1}{12}$; $\dfrac{-7}{18}$; $\dfrac{7}{6}$.

**Đáp số.** a) $\dfrac{-1}{12}$; b) $\dfrac{-7}{18}$; c) $\dfrac{7}{6}$.
:::

:::exercise
Tính một cách hợp lí:

a) $\dfrac{-3}{7}+\dfrac{5}{13}+\dfrac{-4}{7}$;

b) $\left(\dfrac{7}{10}-\dfrac{3}{8}\right)-\left(\dfrac{7}{10}-\dfrac{5}{8}\right)$.

::hint
**Kiến thức:** tính chất giao hoán, kết hợp; quy tắc dấu ngoặc.

**Gợi ý các bước:**
1. Câu a): nhóm hai phân số cùng mẫu $7$.
2. Câu b): bỏ ngoặc rồi nhóm các số đối nhau.

::solution
a) Ta nhóm hai phân số có mẫu $7$:
$$\begin{aligned}
\dfrac{-3}{7}+\dfrac{5}{13}+\dfrac{-4}{7}&=\left(\dfrac{-3}{7}+\dfrac{-4}{7}\right)+\dfrac{5}{13}\\
&=-1+\dfrac{5}{13}\\
&=\dfrac{-13}{13}+\dfrac{5}{13}=\dfrac{-8}{13}.
\end{aligned}$$

b) Ngoặc thứ hai có dấu "$-$" đằng trước nên khi bỏ ngoặc ta đổi dấu:
$$\begin{aligned}
\left(\dfrac{7}{10}-\dfrac{3}{8}\right)-\left(\dfrac{7}{10}-\dfrac{5}{8}\right)&=\dfrac{7}{10}-\dfrac{3}{8}-\dfrac{7}{10}+\dfrac{5}{8}\\
&=\left(\dfrac{7}{10}-\dfrac{7}{10}\right)+\left(\dfrac{5}{8}-\dfrac{3}{8}\right)\\
&=0+\dfrac{2}{8}=\dfrac{1}{4}.
\end{aligned}$$

Vậy a) $\dfrac{-8}{13}$; b) $\dfrac{1}{4}$.

**Đáp số.** a) $\dfrac{-8}{13}$; b) $\dfrac{1}{4}$.
:::

:::exercise
Tìm $x$, biết:

a) $x+\dfrac{1}{4}=\dfrac{-2}{3}$;

b) $\dfrac{3}{5}-x=\dfrac{-1}{10}$.

::hint
**Kiến thức:** số hạng chưa biết bằng tổng trừ số hạng đã biết; số trừ bằng số bị trừ trừ đi hiệu.

**Gợi ý các bước:**
1. Viết phép tính tìm $x$.
2. Quy đồng mẫu rồi tính.

::solution
a) Ta có $x+\dfrac{1}{4}=\dfrac{-2}{3}$, nên
$$x=\dfrac{-2}{3}-\dfrac{1}{4}=\dfrac{-8}{12}+\dfrac{-3}{12}=\dfrac{-11}{12}.$$

b) Ta có $\dfrac{3}{5}-x=\dfrac{-1}{10}$. Số trừ bằng số bị trừ trừ đi hiệu, nên
$$x=\dfrac{3}{5}-\left(\dfrac{-1}{10}\right)=\dfrac{6}{10}+\dfrac{1}{10}=\dfrac{7}{10}.$$

Thử lại: $\dfrac{3}{5}-\dfrac{7}{10}=\dfrac{6}{10}-\dfrac{7}{10}=\dfrac{-1}{10}$, đúng.

Vậy a) $x=\dfrac{-11}{12}$; b) $x=\dfrac{7}{10}$.

**Đáp số.** a) $x=\dfrac{-11}{12}$; b) $x=\dfrac{7}{10}$.
:::

:::exercise
Một gia đình dùng nước trong bể. Ngày thứ nhất dùng hết $\dfrac{1}{3}$ bể, ngày thứ hai dùng hết $\dfrac{2}{5}$ bể. Hỏi sau hai ngày, gia đình đã dùng bao nhiêu phần bể nước và trong bể còn lại bao nhiêu phần?

::hint
**Kiến thức:** coi cả bể là $1$; cộng hai phần đã dùng, rồi lấy $1$ trừ đi.

**Gợi ý các bước:**
1. Tính $\dfrac13+\dfrac25$.
2. Lấy $1$ trừ kết quả vừa tìm.

::solution
Phần nước đã dùng trong hai ngày là
$$\dfrac{1}{3}+\dfrac{2}{5}=\dfrac{5}{15}+\dfrac{6}{15}=\dfrac{11}{15}\ (\text{bể}).$$

Phần nước còn lại trong bể là
$$1-\dfrac{11}{15}=\dfrac{15}{15}-\dfrac{11}{15}=\dfrac{4}{15}\ (\text{bể}).$$

Vậy sau hai ngày, gia đình đã dùng $\dfrac{11}{15}$ bể nước và trong bể còn lại $\dfrac{4}{15}$ bể.

**Đáp số.** Đã dùng $\dfrac{11}{15}$ bể; còn $\dfrac{4}{15}$ bể.
:::

:::exercise
Một tấm vải dài $5\dfrac{1}{2}$ m. Người ta cắt lần thứ nhất $1\dfrac{3}{4}$ m, lần thứ hai $2\dfrac{1}{3}$ m. Hỏi tấm vải còn lại dài bao nhiêu mét?

::hint
**Kiến thức:** đổi hỗn số thành phân số; mẫu chung của $2$; $4$; $3$ là $12$.

**Gợi ý các bước:**
1. Đổi ba hỗn số thành phân số.
2. Lấy độ dài ban đầu trừ đi hai đoạn đã cắt.

::solution
Đổi các hỗn số thành phân số:
$$5\dfrac{1}{2}=\dfrac{11}{2},\qquad 1\dfrac{3}{4}=\dfrac{7}{4},\qquad 2\dfrac{1}{3}=\dfrac{7}{3}.$$

Độ dài tấm vải còn lại là
$$\begin{aligned}
\dfrac{11}{2}-\dfrac{7}{4}-\dfrac{7}{3}&=\dfrac{66}{12}-\dfrac{21}{12}-\dfrac{28}{12}\\
&=\dfrac{66-21-28}{12}\\
&=\dfrac{17}{12}=1\dfrac{5}{12}\ (\text{m}).
\end{aligned}$$

Vậy tấm vải còn lại dài $1\dfrac{5}{12}$ m.

**Đáp số.** $1\dfrac{5}{12}$ m.
:::

:::exercise Thử thách
Tính tổng
$$S=\dfrac{1}{1\cdot2}+\dfrac{1}{2\cdot3}+\dfrac{1}{3\cdot4}+\dots+\dfrac{1}{9\cdot10}.$$

::hint
**Kiến thức:** với số tự nhiên $n\ge1$, ta có $\dfrac{1}{n}-\dfrac{1}{n+1}=\dfrac{1}{n(n+1)}$.

**Gợi ý các bước:**
1. Kiểm tra đẳng thức trên với $n=1$ và $n=2$.
2. Viết mỗi số hạng thành một hiệu, rồi xem các số nào triệt tiêu nhau.

::solution
Với số tự nhiên $n\ge1$, quy đồng mẫu ta có
$$\dfrac{1}{n}-\dfrac{1}{n+1}=\dfrac{n+1}{n(n+1)}-\dfrac{n}{n(n+1)}=\dfrac{1}{n(n+1)}.$$

Áp dụng cho từng số hạng của $S$:
$$\begin{aligned}
S&=\left(\dfrac{1}{1}-\dfrac{1}{2}\right)+\left(\dfrac{1}{2}-\dfrac{1}{3}\right)+\left(\dfrac{1}{3}-\dfrac{1}{4}\right)+\dots+\left(\dfrac{1}{9}-\dfrac{1}{10}\right).
\end{aligned}$$

Bỏ dấu ngoặc, các cặp số đối nhau $-\dfrac12$ và $\dfrac12$, $-\dfrac13$ và $\dfrac13$, …, $-\dfrac19$ và $\dfrac19$ có tổng bằng $0$. Chỉ còn lại số hạng đầu và số hạng cuối:
$$S=1-\dfrac{1}{10}=\dfrac{9}{10}.$$

Vậy $S=\dfrac{9}{10}$.

**Đáp số.** $S=\dfrac{9}{10}$.
:::

## Kiểm tra mini

:::quiz
::mc NB
Kết quả của phép tính $\dfrac{-3}{8}+\dfrac{5}{8}$ là
A. $\dfrac{2}{16}$.
B. $\dfrac{-1}{4}$.
C. $\dfrac{1}{4}$.
D. $-1$.
::key C
$\dfrac{-3+5}{8}=\dfrac{2}{8}=\dfrac14$. A cộng cả hai mẫu; B sai dấu; D lấy $-3-5$.

::mc TH
Kết quả của phép tính $\dfrac{1}{2}+\dfrac{1}{3}$ là
A. $\dfrac{2}{5}$.
B. $\dfrac{5}{6}$.
C. $\dfrac{1}{6}$.
D. $\dfrac{2}{6}$.
::key B
$\dfrac36+\dfrac26=\dfrac56$. A cộng tử với tử, mẫu với mẫu; C là hiệu; D chỉ quy đồng một phân số.

::mc NB
Số đối của $\dfrac{-4}{9}$ là
A. $\dfrac{4}{9}$.
B. $\dfrac{-4}{9}$.
C. $\dfrac{9}{4}$.
D. $\dfrac{-9}{4}$.
::key A
$\dfrac{-4}{9}+\dfrac49=0$. B là chính số đó; C và D đảo tử với mẫu (đó là phép nghịch đảo, sẽ học ở bài sau).

::mc TH
Kết quả của phép tính $\dfrac{2}{3}-\dfrac{3}{4}$ là
A. $\dfrac{1}{12}$.
B. $\dfrac{17}{12}$.
C. $-1$.
D. $\dfrac{-1}{12}$.
::key D
$\dfrac{8}{12}-\dfrac{9}{12}=\dfrac{-1}{12}$. A sai dấu; B cộng thay vì trừ; C trừ tử với tử, mẫu với mẫu.

::tf TH TH NB TH
Xét tính đúng sai của các mệnh đề sau:
a) Hiệu của hai phân số dương luôn là một phân số dương.
b) Tổng của hai phân số âm là một phân số âm.
c) $\dfrac{-2}{3}+\dfrac{2}{3}=0$.
d) $\dfrac{1}{2}+\dfrac{1}{3}=\dfrac{2}{5}$.
::key S Đ Đ S
a) Sai: ví dụ $\dfrac12-\dfrac34=\dfrac{-1}{4}$. b) Đúng: cộng hai tử âm (cùng mẫu dương) được tử âm. c) Đúng: hai số đối nhau. d) Sai: $\dfrac12+\dfrac13=\dfrac56$.

::sa VD
Tính giá trị của biểu thức $\dfrac{3}{4}+\dfrac{1}{4}-\left(\dfrac{-1}{2}\right)$ (viết kết quả dưới dạng số thập phân).
::key 1,5
$\dfrac34+\dfrac14=1$; $1+\dfrac12=\dfrac32=1{,}5$.

::sa VD
Tìm $x$, biết $x-\dfrac{1}{3}=\dfrac{1}{6}$ (viết kết quả dưới dạng số thập phân).
::key 0,5
$x=\dfrac16+\dfrac13=\dfrac16+\dfrac26=\dfrac36=\dfrac12=0{,}5$.

::sa VD
Nhà Bình gọi một chiếc pizza cắt sẵn thành $12$ miếng bằng nhau. Bố ăn $\dfrac{1}{4}$ chiếc, mẹ ăn $\dfrac{1}{6}$ chiếc, Bình ăn $\dfrac{1}{3}$ chiếc. Phần còn lại để dành cho chị đi học về muộn. Chị được bao nhiêu miếng?
::key 3
Phần còn lại là $1-\dfrac{1}{4}-\dfrac{1}{6}-\dfrac{1}{3}=\dfrac{12-3-2-4}{12}=\dfrac{3}{12}$ chiếc bánh, tức là $3$ miếng.
:::
