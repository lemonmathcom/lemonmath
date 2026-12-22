---
title: "Higher tier: functions, iteration and algebraic proof"
description: "GCSE Maths Higher: composite and inverse functions, iteration, algebraic proof, circles and tangents, graph transformations, trapezia and quadratic sequences."
minutes: 50
---

:::goals
- Use function notation, and find composite functions such as $fg(x)$ and inverse functions $f^{-1}(x)$.
- Write clear algebraic proofs about odd, even and consecutive integers, and find the $n$th term of a quadratic sequence.
- Use an iterative formula $x_{n+1}=g(x_n)$ to approximate the solution of an equation.
- Find the equation of the tangent to a circle $x^2+y^2=r^2$, describe transformations of graphs, and estimate areas under graphs and gradients of curves.
:::

No formula from your school years solves the cubic equation $x^3-2x-7=0$ as neatly as the quadratic formula solves a quadratic. And yet, if you start from the number $2$ and apply one short rule again and again, the values begin to settle, digit by digit, on a number that solves the equation to as many decimal places as you like. That patient repetition is called **iteration**, and it is one of the ideas gathered in this lesson for the Higher papers. Each of them looks unfamiliar at first, yet each rests on a short, reliable method that you can learn calmly and then trust under time pressure.

Algebra is the heaviest content area on the Higher tier, with $30\%$ of the marks (Ofqual weightings; checked on 21 December 2026 against [Ofqual's GCSE Mathematics conditions](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). This lesson builds directly on [Algebra: expressions, equations and graphs](lesson:gcse-algebra). If you studied in Vietnam, some of it will look familiar from grade 10, where you met [functions](lesson:functions) and [circles in the coordinate plane](lesson:circles), and from grade 11, where you met [sequences](lesson:sequences-intro) and the [derivative](lesson:derivative-definition). What may feel new is the British notation, such as $fg(x)$ for a composite function, and the habit of writing a proof as a few calm lines of algebra rather than as a long argument in words.

## Functions: notation, composite and inverse

A function is a rule that takes an input and gives exactly one output. Writing $f(x)=3x-2$ gives the rule a name, so that $f(4)$ simply means "the output when the input is $4$", that is $3\times4-2=10$.

Two functions can be joined one after the other. In GCSE notation, $fg(x)$ means "do $g$ first, then $f$", that is $f\big(g(x)\big)$. The order matters, and it often feels backwards at first: the function written nearest to $x$ is the one applied first, just as in $f\big(g(x)\big)$.

The **inverse function** $f^{-1}$ undoes $f$: if $f$ takes $4$ to $10$, then $f^{-1}$ takes $10$ back to $4$. To find it, write $y=f(x)$, rearrange to make $x$ the subject, and then swap the letters back.

:::example Composite and inverse functions
$f(x)=3x-2$ and $g(x)=x^2+1$.
a) Find $fg(x)$ in its simplest form. [2 marks]
b) Solve $fg(x)=28$. [2 marks]
c) Find $f^{-1}(x)$. [2 marks]

**Solution.** a) We apply $g$ first and then $f$:
$$fg(x)=f\big(x^2+1\big)=3\left(x^2+1\right)-2=3x^2+1.$$

b) From a), $3x^2+1=28$, so $3x^2=27$ and $x^2=9$. Hence $x=3$ or $x=-3$.

c) Let $y=3x-2$. Making $x$ the subject, we get $y+2=3x$, so $x=\dfrac{y+2}{3}$. Hence
$$f^{-1}(x)=\frac{x+2}{3}.$$

**Check.** $f(4)=10$ and $f^{-1}(10)=\dfrac{12}{3}=4$, so the inverse really does undo $f$.

So a) $fg(x)=3x^2+1$; b) $x=\pm3$; c) $f^{-1}(x)=\dfrac{x+2}{3}$.
:::

Remark. In the other order, $gf(x)=(3x-2)^2+1=9x^2-12x+5$, which is a quite different function. Composite functions are one of the few places in school algebra where changing the order changes the answer.

## Algebraic proof

A few examples, however many, can never prove that something is *always* true; they only show that it has not failed yet. An **algebraic proof** uses letters to stand for every possible integer at once. The building blocks are short and worth learning by heart: for any integer $n$,
- an even number can be written $2n$, and an odd number $2n+1$;
- consecutive integers are $n$, $n+1$, $n+2$, and consecutive odd numbers are $2n+1$, $2n+3$;
- a multiple of $8$ is $8\times(\text{an integer})$.

