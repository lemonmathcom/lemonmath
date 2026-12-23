---
title: Nets of cubes, cuboids and cylinders
description: Learn to recognise the nets of a cube, a cuboid and a cylinder and to work out the area of card needed to make these solids.
minutes: 20
---

:::goals
- Know that a net of a solid is a flat shape made of the faces of the solid.
- Recognise the nets of a cube, a cuboid and a cylinder.
- Work out the area of card needed to make these solids by adding the areas of the faces.
- Solve real-life problems with nets.
:::

Lan wants to make a cube-shaped gift box with edges $6$ cm long from a flat sheet of card. What shapes should she cut out? How many square centimetres of card will she need at least, ignoring the flaps for glue?

To see how Lan should cut the card, picture the box unfolded and laid flat.

## Let's explore

Imagine cutting along a few edges of a box and laying the faces flat. The pattern you see is a **net** of the box. A cube has $6$ equal square faces. Look at the net below. Four squares form a row, with one square above the second square and one below it.

:::diagram One net of a cube
alt: Six equal squares in a cross shape: four squares in a row, with one square above and one square below the second square
point a 1,0 ""
point b 2,0 ""
point c 0,1 ""
point d 1,1 ""
point e 2,1 ""
point f 3,1 ""
point g 4,1 ""
point h 0,2 ""
point i 1,2 ""
point j 2,2 ""
point k 3,2 ""
point l 4,2 ""
point m 1,3 ""
point n 2,3 ""
polygon a b e f g l k j n m i h c d
segment d i
segment e j
segment f k
segment d e
segment i j
:::

What happens when you fold the six squares along their shared edges? You get a cube where the row forms the four side faces and the other squares form the top and bottom.

:::theorem Nets of some solids
- **Cube:** $6$ equal squares.
- **Cuboid:** $6$ rectangles, with opposite faces equal, so there are $3$ pairs of equal rectangles.
- **Cylinder:** $2$ equal circles (the two bases) and $1$ rectangle (the curved surface). The length of the rectangle is equal to the circumference of the base, and its width is equal to the height of the cylinder.
:::

Why does the length of the rectangle equal the circumference of the base? Roll a rectangular sheet of paper into a tube so that the two short edges just meet. Each long edge goes exactly once around a circular base. The width of the paper becomes the height of the tube.

:::diagram A net of a cylinder
alt: A long horizontal rectangle with a circle touching it above and another circle touching it below
point p 0,0 ""
point q 6.28,0 ""
point r 6.28,2 ""
point s 0,2 ""
polygon p q r s
point o1 1.6,3 ""
circle o1 1
point o2 4.6,-1 ""
circle o2 1
label 3.14,1 "curved surface"
label 1.6,3 "base"
label 4.6,-1 "base"
:::

**Connection.** The area of a net is the sum of the areas of the faces. This lesson uses the area of rectangles and squares, and the circumference and area of a circle that you already know.

## Examples

Let’s go back to Lan’s gift box and work through the four steps.

:::example A cube-shaped gift box
Lan wants to make a gift box shaped like a cube with side $6$ cm. What is the least area of card she needs, in square centimetres (not counting the gluing flaps)?

**Understand.** The cube has side $6$ cm. We need the area of the card, which is the area of the net.

**Plan.** The net has $6$ squares with side $6$ cm. Work out the area of one square, then multiply by $6$.

**Solution.** The area of one square is $6\times6=36\ \text{(cm}^2\text{)}$. The area of card needed is:
$$36\times6=216\ \text{(cm}^2\text{)}.$$
So she needs $216\ \text{cm}^2$.

**Look back.** Is there another way? Yes: add $36+36+36+36+36+36=216$. Is it reasonable? Yes, because each face is $36\ \text{cm}^2$ and there are $6$ faces.
:::

Next, a cuboid, which has three pairs of equal faces.

:::example A cuboid
A cuboid has length $5$ cm, width $3$ cm and height $2$ cm. Find the total area of the faces of the cuboid.

