---
title: Đại số tổ hợp
slug: dai-so-to-hop-lop-10
grade: 10
chapter: combinatorics
description: Tóm tắt quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp và nhị thức Newton lớp 10, tám dạng toán có lời giải mẫu và bài luyện tập.
minutes: 140
---

:::goals
- Dùng quy tắc cộng, quy tắc nhân và sơ đồ hình cây để đếm các cách thực hiện một công việc.
- Phân biệt hoán vị, chỉnh hợp, tổ hợp và tính đúng $P_n$, $A_n^k$, $C_n^k$.
- Đếm các số tự nhiên lập từ chữ số cho trước, kể cả khi có chữ số $0$, khi số phải chẵn hoặc chia hết cho một số.
- Đếm cách xếp chỗ (đứng cạnh nhau, không cạnh nhau) và cách chọn nhóm có điều kiện "ít nhất" bằng phần bù.
- Khai triển $(a+b)^n$ với $n\le5$, tìm một hệ số, một số hạng, tổng các hệ số và dùng khai triển để tính gần đúng.
:::

Mỗi sáng bạn chọn áo, chọn đường đến trường, chọn món ở căng tin; điện thoại của bạn khoá bằng một mã bốn chữ số; giải bóng đá của trường có bao nhiêu trận thì ban tổ chức phải tính trước. Tất cả đều quy về một câu hỏi: có bao nhiêu cách? Khi số cách chỉ vài chục, ta liệt kê được; khi lên đến hàng nghìn, ta cần những quy tắc đếm không cần liệt kê. Chương này cho bạn đúng những quy tắc đó, và chúng cũng là nền móng của chương xác suất ngay sau.

Bạn đọc phần Kiến thức cần nhớ trước, chậm thôi, và với mỗi công thức hãy tự hỏi vì sao nó đúng. Sau đó đi qua từng dạng toán: đọc phương pháp, theo dõi ví dụ mẫu và để ý cách trình bày. Phần luyện tập thì tự làm ra giấy trước; chỉ mở gợi ý khi thật sự bí, và chỉ mở lời giải khi đã có đáp số của riêng mình. Một cách tự kiểm tra rất tốt là làm thử với số nhỏ rồi liệt kê xem có khớp không.

## Kiến thức cần nhớ

### 1. Quy tắc cộng, quy tắc nhân và sơ đồ hình cây

:::definition Quy tắc cộng
Một công việc được hoàn thành bởi **một trong hai phương án**. Phương án thứ nhất có $m$ cách thực hiện, phương án thứ hai có $n$ cách thực hiện, và không có cách nào trùng nhau. Khi đó công việc có $m+n$ cách thực hiện.
:::

:::definition Quy tắc nhân
Một công việc được hoàn thành qua **hai công đoạn liên tiếp**. Công đoạn thứ nhất có $m$ cách thực hiện, và ứng với mỗi cách đó, công đoạn thứ hai có $n$ cách thực hiện. Khi đó công việc có $m\cdot n$ cách thực hiện.
:::

Cả hai quy tắc mở rộng được cho nhiều phương án hoặc nhiều công đoạn. Để phân biệt, bạn hỏi: làm xong một việc nhỏ đã **xong hẳn** công việc chưa? Xong rồi (chọn cái này **hoặc** cái kia) thì cộng; còn phải làm tiếp (chọn cái này **rồi** cái kia) thì nhân.

**Sơ đồ hình cây** vẽ mỗi công đoạn thành một tầng nhánh: từ gốc tách ra các cách của công đoạn đầu, từ mỗi nhánh lại tách ra các cách của công đoạn sau. Số cách thực hiện công việc bằng số nhánh ở tầng cuối (số "lá"). Sơ đồ cây có ích nhất khi số lựa chọn ở bước sau **phụ thuộc** vào bước trước.

### 2. Hoán vị và chỉnh hợp

:::definition Giai thừa và hoán vị
Với $n\ge1$, $n!=n\cdot(n-1)\cdots2\cdot1$; quy ước $0!=1$.

Mỗi cách sắp xếp $n$ phần tử khác nhau theo một thứ tự gọi là một **hoán vị** của $n$ phần tử đó. Số các hoán vị của $n$ phần tử là
$$P_n=n!.$$
:::

:::definition Chỉnh hợp
Cho tập hợp gồm $n$ phần tử và số nguyên $k$ với $1\le k\le n$. Mỗi cách lấy $k$ phần tử của tập hợp và sắp xếp chúng theo một thứ tự gọi là một **chỉnh hợp chập $k$ của $n$** phần tử. Số các chỉnh hợp chập $k$ của $n$ phần tử là
$$A_n^k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.$$
:::

Vì sao lại là tích đó? Chỗ thứ nhất có $n$ cách chọn, chỗ thứ hai còn $n-1$ cách, ..., chỗ thứ $k$ còn $n-k+1$ cách; theo quy tắc nhân ta nhân $k$ thừa số lại. Khi $k=n$, chỉnh hợp chính là hoán vị: $A_n^n=P_n=n!$.

### 3. Tổ hợp

:::definition Tổ hợp
Cho tập hợp gồm $n$ phần tử và số nguyên $k$ với $0\le k\le n$. Mỗi tập con gồm $k$ phần tử của tập hợp đó gọi là một **tổ hợp chập $k$ của $n$** phần tử. Số các tổ hợp chập $k$ của $n$ phần tử là
$$C_n^k=\frac{n!}{k!\,(n-k)!}=\frac{A_n^k}{k!}\qquad(\text{quy ước } C_n^0=1).$$
:::

Vì sao chia cho $k!$? Mỗi nhóm $k$ phần tử, khi đem xếp thứ tự, cho ra đúng $k!$ chỉnh hợp khác nhau. Vậy số chỉnh hợp gấp $k!$ lần số nhóm: $A_n^k=C_n^k\cdot k!$.

:::theorem Tính chất của các số $C_n^k$
Với các số nguyên $n$, $k$ thoả mãn điều kiện để các kí hiệu có nghĩa:
$$C_n^k=C_n^{n-k}\quad(0\le k\le n),\qquad C_{n-1}^{k-1}+C_{n-1}^{k}=C_n^k\quad(1\le k<n).$$
:::

