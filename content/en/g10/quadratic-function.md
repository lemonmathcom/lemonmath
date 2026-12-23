---
title: The quadratic function
description: Learn the function y=ax²+bx+c, its parabola, vertex and axis of symmetry, table of variations, maximum and minimum, translations and real-life uses.
minutes: 30
---

:::goals
- Recognise a quadratic function, and find the vertex, the axis of symmetry and which way the parabola opens.
- Sketch the graph and draw the table of variations.
- Find a maximum or a minimum, and find the formula of a function from given data.
- Use the form $y=a(x-p)^2+q$ and solve problems about thrown objects, areas and profit.
:::

:::guess
You throw a ball straight up, and its height after $t$ seconds is $h=-5t^2+20t$ metres. When is it highest: after $1$, $2$ or $4$ seconds?
::reveal
After $2$ seconds, at a height of $20$ m. The ball lands again at $t=4$, and the top is exactly halfway, at $t=-\dfrac{20}{2\cdot(-5)}=2$. The graph of height against time is a parabola, and its vertex is the first thing this lesson helps you find.
:::

A farmer has $40$ m of netting for a rectangular chicken run beside a straight wall. The side along the wall needs no netting. What length and width would give the chickens the most space?

You might be picturing a square. But if the farmer extends the side along the wall, only the opposite side needs extra netting. How does that affect the best way to divide up the netting? We can test our guess with the graph of a quadratic function.

## The function $y=ax^2+bx+c$

Try a few ways of dividing the netting. If each side perpendicular to the wall measures $x$ m, that leaves $40-2x$ m for the side parallel to the wall. The area is $S=x(40-2x)$. Here are some possible values:

| $x$ (m) | $5$ | $8$ | $10$ | $12$ | $15$ |
|---|---|---|---|---|---|
| $S$ (m²) | $150$ | $192$ | $200$ | $192$ | $150$ |

The area rises and then falls, and the values are **symmetric** about $x=10$: $S(8)=S(12)$, $S(5)=S(15)$. It looks as if $x=10$ gives the largest area. But "looks as if" is not quite enough: perhaps $x=9.5$ or $x=10.3$ does even better? Expanding, $S=-2x^2+40x$: a quadratic expression in $x$. To be sure, we need to understand what the graphs of such functions look like.

:::definition Quadratic function
A **quadratic function** is a function of the form
$$y=ax^2+bx+c,\qquad a\ne0.$$
Its domain is $\mathbb{R}$ and its graph is a **parabola**. Let $\Delta=b^2-4ac$.
- The **vertex** is $I\left(-\dfrac{b}{2a},\ -\dfrac{\Delta}{4a}\right)$.
- The **axis of symmetry** is the vertical line $x=-\dfrac{b}{2a}$.
- If $a>0$, the parabola **opens upwards** and the vertex is its lowest point. If $a<0$, it **opens downwards** and the vertex is its highest point.
:::

**Why is the vertex there?** The formula looks a little fussy, but it comes from something you already know: completing the square.
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}.$$
The square $\left(x+\frac{b}{2a}\right)^2$ is never negative and is $0$ only when $x=-\frac{b}{2a}$. If $a>0$, then $y\ge-\frac{\Delta}{4a}$, with equality at $x=-\frac{b}{2a}$; if $a<0$, then $y\le-\frac{\Delta}{4a}$. Two values of $x$ at the same distance from $-\frac{b}{2a}$ give the same $y$, so the graph is symmetric about the line $x=-\frac{b}{2a}$. That is also why the chicken-run table above is symmetric about $x=10$.

The sign of $a$ tells you whether the parabola opens up or down; the size $|a|$ tells you whether it is "narrow" or "wide": the larger $|a|$, the steeper the two arms. The three graphs below show it.

:::graph Parabolas $y=x^2$, $y=-x^2$ and $y=\frac12x^2$
alt: Three parabolas through the origin: y=x^2 opening upwards, y=-x^2 opening downwards and the wider y=0.5x^2 opening upwards
x: -4..4
y: -5..5
plot: x^2
plot: -x^2
plot: 0.5*x^2
:::

To see with your own eyes what each coefficient does, try the graph below. On a computer or phone, press **Explore this graph** and drag the three sliders: $a$ turns the arms up or down and opens or closes them, $c$ moves the whole graph up and down, and the vertex $I$ always follows the formula $x_I=-\frac{b}{2a}$. Drag $a$ to $0$ and the graph is no longer a parabola but the straight line $y=bx+c$, and the vertex disappears.

