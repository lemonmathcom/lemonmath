---
title: What shape do four square centres make?
slug: four-square-centres
description: Reshape a parallelogram and join the centres of four outward squares. A quarter turn explains what stays the same.
grade: 8
lesson: rhombuses-and-squares
order: 10
minutes: 15
trial: centres
short: Square centres
---

Draw a parallelogram $ABCD$ with base $AB=8$. Construct a square on the outside of each side. Let $P,Q,R,S$ be the centres of the squares on $AB,BC,CD,DA$ respectively.

Push the top edge sideways until the parallelogram leans sharply. Do the four centres still make a special shape?

## Reshape the middle figure

Set the shift to $0$ and the height to $8$. Join the centres. Now lower the height to $3$ and move the shift from $-6$ to $6$. What happens to the side length of $PQRS$ and the angle at $Q$?

[[trial-lab]]

The side length can change. The picture suggests more than four equal sides. Each corner seems to stay square. We can explain why without relying on rounded measurements.

## A turn with tracing paper

Place tracing paper over the diagram. Trace $Q,B,P$ and join $B$ to $P$. Pin the paper at $Q$ and make a clockwise quarter turn with the diagram oriented as shown.

1. Since $Q$ is the centre of the square on $BC$, the turn takes $B$ to $C$.
2. In the squares on $AB$ and $CD$, the segments $BP$ and $CR$ are half diagonals. They have the same length because $AB=CD$.
3. Ray $BP$ points down and left. Ray $CR$ points up and left. Each makes a $45^\circ$ angle with the leftward direction. The turn therefore takes the segment $BP$ exactly onto $CR$.

So $P$ lands on $R$. The centre of rotation $Q$ stays fixed, giving $QP=QR$ and $\angle PQR=90^\circ$.

:::theorem Four square centres
Construct a square outwards on each side of a parallelogram. Joining the four centres in order gives another square.
:::

Turn the whole diagram so that $BC$ becomes the new horizontal base. The same argument now works at $R$. Change the base twice more to prove the same result at $S$ and $P$. Thus $PQRS$ has four equal sides and four right angles.

## Start with a rectangle

:::exercise
The rectangle has base $8$ and height $4$. Find the diagonals $PR$ and $QS$ of the square formed by the centres.

::hint
The centre of a square is half a side length from each edge. Diagonal $PR$ passes through the midpoints of the longer sides of the rectangle.

::solution
It is $4$ units from $P$ to the base. Cross the height of $4$ and go another $4$ to $R$. Hence $PR=4+4+4=12$. Horizontally we get $QS=2+8+2=12$.
:::

:::exercise
Replace the rectangle with another rectangle of the same perimeter $24$. Does the side length of the square formed by the centres change?

::hint
Call the dimensions $a$ and $b$. Write $PR$ in terms of $a$ and $b$.

::solution
We have $PR=\frac a2+b+\frac a2=a+b=12$. A square with the same diagonal has the same side length. In fact, Pythagoras gives $2PQ^2=12^2$, so $PQ=6\sqrt2$.
:::

**With a partner.** One person pins the tracing paper at $R$. The other predicts which point moves to $S$ after a clockwise quarter turn.
