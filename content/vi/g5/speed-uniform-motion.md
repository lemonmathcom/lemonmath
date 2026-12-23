---
title: Vận tốc của một chuyển động đều. Quãng đường, thời gian của một chuyển động đều
description: Em học tính vận tốc, quãng đường và thời gian của chuyển động đều bằng ba công thức liên hệ với nhau, rồi giải bài toán có lời văn.
minutes: 20
---

:::goals
- Hiểu vận tốc cho biết mỗi giờ (mỗi giây) vật đi được bao xa, và tính được vận tốc $v=s:t$.
- Tính được quãng đường $s=v\times t$ và thời gian $t=s:v$ của một chuyển động đều.
- Dùng đúng đơn vị km/giờ, m/giây và đổi số đo thời gian cho cùng đơn vị với vận tốc.
- Giải bài toán có lời văn về chuyển động đều.
:::

Một ô tô đi được $150$ km trong $3$ giờ. Trung bình mỗi giờ xe đi được bao nhiêu ki-lô-mét? Nếu giữ nguyên vận tốc ấy, xe đi được bao xa trong $5$ giờ?

Trên đường, ô tô có thể tăng tốc hoặc đi chậm lại. Trong bài này, ta giả sử xe luôn đi được những quãng đường bằng nhau trong những khoảng thời gian bằng nhau. Đó là **chuyển động đều**.

## Vận tốc của một chuyển động đều

Ô tô đi $150$ km trong $3$ giờ. Nếu đi đều thì mỗi giờ xe đi được số ki-lô-mét bằng nhau:
$$150:3=50\ (\text{km}).$$
Ta nói vận tốc của ô tô là $50$ km/giờ, đọc là "năm mươi ki-lô-mét trên giờ". Em thử vẽ quãng đường theo thời gian: các điểm nằm trên một đường thẳng, vì mỗi giờ xe đi thêm $50$ km.

:::graph Quãng đường của ô tô sau mỗi giờ
alt: Đồ thị là một đường thẳng đi từ gốc, qua các điểm (1; 50), (3; 150) và (5; 250), thể hiện quãng đường tăng đều theo thời gian
x: 0..6
y: 0..300
plot: 50x ; 0..5
point: (1, 50) "50" below-right
point: (3, 150) "150" below-right
point: (5, 250) "250" below-right
label: (5.4, 20) "giờ"
label: (0.5, 280) "km"
:::

:::theorem Vận tốc
Vận tốc của một chuyển động đều là quãng đường đi được trong một đơn vị thời gian. Muốn tính vận tốc, ta lấy quãng đường chia cho thời gian:
$$v=s:t.$$
Nếu $s$ đo bằng km và $t$ đo bằng giờ thì $v$ có đơn vị km/giờ; nếu $s$ đo bằng m và $t$ đo bằng giây thì $v$ có đơn vị m/giây.
:::

:::example Tính vận tốc
Một xe máy đi $90$ km hết $2$ giờ. Tính vận tốc của xe máy.

**Lời giải.** Áp dụng $v=s:t$, ta có:
$$v=90:2=45\ (\text{km/giờ}).$$
Vậy vận tốc của xe máy là $45$ km/giờ.
:::

:::example Chạy trong sân trường
Một học sinh chạy $60$ m trong $12$ giây. Tính vận tốc chạy của bạn đó theo m/giây.

**Lời giải.** Quãng đường đo bằng mét và thời gian đo bằng giây, nên vận tốc có đơn vị m/giây:
$$v=60:12=5\ (\text{m/giây}).$$
Vậy vận tốc của bạn đó là $5$ m/giây.
:::

## Quãng đường, thời gian của một chuyển động đều

Từ $v=s:t$, ta suy ra hai công thức còn lại. Mỗi giờ xe đi được $v$ km, vậy $t$ giờ xe đi được $v\times t$ km. Muốn biết xe mất bao lâu, ta xem quãng đường chứa bao nhiêu lần vận tốc.

:::theorem Quãng đường và thời gian
$$s=v\times t,\qquad t=s:v.$$
Em nhớ: vận tốc, quãng đường, thời gian phải cùng hệ đơn vị. Vận tốc đo bằng km/giờ thì thời gian đo bằng giờ.
:::

Bây giờ ta trả lời câu hỏi ở đầu bài.

:::example Ô tô đi quãng đường
Một ô tô đi $150$ km hết $3$ giờ. Hỏi nếu cứ đi với vận tốc đó, sau $5$ giờ ô tô đi được bao nhiêu ki-lô-mét?

