---
title: SAT Math: luyện Advanced Math, phần 1
description: "35 câu SAT Math mảng Advanced Math: biểu thức tương đương, bậc hai và phương trình phi tuyến, có lời giải."
minutes: 55
type: pack
textlang: en
---

Advanced Math là nơi phân loại điểm cao của SAT Math. Trước khi khai triển dài dòng, bạn thử nhìn xem có cách đặt nhân tử hay đối xứng nào không.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Questions

:::quiz test
::mc TH
Which expression is equivalent to $(3x^2 - 5x + 2) - (x^2 + 4x - 7)$?
A. $2x^2 - x - 5$
B. $2x^2 - 9x + 9$
C. $2x^2 - 9x - 5$
D. $4x^2 - x - 5$
::key B
Distribute the minus sign to every term of the second polynomial: $3x^2 - 5x + 2 - x^2 - 4x + 7$. Combine like terms: $2x^2 - 9x + 9$. Choice A comes from subtracting only the $x^2$ term.

::mc TH
The function $f$ is defined by $f(x) = x^2 - 6x + 11$. What is the value of $f(-2)$?
A. $19$
B. $27$
C. $3$
D. $-5$
::key B
$f(-2) = (-2)^2 - 6(-2) + 11 = 4 + 12 + 11 = 27$. Choice A treats $(-2)^2$ as $-4$; choice C treats $-6(-2)$ as $-12$.

::mc TH
What are the solutions to the equation $x^2 - 2x - 24 = 0$?
A. $-6$ and $4$
B. $-8$ and $3$
C. $-4$ and $6$
D. $-3$ and $8$
::key C
Find two numbers with product $-24$ and sum $-2$: $-6$ and $4$. So $x^2 - 2x - 24 = (x - 6)(x + 4) = 0$, giving $x = 6$ or $x = -4$. Choice A lists the numbers in the factors instead of the solutions.

::sa TH
A biologist starts a culture with 800 yeast cells. The number of cells doubles every 3 hours. If this pattern continues, how many yeast cells will be in the culture 12 hours after the start?
::key 12800
In 12 hours there are $12 \div 3 = 4$ doubling periods, so the count is $800 \cdot 2^4 = 800 \cdot 16 = 12{,}800$.

::mc TH
Which expression is equivalent to $(x + 5)^2$?
A. $x^2 + 25$
B. $x^2 + 10x + 25$
C. $x^2 + 5x + 25$
D. $2x + 10$
::key B
$(x + 5)^2 = (x + 5)(x + 5) = x^2 + 5x + 5x + 25 = x^2 + 10x + 25$. Choice A forgets the middle term $2 \cdot 5x$.

::mc TH
The function $V(t) = 4500(0.88)^t$ gives the estimated value, in dollars, of an electric scooter $t$ years after it was bought. Which statement best describes the meaning of $0.88$ in this context?
A. The value increases by 12% each year.
B. The value decreases by 88% each year.
C. The value decreases by 0.88 dollars each year.
D. The value decreases by 12% each year.
::key D
Each year the value is multiplied by $0.88 = 1 - 0.12$, so the scooter keeps 88% of its value and loses 12% of it each year. Choice B confuses the part kept with the part lost.

::mc TH
What value of $x$ satisfies the equation $\sqrt{x + 7} = 5$?
A. $-2$
B. $18$
C. $25$
D. $32$
::key B
Square both sides: $x + 7 = 25$, so $x = 18$. Check: $\sqrt{25} = 5$. Choice D adds 7 instead of subtracting it.

::mc TH
For $x \neq 0$, which expression is equivalent to $\dfrac{x^{7}}{x^{2}} \cdot x^{3}$?
A. $x^{2}$
B. $x^{8}$
C. $x^{12}$
D. $x^{\frac{21}{2}}$
::key B
Dividing powers subtracts exponents and multiplying adds them: $x^{7-2} \cdot x^{3} = x^{5+3} = x^{8}$. Choice C adds all three exponents.

::sa TH
The functions $g$ and $h$ are defined by $g(x) = 3x - 4$ and $h(x) = x^2 + 1$. What is the value of $h(g(2))$?
::key 5
Work from the inside out: $g(2) = 3(2) - 4 = 2$. Then $h(2) = 2^2 + 1 = 5$.

