---
title: "Gifted maths: competition geometry"
description: "Similar triangles, cyclic quadrilaterals, tangents, fixed points and geometric extrema for grade 9 competitions, with worked examples and solutions."
minutes: 120
type: pack
---

Plane geometry appears in almost every grade 9 competition, usually as one problem with several parts. The first part asks for a cyclic quadrilateral or a pair of similar triangles, the middle part for a product of lengths, collinear points or a tangent, and the last part for a fixed point or an extreme value. Before you start, you should know the similarity tests, the relations in a right triangle, angles in a circle and the properties of tangents. Draw a large, clear figure for every problem.

In this topic $(O)$ is a circle with centre $O$, $(O, R)$ is the circle with centre $O$ and radius $R$, and $S_{ABC}$ is the area of triangle $ABC$.

## Key ideas

**1. Similar triangles.** Two triangles are similar if one of these holds: the three pairs of corresponding sides are proportional (SSS); two pairs of sides are proportional and the angles between them are equal (SAS); two pairs of angles are equal (AA). Two right triangles are similar if they have one pair of equal acute angles. If $\triangle ABC \sim \triangle A'B'C'$ with ratio $k$, then the ratio of corresponding heights is $k$ and the ratio of the areas is $k^2$.

**2. Relations in a right triangle.** If triangle $ABC$ has a right angle at $A$ and height $AH$, then $AB^2 = BH\cdot BC$, $AC^2 = CH\cdot BC$, $AH^2 = BH\cdot CH$, $AH\cdot BC = AB\cdot AC$. The median to the hypotenuse is half the hypotenuse. In a right triangle, a leg is half the hypotenuse if and only if the angle opposite that leg is $30^\circ$.

**3. Angles in a circle.** An inscribed angle is half of the arc it stands on. Inscribed angles on the same arc (or on equal arcs) are equal, and an angle in a semicircle is a right angle. The angle between a tangent and a chord equals the inscribed angle on the arc inside that angle. Conversely, if $A, B$ are on the circle and the angle $\angle xAB$ equals the inscribed angle on the arc $AB$ that lies inside $\angle xAB$, then $Ax$ is a tangent.

**4. Tests for a cyclic quadrilateral.** The quadrilateral $ABCD$ is cyclic if one of these holds:
- two opposite angles add up to $180^\circ$;
- the exterior angle at one vertex equals the interior angle at the opposite vertex;
- two neighbouring vertices $A, B$ see the side $CD$ under equal angles, that is, $\angle CAD = \angle CBD$ (here $A, B$ are on the same side of $CD$). In particular, if two vertices see a side under a right angle, the four vertices lie on the circle with that side as diameter;
- some point is at the same distance from all four vertices.

**5. Tangents.** A tangent is perpendicular to the radius at the point of contact. If $MA, MB$ are the two tangents from a point $M$ outside $(O)$, then $MA = MB$, $MO$ bisects both $\angle AMB$ and $\angle AOB$, and $MO$ is the perpendicular bisector of $AB$.

**6. Secants and tangents (power of a point).** Let $M$ be a point and $(O)$ a circle. If two lines through $M$ meet $(O)$ at $A, B$ and at $C, D$, then $MA\cdot MB = MC\cdot MD$. If $M$ is outside the circle and $MT$ is a tangent ($T$ is the point of contact), then $MT^2 = MA\cdot MB = MO^2 - R^2$.

*Proof (when $M$ is outside, $MT$ is a tangent and $A$ is between $M$ and $B$).* Triangles $MTA$ and $MBT$ share the angle $M$, and $\angle MTA = \angle MBT$ (the angle between the tangent $TM$ and the chord $TA$ equals the inscribed angle on the arc $TA$). So $\triangle MTA \sim \triangle MBT$ (AA), which gives $\dfrac{MT}{MB} = \dfrac{MA}{MT}$, that is, $MT^2 = MA\cdot MB$. Triangle $MTO$ has a right angle at $T$, so $MT^2 = MO^2 - R^2$.

Conversely, if $A, B$ are on a ray $Mx$, $C, D$ are on a different ray $My$, and $MA\cdot MB = MC\cdot MD$, then $A, B, C, D$ lie on one circle (because $\triangle MAC \sim \triangle MDB$ by SAS).

**7. The $60^\circ$ lemma.** If triangle $XYZ$ has $\angle X = 60^\circ$, then $YZ^2 = XY^2 + XZ^2 - XY\cdot XZ$.

*Proof.* Let $K$ be the foot of the perpendicular from $Z$ to the line $XY$. Since $\angle X = 60^\circ$ is acute, $K$ is on the ray $XY$. Triangle $XKZ$ has a right angle at $K$ and $\angle XZK = 30^\circ$, so $XK = \dfrac{XZ}{2}$ and $ZK^2 = XZ^2 - XK^2 = \dfrac{3XZ^2}{4}$. We have $KY = |XY - XK|$, so
$$YZ^2 = ZK^2 + KY^2 = \frac{3XZ^2}{4} + \left(XY - \frac{XZ}{2}\right)^2 = XY^2 + XZ^2 - XY\cdot XZ.$$

**8. Key techniques.**
- *Collinear points:* prove that an angle is straight ($\angle AMB + \angle BMC = 180^\circ$); prove that two lines through one point are both parallel (or both perpendicular) to the same line; show that a point is the midpoint of a diagonal of a parallelogram; or use the intercept theorem (Thales' theorem) to prove that a line passes through a midpoint.
- *Fixed points:* look at special positions of the moving point to guess the fixed point, then prove that it is always on the line (usually with a constant product such as $OI\cdot OM = R^2$).
- *Geometric extrema:* a perpendicular is shorter than an oblique segment; the triangle inequality; a chord is not longer than a diameter; the AM–GM inequality for two non-negative numbers.
- Always say where the points are in your figure (between, on the same side, on opposite sides), because many angle equalities hold for one arrangement only.

## Problem types and worked examples

### Type 1: Similar triangles and products of lengths

Method: to prove $AB\cdot CD = EF\cdot GH$, rewrite it as $\dfrac{AB}{EF} = \dfrac{GH}{CD}$ and look for two triangles that contain these segments. Use a common angle, right angles or inscribed angles to find equal angles. To compute lengths, write down the ratio of similarity, then find the sides and the areas.

:::example
Triangle $ABC$ has $AB = 6$, $AC = 9$, $BC = 10$. The point $D$ is on the side $AC$ with $\angle ABD = \angle ACB$. Find $AD$, $BD$ and the ratio of the areas of triangles $ABD$ and $BDC$.

![Triangle ABC with AB equal to 6, AC equal to 9 and BC equal to 10. D is on the side AC, and angle ABD equals angle ACB.](/assets/img/hinh-hoc-hsg/vd-1.svg)

**Solution.** In $\triangle ABD$ and $\triangle ACB$, the angle $A$ is common ($D$ is on the side $AC$, so $\angle BAD = \angle BAC$), and $\angle ABD = \angle ACB$ (given). So $\triangle ABD \sim \triangle ACB$ (AA) with ratio $k = \dfrac{AB}{AC} = \dfrac{6}{9} = \dfrac{2}{3}$.

From $\dfrac{AD}{AB} = \dfrac{AB}{AC}$ we get $AD = \dfrac{AB^2}{AC} = \dfrac{36}{9} = 4$. From $\dfrac{BD}{CB} = \dfrac{AB}{AC}$ we get $BD = \dfrac{10\cdot 6}{9} = \dfrac{20}{3}$.

Since $AD = 4 < 9 = AC$, $D$ is between $A$ and $C$, and $DC = 9 - 4 = 5$. Triangles $ABD$ and $BDC$ have the same height from $B$ to the line $AC$, so
$$\frac{S_{ABD}}{S_{BDC}} = \frac{AD}{DC} = \frac{4}{5}.$$
(Check: $\dfrac{S_{ABD}}{S_{ACB}} = k^2 = \dfrac{4}{9}$, so $S_{BDC} = \dfrac{5}{9}S_{ABC}$, and the ratio is indeed $\dfrac45$.)

Answer: $AD = 4$, $BD = \dfrac{20}{3}$, $\dfrac{S_{ABD}}{S_{BDC}} = \dfrac{4}{5}$.
:::

:::example
The acute triangle $ABC$ has altitudes $AD, BE, CF$ ($D \in BC$, $E \in CA$, $F \in AB$) that meet at $H$. Prove that:

a) $BH\cdot BE + CH\cdot CF = BC^2$;

