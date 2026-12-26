---
title: Phương trình bậc hai một ẩn
description: Nhận biết phương trình bậc hai một ẩn, giải các dạng đặc biệt, dùng công thức nghiệm và công thức nghiệm thu gọn, vận dụng vào bài toán thực tế.
minutes: 20
---

:::goals
- Nhận biết phương trình bậc hai một ẩn và xác định các hệ số $a$, $b$, $c$.
- Giải phương trình bậc hai dạng đặc biệt ($b=0$ hoặc $c=0$) và hiểu cách "đưa về bình phương".
- Giải phương trình bậc hai bằng công thức nghiệm và công thức nghiệm thu gọn.
- Vận dụng phương trình bậc hai vào các bài toán thực tế.
:::

Phương trình bậc hai là một trong những bài toán lâu đời nhất của loài người. Trên các tấm đất sét của người Babylon, có tấm đã khoảng $4000$ năm tuổi, đã có những bài toán kiểu "tìm cạnh của hình chữ nhật khi biết diện tích và hiệu hai cạnh". Khoảng năm $830$, nhà toán học al-Khwarizmi ở Baghdad giải những phương trình như vậy bằng cách ghép hình để "đưa về hình vuông". Tên cuốn sách của ông (*Hisab al-jabr w'al-muqabala*) còn để lại cho ta chữ "algebra", tức đại số (theo MacTutor, Đại học St Andrews).

Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng $3$ m và diện tích $40$ m². Làm thế nào để tìm chiều rộng? Nếu gọi chiều rộng là $x$ (m), ta có $x(x+3)=40$, hay $x^2+3x-40=0$. Bạn có thể thử vài số để tìm ra chiều rộng của mảnh vườn này. Nhưng nếu nghiệm không phải là số nguyên thì sao? Công thức ta tìm hiểu trong bài sẽ giúp bạn giải cả những trường hợp ấy.

## Phương trình bậc hai một ẩn

:::definition Phương trình bậc hai một ẩn
Phương trình bậc hai một ẩn (nói gọn là phương trình bậc hai) là phương trình có dạng
$$ax^2+bx+c=0,$$
trong đó $x$ là ẩn; $a$, $b$, $c$ là những số cho trước gọi là các **hệ số** và $a\neq0$.
:::

**Hiểu sâu hơn.** Điều kiện $a\neq0$ là điều cốt lõi. Nếu $a=0$ thì phương trình chỉ còn $bx+c=0$, tức là phương trình bậc nhất mà bạn đã biết giải. Còn $b$ và $c$ thì được phép bằng $0$. Hai phương trình $x^3-2x=0$ (bậc ba) và $\dfrac1x+x=2$ (ẩn ở mẫu) không phải phương trình bậc hai, dù ta có thể biến đổi chúng về những dạng quen thuộc.

:::example Nhận biết phương trình bậc hai
Phương trình nào sau đây là phương trình bậc hai một ẩn? Chỉ rõ các hệ số $a$, $b$, $c$ của nó.

a) $5x^2-3x+1=0$.

b) $-x^2+4x=0$.

c) $2x^2-7=0$.

d) $x^3-2x=0$.

**Lời giải.** Ta so sánh từng phương trình với dạng $ax^2+bx+c=0$, $a\neq0$.

a) Là phương trình bậc hai với $a=5$, $b=-3$, $c=1$.

b) Là phương trình bậc hai với $a=-1$, $b=4$, $c=0$.

c) Là phương trình bậc hai với $a=2$, $b=0$, $c=-7$.

d) Không là phương trình bậc hai vì có số hạng $x^3$.

Vậy các phương trình a), b), c) là phương trình bậc hai.
:::

## Giải phương trình bậc hai dạng đặc biệt

Dễ nhất là những phương trình thiếu một số hạng. Khi $c=0$, cả hai số hạng còn lại đều có $x$, nên ta đặt nhân tử chung $x$ để đưa về phương trình tích. Khi $b=0$, ta đưa về dạng $x^2=k$ rồi dùng căn bậc hai.

:::example Hai dạng đặc biệt
Giải các phương trình sau:

a) $3x^2-12x=0$.

b) $2x^2-18=0$.

