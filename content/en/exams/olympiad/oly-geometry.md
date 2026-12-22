---
title: "Geometry: angles, areas and right triangles"
description: "Competition geometry: angle sums, Pythagoras' theorem, areas by cutting and subtracting, similar triangles and circles."
minutes: 45
---

:::goals
- Use the angle sums of triangles and polygons to find angles, even when it takes a few steps.
- Use Pythagoras' theorem and spot the common Pythagorean triples quickly.
- Find areas by cutting a shape up, subtracting pieces, or comparing triangles with the same height.
- Use scale factors: when lengths are multiplied by $k$, areas are multiplied by $k^2$.
:::

In a UKMT or AMC paper, nearly a quarter of the questions come with a diagram. The nice surprise is that almost none of them need a complicated formula: a few angle facts, Pythagoras' theorem, a few ways to find an area, and an eye for the familiar shape hiding inside an unfamiliar one. The key is often one extra line, or working out the part that is "left over" instead of the part you want. This lesson gathers those tools so that you can use them straight away.

## Angles: the facts to know by heart

Almost every angle question uses only these facts: angles on a straight line add up to $180^\circ$, angles around a point add up to $360^\circ$, parallel lines make equal alternate angles, and an isosceles triangle has two equal base angles.

:::theorem Angle sums of polygons
The three angles of a triangle add up to $180^\circ$. A convex polygon with $n$ sides can be cut into $n-2$ triangles, so its interior angles add up to
$$(n-2)\times180^\circ.$$
The exterior angles of any convex polygon (one at each vertex) always add up to $360^\circ$.
:::

:::example The angle of a regular octagon
What is each interior angle of a regular octagon?

**Solution.** An octagon has $8$ sides, so its interior angles add up to $(8-2)\times180^\circ=1080^\circ$.

The eight angles are equal, so each one is $1080^\circ\div8=135^\circ$.

Another way: each exterior angle is $360^\circ\div8=45^\circ$, so each interior angle is $180^\circ-45^\circ=135^\circ$.
:::

:::example An angle bisector in an isosceles triangle
Triangle $ABC$ has $AB=AC$ and $\angle A=40^\circ$. The bisector of angle $B$ meets side $AC$ at $D$. Find $\angle BDC$.

**Solution.** The base angles are equal: $\angle B=\angle C=(180^\circ-40^\circ)\div2=70^\circ$.

The bisector halves angle $B$, so $\angle DBC=35^\circ$.

In triangle $DBC$: $\angle BDC=180^\circ-35^\circ-70^\circ=75^\circ$.
:::

:::diagram Triangle ABC with AB = AC, angle A equal to 40 degrees, and BD the bisector of angle B
alt: Isosceles triangle ABC with apex A at the top, sides AB and AC marked equal, and segment BD joining B to a point D on side AC
point A 0,2.75 "A"
point B -1,0 "B"
point C 1,0 "C"
point D 0.59,1.12 "D"
polygon A B C
segment B D
mark A B 1
mark A C 1
angle B A C "40°"
:::

## Pythagoras' theorem and Pythagorean triples

:::theorem Pythagoras' theorem
In a right-angled triangle with shorter sides $a$, $b$ and hypotenuse $c$:
$$a^2+b^2=c^2.$$
Conversely, if the sides of a triangle satisfy $a^2+b^2=c^2$, the triangle is right-angled.
:::

Competition papers love right-angled triangles whose three sides are all whole numbers, called **Pythagorean triples**. Learn these by heart: $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$, $(7, 24, 25)$. Multiplying all three numbers by the same number gives a new triple, such as $(6, 8, 10)$ or $(9, 12, 15)$. Spotting them saves you from square roots.

:::example The sliding ladder
A ladder $13$ m long leans against a wall, with its foot $5$ m from the wall. The top slides down until it is only $5$ m above the ground. How much further from the wall has the foot moved?

**Solution.** At first, the top is $\sqrt{13^2-5^2}=\sqrt{144}=12$ m high (the triple $5, 12, 13$).

Afterwards the top is $5$ m high, so the foot is $\sqrt{13^2-5^2}=12$ m from the wall.

So the foot has moved $12-5=7$ m further out.
:::

## Areas: cut, rearrange and subtract