b) $AH\cdot AD + BH\cdot BE + CH\cdot CF = \dfrac{AB^2 + BC^2 + CA^2}{2}$.

![Acute triangle ABC with altitudes AD, BE and CF meeting at H.](/assets/img/hinh-hoc-hsg/vd-2.svg)

**Solution.** As the triangle is acute, the feet of the altitudes are on the sides and $H$ is inside the triangle. So $H$ is between $B$ and $E$, between $C$ and $F$, and between $A$ and $D$.

a) In $\triangle BDH$ and $\triangle BEC$: $\angle BDH = \angle BEC = 90^\circ$, and the angle $\angle DBH = \angle EBC$ is common ($H$ is on the segment $BE$ and $D$ is on the segment $BC$). So $\triangle BDH \sim \triangle BEC$ (AA), which gives $\dfrac{BD}{BE} = \dfrac{BH}{BC}$, that is, $BH\cdot BE = BD\cdot BC$.

In the same way, $\triangle CDH \sim \triangle CFB$ (right angles at $D$ and $F$, common angle $C$) gives $CH\cdot CF = CD\cdot CB$.

Add these; as $D$ is between $B$ and $C$,
$$BH\cdot BE + CH\cdot CF = BC\,(BD + DC) = BC^2.$$

b) Use the argument of part a) for each side. For the side $AB$: $\triangle AFH \sim \triangle ADB$ (right angles at $F$ and $D$, common angle $A$) gives $AH\cdot AD = AF\cdot AB$; $\triangle BFH \sim \triangle BEA$ (right angles at $F$ and $E$, common angle $B$) gives $BH\cdot BE = BF\cdot BA$. As $F$ is between $A$ and $B$,
$$AH\cdot AD + BH\cdot BE = AB\,(AF + FB) = AB^2.$$
In the same way, $CH\cdot CF + AH\cdot AD = CA^2$, and by part a), $BH\cdot BE + CH\cdot CF = BC^2$. Adding the three equalities gives
$$2\,(AH\cdot AD + BH\cdot BE + CH\cdot CF) = AB^2 + BC^2 + CA^2,$$
which is what we had to prove.
:::

### Type 2: Cyclic quadrilaterals and equal angles

Method: look for two vertices that see a side under a right angle (or under equal angles), or for two opposite angles that add up to $180^\circ$. Once you have a cyclic quadrilateral, move angles around with inscribed angles on the same arc, and combine this with the angle between a tangent and a chord.

:::example
The acute triangle $ABC$ ($AB < AC$) is inscribed in the circle $(O)$. The altitudes $BE$ ($E \in AC$) and $CF$ ($F \in AB$) meet at $H$. Prove that the quadrilateral $BCEF$ is cyclic and that $OA \perp EF$.

![Acute triangle ABC inscribed in the circle (O), with altitudes BE and CF meeting at H, the segment EF and the radius OA.](/assets/img/hinh-hoc-hsg/vd-3.svg)

**Solution.** Since $\angle BEC = \angle BFC = 90^\circ$, $E$ and $F$ are on the circle with diameter $BC$. So $BCEF$ is cyclic (the vertices are in the order $B, C, E, F$ on the circle because $E, F$ are on the same side of $BC$).

As $BCEF$ is cyclic, the exterior angle at $F$ equals the interior angle at the opposite vertex $C$: $\angle AFE = \angle ECB = \angle ACB$ ($F$ is between $A$ and $B$).

![The tangent xy to the circle (O) at A. Angles xAB, ACB and AFE are marked equal, so xy is parallel to EF.](/assets/img/hinh-hoc-hsg/vd-3-giai.svg)

Draw the tangent $xy$ to $(O)$ at $A$, with the ray $Ax$ and the point $C$ on opposite sides of the line $AB$. The angle between the tangent ray $Ax$ and the chord $AB$ stands on the arc $AB$ that does not contain $C$, so $\angle xAB = \angle ACB$ (the inscribed angle on that arc).

So $\angle xAB = \angle AFE$. These are alternate angles for the lines $xy$, $EF$ and the transversal $AB$ ($x$ and $E$ are on opposite sides of $AB$, because $E$ is on the side $AC$ and so on the same side as $C$). Hence $xy \parallel EF$. But $OA \perp xy$ (a tangent is perpendicular to the radius), so $OA \perp EF$.
:::

:::example
Let $(O)$ be a circle with diameter $AB$. Let $H$ be a point between $O$ and $B$, and let the chord $CD$ be perpendicular to $AB$ at $H$. The point $M$ is on the minor arc $BC$ ($M$ is different from $B$ and $C$), and the segment $AM$ meets $CD$ at $E$. Prove that:

a) the quadrilateral $MEHB$ is cyclic;

b) $AE\cdot AM = AH\cdot AB = AC^2$.

![Circle (O) with diameter AB and chord CD perpendicular to AB at H, between O and B. M is on the minor arc BC, and AM meets CD at E.](/assets/img/hinh-hoc-hsg/vd-4.svg)

**Solution.** Since $H$ is between $O$ and $B$, the arc $CBD$ is the minor arc and lies on the same side of $CD$ as $B$. As $M$ is on the minor arc $BC$, $A$ and $M$ are on opposite sides of the line $CD$, so the segment $AM$ meets the chord $CD$ at a point $E$ between $A$ and $M$.

a) $\angle AMB = 90^\circ$ (angle in a semicircle), and $E$ is on the segment $AM$, so $\angle EMB = 90^\circ$. Also $\angle EHB = 90^\circ$ (because $CD \perp AB$ at $H$). The points $M, H$ see the segment $EB$ under right angles, so they are on the circle with diameter $EB$. Hence $MEHB$ is cyclic.

