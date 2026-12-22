---
title: "Algebra: expressions, equations and graphs"
description: "GCSE Maths Higher: factorising quadratics, the quadratic formula, completing the square, simultaneous equations, inequalities and straight-line graphs."
minutes: 50
---

:::goals
- Expand products of brackets and factorise quadratic expressions, including those with $a\ne1$.
- Solve quadratic equations by factorising, by the formula and by completing the square.
- Solve simultaneous equations, including one linear and one quadratic equation.
- Solve inequalities and show them on a number line, find equations of straight lines $y=mx+c$ and recognise the shapes of common graphs.
:::

Two mobile phone plans: one costs £15 a month plus 4p a minute, the other £9 a month plus 10p a minute. Which is cheaper? It depends on how much you talk, and the exact point where the answer changes is the solution of an equation. Algebra is the tool that turns "it depends" into a precise answer.

On the GCSE Higher tier, algebra is the largest content area: Ofqual sets its weighting at $30\%$ of the marks, against $20\%$ on Foundation (checked on 21 December 2026 against [Ofqual's GCSE Mathematics conditions](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Most of it continues what you met in Vietnam in grades 8 and 9: [factorising](lesson:factorising-polynomials), [simultaneous equations](lesson:solving-simultaneous-equations), [quadratic equations](lesson:quadratic-equations) and the [gradient of a line](lesson:gradient-of-a-line). The skills connect: factorising solves equations, equations give the points where graphs meet, and graphs show at a glance what the algebra says.

## Expanding and factorising

To **expand** brackets, multiply every term in one bracket by every term in the other. With three brackets, expand two first, then multiply the result by the third.

To **factorise** $ax^2+bx+c$ when $a\ne1$, look for two numbers that multiply to $ac$ and add to $b$, split the middle term with them, and factorise in pairs. Why does this work? Splitting the middle term rewrites the expression as four terms that share factors in pairs, which is exactly what expanding two brackets would have produced.

Two special forms are worth recognising on sight: the **difference of two squares** $a^2-b^2=(a+b)(a-b)$, and perfect squares such as $x^2-6x+9=(x-3)^2$.

:::example Three brackets, and a quadratic with a ≠ 1
a) Expand and simplify $(x+2)(x-3)(2x+1)$. [3 marks]
b) Factorise $6x^2+x-12$. [2 marks]

**Solution.** a) We expand the first two brackets: $(x+2)(x-3)=x^2-x-6$.

Then we multiply by the third bracket:
$$\begin{aligned}(x^2-x-6)(2x+1)&=2x^3+x^2-2x^2-x-12x-6\\&=2x^3-x^2-13x-6.\end{aligned}$$

b) Here $ac=6\times(-12)=-72$. Two numbers with product $-72$ and sum $1$ are $9$ and $-8$. We split the middle term and factorise in pairs:
$$\begin{aligned}6x^2+9x-8x-12&=3x(2x+3)-4(2x+3)\\&=(2x+3)(3x-4).\end{aligned}$$

So a) $2x^3-x^2-13x-6$; b) $(2x+3)(3x-4)$.
:::

**Check.** Expanding $(2x+3)(3x-4)$ gives $6x^2-8x+9x-12=6x^2+x-12$. Checking a factorisation by expanding takes ten seconds and catches sign errors.

## Quadratic equations

There are three methods, and a good student chooses between them:

| Method | Best when | Gives |
|---|---|---|
| factorising | the quadratic factorises neatly | exact roots |
| quadratic formula $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ | the question asks for decimals | roots to any accuracy |
| completing the square $x^2+bx+c=\left(x+\dfrac b2\right)^2-\left(\dfrac b2\right)^2+c$ | the question asks for exact surd roots or the turning point | roots and turning point |

Completing the square is more than a method for solving. The form $(x-p)^2+q$ shows the **turning point** $(p, q)$ of the graph $y=x^2+bx+c$, because a square is never negative, so the smallest value $q$ comes when $x=p$.

:::example Completing the square
a) Write $x^2-6x+2$ in the form $(x-p)^2-q$. [2 marks]
b) Hence solve $x^2-6x+2=0$, giving your answers in surd form. [2 marks]
c) Write down the coordinates of the turning point of $y=x^2-6x+2$. [1 mark]

**Solution.** a) Half of $-6$ is $-3$, and $(x-3)^2=x^2-6x+9$. So
$$x^2-6x+2=(x-3)^2-9+2=(x-3)^2-7.$$