c) $(x-2)^2=5$.

**Lời giải.** a) Ta có $3x^2-12x=0\Leftrightarrow 3x(x-4)=0\Leftrightarrow x=0$ hoặc $x=4$.

b) Ta có $2x^2-18=0\Leftrightarrow x^2=9\Leftrightarrow x=3$ hoặc $x=-3$.

c) Ta có $(x-2)^2=5\Leftrightarrow x-2=\sqrt5$ hoặc $x-2=-\sqrt5$, suy ra $x=2+\sqrt5$ hoặc $x=2-\sqrt5$.

Vậy a) $x=0$, $x=4$; b) $x=3$, $x=-3$; c) $x=2\pm\sqrt5$.
:::

Muốn biết phương trình $x^2=k$ có bao nhiêu nghiệm, bạn hãy đếm xem parabol $y=x^2$ (bài [hàm số $y=ax^2$](lesson:function-y-equals-ax2)) gặp đường thẳng nằm ngang $y=k$ ở bao nhiêu điểm. Khi $k>0$, hai đường có hai giao điểm. Khi $k=0$, chúng chỉ gặp nhau ở một điểm. Còn khi $k<0$, chúng không có điểm chung.

:::graph Số nghiệm của $x^2=k$
alt: Parabol y bằng x bình phương; đường thẳng y bằng 4 cắt parabol tại hai điểm (-2; 4) và (2; 4); đường thẳng nét đứt y bằng -1 không cắt parabol
x: -3..3
y: -2..6
plot: x^2
hline: 4
hline: -1 ; dashed
point: (-2, 4) "-2" above-left
point: (2, 4) "2" above-right
point: (0, 0) "O" below-right
label: (2.3, 0.7) "y = -1"
label: (-2.4, 5) "y = 4"
:::

### Khám phá: đưa về bình phương

Câu c) gợi cho ta một ý: nếu viết được vế trái thành một bình phương thì ta giải được ngay. Phương trình nào cũng làm được như vậy không? Ta thử với $x^2-6x+5=0$. Vì $(x-3)^2=x^2-6x+9$, nên ta thêm $4$ vào hai vế:

$$x^2-6x+5=0\Leftrightarrow x^2-6x+9=4\Leftrightarrow(x-3)^2=4\Leftrightarrow x-3=\pm2.$$

Vậy $x=5$ hoặc $x=1$. Đây cũng là cách al-Khwarizmi từng "ghép thành hình vuông". Nếu ta làm đúng như thế với các hệ số bất kì, công thức nghiệm sẽ hiện ra.

## Công thức nghiệm

:::theorem Công thức nghiệm của phương trình bậc hai
Xét phương trình $ax^2+bx+c=0$ ($a\neq0$) và **biệt thức** $\Delta=b^2-4ac$.
- Nếu $\Delta>0$ thì phương trình có hai nghiệm phân biệt $x_1=\dfrac{-b+\sqrt\Delta}{2a}$, $x_2=\dfrac{-b-\sqrt\Delta}{2a}$.
- Nếu $\Delta=0$ thì phương trình có nghiệm kép $x_1=x_2=-\dfrac{b}{2a}$.
- Nếu $\Delta<0$ thì phương trình vô nghiệm.
:::

**Vì sao?** Ta chia cả hai vế cho $a$. Tiếp theo, như ở phần khám phá, ta cộng cùng một số vào hai vế để đưa vế trái về dạng bình phương. Ta thu được biểu thức sau.

$$\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}=\frac{\Delta}{4a^2}.$$

Vế phải có mẫu $4a^2>0$, nên dấu của cả vế phải chính là dấu của $\Delta$. Đây lại là dạng $X^2=k$ ta đã gặp ở trên. Nếu $\Delta>0$ thì có hai nghiệm, nếu $\Delta=0$ thì có một nghiệm, còn nếu $\Delta<0$ thì vô nghiệm, vì bình phương không bao giờ âm. Chữ "biệt thức" nghĩa là biểu thức giúp *phân biệt* ba trường hợp đó.

:::example Ba trường hợp của $\Delta$
Giải các phương trình sau:

a) $2x^2-5x+2=0$.

b) $4x^2-4x+1=0$.

