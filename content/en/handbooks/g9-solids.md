---
title: "Cylinders, cones and spheres"
slug: cylinders-cones-and-spheres-grade-9
grade: 9
chapter: g9-solids
description: "Explore cylinders, cones and spheres with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

Three table tennis balls, each 4 cm across, fit snugly into a cylindrical tube. If the balls touch one another and the end caps, how much of the tube is still empty?

That little question connects two familiar shapes, the cylinder and the sphere. This guide helps you work out the surface area and volume of cylinders, cones and spheres.

## Key ideas

:::theorem Cylinder with base radius $r$ and height $h$
$$S_{\text{curved}}=2\pi rh,\qquad S_{\text{total}}=2\pi rh+2\pi r^2,\qquad V=\pi r^2h.$$
:::

:::theorem Cone with base radius $r$, height $h$ and slant height $l$
$$S_{\text{curved}}=\pi rl,\qquad S_{\text{total}}=\pi rl+\pi r^2,\qquad V=\frac13\pi r^2h.$$
:::

:::theorem Sphere with radius $R$
$$S=4\pi R^2,\qquad V=\frac43\pi R^3.$$
:::

## Worked examples

### Example 1. Measuring the curved surfaces of columns

Use this with curved surfaces, where identifying the base radius and the height comes first.

:::example
Suppose the hall of a community centre has $8$ cylindrical columns, each with diameter $0.4$ m and height $3.5$ m. The curved surfaces of the columns are to be painted; each litre of paint covers $10$ m². What is the least number of litres to buy (paint is sold by the litre)?

**Key idea.** $S_{\text{curved}}=2\pi rh$ with $r=0.2$ m.

**How to start**
1. Find the curved surface area of one column and multiply by $8$.
2. Divide by $10$ and round up.

**Solution**

The curved surface area of one column is $2\pi\cdot0.2\cdot3.5=1.4\pi$ (m²). The total area to paint is $8\cdot1.4\pi=11.2\pi\approx35.19$ (m²). We have $35.19\div10\approx3.52$.

So at least $4$ litres of paint must be bought.
:::

### Example 2. Finding a sphere’s radius from its surface area

Every sphere formula needs only the radius, so find the radius first.

:::example
The surface of a sphere has area $64\pi$ cm². Find the radius and the volume of the sphere.

**Key idea.** $4\pi R^2=S$.

**How to start**
1. Solve $4\pi R^2=64\pi$ with $R>0$.
2. Find $V$.

**Solution**

Let $R$ (cm) be the radius of the sphere ($R>0$).

The surface area is $4\pi R^2$. From the question, we have
$$4\pi R^2=64\pi.$$

So $R^2=16$. Since $R>0$, we have $R=4$.

The volume of the sphere is
$$V=\frac43\pi R^3=\frac43\pi\cdot4^3=\frac{256\pi}{3}\approx268.08\ \text{(cm}^3\text{)}.$$

So the radius of the sphere is $4$ cm and its volume is $\dfrac{256\pi}{3}$ cm³.

**Answer.** $R=4$ cm; $V=\dfrac{256\pi}{3}$ cm³.
:::

### Example 3. Comparing surface area and volume in a cylinder

With a cylinder, check whether the question wants the curved surface area or the total.

:::example
A cylinder has base radius $5$ cm and height $12$ cm. Find its curved surface area, total surface area and volume (give your answers to 2 decimal places).

**Solution**

We have

$$S_{\text{curved}}=2\pi\cdot5\cdot12=120\pi\approx376.99\ \text{(cm}^2),$$

$$S_{\text{total}}=120\pi+2\pi\cdot5^2=170\pi\approx534.07\ \text{(cm}^2),\qquad V=\pi\cdot5^2\cdot12=300\pi\approx942.48\ \text{(cm}^3).$$

So $S_{\text{curved}}\approx376.99$ cm², $S_{\text{total}}\approx534.07$ cm² and $V\approx942.48$ cm³.
:::

### Example 4. A circular slice through a ball

A slice through a ball is always a circle, and Pythagoras' theorem gives its radius.

:::example
A ball has radius $13$ cm. It is cut by a plane at distance $5$ cm from the centre. Find the radius and the area of the cross-section.

**Solution**