The area of a triangle is half the base times the height. Two consequences are used again and again:

- Two triangles with **the same height** have areas in the same ratio as their bases.
- When the shape you want is awkward, find the area of **the whole big shape and subtract the extra pieces**, because the extra pieces are often easy right-angled triangles.

:::example A triangle inside a square
Square $ABCD$ has side $10$ cm. $M$ is the midpoint of $AB$ and $N$ is the midpoint of $BC$. Find the area of triangle $DMN$.

**Solution.** Take the area of the square and subtract the three right-angled triangles in the corners.

Triangle $AMD$ has shorter sides $5$ and $10$: area $\dfrac12\times5\times10=25$. Triangle $MBN$: $\dfrac12\times5\times5=12.5$. Triangle $NCD$: $\dfrac12\times5\times10=25$.

So the area of triangle $DMN$ is $100-25-12.5-25=37.5$ cm².
:::

:::diagram Square ABCD with side 10, M and N the midpoints of AB and BC, and triangle DMN in the middle
alt: Square ABCD, point M in the middle of the top side AB, point N in the middle of the right side BC, and triangle DMN joining the bottom-left corner D to M and N
point A 0,10 "A"
point B 10,10 "B"
point C 10,0 "C"
point D 0,0 "D"
point M 5,10 "M"
point N 10,5 "N"
polygon A B C D
polygon D M N
:::

## Similar triangles and circles

Two triangles are **similar** when their corresponding angles are equal; then their corresponding sides are all in the same ratio $k$. The most common case: a line parallel to one side of a triangle cuts off a small triangle similar to the big one.

:::theorem Lengths and areas when you enlarge
If every length is multiplied by $k$, every area is multiplied by $k^2$ (and every volume by $k^3$).
:::

:::example The trapezium under a parallel line
In triangle $ABC$, $D$ is on $AB$ and $E$ is on $AC$ with $DE$ parallel to $BC$, $AD=2$ and $DB=3$. The area of triangle $ADE$ is $8$. Find the area of the trapezium $DECB$.

**Solution.** Triangle $ADE$ is similar to triangle $ABC$ with scale factor $\dfrac{AD}{AB}=\dfrac25$.

The areas are in the ratio $\left(\dfrac25\right)^2=\dfrac4{25}$, so the area of triangle $ABC$ is $8\times\dfrac{25}4=50$.

So the area of the trapezium is $50-8=42$.
:::

For a circle of radius $r$: the circumference is $2\pi r$ and the area is $\pi r^2$. One fact is used very often: **the angle in a semicircle is a right angle**. So if a right-angled triangle has all three vertices on a circle, its hypotenuse is a diameter.

:::warning Common traps
- **Doubling the sides doubles the area.** No: the area becomes $4$ times as big. Lengths times $k$ means area times $k^2$.
- **Using Pythagoras in a triangle with no right angle.** The theorem needs a right angle, and the hypotenuse is always the longest side.
- **Trusting the diagram.** Papers often say "not drawn to scale". Calculate; do not measure.
- **Mixing up interior and exterior angles.** The exterior angle of a regular polygon with $n$ sides is $360^\circ\div n$; the interior angle is $180^\circ$ minus that.
These traps catch everyone. When you are stuck, think back to square $ABCD$ above: take the whole shape and remove the extra pieces.
:::

:::tip Draw one more line
When you cannot see a way in, try drawing a diagonal, a height, or radii from the centre of a circle to points on it. The extra line usually makes a right-angled or isosceles triangle that you already know how to handle.
:::

:::terms
- interior angle, exterior angle | góc trong, góc ngoài
- regular polygon | đa giác đều
- isosceles triangle | tam giác cân
- angle bisector | tia phân giác
- hypotenuse | cạnh huyền
- Pythagorean triple | bộ ba Pythagore
- similar triangles | tam giác đồng dạng
- scale factor | tỉ số đồng dạng
- circumference | chu vi đường tròn
:::

Competition geometry often needs just a few familiar tools used cleverly. Draw a large, clear diagram and look for hidden right-angled or isosceles triangles.

## Similar exercises

:::exercise A regular polygon with 150-degree angles
Each interior angle of a regular polygon is $150^\circ$. How many sides does it have?

