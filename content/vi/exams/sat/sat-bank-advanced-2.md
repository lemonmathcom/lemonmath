---
title: SAT Math: luyện Advanced Math, phần 2
description: "35 câu SAT Math mảng Advanced Math tiếp theo: hàm phi tuyến, hàm mũ và hệ phi tuyến, có lời giải từng câu."
minutes: 55
type: pack
textlang: en
---

Phần 2 có nhiều câu về hàm phi tuyến và hàm mũ. Với câu có tham số, bạn thử vẽ bằng Desmos rồi kiểm lại bằng tính tay.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Questions

:::quiz test
::mc VD
$$y = x^2 + 2$$
$$y = 3x + 6$$

Which ordered pair $(x, y)$ is a solution to the system of equations above?
A. $(1, 9)$
B. $(-1, 3)$
C. $(4, 14)$
D. $(-4, 18)$
::key B
Set $x^2 + 2 = 3x + 6$: $x^2 - 3x - 4 = (x - 4)(x + 1) = 0$, so $x = 4$ or $x = -1$. The solutions are $(4, 18)$ and $(-1, 3)$. Choice A lies only on the line; choice D lies only on the parabola.

::mc VD
The graph of $y = g(x)$ is the result of reflecting the graph of $y = x^2$ across the x-axis and then shifting it up 4 units. Which equation defines $g$?
A. $g(x) = -x^2 - 4$
B. $g(x) = (-x)^2 + 4$
C. $g(x) = -x^2 + 4$
D. $g(x) = -(x + 4)^2$
::key C
Reflecting across the x-axis multiplies the output by $-1$: $-x^2$. Shifting up 4 adds 4 to the output: $-x^2 + 4$. Choice B reflects across the y-axis, which leaves $x^2$ unchanged; choice D shifts left.

::sa VD
The equation $\dfrac{x^2 + 7x + c}{x + 3} = x + 4$ is true for all $x \neq -3$, where $c$ is a constant. What is the value of $c$?
::key 12
The numerator must equal $(x + 3)(x + 4) = x^2 + 7x + 12$, so $c = 12$.

::mc TH
A city has 500 older buses that it is retiring from service. Each year, the number of these buses still in service decreases by 30%. Which function gives the number of these buses, $N(t)$, still in service $t$ years from now?
A. $N(t) = 500(0.3)^t$
B. $N(t) = 500(1.3)^t$
C. $N(t) = 500 - 30t$
D. $N(t) = 500(0.7)^t$
::key D
A 30% decrease leaves $100\% - 30\% = 70\%$ each year, so the growth factor is $0.7$: $N(t) = 500(0.7)^t$. Choice A keeps only 30% each year.

::mc TH
What is the smaller of the two solutions to the equation $(x - 4)^2 = 49$?
A. $-3$
B. $-11$
C. $3$
D. $11$
::key A
Take square roots: $x - 4 = 7$ or $x - 4 = -7$, so $x = 11$ or $x = -3$. The smaller solution is $-3$. Choice B subtracts 4 instead of adding it.

::mc TH
Which expression is equivalent to $3x(2x - 7) - 4(2x - 7)$?
A. $(3x - 4)(2x - 7)$
B. $(3x + 4)(2x - 7)$
C. $(3x - 4)(2x + 7)$
D. $-x(2x - 7)$
::key A
Both terms share the factor $(2x - 7)$. Factoring it out leaves $3x - 4$: $(3x - 4)(2x - 7)$. Choice D combines $3x$ and $-4$ as if they were like terms.

::sa TH
The function $f$ is defined by $f(x) = x^2 - 10x + 21$. What is the x-coordinate of the vertex of the graph of $y = f(x)$ in the xy-plane?
::key 5
The vertex is at $x = -\frac{b}{2a} = -\frac{-10}{2(1)} = 5$. (Equivalently, the zeros 3 and 7 are symmetric about $x = 5$.)

::mc TH
What are all the solutions to the equation $x(x + 6) = 0$?
A. $0$ and $6$
B. $-6$ only
C. $-6$ and $0$
D. $6$ only
::key C
A product is 0 when a factor is 0: $x = 0$ or $x + 6 = 0$, so $x = 0$ or $x = -6$. Choice B forgets the factor $x$.

::mc TH
The table shows some values of the quadratic function $f$.

| $x$ | $-1$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| $f(x)$ | 5 | 0 | $-3$ | $-4$ | $-3$ |