b) Using part a), the equation becomes $(x-3)^2=7$, so $x-3=\pm\sqrt7$.

Hence $x=3+\sqrt7$ or $x=3-\sqrt7$.

c) The smallest value of $(x-3)^2-7$ is $-7$, when $x=3$.

So a) $(x-3)^2-7$; b) $x=3\pm\sqrt7$; c) the turning point is $(3, -7)$.
:::

:::graph The graph of $y=x^2-6x+2$
alt: A U-shaped parabola with its lowest point at (3, -7), crossing the x-axis near 0.35 and 5.65, with the line of symmetry x = 3 dashed
x: -1..7
y: -8..10
shape: free
plot: x^2 - 6x + 2
vline: 3 ; dashed
point: (3, -7) "(3, -7)" right
point: (0.354, 0) "3 − √7" above-left
point: (5.646, 0) "3 + √7" above-right
:::

The graph shows what parts b) and c) mean: the curve crosses the $x$-axis at $3\pm\sqrt7$, which are about $0.35$ and $5.65$, and its lowest point sits on the line of symmetry $x=3$.

:::example The quadratic formula
Solve $2x^2-5x-4=0$. Give your answers correct to $2$ decimal places. [3 marks]

**Solution.** Here $a=2$, $b=-5$, $c=-4$. Substituting into the formula, we get
$$x=\frac{5\pm\sqrt{(-5)^2-4\times2\times(-4)}}{2\times2}=\frac{5\pm\sqrt{57}}{4}.$$

Since $\sqrt{57}\approx7.5498$, we have $x\approx\dfrac{12.5498}{4}\approx3.137$ or $x\approx\dfrac{-2.5498}{4}\approx-0.637$.

So $x=3.14$ or $x=-0.64$, correct to $2$ decimal places.
:::

## Simultaneous equations

For two linear equations, **elimination** is usually quickest: make the coefficients of one letter equal, then add or subtract. When one equation is quadratic, use **substitution**: make one letter the subject of the linear equation and substitute it into the quadratic. You get a quadratic equation in one letter, so there can be two solutions, and each $x$ needs its own $y$.

:::example Two linear equations
Solve the simultaneous equations
$$3x+2y=16,\qquad 5x-3y=14.$$
[3 marks]

**Solution.** We multiply the first equation by $3$ and the second by $2$, so that the $y$-terms become $6y$ and $-6y$:
$$9x+6y=48,\qquad 10x-6y=28.$$

Adding the two equations, we get $19x=76$, so $x=4$.

Substituting $x=4$ into $3x+2y=16$, we get $12+2y=16$, so $y=2$.

Check in the second equation: $5\times4-3\times2=14$. So $x=4$, $y=2$.
:::

:::example A line and a circle
Solve the simultaneous equations
$$x^2+y^2=25,\qquad y=x+1.$$
[5 marks]

**Solution.** *Understand.* The first equation is a circle with centre $(0, 0)$ and radius $5$; the second is a straight line. The solutions are the points where they meet.

*Plan.* Substitute $y=x+1$ into the circle equation to get a quadratic in $x$.

*Solve.* Substituting, we get
$$\begin{aligned}x^2+(x+1)^2&=25\\2x^2+2x+1&=25\\x^2+x-12&=0\\(x+4)(x-3)&=0.\end{aligned}$$

So $x=3$ or $x=-4$. Using $y=x+1$: when $x=3$, $y=4$; when $x=-4$, $y=-3$.

*Look back.* Check $(3, 4)$: $9+16=25$. Check $(-4, -3)$: $16+9=25$. Both points lie on the line too. The graph below confirms two crossing points; if the line had missed the circle, the quadratic would have had no real roots.

So the solutions are $x=3$, $y=4$ and $x=-4$, $y=-3$.
:::

:::graph The circle $x^2+y^2=25$ and the line $y=x+1$
alt: A circle of radius 5 centred at the origin and a straight line crossing it at (3, 4) and (-4, -3)
x: -7..7
y: -6..6
plot: sqrt(25 - x^2)
plot: -sqrt(25 - x^2)
plot: x + 1
point: (3, 4) "(3, 4)" right
point: (-4, -3) "(-4, -3)" left
:::

## Inequalities and graphs

An inequality is solved like an equation, with one extra rule: **multiplying or dividing by a negative number reverses the sign**. For example, from $-2x<6$ we get $x>-3$. On a number line, a filled circle means the end value is included ($\le$ or $\ge$) and an open circle means it is not ($<$ or $>$).

