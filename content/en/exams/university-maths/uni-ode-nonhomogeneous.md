---
title: Second-order non-homogeneous linear equations
description: General solution as homogeneous plus particular solution, undetermined coefficients, superposition, variation of parameters and resonance.
minutes: 60
---

:::goals
- Understand that the general solution of a non-homogeneous equation is the homogeneous solution plus one particular solution.
- Guess the right form of a particular solution by undetermined coefficients, including the resonant case.
- Use superposition when the right-hand side is a sum of several functions.
- Find a particular solution by variation of parameters for any right-hand side.
:::

In the last lesson the spring oscillated freely: nobody touched it after it was released. But a bridge swaying in rhythmic gusts of wind, a car driving over a corrugated road, a circuit connected to an alternating source: these are systems under an **external force**, and their equations have a non-zero right-hand side. The most famous story here is **resonance**: when the external force has exactly the natural frequency of the system, the amplitude grows without limit as time passes.

The good news is that you do not need to start again. Everything from the last lesson still works unchanged; you only need to find **one** particular solution, and there are two ways: a clever guess when the right-hand side is nice, or an integral calculation when it is arbitrary.

:::note This lesson in the syllabus
Matches the second-order non-homogeneous linear equations part of Calculus 3 at Hanoi University of Science and Technology; at MIT it belongs to 18.03, the forced oscillations part.
:::

## Structure of solutions

:::theorem General solution of a non-homogeneous equation
If $y_p$ is one particular solution of $y''+p(x)y'+q(x)y=f(x)$ and $C_1y_1+C_2y_2$ is the general solution of the corresponding homogeneous equation, then the general solution of the non-homogeneous equation is
$$y=C_1y_1+C_2y_2+y_p.$$
:::

The reason is simple: the difference of any two solutions of the non-homogeneous equation solves the homogeneous equation. So the work splits into two steps: solve the homogeneous equation (last lesson), then find one particular solution $y_p$.

:::theorem Superposition of particular solutions
If $y_{p1}$ is a particular solution for the right-hand side $f_1$ and $y_{p2}$ for $f_2$, then $y_{p1}+y_{p2}$ is a particular solution for $f_1+f_2$.
:::

## Undetermined coefficients

For a constant-coefficient equation $y''+ay'+by=f(x)$ whose right-hand side is a polynomial, an exponential, a sine, a cosine or a product of these, we guess $y_p$ from the same "family" as $f$ and then find the coefficients.

:::theorem Form of the particular solution
Consider the right-hand side $f(x)=e^{\alpha x}\left[P_n(x)\cos\beta x+Q_m(x)\sin\beta x\right]$, where $P_n,Q_m$ are polynomials of degree $n,m$, and let $k=\max(n,m)$. Let $s$ be the number of times $\alpha+i\beta$ is a root of the characteristic equation ($s=0,1$ or $2$). Then look for a particular solution of the form
$$y_p=x^se^{\alpha x}\left[R_k(x)\cos\beta x+S_k(x)\sin\beta x\right],$$
where $R_k,S_k$ are polynomials of degree $k$ with unknown coefficients.
:::

The most common cases, with $\beta=0$:

| Right-hand side $f(x)$ | Form of $y_p$ when $\alpha$ is not a characteristic root | When $\alpha$ is a simple root | When $\alpha$ is a repeated root |
|---|---|---|---|
| polynomial of degree $n$ ($\alpha=0$) | polynomial of degree $n$ | $x\cdot$ polynomial of degree $n$ | $x^2\cdot$ polynomial of degree $n$ |
| $e^{\alpha x}P_n(x)$ | $e^{\alpha x}R_n(x)$ | $xe^{\alpha x}R_n(x)$ | $x^2e^{\alpha x}R_n(x)$ |

The factor $x^s$ is what students forget most often. If you guess $y_p=Ae^x$ for $y''-3y'+2y=e^x$, substituting gives $0=e^x$: a sign that $e^x$ is already a homogeneous solution and needs an extra factor of $x$.

:::example Polynomial and exponential right-hand sides
Solve a) $y''-3y'+2y=4x$; b) $y''-3y'+2y=e^x$.

