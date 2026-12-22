---
title: Geometry and measures
description: "GCSE Maths Higher: polygons, Pythagoras and trigonometry, sine and cosine rules, sectors, solids, similarity, circle theorems, transformations, vectors."
minutes: 50
---

:::goals
- Find angles in polygons and use Pythagoras' theorem, SOHCAHTOA and the exact values of sin, cos and tan for $0^\circ$, $30^\circ$, $45^\circ$, $60^\circ$ and $90^\circ$.
- Use the sine rule, the cosine rule and $\tfrac12ab\sin C$ in triangles without a right angle.
- Find arc lengths, sector areas, and the surface areas and volumes of prisms, cylinders, cones, spheres and pyramids.
- Use scale factors for length, area and volume in similar shapes.
- Apply the circle theorems with reasons, describe transformations fully, and use vectors to prove geometric facts.
:::

Picture a pizza cut into eight equal slices. How long is the crust on one slice, and how much cheese does it carry? Two lines of working answer both questions, as long as you see the slice as a sector of a circle. Much of GCSE geometry works like this: the hard part is recognising the shape inside the problem, and after that a known formula does the work.

Geometry and measures appears on all three GCSE papers, and the Higher tier asks for more than calculation. You must often give **reasons** ("angles in the same segment are equal") and write short proofs. So in this lesson we look at each rule from two sides: how to use it, and why it is true. A rule you understand is a rule you can quote correctly under pressure.

## Angles, Pythagoras and right-angled trigonometry

The interior angles of a polygon with $n$ sides add up to $(n-2)\times180^\circ$, because the polygon can be cut into $n-2$ triangles from one vertex. The exterior angles of any convex polygon add up to $360^\circ$: walk once round the shape and you turn through one full turn. In a **regular** polygon every exterior angle is $\dfrac{360^\circ}{n}$, and interior $+$ exterior $=180^\circ$.

:::example A regular polygon
Each interior angle of a regular polygon is $156^\circ$. How many sides does the polygon have?

**Solution.** We work with the exterior angle, because the exterior angles always add up to $360^\circ$.

Each exterior angle is $180^\circ-156^\circ=24^\circ$.

The number of sides is $n=\dfrac{360^\circ}{24^\circ}=15$.

So the polygon has $15$ sides.
:::

In a right-angled triangle, **Pythagoras' theorem** $a^2+b^2=c^2$ links the three sides, and SOHCAHTOA links sides with angles:
$$\sin\theta=\frac{\text{opp}}{\text{hyp}},\qquad \cos\theta=\frac{\text{adj}}{\text{hyp}},\qquad \tan\theta=\frac{\text{opp}}{\text{adj}}.$$
On the non-calculator paper you need the **exact values**. They come from two triangles: half of an equilateral triangle with side $2$ (angles $30^\circ$, $60^\circ$) and half of a square with side $1$ (angle $45^\circ$).

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}{2}$ | $\dfrac{\sqrt3}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\dfrac{\sqrt3}{2}$ | $\dfrac{\sqrt2}{2}$ | $\dfrac12$ | $0$ |
| $\tan\theta$ | $0$ | $\dfrac{\sqrt3}{3}$ | $1$ | $\sqrt3$ | not defined |

:::example Exact values without a calculator
In triangle $PQR$, angle $Q=90^\circ$, angle $P=60^\circ$ and $PQ=4$ cm. Find the exact length of $QR$ and of $PR$.

**Solution.** From angle $P$, the side $QR$ is opposite and $PQ$ is adjacent, so we use tan:
$$QR=PQ\tan60^\circ=4\sqrt3\text{ cm}.$$

The hypotenuse $PR$ is linked to the adjacent side by cos:
$$PR=\frac{PQ}{\cos60^\circ}=\frac{4}{\tfrac12}=8\text{ cm}.$$

**Check.** $4^2+(4\sqrt3)^2=16+48=64=8^2$, so Pythagoras agrees.

So $QR=4\sqrt3$ cm and $PR=8$ cm.
:::

## Triangles without a right angle

When there is no right angle, label the sides $a$, $b$, $c$ opposite the angles $A$, $B$, $C$.

:::theorem Sine rule, cosine rule and area
$$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C},\qquad a^2=b^2+c^2-2bc\cos A,\qquad \text{Area}=\frac12ab\sin C.$$
:::