The proof ends when the expression has been written in exactly the form the question asks for, followed by one sentence that says so.

:::example Two consecutive odd numbers
Prove that the sum of the squares of any two consecutive odd numbers is $2$ more than a multiple of $8$. [4 marks]

**Solution.** Let $n$ be an integer. Then two consecutive odd numbers can be written as $2n+1$ and $2n+3$. The sum of their squares is
$$\begin{aligned}(2n+1)^2+(2n+3)^2&=4n^2+4n+1+4n^2+12n+9\\&=8n^2+16n+10\\&=8\left(n^2+2n+1\right)+2.\end{aligned}$$

Since $n$ is an integer, $n^2+2n+1$ is an integer, so $8\left(n^2+2n+1\right)$ is a multiple of $8$.

So the sum of the squares is always $2$ more than a multiple of $8$.
:::

**Look back.** Try $3$ and $5$: $9+25=34=32+2$, and $32$ is a multiple of $8$. The numerical check is not part of the proof, but it is a gentle way to make sure the algebra has not gone astray.

## Sequences and iteration

### Quadratic sequences

In a linear sequence the first differences are constant. In a **quadratic sequence** it is the second differences that are constant, and the $n$th term has the form $an^2+bn+c$. Since $an^2$ alone has second differences $2a$, we find $a$ by halving the second difference, subtract $an^2$ from each term, and what remains is a linear sequence that we already know how to handle.

:::example The nth term of a quadratic sequence
Here are the first five terms of a quadratic sequence:
$$4,\quad 11,\quad 22,\quad 37,\quad 56.$$
a) Find an expression for the $n$th term. [3 marks]
b) Is $211$ a term of the sequence? Show how you decide. [2 marks]

**Solution.** a) The first differences are $7$, $11$, $15$, $19$ and the second differences are all $4$. Half of $4$ is $2$, so the sequence starts with $2n^2$.

Subtracting $2n^2$, that is $2$, $8$, $18$, $32$, $50$, from the terms, we get
$$2,\quad 3,\quad 4,\quad 5,\quad 6,$$
which is the linear sequence $n+1$. Hence the $n$th term is $2n^2+n+1$.

b) We solve $2n^2+n+1=211$, that is $2n^2+n-210=0$. Factorising, we get
$$(2n+21)(n-10)=0,$$
so $n=10$ or $n=-10.5$. Since $n$ must be a positive integer, $n=10$.

So a) the $n$th term is $2n^2+n+1$; b) yes, $211$ is the $10$th term.
:::

### Iteration

Some equations cannot be solved exactly by the methods you know. Iteration finds an approximate solution in three steps. First, show that a solution lies between two values by finding a **change of sign**. Next, rearrange the equation into the form $x=g(x)$. Finally, use the **iterative formula** $x_{n+1}=g(x_n)$, starting from a value $x_0$ close to the solution, and repeat until the values settle down.

:::example Approximating a root by iteration
a) Show that the equation $x^3-2x-7=0$ has a solution between $x=2$ and $x=3$. [2 marks]
b) Show that the equation can be rearranged to give $x=\sqrt[3]{2x+7}$. [1 mark]
c) Starting with $x_0=2$, use the iterative formula $x_{n+1}=\sqrt[3]{2x_n+7}$ to find $x_1$, $x_2$ and $x_3$. Give each answer to $4$ decimal places. [3 marks]
d) Hence find the solution correct to $2$ decimal places, and show that your answer is correct. [2 marks]

**Solution.** a) When $x=2$, $x^3-2x-7=8-4-7=-3$. When $x=3$, $x^3-2x-7=27-6-7=14$. The value changes sign and the expression is continuous, so there is a solution between $2$ and $3$.

b) Adding $2x+7$ to both sides gives $x^3=2x+7$. Taking the cube root of both sides gives $x=\sqrt[3]{2x+7}$.

