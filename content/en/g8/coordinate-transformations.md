---
title: Transformations on the coordinate plane (extension)
description: Draw polygons from coordinates and use coordinate rules for translations, reflections in the axes, rotations about the origin and dilations.
minutes: 35
---

:::goals
- Draw a polygon from the coordinates of its vertices and find the lengths of its horizontal and vertical sides.
- Find the image of a point or a shape under a translation, a reflection in an axis, a rotation of $90^\circ$ or $180^\circ$ about the origin, and a dilation centred at the origin.
- Explain why translations, reflections and rotations keep lengths and angles, while a dilation multiplies lengths by its scale factor.
- Recognise which transformation maps one shape onto another by comparing coordinates.
:::

In many simple computer games, a little ship is drawn on a grid of squares. When you press an arrow key, the program does not redraw the ship by hand. It adds a fixed number to every coordinate, and the whole ship jumps across the screen in one piece. Turning, flipping and zooming work the same way, each with its own small rule. How can a few additions and sign changes move a whole shape without bending it?

This lesson is an extra step beyond the Vietnamese grade 8 programme. Describing transformations with coordinates is grade 8 maths in the United States and is taught in many other countries too. It also links the symmetry you met in grade 6 with the coordinate plane you use for graphs.

## Let's explore

The game's ship is the triangle with vertices $A(1, 1)$, $B(4, 1)$ and $C(1, 3)$. The player presses "right" $5$ times and "up" $2$ times, so every vertex moves $5$ units right and $2$ units up.

$$A(1, 1)\mapsto A'(6, 3),\qquad B(4, 1)\mapsto B'(9, 3),\qquad C(1, 3)\mapsto C'(6, 5).$$

:::diagram The ship before and after the move
alt: On a grid with axes, triangle ABC with vertices (1, 1), (4, 1), (1, 3) and triangle A'B'C' with vertices (6, 3), (9, 3), (6, 5); an arrow goes from A to A', showing a move of 5 right and 2 up
point O 0,0 below-left
point A 1,1 below-left
point B 4,1 below-right
point C 1,3 above-left
point A' 6,3 below-left
point B' 9,3 below-right
point C' 6,5 above-left
axes
grid
polygon A B C
polygon A' B' C'
arrow A A'
:::

Notice that $AB$ and $A'B'$ are both $3$ units long, and $AC$ and $A'C'$ are both $2$ units long. The ship has moved, but it has not stretched or turned. Every point has made exactly the same journey, and that is what keeps the shape intact.

## Polygons on the coordinate plane

To draw a polygon from coordinates, we plot the vertices in order and join each one to the next, then the last one back to the first.

When two points have the **same $y$-coordinate**, the segment joining them is horizontal, and its length is the distance between the $x$-coordinates. When they have the **same $x$-coordinate**, the segment is vertical, and its length is the distance between the $y$-coordinates. Since a length cannot be negative, we subtract the smaller coordinate from the larger one:
$$\text{length}=\text{larger coordinate}-\text{smaller coordinate}.$$

:::example A garden plan on a grid
On a plan where one unit is $1$ m, a vegetable bed is the quadrilateral $A(-3, -1)$, $B(4, -1)$, $C(4, 3)$, $D(-3, 3)$. Name the shape, and find its side lengths, perimeter and area.

**Solution.** The points $A$ and $B$ have the same $y$-coordinate $-1$, so $AB$ is horizontal and
$$AB=4-(-3)=7\ \text{(m)}.$$

The points $B$ and $C$ have the same $x$-coordinate $4$, so $BC$ is vertical and
$$BC=3-(-1)=4\ \text{(m)}.$$

In the same way, $DC=7$ m and $AD=4$ m. The horizontal sides meet the vertical sides at right angles, so $ABCD$ is a rectangle.

Its perimeter is $2\cdot(7+4)=22$ (m) and its area is $7\cdot4=28$ (m²).

So the bed is a rectangle $7$ m by $4$ m, with perimeter $22$ m and area $28$ m².
:::