:::graph Drag the sliders $a$, $b$, $c$ to see how the parabola $y=ax^2+bx+c$ changes
alt: The parabola y=x^2-2x-3 opening upwards with vertex I(1, -4); on the website, sliders change a, b and c and the vertex I moves with them
x: -5..5
y: -6..6
slider: a = 1 ; -3..3 ; 0.25
slider: b = -2 ; -6..6 ; 0.5
slider: c = -3 ; -5..5 ; 0.5
plot: a*x^2 + b*x + c
point: (-b/(2a), c - b^2/(4a)) "I" below
:::

## Sketching a parabola

Drawing a parabola does not need lots of points. A few well-chosen ones are enough, and symmetry gives you the rest. To sketch $y=ax^2+bx+c$: (1) find the vertex; (2) draw the axis of symmetry; (3) find where the graph meets the axes ($x=0$ gives $y=c$; $y=0$ gives the roots, if any); (4) use the symmetry about the axis.

Let us go through all four steps together for a parabola that opens upwards.

:::example A parabola opening upwards
Find the vertex, the axis of symmetry and the points on the axes, and sketch $y=x^2-4x+3$.

**Solution.** Here $a=1>0$, so the parabola opens upwards. Find $\Delta$ and then the vertex:

$$\Delta=16-12=4,\qquad x_I=-\frac{-4}{2\cdot1}=2,\qquad y_I=-\frac{4}{4\cdot1}=-1.$$

On the $y$-axis: $x=0$ gives $y=3$. On the $x$-axis: $x^2-4x+3=(x-1)(x-3)=0$ gives $x=1$ or $x=3$.

So the vertex is $I(2, -1)$, the axis is $x=2$, and the graph meets the $y$-axis at $(0, 3)$ and the $x$-axis at $(1, 0)$, $(3, 0)$. The function has minimum value $-1$ at $x=2$.

**Check.** The two roots $1$ and $3$ are at the same distance from the axis $x=2$, as symmetry requires.
:::

:::graph $y=x^2-4x+3$
alt: A parabola opening upwards with vertex (2, -1), crossing the x-axis at 1 and 3 and the y-axis at 3, with the dashed axis of symmetry x=2
x: -1..5
y: -2..6
plot: x^2 - 4x + 3
vline: 2 ; dashed
point: (2, -1) "I(2, -1)" below
point: (1, 0) "1" above-left
point: (3, 0) "3" above-right
point: (0, 3) "3" left
:::

### Table of variations

The graph gives us a picture; the table of variations squeezes that picture into one line: where the function goes down, where it goes up, and how low the bottom is. For $y=x^2-4x+3$ ($a>0$):

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | decreasing | $-1$ | increasing | $+\infty$ |

For $a>0$: decreasing on $\left(-\infty, -\frac{b}{2a}\right)$, increasing on $\left(-\frac{b}{2a}, +\infty\right)$, minimum $-\frac{\Delta}{4a}$. For $a<0$ it is the other way round and $-\frac{\Delta}{4a}$ is the maximum.

Now turn the parabola upside down. When $a<0$ the vertex is no longer the bottom but the highest point, and the going-up and going-down parts swap places too.

:::example A parabola opening downwards
Find the vertex, where the function increases and decreases, and the maximum of $y=-x^2+2x+3$.

**Solution.** Here $a=-1<0$, so the parabola opens downwards and the vertex is its highest point:

$$\Delta=4+12=16,\qquad x_I=-\frac{2}{2\cdot(-1)}=1,\qquad y_I=-\frac{16}{4\cdot(-1)}=4.$$

The graph meets the $y$-axis at $(0, 3)$; solving $-x^2+2x+3=0$ gives $x=-1$ or $x=3$.

So the vertex is $I(1, 4)$; the function is increasing on $(-\infty, 1)$, decreasing on $(1, +\infty)$, and has maximum value $4$ at $x=1$.
:::

:::graph $y=-x^2+2x+3$
alt: A parabola opening downwards with vertex (1, 4), crossing the x-axis at -1 and 3 and the y-axis at 3
x: -2..4
y: -2..6
plot: -x^2 + 2x + 3
vline: 1 ; dashed
point: (1, 4) "I(1, 4)" above
point: (-1, 0) "-1" below-left
point: (3, 0) "3" below-right
point: (0, 3) "3" left
:::

## Finding the formula

So far we have gone from the formula to the graph. A problem can also go the other way: we know three points on the parabola and want the formula back. There are three unknowns $a$, $b$, $c$, so we need three points, each giving one equation.

