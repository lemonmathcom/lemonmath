---
title: "Hình học: góc, diện tích và tam giác vuông"
description: "Hình học trong các kì thi Olympic: tổng các góc, định lí Pythagore, diện tích bằng cách cắt và bù, tam giác đồng dạng và đường tròn."
minutes: 45
---

:::goals
- Dùng tổng các góc của tam giác và đa giác để tính góc, kể cả khi phải đi qua vài bước.
- Dùng định lí Pythagore và nhận ra nhanh các bộ ba Pythagore quen thuộc.
- Tính diện tích bằng cách cắt hình, bù hình, hoặc so sánh các tam giác có cùng chiều cao.
- Dùng tỉ số đồng dạng: độ dài nhân với $k$ thì diện tích nhân với $k^2$.
:::

Trong một đề UKMT hay AMC, gần một phần tư số câu có hình vẽ. Điều thú vị là hầu như không câu nào cần đến công thức phức tạp: chỉ vài sự kiện về góc, định lí Pythagore, vài cách tính diện tích, và một con mắt biết nhìn ra hình quen thuộc ẩn trong hình lạ. Bí quyết thường nằm ở một đường kẻ thêm, hoặc ở việc tính phần "thừa ra" thay vì tính thẳng phần cần tìm. Bài này gom lại những công cụ đó để bạn dùng được ngay.

## Góc: những sự kiện cần thuộc

Gần như mọi bài tính góc đều chỉ dùng vài sự kiện sau: các góc trên một đường thẳng có tổng $180^\circ$, các góc quanh một điểm có tổng $360^\circ$, hai đường thẳng song song tạo ra các góc so le trong bằng nhau, và tam giác cân có hai góc ở đáy bằng nhau.

:::theorem Tổng các góc của đa giác
Tổng ba góc của một tam giác là $180^\circ$. Một đa giác lồi $n$ cạnh chia được thành $n-2$ tam giác, nên tổng các góc trong của nó là
$$(n-2)\cdot180^\circ.$$
Tổng các góc ngoài (mỗi đỉnh lấy một góc) của mọi đa giác lồi luôn bằng $360^\circ$.
:::

:::example Góc của bát giác đều
Mỗi góc trong của một bát giác đều bằng bao nhiêu độ?

**Lời giải.** Bát giác có $8$ cạnh, nên tổng các góc trong là $(8-2)\cdot180^\circ=1080^\circ$.

Tám góc bằng nhau, nên mỗi góc bằng $1080^\circ:8=135^\circ$.

Cách khác: mỗi góc ngoài bằng $360^\circ:8=45^\circ$, nên mỗi góc trong bằng $180^\circ-45^\circ=135^\circ$.
:::

:::example Tia phân giác trong tam giác cân
Tam giác $ABC$ cân tại $A$ có $\widehat{A}=40^\circ$. Tia phân giác của góc $B$ cắt cạnh $AC$ tại $D$. Tính $\widehat{BDC}$.

**Lời giải.** Hai góc ở đáy bằng nhau: $\widehat{B}=\widehat{C}=(180^\circ-40^\circ):2=70^\circ$.

Tia phân giác chia đôi góc $B$, nên $\widehat{DBC}=35^\circ$.

Trong tam giác $DBC$: $\widehat{BDC}=180^\circ-35^\circ-70^\circ=75^\circ$.
:::

:::diagram Tam giác ABC cân tại A, góc A bằng 40 độ, BD là tia phân giác của góc B
alt: Tam giác cân ABC với đỉnh A ở trên, hai cạnh AB và AC có dấu bằng nhau, đoạn BD nối B với điểm D trên cạnh AC
point A 0,2.75 "A"
point B -1,0 "B"
point C 1,0 "C"
point D 0.59,1.12 "D"
polygon A B C
segment B D
mark A B 1
mark A C 1
angle B A C "40°"
:::

## Định lí Pythagore và bộ ba Pythagore

:::theorem Định lí Pythagore
Trong tam giác vuông có hai cạnh góc vuông $a$, $b$ và cạnh huyền $c$:
$$a^2+b^2=c^2.$$
Ngược lại, nếu ba cạnh của một tam giác thỏa mãn $a^2+b^2=c^2$ thì tam giác đó vuông.
:::

