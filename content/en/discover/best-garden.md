---
title: The biggest garden from 40 m of fencing
slug: the-biggest-garden
description: With the same length of fence, which rectangular garden is the biggest? Try a few sizes, spot the pattern, then prove it with an algebraic identity.
grade: 8
lesson: squares-identities
order: 1
minutes: 15
---

Imagine your family has exactly $40$ m of fencing for a rectangular vegetable patch. You cannot get any more fence, but you can choose the shape. This everyday question leads to a beautiful idea in maths: finding the largest possible value.

## The big question

:::guess
Do all rectangular gardens with the same $40$ m of fencing have the same area?
::reveal
No. A $19$ m by $1$ m garden has an area of only $19$ m², while a $10$ m by $10$ m garden has $100$ m². Same perimeter, yet one area is more than five times the other.
:::

## Try a few sizes

The perimeter is $40$ m, so the length plus the width is always $20$ m. Try filling in the area column yourself before you look at the table.

| Length | Width | Area |
| --- | --- | --- |
| $19$ m | $1$ m | $19$ m² |
| $16$ m | $4$ m | $64$ m² |
| $12$ m | $8$ m | $96$ m² |
| $11$ m | $9$ m | $99$ m² |
| $10$ m | $10$ m | $100$ m² |

The closer the two sides are, the bigger the area. Can you guess which size gives the largest area?

## What you have found

:::theorem Rectangles with the same perimeter
Of all rectangles with the same perimeter, the square has the largest area.
:::

## Why is it true?

Let the length be $x$ m, with $0<x<20$. Then the width is $(20-x)$ m and the area is
$$S=x(20-x)=20x-x^2.$$

The square of a difference shows what is hiding in there. Since $(x-10)^2=x^2-20x+100$, we can write
$$S=100-(x-10)^2.$$

A square such as $(x-10)^2$ is never negative, so $S$ can never be more than $100$. It equals $100$ exactly when $x-10=0$, that is when $x=10$: the garden is a $10$ m square. Now "the closer the sides, the bigger the area" has a reason. The closer $x$ is to $10$, the smaller the part we subtract.

## Extra challenges

:::exercise
Suppose the garden sits against a long wall, so you only fence three sides with your $40$ m. Which size gives the biggest garden?

::hint
**Hint:** call each of the two sides at right angles to the wall $x$ m. The side parallel to the wall is then $(40-2x)$ m. Rewrite the area as you did above.

::solution
The area is $S=x(40-2x)=2x(20-x)$, with $0<x<20$.

From above, $x(20-x)=100-(x-10)^2\le100$, so $S\le200$.

Equality holds when $x=10$. The two sides at right angles to the wall are $10$ m long, the side parallel to the wall is $20$ m, and the largest area is $200$ m².
:::

:::exercise
With the same $40$ m of fencing, how big would a circular garden be? Is it bigger than the square? (Use $\pi\approx3.14$.)

::hint
**Hint:** use the circumference $2\pi r=40$ to find the radius $r$, then work out the area $\pi r^2$.

::solution
The circumference is $2\pi r=40$, so $r=\dfrac{40}{2\pi}\approx6.37$ m.

The area is $\pi r^2=\dfrac{1600}{4\pi}\approx127.4$ m², which is more than the square's $100$ m².

Of all shapes with the same perimeter, the circle encloses the most area. The proof comes later in your studies, but this number already gives you a preview.
:::

## Looking back

Write a sentence in your notebook that starts "To fence in the most land, I should…", and add the reason using the identity. Next time you need a largest value, remember that a square is never negative. It is a key that opens many doors.

**In class:** give each group a $40$ cm loop of string and let them make rectangles on squared paper and count the area.

**Ten minutes at home:** tie a loop of string with your child, stretch it into different rectangles and guess which one holds the most.

Related lesson: [Difference of two squares. Square of a sum or a difference](lesson:squares-identities).