c) $x^2+x+3=0$.

**Lời giải.** a) Ta có $\Delta=(-5)^2-4\cdot2\cdot2=25-16=9>0$, $\sqrt\Delta=3$. Phương trình có hai nghiệm phân biệt

$$x_1=\frac{5+3}{4}=2,\qquad x_2=\frac{5-3}{4}=\frac12.$$

b) Ta có $\Delta=(-4)^2-4\cdot4\cdot1=0$. Phương trình có nghiệm kép $x_1=x_2=\dfrac{4}{2\cdot4}=\dfrac12$.

c) Ta có $\Delta=1^2-4\cdot1\cdot3=-11<0$. Phương trình vô nghiệm.

Vậy a) $x=2$, $x=\dfrac12$; b) $x=\dfrac12$; c) vô nghiệm.
:::

:::note Khi $a$ và $c$ trái dấu
Nếu $a$ và $c$ trái dấu thì $ac<0$, nên $\Delta=b^2-4ac>0$. Vì thế phương trình luôn có hai nghiệm phân biệt. Ví dụ, $3x^2-5x-7=0$ có hai nghiệm phân biệt mà ta không cần tính $\Delta$.
:::

Đến lúc quay lại mảnh vườn ở đầu bài. Ta sẽ đi đủ bốn bước của việc giải một bài toán: hiểu đề, tìm cách giải, giải, rồi nhìn lại.

:::example Mảnh vườn ở đầu bài
Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng $3$ m và diện tích là $40$ m². Tính chiều rộng và chiều dài của mảnh vườn.

**Lời giải.**

*Hiểu đề.* Biết hiệu hai cạnh ($3$ m) và diện tích ($40$ m²); cần tìm hai cạnh.

*Tìm cách giải.* Gọi chiều rộng là $x$ (m), $x>0$; chiều dài là $x+3$ (m). Diện tích cho phương trình $x(x+3)=40$, tức $x^2+3x-40=0$.

*Giải.* Ta có $\Delta=3^2-4\cdot1\cdot(-40)=169>0$, $\sqrt\Delta=13$. Do đó

$$x_1=\frac{-3+13}{2}=5,\qquad x_2=\frac{-3-13}{2}=-8.$$

Vì $x>0$ nên $x=5$. Vậy mảnh vườn rộng $5$ m và dài $8$ m.

*Nhìn lại.* Thử lại: $5\cdot8=40$ và $8-5=3$. Nghiệm $-8$ không phải là độ dài nhưng không vô nghĩa: $x^2+3x-40=(x-5)(x+8)$, nên $-8$ là "nghiệm thứ hai" của cùng phương trình. Có cách khác không? Ta có thể tìm hai số có tích $40$ và hơn kém nhau $3$; bài [định lí Viète](lesson:vietes-theorem) sẽ biến cách đoán này thành phương pháp.
:::

## Công thức nghiệm thu gọn

Nếu $b$ là số chẵn, bạn có thể viết $b=2b'$ để tính gọn hơn. Khi ấy $\Delta=4b'^2-4ac=4(b'^2-ac)$, nên ta có thể chia cả tử và mẫu trong công thức nghiệm cho $2$.

:::theorem Công thức nghiệm thu gọn
Xét phương trình $ax^2+bx+c=0$ ($a\neq0$) với $b=2b'$ và $\Delta'=b'^2-ac$.
- Nếu $\Delta'>0$ thì phương trình có hai nghiệm phân biệt $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.
- Nếu $\Delta'=0$ thì phương trình có nghiệm kép $x_1=x_2=-\dfrac{b'}{a}$.
- Nếu $\Delta'<0$ thì phương trình vô nghiệm.
:::

:::example Dùng công thức nghiệm thu gọn
Giải các phương trình sau:

a) $3x^2-8x+4=0$.

b) $x^2+6x+4=0$.

**Lời giải.** a) Ta có $b'=-4$, $\Delta'=(-4)^2-3\cdot4=4>0$, $\sqrt{\Delta'}=2$. Do đó $x_1=\dfrac{4+2}{3}=2$, $x_2=\dfrac{4-2}{3}=\dfrac23$.

b) Ta có $b'=3$, $\Delta'=3^2-1\cdot4=5>0$. Do đó $x_{1,2}=-3\pm\sqrt5$.

