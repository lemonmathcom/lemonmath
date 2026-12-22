---
title: The open box with the largest volume
slug: largest-open-box
description: Cut a square from each corner of a sheet of card and fold up the sides to make a box. How much should you cut to hold the most? Try a few sizes, then use derivatives for the exact answer.
grade: 12
lesson: derivative-real-problems
order: 1
minutes: 15
---

You have a square sheet of card with sides of $30$ cm. Cut four equal small squares from the corners, fold up the sides, and you have an open box. Cut too little and the box is shallow; cut too much and the base is tiny. Where is the best balance?

## The big question

:::guess
The square cut from each corner has side $x$ cm. What value of $x$ do you think gives the largest volume?
::reveal
$x=5$ cm, exactly $\dfrac16$ of the side of the card. The box then holds $2000$ cm³.
:::

## Try a few sizes

The base is a square of side $30-2x$ and the height is $x$, so the volume is
$$V(x)=x(30-2x)^2,\qquad 0<x<15.$$

| $x$ (cm) | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $V$ (cm³) | $784$ | $1352$ | $1728$ | $1936$ | $2000$ | $1944$ | $1792$ |

The volume rises and then falls, and the largest value in the table is at $x=5$. But the table only tries whole numbers. Could some value in between give more?

## What you have found

Differentiate:
$$V'(x)=(30-2x)^2-4x(30-2x)=(30-2x)(30-6x).$$

On the interval $(0, 15)$, $V'(x)=0$ when $x=5$. $V'$ is positive for $0<x<5$ and negative for $5<x<15$, so $V$ has its maximum at $x=5$: $V(5)=5\times20^2=2000$ cm³.

:::theorem The box from a square sheet
From a square sheet of side $a$, the open box has the largest volume when the corner squares have side $x=\dfrac{a}{6}$. The largest volume is $\dfrac{2a^3}{27}$.
:::

## Why is it always one sixth?

For side $a$, $V(x)=x(a-2x)^2$ and $V'(x)=(a-2x)(a-6x)$. The only root in $\left(0, \dfrac a2\right)$ is $x=\dfrac a6$, however big or small the sheet. Then $V=\dfrac a6\times\left(\dfrac{2a}{3}\right)^2=\dfrac{2a^3}{27}$. With $a=30$ we get $2000$ cm³ again.

## Extra challenges

:::exercise
The square sheet has sides of $60$ cm. How much should you cut from each corner, and what is the largest volume?

::hint
**Hint:** use what you have found: $x=\dfrac a6$ and $V=\dfrac{2a^3}{27}$.

::solution
$x=\dfrac{60}{6}=10$ cm. The largest volume is $10\times40^2=16\,000$ cm³.

Check with the formula: $\dfrac{2\times60^3}{27}=16\,000$.
:::

:::exercise
A rectangular sheet measures $16$ cm by $10$ cm. Cut squares of side $x$ from the four corners. Find $x$ for the largest volume.

::hint
**Hint:** $V(x)=x(16-2x)(10-2x)$ with $0<x<5$. Expand, then find $V'(x)$.

::solution
$V(x)=4x^3-52x^2+160x$, so $V'(x)=12x^2-104x+160=4(3x-20)(x-2)$.

On $(0, 5)$ the only root is $x=2$, where $V'$ changes from positive to negative.

So $x=2$ cm, and the largest volume is $2\times12\times6=144$ cm³. This time it is not one sixth of either side.
:::

## Looking back

Write in your notebook: "To find the largest value of a real-life quantity, I…". List every step, from choosing the variable and its range to the table of signs.

**In class:** give each group a square of card and a different value of $x$, fold the boxes and fill them with rice or sand to compare volumes.

**Ten minutes at home:** make paper boxes with your child, cutting bigger or smaller corners, and guess which one holds the most sweets.

Related lesson: [Derivatives in real-world problems](lesson:derivative-real-problems).