Tính chất thứ nhất có lí do rất đời thường: chọn $k$ người đi thi cũng là chọn $n-k$ người ở nhà. Tính chất thứ hai là quy luật của tam giác Pascal ở mục 4.

Bảng sau giúp bạn chọn công thức. Đọc kĩ đề, rồi trả lời hai câu hỏi trong bảng:

| Lấy bao nhiêu phần tử? | Thứ tự có quan trọng không? | Dùng | Số cách |
|---|---|---|---|
| Lấy hết $n$ phần tử | Có (xếp hàng, xếp chỗ) | Hoán vị | $P_n=n!$ |
| Lấy $k$ trong $n$ phần tử | Có (chức vụ khác nhau, giải nhất nhì ba, chữ số trong một số) | Chỉnh hợp | $A_n^k=\dfrac{n!}{(n-k)!}$ |
| Lấy $k$ trong $n$ phần tử | Không (chọn nhóm, chọn đội, chọn tập con) | Tổ hợp | $C_n^k=\dfrac{n!}{k!\,(n-k)!}$ |

### 4. Nhị thức Newton với $n\le5$

:::theorem Nhị thức Newton
$$\begin{aligned}(a+b)^4&=C_4^0a^4+C_4^1a^3b+C_4^2a^2b^2+C_4^3ab^3+C_4^4b^4\\&=a^4+4a^3b+6a^2b^2+4ab^3+b^4,\\[4pt](a+b)^5&=C_5^0a^5+C_5^1a^4b+C_5^2a^3b^2+C_5^3a^2b^3+C_5^4ab^4+C_5^5b^5\\&=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5.\end{aligned}$$
:::

Nhớ cấu trúc chung để không phải học thuộc từng dòng:

- Khai triển $(a+b)^n$ có $n+1$ số hạng. Số mũ của $a$ giảm dần từ $n$ về $0$, số mũ của $b$ tăng dần từ $0$ đến $n$, tổng hai số mũ luôn bằng $n$.
- Số hạng chứa $b^k$ là $C_n^k\,a^{n-k}b^k$ (với $k=0, 1, \ldots, n$). Lí do: khi nhân $n$ ngoặc $(a+b)$, số hạng $a^{n-k}b^k$ xuất hiện mỗi khi ta chọn $k$ ngoặc để lấy $b$, và có $C_n^k$ cách chọn.
- Với $(a-b)^n$, các dấu đan xen $+, -, +, -, \ldots$ vì $(-b)^k$ âm khi $k$ lẻ.
- Thay $a=b=1$ ta được $C_n^0+C_n^1+\cdots+C_n^n=2^n$. Tổng các hệ số của một đa thức $f(x)$ bằng $f(1)$.

Các hệ số xếp thành **tam giác Pascal**, mỗi số bên trong bằng tổng hai số ngay phía trên nó:
$$\begin{array}{c}1\quad1\\1\quad2\quad1\\1\quad3\quad3\quad1\\1\quad4\quad6\quad4\quad1\\1\quad5\quad10\quad10\quad5\quad1\end{array}$$

## Các dạng toán thường gặp

### Dạng 1. Quy tắc cộng, quy tắc nhân, sơ đồ hình cây

**Phương pháp.**
1. Đọc kĩ xem công việc được hoàn thành theo bao nhiêu **phương án** (mỗi phương án làm xong là xong việc) hay qua bao nhiêu **công đoạn** (phải làm lần lượt tất cả).
2. Đếm số cách của từng phương án hoặc từng công đoạn.
3. Các phương án thì cộng, các công đoạn thì nhân. Khi số cách của bước sau phụ thuộc vào bước trước, vẽ sơ đồ hình cây và đếm số nhánh cuối.

:::example Chọn món ở căng tin
Căng tin của trường có $3$ món cơm, $4$ món bún hoặc phở (các món đều khác nhau) và $5$ loại đồ uống. Hỏi:

a) Bạn Minh có bao nhiêu cách chọn một món chính (cơm hoặc bún, phở)?

b) Bạn Minh có bao nhiêu cách chọn một bữa trưa gồm một món chính và một đồ uống?

**Lời giải.**
a) Minh chọn một món chính theo một trong hai phương án không trùng nhau: chọn một món cơm ($3$ cách) hoặc một món bún, phở ($4$ cách). Theo quy tắc cộng, có $3+4=7$ cách.

b) Chọn bữa trưa gồm hai công đoạn: chọn món chính ($7$ cách), rồi chọn đồ uống ($5$ cách với mỗi món chính). Theo quy tắc nhân, có $7\cdot5=35$ cách.

Vậy Minh có $7$ cách chọn một món chính và $35$ cách chọn một bữa trưa.
:::

:::example Trận cầu lông ba ván thắng hai
An và Bình đấu cầu lông theo thể thức ba ván thắng hai: ai thắng trước $2$ ván thì thắng trận và trận đấu dừng ngay. Mỗi ván đều có người thắng (không hoà). Dùng sơ đồ hình cây, hãy đếm số diễn biến có thể của trận đấu và số diễn biến mà An thắng trận.

**Lời giải.**
Kí hiệu $A$ là ván An thắng, $B$ là ván Bình thắng. Số ván phụ thuộc vào kết quả các ván trước, nên ta vẽ sơ đồ hình cây, mỗi tầng là một ván:

- Ván 1 là $A$:
    - Ván 2 là $A$: An đã thắng $2$ ván, trận dừng. Diễn biến $AA$.
    - Ván 2 là $B$: mỗi bạn thắng $1$ ván, đấu ván 3, được hai diễn biến $ABA$ và $ABB$.
- Ván 1 là $B$:
    - Ván 2 là $B$: Bình thắng, trận dừng. Diễn biến $BB$.
    - Ván 2 là $A$: đấu ván 3, được hai diễn biến $BAA$ và $BAB$.

Mỗi nhánh cuối là một diễn biến, nên có $1+2+1+2=6$ diễn biến. Trong đó An thắng trận ở $3$ diễn biến có hai chữ $A$: $AA$, $ABA$, $BAA$.

Vậy trận đấu có $6$ diễn biến có thể, trong đó có $3$ diễn biến An thắng trận.
:::