Let $H$ be the centre of the cross-section and $M$ a point on its boundary circle. In the triangle $OHM$, right-angled at $H$, Pythagoras' theorem gives

$$r=HM=\sqrt{13^2-5^2}=12\ \text{(cm)}.$$

Hence the area of the cross-section is $\pi\cdot12^2=144\pi\approx452.39$ (cm²).

So the cross-section is a disc of radius $12$ cm with area about $452.39$ cm².
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Using the height instead of the slant height.** Wrong: $S_{\text{curved}}=\pi rh$. Many students slip here, because the curved surface of a cone leans along the slant height. Right: $S_{\text{curved}}=\pi rl$ with $l=\sqrt{r^2+h^2}$.
:::

:::warning
**Using the diameter instead of the radius.** Check whether the question gives the diameter or the radius before you substitute: a ball with diameter $22$ cm has $R=11$ cm.
:::

:::warning
**Forgetting the $\dfrac13$.** Wrong: $V_{\text{cone}}=\pi r^2h$. Right: $V_{\text{cone}}=\dfrac13\pi r^2h$, since a cone is only a third of the cylinder with the same base and height.
:::

:::warning
**Mixing up the two formulae.** Area has $R^2$ (units cm²), volume has $R^3$ (units cm³). The units are a handy check: a volume measured in cm² cannot be right. Wrong: $V=4\pi R^2$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Check whether the question asks for the curved surface alone, the whole surface or the space inside. Should your answer be in square or cubic units?

### Recall

:::exercise Recall
Find the surface area and the volume of a sphere with radius $5$ cm (give your answers to 2 decimal places).

::hint
**Key idea.** $S=4\pi R^2$, $V=\dfrac43\pi R^3$.

**Try this.** Substitute $R=5$.

::solution
For a sphere of radius $R=5$ cm, the surface area is
$$S=4\pi R^2=4\pi\cdot5^2=100\pi\approx314.16\ \text{(cm}^2\text{)}.$$

The volume of the sphere is
$$V=\frac43\pi R^3=\frac43\pi\cdot5^3=\frac{500\pi}{3}\approx523.60\ \text{(cm}^3\text{)}.$$

So $S=100\pi\approx314.16$ cm² and $V=\dfrac{500\pi}{3}\approx523.60$ cm³.
:::

:::exercise Recall
A cylinder has base radius $3$ cm and height $10$ cm. Find its curved surface area and volume (give your answers to 2 decimal places).

::hint
**Key idea.** $S_{\text{curved}}=2\pi rh$, $V=\pi r^2h$.

**Try this.** Substitute $r=3$ and $h=10$.

::solution
The cylinder has base radius $r=3$ cm and height $h=10$ cm.

The curved surface area of the cylinder is
$$S_{\text{curved}}=2\pi rh=2\pi\cdot3\cdot10=60\pi\approx188.50\ \text{(cm}^2\text{)}.$$

The volume of the cylinder is
$$V=\pi r^2h=\pi\cdot3^2\cdot10=90\pi\approx282.74\ \text{(cm}^3\text{)}.$$

So $S_{\text{curved}}=60\pi\approx188.50$ cm² and $V=90\pi\approx282.74$ cm³.
:::

### Understanding

:::exercise Understanding
A sphere has diameter $12$ cm. Find its surface area and volume (leave your answers in terms of $\pi$).

::hint
**Key idea.** $R=\dfrac{d}{2}$.

**Try this.** Find $R=6$ cm, then substitute into both formulae.

::solution
The sphere has diameter $12$ cm, so its radius is $R=\dfrac{12}{2}=6$ (cm).

The surface area is
$$S=4\pi R^2=4\pi\cdot6^2=144\pi\ \text{(cm}^2\text{)}.$$

The volume of the sphere is
$$V=\frac43\pi R^3=\frac43\pi\cdot6^3=\frac43\pi\cdot216=288\pi\ \text{(cm}^3\text{)}.$$

So $S=144\pi$ cm² and $V=288\pi$ cm³.
:::

:::exercise Understanding
A cone has base radius $5$ cm and slant height $13$ cm. Find its height, curved surface area and volume.

::hint
**Key idea.** $h=\sqrt{l^2-r^2}$; $S_{\text{curved}}=\pi rl$; $V=\dfrac13\pi r^2h$.