Các đề thi rất thích những tam giác vuông có ba cạnh đều là số nguyên, gọi là **bộ ba Pythagore**. Nên thuộc lòng những bộ sau: $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$. Nhân cả ba số với cùng một số cũng được bộ ba mới, chẳng hạn $(6, 8, 10)$ hay $(9, 12, 15)$. Nhận ra chúng giúp bạn khỏi phải khai căn.

:::example Chiếc thang trượt
Một chiếc thang dài $13$ m dựa vào tường, chân thang cách chân tường $5$ m. Đầu thang trượt xuống sao cho nó chỉ còn cao $5$ m so với mặt đất. Chân thang đã trượt ra xa thêm bao nhiêu mét?

**Lời giải.** Lúc đầu, độ cao của đầu thang là $\sqrt{13^2-5^2}=\sqrt{144}=12$ m (bộ ba $5, 12, 13$).

Lúc sau, đầu thang cao $5$ m, nên chân thang cách tường $\sqrt{13^2-5^2}=12$ m.

Vậy chân thang trượt ra thêm $12-5=7$ m.
:::

## Diện tích: cắt, ghép và bù trừ

Diện tích tam giác bằng một nửa đáy nhân chiều cao. Từ đó có hai hệ quả rất hay dùng:

- Hai tam giác có **cùng chiều cao** thì tỉ số diện tích bằng tỉ số hai đáy.
- Khi hình cần tìm có dạng lạ, hãy tính diện tích **cả hình lớn rồi trừ đi các phần thừa**, vì các phần thừa thường là tam giác vuông dễ tính.

:::example Tam giác trong hình vuông
Hình vuông $ABCD$ có cạnh $10$ cm. $M$ là trung điểm của $AB$ và $N$ là trung điểm của $BC$. Tính diện tích tam giác $DMN$.

**Lời giải.** Tính diện tích hình vuông rồi trừ ba tam giác vuông ở góc.

Tam giác $AMD$ có hai cạnh góc vuông $5$ và $10$: diện tích $\dfrac12\cdot5\cdot10=25$. Tam giác $MBN$: $\dfrac12\cdot5\cdot5=12{,}5$. Tam giác $NCD$: $\dfrac12\cdot5\cdot10=25$.

Vậy diện tích tam giác $DMN$ là $100-25-12{,}5-25=37{,}5$ cm².
:::

:::diagram Hình vuông ABCD cạnh 10 với M, N là trung điểm của AB và BC; tam giác DMN ở giữa
alt: Hình vuông ABCD, điểm M giữa cạnh trên AB, điểm N giữa cạnh phải BC, tam giác DMN nối đỉnh dưới bên trái D với M và N
point A 0,10 "A"
point B 10,10 "B"
point C 10,0 "C"
point D 0,0 "D"
point M 5,10 "M"
point N 10,5 "N"
polygon A B C D
polygon D M N
:::

## Tam giác đồng dạng và đường tròn

Hai tam giác **đồng dạng** khi chúng có các góc tương ứng bằng nhau; khi đó các cạnh tương ứng tỉ lệ với cùng một số $k$. Trường hợp hay gặp nhất: một đường thẳng song song với một cạnh của tam giác cắt ra một tam giác nhỏ đồng dạng với tam giác lớn.

:::theorem Độ dài và diện tích khi phóng to
Nếu mọi độ dài được nhân với $k$ thì diện tích được nhân với $k^2$ (và thể tích được nhân với $k^3$).
:::

:::example Hình thang dưới đường song song
Tam giác $ABC$ có $D$ trên $AB$, $E$ trên $AC$ sao cho $DE$ song song với $BC$, $AD=2$ và $DB=3$. Diện tích tam giác $ADE$ là $8$. Tính diện tích hình thang $DECB$.

**Lời giải.** Tam giác $ADE$ đồng dạng với tam giác $ABC$ với tỉ số $\dfrac{AD}{AB}=\dfrac25$.

Tỉ số diện tích là $\left(\dfrac25\right)^2=\dfrac4{25}$, nên diện tích tam giác $ABC$ là $8\cdot\dfrac{25}4=50$.

Vậy diện tích hình thang là $50-8=42$.
:::

Với đường tròn bán kính $r$: chu vi là $2\pi r$ và diện tích là $\pi r^2$. Một sự kiện rất hay dùng: **góc nội tiếp chắn nửa đường tròn là góc vuông**. Vì thế, nếu một tam giác vuông nội tiếp đường tròn thì cạnh huyền là đường kính.