:::diagram The vegetable bed ABCD
alt: On a grid with axes, rectangle ABCD with A at (-3, -1), B at (4, -1), C at (4, 3) and D at (-3, 3), crossing the y-axis
point O 0,0 below-left
point A -3,-1 below-left
point B 4,-1 below-right
point C 4,3 above-right
point D -3,3 above-left
axes
grid
polygon A B C D
:::

## Moving shapes with coordinate rules

### Translations

A **transformation** moves every point of the plane to a new point, called its **image**. We name the image of $A$ as $A'$ (read "$A$ prime").

:::definition Translation
The **translation** by $a$ units horizontally and $b$ units vertically moves each point by the same amount:
$$(x, y)\mapsto(x+a, y+b).$$
A positive $a$ moves right and a negative $a$ moves left; a positive $b$ moves up and a negative $b$ moves down.
:::

:::example Translating a triangle
Find the image of the triangle $P(-2, 1)$, $Q(1, 1)$, $R(-2, 4)$ under the translation $4$ units right and $3$ units down. Compare the lengths $PQ$ and $P'Q'$.

**Solution.** Moving $4$ right and $3$ down means $a=4$ and $b=-3$, so we use $(x, y)\mapsto(x+4, y-3)$:
$$P'(2, -2),\qquad Q'(5, -2),\qquad R'(2, 1).$$

Next, $P$ and $Q$ have the same $y$-coordinate, so $PQ=1-(-2)=3$. Likewise $P'Q'=5-2=3$.

So the image is $P'(2, -2)$, $Q'(5, -2)$, $R'(2, 1)$, and $P'Q'=PQ=3$.
:::

### Reflections in the axes

When you fold the grid along the $x$-axis, each point lands on a partner at the same distance on the other side. The point keeps its $x$-coordinate, and its $y$-coordinate changes sign. Folding along the $y$-axis does the opposite.

:::definition Reflections in the axes
- **Reflection in the $x$-axis**: $(x, y)\mapsto(x, -y)$.
- **Reflection in the $y$-axis**: $(x, y)\mapsto(-x, y)$.
:::

:::example Two reflections of one triangle
The triangle $A(1, 2)$, $B(4, 2)$, $C(4, 5)$ is reflected in the $x$-axis to give $A'B'C'$, and in the $y$-axis to give $A''B''C''$. Find the coordinates of both images.

**Solution.** In the $x$-axis, we keep $x$ and change the sign of $y$:
$$A'(1, -2),\qquad B'(4, -2),\qquad C'(4, -5).$$

In the $y$-axis, we change the sign of $x$ and keep $y$:
$$A''(-1, 2),\qquad B''(-4, 2),\qquad C''(-4, 5).$$

So the image in the $x$-axis is $A'(1, -2)$, $B'(4, -2)$, $C'(4, -5)$, and the image in the $y$-axis is $A''(-1, 2)$, $B''(-4, 2)$, $C''(-4, 5)$.
:::

:::diagram A triangle and its reflections in the two axes
alt: On a grid with axes, triangle ABC in the first quadrant, its mirror image A'B'C' below the x-axis, and its mirror image A''B''C'' to the left of the y-axis
point O 0,0 below-left
point A 1,2 below-left
point B 4,2 below-right
point C 4,5 above-right
point A' 1,-2 above-left
point B' 4,-2 above-right
point C' 4,-5 below-right
point A'' -1,2 below-right
point B'' -4,2 below-left
point C'' -4,5 above-left
axes
grid
polygon A B C
polygon A' B' C'
polygon A'' B'' C''
:::

### Rotations about the origin

A **rotation** turns every point about a fixed point, the **centre of rotation**, through the same angle. Here the centre is the origin $O$, and we turn **anticlockwise** (in the United States, "counterclockwise") unless the question says otherwise.

