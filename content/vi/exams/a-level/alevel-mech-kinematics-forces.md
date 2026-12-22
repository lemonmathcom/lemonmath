---
title: "Cơ học: chuyển động có gia tốc không đổi và các định luật Newton"
description: "A-level Mechanics: các phương trình suvat, chuyển động thẳng đứng do trọng lực, ma sát, định luật II Newton và các vật nối qua ròng rọc."
minutes: 50
---

:::goals
- Chọn và dùng các phương trình chuyển động có gia tốc không đổi (suvat).
- Mô hình hoá chuyển động thẳng đứng dưới tác dụng của trọng lực.
- Phân tích lực, dùng $F\le\mu R$ cho lực ma sát và áp dụng $F=ma$.
- Giải bài toán các vật nối với nhau, chẳng hạn hai khối nối bằng sợi dây vắt qua ròng rọc.
:::

Một chiếc ô tô rời đèn giao thông, một hòn đá rơi từ trên cầu, một chiếc hộp trượt trên sàn rồi chậm dần. Lần nào ta cũng muốn biết vật sẽ ở đâu, chuyển động nhanh đến mức nào, và vì sao. Cơ học trả lời bằng hai công cụ: các phương trình của chuyển động có gia tốc không đổi, và định luật II Newton, nối gia tốc ấy với các lực. Gần như đề Mechanics nào của A-level cũng mở đầu bằng những ý này, và các câu dài thì ghép chúng lại: tìm gia tốc từ các lực, rồi dùng nó trong một phương trình suvat.

Phần lớn đề thi cho biết dùng giá trị $g$ nào. Có hội đồng thi dùng $g=9{,}8$ m s⁻², có nơi dùng $g=10$ m s⁻². Trong bài này ta lấy $g=9{,}8$ m s⁻² nếu đề không nói khác.

## Các phương trình suvat

:::theorem Gia tốc không đổi
Với chuyển động thẳng có gia tốc không đổi $a$, vận tốc đầu $u$, vận tốc cuối $v$, độ dời $s$ và thời gian $t$:
$$v=u+at,\qquad s=\frac{(u+v)t}{2},\qquad s=ut+\frac12at^2,\qquad v^2=u^2+2as,\qquad s=vt-\frac12at^2.$$
:::

Mỗi phương trình vắng mặt đúng một trong năm chữ cái. Vì thế hãy liệt kê ba đại lượng đã biết và đại lượng cần tìm, rồi chọn phương trình không chứa chữ cái thứ năm. Chúng từ đâu ra? Trên đồ thị vận tốc theo thời gian, chuyển động có gia tốc không đổi là một đoạn thẳng. Hệ số góc của nó là $a$, cho ta $v=u+at$; diện tích phía dưới là một hình thang, cho ta $s=\dfrac{(u+v)t}{2}$.

:::example Ô tô tăng tốc
Một ô tô tăng tốc đều từ $5$ m s⁻¹ lên $25$ m s⁻¹ trong $8$ s. Tìm:
a) gia tốc của ô tô; [2 marks]
b) quãng đường ô tô đi được trong thời gian đó. [2 marks]

**Lời giải.** Ta biết $u=5$, $v=25$, $t=8$.

a) Từ $v=u+at$: $25=5+8a$, nên $a=2{,}5$ m s⁻².

b) Từ $s=\dfrac{(u+v)t}{2}$: $s=\dfrac{(5+25)\cdot8}{2}=120$ m.

Vậy gia tốc là $2{,}5$ m s⁻² và ô tô đi được $120$ m.
:::

:::graph Đồ thị vận tốc theo thời gian của ô tô: phần tô màu là quãng đường đi được
alt: Một đoạn thẳng từ (0; 5) đến (8; 25) trên đồ thị vận tốc theo thời gian, hình thang bên dưới được tô màu
x: -1..10
y: -2..30
shape: free
plot: 5 + 2.5x ; 0..8
fill: 5 + 2.5x ; 0 ; 0..8
vline: 8 ; dashed
point: (0, 5) "u = 5" left
point: (8, 25) "v = 25" above
:::

## Chuyển động thẳng đứng do trọng lực