Which equation defines $f$?
A. $f(x) = x^2 + 4x$
B. $f(x) = -x^2 + 4x$
C. $f(x) = x^2 - 4$
D. $f(x) = x^2 - 4x$
::key D
$f(0) = 0$ rules out choice C. Test $x = 1$: $1 - 4 = -3$ matches choice D, and $x = 2$ gives $4 - 8 = -4$, $x = -1$ gives $1 + 4 = 5$. Choices A and B give $5$ and $3$ at $x = 1$.

::mc TH
For $x \neq 0$, which expression is equivalent to $\dfrac{12x^5 - 8x^3}{4x^2}$?
A. $3x^3 - 2x$
B. $3x^{\frac{5}{2}} - 2x^{\frac{3}{2}}$
C. $8x^3 - 4x$
D. $3x^{7} - 2x^{5}$
::key A
Divide each term by $4x^2$: $\frac{12x^5}{4x^2} - \frac{8x^3}{4x^2} = 3x^3 - 2x$. Choice B divides the exponents; choice D adds them.

::sa TH
What value of $x$ satisfies the equation $\sqrt{3x} + 4 = 10$?
::key 12
Isolate the radical first: $\sqrt{3x} = 6$. Square: $3x = 36$, so $x = 12$. Check: $\sqrt{36} + 4 = 10$.

::mc TH
The function $f$ is defined by $f(x) = 4x - 1$. Which expression is equal to $f(x + 2)$?
A. $4x + 1$
B. $4x + 7$
C. $4x + 8$
D. $6x - 1$
::key B
Replace $x$ with $x + 2$: $f(x + 2) = 4(x + 2) - 1 = 4x + 8 - 1 = 4x + 7$. Choice A computes $f(x) + 2$ instead.

::mc VD
For positive values of $x$ and $y$, which expression is equivalent to $\dfrac{1}{\frac{1}{x} + \frac{1}{y}}$?
A. $x + y$
B. $\frac{x + y}{xy}$
C. $\frac{1}{x + y}$
D. $\frac{xy}{x + y}$
::key D
Combine the denominator: $\frac{1}{x} + \frac{1}{y} = \frac{y + x}{xy}$. Taking the reciprocal gives $\frac{xy}{x + y}$. Choice B forgets to take the reciprocal; choice A assumes $\frac{1}{1/x + 1/y}$ splits term by term.

::mc VD
The area covered by algae on a pond is modeled by $A(d) = 150 \cdot 2^{\frac{d}{5}}$, where $A(d)$ is the area, in square meters, $d$ days after the first measurement. According to the model, after how many days will the algae cover 1200 square meters?
A. $15$
B. $40$
C. $8$
D. $3$
::key A
$150 \cdot 2^{d/5} = 1200$ gives $2^{d/5} = 8 = 2^3$, so $\frac{d}{5} = 3$ and $d = 15$. Choice D is the number of doublings, not days; choice C is the growth multiple.

::sa VD
What is the solution to the equation $|x - 3| = 2x + 6$?
::key -1
Case 1: $x - 3 = 2x + 6$ gives $x = -9$, but then $2x + 6 = -12 < 0$, which an absolute value cannot equal, so reject it. Case 2: $-(x - 3) = 2x + 6$ gives $3 - x = 2x + 6$, so $x = -1$. Check: $|-4| = 4 = 2(-1) + 6$.

::mc VDC
The equation $(ax + 3)(bx - 5) = 15x^2 + cx - 15$ is true for all values of $x$, where $a$, $b$, and $c$ are constants and $a + b = 8$. Which of the following could be the value of $c$?
A. $-8$
B. $8$
C. $-16$
D. $16$
::key C
Expanding gives $abx^2 + (3b - 5a)x - 15$, so $ab = 15$ and $c = 3b - 5a$. With $a + b = 8$ and $ab = 15$, $\{a, b\} = \{3, 5\}$. If $a = 3, b = 5$, then $c = 15 - 15 = 0$; if $a = 5, b = 3$, then $c = 9 - 25 = -16$. Only $-16$ is listed. Choice D reverses the sign by computing $5a - 3b$; choice B is just $a + b$.

