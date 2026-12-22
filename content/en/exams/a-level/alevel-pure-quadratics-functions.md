---
title: "Pure Mathematics: quadratics and functions"
description: "A-level Pure Mathematics: completing the square, the discriminant, inequalities, lines meeting curves, composite and inverse functions."
minutes: 45
---

:::goals
- Complete the square and read off the turning point and the range of a quadratic.
- Use the discriminant to decide how many real roots an equation has.
- Solve quadratic inequalities and find when a line meets, touches or misses a curve.
- Find composite and inverse functions and state their domains.
:::

Throw a ball and watch it rise, slow down and fall. Its path is a parabola, and two questions come naturally: how high does it go, and for how long is it above a certain height? Quadratics answer both. In A-level Pure Mathematics they are everywhere: on their own in the first questions of a paper, and hidden inside longer questions about curves, tangents and functions. Once you can move a quadratic into the form that answers the question, many harder problems become a few lines of algebra.

## Completing the square

:::theorem Completed square form
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+c-\frac{b^2}{4a}.$$
If $a>0$, the minimum value is $c-\dfrac{b^2}{4a}$, reached at $x=-\dfrac{b}{2a}$. The turning point is $\left(-\dfrac{b}{2a}, c-\dfrac{b^2}{4a}\right)$.
:::

Why does this help? A square can never be negative, so $a(x-p)^2+q$ with $a>0$ is smallest exactly when the bracket is zero. The form hands you the turning point, the range and the line of symmetry at once.

:::example Turning point and range
Let $f(x)=2x^2-12x+23$, $x\in\mathbb{R}$.
a) Express $f(x)$ in the form $a(x+b)^2+c$. [3 marks]
b) Hence state the coordinates of the turning point and the range of $f$. [2 marks]

**Solution.** a) Take out the factor $2$ from the first two terms: $f(x)=2\left(x^2-6x\right)+23$.

Complete the square inside the bracket: $x^2-6x=(x-3)^2-9$.

So $f(x)=2\left[(x-3)^2-9\right]+23=2(x-3)^2+5$.

b) Since $2(x-3)^2\ge0$, the smallest value of $f(x)$ is $5$, at $x=3$.

So the turning point is a minimum at $(3, 5)$, and the range is $f(x)\ge5$.
:::

:::graph The graph of $y=2x^2-12x+23$ with its minimum point
alt: A parabola opening upwards with its lowest point at (3, 5) and the line of symmetry x = 3 dashed
x: -1..7
y: -1..25
shape: free
plot: 2x^2 - 12x + 23
vline: 3 ; dashed
point: (3, 5) "(3, 5)" below-right
:::

## The discriminant

For $ax^2+bx+c=0$, the number $b^2-4ac$ decides how many real roots there are:

| $b^2-4ac$ | real roots | the graph of $y=ax^2+bx+c$ |
|---|---|---|
| $>0$ | two distinct | crosses the $x$-axis twice |
| $=0$ | one repeated | touches the $x$-axis |
| $<0$ | none | does not meet the $x$-axis |

Questions often hide an unknown constant $k$ in the coefficients. The discriminant then becomes an equation or an inequality in $k$.

:::example A condition on k
Find the set of values of $k$ for which the equation $x^2+kx+k+3=0$ has two distinct real roots. [4 marks]

**Solution.** Here $a=1$, $b=k$, $c=k+3$. Two distinct real roots need $b^2-4ac>0$:
$$k^2-4(k+3)>0\iff k^2-4k-12>0\iff (k-6)(k+2)>0.$$

The critical values are $k=-2$ and $k=6$. The expression is a positive quadratic in $k$, so it is positive outside the roots.

So $k<-2$ or $k>6$.
:::

## Quadratic inequalities and lines meeting curves

To solve a quadratic inequality, find the critical values, then think of the graph. A positive quadratic is below the axis between its roots and above it outside them. A quick sketch saves you from the most common mistake: writing the wrong side.

A line and a curve meet where their equations are equal. Substituting the line into the curve gives a quadratic, and its discriminant tells you whether the line crosses the curve, is a **tangent** to it, or misses it.

:::example Solving an inequality
Solve $2x^2-5x-3<0$. [3 marks]

