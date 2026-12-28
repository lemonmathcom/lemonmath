---
title: Linear systems of differential equations
description: Systems of two first-order equations, elimination, the eigenvalue method, complex and repeated eigenvalues, stability and two connected tanks.
minutes: 60
---

:::goals
- Write a linear system of differential equations in matrix form $\mathbf x'=A\mathbf x$, and turn a second-order equation into a first-order system.
- Solve a system of two equations by elimination.
- Solve a constant-coefficient system with eigenvalues and eigenvectors, including complex eigenvalues.
- Read the long-term behaviour of solutions from the signs of the eigenvalues.
:::

In practice, quantities rarely change on their own. The salt in two connected tanks, the rabbits and foxes in a meadow, the currents in two branches of a circuit: each quantity changes according to itself and to the other. We then have a **system of differential equations**, in which the unknown functions are tied to each other.

This lesson is where Linear Algebra and Differential Equations meet. Eigenvalues and eigenvectors, ideas that can look very abstract, turn out to be the key that splits a tangled system into simple equations, each one just an exponential.

:::note This lesson in the syllabus
Matches the linear systems of differential equations part of Calculus 3 at Hanoi University of Science and Technology; at MIT it belongs to 18.03, the linear systems part.
:::

## Linear systems and matrix form

:::definition First-order linear system with constant coefficients
The system of two equations
$$\begin{cases}x'=a_{11}x+a_{12}y+f_1(t)\\y'=a_{21}x+a_{22}y+f_2(t)\end{cases}$$
is written compactly as $\mathbf x'=A\mathbf x+\mathbf f(t)$, with $\mathbf x=\begin{pmatrix}x\\y\end{pmatrix}$ and $A=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}$. When $\mathbf f\equiv\mathbf0$, the system is **homogeneous**.
:::

Every second-order equation can be turned into a first-order system. For $y''+ay'+by=0$, let $x_1=y$, $x_2=y'$:
$$\begin{cases}x_1'=x_2\\x_2'=-bx_1-ax_2\end{cases}\qquad A=\begin{pmatrix}0&1\\-b&-a\end{pmatrix}.$$
The characteristic equation of this matrix, $\lambda^2+a\lambda+b=0$, is exactly the characteristic equation of the second-order equation. The two theories are one.

## Elimination

The idea is like substitution for a system of algebraic equations: express one unknown from one equation and substitute into the other to get a single second-order equation in one unknown.

:::example Eliminating one unknown
Solve the system $x'=4x-y$, $y'=x+2y$.

**Solution.** From the first equation: $y=4x-x'$, so $y'=4x'-x''$. Substitute into the second:
$$4x'-x''=x+2(4x-x')\iff x''-6x'+9x=0.$$
The characteristic equation has a repeated root $3$, so $x=(C_1+C_2t)e^{3t}$. Then
$$y=4x-x'=(C_1-C_2+C_2t)e^{3t}.$$
You do not need to integrate again to find $y$: just substitute $x$ into the formula from the first step, so no extra constants appear.
:::

## The eigenvalue method

Try a solution $\mathbf x=\mathbf ve^{\lambda t}$ of the homogeneous system $\mathbf x'=A\mathbf x$: substituting gives $\lambda\mathbf ve^{\lambda t}=A\mathbf ve^{\lambda t}$, that is, $A\mathbf v=\lambda\mathbf v$. So $\mathbf ve^{\lambda t}$ is a solution exactly when $\lambda$ is an **eigenvalue** and $\mathbf v$ an **eigenvector** of $A$.

:::theorem Solution when $A$ has two distinct real eigenvalues
If $A$ has two distinct real eigenvalues $\lambda_1,\lambda_2$ with eigenvectors $\mathbf v_1,\mathbf v_2$, then the general solution of $\mathbf x'=A\mathbf x$ is
$$\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}.$$
:::

:::example Two real eigenvalues
Solve $x'=x+2y$, $y'=2x+y$, $x(0)=2$, $y(0)=0$.