::mc VDC
The function $f$ is defined by $f(x) = -3x^2 + bx - 12$, where $b$ is a constant. The vertex of the graph of $y = f(x)$ in the xy-plane has an x-coordinate of 2. Which statement about the graph of $y = f(x)$ is true?
A. The graph has no x-intercepts.
B. The graph has two x-intercepts, one on each side of the y-axis.
C. The graph has two x-intercepts, both to the right of the y-axis.
D. The graph has exactly one x-intercept.
::key D
The vertex is at $x = -\frac{b}{2(-3)} = \frac{b}{6} = 2$, so $b = 12$. Then the vertex's y-value is $f(2) = -12 + 24 - 12 = 0$: the vertex lies on the x-axis, so the graph touches it exactly once. Equivalently, $-3x^2 + 12x - 12 = -3(x - 2)^2$. Choice A assumes a downward parabola with a negative constant term cannot reach the x-axis.

::sa VDC
In the xy-plane, the graphs of $y = x^2 - 6x + c$ and $y = 2x - 3$, where $c$ is a constant, intersect at exactly one point. What is the value of $c$?
::key 13
Set the expressions equal: $x^2 - 8x + (c + 3) = 0$. Exactly one intersection means the discriminant is 0: $64 - 4(c + 3) = 0$, so $c + 3 = 16$ and $c = 13$. Desmos shortcut: graph $y = x^2 - 6x + c$ with a slider for $c$ along with $y = 2x - 3$, and adjust until the line is tangent to the parabola (at $x = 4$).

::mc VD
For $x > 0$, which expression is equivalent to $\dfrac{\sqrt[3]{x^{2}} \cdot \sqrt{x^{3}}}{\sqrt[6]{x}}$?
A. $x^{\frac{13}{6}}$
B. $x^{\frac{4}{3}}$
C. $x^{\frac{13}{36}}$
D. $x^{2}$
::key D
Rewrite each radical as a rational exponent: $x^{\frac{2}{3}} \cdot x^{\frac{3}{2}} \div x^{\frac{1}{6}} = x^{\frac{4}{6} + \frac{9}{6} - \frac{1}{6}} = x^{\frac{12}{6}} = x^{2}$. Choice A ignores the denominator.

::mc VDC
What is the sum of all solutions to the equation $\dfrac{2}{x - 3} + \dfrac{x}{x + 3} = \dfrac{12}{x^2 - 9}$?
A. $1$
B. $-2$
C. $3$
D. $-6$
::key B
Multiply every term by $x^2 - 9 = (x - 3)(x + 3)$: $2(x + 3) + x(x - 3) = 12$, so $x^2 - x - 6 = 0$ and $(x - 3)(x + 2) = 0$. Since $x = 3$ makes a denominator 0, it is extraneous. The only solution is $-2$, so the sum is $-2$. Choice A adds both roots of the quadratic without checking.

::mc VDC
A hospital prepares 80 milligrams of a medical tracer. The amount of tracer remaining is cut in half every 6 hours. Which function gives the amount $M(t)$, in milligrams, remaining $t$ days after the tracer is prepared?
A. $M(t) = 80(0.5)^{\frac{t}{4}}$
B. $M(t) = 80(0.5)^{4t}$
C. $M(t) = 80(0.5)^{6t}$
D. $M(t) = 80(0.5)^{\frac{t}{6}}$
::key B
One day is 24 hours, which contains $24 \div 6 = 4$ half-lives, so after $t$ days there have been $4t$ halvings: $M(t) = 80(0.5)^{4t}$. Check: $M(1) = 80 \cdot \frac{1}{16} = 5$. Choice D would be right if $t$ were measured in hours; choice A inverts the conversion.

::sa VD
The polynomial $p(x) = x^3 - 4x^2 + kx + 10$, where $k$ is a constant, has $x - 5$ as a factor. What is the value of $k$?
::key -7
If $x - 5$ is a factor, then $p(5) = 0$: $125 - 100 + 5k + 10 = 0$, so $35 + 5k = 0$ and $k = -7$.

::mc VDC
How many distinct real solutions does the equation $|x^2 - 6x + 5| = 4$ have?
A. $0$
B. $1$
C. $2$
D. $3$
::key D
Desmos: graph $y = |x^2 - 6x + 5|$ and $y = 4$ and count the intersection points. The parabola $y = x^2 - 6x + 5$ has vertex $(3, -4)$, so the absolute value flips the part between $x = 1$ and $x = 5$ up into an arch whose top is $(3, 4)$: the line touches the arch at its top and crosses the two outer branches. Algebra confirms it: $x^2 - 6x + 5 = 4$ gives $x = 3 \pm 2\sqrt{2}$, and $x^2 - 6x + 5 = -4$ gives $(x - 3)^2 = 0$, so $x = 3$. That is 3 solutions. Choice C solves only the case $x^2 - 6x + 5 = 4$ and forgets the negative case.