:::warning Những chỗ hay nhầm
- **Nhân đôi cạnh thì diện tích cũng gấp đôi.** Sai: diện tích gấp $4$ lần. Độ dài nhân $k$ thì diện tích nhân $k^2$.
- **Dùng Pythagore cho tam giác không vuông.** Định lí chỉ đúng khi có góc vuông, và cạnh huyền luôn là cạnh dài nhất.
- **Tin vào hình vẽ.** Đề thi thường ghi "hình không theo tỉ lệ". Hãy tính, đừng đo.
- **Nhầm góc trong với góc ngoài.** Góc ngoài của đa giác đều $n$ cạnh là $360^\circ:n$, góc trong là $180^\circ$ trừ góc đó.
Ai cũng từng vấp những lỗi này. Khi bí, hãy quay lại hình vuông $ABCD$ ở trên: lấy cả hình rồi bớt đi phần thừa.
:::

:::tip Kẻ thêm một đường
Khi chưa thấy hướng đi, hãy thử kẻ một đường chéo, một đường cao, hoặc nối tâm đường tròn với các điểm trên đường tròn. Đường kẻ thêm thường tạo ra một tam giác vuông hoặc một tam giác cân mà bạn đã biết cách xử lí.
:::

:::terms
- interior angle, exterior angle | góc trong, góc ngoài
- regular polygon | đa giác đều
- isosceles triangle | tam giác cân
- angle bisector | tia phân giác
- hypotenuse | cạnh huyền
- Pythagorean triple | bộ ba Pythagore
- similar triangles | tam giác đồng dạng
- scale factor | tỉ số đồng dạng
- circumference | chu vi đường tròn
:::

Hình học thi đấu thường chỉ cần vài công cụ quen thuộc dùng thật khéo. Bạn vẽ hình lớn, rõ ràng và tìm những tam giác vuông hay tam giác cân ẩn trong đó.

## Bài tập tương tự

:::exercise Đa giác đều có góc 150 độ
Mỗi góc trong của một đa giác đều bằng $150^\circ$. Đa giác đó có bao nhiêu cạnh?

::hint
**Kiến thức cần dùng:** tổng các góc ngoài của đa giác lồi là $360^\circ$.

**Các bước:**
1. Tính mỗi góc ngoài.
2. Chia $360^\circ$ cho góc ngoài.

::solution
Mỗi góc ngoài bằng $180^\circ-150^\circ=30^\circ$.

Tổng các góc ngoài là $360^\circ$, nên số cạnh là $360:30=12$.

**Đáp số.** $12$ cạnh.
:::

:::exercise Cạnh huyền
Một tam giác vuông có hai cạnh góc vuông dài $9$ cm và $12$ cm. Tính cạnh huyền.

::hint
**Kiến thức cần dùng:** định lí Pythagore, hoặc bộ ba $(3, 4, 5)$.

**Các bước:**
1. Để ý $9=3\cdot3$ và $12=3\cdot4$.
2. Hoặc tính $\sqrt{9^2+12^2}$.

::solution
Ta có $9^2+12^2=81+144=225=15^2$.

Đây chính là bộ ba $(3, 4, 5)$ nhân với $3$.

**Đáp số.** $15$ cm.
:::

:::exercise Hình chữ nhật nội tiếp đường tròn
Một hình chữ nhật có các cạnh $6$ cm và $8$ cm, bốn đỉnh nằm trên một đường tròn. Tính diện tích hình tròn đó theo $\pi$.

::hint
**Kiến thức cần dùng:** góc vuông nội tiếp chắn nửa đường tròn, nên đường chéo hình chữ nhật là đường kính.

**Các bước:**
1. Tính đường chéo.
2. Lấy bán kính bằng nửa đường chéo.

::solution
Đường chéo là $\sqrt{6^2+8^2}=\sqrt{100}=10$ cm, và nó là đường kính.

Bán kính bằng $5$ cm, nên diện tích là $\pi\cdot5^2=25\pi$ cm².

**Đáp số.** $25\pi$ cm².
:::

:::exercise Hai tam giác chung đỉnh
Điểm $D$ nằm trên cạnh $BC$ của tam giác $ABC$ với $BD=3$ và $DC=5$. Diện tích tam giác $ABD$ là $12$. Tính diện tích tam giác $ABC$.