::mc VD
The graph of $y = 2(x - 3)^2 - 8$ in the xy-plane crosses the x-axis at two points. What are the x-coordinates of these points?
A. $-5$ and $-1$
B. $-1$ and $7$
C. $3 - 2\sqrt{2}$ and $3 + 2\sqrt{2}$
D. $1$ and $5$
::key D
Set $y = 0$: $2(x - 3)^2 = 8$, so $(x - 3)^2 = 4$ and $x - 3 = \pm 2$. Thus $x = 1$ or $x = 5$. Choice C forgets to divide by 2 before taking the square root; choice A uses the wrong sign for the shift.

::mc VD
Which of the following is equivalent to $6x^2 + x - 15$?
A. $(2x + 3)(3x - 5)$
B. $(6x - 5)(x + 3)$
C. $(2x - 3)(3x + 5)$
D. $(3x - 3)(2x + 5)$
::key C
Expand each choice and compare the middle term. $(2x - 3)(3x + 5) = 6x^2 + 10x - 9x - 15 = 6x^2 + x - 15$. Choice A gives $6x^2 - x - 15$ (signs swapped); choice B gives $6x^2 + 13x - 15$.

::mc VD
How many distinct real solutions does the equation $3x^2 - 4x + 7 = 2x + 5$ have?
A. Zero
B. Exactly one
C. Exactly two
D. Infinitely many
::key C
First put the equation in standard form: $3x^2 - 6x + 2 = 0$. The discriminant is $(-6)^2 - 4(3)(2) = 36 - 24 = 12 > 0$, so there are two real solutions. Choice A comes from testing the discriminant of the left side alone, $(-4)^2 - 4(3)(7) < 0$, before moving all terms to one side.

::sa VD
$$y = x^2 - 4x + 1$$
$$y = 2x - 8$$

The system of equations above has exactly one solution $(x, y)$. What is the value of $y$?
::key -2
Set the right sides equal: $x^2 - 4x + 1 = 2x - 8$, so $x^2 - 6x + 9 = 0$, which is $(x - 3)^2 = 0$. Then $x = 3$ and $y = 2(3) - 8 = -2$.

::mc VD
The function $f$ is defined by $f(x) = (x + 2)(x - 6)$. What is the minimum value of $f(x)$?
A. $-12$
B. $-16$
C. $2$
D. $16$
::key B
The zeros are $-2$ and $6$, so the vertex lies halfway between them at $x = 2$. The minimum value is $f(2) = (4)(-4) = -16$. Choice A is the y-intercept $f(0)$; choice C is the x-coordinate of the vertex, not the value.

::mc VD
For $x \neq -3$ and $x \neq 2$, which expression is equivalent to $\dfrac{x^2 - 9}{x^2 + x - 6}$?
A. $\frac{x + 3}{x - 2}$
B. $\frac{x - 3}{x - 2}$
C. $\frac{x - 3}{x + 2}$
D. $\frac{3}{2}$
::key B
Factor: $\dfrac{(x - 3)(x + 3)}{(x + 3)(x - 2)}$. Cancel the common factor $x + 3$ to get $\dfrac{x - 3}{x - 2}$. Choice D wrongly cancels the $x^2$ terms and keeps only the constants.

::mc VD
The table shows the balance $P(t)$, in dollars, of a savings account $t$ years after it was opened. No deposits or withdrawals were made.

| $t$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(t)$ | 2000 | 2100 | 2205 | 2315.25 |

Which equation could define $P$?
A. $P(t) = 2000(1.05)^t$
B. $P(t) = 2000 + 100t$
C. $P(t) = 2000(1.5)^t$
D. $P(t) = 2000(0.05)^t$
::key A
The ratios of consecutive values are constant: $2100/2000 = 2205/2100 = 1.05$, so the balance grows by 5% a year from 2000. Choice B fits only the first two rows (it would give 2200 at $t = 2$).

::sa VD
In the equation $(2x + k)(x - 3) = 2x^2 + 5x - 33$, $k$ is a constant. If the equation is true for all values of $x$, what is the value of $k$?
::key 11
Expand the left side: $2x^2 - 6x + kx - 3k = 2x^2 + (k - 6)x - 3k$. Matching the $x$-terms gives $k - 6 = 5$, so $k = 11$; the constant terms agree, since $-3(11) = -33$.

::mc VD
What are all the solutions to the equation $|2x - 5| = 9$?
A. $-2$ and $7$
B. $7$ only
C. $-7$ and $2$
D. $2$ and $7$
::key A
Either $2x - 5 = 9$, giving $x = 7$, or $2x - 5 = -9$, giving $x = -2$. Both check. Choice B misses the negative case.

