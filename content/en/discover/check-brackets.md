---
title: Which signs change when you subtract a bracket?
slug: subtracting-a-bracket
description: Spot the first incorrect line, test it with a number and explain the sign changes using multiplication by −1.
grade: 8
lesson: polynomials-several-variables
order: 3
minutes: 10
check: brackets
---

You have $12$ thousand đồng. Three pens cost $x$ thousand đồng each. The shop takes $5$ thousand đồng off the whole order. Should the discount leave you with **more** money in your pocket or **less**?

## Spot the first error

Minh writes three lines to work out the money left. Pick the first line that changes the value. Then try $x=3$ and check the actual bill.

[[check-lab]]

At $3$ thousand đồng per pen, the bill comes to $9-5=4$ thousand đồng. You keep $12-4=8$ thousand đồng. Minh’s last line gives $7-9=-2$. The calculation treats the discount as an extra charge.

## Why do both signs change?

Try $x=0$ as a purely algebraic check. We can set the shopping story aside for this step. The original expression gives $12-(-5)=17$. The last line gives $7$. A single mismatch disproves the identity.

To explain what happens for every $x$, rewrite subtraction as addition of the opposite. Multiply each term inside the brackets by $-1$ to get

$$-(3x-5)=-3x+5.$$

So $12-(3x-5)=12-3x+5$. Combining $12$ and $5$ gives $17-3x$. At $x=3$ this gives $8$, just as the bill did.

:::theorem The minus sign applies to the whole bracket
Whenever the expressions $A,B,C$ are defined, $A-(B-C)=A-B+C$. Check each sign by multiplying the whole bracket by $-1$.
:::

## A longer bracket

:::exercise
Simplify $20-(4x-3+2y)$. Check your answer at $x=2$ and $y=1$.

::hint
Write the three products of $-1$ with $4x$, $-3$ and $2y$ separately.

::solution
The products are $-4x$, $3$ and $-2y$. This gives $20-4x+3-2y$. Combining the constants leaves $23-4x-2y$.

At $x=2$ and $y=1$, the original expression gives $20-(8-3+2)=13$. The simplified form also gives $23-8-2=13$.
:::

:::exercise
Lan tries $x=0$ and finds that $9-(2x+4)$ equals $5+2x$. Is that enough to prove equality for every $x$?

::hint
Try $x=1$ as well, then expand the bracket yourself.

::solution
At $x=0$ both expressions give $5$. At $x=1$ the first gives $3$ and the second gives $7$. This disproves Lan’s claim. Expanding correctly gives $9-2x-4=5-2x$.
:::

**Keep this distinction in mind.** A single mismatch disproves an identity. A single match cannot prove one.
