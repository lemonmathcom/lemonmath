---
title: "Logic và lập luận: nói thật, suy ngược, bất biến"
description: "Logic trong các kì thi Olympic: câu đố ai nói thật, suy ngược từ kết quả, đại lượng bất biến, tính chẵn lẻ và nguyên lí Dirichlet."
minutes: 45
---

:::goals
- Giải câu đố "ai nói thật, ai nói dối" bằng cách xét từng trường hợp và tìm chỗ mâu thuẫn.
- Suy ngược từ kết quả cuối cùng để tìm số ban đầu.
- Tìm một đại lượng không đổi (bất biến), nhất là tính chẵn lẻ, để chứng minh một điều không thể xảy ra.
- Dùng nguyên lí Dirichlet để tìm số lượng nhỏ nhất "chắc chắn" đạt được một điều gì đó.
:::

Trong mỗi đề UKMT hay AMC luôn có vài câu không cần công thức nào cả: một câu đố về người nói thật và người nói dối, một trò chơi xóa số trên bảng, hay câu hỏi "cần lấy ít nhất bao nhiêu chiếc tất". Những câu này thường làm học sinh lúng túng vì không biết bắt đầu từ đâu. Tin vui là chúng chỉ dùng một vài cách nghĩ lặp đi lặp lại. Khi đã quen, bạn sẽ thấy đây là những câu vui nhất trong đề.

## Ai nói thật, ai nói dối

Trên một hòn đảo có hai loại người: **hiệp sĩ** luôn nói thật, còn **kẻ nói dối** luôn nói sai. Cách giải gần như luôn giống nhau: **giả sử** một người thuộc một loại, suy ra hệ quả, và xem có dẫn đến **mâu thuẫn** không. Trường hợp nào không mâu thuẫn là đáp án.

:::example Một câu nói về cả hai người
An nói: "Cả tôi và Bình đều là kẻ nói dối." Mỗi người là loại nào?

**Lời giải.** Nếu An là hiệp sĩ thì câu của An đúng, nghĩa là An là kẻ nói dối: mâu thuẫn. Vậy An là kẻ nói dối.

Khi đó câu của An sai, tức là không phải cả hai đều nói dối.

An đã là kẻ nói dối, nên Bình phải là hiệp sĩ.
:::

Khi đề cho biết "có đúng một người nói thật", hãy tìm **hai câu trái ngược nhau**. Trong hai câu đó, đúng một câu đúng, nên mọi câu còn lại đều sai.

:::example Ai làm vỡ bình hoa?
Một trong bốn bạn An, Bình, Chi, Dũng làm vỡ bình hoa. An nói: "Bình làm vỡ." Bình nói: "Dũng làm vỡ." Chi nói: "Tôi không làm vỡ." Dũng nói: "Bình nói sai." Biết rằng có đúng một bạn nói thật. Ai làm vỡ bình hoa?

**Lời giải.** Câu của Bình và câu của Dũng trái ngược nhau, nên đúng một trong hai câu này là thật.

Vì chỉ có một người nói thật, câu của An và câu của Chi đều sai.

Câu của Chi sai nghĩa là Chi làm vỡ bình hoa. Kiểm tra: khi đó An sai, Bình sai, Chi sai, còn Dũng nói đúng. Có đúng một người nói thật, khớp với đề.
:::

## Suy ngược từ kết quả

Khi đề cho biết kết quả cuối cùng của một chuỗi bước, hãy **đi ngược** từ cuối lên đầu. Mỗi bước đổi thành phép ngược của nó: cộng thành trừ, nhân thành chia, "tiêu một nửa" thành "gấp đôi".

:::example Đi chợ hai lần
Mai đi hai cửa hàng. Ở mỗi cửa hàng, Mai tiêu một nửa số tiền đang có rồi tiêu thêm $2$ nghìn đồng. Cuối cùng Mai còn $3$ nghìn đồng. Lúc đầu Mai có bao nhiêu tiền?

**Lời giải.** Đi ngược cửa hàng thứ hai: trước khi tiêu thêm $2$ nghìn, Mai có $3+2=5$ nghìn, và đó là một nửa số tiền trước khi vào cửa hàng. Vậy trước cửa hàng thứ hai, Mai có $10$ nghìn đồng.