c) Using the formula and keeping the full calculator value at each step, we get
$$\begin{aligned}x_1&=\sqrt[3]{2\times2+7}=\sqrt[3]{11}=2.2240\ldots\\x_2&=\sqrt[3]{2\times2.2240\ldots+7}=2.2538\ldots\\x_3&=\sqrt[3]{2\times2.2538\ldots+7}=2.2577\ldots\end{aligned}$$

So $x_1=2.2240$, $x_2=2.2538$, $x_3=2.2577$.

d) The values are settling near $2.26$. To confirm, we check the sign of $x^3-2x-7$ on either side of the rounding interval:
$$x=2.255:\ -0.043\ldots<0,\qquad x=2.265:\ 0.090\ldots>0.$$

There is a change of sign between $2.255$ and $2.265$, so the solution lies in this interval and rounds to $2.26$.

So the solution is $x=2.26$, correct to $2$ decimal places.
:::

:::tip Iteration on a calculator
Type $2$ and press $=$. Then type the formula using the Ans key, $\sqrt[3]{2\times\text{Ans}+7}$, and press $=$ again and again. Each press gives the next value, with no rounding errors creeping in.
:::

## Graphs: circles, transformations, areas and gradients

### The circle and its tangent

The circle with centre $(0, 0)$ and radius $r$ has equation $x^2+y^2=r^2$, which is Pythagoras' theorem applied to every point $(x, y)$ on it. A **tangent** touches the circle at one point and is **perpendicular to the radius** at that point. So to find the tangent at a point $P$, find the gradient of the radius $OP$, take its negative reciprocal, and use $y-y_1=m(x-x_1)$.

:::example The tangent at a point on a circle
The point $P(4, -3)$ lies on the circle $x^2+y^2=25$. Find the equation of the tangent to the circle at $P$. Give your answer in the form $ax+by=c$. [4 marks]

**Solution.** The gradient of the radius $OP$ is
$$\frac{-3-0}{4-0}=-\frac34.$$

The tangent is perpendicular to $OP$, so its gradient is the negative reciprocal, $\dfrac43$. The tangent passes through $P(4, -3)$, so
$$y+3=\frac43(x-4).$$

Multiplying by $3$, we get $3y+9=4x-16$, so $4x-3y=25$.

**Check.** $P$ lies on the line, since $4\times4-3\times(-3)=16+9=25$.

So the tangent is $4x-3y=25$.
:::

:::graph The circle $x^2+y^2=25$ and the tangent at $P(4, -3)$
alt: A circle of radius 5 centred at the origin, the radius from the origin to P(4, -3), and a straight line touching the circle at P, perpendicular to the radius
x: -7..9
y: -9..7
plot: sqrt(25 - x^2)
plot: -sqrt(25 - x^2)
plot: (4x - 25)/3
segment: (0, 0) (4, -3)
point: (0, 0) "O" above-left
point: (4, -3) "P" right
:::

### Transformations of graphs

If you know the graph of $y=f(x)$, you can draw many related graphs without any new calculation:

| Equation | Transformation of $y=f(x)$ |
|---|---|
| $y=f(x)+a$ | translation by $\begin{pmatrix}0\\a\end{pmatrix}$ (up by $a$) |
| $y=f(x+a)$ | translation by $\begin{pmatrix}-a\\0\end{pmatrix}$ (left by $a$ when $a>0$) |
| $y=-f(x)$ | reflection in the $x$-axis |
| $y=f(-x)$ | reflection in the $y$-axis |

Why does $f(x+3)$ move the graph to the *left*? Because the new graph reaches each height $3$ units earlier: the value that $f$ gave at $x=2$, the new function already gives at $x=-1$. Changes outside the brackets act on $y$ in the way you expect; changes inside act on $x$ in the opposite direction.

:::example Following a maximum point
The curve $y=f(x)$ has a maximum point at $(2, 5)$. Write down the coordinates of the turning point of each of these curves, and say whether it is a maximum or a minimum.
a) $y=f(x+3)$ [1 mark]
b) $y=f(x)-4$ [1 mark]
c) $y=-f(x)$ [1 mark]
d) $y=f(-x)$ [1 mark]

**Solution.** a) The graph moves $3$ units to the left, so the maximum is at $(-1, 5)$.

b) The graph moves $4$ units down, so the maximum is at $(2, 1)$.

c) Reflecting in the $x$-axis changes the sign of every $y$-coordinate and turns the maximum into a minimum, at $(2, -5)$.