How do you choose? Use the **sine rule** when you know a side and its opposite angle (a "matching pair"). Use the **cosine rule** when you know two sides and the angle between them, or all three sides. The area formula needs two sides and the **included** angle. The cosine rule is Pythagoras with a correction term: when $A=90^\circ$, $\cos A=0$ and the rule becomes $a^2=b^2+c^2$.

:::example Three sides given
A triangle has sides $5$ cm, $7$ cm and $8$ cm. Find the angle opposite the $7$ cm side, and the exact area of the triangle.

**Solution.** We know three sides, so we use the cosine rule. Let $b=7$, with $a=5$ and $c=8$:
$$\cos B=\frac{a^2+c^2-b^2}{2ac}=\frac{25+64-49}{2\times5\times8}=\frac{40}{80}=\frac12.$$

Hence $B=60^\circ$.

Angle $B$ lies between the sides $5$ cm and $8$ cm, so
$$\text{Area}=\frac12\times5\times8\times\sin60^\circ=20\times\frac{\sqrt3}{2}=10\sqrt3\text{ cm}^2.$$

So the angle is $60^\circ$ and the area is $10\sqrt3$ cm$^2$.
:::

## Arcs, sectors and solids

A sector with angle $\theta$ is the fraction $\dfrac{\theta}{360}$ of the whole circle, so
$$\text{arc length}=\frac{\theta}{360}\times2\pi r,\qquad \text{sector area}=\frac{\theta}{360}\times\pi r^2.$$
For the eighth of a pizza with radius $16$ cm, the crust is $\dfrac18\times32\pi=4\pi\approx12.6$ cm.

| Solid | Volume | Surface |
|---|---|---|
| prism, cylinder | area of cross-section $\times$ length; $\pi r^2h$ | cylinder: $2\pi rh+2\pi r^2$ |
| pyramid, cone | $\dfrac13\times$ base area $\times$ height; $\dfrac13\pi r^2h$ | cone: curved surface $\pi rl$ ($l$ = slant height) |
| sphere | $\dfrac43\pi r^3$ | $4\pi r^2$ |

Why the $\dfrac13$? Three equal square-based pyramids fit together to make a cube, so a pyramid holds one third of the prism with the same base and height.

:::example A composite solid
A toy is made from a cone of radius $3$ cm and height $4$ cm joined to a hemisphere of radius $3$ cm. Find, in terms of $\pi$:

a) the volume of the toy;

b) the total surface area of the toy.

**Solution.** a) The volume of the cone is
$$\frac13\pi\times3^2\times4=12\pi\text{ cm}^3.$$

The volume of the hemisphere is half of a sphere:
$$\frac12\times\frac43\pi\times3^3=18\pi\text{ cm}^3.$$

So the volume of the toy is $12\pi+18\pi=30\pi$ cm$^3$.

b) The slant height of the cone, by Pythagoras, is $l=\sqrt{3^2+4^2}=5$ cm, so its curved surface is $\pi\times3\times5=15\pi$ cm$^2$.

The curved surface of the hemisphere is half of $4\pi r^2$, that is $2\pi\times3^2=18\pi$ cm$^2$. The flat circles are glued together and are not on the outside.

So the surface area of the toy is $15\pi+18\pi=33\pi$ cm$^2$.
:::

## Similarity, circle theorems, transformations and vectors

### Similar shapes
If lengths are multiplied by $k$, areas are multiplied by $k^2$ and volumes by $k^3$. A box twice as long, twice as wide and twice as tall needs four times the cardboard and holds eight times as much.

:::example Two similar bottles
Two bottles are mathematically similar. Their volumes are $250$ cm$^3$ and $2000$ cm$^3$. The surface area of the smaller bottle is $150$ cm$^2$. Find the surface area of the larger bottle.

**Solution.** The volume scale factor is $\dfrac{2000}{250}=8$, so the length scale factor is $k=\sqrt[3]8=2$.

The area scale factor is $k^2=4$, so the larger surface area is $150\times4=600$ cm$^2$.

So the larger bottle has a surface area of $600$ cm$^2$.
:::