**Why the rule for $90^\circ$ looks the way it does.** Take $P(3, 1)$ and the path from $O$ to $P$: go $3$ units right to $H(3, 0)$, then $1$ unit up. Turn that whole path $90^\circ$ anticlockwise. "Right" becomes "up" and "up" becomes "left". So the path now goes $3$ units up to $H'(0, 3)$, then $1$ unit left, ending at $P'(-1, 3)$. In general, $x$ steps right become $x$ steps up, and $y$ steps up become $y$ steps left.

:::diagram Turning the path from O to P(3, 1) through 90°
alt: On a grid with axes, the path O to H(3, 0) to P(3, 1) and its rotated copy O to H'(0, 3) to P'(-1, 3); the segments OP and OP' have the same length and are at right angles
point O 0,0 below-left
point H 3,0 below
point P 3,1 right
point H' 0,3 right
point P' -1,3 above-left
axes
grid
segment O H
segment H P
segment O H' dashed
segment H' P' dashed
arrow O P
arrow O P'
right P O P'
:::

:::definition Rotations about the origin
- **Rotation through $90^\circ$ anticlockwise** about $O$: $(x, y)\mapsto(-y, x)$.
- **Rotation through $180^\circ$** about $O$ (either direction gives the same result): $(x, y)\mapsto(-x, -y)$.
:::

:::example Rotating a triangle
Find the image of the triangle $A(2, 1)$, $B(5, 1)$, $C(5, 3)$ under the rotation through $90^\circ$ anticlockwise about $O$, and under the rotation through $180^\circ$ about $O$.

**Solution.** For $90^\circ$ anticlockwise, the new $x$ is the old $y$ with its sign changed, and the new $y$ is the old $x$:
$$A'(-1, 2),\qquad B'(-1, 5),\qquad C'(-3, 5).$$

For $180^\circ$, both coordinates change sign:
$$A''(-2, -1),\qquad B''(-5, -1),\qquad C''(-5, -3).$$

**Check.** $AB$ is horizontal with length $5-2=3$; its image $A'B'$ is vertical with length $5-2=3$. The side has turned through a right angle but kept its length, as a rotation should.

So the $90^\circ$ image is $A'(-1, 2)$, $B'(-1, 5)$, $C'(-3, 5)$, and the $180^\circ$ image is $A''(-2, -1)$, $B''(-5, -1)$, $C''(-5, -3)$.
:::

## What stays the same, and dilations

Translations, reflections and rotations move a shape without stretching it: every length and every angle stays the same. Such a transformation is called an **isometry** (or rigid motion), and the image is **congruent** to the original, $\triangle A'B'C'\cong\triangle ABC$.

A **dilation** is different: it enlarges or shrinks a shape. In the United Kingdom it is usually called an **enlargement**.

:::definition Dilation centred at the origin
The **dilation** with centre $O$ and **scale factor** $k>0$ multiplies both coordinates by $k$:
$$(x, y)\mapsto(kx, ky).$$
Every length is multiplied by $k$, every angle stays the same, and areas are multiplied by $k^2$. When $k>1$ the shape grows; when $0<k<1$ it shrinks.
:::

:::example Making the ship bigger
The game designer wants the ship $A(1, 1)$, $B(4, 1)$, $C(1, 3)$ twice as big, using the dilation with centre $O$ and scale factor $2$. Find the image, then compare the side lengths, the angle at $A$ and the areas.

**Solution.** We multiply every coordinate by $2$:
$$A'(2, 2),\qquad B'(8, 2),\qquad C'(2, 6).$$

The side $AB$ is horizontal with length $4-1=3$, and $A'B'=8-2=6$. The side $AC$ is vertical with length $3-1=2$, and $A'C'=6-2=4$. Both lengths have been multiplied by $2$.

The sides $AB$ and $AC$ are horizontal and vertical, and so are $A'B'$ and $A'C'$. So the angle at $A$ and the angle at $A'$ are both right angles.

The area of $ABC$ is $\dfrac12\cdot3\cdot2=3$ and the area of $A'B'C'$ is $\dfrac12\cdot6\cdot4=12$, which is $2^2=4$ times as large.

