---
title: "Toán thuần túy: lượng giác, radian và đẳng thức"
description: "A-level Pure Mathematics: radian, cung và hình quạt, góc nhỏ, sec, cosec, cot, đẳng thức, công thức cộng và nhân đôi, dạng R cos(θ − α), phương trình."
minutes: 50
---

:::goals
- Làm việc với radian; tính độ dài cung, diện tích hình quạt và diện tích hình viên phân.
- Dùng các xấp xỉ góc nhỏ (chỉ chương trình Anh) và các hàm $\sec$, $\operatorname{cosec}$, $\cot$.
- Dùng các đẳng thức $\sin^2\theta+\cos^2\theta\equiv1$, $1+\tan^2\theta\equiv\sec^2\theta$, $1+\cot^2\theta\equiv\operatorname{cosec}^2\theta$, cùng công thức cộng và công thức nhân đôi.
- Viết $a\cos\theta+b\sin\theta$ dưới dạng $R\cos(\theta-\alpha)$ và giải phương trình lượng giác trên một khoảng cho trước.
:::

Ở một bến cá nhỏ ven biển, mực nước cứ lặng lẽ dâng lên mép kè rồi lại rút xuống, mỗi ngày hai lần, đều đặn như một nhịp thở. Vào một buổi sáng mưa, chiếc cần gạt nước trên kính ô tô cứ quét đi quét lại cùng một hình rẻ quạt sạch bóng. Cả hai hình ảnh ấy đều được dựng nên từ đường tròn và từ hai hàm số sin, côsin, và cả hai đều gợi ra những câu hỏi rất đời thường: cần gạt thật sự lau sạch được bao nhiêu kính, và lúc mấy giờ thì nước ở bến sâu nhất? Lượng giác ở A-level cho bạn công cụ để trả lời những câu hỏi đó một cách chính xác, chứ không chỉ ước chừng.

Đây là một trong những chủ đề lớn nhất của các bài thi Pure, và cũng là chủ đề mà nhiều bạn thấy "nặng công thức" nhất. Bạn hãy yên tâm: gần như mọi công thức đều mọc ra từ vài ý tưởng giản dị về đường tròn đơn vị, và khi đã hiểu mỗi công thức đến từ đâu, danh sách ấy sẽ không còn là một bức tường phải trèo qua. Các đẳng thức gặp ở đây sẽ quay lại trong phần đạo hàm và tích phân, nên mỗi giờ bạn dành cho chúng sẽ được đền đáp hai lần.

:::note Chương trình nào học gì?
Ở Anh (Edexcel 9MA0, AQA 7357, OCR A H240, cùng theo khung nội dung của Bộ Giáo dục Anh), nội dung gồm radian, cung và hình quạt, các **xấp xỉ góc nhỏ** $\sin\theta\approx\theta$, $\cos\theta\approx1-\dfrac{\theta^2}{2}$, $\tan\theta\approx\theta$, các hàm $\sec$, $\operatorname{cosec}$, $\cot$, công thức cộng, công thức nhân đôi, và việc viết $a\cos\theta+b\sin\theta$ dưới dạng $R\cos(\theta\pm\alpha)$ hoặc $R\sin(\theta\pm\alpha)$. Pure Mathematics được thi trong Paper 1 và Paper 2 của Edexcel (mỗi bài 2 giờ, 100 điểm).

Ở Cambridge 9709, radian, cung, hình quạt và các đẳng thức $\tan\theta\equiv\dfrac{\sin\theta}{\cos\theta}$, $\sin^2\theta+\cos^2\theta\equiv1$ thuộc Paper 1 (1 giờ 50 phút, 75 điểm). Các hàm $\sec$, $\operatorname{cosec}$, $\cot$, công thức cộng, công thức nhân đôi và dạng $R$ thuộc Paper 3 (1 giờ 50 phút, 75 điểm). Các xấp xỉ góc nhỏ **không** có trong chương trình 9709.

Đối chiếu ngày 21/12/2026 với [chương trình A level Mathematics của Pearson Edexcel](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [nội dung lượng giác của AQA 7357](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/e-trigonometry), [khung nội dung của Bộ Giáo dục Anh](https://www.gov.uk/government/publications/gce-as-and-a-level-mathematics) và [chương trình Cambridge 9709 năm 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Radian, cung và hình quạt

:::theorem Số đo radian
Một radian là góc ở tâm chắn một cung có độ dài bằng bán kính. Vì cả đường tròn dài $2\pi r$ nên một vòng tròn ứng với $2\pi$ radian: $\pi\ \text{rad}=180^\circ$.

Với hình quạt bán kính $r$, góc ở tâm $\theta$ radian:
$$\text{độ dài cung } s=r\theta,\qquad \text{diện tích } A=\frac12r^2\theta.$$
:::

Vì sao phải bỏ công làm quen với radian, khi số đo độ đã phục vụ bạn suốt nhiều năm? Đo bằng radian, góc chính là độ dài cung chia cho bán kính, nên các công thức rũ bỏ được những hằng số lủng củng: hãy so $s=r\theta$ với $s=\dfrac{\theta}{360}\times2\pi r$ khi dùng độ. Giải tích, thứ bạn sẽ gặp đi gặp lại, cũng cần radian: kết quả "đạo hàm của $\sin x$ là $\cos x$" chỉ đúng khi $x$ đo bằng radian.

:::example Hình quạt và hình viên phân
Hình vẽ cho hình quạt $OAB$ của đường tròn tâm $O$, bán kính $8$ cm. Góc $AOB$ bằng $1{,}2$ radian.
a) Tính độ dài cung $AB$ và chu vi hình quạt. [2 marks]
b) Tính diện tích hình quạt. [2 marks]
c) Tính diện tích hình viên phân giới hạn bởi dây $AB$ và cung $AB$, làm tròn đến 3 chữ số có nghĩa. [3 marks]