d) Reflecting in the $y$-axis changes the sign of every $x$-coordinate, so the maximum is at $(-2, 5)$.

So a) maximum $(-1, 5)$; b) maximum $(2, 1)$; c) minimum $(2, -5)$; d) maximum $(-2, 5)$.
:::

:::graph The curve $y=f(x)$ (solid) and $y=f(x+3)$ (dashed), with $f(x)=5-(x-2)^2$
alt: Two identical upside-down parabolas; the solid one has its highest point at (2, 5), the dashed one is the same curve moved 3 units left, with its highest point at (-1, 5)
x: -5..6
y: -3..7
shape: free
plot: 5 - (x - 2)^2
plot: 5 - (x + 1)^2 ; dashed
point: (2, 5) "(2, 5)" above-right
point: (-1, 5) "(-1, 5)" above-left
:::

### Areas under graphs and gradients of curves

On a velocity–time graph, the area under the graph is the distance travelled and the gradient is the acceleration, as we saw in [Ratio, proportion and rates of change](lesson:gcse-ratio-proportion). When the graph is a curve, the GCSE asks for **estimates**. For the area, split the region into vertical strips of equal width and treat each strip as a trapezium. For the gradient at a point, draw the **tangent** at that point and find the gradient of that straight line from two points on it, as far apart as possible.

:::example Estimating distance and acceleration from a curve
The velocity of a toy car, $v$ m/s, after $t$ seconds is given by $v=0.25t^2+1$ for $0\le t\le8$.
a) Use $4$ strips of equal width to estimate the distance travelled in the first $8$ seconds. [3 marks]
b) Is your answer to a) an overestimate or an underestimate? Give a reason. [1 mark]
c) The tangent to the curve at $t=4$ passes through $(2, 1)$ and $(8, 13)$. Use it to estimate the acceleration at $t=4$. [2 marks]

**Solution.** a) The strips have width $2$. The values of $v$ at $t=0$, $2$, $4$, $6$, $8$ are $1$, $2$, $5$, $10$, $17$. Adding the areas of the four trapezia, we get
$$\begin{aligned}\frac12\times2\times\big[(1+2)+(2+5)+(5+10)+(10+17)\big]&=1\times52\\&=52\ \text{m}.\end{aligned}$$

b) The curve bends upwards, so each straight top of a trapezium lies above the curve. The trapezia contain a little more than the region under the curve, so $52$ m is an overestimate.

c) The gradient of the tangent is
$$\frac{13-1}{8-2}=\frac{12}{6}=2.$$

So a) about $52$ m; b) an overestimate; c) the acceleration at $t=4$ is about $2$ m/s$^2$.
:::

:::graph The curve $v=0.25t^2+1$, four trapezia, and the tangent at $t=4$
alt: An upward-curving graph from (0, 1) to (8, 17); straight chords join the points at t = 0, 2, 4, 6, 8 and lie just above the curve; a dashed straight line touches the curve at (4, 5) and passes through (2, 1) and (8, 13)
x: -1..9
y: -4..18
shape: free
plot: 0.25x^2 + 1 ; 0..8
plot: 2x - 3 ; dashed
segment: (0, 1) (2, 2)
segment: (2, 2) (4, 5)
segment: (4, 5) (6, 10)
segment: (6, 10) (8, 17)
vline: 2 ; dashed
vline: 4 ; dashed
vline: 6 ; dashed
vline: 8 ; dashed
point: (4, 5) "(4, 5)" right
:::

Remark. With the methods of grade 12 you could check both answers exactly: the true distance is $\displaystyle\int_0^8\left(0.25t^2+1\right)dt\approx50.7$ m, a little less than $52$ m as predicted, and the derivative $0.5t$ gives exactly $2$ at $t=4$. The GCSE methods are the same ideas, seen through a ruler instead of a formula.

