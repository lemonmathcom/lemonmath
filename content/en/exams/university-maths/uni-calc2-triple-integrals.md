---
title: Triple integrals
description: Triple integrals and how to turn them into iterated integrals, cylindrical and spherical coordinates, and their use for the volume, mass and centre of mass of a solid.
minutes: 55
---

:::goals
- Turn a triple integral into an iterated integral by projecting the solid onto a coordinate plane.
- Use cylindrical coordinates for solids with an axis of symmetry, and spherical coordinates for balls and cones.
- Remember the Jacobians: $r$ for cylindrical coordinates, $\rho^2\sin\theta$ for spherical coordinates.
- Find the volume, mass and centre of mass of a solid in space.
:::

A double integral adds things up over a plane region; a triple integral adds them up over a **solid** in space. If $f$ is a mass density, the triple integral gives the mass; if $f=1$, it gives the volume. It is the tool an engineer uses to find the centre of mass of a machine part, or a physicist uses to compute the gravitational pull of a planet.

Technically, this lesson is almost the double-integral lesson "with one more layer". You project the solid onto the $xy$-plane, integrate in $z$ from the bottom surface to the top surface, and handle the rest as a familiar double integral. When the solid is round, cylindrical and spherical coordinates make everything much lighter.

:::note This lesson in the syllabus
Matches the triple-integral part of chapter 2 (multiple integrals) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Definition and computation

As with double integrals, divide the solid $V$ into small blocks of volume $\Delta V_i$, form the sum $\sum f(M_i)\Delta V_i$ and let the diameters of the blocks tend to $0$. The limit, if it exists, is
$$\iiint_Vf(x,y,z)\,dx\,dy\,dz.$$

:::theorem Reducing to an iterated integral
Suppose $V=\{(x,y)\in D,\ z_1(x,y)\leq z\leq z_2(x,y)\}$, where $D$ is the projection of $V$ onto the $xy$-plane. Then
$$\iiint_Vf\,dx\,dy\,dz=\iint_D\left(\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\,dz\right)dx\,dy.$$
:::

How to set the $z$-limits: for each point $(x, y)$ of $D$, draw a line parallel to the $z$-axis going upwards; it **enters** the solid at the surface $z=z_1(x,y)$ and **leaves** at the surface $z=z_2(x,y)$.

:::example A solid under a sloping plane
Compute $\displaystyle\iiint_Vz\,dx\,dy\,dz$ with $V:0\leq x\leq1$, $0\leq y\leq1$, $0\leq z\leq x+y$.

**Solution.** Integrate in $z$ first: $\int_0^{x+y}z\,dz=\frac{(x+y)^2}2$. So
$$I=\frac12\int_0^1\int_0^1\left(x^2+2xy+y^2\right)dx\,dy=\frac12\left(\frac13+\frac12+\frac13\right)=\frac7{12}.$$
:::

:::example A right-corner tetrahedron
Compute $\displaystyle\iiint_Vx\,dx\,dy\,dz$ where $V$ is the tetrahedron $x\geq0$, $y\geq0$, $z\geq0$, $x+y+z\leq1$.

**Solution.** The projection onto the $xy$-plane is the triangle $x,y\geq0$, $x+y\leq1$; in $z$, we go from $0$ to $1-x-y$. So
$$I=\int_0^1dx\int_0^{1-x}dy\int_0^{1-x-y}x\,dz=\int_0^1x\cdot\frac{(1-x)^2}2\,dx=\frac1{24}.$$
Dividing by the volume of the tetrahedron, $\frac16$, gives $\bar x=\frac14$: the centroid of the tetrahedron is at $\left(\frac14, \frac14, \frac14\right)$, matching the familiar geometric result.
:::

## Cylindrical coordinates

Cylindrical coordinates are polar coordinates in the $xy$-plane, with $z$ unchanged:
$$x=r\cos\varphi,\quad y=r\sin\varphi,\quad z=z,\qquad J=r.$$
They suit solids whose axis of symmetry is the $z$-axis: cylinders, cones, paraboloids of revolution.

