---
title: Complex numbers
description: Complex numbers from scratch: arithmetic, the complex plane, polar form, De Moivre's formula, n-th roots and quadratic equations, plus a use in AC circuits.
minutes: 50
---

:::goals
- Add, subtract, multiply and divide complex numbers in Cartesian form, using the conjugate and the modulus.
- Represent complex numbers in the complex plane and describe simple sets of points.
- Switch to polar form, and multiply, divide and take powers with De Moivre's formula.
- Find the $n$-th roots of a complex number and solve quadratic equations over the complex numbers.
:::

The equation $x^2+1=0$ has no real solutions, because the square of a real number cannot be negative. In the sixteenth century, Italian mathematicians met something stranger still: solving the cubic $x^3=15x+4$ with the formula of the day, Rafael Bombelli had to pass through the expression $\sqrt{-121}$, and yet he ended up with the real solution $x=4$. Those "imaginary numbers" turned out to be a road you could trust.

Today complex numbers are everywhere: electrical engineers use them to work out alternating currents, control engineers use them to decide whether a system is stable, and in linear algebra you will find matrices whose eigenvalues are complex. Many students have not met complex numbers at school, since the current Vietnamese Grade 12 course does not include them, yet first-year algebra courses usually open with exactly this topic. This lesson goes from the number $i$ to $n$-th roots, enough for you to start that chapter on firm ground.

:::note Where this sits in a syllabus
This matches the complex numbers part of chapter 1 (Sets, maps, complex numbers) of the first-year Algebra course at many engineering universities.
:::

## Complex numbers and their arithmetic

:::definition Complex number
A complex number is an expression $z=a+bi$ with $a, b\in\mathbb{R}$, where $i$ is the **imaginary unit**, satisfying $i^2=-1$. The number $a=\operatorname{Re}z$ is the real part and $b=\operatorname{Im}z$ is the imaginary part. The set of complex numbers is written $\mathbb{C}$.

Two complex numbers are equal when their real parts are equal and their imaginary parts are equal.
:::

We add, subtract and multiply complex numbers like polynomials in $i$, remembering to replace $i^2$ with $-1$. Division needs one more tool: the **complex conjugate** of $z=a+bi$ is $\overline{z}=a-bi$. The useful fact is that
$$z\cdot\overline{z}=(a+bi)(a-bi)=a^2+b^2,$$
a non-negative real number. So to divide by $z$, we multiply the numerator and denominator by $\overline{z}$, which makes the denominator real.

:::example Multiplying and dividing
Work out $z_1=(2+3i)(1-i)$ and $z_2=\dfrac{3+4i}{1-2i}$.

**Solution.** Multiplying out like polynomials and replacing $i^2$ with $-1$, we get
$$z_1=2-2i+3i-3i^2=2+i+3=5+i.$$

For $z_2$, multiply the numerator and denominator by the conjugate of the denominator, $1+2i$:
$$z_2=\frac{(3+4i)(1+2i)}{(1-2i)(1+2i)}=\frac{3+6i+4i+8i^2}{1+4}=\frac{-5+10i}{5}=-1+2i.$$

So $z_1=5+i$ and $z_2=-1+2i$.
:::

Powers of $i$ repeat with period $4$: $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$, then $i^5=i$ again. To find $i^n$, you only need the remainder of $n$ on division by $4$.

## The complex plane, modulus and conjugate

Each complex number $z=a+bi$ corresponds to a point $M(a, b)$ in the coordinate plane, called the **complex plane**: the horizontal axis is the real axis and the vertical axis is the imaginary axis. Adding complex numbers is adding vectors, and the conjugate is the reflection in the real axis.

:::definition Modulus
The modulus of $z=a+bi$ is the length of the vector $\overrightarrow{OM}$:
$$|z|=\sqrt{a^2+b^2}.$$
For all $z_1, z_2\in\mathbb{C}$: $|z_1z_2|=|z_1|\,|z_2|$, $z\overline{z}=|z|^2$, and $|z_1-z_2|$ is the distance between the points representing $z_1$ and $z_2$.
:::

Because the modulus measures distance, many conditions on complex numbers become familiar shapes from geometry.

:::example A set of points
Find the set of points representing the complex numbers $z$ with $|z-(1+i)|=2$.