Một vật chuyển động tự do lên hoặc xuống có gia tốc không đổi $g$ hướng xuống, nếu ta bỏ qua sức cản không khí. Hãy chọn chiều dương ngay từ đầu và giữ nguyên: nếu chiều dương hướng lên thì $a=-9{,}8$ m s⁻². Tại điểm cao nhất vận tốc bằng $0$.

:::example Quả bóng ném lên
Một quả bóng được ném thẳng đứng lên từ mặt đất với tốc độ $14{,}7$ m s⁻¹. Lấy $g=9{,}8$ m s⁻². Tìm:
a) độ cao lớn nhất của bóng; [3 marks]
b) thời gian đến khi bóng trở lại mặt đất. [3 marks]

**Lời giải.** Chọn chiều dương hướng lên: $u=14{,}7$, $a=-9{,}8$.

a) Tại độ cao lớn nhất $v=0$. Từ $v^2=u^2+2as$: $0=14{,}7^2-19{,}6s$, nên $s=\dfrac{216{,}09}{19{,}6}\approx11{,}0$ m.

b) Khi bóng trở lại mặt đất, $s=0$. Từ $s=ut+\dfrac12at^2$: $0=14{,}7t-4{,}9t^2=t(14{,}7-4{,}9t)$, nên $t=0$ hoặc $t=3$.

Vậy độ cao lớn nhất khoảng $11{,}0$ m, và bóng trở lại mặt đất sau $3$ s.
:::

## Lực, ma sát và định luật II Newton

:::theorem Định luật II Newton và lực ma sát
Hợp lực tác dụng lên một vật bằng khối lượng nhân gia tốc: $F=ma$, trong đó $F$ tính bằng newton, $m$ bằng kg và $a$ bằng m s⁻².

Trên mặt nhám, lực ma sát $F$ thoả mãn $F\le\mu R$, với $R$ là phản lực pháp tuyến và $\mu$ là hệ số ma sát. Khi vật đang chuyển động, hoặc sắp chuyển động, $F=\mu R$.
:::

Bài nào về lực cũng nên bắt đầu bằng một hình vẽ rõ ràng: trọng lực $mg$, phản lực pháp tuyến, lực ma sát ngược chiều chuyển động, và các lực kéo nếu có. Sau đó phân tích theo hai phương. Theo phương vuông góc với chuyển động không có gia tốc, nên các lực cân bằng. Theo phương chuyển động, dùng $F=ma$.

:::example Kéo hộp trên sàn nhám
Một chiếc hộp khối lượng $5$ kg được kéo trên sàn nằm ngang nhám bởi một lực nằm ngang $30$ N. Hệ số ma sát là $0{,}4$. Tìm gia tốc của hộp. [4 marks]

**Lời giải.** Theo phương thẳng đứng không có gia tốc, nên $R=5g=49$ N.

Hộp đang chuyển động nên lực ma sát là $F=\mu R=0{,}4\cdot49=19{,}6$ N.

Theo phương ngang, theo định luật II Newton: $30-19{,}6=5a$, nên $a=2{,}08$ m s⁻².

Vậy hộp chuyển động với gia tốc $2{,}08$ m s⁻².
:::

## Các vật nối với nhau

Khi hai vật được nối bằng một sợi dây nhẹ không giãn, chúng chuyển động với cùng gia tốc và lực căng như nhau dọc theo dây (nếu ròng rọc nhẵn). Viết $F=ma$ cho từng vật, rồi giải hai phương trình cùng nhau.

:::diagram Khối A trên mặt bàn nhẵn, nối bằng sợi dây vắt qua ròng rọc nhẵn với khối B
alt: Khối A khối lượng 3 kg nằm trên mặt bàn nằm ngang; sợi dây đi từ A qua ròng rọc ở mép bàn rồi xuống khối B khối lượng 2 kg treo tự do
point T1 0,2 ""
point T2 6,2 ""
point T3 6,0 ""
segment T1 T2
segment T2 T3
point A1 1.5,2 ""
point A2 3.5,2 ""
point A3 3.5,3 ""
point A4 1.5,3 ""
polygon A1 A2 A3 A4
label 2.5,2.5 "A (3 kg)"
point P 6.3,2.5 ""
circle P 0.3
point S1 3.5,2.8 ""
point S2 6.3,2.8 ""
segment S1 S2
point S3 6.6,2.5 ""
point S4 6.6,1.2 ""
segment S3 S4
point B1 6.2,1.2 ""
point B2 7,1.2 ""
point B3 7,0.4 ""
point B4 6.2,0.4 ""
polygon B1 B2 B3 B4
label 8,0.8 "B (2 kg)"
:::