:::warning Common traps
- **The order in $fg(x)$.** Apply $g$ first. With $f(x)=3x-2$ and $g(x)=x^2+1$, $fg(x)=3x^2+1$, but $gf(x)=(3x-2)^2+1$.
- **The inverse is not the reciprocal.** $f^{-1}(x)$ undoes $f$; it is not $\dfrac1{f(x)}$.
- **Proof by examples.** Checking $3$ and $5$ is not a proof. Use $2n+1$ and $2n+3$, which cover every pair of consecutive odd numbers.
- **One letter for two unrelated numbers.** "Any two odd numbers" must be $2m+1$ and $2n+1$; writing $2n+1$ twice only proves the result for a number and itself.
- **The direction of $f(x+a)$.** $y=f(x+3)$ moves the graph $3$ units to the left, not to the right.
- **Rounding during iteration.** Keep the full calculator value for the next step, and round only the values you write down.
- **The tangent's gradient.** It is the negative reciprocal of the radius's gradient, not the same gradient with the sign changed.

These slips catch many strong students, so each time you spot one of them in your own work, you are a step closer to a complete solution.
:::

:::tip Checks that take seconds
- Check an inverse with one number: $f^{-1}\big(f(4)\big)$ should give $4$.
- Check an $n$th term by substituting $n=1$ and $n=2$.
- Check a tangent by substituting the point of contact into your equation.
- Before you trust a trapezium estimate, look at the shape: a curve bending upwards gives an overestimate, one bending downwards an underestimate.
:::

:::terms
- function notation, input, output | kí hiệu hàm số, đầu vào, đầu ra
- composite function | hàm hợp
- inverse function | hàm ngược
- algebraic proof | chứng minh bằng đại số
- consecutive integers, consecutive odd numbers | các số nguyên liên tiếp, các số lẻ liên tiếp
- quadratic sequence, second difference | dãy số bậc hai, hiệu bậc hai
- iteration, iterative formula | phép lặp, công thức lặp
- change of sign | đổi dấu
- tangent to a circle | tiếp tuyến của đường tròn
- translation, reflection | phép tịnh tiến, phép đối xứng
- trapezium (strip) estimate | ước lượng bằng các hình thang (các dải)
- gradient of a curve | hệ số góc của đường cong (của tiếp tuyến)
:::

Composite functions, iteration and algebraic proof usually appear near the end of Higher papers. Stay calm and set out each step clearly, because marks are split across each stage.

## Similar exercises

:::exercise
$f(x)=5-2x$ and $g(x)=x^2-3$.
a) Find $gf(1)$.
b) Find $fg(x)$ in its simplest form.
c) Find $f^{-1}(x)$.
d) Solve $f(x)=f^{-1}(x)$.

::hint
**What you need:** $gf(x)$ means apply $f$ first; for the inverse, make $x$ the subject of $y=f(x)$.

**Steps:**
1. a) Work out $f(1)$, then put the result into $g$.
2. c) Rearrange $y=5-2x$; d) set the two expressions equal and solve.

::solution
a) We apply $f$ first: $f(1)=5-2=3$. Then $g(3)=9-3=6$. So $gf(1)=6$.

b) We apply $g$ first and then $f$:
$$fg(x)=5-2\left(x^2-3\right)=5-2x^2+6=11-2x^2.$$

c) Let $y=5-2x$. Then $2x=5-y$, so $x=\dfrac{5-y}{2}$. Hence $f^{-1}(x)=\dfrac{5-x}{2}$.

d) We solve $5-2x=\dfrac{5-x}{2}$. Multiplying by $2$, we get $10-4x=5-x$, so $3x=5$ and $x=\dfrac53$.

So a) $6$; b) $11-2x^2$; c) $f^{-1}(x)=\dfrac{5-x}{2}$; d) $x=\dfrac53$.

**Answer.** a) $6$; b) $11-2x^2$; c) $f^{-1}(x)=\dfrac{5-x}{2}$; d) $x=\dfrac53$.
:::

:::exercise
Prove that $(n+5)^2-(n+1)^2$ is a multiple of $8$ for every integer $n$.

::hint
**What you need:** expand both brackets, simplify, and take out the factor $8$.

**Steps:**
1. Expand: $(n+5)^2=n^2+10n+25$ and $(n+1)^2=n^2+2n+1$.
2. Subtract and write the result as $8\times(\ldots)$.

::solution
Let $n$ be an integer. Expanding the brackets, we get
$$\begin{aligned}(n+5)^2-(n+1)^2&=\left(n^2+10n+25\right)-\left(n^2+2n+1\right)\\&=8n+24\\&=8(n+3).\end{aligned}$$

Since $n$ is an integer, $n+3$ is an integer, so $8(n+3)$ is a multiple of $8$.