:::example An integral over a cylinder
Compute $\displaystyle\iiint_V\left(x^2+y^2\right)dx\,dy\,dz$ with $V:x^2+y^2\leq1$, $0\leq z\leq2$.

**Solution.** In cylindrical coordinates, $V$ is $0\leq r\leq1$, $0\leq\varphi\leq2\pi$, $0\leq z\leq2$. So
$$I=\int_0^{2\pi}d\varphi\int_0^1r^2\cdot r\,dr\int_0^2dz=2\pi\cdot\frac14\cdot2=\pi.$$
:::

:::example Volume and centroid under a flat lid
Let $V$ be the solid bounded by the paraboloid $z=x^2+y^2$ and the plane $z=4$. Find the volume of $V$ and the height $\bar z$ of its centroid.

**Solution.** The projection is the disc $r\leq2$; in $z$, we go from $r^2$ to $4$.
$$V_{\text{volume}}=\int_0^{2\pi}d\varphi\int_0^2\left(4-r^2\right)r\,dr=8\pi,\qquad\iiint_Vz=\int_0^{2\pi}d\varphi\int_0^2\frac{16-r^4}2\,r\,dr=\frac{64\pi}3.$$
So $\bar z=\frac{64\pi/3}{8\pi}=\frac83$. The centroid is above the midpoint $z=2$, because the top of the solid is wider than the bottom.
:::

## Spherical coordinates

Spherical coordinates describe a point by its distance $\rho$ from the origin, the angle $\theta$ from the $z$-axis, and the angle $\varphi$ around the $z$-axis:
$$x=\rho\sin\theta\cos\varphi,\quad y=\rho\sin\theta\sin\varphi,\quad z=\rho\cos\theta,\qquad J=\rho^2\sin\theta,$$
with $\rho\geq0$, $0\leq\theta\leq\pi$, $0\leq\varphi\leq2\pi$. They suit balls, spherical shells and cones with their vertex at the origin.

:::example Two integrals in spherical coordinates
a) Compute $\displaystyle\iiint_{x^2+y^2+z^2\leq1}\left(x^2+y^2+z^2\right)dx\,dy\,dz$. b) Find the volume of the "ice-cream cone" $V$ above the cone $z=\sqrt{x^2+y^2}$ and inside the ball $x^2+y^2+z^2\leq1$.

**Solution.** a) $\displaystyle\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_0^1\rho^2\cdot\rho^2\,d\rho=2\pi\cdot2\cdot\frac15=\frac{4\pi}5$.

b) The cone $z=\sqrt{x^2+y^2}$ corresponds to $\theta=\frac\pi4$, so $V$ is $0\leq\rho\leq1$, $0\leq\theta\leq\frac\pi4$. Hence
$$V=\int_0^{2\pi}d\varphi\int_0^{\pi/4}\sin\theta\,d\theta\int_0^1\rho^2\,d\rho=2\pi\left(1-\frac{\sqrt2}2\right)\frac13=\frac{\pi\left(2-\sqrt2\right)}3.$$
:::

## Common exam question types

A Calculus 2 paper usually has one triple-integral question, most often in cylindrical or spherical coordinates. The decisive step is recognising the shape of the solid from the equations of its boundary surfaces.

| Type | How to spot it | Method |
|---|---|---|
| Box, tetrahedron | planes | project onto the $xy$-plane, $z$ from the bottom surface to the top |
| Cylinder, paraboloid, cone | $x^2+y^2$ in the boundary, axis $Oz$ | cylindrical coordinates, $J=r$ |
| Ball, spherical shell | $x^2+y^2+z^2\leq R^2$, $a^2\leq x^2+y^2+z^2\leq b^2$ | spherical coordinates, $J=\rho^2\sin\theta$ |
| Ball cut by a cone | $z\geq\sqrt{x^2+y^2}$ together with a ball | spherical coordinates, $\theta\leq\frac\pi4$ |
| Intersection of two curved surfaces | paraboloid and sphere, two paraboloids | find the curve of intersection to get the projection, then use cylindrical coordinates |
| Volume, mass, centre of mass | "find the volume", "density" | $\iiint1$, $\iiint\mu$, $\frac1m\iiint z\mu$ |

