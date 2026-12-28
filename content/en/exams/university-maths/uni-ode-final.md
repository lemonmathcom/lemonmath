---
title: Differential Equations end-of-term practice paper
description: A 120-minute written paper with 12 questions on first-order equations, second-order linear equations, resonance, linear systems and the Laplace transform.
minutes: 120
type: exam
---

This paper simulates an end-of-term Differential Equations exam at engineering universities: all written answers, $12$ questions, $120$ minutes, no materials allowed. The questions follow the order of the course: first-order equations, second-order linear equations, then systems and the Laplace transform. Time yourself, do the whole paper on paper as in a real exam, and only then open the hints and solutions to mark it.

In this subject, the first step of every question is **recognition**. Before writing any manipulation, write one line: "This is a … equation." For any question you get wrong, follow the "Review" link at the end of the solution to go back to the right lesson.

## Part 1. First-order equations

:::exercise
Solve $\left(1+x^2\right)y'=xy$, $y(0)=2$.

::hint
**What you need:** separable equations.

**Steps:**
1. $\frac{dy}y=\frac{x\,dx}{1+x^2}$.
2. Integrate both sides and use the initial condition.

::solution
$\ln\lvert y\rvert=\frac12\ln\left(1+x^2\right)+C_1$, so $y=C\sqrt{1+x^2}$. From $y(0)=2$, $C=2$.

**Answer.** $y=2\sqrt{1+x^2}$. Review: [First-order separable and homogeneous equations](lesson:uni-ode-separable).
:::

:::exercise
Solve $xy'-y=x^2\cos x$, $y\left(\frac\pi2\right)=\frac\pi2$, for $x>0$.

::hint
**What you need:** first-order linear equations.

**Steps:**
1. Divide by $x$: $y'-\frac yx=x\cos x$, $\mu=\frac1x$.
2. $\left(\frac yx\right)'=\cos x$.

::solution
$\frac yx=\sin x+C$, so $y=x(\sin x+C)$. At $x=\frac\pi2$: $\frac\pi2(1+C)=\frac\pi2$, so $C=0$.

**Answer.** $y=x\sin x$. Review: [First-order linear, Bernoulli and exact equations](lesson:uni-ode-linear).
:::

:::exercise
Solve $\left(x^2+y^2\right)dx-2xy\,dy=0$.

::hint
**What you need:** homogeneous equations.

**Steps:**
1. $y'=\frac{x^2+y^2}{2xy}$; let $y=ux$.
2. $xu'=\frac{1-u^2}{2u}$; separate.

::solution
$\frac{2u\,du}{1-u^2}=\frac{dx}x$, so $-\ln\left\lvert1-u^2\right\rvert=\ln\lvert x\rvert+C_1$, that is, $\left(1-u^2\right)x=C$. With $u=\frac yx$: $\frac{x^2-y^2}x=C$.

**Answer.** $x^2-y^2=Cx$. Review: [First-order separable and homogeneous equations](lesson:uni-ode-separable).
:::

:::exercise
Solve $\left(2x+y\cos(xy)\right)dx+\left(x\cos(xy)-2y\right)dy=0$.

::hint
**What you need:** exact equations.

**Steps:**
1. Check $M_y=N_x=\cos(xy)-xy\sin(xy)$.
2. $F=x^2+\sin(xy)+\varphi(y)$.

::solution
$M_y=\cos(xy)-xy\sin(xy)=N_x$. Integrating $M$ with respect to $x$: $F=x^2+\sin(xy)+\varphi(y)$. Then $F_y=x\cos(xy)+\varphi'(y)=x\cos(xy)-2y$, so $\varphi=-y^2$.

**Answer.** $x^2+\sin(xy)-y^2=C$. Review: [First-order linear, Bernoulli and exact equations](lesson:uni-ode-linear).
:::

## Part 2. Second-order linear equations

:::exercise
Solve $y''+2y'-3y=0$, $y(0)=0$, $y'(0)=4$.

::hint
**What you need:** a characteristic equation with two real roots.

**Steps:**
1. $r^2+2r-3=0$: $r=1$, $r=-3$.
2. $C_1+C_2=0$, $C_1-3C_2=4$.

::solution
$y=C_1e^x+C_2e^{-3x}$; $C_2=-1$, $C_1=1$.

**Answer.** $y=e^x-e^{-3x}$. Review: [Second-order homogeneous linear equations](lesson:uni-ode-second-order).
:::

:::exercise
Solve $y''-4y=8x^2$.

::hint
**What you need:** a polynomial right side; $0$ is not a characteristic root.

**Steps:**
1. Homogeneous solution $C_1e^{2x}+C_2e^{-2x}$.
2. $y_p=Ax^2+Bx+C$.

::solution
$y_p''-4y_p=2A-4Ax^2-4Bx-4C=8x^2$, so $A=-2$, $B=0$ and $2A-4C=0$, giving $C=-1$.

**Answer.** $y=C_1e^{2x}+C_2e^{-2x}-2x^2-1$. Review: [Second-order non-homogeneous linear equations](lesson:uni-ode-nonhomogeneous).
:::

:::exercise
Solve $y''+y=4\sin x$.

::hint
**What you need:** resonance; $i$ is a characteristic root.

**Steps:**
1. $y_p=x(A\cos x+B\sin x)$.
2. $y_p''+y_p=-2A\sin x+2B\cos x$.