::hint
**Kiến thức cần dùng:** hai tam giác $ABD$ và $ADC$ có cùng chiều cao hạ từ $A$.

**Các bước:**
1. So sánh hai đáy $BD$ và $DC$.
2. Tính diện tích tam giác $ADC$ rồi cộng lại.

::solution
Hai tam giác $ABD$ và $ADC$ có cùng chiều cao từ $A$, nên tỉ số diện tích bằng $BD:DC=3:5$.

Diện tích tam giác $ADC$ là $12\cdot\dfrac53=20$.

Vậy diện tích tam giác $ABC$ là $12+20=32$.

**Đáp số.** $32$.
:::

:::exercise Diện tích tam giác cân
Một tam giác cân có các cạnh $10$, $10$ và $12$. Tính diện tích của nó.

::hint
**Kiến thức cần dùng:** đường cao hạ xuống đáy của tam giác cân chia đôi đáy.

**Các bước:**
1. Đường cao cắt đáy thành hai đoạn $6$.
2. Dùng Pythagore để tính đường cao.

::solution
Đường cao hạ từ đỉnh chia đáy $12$ thành hai đoạn $6$.

Đường cao dài $\sqrt{10^2-6^2}=\sqrt{64}=8$ (bộ ba $6, 8, 10$).

Diện tích là $\dfrac12\cdot12\cdot8=48$.

**Đáp số.** $48$.
:::

## Bài tập vận dụng

:::exercise Phần ngoài cung tròn
Hình vuông $ABCD$ có cạnh $6$ cm. Vẽ một phần tư đường tròn tâm $A$, bán kính $6$ cm, nằm trong hình vuông. Tính diện tích phần hình vuông nằm ngoài phần tư hình tròn đó.

::hint
**Kiến thức cần dùng:** diện tích một phần tư hình tròn là $\dfrac14\pi r^2$.

**Các bước:**
1. Tính diện tích hình vuông.
2. Trừ đi diện tích một phần tư hình tròn.

::solution
Diện tích hình vuông là $6^2=36$ cm².

Phần tư hình tròn có diện tích $\dfrac14\pi\cdot6^2=9\pi$ cm².

Vậy phần còn lại có diện tích $36-9\pi$ cm², khoảng $7{,}73$ cm².

**Đáp số.** $36-9\pi$ cm².
:::

:::exercise Đường cao ngắn nhất
Một tam giác có ba cạnh $7$, $24$ và $25$. Chứng tỏ đó là tam giác vuông, rồi tính đường cao ứng với cạnh $25$.

::hint
**Kiến thức cần dùng:** định lí Pythagore đảo, và cùng một diện tích tính theo hai cách.

**Các bước:**
1. Kiểm tra $7^2+24^2=25^2$.
2. Tính diện tích theo hai cạnh góc vuông, rồi theo cạnh huyền và đường cao.

::solution
Ta có $7^2+24^2=49+576=625=25^2$, nên tam giác vuông, với cạnh huyền $25$.

Diện tích là $\dfrac12\cdot7\cdot24=84$.

Gọi $h$ là đường cao ứng với cạnh huyền: $\dfrac12\cdot25\cdot h=84$, nên $h=\dfrac{168}{25}=6{,}72$.

**Đáp số.** $6{,}72$.
:::

:::exercise Phóng to bức ảnh
Một bức ảnh hình chữ nhật $10$ cm $\times$ $15$ cm được phóng to (giữ nguyên hình dạng) để cạnh ngắn dài $25$ cm. Diện tích bức ảnh tăng lên bao nhiêu lần?

::hint
**Kiến thức cần dùng:** độ dài nhân $k$ thì diện tích nhân $k^2$.

**Các bước:**
1. Tìm tỉ số phóng to $k$.
2. Bình phương $k$.

::solution
Tỉ số phóng to là $k=25:10=2{,}5$.

Diện tích tăng $k^2=2{,}5^2=6{,}25$ lần.

Kiểm tra: ảnh mới là $25\times37{,}5$, diện tích $937{,}5$, còn ảnh cũ là $150$, và $937{,}5:150=6{,}25$.

**Đáp số.** $6{,}25$ lần.
:::