::hint
**What you need:** the exterior angles of a convex polygon add up to $360^\circ$.

**Steps:**
1. Find each exterior angle.
2. Divide $360^\circ$ by the exterior angle.

::solution
Each exterior angle is $180^\circ-150^\circ=30^\circ$.

The exterior angles add up to $360^\circ$, so the number of sides is $360\div30=12$.

**Answer.** $12$ sides.
:::

:::exercise The hypotenuse
A right-angled triangle has shorter sides $9$ cm and $12$ cm. Find the hypotenuse.

::hint
**What you need:** Pythagoras' theorem, or the triple $(3, 4, 5)$.

**Steps:**
1. Notice that $9=3\times3$ and $12=3\times4$.
2. Or work out $\sqrt{9^2+12^2}$.

::solution
We have $9^2+12^2=81+144=225=15^2$.

This is the triple $(3, 4, 5)$ multiplied by $3$.

**Answer.** $15$ cm.
:::

:::exercise A rectangle in a circle
A rectangle with sides $6$ cm and $8$ cm has all four vertices on a circle. Find the area of the circle in terms of $\pi$.

::hint
**What you need:** the angle in a semicircle is a right angle, so the diagonal of the rectangle is a diameter.

**Steps:**
1. Find the diagonal.
2. Take the radius as half the diagonal.

::solution
The diagonal is $\sqrt{6^2+8^2}=\sqrt{100}=10$ cm, and it is a diameter.

The radius is $5$ cm, so the area is $\pi\times5^2=25\pi$ cm².

**Answer.** $25\pi$ cm².
:::

:::exercise Two triangles sharing a vertex
Point $D$ lies on side $BC$ of triangle $ABC$ with $BD=3$ and $DC=5$. The area of triangle $ABD$ is $12$. Find the area of triangle $ABC$.

::hint
**What you need:** triangles $ABD$ and $ADC$ have the same height from $A$.

**Steps:**
1. Compare the bases $BD$ and $DC$.
2. Find the area of triangle $ADC$, then add.

::solution
Triangles $ABD$ and $ADC$ have the same height from $A$, so their areas are in the ratio $BD:DC=3:5$.

The area of triangle $ADC$ is $12\times\dfrac53=20$.

So the area of triangle $ABC$ is $12+20=32$.

**Answer.** $32$.
:::

:::exercise The area of an isosceles triangle
An isosceles triangle has sides $10$, $10$ and $12$. Find its area.

::hint
**What you need:** the height to the base of an isosceles triangle cuts the base in half.

**Steps:**
1. The height splits the base into two pieces of $6$.
2. Use Pythagoras to find the height.

::solution
The height from the apex splits the base $12$ into two pieces of $6$.

The height is $\sqrt{10^2-6^2}=\sqrt{64}=8$ (the triple $6, 8, 10$).

The area is $\dfrac12\times12\times8=48$.

**Answer.** $48$.
:::

## Application exercises

:::exercise Outside the quarter circle
Square $ABCD$ has side $6$ cm. A quarter circle with centre $A$ and radius $6$ cm is drawn inside the square. Find the area of the part of the square outside the quarter circle.

::hint
**What you need:** the area of a quarter circle is $\dfrac14\pi r^2$.

**Steps:**
1. Find the area of the square.
2. Subtract the area of the quarter circle.

::solution
The square has area $6^2=36$ cm².

The quarter circle has area $\dfrac14\pi\times6^2=9\pi$ cm².

So the remaining part has area $36-9\pi$ cm², about $7.73$ cm².

**Answer.** $36-9\pi$ cm².
:::

:::exercise The shortest height
A triangle has sides $7$, $24$ and $25$. Show that it is right-angled, then find the height to the side of length $25$.

::hint
**What you need:** the converse of Pythagoras' theorem, and one area worked out in two ways.

**Steps:**
1. Check that $7^2+24^2=25^2$.
2. Find the area from the two shorter sides, then from the hypotenuse and the height.

::solution
We have $7^2+24^2=49+576=625=25^2$, so the triangle is right-angled with hypotenuse $25$.

Its area is $\dfrac12\times7\times24=84$.