:::example A spherical shell (exam)
Compute $\displaystyle\iiint_V\sqrt{x^2+y^2+z^2}\,dx\,dy\,dz$ with $V:1\leq x^2+y^2+z^2\leq4$.

**Solution.** In spherical coordinates, $V$ is $1\leq\rho\leq2$ for all $\theta$, $\varphi$. So
$$I=\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_1^2\rho\cdot\rho^2\,d\rho=4\pi\cdot\frac{16-1}4=15\pi.$$
:::

:::example A solid between a paraboloid and a sphere (exam)
Compute $\displaystyle\iiint_Vz\,dx\,dy\,dz$ where $V$ is bounded by $z=x^2+y^2$ and $z=\sqrt{2-x^2-y^2}$.

**Solution.** Curve of intersection: $r^2=\sqrt{2-r^2}$, that is, $r^4+r^2-2=0$, so $r^2=1$. The projection is the disc $r\leq1$; in $z$, we go from $r^2$ up to $\sqrt{2-r^2}$. In cylindrical coordinates:
$$I=\int_0^{2\pi}d\varphi\int_0^1\frac{\left(2-r^2\right)-r^4}2\,r\,dr=\pi\int_0^1\left(2r-r^3-r^5\right)dr=\pi\left(1-\frac14-\frac16\right)=\frac{7\pi}{12}.$$
Here cylindrical coordinates are easier than spherical ones, because the bottom surface is a paraboloid.
:::

## Key terms

:::terms
- tích phân bội ba | triple integral
- vật thể | solid
- hình chiếu | projection
- toạ độ trụ | cylindrical coordinates
- toạ độ cầu | spherical coordinates
- khối cầu, vỏ cầu | ball, spherical shell
- mặt nón | cone
- trọng tâm | centre of mass, centroid
- mật độ khối lượng | mass density
:::

## Summary

- $\iiint_Vf=\iint_D\left(\int_{z_1}^{z_2}f\,dz\right)dx\,dy$, where $D$ is the projection of $V$ onto the $xy$-plane.
- Cylindrical: $x=r\cos\varphi$, $y=r\sin\varphi$, $z=z$, $J=r$.
- Spherical: $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$, $J=\rho^2\sin\theta$.
- The cone $z=\sqrt{x^2+y^2}$ is $\theta=\frac\pi4$ in spherical coordinates.
- Volume $\iiint_V1$; mass $\iiint_V\mu$; centre of mass $\bar z=\frac1m\iiint_Vz\mu$.

## Practice

For each exercise, identify the bottom surface, the top surface and the projection of the solid before choosing coordinates. If the projection is a disc, cylindrical coordinates are usually a good choice.

:::exercise
Compute $\displaystyle\iiint_V(x+y+z)\,dx\,dy\,dz$ with $V=[0, 1]\times[0, 1]\times[0, 1]$.

::hint
**What you need:** linearity and symmetry.

**Steps:**
1. $\iiint_Vx=\frac12$.
2. The three terms are equal.

::solution
$\iiint_Vx\,dV=\int_0^1x\,dx\cdot1\cdot1=\frac12$; the same holds for $y$ and $z$. The total is $\frac32$.

**Answer.** $\frac32$.
:::

:::exercise
Compute $\displaystyle\iiint_Vxyz\,dx\,dy\,dz$ with $V=[0, 1]\times[0, 2]\times[0, 3]$.

::hint
**What you need:** a product function over a box gives a product of three single integrals.

**Steps:**
1. $\int_0^1x\,dx=\frac12$, $\int_0^2y\,dy=2$, $\int_0^3z\,dz=\frac92$.
2. Multiply.

::solution
$\frac12\cdot2\cdot\frac92=\frac92$.

**Answer.** $\frac92$.
:::

:::exercise
Use a triple integral to find the volume of the tetrahedron bounded by the coordinate planes and the plane $x+2y+z=2$.

