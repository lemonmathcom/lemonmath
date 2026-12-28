---
title: The Laplace transform and solving differential equations
description: Definition and table of Laplace transforms, shift and derivative properties, inverse transforms by partial fractions, step functions and initial value problems.
minutes: 60
---

:::goals
- Compute Laplace transforms of basic functions from the definition and from the table.
- Use linearity, the shift properties and the derivative property.
- Find inverse Laplace transforms by partial fractions.
- Solve initial value problems for constant-coefficient linear equations, including those with a step-function right-hand side.
:::

So far you have solved second-order equations in the familiar way: find the homogeneous solution, guess a particular solution, and only then use the initial conditions to find $C_1,C_2$. The Laplace transform takes a completely different road: it turns a differential equation into an **algebraic equation**, with the initial conditions built in from the very first step. Solve that algebraic equation, transform back, and you have the solution of the initial value problem.

Electrical and control engineers use the Laplace transform every day, because it handles signals that switch on and off suddenly very neatly, something undetermined coefficients struggles with. After this lesson you will understand why engineering books talk about "transfer functions" and "the $s$-domain".

:::note This lesson in the syllabus
Matches the Laplace transform part of Calculus 3 at Hanoi University of Science and Technology; at MIT it belongs to 18.03, the Laplace transform part.
:::

## Definition and basic table

:::definition The Laplace transform
For a function $f(t)$ defined for $t\geq0$, the **Laplace transform** of $f$ is
$$F(s)=\mathcal L\{f\}(s)=\int_0^{+\infty}e^{-st}f(t)\,dt,$$
defined for those $s$ at which the improper integral converges.
:::

:::example From the definition
Find $\mathcal L\left\{e^{at}\right\}$.

**Solution.** For $s>a$:
$$\int_0^{+\infty}e^{-st}e^{at}\,dt=\int_0^{+\infty}e^{-(s-a)t}\,dt=\left[\frac{-e^{-(s-a)t}}{s-a}\right]_0^{+\infty}=\frac1{s-a}.$$
For $s\leq a$ the integral diverges.
:::

:::theorem Table of common Laplace transforms
| $f(t)$ | $F(s)$ | | $f(t)$ | $F(s)$ |
|---|---|---|---|---|
| $1$ | $\dfrac1s$ | | $\sin bt$ | $\dfrac{b}{s^2+b^2}$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ | | $\cos bt$ | $\dfrac{s}{s^2+b^2}$ |
| $e^{at}$ | $\dfrac1{s-a}$ | | $t^ne^{at}$ | $\dfrac{n!}{(s-a)^{n+1}}$ |
:::

## Properties

:::theorem Properties of the Laplace transform
1. **Linearity:** $\mathcal L\{\alpha f+\beta g\}=\alpha F+\beta G$.
2. **Shift in $s$:** $\mathcal L\left\{e^{at}f(t)\right\}=F(s-a)$.
3. **Derivatives:** $\mathcal L\{y'\}=sY-y(0)$ and $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
4. **Multiplying by $t$:** $\mathcal L\{tf(t)\}=-F'(s)$.
5. **Shift in $t$:** with the step function $u_a(t)$ (equal to $0$ for $t<a$ and $1$ for $t\geq a$), $\mathcal L\left\{u_a(t)f(t-a)\right\}=e^{-as}F(s)$.
:::

Property 3 is the heart of the lesson: differentiation becomes multiplication by $s$, and the initial conditions appear right in the formula. It comes from integration by parts: $\int_0^\infty e^{-st}y'\,dt=\left[e^{-st}y\right]_0^\infty+s\int_0^\infty e^{-st}y\,dt=-y(0)+sY$.

## Inverse transforms by partial fractions

To find $f$ from $F$, split $F$ into a sum of fractions that appear in the table. When the denominator has an irreducible quadratic factor, write it as $(s-a)^2+b^2$ to use the shift property.

:::example Two inverse transforms
Find $f$ given a) $F(s)=\dfrac{s+3}{(s-1)(s+2)}$; b) $F(s)=\dfrac{2s+1}{s^2+2s+5}$.

**Solution.** a) Write $\frac{s+3}{(s-1)(s+2)}=\frac A{s-1}+\frac B{s+2}$. Setting $s=1$: $A=\frac43$; setting $s=-2$: $B=-\frac13$. Hence
$$f(t)=\frac43e^t-\frac13e^{-2t}.$$
b) $s^2+2s+5=(s+1)^2+4$ and $2s+1=2(s+1)-1$, so
$$F(s)=2\cdot\frac{s+1}{(s+1)^2+4}-\frac12\cdot\frac{2}{(s+1)^2+4},\qquad f(t)=e^{-t}\left(2\cos2t-\frac12\sin2t\right).$$
:::