**Solution.** The cuboid has three pairs of equal faces:
- two faces of size $5$ cm $\times3$ cm, each of area $15\ \text{cm}^2$, so $30\ \text{cm}^2$ for the two;
- two faces of size $5$ cm $\times2$ cm, each of area $10\ \text{cm}^2$, so $20\ \text{cm}^2$ for the two;
- two faces of size $3$ cm $\times2$ cm, each of area $6\ \text{cm}^2$, so $12\ \text{cm}^2$ for the two.

The total area of the faces is $30+20+12=62\ \text{cm}^2$.

So the total area of the faces is $62\ \text{cm}^2$.

![A net of a 5 × 3 × 2 cuboid. The three pairs of opposite faces have matching sizes and colours.](/assets/img/lemonmath80/en/LM-030-g5-nets-of-solids.svg)

:::

Now a cylinder. Find the size of the rectangle in the net.

:::example The net of a cylinder
A cylinder has base radius $5$ cm and height $10$ cm. What are the dimensions of the rectangle in its net? (Take $\pi\approx3.14$.)

**Solution.** The length of the rectangle is the circumference of the base:
$$2\times3.14\times5=31.4\ \text{(cm)}.$$
The width of the rectangle is the height of the cylinder, $10$ cm.

So the rectangle measures $31.4$ cm $\times10$ cm.
:::

Next, work out the area of the whole net.

:::example The area of the net of a cylinder
For the cylinder with base radius $5$ cm and height $10$ cm, find the area of the whole net (two circles and one rectangle).

**Solution.** The area of the rectangle is $31.4\times10=314\ \text{cm}^2$. The area of each circular base is $3.14\times5\times5=78.5\ \text{cm}^2$.

The area of the whole net is:
$$314+2\times78.5=314+157=471\ \text{(cm}^2\text{)}.$$
So the area of the net is $471\ \text{cm}^2$.
:::

Finally, recognising which shape is a net of a cube.

:::example Recognising a net
Which of these shapes is a net of a cube? A: four squares in a row, with one square above the first square and one square below the fourth square. B: six squares in two rows, with three squares in each row.

**Solution.** Shape A folds up: the four squares in the row make the four side faces and the other two squares are the two bases, so there are $6$ different faces.

Shape B does not fold up: when folded, two squares lie on top of each other and one face of the cube is missing.

So shape A is a net of a cube and shape B is not.
:::

:::warning Mistakes to watch out for
- **Thinking that every arrangement of $6$ squares folds into a cube.** **Incorrect** six squares in two rows of three squares form a net. **Why?** When folded, two squares lie on top of each other and a face is missing. **Correction** The cross shape with a row of four squares, one square above and one below.
- **Using the diameter of the base as the length of the rectangle.** **Incorrect** with base radius $5$ cm, the length of the rectangle is $10$ cm. **Why?** The long edge runs all the way round the base, so it equals the circumference of the base. **Correction** $2\times3.14\times5=31.4$ cm.
- **Adding only three faces of a cuboid.** **Incorrect** a $5\times3\times2$ cuboid has total area of faces $15+10+6=31\ \text{cm}^2$. **Why?** a cuboid has $6$ faces, with $2$ of each kind. **Correction** $2\times31=62\ \text{cm}^2$.
:::

## Key terms

:::terms
- net | hình khai triển
- cube | hình lập phương
- cuboid | hình hộp chữ nhật
- cylinder | hình trụ
- face | mặt
- edge | cạnh
- base | đáy
- curved surface | mặt xung quanh
- circle | hình tròn
- circumference | chu vi
:::

## Summary

- A net is a flat shape made of the faces of a solid, joined along edges.
- Cube: $6$ equal squares; cuboid: $6$ rectangles, $3$ pairs of equal rectangles.
- Cylinder: $2$ equal circles for the bases and $1$ rectangle whose length is the circumference of the base and whose width is the height.
- The area of a net is the sum of the areas of the faces.
- Some arrangements of $6$ squares overlap when you fold them up.

A net is like opening a box out flat. Try cutting out and folding a paper net yourself.

## Practice

**A question to start with.** When you unfold a cube, how many square faces can you count?

:::exercise
A cube has side $4$ cm. How many squares are in its net? What is the area of each square? Find the area of the whole net.

::hint
**What you need:** a cube has $6$ faces, which are $6$ equal squares.