A straight line has equation $y=mx+c$, where $m$ is the **gradient** (the change in $y$ for each $1$ across) and $c$ is the **$y$-intercept**. Through two points $(x_1, y_1)$ and $(x_2, y_2)$, the gradient is $m=\dfrac{y_2-y_1}{x_2-x_1}$.

:::example A double inequality
Solve $-7<2x+3\le9$ and list the integer values of $x$ that satisfy it. [3 marks]

**Solution.** We subtract $3$ from all three parts, then divide all three by $2$ (a positive number, so the signs stay the same):
$$-10<2x\le6,\qquad -5<x\le3.$$

The integers greater than $-5$ and at most $3$ are $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$.

So the solution is $-5<x\le3$, and there are $8$ integer values.
:::

:::graph The inequality $-5<x\le3$ on a number line
alt: A number line with a segment from -5 to 3, with an open circle at -5 and a filled circle at 3
x: -7..5
y: -1..1
segment: (-5, 0) (3, 0)
open: (-5, 0) "-5" below
point: (3, 0) "3" below
:::

:::example The equation of a line
The line $L$ passes through $A(1, 5)$ and $B(4, -1)$.
a) Find an equation of $L$ in the form $y=mx+c$. [3 marks]
b) Does the point $C(-2, 11)$ lie on $L$? Give a reason. [1 mark]

**Solution.** a) The gradient is
$$m=\frac{-1-5}{4-1}=\frac{-6}{3}=-2.$$

So $y=-2x+c$. Substituting $A(1, 5)$, we get $5=-2+c$, so $c=7$. Hence $L$ has equation $y=-2x+7$.

b) When $x=-2$, $y=-2\times(-2)+7=11$. This is the $y$-coordinate of $C$.

So $L$ is $y=-2x+7$, and $C$ lies on $L$.
:::

GCSE also expects you to recognise the shapes of graphs: straight lines $y=mx+c$, quadratics (a U or ∩ shape), cubics such as $y=x^3$ (an S shape), reciprocals $y=\dfrac kx$ (two separate branches that never touch the axes) and exponentials $y=k^x$ (passing through $(0, 1)$ and growing ever faster).

:::graph A graph to recognise
alt: An S-shaped curve through the origin that crosses the x-axis at -2, 0 and 2, rising on the left, falling between about -1.15 and 1.15, then rising again
x: -3..3
y: -6..6
shape: free
plot: x^3 - 4x
point: (-2, 0) "-2" above-left
point: (2, 0) "2" below-right
:::

:::example Recognising a graph
The graph above crosses the $x$-axis at $-2$, $0$ and $2$. Which of these could be its equation?
A. $y=x^2-4$
B. $y=x^3-4x$
C. $y=\dfrac4x$
D. $y=2^x$

**Solution.** The curve has the S shape of a cubic, so it cannot be a quadratic (A), a reciprocal graph (C) or an exponential graph (D).

Moreover $x^3-4x=x(x-2)(x+2)$, which is $0$ at $x=-2$, $0$, $2$, matching the graph.

So the answer is **B**. Option A also passes through $(\pm2, 0)$, but it is a U-shaped parabola through $(0, -4)$.
:::

:::warning Common traps
- **Dividing an inequality by a negative number** without reversing the sign: $-2x<6$ gives $x>-3$, not $x<-3$.
- **Losing a solution.** Dividing both sides of $x^2=5x$ by $x$ loses $x=0$. Factorise instead: $x(x-5)=0$.
- **Signs in the formula.** With $b=-5$, $-b$ is $+5$ and $b^2$ is $+25$. Write the substitution in full.
- **Completing the square with $a\ne1$.** Take out the factor $a$ first; $2x^2-12x$ is $2\left[(x-3)^2-9\right]$, not $(x-3)^2-9$.
- **One linear and one quadratic.** Each $x$-value needs its own $y$-value; write the answers as pairs.
- **Gradient upside down.** It is change in $y$ over change in $x$, not the other way round.
:::

:::tip Fast checks
- Expand your factorised answer, or substitute your roots back into the equation.
- For simultaneous equations, check the solution in the equation you did **not** use to find the last letter.
- The sum of the roots of $ax^2+bx+c=0$ is $-\dfrac ba$: for $2x^2-5x-4=0$ it is $2.5$, and indeed $3.137+(-0.637)=2.5$.
- On the calculator paper, many calculators solve quadratics and pairs of linear equations directly: use this to check, but still show the method.
:::