:::example Vắt qua ròng rọc
Khối $A$ khối lượng $3$ kg nằm trên mặt bàn nằm ngang nhẵn. Nó được nối bằng một sợi dây nhẹ không giãn, vắt qua ròng rọc nhẵn ở mép bàn, với khối $B$ khối lượng $2$ kg treo tự do. Hệ được thả từ trạng thái nghỉ. Tìm gia tốc của hai khối và lực căng dây. [5 marks]

**Lời giải.** Gọi $a$ là gia tốc và $T$ là lực căng dây.

Với $A$ (theo phương ngang, mặt bàn nhẵn): $T=3a$.

Với $B$ (theo phương thẳng đứng, chiều dương hướng xuống): $2g-T=2a$.

Cộng hai phương trình: $2g=5a$, nên $a=\dfrac{2\cdot9{,}8}{5}=3{,}92$ m s⁻².

Suy ra $T=3\cdot3{,}92=11{,}76$ N.

Vậy hai khối chuyển động với gia tốc $3{,}92$ m s⁻², và lực căng dây khoảng $11{,}8$ N.
:::

:::warning Những cái bẫy thường gặp
- **Lẫn dấu** trong chuyển động thẳng đứng. Hãy chọn chiều dương, ghi ra, và cho $g$ đúng dấu.
- **Dùng suvat khi gia tốc không đổi đâu.** Các phương trình này cần $a$ không đổi.
- **Lúc nào cũng viết $R=mg$.** Điều đó chỉ đúng trên mặt nằm ngang và không có lực thẳng đứng nào khác.
- **Lực ma sát sai chiều.** Nó ngược chiều chuyển động, hoặc ngược chiều mà vật có xu hướng chuyển động.
- **Coi cả hệ là một khối để tìm lực căng.** Cả hệ cho ta $a$, nhưng muốn tìm $T$ thì cần phương trình của một khối.
Những lỗi này rất phổ biến, nên đừng tự trách mình khi gặp phải. Quay lại với chiếc ô tô và hòn đá: một hình vẽ rõ ràng và một chiều dương đã chọn sẵn giải quyết được phần lớn trong số đó.
:::

:::tip Viết năm chữ cái suvat trước tiên
Mở đầu mỗi bài chuyển động, hãy viết $s=$, $u=$, $v=$, $a=$, $t=$ thành một cột và điền những gì đã biết. Chữ cái còn trống mà bạn không cần sẽ cho biết dùng phương trình nào, và cái cột ấy mang về điểm phương pháp ngay cả khi sau đó bạn lỡ tính nhầm.
:::

:::terms
- độ dời, vận tốc, gia tốc | displacement, velocity, acceleration
- gia tốc không đổi | constant acceleration
- đồ thị vận tốc theo thời gian | velocity–time graph
- trọng lực, phản lực pháp tuyến | weight, normal reaction
- lực ma sát, hệ số ma sát | friction, coefficient of friction
- hợp lực | resultant force
- lực căng, dây nhẹ không giãn | tension, light inextensible string
- ròng rọc nhẵn, các vật nối với nhau | smooth pulley, connected particles
:::

Phần lớn bài cơ học trở nên rõ ràng ngay khi bạn vẽ một sơ đồ lực đầy đủ. Bạn chọn chiều dương trước, rồi để các phương trình chuyển động làm phần việc còn lại.

## Bài tập tương tự

:::exercise Đoàn tàu hãm phanh
Một đoàn tàu giảm tốc đều từ $30$ m s⁻¹ đến khi dừng hẳn trên quãng đường $600$ m. Tìm độ lớn gia tốc hãm và thời gian hãm. [4 marks]