**Solution.** The characteristic equation $r^2-3r+2=0$ has roots $1$ and $2$, so the homogeneous solution is $C_1e^x+C_2e^{2x}$.

a) $\alpha=0$ is not a characteristic root: $y_p=Ax+B$. Substituting: $-3A+2(Ax+B)=4x$, so $2A=4$, $2B-3A=0$, giving $A=2$, $B=3$. Hence $y=C_1e^x+C_2e^{2x}+2x+3$.

b) $\alpha=1$ is a simple root: $y_p=Axe^x$. Then $y_p'=A(1+x)e^x$, $y_p''=A(2+x)e^x$. Substituting:
$$A\left[(2+x)-3(1+x)+2x\right]e^x=-Ae^x=e^x,$$
so $A=-1$. Hence $y=C_1e^x+C_2e^{2x}-xe^x$.
:::

:::example Trigonometric right-hand sides
Solve a) $y''+y=\cos2x$; b) $y''+4y=\sin2x$.

**Solution.** a) The homogeneous solution is $C_1\cos x+C_2\sin x$. $2i$ is not a characteristic root, so $y_p=A\cos2x+B\sin2x$; substituting gives $-3A\cos2x-3B\sin2x=\cos2x$, so $A=-\frac13$, $B=0$:
$$y=C_1\cos x+C_2\sin x-\frac13\cos2x.$$
b) The homogeneous solution is $C_1\cos2x+C_2\sin2x$. This time $2i$ **is** a characteristic root, so $y_p=x(A\cos2x+B\sin2x)$. The calculation gives $A=-\frac14$, $B=0$:
$$y=C_1\cos2x+C_2\sin2x-\frac x4\cos2x.$$
:::

## Resonance

Example b) has an important physical meaning. The equation $x''+4x=\sin2t$ describes an undamped spring with natural frequency $\omega_0=2$, driven by a force of the same frequency $2$. With $x(0)=x'(0)=0$ the solution is
$$x=\frac18\sin2t-\frac t4\cos2t.$$
The term $\frac t4\cos2t$ has an amplitude that grows linearly with time: this is **resonance**. It is why soldiers marching in step are told to break step when crossing a bridge, and why engineers always compute the natural frequencies of a structure to keep them well away from vibrations it may meet.

:::graph Resonance: the solution $x=\frac18\sin2t-\frac t4\cos2t$ oscillates with growing amplitude, between the lines $\pm\frac t4$
alt: A wavy curve about the horizontal axis whose amplitude grows steadily with time, squeezed between two dashed lines through the origin with slopes 1/4 and -1/4
x: -0.5..13
y: -3.5..3.5
plot: sin(2*x)/8-x*cos(2*x)/4 ; 0..12.5
plot: x/4 ; 0..12.5 ; dashed
plot: -x/4 ; 0..12.5 ; dashed
:::

## Variation of parameters