**Lời giải.** a) Độ dài cung là $s=r\theta=8\times1{,}2=9{,}6$ cm.

Chu vi hình quạt là $8+8+9{,}6=25{,}6$ cm.

b) Diện tích hình quạt là $A=\dfrac12r^2\theta=\dfrac12\times64\times1{,}2=38{,}4$ cm².

c) Diện tích tam giác $OAB$ là $\dfrac12r^2\sin\theta=\dfrac12\times64\times\sin1{,}2\approx29{,}825$ cm² (máy tính để ở chế độ radian).

Hình viên phân bằng hình quạt trừ đi tam giác:
$$38{,}4-29{,}825\approx8{,}57\ \text{cm}^2.$$

Vậy diện tích hình viên phân khoảng $8{,}57$ cm².
:::

:::diagram Hình quạt $OAB$ bán kính $8$ cm, góc ở tâm $1{,}2$ radian
alt: Hình quạt tâm O với hai bán kính OA và OB, dây AB vẽ nét đứt và góc 1,2 radian đánh dấu tại O
point O 0,0 below-left
point A 8,0 right
point B 2.9,7.46 above
segment O A
segment O B
segment A B dashed
angle A O B "1,2"
label 4,-0.6 "8 cm"
:::

Nếu phóng to đồ thị ở gần gốc toạ độ, với $\theta$ nhỏ và đo bằng radian, ta sẽ thấy một điều thật nhẹ nhàng: đường cong $\sin\theta$ và $\tan\theta$ gần như nằm trên đường thẳng $y=\theta$, còn đường cong $\cos\theta$ gần như nằm trên parabol $1-\dfrac{\theta^2}{2}$. Các đề thi theo chương trình Anh dùng những xấp xỉ này để biến một biểu thức phức tạp thành một biểu thức đơn giản.

:::example Xấp xỉ góc nhỏ (chỉ chương trình Anh)
Cho $\theta$ nhỏ và đo bằng radian. Chứng minh rằng
$$\frac{1-\cos4\theta}{\theta\sin2\theta}\approx4.$$
[3 marks]

**Lời giải.** Dùng $\cos x\approx1-\dfrac{x^2}{2}$ với $x=4\theta$, ta có
$$1-\cos4\theta\approx1-\left(1-\frac{16\theta^2}{2}\right)=8\theta^2.$$

Dùng $\sin x\approx x$ với $x=2\theta$, ta có $\theta\sin2\theta\approx\theta\times2\theta=2\theta^2$.

Do đó
$$\frac{1-\cos4\theta}{\theta\sin2\theta}\approx\frac{8\theta^2}{2\theta^2}=4.$$

**Kiểm tra.** Với $\theta=0{,}05$, máy tính cho giá trị $3{,}993$.
:::

## Các hàm nghịch đảo và đẳng thức lượng giác

:::theorem sec, cosec, cot và các đẳng thức Pythagore
$$\sec\theta=\frac{1}{\cos\theta},\qquad \operatorname{cosec}\theta=\frac{1}{\sin\theta},\qquad \cot\theta=\frac{1}{\tan\theta}=\frac{\cos\theta}{\sin\theta}.$$
$$\sin^2\theta+\cos^2\theta\equiv1,\qquad 1+\tan^2\theta\equiv\sec^2\theta,\qquad 1+\cot^2\theta\equiv\operatorname{cosec}^2\theta.$$
:::

Hai đẳng thức cuối không phải là những điều mới cần học thuộc một cách máy móc. Chia hai vế của $\sin^2\theta+\cos^2\theta\equiv1$ cho $\cos^2\theta$, đẳng thức thứ hai hiện ra; chia cho $\sin^2\theta$, bạn được đẳng thức thứ ba. Vì vậy, nếu trong phòng thi trí nhớ bỗng chập chờn, chỉ một dòng biến đổi là đủ để tìm lại chúng. Công dụng chính của chúng là biến một phương trình chứa hai hàm khác nhau thành phương trình bậc hai của chỉ một hàm.

:::example Phương trình chứa sec và tan
Giải phương trình $2\tan^2\theta-\sec\theta-1=0$ với $0^\circ\le\theta<360^\circ$, làm tròn nghiệm đến 1 chữ số thập phân. [6 marks]