**Solution.** Factorise: $2x^2-5x-3=(2x+1)(x-3)$. The critical values are $x=-\dfrac12$ and $x=3$.

The graph of $y=(2x+1)(x-3)$ is a parabola opening upwards, so it is below the $x$-axis between the roots.

So $-\dfrac12<x<3$.
:::

:::example A tangent line
The line $y=x+k$ is a tangent to the curve $y=x^2-3x+5$. Find the value of $k$ and the coordinates of the point where the line touches the curve. [5 marks]

**Solution.** At the points of intersection, $x^2-3x+5=x+k$, that is $x^2-4x+5-k=0$.

The line is a tangent, so this equation has one repeated root: $(-4)^2-4\cdot1\cdot(5-k)=0$, which gives $16-20+4k=0$, so $k=1$.

With $k=1$ the equation is $x^2-4x+4=0$, that is $(x-2)^2=0$, so $x=2$ and $y=2+1=3$.

So $k=1$ and the line touches the curve at $(2, 3)$.
:::

## Composite and inverse functions

$fg(x)$ means $f\big(g(x)\big)$: apply $g$ first, then $f$. The order matters, and $fg$ is usually different from $gf$. The inverse $f^{-1}$ undoes $f$. It exists only when $f$ is one-one, and the domain of $f^{-1}$ is the range of $f$. Its graph is the reflection of the graph of $f$ in the line $y=x$.

To find $f^{-1}(x)$: write $y=f(x)$, make $x$ the subject, then swap the letters.

:::example Composite and inverse
The functions $f$ and $g$ are defined by $f(x)=3x-1$, $x\in\mathbb{R}$, and $g(x)=\dfrac{2}{x+1}$, $x\ne-1$.
a) Find $fg(1)$. [2 marks]
b) Find $f^{-1}(x)$. [2 marks]
c) Solve $gf(x)=\dfrac12$. [3 marks]

**Solution.** a) $g(1)=\dfrac{2}{1+1}=1$, so $fg(1)=f(1)=3\cdot1-1=2$.

b) Let $y=3x-1$. Then $x=\dfrac{y+1}{3}$, so $f^{-1}(x)=\dfrac{x+1}{3}$.

c) $gf(x)=g(3x-1)=\dfrac{2}{3x-1+1}=\dfrac{2}{3x}$, with $x\ne0$. Solving $\dfrac{2}{3x}=\dfrac12$ gives $3x=4$, so $x=\dfrac43$.
:::

:::warning Common traps
- **Forgetting the factor $a$** when completing the square: $2x^2-12x+23$ is not $(x-3)^2+5$.
- **The wrong side of an inequality.** Sketch the parabola before you write the answer.
- **Dividing by an expression in $k$** when solving a discriminant inequality: factorise instead, because dividing by a negative number reverses the sign.
- **Order in a composite.** $fg(x)$ means $g$ first.
- **Domain of an inverse.** It is the range of the original function, not "all real numbers" by default.
Everyone trips over at least one of these the first time. Keep coming back to the ball we started with: the completed square tells you its highest point, and an inequality tells you how long it stays up.
:::

:::tip Check with a quick sketch or a calculator
After completing the square, expand your answer back in your head: it should give the original quadratic. On a calculator paper, a graph of the function confirms the turning point and the solution set of an inequality in seconds.
:::

:::terms
- completing the square | phương pháp đưa về bình phương đúng
- turning point, line of symmetry | đỉnh (điểm cực trị), trục đối xứng
- discriminant | biệt thức (delta)
- real roots, repeated root | nghiệm thực, nghiệm kép
- quadratic inequality | bất phương trình bậc hai
- tangent | tiếp tuyến
- composite function | hàm hợp
- inverse function, one-one | hàm ngược, đơn ánh
- domain, range | tập xác định, tập giá trị
:::

Completing the square gives you the vertex, the line of symmetry and the maximum or minimum in a few lines. With composite and inverse functions, watch the domain so you do not miss a condition.

## Similar exercises

:::exercise Minimum value from the completed square
a) Write $x^2+8x+10$ in the form $(x+a)^2+b$. [2 marks]
b) Hence state the minimum value of $x^2+8x+10$ and the value of $x$ at which it occurs. [2 marks]