### Circle theorems
| Theorem | Reason to write |
|---|---|
| The angle at the centre is twice the angle at the circumference. | angle at centre is twice angle at circumference |
| Angles in the same segment are equal. | angles in the same segment |
| The angle in a semicircle is $90^\circ$. | angle in a semicircle |
| Opposite angles of a cyclic quadrilateral add up to $180^\circ$. | opposite angles of a cyclic quadrilateral |
| A tangent meets the radius at $90^\circ$; two tangents from a point are equal. | tangent perpendicular to radius; equal tangents |
| The perpendicular from the centre to a chord bisects the chord. | perpendicular from centre bisects chord |
| The angle between a tangent and a chord equals the angle in the alternate segment. | alternate segment theorem |

:::diagram Angle at the centre and angle at the circumference
alt: A circle with centre O; points A and B on the lower part of the circle and C at the top; segments OA, OB, CA and CB; the angle AOB is marked 130 degrees and the angle ACB is marked x
point O 0,0 below
point A -2.72,-1.27 below-left
point B 2.72,-1.27 below-right
point C 0,3 above
circle O 3
segment O A
segment O B
segment C A
segment C B
angle A O B "130°"
angle A C B "x"
:::

:::example Giving reasons
In the diagram, $A$, $B$ and $C$ lie on a circle with centre $O$, and angle $AOB=130^\circ$. Find the size of angle $x=$ angle $ACB$ and the size of angle $OAB$. Give a reason for each step.

**Solution.** Angles $AOB$ and $ACB$ stand on the same arc $AB$, so
$$x=\frac{130^\circ}{2}=65^\circ\quad(\text{angle at the centre is twice the angle at the circumference}).$$

Triangle $OAB$ is isosceles because $OA=OB$ (radii), so its base angles are equal:
$$\text{angle }OAB=\frac{180^\circ-130^\circ}{2}=25^\circ\quad(\text{angles in a triangle add up to }180^\circ).$$

So $x=65^\circ$ and angle $OAB=25^\circ$.
:::

### Transformations
Examiners award full marks only for a **full description**. A reflection needs the mirror line ("in the line $y=x$"). A rotation needs the angle, the direction and the centre ("$90^\circ$ clockwise about $(1, 2)$"). A translation needs a column vector. An enlargement needs the scale factor and the centre. A scale factor between $0$ and $1$ makes the shape smaller; a negative scale factor puts the image on the other side of the centre, upside down. For example, an enlargement with scale factor $-2$ and centre $(0, 0)$ sends $(1, 3)$ to $(-2, -6)$.

### Vectors in proofs
Vectors let you prove facts about lines. Two vectors are **parallel** when one is a number times the other; if they also share a point, the three points are **collinear**.

:::example Diagonals of a parallelogram
$OACB$ is a parallelogram with $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$. $M$ is the midpoint of $AB$. Prove that $O$, $M$ and $C$ lie on a straight line and that $M$ is the midpoint of $OC$.

**Solution.** In a parallelogram $\overrightarrow{AC}=\overrightarrow{OB}=\mathbf{b}$, so $\overrightarrow{OC}=\mathbf{a}+\mathbf{b}$.

We also have $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$. Since $M$ is the midpoint of $AB$,
$$\overrightarrow{OM}=\mathbf{a}+\frac12(\mathbf{b}-\mathbf{a})=\frac12\mathbf{a}+\frac12\mathbf{b}=\frac12(\mathbf{a}+\mathbf{b}).$$

Hence $\overrightarrow{OM}=\dfrac12\overrightarrow{OC}$. The two vectors are parallel and share the point $O$, so $O$, $M$ and $C$ are collinear, and $OM$ is half of $OC$.

So $M$ is the midpoint of $OC$: the diagonals of a parallelogram bisect each other.
:::

:::warning Common traps
- **Polygons:** $\dfrac{360}{n}$ gives the exterior angle, not the interior angle.
- **Exact values:** $\sin30^\circ=\dfrac12$ but $\cos30^\circ=\dfrac{\sqrt3}{2}$; check with the half-equilateral triangle instead of guessing.
- **Cosine rule:** the angle must be the one **between** the two sides you use. Work out $2bc\cos A$ before subtracting.
- **Similar shapes:** never use the length factor for areas or volumes. From volumes, take the cube root first.
- **Circle theorems:** "because of the circle theorem" earns no mark; name the theorem.
- **Cone:** the curved surface uses the slant height $l$, the volume uses the vertical height $h$.
:::