b) In $\triangle AHE$ and $\triangle AMB$: $\angle AHE = \angle AMB = 90^\circ$, and the angle $\angle HAE = \angle BAM$ is common ($H$ is on the ray $AB$ and $E$ is on the ray $AM$). So $\triangle AHE \sim \triangle AMB$ (AA), which gives $\dfrac{AH}{AM} = \dfrac{AE}{AB}$, that is, $AE\cdot AM = AH\cdot AB$.

Triangle $ACB$ has a right angle at $C$ (angle in a semicircle) and height $CH$, so $AC^2 = AH\cdot AB$. Hence $AE\cdot AM = AH\cdot AB = AC^2$.

*Remark.* The product $AE\cdot AM$ does not depend on the position of $M$ on the minor arc $BC$.
:::

### Type 3: Tangents, secants and collinear points

Method: use the properties of two tangents from a point, the relation $MT^2 = MA\cdot MB$ and the relations in the right triangle $OTM$. To prove that points are collinear, look for a parallelogram, or for two lines that are both parallel (or perpendicular) to a third.

:::example
From a point $A$ outside the circle $(O)$, draw the two tangents $AB$, $AC$ ($B$, $C$ are the points of contact) and a secant $ADE$ that does not pass through $O$ ($D$ is between $A$ and $E$), such that the ray $AD$ lies between the rays $AB$ and $AO$. Let $H$ be the intersection of $AO$ and $BC$. Prove that:

a) $AD\cdot AE = AH\cdot AO$;

b) the quadrilateral $DHOE$ is cyclic;

c) $HB$ bisects the angle $DHE$.

![Tangents AB and AC and the secant ADE drawn from A to the circle (O). AO meets BC at H. The quadrilateral DHOE is shaded.](/assets/img/hinh-hoc-hsg/vd-5.svg)

**Solution.**

a) Since $AB = AC$ and $OB = OC$, $AO$ is the perpendicular bisector of $BC$, so $AO \perp BC$ at $H$. Triangle $ABO$ has a right angle at $B$ and height $BH$, so $AB^2 = AH\cdot AO$.

In $\triangle ABD$ and $\triangle AEB$: the angle $A$ is common, and $\angle ABD = \angle AEB$ (the angle between the tangent $BA$ and the chord $BD$ equals the inscribed angle $\angle BED$ on the same arc $BD$). So $\triangle ABD \sim \triangle AEB$ (AA), which gives $AB^2 = AD\cdot AE$. Hence $AD\cdot AE = AH\cdot AO$.

b) From $AD\cdot AE = AH\cdot AO$ we get $\dfrac{AD}{AO} = \dfrac{AH}{AE}$. Triangles $ADH$ and $AOE$ share the angle $A$, so $\triangle ADH \sim \triangle AOE$ (SAS). So $\angle AHD = \angle AEO$.

As $H$ is between $A$ and $O$ ($AH = \dfrac{AB^2}{AO} < AO$), $\angle DHO = 180^\circ - \angle AHD$; as $D$ is on the segment $AE$, $\angle AEO = \angle DEO$. Therefore $\angle DHO + \angle DEO = 180^\circ$, and $DHOE$ is cyclic.

c) As in part b), $\dfrac{AH}{AD} = \dfrac{AE}{AO}$ gives $\triangle AHE \sim \triangle ADO$ (SAS), so $\angle AHE = \angle ADO$. Then
$$\angle OHE = 180^\circ - \angle AHE = 180^\circ - \angle ADO = \angle ODE$$
(because $A, D, E$ are collinear with $D$ in the middle). Triangle $ODE$ is isosceles at $O$, so $\angle ODE = \angle OED = \angle AEO = \angle AHD$ (by part b). Hence $\angle AHD = \angle OHE$.

The ray $AE$ starts at the point $A$ of the line $AO$ but does not lie on that line (the secant does not pass through $O$). So all its points other than $A$, including $D$ and $E$, are on the same side of $AO$. By assumption (the ray $AD$ lies between the rays $AB$, $AO$), this is the side that contains $B$. Moreover, $\angle AHD = \angle OHE = \angle ODE$ is a base angle of the isosceles triangle $ODE$, so it is less than $90^\circ$. Since $\angle AHB = \angle OHB = 90^\circ$ and $D$, $E$, $B$ are on the same side of $AO$, the ray $HD$ is inside the angle $AHB$ and the ray $HE$ is inside the angle $OHB$. Therefore
$$\angle DHB = 90^\circ - \angle AHD = 90^\circ - \angle OHE = \angle EHB.$$
So $HB$ bisects $\angle DHE$.
:::

:::example
The acute triangle $ABC$ is inscribed in the circle $(O)$ and has orthocentre $H$. Let $M$ be the midpoint of $BC$ and let $AA'$ be a diameter of $(O)$. Prove that $H, M, A'$ are collinear and that $AH = 2\,OM$.

