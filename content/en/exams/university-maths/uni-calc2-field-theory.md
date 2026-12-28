---
title: Vector field theory
description: Directional derivatives and the gradient; divergence, curl and circulation; conservative, solenoidal and harmonic fields, and the nabla operator.
minutes: 50
---

:::goals
- Compute the directional derivative and the gradient of a scalar field, and understand "the direction of fastest increase".
- Compute the divergence $\operatorname{div}\vec F$ and the curl $\operatorname{curl}\vec F$ of a vector field.
- Recognise conservative, solenoidal and harmonic fields, and find a potential to compute work.
- Use the nabla operator $\nabla$ to write and prove the basic identities compactly.
:::

The temperature in a room, the pressure in the atmosphere, the height of a hill: each point carries a number, and that is a **scalar field**. The velocity of flowing water, gravity, an electric field: each point carries a vector, and that is a **vector field**. Field theory is the common language that Physics, Fluid Mechanics and Electrical Engineering use to describe the world.

This lesson wraps up all the tools of Calculus 2 into three operators: the gradient, the divergence and the curl. You have met all three implicitly in earlier lessons: the gradient in tangent planes, the divergence in the divergence theorem, the curl in Stokes' theorem. Here they are called by their names and placed side by side, so that you can see the whole course as one unified picture.

:::note This lesson in the syllabus
Matches chapter 6 (field theory) of Calculus 2 at Hanoi University of Science and Technology; at MIT it belongs to 18.02.
:::

## Scalar fields: directional derivatives and the gradient

Let $u(x,y,z)$ be a scalar field and take a direction with unit vector $\vec l_0=(\cos\alpha,\cos\beta,\cos\gamma)$. The **directional derivative** along $\vec l$ measures the rate of change of $u$ in that direction:
$$\frac{\partial u}{\partial\vec l}=u'_x\cos\alpha+u'_y\cos\beta+u'_z\cos\gamma=\operatorname{grad}u\cdot\vec l_0,$$
where $\operatorname{grad}u=\left(u'_x,u'_y,u'_z\right)$.

:::theorem The meaning of the gradient
At each point, $\operatorname{grad}u$ points in **the direction in which $u$ increases fastest**, and that greatest rate of increase is $\lvert\operatorname{grad}u\rvert$. The opposite direction is the direction of fastest decrease. The gradient is always perpendicular to the level surface $u=C$ through the point.
:::

The reason is short: $\operatorname{grad}u\cdot\vec l_0=\lvert\operatorname{grad}u\rvert\cos\theta$, which is largest when $\theta=0$. That is also why water on a hillside flows against the gradient of the height: along the steepest direction.

:::example Gradient and directional derivative
Let $u=x^2y+yz^2+zx$ and $M(1, 1, 1)$. Find $\operatorname{grad}u(M)$, the derivative of $u$ at $M$ in the direction $\vec l=(1, 2, 2)$, and the greatest rate of increase of $u$ at $M$.

**Solution.** $\operatorname{grad}u=\left(2xy+z,\ x^2+z^2,\ x+2yz\right)$, so $\operatorname{grad}u(M)=(3, 2, 3)$. The unit vector along $\vec l$ is $\frac13(1, 2, 2)$. So
$$\frac{\partial u}{\partial\vec l}(M)=\frac{3+4+6}3=\frac{13}3.$$
The greatest rate of increase is $\lvert\operatorname{grad}u(M)\rvert=\sqrt{9+4+9}=\sqrt{22}\approx4.69$, larger than $\frac{13}3$, as it must be.
:::

## Vector fields: divergence and curl

Let $\vec F=(P,Q,R)$. Its two most important quantities are:

:::definition Divergence and curl
$$\operatorname{div}\vec F=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z},\qquad\operatorname{curl}\vec F=\begin{vmatrix}\vec i&\vec j&\vec k\\\frac{\partial}{\partial x}&\frac{\partial}{\partial y}&\frac{\partial}{\partial z}\\P&Q&R\end{vmatrix}.$$
:::

**Meaning.** $\operatorname{div}\vec F$ measures the "source" at a point: positive where fluid gushes out, negative where it is sucked in. $\operatorname{curl}\vec F$ measures the tendency to "swirl": put a tiny paddle wheel in the flow and it turns about an axis along $\operatorname{curl}\vec F$, at a speed proportional to the length of this vector.

The link with the two big theorems: the flux through a closed surface equals $\iiint\operatorname{div}\vec F$ (divergence theorem); the **circulation** $\oint_C\vec F\cdot d\vec r$ around a closed curve equals the flux of $\operatorname{curl}\vec F$ (Stokes).