:::terms
- expand / factorise | khai triển / phân tích thành nhân tử
- difference of two squares | hiệu hai bình phương
- quadratic formula | công thức nghiệm của phương trình bậc hai
- completing the square | đưa về dạng bình phương đúng
- turning point, line of symmetry | đỉnh (điểm cực trị), trục đối xứng
- simultaneous equations | hệ phương trình
- elimination / substitution | phương pháp cộng đại số / phương pháp thế
- inequality, integer values | bất phương trình, các giá trị nguyên
- gradient, $y$-intercept | hệ số góc, tung độ gốc
- cubic / reciprocal / exponential graph | đồ thị hàm bậc ba / hàm nghịch đảo / hàm mũ
:::

At Higher tier, algebra carries about three tenths of the marks, so every hour of practice here is well spent. Show every step, because examiners give method marks even when the final answer is wrong.

## Similar exercises

:::exercise
a) Factorise $3x^2-10x-8$.
b) Hence solve $3x^2-10x-8=0$.

::hint
**What you need:** two numbers with product $ac=-24$ and sum $b=-10$.

**Steps:**
1. Find the numbers ($-12$ and $2$) and split the middle term.
2. Factorise in pairs, then set each bracket equal to $0$.

::solution
a) Here $ac=3\times(-8)=-24$. Two numbers with product $-24$ and sum $-10$ are $-12$ and $2$. Splitting the middle term, we get
$$3x^2-12x+2x-8=3x(x-4)+2(x-4)=(3x+2)(x-4).$$

b) From a), $(3x+2)(x-4)=0$, so $3x+2=0$ or $x-4=0$.

Hence $x=-\dfrac23$ or $x=4$.

**Answer.** a) $(3x+2)(x-4)$; b) $x=-\dfrac23$ or $x=4$.
:::

:::exercise
a) Write $x^2+8x+5$ in the form $(x+p)^2-q$.
b) Hence solve $x^2+8x+5=0$, giving your answers in surd form.
c) Write down the turning point of $y=x^2+8x+5$.

::hint
**What you need:** $(x+4)^2=x^2+8x+16$.

**Steps:**
1. Write $x^2+8x=(x+4)^2-16$ and add $5$.
2. Solve $(x+4)^2=11$; read the turning point from the completed square.

::solution
a) Half of $8$ is $4$, and $(x+4)^2=x^2+8x+16$. So
$$x^2+8x+5=(x+4)^2-16+5=(x+4)^2-11.$$

b) The equation becomes $(x+4)^2=11$, so $x+4=\pm\sqrt{11}$, that is $x=-4\pm\sqrt{11}$.

c) The smallest value $-11$ occurs when $x=-4$, so the turning point is $(-4, -11)$.

**Answer.** a) $(x+4)^2-11$; b) $x=-4\pm\sqrt{11}$; c) $(-4, -11)$.
:::

:::exercise
Solve $3x^2+2x-7=0$. Give your answers correct to $2$ decimal places.

::hint
**What you need:** $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$ with $a=3$, $b=2$, $c=-7$.

**Steps:**
1. Work out $b^2-4ac=88$.
2. Find both roots and round at the end.

::solution
Here $a=3$, $b=2$, $c=-7$, so $b^2-4ac=4+84=88$. Substituting into the formula, we get
$$x=\frac{-2\pm\sqrt{88}}{6}.$$

Since $\sqrt{88}\approx9.3808$, we have $x\approx\dfrac{7.3808}{6}\approx1.230$ or $x\approx\dfrac{-11.3808}{6}\approx-1.897$.

So $x=1.23$ or $x=-1.90$, correct to $2$ decimal places.

**Answer.** $x=1.23$ or $x=-1.90$.
:::

:::exercise
Solve the simultaneous equations $x^2+y^2=13$ and $y=2x-1$.

::hint
**What you need:** substitution, then a quadratic in $x$.

**Steps:**
1. Substitute $y=2x-1$ to get $5x^2-4x-12=0$.
2. Factorise, then find the $y$-value for each $x$.

::solution
Substituting $y=2x-1$ into $x^2+y^2=13$, we get
$$\begin{aligned}x^2+(2x-1)^2&=13\\5x^2-4x+1&=13\\5x^2-4x-12&=0\\(5x+6)(x-2)&=0.\end{aligned}$$

So $x=2$ or $x=-\dfrac65$.