**Solution.** Let $M$ be the point representing $z$ and $I(1, 1)$ the point representing $1+i$. The number $|z-(1+i)|$ is the distance $IM$, so the condition says $IM=2$.

Checking with coordinates: for $z=x+yi$, we have $z-(1+i)=(x-1)+(y-1)i$, so the condition is
$$\sqrt{(x-1)^2+(y-1)^2}=2\iff(x-1)^2+(y-1)^2=4.$$

So the set is the circle with centre $I(1, 1)$ and radius $2$.
:::

:::graph The circle $|z-(1+i)|=2$ in the complex plane
alt: The complex plane with a circle of centre I(1, 1) and radius 2
x: -2..4
y: -2..4
plot: 1 + sqrt(4 - (x - 1)^2) ; -1..3
plot: 1 - sqrt(4 - (x - 1)^2) ; -1..3
point: (1, 1) "I" right
:::

## Polar form and De Moivre's formula

A point in the plane can also be described by its distance $r$ from the origin and the angle $\varphi$ it makes with the positive real axis. This gives a second way of writing a complex number.

:::definition Polar form
Every complex number $z\neq0$ can be written as
$$z=r(\cos\varphi+i\sin\varphi),$$
where $r=|z|$ and $\varphi$ is an **argument** of $z$, given by $\cos\varphi=\dfrac ar$, $\sin\varphi=\dfrac br$. Different arguments of $z$ differ by multiples of $2\pi$.
:::

This form suits multiplication particularly well. Using the addition formulas from trigonometry, one can prove:

:::theorem Products, quotients and De Moivre's formula
If $z_1=r_1(\cos\varphi_1+i\sin\varphi_1)$ and $z_2=r_2(\cos\varphi_2+i\sin\varphi_2)$, then
$$z_1z_2=r_1r_2\big[\cos(\varphi_1+\varphi_2)+i\sin(\varphi_1+\varphi_2)\big],\qquad \frac{z_1}{z_2}=\frac{r_1}{r_2}\big[\cos(\varphi_1-\varphi_2)+i\sin(\varphi_1-\varphi_2)\big].$$
For every positive integer $n$:
$$\big[r(\cos\varphi+i\sin\varphi)\big]^n=r^n(\cos n\varphi+i\sin n\varphi).$$
:::