**Lời giải.** Thay $\tan^2\theta=\sec^2\theta-1$, phương trình trở thành
$$2\left(\sec^2\theta-1\right)-\sec\theta-1=0\iff2\sec^2\theta-\sec\theta-3=0\iff(2\sec\theta-3)(\sec\theta+1)=0.$$

Suy ra $\sec\theta=\dfrac32$ hoặc $\sec\theta=-1$, tức là $\cos\theta=\dfrac23$ hoặc $\cos\theta=-1$.

Từ $\cos\theta=\dfrac23$: $\theta=48{,}2^\circ$ hoặc $\theta=360^\circ-48{,}2^\circ=311{,}8^\circ$.

Từ $\cos\theta=-1$: $\theta=180^\circ$.

Vậy $\theta=48{,}2^\circ$, $180^\circ$ hoặc $311{,}8^\circ$.
:::

Chứng minh một đẳng thức là một việc khác hẳn với giải một phương trình, và nó cần một cách làm bình tĩnh, kiên nhẫn. Hãy xuất phát từ một vế, thường là vế phức tạp hơn, rồi biến đổi từng bước về vế kia, giống như đi trên một con đường mà ta đã biết trước điểm đến. Đừng bao giờ coi đẳng thức như một phương trình rồi "làm cùng một việc với cả hai vế".

:::example Chứng minh một đẳng thức
Chứng minh rằng $\dfrac{1+\sin x}{\cos x}+\dfrac{\cos x}{1+\sin x}\equiv2\sec x$. [4 marks]

**Lời giải.** Quy đồng mẫu vế trái, ta có
$$\frac{(1+\sin x)^2+\cos^2x}{\cos x(1+\sin x)}=\frac{1+2\sin x+\sin^2x+\cos^2x}{\cos x(1+\sin x)}.$$

Vì $\sin^2x+\cos^2x=1$ nên tử số bằng $2+2\sin x=2(1+\sin x)$. Do đó
$$\text{VT}=\frac{2(1+\sin x)}{\cos x(1+\sin x)}=\frac{2}{\cos x}=2\sec x=\text{VP}.$$

Vậy đẳng thức được chứng minh.
:::

## Công thức cộng và công thức nhân đôi

:::theorem Công thức cộng và công thức nhân đôi
$$\sin(A\pm B)\equiv\sin A\cos B\pm\cos A\sin B,\qquad \cos(A\pm B)\equiv\cos A\cos B\mp\sin A\sin B,$$
$$\tan(A\pm B)\equiv\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}.$$
Cho $B=A$, ta được
$$\sin2A\equiv2\sin A\cos A,\qquad \cos2A\equiv\cos^2A-\sin^2A\equiv2\cos^2A-1\equiv1-2\sin^2A,\qquad \tan2A\equiv\frac{2\tan A}{1-\tan^2A}.$$
:::

Ba dạng của $\cos2A$ là một món quà hơn là một gánh nặng, vì quyền chọn nằm trong tay bạn. Khi gặp $\cos2A$ trong một phương trình, hãy chọn dạng nào chỉ để lại một hàm lượng giác duy nhất, và phương trình thường sẽ trở thành một phương trình bậc hai mà bạn đã biết cách giải.

:::example Giá trị chính xác
Cho $\sin A=\dfrac35$ và $\cos B=\dfrac{5}{13}$, trong đó $A$ và $B$ là các góc nhọn. Tính giá trị chính xác của:
a) $\sin(A+B)$; [3 marks]
b) $\tan2A$. [2 marks]

**Lời giải.** Vì $A$ và $B$ là góc nhọn nên sin và côsin của chúng đều dương. Dùng $\sin^2+\cos^2=1$, ta có $\cos A=\sqrt{1-\dfrac{9}{25}}=\dfrac45$ và $\sin B=\sqrt{1-\dfrac{25}{169}}=\dfrac{12}{13}$.

a) Ta có
$$\sin(A+B)=\sin A\cos B+\cos A\sin B=\frac35\cdot\frac5{13}+\frac45\cdot\frac{12}{13}=\frac{15+48}{65}=\frac{63}{65}.$$

b) Ta có $\tan A=\dfrac{3/5}{4/5}=\dfrac34$, nên
$$\tan2A=\frac{2\cdot\frac34}{1-\frac9{16}}=\frac{3/2}{7/16}=\frac{24}{7}.$$

Vậy $\sin(A+B)=\dfrac{63}{65}$ và $\tan2A=\dfrac{24}{7}$.
:::

:::example Phương trình chứa góc nhân đôi, đo bằng radian
Giải phương trình $\cos2x=3\sin x-1$ với $0\le x\le2\pi$. Viết nghiệm dưới dạng bội chính xác của $\pi$. [5 marks]

**Lời giải.** Vế phải chứa $\sin x$, nên ta dùng $\cos2x=1-2\sin^2x$:
$$1-2\sin^2x=3\sin x-1\iff2\sin^2x+3\sin x-2=0\iff(2\sin x-1)(\sin x+2)=0.$$

Vì $-1\le\sin x\le1$ nên phương trình $\sin x=-2$ vô nghiệm.

Từ $\sin x=\dfrac12$: $x=\dfrac{\pi}{6}$ hoặc $x=\pi-\dfrac{\pi}{6}=\dfrac{5\pi}{6}$.