:::example Computing div and curl
Find $\operatorname{div}\vec F$ and $\operatorname{curl}\vec F$ for $\vec F=(xy,\ yz,\ zx)$.

**Solution.** $\operatorname{div}\vec F=y+z+x$. With $P=xy$, $Q=yz$, $R=zx$:
$$\operatorname{curl}\vec F=\left(R'_y-Q'_z,\ P'_z-R'_x,\ Q'_x-P'_y\right)=(0-y,\ 0-z,\ 0-x)=(-y, -z, -x).$$
:::

## Conservative, solenoidal and harmonic fields

:::definition Three special kinds of field
- $\vec F$ is **conservative** if $\vec F=\operatorname{grad}u$ for some function $u$ (a potential). On a simply connected region, this is equivalent to $\operatorname{curl}\vec F=\vec0$.
- $\vec F$ is **solenoidal** if $\operatorname{div}\vec F=0$ everywhere.
- $\vec F$ is **harmonic** if it is both conservative and solenoidal. Then the potential satisfies **Laplace's equation** $\Delta u=u''_{xx}+u''_{yy}+u''_{zz}=0$.
:::

For a conservative field, the work along every path from $A$ to $B$ is $u(B)-u(A)$, independent of the path, just as in the lesson on line integrals of vector fields.

:::example A conservative field and work
Show that $\vec F=\left(2xy+z^3,\ x^2+2y,\ 3xz^2-2\right)$ is conservative, find a potential and compute the work done by $\vec F$ from $O(0, 0, 0)$ to $A(1, 1, 1)$.

**Solution.** $\operatorname{curl}\vec F=\left(0-0,\ 3z^2-3z^2,\ 2x-2x\right)=\vec0$ on the whole of space, so $\vec F$ is conservative.

Find $u$: $u=\int\left(2xy+z^3\right)dx=x^2y+xz^3+g(y,z)$. From $u'_y=x^2+g'_y=x^2+2y$ we get $g=y^2+h(z)$. From $u'_z=3xz^2+h'(z)=3xz^2-2$ we get $h=-2z$. So $u=x^2y+xz^3+y^2-2z$ and
$$W=u(1, 1, 1)-u(0, 0, 0)=1+1+1-2=1.$$
:::

:::example A solenoidal field that is not conservative
Let $\vec F=(y-z,\ z-x,\ x-y)$. Decide whether $\vec F$ is solenoidal and whether it is conservative.

**Solution.** $\operatorname{div}\vec F=0+0+0=0$, so $\vec F$ is solenoidal. $\operatorname{curl}\vec F=(-1-1,\ -1-1,\ -1-1)=(-2, -2, -2)\neq\vec0$, so $\vec F$ is not conservative. It is a flow rotating steadily about an axis in the direction $(1, 1, 1)$, like water in a cup being stirred.
:::

## The nabla operator

The nabla operator is the formal vector $\nabla=\left(\frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}\right)$. With it, the three operations are written compactly:
$$\operatorname{grad}u=\nabla u,\qquad\operatorname{div}\vec F=\nabla\cdot\vec F,\qquad\operatorname{curl}\vec F=\nabla\times\vec F,\qquad\Delta u=\nabla\cdot\nabla u.$$
Two important identities hold for all sufficiently smooth functions: $\operatorname{curl}(\operatorname{grad}u)=\vec0$ and $\operatorname{div}(\operatorname{curl}\vec F)=0$. They mirror the facts that "the cross product of a vector with itself is $\vec0$" and "a scalar triple product with two equal vectors is $0$".

## Common exam question types

Field theory usually appears as a short question worth about $1$ mark, or inside a Stokes or Gauss question. The calculations are not hard; what matters is remembering the formulas correctly and normalising the direction vector.

| Type | How to spot it | Method |
|---|---|---|
| Directional derivative | "in the direction of $\vec l$", "of $\overrightarrow{MN}$" | $\operatorname{grad}u\cdot\vec l_0$; remember to divide by $\lvert\vec l\rvert$ |
| Direction of fastest increase | "changes fastest", "greatest directional derivative" | direction $\operatorname{grad}u$, value $\lvert\operatorname{grad}u\rvert$ |
| div, curl | "find the divergence, the curl" | the defining formulas |
| Conservative field | "show it is conservative", "find the work" | check $\operatorname{curl}\vec F=\vec0$, find $u$, take $u(B)-u(A)$ |
| Solenoidal, harmonic | "solenoidal", "harmonic" | $\operatorname{div}\vec F=0$; plus $\operatorname{curl}\vec F=\vec0$ |
| Angle between two gradients | "angle between two level surfaces" | $\cos\theta=\frac{\nabla u\cdot\nabla v}{\lvert\nabla u\rvert\lvert\nabla v\rvert}$ |