![Acute triangle ABC inscribed in the circle (O), with orthocentre H and diameter AA'. M is the midpoint of BC.](/assets/img/hinh-hoc-hsg/vd-6.svg)

**Solution.** $\angle ACA' = 90^\circ$ (angle in a semicircle), so $A'C \perp AC$. Also $BH \perp AC$ ($BH$ is part of the altitude from $B$), so $BH \parallel A'C$.

In the same way, $\angle ABA' = 90^\circ$, so $A'B \perp AB$. As $CH \perp AB$, we get $CH \parallel A'B$.

The quadrilateral $BHCA'$ has two pairs of parallel sides, so it is a parallelogram. Its diagonals $BC$ and $HA'$ bisect each other. The midpoint of $BC$ is $M$, so $M$ is also the midpoint of $HA'$. Hence $H, M, A'$ are collinear.

In triangle $AHA'$, $O$ is the midpoint of $AA'$ and $M$ is the midpoint of $A'H$. So $OM$ is a midline, $OM = \dfrac{AH}{2}$, that is, $AH = 2\,OM$.
:::

### Type 4: Fixed points

Method: move the variable point to a few special positions to guess the fixed point (it is often on an axis of symmetry of the figure). Then let $K$ be the point you guessed, defined independently of the moving point, and prove that $K$ is always on the line in question, usually with a constant product of lengths.

:::example
Let $(O)$ be a circle with radius $3\text{ cm}$ and let $d$ be a line at a distance of $5$ cm from $O$. Let $H$ be the foot of the perpendicular from $O$ to $d$. A point $M$ moves on $d$, and $MA$, $MB$ are the tangents from $M$ to $(O)$ ($A$, $B$ are the points of contact). Prove that the line $AB$ always passes through a fixed point $K$, and find $OK$.

![Circle (O) with radius 3 cm and a line d at a distance of 5 cm from O, with H the foot of the perpendicular. Tangents MA and MB are drawn from M on d, and A and B are joined.](/assets/img/hinh-hoc-hsg/vd-7.svg)

**Solution.** *Guess.* When $M$ is at $H$, the figure is symmetric about $OH$, so $AB \perp OH$. So the fixed point (if there is one) must be on $OH$.

![K is on the segment OH, and I is the intersection of OM and AB. Triangles OKI and OMH share the angle O and have right angles at I and H.](/assets/img/hinh-hoc-hsg/vd-7-giai.svg)

Let $K$ be the point on the segment $OH$ with $OK = \dfrac{R^2}{OH} = \dfrac{9}{5}$ cm ($K$ is fixed and does not depend on $M$). We prove that $K$ is on $AB$ for every $M$ on $d$.

Since $MA = MB$ and $OA = OB$, $OM$ is the perpendicular bisector of $AB$. Let $I$ be the intersection of $OM$ and $AB$; then $AB \perp OM$ at $I$. Triangle $OAM$ has a right angle at $A$ and height $AI$, so $OI\cdot OM = OA^2 = 9$. Also, $I$ is on the segment $OM$.

- If $M$ is at $H$: $OI = \dfrac{9}{OH} = OK$, and $I$ and $K$ are both on the ray $OH$, so $I$ and $K$ are the same point and $K$ is on $AB$.
- If $M \ne H$: $OK\cdot OH = 9 = OI\cdot OM$, so $\dfrac{OK}{OM} = \dfrac{OI}{OH}$. Triangles $OKI$ and $OMH$ share the angle $\angle KOI = \angle HOM$ ($K$ is on the ray $OH$ and $I$ is on the ray $OM$), so $\triangle OKI \sim \triangle OMH$ (SAS). Hence $\angle OIK = \angle OHM = 90^\circ$, that is, $KI \perp OM$ at $I$. There is only one line through $I$ perpendicular to $OM$, and it is $AB$. So $K$ is on $AB$.

Conclusion: $AB$ always passes through the fixed point $K$ on the segment $OH$ with $OK = \dfrac{9}{5}$ cm $= 1.8$ cm.
:::

### Type 5: Geometric extrema

Method: express the quantity in terms of one segment or one variable, then use "a perpendicular is shorter than an oblique segment", the triangle inequality or the AM–GM inequality. Always give the position for which equality holds.

:::example
Triangle $ABC$ has a right angle at $A$, $AB = 6$, $AC = 8$. A point $M$ moves on the side $BC$. Let $P$, $Q$ be the feet of the perpendiculars from $M$ to $AB$, $AC$.

a) Find the position of $M$ for which $PQ$ is shortest.

b) Find the position of $M$ for which the area of the quadrilateral $APMQ$ is largest.

![Triangle ABC with a right angle at A, AB equal to 6 and AC equal to 8. MP is perpendicular to AB and MQ is perpendicular to AC. APMQ is shaded.](/assets/img/hinh-hoc-hsg/vd-8.svg)

**Solution.** We have $BC = \sqrt{6^2+8^2} = 10$. The quadrilateral $APMQ$ has $\angle A = \angle P = \angle Q = 90^\circ$, so it is a rectangle (when $M$ is at $B$ or at $C$ it shrinks to a segment, and the conclusions below still hold).

a) The diagonals of a rectangle are equal: $PQ = AM$. Let $H$ be the foot of the altitude from $A$ in triangle $ABC$. As a perpendicular is shorter than an oblique segment, $AM \ge AH = \dfrac{AB\cdot AC}{BC} = \dfrac{48}{10} = 4.8$. Equality holds when $M$ is at $H$, that is, $BM = \dfrac{AB^2}{BC} = 3.6$.

So the smallest value of $PQ$ is $4.8$, when $M$ is the foot of the altitude from $A$ ($BM = 3.6$).

b) Put $u = AP = QM$, $v = AQ = PM$. As $MP \parallel AC$ (both are perpendicular to $AB$), the intercept theorem in triangle $BAC$ gives $\dfrac{PM}{AC} = \dfrac{BM}{BC}$. In the same way, $MQ \parallel AB$ gives $\dfrac{QM}{AB} = \dfrac{CM}{BC}$. Adding,
$$\frac{v}{8} + \frac{u}{6} = \frac{BM + CM}{BC} = 1.$$
By the AM–GM inequality,
$$S_{APMQ} = uv = 48\cdot\frac{u}{6}\cdot\frac{v}{8} \le 48\cdot\left(\frac{\frac u6 + \frac v8}{2}\right)^2 = 12.$$
Equality holds when $\dfrac u6 = \dfrac v8 = \dfrac12$, that is, $\dfrac{BM}{BC} = \dfrac{v}{8} = \dfrac12$: $M$ is the midpoint of $BC$ (then $u = 3$, $v = 4$).

So the largest area of $APMQ$ is $12$, when $M$ is the midpoint of $BC$.
:::

## Common mistakes

:::warning
- Using "inscribed angles on the same arc are equal" when the two vertices are on opposite sides of the chord (in fact, the angles then add up to $180^\circ$). Always check that the two vertices are on the same arc.
- Writing the vertices of similar triangles in the wrong order (for example, $\triangle ABD \sim \triangle ABC$ instead of $\triangle ABD \sim \triangle ACB$), which leads to wrong ratios.
- For a fixed point, checking only a few special positions. These are only for guessing. You must prove the claim for a general position (and treat degenerate cases separately, such as $M$ at $H$ in Example 7).
- For an extreme value, proving the inequality but forgetting the position where equality holds, or giving a position that is not allowed (the point must be on the given side or arc).
:::

## Practice

### Level 1: Core (Exercises 1–5)

:::exercise
Triangle $ABC$ has $AB = 4$, $AC = 6$, $BC = 8$. Take $D$ on the side $AB$ with $AD = 3$ and $E$ on the side $AC$ with $AE = 2$. Prove that $\triangle ADE \sim \triangle ACB$, find $DE$ and prove that the quadrilateral $BDEC$ is cyclic.

![Triangle ABC with AB equal to 4, AC equal to 6 and BC equal to 8. D is on AB with AD equal to 3, and E is on AC with AE equal to 2.](/assets/img/hinh-hoc-hsg/bai-1.svg)

::solution
We have $\dfrac{AD}{AC} = \dfrac36 = \dfrac12$ and $\dfrac{AE}{AB} = \dfrac24 = \dfrac12$, and triangles $ADE$, $ACB$ share the angle $A$. So $\triangle ADE \sim \triangle ACB$ (SAS) with ratio $\dfrac12$, and $DE = \dfrac{CB}{2} = 4$.

By similarity, $\angle ADE = \angle ACB$. As $D$ is between $A$ and $B$, $\angle BDE = 180^\circ - \angle ADE = 180^\circ - \angle BCE$ ($E$ is on the side $AC$, so $\angle BCE = \angle ACB$). In the quadrilateral $BDEC$, the opposite angles satisfy $\angle BDE + \angle BCE = 180^\circ$, so it is cyclic.

Answer: $DE = 4$.
:::