Vậy $x=\dfrac{\pi}{6}$ hoặc $x=\dfrac{5\pi}{6}$.
:::

## Dạng R cos(θ − α)

:::theorem Dạng điều hoà
Với $a, b>0$:
$$a\cos\theta+b\sin\theta\equiv R\cos(\theta-\alpha),\quad\text{trong đó } R=\sqrt{a^2+b^2},\ \tan\alpha=\frac ba,\ 0<\alpha<\frac{\pi}{2}.$$
:::

Vì sao lại như vậy? Khai triển, ta có $R\cos(\theta-\alpha)=R\cos\alpha\cos\theta+R\sin\alpha\sin\theta$. Đồng nhất hệ số, ta được $R\cos\alpha=a$ và $R\sin\alpha=b$. Bình phương rồi cộng lại cho $R^2=a^2+b^2$; chia vế theo vế cho $\tan\alpha=\dfrac ba$. Phần thưởng cho vài dòng đại số nhỏ bé ấy thật đẹp: hai con sóng cộng lại hoá ra chỉ là một con sóng, và từ con sóng duy nhất đó, bạn đọc ngay được nó dâng cao đến đâu và đạt đỉnh ở chỗ nào.

:::example Giá trị lớn nhất và một phương trình
a) Viết $3\cos\theta+4\sin\theta$ dưới dạng $R\cos(\theta-\alpha)$, với $R>0$ và $0<\alpha<\dfrac{\pi}{2}$. Làm tròn $\alpha$ đến 4 chữ số có nghĩa. [3 marks]
b) Nêu giá trị lớn nhất của $3\cos\theta+4\sin\theta$ và giá trị dương nhỏ nhất của $\theta$ tại đó biểu thức đạt giá trị lớn nhất. [2 marks]
c) Giải phương trình $3\cos\theta+4\sin\theta=2$ với $0\le\theta<2\pi$, làm tròn nghiệm đến 2 chữ số thập phân. [4 marks]

**Lời giải.** a) Ta cần $R\cos\alpha=3$ và $R\sin\alpha=4$. Do đó $R=\sqrt{3^2+4^2}=5$ và $\tan\alpha=\dfrac43$, suy ra $\alpha\approx0{,}9273$.

Vậy $3\cos\theta+4\sin\theta\equiv5\cos(\theta-0{,}9273)$.

b) Giá trị lớn nhất của côsin là $1$, nên giá trị lớn nhất của biểu thức là $5$. Giá trị này đạt được khi $\theta-0{,}9273=0$, tức là $\theta\approx0{,}927$.

c) Ta cần $5\cos(\theta-\alpha)=2$, tức là $\cos(\theta-\alpha)=0{,}4$.

Vì $0\le\theta<2\pi$ nên $-0{,}9273\le\theta-\alpha<5{,}3559$. Trên khoảng này, $\cos u=0{,}4$ cho $u=\cos^{-1}0{,}4\approx1{,}1593$ và $u=-1{,}1593+2\pi\approx5{,}1239$.

Do đó $\theta\approx1{,}1593+0{,}9273\approx2{,}09$ hoặc $\theta\approx5{,}1239+0{,}9273\approx6{,}05$.

Vậy $\theta\approx2{,}09$ hoặc $\theta\approx6{,}05$.
:::

:::graph Đồ thị $y=3\cos\theta+4\sin\theta=5\cos(\theta-0{,}9273)$ và đường thẳng $y=2$
alt: Một đường hình sin dao động giữa -5 và 5, đạt cực đại tại khoảng (0,93; 5), cắt đường thẳng nằm ngang nét đứt y = 2 tại khoảng 2,09 và 6,05
x: -0.3..6.6
y: -6..6
shape: free
plot: 3cos(x) + 4sin(x) ; 0..6.2832
hline: 2 ; dashed
point: (0.9273, 5) "max" above
point: (2.0866, 2) "2,09" above-right
point: (6.0512, 2) "6,05" above-left
:::

:::warning Những cái bẫy thường gặp
- **Để máy ở chế độ độ trong bài dùng radian.** Hãy kiểm tra chế độ của máy tính trước mỗi câu lượng giác; tính $\sin1{,}2$ ở chế độ độ sẽ cho diện tích sai.
- **Chia cho $\cos x$.** Trong phương trình $\sin2x=\cos x$, chia hai vế cho $\cos x$ sẽ làm mất các nghiệm của $\cos x=0$. Hãy phân tích thành nhân tử.
- **Sót nghiệm trên khoảng.** Sau khi tìm được giá trị chính, hãy dùng đồ thị hoặc tính đối xứng để tìm mọi nghiệm, và đổi khoảng khi biến là $2x$ hay $\theta-\alpha$.
- **Giá trị không thể xảy ra.** $\sin x=-2$ hay $\operatorname{cosec}\theta=\dfrac12$ là vô nghiệm; hãy viết rõ điều đó.
- **Coi đẳng thức như phương trình.** Hãy biến đổi từ một vế sang vế kia.
Lượng giác có nhiều công thức, và lúc đầu chẳng ai nhớ hết chúng một cách thoải mái, nên bạn hãy kiên nhẫn với chính mình trong lúc chúng dần thấm vào. Hãy nhớ rằng công thức cộng có trong tập công thức được phát, và hãy nghĩ lại về bến cá ở đầu bài: chỉ một biểu thức $R\cos(\theta-\alpha)$ cũng đủ cho bạn biết nước dâng cao đến đâu và vào lúc nào.
:::