:::exercise Hai tia phân giác gặp nhau
Tam giác $ABC$ có $\widehat{A}=50^\circ$. Tia phân giác của góc $B$ và của góc $C$ cắt nhau tại $I$. Tính $\widehat{BIC}$.

::hint
**Kiến thức cần dùng:** tổng ba góc của tam giác.

**Các bước:**
1. Tính $\widehat{B}+\widehat{C}$.
2. Lấy một nửa tổng đó, rồi dùng tam giác $IBC$.

::solution
Ta có $\widehat{B}+\widehat{C}=180^\circ-50^\circ=130^\circ$.

Trong tam giác $IBC$, hai góc ở $B$ và $C$ là một nửa của $\widehat{B}$ và $\widehat{C}$, nên tổng của chúng là $65^\circ$.

Vậy $\widehat{BIC}=180^\circ-65^\circ=115^\circ$. Để ý rằng kết quả không phụ thuộc vào từng góc $B$, $C$ riêng lẻ.

**Đáp số.** $115^\circ$.
:::

:::exercise Thử thách: tam giác vuông chu vi 30
Một tam giác vuông có ba cạnh là số nguyên và chu vi bằng $30$. Tìm diện tích của nó.

::hint
**Kiến thức cần dùng:** các bộ ba Pythagore và bội của chúng.

**Các bước:**
1. Tính chu vi của các bộ ba $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ và các bội.
2. Tìm bộ có chu vi đúng bằng $30$.

::solution
Bộ $(3, 4, 5)$ có chu vi $12$; bội của nó có chu vi $12, 24, 36, \ldots$, không có $30$.

Bộ $(5, 12, 13)$ có chu vi đúng bằng $30$. Các bộ khác như $(8, 15, 17)$ hay $(7, 24, 25)$ đã có chu vi lớn hơn $30$.

Vậy tam giác có các cạnh $5$, $12$, $13$, và diện tích là $\dfrac12\cdot5\cdot12=30$.

**Đáp số.** $30$.
:::

:::quiz
::mc NB
Tổng các góc trong của một ngũ giác lồi là
A. $360^\circ$
B. $540^\circ$
C. $720^\circ$
D. $900^\circ$
::key B
$(5-2)\cdot180^\circ=540^\circ$.

::mc TH
Một tam giác vuông có cạnh huyền $26$ và một cạnh góc vuông $10$. Cạnh góc vuông còn lại là
A. $16$
B. $20$
C. $24$
D. $36$
::key C
$\sqrt{26^2-10^2}=\sqrt{576}=24$, đó là bộ ba $(5, 12, 13)$ nhân $2$.

::mc TH
Hai tam giác đồng dạng có tỉ số cạnh là $1:3$. Tam giác nhỏ có diện tích $5$. Diện tích tam giác lớn là
A. $15$
B. $30$
C. $135$
D. $45$
::key D
Diện tích nhân $3^2=9$, nên bằng $5\cdot9=45$.

::mc NB
Diện tích hình tròn có đường kính $10$ là
A. $25\pi$
B. $10\pi$
C. $100\pi$
D. $20\pi$
::key A
Bán kính là $5$, nên diện tích là $\pi\cdot5^2=25\pi$.

::tf NB TH VD VD
Cho tam giác có ba cạnh $6$, $8$, $10$. Xét tính đúng sai của các mệnh đề sau:
a) Tam giác này vuông.
b) Diện tích của nó là $48$.
c) Đường tròn đi qua ba đỉnh có bán kính $5$.
d) Đường cao ngắn nhất của tam giác dài $4{,}8$.
::key T F T T
a) Đúng: $6^2+8^2=10^2$. b) Sai: diện tích là $\dfrac12\cdot6\cdot8=24$. c) Đúng: cạnh huyền $10$ là đường kính. d) Đúng: đường cao ứng với cạnh $10$ là $\dfrac{2\cdot24}{10}=4{,}8$.

::sa TH
Mỗi góc ngoài của một đa giác đều bằng $24^\circ$. Đa giác đó có bao nhiêu cạnh?
::key 15
$360:24=15$.

::sa VD
Một hình chữ nhật có đường chéo $13$ và một cạnh $5$. Tính diện tích hình chữ nhật.
::key 60
Cạnh còn lại là $\sqrt{13^2-5^2}=12$, nên diện tích là $5\cdot12=60$.
:::