In words: when you multiply two complex numbers, the moduli multiply and the arguments add. Multiplying by $i$ rotates a point through $\dfrac\pi2$ about the origin. Textbooks often write $\cos\varphi+i\sin\varphi=e^{i\varphi}$ (Euler's formula), and the rule then becomes simply $e^{i\varphi_1}e^{i\varphi_2}=e^{i(\varphi_1+\varphi_2)}$.

:::example Powers with De Moivre
Work out $(1+i)^{10}$.

**Solution.** The number $1+i$ has modulus $\sqrt{1^2+1^2}=\sqrt2$ and argument $\dfrac\pi4$, so
$$1+i=\sqrt2\left(\cos\frac\pi4+i\sin\frac\pi4\right).$$

By De Moivre's formula,
$$(1+i)^{10}=\left(\sqrt2\right)^{10}\left(\cos\frac{10\pi}{4}+i\sin\frac{10\pi}{4}\right)=32\left(\cos\frac{5\pi}{2}+i\sin\frac{5\pi}{2}\right).$$

Since $\dfrac{5\pi}{2}=2\pi+\dfrac\pi2$, we have $\cos\dfrac{5\pi}{2}=0$ and $\sin\dfrac{5\pi}{2}=1$.

So $(1+i)^{10}=32i$. Multiplying out ten times directly would take far more lines.
:::

## $n$-th roots and quadratic equations

Running De Moivre's formula backwards gives every solution of the equation $w^n=z$.

:::theorem The $n$-th roots of a complex number
A complex number $z=r(\cos\varphi+i\sin\varphi)\neq0$ has exactly $n$ $n$-th roots, namely
$$w_k=\sqrt[n]{r}\left(\cos\frac{\varphi+k2\pi}{n}+i\sin\frac{\varphi+k2\pi}{n}\right),\qquad k=0, 1, \dots, n-1.$$
The points representing them are the vertices of a regular $n$-gon inscribed in the circle with centre $O$ and radius $\sqrt[n]{r}$.
:::

For a quadratic equation $az^2+bz+c=0$ with real coefficients and $a\neq0$, the quadratic formula still works when $\Delta=b^2-4ac<0$: the two solutions are $z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$, and they are complex conjugates of each other. So over $\mathbb{C}$, every quadratic equation has solutions.

:::example The cube roots of $8$
Solve the equation $z^3=8$ over the complex numbers.

**Solution.** In polar form, $8=8(\cos0+i\sin0)$. By the formula for $n$-th roots with $n=3$, the solutions are
$$z_k=2\left(\cos\frac{k2\pi}{3}+i\sin\frac{k2\pi}{3}\right),\quad k=0, 1, 2.$$

For $k=0$: $z_0=2$. For $k=1$: $z_1=2\left(-\dfrac12+i\dfrac{\sqrt3}{2}\right)=-1+i\sqrt3$. For $k=2$: $z_2=-1-i\sqrt3$.

So the equation has three solutions, $z=2$, $z=-1+i\sqrt3$ and $z=-1-i\sqrt3$. The three points are the vertices of an equilateral triangle.
:::

:::example Alternating current
In an AC circuit with a resistor $R$, an inductor and a capacitor in series, engineers use the **complex impedance** $Z=R+i(Z_L-Z_C)$, where $Z_L$ and $Z_C$ are the inductive and capacitive reactances (in ohms). The effective current is $I=\dfrac{U}{|Z|}$. Take $R=30\ \Omega$, $Z_L=60\ \Omega$, $Z_C=20\ \Omega$ and an effective voltage $U=220$ V. Find $|Z|$ and $I$.

**Solution.** We have $Z=30+i(60-20)=30+40i$.

The modulus of the impedance is
$$|Z|=\sqrt{30^2+40^2}=\sqrt{2500}=50\ (\Omega).$$

The effective current is
$$I=\frac{U}{|Z|}=\frac{220}{50}=4.4\ (\text{A}).$$

So $|Z|=50\ \Omega$ and $I=4.4$ A. The real part of $Z$ is the resistance, and the imaginary part tells you whether the inductor or the capacitor dominates. (Electrical engineering books usually write the imaginary unit as $j$, to avoid confusion with the symbol for current.)
:::

:::warning Common slips
- **Using $\sqrt a\sqrt b=\sqrt{ab}$ for negative numbers.** We have $\sqrt{-4}\cdot\sqrt{-9}=2i\cdot3i=-6$, not $\sqrt{36}=6$.
- **Taking the argument as $\arctan\dfrac ba$ and ignoring the quadrant.** For $z=-1-i$, $\arctan\dfrac{-1}{-1}=\dfrac\pi4$, but the point is in the third quadrant and the correct argument is $-\dfrac{3\pi}{4}$.
- **Dividing the real and imaginary parts separately.** Multiply the numerator and denominator by the conjugate of the denominator instead.
- **Finding only one $n$-th root.** A non-zero complex number always has $n$ different $n$-th roots.
:::

## Common exam question types

Complex numbers sit in chapter 1 of Linear Algebra at many universities, and the questions are usually short and easy marks if you pick the right form. The general rule: use the algebraic form $a+bi$ for adding and subtracting, and the trigonometric form for multiplying, dividing, powers and roots.

| Type | How to spot it | What to do |
|---|---|---|
| Arithmetic | a division, an expression with $\bar z$ | multiply numerator and denominator by the conjugate of the denominator |
| Finding $z$ from an equation with $\bar z$ | $z$ and $\bar z$ both appear | set $z=a+bi$ and compare real and imaginary parts |
| A locus of points | a condition on $|z-z_0|$ | switch to $x$, $y$; $|z-z_1|=|z-z_2|$ is a perpendicular bisector, $|z-z_0|=R$ a circle |
| A large power | $(1+i)^{n}$, $(1+i\sqrt3)^{n}$ | convert to trigonometric form, use De Moivre, reduce the angle modulo $2\pi$ |
| $n$th roots | "solve $z^n=w$" | there are exactly $n$ roots, equally spaced on the circle of radius $\sqrt[n]{|w|}$ |
| A quadratic with complex coefficients | $\Delta$ is complex | find a square root of $\Delta$ by solving $(a+bi)^2=\Delta$ |

:::example Points equidistant from two complex numbers (exam style)
Find the set of points representing the complex numbers $z$ with $|z-2|=|z+i|$.

**Solution.** Let $z=x+yi$. The condition becomes
$$(x-2)^2+y^2=x^2+(y+1)^2\iff-4x+4=2y+1\iff4x+2y-3=0.$$
Geometrically, $|z-2|$ is the distance from the point $M(z)$ to $A(2, 0)$, and $|z+i|=|z-(-i)|$ is the distance to $B(0, -1)$. The set is the perpendicular bisector of $AB$.

So the set of points is the line $4x+2y-3=0$. You can check that the midpoint $\left(1,-\frac12\right)$ of $AB$ lies on it.
:::

:::graph The perpendicular bisector $4x+2y-3=0$ of the segment joining the points for $2$ and $-i$
alt: The points A(2, 0) and B(0, −1) in the complex plane, the segment joining them, and the line 4x + 2y − 3 = 0 passing through the midpoint (1, −0.5), perpendicular to AB
x: -1.5..3.5
y: -2.5..2.5
plot: (3-4*x)/2 ; -0.2..1.4
segment: (2, 0) (0, -1)
point: (2, 0) "A"
point: (0, -1) "B"
point: (1, -0.5) "midpoint"
:::

:::example A quadratic with complex coefficients (exam style)
Solve $z^2-(3+i)z+4+3i=0$ over the complex numbers.

**Solution.** The discriminant is
$$\Delta=(3+i)^2-4(4+3i)=8+6i-16-12i=-8-6i.$$
Find a square root of $\Delta$: set $(a+bi)^2=-8-6i$, so $a^2-b^2=-8$ and $2ab=-6$. Try $a=1$, $b=-3$: $1-9=-8$, which works. So one square root is $1-3i$. Hence
$$z=\frac{3+i\pm(1-3i)}2,$$
that is $z_1=2-i$ and $z_2=1+2i$.

Check with Viète's formulas: $z_1+z_2=3+i$ and $z_1z_2=(2-i)(1+2i)=4+3i$, matching the coefficients. Unlike the real case, when $\Delta$ is complex there is no sign to examine: you can always find two opposite square roots.
:::

## Key terms

:::terms
- complex number | số phức
- imaginary unit | đơn vị ảo
- real part / imaginary part | phần thực / phần ảo
- complex conjugate | số phức liên hợp
- modulus | môđun
- argument | acgumen
- complex plane | mặt phẳng phức
- polar (trigonometric) form | dạng lượng giác
- De Moivre's formula | công thức De Moivre
- $n$-th root | căn bậc $n$
- impedance | tổng trở
:::

## Summary

- $z=a+bi$ with $i^2=-1$; divide by multiplying by the conjugate of the denominator.
- $|z|=\sqrt{a^2+b^2}$ is the distance from the origin; $|z_1-z_2|$ is the distance between two points.
- $z=r(\cos\varphi+i\sin\varphi)$: to multiply, multiply the moduli and add the arguments.
- De Moivre: $\big[r(\cos\varphi+i\sin\varphi)\big]^n=r^n(\cos n\varphi+i\sin n\varphi)$.
- Every non-zero complex number has exactly $n$ $n$-th roots, at the vertices of a regular polygon.

## Practice

Work on paper first, even if you are not sure where you are going; thinking a problem through once makes the solution below far easier to remember.

:::exercise
Work out:

a) $(1+2i)^2+(3-i)(2+i)$;