:::tip Quick checks
On the calculator papers, check that your calculator is in **degrees** (a small D on the screen) before any trigonometry. In a triangle, the longest side is opposite the largest angle: if your answer breaks this, look again. With vectors, go round the shape along known sides and write each step as you go.
:::

:::terms
- interior / exterior angle | góc trong / góc ngoài
- regular polygon | đa giác đều
- hypotenuse / opposite / adjacent | cạnh huyền / cạnh đối / cạnh kề
- sine rule / cosine rule | định lí sin / định lí côsin
- included angle | góc xen giữa
- arc / sector | cung / hình quạt
- slant height | đường sinh
- mathematically similar / scale factor | đồng dạng / tỉ số đồng dạng
- cyclic quadrilateral | tứ giác nội tiếp
- alternate segment theorem | định lí góc tạo bởi tiếp tuyến và dây cung
- enlargement | phép vị tự
- collinear | thẳng hàng
:::

GCSE geometry often asks you to give a reason for each angle you find. Practise writing reasons in standard wording, such as "angles on a straight line add to 180°".

## Similar exercises

:::exercise
Each interior angle of a regular polygon is $162^\circ$.

a) Find the number of sides of the polygon.

b) Find the sum of the interior angles of the polygon.

::hint
**What you need:** exterior angle $=180^\circ-$ interior angle; $n=\dfrac{360^\circ}{\text{exterior angle}}$; angle sum $=(n-2)\times180^\circ$.

**Steps:**
1. Find the exterior angle.
2. Divide $360^\circ$ by it.
3. Use $(n-2)\times180^\circ$.

::solution
a) Each exterior angle is $180^\circ-162^\circ=18^\circ$.

The exterior angles add up to $360^\circ$, so $n=\dfrac{360^\circ}{18^\circ}=20$.

b) The sum of the interior angles is
$$(20-2)\times180^\circ=3240^\circ.$$

**Check.** $20\times162^\circ=3240^\circ$, the same answer.

So the polygon has $20$ sides and its interior angles add up to $3240^\circ$.

**Answer.** a) $20$; b) $3240^\circ$.
:::

:::exercise
In triangle $ABC$, angle $B=90^\circ$, angle $A=60^\circ$ and $AC=10$ cm. Without a calculator, find the exact lengths of $BC$ and $AB$.

::hint
**What you need:** $\sin60^\circ=\dfrac{\sqrt3}{2}$, $\cos60^\circ=\dfrac12$.

**Steps:**
1. From angle $A$, $BC$ is opposite and $AB$ is adjacent; $AC$ is the hypotenuse.
2. Use sin for $BC$ and cos for $AB$.

::solution
From angle $A$, the side $BC$ is opposite and $AC$ is the hypotenuse, so
$$BC=AC\sin60^\circ=10\times\frac{\sqrt3}{2}=5\sqrt3\text{ cm}.$$

The side $AB$ is adjacent to angle $A$, so
$$AB=AC\cos60^\circ=10\times\frac12=5\text{ cm}.$$

**Check.** $5^2+(5\sqrt3)^2=25+75=100=10^2$.

So $BC=5\sqrt3$ cm and $AB=5$ cm.

**Answer.** $BC=5\sqrt3$ cm, $AB=5$ cm.
:::

:::exercise
A triangle has sides $3$ cm, $5$ cm and $7$ cm.

a) Find the largest angle of the triangle.

b) Find the exact area of the triangle.

::hint
**What you need:** the largest angle is opposite the longest side; cosine rule $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$; area $=\dfrac12ab\sin C$, with $\sin120^\circ=\dfrac{\sqrt3}{2}$.

**Steps:**
1. Use the cosine rule for the angle opposite $7$ cm.
2. Use the two shorter sides and that angle in the area formula.

::solution
a) The largest angle $C$ is opposite the longest side $c=7$. By the cosine rule with $a=3$, $b=5$:
$$\cos C=\frac{3^2+5^2-7^2}{2\times3\times5}=\frac{9+25-49}{30}=\frac{-15}{30}=-\frac12.$$