::mc VD
A jet of water from a garden fountain follows the model $h(t) = -4.9t^2 + 14.7t + 1.2$, where $h(t)$ is the height of the water, in meters, $t$ seconds after it leaves the nozzle. According to the model, what is the maximum height, in meters, of the water?
A. $1.2$
B. $1.5$
C. $11.025$
D. $12.225$
::key D
The vertex is at $t = -\frac{14.7}{2(-4.9)} = 1.5$. Then $h(1.5) = -4.9(2.25) + 14.7(1.5) + 1.2 = -11.025 + 22.05 + 1.2 = 12.225$. Choice B is the time of the maximum, not the height; choice A is the starting height.

::mc TH
For $x > 0$, which expression is equivalent to $\sqrt{50x^2}$?
A. $5x\sqrt{2}$
B. $5\sqrt{2x}$
C. $10x\sqrt{5}$
D. $25x\sqrt{2}$
::key A
$\sqrt{50x^2} = \sqrt{25 \cdot 2 \cdot x^2} = 5x\sqrt{2}$, since $x > 0$. Choice D does not take the square root of 25.

::sa TH
If $\dfrac{12}{x} = \dfrac{x}{3}$ and $x > 0$, what is the value of $x$?
::key 6
Cross-multiply: $x^2 = 36$, so $x = 6$ or $x = -6$. Since $x > 0$, $x = 6$.

::mc TH
The function $f$ is defined by $f(x) = x^2 + 4$, and the function $g$ is defined by $g(x) = f(x - 3)$. Which of the following describes the graph of $y = g(x)$ in the xy-plane?
A. The graph of $y = f(x)$ shifted 3 units up
B. The graph of $y = f(x)$ shifted 3 units down
C. The graph of $y = f(x)$ shifted 3 units to the right
D. The graph of $y = f(x)$ shifted 3 units to the left
::key C
Replacing $x$ with $x - 3$ moves every point 3 units to the right: the vertex moves from $(0, 4)$ to $(3, 4)$. Choice D is the common sign error.

::mc TH
What is the value of $8^{\frac{2}{3}}$?
A. $4$
B. $\frac{16}{3}$
C. $12$
D. $64$
::key A
$8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$. Choice B multiplies the base by the exponent.

::mc TH
What is the positive solution to the equation $5x^2 = 80$?
A. $16$
B. $8$
C. $40$
D. $4$
::key D
Divide by 5: $x^2 = 16$. The positive solution is $x = 4$. Choice A stops before taking the square root.

::mc TH
The polynomial function $p$ is defined by $p(x) = (x - 4)(x + 1)(2x - 3)$. Which of the following is NOT a zero of $p$?
A. $4$
B. $-1$
C. $-4$
D. $\frac{3}{2}$
::key C
Set each factor equal to 0: $x = 4$, $x = -1$, and $2x - 3 = 0$ gives $x = \frac{3}{2}$. The value $-4$ is not a zero, since $p(-4) = (-8)(-3)(-11) \neq 0$.

::sa TH
The function $f$ is defined by $f(x) = a(3)^x$, where $a$ is a constant. If $f(0) = 5$, what is the value of $f(2)$?
::key 45
$f(0) = a \cdot 3^0 = a$, so $a = 5$. Then $f(2) = 5 \cdot 3^2 = 45$.

::mc VD
For $x \neq 1$ and $x \neq -2$, which expression is equivalent to $\dfrac{2}{x - 1} + \dfrac{3}{x + 2}$?
A. $\frac{5}{2x + 1}$
B. $\frac{5x + 7}{x^2 + x - 2}$
C. $\frac{5x + 1}{x^2 + x - 2}$
D. $\frac{5x + 1}{x^2 - 2}$
::key C
Use the common denominator $(x - 1)(x + 2) = x^2 + x - 2$. The numerator is $2(x + 2) + 3(x - 1) = 2x + 4 + 3x - 3 = 5x + 1$. Choice B uses $+3$ instead of $-3$; choice A adds numerators and denominators separately.

::mc VD
What is the solution set of the equation $\sqrt{2x + 3} = x$?
A. $3$ only
B. $-1$ only
C. $-1$ and $3$
D. No real solution
::key A
Square both sides: $2x + 3 = x^2$, so $x^2 - 2x - 3 = (x - 3)(x + 1) = 0$ and $x = 3$ or $x = -1$. Check in the original equation: $\sqrt{9} = 3$ works, but $\sqrt{1} = 1 \neq -1$, so $-1$ is extraneous. Choice C skips the check.