**Bài giải.** Vận tốc của ô tô là:
$$150:3=50\ (\text{km/giờ}).$$
Quãng đường ô tô đi trong $5$ giờ là:
$$50\times5=250\ (\text{km}).$$
**Đáp số.** $50$ km/giờ; $250$ km.
:::

:::example Thời gian đi xe đạp
Một người đi xe đạp với vận tốc $12$ km/giờ. Hỏi người đó đi quãng đường $30$ km hết bao lâu?

**Bài giải.** Thời gian đi là:
$$30:12=2{,}5\ (\text{giờ}).$$
Vì $0{,}5$ giờ $=30$ phút nên $2{,}5$ giờ $=2$ giờ $30$ phút.

**Đáp số.** $2$ giờ $30$ phút.
:::

Khi thời gian cho bằng giờ và phút, em đổi sang giờ trước.

:::example Xe buýt
Một xe buýt đi với vận tốc $40$ km/giờ trong $1$ giờ $30$ phút. Tính quãng đường xe đi được.

**Lời giải.** Ta đổi $1$ giờ $30$ phút $=1{,}5$ giờ. Quãng đường là:
$$s=40\times1{,}5=60\ (\text{km}).$$
**Kiểm tra.** Trong $1$ giờ xe đi $40$ km, trong nửa giờ xe đi $20$ km, và $40+20=60$. Đúng.

Vậy xe buýt đi được $60$ km.
:::

Bài sau có nhiều dữ kiện hơn, nên em đi từng bước *Hiểu đề, Tìm cách giải, Giải, Nhìn lại*.

:::example Chuyến đi có nghỉ
Một người đi xe máy khởi hành lúc $6$ giờ $15$ phút, đi quãng đường $120$ km với vận tốc $40$ km/giờ và nghỉ dọc đường $30$ phút. Hỏi người đó đến nơi lúc mấy giờ?

**Bài giải.**

*Hiểu đề.* Quãng đường $120$ km, vận tốc $40$ km/giờ, nghỉ $30$ phút, khởi hành lúc $6$ giờ $15$ phút. Đề hỏi giờ đến nơi.

*Tìm cách giải.* Tính thời gian đi, cộng thời gian nghỉ, rồi cộng với giờ khởi hành.

*Giải.* Thời gian đi là $120:40=3$ (giờ). Thời gian cả chuyến là $3$ giờ $+$ $30$ phút $=3$ giờ $30$ phút. Giờ đến nơi là:
$$6\text{ giờ }15\text{ phút}+3\text{ giờ }30\text{ phút}=9\text{ giờ }45\text{ phút}.$$
*Nhìn lại.* Nếu không nghỉ thì người đó đến lúc $9$ giờ $15$ phút. Nếu đi với vận tốc $60$ km/giờ thì thời gian đi là $120:60=2$ giờ, tức đến sớm hơn $1$ giờ. Vận tốc càng lớn thì thời gian càng ít.

**Đáp số.** $9$ giờ $45$ phút.
:::

:::warning Những lỗi em hay gặp
- **Chia ngược.** **Dòng sai** $v=3:150=0{,}02$ km/giờ. **Vì sao?** Quãng đường là số bị chia. **Sửa lại** $150:3=50$ km/giờ.
- **Không đổi thời gian về giờ.** **Dòng sai** $40$ km/giờ, $30$ phút nên $s=40\times30=1200$ km. **Vì sao?** $30$ phút là $0{,}5$ giờ. **Sửa lại** $40\times0{,}5=20$ km.
- **Ghi sai đơn vị.** **Dòng sai** "Vận tốc của ô tô là $50$ km". **Vì sao?** Km là đơn vị quãng đường. **Sửa lại** $50$ km/giờ.
:::

## Thuật ngữ

:::terms
- chuyển động đều | uniform motion
- vận tốc | speed
- quãng đường | distance
- thời gian | time
- ki-lô-mét trên giờ | kilometres per hour
- mét trên giây | metres per second
- ki-lô-mét | kilometre
- mét | metre
:::

## Tóm tắt

- Vận tốc là quãng đường đi được trong một đơn vị thời gian: $v=s:t$.
- Quãng đường $s=v\times t$; thời gian $t=s:v$.
- Đơn vị phải ăn khớp: km, giờ thì được km/giờ; m, giây thì được m/giây.
- Khi vận tốc tính theo ki-lô-mét trên giờ, em hãy đổi thời gian ra giờ trước khi tính quãng đường. Chẳng hạn, $30$ phút $=0{,}5$ giờ.