**How to start**
1. Find $h$ by Pythagoras' theorem.
2. Substitute into both formulae.

::solution
The cone has base radius $r=5$ cm and slant height $l=13$ cm.

The height $h$, the base radius $r$ and the slant height $l$ are the sides of a right-angled triangle with hypotenuse $l$. By Pythagoras' theorem, we have
$$h=\sqrt{l^2-r^2}=\sqrt{13^2-5^2}=\sqrt{144}=12\ \text{(cm)}.$$

The curved surface area of the cone is
$$S_{\text{curved}}=\pi rl=\pi\cdot5\cdot13=65\pi\approx204.2\ \text{(cm}^2\text{)}.$$

The volume of the cone is
$$V=\frac13\pi r^2h=\frac13\pi\cdot5^2\cdot12=100\pi\approx314.2\ \text{(cm}^3\text{)}.$$

So $h=12$ cm, $S_{\text{curved}}=65\pi$ cm² and $V=100\pi$ cm³.
:::

:::exercise Understanding
A cylinder has height $8$ cm and volume $72\pi$ cm³. Find its base radius.

::hint
**Key idea.** $V=\pi r^2h$.

**Try this.** Solve $\pi r^2\cdot8=72\pi$ with $r>0$.

::solution
Let $r$ (cm) be the base radius of the cylinder ($r>0$).

The volume of the cylinder is $V=\pi r^2h=\pi r^2\cdot8$. From the question, we have
$$8\pi r^2=72\pi.$$

So $r^2=9$. Since $r>0$, we have $r=3$.

So the base radius of the cylinder is $3$ cm.
:::

### Application

:::exercise Application
Suppose a building site has a conical sand pile with base diameter $4$ m and height $1.5$ m. Each lorry load carries $5$ m³ of sand. What is the least number of loads needed to move the whole pile?

::hint
**Key idea.** $V=\dfrac13\pi r^2h$ with $r=2$ m.

**Try this.** Find the volume, divide by $5$ and round up.

::solution
The sand pile is a cone with base radius $r=\dfrac42=2$ (m) and height $h=1.5$ m.

The volume of the sand pile is
$$V=\frac13\pi r^2h=\frac13\pi\cdot2^2\cdot1.5=2\pi\approx6.28\ \text{(m}^3\text{)}.$$

Each lorry load carries $5$ m³. Since $6.28>5$, one load is not enough; since $6.28<2\cdot5=10$, two loads are enough.

So at least $2$ lorry loads are needed.
:::

:::exercise Application
A spherical balloon is blown up from radius $10$ cm to radius $20$ cm. By what factor do the surface area of the balloon and the volume of air inside increase?

::hint
**Key idea.** $S$ is proportional to $R^2$, and $V$ to $R^3$.

**Try this.** Find the ratios $\dfrac{S_2}{S_1}$ and $\dfrac{V_2}{V_1}$.

::solution
Let $S_1$, $V_1$ be the surface area and the volume of air when the radius is $10$ cm, and $S_2$, $V_2$ these quantities when the radius is $20$ cm.

We have
$$\frac{S_2}{S_1}=\frac{4\pi\cdot20^2}{4\pi\cdot10^2}=\frac{400}{100}=4.$$

$$\frac{V_2}{V_1}=\frac{\frac43\pi\cdot20^3}{\frac43\pi\cdot10^3}=\frac{8000}{1000}=8.$$

So when the radius doubles, the surface area of the balloon becomes $4$ times as large and the volume of air inside becomes $8$ times as large.
:::

:::exercise Application
Suppose a cylindrical tube holds exactly $3$ table-tennis balls stacked on top of each other, each with diameter $4$ cm (each ball touches the side, the lowest ball touches the bottom and the highest touches the lid of the tube).

a) Find the base radius and the height of the tube.

b) Find the volume of the tube and the total volume of the three balls (leave your answers in terms of $\pi$).

c) What percentage of the volume of the tube is empty space (give your answer to 1 decimal place)?

::hint
**Key idea.** $V_{\text{cylinder}}=\pi r^2h$; $V_{\text{sphere}}=\dfrac43\pi R^3$.

**How to start**
1. a) The base radius equals the radius of a ball; the height is $3$ diameters.
2. c) Divide the empty space by the volume of the tube.