:::example A parabola through three points
Find the quadratic function whose graph passes through $A(0, 5)$, $B(1, 2)$ and $C(3, 2)$.

**Solution.** Let $y=ax^2+bx+c$ and substitute each point. The point $A$ gives $c=5$ at once; the other two give:

$$\begin{cases}a+b+5=2\\9a+3b+5=2\end{cases}\iff\begin{cases}a+b=-3\\3a+b=-1.\end{cases}$$

Subtracting: $2a=2$, so $a=1$ and $b=-4$. The function is $y=x^2-4x+5$.

**Check.** $B$ and $C$ have the same $y$-coordinate $2$, so the axis of symmetry is $x=\frac{1+3}{2}=2$; indeed $-\frac{b}{2a}=\frac{4}{2}=2$.
:::

## Translations: $y=a(x-p)^2+q$

Remember the completed square from the start of the lesson. It gives $ax^2+bx+c=a(x-p)^2+q$ with $p=-\frac{b}{2a}$ and $q=-\frac{\Delta}{4a}$. So **the vertex is $(p, q)$**. The graph is the parabola $y=ax^2$ moved $p$ units to the right and $q$ units up (left or down if the number is negative). In other words, all parabolas with the same $a$ have exactly the same shape; they differ only in where the vertex sits.

:::graph $y=2x^2$ moved to $y=2(x-1)^2+3$
alt: The parabola y=2x^2 drawn dashed, and the same parabola moved one unit right and three units up, with vertex (1, 3)
x: -3..4
y: -1..9
plot: 2x^2 ; dashed
plot: 2(x - 1)^2 + 3
point: (1, 3) "(1, 3)" below-right
:::

To make sure the two points of view agree, expand: $2(x-1)^2+3=2x^2-4x+5$, and the vertex formula gives $x_I=\frac{4}{4}=1$, $y_I=2-4+5=3$: indeed $(1, 3)$.

## Applications

Whenever a question asks for the "highest", "largest" or "smallest" and the quantity is quadratic, think of the vertex straight away. We start with a ball thrown upwards: it rises more and more slowly, pauses for a moment, then falls.

:::example A thrown ball
A ball is thrown upwards. Its height in metres after $t$ seconds is $h(t)=-5t^2+20t+1.5$. Find the greatest height, and when the ball reaches the ground (to $0.01$ of a second).

**Solution.** The coefficient $a=-5<0$, so $h$ is largest at the vertex:

$$t_I=-\frac{20}{2\cdot(-5)}=2,\qquad h(2)=-20+40+1.5=21.5.$$

The ball reaches the ground when $h=0$, that is $5t^2-20t-1.5=0$:

$$t=\frac{20\pm\sqrt{400+30}}{10}=\frac{20\pm\sqrt{430}}{10}.$$

Time must be positive, so we keep $t=\frac{20+\sqrt{430}}{10}\approx4.07$. So the ball is highest, at $21.5$ m, after $2$ seconds and reaches the ground after about $4.07$ seconds.
:::

:::graph Height of the ball
alt: A downward parabola starting at height 1.5 at t=0, reaching 21.5 at t=2 and coming back to 0 near t=4.07
x: 0..5
y: -2..24
plot: -5x^2 + 20x + 1.5 ; 0..4.07
point: (2, 21.5) "(2, 21.5)" above
:::

Now we have all the tools to answer the chicken-run question from the start, and this time for certain, with no "looks as if".

:::example Largest area
The farmer has $40$ m of netting to fence a rectangular run against a wall. Find the dimensions that give the largest area.

**Solution.** Let the two sides perpendicular to the wall be $x$ m; the remaining side is $40-2x>0$, so $0<x<20$. The area is a quadratic function with $a=-2<0$:

$$S(x)=x(40-2x)=-2x^2+40x,\qquad x_I=-\frac{40}{2\cdot(-2)}=10,\qquad S(10)=200.$$

The value $x=10$ lies in $(0, 20)$, so it can be used. The run should be $10$ m wide (the two sides perpendicular to the wall) and $20$ m long (the side parallel to the wall); the largest area is $200$ m².

**Check.** This agrees with the table at the start: $S(10)=200$ is more than $S(8)=S(12)=192$.
:::