Vận tốc bằng quãng đường chia cho thời gian, và từ đó em tìm được hai đại lượng còn lại. Em nhớ để các đơn vị khớp nhau trước khi tính nhé.

## Luyện tập

**Gợi ý cho bài đầu.** Xe đi đều nên mỗi giờ đi được quãng đường như nhau. Em chia tổng quãng đường cho số nào để tìm quãng đường đi trong một giờ?

:::exercise
Một xe máy đi $135$ km hết $3$ giờ. Tính vận tốc của xe máy.

::hint
**Kiến thức:** $v=s:t$.

**Gợi ý các bước:**
1. Đề cho biết gì? Hỏi gì?
2. Lấy quãng đường chia cho thời gian.

::solution
Bài giải

Muốn tính vận tốc, ta lấy quãng đường chia cho thời gian: $v=s:t$.

Vận tốc của xe máy là:
$$135:3=45\ \text{(km/giờ)}$$

Vậy vận tốc của xe máy là $45$ km/giờ.

**Đáp số.** $45$ km/giờ.
:::

:::exercise
Một con ốc sên bò được $3$ m trong $5$ phút. Tính vận tốc của ốc sên theo m/phút.

::hint
**Kiến thức:** $v=s:t$; quãng đường đo bằng m, thời gian đo bằng phút.

**Gợi ý các bước:**
1. Lấy $3$ chia cho $5$.
2. Ghi đơn vị m/phút.

::solution
Bài giải

Vận tốc bằng quãng đường chia cho thời gian, với quãng đường tính bằng mét và thời gian tính bằng phút nên đơn vị vận tốc là m/phút.

Vận tốc của ốc sên là:
$$3:5=0{,}6\ \text{(m/phút)}$$

Vậy vận tốc của ốc sên là $0{,}6$ m/phút.

**Đáp số.** $0{,}6$ m/phút.
:::

:::exercise
Một ô tô đi với vận tốc $54$ km/giờ trong $2{,}5$ giờ. Tính quãng đường ô tô đi được.

::hint
**Kiến thức:** $s=v\times t$.

**Gợi ý các bước:**
1. Đề cho biết gì? Hỏi gì?
2. Nhân vận tốc với thời gian.
3. Thử lại: $54\times2=108$, thêm nửa giờ là $27$ km.

::solution
Bài giải

Muốn tính quãng đường, ta lấy vận tốc nhân với thời gian: $s=v\times t$.

Quãng đường ô tô đi được là:
$$54\times2{,}5=135\ \text{(km)}$$

Kiểm tra: $54\times2=108$ và $54\times0{,}5=27$, mà $108+27=135$, đúng.

Vậy ô tô đi được quãng đường $135$ km.

**Đáp số.** $135$ km.
:::

:::exercise
Một người đi bộ với vận tốc $5$ km/giờ. Hỏi người đó đi quãng đường $12$ km hết bao lâu? (Viết kết quả theo giờ và phút.)

::hint
**Kiến thức:** $t=s:v$; $0{,}1$ giờ $=6$ phút.

**Gợi ý các bước:**
1. Tính $12:5$.
2. Đổi phần thập phân của giờ ra phút.

::solution
Bài giải

Muốn tính thời gian, ta lấy quãng đường chia cho vận tốc: $t=s:v$.

Thời gian người đó đi bộ là:
$$12:5=2{,}4\ \text{(giờ)}$$

Ta đổi phần thập phân ra phút: $0{,}4$ giờ $=0{,}4\times60=24$ phút. Do đó $2{,}4$ giờ $=2$ giờ $24$ phút.

Vậy người đó đi quãng đường $12$ km hết $2$ giờ $24$ phút.

**Đáp số.** $2$ giờ $24$ phút.
:::

:::exercise
Một tàu cá chạy với vận tốc $18$ km/giờ từ $6$ giờ đến $8$ giờ $30$ phút. Hỏi tàu cá chạy được bao nhiêu ki-lô-mét?

::hint
**Kiến thức:** $s=v\times t$; thời gian chạy $=$ giờ đến $-$ giờ đi.

**Gợi ý các bước:**
1. Tìm thời gian chạy: $2$ giờ $30$ phút $=2{,}5$ giờ.
2. Nhân với vận tốc.

::solution
Bài giải