Đi ngược cửa hàng thứ nhất: $10+2=12$, rồi gấp đôi được $24$ nghìn đồng.

Kiểm tra: từ $24$ nghìn, Mai tiêu $12+2=14$, còn $10$; tiêu $5+2=7$, còn $3$.
:::

## Bất biến và tính chẵn lẻ

Một **bất biến** là đại lượng không thay đổi sau mỗi bước. Khi đề hỏi "có thể ... được không?", hãy tìm một bất biến: nếu trạng thái đầu và trạng thái cần đạt có bất biến khác nhau, thì câu trả lời là **không**. Bất biến hay gặp nhất là **tính chẵn lẻ** của một tổng.

:::example Xóa số trên bảng
Trên bảng có các số $1, 2, 3, \ldots, 10$. Mỗi lần, ta xóa hai số $a$, $b$ bất kì và viết thêm số $|a-b|$. Sau $9$ lần chỉ còn một số. Số đó có thể bằng $0$ không?

**Lời giải.** Xét tổng các số trên bảng. Khi thay $a$ và $b$ bằng $|a-b|$, tổng giảm đi $a+b-|a-b|$, bằng hai lần số nhỏ hơn, là một số chẵn.

Vậy tính chẵn lẻ của tổng không đổi. Lúc đầu tổng là $1+2+\cdots+10=55$, một số lẻ.

Do đó số cuối cùng luôn lẻ, và không thể bằng $0$.
:::

Tô màu cũng là một cách tạo bất biến: trên bàn cờ, mỗi quân domino luôn che đúng một ô trắng và một ô đen, dù đặt ở đâu.

## Nguyên lí Dirichlet

:::theorem Nguyên lí Dirichlet (nguyên lí ngăn kéo)
Nếu xếp $n+1$ đồ vật vào $n$ ngăn kéo, thì có ít nhất một ngăn chứa từ $2$ đồ vật trở lên. Tổng quát hơn, nếu xếp $kn+1$ đồ vật vào $n$ ngăn, thì có một ngăn chứa ít nhất $k+1$ đồ vật.
:::

Câu hỏi kiểu "cần lấy **ít nhất** bao nhiêu để **chắc chắn** có ..." luôn giải bằng cách nghĩ đến **trường hợp xấu nhất**: bạn lấy càng lâu càng tốt mà vẫn chưa đạt, rồi cộng thêm một.

:::example Lấy tất trong bóng tối
Trong ngăn kéo có $10$ chiếc tất đỏ và $10$ chiếc tất xanh. Trời tối, bạn không nhìn thấy màu. Cần lấy ít nhất bao nhiêu chiếc để chắc chắn có $2$ chiếc cùng màu? Và bao nhiêu chiếc để chắc chắn có $2$ chiếc màu đỏ?

**Lời giải.** Có $2$ màu, giống như $2$ ngăn kéo. Lấy $2$ chiếc thì có thể một đỏ một xanh, nhưng lấy $3$ chiếc thì chắc chắn có hai chiếc cùng màu.

Với câu thứ hai, trường hợp xấu nhất là bạn lấy hết $10$ chiếc xanh trước. Sau đó cần thêm $2$ chiếc nữa, đều là màu đỏ.

Vậy cần $3$ chiếc cho câu thứ nhất và $10+2=12$ chiếc cho câu thứ hai.
:::

:::warning Những chỗ hay nhầm
- **Chỉ thử một trường hợp.** Trong câu đố nói thật, tìm được một trường hợp hợp lí chưa đủ: hãy kiểm tra rằng các trường hợp kia đều mâu thuẫn.
- **Quên rằng "nói sai" là phủ định.** Phủ định của "cả hai đều nói dối" là "ít nhất một người nói thật", không phải "cả hai đều nói thật".
- **Suy ngược nhưng giữ nguyên thứ tự phép tính.** Khi đi ngược, phải đảo cả phép tính lẫn thứ tự các bước.
- **Dùng trường hợp may mắn thay vì xấu nhất.** "Chắc chắn" nghĩa là đúng cả khi bạn gặp xui nhất.
Ai cũng từng vấp những lỗi này. Hãy nhớ lại ví dụ bình hoa: tìm chỗ mâu thuẫn trước, rồi mọi thứ tự sáng ra.
:::