b) $\dfrac{5+i}{2-3i}$.

::hint
**What you need:** $i^2=-1$; multiply the numerator and denominator by the conjugate of the denominator.

**Steps:**
1. Expand each product and add.
2. The conjugate of $2-3i$ is $2+3i$.

::solution
a) We have $(1+2i)^2=1+4i+4i^2=-3+4i$ and $(3-i)(2+i)=6+3i-2i-i^2=7+i$.

So $(1+2i)^2+(3-i)(2+i)=(-3+4i)+(7+i)=4+5i$.

b) Multiplying the numerator and denominator by $2+3i$ gives
$$\frac{5+i}{2-3i}=\frac{(5+i)(2+3i)}{2^2+3^2}=\frac{10+15i+2i+3i^2}{13}=\frac{7+17i}{13}.$$

So a) equals $4+5i$ and b) equals $\dfrac{7}{13}+\dfrac{17}{13}i$.

**Answer.** a) $4+5i$; b) $\dfrac{7}{13}+\dfrac{17}{13}i$.
:::

:::exercise
Find the real numbers $x$, $y$ such that $(2x-y)+(x+y)i=1+5i$.

::hint
**What you need:** two complex numbers are equal when their real parts and imaginary parts are equal.

**Steps:**
1. Set up a system of two equations.
2. Add the equations to eliminate $y$.