When $x=2$, $y=2\times2-1=3$. When $x=-\dfrac65$, $y=-\dfrac{12}{5}-1=-\dfrac{17}{5}$.

So the solutions are $x=2$, $y=3$ and $x=-\dfrac65$, $y=-\dfrac{17}{5}$.

**Answer.** $(2, 3)$ and $\left(-\dfrac65, -\dfrac{17}{5}\right)$.
:::

:::exercise
Solve $-3\le4x+5<17$ and list the integer values of $x$ that satisfy it.

::hint
**What you need:** do the same operation to all three parts.

**Steps:**
1. Subtract $5$ from each part.
2. Divide each part by $4$, then list the integers.

::solution
Subtracting $5$ from all three parts, we get $-8\le4x<12$.

Dividing by $4$ (positive, so the signs stay), we get $-2\le x<3$.

The integers in this range are $-2$, $-1$, $0$, $1$, $2$.

So the solution is $-2\le x<3$, with integer values $-2$, $-1$, $0$, $1$, $2$.

**Answer.** $-2\le x<3$; integers $-2$, $-1$, $0$, $1$, $2$.
:::

## Application exercises

:::exercise
Plan A costs £15 a month plus £0.04 per minute of calls. Plan B costs £9 a month plus £0.10 per minute.
a) Write a formula for the monthly cost $C$ (in pounds) of each plan for $m$ minutes.
b) For how many minutes do the two plans cost the same?
c) Dũng uses about $150$ minutes a month. Which plan should Dũng choose?

::hint
**What you need:** each plan is a straight line $C=$ fixed charge $+$ rate $\times m$.

**Steps:**
1. Write both formulae and set them equal.
2. Work out both costs for $m=150$.

::solution
a) Plan A: $C=15+0.04m$. Plan B: $C=9+0.10m$.

b) The plans cost the same when
$$15+0.04m=9+0.10m,\quad\text{so}\quad 6=0.06m,\quad m=100.$$

c) For $150$ minutes, plan A costs $15+0.04\times150=21$ pounds and plan B costs $9+0.10\times150=24$ pounds.

So the plans cost the same at $100$ minutes, and for $150$ minutes plan A is cheaper by £3.

**Answer.** a) $C=15+0.04m$, $C=9+0.10m$; b) $100$ minutes; c) plan A (£21 against £24).
:::

:::exercise
A rectangular patio is $(2x+1)$ metres long and $(x-1)$ metres wide. Its area is $20$ m$^2$.
a) Show that $2x^2-x-21=0$.
b) Find the length and the width of the patio.

::hint
**What you need:** area $=$ length $\times$ width; lengths must be positive.

**Steps:**
1. Expand $(2x+1)(x-1)=20$ and rearrange.
2. Factorise, reject the value that gives a negative width.

::solution
a) The area is $(2x+1)(x-1)=2x^2-x-1$. Setting this equal to $20$, we get $2x^2-x-1=20$, so $2x^2-x-21=0$, as required.

b) Here $ac=-42$; the numbers $-7$ and $6$ have product $-42$ and sum $-1$. So
$$2x^2-7x+6x-21=x(2x-7)+3(2x-7)=(2x-7)(x+3)=0.$$

So $x=3.5$ or $x=-3$. The width $x-1$ must be positive, so $x=3.5$.

Then the length is $2\times3.5+1=8$ m and the width is $3.5-1=2.5$ m. Check: $8\times2.5=20$.

**Answer.** Length $8$ m, width $2.5$ m.
:::

:::exercise
At a museum, $3$ adult tickets and $2$ child tickets cost £48. $2$ adult tickets and $5$ child tickets cost £54. Find the cost of one adult ticket and one child ticket.

::hint
**What you need:** let $a$ and $c$ be the prices in pounds; eliminate one letter.

**Steps:**
1. Write $3a+2c=48$ and $2a+5c=54$.
2. Multiply to make the $a$-coefficients equal, subtract, then substitute back.

::solution
Let $a$ be the price of an adult ticket and $c$ the price of a child ticket, in pounds. We have
$$3a+2c=48,\qquad 2a+5c=54.$$

Multiplying the first equation by $2$ and the second by $3$, we get $6a+4c=96$ and $6a+15c=162$.

Subtracting, $11c=66$, so $c=6$. Substituting into $3a+2c=48$, we get $3a=36$, so $a=12$.

Check: $2\times12+5\times6=54$. So an adult ticket costs £12 and a child ticket costs £6.