Hence $C=120^\circ$. The cosine is negative, so the angle is obtuse.

b) Angle $C$ lies between the sides $3$ cm and $5$ cm, so
$$\text{Area}=\frac12\times3\times5\times\sin120^\circ=\frac{15}{2}\times\frac{\sqrt3}{2}=\frac{15\sqrt3}{4}\text{ cm}^2.$$

So the largest angle is $120^\circ$ and the area is $\dfrac{15\sqrt3}{4}\approx6.50$ cm$^2$.

**Answer.** a) $120^\circ$; b) $\dfrac{15\sqrt3}{4}$ cm$^2$.
:::

:::exercise
A solid is made from a cylinder of radius $4$ cm and height $10$ cm with a hemisphere of radius $4$ cm on top. Find the volume of the solid in terms of $\pi$.

::hint
**What you need:** cylinder $\pi r^2h$; hemisphere $\dfrac12\times\dfrac43\pi r^3=\dfrac23\pi r^3$.

**Steps:**
1. Find the volume of each part.
2. Add, using a common denominator.

::solution
The volume of the cylinder is
$$\pi\times4^2\times10=160\pi\text{ cm}^3.$$

The volume of the hemisphere is
$$\frac23\pi\times4^3=\frac{128\pi}{3}\text{ cm}^3.$$

Adding over the common denominator $3$:
$$160\pi+\frac{128\pi}{3}=\frac{480\pi+128\pi}{3}=\frac{608\pi}{3}\text{ cm}^3.$$

So the volume of the solid is $\dfrac{608\pi}{3}\approx637$ cm$^3$.

**Answer.** $\dfrac{608\pi}{3}$ cm$^3$.
:::

:::exercise
Two jugs are mathematically similar. The smaller jug is $12$ cm tall and the larger jug is $18$ cm tall.

a) The smaller jug holds $800$ cm$^3$. Find the capacity of the larger jug.

b) The surface area of the larger jug is $900$ cm$^2$. Find the surface area of the smaller jug.

::hint
**What you need:** length factor $k$, area factor $k^2$, volume factor $k^3$.

**Steps:**
1. $k=\dfrac{18}{12}$.
2. Multiply by $k^3$ for capacity; divide by $k^2$ to go from large to small area.

::solution
The length scale factor from small to large is $k=\dfrac{18}{12}=1.5$.

a) Capacity scales with $k^3=1.5^3=3.375$, so the larger jug holds
$$800\times3.375=2700\text{ cm}^3.$$

b) Area scales with $k^2=2.25$. Going from large to small we divide:
$$\frac{900}{2.25}=400\text{ cm}^2.$$

So the larger jug holds $2700$ cm$^3$ and the smaller jug has a surface area of $400$ cm$^2$.

**Answer.** a) $2700$ cm$^3$; b) $400$ cm$^2$.
:::

## Application exercises

:::exercise
A lawn is a sector of a circle with radius $6$ m and angle $120^\circ$. A gardener puts plastic edging all the way round the lawn. The edging costs £$3.50$ per metre.

a) Find the area of the lawn, correct to $1$ decimal place.

b) Find the cost of the edging, to the nearest penny.

::hint
**What you need:** sector area $\dfrac{\theta}{360}\pi r^2$; arc $\dfrac{\theta}{360}\times2\pi r$; the perimeter also includes two radii.

**Steps:**
1. $\dfrac{120}{360}=\dfrac13$.
2. Perimeter $=$ arc $+\,6+6$.
3. Multiply the perimeter by £$3.50$.

::solution
The sector is $\dfrac{120}{360}=\dfrac13$ of a full circle.

a) The area of the lawn is
$$\frac13\pi\times6^2=12\pi\approx37.7\text{ m}^2.$$

b) The arc length is $\dfrac13\times2\pi\times6=4\pi\approx12.566$ m.

The edging goes along the arc and the two radii, so its length is
$$4\pi+6+6\approx24.566\text{ m}.$$

The cost is $24.566\times3.50\approx85.98$ pounds.

So the lawn has an area of about $37.7$ m$^2$ and the edging costs £$85.98$.

**Answer.** a) $37.7$ m$^2$; b) £$85.98$.
:::