:::exercise
Triangle $ABC$ has a right angle at $A$ and height $AH$ with $BH = 4$, $CH = 9$. Find $AH$, $AB$, $AC$. Let $D$, $E$ be the feet of the perpendiculars from $H$ to $AB$, $AC$. Prove that $AD\cdot AB = AE\cdot AC$ and find $DE$.

![Triangle ABC with a right angle at A and height AH, BH equal to 4 and CH equal to 9. D and E are the feet of the perpendiculars from H to AB and AC.](/assets/img/hinh-hoc-hsg/bai-2.svg)

::solution
$BC = 13$. $AH^2 = BH\cdot CH = 36 \Rightarrow AH = 6$; $AB^2 = BH\cdot BC = 52 \Rightarrow AB = 2\sqrt{13}$; $AC^2 = CH\cdot BC = 117 \Rightarrow AC = 3\sqrt{13}$.

Triangle $AHB$ has a right angle at $H$ and height $HD$, so $AD\cdot AB = AH^2$. Triangle $AHC$ has a right angle at $H$ and height $HE$, so $AE\cdot AC = AH^2$. Hence $AD\cdot AB = AE\cdot AC$.

The quadrilateral $ADHE$ has $\angle A = \angle D = \angle E = 90^\circ$, so it is a rectangle and $DE = AH = 6$.

Answer: $AH = 6$, $AB = 2\sqrt{13}$, $AC = 3\sqrt{13}$, $DE = 6$.
:::

:::exercise
The acute triangle $ABC$ has altitudes $AD$ ($D \in BC$) and $BE$ ($E \in AC$). Prove that the quadrilateral $ABDE$ is cyclic, that $CE\cdot CA = CD\cdot CB$ and that $\angle CDE = \angle CAB$.

![Acute triangle ABC with altitudes AD and BE and the segment DE. The quadrilateral ABDE is shaded.](/assets/img/hinh-hoc-hsg/bai-3.svg)

::solution
Since $\angle ADB = \angle AEB = 90^\circ$, $D$ and $E$ are on the circle with diameter $AB$. So $ABDE$ is cyclic.

In $\triangle CDA$ and $\triangle CEB$: $\angle CDA = \angle CEB = 90^\circ$ and the angle $C$ is common. So $\triangle CDA \sim \triangle CEB$ (AA), which gives $\dfrac{CD}{CE} = \dfrac{CA}{CB}$, that is, $CE\cdot CA = CD\cdot CB$.

So $\dfrac{CD}{CA} = \dfrac{CE}{CB}$. Triangles $CDE$ and $CAB$ share the angle $C$, so $\triangle CDE \sim \triangle CAB$ (SAS), and $\angle CDE = \angle CAB$.
:::

:::exercise
Let $(O, 5)$ be a circle and $A$ a point with $OA = 13$. Draw the tangents $AB$, $AC$ to the circle ($B$, $C$ are the points of contact). Prove that $AO \perp BC$, and find $AB$ and $BC$.

![Circle (O) with radius 5, a point A at a distance of 13 from O, the tangents AB and AC and the chord BC.](/assets/img/hinh-hoc-hsg/bai-4.svg)

::solution
$AB = AC$ (tangents from the same point) and $OB = OC$, so $AO$ is the perpendicular bisector of $BC$, and $AO \perp BC$ at the midpoint $H$ of $BC$.

Triangle $OBA$ has a right angle at $B$: $AB = \sqrt{OA^2 - OB^2} = \sqrt{169 - 25} = 12$. For the height $BH$: $BH\cdot OA = OB\cdot AB \Rightarrow BH = \dfrac{5\cdot 12}{13} = \dfrac{60}{13}$. So $BC = 2BH = \dfrac{120}{13}$.

Answer: $AB = 12$, $BC = \dfrac{120}{13}$.
:::

:::exercise
Let $(O)$ be a circle with diameter $AB = 10$ and $C$ a point on the circle with $AC = 6$. The tangent to $(O)$ at $B$ meets the ray $AC$ at $D$. Find $BC$, $AD$, $CD$, $BD$.

![Circle (O) with diameter AB equal to 10 and a point C on the circle with AC equal to 6. The tangent at B meets the ray AC at D.](/assets/img/hinh-hoc-hsg/bai-5.svg)

::solution
$\angle ACB = 90^\circ$ (angle in a semicircle), so $BC = \sqrt{AB^2 - AC^2} = \sqrt{100 - 36} = 8$.

The tangent at $B$ is perpendicular to $AB$, so triangle $ABD$ has a right angle at $B$. As $BC \perp AD$, $BC$ is its height. So $AB^2 = AC\cdot AD$, which gives $AD = \dfrac{100}{6} = \dfrac{50}{3}$. As $AD > AC$, $C$ is between $A$ and $D$, and $CD = \dfrac{50}{3} - 6 = \dfrac{32}{3}$. Finally, $BD = \sqrt{AD^2 - AB^2} = \sqrt{\dfrac{2500 - 900}{9}} = \dfrac{40}{3}$.

Check: $BC^2 = AC\cdot CD = 6\cdot\dfrac{32}{3} = 64$, correct.

Answer: $BC = 8$, $AD = \dfrac{50}{3}$, $CD = \dfrac{32}{3}$, $BD = \dfrac{40}{3}$.
:::

### Level 2: Challenging (Exercises 6–10)

:::exercise
The acute triangle $ABC$ is inscribed in $(O)$, and its altitudes $AD$, $BE$ meet at $H$. The ray $AD$ meets $(O)$ again at $K$. Prove that $D$ is the midpoint of $HK$.

![Acute triangle ABC inscribed in the circle (O), with altitudes AD and BE meeting at H. The ray AD meets the circle again at K.](/assets/img/hinh-hoc-hsg/bai-6.svg)

::solution
As the triangle is acute, $H$ is inside it, $D$ is between $B$ and $C$, and $K$ is on the arc $BC$ that does not contain $A$. So $H$ and $K$ are on opposite sides of $BC$, and $D$ is between $H$ and $K$.

The arc $KC$ that does not contain $A$ is part of the arc $BC$ that does not contain $A$, so it does not contain $B$ either. The inscribed angles $\angle KBC$ and $\angle KAC$ stand on this arc $KC$, so $\angle KBC = \angle KAC$.

In triangle $ADC$ (right angle at $D$): $\angle KAC = \angle DAC = 90^\circ - \angle ACB$. In triangle $BEC$ (right angle at $E$): $\angle HBC = \angle EBC = 90^\circ - \angle ACB$. So $\angle HBD = \angle KBD$.

In triangle $BHK$, $BD$ is both an altitude ($BD \perp HK$) and an angle bisector. So the triangle is isosceles at $B$, and $BD$ is also a median. Hence $D$ is the midpoint of $HK$.
:::