::hint
**What you need:** half of $8$ is $4$, and $(x+4)^2=x^2+8x+16$.

**Steps:**
1. Write $x^2+8x=(x+4)^2-16$.
2. Add $10$.

::solution
a) We have $x^2+8x=(x+4)^2-16$.

Hence $x^2+8x+10=(x+4)^2-16+10=(x+4)^2-6$.

b) Since $(x+4)^2\ge0$ for all $x$, we have $(x+4)^2-6\ge-6$, with equality when $x+4=0$, that is $x=-4$.

So the minimum value is $-6$, which occurs at $x=-4$.

**Answer.** a) $(x+4)^2-6$; b) minimum $-6$ at $x=-4$.
:::

:::exercise Equal roots
Find the values of $k$ for which the equation $2x^2+kx+8=0$ has equal roots, and find the root in each case. [5 marks]

::hint
**What you need:** equal roots means $b^2-4ac=0$.

**Steps:**
1. Solve $k^2-4\cdot2\cdot8=0$.
2. Substitute each value of $k$ back and factorise.

::solution
Here $a=2$, $b=k$, $c=8$. The equation has equal roots when $b^2-4ac=0$:
$$k^2-4\cdot2\cdot8=0\iff k^2=64\iff k=8\ \text{or}\ k=-8.$$

If $k=8$: $2x^2+8x+8=2(x+2)^2=0$, so the root is $x=-2$.

If $k=-8$: $2x^2-8x+8=2(x-2)^2=0$, so the root is $x=2$.

So $k=8$ gives the root $x=-2$, and $k=-8$ gives the root $x=2$.

**Answer.** $k=8$, root $-2$; $k=-8$, root $2$.
:::

:::exercise A quadratic inequality
Solve the inequality $x^2-x-12\ge0$. [3 marks]

::hint
**What you need:** $x^2-x-12=(x-4)(x+3)$.

**Steps:**
1. Find the critical values.
2. Sketch the parabola and choose the parts on or above the $x$-axis.

::solution
Factorise: $x^2-x-12=(x-4)(x+3)$. The critical values are $x=-3$ and $x=4$.

The graph of $y=(x-4)(x+3)$ is a parabola opening upwards that crosses the $x$-axis at $x=-3$ and $x=4$. It is on or above the axis outside the interval between the roots, including the roots themselves.

So the solution is $x\le-3$ or $x\ge4$.

**Answer.** $x\le-3$ or $x\ge4$.
:::

:::exercise A line touching a curve
The line $y=2x+c$ is a tangent to the curve $y=x^2+4x+7$. Find the value of $c$ and the point of contact. [5 marks]

::hint
**What you need:** substitute to get $x^2+2x+7-c=0$; a tangent gives a repeated root.

::solution
At the points of intersection, $x^2+4x+7=2x+c$, that is
$$x^2+2x+7-c=0.$$

The line is a tangent, so the discriminant is zero:
$$2^2-4\cdot1\cdot(7-c)=0\iff4-28+4c=0\iff c=6.$$

With $c=6$ the equation becomes $x^2+2x+1=0$, that is $(x+1)^2=0$, so $x=-1$.

Then $y=2\cdot(-1)+6=4$. Check on the curve: $(-1)^2+4\cdot(-1)+7=4$.

So $c=6$ and the point of contact is $(-1, 4)$.

**Answer.** $c=6$; $(-1, 4)$.
:::

:::exercise fg and gf
The functions $f$ and $g$ are defined for all real $x$ by $f(x)=2x+1$ and $g(x)=x^2$.
a) Find expressions for $fg(x)$ and $gf(x)$. [2 marks]
b) Solve $fg(x)=gf(x)$. [3 marks]
c) Find $f^{-1}(x)$. [2 marks]

::hint
**What you need:** $fg(x)=f\big(x^2\big)$ and $gf(x)=(2x+1)^2$.

::solution
a) We have $fg(x)=f\big(x^2\big)=2x^2+1$ and $gf(x)=g(2x+1)=(2x+1)^2=4x^2+4x+1$.

b) Setting them equal:
$$2x^2+1=4x^2+4x+1\iff2x^2+4x=0\iff2x(x+2)=0.$$

Hence $x=0$ or $x=-2$.

