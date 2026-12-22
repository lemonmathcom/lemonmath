---
title: What path does a ball follow?
slug: path-of-a-ball
description: Record a ball's height at equal time steps and you will spot a sign that only quadratic functions have. A thrown ball follows a parabola.
grade: 10
lesson: quadratic-function
order: 1
minutes: 15
---

Whenever you throw a ball into the air, it traces a familiar curve. Is that just a rough curve, or does it follow an exact rule? A small table of numbers will tell you.

## The big question

:::guess
You throw a ball straight up. Does it take as long to go up as it takes to come back down to the starting height?
::reveal
Yes, if we ignore air resistance. The graph of height against time is symmetric about the moment the ball is highest, exactly like a parabola.
:::

## Try it with a table

A ball is thrown up from a height of $1$ m. Ignoring air resistance and taking gravity as about $10$ m/s², its height after $t$ seconds is
$$h(t)=1+10t-5t^2 \ \text{(m)}.$$

Record the height every half second, then find the differences between neighbouring values.

| $t$ (s) | $0$ | $0.5$ | $1$ | $1.5$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $h$ (m) | $1$ | $4.75$ | $6$ | $4.75$ | $1$ |
| First differences | | $3.75$ | $1.25$ | $-1.25$ | $-3.75$ |
| Second differences | | | $-2.5$ | $-2.5$ | $-2.5$ |

The first differences fall steadily, and the second differences stay the same. The table is also symmetric about $t=1$: the ball reaches its highest point, $6$ m, after exactly $1$ second.

## What you have found

:::theorem The sign of a quadratic function
For equally spaced values of $x$, the quadratic function $y=ax^2+bx+c$ ($a\ne0$) has constant second differences. Its graph is a parabola, symmetric about the line $x=-\dfrac{b}{2a}$.
:::

## Why is it true?

With a step of $d$, the first difference is
$$y(x+d)-y(x)=2adx+ad^2+bd.$$
That is a linear function of $x$, so it changes steadily. The difference of these differences is $2ad^2$, a constant. For the ball, $a=-5$ and $d=0.5$, so the second difference is $2\times(-5)\times0.25=-2.5$, just as in the table.

## Extra challenges

:::exercise
When does the ball hit the ground? Find $t>0$ with $h(t)=0$, to two decimal places.

::hint
**Hint:** solve $5t^2-10t-1=0$ and keep only the positive root.

::solution
$5t^2-10t-1=0$ gives $t=\dfrac{10\pm\sqrt{100+20}}{10}=1\pm\dfrac{\sqrt{30}}{5}$.

The positive root is $t=1+\dfrac{\sqrt{30}}{5}\approx2.10$ s.
:::

:::exercise
Throw harder, so the height is $h(t)=1+15t-5t^2$. How high does the ball go, and when?

::hint
**Hint:** the vertex of the parabola is at $t=-\dfrac{b}{2a}$.

::solution
$t=-\dfrac{15}{2\times(-5)}=1.5$ s.

$h(1.5)=1+22.5-11.25=12.25$ m.
:::

## Looking back

Write a sentence in your notebook: "To tell whether a table comes from a quadratic function, I…". The idea of constant second differences will come back when you study sequences in grade 11.

**In class:** film a student throwing a ball, pause the video at equal time steps, measure the heights on the screen and build the table of differences.

**Ten minutes at home:** watch a basketball shot or a water fountain together, and ask whether the curve looks symmetric.

Related lesson: [The quadratic function](lesson:quadratic-function).
