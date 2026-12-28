---
title: Second-order homogeneous linear equations
description: Structure of solutions, the Wronskian, constant-coefficient equations and the characteristic equation, reduction of order, Euler equations and damping.
minutes: 60
---

:::goals
- Understand the structure of solutions of a second-order homogeneous linear equation and the role of the Wronskian.
- Solve constant-coefficient equations with the characteristic equation in all three cases.
- Find a second solution by reduction of order when one solution is known.
- Solve Euler equations and describe the free oscillation of a damped spring.
:::

Newton's second law $F=ma$ speaks about acceleration, the second derivative of position. That is why so many motions in physics and engineering are described by second-order differential equations: a mass hanging on a spring, a pendulum, the current in a circuit with an inductor and a capacitor. The remarkable thing is that the single equation $my''+cy'+ky=0$ already contains three kinds of behaviour: oscillating forever, oscillating and dying away, and returning to rest without oscillating at all.

This lesson gives you a surprisingly neat tool: for constant-coefficient equations, solving a differential equation comes down to solving a quadratic equation. The complex numbers from the Bridge lessons do real work here, as the complex roots of the characteristic equation turn into sines and cosines.

:::note This lesson in the syllabus
Matches the second-order linear differential equations part of Calculus 3 at Hanoi University of Science and Technology; at MIT it belongs to 18.03, the oscillations part.
:::

## Structure of solutions

:::definition Second-order linear equation
A **second-order linear** equation has the form $y''+p(x)y'+q(x)y=f(x)$. When $f\equiv0$ it is called **homogeneous**:
$$y''+p(x)y'+q(x)y=0.\qquad(1)$$
:::

If $y_1,y_2$ are solutions of (1), then every combination $C_1y_1+C_2y_2$ is also a solution: this is the **superposition principle**. The question is when that combination gives **every** solution.

:::definition The Wronskian
The Wronskian of two functions $y_1,y_2$ is
$$W(y_1,y_2)=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=y_1y_2'-y_1'y_2.$$
:::

:::theorem General solution of the homogeneous equation
Suppose $p,q$ are continuous on an interval $I$ and $y_1,y_2$ are solutions of (1) with $W(y_1,y_2)\neq0$ at some point of $I$ (then $W\neq0$ on all of $I$). Then $y_1,y_2$ are **linearly independent** and the general solution of (1) is
$$y=C_1y_1+C_2y_2.$$
Such a pair is called a **fundamental set of solutions**.
:::

The solutions of (1) form a two-dimensional vector space, and a fundamental set is simply a basis of it. The linear algebra you have learnt gets an immediate application.

## Constant-coefficient equations

Consider $y''+ay'+by=0$ with constants $a,b$. Try a solution $y=e^{rx}$: substituting gives $\left(r^2+ar+b\right)e^{rx}=0$. So $e^{rx}$ is a solution exactly when $r$ is a root of the **characteristic equation**
$$r^2+ar+b=0.$$

:::theorem The three cases of the characteristic equation
| Roots of $r^2+ar+b=0$ | General solution |
|---|---|
| Two distinct real roots $r_1\neq r_2$ | $y=C_1e^{r_1x}+C_2e^{r_2x}$ |
| A repeated root $r_1=r_2=r$ | $y=(C_1+C_2x)e^{rx}$ |
| A complex pair $\alpha\pm i\beta$, $\beta>0$ | $y=e^{\alpha x}\left(C_1\cos\beta x+C_2\sin\beta x\right)$ |
:::

The complex case comes from Euler's formula $e^{(\alpha+i\beta)x}=e^{\alpha x}(\cos\beta x+i\sin\beta x)$: the real and imaginary parts of a complex solution are both real solutions.

:::example The three cases
a) $y''-5y'+6y=0$. b) $y''+4y'+4y=0$, $y(0)=1$, $y'(0)=0$. c) $y''+2y'+5y=0$.

**Solution.** a) $r^2-5r+6=0$, $r=2$ or $r=3$: $y=C_1e^{2x}+C_2e^{3x}$.

b) $r^2+4r+4=0$, a repeated root $r=-2$: $y=(C_1+C_2x)e^{-2x}$. From $y(0)=1$, $C_1=1$; $y'=(C_2-2C_1-2C_2x)e^{-2x}$, so $y'(0)=C_2-2=0$ and $C_2=2$. Hence $y=(1+2x)e^{-2x}$.

c) $r^2+2r+5=0$, $r=-1\pm2i$: $y=e^{-x}\left(C_1\cos2x+C_2\sin2x\right)$.
:::

## Damped free oscillation

A body of mass $m$ is attached to a spring of stiffness $k$ and feels a resistance proportional to its velocity (coefficient $c\geq0$). Its displacement $x(t)$ from equilibrium satisfies
$$mx''+cx'+kx=0.$$
The sign of the discriminant $c^2-4mk$ decides the type of motion:

- $c^2<4mk$, **underdamped**: complex roots, the body oscillates with decreasing amplitude.
- $c^2=4mk$, **critically damped**: a repeated root, the body returns to rest fastest without oscillating.
- $c^2>4mk$, **overdamped**: two negative real roots, the body returns slowly without oscillating.
- $c=0$, **undamped**: $x=A\cos(\omega t)+B\sin(\omega t)$, $\omega=\sqrt{k/m}$, oscillating forever.

:::example Damped oscillation
Solve $x''+2x'+10x=0$, $x(0)=1$, $x'(0)=0$ and describe the motion.

**Solution.** $r^2+2r+10=0$, $r=-1\pm3i$. The solution is $x=e^{-t}\left(C_1\cos3t+C_2\sin3t\right)$. From $x(0)=1$: $C_1=1$; $x'(0)=-C_1+3C_2=0$, so $C_2=\frac13$:
$$x=e^{-t}\left(\cos3t+\frac13\sin3t\right).$$
The body oscillates about equilibrium with period $\frac{2\pi}3\approx2.09$, its amplitude squeezed between the curves $\pm\frac{\sqrt{10}}3e^{-t}$ and shrinking towards $0$.
:::

:::graph Damped oscillation $x=e^{-t}\left(\cos3t+\frac13\sin3t\right)$, lying between the envelopes $\pm\frac{\sqrt{10}}3e^{-t}$
alt: A wavy curve starting at x = 1, swinging back and forth across the horizontal axis with shrinking amplitude, between two symmetric dashed decaying exponential curves
x: -0.3..5
y: -1.2..1.2
plot: exp(-x)*(cos(3*x)+sin(3*x)/3) ; 0..5
plot: 1.054*exp(-x) ; 0..5 ; dashed
plot: -1.054*exp(-x) ; 0..5 ; dashed
:::

## Reduction of order when one solution is known

For variable coefficients we usually cannot guess solutions. But if one solution $y_1\neq0$ of (1) is known, a second, linearly independent solution can be sought in the form $y_2=u(x)y_1$, which leads to the formula
$$y_2=y_1\int\frac{e^{-\int p(x)\,dx}}{y_1^2}\,dx.$$

:::example Reduction of order
Given that $y_1=x^2$ is a solution of $x^2y''-3xy'+4y=0$ ($x>0$), find the general solution.

**Solution.** Standard form: $y''-\frac3xy'+\frac4{x^2}y=0$, so $p=-\frac3x$ and $e^{-\int p\,dx}=x^3$. Hence
$$y_2=x^2\int\frac{x^3}{x^4}\,dx=x^2\ln x.$$
General solution: $y=x^2\left(C_1+C_2\ln x\right)$.
:::

## Euler equations

The equation $x^2y''+axy'+by=0$ ($x>0$) is called an **Euler equation**. The change of variable $x=e^t$ turns it into a constant-coefficient equation. In practice, try $y=x^m$ directly to get the **indicial equation**
$$m(m-1)+am+b=0.$$
Two distinct real roots give $x^{m_1},x^{m_2}$; a repeated root $m$ gives $x^m,\ x^m\ln x$ (exactly as in the reduction-of-order example above, with $m=2$).

## Common exam question types

Constant-coefficient second-order equations appear in almost every paper, usually together with the non-homogeneous part in the next lesson. The homogeneous part is reliable marks as long as you write the characteristic equation correctly.