::hint
**Kiến thức:** $u=30$, $v=0$, $s=600$; dùng $v^2=u^2+2as$, rồi $v=u+at$.

::solution
Ta biết $u=30$, $v=0$, $s=600$.

Từ $v^2=u^2+2as$: $0=30^2+2\cdot600a$, nên $a=-\dfrac{900}{1200}=-0{,}75$ m s⁻².

Từ $v=u+at$: $0=30-0{,}75t$, nên $t=40$ s.

Vậy gia tốc hãm có độ lớn $0{,}75$ m s⁻², và đoàn tàu mất $40$ s để dừng.

**Đáp số.** $0{,}75$ m s⁻²; $40$ s.
:::

:::exercise Hòn đá thả từ vách đá
Một hòn đá được thả rơi không vận tốc đầu từ đỉnh một vách đá và chạm mặt biển sau $2{,}5$ s. Lấy $g=9{,}8$ m s⁻². Tìm độ cao của vách đá và tốc độ của hòn đá khi chạm mặt biển. [4 marks]

::hint
**Kiến thức:** chiều dương hướng xuống, $u=0$, $a=9{,}8$, $t=2{,}5$.

::solution
Chọn chiều dương hướng xuống: $u=0$, $a=9{,}8$, $t=2{,}5$.

Từ $s=ut+\dfrac12at^2$: $s=0+\dfrac12\cdot9{,}8\cdot2{,}5^2=30{,}625\approx30{,}6$ m.

Từ $v=u+at$: $v=0+9{,}8\cdot2{,}5=24{,}5$ m s⁻¹.

Vậy vách đá cao khoảng $30{,}6$ m, và hòn đá chạm mặt biển với tốc độ $24{,}5$ m s⁻¹.

**Đáp số.** $30{,}6$ m; $24{,}5$ m s⁻¹.
:::

:::exercise Kéo đều trên sàn nhám
Một thùng hàng khối lượng $4$ kg được kéo với tốc độ không đổi trên sàn nằm ngang nhám bởi một lực nằm ngang $20$ N. Lấy $g=9{,}8$ m s⁻². Tìm hệ số ma sát. [4 marks]

::hint
**Kiến thức:** tốc độ không đổi nghĩa là hợp lực bằng $0$, nên lực ma sát bằng $20$ N.

::solution
Theo phương thẳng đứng: $R=4g=39{,}2$ N.

Tốc độ không đổi nên gia tốc bằng $0$ và các lực theo phương ngang cân bằng: $F=20$ N.

Thùng đang chuyển động nên $F=\mu R$: $20=39{,}2\mu$, suy ra $\mu=\dfrac{20}{39{,}2}\approx0{,}510$.

Vậy hệ số ma sát khoảng $0{,}51$.

**Đáp số.** $\mu\approx0{,}51$.
:::

:::exercise Trong thang máy
Một người khối lượng $60$ kg đứng trong thang máy đang đi lên nhanh dần với gia tốc $1{,}5$ m s⁻². Lấy $g=9{,}8$ m s⁻². Tìm phản lực của sàn thang máy lên người đó. [3 marks]

::hint
**Kiến thức:** chiều dương hướng lên: $R-60g=60\cdot1{,}5$.

::solution
Chọn chiều dương hướng lên. Các lực tác dụng lên người là phản lực $R$ hướng lên và trọng lực $60g$ hướng xuống.

Theo định luật II Newton: $R-60g=60\cdot1{,}5$.

Suy ra $R=60\cdot9{,}8+90=588+90=678$ N.

Vậy sàn thang máy đẩy lên người một lực $678$ N.

**Đáp số.** $678$ N.
:::

:::exercise Hai khối vắt qua ròng rọc
Hai khối có khối lượng $5$ kg và $3$ kg được nối bằng một sợi dây nhẹ không giãn vắt qua một ròng rọc nhẵn cố định, cả hai khối đều treo tự do. Hệ được thả từ trạng thái nghỉ. Lấy $g=9{,}8$ m s⁻². Tìm gia tốc của hai khối và lực căng dây. [5 marks]

::hint
**Kiến thức:** khối $5$ kg đi xuống: $5g-T=5a$ và $T-3g=3a$.