So $(n+5)^2-(n+1)^2$ is a multiple of $8$ for every integer $n$.

**Answer.** $(n+5)^2-(n+1)^2=8(n+3)$, a multiple of $8$.
:::

:::exercise
Here are the first five terms of a quadratic sequence: $5$, $14$, $27$, $44$, $65$.
a) Find an expression for the $n$th term.
b) Which term of the sequence is equal to $152$?

::hint
**What you need:** half the second difference is the coefficient of $n^2$.

**Steps:**
1. Find the second differences ($4$), so the sequence starts with $2n^2$.
2. Subtract $2n^2$ and find the linear part; in b) solve a quadratic equation.

::solution
a) The first differences are $9$, $13$, $17$, $21$ and the second differences are all $4$, so the sequence starts with $2n^2$.

Subtracting $2n^2$, that is $2$, $8$, $18$, $32$, $50$, from the terms, we get $3$, $6$, $9$, $12$, $15$, which is $3n$. Hence the $n$th term is $2n^2+3n$.

b) We solve $2n^2+3n=152$, that is $2n^2+3n-152=0$. Factorising, we get
$$(2n+19)(n-8)=0,$$
so $n=8$ or $n=-9.5$. Since $n$ is a positive integer, $n=8$. Check: $2\times64+24=152$.

So $152$ is the $8$th term.

**Answer.** a) $2n^2+3n$; b) the $8$th term.
:::

:::exercise
a) Show that $x^3+x-3=0$ has a solution between $x=1$ and $x=2$.
b) Starting with $x_0=1$, use the iterative formula $x_{n+1}=\sqrt[3]{3-x_n}$ to find $x_1$, $x_2$ and $x_3$, each to $4$ decimal places.
c) The solution is $1.21$, correct to $2$ decimal places. Show that this is correct.

::hint
**What you need:** a change of sign shows there is a solution; keep full calculator values when iterating.

**Steps:**
1. Substitute $x=1$ and $x=2$ into $x^3+x-3$.
2. Iterate with the Ans key; in c) check $x=1.205$ and $x=1.215$.

::solution
a) When $x=1$, $x^3+x-3=1+1-3=-1$. When $x=2$, $x^3+x-3=8+2-3=7$. There is a change of sign, so there is a solution between $1$ and $2$.

b) Keeping full calculator values, we get
$$\begin{aligned}x_1&=\sqrt[3]{3-1}=\sqrt[3]{2}=1.2599\ldots\\x_2&=\sqrt[3]{3-1.2599\ldots}=1.2028\ldots\\x_3&=\sqrt[3]{3-1.2028\ldots}=1.2158\ldots\end{aligned}$$

So $x_1=1.2599$, $x_2=1.2028$, $x_3=1.2158$.

c) When $x=1.205$, $x^3+x-3=-0.045\ldots<0$. When $x=1.215$, $x^3+x-3=0.0086\ldots>0$. There is a change of sign, so the solution lies between $1.205$ and $1.215$.

So the solution is $1.21$, correct to $2$ decimal places.

**Answer.** a) $-1$ and $7$, a change of sign; b) $1.2599$, $1.2028$, $1.2158$; c) sign change between $1.205$ and $1.215$.
:::

:::exercise
The point $P(2, 6)$ lies on the circle $x^2+y^2=40$. Find the equation of the tangent to the circle at $P$, in the form $ax+by=c$.

::hint
**What you need:** the tangent is perpendicular to the radius $OP$.

**Steps:**
1. The gradient of $OP$ is $3$, so the tangent has gradient $-\dfrac13$.
2. Use $y-6=-\dfrac13(x-2)$ and clear the fraction.

::solution
First, $P$ lies on the circle, since $2^2+6^2=4+36=40$.

The gradient of the radius $OP$ is $\dfrac{6-0}{2-0}=3$. The tangent is perpendicular to $OP$, so its gradient is $-\dfrac13$.

The tangent passes through $P(2, 6)$, so
$$y-6=-\frac13(x-2).$$

Multiplying by $3$, we get $3y-18=-x+2$, so $x+3y=20$.

Check: $2+3\times6=20$.

So the tangent at $P$ is $x+3y=20$.

**Answer.** $x+3y=20$.
:::