::solution
Since $x$ and $y$ are real, comparing real and imaginary parts gives the system
$$\begin{cases}2x-y=1\\ x+y=5.\end{cases}$$

Adding the equations gives $3x=6$, so $x=2$. Substituting into the second equation, $y=5-2=3$.

So $x=2$, $y=3$.

**Answer.** $x=2$, $y=3$.
:::

:::exercise
Work out $i^{2026}$ and the sum $S=1+i+i^2+\dots+i^{2026}$.

::hint
**What you need:** powers of $i$ repeat with period $4$; four consecutive terms add up to $0$.

**Steps:**
1. Find the remainder of $2026$ on division by $4$.
2. Count the terms of $S$ and group them in fours.

::solution
We have $2026=4\cdot506+2$, so $i^{2026}=\left(i^4\right)^{506}\cdot i^2=-1$.

The sum $S$ has $2027$ terms. Four consecutive terms give $i^{m}+i^{m+1}+i^{m+2}+i^{m+3}=i^m(1+i-1-i)=0$. Since $2027=4\cdot506+3$, after grouping the first $506$ blocks of four (each adding to $0$), three terms remain:
$$S=i^{2024}+i^{2025}+i^{2026}=1+i-1=i.$$

So $i^{2026}=-1$ and $S=i$.

**Answer.** $i^{2026}=-1$; $S=i$.
:::

:::exercise
Write $z=-1+i\sqrt3$ in polar form, then work out $z^6$.

::hint
**What you need:** $r=|z|$, $\cos\varphi=\dfrac ar$, $\sin\varphi=\dfrac br$; De Moivre's formula.

**Steps:**
1. Find $r$, and find $\varphi$ in the second quadrant.
2. Apply De Moivre with $n=6$.

::solution
We have $r=|z|=\sqrt{1+3}=2$. The angle $\varphi$ satisfies $\cos\varphi=-\dfrac12$ and $\sin\varphi=\dfrac{\sqrt3}{2}$, so $\varphi=\dfrac{2\pi}{3}$. Hence
$$z=2\left(\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}\right).$$

By De Moivre's formula,
$$z^6=2^6\left(\cos4\pi+i\sin4\pi\right)=64(1+0i)=64.$$

So $z=2\left(\cos\dfrac{2\pi}{3}+i\sin\dfrac{2\pi}{3}\right)$ and $z^6=64$.

**Answer.** $z^6=64$.
:::

:::exercise
Solve the following equations over the complex numbers:

a) $z^2+4z+13=0$;

b) $z^2=-5+12i$.

::hint
**What you need:** the quadratic formula when $\Delta'<0$; finding a square root by writing $z=a+bi$.

**Steps:**
1. Part a): $\Delta'=2^2-13$.
2. Part b): solve the system $a^2-b^2=-5$, $2ab=12$.

::solution
a) We have $\Delta'=2^2-13=-9=(3i)^2$. So the equation has two solutions,
$$z=-2+3i,\qquad z=-2-3i.$$

b) Write $z=a+bi$ with $a, b\in\mathbb{R}$. Then $z^2=a^2-b^2+2abi$, so the equation is equivalent to the system
$$\begin{cases}a^2-b^2=-5\\ 2ab=12.\end{cases}$$

From the second equation, $b=\dfrac6a$ (with $a\neq0$). Substituting into the first: $a^2-\dfrac{36}{a^2}=-5$, that is $a^4+5a^2-36=0$. So $a^2=4$ (rejecting $a^2=-9$), giving $a=2$, $b=3$ or $a=-2$, $b=-3$.

Check: $(2+3i)^2=4+12i-9=-5+12i$.

So a) $z=-2\pm3i$; b) $z=2+3i$ or $z=-2-3i$.

**Answer.** a) $z=-2\pm3i$; b) $z=\pm(2+3i)$.
:::