## Solving initial value problems

The procedure has three steps: transform both sides (using the derivative property and the initial conditions), solve the algebraic equation for $Y(s)$, then transform back.

:::example A first-order equation
Solve $y'+2y=4$, $y(0)=1$.

**Solution.** $sY-1+2Y=\frac4s$, so
$$Y=\frac{s+4}{s(s+2)}=\frac2s-\frac1{s+2},\qquad y=2-e^{-2t}.$$
:::

:::example A second-order equation
Solve $y''-3y'+2y=e^{3t}$, $y(0)=0$, $y'(0)=0$.

**Solution.** Since the initial conditions are $0$: $\left(s^2-3s+2\right)Y=\frac1{s-3}$, so
$$Y=\frac1{(s-1)(s-2)(s-3)}=\frac{1/2}{s-1}-\frac1{s-2}+\frac{1/2}{s-3}.$$
Hence $y=\frac12e^t-e^{2t}+\frac12e^{3t}$. Notice: no homogeneous solution, no guessed particular solution and no system for $C_1,C_2$.
:::

## Step-function right-hand sides

:::example Switching on at $t=1$
Solve $y'+y=u_1(t)$, $y(0)=0$: the system rests until $t=1$, when a constant force is "switched on".

**Solution.** $\mathcal L\{u_1\}=\frac{e^{-s}}s$. Then $(s+1)Y=\frac{e^{-s}}s$, so
$$Y=e^{-s}\left(\frac1s-\frac1{s+1}\right),\qquad y=u_1(t)\left(1-e^{-(t-1)}\right).$$
That is, $y=0$ for $t<1$, and $y=1-e^{-(t-1)}$ for $t\geq1$.
:::

:::graph The solution $y=u_1(t)\left(1-e^{-(t-1)}\right)$: zero until $t=1$, then rising towards $1$
alt: The graph lies on the horizontal axis from 0 to 1, then rises exponentially and levels off towards the dashed horizontal line y = 1
x: -0.5..7
y: -0.2..1.3
segment: (0, 0) (1, 0)
plot: 1-exp(-(x-1)) ; 1..6.5
hline: 1 ; dashed
vline: 1 ; dashed
:::

## Common exam question types

In exams, the Laplace transform usually appears in two forms: finding the transform or inverse transform of a specific function, and solving an initial value problem. Most of the effort goes into the partial fractions.

| Type | How to recognise it | Method |
|---|---|---|
| Forward transform | given $f(t)$, find $F(s)$ | table + linearity + shifts |
| Inverse, real roots in the denominator | the denominator splits into linear factors | partial fractions; substitute roots to find coefficients |
| Inverse, irreducible quadratic | $s^2+ps+q$ with $p^2<4q$ | write as $(s-a)^2+b^2$; split the numerator into $(s-a)$ and a constant |
| Initial value problem | constant-coefficient equation with initial conditions | transform both sides, solve for $Y$, transform back |
| Step function | a force switched on or off at $t=a$ | $\mathcal L\{u_af(t-a)\}=e^{-as}F$ |

:::example An initial value problem with a constant right side (exam)
Solve $y''+4y=8$, $y(0)=0$, $y'(0)=0$.

**Solution.** $\left(s^2+4\right)Y=\frac8s$, so
$$Y=\frac8{s\left(s^2+4\right)}=\frac2s-\frac{2s}{s^2+4},\qquad y=2-2\cos2t.$$
:::

:::example Using multiplication by $t$ (exam)
Find $\mathcal L\{t\sin t\}$, then solve $y''+y=2\cos t$, $y(0)=y'(0)=0$.

**Solution.** $\mathcal L\{t\sin t\}=-\frac d{ds}\left(\frac1{s^2+1}\right)=\frac{2s}{\left(s^2+1\right)^2}$. For the initial value problem: $\left(s^2+1\right)Y=\frac{2s}{s^2+1}$, so $Y=\frac{2s}{\left(s^2+1\right)^2}$ and
$$y=t\sin t.$$
This is resonance: the force has exactly the natural frequency $1$, and the amplitude grows linearly.
:::

## Key terms