**Steps:**
1. Work out the area of one square with side $4$ cm.
2. Multiply by the number of squares.

::solution
A cube has $6$ faces, which are $6$ equal squares. When we open the cube out flat, we get those $6$ squares, so the net is made of $6$ squares, each with side $4$ cm.

The area of each square is:
$$4\times4=16\ \text{(cm}^2\text{)}.$$

The area of the whole net is the total area of the $6$ squares:
$$16\times6=96\ \text{(cm}^2\text{)}.$$

So the net has $6$ squares, each square has area $16\ \text{cm}^2$, and the whole net has area $96\ \text{cm}^2$.

**Answer.** $6$ squares; $16\ \text{cm}^2$; $96\ \text{cm}^2$.
:::

:::exercise
A cuboid has length $8$ cm, width $5$ cm and height $3$ cm. Find the total area of the $6$ faces of the cuboid.

::hint
**What you need:** a cuboid has $3$ pairs of equal faces.

**Steps:**
1. Work out the area of the three different faces.
2. Add the three areas, then multiply by $2$.

::solution
A cuboid has $6$ rectangular faces, in three pairs of equal opposite faces: the two bases, the front and back, and the two sides.

The areas of the three different faces are:
$$8\times5=40\ \text{(cm}^2\text{)};\qquad 8\times3=24\ \text{(cm}^2\text{)};\qquad 5\times3=15\ \text{(cm}^2\text{)}.$$

There are two faces of each kind, so the total area of the $6$ faces is:
$$2\times(40+24+15)=2\times79=158\ \text{(cm}^2\text{)}.$$

So the total area of the $6$ faces of the cuboid is $158\ \text{cm}^2$.

**Answer.** $158\ \text{cm}^2$.
:::

:::exercise
A cylinder has base radius $3$ cm and height $8$ cm. What are the length and the width of the rectangle in its net? (Take $\pi\approx3.14$.)

::hint
**What you need:** the length of the rectangle is the circumference of the base; the width is the height.

**Steps:**
1. Work out the circumference of the circular base.
2. The width is the height of the cylinder.

::solution
The net of a cylinder is made of two circles (the bases) and one rectangle (the curved surface). When the rectangle is rolled up, one side goes exactly once round the base, so the length of the rectangle equals the circumference of the base; the other side equals the height of the cylinder.

The circumference of the base (the length of the rectangle) is:
$$2\times3.14\times3=18.84\ \text{(cm)}.$$

The width of the rectangle equals the height of the cylinder, which is $8$ cm.

So the rectangle has length $18.84$ cm and width $8$ cm.

**Answer.** $18.84$ cm and $8$ cm.
:::

:::exercise
A cylinder has base radius $2$ cm and height $6$ cm. Find the area of the whole net. (Take $\pi\approx3.14$.)

::hint
**What you need:** the area of the net is the area of the rectangle plus the area of the two circular bases.

**Steps:**
1. Work out the circumference of the base, then the area of the rectangle.
2. Work out the area of one base, multiply by $2$, then add.

::solution
The net of a cylinder is made of one rectangle (the curved surface) and two equal circles (the bases). We find the area of each part and add them.

The length of the rectangle equals the circumference of the base:
$$2\times3.14\times2=12.56\ \text{(cm)}.$$

The width of the rectangle equals the height, $6$ cm, so the area of the rectangle is:
$$12.56\times6=75.36\ \text{(cm}^2\text{)}.$$

The area of one base (a circle with radius $2$ cm) is:
$$3.14\times2\times2=12.56\ \text{(cm}^2\text{)},$$
so the two bases have area $12.56\times2=25.12\ \text{(cm}^2\text{)}$.

The area of the whole net is:
$$75.36+25.12=100.48\ \text{(cm}^2\text{)}.$$

So the area of the whole net is $100.48\ \text{cm}^2$.

**Answer.** $100.48\ \text{cm}^2$.
:::

:::exercise
Which of these shapes is a net of a cube? A: four squares in a row, with one square above the first square and one square below the fourth square. B: five squares in a row and one square above the second square.

::hint
**What you need:** a net that folds up must give $6$ different faces, with no faces lying on top of each other.

