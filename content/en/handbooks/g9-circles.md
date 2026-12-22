---
title: "Circles"
slug: circles-grade-9
grade: 9
chapter: g9-circles
description: "Explore circles with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

You’re looking out to sea from the top of an 80 m tower. How far would a straight line from your eye to the horizon stretch if the Earth were a perfect sphere?

The question leads to the tangent to a circle, one of the most elegant ideas in this chapter. This guide moves from circles, arcs and chords to arc length, sector area and how a line can sit relative to a circle.

## Key ideas

:::theorem Position of a point $M$ relative to the circle $(O, R)$
- $M$ lies on the circle if and only if $OM=R$.
- $M$ lies inside the circle if and only if $OM<R$.
- $M$ lies outside the circle if and only if $OM>R$.
:::

:::definition Chord
A segment joining two different points of a circle is called a **chord**. A chord through the centre is a diameter.
:::

:::definition Angle at the centre, minor arc, major arc
An angle whose vertex is the centre of the circle is called an **angle at the centre**. For an angle at the centre $\angle AOB$ ($0^\circ<\angle AOB<180^\circ$), the arc inside the angle is the **minor arc**, and the other arc is the **major arc**; the minor arc $AB$ is called the arc **subtended** by $\angle AOB$. If $AB$ is a diameter, each arc is a **semicircle**.
:::

:::theorem Arc length
On a circle of radius $R$, an arc of $n^\circ$ has length
$$l=\frac{\pi Rn}{180}.$$
:::

:::theorem Area of a sector
A sector of radius $R$ with an arc of $n^\circ$ has area
$$S=\frac{\pi R^2n}{360}=\frac{lR}{2},$$
where $l$ is the length of the arc of the sector.
:::

:::theorem Area of an annulus
The annulus between the circles $(O, R)$ and $(O, r)$, with $R>r$, has area
$$S=\pi R^2-\pi r^2=\pi\left(R^2-r^2\right).$$
:::

:::theorem Relative position of a line $a$ and a circle $(O, R)$
- $d<R$: $a$ and $(O)$ intersect (they have $2$ common points);
- $d=R$: $a$ and $(O)$ touch (they have $1$ common point);
- $d>R$: $a$ and $(O)$ do not meet.
:::

:::theorem Property and test for a tangent
- If the line $a$ is the tangent to $(O)$ at $A$, then $a\perp OA$.
- Conversely, if the line $a$ passes through a point $A$ on $(O)$ and $a\perp OA$, then $a$ is the tangent to $(O)$ at $A$.
:::

:::theorem Property of two tangents from a point
If the tangents to $(O)$ at $A$ and $B$ meet at $M$, then:
- $MA=MB$;
- $MO$ bisects the angle $\angle AMB$;
- $OM$ bisects the angle $\angle AOB$.
:::