When the right-hand side is not one of the forms above (for example $\tan x$, $\frac1{\cos x}$, $\ln x$) or the coefficients are not constant, we use **variation of parameters** (Lagrange's method). Given a fundamental set $y_1,y_2$ of the homogeneous equation, look for $y_p=C_1(x)y_1+C_2(x)y_2$ with
$$\begin{cases}C_1'y_1+C_2'y_2=0\\C_1'y_1'+C_2'y_2'=f(x)\end{cases}$$
Solving by Cramer's rule, with $W=W(y_1,y_2)$:
$$C_1'=-\frac{y_2f}{W},\qquad C_2'=\frac{y_1f}{W}.$$
Remember that $f$ here is the right-hand side when the coefficient of $y''$ is $1$.

:::example Variation of parameters
Solve $y''+y=\dfrac1{\cos x}$ on $\left(-\frac\pi2, \frac\pi2\right)$.

**Solution.** $y_1=\cos x$, $y_2=\sin x$, $W=1$. Then
$$C_1'=-\frac{\sin x}{\cos x},\quad C_2'=1\ \Rightarrow\ C_1=\ln(\cos x),\quad C_2=x.$$
So $y_p=\cos x\ln(\cos x)+x\sin x$, and
$$y=C_1\cos x+C_2\sin x+\cos x\ln(\cos x)+x\sin x.$$
:::

## Common exam question types

A non-homogeneous second-order question is usually worth $1.5$ to $2$ points. Most lost marks come not from the arithmetic but from guessing the wrong form of $y_p$ in the resonant case.

| Type | How to recognise it | Method |
|---|---|---|
| Polynomial, exponential, sine, cosine right side | $f=e^{\alpha x}\left[P\cos\beta x+Q\sin\beta x\right]$ | undetermined coefficients; check whether $\alpha+i\beta$ is a characteristic root |
| Resonance | $\alpha+i\beta$ equals a characteristic root | multiply by $x^s$ |
| Right side is a sum | $f=f_1+f_2$ from different families | find $y_{p1}$, $y_{p2}$ separately and add |
| Arbitrary right side | $\tan x$, $\frac1{\sin x}$, $\frac{e^x}x$, … | variation of parameters |
| Initial value problem | given $y(x_0)$, $y'(x_0)$ | find the full general solution first, then apply the conditions |

:::example A repeated root matching the right side (exam)
Solve $y''-2y'+y=e^x$.

**Solution.** $r^2-2r+1=0$ has a repeated root $r=1$, and $\alpha=1$ matches it, so $y_p=Ax^2e^x$. Substituting (or using $(y_p e^{-x})''=e^{-x}\left(y_p''-2y_p'+y_p\right)$) gives $2A=1$, $A=\frac12$:
$$y=\left(C_1+C_2x+\frac{x^2}2\right)e^x.$$
:::

:::example A polynomial times an exponential (exam)
Solve $y''-y=xe^{2x}$.

**Solution.** The homogeneous solution is $C_1e^x+C_2e^{-x}$; $\alpha=2$ is not a characteristic root, so $y_p=(Ax+B)e^{2x}$. Then $y_p''=(4Ax+4A+4B)e^{2x}$, so
$$y_p''-y_p=(3Ax+4A+3B)e^{2x}=xe^{2x}.$$
Hence $A=\frac13$, $B=-\frac49$, and $y=C_1e^x+C_2e^{-x}+\left(\frac x3-\frac49\right)e^{2x}$.
:::

## Key terms

:::terms
- non-homogeneous equation | phương trình không thuần nhất
- particular solution | nghiệm riêng
- method of undetermined coefficients | phương pháp hệ số bất định
- variation of parameters | phương pháp biến thiên hằng số
- resonance | cộng hưởng
- forced oscillation | dao động cưỡng bức
- natural frequency | tần số riêng
- external force, forcing term | ngoại lực
:::

## Summary

- General solution = general homogeneous solution + one particular solution.
- Undetermined coefficients: $y_p$ from the same family as the right side, times $x^s$ where $s$ is the multiplicity of $\alpha+i\beta$ as a characteristic root.
- For a sum on the right, add the particular solutions.
- Variation of parameters: $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$.
- Resonance: a force at the natural frequency makes the amplitude grow without bound.

## Practice

Before guessing $y_p$, write down the homogeneous solution first. Only when you can see it will you know whether an extra factor of $x$ is needed.

:::exercise
Solve $y''+y'-2y=2x$.

::hint
**What you need:** a polynomial right side; $0$ is not a characteristic root.

**Steps:**
1. Homogeneous solution: $r=1$, $r=-2$.
2. $y_p=Ax+B$.

::solution
Substituting $y_p=Ax+B$: $A-2Ax-2B=2x$, so $A=-1$, $B=-\frac12$.

**Answer.** $y=C_1e^x+C_2e^{-2x}-x-\frac12$.
:::

:::exercise
Solve $y''-4y=e^{3x}$.

::hint
**What you need:** $3$ is not a characteristic root ($r=\pm2$).

**Steps:**
1. $y_p=Ae^{3x}$.
2. $9A-4A=1$.

::solution
$A=\frac15$.

**Answer.** $y=C_1e^{2x}+C_2e^{-2x}+\frac15e^{3x}$.
:::

:::exercise
Solve $y''-y'=2$.

::hint
**What you need:** the right side is a constant ($\alpha=0$), but $r=0$ is a characteristic root.

**Steps:**
1. Homogeneous solution $C_1+C_2e^x$.
2. $y_p=Ax$.

::solution
Substituting $y_p=Ax$: $0-A=2$, so $A=-2$.

**Answer.** $y=C_1+C_2e^x-2x$.
:::

:::exercise
Solve $y''+9y=\cos3x$.

::hint
**What you need:** resonance; $3i$ is a characteristic root.

**Steps:**
1. $y_p=x(A\cos3x+B\sin3x)$.
2. Substitute and compare coefficients.

::solution
$y_p''+9y_p=-6A\sin3x+6B\cos3x=\cos3x$, so $A=0$, $B=\frac16$.

**Answer.** $y=C_1\cos3x+C_2\sin3x+\frac x6\sin3x$.
:::

:::exercise
Solve $y''+2y'+y=e^{-x}$.

::hint
**What you need:** $-1$ is a repeated root.

**Steps:**
1. $y_p=Ax^2e^{-x}$.
2. $\left(y_pe^{x}\right)''=e^{x}\left(y_p''+2y_p'+y_p\right)$.

::solution
$\left(Ax^2\right)''=2A=1$, so $A=\frac12$.

**Answer.** $y=\left(C_1+C_2x+\frac{x^2}2\right)e^{-x}$.
:::

:::exercise
Solve $y''+y=x+\sin x$.

::hint
**What you need:** superposition.

**Steps:**
1. For the right side $x$: $y_{p1}=x$.
2. For the right side $\sin x$ (resonance): $y_{p2}=x(A\cos x+B\sin x)$.

::solution
$y_{p2}''+y_{p2}=-2A\sin x+2B\cos x=\sin x$, so $A=-\frac12$, $B=0$.

**Answer.** $y=C_1\cos x+C_2\sin x+x-\frac x2\cos x$.
:::

:::exercise
Solve $y''-y=2e^x$, $y(0)=0$, $y'(0)=1$.

::hint
**What you need:** $1$ is a simple root, $y_p=Axe^x$.

**Steps:**
1. Find $A$.
2. Write the general solution before applying the initial conditions.

::solution
$y_p''-y_p=A(2+x)e^x-Axe^x=2Ae^x$, so $A=1$. General solution $C_1e^x+C_2e^{-x}+xe^x$. Initial conditions: $C_1+C_2=0$, $C_1-C_2+1=1$, so $C_1=C_2=0$.

**Answer.** $y=xe^x$.
:::

:::exercise
Solve $y''+y=\tan x$ on $\left(-\frac\pi2, \frac\pi2\right)$.

::hint
**What you need:** variation of parameters, $W=1$.

**Steps:**
1. $C_1'=-\sin x\tan x$, $C_2'=\cos x\tan x=\sin x$.
2. $\int\frac{\sin^2x}{\cos x}dx=\int\left(\frac1{\cos x}-\cos x\right)dx$.

::solution
$C_2=-\cos x$; $C_1=-\ln\left\lvert\frac1{\cos x}+\tan x\right\rvert+\sin x$. Hence
$$y_p=\cos x\left(\sin x-\ln\left\lvert\tfrac1{\cos x}+\tan x\right\rvert\right)-\sin x\cos x=-\cos x\ln\left\lvert\tfrac1{\cos x}+\tan x\right\rvert.$$

**Answer.** $y=C_1\cos x+C_2\sin x-\cos x\ln\left\lvert\frac1{\cos x}+\tan x\right\rvert$.
:::

:::exercise Applied
An undamped spring with natural frequency $2$ is driven by the force $3\cos t$: $x''+4x=3\cos t$, $x(0)=0$, $x'(0)=0$. Find $x(t)$ and $x(\pi)$. Why is there no resonance here?

::hint
**What you need:** $i$ is not a characteristic root ($r=\pm2i$).

**Steps:**
1. $x_p=A\cos t$, $3A=3$.
2. Apply the initial conditions to $C_1\cos2t+C_2\sin2t+\cos t$.

::solution
$A=1$. $x=C_1\cos2t+C_2\sin2t+\cos t$; $x(0)=C_1+1=0$, $x'(0)=2C_2=0$. So $x=\cos t-\cos2t$, and $x(\pi)=-1-1=-2$.

There is no resonance because the driving frequency ($1$) differs from the natural frequency ($2$): the solution stays bounded, $\lvert x\rvert\leq2$.

**Answer.** $x=\cos t-\cos2t$, $x(\pi)=-2$.
:::

:::exercise Challenge
Solve the non-homogeneous Euler equation $x^2y''-2xy'+2y=x^3$ for $x>0$.

::hint
**What you need:** the homogeneous equation is an Euler equation; a particular solution of the form $Ax^3$ is worth trying.

**Steps:**
1. $m(m-1)-2m+2=0$ gives $m=1$, $m=2$.
2. Substitute $y_p=Ax^3$.

::solution
The homogeneous solution is $C_1x+C_2x^2$. Substituting $y_p=Ax^3$: $6Ax^3-6Ax^3+2Ax^3=x^3$, so $A=\frac12$.

You can also check with variation of parameters. Divide the equation by $x^2$ so that the coefficient of $y''$ is $1$; the right side becomes $f=x$. With $y_1=x$, $y_2=x^2$, $W=x^2$: $C_1'=-\frac{x^2\cdot x}{x^2}=-x$, $C_2'=\frac{x\cdot x}{x^2}=1$, so $C_1=-\frac{x^2}2$, $C_2=x$ and $y_p=-\frac{x^3}2+x^3=\frac{x^3}2$. Both methods agree. Dividing by $x^2$ is the step most easily forgotten: without it you would wrongly use $f=x^3$.

**Answer.** $y=C_1x+C_2x^2+\frac{x^3}2$.
:::

## Mini quiz

:::quiz
::mc NB
The form of a particular solution of $y''-y=x^2$ is
A. $Ax^2+Bx+C$.
B. $Ax^2$.
C. $x\left(Ax^2+Bx+C\right)$.
D. $Ae^x$.
::key A
$0$ is not a characteristic root ($r=\pm1$), so $y_p$ is a full quadratic.

::mc TH
The form of a particular solution of $y''-y=e^x$ is
A. $Ae^x$.
B. $Ax^2e^x$.
C. $Axe^x$.
D. $(Ax+B)e^x$.
::key C
$1$ is a simple root of $r^2-1=0$.

::mc TH
The form of a particular solution of $y''+4y=\cos2x$ is
A. $A\cos2x$.
B. $A\cos2x+B\sin2x$.
C. $Ax\cos2x$.
D. $x(A\cos2x+B\sin2x)$.
::key D
$2i$ is a characteristic root, so multiply by $x$ and include both sine and cosine.

::mc VD
The form of a particular solution of $y''+y'=x$ is
A. $x(Ax+B)$.
B. $Ax+B$.
C. $Ax$.
D. $x^2(Ax+B)$.
::key A
$r=0$ is a simple root of $r^2+r=0$.

::tf NB TH TH VD
Consider $y''-4y=8$. Decide whether each statement is true or false:
a) $y_p=-2$ is a particular solution.
b) The general solution is $C_1e^{2x}+C_2e^{-2x}-2$.
c) The constant function $y=-2$ satisfies the equation.
d) The solution with $y(0)=0$, $y'(0)=0$ is $y=2e^{2x}-2$.
::key T T T F
a), b), c) True. d) False: the correct solution is $y=e^{2x}+e^{-2x}-2$; the function $2e^{2x}-2$ has $y'(0)=4$.

::sa TH
The equation $y''+y=3$ has a constant particular solution $y=c$. Find $c$.
::key 3
$0+c=3$.

::sa VD
Given $y''-y=2e^x$, $y(0)=0$, $y'(0)=1$, find $y(1)$ to two decimal places.
::key 2.72
$y=xe^x$, $y(1)=e\approx2.72$.
:::