:::warning Không nhân khi các bước phụ thuộc nhau
Nhiều bạn lập luận "mỗi trận có tối đa $3$ ván, mỗi ván $2$ kết quả nên có $2^3=8$ diễn biến". Sai, vì khi một người đã thắng $2$ ván đầu thì ván thứ ba không diễn ra. Quy tắc nhân chỉ dùng được khi số cách ở mỗi bước **không đổi**, dù các bước trước chọn thế nào.
:::

### Dạng 2. Nhận biết hoán vị, chỉnh hợp, tổ hợp

**Phương pháp.**
1. Hỏi: có lấy hết các phần tử không? Nếu lấy hết và xếp thứ tự thì dùng hoán vị.
2. Nếu chỉ lấy $k$ phần tử, hỏi: đổi chỗ hai phần tử đã chọn có cho kết quả khác không? Có thì dùng chỉnh hợp, không thì dùng tổ hợp.
3. Tính bằng công thức $P_n=n!$, $A_n^k=\dfrac{n!}{(n-k)!}$, $C_n^k=\dfrac{A_n^k}{k!}$, rồi kiểm tra bằng máy tính cầm tay (phím $\text{nPr}$, $\text{nCr}$).

:::example Ba câu hỏi về lớp 10A
Lớp 10A có $35$ học sinh. Tính số cách thực hiện mỗi việc sau:

a) Bầu một lớp trưởng, một lớp phó học tập và một lớp phó văn thể, mỗi bạn giữ nhiều nhất một chức vụ.

b) Cử $3$ bạn đi dự đại hội Đoàn trường.

**Lời giải.**
a) Ba chức vụ khác nhau, nên đổi chức vụ giữa hai bạn cho một kết quả khác: thứ tự có quan trọng. Mỗi cách bầu là một chỉnh hợp chập $3$ của $35$ phần tử. Số cách là
$$A_{35}^3=35\cdot34\cdot33=39\,270.$$

b) Ba bạn đi dự đại hội có vai trò như nhau: thứ tự không quan trọng. Mỗi cách cử là một tổ hợp chập $3$ của $35$ phần tử. Số cách là
$$C_{35}^3=\frac{35\cdot34\cdot33}{3!}=\frac{39\,270}{6}=6\,545.$$

Vậy có $39\,270$ cách bầu ở câu a) và $6\,545$ cách cử ở câu b). Để ý $39\,270=6\,545\cdot3!$: chọn nhóm $3$ bạn rồi xếp $3$ chức vụ cho nhóm đó cũng chính là chỉnh hợp.
:::

### Dạng 3. Đếm các số tự nhiên lập từ các chữ số cho trước

**Phương pháp.**
1. Viết số cần lập dạng $\overline{abcd}$ và ghi rõ điều kiện: chữ số đầu khác $0$ (dãy $012$ không phải số có ba chữ số), các chữ số có khác nhau không.
2. Xếp các vị trí có điều kiện trước: chữ số tận cùng chẵn (số chẵn), là $0$ hoặc $5$ (chia hết cho $5$).
3. Khi chữ số $0$ có thể đứng cuối nhưng bị cấm đứng đầu, tách hai trường hợp (chữ số cuối là $0$ / khác $0$) rồi cộng.
4. Các vị trí còn lại xếp từ các chữ số chưa dùng, thường là một chỉnh hợp.

:::example Số chẵn có bốn chữ số khác nhau
Từ các chữ số $0, 1, 2, 3, 4, 5$ có thể lập được bao nhiêu số tự nhiên:

a) có bốn chữ số đôi một khác nhau?

b) chẵn, có bốn chữ số đôi một khác nhau?

**Lời giải.**
Gọi số cần lập là $\overline{abcd}$, với $a, b, c, d$ đôi một khác nhau, lấy từ $\{0; 1; 2; 3; 4; 5\}$ và $a\neq0$.

a) Chữ số $a$ có $5$ cách chọn (khác $0$). Ba chữ số $b, c, d$ được chọn và xếp từ $5$ chữ số còn lại, có $A_5^3=60$ cách. Theo quy tắc nhân, có $5\cdot60=300$ số.

b) Số chẵn khi $d\in\{0; 2; 4\}$. Ta xét hai trường hợp.

Trường hợp $d=0$: ba chữ số $a, b, c$ chọn và xếp từ $5$ chữ số còn lại (đều khác $0$), có $A_5^3=60$ số.

Trường hợp $d\in\{2; 4\}$: $d$ có $2$ cách; $a$ khác $0$ và khác $d$ nên có $4$ cách; $b, c$ chọn và xếp từ $4$ chữ số còn lại, có $A_4^2=12$ cách. Có $2\cdot4\cdot12=96$ số.

Theo quy tắc cộng, số các số chẵn là $60+96=156$.

Vậy lập được $300$ số có bốn chữ số khác nhau, trong đó có $156$ số chẵn.
:::

### Dạng 4. Xếp chỗ: đứng cạnh nhau, không đứng cạnh nhau

**Phương pháp.**
1. *Một nhóm phải đứng cạnh nhau:* buộc cả nhóm thành một "khối", xếp khối cùng các phần tử còn lại, rồi nhân với số cách xếp bên trong khối.
2. *Không có hai phần tử nào của một nhóm đứng cạnh nhau:* xếp các phần tử còn lại trước; giữa và hai đầu của chúng tạo ra các "khe"; chọn khe cho từng phần tử của nhóm (chỉnh hợp).
3. *Hai người cụ thể không đứng cạnh nhau:* lấy tất cả cách xếp trừ đi số cách họ đứng cạnh nhau (phần bù).

:::example Bốn bạn nam và ba bạn nữ
Xếp $4$ bạn nam và $3$ bạn nữ thành một hàng dọc. Có bao nhiêu cách xếp sao cho:

a) ba bạn nữ đứng cạnh nhau;

b) không có hai bạn nữ nào đứng cạnh nhau?

**Lời giải.**
a) Ta coi ba bạn nữ là một khối. Xếp khối này cùng $4$ bạn nam, tức là xếp $5$ "phần tử", có $5!=120$ cách. Bên trong khối, ba bạn nữ đổi chỗ cho nhau được $3!=6$ cách.

Theo quy tắc nhân, số cách xếp là $120\cdot6=720$.

b) Xếp $4$ bạn nam trước, có $4!=24$ cách. Bốn bạn nam tạo ra $5$ khe: một khe ở đầu hàng, ba khe xen giữa và một khe ở cuối hàng.