:::theorem Relative position of $(O, R)$ and $(O', r)$, $R\geq r$, $d=OO'$
- **Intersect** ($2$ common points): $R-r<d<R+r$.
- **Touch externally** ($1$ common point): $d=R+r$.
- **Touch internally** ($1$ common point): $d=R-r>0$.
- **Lie outside each other** ($0$ common points): $d>R+r$.
- **One inside the other** ($0$ common points): $d<R-r$; when $d=0$ the circles are **concentric**.
:::

## Worked examples

### Example 1. Which houses are within earshot?

Use this to decide whether a point lies inside, on or outside a circle by comparing its distance with the radius.

:::example
A loudspeaker at $O$ can be heard clearly within a radius of $30$ m. From $O$, house $H_1$ is $18$ m east and then $24$ m north; house $H_2$: $20$ m east, $25$ m north; house $H_3$: $10$ m east, $27$ m north. Which house hears it clearly, which is exactly on the edge, and which is outside the range?

**Key idea.** Pythagoras' theorem; compare with $R=30$.

**Try this.** Compute $OH_1$, $OH_2$, $OH_3$ and compare them with $30$.

**Solution**

We have

$$OH_1=\sqrt{18^2+24^2}=30,\quad OH_2=\sqrt{1025}\approx32.0>30,\quad OH_3=\sqrt{829}\approx28.8<30.$$

So $H_3$ hears it clearly, $H_1$ is exactly on the edge and $H_2$ is outside the range.
:::

### Example 2. Finding the distance from a chord to the centre

The closer a chord is to the centre, the longer it is, and a right-angled triangle links the two.

:::example
Consider the circle $(O, 13\text{ cm})$ and a chord $AB=24$ cm. Find the distance from $O$ to $AB$.

**Key idea.** The foot of the perpendicular, $H$, is the midpoint of $AB$.

**How to start**
1. Find $HA=12$ cm.
2. Use Pythagoras' theorem in the triangle $OHA$.

**Solution**

Draw $OH\perp AB$; then $HA=\dfrac{24}{2}=12$ (cm). In the triangle $OHA$, right-angled at $H$, we have $OH=\sqrt{13^2-12^2}=5$ (cm).

So the distance from $O$ to $AB$ is $5$ cm.
:::

### Example 3. Working backwards from an arc length

Arc length and sector area both scale with the angle, so one shared idea covers both.

:::example
An arc of $90^\circ$ has length $4\pi$ cm. Find the radius of the circle.

**Key idea.** $l=\dfrac{\pi Rn}{180}$, so $R=\dfrac{180l}{\pi n}$.

**Try this.** Substitute $l=4\pi$ and $n=90$.

**Solution**

Let $R$ (cm) be the radius of the circle ($R>0$).

Using the arc length formula $l=\dfrac{\pi Rn}{180}$ with $l=4\pi$ and $n=90$, we have
$$\frac{\pi R\cdot90}{180}=4\pi,\ \text{that is}\ \frac{\pi R}{2}=4\pi.$$

So $R=8$.

So the radius of the circle is $8$ cm.

**Answer.** $R=8$ cm.
:::

### Example 4. How far away is the horizon?

Whether a line misses, touches or cuts a circle depends on its distance from the centre.

:::example
From the top $M$ of a tower $80$ m high, we look out to sea to the horizon at $A$, where $MA$ touches the Earth. Take a cross-section of the Earth to be a circle with centre $O$ and radius $6400$ km. Find $MA$ (give your answer to the nearest kilometre).

**Key idea.** $OA\perp MA$; convert $80$ m $=0.08$ km.

**How to start**
1. Compute $OM=6400+0.08$ (km).
2. Use Pythagoras' theorem in the triangle $OAM$, right-angled at $A$.

**Solution**

We have $OM=6400.08$ km and the triangle $OAM$ is right-angled at $A$, so

$$MA=\sqrt{6400.08^2-6400^2}\approx\sqrt{1024}=32\ \text{(km)}.$$

So from the top of the tower we can see about $32$ km.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Forgetting to double for a chord.** Some people say a chord $6$ cm from the centre of $(O, 10\text{ cm})$ has length $\sqrt{100-36}=8$ cm. But $8$ cm is only half the chord, $HA$. Right: $AB=16$ cm.
:::

:::warning
**Mixing up the two formulas.** Some people write that an arc of $90^\circ$ on a circle of radius $4$ has length $\dfrac{\pi\cdot4^2\cdot90}{360}=4\pi$. That is the formula for the area of a sector, not for arc length. Right: $l=\dfrac{\pi\cdot4\cdot90}{180}=2\pi$.
:::

:::warning
**Measuring $d$ to any point of the line.**

**Common slip.** "$M$ is on $a$ and $OM=7>5$, so $a$ does not meet $(O, 5)$".

**Why?** $d=OH$ with $OH\perp a$, which is shorter than $OM$.

**Try this instead.** Compute $OH$.
:::

:::warning
**Only thinking of touching externally.** Many people forget the second case here. Wrong: "Two circles of radii $7$ and $3$ touch, so $OO'=10$". Why it is wrong: they may touch internally. Right: $OO'=10$ or $OO'=4$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Draw the radius to the point of contact. If the line really is a tangent, the angle there must be a right angle.

### Recall

:::exercise Recall
An angle at the centre has $\angle AOB=65^\circ$. Find the measures of the minor arc $AB$ and the major arc $AB$.

::hint
**Key idea.** The minor arc equals the angle at the centre; the major arc is $360^\circ$ minus the minor arc.

**Try this.** Read off the minor arc, then subtract it from $360^\circ$.

::solution
The measure of a minor arc equals the measure of the angle at the centre subtending it. Hence the minor arc $AB$ measures
$$\angle AOB=65^\circ.$$

The measure of a major arc is $360^\circ$ minus the measure of the minor arc with the same end points. Hence the major arc $AB$ measures
$$360^\circ-65^\circ=295^\circ.$$

So the minor arc $AB$ measures $65^\circ$ and the major arc $AB$ measures $295^\circ$.
:::

:::exercise Recall
Consider the circle $(O, 4\text{ cm})$ and three points $A$, $B$, $C$ with $OA=3$ cm, $OB=4$ cm and $OC=4.5$ cm. Does each point lie inside, on or outside the circle?

::hint
**Key idea.** Compare the distance from the centre with $R$.

**Try this.** Compare $OA$, $OB$, $OC$ with $4$.

::solution
We compare the distance from the centre $O$ to each point with the radius $R=4$ cm:

- A point $M$ lies inside the circle when $OM<R$;
- A point $M$ lies on the circle when $OM=R$;
- A point $M$ lies outside the circle when $OM>R$.

Since $OA=3<4$, the point $A$ lies inside the circle.

Since $OB=4=R$, the point $B$ lies on the circle.

Since $OC=4.5>4$, the point $C$ lies outside the circle.

So $A$ lies inside, $B$ on and $C$ outside the circle $(O, 4\text{ cm})$.

**Answer.** $A$ inside, $B$ on, $C$ outside the circle.
:::

### Understanding

:::exercise Understanding
Consider the circles $(O, 6\text{ cm})$ and $(O', 4\text{ cm})$. Find their relative position in each of the following cases:

a) $OO'=11$ cm;
b) $OO'=10$ cm;
c) $OO'=5$ cm;
d) $OO'=2$ cm;
e) $OO'=1$ cm.