:::terms
- Laplace transform | phép biến đổi Laplace
- inverse Laplace transform | biến đổi Laplace ngược
- partial fractions | phân thức đơn giản
- shift property | tính chất dịch chuyển
- Heaviside step function | hàm bậc thang Heaviside
- $s$-domain | miền $s$
- transfer function | hàm truyền
:::

## Summary

- $\mathcal L\{f\}=\int_0^\infty e^{-st}f(t)\,dt$; remember the table: $\frac1s$, $\frac{n!}{s^{n+1}}$, $\frac1{s-a}$, $\frac b{s^2+b^2}$, $\frac s{s^2+b^2}$.
- $\mathcal L\{y'\}=sY-y(0)$, $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
- $e^{at}f(t)\leftrightarrow F(s-a)$; $u_a(t)f(t-a)\leftrightarrow e^{-as}F(s)$.
- Initial value problems: transform, solve for $Y$, split into partial fractions, transform back.

## Practice

The step most prone to error is the partial fraction split. After splitting, recombine the fractions on scrap paper, or substitute any value of $s$ into both sides to check.

:::exercise
Find $\mathcal L\left\{3t^2-2e^{-t}\right\}$.

::hint
**What you need:** the table and linearity.

**Steps:**
1. $\mathcal L\left\{t^2\right\}=\frac2{s^3}$.
2. $\mathcal L\left\{e^{-t}\right\}=\frac1{s+1}$.

::solution
$3\cdot\frac2{s^3}-2\cdot\frac1{s+1}=\frac6{s^3}-\frac2{s+1}$.

**Answer.** $\frac6{s^3}-\frac2{s+1}$.
:::

:::exercise
Find $\mathcal L\left\{e^{2t}\cos3t\right\}$.

::hint
**What you need:** the shift in $s$.

**Steps:**
1. $\mathcal L\{\cos3t\}=\frac s{s^2+9}$.
2. Replace $s$ by $s-2$.

::solution
$\frac{s-2}{(s-2)^2+9}$.

**Answer.** $\frac{s-2}{(s-2)^2+9}$.
:::

:::exercise
Find the inverse transform of $F(s)=\dfrac{3s+2}{s^2+4}$.

::hint
**What you need:** split the numerator: $\frac{3s}{s^2+4}+\frac{2}{s^2+4}$.

**Steps:**
1. $\frac s{s^2+4}\leftrightarrow\cos2t$.
2. $\frac2{s^2+4}\leftrightarrow\sin2t$.

::solution
$f=3\cos2t+\sin2t$.

**Answer.** $f(t)=3\cos2t+\sin2t$.
:::

:::exercise
Find the inverse transform of $F(s)=\dfrac1{s(s+3)}$.

::hint
**What you need:** partial fractions.

**Steps:**
1. $\frac1{s(s+3)}=\frac13\left(\frac1s-\frac1{s+3}\right)$.
2. Use the table.

::solution
$f=\frac13\left(1-e^{-3t}\right)$.

**Answer.** $f(t)=\frac{1-e^{-3t}}3$.
:::

:::exercise
Solve $y'-y=e^t$, $y(0)=0$ with the Laplace transform.

::hint
**What you need:** $\frac1{(s-1)^2}\leftrightarrow te^t$.

**Steps:**
1. $sY-Y=\frac1{s-1}$.
2. $Y=\frac1{(s-1)^2}$.

::solution
$y=te^t$. The factor $t$ appears naturally; there is no need to remember the "multiply by $x$" rule of undetermined coefficients.

**Answer.** $y=te^t$.
:::

:::exercise
Solve $y''+y=0$, $y(0)=1$, $y'(0)=2$.

::hint
**What you need:** $\mathcal L\{y''\}=s^2Y-s-2$.

**Steps:**
1. $\left(s^2+1\right)Y=s+2$.
2. Split as $\frac s{s^2+1}+\frac2{s^2+1}$.

::solution
$y=\cos t+2\sin t$.

**Answer.** $y=\cos t+2\sin t$.
:::

:::exercise
Solve $y''+2y'+y=0$, $y(0)=0$, $y'(0)=1$.

::hint
**What you need:** $\frac1{(s+1)^2}\leftrightarrow te^{-t}$.

**Steps:**
1. $s^2Y-1+2sY+Y=0$.
2. $Y=\frac1{(s+1)^2}$.

::solution
$y=te^{-t}$.

**Answer.** $y=te^{-t}$.
:::

:::exercise
Solve $y''+3y'+2y=2$, $y(0)=0$, $y'(0)=0$.

::hint
**What you need:** $Y=\frac2{s(s+1)(s+2)}$.

**Steps:**
1. Split as $\frac As+\frac B{s+1}+\frac C{s+2}$.
2. $A=1$, $B=-2$, $C=1$.

::solution
$y=1-2e^{-t}+e^{-2t}$. As $t\to\infty$, $y\to1$: the equilibrium $y=\frac22=1$.

**Answer.** $y=1-2e^{-t}+e^{-2t}$.
:::

:::exercise Applied
A circuit with an inductor $L=1$ H and a resistor $R=2$ Ω in series is connected to a source $E=10$ V at $t=0$. The current satisfies $I'+2I=10$, $I(0)=0$. Find $I(t)$ and $I(1)$.

::hint
**What you need:** $Y=\frac{10}{s(s+2)}$.

**Steps:**
1. $\frac{10}{s(s+2)}=\frac5s-\frac5{s+2}$.
2. Transform back.

::solution
$I=5\left(1-e^{-2t}\right)$, $I(1)=5\left(1-e^{-2}\right)\approx4.32$ A. The current does not jump at once but rises towards $\frac ER=5$ A, because the inductor resists changes in current.

**Answer.** $I=5\left(1-e^{-2t}\right)$, $I(1)\approx4.32$ A.
:::

:::exercise Challenge
Solve $y''+y=u_\pi(t)$, $y(0)=0$, $y'(0)=0$: a constant force is switched on at $t=\pi$. Find $y(2\pi)$.

::hint
**What you need:** $\frac1{s\left(s^2+1\right)}=\frac1s-\frac s{s^2+1}\leftrightarrow1-\cos t$.

**Steps:**
1. $Y=e^{-\pi s}\cdot\frac1{s\left(s^2+1\right)}$.
2. Shift in $t$: $y=u_\pi(t)\left[1-\cos(t-\pi)\right]$.

::solution
$y=u_\pi(t)\left[1-\cos(t-\pi)\right]=u_\pi(t)(1+\cos t)$. For $t<\pi$, $y=0$; for $t\geq\pi$, $y=1+\cos t$. Hence $y(2\pi)=1+1=2$.

Check continuity at $t=\pi$: $1+\cos\pi=0$, matching $y=0$ just before. The derivative $-\sin t$ is also $0$ at $\pi$.

**Answer.** $y=u_\pi(t)(1+\cos t)$, $y(2\pi)=2$.
:::

## Mini quiz

:::quiz
::mc NB
$\mathcal L\{1\}$ equals
A. $1$.
B. $\frac1s$.
C. $s$.
D. $\frac1{s^2}$.
::key B
$\int_0^\infty e^{-st}\,dt=\frac1s$ for $s>0$.

::mc TH
$\mathcal L\left\{e^{-3t}\right\}$ equals
A. $\frac1{s+3}$.
B. $\frac1{s-3}$.
C. $\frac3s$.
D. $\frac{-3}{s}$.
::key A
$\frac1{s-a}$ with $a=-3$.

::mc TH
$\mathcal L\{y''\}$ equals
A. $s^2Y$.
B. $s^2Y-y(0)-y'(0)$.
C. $sY-y'(0)$.
D. $s^2Y-sy(0)-y'(0)$.
::key D
Apply $\mathcal L\{y'\}=sY-y(0)$ twice.

::mc VD
The inverse transform of $\dfrac1{(s-2)^2+1}$ is
A. $e^{-2t}\sin t$.
B. $e^{2t}\cos t$.
C. $e^{2t}\sin t$.
D. $\sin(t-2)$.
::key C
The shift in $s$ with $a=2$.

::tf NB TH TH VD
Let $Y(s)=\dfrac1{s(s+1)}$ be the Laplace transform of $y(t)$. Decide whether each statement is true or false:
a) $Y=\frac1s-\frac1{s+1}$.
b) $y=1-e^{-t}$.
c) $y(0)=0$.
d) $y\to0$ as $t\to+\infty$.
::key T T T F
a), b), c) True. d) False: $y\to1$.

::sa TH
Find the value of $\mathcal L\left\{t^2\right\}$ at $s=2$.
::key 0.25
$\frac2{s^3}=\frac28=0.25$.

::sa VD
The current in a circuit satisfies $I'+2I=10$, $I(0)=0$. Find $I(1)$ (amperes) to two decimal places.
::key 4.32
$I=5\left(1-e^{-2t}\right)$, $I(1)\approx4.32$.
:::