Để không có hai bạn nữ đứng cạnh nhau, mỗi khe có nhiều nhất một bạn nữ. Chọn $3$ khe khác nhau cho $3$ bạn nữ (có thứ tự, vì các bạn nữ khác nhau) có $A_5^3=60$ cách.

Theo quy tắc nhân, số cách xếp là $24\cdot60=1\,440$.

Vậy có $720$ cách xếp ở câu a) và $1\,440$ cách xếp ở câu b).
:::

:::example An và Bình trong hàng sáu người
Xếp $6$ người, trong đó có An và Bình, thành một hàng ngang. Có bao nhiêu cách xếp sao cho An và Bình không đứng cạnh nhau?

**Lời giải.**
Tất cả có $6!=720$ cách xếp. Ta đếm số cách An và Bình đứng cạnh nhau: coi hai bạn là một khối, xếp khối cùng $4$ người còn lại có $5!=120$ cách, trong khối có $2$ cách, nên có $120\cdot2=240$ cách.

Số cách để An và Bình không đứng cạnh nhau là $720-240=480$.

Vậy có $480$ cách xếp để An và Bình không đứng cạnh nhau.
:::

### Dạng 5. Chọn nhóm có điều kiện

**Phương pháp.**
1. *"Đúng $k$ phần tử loại này":* chọn riêng từng loại bằng tổ hợp rồi nhân.
2. *"Ít nhất một", "có cả hai loại":* dùng phần bù: lấy tất cả cách chọn trừ đi các cách **không** thoả mãn (ít trường hợp hơn).
3. *Vừa chọn người vừa giao chức vụ:* phần có chức vụ riêng dùng chỉnh hợp, phần vai trò như nhau dùng tổ hợp, rồi nhân.

:::example Chọn bốn bạn trong tổ
Một tổ có $7$ bạn nam và $5$ bạn nữ. Cần chọn $4$ bạn đi trực nhật thư viện. Có bao nhiêu cách chọn sao cho:

a) có đúng $2$ bạn nữ;

b) có ít nhất $1$ bạn nữ;

c) có cả nam và nữ?

**Lời giải.**
Bốn bạn trực nhật có vai trò như nhau nên mỗi cách chọn là một tổ hợp. Tổ có $12$ bạn, số cách chọn $4$ bạn bất kì là $C_{12}^4=495$.

a) Chọn $2$ bạn nữ trong $5$ bạn nữ có $C_5^2=10$ cách, chọn $2$ bạn nam trong $7$ bạn nam có $C_7^2=21$ cách. Theo quy tắc nhân, có $10\cdot21=210$ cách.

b) Phần bù của "có ít nhất $1$ bạn nữ" là "không có bạn nữ nào", tức $4$ bạn đều là nam: có $C_7^4=35$ cách. Số cách chọn có ít nhất $1$ bạn nữ là $495-35=460$.

c) Các cách chọn không có cả nam và nữ gồm: $4$ bạn đều nam ($C_7^4=35$ cách) hoặc $4$ bạn đều nữ ($C_5^4=5$ cách). Số cách chọn có cả nam và nữ là $495-35-5=455$.

Vậy có $210$ cách ở câu a), $460$ cách ở câu b) và $455$ cách ở câu c).
:::

:::example Ban tổ chức có chức vụ
Từ $8$ thành viên của câu lạc bộ, cần chọn một trưởng ban, một phó ban và $2$ uỷ viên (hai uỷ viên có vai trò như nhau; mỗi người giữ nhiều nhất một vị trí). Có bao nhiêu cách chọn ban tổ chức?

**Lời giải.**
Công việc gồm hai công đoạn.

Công đoạn 1: chọn trưởng ban và phó ban. Hai chức vụ khác nhau nên có $A_8^2=8\cdot7=56$ cách.

Công đoạn 2: chọn $2$ uỷ viên trong $6$ người còn lại. Hai uỷ viên vai trò như nhau nên có $C_6^2=15$ cách.

Theo quy tắc nhân, số cách chọn là $56\cdot15=840$.

Vậy có $840$ cách chọn ban tổ chức.
:::

:::warning "Chọn một nữ trước rồi chọn ba người bất kì"
Với câu b) ví dụ đầu, nhiều bạn tính $C_5^1\cdot C_{11}^3=825$. Kết quả này lớn hơn cả $460$ vì mỗi nhóm có từ hai bạn nữ trở lên bị đếm nhiều lần, mỗi lần coi một bạn nữ khác nhau là "người chọn trước". Gặp chữ "ít nhất", bạn hãy nghĩ đến phần bù trước.
:::

### Dạng 6. Bài toán đếm trong hình học và trong thực tế

**Phương pháp.**
1. Đối tượng không có thứ tự (đoạn thẳng, tam giác, cái bắt tay, trận đấu một lượt) thì dùng tổ hợp; có thứ tự (trận lượt đi và lượt về, mã số) thì dùng chỉnh hợp hoặc quy tắc nhân.
2. Với hình: chọn $2$ hoặc $3$ điểm, rồi trừ các trường hợp không tạo thành hình cần đếm (ba điểm thẳng hàng, đoạn thẳng là cạnh chứ không phải đường chéo).
3. Với mã số: mỗi kí tự là một công đoạn; được lặp thì mỗi chỗ có đủ lựa chọn, không được lặp thì là chỉnh hợp.

:::example Đường chéo và tam giác của thập giác
Cho đa giác lồi có $10$ đỉnh (thập giác lồi).

a) Đa giác có bao nhiêu đường chéo?

b) Có bao nhiêu tam giác có ba đỉnh là ba đỉnh của đa giác?

**Lời giải.**
a) Mỗi đoạn thẳng nối hai đỉnh ứng với một cách chọn $2$ trong $10$ đỉnh, nên có $C_{10}^2=45$ đoạn thẳng. Trừ đi $10$ cạnh, số đường chéo là $45-10=35$.

b) Vì đa giác lồi nên không có ba đỉnh nào thẳng hàng. Mỗi cách chọn $3$ đỉnh trong $10$ đỉnh cho đúng một tam giác, nên số tam giác là
$$C_{10}^3=\frac{10\cdot9\cdot8}{3!}=120.$$