So the image is $A'(2, 2)$, $B'(8, 2)$, $C'(2, 6)$; the sides are doubled, the right angle is kept, and the area is multiplied by $4$.
:::

:::diagram The ship and its image under the dilation with scale factor 2
alt: On a grid with axes, the small triangle ABC with vertices (1, 1), (4, 1), (1, 3) and the larger triangle A'B'C' with vertices (2, 2), (8, 2), (2, 6); dashed lines from the origin pass through A and A', B and B', C and C'
point O 0,0 below-left
point A 1,1 below-right
point B 4,1 below
point C 1,3 left
point A' 2,2 below-right
point B' 8,2 below-right
point C' 2,6 above-left
axes
grid
polygon A B C
polygon A' B' C'
segment O B' dashed
segment O C' dashed
segment O A' dashed
:::

The last example works backwards: we are shown a shape and its image and must find the transformation.

:::example Which transformation is it?
The triangle $A(2, 1)$, $B(5, 1)$, $C(2, 4)$ is mapped onto $A'(-2, -1)$, $B'(-5, -1)$, $C'(-2, -4)$. Which single transformation from this lesson does this?

**Solution.**

*Understand.* We know three points and their images, and we want one rule that fits all three.

*Plan.* Compare each image with its original, coordinate by coordinate, and test the rules we know.

*Solve.* In every pair, both coordinates have changed sign: $(2, 1)\mapsto(-2, -1)$, $(5, 1)\mapsto(-5, -1)$, $(2, 4)\mapsto(-2, -4)$. This is the rule $(x, y)\mapsto(-x, -y)$. A reflection in the $x$-axis would send $A$ to $(2, -1)$, and a $90^\circ$ rotation would send it to $(-1, 2)$, so neither fits.

*Look back.* Reflecting in the $x$-axis and then in the $y$-axis gives $(x, y)\mapsto(x, -y)\mapsto(-x, -y)$, the same result. So a $180^\circ$ rotation can also be built from two reflections. Is there another pair of moves that gives the same rule?

So the transformation is the rotation through $180^\circ$ about $O$.
:::

:::warning Mistakes to watch out for
- **Changing the wrong sign in a reflection.** **Incorrect** reflecting $(3, -2)$ in the $x$-axis gives $(-3, -2)$. **Why?** Folding along the $x$-axis moves the point up or down, so only $y$ changes. **Correction** $(3, 2)$.
- **Turning the wrong way.** **Incorrect** rotating $(3, 1)$ through $90^\circ$ anticlockwise gives $(1, -3)$. **Why?** $(x, y)\mapsto(y, -x)$ is the clockwise rule. **Correction** $(-1, 3)$; a quick sketch shows that a point in the first quadrant moves into the second.
- **Adding instead of multiplying in a dilation.** **Incorrect** the dilation with scale factor $3$ sends $(2, 1)$ to $(5, 4)$. **Why?** That is a translation by $(3, 3)$. **Correction** $(6, 3)$.
- **Reading "left" as positive.** **Incorrect** "$4$ units left" written as $(x+4, y)$. **Correction** $(x-4, y)$.
:::

**Connections.** Reflections and $180^\circ$ rotations are the moves behind the lines and centres of symmetry in [shapes with a line of symmetry and a centre of symmetry](lesson:line-symmetry). An isometry produces congruent figures, as in [congruent triangles](lesson:congruent-triangles-sss), while a dilation produces [similar shapes](lesson:similar-shapes), which you will study later this year.

## Key terms

:::terms
- transformation | phép biến hình
- image | ảnh
- translation | phép tịnh tiến
- reflection | phép đối xứng trục
- rotation | phép quay
- centre of rotation | tâm quay
- anticlockwise | ngược chiều kim đồng hồ
- dilation (enlargement) | phép vị tự
- scale factor | tỉ số vị tự
- isometry | phép dời hình
- congruent figures | hình bằng nhau
:::

## Summary