::hint
**Key idea.** Compare $d$ with $R+r=10$ and $R-r=2$.

**Try this.** Compute $R+r$ and $R-r$, then compare each value with them.

::solution
We have $R=6$ cm and $r=4$ cm, so $R+r=10$ cm and $R-r=2$ cm. We compare the distance between the centres $d=OO'$ with $R+r$ and $R-r$.

a) $d=11>R+r=10$: the circles are outside each other.

b) $d=10=R+r$: the circles touch externally.

c) $R-r=2<d=5<R+r=10$: the circles intersect.

d) $d=2=R-r$: the circles touch internally.

e) $d=1<R-r=2$: the circle $(O')$ lies completely inside the circle $(O)$.

So a) the circles are outside each other; b) they touch externally; c) they intersect; d) they touch internally; e) one is inside the other.

**Answer.** a) outside each other; b) touch externally; c) intersect; d) touch internally; e) one inside the other.
:::

:::exercise Understanding
The circle $(O, 9\text{ cm})$ touches the circle $(O', r)$ internally, with $r<9$ cm and $OO'=4$ cm. Find $r$.

::hint
**Key idea.** Touching internally means $d=R-r$.

**Try this.** Solve the equation $9-r=4$.

::solution
The circles $(O, 9\text{ cm})$ and $(O', r)$ with $r<9$ cm touch internally, so the distance between the centres is the difference of the radii:
$$OO'=9-r.$$

From the question $OO'=4$ cm, so $9-r=4$, which gives $r=5$ cm.

The value $r=5$ satisfies the condition $r<9$.

So $r=5$ cm.
:::

:::exercise Understanding
From a point $M$ at distance $15$ cm from the centre $O$, draw the tangent $MA$ to the circle $(O, 9\text{ cm})$. Find $MA$.

::hint
**Key idea.** $OA\perp MA$, so the triangle $OAM$ is right-angled at $A$.

**Try this.** Use Pythagoras' theorem with hypotenuse $OM$.

::solution
Since $MA$ is a tangent to the circle $(O)$ at $A$, we have $MA\perp OA$, so triangle $OAM$ has a right angle at $A$.

In triangle $OAM$, we have $OM=15$ cm and $OA=9$ cm (a radius). By Pythagoras' theorem,
$$MA=\sqrt{OM^2-OA^2}=\sqrt{15^2-9^2}=\sqrt{144}=12\ \text{(cm)}.$$

So $MA=12$ cm.
:::

### Application

:::exercise Application
The circles $(O, 7\text{ cm})$ and $(O', 3\text{ cm})$ touch each other. Find $OO'$.

::hint
**Key idea.** Touching externally: $d=R+r$; touching internally: $d=R-r$.

**Try this.** Look at the two cases.

::solution
Two touching circles can touch externally or internally, so we consider two cases.

- If the circles touch externally, the distance between the centres is the sum of the radii: $OO'=7+3=10$ (cm).
- If the circles touch internally, the distance between the centres is the difference of the radii: $OO'=7-3=4$ (cm).

So $OO'=10$ cm (touching externally) or $OO'=4$ cm (touching internally).

**Answer.** $OO'=10$ cm or $OO'=4$ cm.
:::

:::exercise Application
Consider the circle $(O, 10\text{ cm})$ and a chord $AB=16$ cm. Let $H$ be the midpoint of $AB$.

a) Prove that $OH\perp AB$ and find $OH$.

b) Find the angle $\angle AOB$ (give your answer to the nearest degree).

c) Find the measure of the major arc $AB$.