::hint
**What you need:** $V=\iiint1$; in $z$, from $0$ to $2-x-2y$.

**Steps:**
1. Projection: $x\geq0$, $y\geq0$, $x+2y\leq2$.
2. $\int_0^2dx\int_0^{(2-x)/2}(2-x-2y)\,dy$.

::solution
$V=\frac23$. Check with the formula $\frac16\cdot2\cdot1\cdot2=\frac23$.

**Answer.** $\frac23$.
:::

:::exercise
Compute $\displaystyle\iiint_Vz\,dx\,dy\,dz$ with $V:x^2+y^2\leq4$, $0\leq z\leq3$.

::hint
**What you need:** cylindrical coordinates.

**Steps:**
1. $\int_0^{2\pi}d\varphi\int_0^2r\,dr\int_0^3z\,dz$.
2. Multiply the three factors.

::solution
$2\pi\cdot2\cdot\frac92=18\pi$.

**Answer.** $18\pi$.
:::

:::exercise
Compute $\displaystyle\iiint_V\frac{dx\,dy\,dz}{x^2+y^2+z^2}$ with $V:1\leq x^2+y^2+z^2\leq4$.

::hint
**What you need:** spherical coordinates, $J=\rho^2\sin\theta$.

**Steps:**
1. The integrand times $J$ becomes $\sin\theta$.
2. $\int_1^2d\rho=1$.

::solution
$$\int_0^{2\pi}d\varphi\int_0^\pi\sin\theta\,d\theta\int_1^2d\rho=4\pi.$$

**Answer.** $4\pi$.
:::

:::exercise
A ball of radius $R$ has density equal to the distance from its centre, $\mu=\sqrt{x^2+y^2+z^2}$. Find the mass of the ball.

::hint
**What you need:** $m=\iiint_V\mu$, spherical coordinates.

**Steps:**
1. $\mu J=\rho^3\sin\theta$.
2. $4\pi\int_0^R\rho^3\,d\rho$.

::solution
$m=4\pi\cdot\frac{R^4}4=\pi R^4$.

**Answer.** $\pi R^4$.
:::

:::exercise
Find the volume of the solid bounded by the two paraboloids $z=x^2+y^2$ and $z=2-x^2-y^2$.

::hint
**What you need:** the curve of intersection gives the projection; cylindrical coordinates.

**Steps:**
1. $r^2=2-r^2$ gives $r=1$.
2. $V=\int_0^{2\pi}d\varphi\int_0^1\left(2-2r^2\right)r\,dr$.

::solution
$V=2\pi\left(1-\frac12\right)=\pi$.

**Answer.** $\pi$.
:::

:::exercise
Find the height $\bar z$ of the centroid of the uniform half-ball $x^2+y^2+z^2\leq R^2$, $z\geq0$.

::hint
**What you need:** $\bar z=\frac1V\iiint z\,dV$, spherical coordinates with $0\leq\theta\leq\frac\pi2$.

**Steps:**
1. $\iiint z=\int_0^{2\pi}d\varphi\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\int_0^R\rho^3\,d\rho$.
2. The volume of the half-ball is $\frac{2\pi R^3}3$.

::solution
$\iiint z=2\pi\cdot\frac12\cdot\frac{R^4}4=\frac{\pi R^4}4$. So $\bar z=\frac{\pi R^4/4}{2\pi R^3/3}=\frac{3R}8$.

**Answer.** $\bar z=\frac{3R}8$.
:::

:::exercise Applied
A water tank has the shape of the paraboloid of revolution $z=x^2+y^2$ (in metres). It is filled with water to a height of $2$ m. Find the volume of water in the tank, in litres.

::hint
**What you need:** the solid between $z=r^2$ and $z=2$; cylindrical coordinates.

**Steps:**
1. Projection: $r\leq\sqrt2$.
2. $V=\int_0^{2\pi}d\varphi\int_0^{\sqrt2}\left(2-r^2\right)r\,dr$.