- Horizontal side: subtract the $x$-coordinates; vertical side: subtract the $y$-coordinates (larger minus smaller).
- Translation: $(x, y)\mapsto(x+a, y+b)$.
- Reflection in the $x$-axis: $(x, y)\mapsto(x, -y)$; in the $y$-axis: $(x, y)\mapsto(-x, y)$.
- Rotation about $O$: $90^\circ$ anticlockwise $(x, y)\mapsto(-y, x)$; $180^\circ$ $(x, y)\mapsto(-x, -y)$.
- Dilation with centre $O$, scale factor $k$: $(x, y)\mapsto(kx, ky)$; lengths times $k$, areas times $k^2$.
- Translations, reflections and rotations keep lengths and angles; a dilation keeps angles only.

Think back to the little ship at the start. Moving, flipping, turning and zooming it all came down to one short rule applied to every point. When a rule feels slippery, test it on a single point and a quick sketch, and the picture will tell you whether it went the right way.

## Practice

Try each problem on squared paper first; plotting the points yourself makes every rule much easier to remember.

:::exercise
On a plan where one unit is $1$ m, a playground is the quadrilateral $E(-4, -2)$, $F(3, -2)$, $G(3, 4)$, $H(-4, 4)$. Find the lengths of its sides, then its perimeter and area.

::hint
**What you need:** points with the same $y$-coordinate give a horizontal side, points with the same $x$-coordinate give a vertical side.

**Steps:**
1. Find $EF$ and $FG$.
2. Recognise the shape, then compute the perimeter and area.

::solution
The points $E$ and $F$ have the same $y$-coordinate, so
$$EF=3-(-4)=7\ \text{(m)}.$$

The points $F$ and $G$ have the same $x$-coordinate, so
$$FG=4-(-2)=6\ \text{(m)}.$$

In the same way, $HG=7$ m and $EH=6$ m. The sides are horizontal and vertical, so $EFGH$ is a rectangle.

Its perimeter is $2\cdot(7+6)=26$ (m) and its area is $7\cdot6=42$ (m²).

So the playground is a rectangle $7$ m by $6$ m, with perimeter $26$ m and area $42$ m².

**Answer.** $7$ m and $6$ m; perimeter $26$ m; area $42$ m².
:::

:::exercise
Find the length of each segment:

a) $PQ$ with $P(-4, 3)$ and $Q(6, 3)$;

b) $RS$ with $R(2, -5)$ and $S(2, 7)$.

::hint
**What you need:** length $=$ larger coordinate $-$ smaller coordinate, along the direction in which the points differ.

**Steps:**
1. Decide whether the segment is horizontal or vertical.
2. Subtract the coordinates that differ.

::solution
a) $P$ and $Q$ have the same $y$-coordinate, so $PQ$ is horizontal and
$$PQ=6-(-4)=10.$$

b) $R$ and $S$ have the same $x$-coordinate, so $RS$ is vertical and
$$RS=7-(-5)=12.$$

So $PQ=10$ and $RS=12$.

**Answer.** a) $10$; b) $12$.
:::

:::exercise
The triangle $K(-3, 2)$, $L(0, 2)$, $M(-3, -1)$ is translated $5$ units right and $4$ units down.

a) Find the coordinates of $K'$, $L'$, $M'$.

b) Which translation moves $K'L'M'$ back onto $KLM$?

::hint
**What you need:** the translation rule $(x, y)\mapsto(x+a, y+b)$.

**Steps:**
1. Use $a=5$, $b=-4$.
2. To go back, undo each move.

::solution
a) We use $(x, y)\mapsto(x+5, y-4)$:
$$K'(2, -2),\qquad L'(5, -2),\qquad M'(2, -5).$$

b) To return, each point must move $5$ units left and $4$ units up, which is the rule $(x, y)\mapsto(x-5, y+4)$.

So the image is $K'(2, -2)$, $L'(5, -2)$, $M'(2, -5)$, and the translation $5$ left and $4$ up moves it back.

**Answer.** a) $K'(2, -2)$, $L'(5, -2)$, $M'(2, -5)$; b) $5$ units left, $4$ units up.
:::