:::warning Common mistakes
None of these is hard, yet they are exactly where people slip when rushing. Read them slowly once now, and they will be much easier to spot next time.
- **Dropping the minus sign in the vertex.** Wrong: for $y=x^2-4x+3$, $x_I=\frac{b}{2a}=-2$. Right: $x_I=-\frac{b}{2a}=2$.
- **Saying "minimum" when $a<0$.** For $y=-x^2+2x+3$ the vertex gives the **maximum** $4$; the function has no minimum. Check the sign of $a$ first.
- **Forgetting the condition on the variable in a real-life problem.** For the chicken run we need $0<x<20$; if the vertex were outside that interval, it could not be used.
- **Reading the translated form with the wrong sign.** Wrong: $y=2(x-1)^2+3$ has vertex $(-1, 3)$. Right: the vertex is $(1, 3)$, because $(x-1)^2=0$ when $x=1$.
:::

## Key terms

:::terms
- quadratic function | hàm số bậc hai
- parabola | parabol
- vertex | đỉnh
- axis of symmetry | trục đối xứng
- discriminant | biệt thức $\Delta$ (delta)
- table of variations | bảng biến thiên
- minimum value | giá trị nhỏ nhất
- maximum value | giá trị lớn nhất
- translation | phép tịnh tiến
:::

## Summary

- $y=ax^2+bx+c$ ($a\ne0$): the graph is a parabola with vertex $\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right)$ and axis $x=-\frac{b}{2a}$.
- $a>0$: opens upwards, minimum at the vertex. $a<0$: opens downwards, maximum at the vertex.
- Sketch: vertex, axis, points on the two axes, symmetry; summarise with a table of variations.
- Three known points: substitute and solve a system for $a$, $b$, $c$.
- $y=a(x-p)^2+q$ has vertex $(p, q)$: a translation of $y=ax^2$.
- Real-life problems: build the function, find the vertex, check the condition on the variable.

The largest run measures $10$ m by $20$ m. The vertex of the parabola $S=-2x^2+40x$ confirms what the table only suggested. Next time you need a maximum or minimum, see if you can write the quantity as a quadratic and check whether its vertex lies in the allowed domain.

## Practice

Each exercise reminds you what you need and gives some steps to start. Have a go yourself first, and do sketch the parabola on paper; once your hand is used to it, your eye will spot the vertex quickly. Then open the solution and compare.

**A question to start with.** Which line through the vertex divides the parabola into two mirror images? How can you write its equation using the horizontal coordinate of the vertex?

:::exercise
Find the vertex, the axis of symmetry and the points where the parabola $y=x^2-6x+5$ meets the $x$-axis.

::hint
**What you need:** the vertex has $x$-coordinate $-\dfrac{b}{2a}$; the points on the $x$-axis are the roots of $y=0$.

**Steps:**
1. Find $x_I$, then substitute to get $y_I$.
2. Solve $x^2-6x+5=0$.

::solution
The parabola $y=x^2-6x+5$ has $a=1$, $b=-6$, $c=5$.

The $x$-coordinate of the vertex is $x_I=-\dfrac{b}{2a}=-\dfrac{-6}{2\cdot1}=3$. Substituting $x=3$ into the function, we get
$$y_I=3^2-6\cdot3+5=9-18+5=-4.$$

Hence the vertex is $I(3, -4)$ and the axis of symmetry is the line $x=3$.

Points on the $x$-axis: put $y=0$, which gives the equation $x^2-6x+5=0$. Factorising:
$$x^2-6x+5=(x-1)(x-5)=0.$$

Hence $x=1$ or $x=5$.

So the parabola has vertex $I(3, -4)$, axis of symmetry $x=3$, and meets the $x$-axis at the two points $(1, 0)$ and $(5, 0)$.

**Answer.** Vertex $(3, -4)$; axis $x=3$; meets the $x$-axis at $(1, 0)$ and $(5, 0)$.
:::

:::exercise
Find the minimum value of $y=3x^2-12x+7$ and the value of $x$ where it occurs.

::hint
**What you need:** when $a>0$, the minimum is at the vertex.

**Steps:**
1. Check the sign of $a$.
2. Find the $x$-coordinate of the vertex and the value there.

::solution
The function $y=3x^2-12x+7$ has $a=3$, $b=-12$, $c=7$. Since $a=3>0$, the parabola opens upwards, so the function attains its minimum at the vertex.

The $x$-coordinate of the vertex is $x_I=-\dfrac{b}{2a}=-\dfrac{-12}{2\cdot3}=2$.

Substituting $x=2$ into the function, we get
$$y(2)=3\cdot2^2-12\cdot2+7=12-24+7=-5.$$

So the minimum value of the function is $-5$, attained at $x=2$.