:::exercise
Two coastguard stations $A$ and $B$ are $8$ km apart on a straight coast. A ship $S$ is out at sea. Angle $SAB=52^\circ$ and angle $SBA=71^\circ$. Find the distance $AS$, correct to $3$ significant figures.

::hint
**What you need:** angles in a triangle add up to $180^\circ$; sine rule $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}$.

**Steps:**
1. Find angle $ASB$.
2. $AS$ is opposite angle $B$; $AB$ is opposite angle $S$.

::solution
The angles of triangle $ASB$ add up to $180^\circ$, so
$$\text{angle }ASB=180^\circ-52^\circ-71^\circ=57^\circ.$$

The side $AS$ is opposite angle $B$, and the known side $AB=8$ km is opposite angle $S$. By the sine rule,
$$\frac{AS}{\sin71^\circ}=\frac{8}{\sin57^\circ},\qquad AS=\frac{8\sin71^\circ}{\sin57^\circ}\approx9.02\text{ km}.$$

So the ship is about $9.02$ km from station $A$.

**Answer.** $9.02$ km.
:::

:::exercise
$ABCD$ is a cyclic quadrilateral. Angle $ABC=(3x+10)^\circ$ and angle $ADC=(2x+20)^\circ$. The line $TA$ is a tangent to the circle at $A$, and angle $TAB=48^\circ$, where $T$ and $C$ are on opposite sides of $AB$.

a) Find the value of $x$ and the size of angle $ABC$.

b) Find the size of angle $ACB$. Give a reason.

::hint
**What you need:** opposite angles of a cyclic quadrilateral add up to $180^\circ$; alternate segment theorem.

**Steps:**
1. Form an equation in $x$.
2. The angle between the tangent $TA$ and the chord $AB$ equals the angle in the alternate segment, at $C$.

::solution
a) Angles $ABC$ and $ADC$ are opposite angles of a cyclic quadrilateral, so they add up to $180^\circ$:
$$(3x+10)+(2x+20)=180.$$

Hence $5x+30=180$, so $5x=150$ and $x=30$.

Then angle $ABC=3\times30+10=100^\circ$.

b) The angle between the tangent $TA$ and the chord $AB$ is $48^\circ$. Angle $ACB$ lies in the alternate segment, so
$$\text{angle }ACB=48^\circ\quad(\text{alternate segment theorem}).$$

So $x=30$, angle $ABC=100^\circ$ and angle $ACB=48^\circ$.

**Answer.** a) $x=30$, angle $ABC=100^\circ$; b) $48^\circ$.
:::

:::exercise
In triangle $OAB$, $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$. $M$ is the midpoint of $OB$. $P$ is the point on $AB$ with $AP:PB=2:1$. $C$ is the point such that $O$ is the midpoint of $AC$.

a) Find $\overrightarrow{MP}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.

b) Prove that $M$, $P$ and $C$ lie on a straight line.

::hint
**What you need:** $\overrightarrow{OP}=\overrightarrow{OA}+\dfrac23\overrightarrow{AB}$; $\overrightarrow{OC}=-\mathbf{a}$; parallel vectors with a common point give collinear points.

**Steps:**
1. Find $\overrightarrow{OP}$, then $\overrightarrow{MP}=\overrightarrow{OP}-\overrightarrow{OM}$.
2. Find $\overrightarrow{MC}=\overrightarrow{OC}-\overrightarrow{OM}$ and compare it with $\overrightarrow{MP}$.

::solution
a) We have $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ and $AP$ is $\dfrac23$ of $AB$, so
$$\overrightarrow{OP}=\mathbf{a}+\frac23(\mathbf{b}-\mathbf{a})=\frac13\mathbf{a}+\frac23\mathbf{b}.$$

Since $\overrightarrow{OM}=\dfrac12\mathbf{b}$,
$$\overrightarrow{MP}=\frac13\mathbf{a}+\frac23\mathbf{b}-\frac12\mathbf{b}=\frac13\mathbf{a}+\frac16\mathbf{b}.$$

b) $O$ is the midpoint of $AC$, so $\overrightarrow{OC}=-\mathbf{a}$ and
$$\overrightarrow{MC}=-\mathbf{a}-\frac12\mathbf{b}=-3\left(\frac13\mathbf{a}+\frac16\mathbf{b}\right)=-3\,\overrightarrow{MP}.$$