:::exercise
The triangle $D(2, -3)$, $E(6, -3)$, $F(2, 1)$ is reflected in the $x$-axis, and separately in the $y$-axis. Find both images and check that $DE$ keeps its length.

::hint
**What you need:** $x$-axis: $(x, y)\mapsto(x, -y)$; $y$-axis: $(x, y)\mapsto(-x, y)$.

**Steps:**
1. Apply each rule to the three vertices.
2. Compare $DE$ with the length of its images.

::solution
Reflecting in the $x$-axis, we keep $x$ and change the sign of $y$:
$$D'(2, 3),\qquad E'(6, 3),\qquad F'(2, -1).$$

Reflecting in the $y$-axis, we change the sign of $x$ and keep $y$:
$$D''(-2, -3),\qquad E''(-6, -3),\qquad F''(-2, 1).$$

We have $DE=6-2=4$, $D'E'=6-2=4$ and $D''E''=-2-(-6)=4$.

So the images are $D'(2, 3)$, $E'(6, 3)$, $F'(2, -1)$ and $D''(-2, -3)$, $E''(-6, -3)$, $F''(-2, 1)$, and the length $4$ is kept.

**Answer.** $D'(2, 3)$, $E'(6, 3)$, $F'(2, -1)$; $D''(-2, -3)$, $E''(-6, -3)$, $F''(-2, 1)$.
:::

:::exercise
Find the images of $U(4, 2)$ and $V(-1, 5)$ under the rotation through $90^\circ$ anticlockwise about $O$, and under the rotation through $180^\circ$ about $O$.

::hint
**What you need:** $90^\circ$ anticlockwise: $(x, y)\mapsto(-y, x)$; $180^\circ$: $(x, y)\mapsto(-x, -y)$.

**Steps:**
1. Swap the coordinates and change the sign of the new first one.
2. For $180^\circ$, change both signs.

::solution
For $90^\circ$ anticlockwise, $(x, y)\mapsto(-y, x)$:
$$U(4, 2)\mapsto U'(-2, 4),\qquad V(-1, 5)\mapsto V'(-5, -1).$$

For $180^\circ$, $(x, y)\mapsto(-x, -y)$:
$$U(4, 2)\mapsto U''(-4, -2),\qquad V(-1, 5)\mapsto V''(1, -5).$$

**Check.** $U$ is in the first quadrant and $U'$ is in the second, as expected for a quarter turn anticlockwise.

So the $90^\circ$ images are $U'(-2, 4)$, $V'(-5, -1)$, and the $180^\circ$ images are $U''(-4, -2)$, $V''(1, -5)$.

**Answer.** $U'(-2, 4)$, $V'(-5, -1)$; $U''(-4, -2)$, $V''(1, -5)$.
:::

:::exercise
The triangle $A(2, 0)$, $B(4, 0)$, $C(2, 6)$ is transformed by the dilation with centre $O$ and scale factor $\dfrac12$, and separately by the dilation with centre $O$ and scale factor $3$. Find both images and compare the areas with the area of $ABC$.

::hint
**What you need:** the dilation rule $(x, y)\mapsto(kx, ky)$; areas are multiplied by $k^2$.

**Steps:**
1. Multiply each coordinate by $k$.
2. Use the right angle at $A$ to find each area.

::solution
With $k=\dfrac12$, we get $A'(1, 0)$, $B'(2, 0)$, $C'(1, 3)$. With $k=3$, we get $A''(6, 0)$, $B''(12, 0)$, $C''(6, 18)$.

The triangle $ABC$ has a horizontal side $AB=2$ and a vertical side $AC=6$, so its area is $\dfrac12\cdot2\cdot6=6$.

For $A'B'C'$: $A'B'=1$, $A'C'=3$, so the area is $\dfrac12\cdot1\cdot3=1.5$, which is $\left(\dfrac12\right)^2=\dfrac14$ of $6$.

