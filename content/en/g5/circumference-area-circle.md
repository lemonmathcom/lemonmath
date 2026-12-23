---
title: Circles. Circumference and area of a circle
description: Learn the centre, radius and diameter of a circle, pi ≈ 3.14, then find the circumference and area of a circle in real-life problems.
minutes: 20
---

:::goals
- Recognise the centre, radius and diameter of a circle and of a disc.
- Find the circumference of a circle.
- Find the area of a circle.
- Solve word problems about the circumference and area of a circle.
:::

Suppose Nam’s bicycle wheel has a diameter of $0.6$ m. Each time the wheel rolls through one full turn, the bike travels the distance around the edge of the wheel.

How far does the bike travel in one turn? What about after $100$ turns?

## Let's explore

Take three round objects. Wrap a thread once round each one in turn and measure the length you used. Suppose you get these rounded results:

| Diameter | Circumference (length of thread) | Circumference ÷ diameter |
|---|---|---|
| $5$ cm | $15.7$ cm | $3.14$ |
| $10$ cm | $31.4$ cm | $3.14$ |
| $20$ cm | $62.8$ cm | $3.14$ |

What do you notice in the last column? For every object, dividing the circumference by the diameter gives nearly the same number. We call this number **pi** (written $\pi$). In this lesson we use $\pi\approx3.14$.

:::diagram Circle with centre O, radius OA and diameter BC
alt: A circle with centre O, the radius OA, and the diameter BC passing through the centre O
point O 0,0 below
point A 1.414,1.414 above-right
point B -2,0 left
point C 2,0 right
circle O 2
segment O A
segment B C dashed
label 0.5,0.9 "r"
label -1,-0.4 "d"
:::

:::definition Circle and disc
A **circle** with centre $O$ and radius $r$ is made of all the points at distance $r$ from $O$. A **disc** is the part of the plane inside the circle.

A segment joining the centre to a point on the circle is a **radius** $r$. A segment through the centre joining two points on the circle is a **diameter** $d$, and $d=r\times2$.
:::

:::theorem Circumference and area of a circle
For a circle with diameter $d$ and radius $r$:
- **Circumference:** $C=d\times3.14$ or $C=r\times2\times3.14$.
- **Area:** $S=r\times r\times3.14$.
:::

Why does this work? The circumference formula is just how we define $\pi$: the circumference divided by the diameter is always $\pi\approx3.14$. For the area, cut the disc into many small sectors and place them side by side, alternately upside down, and you get a shape close to a rectangle whose length is half the circumference, that is, $r\times3.14$, and whose width is $r$. The area is $r\times3.14\times r$.

**Connection.** The number $\pi\approx3.14$ is a decimal, so you use the multiplication and division of decimals and the rounding you have learnt.

## Examples

We start with radius and diameter.

:::example Radius and diameter
a) A circle has radius $4$ cm. Find its diameter. b) A circle has diameter $9$ dm. Find its radius.

**Solution.** a) The diameter is $4\times2=8$ cm.

b) The radius is $9\div2=4.5$ dm.

So a) $8$ cm; b) $4.5$ dm.
:::

Next, the circumference.

:::example Finding the circumference
a) A circle with diameter $12$ cm. b) A circle with radius $5$ m.

**Solution.** a) The circumference of the circle is:
$$12\times3.14=37.68\ \text{(cm)}.$$

b) The circumference of the circle is:
$$5\times2\times3.14=31.4\ \text{(m)}.$$

So a) $37.68$ cm; b) $31.4$ m.
:::

Now the area; remember to change the diameter into the radius.

![Why is the area of a circle πr²? Cut into sectors and arrange them alternately.](/assets/img/lemonmath80/en/LM-027-g5-circumference-area-circle.svg)

:::example Finding the area
a) A circle with radius $5$ cm. b) A circle with diameter $8$ dm.

**Solution.** a) The area of the circle is:
$$5\times5\times3.14=78.5\ \text{(cm}^2\text{)}.$$