::solution
Gọi $a$ là gia tốc và $T$ là lực căng dây. Khối nặng hơn đi xuống.

Với khối $5$ kg (chiều dương hướng xuống): $5g-T=5a$.

Với khối $3$ kg (chiều dương hướng lên): $T-3g=3a$.

Cộng lại: $2g=8a$, nên $a=\dfrac{2\cdot9{,}8}{8}=2{,}45$ m s⁻².

Suy ra $T=3g+3a=3\cdot(9{,}8+2{,}45)=36{,}75$ N.

Vậy gia tốc là $2{,}45$ m s⁻² và lực căng dây khoảng $36{,}8$ N.

**Đáp số.** $2{,}45$ m s⁻²; $36{,}75$ N.
:::

## Bài tập vận dụng

:::exercise Đuổi kịp
Ô tô $A$ đi qua điểm $O$ với tốc độ không đổi $20$ m s⁻¹. Cùng lúc đó, ô tô $B$ xuất phát từ trạng thái nghỉ tại $O$ và tăng tốc đều với gia tốc $2{,}5$ m s⁻² theo cùng hướng. Tìm thời điểm và vị trí $B$ đuổi kịp $A$. [5 marks]

::hint
**Kiến thức:** sau $t$ giây, $A$ đi được $20t$ còn $B$ đi được $\dfrac12\cdot2{,}5t^2$.

::solution
Gọi $t$ (s) là thời gian kể từ lúc hai xe ở $O$, $t>0$.

Ô tô $A$ đi đều nên cách $O$ một khoảng $20t$ (m). Ô tô $B$ có $u=0$ và $a=2{,}5$, nên cách $O$ một khoảng $\dfrac12\cdot2{,}5t^2=1{,}25t^2$ (m).

$B$ đuổi kịp $A$ khi $1{,}25t^2=20t$, tức là $1{,}25t(t-16)=0$. Vì $t>0$ nên $t=16$.

Lúc đó cả hai xe cách $O$ là $20\cdot16=320$ m.

Vậy $B$ đuổi kịp $A$ sau $16$ s, tại vị trí cách $O$ là $320$ m.

**Đáp số.** $16$ s; cách $O$ là $320$ m.
:::

:::exercise Quả bóng ném từ sân thượng
Một quả bóng được ném thẳng đứng lên với vận tốc $19{,}6$ m s⁻¹ từ sân thượng một toà nhà cao $24{,}5$ m. Lấy $g=9{,}8$ m s⁻². Tìm thời gian bóng chạm đất và tốc độ của bóng ngay trước khi chạm đất. [5 marks]

::hint
**Kiến thức:** chiều dương hướng lên, mặt đất ở $s=-24{,}5$.

**Các bước:**
1. Giải $-24{,}5=19{,}6t-4{,}9t^2$.
2. Dùng $v=u+at$.

::solution
Chọn chiều dương hướng lên, gốc tại điểm ném: $u=19{,}6$, $a=-9{,}8$, và mặt đất ở $s=-24{,}5$.

Từ $s=ut+\dfrac12at^2$:
$$-24{,}5=19{,}6t-4{,}9t^2\iff4{,}9t^2-19{,}6t-24{,}5=0\iff t^2-4t-5=0.$$

Phân tích thành nhân tử: $(t-5)(t+1)=0$. Vì $t>0$ nên $t=5$.

Từ $v=u+at$: $v=19{,}6-9{,}8\cdot5=-29{,}4$ m s⁻¹. Dấu trừ cho biết bóng đang đi xuống.

Vậy bóng chạm đất sau $5$ s, với tốc độ $29{,}4$ m s⁻¹.

**Đáp số.** $5$ s; $29{,}4$ m s⁻¹.
:::

:::exercise Trượt xuống dốc
Một khối khối lượng $2$ kg được thả không vận tốc đầu trên một mặt phẳng nghiêng nhám, góc nghiêng $30^\circ$ so với phương ngang. Hệ số ma sát là $0{,}2$. Lấy $g=9{,}8$ m s⁻². Tìm gia tốc của khối và quãng đường nó trượt được trong $2$ s đầu. [6 marks]