:::tip Phác đồ thị rồi mới đếm nghiệm
Trước khi giải $\cos(\theta-\alpha)=0{,}4$, hãy phác đường côsin trên khoảng mới của $\theta-\alpha$ và đếm xem đường thẳng $0{,}4$ cắt nó bao nhiêu lần. Khi đó bạn biết trước mình cần tìm bao nhiêu nghiệm. Với bài được dùng máy tính, hãy thay từng nghiệm vào phương trình ban đầu để kiểm tra.
:::

:::terms
- radian | radian
- độ dài cung, hình quạt, hình viên phân | arc length, sector, segment
- xấp xỉ góc nhỏ | small-angle approximation
- sec, cosec, côtang | secant, cosecant, cotangent
- đồng nhất thức (đẳng thức lượng giác) | identity
- công thức cộng | compound angle formulae
- công thức nhân đôi | double angle formulae
- dạng $R\cos(\theta-\alpha)$ | harmonic form $R\cos(\theta-\alpha)$
- giá trị chính | principal value
:::

Lượng giác ở A-level dùng radian là chính, nên bạn kiểm tra chế độ máy tính trước mỗi bài. Khi giải phương trình, bạn liệt kê đủ nghiệm trong khoảng đề cho để không mất nghiệm.

## Bài tập tương tự

:::exercise Hình quạt biết diện tích
Một hình quạt có bán kính $6$ cm và diện tích $27$ cm².
a) Tính góc ở tâm của hình quạt theo radian. [2 marks]
b) Tính chu vi hình quạt. [2 marks]

::hint
**Kiến thức:** $A=\dfrac12r^2\theta$ và $s=r\theta$.

**Gợi ý các bước:**
1. Thay $r=6$, $A=27$ vào công thức diện tích để tìm $\theta$.
2. Tính độ dài cung rồi cộng thêm hai bán kính.

::solution
a) Ta có $\dfrac12\times36\times\theta=27$, suy ra $18\theta=27$, nên $\theta=1{,}5$ radian.

b) Độ dài cung là $s=6\times1{,}5=9$ cm. Chu vi hình quạt là $6+6+9=21$ cm.

Vậy góc ở tâm bằng $1{,}5$ radian và chu vi hình quạt bằng $21$ cm.

**Đáp số.** a) $1{,}5$ rad; b) $21$ cm.
:::

:::exercise Một xấp xỉ góc nhỏ (chỉ chương trình Anh)
Cho $\theta$ nhỏ và đo bằng radian. Tìm giá trị gần đúng của $\dfrac{1-\cos\theta}{\theta\tan3\theta}$. [3 marks]

::hint
**Kiến thức:** $\cos\theta\approx1-\dfrac{\theta^2}{2}$ và $\tan3\theta\approx3\theta$.

**Gợi ý các bước:**
1. Xấp xỉ riêng tử số và mẫu số.
2. Rút gọn $\theta^2$.

::solution
Dùng $\cos\theta\approx1-\dfrac{\theta^2}{2}$, ta có $1-\cos\theta\approx\dfrac{\theta^2}{2}$.

Dùng $\tan x\approx x$ với $x=3\theta$, ta có $\theta\tan3\theta\approx3\theta^2$.

Do đó
$$\frac{1-\cos\theta}{\theta\tan3\theta}\approx\frac{\theta^2/2}{3\theta^2}=\frac16.$$

Vậy biểu thức xấp xỉ bằng $\dfrac16$.

**Đáp số.** $\dfrac16$.
:::

:::exercise Phương trình chứa cot và cosec
Giải phương trình $2\cot^2\theta-5\operatorname{cosec}\theta+4=0$ với $0^\circ\le\theta<360^\circ$. [6 marks]

::hint
**Kiến thức:** $\cot^2\theta=\operatorname{cosec}^2\theta-1$, và $|\operatorname{cosec}\theta|\ge1$.

**Gợi ý các bước:**
1. Đưa về phương trình bậc hai ẩn $\operatorname{cosec}\theta$ rồi phân tích thành nhân tử.
2. Loại nghiệm không thể xảy ra, rồi giải $\sin\theta=\dfrac12$.

::solution
Thay $\cot^2\theta=\operatorname{cosec}^2\theta-1$, ta được
$$2\left(\operatorname{cosec}^2\theta-1\right)-5\operatorname{cosec}\theta+4=0\iff2\operatorname{cosec}^2\theta-5\operatorname{cosec}\theta+2=0.$$

Phân tích thành nhân tử: $(2\operatorname{cosec}\theta-1)(\operatorname{cosec}\theta-2)=0$, suy ra $\operatorname{cosec}\theta=\dfrac12$ hoặc $\operatorname{cosec}\theta=2$.