b) The radius is $8\div2=4$ dm. The area of the circle is:
$$4\times4\times3.14=50.24\ \text{(dm}^2\text{)}.$$

So a) $78.5\ \text{cm}^2$; b) $50.24\ \text{dm}^2$.
:::

If you know the circumference, you can find the diameter.

:::example Finding the diameter
A circle has circumference $62.8$ cm. Find the diameter and the radius of the circle.

**Solution.** From $C=d\times3.14$ we get $d=C\div3.14$. The diameter is:
$$62.8\div3.14=20\ \text{(cm)}.$$
The radius is $20\div2=10$ cm.

So the diameter is $20$ cm and the radius is $10$ cm.
:::

Now back to Nam's bicycle wheel, solved in four steps.

:::example A bicycle wheel
Nam's bicycle wheel has diameter $0.6$ m. How far does the bicycle travel when the wheel rolls $100$ times?

**Understand.** We know the diameter of the wheel. Each time the wheel rolls once, the bicycle travels a distance equal to the circumference of the wheel. We need the distance after $100$ rolls.

**Plan.** Find the circumference of the wheel, then multiply by $100$.

**Solve.** The circumference of the wheel is:
$$0.6\times3.14=1.884\ \text{(m)}.$$
The distance travelled after $100$ rolls is:
$$1.884\times100=188.4\ \text{(m)}.$$
So the bicycle travels $188.4$ m.

**Look back.** Is the answer reasonable? Yes: the circumference is about $3$ times the diameter, $3\times0.6=1.8$ m, close to $1.884$ m. If you round the circumference to two decimal places you get $1.88$ m, so each roll is out by a very small amount.
:::

Finally, a problem about area.

:::example A tablecloth
Suppose a round tablecloth has diameter $1.2$ m. Find the area of the tablecloth, rounded to two decimal places.

**Solution.** The radius of the tablecloth is $1.2\div2=0.6$ m. The area of the tablecloth is:
$$0.6\times0.6\times3.14=1.1304\ \text{(m}^2\text{)}.$$
The thousandths digit is $0<5$, so rounding to two decimal places gives $1.13\ \text{m}^2$.

So the area is about $1.13\ \text{m}^2$.
:::

:::warning Mistakes to watch out for
- **Forgetting to multiply by $2$ when finding the circumference from the radius.** **Incorrect** a radius of $5$ m gives circumference $5\times3.14=15.7$ m. **Why?** $5$ m is the radius, and the diameter is $5\times2=10$ m. **Correction** $5\times2\times3.14=31.4$ m.
- **Using the diameter to find the area.** **Incorrect** a diameter of $8$ dm gives $S=8\times8\times3.14=200.96\ \text{dm}^2$. **Why?** The area formula uses the radius. **Correction** $4\times4\times3.14=50.24\ \text{dm}^2$.
- **Writing the unit of area without the square.** **Incorrect** $S=78.5$ cm. **Why?** Area is measured in square units. **Correction** $78.5\ \text{cm}^2$.
:::

## Key terms

:::terms
- circle | đường tròn
- disc | hình tròn
- centre | tâm
- radius | bán kính
- diameter | đường kính
- circumference | chu vi
- area | diện tích
- pi | số pi
- round | làm tròn
:::

## Summary

- The diameter is $d=r\times2$; the diameter is twice the radius.
- Circumference of a circle: $C=d\times3.14=r\times2\times3.14$.
- Area of a circle: $S=r\times r\times3.14$ (use the **radius**).
- To find the diameter, divide the circumference by $3.14$.
- The number $\pi\approx3.14$ is an approximation; round your answer if the question asks you to.

The circumference goes around the circle, and the area is the space inside. Check whether you are given the radius or the diameter before you start.

## Practice

**A question to start with.** How many radii make up a diameter?

:::exercise
Find the missing numbers:
a) A radius of $7$ cm means a diameter of $?$ cm; b) a diameter of $1.6$ m means a radius of $?$ m; c) a radius of $2.5$ dm means a diameter of $?$ dm.