## Application exercises

:::exercise
Water flows into a tank. The rate of flow is measured every $5$ minutes:

| Time (min) | $0$ | $5$ | $10$ | $15$ | $20$ |
|---|---|---|---|---|---|
| Rate (litres/min) | $0$ | $12$ | $18$ | $20$ | $14$ |

Use $4$ strips of equal width to estimate the amount of water that flows into the tank in these $20$ minutes.

::hint
**What you need:** the area under a rate–time graph is the total amount; each strip is a trapezium.

**Steps:**
1. Each strip has width $5$ minutes.
2. Add the four trapezium areas $\dfrac12\times5\times(\text{left}+\text{right})$.

::solution
The area under the graph of rate against time gives the amount of water. Each strip has width $5$, so the four trapezia have total area
$$\frac12\times5\times\big[(0+12)+(12+18)+(18+20)+(20+14)\big]=2.5\times114=285.$$

So about $285$ litres of water flow into the tank in $20$ minutes.

**Answer.** About $285$ litres.
:::

:::exercise
Minh shows a number trick to the class: "Think of a number. Add $3$ and square the result. Subtract the square of the number you first thought of. Subtract $9$, then divide by $6$. You get back the number you started with." Prove that the trick always works.

::hint
**What you need:** call the starting number $n$ and follow every instruction with algebra.

**Steps:**
1. Write $(n+3)^2-n^2-9$ and expand.
2. Divide by $6$.

::solution
Let $n$ be the number first thought of. Following the instructions, we get
$$\begin{aligned}(n+3)^2-n^2-9&=n^2+6n+9-n^2-9\\&=6n.\end{aligned}$$

Dividing by $6$ gives $\dfrac{6n}{6}=n$, the starting number.

So the trick gives back the original number, whatever number is chosen.

**Answer.** $\dfrac{(n+3)^2-n^2-9}{6}=n$ for every number $n$.
:::

:::exercise
The function $f(x)=1.8x+32$ changes a temperature of $x$ degrees Celsius into degrees Fahrenheit.
a) Work out $f(25)$ and explain what it means.
b) Find $f^{-1}(x)$ and explain what it does.
c) Find the temperature that has the same value on both scales.

::hint
**What you need:** an inverse function undoes the original; "the same value" means $f(x)=x$.

**Steps:**
1. Substitute $x=25$.
2. Make $x$ the subject of $y=1.8x+32$; then solve $1.8x+32=x$.

::solution
a) $f(25)=1.8\times25+32=45+32=77$. So $25$ °C is the same temperature as $77$ °F.

b) Let $y=1.8x+32$. Then $1.8x=y-32$, so $x=\dfrac{y-32}{1.8}$. Hence
$$f^{-1}(x)=\frac{x-32}{1.8},$$
which changes a temperature in degrees Fahrenheit into degrees Celsius.

c) We solve $1.8x+32=x$. Then $0.8x=-32$, so $x=-40$.

So $-40$ °C is the same as $-40$ °F.

**Answer.** a) $77$, so $25$ °C $=77$ °F; b) $f^{-1}(x)=\dfrac{x-32}{1.8}$; c) $-40$ degrees.
:::

:::exercise
a) Show that $x^2-6x+11=(x-3)^2+2$.
b) Hence describe fully the single transformation that maps the graph of $y=x^2$ onto the graph of $y=x^2-6x+11$.

::hint
**What you need:** if $f(x)=x^2$, then $(x-3)^2+2=f(x-3)+2$.

**Steps:**
1. Expand $(x-3)^2+2$.
2. Combine the horizontal and vertical translations into one vector.

::solution
a) Expanding, we get $(x-3)^2+2=x^2-6x+9+2=x^2-6x+11$, as required.

b) Let $f(x)=x^2$. Then $y=x^2-6x+11=f(x-3)+2$.

Replacing $x$ by $x-3$ moves the graph $3$ units to the right, and adding $2$ moves it $2$ units up.

So the transformation is the translation by the vector $\begin{pmatrix}3\\2\end{pmatrix}$, which takes the vertex $(0, 0)$ to $(3, 2)$.

**Answer.** a) shown by expanding; b) a translation by $\begin{pmatrix}3\\2\end{pmatrix}$.
:::