Vậy thập giác lồi có $35$ đường chéo và $120$ tam giác như vậy.
:::

:::example Giải bóng đá của trường
Giải bóng đá của trường có $8$ đội tham gia.

a) Trước giải, mỗi đội trưởng bắt tay mỗi đội trưởng khác đúng một lần. Có bao nhiêu cái bắt tay?

b) Ở vòng đấu, hai đội bất kì gặp nhau hai trận, một trận trên sân của mỗi đội (lượt đi và lượt về). Vòng đấu có bao nhiêu trận?

**Lời giải.**
a) Mỗi cái bắt tay ứng với một nhóm $2$ đội trưởng, không phân biệt thứ tự. Số cái bắt tay là $C_8^2=28$.

b) Mỗi trận ứng với một cặp có thứ tự (đội chủ nhà, đội khách); đổi vai hai đội thì được trận lượt về, là trận khác. Mỗi trận là một chỉnh hợp chập $2$ của $8$ đội, nên có $A_8^2=8\cdot7=56$ trận.

Vậy có $28$ cái bắt tay và vòng đấu có $56$ trận.
:::

### Dạng 7. Khai triển nhị thức Newton

**Phương pháp.**
1. Xác định $a$, $b$ và $n$; mang theo cả hệ số và dấu, chẳng hạn $(2x-1)^4=(2x+(-1))^4$.
2. Lấy hàng hệ số của tam giác Pascal ứng với $n$.
3. Viết từng số hạng $C_n^k\,a^{n-k}b^k$, nâng **cả hệ số lẫn biến** lên luỹ thừa, rồi rút gọn.

:::example Hai khai triển
Khai triển các biểu thức sau:

a) $(2x-1)^4$;

b) $\left(x+\dfrac1x\right)^5$ (với $x\neq0$).

**Lời giải.**
a) Áp dụng công thức với $a=2x$, $b=-1$, $n=4$ và hàng hệ số $1$, $4$, $6$, $4$, $1$:
$$\begin{aligned}(2x-1)^4&=(2x)^4+4(2x)^3(-1)+6(2x)^2(-1)^2+4(2x)(-1)^3+(-1)^4\\&=16x^4-32x^3+24x^2-8x+1.\end{aligned}$$

b) Áp dụng công thức với $a=x$, $b=\dfrac1x$, $n=5$ và hàng hệ số $1$, $5$, $10$, $10$, $5$, $1$:
$$\begin{aligned}\left(x+\frac1x\right)^5&=x^5+5x^4\cdot\frac1x+10x^3\cdot\frac1{x^2}+10x^2\cdot\frac1{x^3}+5x\cdot\frac1{x^4}+\frac1{x^5}\\&=x^5+5x^3+10x+\frac{10}{x}+\frac{5}{x^3}+\frac{1}{x^5}.\end{aligned}$$

Vậy $(2x-1)^4=16x^4-32x^3+24x^2-8x+1$ và $\left(x+\dfrac1x\right)^5=x^5+5x^3+10x+\dfrac{10}{x}+\dfrac{5}{x^3}+\dfrac{1}{x^5}$.
:::

:::warning Quên luỹ thừa của hệ số
Viết $(2x)^3=2x^3$ là lỗi rất hay gặp; đúng phải là $(2x)^3=8x^3$. Cũng đừng quên dấu: $(-1)^3=-1$. Kiểm tra nhanh bằng cách thay $x=1$ vào hai vế: ở câu a) được $1=16-32+24-8+1$, đúng.
:::

### Dạng 8. Tìm hệ số, số hạng, tổng các hệ số; tính gần đúng

**Phương pháp.**
1. Viết số hạng tổng quát $C_n^k\,a^{n-k}b^k$ và rút gọn phần biến thành $x^{m}$, với $m$ phụ thuộc $k$.
2. Cho $m$ bằng số mũ cần tìm ($m=0$ với số hạng không chứa $x$), tìm $k$ nguyên, $0\le k\le n$, rồi thay vào.
3. Tổng các hệ số của $f(x)$ là $f(1)$.
4. Tính gần đúng $(1+t)^n$ với $t$ nhỏ: giữ vài số hạng đầu của khai triển, vì các số hạng chứa $t^2$, $t^3$, ... rất nhỏ.

:::example Hệ số và số hạng không chứa $x$
a) Tìm hệ số của $x^3$ trong khai triển của $(3x-2)^5$.

b) Tìm số hạng không chứa $x$ trong khai triển của $\left(x-\dfrac2x\right)^4$ (với $x\neq0$).

**Lời giải.**
a) Số hạng tổng quát của khai triển $(3x-2)^5$ là
$$C_5^k(3x)^{5-k}(-2)^k=C_5^k\,3^{5-k}(-2)^k\,x^{5-k}\qquad(k=0, 1, \ldots, 5).$$

Số hạng chứa $x^3$ ứng với $5-k=3$, tức $k=2$. Hệ số của nó là
$$C_5^2\cdot3^3\cdot(-2)^2=10\cdot27\cdot4=1\,080.$$

b) Số hạng tổng quát của khai triển là
$$C_4^k\,x^{4-k}\left(-\frac2x\right)^k=C_4^k(-2)^k\,x^{4-2k}\qquad(k=0, 1, \ldots, 4).$$

Số hạng không chứa $x$ ứng với $4-2k=0$, tức $k=2$. Số hạng đó là $C_4^2(-2)^2=6\cdot4=24$.

Vậy hệ số của $x^3$ ở câu a) là $1\,080$ và số hạng không chứa $x$ ở câu b) là $24$.
:::

:::example Tổng các hệ số và dân số một thị trấn
a) Tính tổng các hệ số trong khai triển của $(3x-1)^5$.

b) Một thị trấn hiện có $50\,000$ người, dân số mỗi năm tăng $2\%$ so với năm trước. Khi đó sau $5$ năm, dân số là $50\,000\cdot(1+0{,}02)^5$ người. Dùng ba số hạng đầu của khai triển $(1+0{,}02)^5$, hãy ước tính dân số thị trấn sau $5$ năm.

**Lời giải.**
a) Gọi $f(x)=(3x-1)^5$. Khi khai triển $f(x)=c_5x^5+c_4x^4+\cdots+c_1x+c_0$, thay $x=1$ ta được tổng các hệ số:
$$c_5+c_4+\cdots+c_0=f(1)=(3-1)^5=2^5=32.$$