::solution
$-2A=4$ and $2B=0$, so $A=-2$, $B=0$.

**Answer.** $y=C_1\cos x+C_2\sin x-2x\cos x$. Review: [Second-order non-homogeneous linear equations](lesson:uni-ode-nonhomogeneous).
:::

:::exercise
Solve $y''-2y'+y=\dfrac{e^x}x$ for $x>0$.

::hint
**What you need:** variation of parameters, $y_1=e^x$, $y_2=xe^x$, $W=e^{2x}$.

**Steps:**
1. $C_1'=-\frac{y_2f}W$, $C_2'=\frac{y_1f}W$.
2. Integrate.

::solution
$C_1'=-\frac{xe^x\cdot e^x/x}{e^{2x}}=-1$, $C_2'=\frac{e^x\cdot e^x/x}{e^{2x}}=\frac1x$. So $C_1=-x$, $C_2=\ln x$, and $y_p=-xe^x+xe^x\ln x$. The term $-xe^x$ is already part of the homogeneous solution.

**Answer.** $y=\left(C_1+C_2x+x\ln x\right)e^x$. Review: [Second-order non-homogeneous linear equations](lesson:uni-ode-nonhomogeneous).
:::

:::exercise Applied
A body oscillates according to $x''+2x'+5x=0$, with $x(0)=2$, $x'(0)=0$. Find $x(t)$, state the type of motion and compute $x\left(\frac\pi2\right)$ to two decimal places.

::hint
**What you need:** complex roots $-1\pm2i$.

**Steps:**
1. $x=e^{-t}\left(C_1\cos2t+C_2\sin2t\right)$.
2. $C_1=2$; $x'(0)=-C_1+2C_2=0$.

::solution
$C_2=1$, so $x=e^{-t}(2\cos2t+\sin2t)$: a damped (underdamped) oscillation with period $\pi$. At $t=\frac\pi2$: $x=e^{-\pi/2}(2\cos\pi+\sin\pi)=-2e^{-\pi/2}\approx-0.42$.

**Answer.** $x=e^{-t}(2\cos2t+\sin2t)$, underdamped, $x\left(\frac\pi2\right)\approx-0.42$. Review: [Second-order homogeneous linear equations](lesson:uni-ode-second-order).
:::

## Part 3. Systems and the Laplace transform

:::exercise
Solve $x'=3x+4y$, $y'=4x-3y$, $x(0)=1$, $y(0)=3$.

::hint
**What you need:** the eigenvalue method.

**Steps:**
1. $\det(A-\lambda I)=\lambda^2-25$: $\lambda=\pm5$.
2. Eigenvectors $(2, 1)$ for $\lambda=5$ and $(1, -2)$ for $\lambda=-5$.

::solution
$x=2C_1e^{5t}+C_2e^{-5t}$, $y=C_1e^{5t}-2C_2e^{-5t}$. Initial conditions: $2C_1+C_2=1$, $C_1-2C_2=3$, so $C_1=1$, $C_2=-1$.

**Answer.** $x=2e^{5t}-e^{-5t}$, $y=e^{5t}+2e^{-5t}$. Review: [Linear systems of differential equations](lesson:uni-ode-systems).
:::

:::exercise
Use the Laplace transform to solve $y''+4y'+3y=e^{-2t}$, $y(0)=0$, $y'(0)=0$.

::hint
**What you need:** $\mathcal L\{y''\}=s^2Y$ when the initial conditions are $0$.

**Steps:**
1. $\left(s^2+4s+3\right)Y=\frac1{s+2}$.
2. Split $\frac1{(s+1)(s+2)(s+3)}$.

::solution
$Y=\frac{1/2}{s+1}-\frac1{s+2}+\frac{1/2}{s+3}$.

**Answer.** $y=\frac12e^{-t}-e^{-2t}+\frac12e^{-3t}$. Review: [The Laplace transform and solving differential equations](lesson:uni-ode-laplace).
:::

:::exercise
Use the Laplace transform to solve $y'+2y=u_1(t)$, $y(0)=1$, where $u_1$ is the step function equal to $0$ for $t<1$ and $1$ for $t\geq1$.

::hint
**What you need:** $\mathcal L\{u_1\}=\frac{e^{-s}}s$ and the shift in $t$.

**Steps:**
1. $(s+2)Y=1+\frac{e^{-s}}s$.
2. $\frac1{s(s+2)}=\frac12\left(\frac1s-\frac1{s+2}\right)$.

::solution
$Y=\frac1{s+2}+\frac12e^{-s}\left(\frac1s-\frac1{s+2}\right)$. Transforming back:
$$y=e^{-2t}+\frac12u_1(t)\left(1-e^{-2(t-1)}\right).$$
For $t<1$, $y=e^{-2t}$ decays; from $t=1$ the source is switched on and $y$ approaches $\frac12$.

**Answer.** $y=e^{-2t}+\frac12u_1(t)\left(1-e^{-2(t-1)}\right)$. Review: [The Laplace transform and solving differential equations](lesson:uni-ode-laplace).
:::

## After marking

When marking a Differential Equations paper, look at the three places where mistakes happen most: recognising the wrong type of equation, forgetting the factor $x^s$ when the right side matches a characteristic root, and applying the initial conditions to an incomplete solution (without the particular solution). For mistakes with formulas, re-read the [Differential Equations formula sheet](lesson:uni-ode-formula-sheet). After a few days, redo the questions you got wrong without looking at the solutions.