:::exercise
Two circles $(O)$ and $(O')$ meet at $A$ and $B$. A line through $A$ meets $(O)$ again at $C$ and $(O')$ again at $D$ so that $A$ is between $C$ and $D$. The tangent to $(O)$ at $C$ and the tangent to $(O')$ at $D$ meet at $M$. Prove that $M, C, B, D$ lie on one circle.

![Circles (O) and (O') meet at A and B. A line through A meets (O) at C and (O') at D. The tangents at C and D meet at M.](/assets/img/hinh-hoc-hsg/bai-7.svg)

::solution
The angle between the tangent ray $CM$ and the chord $CA$ of $(O)$ equals the inscribed angle on the arc $CA$: $\angle MCA = \angle CBA$. In the same way, for $(O')$: $\angle MDA = \angle DBA$. (Here $M$ and $B$ are on opposite sides of the line $CD$, so the arcs $CA$, $DA$ inside the angles $\angle MCA$, $\angle MDA$ are the ones that do not contain $B$. Indeed, if $M$ and $B$ were on the same side of $CD$, those arcs would contain $B$, so $\angle MCA = 180^\circ - \angle CBA$ and $\angle MDA = 180^\circ - \angle DBA$. Then the two angles $\angle MCD + \angle MDC$ of triangle $MCD$ would add up to $360^\circ - \angle CBD > 180^\circ$, which is impossible.)

As $A$ is between $C$ and $D$, the ray $BA$ is between the rays $BC$, $BD$, so $\angle CBD = \angle CBA + \angle ABD$. In triangle $MCD$:
$$\angle CMD = 180^\circ - \angle MCD - \angle MDC = 180^\circ - \angle CBA - \angle DBA = 180^\circ - \angle CBD.$$
In the quadrilateral $MCBD$ (with $M$, $B$ on opposite sides of $CD$), $\angle CMD + \angle CBD = 180^\circ$, so it is cyclic. Hence $M, C, B, D$ lie on one circle.
:::

:::exercise
Triangle $ABC$ has $\angle A = 60^\circ$. The angle bisectors $BD$ ($D \in AC$) and $CE$ ($E \in AB$) meet at $I$. Prove that $ID = IE$.

![Triangle ABC with angle A equal to 60 degrees. The angle bisectors BD and CE meet at I.](/assets/img/hinh-hoc-hsg/bai-8.svg)

::solution
$I$ is the intersection of two angle bisectors, so it is the incentre and $AI$ bisects the angle $A$. We have
$$\angle IBC + \angle ICB = \frac{\angle B + \angle C}{2} = \frac{180^\circ - 60^\circ}{2} = 60^\circ \;\Rightarrow\; \angle BIC = 120^\circ.$$
$\angle EID = \angle BIC = 120^\circ$ (vertically opposite angles). In the quadrilateral $AEID$, $\angle EAD + \angle EID = 60^\circ + 120^\circ = 180^\circ$, so it is cyclic. In this circle, the equal inscribed angles $\angle EAI = \angle IAD$ ($AI$ is a bisector) stand on the chords $EI$ and $ID$, so $IE = ID$.
:::

:::exercise
Let $xOy$ be a right angle. A point $A$ moves on the ray $Ox$ and a point $B$ moves on the ray $Oy$ ($A, B$ are different from $O$) so that $OA + OB = 8$ cm. Prove that the perpendicular bisector of $AB$ always passes through a fixed point.

![Right angle xOy with A on the ray Ox, B on the ray Oy and the perpendicular bisector of AB.](/assets/img/hinh-hoc-hsg/bai-9.svg)

::solution
![The square OEKF with side 4 cm. The right triangles KEA and KFB are congruent, so KA equals KB.](/assets/img/hinh-hoc-hsg/bai-9-giai.svg)

*Guess:* when $OA = OB = 4$, the perpendicular bisector of $AB$ is the bisector of the angle $xOy$. So we look for the fixed point on this bisector.

Let $K$ be the point such that $OEKF$ is a square of side $4$ cm with $E \in Ox$, $F \in Oy$ ($K$ is fixed). We have $EA = |OA - 4|$ and $FB = |OB - 4| = |4 - OA| = EA$ (because $OB = 8 - OA$). The right triangles $KEA$ and $KFB$ (with right angles at $E$, $F$) have $KE = KF = 4$ and $EA = FB$, so $KA = KB$ (if $EA = FB = 0$, then $KA = KB = 4$). So $K$ is always on the perpendicular bisector of $AB$.

Answer: the perpendicular bisector of $AB$ always passes through the point $K$ that is $4$ cm from each of the rays $Ox$, $Oy$ (the fourth vertex of the square $OEKF$).
:::

:::exercise
Let $(O, R)$ be a circle and $AB = R\sqrt3$ a chord. A point $M$ moves on the major arc $AB$. Find the position of $M$ for which:

a) the area of triangle $MAB$ is largest;

b) the sum $MA + MB$ is largest.

![Circle (O) with radius R, a chord AB equal to R times the square root of 3 and a point M on the major arc AB.](/assets/img/hinh-hoc-hsg/bai-10.svg)

::solution
![H is the midpoint of AB, and MK is the height of triangle MAB. The path M to O to H is longer than MH, and MH is longer than MK.](/assets/img/hinh-hoc-hsg/bai-10-giai.svg)

Let $H$ be the midpoint of $AB$. Then $OH \perp AB$ and $OH = \sqrt{R^2 - \dfrac{3R^2}{4}} = \dfrac R2$.

a) Let $MK$ be the height of triangle $MAB$. We have $MK \le MH \le MO + OH = \dfrac{3R}{2}$ (a perpendicular is shorter than an oblique segment; the triangle inequality). So $S_{MAB} = \dfrac12 AB\cdot MK \le \dfrac12\cdot R\sqrt3\cdot\dfrac{3R}{2} = \dfrac{3\sqrt3 R^2}{4}$. Equality holds when $K$ is at $H$ and $O$ is between $M$ and $H$, that is, $M$ is the midpoint of the major arc $AB$.

b) In triangle $AOH$ (right angle at $H$), $OH = \dfrac{OA}{2}$, so $\angle OAH = 30^\circ$ and $\angle AOH = 60^\circ$. So $\angle AOB = 120^\circ$ and the minor arc $AB$ is $120^\circ$. As $M$ is on the major arc, $\angle AMB = 60^\circ$. By the $60^\circ$ lemma (Key idea 7),
$$AB^2 = MA^2 + MB^2 - MA\cdot MB = (MA + MB)^2 - 3\,MA\cdot MB.$$
Since $MA\cdot MB \le \dfrac{(MA+MB)^2}{4}$, we get $AB^2 \ge \dfrac{(MA+MB)^2}{4}$, that is, $MA + MB \le 2AB = 2R\sqrt3$. Equality holds when $MA = MB$, that is, $M$ is the midpoint of the major arc $AB$ (then triangle $MAB$ is equilateral).

Answer: in both parts, $M$ is the midpoint of the major arc $AB$; $\max S_{MAB} = \dfrac{3\sqrt3R^2}{4}$, $\max(MA + MB) = 2R\sqrt3$.
:::

### Level 3: Competition (Exercises 11–15)