b) Theo công thức nhị thức Newton,
$$(1+0{,}02)^5=1+5\cdot0{,}02+10\cdot0{,}02^2+10\cdot0{,}02^3+5\cdot0{,}02^4+0{,}02^5.$$

Ba số hạng đầu có tổng $1+0{,}1+0{,}004=1{,}104$; ba số hạng sau có tổng nhỏ hơn $0{,}0001$. Do đó
$$50\,000\cdot1{,}02^5\approx50\,000\cdot1{,}104=55\,200.$$

Vậy tổng các hệ số ở câu a) bằng $32$, và sau $5$ năm thị trấn có khoảng $55\,200$ người (giá trị đúng là $55\,204{,}04\ldots$, chỉ lệch khoảng $4$ người).
:::

## Bài luyện tập

### Mức cơ bản

:::exercise
Một quán nước có $6$ loại trà sữa và $4$ loại nước ép. Mỗi loại trà sữa có $3$ cỡ cốc (nhỏ, vừa, lớn), còn nước ép chỉ có một cỡ. Bạn Lan gọi đúng một cốc đồ uống (chọn loại và cỡ). Lan có bao nhiêu cách gọi đồ uống?

::hint
**Kiến thức:** Quy tắc cộng cho các phương án, quy tắc nhân cho các công đoạn.

**Gợi ý các bước:**
1. Phương án gọi trà sữa gồm hai công đoạn: chọn loại, chọn cỡ.
2. Phương án gọi nước ép chỉ cần chọn loại.
3. Cộng hai phương án.

::solution
Lan gọi đồ uống theo một trong hai phương án.

Phương án 1: gọi trà sữa. Chọn loại có $6$ cách, rồi chọn cỡ có $3$ cách. Theo quy tắc nhân, có $6\cdot3=18$ cách.

Phương án 2: gọi nước ép. Có $4$ cách chọn loại.

Hai phương án không trùng nhau, nên theo quy tắc cộng, số cách là $18+4=22$.

Vậy Lan có $22$ cách gọi đồ uống.

**Đáp số.** $22$ cách.
:::

:::exercise
Từ các chữ số $1, 2, 3, 4, 5, 6, 7$ có thể lập được bao nhiêu số tự nhiên lẻ có ba chữ số đôi một khác nhau?

::hint
**Kiến thức:** Quy tắc nhân; ưu tiên vị trí có điều kiện.

**Gợi ý các bước:**
1. Gọi số là $\overline{abc}$; số lẻ khi $c\in\{1; 3; 5; 7\}$.
2. Chọn $c$ trước, rồi xếp $a$, $b$ từ các chữ số còn lại.

::solution
Gọi số cần lập là $\overline{abc}$, với $a, b, c$ đôi một khác nhau lấy từ $\{1; 2; \ldots; 7\}$ (không có chữ số $0$ nên $a$ không có điều kiện riêng).

Số lẻ khi $c\in\{1; 3; 5; 7\}$, nên $c$ có $4$ cách chọn.

Hai chữ số $a, b$ được chọn và xếp từ $6$ chữ số còn lại, có $A_6^2=6\cdot5=30$ cách.

Theo quy tắc nhân, số các số cần lập là $4\cdot30=120$.

Vậy lập được $120$ số lẻ có ba chữ số đôi một khác nhau.

**Đáp số.** $120$ số.
:::

:::exercise
Khai triển biểu thức $(x+3)^4$.

::hint
**Kiến thức:** $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$.

**Gợi ý các bước:**
1. Thay $a=x$, $b=3$.
2. Tính các luỹ thừa của $3$ rồi nhân với hệ số.

::solution
Áp dụng công thức nhị thức Newton với $a=x$, $b=3$, $n=4$:
$$\begin{aligned}(x+3)^4&=x^4+4x^3\cdot3+6x^2\cdot3^2+4x\cdot3^3+3^4\\&=x^4+12x^3+54x^2+108x+81.\end{aligned}$$

Vậy $(x+3)^4=x^4+12x^3+54x^2+108x+81$.

**Đáp số.** $x^4+12x^3+54x^2+108x+81$.
:::

:::exercise
Mã PIN mở khoá điện thoại của Hà gồm $4$ chữ số, mỗi chữ số lấy từ $0$ đến $9$ (các chữ số có thể trùng nhau, chữ số $0$ được đứng đầu).

a) Có tất cả bao nhiêu mã PIN như vậy?

b) Có bao nhiêu mã PIN có ít nhất hai chữ số giống nhau?

::hint
**Kiến thức:** Quy tắc nhân; số dãy $4$ chữ số khác nhau là $A_{10}^4$; phần bù.

**Gợi ý các bước:**
1. Câu a): mỗi vị trí có $10$ cách chọn.
2. Câu b): phần bù của "có ít nhất hai chữ số giống nhau" là "bốn chữ số đôi một khác nhau".

::solution
a) Mỗi vị trí trong $4$ vị trí có $10$ cách chọn chữ số. Theo quy tắc nhân, có $10^4=10\,000$ mã PIN.

b) Ta đếm phần bù: các mã có bốn chữ số đôi một khác nhau. Mỗi mã như vậy là một chỉnh hợp chập $4$ của $10$ chữ số, nên có $A_{10}^4=10\cdot9\cdot8\cdot7=5\,040$ mã.

Số mã PIN có ít nhất hai chữ số giống nhau là $10\,000-5\,040=4\,960$.

Vậy có $10\,000$ mã PIN, trong đó $4\,960$ mã có ít nhất hai chữ số giống nhau.

**Đáp số.** a) $10\,000$; b) $4\,960$.
:::

### Mức vận dụng

:::exercise
Từ các chữ số $0, 1, 2, 3, 4, 5, 6, 7$ có thể lập được bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau và chia hết cho $5$?

::hint
**Kiến thức:** Số chia hết cho $5$ có chữ số tận cùng là $0$ hoặc $5$; chữ số đầu khác $0$.

**Gợi ý các bước:**
1. Gọi số là $\overline{abcd}$, xét hai trường hợp $d=0$ và $d=5$.
2. Trường hợp $d=5$: nhớ $a\neq0$.
3. Cộng hai trường hợp.