:::exercise
Find the fourth roots of $-16$.

::hint
**What you need:** the formula for $n$-th roots, with $-16=16(\cos\pi+i\sin\pi)$.

**Steps:**
1. The roots have modulus $\sqrt[4]{16}=2$.
2. Their arguments are $\dfrac{\pi+k2\pi}{4}$ for $k=0, 1, 2, 3$.

::solution
We have $-16=16(\cos\pi+i\sin\pi)$. By the formula for $n$-th roots, the fourth roots are
$$w_k=2\left(\cos\frac{\pi+k2\pi}{4}+i\sin\frac{\pi+k2\pi}{4}\right),\quad k=0, 1, 2, 3.$$

The arguments are $\dfrac\pi4$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$, $\dfrac{7\pi}{4}$, giving
$$w_0=\sqrt2+\sqrt2i,\quad w_1=-\sqrt2+\sqrt2i,\quad w_2=-\sqrt2-\sqrt2i,\quad w_3=\sqrt2-\sqrt2i.$$

Check: $w_0^2=2\left(1+i\right)^2=4i$, so $w_0^4=(4i)^2=-16$.

So $-16$ has four fourth roots, $\pm\sqrt2\pm\sqrt2i$ (all four combinations of signs).

**Answer.** $\sqrt2+\sqrt2i$, $-\sqrt2+\sqrt2i$, $-\sqrt2-\sqrt2i$, $\sqrt2-\sqrt2i$.
:::

:::exercise
Compute $\left(1+i\sqrt3\right)^{2026}$.

::hint
**What you need:** the trigonometric form and De Moivre's formula; the angle only matters modulo $2\pi$.

**Steps:**
1. Write $1+i\sqrt3=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)$.
2. Raise to the power and reduce $\frac{2026\pi}3$ by multiples of $2\pi$.

::solution
By De Moivre, $\left(1+i\sqrt3\right)^{2026}=2^{2026}\left(\cos\frac{2026\pi}3+i\sin\frac{2026\pi}3\right)$. Since $2026=6\cdot337+4$, we have $\frac{2026\pi}3=337\cdot2\pi+\frac{4\pi}3$. Hence
$$\left(1+i\sqrt3\right)^{2026}=2^{2026}\left(-\frac12-\frac{\sqrt3}2i\right)=-2^{2025}\left(1+i\sqrt3\right).$$

**Answer.** $-2^{2025}\left(1+i\sqrt3\right)$.
:::

:::exercise
Find the complex number $z$ with $z+2\bar z=3-i$.

::hint
**What you need:** two complex numbers are equal when their real parts are equal and their imaginary parts are equal.

**Steps:**
1. Let $z=a+bi$, so $\bar z=a-bi$.
2. Compare real and imaginary parts.

::solution
$z+2\bar z=a+bi+2a-2bi=3a-bi$. Comparing with $3-i$: $3a=3$ and $-b=-1$, so $a=1$ and $b=1$.

**Answer.** $z=1+i$.
:::

:::exercise Applied
A series AC circuit has $R=40\ \Omega$, inductive reactance $Z_L=50\ \Omega$, capacitive reactance $Z_C=20\ \Omega$ and effective voltage $U=100$ V. Find the impedance $|Z|$, the effective current $I=\dfrac{U}{|Z|}$ and the phase angle $\varphi$ (the argument of $Z$, to the nearest degree).

::hint
**What you need:** $Z=R+i(Z_L-Z_C)$; $\tan\varphi=\dfrac{Z_L-Z_C}{R}$ when $R>0$.

**Steps:**
1. Write $Z$ in Cartesian form.
2. Find its modulus, then $I$ and $\varphi$.

::solution
We have $Z=40+i(50-20)=40+30i$.

The modulus of the impedance is
$$|Z|=\sqrt{40^2+30^2}=\sqrt{2500}=50\ (\Omega).$$

The effective current is $I=\dfrac{100}{50}=2$ (A).

Since the real part is positive, the argument of $Z$ lies in $\left(-\dfrac\pi2, \dfrac\pi2\right)$ and $\tan\varphi=\dfrac{30}{40}=0.75$. So $\varphi\approx36.87^\circ\approx37^\circ$.