:::tip Viết bảng
Với câu đố có nhiều người và nhiều câu nói, hãy kẻ một bảng nhỏ: mỗi dòng là một trường hợp, mỗi cột là một câu nói, và đánh dấu Đ hay S. Chỉ một dòng thỏa mãn đề là đáp án.
:::

:::terms
- knight | hiệp sĩ (người luôn nói thật)
- knave | kẻ nói dối
- contradiction | mâu thuẫn
- working backwards | suy ngược
- invariant | bất biến
- parity | tính chẵn lẻ
- pigeonhole principle | nguyên lí Dirichlet (nguyên lí ngăn kéo)
- worst case | trường hợp xấu nhất
:::

Bài logic không cần công thức, chỉ cần lập luận cẩn thận từng bước. Bạn thử giả sử một điều rồi xem nó dẫn tới đâu, mâu thuẫn chính là manh mối quý.

## Bài tập tương tự

:::exercise Hai người trên đảo
An nói: "Bình là hiệp sĩ." Bình nói: "An và tôi khác loại nhau." Mỗi người là loại nào?

::hint
**Kiến thức cần dùng:** giả sử, rồi tìm mâu thuẫn.

**Các bước:**
1. Giả sử An là hiệp sĩ, xem câu của Bình có đúng không.
2. Xét trường hợp An là kẻ nói dối.

::solution
Nếu An là hiệp sĩ thì Bình là hiệp sĩ, nên câu của Bình đúng: hai người khác loại. Mâu thuẫn, vì cả hai đều là hiệp sĩ.

Vậy An là kẻ nói dối, nên Bình là kẻ nói dối. Câu của Bình phải sai: hai người cùng loại. Điều này đúng.

**Đáp số.** Cả hai đều là kẻ nói dối.
:::

:::exercise Đoán số
Em nghĩ một số, cộng thêm $5$, nhân với $4$, rồi trừ đi $6$, được $50$. Bạn đã nghĩ số nào?

::hint
**Kiến thức cần dùng:** suy ngược.

**Các bước:**
1. Bắt đầu từ $50$, cộng $6$.
2. Chia cho $4$, rồi trừ $5$.

::solution
Đi ngược: $50+6=56$, rồi $56:4=14$, rồi $14-5=9$.

Kiểm tra: $(9+5)\cdot4-6=56-6=50$.

**Đáp số.** $9$.
:::

:::exercise Cùng tháng sinh
Cần ít nhất bao nhiêu học sinh để chắc chắn có $3$ bạn sinh cùng một tháng?

::hint
**Kiến thức cần dùng:** nguyên lí Dirichlet với $12$ ngăn kéo là $12$ tháng.

**Các bước:**
1. Trường hợp xấu nhất: mỗi tháng có đúng $2$ bạn.
2. Thêm một bạn nữa.

::solution
Với $2\cdot12=24$ học sinh, có thể mỗi tháng có đúng $2$ bạn, chưa có tháng nào đủ $3$.

Thêm một bạn nữa thì bạn đó rơi vào một tháng đã có $2$ bạn.

**Đáp số.** $25$ học sinh.
:::

:::exercise Bảy số lẻ
Có thể chọn $7$ số lẻ có tổng bằng $100$ không?

::hint
**Kiến thức cần dùng:** tổng của một số lẻ các số lẻ.

**Các bước:**
1. Hai số lẻ cộng lại là số chẵn.
2. Ghép $7$ số thành các cặp, còn thừa một số.

::solution
Ghép $6$ số thành $3$ cặp, mỗi cặp có tổng chẵn. Cộng thêm số lẻ còn lại, tổng là một số lẻ.

Mà $100$ là số chẵn.

**Đáp số.** Không thể.
:::

:::exercise Ba màu tất
Trong ngăn kéo có $5$ chiếc tất trắng, $7$ chiếc tất đen và $4$ chiếc tất xám. Cần lấy ít nhất bao nhiêu chiếc (không nhìn) để chắc chắn có $2$ chiếc tất đen?

::hint
**Kiến thức cần dùng:** trường hợp xấu nhất.