::hint
**What you need:** the diameter is twice the radius.

**Steps:**
1. Multiply the radius by $2$ to get the diameter.
2. Divide the diameter by $2$ to get the radius.

::solution
The diameter is twice the radius. So to find the diameter we multiply the radius by $2$, and to find the radius we divide the diameter by $2$.

a) A radius of $7$ cm gives a diameter of:
$$7\times2=14\ \text{(cm)}$$

b) A diameter of $1.6$ m gives a radius of:
$$1.6\div2=0.8\ \text{(m)}$$

c) A radius of $2.5$ dm gives a diameter of:
$$2.5\times2=5\ \text{(dm)}$$

So the missing numbers are: a) $14$ cm; b) $0.8$ m; c) $5$ dm.

**Answer.** a) $14$; b) $0.8$; c) $5$.
:::

:::exercise
Find the circumference of the circle with: a) diameter $5$ cm; b) radius $3$ cm; c) diameter $0.4$ m.

::hint
**What you need:** $C=d\times3.14$ or $C=r\times2\times3.14$.

**Steps:**
1. Decide whether you are given the diameter or the radius.
2. Multiply by $3.14$ (and by $2$ first if it is the radius).

::solution
To find the circumference of a circle, we multiply the diameter by $3.14$. If we know the radius, we multiply it by $2$ to get the diameter, then multiply by $3.14$.

a) The circumference of the circle with diameter $5$ cm is:
$$5\times3.14=15.7\ \text{(cm)}$$

b) A circle with radius $3$ cm has diameter $3\times2=6$ cm. Its circumference is:
$$3\times2\times3.14=18.84\ \text{(cm)}$$

c) The circumference of the circle with diameter $0.4$ m is:
$$0.4\times3.14=1.256\ \text{(m)}$$

So the circumferences are $15.7$ cm, $18.84$ cm and $1.256$ m.

**Answer.** a) $15.7$ cm; b) $18.84$ cm; c) $1.256$ m.
:::

:::exercise
Find the area of the circle with: a) radius $3$ cm; b) diameter $10$ dm; c) radius $1.5$ m.

::hint
**What you need:** $S=r\times r\times3.14$.

**Steps:**
1. Find the radius (part b: divide the diameter by $2$).
2. Multiply the radius by itself, then by $3.14$.

::solution
To find the area of a circle, we multiply the radius by the radius, then by $3.14$. If we know the diameter, we first divide it by $2$ to find the radius.

a) The area of the circle with radius $3$ cm is:
$$3\times3\times3.14=28.26\ \left(\text{cm}^2\right)$$

b) The radius of the circle is $10\div2=5$ dm. The area of the circle is:
$$5\times5\times3.14=78.5\ \left(\text{dm}^2\right)$$

c) We have $1.5\times1.5=2.25$. The area of the circle with radius $1.5$ m is:
$$2.25\times3.14=7.065\ \left(\text{m}^2\right)$$

So the areas are $28.26\ \text{cm}^2$, $78.5\ \text{dm}^2$ and $7.065\ \text{m}^2$.

**Answer.** a) $28.26\ \text{cm}^2$; b) $78.5\ \text{dm}^2$; c) $7.065\ \text{m}^2$.
:::

:::exercise
Find the diameter and the radius of the circle with circumference: a) $31.4$ cm; b) $25.12$ m.

::hint
**What you need:** $d=C\div3.14$ and $r=d\div2$.

**Steps:**
1. Divide the circumference by $3.14$ by moving the decimal point.
2. Divide the diameter by $2$.

::solution
Since the circumference equals the diameter times $3.14$, to find the diameter we divide the circumference by $3.14$. Then the radius is the diameter divided by $2$.

a) The diameter of the circle with circumference $31.4$ cm is:
$$31.4\div3.14=10\ \text{(cm)}$$
The radius of the circle is:
$$10\div2=5\ \text{(cm)}$$