Vậy a) $x=2$, $x=\dfrac23$; b) $x=-3+\sqrt5$, $x=-3-\sqrt5$.
:::

:::tip Kiểm tra bằng máy tính cầm tay
Máy tính cầm tay có chế độ giải phương trình bậc hai: bạn nhập $a$, $b$, $c$ thì máy cho nghiệm. Hãy dùng máy để **kiểm tra** đáp số của mình. Trong bài làm, bạn vẫn trình bày $\Delta$ (hoặc $\Delta'$) và công thức nghiệm, vì chính những bước đó cho thấy bạn hiểu cách giải.
:::

:::warning Những sai lầm thường gặp
- **Sai dấu của $b$.** Sai: với $2x^2-5x+2=0$, viết $x=\dfrac{-5\pm3}{4}$. Vì sao sai? Vì $-b=-(-5)=5$. Đúng: $x=\dfrac{5\pm3}{4}$.
- **Sai dấu khi tính $\Delta$ với $c<0$.** Sai: $x^2+3x-40=0$ có $\Delta=9-160$. Đúng: $\Delta=9-4\cdot1\cdot(-40)=9+160=169$.
- **Chia hai vế cho $x$.** Sai: "$3x^2=12x\Rightarrow3x=12\Rightarrow x=4$". Vì sao sai? Vì chia cho $x$ làm mất nghiệm $x=0$. Đúng: $3x(x-4)=0$, nên $x=0$ hoặc $x=4$.
Đây là ba chỗ nhiều bạn hay nhầm. Cẩn thận với dấu là cách tốt nhất để tránh chúng.
:::

**Kết nối.** Phương trình bậc hai gom lại nhiều điều bạn đã học: hằng đẳng thức giúp đưa về bình phương, căn bậc hai giúp lấy nghiệm, phương trình tích dùng khi $c=0$, và parabol $y=x^2$ giúp ta "nhìn thấy" số nghiệm. Bài [định lí Viète](lesson:vietes-theorem) sẽ cho biết tổng và tích hai nghiệm mà không cần giải. Bài [giải bài toán bằng cách lập phương trình](lesson:g9-equation-word-problems) dùng công thức nghiệm cho nhiều tình huống thực tế.

## Thuật ngữ

:::terms
- phương trình bậc hai một ẩn | quadratic equation in one unknown
- hệ số | coefficient
- biệt thức | discriminant
- công thức nghiệm | quadratic formula
- biệt thức thu gọn | reduced discriminant
- hai nghiệm phân biệt | two distinct roots
- nghiệm kép | repeated root
- vô nghiệm | no (real) solutions
- đưa về bình phương | completing the square
:::

## Tóm tắt

- Phương trình bậc hai: $ax^2+bx+c=0$ với $a\neq0$.
- $c=0$: đặt nhân tử chung $x$; $b=0$: đưa về $x^2=k$.
- $\Delta=b^2-4ac$: $\Delta>0$ hai nghiệm $x_{1,2}=\dfrac{-b\pm\sqrt\Delta}{2a}$; $\Delta=0$ nghiệm kép $-\dfrac{b}{2a}$; $\Delta<0$ vô nghiệm.
- $b=2b'$: $\Delta'=b'^2-ac$, $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.
- $a$, $c$ trái dấu thì luôn có hai nghiệm phân biệt.
- Bài toán thực tế: đối chiếu nghiệm với điều kiện của ẩn.
Trở lại mảnh vườn đầu bài, ta lập phương trình, tính $\Delta$ rồi chọn nghiệm phù hợp với chiều rộng của mảnh vườn. Bạn có để ý rằng ngay khi biết dấu của $\Delta$, ta đã biết phương trình có bao nhiêu nghiệm thực chưa?

Trước khi dùng công thức nghiệm, bạn thử xem có thể đặt nhân tử chung để giải nhanh hơn không. Dù chọn cách nào, hãy thay từng nghiệm vào phương trình ban đầu để kiểm tra.

## Luyện tập

**Gợi ý cho bài đầu.** Bạn hãy nhìn các số hạng của phương trình đầu tiên. Số hạng bậc nào đang thiếu?

:::exercise
Giải các phương trình sau:

a) $5x^2-20=0$.