:::exercise
The acute triangle $ABC$ has altitudes $AD$, $BE$, $CF$ that meet at $H$. Let $M$ be the midpoint of $BC$ and $N$ the midpoint of $AH$. Prove that $ME$ and $MF$ are tangents to the circle with diameter $AH$.

![Acute triangle ABC with altitudes meeting at H, the circle with diameter AH and centre N, the midpoint M of BC and the segments ME and MF.](/assets/img/hinh-hoc-hsg/bai-11.svg)

::solution
Since $\angle AEH = \angle AFH = 90^\circ$, $E$ and $F$ are on the circle with centre $N$ and diameter $AH$. We have to prove that $NE \perp ME$ (and in the same way $NF \perp MF$).

$NA = NE$, so $\angle NEA = \angle NAE = \angle DAC$ ($N$, $H$ are on the segment $AD$ and $E$ is on the segment $AC$). Triangle $BEC$ has a right angle at $E$ and median $EM = \dfrac{BC}{2} = MC$, so $\angle MEC = \angle MCE = \angle ACB$. As triangle $ADC$ has a right angle at $D$,
$$\angle NEA + \angle MEC = \angle DAC + \angle ACB = 90^\circ.$$
$N$ and $M$ are both on the same side of $AC$ as $B$ ($N$ is inside the triangle and $M$ is on the side $BC$). In this half-plane, the ray $EN$ makes the angle $\angle NEA$ with $EA$, and the ray $EM$ makes the angle $180^\circ - \angle MEC$ with $EA$. Since $\angle NEA < 180^\circ - \angle MEC$, the ray $EN$ is between $EA$ and $EM$, and
$$\angle NEM = 180^\circ - \angle NEA - \angle MEC = 90^\circ.$$
So $ME \perp NE$ at the point $E$ of the circle, and $ME$ is a tangent. In exactly the same way (with $E$, $C$ replaced by $F$, $B$), $MF$ is a tangent.
:::

:::exercise
Let $(O, 4)$ be a circle and $A$ a fixed point with $OA = 8$. A variable line through $A$ that does not pass through $O$ cuts the circle at $M$, $N$. The tangents to the circle at $M$ and $N$ meet at $P$. Prove that $P$ always lies on a fixed line, and describe that line.

![Circle (O) with radius 4 and a point A with OA equal to 8. A line through A meets the circle at M and N. The tangents at M and N meet at P.](/assets/img/hinh-hoc-hsg/bai-12.svg)

::solution
![I is the intersection of OP and MN, and K is on the segment OA with OK equal to 2. P lies on the line Δ perpendicular to OA at K.](/assets/img/hinh-hoc-hsg/bai-12-giai.svg)

Since $PM = PN$ and $OM = ON$, $OP$ is the perpendicular bisector of $MN$. Let $I$ be the intersection of $OP$ and $MN$; then $OP \perp MN$ at $I$ ($I \ne O$ because $MN$ does not pass through $O$; $I \ne A$ because $I$ is inside the circle and $A$ is outside). Triangle $OMP$ has a right angle at $M$ and height $MI$, so $OI\cdot OP = OM^2 = 16$. Also $\angle OIA = 90^\circ$.

Let $K$ be the point on the segment $OA$ with $OK = \dfrac{16}{OA} = 2$, and let $\Delta$ be the line perpendicular to $OA$ at $K$ ($K$ and $\Delta$ are fixed). We have $OK\cdot OA = 16 = OI\cdot OP$, so $\dfrac{OK}{OP} = \dfrac{OI}{OA}$. Triangles $OKP$ and $OIA$ share the angle $\angle KOP = \angle AOI$ ($K$ is on the ray $OA$ and $I$ is on the ray $OP$), so $\triangle OKP \sim \triangle OIA$ (SAS). Hence $\angle OKP = \angle OIA = 90^\circ$, that is, $PK \perp OA$, and $P \in \Delta$.

Answer: $P$ always lies on the line perpendicular to $OA$ at the point $K$ of the segment $OA$ with $OK = 2$ (that is, $K$ is the midpoint of the radius that lies on $OA$).
:::

:::exercise
Let $ABCD$ be a square of side $6$. The points $M$, $N$ move on the sides $BC$, $CD$ so that $\angle MAN = 45^\circ$.

a) Prove that $MN = BM + DN$ and that the distance from $A$ to $MN$ is $6$.

b) Prove that the perimeter of triangle $CMN$ is constant.

c) Find the minimum area of triangle $AMN$.

![Square ABCD with side 6, M on BC, N on CD and angle MAN equal to 45 degrees.](/assets/img/hinh-hoc-hsg/bai-13.svg)

::solution
![N' is on the ray opposite to BC with BN' equal to DN. Triangles AMN and AMN' are congruent.](/assets/img/hinh-hoc-hsg/bai-13-giai.svg)

Put $BM = x$, $DN = y$ with $0 \le x, y \le 6$.

a) On the ray opposite to $BC$ take $N'$ with $BN' = DN = y$. The right triangles $ABN'$ and $ADN$ have $AB = AD$ and $BN' = DN$, so they are congruent. So $AN' = AN$ and $\angle BAN' = \angle DAN$. Then
$$\angle MAN' = \angle MAB + \angle BAN' = \angle MAB + \angle DAN = 90^\circ - \angle MAN = 45^\circ = \angle MAN.$$
Triangles $AMN$ and $AMN'$ share $AM$, and $AN = AN'$, $\angle MAN = \angle MAN'$, so they are congruent (SAS). Therefore $MN = MN' = MB + BN' = x + y$. Congruent triangles have equal corresponding heights. The height from $A$ in triangle $AMN'$ is $AB = 6$ (because $AB \perp BC$), so the distance from $A$ to $MN$ is $6$.

b) The perimeter of triangle $CMN$ is $CM + CN + MN = (6 - x) + (6 - y) + (x + y) = 12$, which is constant.

c) By part a), $S_{AMN} = \dfrac12\cdot 6\cdot MN = 3(x + y)$. Put $s = x + y$. By Pythagoras' theorem in triangle $CMN$ (right angle at $C$),
$$(6 - x)^2 + (6 - y)^2 = (x + y)^2 \;\Leftrightarrow\; 72 - 12s = 2xy \;\Leftrightarrow\; xy = 36 - 6s.$$
Since $xy \le \dfrac{s^2}{4}$, $36 - 6s \le \dfrac{s^2}{4}$, that is, $s^2 + 24s - 144 \ge 0$, or $(s + 12)^2 \ge 288$. As $s \ge 0$, $s + 12 \ge 12\sqrt2$, so $s \ge 12(\sqrt2 - 1)$. Hence $S_{AMN} \ge 36(\sqrt2 - 1)$.