For $A''B''C''$: $A''B''=6$, $A''C''=18$, so the area is $\dfrac12\cdot6\cdot18=54$, which is $3^2=9$ times $6$.

So the areas are $1.5$ and $54$, that is $\dfrac14$ and $9$ times the original area $6$.

**Answer.** $A'(1, 0)$, $B'(2, 0)$, $C'(1, 3)$, area $1.5$; $A''(6, 0)$, $B''(12, 0)$, $C''(6, 18)$, area $54$.
:::

:::exercise
Name the transformation in each case.

a) $(1, 4)\mapsto(-4, 1)$ and $(3, 2)\mapsto(-2, 3)$.

b) $(2, 5)\mapsto(2, -5)$ and $(-3, 4)\mapsto(-3, -4)$.

::hint
**What you need:** the coordinate rules of the lesson.

**Steps:**
1. Look at what happens to each coordinate.
2. Match the pattern with a rule.

::solution
a) In both pairs the coordinates swap places and the new first coordinate gets the opposite sign: $(x, y)\mapsto(-y, x)$. This is the rotation through $90^\circ$ anticlockwise about $O$.

b) In both pairs $x$ stays the same and $y$ changes sign: $(x, y)\mapsto(x, -y)$. This is the reflection in the $x$-axis.

So a) is a rotation through $90^\circ$ anticlockwise about $O$, and b) is a reflection in the $x$-axis.

**Answer.** a) rotation $90^\circ$ anticlockwise about $O$; b) reflection in the $x$-axis.
:::

:::exercise
A delivery robot in a warehouse moves on a grid where one unit is $1$ m. It starts at $(-3, 2)$, then moves $4$ m right and $1$ m up, then $2$ m right and $5$ m down. Where does it finish? Which single translation would take it there directly?

::hint
**What you need:** each move is a translation; two translations in a row add their moves.

**Steps:**
1. Apply the first move, then the second.
2. Add the horizontal moves and the vertical moves.

::solution
After the first move, $(x, y)\mapsto(x+4, y+1)$, the robot is at $(-3+4, 2+1)=(1, 3)$.

After the second move, $(x, y)\mapsto(x+2, y-5)$, it is at $(1+2, 3-5)=(3, -2)$.

Altogether it moved $4+2=6$ m right and $1-5=-4$, that is $4$ m down. Check: $(-3+6, 2-4)=(3, -2)$.

So the robot finishes at $(3, -2)$, and the single translation is $6$ m right and $4$ m down.

**Answer.** $(3, -2)$; $6$ m right and $4$ m down.
:::

:::exercise Challenge
a) Show that reflecting a point in the $x$-axis and then reflecting the image in the $y$-axis gives the same result as rotating it through $180^\circ$ about $O$.

b) Show that two rotations through $90^\circ$ anticlockwise about $O$, one after the other, also give the rotation through $180^\circ$.

c) Check both facts on the point $(2, 5)$.

::hint
**What you need:** apply the rules to a general point $(x, y)$, one after the other.

**Steps:**
1. Write the image after the first transformation.
2. Apply the second rule to that image.

::solution
a) Reflecting $(x, y)$ in the $x$-axis gives $(x, -y)$. Reflecting $(x, -y)$ in the $y$-axis gives $(-x, -y)$. This is exactly the rule of the $180^\circ$ rotation.

b) A $90^\circ$ anticlockwise rotation sends $(x, y)$ to $(-y, x)$. Applying the same rule to $(-y, x)$, the new first coordinate is $-x$ and the new second is $-y$, so we get $(-x, -y)$. This is again the $180^\circ$ rotation.

c) For $(2, 5)$: the reflections give $(2, -5)$ then $(-2, -5)$; the two quarter turns give $(-5, 2)$ then $(-2, -5)$; and the $180^\circ$ rule gives $(-2, -5)$ directly.

So both combinations are the same as the rotation through $180^\circ$ about $O$.

**Answer.** Both give $(x, y)\mapsto(-x, -y)$; for $(2, 5)$ the result is $(-2, -5)$.
:::