**Các bước:**
1. Xui nhất là lấy hết tất trắng và tất xám trước.
2. Sau đó cần thêm bao nhiêu chiếc đen?

::solution
Trường hợp xấu nhất: bạn lấy hết $5$ chiếc trắng và $4$ chiếc xám, tức là $9$ chiếc mà chưa có chiếc đen nào.

Sau đó lấy thêm $2$ chiếc, đều là màu đen.

**Đáp số.** $11$ chiếc.
:::

## Bài tập vận dụng

:::exercise Ba hộp ghi nhãn sai
Có ba hộp ghi nhãn "Táo", "Cam" và "Táo và cam". Biết cả ba nhãn đều ghi sai. Bạn chỉ được lấy ra một quả từ một hộp, không nhìn vào trong. Nên lấy từ hộp nào để biết chính xác cả ba hộp?

::hint
**Kiến thức cần dùng:** chọn hộp mà một quả là đủ để biết hộp đó chứa gì.

**Các bước:**
1. Hộp ghi "Táo và cam" thật ra chỉ chứa một loại quả.
2. Biết hộp đó rồi, hai nhãn sai còn lại cho bạn biết hai hộp kia.

::solution
Lấy từ hộp ghi "Táo và cam". Nhãn sai, nên hộp này chỉ chứa một loại. Giả sử bạn lấy được táo: hộp này là hộp Táo.

Hộp ghi "Cam" không chứa cam (nhãn sai) và không phải hộp Táo, nên là hộp Táo và cam. Hộp còn lại, ghi "Táo", là hộp Cam.

Nếu bạn lấy được cam, lập luận tương tự.

**Đáp số.** Lấy từ hộp ghi "Táo và cam".
:::

:::exercise Lá sen trên mặt hồ
Diện tích lá sen trên một mặt hồ tăng gấp đôi mỗi ngày. Ngày thứ $30$ lá sen phủ kín cả hồ. Ngày thứ mấy lá sen phủ được một nửa hồ?

::hint
**Kiến thức cần dùng:** suy ngược.

**Các bước:**
1. Từ ngày thứ $30$ lùi lại một ngày thì diện tích thay đổi thế nào?

::solution
Mỗi ngày diện tích gấp đôi, nên lùi lại một ngày thì diện tích chỉ còn một nửa.

Ngày thứ $30$ phủ kín hồ, nên ngày thứ $29$ phủ một nửa hồ.

**Đáp số.** Ngày thứ $29$.
:::

:::exercise Bàn cờ bị cắt góc
Một bàn cờ $8\cdot8$ bị cắt đi hai ô ở hai góc đối diện. Có thể phủ kín $62$ ô còn lại bằng $31$ quân domino, mỗi quân che hai ô kề nhau, không?

::hint
**Kiến thức cần dùng:** mỗi quân domino che một ô trắng và một ô đen.

**Các bước:**
1. Hai ô ở hai góc đối diện có cùng màu không?
2. Đếm số ô trắng và ô đen còn lại.

::solution
Hai ô ở hai góc đối diện cùng màu, chẳng hạn cùng màu trắng. Bàn cờ có $32$ ô trắng và $32$ ô đen, nên sau khi cắt còn $30$ ô trắng và $32$ ô đen.

$31$ quân domino luôn che đúng $31$ ô trắng và $31$ ô đen. Số ô hai màu không bằng nhau, nên không phủ được.

**Đáp số.** Không thể.
:::

:::exercise Cặp số có tổng 11
Từ các số $1, 2, \ldots, 10$, cần chọn ít nhất bao nhiêu số để chắc chắn có hai số có tổng bằng $11$?

::hint
**Kiến thức cần dùng:** chia các số thành các "ngăn kéo" là cặp có tổng $11$.

**Các bước:**
1. Liệt kê các cặp có tổng $11$.
2. Mỗi cặp là một ngăn kéo; áp dụng nguyên lí Dirichlet.

::solution
Có $5$ cặp có tổng $11$: $(1;10)$, $(2;9)$, $(3;8)$, $(4;7)$, $(5;6)$.

Chọn $5$ số, mỗi số từ một cặp khác nhau (ví dụ $1, 2, 3, 4, 5$), thì chưa có cặp nào. Chọn $6$ số thì có hai số rơi vào cùng một cặp.