Equality needs $x = y = 6(\sqrt2 - 1) \approx 2.49$ (which lies in $[0, 6]$). *Check* that this position satisfies $\angle MAN = 45^\circ$: take $M$, $N$ with $BM = DN = x = 6(\sqrt2-1)$ and construct $N'$ as in part a). Triangle $CMN$ is a right isosceles triangle at $C$, so $MN = (6 - x)\sqrt2 = (12 - 6\sqrt2)\sqrt2 = 12\sqrt2 - 12 = 2x = MN'$. Triangles $AMN$ and $AMN'$ have three pairs of equal sides ($AM$ is common, $AN = AN'$, $MN = MN'$), so they are congruent (SSS). Therefore $\angle MAN = \angle MAN' = \angle MAB + \angle DAN = 90^\circ - \angle MAN$, that is, $\angle MAN = 45^\circ$. Then $S_{AMN} = 3\cdot 2x = 36(\sqrt2 - 1)$.

Answer: $\min S_{AMN} = 36(\sqrt2 - 1)$, attained when $BM = DN = 6(\sqrt2 - 1)$.
:::

:::exercise
The trapezium $ABCD$ ($AB \parallel CD$) has $AB = 4$, $CD = 10$. The diagonals $AC$ and $BD$ meet at $O$, and the lines $AD$ and $BC$ meet at $K$. Let $M$, $N$ be the midpoints of $AB$, $CD$. Prove that $K, M, O, N$ are collinear, and find the ratios $\dfrac{OM}{ON}$ and $\dfrac{KM}{KN}$.

![Trapezium ABCD with bases AB equal to 4 and CD equal to 10. The diagonals meet at O, and the sides AD and BC extended meet at K. M and N are the midpoints of AB and CD.](/assets/img/hinh-hoc-hsg/bai-14.svg)

::solution
Since $AB < CD$, $K$ is on the same side of $CD$ as $AB$, $A$ is between $K$ and $D$, and $B$ is between $K$ and $C$.

*$K, M, N$ are collinear.* The ray $KM$ is inside the angle $DKC$, so it meets the segment $DC$ at a point $N_1$. As $AM \parallel DN_1$ and $MB \parallel N_1C$, the intercept theorem in triangles $KDN_1$, $KN_1C$ gives
$$\frac{AM}{DN_1} = \frac{KM}{KN_1} = \frac{MB}{N_1C}.$$
But $AM = MB$, so $DN_1 = N_1C$, that is, $N_1$ is the point $N$.

*$O, M, N$ are collinear.* The line $MO$ meets the line $CD$ at a point $N_2$ ($O$ is between $M$ and $N_2$). As $AM \parallel CN_2$ and $MB \parallel N_2D$,
$$\frac{AM}{CN_2} = \frac{OM}{ON_2} = \frac{MB}{DN_2}.$$
So $CN_2 = DN_2$, and $N_2$ is the point $N$.

The lines $KN$ and $ON$ are both the line $MN$, so $K, M, O, N$ are collinear. From the ratios above,
$$\frac{OM}{ON} = \frac{AM}{CN} = \frac{2}{5}, \qquad \frac{KM}{KN} = \frac{AM}{DN} = \frac{2}{5}.$$

Answer: $\dfrac{OM}{ON} = \dfrac{KM}{KN} = \dfrac{2}{5}$.
:::

:::exercise
Let $(O, R)$ be a circle and $A$ a point with $OA = 2R$. Draw the tangents $AB$, $AC$ ($B$, $C$ are the points of contact); the segment $OA$ meets the circle at $D$. A point $M$ moves on the minor arc $BC$ ($M$ is different from $B$, $C$), and the tangent at $M$ meets the segments $AB$, $AC$ at $P$, $Q$.

a) Prove that triangle $ABC$ is equilateral and that $D$ is the incentre of triangle $ABC$.

b) Prove that the perimeter of triangle $APQ$ is constant and that $\angle POQ = 60^\circ$.

c) Find the minimum length of $PQ$ in terms of $R$.

![Circle (O) with radius R, a point A with OA equal to 2R and the tangents AB and AC. OA meets the circle at D. The tangent at M on the minor arc BC meets AB at P and AC at Q.](/assets/img/hinh-hoc-hsg/bai-15.svg)

::solution
a) Triangle $OBA$ has a right angle at $B$ and $OB = R = \dfrac{OA}{2}$, so $\angle OAB = 30^\circ$. In the same way $\angle OAC = 30^\circ$, so $\angle BAC = 60^\circ$. Triangle $ABC$ is isosceles at $A$ ($AB = AC$) with apex angle $60^\circ$, so it is equilateral, with side $AB = \sqrt{4R^2 - R^2} = R\sqrt3$.

$OD = R = \dfrac{OA}{2}$, so $D$ is the midpoint of the hypotenuse $OA$ of the right triangle $OBA$. Therefore $DB = DA$ and $\angle DBA = \angle DAB = 30^\circ = \dfrac12\angle ABC$. So $BD$ bisects the angle $B$; and $AD$ (which lies on $AO$) bisects the angle $A$. Hence $D$ is the incentre of triangle $ABC$.

b) By the property of tangents from a point, $PM = PB$ and $QM = QC$. As $M$ is between $P$ and $Q$,
$$AP + PQ + QA = AP + PB + QC + QA = AB + AC = 2R\sqrt3,$$
which is constant. By the same property, $OP$ bisects $\angle BOM$ and $OQ$ bisects $\angle MOC$, and the ray $OM$ is inside the angle $BOC$ (because $M$ is on the minor arc $BC$). In the quadrilateral $ABOC$, $\angle BOC = 360^\circ - 90^\circ - 90^\circ - 60^\circ = 120^\circ$, so
$$\angle POQ = \frac{\angle BOM + \angle MOC}{2} = \frac{\angle BOC}{2} = 60^\circ.$$

c) Put $t = R\sqrt3$, $p = AP$, $q = AQ$, $s = p + q$. By part b), $PQ = 2t - s > 0$, so $s < 2t$. By the $60^\circ$ lemma for triangle $APQ$ ($\angle A = 60^\circ$),
$$(2t - s)^2 = p^2 + q^2 - pq = s^2 - 3pq \;\Rightarrow\; pq = \frac{4t(s - t)}{3}.$$
Since $pq \le \dfrac{s^2}{4}$, $16t(s - t) \le 3s^2$, that is, $3s^2 - 16ts + 16t^2 \ge 0$, or $(3s - 4t)(s - 4t) \ge 0$. As $s < 2t < 4t$, $s - 4t < 0$, so $3s - 4t \le 0$ and $s \le \dfrac{4t}{3}$. Hence
$$PQ = 2t - s \ge \frac{2t}{3} = \frac{2R\sqrt3}{3}.$$
Equality holds when $p = q = \dfrac{2t}{3}$. When $M$ is at $D$, the tangent at $D$ is perpendicular to $OA$, so $AP = AQ$ (triangle $APQ$ is isosceles, with $AD$ as height and bisector). Put $p = q$ in $pq = \dfrac{4t(s-t)}{3}$ with $s = 2p$: $3p^2 - 8tp + 4t^2 = 0$, $(3p - 2t)(p - 2t) = 0$, and since $p < t$, $p = \dfrac{2t}{3}$. So equality is attained.

Answer: $\min PQ = \dfrac{2R\sqrt3}{3}$, attained when $M$ is at $D$ (the midpoint of the minor arc $BC$).
:::