b) The diameter of the circle with circumference $25.12$ m is:
$$25.12\div3.14=8\ \text{(m)}$$
The radius of the circle is:
$$8\div2=4\ \text{(m)}$$

So the circle in a) has diameter $10$ cm and radius $5$ cm, and the circle in b) has diameter $8$ m and radius $4$ m.

**Answer.** a) $d=10$ cm, $r=5$ cm; b) $d=8$ m, $r=4$ m.
:::

:::exercise
Suppose Lan's bicycle wheel has diameter $0.65$ m. How far does the bicycle travel when the wheel rolls $10$ times?

::hint
**What you need:** each time the wheel rolls once, the bicycle travels a distance equal to the circumference of the wheel.

**Steps:**
1. What is the circumference of the wheel?
2. Multiply it by $10$ by moving the decimal point.

::solution
Solution

In each roll, the bicycle travels a distance equal to the circumference of the wheel. The circumference of the wheel is:
$$0.65\times3.14=2.041\ \text{(m)}$$

The distance travelled when the wheel rolls $10$ times is:
$$2.041\times10=20.41\ \text{(m)}$$

So the bicycle travels $20.41$ m when the wheel rolls $10$ times.

**Answer.** $20.41$ m.
:::

:::exercise
Suppose a round pond has radius $20$ m. Find the circumference and the area of the pond.

::hint
**What you need:** $C=r\times2\times3.14$ and $S=r\times r\times3.14$.

**Steps:**
1. You are given the radius, so find the circumference with $r\times2\times3.14$.
2. Find the area with $r\times r\times3.14$.

::solution
Solution

The pond is a circle with radius $20$ m. The circumference of the pond is:
$$20\times2\times3.14=125.6\ \text{(m)}$$

The area of the pond is:
$$20\times20\times3.14=1256\ \left(\text{m}^2\right)$$

So the circumference of the pond is $125.6$ m and its area is $1256\ \text{m}^2$.

**Answer.** Circumference $125.6$ m; area $1256\ \text{m}^2$.
:::

:::exercise
A piece of string $94.2$ cm long goes exactly once round a round box. Find the diameter of the box.

::hint
**What you need:** a string that goes exactly once round has length equal to the circumference of the box.

**Steps:**
1. The length of the string is the circumference of the circle.
2. Divide the circumference by $3.14$. Check by multiplying.

::solution
Solution

The string goes exactly once round the box, so its length equals the circumference of the box. Since the circumference is the diameter times $3.14$, the diameter of the box is:
$$94.2\div3.14=30\ \text{(cm)}$$

*Check.* $30\times3.14=94.2$. Correct.

So the diameter of the box is $30$ cm.

**Answer.** $30$ cm.
:::

:::exercise
Remember the review lesson on the area of a square. A square has side $10$ cm, and inside it is drawn a circle with diameter $10$ cm (the circle touches all four sides of the square). Find the area of the part of the square outside the circle.

::hint
**What you need:** the area of a square is side times side; a circle with diameter $10$ cm has radius $5$ cm.

**Steps:**
1. Find the area of the square and the area of the circle.
2. Subtract the area of the circle from the area of the square.

::solution
Solution

The circle has diameter $10$ cm, so its radius is $10\div2=5$ cm.

The area of the square is:
$$10\times10=100\ \left(\text{cm}^2\right)$$

The area of the circle is:
$$5\times5\times3.14=78.5\ \left(\text{cm}^2\right)$$

The area of the part of the square outside the circle is:
$$100-78.5=21.5\ \left(\text{cm}^2\right)$$

So the area of the part of the square outside the circle is $21.5\ \text{cm}^2$.

**Answer.** $21.5\ \text{cm}^2$.
:::

:::exercise Challenge
Circle $A$ has radius $3$ cm and circle $B$ has radius $6$ cm (twice as big). How many times as great as the circumference of $A$ is the circumference of $B$? How many times as great as the area of $A$ is the area of $B$?