**Answer.** The minimum is $-5$, at $x=2$.
:::

:::exercise
Draw the table of variations of $y=-x^2+4x$ and give its maximum.

::hint
**What you need:** when $a<0$, the function increases to the left of the vertex and decreases to the right.

**Steps:**
1. Find the vertex.
2. Fill in the table: $-\infty$ at both ends, the vertex value in the middle.

::solution
The function $y=-x^2+4x$ has $a=-1$, $b=4$, $c=0$. Since $a=-1<0$, the parabola opens downwards: the function is increasing to the left of the vertex, decreasing to the right of it, and attains its maximum at the vertex.

Coordinates of the vertex: $x_I=-\dfrac{b}{2a}=-\dfrac{4}{2\cdot(-1)}=2$ and
$$y_I=-2^2+4\cdot2=-4+8=4.$$

Since $a<0$, we have $y\to-\infty$ as $x\to-\infty$ and as $x\to+\infty$. The table of variations is:

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | increasing | $4$ | decreasing | $-\infty$ |

So the function is increasing on $(-\infty, 2)$, decreasing on $(2, +\infty)$, and its maximum is $4$ at $x=2$.

**Answer.** Increasing on $(-\infty, 2)$, decreasing on $(2, +\infty)$; the maximum is $4$ at $x=2$.
:::

:::exercise
Find the quadratic function whose graph passes through $A(0, 1)$, $B(1, 0)$ and $C(2, 3)$.

::hint
**What you need:** a point $(x_0, y_0)$ is on the graph when $y_0=ax_0^2+bx_0+c$.

**Steps:**
1. Use $A$ to find $c$.
2. Substitute $B$, $C$ to get a system of two equations in $a$, $b$.

::solution
Let the required quadratic function be $y=ax^2+bx+c$ with $a\neq0$.

The graph passes through $A(0, 1)$, so $a\cdot0^2+b\cdot0+c=1$, which gives $c=1$.

The graph passes through $B(1, 0)$, so $a+b+c=0$. Substituting $c=1$, we get $a+b=-1$.

The graph passes through $C(2, 3)$, so $4a+2b+c=3$. Substituting $c=1$, we get $4a+2b=2$, that is $2a+b=1$.

We obtain the system
$$\begin{cases}a+b=-1\\2a+b=1.\end{cases}$$

Subtracting the first equation from the second, we get $a=2$. Substituting into $a+b=-1$ gives $b=-3$. The value $a=2\neq0$ is acceptable.

Check: $A$: $y(0)=1$; $B$: $y(1)=2-3+1=0$; $C$: $y(2)=8-6+1=3$.

So the required function is $y=2x^2-3x+1$.

**Answer.** $y=2x^2-3x+1$.
:::

:::exercise
Consider the function $y=-2x^2+4x+1$. Is each claim true or false?

a) The parabola opens downwards.
b) The vertex of the parabola is $(1, 3)$.
c) The function is increasing on $(1, +\infty)$.
d) The graph meets the $y$-axis at $(0, 1)$.

::hint
**What you need:** the sign of $a$ tells which way the parabola opens; when $a<0$, the function decreases to the right of the vertex.

**Steps:**
1. Look at the sign of $a$ and find the vertex.
2. Substitute $x=0$ to find the point on the $y$-axis.

::solution
The function $y=-2x^2+4x+1$ has $a=-2$, $b=4$, $c=1$.

a) **True.** Since $a=-2<0$, the parabola opens downwards.

b) **True.** The $x$-coordinate of the vertex is $x_I=-\dfrac{4}{2\cdot(-2)}=1$, and the $y$-coordinate is
$$y_I=-2\cdot1^2+4\cdot1+1=3.$$
So the vertex of the parabola is $(1, 3)$.

c) **False.** Since $a<0$, the function is increasing on $(-\infty, 1)$ and decreasing on $(1, +\infty)$. For instance $y(1)=3$ is greater than $y(2)=-2\cdot4+8+1=1$, so the function decreases as $x$ goes from $1$ to $2$.

d) **True.** The graph meets the $y$-axis when $x=0$, and then $y=-2\cdot0^2+4\cdot0+1=1$. The intersection point is $(0, 1)$.

So statements a), b), d) are true; statement c) is false.

**Answer.** a) True; b) True; c) False; d) True.
:::

:::exercise
A ball is kicked up from the ground; its height after $t$ seconds is $h(t)=-5t^2+10t$ (metres). Find the greatest height and when the ball comes back to the ground.