Thời gian tàu cá chạy là:
$$8\ \text{giờ}\ 30\ \text{phút}-6\ \text{giờ}=2\ \text{giờ}\ 30\ \text{phút}$$

Đổi $2$ giờ $30$ phút $=2{,}5$ giờ.

Quãng đường tàu cá chạy được là:
$$18\times2{,}5=45\ \text{(km)}$$

Vậy tàu cá chạy được $45$ km.

**Đáp số.** $45$ km.
:::

:::exercise
Một người đi xe máy đi quãng đường $100$ km hết $2$ giờ $30$ phút. Tính vận tốc của người đó.

::hint
**Kiến thức:** đổi $2$ giờ $30$ phút ra giờ rồi chia.

**Gợi ý các bước:**
1. Đề cho biết gì? Hỏi gì?
2. $2$ giờ $30$ phút $=2{,}5$ giờ.
3. Thử lại: $40\times2{,}5$ có bằng $100$ không?

::solution
Bài giải

Đổi $2$ giờ $30$ phút $=2{,}5$ giờ.

Vận tốc của người đi xe máy là:
$$100:2{,}5=40\ \text{(km/giờ)}$$

Kiểm tra: $40\times2{,}5=100$ km, đúng với quãng đường đề bài cho.

Vậy vận tốc của người đó là $40$ km/giờ.

**Đáp số.** $40$ km/giờ.
:::

:::exercise
Em hãy nhớ lại bài cộng, trừ số đo thời gian. Một xe khởi hành lúc $7$ giờ $45$ phút, đi $2$ giờ $30$ phút với vận tốc $48$ km/giờ thì đến B. Tính quãng đường AB và cho biết xe đến B lúc mấy giờ.

::hint
**Kiến thức:** $s=v\times t$; giờ đến $=$ giờ đi $+$ thời gian đi.

**Gợi ý các bước:**
1. Đổi $2$ giờ $30$ phút $=2{,}5$ giờ.
2. Tính quãng đường, rồi tính giờ đến.

::solution
Bài giải

Đổi $2$ giờ $30$ phút $=2{,}5$ giờ.

Quãng đường AB dài là:
$$48\times2{,}5=120\ \text{(km)}$$

Xe đến B lúc:
$$7\ \text{giờ}\ 45\ \text{phút}+2\ \text{giờ}\ 30\ \text{phút}=9\ \text{giờ}\ 75\ \text{phút}$$

Vì $75$ phút $=1$ giờ $15$ phút nên $9$ giờ $75$ phút $=10$ giờ $15$ phút.

Vậy quãng đường AB dài $120$ km và xe đến B lúc $10$ giờ $15$ phút.

**Đáp số.** $120$ km; $10$ giờ $15$ phút.
:::

:::exercise
Xe A đi $120$ km hết $3$ giờ. Xe B đi $150$ km hết $4$ giờ. Xe nào chạy nhanh hơn và nhanh hơn bao nhiêu ki-lô-mét mỗi giờ?

::hint
**Kiến thức:** so sánh vận tốc của hai xe.

**Gợi ý các bước:**
1. Tính vận tốc từng xe.
2. So sánh rồi tìm hiệu.

::solution
Bài giải

Vận tốc của xe A là:
$$120:3=40\ \text{(km/giờ)}$$

Vận tốc của xe B là:
$$150:4=37{,}5\ \text{(km/giờ)}$$

Vì $40>37{,}5$ nên xe A chạy nhanh hơn xe B.

Xe A nhanh hơn xe B số ki-lô-mét mỗi giờ là:
$$40-37{,}5=2{,}5\ \text{(km/giờ)}$$

Vậy xe A chạy nhanh hơn xe B và nhanh hơn $2{,}5$ km/giờ.

**Đáp số.** Xe A nhanh hơn, hơn $2{,}5$ km/giờ.
:::

:::exercise
An đi xe đạp từ nhà đến trường với vận tốc $12$ km/giờ và mất $20$ phút. Bình đi bộ từ nhà đến trường (cùng quãng đường) với vận tốc $4$ km/giờ. Hỏi Bình đi mất bao lâu?

::hint
**Kiến thức:** tìm quãng đường từ nhà đến trường trước; $20$ phút $=\dfrac13$ giờ.

**Gợi ý các bước:**
1. Tính quãng đường bằng $s=v\times t$ với dữ kiện của An.
2. Tính thời gian của Bình bằng $t=s:v$.

::solution
Bài giải

Đổi $20$ phút $=\dfrac13$ giờ.