b) $-2x^2+6x=0$.

::hint
**Kiến thức:** $b=0$ thì đưa về $x^2=k$; $c=0$ thì đặt nhân tử chung.

**Gợi ý các bước:**
1. a) Chuyển vế, chia cho $5$.
2. b) Viết $-2x(x-3)=0$.

::solution
a) Ta có $5x^2-20=0$, suy ra $5x^2=20$, hay $x^2=4$.

Do đó $x=2$ hoặc $x=-2$.

Vậy phương trình có hai nghiệm $x=2$ và $x=-2$.

b) Đặt nhân tử chung, ta có
$$-2x^2+6x=0\iff -2x(x-3)=0.$$

Suy ra $-2x=0$ hoặc $x-3=0$, tức là $x=0$ hoặc $x=3$.

Vậy phương trình có hai nghiệm $x=0$ và $x=3$.

**Đáp số.** a) $x=2$, $x=-2$; b) $x=0$, $x=3$.
:::

:::exercise
Giải các phương trình sau bằng công thức nghiệm:

a) $x^2-7x+10=0$.

b) $2x^2+x-1=0$.

c) $9x^2-6x+1=0$.

::hint
**Kiến thức:** $\Delta=b^2-4ac$ và công thức nghiệm.

**Gợi ý các bước:**
1. Xác định $a$, $b$, $c$ và tính $\Delta$.
2. Xét dấu $\Delta$ rồi áp dụng công thức.

::solution
a) Phương trình $x^2-7x+10=0$ có $a=1$, $b=-7$, $c=10$. Ta có
$$\Delta=b^2-4ac=(-7)^2-4\cdot1\cdot10=49-40=9>0,\quad \sqrt\Delta=3.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{7+3}{2}=5;\qquad x_2=\frac{7-3}{2}=2.$$

b) Phương trình $2x^2+x-1=0$ có $a=2$, $b=1$, $c=-1$. Ta có
$$\Delta=1^2-4\cdot2\cdot(-1)=1+8=9>0,\quad \sqrt\Delta=3.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{-1+3}{2\cdot2}=\frac12;\qquad x_2=\frac{-1-3}{2\cdot2}=-1.$$

c) Phương trình $9x^2-6x+1=0$ có $a=9$, $b=-6$, $c=1$. Ta có
$$\Delta=(-6)^2-4\cdot9\cdot1=36-36=0.$$

Phương trình có nghiệm kép
$$x_1=x_2=-\frac{b}{2a}=\frac{6}{18}=\frac13.$$

Vậy a) $x=5$, $x=2$; b) $x=\dfrac12$, $x=-1$; c) nghiệm kép $x=\dfrac13$.

**Đáp số.** a) $5$; $2$. b) $\dfrac12$; $-1$. c) Nghiệm kép $\dfrac13$.
:::

:::exercise
Giải các phương trình sau bằng công thức nghiệm thu gọn:

a) $x^2-4x-1=0$.

b) $5x^2+2x+1=0$.

::hint
**Kiến thức:** $b=2b'$, $\Delta'=b'^2-ac$.

**Gợi ý các bước:**
1. Tìm $b'$, tính $\Delta'$.
2. Áp dụng $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.

::solution
a) Phương trình $x^2-4x-1=0$ có $a=1$, $b'=-2$, $c=-1$. Ta có
$$\Delta'=b'^2-ac=(-2)^2-1\cdot(-1)=4+1=5>0.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{-b'+\sqrt{\Delta'}}{a}=2+\sqrt5;\qquad x_2=\frac{-b'-\sqrt{\Delta'}}{a}=2-\sqrt5.$$

b) Phương trình $5x^2+2x+1=0$ có $a=5$, $b'=1$, $c=1$. Ta có
$$\Delta'=1^2-5\cdot1=-4<0.$$

Do đó phương trình vô nghiệm.

Vậy a) $x=2+\sqrt5$, $x=2-\sqrt5$; b) phương trình vô nghiệm.

**Đáp số.** a) $x=2\pm\sqrt5$; b) vô nghiệm.
:::

:::exercise
Giải các phương trình sau:

a) $(x+1)(x-3)=2x-7$.

b) $x(x+2)=3(x+4)$.

::hint
**Kiến thức:** khai triển, chuyển vế để đưa về dạng $ax^2+bx+c=0$.

**Gợi ý các bước:**
1. Khai triển hai vế, chuyển tất cả sang vế trái.
2. Giải phương trình bậc hai nhận được.

::solution
a) Khai triển vế trái, ta có $(x+1)(x-3)=x^2-2x-3$. Phương trình trở thành
$$x^2-2x-3=2x-7\iff x^2-4x+4=0.$$

Phương trình này có $a=1$, $b'=-2$, $c=4$, nên $\Delta'=(-2)^2-1\cdot4=0$.

Do đó phương trình có nghiệm kép $x_1=x_2=-\dfrac{b'}{a}=2$.

Vậy phương trình có nghiệm $x=2$.

b) Khai triển hai vế, ta có
$$x^2+2x=3x+12\iff x^2-x-12=0.$$

Phương trình này có $a=1$, $b=-1$, $c=-12$, nên
$$\Delta=(-1)^2-4\cdot1\cdot(-12)=1+48=49>0,\quad \sqrt\Delta=7.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{1+7}{2}=4;\qquad x_2=\frac{1-7}{2}=-3.$$

Vậy phương trình có hai nghiệm $x=4$ và $x=-3$.

**Đáp số.** a) $x=2$; b) $x=4$, $x=-3$.
:::

:::exercise
Giả sử một quả bóng được đá thẳng lên từ mặt đất, độ cao của nó sau $t$ giây là $h=-5t^2+20t$ (mét). Hỏi sau bao nhiêu giây quả bóng ở độ cao $15$ m?

::hint
**Kiến thức:** giải phương trình $-5t^2+20t=15$ với $t\geq0$.

**Gợi ý các bước:**
1. Chuyển vế và chia hai vế cho $-5$.
2. Giải phương trình nhận được, rồi giải thích ý nghĩa của hai nghiệm.

::solution
Ta có $-5t^2+20t=15\Leftrightarrow t^2-4t+3=0$. Ta có $\Delta'=4-3=1$, nên $t_1=2+1=3$, $t_2=2-1=1$.

Vậy quả bóng ở độ cao $15$ m hai lần: sau $1$ giây (khi đang lên) và sau $3$ giây (khi đang rơi xuống).

**Đáp số.** Sau $1$ giây và sau $3$ giây.
:::

:::exercise
Giả sử bác Lan gửi tiết kiệm $100$ triệu đồng với lãi suất $r$ mỗi năm, lãi của năm đầu được cộng vào gốc để tính lãi năm sau (lãi kép). Sau $2$ năm, bác nhận được $112{,}36$ triệu đồng. Tính lãi suất $r$.

::hint
**Kiến thức:** sau mỗi năm, số tiền được nhân với $1+r$.

**Gợi ý các bước:**
1. Lập phương trình $100(1+r)^2=112{,}36$.
2. Giải dạng $X^2=k$ với $X=1+r>0$.

::solution
Sau $2$ năm, số tiền là $100(1+r)^2$ (triệu đồng). Ta có

$$100(1+r)^2=112{,}36\Leftrightarrow(1+r)^2=1{,}1236\Leftrightarrow 1+r=1{,}06\ \text{(vì }1+r>0).$$

Suy ra $r=0{,}06$.

Vậy lãi suất là $6\%$ một năm.

**Đáp số.** $r=6\%$ một năm.
:::

:::exercise
Giải phương trình $\dfrac{x}{x-2}-\dfrac1x=\dfrac{2}{x(x-2)}$. (Ôn lại [phương trình chứa ẩn ở mẫu](lesson:equations-reducible-to-linear).)

::hint
**Kiến thức:** tìm điều kiện xác định, quy đồng và khử mẫu, đối chiếu điều kiện.

**Gợi ý các bước:**
1. Điều kiện xác định: $x\neq0$, $x\neq2$.
2. Nhân hai vế với $x(x-2)$.
3. Giải phương trình bậc hai nhận được rồi loại nghiệm không thoả mãn.