Let $h$ be the height to the hypotenuse: $\dfrac12\times25\times h=84$, so $h=\dfrac{168}{25}=6.72$.

**Answer.** $6.72$.
:::

:::exercise Enlarging a photo
A rectangular photo $10$ cm $\times$ $15$ cm is enlarged (keeping its shape) so that its short side is $25$ cm. How many times bigger is its area?

::hint
**What you need:** lengths times $k$ means area times $k^2$.

**Steps:**
1. Find the scale factor $k$.
2. Square $k$.

::solution
The scale factor is $k=25\div10=2.5$.

The area is multiplied by $k^2=2.5^2=6.25$.

Check: the new photo is $25\times37.5$, with area $937.5$, the old one has area $150$, and $937.5\div150=6.25$.

**Answer.** $6.25$ times.
:::

:::exercise Two bisectors meet
Triangle $ABC$ has $\angle A=50^\circ$. The bisectors of angles $B$ and $C$ meet at $I$. Find $\angle BIC$.

::hint
**What you need:** the angle sum of a triangle.

**Steps:**
1. Find $\angle B+\angle C$.
2. Take half of that sum, then use triangle $IBC$.

::solution
We have $\angle B+\angle C=180^\circ-50^\circ=130^\circ$.

In triangle $IBC$, the angles at $B$ and $C$ are half of $\angle B$ and $\angle C$, so together they make $65^\circ$.

So $\angle BIC=180^\circ-65^\circ=115^\circ$. Notice that the answer does not depend on angles $B$ and $C$ separately.

**Answer.** $115^\circ$.
:::

:::exercise Challenge: a right-angled triangle with perimeter 30
A right-angled triangle has whole-number sides and perimeter $30$. Find its area.

::hint
**What you need:** the Pythagorean triples and their multiples.

**Steps:**
1. Find the perimeters of the triples $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ and their multiples.
2. Find the one whose perimeter is exactly $30$.

::solution
The triple $(3, 4, 5)$ has perimeter $12$; its multiples have perimeters $12, 24, 36, \ldots$, never $30$.

The triple $(5, 12, 13)$ has perimeter exactly $30$. Other triples such as $(8, 15, 17)$ or $(7, 24, 25)$ already have perimeters bigger than $30$.

So the sides are $5$, $12$, $13$, and the area is $\dfrac12\times5\times12=30$.

**Answer.** $30$.
:::

:::quiz
::mc NB
What is the sum of the interior angles of a convex pentagon?
A. $360^\circ$
B. $540^\circ$
C. $720^\circ$
D. $900^\circ$
::key B
$(5-2)\times180^\circ=540^\circ$.

::mc TH
A right-angled triangle has hypotenuse $26$ and one shorter side $10$. What is the other shorter side?
A. $16$
B. $20$
C. $24$
D. $36$
::key C
$\sqrt{26^2-10^2}=\sqrt{576}=24$: the triple $(5, 12, 13)$ times $2$.

::mc TH
Two similar triangles have sides in the ratio $1:3$. The small one has area $5$. What is the area of the large one?
A. $15$
B. $30$
C. $135$
D. $45$
::key D
The area is multiplied by $3^2=9$, so it is $5\times9=45$.

::mc NB
What is the area of a circle with diameter $10$?
A. $25\pi$
B. $10\pi$
C. $100\pi$
D. $20\pi$
::key A
The radius is $5$, so the area is $\pi\times5^2=25\pi$.

::tf NB TH VD VD
A triangle has sides $6$, $8$, $10$.
a) The triangle is right-angled.
b) Its area is $48$.
c) The circle through its three vertices has radius $5$.
d) Its shortest height has length $4.8$.
::key T F T T
a) True: $6^2+8^2=10^2$. b) False: the area is $\dfrac12\times6\times8=24$. c) True: the hypotenuse $10$ is a diameter. d) True: the height to the side $10$ is $\dfrac{2\times24}{10}=4.8$.

::sa TH
Each exterior angle of a regular polygon is $24^\circ$. How many sides does it have?
::key 15
$360\div24=15$.

::sa VD
A rectangle has a diagonal of $13$ and one side of $5$. Find its area.
::key 60
The other side is $\sqrt{13^2-5^2}=12$, so the area is $5\times12=60$.
:::