::mc VD
The function $A(t) = 1500(1.02)^{4t}$ gives the value, in dollars, of an investment $t$ years after it was made, with interest added every 3 months. By approximately what percent does the value of the investment increase each year?
A. $2\%$
B. $8\%$
C. $8.24\%$
D. $26.82\%$
::key C
$(1.02)^{4t} = \left((1.02)^4\right)^t \approx (1.0824)^t$, so the yearly growth factor is about $1.0824$, an increase of about $8.24\%$. Choice B adds $4 \times 2\%$ instead of compounding; choice D compounds 12 times.

::sa VD
In the equation $x^2 + bx + 16 = 0$, $b$ is a positive constant. If the equation has exactly one real solution, what is the value of $b$?
::key 8
Exactly one real solution means the discriminant is 0: $b^2 - 4(1)(16) = 0$, so $b^2 = 64$ and, since $b > 0$, $b = 8$. (Then $x^2 + 8x + 16 = (x + 4)^2$.)

::mc VD
For positive values of $x$ and $y$, which expression is equivalent to $\dfrac{(x^{3}y^{-2})^{2}}{x^{4}y}$?
A. $\frac{x^{2}}{y^{5}}$
B. $\frac{x^{2}}{y^{3}}$
C. $x^{2}y^{5}$
D. $\frac{x^{5}}{y^{4}}$
::key A
The numerator is $x^{6}y^{-4}$. Dividing by $x^{4}y^{1}$ gives $x^{6-4}y^{-4-1} = x^{2}y^{-5} = \frac{x^{2}}{y^{5}}$. Choice B adds the $y$ exponents instead of subtracting.

::mc VD
In the xy-plane, the graph of the quadratic function $f$ has its vertex at $(-2, 5)$ and passes through the point $(0, -3)$. Which equation defines $f$?
A. $f(x) = 2(x + 2)^2 + 5$
B. $f(x) = -2(x - 2)^2 + 5$
C. $f(x) = -\frac{1}{2}(x + 2)^2 + 5$
D. $f(x) = -2(x + 2)^2 + 5$
::key D
Vertex form with vertex $(-2, 5)$ is $f(x) = a(x + 2)^2 + 5$. Substituting $(0, -3)$: $-3 = 4a + 5$, so $a = -2$. Choice B passes through $(0, -3)$ but has its vertex at $(2, 5)$.

::mc VD
What are all the solutions to the equation $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$?
A. $3$ only
B. $-3$ and $3$
C. $-3$ only
D. No real solution
::key C
Multiply both sides by $x - 3$: $x^2 = 9$, so $x = \pm 3$. But $x = 3$ makes the denominators 0, so it is extraneous. The only solution is $x = -3$. Choice B forgets the restriction $x \neq 3$.

::sa VD
The function $f$ is defined by $f(x) = a \cdot b^x$, where $a$ and $b$ are positive constants. If $f(1) = 12$ and $f(3) = 108$, what is the value of $f(-1)$?
::key 4/3 | 1.333
Divide: $\frac{f(3)}{f(1)} = b^2 = 9$, so $b = 3$. Then $a \cdot 3 = 12$ gives $a = 4$. So $f(-1) = 4 \cdot 3^{-1} = \frac{4}{3}$.

::mc VD
What is the remainder when $2x^3 - 5x^2 + 4x - 7$ is divided by $x - 2$?
A. $-51$
B. $-3$
C. $-7$
D. $1$
::key B
By the remainder theorem, the remainder is $p(2) = 2(8) - 5(4) + 4(2) - 7 = 16 - 20 + 8 - 7 = -3$. Choice A evaluates $p(-2)$ instead; choice C is just the constant term.
:::

## Which lesson each question comes from

| Questions | Skill | Lesson |
|---|---|---|
| 1, 5, 8, 11, 15, 17, 20, 23, 27, 31 | Equivalent expressions | [Biểu thức tương đương và lũy thừa](lesson:sat-equivalent-expressions) |
| 2, 9, 10, 14, 19, 22, 25, 32, 35 | Nonlinear functions | [Hàm bậc hai và phương trình phi tuyến](lesson:sat-quadratics-nonlinear) |
| 3, 7, 12, 13, 18, 21, 24, 28, 30, 33 | Nonlinear equations in one variable and systems of equations in two variables | [Hàm bậc hai và phương trình phi tuyến](lesson:sat-quadratics-nonlinear) |
| 4, 6, 16, 26, 29, 34 | Nonlinear functions | [Hàm mũ: tăng trưởng và suy giảm](lesson:sat-exponential-functions) |

</div>
