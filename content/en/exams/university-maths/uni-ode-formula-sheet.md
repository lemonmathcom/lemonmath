---
title: Differential Equations, formula sheet
description: The formulas to know for Differential Equations on one page: first-order equations, second-order linear equations, linear systems and the Laplace transform.
minutes: 15
type: pack
---

This page gathers the most important formulas and recognition rules of the Differential Equations course, in the order of the lessons. In this subject, knowing formulas is not enough: what decides your mark is **recognising the type** of equation correctly before you start, because each type has its own road.

As you revise, pay attention to the table of particular-solution forms in the second-order section. Most marks lost in exams come from the factor $x^s$ when the right-hand side matches a characteristic root.

## First-order equations

| Type | How to recognise it | Method |
|---|---|---|
| Separable | $y'=f(x)g(y)$ | $\int\frac{dy}{g(y)}=\int f(x)\,dx+C$; check solutions with $g(y)=0$ |
| Reducible to separable | $y'=f(ax+by+c)$ | let $u=ax+by+c$ |
| Homogeneous | $y'=f\left(\frac yx\right)$ | let $y=ux$, $y'=u+xu'$ |
| Linear | $y'+p(x)y=q(x)$ | $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$ |
| Bernoulli | $y'+py=qy^\alpha$ | let $z=y^{1-\alpha}$ |
| Exact | $M\,dx+N\,dy=0$, $M_y=N_x$ | find $F$ with $F_x=M$, $F_y=N$; answer $F=C$ |

- Integrating factors: if $\frac{M_y-N_x}N=g(x)$ then $\mu=e^{\int g\,dx}$; if $\frac{N_x-M_y}M=h(y)$ then $\mu=e^{\int h\,dy}$.
- Models: cooling $T=T_m+(T_0-T_m)e^{-kt}$; logistic $P=\frac K{1+Ae^{-rt}}$, $A=\frac{K-P_0}{P_0}$.

## Second-order linear equations

- General solution = general homogeneous solution + one particular solution.
- If $W(y_1,y_2)=y_1y_2'-y_1'y_2\neq0$, then $y_1,y_2$ form a fundamental set.
- Reduction of order: $y_2=y_1\int\frac{e^{-\int p\,dx}}{y_1^2}dx$. Euler equation $x^2y''+axy'+by=0$: try $y=x^m$.

| Roots of $r^2+ar+b=0$ | Solution of $y''+ay'+by=0$ |
|---|---|
| real $r_1\neq r_2$ | $C_1e^{r_1x}+C_2e^{r_2x}$ |
| repeated $r$ | $(C_1+C_2x)e^{rx}$ |
| $\alpha\pm i\beta$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

| Right side $f(x)$ | Form of $y_p$ |
|---|---|
| $e^{\alpha x}P_n(x)$ | $x^se^{\alpha x}R_n(x)$, $s$ the multiplicity of $\alpha$ as a characteristic root |
| $e^{\alpha x}(P\cos\beta x+Q\sin\beta x)$ | $x^se^{\alpha x}(R\cos\beta x+S\sin\beta x)$, $s$ the multiplicity of $\alpha+i\beta$ |

- Variation of parameters: $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$ (with leading coefficient $1$).
- Spring $mx''+cx'+kx=0$: $c^2<4mk$ underdamped, $=$ critical, $>$ overdamped. Resonance when the force has the natural frequency $\sqrt{k/m}$.

## Linear systems

- $\mathbf x'=A\mathbf x$: distinct real eigenvalues give $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$.
- Complex eigenvalues: take real and imaginary parts of $\mathbf ve^{\lambda t}$. A repeated eigenvalue without enough eigenvectors: eliminate.
- Elimination: express one unknown from one equation and substitute into the other.
- If every eigenvalue has negative real part, every solution tends to $\mathbf0$.

## The Laplace transform

| $f(t)$ | $F(s)$ | $f(t)$ | $F(s)$ |
|---|---|---|---|
| $1$ | $\frac1s$ | $\sin bt$ | $\frac b{s^2+b^2}$ |
| $t^n$ | $\frac{n!}{s^{n+1}}$ | $\cos bt$ | $\frac s{s^2+b^2}$ |
| $e^{at}$ | $\frac1{s-a}$ | $t^ne^{at}$ | $\frac{n!}{(s-a)^{n+1}}$ |

- $\mathcal L\{y'\}=sY-y(0)$, $\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)$.
- $\mathcal L\{e^{at}f\}=F(s-a)$; $\mathcal L\{u_a(t)f(t-a)\}=e^{-as}F(s)$; $\mathcal L\{tf\}=-F'(s)$.

## Quick self-check

:::quiz
::mc NB
The integrating factor of $y'+\frac2xy=x$ ($x>0$) is
A. $x^2$.
B. $e^{2x}$.
C. $\frac1{x^2}$.
D. $2x$.
::key A
$e^{\int\frac2x\,dx}=e^{2\ln x}=x^2$.

::mc TH
The form of a particular solution of $y''-4y'+4y=e^{2x}$ is
A. $Ae^{2x}$.
B. $Axe^{2x}$.
C. $(Ax+B)e^{2x}$.
D. $Ax^2e^{2x}$.
::key D
$2$ is a repeated root of $r^2-4r+4=0$, so $s=2$.

::mc TH
The inverse Laplace transform of $\dfrac{s}{s^2+9}$ is
A. $\sin3t$.
B. $\cos3t$.
C. $\frac13\sin3t$.
D. $e^{3t}$.
::key B
From the table with $b=3$.

::sa TH
The solution of $y'=2y$, $y(0)=3$ has $y(0.5)$ equal to what (to two decimal places)?
::key 8.15
$y=3e^{2x}$, $y(0.5)=3e\approx8.15$.

::sa VD
For what value of $c$ is $x''+cx'+16x=0$ critically damped?
::key 8
$c^2=4\cdot16=64$.
:::