| Type | How to recognise it | Method |
|---|---|---|
| Constant coefficients | $y''+ay'+by=0$ | solve $r^2+ar+b=0$, pick the row in the three-case table |
| Initial value problem | given $y(x_0)$, $y'(x_0)$ | write the general solution, find $y'$, solve for $C_1,C_2$ |
| Higher order | $y'''+\dots$ or $y^{(4)}+\dots$ | higher-degree characteristic equation; a root of multiplicity $k$ gives $x^je^{rx}$, $j<k$ |
| One solution given | the question supplies $y_1$ | reduction of order: $y_2=y_1\int\frac{e^{-\int p}}{y_1^2}dx$ |
| Euler equation | $x^2y''+axy'+by=0$ | try $y=x^m$, or let $x=e^t$ |

:::example An initial value problem (exam)
Solve $y''-2y'-3y=0$, $y(0)=0$, $y'(0)=4$.

**Solution.** $r^2-2r-3=0$, $r=3$ or $r=-1$: $y=C_1e^{3x}+C_2e^{-x}$. The initial conditions give $C_1+C_2=0$ and $3C_1-C_2=4$, so $C_1=1$, $C_2=-1$:
$$y=e^{3x}-e^{-x}.$$
:::

:::example An Euler equation (exam)
Solve $x^2y''+xy'-y=0$ for $x>0$.

**Solution.** Try $y=x^m$: $m(m-1)+m-1=0$, that is, $m^2=1$, $m=\pm1$. General solution:
$$y=C_1x+\frac{C_2}x.$$
With $x=e^t$, the equation becomes $\ddot y-y=0$, with solution $C_1e^t+C_2e^{-t}$, exactly as above.
:::

## Key terms

:::terms
- second-order linear equation | phương trình tuyến tính cấp hai
- superposition principle | nguyên lí chồng chất
- Wronskian | định thức Wronski
- fundamental set of solutions | hệ nghiệm cơ bản
- characteristic equation | phương trình đặc trưng
- repeated root | nghiệm kép
- damped oscillation | dao động tắt dần
- critical damping | cản tới hạn
- reduction of order | phương pháp hạ cấp
- Euler (Cauchy–Euler) equation | phương trình Euler
:::

## Summary

- General solution of the homogeneous equation: $C_1y_1+C_2y_2$ with $W(y_1,y_2)\neq0$.
- Constant coefficients: solve $r^2+ar+b=0$; two real roots, a repeated root or a complex pair give the three forms.
- Spring $mx''+cx'+kx=0$: the sign of $c^2-4mk$ tells you underdamped, critical or overdamped.
- Reduction of order: $y_2=y_1\int\frac{e^{-\int p\,dx}}{y_1^2}dx$.
- Euler equation: try $y=x^m$.

## Practice

In each exercise, write the characteristic equation on a line of its own and solve it first. A mistake on that line makes every later line wrong.

:::exercise
Solve $y''-y'-2y=0$.

::hint
**What you need:** the characteristic equation has two real roots.

**Steps:**
1. $r^2-r-2=0$.
2. $r=2$, $r=-1$.

::solution
$y=C_1e^{2x}+C_2e^{-x}$.

**Answer.** $y=C_1e^{2x}+C_2e^{-x}$.
:::

:::exercise
Solve $y''+9y=0$, $y(0)=1$, $y'(0)=3$.

::hint
**What you need:** $r=\pm3i$.

**Steps:**
1. $y=C_1\cos3x+C_2\sin3x$.
2. $y(0)=C_1$, $y'(0)=3C_2$.

::solution
$C_1=1$, $C_2=1$. So $y=\cos3x+\sin3x=\sqrt2\sin\left(3x+\frac\pi4\right)$.

**Answer.** $y=\cos3x+\sin3x$.
:::

:::exercise
Solve $y''-6y'+9y=0$.

::hint
**What you need:** repeated roots.

**Steps:**
1. $(r-3)^2=0$.
2. A repeated root $r=3$.

::solution
$y=(C_1+C_2x)e^{3x}$.

**Answer.** $y=(C_1+C_2x)e^{3x}$.
:::

:::exercise
Solve $y''-4y'+13y=0$.

::hint
**What you need:** a complex pair of roots.

**Steps:**
1. $r^2-4r+13=0$, quarter discriminant $4-13=-9$.
2. $r=2\pm3i$.

::solution
$y=e^{2x}\left(C_1\cos3x+C_2\sin3x\right)$.

**Answer.** $y=e^{2x}\left(C_1\cos3x+C_2\sin3x\right)$.
:::

:::exercise
Solve $y''+y'=0$, $y(0)=2$, $y'(0)=-1$.

::hint
**What you need:** $r^2+r=0$ has the root $r=0$.

**Steps:**
1. $y=C_1+C_2e^{-x}$.
2. Use both initial conditions.

::solution
$y'=-C_2e^{-x}$, so $-C_2=-1$ and $C_2=1$; $C_1+C_2=2$, so $C_1=1$. Hence $y=1+e^{-x}$.

**Answer.** $y=1+e^{-x}$.
:::

:::exercise
Compute the Wronskian of $e^x$ and $xe^x$. Do they form a fundamental set of solutions of $y''-2y'+y=0$?

::hint
**What you need:** $W=y_1y_2'-y_1'y_2$.

**Steps:**
1. $\left(xe^x\right)'=(1+x)e^x$.
2. Check that both are solutions (a repeated root $r=1$).

::solution
$W=e^x(1+x)e^x-e^x\cdot xe^x=e^{2x}\neq0$. Both are solutions because the characteristic equation has a repeated root $r=1$. So they form a fundamental set.

**Answer.** $W=e^{2x}$; yes.
:::

:::exercise
Solve $y'''-3y''+3y'-y=0$.

::hint
**What you need:** a triple root.

**Steps:**
1. $r^3-3r^2+3r-1=(r-1)^3$.
2. A root of multiplicity $3$ gives $e^x$, $xe^x$, $x^2e^x$.

::solution
$y=\left(C_1+C_2x+C_3x^2\right)e^x$.