::hint
**What you need:** work out the circumference and area of each circle, then divide.

**Steps:**
1. Work out $C$ and $S$ for $A$ and for $B$.
2. Divide the results for $B$ by the results for $A$.

::solution
Solution

Find the circumference and the area of circle $A$ (radius $3$ cm):
$$C_A=3\times2\times3.14=18.84\ \text{(cm)}$$
$$S_A=3\times3\times3.14=28.26\ \left(\text{cm}^2\right)$$

Find the circumference and the area of circle $B$ (radius $6$ cm):
$$C_B=6\times2\times3.14=37.68\ \text{(cm)}$$
$$S_B=6\times6\times3.14=113.04\ \left(\text{cm}^2\right)$$

The number of times the circumference of $B$ is as great as that of $A$ is:
$$37.68\div18.84=2$$

The number of times the area of $B$ is as great as that of $A$ is:
$$113.04\div28.26=4$$

So the circumference of $B$ is $2$ times as great as that of $A$, and the area of $B$ is $4$ times as great as that of $A$.

**Answer.** The circumference is $2$ times as great; the area is $4$ times as great.
:::

## Mini test

:::quiz
::mc TH
The circumference of a circle with diameter $12$ cm is
A. $75.36$ cm.
B. $18.84$ cm.
C. $452.16$ cm.
D. $37.68$ cm.
::key D
$C=12\times3.14=37.68$ cm. Option A multiplies the diameter by $2$ and then by $3.14$; B forgets to multiply by $2$ when using the radius $6$; C is the area, wrongly found using the diameter.

::mc TH
The area of a circle with radius $5$ cm is
A. $78.5\ \text{cm}^2$.
B. $31.4\ \text{cm}^2$.
C. $15.7\ \text{cm}^2$.
D. $314\ \text{cm}^2$.
::key A
$S=5\times5\times3.14=78.5\ \text{cm}^2$. Option B is the circumference; C is $5\times3.14$; D uses the diameter $10$ instead of the radius.

::mc TH
A circle has circumference $62.8$ cm, so its diameter is
A. $10$ cm.
B. $20$ cm.
C. $197.192$ cm.
D. $31.4$ cm.
::key B
$d=62.8\div3.14=20$ cm. Option A is the radius; B multiplies instead of dividing; D divides the circumference by $2$.

::mc VD
Suppose a bicycle wheel has diameter $0.65$ m. When the wheel rolls $10$ times, the bicycle travels
A. $2.041$ m.
B. $204.1$ m.
C. $20.41$ m.
D. $6.5$ m.
::key C
The circumference of the wheel is $0.65\times3.14=2.041$ m, and after $10$ rolls the bicycle travels $20.41$ m. Option A is only one roll; C multiplies by $100$; D multiplies the diameter by $10$.

::tf NB TH TH TH
Look at the circle with radius $4$ dm.
a) The diameter of the circle is $4$ dm.
b) The circumference of the circle is $4\times2\times3.14=25.12$ dm.
c) The area of the circle is $4\times4\times3.14=50.24\ \text{dm}^2$.
d) If the radius is doubled, the circumference is also doubled.
::key F T T T
a) False: the diameter is $4\times2=8$ dm. b) True. c) True. d) True: the circumference is $r\times2\times3.14$, so it doubles when $r$ doubles.

::sa TH
A circle has diameter $20$ cm. What is its circumference in centimetres?
::key 62.8
$C=20\times3.14=62.8$ cm.

::sa TH
A circle has radius $10$ cm. What is its area in square centimetres?
::key 314
$S=10\times10\times3.14=314\ \text{cm}^2$.

::sa TH
Tí the mouse runs inside a wheel with a diameter of $20$ cm. Take $\pi$ as $3.14$. How many centimetres does Tí run when the wheel turns once?
::key 62.8
The distance in one turn equals the circumference of the wheel: $20\times3.14=62.8$ cm.
:::