::solution
Điều kiện xác định: $x\neq0$, $x\neq2$. Quy đồng và khử mẫu, ta được

$$x^2-(x-2)=2\Leftrightarrow x^2-x=0\Leftrightarrow x(x-1)=0\Leftrightarrow x=0\ \text{ hoặc }\ x=1.$$

Giá trị $x=0$ không thoả mãn điều kiện xác định, $x=1$ thoả mãn.

Vậy phương trình có nghiệm $x=1$.

**Đáp số.** $x=1$.
:::

:::exercise
**(2,0 điểm)**

a) Giải phương trình $2x^2-3x-5=0$.

b) Tìm toạ độ giao điểm của parabol $(P): y=x^2$ và đường thẳng $(d): y=x+2$.

c) Giải phương trình $x^2-2\sqrt2x-6=0$.

::hint
**Kiến thức:** công thức nghiệm; giao điểm của $(P)$ và $(d)$ có hoành độ là nghiệm của $x^2=x+2$.

**Gợi ý các bước:**
1. a) Tính $\Delta$.
2. b) Giải $x^2-x-2=0$, rồi tính $y=x^2$.
3. c) Dùng $b'=-\sqrt2$.

::solution
a) Phương trình $2x^2-3x-5=0$ có $a=2$, $b=-3$, $c=-5$. Ta có
$$\Delta=(-3)^2-4\cdot2\cdot(-5)=9+40=49>0,\quad \sqrt\Delta=7.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\frac{3+7}{4}=\frac52;\qquad x_2=\frac{3-7}{4}=-1.$$

Vậy phương trình có hai nghiệm $x=\dfrac52$ và $x=-1$.

b) Hoành độ giao điểm của $(P)$ và $(d)$ là nghiệm của phương trình
$$x^2=x+2\iff x^2-x-2=0.$$

Ta có $\Delta=(-1)^2-4\cdot1\cdot(-2)=9$, $\sqrt\Delta=3$, nên $x_1=\dfrac{1+3}{2}=2$ và $x_2=\dfrac{1-3}{2}=-1$.

Với $x=2$ thì $y=2^2=4$; với $x=-1$ thì $y=(-1)^2=1$.

Vậy $(P)$ và $(d)$ cắt nhau tại hai điểm $(2; 4)$ và $(-1; 1)$.

c) Phương trình $x^2-2\sqrt2x-6=0$ có $a=1$, $b'=-\sqrt2$, $c=-6$. Ta có
$$\Delta'=\left(-\sqrt2\right)^2-1\cdot(-6)=2+6=8>0,\quad \sqrt{\Delta'}=2\sqrt2.$$

Phương trình có hai nghiệm phân biệt
$$x_1=\sqrt2+2\sqrt2=3\sqrt2;\qquad x_2=\sqrt2-2\sqrt2=-\sqrt2.$$

Vậy phương trình có hai nghiệm $x=3\sqrt2$ và $x=-\sqrt2$.

**Đáp số.** a) $\dfrac52$; $-1$. b) $(2; 4)$, $(-1; 1)$. c) $3\sqrt2$; $-\sqrt2$.
:::

:::exercise Thử thách
Từ một tấm tôn hình chữ nhật dài $30$ cm, rộng $20$ cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau rồi gập lên để được một chiếc hộp không nắp. Để đáy hộp có diện tích $336$ cm² thì cạnh hình vuông cắt đi phải bằng bao nhiêu? Khi đó hộp chứa được bao nhiêu xăng-ti-mét khối?

::hint
**Kiến thức:** đáy hộp là hình chữ nhật $(30-2x)\times(20-2x)$, chiều cao hộp bằng $x$.

**Gợi ý các bước:**
1. Gọi cạnh hình vuông là $x$ (cm), $0<x<10$.
2. Lập và giải phương trình $(30-2x)(20-2x)=336$.
3. Đối chiếu điều kiện, rồi tính thể tích.

::solution
Gọi cạnh hình vuông là $x$ (cm), $0<x<10$. Theo đề bài ta có phương trình

$$(30-2x)(20-2x)=336\Leftrightarrow4x^2-100x+264=0\Leftrightarrow x^2-25x+66=0.$$