c) Let $y=2x+1$. Then $x=\dfrac{y-1}{2}$, so $f^{-1}(x)=\dfrac{x-1}{2}$, $x\in\mathbb{R}$.

So $fg(x)=gf(x)$ when $x=0$ or $x=-2$, and $f^{-1}(x)=\dfrac{x-1}{2}$.

**Answer.** a) $2x^2+1$, $4x^2+4x+1$; b) $x=0$ or $x=-2$; c) $\dfrac{x-1}{2}$.
:::

## Application exercises

:::exercise A ball in the air
A ball is thrown upwards. Its height, in metres, $t$ seconds after it is thrown is modelled by $h=2+12t-5t^2$.
a) By completing the square, find the greatest height of the ball and the time at which it is reached. [4 marks]
b) Find for how long the ball is more than $6$ metres above the ground. [4 marks]

::hint
**What you need:** $h=-5\left(t^2-2.4t\right)+2$.

**Steps:**
1. Complete the square inside the bracket.
2. For part b), solve $2+12t-5t^2>6$.

::solution
a) We have
$$h=-5\left(t^2-2.4t\right)+2=-5\left[(t-1.2)^2-1.44\right]+2=-5(t-1.2)^2+9.2.$$

Since $-5(t-1.2)^2\le0$, the greatest value of $h$ is $9.2$, reached when $t=1.2$.

b) The ball is more than $6$ m high when $2+12t-5t^2>6$, that is $5t^2-12t+4<0$.

Factorise: $5t^2-12t+4=(5t-2)(t-2)$, with critical values $t=0.4$ and $t=2$. This positive quadratic is negative between its roots, so $0.4<t<2$.

The length of this interval is $2-0.4=1.6$ seconds.

So the greatest height is $9.2$ m after $1.2$ s, and the ball is above $6$ m for $1.6$ s.

**Answer.** a) $9.2$ m at $t=1.2$ s; b) $1.6$ s.
:::

:::exercise A garden with enough space
A rectangular garden has a perimeter of $26$ m and one side of length $x$ m. The area must be at least $40$ m². Find the possible values of $x$. [5 marks]

::hint
**What you need:** the other side is $13-x$, so the area is $x(13-x)$.

::solution
Let $x$ (m) be the length of one side, $0<x<13$. The perimeter is $26$ m, so the adjacent side is $13-x$ (m).

The area condition is
$$x(13-x)\ge40\iff x^2-13x+40\le0\iff(x-5)(x-8)\le0.$$

The critical values are $x=5$ and $x=8$, and the positive quadratic is on or below zero between them: $5\le x\le8$. These values satisfy $0<x<13$.

So the side $x$ must be between $5$ m and $8$ m inclusive.

**Answer.** $5\le x\le8$.
:::

:::exercise Where a function meets its inverse
The function $f$ is defined by $f(x)=(x-2)^2+1$ for $x\ge2$.
a) State the range of $f$. [1 mark]
b) Find $f^{-1}(x)$ and state its domain. [3 marks]
c) Solve the equation $f(x)=f^{-1}(x)$. [4 marks]

::hint
**What you need:** the graphs of $f$ and $f^{-1}$ are reflections in $y=x$, so here they meet on the line $y=x$.

**Steps:**
1. Solve $(x-2)^2+1=x$.
2. Keep only the root with $x\ge2$.

::solution
a) For $x\ge2$, $(x-2)^2\ge0$, so $f(x)\ge1$. The range is $f(x)\ge1$.

b) Let $y=(x-2)^2+1$ with $x\ge2$. Then $(x-2)^2=y-1$ and, since $x-2\ge0$, $x-2=\sqrt{y-1}$. Hence
$$f^{-1}(x)=2+\sqrt{x-1},$$
with domain $x\ge1$ (the range of $f$).

c) The function $f$ is increasing on its domain, so its graph meets the graph of $f^{-1}$ on the line $y=x$. Solve $f(x)=x$:
$$(x-2)^2+1=x\iff x^2-5x+5=0\iff x=\frac{5\pm\sqrt5}{2}.$$

Now $\dfrac{5-\sqrt5}{2}\approx1.38<2$ is outside the domain, while $\dfrac{5+\sqrt5}{2}\approx3.62\ge2$ is accepted.