::mc VDC
The graph of the quadratic function $f$ in the xy-plane has x-intercepts at $(-1, 0)$ and $(7, 0)$, and the maximum value of $f$ is 32. What is the value of $f(5)$?
A. $12$
B. $32$
C. $-24$
D. $24$
::key D
Write $f(x) = a(x + 1)(x - 7)$. The maximum occurs midway between the zeros, at $x = 3$: $f(3) = a(4)(-4) = -16a = 32$, so $a = -2$. Then $f(5) = -2(6)(-2) = 24$. Choice C uses $a = 2$, forgetting the parabola opens downward.

::mc VDC
The expression $\dfrac{6x + 1}{x + 2}$ is equivalent to $A + \dfrac{B}{x + 2}$ for all $x \neq -2$, where $A$ and $B$ are constants. What is the value of $B$?
A. $-11$
B. $-6$
C. $1$
D. $11$
::key A
Rewrite the numerator using the denominator: $6x + 1 = 6(x + 2) - 11$. So $\frac{6x + 1}{x + 2} = 6 + \frac{-11}{x + 2}$, giving $A = 6$ and $B = -11$. Choice D gets the sign wrong; choice C keeps the original constant term.

::sa VD
A rectangular vegetable bed has a length that is 4 feet more than its width. The area of the bed is 96 square feet. What is the width, in feet, of the bed?
::key 8
Let the width be $w$. Then $w(w + 4) = 96$, so $w^2 + 4w - 96 = 0$ and $(w + 12)(w - 8) = 0$. A width must be positive, so $w = 8$ (length 12).

::mc VDC
A ceramics studio models its monthly profit $P$, in dollars, from selling a vase at a price of $p$ dollars by $P(p) = -5p^2 + 400p - 6000$. Which of the following is an equivalent form of the model that displays the maximum profit and the price that produces it as constants or coefficients?
A. $P(p) = -5(p - 40)^2 + 2000$
B. $P(p) = -5(p - 40)^2 + 8000$
C. $P(p) = -5(p + 40)^2 + 2000$
D. $P(p) = -5(p - 40)^2 - 6000$
::key A
Complete the square: $-5(p^2 - 80p) - 6000 = -5(p - 40)^2 + 8000 - 6000 = -5(p - 40)^2 + 2000$. Vertex form shows the maximum profit, 2000 dollars, at a price of 40 dollars. Choice B adds back the 8000 but drops the original $-6000$ (it expands to $-5p^2 + 400p$); choice D forgets to add back the 8000; choice C has the wrong sign inside the square.

::mc VDC
In the equation $kx^2 - 6x + k = 0$, $k$ is a constant. If the equation has no real solutions, which of the following could be the value of $k$?
A. $-3$
B. $0$
C. $4$
D. $2$
::key C
No real solutions requires $k \neq 0$ and a negative discriminant: $36 - 4k^2 < 0$, so $k^2 > 9$, meaning $k > 3$ or $k < -3$. Only $4$ qualifies. With $k = -3$ the discriminant is 0 (one solution), and with $k = 0$ the equation becomes $-6x = 0$, which has the solution $x = 0$.

::sa VDC
The function $h$ is defined by $h(x) = (x - a)(x - 3a)$, where $a$ is a positive constant. The minimum value of $h(x)$ is $-\frac{9}{4}$. What is the value of $a$?
::key 3/2 | 1.5
The zeros are $a$ and $3a$, so the minimum occurs midway, at $x = 2a$. Then $h(2a) = (a)(-a) = -a^2 = -\frac{9}{4}$, so $a^2 = \frac{9}{4}$ and, since $a > 0$, $a = \frac{3}{2}$. Desmos check: graph $y = (x - a)(x - 3a)$ with a slider and read the vertex.