::hint
**Kiến thức:** vuông góc với mặt phẳng: $R=2g\cos30^\circ$; dọc mặt phẳng: $2g\sin30^\circ-\mu R=2a$.

::solution
Theo phương vuông góc với mặt phẳng nghiêng không có gia tốc: $R=2g\cos30^\circ=19{,}6\cdot0{,}8660\approx16{,}97$ N.

Khối đang trượt nên lực ma sát hướng lên dốc với $F=\mu R=0{,}2\cdot16{,}97\approx3{,}395$ N.

Dọc theo mặt phẳng, chiều dương hướng xuống dốc: $2g\sin30^\circ-F=2a$, tức là $9{,}8-3{,}395=2a$, nên $a\approx3{,}20$ m s⁻².

Với $u=0$ và $t=2$: $s=\dfrac12at^2=\dfrac12\cdot3{,}2026\cdot4\approx6{,}41$ m.

Vậy khối trượt với gia tốc khoảng $3{,}20$ m s⁻² và đi được khoảng $6{,}41$ m trong $2$ s.

**Đáp số.** $3{,}20$ m s⁻²; $6{,}41$ m.
:::

:::exercise Ô tô kéo rơ-moóc
Một ô tô khối lượng $1200$ kg kéo một rơ-moóc khối lượng $400$ kg trên đường thẳng nằm ngang bằng một thanh kéo nhẹ, cứng. Động cơ tạo lực kéo $2400$ N. Lực cản chuyển động là $300$ N lên ô tô và $100$ N lên rơ-moóc. Tìm gia tốc và lực căng trong thanh kéo. [5 marks]

::hint
**Kiến thức:** cả hệ: $2400-300-100=1600a$; riêng rơ-moóc: $T-100=400a$.

::solution
Gọi $a$ (m s⁻²) là gia tốc và $T$ (N) là lực căng trong thanh kéo.

Với cả hệ (ô tô và rơ-moóc): $2400-300-100=1600a$, nên $a=\dfrac{2000}{1600}=1{,}25$ m s⁻².

Riêng rơ-moóc: $T-100=400a=400\cdot1{,}25=500$, nên $T=600$ N.

Kiểm tra với ô tô: $2400-300-T=1200\cdot1{,}25$ cho $T=600$ N.

Vậy gia tốc là $1{,}25$ m s⁻² và lực căng là $600$ N.

**Đáp số.** $1{,}25$ m s⁻²; $600$ N.
:::

:::exercise Thử thách: khi dây bị chùng
Khối $A$ khối lượng $4$ kg nằm trên mặt bàn nằm ngang nhám, hệ số ma sát $0{,}25$. Nó được nối bằng một sợi dây nhẹ không giãn vắt qua ròng rọc nhẵn ở mép bàn với khối $B$ khối lượng $3$ kg, treo cách sàn $1{,}2$ m. Hệ được thả từ trạng thái nghỉ. Lấy $g=9{,}8$ m s⁻². $B$ chạm sàn và không nảy lên, còn $A$ không chạm tới ròng rọc.
a) Tìm gia tốc của hệ khi $B$ đang rơi. [4 marks]
b) Tìm tốc độ của $B$ ngay trước khi chạm sàn. [2 marks]
c) Tìm tổng quãng đường $A$ đi được cho đến khi dừng lại. [4 marks]

::hint
**Kiến thức:** khi dây căng, $3g-T=3a$ và $T-0{,}25\cdot4g=4a$. Sau khi $B$ chạm sàn, chỉ còn lực ma sát tác dụng lên $A$.

**Các bước:**
1. Giải tìm $a$, rồi $v^2=2a\cdot1{,}2$.
2. Sau khi dây chùng, $A$ chậm dần với gia tốc có độ lớn $\mu g$.

::solution
a) Với $A$: $R=4g=39{,}2$ N, nên lực ma sát là $0{,}25\cdot39{,}2=9{,}8$ N. Gọi $T$ là lực căng dây:
- với $A$: $T-9{,}8=4a$;
- với $B$: $3g-T=3a$, tức là $29{,}4-T=3a$.

Cộng lại: $29{,}4-9{,}8=7a$, nên $a=2{,}8$ m s⁻².

