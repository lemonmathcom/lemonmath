---
title: Algebra 1, Unit 9: hàm số và phương trình bậc hai
description: "Algebra 1 kiểu Mỹ, Unit 9, hàm số và phương trình bậc hai: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Bạn sẽ gặp parabol dạng đỉnh, hoàn thành bình phương và công thức nghiệm, kèm bài toán vật ném lên cao.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Graphs of quadratic functions (vertex, axis of symmetry, intercepts), vertex form, completing the square, the quadratic formula, the discriminant, and projectile and area word problems.

## Key ideas

- **Standard form.** $y = ax^2 + bx + c$ with $a \ne 0$. The graph is a **parabola**.
  - If $a > 0$ the parabola opens **up** and the vertex is a **minimum**; if $a < 0$ it opens **down** and the vertex is a **maximum**.
  - The **y-intercept** is $(0, c)$.
- **Vertex and axis of symmetry.** The axis of symmetry is the vertical line $x = -\dfrac{b}{2a}$. The vertex lies on it; substitute that $x$-value to get the $y$-coordinate.
  Example: $y = x^2 - 4x + 1$: $x = -\frac{-4}{2(1)} = 2$, $y = 4 - 8 + 1 = -3$, so the vertex is $(2, -3)$.
- **x-intercepts (zeros, roots).** Where $y = 0$. If $y = a(x - p)(x - q)$, the x-intercepts are $(p, 0)$ and $(q, 0)$, and the axis of symmetry is halfway between: $x = \frac{p + q}{2}$.
- **Vertex form.** $y = a(x - h)^2 + k$ has vertex $(h, k)$ and axis $x = h$. Watch the sign: $y = (x + 3)^2 - 5$ has vertex $(-3, -5)$.
- **Range.** If $a > 0$, the range is $y \ge k$; if $a < 0$, the range is $y \le k$ (where $k$ is the vertex's $y$-coordinate).
- **Square root method.** If $(x - h)^2 = d$ with $d \ge 0$, then $x - h = \pm\sqrt{d}$. Do not forget the $\pm$.
- **Completing the square.** For $x^2 + bx$, add $\left(\frac{b}{2}\right)^2$ to get a perfect square: $x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2$.
  Example: $x^2 + 10x + 25 = (x + 5)^2$.
- **Quadratic formula.** For $ax^2 + bx + c = 0$: $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
- **Discriminant** $D = b^2 - 4ac$:
  - $D > 0$: two real solutions (two x-intercepts);
  - $D = 0$: one real solution (vertex touches the x-axis);
  - $D < 0$: no real solutions (graph does not cross the x-axis).
- **Sum of solutions.** For $ax^2 + bx + c = 0$ with real solutions, the solutions add to $-\dfrac{b}{a}$ (they come in a "$\pm$" pair around $-\frac{b}{2a}$).
- **Projectile model.** Height $h(t) = -16t^2 + v_0t + h_0$ (feet) or, approximately, $h(t) = -5t^2 + v_0t + h_0$ (meters), where $v_0$ is the starting upward speed and $h_0$ the starting height. The maximum height is at the vertex; the object lands when $h(t) = 0$ (use the positive time).

## Worked examples

:::example
For $y = x^2 - 6x + 5$, find the direction of opening, the axis of symmetry, the vertex, the y-intercept and the x-intercepts.

**Solution.**
- $a = 1 > 0$, so it opens up and the vertex is a minimum.
- Axis: $x = -\frac{-6}{2(1)} = 3$.
- Vertex: $y = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$, so the vertex is $(3, -4)$.
- y-intercept: $(0, 5)$.
- x-intercepts: $x^2 - 6x + 5 = (x - 1)(x - 5) = 0$, so $(1, 0)$ and $(5, 0)$.

Described graph: a U-shaped curve, lowest point $(3, -4)$, crossing the x-axis at 1 and 5 and the y-axis at 5. Note that $x = 3$ is exactly halfway between 1 and 5.
:::

:::example
Solve $x^2 + 8x - 5 = 0$ by completing the square, and write $y = x^2 + 8x - 5$ in vertex form.

**Solution.**
Move the constant: $x^2 + 8x = 5$.
Half of 8 is 4, and $4^2 = 16$. Add 16 to both sides: $x^2 + 8x + 16 = 21$.
Write as a square: $(x + 4)^2 = 21$.
Take square roots: $x + 4 = \pm\sqrt{21}$, so $x = -4 \pm \sqrt{21}$.

Vertex form: $y = x^2 + 8x + 16 - 16 - 5 = (x + 4)^2 - 21$. The vertex is $(-4, -21)$.
:::

:::example
Solve $2x^2 - 3x - 4 = 0$ with the quadratic formula. How many real solutions are there?

**Solution.** $a = 2$, $b = -3$, $c = -4$.
Discriminant: $b^2 - 4ac = (-3)^2 - 4(2)(-4) = 9 + 32 = 41$. Since $41 > 0$, there are two real solutions (and since 41 is not a perfect square, they are irrational).
$x = \dfrac{-(-3) \pm \sqrt{41}}{2(2)} = \dfrac{3 \pm \sqrt{41}}{4}$.
(Approximately $x \approx 2.35$ and $x \approx -0.85$.)
:::

:::example
A small rocket is launched from a platform. Its height in meters after $t$ seconds is $h(t) = -5t^2 + 20t + 25$.
(a) What is the maximum height, and when is it reached? (b) When does the rocket hit the ground?

**Solution.**
(a) The vertex gives the maximum: $t = -\frac{20}{2(-5)} = 2$ seconds. $h(2) = -5(4) + 20(2) + 25 = -20 + 40 + 25 = 45$ meters.
(b) Set $h(t) = 0$: $-5t^2 + 20t + 25 = 0$. Divide by $-5$: $t^2 - 4t - 5 = 0$, so $(t - 5)(t + 1) = 0$, and $t = 5$ or $t = -1$. Time cannot be negative, so the rocket lands after **5 seconds**.
Also, $h(0) = 25$ tells us the platform is 25 meters high.
:::

## Common mistakes

:::warning
- Forgetting the negative solution: $x^2 = 49$ gives $x = 7$ **or** $x = -7$.
- Sign errors in vertex form: $y = (x - 4)^2 + 1$ has vertex $(4, 1)$, but $y = (x + 4)^2 + 1$ has vertex $(-4, 1)$.
- Dividing only part of the numerator in the quadratic formula: $\frac{-4 \pm 2\sqrt{10}}{4}$ simplifies to $\frac{-2 \pm \sqrt{10}}{2}$, not $-1 \pm 2\sqrt{10}$.
- Using $b$ instead of $-b$ in $x = -\frac{b}{2a}$, which puts the axis of symmetry on the wrong side of the y-axis.
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc NB
The graph of which function is a parabola that opens downward?
A. $y = 2x^2 - 3x - 1$
B. $y = x^2 - 5$
C. $y = -2x^2 + 3x + 1$
D. $y = 0.5x^2 - x$
::key C
The parabola opens downward when $a < 0$. Only $y = -2x^2 + 3x + 1$ has a negative leading coefficient. Choice A has a negative constant term, which only moves the y-intercept.

::mc NB
What is the y-intercept of the graph of $y = 3x^2 - 5x + 8$?
A. $(0, 8)$
B. $(8, 0)$
C. $(0, 3)$
D. $(0, -5)$
::key A
Substitute $x = 0$: $y = 8$, so the y-intercept is $(0, 8)$. Choice B swaps the coordinates.

::mc TH
What is the axis of symmetry of the graph of $y = x^2 + 10x + 3$?
A. $x = 5$
B. $x = 10$
C. $x = -10$
D. $x = -5$
::key D
$x = -\frac{b}{2a} = -\frac{10}{2} = -5$. Choice A forgets the negative sign.

::mc NB
What is the vertex of the graph of $y = (x - 2)^2 + 7$?
A. $(-2, 7)$
B. $(2, 7)$
C. $(2, -7)$
D. $(7, 2)$
::key B
$y = a(x - h)^2 + k$ has vertex $(h, k)$; here $h = 2$, $k = 7$. Choice A uses the sign shown inside the parentheses.

::mc TH
What are the solutions of $x^2 = 81$?
A. $x = 9$ only
B. $x = -9$ only
C. $x = 9$ and $x = -9$
D. $x = 40.5$
::key C
$x = \pm\sqrt{81} = \pm 9$. Choice D divides by 2 instead of taking a square root.

::mc TH
What are the solutions of $(x + 1)^2 = 16$?
A. $x = 3$ and $x = -5$
B. $x = -3$ and $x = 5$
C. $x = 3$ only
D. $x = 15$ and $x = -17$
::key A
$x + 1 = \pm 4$, so $x = 3$ or $x = -5$. Choice C misses the negative square root.

::mc TH
What are the x-intercepts of the graph of $y = (x - 4)(x + 6)$?
A. $(-4, 0)$ and $(6, 0)$
B. $(0, -24)$ only
C. $(-4, 0)$ and $(-6, 0)$
D. $(4, 0)$ and $(-6, 0)$
::key D
$y = 0$ when $x - 4 = 0$ or $x + 6 = 0$, so $x = 4$ or $x = -6$. Choice A uses the opposite signs; choice B is the y-intercept.

::mc TH
What is the minimum value of $y = x^2 - 8x + 10$?
A. $4$
B. $-6$
C. $10$
D. $-16$
::key B
Vertex at $x = \frac{8}{2} = 4$; $y = 16 - 32 + 10 = -6$. Since $a > 0$, this is the minimum. Choice A is the $x$-coordinate of the vertex; choice D forgets the $+10$.

::mc TH
How many real solutions does $3x^2 - 4x + 2 = 0$ have?
A. 0
B. 1
C. 2
D. Infinitely many
::key A
$D = (-4)^2 - 4(3)(2) = 16 - 24 = -8 < 0$, so there are no real solutions.

::mc VD
What number must be added to $x^2 - 12x$ to make a perfect square trinomial?
A. 6
B. 12
C. 144
D. 36
::key D
$\left(\frac{-12}{2}\right)^2 = (-6)^2 = 36$, and $x^2 - 12x + 36 = (x - 6)^2$. Choice A is half of $b$ without squaring.

::mc VD
Which equation shows $y = x^2 + 6x + 1$ in vertex form?
A. $y = (x + 3)^2 + 1$
B. $y = (x + 3)^2 - 8$
C. $y = (x - 3)^2 - 8$
D. $y = (x + 6)^2 - 35$
::key B
$x^2 + 6x + 9 - 9 + 1 = (x + 3)^2 - 8$. Choice A adds 9 without subtracting it.

::mc VD
What are the solutions of $x^2 - 4x - 1 = 0$?
A. $x = -2 \pm \sqrt{5}$
B. $x = 4 \pm 2\sqrt{5}$
C. $x = 2 \pm \sqrt{5}$
D. $x = 2 \pm \sqrt{3}$
::key C
$x = \frac{4 \pm \sqrt{16 + 4}}{2} = \frac{4 \pm \sqrt{20}}{2} = \frac{4 \pm 2\sqrt{5}}{2} = 2 \pm \sqrt{5}$. Choice B forgets to divide by $2a = 2$.

::mc TH
What is the range of $f(x) = -x^2 + 4x + 12$?
A. $y \le 16$
B. $y \ge 16$
C. $y \le 2$
D. All real numbers
::key A
$a = -1 < 0$, so the vertex is a maximum. Vertex at $x = -\frac{4}{2(-1)} = 2$; $f(2) = -4 + 8 + 12 = 16$. Range: $y \le 16$. Choice C uses the $x$-coordinate of the vertex.

::mc VD
Which equation has exactly one real solution?
A. $x^2 + 10x - 25 = 0$
B. $x^2 + 25 = 0$
C. $x^2 - 10x + 24 = 0$
D. $x^2 - 10x + 25 = 0$
::key D
$x^2 - 10x + 25 = (x - 5)^2$, so the discriminant is $100 - 100 = 0$ and the only solution is $x = 5$. Discriminants: A $200$ (two solutions), B $-100$ (none), C $4$ (two: 4 and 6).

::mc VD
A parabola has vertex $(-1, 3)$ and passes through the point $(1, 11)$. Which is an equation of the parabola?
A. $y = 2(x - 1)^2 + 3$
B. $y = 2(x + 1)^2 + 3$
C. $y = (x + 1)^2 + 3$
D. $y = 2(x + 1)^2 - 3$
::key B
Vertex form with vertex $(-1, 3)$: $y = a(x + 1)^2 + 3$. Substitute $(1, 11)$: $11 = a(2)^2 + 3$, so $4a = 8$ and $a = 2$. Choice A has vertex $(1, 3)$; choice C gives $y = 7$ at $x = 1$.

::mc VD
The table shows some values of a quadratic function.

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|
| $y$ | $5$ | $0$ | $-3$ | $-4$ | $-3$ |

Which function matches the table?
A. $y = x^2 + 4x$
B. $y = -x^2 + 4x$
C. $y = x^2 - 4x$
D. $y = x^2 - 4x - 4$
::key C
The table is symmetric about $x = 2$ with minimum $(2, -4)$, and passes through $(0, 0)$. Check $y = x^2 - 4x$: $x = -1$: $1 + 4 = 5$ ✓; $x = 1$: $-3$ ✓; $x = 2$: $-4$ ✓; $x = 3$: $-3$ ✓. Choice D gives $-4$ at $x = 0$.

::mc VD
A ball is thrown upward from the top of a building. Its height, in feet, after $t$ seconds is $h(t) = -16t^2 + 64t + 80$. What is the maximum height of the ball?
A. 80 feet
B. 128 feet
C. 272 feet
D. 144 feet
::key D
Vertex at $t = -\frac{64}{2(-16)} = 2$; $h(2) = -16(4) + 128 + 80 = 144$ feet. Choice A is the starting height; choice C comes from using $+64$ instead of $-64$ for $-16(2)^2$.

::mc VD
For which values of $k$ does $x^2 + kx + 9 = 0$ have two different real solutions?
A. $k < -6$ or $k > 6$
B. $-6 < k < 6$
C. $k > 6$ only
D. $k = 6$ or $k = -6$ only
::key A
Two different real solutions need $D > 0$: $k^2 - 36 > 0$, so $k^2 > 36$, which means $k < -6$ or $k > 6$. When $k = \pm 6$ there is only one solution, and choice C forgets negative values of $k$.

::mc VD
The length of a rectangle is 3 centimeters more than twice its width. The area of the rectangle is 65 square centimeters. What is the perimeter of the rectangle?
A. 18 cm
B. 36 cm
C. 65 cm
D. 26 cm
::key B
Let the width be $w$: $w(2w + 3) = 65 \Rightarrow 2w^2 + 3w - 65 = 0 \Rightarrow (2w + 13)(w - 5) = 0$, so $w = 5$ and the length is $13$. Perimeter $= 2(5 + 13) = 36$ cm. Choice A is $5 + 13$ only.

::mc VD
What are the solutions of $2x^2 + 4x - 3 = 0$?
A. $x = \dfrac{2 \pm \sqrt{10}}{2}$
B. $x = -2 \pm \sqrt{10}$
C. $x = \dfrac{-2 \pm \sqrt{10}}{2}$
D. $x = \dfrac{-4 \pm \sqrt{10}}{4}$
::key C
$x = \frac{-4 \pm \sqrt{16 + 24}}{4} = \frac{-4 \pm \sqrt{40}}{4} = \frac{-4 \pm 2\sqrt{10}}{4} = \frac{-2 \pm \sqrt{10}}{2}$. Choice A uses $+b$ instead of $-b$; choice D simplifies $\sqrt{40}$ incorrectly as $\sqrt{10}$.

::sa TH
What is the positive solution of $x^2 - 7x - 18 = 0$?
::key 9
$(x - 9)(x + 2) = 0$, so $x = 9$ or $x = -2$. The positive solution is 9.

::sa TH
What is the $y$-coordinate of the vertex of the graph of $y = 2x^2 - 12x + 11$?
::key -7
$x = -\frac{-12}{2(2)} = 3$; $y = 2(9) - 36 + 11 = -7$.

::sa TH
What is the value of the discriminant of $2x^2 + 5x - 3 = 0$?
::key 49
$b^2 - 4ac = 5^2 - 4(2)(-3) = 25 + 24 = 49$.

::sa TH
The graph of $y = (x - 3)^2 - 16$ crosses the x-axis at two points. What is the distance between these two points?
::key 8
$(x - 3)^2 = 16 \Rightarrow x - 3 = \pm 4 \Rightarrow x = 7$ or $x = -1$. The distance is $7 - (-1) = 8$.

::sa VD
For what value of $c$ is $x^2 - 5x + c$ a perfect square trinomial?
::key 25/4 | 6.25
$c = \left(\frac{-5}{2}\right)^2 = \frac{25}{4}$, and $x^2 - 5x + \frac{25}{4} = \left(x - \frac{5}{2}\right)^2$.

::sa VD
What is the greater solution of $3x^2 - 2x - 5 = 0$?
::key 5/3 | 1.666 | 1.667
$3x^2 - 2x - 5 = (3x - 5)(x + 1) = 0$, so $x = \frac{5}{3}$ or $x = -1$. The greater is $\frac{5}{3}$.

::sa VD
A stone is launched upward from a cliff. Its height above the water, in meters, after $t$ seconds is $h(t) = -5t^2 + 30t + 35$. After how many seconds does the stone hit the water?
::key 7
$-5t^2 + 30t + 35 = 0$. Divide by $-5$: $t^2 - 6t - 7 = 0 \Rightarrow (t - 7)(t + 1) = 0$. Since $t > 0$, $t = 7$ seconds.

::sa VD
A rectangular photo measures 10 inches by 14 inches. A frame of the same width $x$ inches is placed all around the photo, and the total area of the photo and frame together is 252 square inches. What is the value of $x$?
::key 2
The outer dimensions are $(10 + 2x)$ by $(14 + 2x)$. So $(10 + 2x)(14 + 2x) = 252 \Rightarrow 4x^2 + 48x + 140 = 252 \Rightarrow 4x^2 + 48x - 112 = 0 \Rightarrow x^2 + 12x - 28 = 0 \Rightarrow (x + 14)(x - 2) = 0$. Since $x > 0$, $x = 2$. Check: $14 \times 18 = 252$ ✓.

::sa VD
What is the sum of the solutions of $4x^2 - 12x + 5 = 0$?
::key 3
$4x^2 - 12x + 5 = (2x - 1)(2x - 5)$, so $x = \frac{1}{2}$ and $x = \frac{5}{2}$, which add to 3. (Shortcut: $-\frac{b}{a} = \frac{12}{4} = 3$.)

::sa VD
The line $y = x + 3$ and the parabola $y = x^2 - 3x + 6$ intersect at two points. What is the sum of the $y$-coordinates of the two points?
::key 10
Set equal: $x^2 - 3x + 6 = x + 3 \Rightarrow x^2 - 4x + 3 = 0 \Rightarrow (x - 1)(x - 3) = 0$. At $x = 1$, $y = 4$; at $x = 3$, $y = 6$. The sum is $4 + 6 = 10$.
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Direction of opening |
| 2 | y-intercept |
| 3 | Axis of symmetry |
| 4 | Vertex form |
| 5 | Square root method |
| 6 | Square root method with a binomial |
| 7 | x-intercepts from factored form |
| 8 | Minimum value (vertex) |
| 9 | Discriminant |
| 10 | Completing the square |
| 11 | Converting to vertex form |
| 12 | Quadratic formula |
| 13 | Range of a quadratic function |
| 14 | Discriminant / perfect squares |
| 15 | Writing vertex form from a point |
| 16 | Quadratic function from a table |
| 17 | Projectile: maximum height |
| 18 | Discriminant with a parameter |
| 19 | Area word problem |
| 20 | Quadratic formula with simplifying |
| 21 | Solving by factoring |
| 22 | Vertex |
| 23 | Discriminant |
| 24 | x-intercepts from vertex form |
| 25 | Completing the square |
| 26 | Solving $ax^2 + bx + c = 0$ |
| 27 | Projectile: landing time |
| 28 | Area (frame) word problem |
| 29 | Sum of solutions |
| 30 | Line–parabola intersection |

</div>