Vì $|\operatorname{cosec}\theta|\ge1$ với mọi $\theta$ nên giá trị $\dfrac12$ bị loại.

Từ $\operatorname{cosec}\theta=2$: $\sin\theta=\dfrac12$, nên $\theta=30^\circ$ hoặc $\theta=180^\circ-30^\circ=150^\circ$.

Vậy $\theta=30^\circ$ hoặc $\theta=150^\circ$.

**Đáp số.** $30^\circ$, $150^\circ$.
:::

:::exercise Đừng chia cho cos x
Giải phương trình $\sin2x=\cos x$ với $0\le x\le2\pi$. Viết nghiệm dưới dạng bội chính xác của $\pi$. [5 marks]

::hint
**Kiến thức:** $\sin2x=2\sin x\cos x$.

**Gợi ý các bước:**
1. Chuyển hết sang một vế.
2. Đặt $\cos x$ làm nhân tử chung rồi giải từng phương trình.

::solution
Dùng $\sin2x=2\sin x\cos x$, ta có
$$2\sin x\cos x-\cos x=0\iff\cos x(2\sin x-1)=0.$$

Từ $\cos x=0$: $x=\dfrac{\pi}{2}$ hoặc $x=\dfrac{3\pi}{2}$.

Từ $\sin x=\dfrac12$: $x=\dfrac{\pi}{6}$ hoặc $x=\dfrac{5\pi}{6}$.

Vậy $x=\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$, $\dfrac{5\pi}{6}$ hoặc $\dfrac{3\pi}{2}$.

**Đáp số.** $\dfrac{\pi}{6}$, $\dfrac{\pi}{2}$, $\dfrac{5\pi}{6}$, $\dfrac{3\pi}{2}$.
:::

:::exercise Thêm một dạng điều hoà
a) Viết $12\cos\theta+5\sin\theta$ dưới dạng $R\cos(\theta-\alpha)$, với $R>0$ và $0^\circ<\alpha<90^\circ$. Làm tròn $\alpha$ đến 2 chữ số thập phân. [3 marks]
b) Nêu giá trị nhỏ nhất của $12\cos\theta+5\sin\theta$ và giá trị $\theta$ thuộc $0^\circ\le\theta<360^\circ$ tại đó biểu thức đạt giá trị nhỏ nhất. [2 marks]
c) Giải phương trình $12\cos\theta+5\sin\theta=6{,}5$ với $0^\circ\le\theta<360^\circ$. [4 marks]

::hint
**Kiến thức:** $R=\sqrt{12^2+5^2}$, $\tan\alpha=\dfrac{5}{12}$; côsin đạt giá trị nhỏ nhất $-1$ tại $180^\circ$.

**Gợi ý các bước:**
1. Tìm $R$ và $\alpha$.
2. Cho $\theta-\alpha=180^\circ$ để tìm giá trị nhỏ nhất.
3. Giải $\cos(\theta-\alpha)=0{,}5$ trên khoảng mới.

::solution
a) Ta cần $R\cos\alpha=12$ và $R\sin\alpha=5$, nên $R=\sqrt{144+25}=13$ và $\tan\alpha=\dfrac5{12}$, suy ra $\alpha\approx22{,}62^\circ$.

Vậy $12\cos\theta+5\sin\theta\equiv13\cos(\theta-22{,}62^\circ)$.

b) Giá trị nhỏ nhất là $-13$, đạt được khi $\theta-22{,}62^\circ=180^\circ$, tức là $\theta\approx202{,}62^\circ$.

c) Ta cần $13\cos(\theta-\alpha)=6{,}5$, nên $\cos(\theta-\alpha)=0{,}5$. Với $0^\circ\le\theta<360^\circ$, ta có $-22{,}62^\circ\le\theta-\alpha<337{,}38^\circ$, và trên khoảng này $\theta-\alpha=60^\circ$ hoặc $\theta-\alpha=300^\circ$.

Do đó $\theta\approx82{,}62^\circ$ hoặc $\theta\approx322{,}62^\circ$.

**Đáp số.** a) $13\cos(\theta-22{,}62^\circ)$; b) $-13$ tại $\theta\approx202{,}62^\circ$; c) $82{,}62^\circ$, $322{,}62^\circ$.
:::

## Bài tập vận dụng

:::exercise Diện tích kính được cần gạt lau sạch
Cần gạt nước của một ô tô là một thanh dài $55$ cm, quay quanh một đầu một góc $2{,}2$ radian. Chỉ phần thanh cách trục quay từ $15$ cm đến $55$ cm mới gắn lưỡi cao su. Tính diện tích kính được lau sạch trong một lần quét. [4 marks]

::hint
**Kiến thức:** vùng được lau là một hình quạt lớn trừ đi một hình quạt nhỏ có cùng góc ở tâm.

**Gợi ý các bước:**
1. Viết diện tích hai hình quạt theo $\dfrac12r^2\theta$.
2. Lấy hiệu, đặt $\dfrac12\times2{,}2$ làm nhân tử chung.