**Solution.** $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, characteristic equation $(1-\lambda)^2-4=0$, so $\lambda_1=3$, $\lambda_2=-1$. Eigenvectors: for $\lambda=3$, $\mathbf v_1=\begin{pmatrix}1\\1\end{pmatrix}$; for $\lambda=-1$, $\mathbf v_2=\begin{pmatrix}1\\-1\end{pmatrix}$. General solution:
$$x=C_1e^{3t}+C_2e^{-t},\qquad y=C_1e^{3t}-C_2e^{-t}.$$
Initial conditions: $C_1+C_2=2$, $C_1-C_2=0$, so $C_1=C_2=1$. Hence $x=e^{3t}+e^{-t}$, $y=e^{3t}-e^{-t}$.
:::

When the eigenvalues are complex, $\lambda=\alpha\pm i\beta$, take the real and imaginary parts of the complex solution $\mathbf ve^{(\alpha+i\beta)t}$ as two independent real solutions, exactly as for second-order equations.

:::example Complex eigenvalues
Solve the system $x'=-x-2y$, $y'=2x-y$.

**Solution.** $\det(A-\lambda I)=(\lambda+1)^2+4=0$, so $\lambda=-1\pm2i$. For $\lambda=-1+2i$: $(A-\lambda I)\mathbf v=\mathbf0$ gives $-2i\,v_1-2v_2=0$; take $\mathbf v=\begin{pmatrix}1\\-i\end{pmatrix}$. Then
$$\mathbf ve^{(-1+2i)t}=e^{-t}\begin{pmatrix}\cos2t+i\sin2t\\\sin2t-i\cos2t\end{pmatrix}.$$
The real and imaginary parts give the general solution
$$x=e^{-t}\left(C_1\cos2t+C_2\sin2t\right),\qquad y=e^{-t}\left(C_1\sin2t-C_2\cos2t\right).$$
The point $(x, y)$ both turns around the origin and moves towards it: the trajectories are spirals.
:::

## Behaviour of solutions from the eigenvalues

As $t\to+\infty$, the sign of the eigenvalues (or of their real parts) tells you where solutions go, without solving completely:

| Eigenvalues of $A$ | Trajectories near the origin | Stability |
|---|---|---|
| both negative | every solution tends to the origin (sink node) | stable |
| both positive | every solution moves away (source node) | unstable |
| opposite signs | in along one direction, out along the other (saddle) | unstable |
| complex, $\alpha<0$ | spiral into the origin | stable |
| complex, $\alpha>0$ | spiral outwards | unstable |
| purely imaginary, $\alpha=0$ | closed curves around the origin (centre) | stable, but not tending to the origin |

## Two connected tanks

:::example Salt in two tanks
Two tanks each hold $50$ litres of water. At first tank A contains $10$ kg of salt and tank B is pure water. One pump moves $10$ litres/minute from A to B, another moves $10$ litres/minute from B back to A; each tank is kept well stirred. Find the amounts of salt $x(t)$, $y(t)$ in the two tanks.

**Solution.** Salt leaves A at the rate $10\cdot\frac x{50}=0.2x$ and arrives from B at the rate $0.2y$:
$$x'=-0.2x+0.2y,\qquad y'=0.2x-0.2y.$$
The matrix has eigenvalues $0$ (eigenvector $(1, 1)$) and $-0.4$ (eigenvector $(1, -1)$). So $x=C_1+C_2e^{-0.4t}$, $y=C_1-C_2e^{-0.4t}$; from $x(0)=10$, $y(0)=0$ we get $C_1=C_2=5$:
$$x=5+5e^{-0.4t},\qquad y=5-5e^{-0.4t}.$$
The total $x+y=10$ stays constant, as it should since salt is conserved; in the long run each tank holds $5$ kg.
:::

:::graph Salt in the two tanks: $x=5+5e^{-0.4t}$ falls from $10$, $y=5-5e^{-0.4t}$ rises from $0$, both approaching $5$
alt: Two curves symmetric about the dashed horizontal line at level 5: one falls from 10, the other rises from 0, both levelling off at 5
x: -0.5..13
y: -0.5..11
plot: 5+5*exp(-0.4*x) ; 0..12
plot: 5-5*exp(-0.4*x) ; 0..12
hline: 5 ; dashed
point: (0, 10) "x(0) = 10"
point: (0, 0) "y(0) = 0"
:::