**Answer.** $y=\left(C_1+C_2x+C_3x^2\right)e^x$.
:::

:::exercise
Solve the Euler equation $x^2y''-2y=0$ for $x>0$.

::hint
**What you need:** try $y=x^m$.

**Steps:**
1. $m(m-1)-2=0$.
2. $m=2$, $m=-1$.

::solution
$y=C_1x^2+\frac{C_2}x$.

**Answer.** $y=C_1x^2+\frac{C_2}x$.
:::

:::exercise Applied
A body of mass $1$ kg is attached to a spring with $k=4$ N/m and damping coefficient $c=4$ N·s/m. It is pulled $1$ m from equilibrium and released from rest. Write down the equation of motion, state the type of damping and find the displacement after $1$ second.

::hint
**What you need:** $x''+4x'+4x=0$, $c^2-4mk=0$.

**Steps:**
1. A repeated root $r=-2$.
2. $x(0)=1$, $x'(0)=0$.

::solution
$c^2-4mk=16-16=0$: critically damped. $x=(C_1+C_2t)e^{-2t}$; $C_1=1$ and $C_2-2C_1=0$, so $C_2=2$. Hence $x=(1+2t)e^{-2t}$, and $x(1)=3e^{-2}\approx0.41$ m.

The body returns to equilibrium without ever overshooting it: this is exactly how car shock absorbers and automatic door closers are designed.

**Answer.** $x=(1+2t)e^{-2t}$, critically damped, $x(1)\approx0.41$ m.
:::

:::exercise Challenge
Check that $y_1=e^x$ is a solution of $xy''-(x+1)y'+y=0$ ($x>0$), then use reduction of order to find the general solution.

::hint
**What you need:** put the equation in standard form to read off $p(x)$.

**Steps:**
1. $p=-\frac{x+1}x=-1-\frac1x$, $e^{-\int p}=xe^x$.
2. $y_2=e^x\int xe^{-x}\,dx$.

::solution
Substituting $y_1=e^x$: $xe^x-(x+1)e^x+e^x=0$. We have $\frac{e^{-\int p}}{y_1^2}=\frac{xe^x}{e^{2x}}=xe^{-x}$, and $\int xe^{-x}\,dx=-(x+1)e^{-x}$. So $y_2=-(x+1)$; dropping the minus sign, take $y_2=x+1$. Check: $x\cdot0-(x+1)\cdot1+(x+1)=0$.

One solution is exponential and the other a linear polynomial: with variable coefficients, solutions can look completely different from each other.

**Answer.** $y=C_1e^x+C_2(x+1)$.
:::

## Mini quiz

:::quiz
::mc NB
The characteristic equation of $y''+3y'-4y=0$ is
A. $r^2-3r-4=0$.
B. $r^2+3r-4=0$.
C. $r^2+3r+4=0$.
D. $r+3=4$.
::key B
Replace $y''\to r^2$, $y'\to r$, $y\to1$.

::mc TH
The general solution of $y''+4y=0$ is
A. $C_1\cos2x+C_2\sin2x$.
B. $C_1e^{2x}+C_2e^{-2x}$.
C. $(C_1+C_2x)e^{2x}$.
D. $C_1\cos4x+C_2\sin4x$.
::key A
$r=\pm2i$.

::mc TH
If the characteristic equation has a repeated root $r=-1$, the general solution is
A. $C_1e^{-x}+C_2e^{x}$.
B. $C_1e^{-x}+C_2e^{-x}$.
C. $e^{-x}\left(C_1\cos x+C_2\sin x\right)$.
D. $(C_1+C_2x)e^{-x}$.
::key D
A repeated root brings an extra factor $x$.

::mc VD
The equation $x''+cx'+9x=0$ ($c>0$) is critically damped when
A. $c=3$.
B. $c=9$.
C. $c=6$.
D. $c=18$.
::key C
$c^2=4\cdot1\cdot9=36$.

::tf NB TH TH VD
Consider $y''-3y'+2y=0$. Decide whether each statement is true or false:
a) The characteristic equation has roots $r=1$ and $r=2$.
b) $y=e^x$ is a solution.
c) $y=e^x+e^{2x}$ is a solution.
d) $W\left(e^x,e^{2x}\right)=0$.
::key T T T F
a) True. b) True. c) True by superposition. d) False: $W=e^{3x}\neq0$.

::sa TH
Given $y''+y=0$, $y(0)=2$, $y'(0)=0$, find $y(\pi)$.
::key -2
$y=2\cos x$, $y(\pi)=-2$.

::sa VD
A body oscillates according to $x''+2x'+10x=0$. Find the period of oscillation (seconds) to two decimal places.
::key 2.09
$r=-1\pm3i$, period $\frac{2\pi}3\approx2.09$.
:::