Quãng đường từ nhà đến trường là:
$$12\times\frac13=4\ \text{(km)}$$

Bình đi bộ cùng quãng đường $4$ km với vận tốc $4$ km/giờ, nên thời gian Bình đi là:
$$4:4=1\ \text{(giờ)}$$

Vậy Bình đi từ nhà đến trường mất $1$ giờ.

**Đáp số.** $1$ giờ.
:::

:::exercise Thử thách
Một bạn chạy với vận tốc $5$ m/giây. Nếu giữ nguyên vận tốc đó, một giờ bạn chạy được bao nhiêu ki-lô-mét? Vậy $5$ m/giây bằng bao nhiêu km/giờ?

::hint
**Kiến thức:** $1$ giờ $=3600$ giây; $1$ km $=1000$ m.

**Gợi ý các bước:**
1. Tính số mét chạy trong $3600$ giây.
2. Đổi mét ra ki-lô-mét.

::solution
Bài giải

Một giờ có $3\,600$ giây. Với vận tốc $5$ m/giây, trong $1$ giờ bạn chạy được:
$$5\times3\,600=18\,000\ \text{(m)}$$

Đổi $18\,000$ m $=18$ km.

Vậy một giờ bạn chạy được $18$ km, tức là $5$ m/giây $=18$ km/giờ.

**Đáp số.** $18$ km; $5$ m/giây $=18$ km/giờ.
:::

## Kiểm tra mini

:::quiz
::mc NB
Một ô tô đi $160$ km hết $4$ giờ. Vận tốc của ô tô là
A. $40$ km/giờ.
B. $0{,}025$ km/giờ.
C. $640$ km/giờ.
D. $164$ km/giờ.
::key A
$v=160:4=40$ km/giờ. Phương án C nhân thay vì chia, B chia ngược ($4:160$), D cộng hai số.

::mc TH
Một xe đi với vận tốc $45$ km/giờ trong $2$ giờ $30$ phút. Quãng đường xe đi được là
A. $103{,}5$ km.
B. $112{,}5$ km.
C. $90$ km.
D. $18$ km.
::key B
$2$ giờ $30$ phút $=2{,}5$ giờ nên $s=45\times2{,}5=112{,}5$ km. Phương án A coi $30$ phút là $0{,}3$ giờ, C bỏ $30$ phút, D là $45:2{,}5$.

::mc NB
Quãng đường dài $36$ km, người đi xe đạp có vận tốc $12$ km/giờ. Thời gian đi là
A. $432$ giờ.
B. $48$ giờ.
C. $3$ giờ.
D. $24$ giờ.
::key C
$t=36:12=3$ giờ. Phương án A nhân, B cộng, D trừ hai số đã cho.

::mc VD
Quãng đường AB dài $90$ km. Một xe khởi hành từ A lúc $7$ giờ $15$ phút với vận tốc $45$ km/giờ. Xe đến B lúc
A. $7$ giờ $45$ phút.
B. $7$ giờ $17$ phút.
C. $8$ giờ $45$ phút.
D. $9$ giờ $15$ phút.
::key D
$t=90:45=2$ giờ nên xe đến lúc $9$ giờ $15$ phút. Phương án A chia ngược ($45:90=0{,}5$ giờ), C coi $90$ km là $90$ phút, B cộng $2$ phút thay vì $2$ giờ.

::tf TH TH VD VD
Một xe máy đi $90$ km hết $2$ giờ $30$ phút.
a) Vận tốc của xe là $45$ km/giờ.
b) Vận tốc của xe là $36$ km/giờ.
c) Với vận tốc đó, xe đi $1$ giờ $30$ phút được $54$ km.
d) Với vận tốc đó, xe đi quãng đường $144$ km hết $4$ giờ.
::key S Đ Đ Đ
a) Sai: $2$ giờ $30$ phút không phải $2$ giờ; $90:2=45$ là cách tính sai. b) Đúng: $90:2{,}5=36$. c) Đúng: $36\times1{,}5=54$. d) Đúng: $144:36=4$.

::sa TH
Một ô tô đi $2{,}5$ giờ với vận tốc $48$ km/giờ. Quãng đường ô tô đi được là bao nhiêu ki-lô-mét?
::key 120
$s=48\times2{,}5=120$ (km).

::sa TH
Quãng đường dài $18$ km, người đi bộ có vận tốc $4$ km/giờ. Hỏi người đó đi hết bao nhiêu giờ?
::key 4,5
$t=18:4=4{,}5$ (giờ).
:::