Ta có $\Delta=625-264=361$, $\sqrt\Delta=19$, nên $x_1=\dfrac{25+19}{2}=22$ (loại vì $22>10$), $x_2=\dfrac{25-19}{2}=3$ (thoả mãn điều kiện). Khi đó thể tích hộp là $336\cdot3=1008$ (cm³).

Vậy cạnh hình vuông là $3$ cm và hộp chứa được $1008$ cm³.

**Đáp số.** $3$ cm; $1008$ cm³.
:::

## Kiểm tra mini

:::warmup
? Hệ số của $x$ trong $x^2-5x+6$ bằng bao nhiêu?
= $-5$
? Điền dấu hoặc số thích hợp. $(-5)^2-4\cdot6=?$
= $1$
? Điền dấu hoặc số thích hợp. $(x-2)(x-3)=0\Rightarrow x\in ?$
= $\{2,3\}$
:::

:::quiz
::mc NB
Phương trình nào sau đây là phương trình bậc hai một ẩn?
A. $2x+3=0$.
B. $x^3-x=0$.
C. $-x^2+5=0$.
D. $0x^2+3x-1=0$.
::key C
$a=-1\neq0$, $b=0$, $c=5$. A và D (có $a=0$) là phương trình bậc nhất, B là phương trình bậc ba.

::mc NB
Biệt thức $\Delta$ của phương trình $2x^2-3x-2=0$ là
A. $25$.
B. $-7$.
C. $17$.
D. $7$.
::key A
$\Delta=9-4\cdot2\cdot(-2)=9+16=25$. B sai dấu của $c$, C dùng $2ac$ thay cho $4ac$, D viết $b^2=-9$.

::mc TH
Phương trình $x^2-6x+9=0$
A. có hai nghiệm phân biệt $3$ và $-3$.
B. có nghiệm kép $x=3$.
C. có nghiệm kép $x=-3$.
D. vô nghiệm.
::key B
$\Delta'=9-9=0$, nghiệm kép $x=-\dfrac{b'}{a}=3$. A nhầm với phương trình $x^2=9$, C sai dấu của $b'$, D tính nhầm $\Delta'=-9-9<0$.

::mc NB
Phương trình $3x^2-4x-1=0$ có biệt thức thu gọn $\Delta'$ bằng
A. $7$.
B. $1$.
C. $28$.
D. $19$.
::key A
$b'=-2$, $\Delta'=4-3\cdot(-1)=7$. B sai dấu của $c$, C là $\Delta$, D dùng $b^2$ thay cho $b'^2$.

::tf NB TH VD TH
Cho phương trình $x^2-2x-8=0$. Xét tính đúng sai của các mệnh đề sau:
a) Các hệ số là $a=1$, $b=-2$, $c=-8$.
b) $\Delta'=9$.
c) Phương trình có hai nghiệm $x=-4$ và $x=2$.
d) Phương trình có nghiệm kép.
::key Đ Đ S S
a) Đúng. b) Đúng: $\Delta'=1+8=9$. c) Sai: $x=1\pm3$, tức $x=4$, $x=-2$. d) Sai: $\Delta'>0$.

::sa VD
Tìm nghiệm dương của phương trình $x^2+x-12=0$.
::key 3
$\Delta=1+48=49$, $x=\dfrac{-1\pm7}{2}$, tức $x=3$ hoặc $x=-4$.

::sa VD
Tìm nghiệm nhỏ hơn của phương trình $2x^2-5x-3=0$ (viết dưới dạng số thập phân).
::key -0,5
$\Delta=25+24=49$, $x=\dfrac{5\pm7}{4}$, tức $x=3$ hoặc $x=-0{,}5$.

::sa VD
Cuối năm học, mỗi bạn trong nhóm viết tặng mỗi bạn còn lại một tấm thiệp. Cả nhóm đã viết $90$ tấm thiệp. Nhóm có bao nhiêu bạn?
::key 10
Gọi số bạn là $n$ ($n\in\mathbb{N}$, $n\ge2$). Mỗi bạn viết $n-1$ tấm nên $n(n-1)=90$, hay $n^2-n-90=0$. Ta có $\Delta=361$, suy ra $n=10$ hoặc $n=-9$ (loại).
:::