::solution
a) The balls touch the side of the tube, so the base radius of the tube equals the radius of a ball: $r=\dfrac42=2$ (cm).

The three balls are stacked and touch the bottom and the lid, so the height of the tube is three times the diameter of a ball: $h=3\cdot4=12$ (cm).

So the tube has base radius $2$ cm and height $12$ cm.

b) The volume of the tube is
$$V_{\text{tube}}=\pi r^2h=\pi\cdot2^2\cdot12=48\pi\ \text{(cm}^3\text{)}.$$

Each ball has radius $2$ cm, so the total volume of the three balls is
$$V_{\text{balls}}=3\cdot\frac43\pi\cdot2^3=32\pi\ \text{(cm}^3\text{)}.$$

So the volume of the tube is $48\pi$ cm³ and the total volume of the three balls is $32\pi$ cm³.

c) The empty volume in the tube is $48\pi-32\pi=16\pi$ (cm³). It makes up
$$\frac{16\pi}{48\pi}=\frac13\approx33.3\%$$
of the volume of the tube.

So about $33.3\%$ of the volume of the tube is empty.

**Answer.** a) $2$ cm, $12$ cm; b) $48\pi$ cm³, $32\pi$ cm³; c) $\approx33.3\%$.
:::

### Challenge

:::exercise Challenge
The rectangle $ABCD$ has $AB=6$ cm and $BC=4$ cm.

a) The rectangle is turned through one full turn about the fixed side $AB$. Find the volume of the cylinder formed.

b) The triangle $ABC$ (right-angled at $B$) is turned through one full turn about the fixed side $AB$. Find the volume of the cone formed.

c) Find the curved surface area of the cone in b) (give your answer to 2 decimal places).

::hint
**Key idea.** Turning about $AB$, the base radius is $BC$ and the height is $AB$.

**How to start**
1. a), b) Use $r=4$, $h=6$.
2. c) The slant height is $AC$.

::solution
a) Turning the rectangle $ABCD$ through one full turn about the fixed side $AB$ gives a cylinder with height $h=AB=6$ cm and base radius $r=BC=4$ cm.

The volume of the cylinder is
$$V=\pi r^2h=\pi\cdot4^2\cdot6=96\pi\approx301.59\ \text{(cm}^3\text{)}.$$

So the volume of the cylinder is $96\pi$ cm³.

b) Turning the triangle $ABC$, with a right angle at $B$, through one full turn about the fixed side $AB$ gives a cone with apex $A$, height $h=AB=6$ cm and base radius $r=BC=4$ cm.

The volume of the cone is
$$V=\frac13\pi r^2h=\frac13\pi\cdot4^2\cdot6=32\pi\approx100.53\ \text{(cm}^3\text{)}.$$

So the volume of the cone is $32\pi$ cm³.

c) The slant height of the cone is $l=AC$. In triangle $ABC$ with a right angle at $B$, by Pythagoras' theorem, we have
$$AC=\sqrt{AB^2+BC^2}=\sqrt{6^2+4^2}=\sqrt{52}=2\sqrt{13}\ \text{(cm)}.$$

The curved surface area of the cone is
$$S_{\text{curved}}=\pi rl=\pi\cdot4\cdot2\sqrt{13}=8\sqrt{13}\,\pi\approx90.62\ \text{(cm}^2\text{)}.$$

So the curved surface area of the cone is about $90.62$ cm².

**Answer.** a) $96\pi$ cm³; b) $32\pi$ cm³; c) $\approx90.62$ cm².
:::

:::exercise Challenge
An upright cylindrical tank has a radius of 4 units and a height of 8 units. The water is initially 4 units deep. You lower a solid sphere of radius 3 units into the tank until it rests on the bottom. How deep is the water now?

::hint
Start by assuming the sphere is fully submerged. Once you have the new depth, check that assumption and make sure the tank hasn’t overflowed.

::solution
The sphere displaces $\frac43\pi\cdot3^3=36\pi$ cubic units of water when submerged. The base area is $16\pi$, so the water rises by $36/16=2.25$ units to a depth of 6.25 units. This covers the sphere, which is 6 units high, and leaves the surface below the rim at 8 units.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Cylinders and cones](lesson:cylinders-and-cones)
- [Spheres](lesson:spheres)

Once the examples feel comfortable, try the [chapter review test](review:g9-solids), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