::solution
Vùng được lau là hình quạt bán kính $55$ cm trừ đi hình quạt bán kính $15$ cm, cả hai có góc ở tâm $2{,}2$ radian.

Diện tích vùng đó là
$$\frac12\times55^2\times2{,}2-\frac12\times15^2\times2{,}2=\frac12\times2{,}2\times\left(3025-225\right)=1{,}1\times2800=3080.$$

Vậy mỗi lần quét, cần gạt lau sạch $3080$ cm² kính.

**Đáp số.** $3080$ cm².
:::

:::exercise Lúc nào nước sâu nhất?
Độ sâu $h$ mét của nước ở lối vào một bến cảng, $t$ giờ sau nửa đêm, được mô hình hoá bởi
$$h=4+1{,}5\cos(0{,}5t)+2\sin(0{,}5t),\qquad 0\le t<12.$$
a) Viết $1{,}5\cos(0{,}5t)+2\sin(0{,}5t)$ dưới dạng $R\cos(0{,}5t-\alpha)$, với $R>0$ và $0<\alpha<\dfrac{\pi}{2}$. [3 marks]
b) Tìm độ sâu lớn nhất và nhỏ nhất theo mô hình, và thời điểm nước sâu nhất, làm tròn đến phút. [4 marks]

::hint
**Kiến thức:** $R=\sqrt{1{,}5^2+2^2}$; độ sâu lớn nhất khi $0{,}5t-\alpha=0$.

**Gợi ý các bước:**
1. Tìm $R$ và $\alpha$ như trong ví dụ.
2. Dùng $-1\le\cos\le1$ để tìm độ sâu lớn nhất, nhỏ nhất.
3. Giải $0{,}5t-\alpha=0$ rồi đổi phần lẻ của giờ ra phút.

::solution
a) Ta cần $R\cos\alpha=1{,}5$ và $R\sin\alpha=2$, nên $R=\sqrt{2{,}25+4}=2{,}5$ và $\tan\alpha=\dfrac{2}{1{,}5}=\dfrac43$, suy ra $\alpha\approx0{,}9273$.

Vậy $1{,}5\cos(0{,}5t)+2\sin(0{,}5t)\equiv2{,}5\cos(0{,}5t-0{,}9273)$.

b) Vì $-1\le\cos(0{,}5t-\alpha)\le1$ nên độ sâu nằm trong khoảng từ $4-2{,}5=1{,}5$ m đến $4+2{,}5=6{,}5$ m.

Độ sâu lớn nhất khi $0{,}5t-0{,}9273=0$, tức là $t\approx1{,}855$ giờ, khoảng $1$ giờ $51$ phút sau nửa đêm.

Vậy nước sâu nhất là $6{,}5$ m, vào khoảng 01:51, và nông nhất là $1{,}5$ m.

**Đáp số.** a) $2{,}5\cos(0{,}5t-0{,}9273)$; b) lớn nhất $6{,}5$ m lúc khoảng 01:51, nhỏ nhất $1{,}5$ m.
:::

:::exercise Một đẳng thức ngắn
Chứng minh rằng $\dfrac{\sin2\theta}{1+\cos2\theta}\equiv\tan\theta$. [3 marks]

::hint
**Kiến thức:** $\sin2\theta=2\sin\theta\cos\theta$ và $1+\cos2\theta=2\cos^2\theta$.

**Gợi ý các bước:**
1. Biến đổi tử và mẫu của vế trái.
2. Rút gọn $2\cos\theta$.

::solution
Dùng $\sin2\theta=2\sin\theta\cos\theta$ và $\cos2\theta=2\cos^2\theta-1$, mẫu số bằng $1+2\cos^2\theta-1=2\cos^2\theta$.

Do đó
$$\text{VT}=\frac{2\sin\theta\cos\theta}{2\cos^2\theta}=\frac{\sin\theta}{\cos\theta}=\tan\theta=\text{VP}.$$

Vậy đẳng thức được chứng minh.

**Đáp số.** Cả hai vế đều bằng $\dfrac{\sin\theta}{\cos\theta}$.
:::

:::exercise Ước lượng nhanh chiều cao (chỉ chương trình Anh)
Từ một điểm trên mặt đất bằng phẳng, cách chân một ngọn tháp $400$ m, góc nâng nhìn lên đỉnh tháp là $0{,}05$ radian.
a) Dùng một xấp xỉ góc nhỏ để ước lượng chiều cao ngọn tháp. [2 marks]
b) Tính chiều cao chính xác, làm tròn đến 4 chữ số có nghĩa, và sai số phần trăm của ước lượng. [3 marks]

::hint
**Kiến thức:** chiều cao $=400\tan0{,}05$, và $\tan\theta\approx\theta$.

**Gợi ý các bước:**
1. Thay $\tan0{,}05$ bằng $0{,}05$.
2. Tính bằng máy ở chế độ radian rồi so sánh.

::solution
a) Chiều cao ngọn tháp là $400\tan0{,}05$. Dùng $\tan\theta\approx\theta$, chiều cao khoảng $400\times0{,}05=20$ m.

b) Bấm máy ở chế độ radian, $400\tan0{,}05\approx20{,}02$ m.