::mc VDC
Which of the following is a factor of $x^4 - 13x^2 + 36$?
A. $x - 4$
B. $x + 3$
C. $x^2 + 4$
D. $x - 6$
::key B
Treat it as a quadratic in $x^2$: $x^4 - 13x^2 + 36 = (x^2 - 4)(x^2 - 9) = (x - 2)(x + 2)(x - 3)(x + 3)$. So $x + 3$ is a factor. Choices A and C confuse $x^2 - 4$ with $x - 4$ or $x^2 + 4$.

::mc VDC
$$y = -x^2 + 4x$$
$$y = mx$$

In the system of equations above, $m$ is a constant. For which value of $m$ does the system have exactly one real solution?
A. $4$
B. $0$
C. $2$
D. $-4$
::key A
Substitute: $-x^2 + 4x = mx$, so $x(4 - m - x) = 0$, giving $x = 0$ or $x = 4 - m$. There is exactly one solution only when these coincide: $4 - m = 0$, so $m = 4$ (the line $y = 4x$ is tangent to the parabola at the origin). Choice B gives the two x-intercepts $0$ and $4$.

::sa VDC
What is the solution to the equation $\sqrt{x + 10} - x = -2$?
::key 6
Isolate the radical: $\sqrt{x + 10} = x - 2$. Square: $x + 10 = x^2 - 4x + 4$, so $x^2 - 5x - 6 = (x - 6)(x + 1) = 0$. Check: $x = 6$ gives $\sqrt{16} - 6 = -2$ (works); $x = -1$ gives $\sqrt{9} + 1 = 4 \neq -2$ (extraneous). So $x = 6$.

::mc VDC
The population of a town is modeled by $P(t) = 2400(1.15)^{\frac{t}{2}}$, where $t$ is the number of years since 2020. According to the model, by what percent does the population increase every 4 years?
A. $15\%$
B. $30\%$
C. $32.25\%$
D. $60\%$
::key C
Every 4 years the exponent $\frac{t}{2}$ increases by 2, so the population is multiplied by $(1.15)^2 = 1.3225$, an increase of $32.25\%$. Choice B doubles 15% instead of compounding; choice D treats the 15% as yearly.

::mc VDC
The function $f$ is defined by $f(x) = x^3 - 6x^2 + 9x + 2$. For which of the following values of $k$ does the equation $f(x) = k$ have exactly two real solutions?
A. $0$
B. $3$
C. $4$
D. $6$
::key D
Desmos: graph $y = f(x)$ and the horizontal line $y = k$. The graph has a local maximum at $(1, 6)$ and a local minimum at $(3, 2)$. A horizontal line meets the graph exactly twice only when it passes through one of these turning points, so $k = 6$ or $k = 2$. Lines $y = 3$ and $y = 4$ cross three times, and $y = 0$ crosses once.

::sa VDC
The functions $f$ and $g$ are defined by $f(x) = 3x - 2$ and $g(x) = x^2$. For what value of $a$ is $f(g(a)) = g(f(a))$?
::key 1
$f(g(a)) = 3a^2 - 2$ and $g(f(a)) = (3a - 2)^2 = 9a^2 - 12a + 4$. Setting them equal: $6a^2 - 12a + 6 = 0$, so $6(a - 1)^2 = 0$ and $a = 1$. Check: $f(g(1)) = 1$ and $g(f(1)) = 1$.
:::

## Which lesson each question comes from

| Questions | Skill | Lesson |
|---|---|---|
| 1, 5, 8, 11, 15, 20, 26, 28, 31, 32 | Nonlinear equations in one variable and systems of equations in two variables | [Hàm bậc hai và phương trình phi tuyến](lesson:sat-quadratics-nonlinear) |
| 2, 7, 9, 12, 17, 22, 24, 27, 29, 35 | Nonlinear functions | [Hàm bậc hai và phương trình phi tuyến](lesson:sat-quadratics-nonlinear) |
| 3, 6, 10, 13, 16, 19, 25, 30 | Equivalent expressions | [Biểu thức tương đương và lũy thừa](lesson:sat-equivalent-expressions) |
| 4, 14, 21, 33 | Nonlinear functions | [Hàm mũ: tăng trưởng và suy giảm](lesson:sat-exponential-functions) |
| 18, 23 | Nonlinear equations in one variable and systems of equations in two variables | [Dùng Desmos và các mẹo làm bài SAT](lesson:sat-desmos-strategies) |
| 34 | Nonlinear functions | [Dùng Desmos và các mẹo làm bài SAT](lesson:sat-desmos-strategies) |

</div>