Hence $\overrightarrow{MC}$ is parallel to $\overrightarrow{MP}$, and both lines pass through $M$.

So $M$, $P$ and $C$ lie on a straight line.

**Answer.** a) $\overrightarrow{MP}=\dfrac13\mathbf{a}+\dfrac16\mathbf{b}$; b) $\overrightarrow{MC}=-3\,\overrightarrow{MP}$, so the points are collinear.
:::

:::exercise Challenge
A cone-shaped glass stands with its vertex at the bottom. It is $12$ cm deep and its top has radius $6$ cm. Water is poured in to a depth of $8$ cm.

a) What fraction of the glass is full?

b) Find the volume of the water in terms of $\pi$.

::hint
**What you need:** the water forms a cone similar to the whole glass; volume factor $k^3$.

**Steps:**
1. Length factor $k=\dfrac{8}{12}$.
2. Volume of the glass $\dfrac13\pi r^2h$, then multiply by $k^3$.

::solution
a) The water forms a smaller cone, similar to the glass, with length scale factor
$$k=\frac{8}{12}=\frac23.$$

The volume scale factor is $k^3=\dfrac{8}{27}$, so the glass is $\dfrac{8}{27}$ full, a little under a third. Two thirds of the depth holds less than a third of the volume, because the glass is narrow at the bottom.

b) The volume of the whole glass is
$$\frac13\pi\times6^2\times12=144\pi\text{ cm}^3.$$

The volume of water is
$$\frac{8}{27}\times144\pi=\frac{128\pi}{3}\approx134\text{ cm}^3.$$

So the glass is $\dfrac{8}{27}$ full and holds $\dfrac{128\pi}{3}$ cm$^3$ of water.

**Answer.** a) $\dfrac{8}{27}$; b) $\dfrac{128\pi}{3}$ cm$^3$.
:::

## Mini test

:::quiz
::mc NB
Each exterior angle of a regular hexagon is
A. $120^\circ$
B. $60^\circ$
C. $720^\circ$
D. $30^\circ$
::key B
$\dfrac{360^\circ}{6}=60^\circ$. Option A is the interior angle and C is the sum of the interior angles.

::mc NB
The exact value of $\cos30^\circ$ is
A. $\dfrac12$
B. $\dfrac{\sqrt2}{2}$
C. $\dfrac{\sqrt3}{2}$
D. $\sqrt3$
::key C
In half of an equilateral triangle with side $2$, the side next to the $30^\circ$ angle is $\sqrt3$. Option A is $\sin30^\circ$ and D is $\tan60^\circ$.

::mc TH
The point $(1, 3)$ is enlarged with scale factor $-2$ and centre $(0, 0)$. Its image is
A. $(2, 6)$
B. $(-1, -3)$
C. $(-2, 6)$
D. $(-2, -6)$
::key D
Multiply both coordinates by $-2$. Option A ignores the minus sign.

::mc VD
Two solids are similar with lengths in the ratio $2:3$. The smaller has volume $40$ cm$^3$. The volume of the larger is
A. $135$ cm$^3$
B. $60$ cm$^3$
C. $90$ cm$^3$
D. $270$ cm$^3$
::key A
$40\times\left(\dfrac32\right)^3=40\times\dfrac{27}{8}=135$. Option B uses the length factor and C the area factor.

::tf NB NB TH NB
Decide whether each statement is true or false.
a) The angle at the centre is half the angle at the circumference.
b) The angle in a semicircle is $90^\circ$.
c) Opposite angles of a cyclic quadrilateral add up to $180^\circ$.
d) A tangent meets the radius at the point of contact at $90^\circ$.
::key F T T T
a) False: the angle at the centre is **twice** the angle at the circumference. b), c), d) are circle theorems.

::sa TH
The volume of a sphere of radius $3$ cm is $k\pi$ cm$^3$. Find $k$.
::key 36
$\dfrac43\pi\times27=36\pi$.

::sa VD
A triangle has sides $5$ cm and $8$ cm with an angle of $60^\circ$ between them. Find the length of the third side, in cm.
::key 7
$c^2=25+64-2\times5\times8\times\dfrac12=49$, so $c=7$.
:::