Sai số phần trăm là
$$\frac{20{,}017-20}{20{,}017}\times100\%\approx0{,}08\%.$$

Vậy ước lượng $20$ m thấp hơn chiều cao thật (khoảng $20{,}02$ m) chưa đến $0{,}1\%$.

**Đáp số.** a) $20$ m; b) $20{,}02$ m, khoảng $0{,}08\%$.
:::

:::exercise Thử thách: phương trình chứa công thức cộng
Giải phương trình $\tan(\theta+45^\circ)=6\tan\theta$ với $0^\circ\le\theta<360^\circ$, làm tròn nghiệm đến 2 chữ số thập phân. [6 marks]

::hint
**Kiến thức:** $\tan(\theta+45^\circ)=\dfrac{\tan\theta+1}{1-\tan\theta}$; đặt $t=\tan\theta$.

**Gợi ý các bước:**
1. Khử mẫu rồi giải phương trình bậc hai ẩn $t$.
2. Với mỗi giá trị của $t$, tìm hai góc hơn kém nhau $180^\circ$.

::solution
Đặt $t=\tan\theta$. Vì $\tan45^\circ=1$ nên
$$\tan(\theta+45^\circ)=\frac{t+1}{1-t}\quad(t\ne1).$$

Phương trình trở thành $\dfrac{t+1}{1-t}=6t$, suy ra
$$t+1=6t-6t^2\iff6t^2-5t+1=0\iff(2t-1)(3t-1)=0.$$

Suy ra $\tan\theta=\dfrac12$ hoặc $\tan\theta=\dfrac13$; cả hai đều khác $1$.

Từ $\tan\theta=\dfrac12$: $\theta\approx26{,}57^\circ$ hoặc $\theta\approx206{,}57^\circ$.

Từ $\tan\theta=\dfrac13$: $\theta\approx18{,}43^\circ$ hoặc $\theta\approx198{,}43^\circ$.

Vậy $\theta\approx18{,}43^\circ$, $26{,}57^\circ$, $198{,}43^\circ$ hoặc $206{,}57^\circ$.

**Đáp số.** $18{,}43^\circ$, $26{,}57^\circ$, $198{,}43^\circ$, $206{,}57^\circ$.
:::

:::quiz
::mc NB
Góc $135^\circ$ đổi sang radian là
A. $\dfrac{3\pi}{2}$
B. $\dfrac{3\pi}{4}$
C. $\dfrac{4\pi}{3}$
D. $\dfrac{2\pi}{3}$
::key B
$135\times\dfrac{\pi}{180}=\dfrac{3\pi}{4}$.

::mc TH
Một hình quạt có bán kính $5$ cm và góc ở tâm $0{,}8$ radian. Diện tích hình quạt là
A. $4$ cm²
B. $20$ cm²
C. $10$ cm²
D. $31{,}4$ cm²
::key C
$\dfrac12\times25\times0{,}8=10$. Giá trị $4$ là độ dài cung, còn $20$ là do quên hệ số $\dfrac12$.

::mc NB
Biểu thức nào đồng nhất bằng $1+\cot^2\theta$?
A. $\sec^2\theta$
B. $\tan^2\theta$
C. $\cos^2\theta$
D. $\operatorname{cosec}^2\theta$
::key D
Chia hai vế của $\sin^2\theta+\cos^2\theta\equiv1$ cho $\sin^2\theta$.

::mc TH
Giá trị lớn nhất của $6\sin\theta+8\cos\theta$ là
A. $10$
B. $14$
C. $8$
D. $2$
::key A
$R=\sqrt{36+64}=10$. Cộng $6$ với $8$ sẽ cho giá trị sai $14$.

::tf TH TH NB VD
Cho $f(\theta)=\sin\theta+\sqrt3\cos\theta$. Xét tính đúng sai của các mệnh đề sau:
a) Giá trị lớn nhất của $f(\theta)$ là $1+\sqrt3$.
b) $f(\theta)\equiv2\sin\left(\theta+\dfrac{\pi}{3}\right)$.
c) $f\left(\dfrac{\pi}{6}\right)=2$.
d) Phương trình $f(\theta)=3$ vô nghiệm.
::key S Đ Đ Đ
a) Sai: $R=\sqrt{1+3}=2$, nên giá trị lớn nhất là $2$. b) Đúng: $2\sin\left(\theta+\dfrac{\pi}{3}\right)=\sin\theta+\sqrt3\cos\theta$. c) Đúng: $\dfrac12+\dfrac32=2$. d) Đúng: $f(\theta)\le2<3$.

::sa TH
Phương trình $\tan2\theta=1$ có bao nhiêu nghiệm thuộc $0^\circ\le\theta<360^\circ$?
::key 4
$2\theta=45^\circ+180^\circ k$, nên $\theta=22{,}5^\circ; 112{,}5^\circ; 202{,}5^\circ; 292{,}5^\circ$.

::sa VD
Cho $\sin A=0{,}6$. Tính giá trị của $\cos2A$ (ghi giá trị thập phân chính xác).
::key 0,28
$\cos2A=1-2\sin^2A=1-2\times0{,}36=0{,}28$.
:::