So the only solution is $x=\dfrac{5+\sqrt5}{2}$.

**Answer.** a) $f(x)\ge1$; b) $f^{-1}(x)=2+\sqrt{x-1}$, $x\ge1$; c) $x=\dfrac{5+\sqrt5}{2}$.
:::

:::exercise The best price
A shop buys a phone case for $6$ dollars. If it sells each case at $p$ dollars, it expects to sell $200-10p$ cases a week.
a) Show that the weekly profit, in dollars, is $P=-10p^2+260p-1200$. [2 marks]
b) By completing the square, find the selling price that gives the greatest profit, and the greatest profit. [4 marks]

::hint
**What you need:** profit $=$ (profit per case) $\times$ (number of cases) $=(p-6)(200-10p)$.

::solution
a) Each case gives a profit of $p-6$ dollars, and $200-10p$ cases are sold. Hence
$$P=(p-6)(200-10p)=200p-10p^2-1200+60p=-10p^2+260p-1200.$$

b) Completing the square:
$$P=-10\left(p^2-26p\right)-1200=-10\left[(p-13)^2-169\right]-1200=-10(p-13)^2+490.$$

Since $-10(p-13)^2\le0$, the greatest value of $P$ is $490$, when $p=13$. At this price the shop sells $200-130=70$ cases.

So the shop should charge $13$ dollars per case, for a greatest weekly profit of $490$ dollars.

**Answer.** $13$ dollars; $490$ dollars.
:::

:::exercise Challenge: a line that misses the curve
Find the set of values of $k$ for which the line $y=kx-2$ does not meet the curve $y=x^2+1$. [5 marks]

::hint
**What you need:** substitute to get $x^2-kx+3=0$; "does not meet" means no real roots.

::solution
At any point of intersection, $x^2+1=kx-2$, that is
$$x^2-kx+3=0.$$

The line does not meet the curve when this equation has no real roots, that is when the discriminant is negative:
$$k^2-4\cdot1\cdot3<0\iff k^2<12\iff-2\sqrt3<k<2\sqrt3.$$

So the line does not meet the curve when $-2\sqrt3<k<2\sqrt3$.

**Answer.** $-2\sqrt3<k<2\sqrt3$.
:::

:::quiz
::mc TH
How many real roots does the equation $3x^2-4x+2=0$ have?
A. $2$
B. $0$
C. $1$
D. infinitely many
::key B
$b^2-4ac=16-24=-8<0$, so there are no real roots.

::mc NB
Which of these is equal to $x^2-6x+11$ for all $x$?
A. $(x-3)^2+2$
B. $(x+3)^2+2$
C. $(x-3)^2-2$
D. $(x-6)^2+11$
::key A
$(x-3)^2=x^2-6x+9$, and $9+2=11$.

::mc TH
Given $f(x)=x+4$ and $g(x)=3x$, find $fg(2)$.
A. $18$
B. $9$
C. $10$
D. $24$
::key C
$g(2)=6$, then $f(6)=10$. The value $18$ is $gf(2)$.

::mc TH
Which set of values satisfies $x^2<9$?
A. $x<3$
B. $x>-3$
C. $x<-3$ or $x>3$
D. $-3<x<3$
::key D
$x^2-9=(x-3)(x+3)<0$ between the roots.

::tf TH TH VD VD
Let $f(x)=x^2-4x+7$.
a) The minimum value of $f(x)$ is $3$.
b) The equation $f(x)=0$ has two distinct real roots.
c) The line $y=3$ is a tangent to the curve $y=f(x)$.
d) The range of $f$ is $f(x)\ge2$.
::key T F T F
$f(x)=(x-2)^2+3$. a) True. b) False: $16-28<0$. c) True: the line touches at the minimum point $(2, 3)$. d) False: the range is $f(x)\ge3$.

::sa VD
Find the positive value of $k$ for which $x^2+kx+16=0$ has equal roots.
::key 8
$k^2-64=0$ and $k>0$, so $k=8$.

::sa TH
Given $f(x)=5x-3$, find $f^{-1}(7)$.
::key 2
$f^{-1}(x)=\dfrac{x+3}{5}$, so $f^{-1}(7)=2$.
:::