::hint
**What you need:** $a<0$, so the maximum is at the vertex; the ball is on the ground when $h(t)=0$ with $t>0$.

**Steps:**
1. Find $t_I$ and $h(t_I)$.
2. Factorise $h(t)$ to solve $h(t)=0$.

::solution
The height of the ball after $t$ seconds ($t\ge0$) is $h(t)=-5t^2+10t$ (metres).

Greatest height: since $a=-5<0$, $h(t)$ attains its maximum at the vertex. We have
$$t_I=-\frac{10}{2\cdot(-5)}=1,\qquad h(1)=-5\cdot1^2+10\cdot1=5.$$

When the ball comes back to the ground: we solve $h(t)=0$, that is
$$-5t^2+10t=-5t(t-2)=0.$$

Hence $t=0$ or $t=2$. The value $t=0$ is the moment the ball is kicked, not the moment it returns; therefore $t=2$.

So the greatest height of the ball is $5$ m, reached at $t=1$ second, and the ball is back on the ground at $t=2$ seconds.

**Answer.** Greatest height $5$ m (at $t=1$ second); back on the ground at $t=2$ seconds.
:::

:::exercise
A shop buys shirts at $50$ thousand dong each. If it sells them at $x$ thousand dong each ($50\le x\le150$), it sells $300-2x$ shirts a month. At what price, in thousand dong, should the shop sell a shirt to make the largest monthly profit?

::hint
**What you need:** profit = (selling price − cost price) × number sold; a quadratic function with $a<0$ is largest at the vertex.

**Steps:**
1. Write $P(x)=(x-50)(300-2x)$ and expand.
2. Find the $x$-coordinate of the vertex and check that it lies in $[50, 150]$.

::solution
Let $x$ (thousand dong) be the selling price of one shirt, $50\le x\le150$, and let $P(x)$ (thousand dong) be the monthly profit.

Each shirt gives a profit of $x-50$ thousand dong, and $300-2x$ shirts are sold each month (for $x\le150$ we have $300-2x\ge0$). Therefore
$$\begin{aligned}P(x)&=(x-50)(300-2x)\\&=300x-2x^2-15\,000+100x\\&=-2x^2+400x-15\,000.\end{aligned}$$

This is a quadratic function with $a=-2<0$, so $P(x)$ attains its maximum at the vertex, where
$$x_I=-\frac{400}{2\cdot(-2)}=100.$$

The value $x=100$ lies in $[50, 150]$, so it satisfies the condition.

Check: for $x=100$ the shop sells $300-2\cdot100=100$ shirts, with a profit of $100-50=50$ thousand dong on each, so $P(100)=100\cdot50=5000$ thousand dong.

So the shop should sell a shirt for $100$ thousand dong to make the largest monthly profit, which is then $5000$ thousand dong.

**Answer.** $100$.
:::

:::exercise
(Revisiting the scalar product.) The parabola $y=x^2-4x+3$ meets the $x$-axis at $A(1, 0)$, $B(3, 0)$ and has vertex $I$. Prove that triangle $IAB$ is a right-angled isosceles triangle with the right angle at $I$.

::hint
**What you need:** two vectors are perpendicular when their scalar product (dot product) is $0$; the length of $(x, y)$ is $\sqrt{x^2+y^2}$.

**Steps:**
1. Find the vertex $I$.
2. Compute $\overrightarrow{IA}\cdot\overrightarrow{IB}$, $IA$ and $IB$.

::solution
The parabola $y=x^2-4x+3$ has $a=1$, $b=-4$, $c=3$. The $x$-coordinate of the vertex is $x_I=-\dfrac{-4}{2\cdot1}=2$ and the $y$-coordinate is $y_I=2^2-4\cdot2+3=-1$. Hence $I(2, -1)$.

With $A(1, 0)$ and $B(3, 0)$, we have
$$\overrightarrow{IA}=(1-2, 0-(-1))=(-1, 1),\qquad \overrightarrow{IB}=(3-2, 0-(-1))=(1, 1).$$

The scalar product of the two vectors is
$$\overrightarrow{IA}\cdot\overrightarrow{IB}=(-1)\cdot1+1\cdot1=0.$$

Hence $\overrightarrow{IA}\perp\overrightarrow{IB}$, that is, triangle $IAB$ has a right angle at $I$.

The lengths of the two legs are
$$IA=\sqrt{(-1)^2+1^2}=\sqrt2,\qquad IB=\sqrt{1^2+1^2}=\sqrt2.$$

Therefore $IA=IB$.