**Steps:**
1. Imagine folding the row into the side faces.
2. Think about the greatest number of squares a row can have.

::solution
To decide whether a shape is a net of a cube, we imagine folding it up: we must get exactly $6$ faces, with no two squares on top of each other.

Shape A: the row of four squares folds into the four side faces (the fourth square meets the first square again). The square above the first square folds down to make the top, and the square below the fourth square folds up to make the bottom. We get all $6$ faces with no overlap, so shape A folds into a cube.

Shape B: five squares in a row. The first four squares already go all the way round the cube, so when we keep folding, the fifth square lies on top of the first square. Two squares overlap and one face is missing, so shape B is not a net of a cube.

So shape A is a net of a cube.

**Answer.** Shape A.
:::

:::exercise
Suppose a cake box is shaped like a cuboid with length $20$ cm, width $10$ cm and height $5$ cm. What is the least area of card, in square centimetres, needed to make the box (not counting the gluing flaps)?

::hint
**What you need:** the area of card is the total area of the $6$ faces of the cuboid.

**Steps:**
1. Work out the area of the three different faces.
2. Add them and multiply by $2$. Remember the unit.

::solution
Solution

The least amount of card is exactly the total area of the $6$ faces of the box (not counting the flaps). A cuboid has three pairs of equal opposite faces.

The areas of the three different faces are:
$$20\times10=200\ \text{(cm}^2\text{)};\qquad 20\times5=100\ \text{(cm}^2\text{)};\qquad 10\times5=50\ \text{(cm}^2\text{)}.$$

The area of card needed is:
$$2\times(200+100+50)=2\times350=700\ \text{(cm}^2\text{)}.$$

So at least $700\ \text{cm}^2$ of card is needed to make the box.

**Answer.** $700\ \text{cm}^2$.
:::

:::exercise
Suppose a drink can is a cylinder with base diameter $6$ cm and height $12$ cm. What is the area of a label that covers the curved surface of the can exactly? (Take $\pi\approx3.14$.)

::hint
**What you need:** the curved surface unrolls into a rectangle whose length is the circumference of the base; the circumference is the diameter times $3.14$.

**Steps:**
1. Work out the circumference of the base from the diameter.
2. Multiply the circumference by the height.

::solution
Solution

The label covers the curved surface of the can exactly, so when it is laid flat it is a rectangle whose length is the circumference of the base and whose width is the height of the can. The base diameter is $6$ cm, so the circumference is the diameter times $3.14$.

The circumference of the base is:
$$6\times3.14=18.84\ \text{(cm)}.$$

The area of the label is:
$$18.84\times12=226.08\ \text{(cm}^2\text{)}.$$

So the label has area $226.08\ \text{cm}^2$.

**Answer.** $226.08\ \text{cm}^2$.
:::

:::exercise
Remember the lesson on units of area and volume. A cube has side $1$ dm. Its net is made of $6$ squares with side $10$ cm. Find the area of the net in $\text{cm}^2$ and in $\text{dm}^2$.

::hint
**What you need:** $1\ \text{dm}=10$ cm and $1\ \text{dm}^2=100\ \text{cm}^2$.

**Steps:**
1. Work out the area of each square and of the whole net in $\text{cm}^2$.
2. Change the result into $\text{dm}^2$.

::solution
The cube has side $1$ dm $=10$ cm, so its net is made of $6$ squares with side $10$ cm.

The area of each square is:
$$10\times10=100\ \text{(cm}^2\text{)}.$$

The area of the net is:
$$100\times6=600\ \text{(cm}^2\text{)}.$$

Change to $\text{dm}^2$: since $1\ \text{dm}^2=100\ \text{cm}^2$,
$$600\ \text{cm}^2=600\div100\ \text{dm}^2=6\ \text{dm}^2.$$

Check by working in dm: each square has area $1\times1=1\ \text{dm}^2$, so six squares have area $6\ \text{dm}^2$.

So the area of the net is $600\ \text{cm}^2$, which is $6\ \text{dm}^2$.

**Answer.** $600\ \text{cm}^2$, which is $6\ \text{dm}^2$.
:::