::solution
$\int_0^{\sqrt2}\left(2r-r^3\right)dr=2-1=1$, so $V=2\pi\approx6.28$ m³, about $6283$ litres.

If the water were twice as deep, the volume would be four times as large: in a paraboloid tank, the volume is proportional to the square of the depth.

**Answer.** $2\pi$ m³, about $6283$ litres.
:::

:::exercise Challenge
Find the volume of the part common to the two cylinders $x^2+y^2\leq R^2$ and $x^2+z^2\leq R^2$.

::hint
**What you need:** slice the solid with planes perpendicular to the $x$-axis.

**Steps:**
1. For each $x$, the cross-section is the square $\lvert y\rvert\leq\sqrt{R^2-x^2}$, $\lvert z\rvert\leq\sqrt{R^2-x^2}$.
2. $V=\int_{-R}^R4\left(R^2-x^2\right)dx$.

::solution
$$V=\int_{-R}^{R}dx\iint_{\text{cross-section}}dy\,dz=\int_{-R}^R4\left(R^2-x^2\right)dx=\frac{16R^3}3.$$
Archimedes knew this beautiful result more than two thousand years ago; what is striking is that it contains no $\pi$, even though the solid is made from two circular cylinders.

**Answer.** $\frac{16R^3}3$.
:::

## Mini quiz

:::quiz
::mc NB
The absolute value of the Jacobian of spherical coordinates $x=\rho\sin\theta\cos\varphi$, $y=\rho\sin\theta\sin\varphi$, $z=\rho\cos\theta$ is
A. $\rho$.
B. $\rho^2\sin\theta$.
C. $\rho\sin\theta$.
D. $\rho^2\cos\theta$.
::key B
This is the factor to remember for spherical coordinates.

::mc TH
In cylindrical coordinates, the solid $x^2+y^2\leq4$, $0\leq z\leq1$ is
A. $0\leq r\leq2$, $0\leq\varphi\leq2\pi$, $0\leq z\leq1$.
B. $0\leq r\leq4$, $0\leq\varphi\leq2\pi$, $0\leq z\leq1$.
C. $0\leq r\leq2$, $0\leq\varphi\leq\pi$, $0\leq z\leq1$.
D. $0\leq\rho\leq2$, $0\leq\theta\leq\pi$, $0\leq z\leq1$.
::key A
$x^2+y^2=r^2\leq4$ gives $r\leq2$.

::mc TH
The volume of a ball of radius $3$ is
A. $9\pi$.
B. $27\pi$.
C. $36\pi$.
D. $12\pi$.
::key C
$\frac43\pi\cdot27=36\pi$.

::mc VD
$\displaystyle\iiint_{[0, 1]\times[0, 2]\times[0, 3]}dx\,dy\,dz$ equals
A. $1$.
B. $3$.
C. $5$.
D. $6$.
::key D
The volume of a $1\cdot2\cdot3$ box.

::tf NB TH TH VD
Let $V$ be the half-ball $x^2+y^2+z^2\leq4$, $z\geq0$. Decide whether each statement is true or false:
a) The volume of $V$ is $\frac{16\pi}3$.
b) In spherical coordinates, $V$ is $0\leq\rho\leq2$, $0\leq\theta\leq\frac\pi2$, $0\leq\varphi\leq2\pi$.
c) $\displaystyle\iiint_Vz\,dx\,dy\,dz=0$.
d) $\displaystyle\iiint_Vz\,dx\,dy\,dz=4\pi$.
::key T T F T
a) True: half of $\frac{32\pi}3$. b) True. c) False: $z\geq0$ on $V$, so the integral is positive. d) True: $2\pi\cdot\frac12\cdot\frac{16}4=4\pi$.

::sa TH
Compute $\displaystyle\iiint_{[0, 2]^3}dx\,dy\,dz$.
::key 8
The volume of a cube of side $2$.

::sa VD
Find the height of the centroid of a uniform half-ball of radius $4$ resting with its flat face on the plane $z=0$.
::key 1.5
$\bar z=\frac{3R}8=\frac{12}8=1.5$.
:::