::solution
Gọi số cần lập là $\overline{abcd}$, với các chữ số đôi một khác nhau lấy từ $\{0; 1; \ldots; 7\}$ và $a\neq0$. Số chia hết cho $5$ khi $d=0$ hoặc $d=5$.

Trường hợp $d=0$: ba chữ số $a, b, c$ chọn và xếp từ $7$ chữ số còn lại (đều khác $0$), có $A_7^3=7\cdot6\cdot5=210$ số.

Trường hợp $d=5$: $a$ khác $0$ và khác $5$ nên có $6$ cách; $b, c$ chọn và xếp từ $6$ chữ số còn lại, có $A_6^2=30$ cách. Có $6\cdot30=180$ số.

Theo quy tắc cộng, số các số cần lập là $210+180=390$.

Vậy lập được $390$ số thoả mãn đề bài.

**Đáp số.** $390$ số.
:::

:::exercise
Xếp $5$ bạn nam và $3$ bạn nữ thành một hàng ngang. Có bao nhiêu cách xếp sao cho:

a) năm bạn nam đứng cạnh nhau;

b) không có hai bạn nữ nào đứng cạnh nhau?

::hint
**Kiến thức:** Phương pháp "khối" và phương pháp "khe".

**Gợi ý các bước:**
1. Câu a): coi $5$ bạn nam là một khối; xếp khối cùng $3$ bạn nữ, rồi xếp bên trong khối.
2. Câu b): xếp $5$ bạn nam trước, đếm số khe, rồi đặt $3$ bạn nữ vào $3$ khe khác nhau.

::solution
a) Coi $5$ bạn nam là một khối. Xếp khối này cùng $3$ bạn nữ, tức $4$ "phần tử", có $4!=24$ cách. Bên trong khối, $5$ bạn nam đổi chỗ được $5!=120$ cách.

Theo quy tắc nhân, có $24\cdot120=2\,880$ cách xếp.

b) Xếp $5$ bạn nam trước, có $5!=120$ cách. Năm bạn nam tạo ra $6$ khe (hai đầu hàng và $4$ khe xen giữa).

Đặt $3$ bạn nữ vào $3$ khe khác nhau, mỗi khe nhiều nhất một bạn, có $A_6^3=6\cdot5\cdot4=120$ cách.

Theo quy tắc nhân, có $120\cdot120=14\,400$ cách xếp.

Vậy có $2\,880$ cách xếp ở câu a) và $14\,400$ cách xếp ở câu b).

**Đáp số.** a) $2\,880$; b) $14\,400$.
:::

:::exercise
Đội văn nghệ có $6$ bạn nam và $4$ bạn nữ. Cần chọn $5$ bạn để biểu diễn một tiết mục. Có bao nhiêu cách chọn sao cho có ít nhất $2$ bạn nữ?

::hint
**Kiến thức:** Phần bù: (số cách thoả mãn) $=$ (tất cả) $-$ (số cách không thoả mãn).

**Gợi ý các bước:**
1. Tính số cách chọn $5$ bạn bất kì trong $10$ bạn.
2. Các cách không thoả mãn: không có bạn nữ nào, hoặc có đúng $1$ bạn nữ.
3. Lấy hiệu.

::solution
Năm bạn biểu diễn vai trò như nhau, nên mỗi cách chọn là một tổ hợp. Số cách chọn $5$ bạn bất kì trong $10$ bạn là $C_{10}^5=252$.

Các cách chọn không thoả mãn gồm hai trường hợp.

Không có bạn nữ nào: chọn $5$ bạn trong $6$ bạn nam, có $C_6^5=6$ cách.

Có đúng $1$ bạn nữ: chọn $1$ bạn nữ có $C_4^1=4$ cách, chọn $4$ bạn nam có $C_6^4=15$ cách, nên có $4\cdot15=60$ cách.

Số cách chọn có ít nhất $2$ bạn nữ là $252-6-60=186$.

Vậy có $186$ cách chọn.

**Đáp số.** $186$ cách.
:::

:::exercise
Cho hai đường thẳng song song $d_1$ và $d_2$. Trên $d_1$ lấy $4$ điểm phân biệt, trên $d_2$ lấy $6$ điểm phân biệt.

a) Có bao nhiêu đoạn thẳng nối một điểm trên $d_1$ với một điểm trên $d_2$?

b) Có bao nhiêu tam giác có ba đỉnh là ba trong $10$ điểm đã cho?

::hint
**Kiến thức:** Ba điểm cùng nằm trên một đường thẳng thì không tạo thành tam giác.

**Gợi ý các bước:**
1. Câu a): chọn một điểm trên mỗi đường, dùng quy tắc nhân.
2. Câu b): tam giác phải có $2$ đỉnh trên một đường và $1$ đỉnh trên đường kia; xét hai trường hợp.

::solution
a) Chọn một điểm trên $d_1$ có $4$ cách, một điểm trên $d_2$ có $6$ cách. Theo quy tắc nhân, có $4\cdot6=24$ đoạn thẳng.

b) Ba điểm cùng nằm trên $d_1$ (hoặc cùng trên $d_2$) thì thẳng hàng. Vì vậy mỗi tam giác có $2$ đỉnh trên một đường thẳng và $1$ đỉnh trên đường thẳng kia. Ngược lại, ba điểm như vậy không thẳng hàng (vì $d_1\parallel d_2$) nên luôn tạo thành tam giác.

Trường hợp $2$ đỉnh trên $d_1$, $1$ đỉnh trên $d_2$: có $C_4^2\cdot C_6^1=6\cdot6=36$ tam giác.

Trường hợp $1$ đỉnh trên $d_1$, $2$ đỉnh trên $d_2$: có $C_4^1\cdot C_6^2=4\cdot15=60$ tam giác.

Theo quy tắc cộng, có $36+60=96$ tam giác.

Vậy có $24$ đoạn thẳng ở câu a) và $96$ tam giác ở câu b).

**Đáp số.** a) $24$; b) $96$.
:::

:::exercise
a) Tìm hệ số của $x^2$ trong khai triển của $(2x-3)^5$.

b) Tìm số hạng không chứa $x$ trong khai triển của $\left(x^2-\dfrac{2}{x^3}\right)^5$ (với $x\neq0$).