b) Với $B$: $u=0$, $a=2{,}8$, $s=1{,}2$. Từ $v^2=u^2+2as$: $v^2=2\cdot2{,}8\cdot1{,}2=6{,}72$, nên $v\approx2{,}59$ m s⁻¹.

c) Trong lúc $B$ rơi, $A$ cũng đi được $1{,}2$ m và đạt tốc độ $v$ với $v^2=6{,}72$. Sau khi $B$ chạm sàn, dây bị chùng, lực duy nhất theo phương ngang tác dụng lên $A$ là lực ma sát $9{,}8$ N, nên gia tốc hãm có độ lớn $\dfrac{9{,}8}{4}=2{,}45$ m s⁻².

Từ $0=v^2-2\cdot2{,}45s$: $s=\dfrac{6{,}72}{4{,}9}\approx1{,}37$ m.

Tổng quãng đường là $1{,}2+1{,}37\approx2{,}57$ m.

Vậy gia tốc là $2{,}8$ m s⁻², $B$ chạm sàn với tốc độ khoảng $2{,}59$ m s⁻¹, và $A$ đi được tổng cộng khoảng $2{,}57$ m.

**Đáp số.** a) $2{,}8$ m s⁻²; b) $2{,}59$ m s⁻¹; c) $2{,}57$ m.
:::

:::quiz
::mc NB
Một vật xuất phát từ trạng thái nghỉ và tăng tốc với gia tốc $4$ m s⁻² trong $5$ s. Vật đi được bao xa?
A. $50$ m
B. $100$ m
C. $20$ m
D. $25$ m
::key A
$s=\dfrac12\cdot4\cdot5^2=50$ m.

::mc NB
Một vật khối lượng $2$ kg chịu hợp lực $10$ N. Gia tốc của vật là
A. $20$ m s⁻²
B. $0{,}2$ m s⁻²
C. $5$ m s⁻²
D. $12$ m s⁻²
::key C
$a=\dfrac{F}{m}=\dfrac{10}{2}=5$ m s⁻².

::mc TH
Một chiếc hộp khối lượng $10$ kg nằm trên sàn nằm ngang nhám với $\mu=0{,}3$. Lấy $g=9{,}8$ m s⁻². Lực ma sát lớn nhất có thể là
A. $3$ N
B. $29{,}4$ N
C. $98$ N
D. $32{,}7$ N
::key B
$R=10g=98$ N, nên $\mu R=0{,}3\cdot98=29{,}4$ N.

::mc TH
Một quả bóng được ném thẳng đứng lên với vận tốc $9{,}8$ m s⁻¹. Lấy $g=9{,}8$ m s⁻². Sau bao lâu bóng lên đến điểm cao nhất?
A. $9{,}8$ s
B. $2$ s
C. $0{,}5$ s
D. $1$ s
::key D
$0=9{,}8-9{,}8t$, nên $t=1$ s.

::tf NB TH TH VD
Một ô tô có vận tốc đầu $10$ m s⁻¹ và gia tốc không đổi $2$ m s⁻² trong $5$ s. Xét tính đúng sai của các mệnh đề sau:
a) Vận tốc cuối của ô tô là $20$ m s⁻¹.
b) Ô tô đi được $100$ m trong $5$ s đó.
c) Tốc độ trung bình trong $5$ s là $15$ m s⁻¹.
d) Nếu gia tốc bằng $0$, ô tô đi được $50$ m.
::key T F T T
a) Đúng: $10+2\cdot5=20$. b) Sai: $s=10\cdot5+\dfrac12\cdot2\cdot25=75$ m. c) Đúng: $\dfrac{75}{5}=15$. d) Đúng: $10\cdot5=50$.

::sa TH
Một người khối lượng $50$ kg đứng trong thang máy chuyển động đều. Lấy $g=9{,}8$ m s⁻². Tìm phản lực của sàn (newton).
::key 490
Chuyển động đều nên không có gia tốc, do đó $R=50g=490$ N.

::sa NB
Một người đi xe đạp với tốc độ không đổi $6$ m s⁻¹ trong $10$ s. Người đó đi được bao nhiêu mét?
::key 60
$6\cdot10=60$ m.
:::