So triangle $IAB$ has a right angle at $I$ and $IA=IB$, hence it is a right-angled isosceles triangle with the right angle at $I$.

**Answer.** Triangle $IAB$ has a right angle at $I$ and $IA=IB=\sqrt2$, so it is right-angled and isosceles at $I$.
:::

:::exercise Challenge
A gate has the shape of a parabola, $8$ m wide at the ground and $6$ m high at the top. A lorry $3$ m wide drives through the middle of the gate. What is the greatest height of the lorry's cargo box that can pass? (Round to $0.01$ m.)

::hint
**What you need:** choose axes with the $y$-axis as the axis of symmetry of the gate and the $x$-axis on the ground; the parabola is $y=ax^2+6$.

**Steps:**
1. The feet of the gate are $(\pm4, 0)$; substitute to find $a$.
2. The lorry is in the middle, so the edges of its cargo box are at $x=\pm1.5$; find $y$ there.

::solution
Choose a coordinate system $Oxy$ whose origin $O$ is the midpoint of the base of the gate on the ground, with the $x$-axis along the ground and the $y$-axis through the top of the gate (unit: metre).

The gate is $8$ m wide at the ground, so its two feet have $x$-coordinates $\pm4$; the top of the gate is $6$ m high, so the vertex of the parabola is $(0, 6)$. Hence the parabola has the form $y=ax^2+6$ and passes through the point $(4, 0)$.

Substituting $(4, 0)$ gives $0=16a+6$, so $a=-\dfrac38$. The gate therefore has equation
$$y=-\frac38x^2+6,\qquad -4\le x\le4.$$

The lorry is $3$ m wide and drives through the middle of the gate, so the two edges of its cargo box have $x$-coordinates $x=\pm1.5$. The height of the gate at these edges is
$$y(1.5)=-\frac38\cdot1.5^2+6=-\frac38\cdot2.25+6=6-0.84375=5.15625.$$

Since the parabola opens downwards, the gate gets lower as we move away from the $y$-axis; so within the width of the lorry the gate is lowest at the two edges. The cargo box must be lower than the gate at the two edges, that is lower than $5.15625$ m.

This is an upper limit for the height of the cargo box, so we round down to $0.01$ m, getting $5.15$ m (rounding up to $5.16$ m would exceed the limit).

So the cargo box must be lower than $5.15625$ m, that is at most about $5.15$ m, for the lorry to pass through the gate.

**Answer.** Lower than $5.15625$ m, so at most about $5.15$ m.
:::

:::exercise Challenge
Find $a$ and $b$ given that the parabola $y=ax^2+bx+2$ has vertex $I(2, -2)$.

::hint
**What you need:** the vertex has $x$-coordinate $-\dfrac{b}{2a}$; the vertex lies on the graph.

**Steps:**
1. From $-\dfrac{b}{2a}=2$ get $b=-4a$.
2. Substitute $x=2$, $y=-2$ into the function and solve.

::solution
The parabola $y=ax^2+bx+2$ with $a\neq0$ has vertex $I(2, -2)$.

The $x$-coordinate of the vertex is $2$, so $-\dfrac{b}{2a}=2$, which gives $b=-4a$.

The vertex $I(2, -2)$ lies on the graph, so $a\cdot2^2+b\cdot2+2=-2$, that is $4a+2b=-4$. Substituting $b=-4a$, we get
$$4a-8a=-4,\ \text{that is}\ -4a=-4.$$

Hence $a=1$ (which satisfies $a\neq0$) and $b=-4a=-4$.

Check: for $a=1$, $b=-4$ we have $y=x^2-4x+2=(x-2)^2-2$, whose vertex is $(2, -2)$.

So $a=1$ and $b=-4$.

**Answer.** $a=1$, $b=-4$.
:::

## Mini test

:::warmup
? Does the graph of $y=x^2-4x+3$ open upwards or downwards?
= Upwards, since $a=1>0$.
? What is the $x$-coordinate of the vertex of $y=x^2-4x+3$?
= $x=-\dfrac{b}{2a}=\dfrac{4}{2}=2$.
? Where does $y=x^2-4x+3$ cross the $y$-axis?
= At $(0, 3)$: put $x=0$ to get $y=3$.
:::

:::quiz
::mc NB
The vertex of the parabola $y=2x^2-8x+5$ is
A. $(2, -3)$.
B. $(-2, 29)$.
C. $(4, 5)$.
D. $(2, 3)$.
::key A
$x_I=-\dfrac{b}{2a}=\dfrac{8}{4}=2$ and $y_I=8-16+5=-3$. Forgetting the minus sign in $-\dfrac{b}{2a}$ gives $x=-2$ (option B).