:::example Directional derivative along a segment (exam)
Let $u=x^3+y^3+z^3-3xyz$, $M(1, 2, -1)$, $N(2, 4, 1)$. Find the derivative of $u$ at $M$ in the direction $\overrightarrow{MN}$ and the greatest directional derivative at $M$.

**Solution.** $\operatorname{grad}u=\left(3x^2-3yz,\ 3y^2-3xz,\ 3z^2-3xy\right)$, which at $M$ is $(9, 15, -3)$. $\overrightarrow{MN}=(1, 2, 2)$, $\lvert\overrightarrow{MN}\rvert=3$. So
$$\frac{\partial u}{\partial\overrightarrow{MN}}(M)=\frac{9+30-6}3=11.$$
The greatest value is $\lvert\operatorname{grad}u(M)\rvert=\sqrt{81+225+9}=\sqrt{315}=3\sqrt{35}\approx17.7$.
:::

:::example Find the potential and the work (exam)
Show that $\vec F=\left(y^2+2xz,\ 2xy+z,\ x^2+y\right)$ is conservative. Find the work done by $\vec F$ along any path from $O(0, 0, 0)$ to $A(1, 2, 3)$.

**Solution.** $\operatorname{curl}\vec F=\left(1-1,\ 2x-2x,\ 2y-2y\right)=\vec0$, so $\vec F$ is conservative. A potential: $u=xy^2+x^2z+yz$ (check: $u'_x=y^2+2xz$, $u'_y=2xy+z$, $u'_z=x^2+y$). Work:
$$W=u(1, 2, 3)-u(0, 0, 0)=4+3+6=13.$$
:::

## Key terms

:::terms
- trường vô hướng | scalar field
- trường vectơ | vector field
- mặt mức | level surface
- đạo hàm theo hướng | directional derivative
- gradient | gradient
- độ phân kì | divergence
- vectơ xoáy | curl
- hoàn lưu | circulation
- trường thế | conservative field, potential field
- trường ống | solenoidal field
- trường điều hoà | harmonic field
- toán tử Hamilton, toán tử Laplace | nabla operator, Laplacian
:::

## Summary

- $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$; $\operatorname{grad}u$ points in the direction of fastest increase, at rate $\lvert\operatorname{grad}u\rvert$.
- $\operatorname{div}\vec F=P'_x+Q'_y+R'_z$; $\operatorname{curl}\vec F=\left(R'_y-Q'_z,\ P'_z-R'_x,\ Q'_x-P'_y\right)$.
- Conservative: $\operatorname{curl}\vec F=\vec0$, work $u(B)-u(A)$. Solenoidal: $\operatorname{div}\vec F=0$. Harmonic: both, $\Delta u=0$.
- $\operatorname{curl}(\operatorname{grad}u)=\vec0$, $\operatorname{div}(\operatorname{curl}\vec F)=0$.

## Practice

In directional-derivative exercises, the most common mistake is forgetting to normalise the direction vector. Write $\vec l_0=\frac{\vec l}{\lvert\vec l\rvert}$ separately before taking the dot product.

:::exercise
Find $\operatorname{grad}u$ and $\lvert\operatorname{grad}u\rvert$ at $M(1, -1, 2)$ for $u=x^2+y^2+z^2$.

::hint
**What you need:** $\operatorname{grad}u=(2x, 2y, 2z)$.

**Steps:**
1. Substitute the coordinates of $M$.
2. Find the length.

::solution
$\operatorname{grad}u(M)=(2, -2, 4)$, $\lvert\operatorname{grad}u(M)\rvert=\sqrt{24}=2\sqrt6$.

The gradient points straight away from the origin, perpendicular to the spherical level surface through $M$.

**Answer.** $(2, -2, 4)$; $2\sqrt6$.
:::

:::exercise
Find the derivative of $u=xyz$ at $M(1, 2, 3)$ in the direction $\vec l=(2, 1, 2)$.

::hint
**What you need:** $\frac{\partial u}{\partial\vec l}=\operatorname{grad}u\cdot\vec l_0$.

**Steps:**
1. $\operatorname{grad}u(M)=(yz, xz, xy)=(6, 3, 2)$.
2. $\vec l_0=\frac13(2, 1, 2)$.

::solution
$\frac{\partial u}{\partial\vec l}=\frac{12+3+4}3=\frac{19}3\approx6.33$.

**Answer.** $\frac{19}3$.
:::

:::exercise
Find the direction in which $u=\ln\left(x^2+y^2\right)$ increases fastest at $M(1, 1)$, and the greatest rate of increase.

::hint
**What you need:** direction $\operatorname{grad}u$, rate $\lvert\operatorname{grad}u\rvert$.

**Steps:**
1. $\operatorname{grad}u=\left(\frac{2x}{x^2+y^2}, \frac{2y}{x^2+y^2}\right)$.
2. Substitute $M$.

::solution
$\operatorname{grad}u(M)=(1, 1)$: the direction of fastest increase is $(1, 1)$, away from the origin; the greatest rate of increase is $\sqrt2$.

**Answer.** Direction $(1, 1)$; rate $\sqrt2$.
:::

:::exercise
Let $\vec F=\left(x^2, y^2, z^2\right)$. Find $\operatorname{div}\vec F$ and $\operatorname{curl}\vec F$, and find a potential if there is one.

::hint
**What you need:** each component depends only on its own variable.

**Steps:**
1. $\operatorname{div}\vec F=2x+2y+2z$.
2. Every cross derivative is $0$.

::solution
$\operatorname{div}\vec F=2(x+y+z)$, $\operatorname{curl}\vec F=\vec0$. A potential: $u=\frac{x^3+y^3+z^3}3$.

**Answer.** $\operatorname{div}\vec F=2(x+y+z)$; $\operatorname{curl}\vec F=\vec0$; $u=\frac{x^3+y^3+z^3}3+C$.
:::

:::exercise
Show that $\vec F=(yz, xz, xy)$ is conservative and find the work done by $\vec F$ from $A(1, 1, 1)$ to $B(2, 3, 4)$.

::hint
**What you need:** guess the potential from the form of the components.

**Steps:**
1. $\operatorname{curl}\vec F=(x-x, y-y, z-z)=\vec0$.
2. $u=xyz$.

::solution
$\operatorname{curl}\vec F=\vec0$, so $\vec F$ is conservative with $u=xyz$. Work: $W=24-1=23$.

**Answer.** $23$.
:::

:::exercise
Prove that $\operatorname{curl}(\operatorname{grad}u)=\vec0$ for every function $u$ with continuous second partial derivatives.

::hint
**What you need:** Schwarz's theorem: $u''_{xy}=u''_{yx}$.

**Steps:**
1. $\operatorname{grad}u=\left(u'_x, u'_y, u'_z\right)$.
2. Compute the first component of the curl: $u''_{zy}-u''_{yz}$.

::solution
The first component is $\frac{\partial}{\partial y}u'_z-\frac{\partial}{\partial z}u'_y=u''_{zy}-u''_{yz}=0$ by Schwarz's theorem. The other two components are similar. So every gradient field is curl-free.

**Answer.** As above.
:::

:::exercise
Prove that $\operatorname{div}(\operatorname{curl}\vec F)=0$ for every field $\vec F$ with continuous second partial derivatives.

::hint
**What you need:** write out $\operatorname{curl}\vec F$ and take its divergence.

**Steps:**
1. $\operatorname{div}(\operatorname{curl}\vec F)=\left(R'_y-Q'_z\right)'_x+\left(P'_z-R'_x\right)'_y+\left(Q'_x-P'_y\right)'_z$.
2. Pair up the mixed derivatives.

::solution
Expanding gives $R''_{yx}-Q''_{zx}+P''_{zy}-R''_{xy}+Q''_{xz}-P''_{yz}$. By Schwarz's theorem the terms cancel in pairs, so the sum is $0$. So the curl of every field is solenoidal.

**Answer.** As above.
:::

:::exercise
Let $\vec F=(x, y, -2z)$. Show that $\vec F$ is harmonic, find a potential $u$, and check that $\Delta u=0$.

::hint
**What you need:** harmonic means $\operatorname{div}\vec F=0$ and $\operatorname{curl}\vec F=\vec0$.

**Steps:**
1. $\operatorname{div}\vec F=1+1-2$.
2. $u=\frac{x^2+y^2}2-z^2$.

::solution
$\operatorname{div}\vec F=0$ and $\operatorname{curl}\vec F=\vec0$ (each component depends only on its own variable). The potential $u=\frac{x^2+y^2}2-z^2$ has $\Delta u=1+1-2=0$.

**Answer.** $u=\frac{x^2+y^2}2-z^2+C$.
:::

:::exercise Applied
The temperature in a room is $T(x,y,z)=200-x^2-2y^2-3z^2$ (°C, with coordinates in metres). An ant at the point $(1, 1, 1)$ wants to cool down as quickly as possible. Which direction should it go, and at what rate, in degrees per metre, does the temperature fall fastest?

::hint
**What you need:** the direction of fastest decrease is $-\operatorname{grad}T$.

**Steps:**
1. $\operatorname{grad}T=(-2x, -4y, -6z)$, which at $(1, 1, 1)$ is $(-2, -4, -6)$.
2. The greatest rate of decrease is $\lvert\operatorname{grad}T\rvert$.

::solution
The direction to go is $-\operatorname{grad}T=(2, 4, 6)$, that is, the direction $\frac1{\sqrt{14}}(1, 2, 3)$. The greatest rate of decrease is $\sqrt{4+16+36}=2\sqrt{14}\approx7.48$ °C/m.

The ant should lean strongly towards the $z$-direction, because the temperature changes fastest with $z$.

**Answer.** Direction $(1, 2, 3)$; about $7.48$ °C/m.
:::

:::exercise Challenge
Let $u=f(r)$ with $r=\sqrt{x^2+y^2+z^2}$. Prove that $\Delta u=f''(r)+\frac2rf'(r)$, then find all functions $u=f(r)$ that are harmonic on the region $r>0$.

::hint
**What you need:** $\frac{\partial r}{\partial x}=\frac xr$.

**Steps:**
1. $u'_x=f'(r)\frac xr$, $u''_{xx}=f''(r)\frac{x^2}{r^2}+f'(r)\left(\frac1r-\frac{x^2}{r^3}\right)$.
2. Add the three second derivatives, then solve $f''+\frac2rf'=0$.

::solution
Adding the three expressions: $\Delta u=f''(r)\frac{r^2}{r^2}+f'(r)\left(\frac3r-\frac{r^2}{r^3}\right)=f''+\frac2rf'$.

The equation $f''+\frac2rf'=0$ can be written $\left(r^2f'\right)'=0$, so $r^2f'=C_2$, that is, $f'=\frac{C_2}{r^2}$, and $f=C_1-\frac{C_2}r$. So the spherically symmetric harmonic functions are $u=C_1+\frac{C}r$. The function $\frac1r$ is exactly the gravitational and electric potential of a point.

**Answer.** $u=C_1+\frac Cr$.
:::

## Mini quiz

:::quiz
::mc NB
At a point, the vector $\operatorname{grad}u$ points in the direction in which $u$
A. increases fastest.
B. decreases fastest.
C. stays constant.
D. equals $0$.
::key A
$\frac{\partial u}{\partial\vec l}=\lvert\operatorname{grad}u\rvert\cos\theta$ is largest when $\theta=0$.

::mc TH
$\operatorname{div}\vec F$ for $\vec F=(x, y, z)$ equals
A. $0$.
B. $1$.
C. $3$.
D. $x+y+z$.
::key C
$1+1+1=3$.

::mc TH
On a simply connected region, $\vec F$ is conservative if and only if
A. $\operatorname{div}\vec F=0$.
B. $\vec F=\vec0$.
C. $\Delta\vec F=0$.
D. $\operatorname{curl}\vec F=\vec0$.
::key D
This condition is equivalent to having a potential.

::mc VD
For every sufficiently smooth function $u$, $\operatorname{curl}(\operatorname{grad}u)$ equals
A. $\operatorname{grad}u$.
B. $\vec0$.
C. $\Delta u$.
D. $\operatorname{div}u$.
::key B
By Schwarz's theorem on mixed derivatives.

::tf NB TH TH VD
Let $\vec F=(yz, xz, xy)$. Decide whether each statement is true or false:
a) $\operatorname{div}\vec F=0$.
b) $\operatorname{curl}\vec F=(1, 1, 1)$.
c) $\vec F=\operatorname{grad}(xyz)$.
d) The work done by $\vec F$ around every closed curve is $0$.
::key T F T T
a) True: no component contains its own variable. b) False: $\operatorname{curl}\vec F=\vec0$. c) True. d) True: the field is conservative on the whole of space.

::sa TH
Find $\lvert\operatorname{grad}u\rvert$ at $(1, 2, 2)$ for $u=x^2+y^2+z^2$.
::key 6
$\operatorname{grad}u=(2, 4, 4)$, of length $6$.

::sa VD
Find the derivative of $u=xyz$ at $(1, 2, 3)$ in the direction $(2, 1, 2)$ (to two decimal places).
::key 6.33
$\frac{19}3\approx6.33$.
:::