:::exercise Challenge
A rectangular piece of card $31.4$ cm long and $10$ cm wide is rolled into the curved surface of a cylinder, with the two short edges meeting. Find the radius of the base of the cylinder. (Take $\pi\approx3.14$.)

::hint
**What you need:** the length of the card is the circumference of the base, and the circumference is $2\times3.14\times$ the radius.

**Steps:**
1. Write the circumference of the base as the length of the card.
2. Find the radius by dividing.

::solution
When the card is rolled into the curved surface of the cylinder, its length of $31.4$ cm goes exactly once round the base, so the circumference of the base is $31.4$ cm; the width of $10$ cm becomes the height of the cylinder.

The circumference of a circle is the radius times $2$ times $3.14$. Let the radius of the base be $r$ (cm). Then
$$2\times3.14\times r=31.4,\ \text{that is,}\ 6.28\times r=31.4.$$

To find the unknown factor, we divide the product by the known factor:
$$r=31.4\div6.28=5\ \text{(cm)}.$$

Check: $2\times3.14\times5=31.4$. Correct.

So the radius of the base of the cylinder is $5$ cm.

**Answer.** The radius of the base is $5$ cm.
:::

## Mini test

:::quiz
::mc NB
The net of a cube is made of
A. $4$ squares.
B. $6$ equal squares.
C. $6$ different rectangles.
D. $5$ squares.
::key B
A cube has $6$ faces, and each face is an equal square. Options A and D have too few faces; C is wrong because the faces are equal squares.

::mc VD
A cuboid with length $5$ cm, width $3$ cm and height $2$ cm has total area of its $6$ faces equal to
A. $31\ \text{cm}^2$.
B. $30\ \text{cm}^2$.
C. $62\ \text{cm}^2$.
D. $124\ \text{cm}^2$.
::key C
The three different faces have areas $15$, $10$, $6$ ($\text{cm}^2$), which total $31$; multiplying by $2$ gives $62\ \text{cm}^2$. Option A only adds three faces; B only counts the two $5\times3$ faces; D multiplies by $4$ instead of $2$.

::mc TH
A cylinder has base radius $5$ cm and height $10$ cm. The length of the rectangle in its net is
A. $78.5$ cm.
B. $15.7$ cm.
C. $10$ cm.
D. $31.4$ cm.
::key D
The length is the circumference of the base: $2\times3.14\times5=31.4$ cm. Option B is half the circumference; C is the height; A is the area of one base.

::mc VD
Suppose a drink can is a cylinder with base diameter $6$ cm and height $12$ cm. A label covering the curved surface has area
A. $226.08\ \text{cm}^2$.
B. $452.16\ \text{cm}^2$.
C. $113.04\ \text{cm}^2$.
D. $18.84\ \text{cm}^2$.
::key A
The circumference of the base is $6\times3.14=18.84$ cm, so the area is $18.84\times12=226.08\ \text{cm}^2$. Option C works out $3.14\times6\times6$; B doubles the correct result; D is the circumference of the base.

::tf NB TH TH VD
Look at the cylinder with base radius $5$ cm and height $10$ cm.
a) Its net is made of $2$ circles and $1$ rectangle.
b) The length of the rectangle is $10$ cm.
c) The area of each circular base is $31.4\ \text{cm}^2$.
d) The area of the rectangle is $314\ \text{cm}^2$.
::key T F F T
a) True. b) False: the length is the circumference of the base, $31.4$ cm, and $10$ cm is the width. c) False: the area of each base is $3.14\times5\times5=78.5\ \text{cm}^2$; $31.4$ is the circumference of the base. d) True: $31.4\times10=314$.

::sa TH
A cube has side $5$ cm. What is the total area of its $6$ faces, in square centimetres?
::key 150
Each face is $5\times5=25\ \text{cm}^2$ and there are $6$ faces, so $25\times6=150\ \text{cm}^2$.

::sa VD
A cuboid has length $6$ cm, width $4$ cm and height $3$ cm. What is the total area of its $6$ faces, in square centimetres?
::key 108
The three different faces have areas $24$, $18$, $12$ ($\text{cm}^2$), which total $54$; multiplying by $2$ gives $108\ \text{cm}^2$.
:::