:::exercise Challenge
The tangent to the circle $x^2+y^2=25$ at the point $P(3, 4)$ meets the $x$-axis at $A$ and the $y$-axis at $B$. Work out the exact area of triangle $OAB$, where $O$ is the origin.

::hint
**What you need:** the tangent is perpendicular to $OP$; the triangle $OAB$ has a right angle at $O$.

**Steps:**
1. Find the tangent: gradient of $OP$ is $\dfrac43$, so the tangent has gradient $-\dfrac34$.
2. Find $A$ ($y=0$) and $B$ ($x=0$), then area $=\dfrac12\times OA\times OB$.

::solution
The gradient of $OP$ is $\dfrac43$, so the tangent at $P$ has gradient $-\dfrac34$. The tangent passes through $P(3, 4)$, so
$$y-4=-\frac34(x-3).$$

Multiplying by $4$, we get $4y-16=-3x+9$, so $3x+4y=25$.

When $y=0$, $x=\dfrac{25}{3}$, so $A\left(\dfrac{25}{3}, 0\right)$. When $x=0$, $y=\dfrac{25}{4}$, so $B\left(0, \dfrac{25}{4}\right)$.

Triangle $OAB$ has a right angle at $O$, so its area is
$$\frac12\times\frac{25}{3}\times\frac{25}{4}=\frac{625}{24}.$$

So the area of triangle $OAB$ is $\dfrac{625}{24}$ square units (about $26.0$).

**Answer.** $\dfrac{625}{24}$.
:::

## Mini test

:::quiz
::mc NB
$f(x)=2x+3$ and $g(x)=x^2$. The value of $fg(3)$ is
A. $81$
B. $18$
C. $21$
D. $9$
::key C
$g(3)=9$ first, then $f(9)=21$. Option A is $gf(3)$, done in the wrong order; B adds $f(3)$ and $g(3)$.

::mc TH
$f(x)=\dfrac{x-5}{4}$. The inverse function $f^{-1}(x)$ is
A. $4x+5$
B. $4x-5$
C. $\dfrac{x+5}{4}$
D. $\dfrac{4}{x-5}$
::key A
From $y=\dfrac{x-5}{4}$ we get $4y=x-5$, so $x=4y+5$. Option D is the reciprocal, not the inverse.

::mc TH
The curve $y=f(x)$ passes through the point $(3, 7)$. Which point must lie on the curve $y=f(x-2)$?
A. $(1, 7)$
B. $(3, 5)$
C. $(3, 9)$
D. $(5, 7)$
::key D
$f(x-2)$ moves the graph $2$ units to the right. Option A moves it the wrong way; B and C move it vertically.

::mc VD
The $n$th term of the sequence $2$, $9$, $20$, $35$, … is
A. $7n-5$
B. $2n^2+n-1$
C. $n^2+4n-3$
D. $4n^2-5n+3$
::key B
The second differences are $4$, so the sequence starts with $2n^2$; the remainder $0$, $1$, $2$, $3$ is $n-1$. Options A, C and D fit the first two terms but not the third.

::tf NB NB TH VD
Consider the circle $x^2+y^2=20$ and the point $P(2, 4)$. Decide whether each statement is true or false.
a) The radius of the circle is $20$.
b) The point $P$ lies on the circle.
c) The gradient of the radius $OP$ is $2$.
d) The tangent to the circle at $P$ has equation $x+2y=10$.
::key F T T T
a) False: the radius is $\sqrt{20}=2\sqrt5$. b) True: $4+16=20$. c) True: $\dfrac42=2$. d) True: the tangent has gradient $-\dfrac12$, so $y-4=-\dfrac12(x-2)$, which gives $x+2y=10$.

::sa TH
Using $x_{n+1}=\sqrt{2x_n+3}$ with $x_0=1$, find $x_2$ (give your answer to $1$ decimal place).
::key 2.7
$x_1=\sqrt5=2.236\ldots$ and $x_2=\sqrt{2\times2.236\ldots+3}=2.733\ldots\approx2.7$.

::sa VD
Use $4$ strips of width $1$ to estimate the area under the curve $y=x^2$ between $x=0$ and $x=4$.
::key 22
$\dfrac12\times1\times\big[(0+1)+(1+4)+(4+9)+(9+16)\big]=\dfrac12\times44=22$.
:::