## Common exam question types

An exam question on systems usually gives a two-unknown, constant-coefficient system and lets you choose the method. Elimination is safer for non-homogeneous systems; the eigenvalue method is neater for homogeneous ones.

| Type | How to recognise it | Method |
|---|---|---|
| Homogeneous, distinct real eigenvalues | $\det(A-\lambda I)=0$ has two real roots | $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$ |
| Complex eigenvalues | $\lambda=\alpha\pm i\beta$ | real and imaginary parts of $\mathbf ve^{\lambda t}$, or eliminate |
| Repeated eigenvalue | $\lambda_1=\lambda_2$ | eliminate to get an equation with a repeated root |
| Non-homogeneous system | extra terms $f_1(t)$, $f_2(t)$ | eliminate and solve a non-homogeneous second-order equation |
| Initial value problem | given $x(0)$, $y(0)$ | substitute into the general solution and solve for $C_1,C_2$ |

:::example A homogeneous system by eigenvalues (exam)
Solve $x'=2x+y$, $y'=3x+4y$.

**Solution.** $\det(A-\lambda I)=\lambda^2-6\lambda+5=0$, so $\lambda_1=1$, $\lambda_2=5$. For $\lambda=1$: $x+y=0$, $\mathbf v_1=(1, -1)$. For $\lambda=5$: $-3x+y=0$, $\mathbf v_2=(1, 3)$. Hence
$$x=C_1e^t+C_2e^{5t},\qquad y=-C_1e^t+3C_2e^{5t}.$$
:::

:::example A non-homogeneous system by elimination (exam)
Solve $x'=y+t$, $y'=x$.

**Solution.** Differentiate the first equation: $x''=y'+1=x+1$, so $x''-x=1$. Hence $x=C_1e^t+C_2e^{-t}-1$. From the first equation, $y=x'-t$:
$$y=C_1e^t-C_2e^{-t}-t.$$
Check: $y'=C_1e^t+C_2e^{-t}-1=x$.
:::

## Key terms

:::terms
- system of differential equations | hệ phương trình vi phân
- homogeneous linear system | hệ tuyến tính thuần nhất
- elimination method | phương pháp khử
- eigenvalue | trị riêng
- eigenvector | véc-tơ riêng
- phase plane | mặt phẳng pha
- saddle point | điểm yên ngựa
- node, centre, spiral point | nút, tâm, tiêu điểm xoắn ốc
- stable equilibrium | điểm cân bằng ổn định
:::

## Summary

- System $\mathbf x'=A\mathbf x$; a second-order equation becomes a system with $x_1=y$, $x_2=y'$.
- Elimination: express one unknown from one equation and substitute into the other.
- Distinct real eigenvalues: $\mathbf x=C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$.
- Complex eigenvalues: take real and imaginary parts of $\mathbf ve^{\lambda t}$.
- If every eigenvalue has negative real part, every solution tends to $\mathbf0$.

## Practice

After solving, substitute the solution back into **both** equations of the system. The most common error is a solution that satisfies one equation but not the other because of a wrong eigenvector.

:::exercise
Solve the system $x'=2x$, $y'=-y$.

::hint
**What you need:** an uncoupled system; each equation has only one unknown.

**Steps:**
1. Solve $x'=2x$.
2. Solve $y'=-y$.

::solution
$x=C_1e^{2t}$, $y=C_2e^{-t}$. The matrix $A$ is diagonal, so the eigenvectors are the coordinate axes.

**Answer.** $x=C_1e^{2t}$, $y=C_2e^{-t}$.
:::

:::exercise
Solve the system $x'=y$, $y'=4x$.

::hint
**What you need:** elimination.

**Steps:**
1. $x''=y'=4x$.
2. $x=C_1e^{2t}+C_2e^{-2t}$, $y=x'$.

::solution
$y=x'=2C_1e^{2t}-2C_2e^{-2t}$.