::hint
**Key idea.** In an isosceles triangle, the median from the apex is also an altitude and an angle bisector.

**How to start**
1. Use the isosceles triangle $OAB$, then Pythagoras' theorem.
2. Find $\tan\angle AOH$, then $\angle AOB=2\angle AOH$.
3. Subtract the minor arc from $360^\circ$.

::solution
a) The triangle $OAB$ is isosceles and $OH$ is a median, so it is also an altitude: $OH\perp AB$. We have $HA=8$ cm, so $OH=\sqrt{10^2-8^2}=6$ (cm).

b) In the triangle $OHA$, right-angled at $H$, we have $\tan\angle AOH=\dfrac{8}{6}$, so $\angle AOH\approx53.13^\circ$. Since $OH$ is the angle bisector, $\angle AOB\approx106.26^\circ\approx106^\circ$.

c) The major arc $AB$ measures $360^\circ-106.26^\circ\approx254^\circ$.

So $OH=6$ cm, $\angle AOB\approx106^\circ$ and the major arc $AB$ is about $254^\circ$.
:::

:::exercise Application
From a point $M$ outside the circle $(O)$, draw the two tangents $MA$, $MB$ with $MA=10$ cm. The tangent at a point $C$ on the minor arc $AB$ meets $MA$ and $MB$ at $D$ and $E$ respectively. Find the perimeter of the triangle $MDE$.

::hint
**Key idea.** The property of two tangents from a point, used at $D$ and at $E$.

**Try this.** Show that $DC=DA$ and $EC=EB$, then write the perimeter in terms of $MA$, $MB$.

::solution
We have $DC=DA$ (two tangents from $D$) and $EC=EB$ (two tangents from $E$). Hence

$$MD+DE+EM=MD+DC+CE+EM=(MD+DA)+(EB+EM)=MA+MB=20\ \text{(cm)}.$$

So the perimeter of the triangle $MDE$ is $20$ cm.
:::

### Challenge

:::exercise Challenge
The circles $(O, 9\text{ cm})$ and $(O', 4\text{ cm})$ touch externally. A common tangent touches $(O)$ at $B$ and $(O')$ at $C$, and does not pass through the point where the circles touch. Find $BC$.

::hint
**Key idea.** $OB\perp BC$ and $O'C\perp BC$ (property of a tangent).

**How to start**
1. Draw $O'K\perp OB$ at $K$; show that $BCO'K$ is a rectangle.
2. Find $OK$ and $OO'$, then $O'K$ by Pythagoras' theorem.

::solution
We have $OB\perp BC$ and $O'C\perp BC$, so $OB\parallel O'C$. Draw $O'K\perp OB$ at $K$; the quadrilateral $BCO'K$ has three right angles, so it is a rectangle. Hence $BC=O'K$ and $BK=O'C=4$ cm, so $OK=9-4=5$ cm. The circles touch externally, so $OO'=9+4=13$ cm. In the triangle $OKO'$, right-angled at $K$, we have

$$O'K=\sqrt{13^2-5^2}=12\ \text{(cm)}.$$

So $BC=12$ cm.
:::

:::exercise Challenge
Two parallel chords lie on opposite sides of the centre of a circle. They are 16 and 12 units long and 14 units apart. Find the radius $R$.

::hint
Draw the perpendicular from the centre to each chord. What happens to the chord at the foot of the perpendicular?

::solution
Let $a$ and $b$ be the distances from the centre to the longer and shorter chords respectively. Each perpendicular bisects its chord, so $R^2=a^2+64=b^2+36$. Since $a+b=14$, we have $b-a=28/14=2$. Hence $a=6$, $b=8$ and $R=\sqrt{6^2+8^2}=10$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Introducing circles](lesson:intro-to-circles)
- [Arcs and chords of a circle](lesson:arcs-and-chords)
- [Arc length. Area of a sector and an annulus](lesson:arc-length-sector-area)
- [Relative positions of a line and a circle](lesson:line-circle-positions)
- [Relative positions of two circles](lesson:two-circle-positions)

Once the examples feel comfortable, try the [chapter review test](review:g9-circles), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