::hint
**Kiến thức:** Số hạng tổng quát của $(a+b)^n$ là $C_n^k\,a^{n-k}b^k$.

**Gợi ý các bước:**
1. Viết số hạng tổng quát và rút gọn phần chứa $x$.
2. Cho số mũ của $x$ bằng $2$ (câu a) hoặc bằng $0$ (câu b), tìm $k$.
3. Thay $k$ vào, tính hệ số, cẩn thận với dấu.

::solution
a) Số hạng tổng quát của khai triển $(2x-3)^5$ là
$$C_5^k(2x)^{5-k}(-3)^k=C_5^k\,2^{5-k}(-3)^k\,x^{5-k}\qquad(k=0, 1, \ldots, 5).$$

Số hạng chứa $x^2$ ứng với $5-k=2$, tức $k=3$. Hệ số của nó là
$$C_5^3\cdot2^2\cdot(-3)^3=10\cdot4\cdot(-27)=-1\,080.$$

b) Số hạng tổng quát của khai triển là
$$C_5^k\left(x^2\right)^{5-k}\left(-\frac{2}{x^3}\right)^k=C_5^k(-2)^k\,x^{10-2k-3k}=C_5^k(-2)^k\,x^{10-5k}.$$

Số hạng không chứa $x$ ứng với $10-5k=0$, tức $k=2$. Số hạng đó là $C_5^2(-2)^2=10\cdot4=40$.

Vậy hệ số của $x^2$ ở câu a) là $-1\,080$ và số hạng không chứa $x$ ở câu b) là $40$.

**Đáp số.** a) $-1\,080$; b) $40$.
:::

### Mức vận dụng cao

:::exercise
Từ các chữ số $0, 1, 2, 3, 4, 5$ có thể lập được bao nhiêu số tự nhiên có năm chữ số đôi một khác nhau và chia hết cho $3$?

::hint
**Kiến thức:** Một số chia hết cho $3$ khi và chỉ khi tổng các chữ số của nó chia hết cho $3$.

**Gợi ý các bước:**
1. Số có năm chữ số khác nhau dùng $5$ trong $6$ chữ số, tức bỏ ra đúng một chữ số.
2. Tổng sáu chữ số là $15$; tìm chữ số bị bỏ để tổng còn lại chia hết cho $3$.
3. Với mỗi bộ năm chữ số, đếm số cách xếp sao cho chữ số đầu khác $0$.

::solution
Số cần lập dùng đúng $5$ trong $6$ chữ số $0, 1, 2, 3, 4, 5$, tức là bỏ ra một chữ số $m$. Tổng sáu chữ số là $0+1+2+3+4+5=15$, nên tổng năm chữ số được dùng là $15-m$.

Số chia hết cho $3$ khi và chỉ khi $15-m$ chia hết cho $3$. Vì $15$ chia hết cho $3$ nên $m$ chia hết cho $3$, tức $m=0$ hoặc $m=3$.

Trường hợp $m=0$: dùng các chữ số $1, 2, 3, 4, 5$. Mọi cách xếp đều hợp lệ, có $5!=120$ số.

Trường hợp $m=3$: dùng các chữ số $0, 1, 2, 4, 5$. Có $5!=120$ cách xếp, trong đó có $4!=24$ cách chữ số $0$ đứng đầu. Có $120-24=96$ số.

Theo quy tắc cộng, có $120+96=216$ số.

Vậy lập được $216$ số thoả mãn đề bài.

**Đáp số.** $216$ số.
:::

:::exercise
Cho đa giác lồi có $12$ đỉnh. Có bao nhiêu tam giác có ba đỉnh là ba đỉnh của đa giác và không có cạnh nào là cạnh của đa giác?

::hint
**Kiến thức:** Phần bù; tổ hợp $C_n^3$.

**Gợi ý các bước:**
1. Đếm tất cả tam giác, rồi trừ đi các tam giác có cạnh là cạnh của đa giác.
2. Có đúng $2$ cạnh như vậy: ba đỉnh liên tiếp.
3. Có đúng $1$ cạnh như vậy: chọn cạnh đó, rồi chọn đỉnh thứ ba không kề hai đầu cạnh.

::solution
Đa giác lồi nên không có ba đỉnh nào thẳng hàng. Số tam giác có ba đỉnh là đỉnh của đa giác là
$$C_{12}^3=\frac{12\cdot11\cdot10}{3!}=220.$$

Vì đa giác có $12>3$ đỉnh nên không tam giác nào có cả ba cạnh là cạnh của đa giác.

Tam giác có đúng $2$ cạnh là cạnh của đa giác có ba đỉnh là ba đỉnh liên tiếp. Mỗi bộ ba đỉnh liên tiếp được xác định bởi đỉnh ở giữa, nên có $12$ tam giác như vậy.

Tam giác có đúng $1$ cạnh là cạnh của đa giác: chọn cạnh đó có $12$ cách. Đỉnh thứ ba khác hai đầu của cạnh và không kề với chúng (nếu kề thì tam giác có thêm một cạnh nữa của đa giác), nên có $12-4=8$ cách. Có $12\cdot8=96$ tam giác.

Số tam giác không có cạnh nào là cạnh của đa giác là $220-12-96=112$.

Vậy có $112$ tam giác thoả mãn đề bài.

**Đáp số.** $112$ tam giác.
:::

## Lời nhắn cuối

Quay lại câu hỏi ở đầu: có bao nhiêu cách? Gần như mọi bài trong chương đều được giải bằng ba câu hỏi nhỏ: công việc gồm các phương án hay các công đoạn; ta lấy hết hay chỉ lấy một phần; thứ tự có quan trọng không. Thêm hai thói quen nữa: xếp chỗ có điều kiện trước, và nghĩ đến phần bù khi gặp chữ "ít nhất". Khi còn lúng túng, bạn mở lại các bài [Quy tắc đếm](lesson:counting-rules), [Hoán vị, chỉnh hợp và tổ hợp](lesson:permutations-combinations) và [Nhị thức Newton](lesson:binomial-theorem). Rồi tự đặt cho mình vài bài nhỏ, như số trận của giải bóng đá lớp bạn, và thử với số nhỏ để kiểm tra công thức: làm vài lần, bạn sẽ đếm nhanh và chắc tay hơn hẳn.