**Answer.** $x=C_1e^{2t}+C_2e^{-2t}$, $y=2C_1e^{2t}-2C_2e^{-2t}$.
:::

:::exercise
Solve $x'=3x-2y$, $y'=2x-2y$ by the eigenvalue method.

::hint
**What you need:** $\det(A-\lambda I)=\lambda^2-\lambda-2$.

**Steps:**
1. $\lambda_1=2$, $\lambda_2=-1$.
2. Find eigenvectors from $(A-\lambda I)\mathbf v=\mathbf0$.

::solution
$\lambda=2$: $x-2y=0$, $\mathbf v_1=(2, 1)$. $\lambda=-1$: $4x-2y=0$, $\mathbf v_2=(1, 2)$.

**Answer.** $x=2C_1e^{2t}+C_2e^{-t}$, $y=C_1e^{2t}+2C_2e^{-t}$.
:::

:::exercise
Solve $x'=x+y$, $y'=4x+y$, $x(0)=1$, $y(0)=0$.

::hint
**What you need:** $(1-\lambda)^2=4$.

**Steps:**
1. $\lambda=3$, $\mathbf v=(1, 2)$; $\lambda=-1$, $\mathbf v=(1, -2)$.
2. $C_1+C_2=1$, $2C_1-2C_2=0$.

::solution
$C_1=C_2=\frac12$. So $x=\frac{e^{3t}+e^{-t}}2$, $y=e^{3t}-e^{-t}$.

**Answer.** $x=\frac{e^{3t}+e^{-t}}2$, $y=e^{3t}-e^{-t}$.
:::

:::exercise
Solve the system $x'=x-y$, $y'=x+y$.

::hint
**What you need:** complex eigenvalues $1\pm i$.

**Steps:**
1. Check that $x=e^t\cos t$, $y=e^t\sin t$ is a solution.
2. A second solution: $x=-e^t\sin t$, $y=e^t\cos t$.

::solution
For $x=e^t\cos t$, $y=e^t\sin t$: $x'=e^t(\cos t-\sin t)=x-y$ and $y'=e^t(\sin t+\cos t)=x+y$. Similarly for the second solution.

**Answer.** $x=e^t\left(C_1\cos t-C_2\sin t\right)$, $y=e^t\left(C_1\sin t+C_2\cos t\right)$.
:::

:::exercise
Solve the system $x'=y$, $y'=-2x-3y$.

::hint
**What you need:** eliminate: $x''+3x'+2x=0$.

**Steps:**
1. $r=-1$, $r=-2$.
2. $y=x'$.

::solution
$x=C_1e^{-t}+C_2e^{-2t}$, $y=-C_1e^{-t}-2C_2e^{-2t}$. Both eigenvalues are negative, so every solution tends to $(0, 0)$.

**Answer.** $x=C_1e^{-t}+C_2e^{-2t}$, $y=-C_1e^{-t}-2C_2e^{-2t}$.
:::

:::exercise
Solve $x'=y$, $y'=-x+1$, $x(0)=0$, $y(0)=0$.

::hint
**What you need:** eliminate: $x''+x=1$.

**Steps:**
1. $x=C_1\cos t+C_2\sin t+1$.
2. $y=x'$, then apply the initial conditions.

::solution
$x(0)=C_1+1=0$, $y(0)=C_2=0$. So $x=1-\cos t$, $y=\sin t$. The point $(x, y)$ moves on the circle with centre $(1, 0)$ and radius $1$.

**Answer.** $x=1-\cos t$, $y=\sin t$.
:::

:::exercise
Write $y''+3y'+2y=0$ as a first-order system and show that the eigenvalues of the system matrix are the roots of the characteristic equation.

::hint
**What you need:** let $x_1=y$, $x_2=y'$.

**Steps:**
1. $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$.
2. Compute $\det(A-\lambda I)$.

::solution
$\det(A-\lambda I)=\lambda(\lambda+3)+2=\lambda^2+3\lambda+2$, exactly the characteristic polynomial $r^2+3r+2$ of the equation. The eigenvalues are $-1$ and $-2$.