So $|Z|=50\ \Omega$, $I=2$ A and the phase angle is about $37^\circ$. A positive angle means the inductor dominates: the current lags behind the voltage.

**Answer.** $|Z|=50\ \Omega$; $I=2$ A; $\varphi\approx37^\circ$.
:::

:::exercise Challenge
Use De Moivre's formula to prove that for every real number $\varphi$,
$$\cos3\varphi=4\cos^3\varphi-3\cos\varphi,\qquad \sin3\varphi=3\sin\varphi-4\sin^3\varphi.$$

::hint
**What you need:** $(\cos\varphi+i\sin\varphi)^3=\cos3\varphi+i\sin3\varphi$; the expansion of a cube.

**Steps:**
1. Expand the left side using $(a+b)^3$.
2. Compare real and imaginary parts, then use $\sin^2\varphi=1-\cos^2\varphi$.

::solution
Let $c=\cos\varphi$ and $s=\sin\varphi$. By De Moivre's formula,
$$\cos3\varphi+i\sin3\varphi=(c+is)^3.$$

Expanding the right side, with $i^2=-1$ and $i^3=-i$:
$$(c+is)^3=c^3+3c^2(is)+3c(is)^2+(is)^3=\left(c^3-3cs^2\right)+i\left(3c^2s-s^3\right).$$

Comparing real parts and using $s^2=1-c^2$:
$$\cos3\varphi=c^3-3c\left(1-c^2\right)=4c^3-3c.$$

Comparing imaginary parts and using $c^2=1-s^2$:
$$\sin3\varphi=3\left(1-s^2\right)s-s^3=3s-4s^3.$$

So $\cos3\varphi=4\cos^3\varphi-3\cos\varphi$ and $\sin3\varphi=3\sin\varphi-4\sin^3\varphi$.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The imaginary part of $z=(2-i)(1+3i)$ is
A. $6$.
B. $-1$.
C. $5$.
D. $7$.
::key C
$(2-i)(1+3i)=2+6i-i-3i^2=5+5i$, so the imaginary part is $5$. Option D comes from dropping the minus sign in front of $i$.

::mc TH
The modulus of $z=(3-4i)(1+i)$ is
A. $5\sqrt2$.
B. $7$.
C. $10$.
D. $5$.
::key A
$|z|=|3-4i|\cdot|1+i|=5\cdot\sqrt2=5\sqrt2$.

::mc TH
The set of points representing the complex numbers $z$ with $|z-2i|=3$ is
A. the circle with centre $(2, 0)$ and radius $3$.
B. the circle with centre $(0, -2)$ and radius $3$.
C. the circle with centre $(0, 2)$ and radius $9$.
D. the circle with centre $(0, 2)$ and radius $3$.
::key D
$|z-2i|$ is the distance from the point representing $z$ to the point $(0, 2)$ representing $2i$, and that distance is $3$.

::mc VD
The complex number $(1-i)^8$ equals
A. $-16$.
B. $16$.
C. $16i$.
D. $8$.
::key B
$1-i=\sqrt2\left(\cos\left(-\dfrac\pi4\right)+i\sin\left(-\dfrac\pi4\right)\right)$, so $(1-i)^8=16(\cos(-2\pi)+i\sin(-2\pi))=16$.

::tf NB TH TH VD
Consider the equation $z^2-6z+10=0$ over the complex numbers. Decide whether each statement is true or false.
a) The equation has no solutions.
b) Its two solutions are $z=3\pm i$.
c) The two solutions add up to $6$.
d) Both solutions have modulus $\sqrt{10}$.
::key F T T T
a) False: over $\mathbb{C}$ every quadratic equation has solutions. b) True: $\Delta'=9-10=-1$. c) True: $(3+i)+(3-i)=6$. d) True: $|3\pm i|=\sqrt{9+1}=\sqrt{10}$.

::sa TH
Find the modulus of the complex number $(1+i)^6$.
::key 8
$|(1+i)^6|=|1+i|^6=\left(\sqrt2\right)^6=8$.

::sa VD
A series AC circuit has $R=6\ \Omega$, $Z_L=10\ \Omega$, $Z_C=2\ \Omega$ and an effective voltage of $50$ V. Find the effective current in amperes.
::key 5
$Z=6+8i$, $|Z|=10\ \Omega$, so $I=\dfrac{50}{10}=5$ A.
:::
