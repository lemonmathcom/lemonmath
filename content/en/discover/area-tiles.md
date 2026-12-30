---
title: A paper shortcut for 103² − 97²
slug: difference-of-squares-in-pieces
description: Turn an L-shaped piece of card into a rectangle. Its two sides reveal the factors of a difference of squares.
grade: 8
lesson: factorising-polynomials
order: 2
minutes: 12
area: tiles
---

Squaring $103$ and $97$ separately leaves you with two large numbers to subtract. Think of a square sheet with a corner missing. Could you read the remaining area from the sides of a rectangle instead?

## Turn an L into a rectangle

Start with a square of side $10$ cm. Remove a square of side $b$ cm from its top right corner. For $b=4$, predict the dimensions of the rectangle you can make.

[[area-lab]]

Cut horizontally from the inside corner of the L to its left edge. The bottom strip is $10$ cm long and $10-b$ cm high. The piece above is $10-b$ cm wide and $b$ cm high.

Turn the upper piece through a right angle and fit it against the right end of the strip. Both pieces are now $10-b$ cm high. The new length is $10+b$ cm. With $b=4$, the remaining area is $6\cdot14=84$ cm².

## Read the two factors

Replace $10$ by $a$, where $a>b>0$. Before rearranging, subtract the smaller square’s area from the larger one. Afterwards, multiply the sides of the rectangle.

:::theorem Difference of two squares
$$a^2-b^2=(a-b)(a+b).$$
:::

The picture uses positive lengths. To see why the identity works for all real numbers, expand the product. The terms $ab$ and $-ab$ cancel.

For our original numbers, the difference is $6$ and the sum is $200$. That gives $103^2-97^2=6\cdot200=1\,200$.

## Work backwards

:::exercise
Find $48\cdot52$ mentally.

::hint
How far is each number from $50$?

::solution
We have $48=50-2$ and $52=50+2$. Hence $48\cdot52=50^2-2^2=2\,500-4=2\,496$.
:::

:::exercise
Bình writes $9x^2-25=(3x-5)^2$. Check this using one value of $x$, then factorise the original expression correctly.

::hint
Try $x=0$. Then write each term as a square.

::solution
For $x=0$, the left side gives $-25$ while the right side gives $25$. The expressions cannot be identical. Since $9x^2=(3x)^2$ and $25=5^2$, the factors give $9x^2-25=(3x-5)(3x+5)$.
:::

**Try this in pairs.** Choose two numbers equally far from $100$. Ask your partner to find the product by deciding how much to subtract from $10\,000$.