**Answer.** $A=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$, eigenvalues $-1$, $-2$.
:::

:::exercise Applied
In the two-tank model above ($x=5+5e^{-0.4t}$, $y=5-5e^{-0.4t}$), when does tank B contain $4$ kg of salt?

::hint
**What you need:** solving an exponential equation.

**Steps:**
1. $5-5e^{-0.4t}=4$.
2. $e^{-0.4t}=\frac15$.

::solution
$t=\frac{\ln5}{0.4}\approx4.02$ minutes.

**Answer.** About $4.02$ minutes.
:::

:::exercise Challenge
Solve the system $x'=3x+y$, $y'=-x+y$. Why can the general solution not be written as $C_1\mathbf v_1e^{\lambda_1t}+C_2\mathbf v_2e^{\lambda_2t}$ here?

::hint
**What you need:** a repeated eigenvalue with only one independent eigenvector.

**Steps:**
1. $\det(A-\lambda I)=(\lambda-2)^2$.
2. Eliminate: $y=x'-3x$, giving $x''-4x'+4x=0$.

::solution
The eigenvalue $\lambda=2$ is repeated; $(A-2I)\mathbf v=\mathbf0$ gives $x+y=0$, only one independent eigenvector $(1, -1)$. Without two eigenvectors, a term with $te^{2t}$ must appear.

Elimination: $x=(C_1+C_2t)e^{2t}$, $y=x'-3x=(-C_1+C_2-C_2t)e^{2t}$.

**Answer.** $x=(C_1+C_2t)e^{2t}$, $y=(C_2-C_1-C_2t)e^{2t}$.
:::

## Mini quiz

:::quiz
::mc NB
The function $\mathbf x=\mathbf ve^{\lambda t}$ ($\mathbf v\neq\mathbf0$) solves $\mathbf x'=A\mathbf x$ exactly when
A. $\det A=\lambda$.
B. $\lambda$ is an eigenvalue of $A$ and $\mathbf v$ a corresponding eigenvector.
C. $A\mathbf v=\mathbf0$.
D. $\lambda=0$.
::key B
Substituting gives $\lambda\mathbf v=A\mathbf v$.

::mc TH
The eigenvalues of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ are
A. $1$ and $2$.
B. $2$ and $-2$.
C. $3$ and $-1$.
D. $3$ and $1$.
::key C
$(1-\lambda)^2=4$.

::mc TH
If the system matrix has eigenvalues $-1\pm2i$, the trajectories
A. are closed curves around the origin.
B. go off to infinity.
C. are straight lines through the origin.
D. spiral into the origin.
::key D
Negative real part, non-zero imaginary part.

::mc VD
For the system $x'=y$, $y'=-9x$, the solution $x$ is
A. $C_1\cos3t+C_2\sin3t$.
B. $C_1e^{3t}+C_2e^{-3t}$.
C. $C_1\cos9t+C_2\sin9t$.
D. $(C_1+C_2t)e^{3t}$.
::key A
$x''=-9x$.

::tf NB TH TH VD
Consider the system $x'=2x$, $y'=-3y$. Decide whether each statement is true or false:
a) The system matrix has eigenvalues $2$ and $-3$.
b) $x=C_1e^{2t}$.
c) $y\to0$ as $t\to+\infty$.
d) Every solution tends to $(0, 0)$ as $t\to+\infty$.
::key T T T F
a), b), c) True. d) False: with $C_1\neq0$, $x\to\infty$; the origin is a saddle.

::sa TH
Find the sum of the eigenvalues of $\begin{pmatrix}3&-2\\2&-2\end{pmatrix}$.
::key 1
The sum of the eigenvalues is the trace: $3+(-2)=1$ (eigenvalues $2$ and $-1$).

::sa VD
Two tanks contain $x=5+5e^{-0.4t}$ and $y=5-5e^{-0.4t}$ kg of salt ($t$ in minutes). After how many minutes does tank B hold $4$ kg? Give your answer to two decimal places.
::key 4.02
$e^{-0.4t}=0.2$, $t=\frac{\ln5}{0.4}\approx4.02$.
:::