**Answer.** Adult £12, child £6.
:::

:::exercise
A ball is thrown upwards. Its height after $t$ seconds is $h=20t-5t^2$ metres. For how long is the ball higher than $15$ metres?

::hint
**What you need:** a quadratic inequality; sketch the graph to see which side you need.

**Steps:**
1. Write $20t-5t^2>15$ and rearrange to $t^2-4t+3<0$.
2. Factorise, find the roots, and choose the values between them.

::solution
We need $20t-5t^2>15$. Rearranging and dividing by $5$, we get $5t^2-20t+15<0$, so
$$t^2-4t+3<0,\quad\text{that is}\quad (t-1)(t-3)<0.$$

The graph of $y=(t-1)(t-3)$ is a U shape crossing the axis at $t=1$ and $t=3$, so it is negative between them: $1<t<3$.

So the ball is above $15$ metres from $t=1$ to $t=3$, that is for $2$ seconds.

**Answer.** $2$ seconds (for $1<t<3$).
:::

:::exercise Challenge
The line $y=3-x$ meets the curve $y=x^2-2x-3$ at the points $P$ and $Q$.
a) Find the coordinates of $P$ and $Q$.
b) Find the exact length of $PQ$.

::hint
**What you need:** set the two expressions for $y$ equal; the distance between two points is $\sqrt{(\Delta x)^2+(\Delta y)^2}$.

**Steps:**
1. Solve $x^2-2x-3=3-x$.
2. Find the $y$-values, then use Pythagoras for the length.

::solution
a) At the points of intersection,
$$x^2-2x-3=3-x,\quad\text{so}\quad x^2-x-6=0,\quad (x-3)(x+2)=0.$$

So $x=3$ or $x=-2$. Using $y=3-x$: when $x=3$, $y=0$; when $x=-2$, $y=5$. So $P(3, 0)$ and $Q(-2, 5)$.

b) The changes in $x$ and $y$ are $-5$ and $5$. By Pythagoras' theorem,
$$PQ=\sqrt{(-5)^2+5^2}=\sqrt{50}=5\sqrt2.$$

So $P(3, 0)$, $Q(-2, 5)$ and $PQ=5\sqrt2$.

**Answer.** a) $(3, 0)$ and $(-2, 5)$; b) $5\sqrt2$.
:::

## Mini test

:::quiz
::mc NB
$x^2-49$ factorises as
A. $(x-7)^2$
B. $(x+7)(x-7)$
C. $(x-49)(x+1)$
D. $x(x-49)$
::key B
A difference of two squares: $x^2-7^2=(x+7)(x-7)$.

::mc TH
The gradient of the line $2y=6x-5$ is
A. $6$
B. $-5$
C. $3$
D. $-2.5$
::key C
Dividing by $2$ gives $y=3x-2.5$. Option A forgets to divide by $2$; D is the $y$-intercept.

::mc TH
$x^2-8x+13$ written in completed square form is
A. $(x-4)^2+3$
B. $(x-8)^2-51$
C. $(x+4)^2-3$
D. $(x-4)^2-3$
::key D
$(x-4)^2=x^2-8x+16$, and $16-3=13$.

::mc VD
The solutions of $2x^2+3x-2=0$ are
A. $x=\dfrac12$ or $x=-2$
B. $x=-\dfrac12$ or $x=2$
C. $x=1$ or $x=-2$
D. $x=2$ or $x=-1$
::key A
$2x^2+3x-2=(2x-1)(x+2)$. Option B has both signs wrong.

::tf NB TH TH VD
Consider the curve $y=x^2-2x-8$. Decide whether each statement is true or false.
a) The curve crosses the $y$-axis at $(0, 8)$.
b) The curve crosses the $x$-axis at $x=4$ and $x=-2$.
c) The turning point of the curve is $(1, -9)$.
d) $x^2-2x-8<0$ for $-2<x<4$.
::key F T T T
a) False: when $x=0$, $y=-8$. b) True: $(x-4)(x+2)=0$. c) True: $y=(x-1)^2-9$. d) True: the U-shaped curve is below the axis between its roots.

::sa TH
Find the largest integer $x$ such that $4x-7<2x+5$.
::key 5
$2x<12$, so $x<6$; the largest integer is $5$.

::sa TH
Solve the simultaneous equations $2x+y=11$ and $x-y=1$. Give the value of $x$.
::key 4
Adding the equations gives $3x=12$, so $x=4$ (and $y=3$).
:::