::mc TH
On which interval is the function $y=-x^2+6x-1$ increasing?
A. $(3, +\infty)$.
B. $(-\infty, 3)$.
C. $(-\infty, -3)$.
D. $(-3, +\infty)$.
::key B
$a=-1<0$ and $x_I=3$, so the function increases to the left of the vertex, that is on $(-\infty, 3)$. Option A is where it decreases; it would be correct for $a>0$.

::mc NB
Which parabola has vertex $(-1, 4)$?
A. $y=2(x-1)^2+4$.
B. $y=2(x+1)^2+4$.
C. $y=2(x+1)^2-4$.
D. $y=2(x-4)^2-1$.
::key B
$y=a(x-p)^2+q$ has vertex $(p, q)$. With $p=-1$, $q=4$ we get $y=2(x+1)^2+4$; option A reads the sign of $p$ the wrong way.

::mc TH
The maximum value of the function $y=-2x^2+4x+3$ is
A. $5$.
B. $3$.
C. $1$.
D. $-5$.
::key A
$a<0$, so the maximum is at the vertex $x=1$: $y(1)=-2+4+3=5$. Option C is the $x$-coordinate of the vertex, and option D gets the sign wrong in $-\dfrac{\Delta}{4a}$.

::tf NB NB TH TH
Consider the function $y=x^2-2x-3$.
a) The parabola opens upwards.
b) The axis of symmetry of the parabola is the line $x=-1$.
c) The graph meets the $y$-axis at the point $(0, 3)$.
d) The minimum value of the function is $-4$, at $x=1$.
::key T F F T
a) True: $a=1>0$. b) False: $x=-\dfrac{b}{2a}=1$. c) False: $x=0$ gives $y=-3$, so the point is $(0, -3)$. d) True: $y(1)=1-2-3=-4$.

::sa VD
The parabola $y=x^2+bx+c$ has vertex $I(3, -2)$. Find $c$.
::key 7
From $-\dfrac{b}{2}=3$ we get $b=-6$. The vertex lies on the graph: $9-18+c=-2$, so $c=7$.

::sa VD
A café that sells drinks at $p$ thousand dong a cup ($10\le p\le 50$) sells $120-2p$ cups a day. What is the largest daily revenue, in thousand dong?
::key 1800
The revenue $R(p)=p(120-2p)=-2p^2+120p$ has $a<0$, so it is largest at $p=\dfrac{120}{4}=30$ (which lies in $[10, 50]$). Then $R(30)=30\cdot60=1800$ thousand dong.
:::

:::quiz Spot the mistake
::mc TH
Consider $y=x^2-4x+1$.
Step 1. $a=1$.
Step 2. $b=-4$.
Step 3. $c=1$.
Step 4. $x_I=-4/2$.
Which step is incorrect?
A. Step 1.
B. Step 2.
C. Step 3.
D. Step 4.
::key D
Check using $x_I=-b/(2a)$.

Step 4 is incorrect. The correct step is $x_I=4/2=2$.
:::

:::story
Make a short video of a ball in flight. Imagine pausing it at regular intervals and marking the position of the ball on a transparent sheet. You get a gently curving row of dots. Could you make sense of that curve by looking sideways and then looking up and down?

Galileo Galilei studied the motion of objects thrown through the air. In an ideal model we can ignore air resistance and take the acceleration due to gravity to be constant. Then we can separate the motion into two parts. Horizontally the ball moves at a constant speed. Vertically its velocity changes at a steady rate. Combining the two motions gives a parabola whenever the horizontal speed is nonzero.

Imagine a ball rolling horizontally off the edge of a table. Choose units so that during the first time interval it travels one square sideways and falls one square. After two such intervals it has moved two squares sideways but has fallen four squares from the height of the table. After three intervals the drop is nine squares.

Put those three dots on squared paper. What familiar sequence of numbers can you see? Cover one dot at a time and ask a classmate to work out where it belongs.

The real video may look slightly different. Air resistance and the position of your camera can both affect what you see. By studying quadratic functions in this lesson, you now have a mathematical model that you can compare with the path you recorded with your own camera.

<small>Sources · [MacTutor](https://mathshistory.st-andrews.ac.uk/Strick/galileo.pdf#page=5) · [Rice University](https://galileo.library.rice.edu/lib/student_work/experiment96/trajectorybackground.html)</small>
:::