**Đáp số.** $6$ số.
:::

:::exercise Thử thách: năm người tự nhận xét
Năm người trên đảo lần lượt nói: "Trong chúng ta có đúng $1$ người nói dối", "... đúng $2$ người nói dối", "... đúng $3$ người", "... đúng $4$ người", "... đúng $5$ người nói dối". Có bao nhiêu hiệp sĩ?

::hint
**Kiến thức cần dùng:** năm câu nói này không thể đúng cùng lúc hai câu.

**Các bước:**
1. Nhiều nhất bao nhiêu câu đúng?
2. Xét trường hợp không câu nào đúng.

::solution
Năm câu nói ra năm con số khác nhau, nên nhiều nhất một câu đúng.

Nếu không câu nào đúng, cả năm người nói dối, thì câu "đúng $5$ người nói dối" lại đúng: mâu thuẫn.

Vậy có đúng một câu đúng, tức là đúng $4$ người nói dối, và người nói "đúng $4$ người nói dối" là hiệp sĩ duy nhất.

**Đáp số.** $1$ hiệp sĩ.
:::

:::quiz
::mc NB
Hiệp sĩ luôn nói thật. Câu nào sau đây hiệp sĩ **không thể** nói?
A. "Tôi là hiệp sĩ."
B. "Tôi là kẻ nói dối."
C. "$2+2=4$."
D. "Hôm nay trời mưa hoặc không mưa."
::key B
Nếu hiệp sĩ nói "Tôi là kẻ nói dối" thì câu đó sai, mà hiệp sĩ không bao giờ nói sai.

::mc TH
Bạn nghĩ một số, nhân với $2$, cộng $6$, rồi chia cho $4$ được $5$. Số em nghĩ là
A. $7$
B. $13$
C. $4$
D. $8$
::key A
Suy ngược: $5\cdot4=20$, $20-6=14$, $14:2=7$.

::mc TH
Lớp có $30$ học sinh. Chắc chắn có ít nhất bao nhiêu bạn sinh cùng một tháng?
A. $2$
B. $4$
C. $3$
D. $5$
::key C
$30=2\cdot12+6$, nên có một tháng chứa ít nhất $2+1=3$ bạn.

::mc VD
Trên bảng có các số $1, 2, 3, 4, 5, 6$. Mỗi lần xóa hai số và viết hiệu (số lớn trừ số nhỏ) của chúng. Khi còn một số, số đó có thể là
A. $0$
B. $2$
C. $4$
D. $1$
::key D
Tổng $1+2+\cdots+6=21$ lẻ và tính chẵn lẻ của tổng không đổi, nên số cuối cùng lẻ. Chỉ có $1$ là số lẻ.

::tf NB TH TH VD
An nói: "Bình là kẻ nói dối." Bình nói: "An và tôi cùng loại." Xét tính đúng sai của các mệnh đề sau:
a) An là hiệp sĩ.
b) Bình là hiệp sĩ.
c) Câu của Bình là câu sai.
d) Có đúng một người nói thật.
::key T F T T
Nếu An nói dối thì Bình là hiệp sĩ, câu của Bình đúng nên An cũng là hiệp sĩ: mâu thuẫn. Vậy An là hiệp sĩ, Bình là kẻ nói dối, và câu của Bình sai.

::sa TH
Ngăn kéo có $6$ chiếc tất đỏ, $6$ chiếc tất xanh và $6$ chiếc tất trắng. Cần lấy ít nhất bao nhiêu chiếc để chắc chắn có $2$ chiếc cùng màu?
::key 4
Có $3$ màu; lấy $3$ chiếc có thể mỗi chiếc một màu, lấy $4$ chiếc thì chắc chắn có hai chiếc cùng màu.

::sa VD
Từ các số $1, 2, \ldots, 8$, cần chọn ít nhất bao nhiêu số để chắc chắn có hai số có tổng bằng $9$?
::key 5
Có $4$ cặp có tổng $9$: $(1;8)$, $(2;7)$, $(3;6)$, $(4;5)$. Chọn $5$ số thì có hai số cùng một cặp.
:::