:::exercise
(Revisiting [the gradient of a straight line](lesson:gradient-of-a-line).) The line $y=2x+1$ passes through $(0, 1)$ and $(1, 3)$. It is translated $3$ units up. Find the images of these two points, the equation of the new line, and compare the gradients.

::hint
**What you need:** the translation $(x, y)\mapsto(x, y+3)$; the gradient through two points is $\dfrac{y_2-y_1}{x_2-x_1}$.

**Steps:**
1. Translate both points.
2. Find the gradient and the intercept of the line through the images.

::solution
Using $(x, y)\mapsto(x, y+3)$, the images are $(0, 4)$ and $(1, 6)$.

The gradient of the new line is
$$\frac{6-4}{1-0}=2,$$
and it passes through $(0, 4)$, so its intercept is $4$. The new line is $y=2x+4$.

Both lines have gradient $2$: a translation moves a line to a parallel line.

So the image of the line is $y=2x+4$, with the same gradient $2$.

**Answer.** $(0, 4)$ and $(1, 6)$; $y=2x+4$; the gradient stays $2$.
:::

## Mini test

:::quiz
::mc NB
The image of the point $(3, -2)$ under the reflection in the $y$-axis is
A. $(3, 2)$.
B. $(-3, 2)$.
C. $(-3, -2)$.
D. $(-2, 3)$.
::key C
In the $y$-axis only $x$ changes sign. A reflects in the $x$-axis, B changes both signs (a $180^\circ$ rotation), D swaps the coordinates.

::mc TH
The image of $(2, 5)$ under the rotation through $90^\circ$ anticlockwise about $O$ is
A. $(-5, 2)$.
B. $(5, -2)$.
C. $(-2, -5)$.
D. $(-2, 5)$.
::key A
$(x, y)\mapsto(-y, x)$ gives $(-5, 2)$. B is the clockwise rule, C is the $180^\circ$ rotation, D is the reflection in the $y$-axis.

::mc TH
A translation maps $(1, 4)$ onto $(-2, 6)$. The translation moves every point
A. $3$ right and $2$ down.
B. $1$ left and $10$ up.
C. $2$ left and $6$ up.
D. $3$ left and $2$ up.
::key D
$-2-1=-3$ and $6-4=2$: $3$ left and $2$ up. A subtracts the wrong way, B adds the coordinates, C takes the image as the move.

::mc VD
Which transformation can change the length of a segment?
A. The translation $2$ right and $1$ down.
B. The dilation with centre $O$ and scale factor $2$.
C. The reflection in the $y$-axis.
D. The rotation through $90^\circ$ about $O$.
::key B
A dilation multiplies lengths by its scale factor. Translations, reflections and rotations are isometries and keep every length.

::tf NB TH TH VD
Consider the triangle $A(1, 1)$, $B(4, 1)$, $C(1, 5)$. Decide whether each statement is true or false.
a) The side $AB$ has length $3$.
b) The image of $C$ under the reflection in the $x$-axis is $(-1, 5)$.
c) Under the dilation with centre $O$ and scale factor $2$, the image of $AB$ has length $6$.
d) Under the rotation through $180^\circ$ about $O$, the image of $B$ is $(-4, -1)$.
::key T F T T
a) True: $4-1=3$. b) False: the image is $(1, -5)$, because only $y$ changes sign. c) True: $2\cdot3=6$. d) True: both coordinates change sign.

::sa VD
Find the perimeter of the rectangle with vertices $(-2, 1)$, $(5, 1)$, $(5, 4)$, $(-2, 4)$.
::key 20
The sides are $5-(-2)=7$ and $4-1=3$, so the perimeter is $2\cdot(7+3)=20$.

::sa VD
A $6$ cm by $4$ cm holiday photo is enlarged for the class noticeboard by a dilation with scale factor $2.5$. What is the area of the enlarged photo (in cm²)?
::key 150
The sides become $15$ cm and $10$ cm, so the area is $150$ cm², which is $2.5^2=6.25$ times the original $24$ cm².
:::
