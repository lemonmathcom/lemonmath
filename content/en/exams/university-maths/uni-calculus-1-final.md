---
title: Calculus 1 final exam practice paper
description: A 120-minute written paper of 11 questions on limits, derivatives, Taylor expansions, integrals and functions of several variables, with full solutions.
minutes: 120
type: exam
---

This paper imitates a Calculus 1 final exam at a technical university: fully written, $11$ questions, $120$ minutes, closed book. The questions follow the order of the course, from limits to extrema of functions of several variables. Time yourself, do the whole paper on paper as if it were real, and only then open the hints and solutions to mark your work.

When you mark, do not look only at the final answers. At university every step of the argument earns marks, and a solution with the right number but without the conditions of a theorem often loses quite a lot. For any question you got wrong, use the "Review" link at the end of its solution to go back to the right lesson.

## Part 1. Limits, derivatives and expansions

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{e^{x^2}-\cos x}{x^2}$.

::hint
**What you need:** the equivalents $e^u-1\sim u$ and $1-\cos x\sim\dfrac{x^2}2$.

**Steps:**
1. Write the numerator as $(e^{x^2}-1)+(1-\cos x)$.
2. Split into a sum of two limits, using one equivalent in each.

::solution
We have
$$\frac{e^{x^2}-\cos x}{x^2}=\frac{e^{x^2}-1}{x^2}+\frac{1-\cos x}{x^2}.$$
As $x\to0$, $e^{x^2}-1\sim x^2$ and $1-\cos x\sim\dfrac{x^2}2$, so the two fractions tend to $1$ and $\dfrac12$.

Note: we split into a sum of two limits that **both exist** and only then replace by equivalents inside each quotient, rather than replacing directly inside the difference in the numerator.

**Answer.** $\dfrac32$. Review: [Limits of functions, infinitesimals and continuity](lesson:uni-function-limits-continuity).
:::

:::exercise
Find $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$.

::hint
**What you need:** the form $1^\infty$: $\lim u^v=e^{\lim v(u-1)}$.

**Steps:**
1. Recognise the form $1^\infty$.
2. Compute $\displaystyle\lim_{x\to0}\frac{\cos x-1}{x^2}$.

::solution
As $x\to0$, $\cos x\to1$ and $\dfrac1{x^2}\to+\infty$, so this is the form $1^\infty$. We have
$$\lim_{x\to0}\frac{\cos x-1}{x^2}=\lim_{x\to0}\frac{-x^2/2}{x^2}=-\frac12.$$
Hence $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}=e^{-1/2}=\frac1{\sqrt e}$.

**Answer.** $\dfrac1{\sqrt e}$. Review: [The mean value theorems and L'Hôpital's rule](lesson:uni-mean-value-lhopital).
:::

:::exercise
For the parametric curve $x=t-\sin t$, $y=1-\cos t$ (a cycloid), find $\dfrac{dy}{dx}$ and the equation of the tangent at the point where $t=\dfrac\pi2$.

::hint
**What you need:** $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$; tangent $y-y_0=k(x-x_0)$.

**Steps:**
1. Compute $x'(t)$ and $y'(t)$.
2. Substitute $t=\frac\pi2$ to get the point and the gradient.

::solution
We have $x'(t)=1-\cos t$ and $y'(t)=\sin t$, so
$$\frac{dy}{dx}=\frac{\sin t}{1-\cos t}\qquad(t\neq2k\pi).$$
At $t=\frac\pi2$: $x_0=\frac\pi2-1$, $y_0=1$, and the gradient is $k=\dfrac{1}{1-0}=1$.

Tangent: $y-1=x-\frac\pi2+1$, that is $y=x+2-\dfrac\pi2$.

**Answer.** $\dfrac{dy}{dx}=\dfrac{\sin t}{1-\cos t}$; tangent $y=x+2-\dfrac\pi2$. Review: [Derivatives and differentials](lesson:uni-derivatives-differentials).
:::

:::exercise
Find the Maclaurin expansion of $f(x)=e^x\cos x$ up to the $x^3$ term, then use it to find $\displaystyle\lim_{x\to0}\frac{e^x\cos x-1-x}{x^3}$.

::hint
**What you need:** $e^x=1+x+\frac{x^2}2+\frac{x^3}6+o(x^3)$ and $\cos x=1-\frac{x^2}2+o(x^3)$.

**Steps:**
1. Multiply the two expansions, keeping only terms of degree at most $3$.
2. Substitute into the numerator of the limit.

::solution
Multiplying the expansions and dropping terms of degree above $3$,
$$e^x\cos x=\left(1+x+\frac{x^2}2+\frac{x^3}6\right)\left(1-\frac{x^2}2\right)+o(x^3)=1+x+\left(\frac12-\frac12\right)x^2+\left(\frac16-\frac12\right)x^3+o(x^3).$$
So $e^x\cos x=1+x-\dfrac{x^3}3+o(x^3)$.

Therefore
$$\lim_{x\to0}\frac{e^x\cos x-1-x}{x^3}=\lim_{x\to0}\frac{-\frac{x^3}3+o(x^3)}{x^3}=-\frac13.$$

**Answer.** $e^x\cos x=1+x-\dfrac{x^3}3+o(x^3)$; the limit is $-\dfrac13$. Review: [Taylor's formula and Maclaurin expansions](lesson:uni-taylor).
:::

:::exercise
Find the asymptotes of the graph of $y=xe^{1/x}$.

::hint
**What you need:** an oblique asymptote $y=ax+b$ has $a=\lim\frac yx$ and $b=\lim(y-ax)$; the expansion $e^u=1+u+o(u)$ can help.

**Steps:**
1. Look at the one-sided limits at $x=0$.
2. Find $a$ and $b$ as $x\to\pm\infty$.

::solution
The domain is $x\neq0$. As $x\to0^+$, $\frac1x\to+\infty$ so $e^{1/x}\to+\infty$; with $u=\frac1x$ we have $xe^{1/x}=\dfrac{e^u}u\to+\infty$. So $x=0$ is a vertical asymptote (from the right). As $x\to0^-$, $e^{1/x}\to0$ so $y\to0$, and there is no asymptote from the left.

As $x\to\pm\infty$: $a=\lim\dfrac yx=\lim e^{1/x}=1$. With $u=\frac1x\to0$, $e^u=1+u+o(u)$, so
$$y-x=x\left(e^{1/x}-1\right)=\frac{e^u-1}u\to1.$$
So $b=1$, and the line $y=x+1$ is an oblique asymptote on both sides.

**Answer.** Vertical asymptote $x=0$ (as $x\to0^+$); oblique asymptote $y=x+1$. Review: [Curve sketching and asymptotes](lesson:uni-curve-sketching).
:::

:::exercise
Prove that for all real numbers $a$ and $b$, $|\arctan a-\arctan b|\leq|a-b|$.

::hint
**What you need:** Lagrange's mean value theorem $f(a)-f(b)=f'(c)(a-b)$.

**Steps:**
1. Deal with the case $a=b$ separately.
2. Apply the theorem to $f(x)=\arctan x$ on the interval between $a$ and $b$, then bound $f'(c)$.

::solution
If $a=b$ the inequality is obvious. Suppose $a\neq b$. The function $f(x)=\arctan x$ is continuous and differentiable on $\mathbb{R}$, so by Lagrange's theorem there is $c$ between $a$ and $b$ with
$$\arctan a-\arctan b=\frac1{1+c^2}(a-b).$$
Since $0<\dfrac1{1+c^2}\leq1$, taking absolute values gives $|\arctan a-\arctan b|\leq|a-b|$.

Your answer should state clearly that the function meets the conditions of the theorem (continuous on the closed interval, differentiable on the open one); leaving this out usually costs marks.

**Answer.** Proved. Review: [The mean value theorems and L'Hôpital's rule](lesson:uni-mean-value-lhopital).
:::

## Part 2. Integrals

:::exercise
Find the indefinite integral $\displaystyle\int\frac{x+3}{(x-1)(x^2+1)}\,dx$.

::hint
**What you need:** the partial fractions $\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$.

**Steps:**
1. Find $A$ by putting $x=1$, then compare coefficients to find $B$ and $C$.
2. Integrate each fraction; split $\frac{Bx+C}{x^2+1}$ into a part giving $\ln$ and a part giving $\arctan$.

::solution
Write $\dfrac{x+3}{(x-1)(x^2+1)}=\dfrac A{x-1}+\dfrac{Bx+C}{x^2+1}$, that is $x+3=A(x^2+1)+(Bx+C)(x-1)$.

Putting $x=1$: $4=2A$, so $A=2$. Comparing coefficients of $x^2$: $0=A+B$, so $B=-2$. Comparing constant terms: $3=A-C$, so $C=-1$. Check the coefficient of $x$: $C-B=1$, which is correct.

Hence
$$\int\frac{x+3}{(x-1)(x^2+1)}\,dx=\int\frac{2}{x-1}\,dx-\int\frac{2x}{x^2+1}\,dx-\int\frac{dx}{x^2+1}.$$

**Answer.** $2\ln|x-1|-\ln(x^2+1)-\arctan x+C$. Review: [Techniques of indefinite integration](lesson:uni-integration-techniques).
:::

:::exercise
Let $D$ be the region bounded by the parabola $y=x^2$ and the line $y=2x$.
a) Find the area of $D$.
b) Find the volume of the solid formed by rotating $D$ about the $x$-axis.

::hint
**What you need:** $S=\int_a^b|f-g|\,dx$; rotating the region between two graphs about $Ox$: $V=\pi\int_a^b\left(f^2-g^2\right)dx$ with $f\geq g\geq0$.

**Steps:**
1. Find where the curves meet.
2. Decide which graph is on top, then set up the integrals.

::solution
The curves meet where $x^2=2x$, that is $x=0$ or $x=2$. On $[0,2]$ we have $2x\geq x^2\geq0$.

a) $S=\displaystyle\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}3\right]_0^2=4-\frac83=\frac43$.

b) $V=\pi\displaystyle\int_0^2\left[(2x)^2-\left(x^2\right)^2\right]dx=\pi\left[\frac{4x^3}3-\frac{x^5}5\right]_0^2=\pi\left(\frac{32}3-\frac{32}5\right)=\frac{64\pi}{15}$.

A common slip is to compute $\pi\int_0^2(2x-x^2)^2dx$: the square of a difference is not the difference of the squares, and the solid here has a hollow inside.

**Answer.** a) $\dfrac43$; b) $\dfrac{64\pi}{15}$. Review: [The definite integral and its applications](lesson:uni-definite-integral-applications).
:::

:::exercise
a) Evaluate $\displaystyle\int_1^{+\infty}\frac{dx}{x(x+1)}$.
b) Decide whether $\displaystyle\int_1^{+\infty}\frac{x+\sin x}{x^3+1}\,dx$ converges.

::hint
**What you need:** the definition of an improper integral as a limit; comparison with $\int_1^{+\infty}\frac{dx}{x^p}$.

**Steps:**
1. Part a: split $\frac1{x(x+1)}=\frac1x-\frac1{x+1}$, integrate over $[1,b]$, then let $b\to+\infty$.
2. Part b: bound the integrand above by $\frac{C}{x^2}$.

::solution
a) For $b>1$,
$$\int_1^b\left(\frac1x-\frac1{x+1}\right)dx=\left[\ln\frac x{x+1}\right]_1^b=\ln\frac b{b+1}+\ln2\xrightarrow[b\to+\infty]{}\ln2.$$

b) For $x\geq1$ we have $x+\sin x>0$ and $x+\sin x\leq x+1\leq2x$, so
$$0<\frac{x+\sin x}{x^3+1}\leq\frac{2x}{x^3}=\frac2{x^2}.$$
Since $\int_1^{+\infty}\frac{2}{x^2}\,dx$ converges ($p=2>1$), the given integral converges by the comparison test.

**Answer.** a) $\ln2$; b) converges. Review: [Improper integrals](lesson:uni-improper-integrals).
:::

## Part 3. Functions of several variables

:::exercise
Find the extrema of $f(x,y)=x^3-3x+y^2-2y$.

::hint
**What you need:** stationary points satisfy $f_x=f_y=0$; look at $\Delta=AC-B^2$ with $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$.

**Steps:**
1. Solve the system to find the stationary points.
2. Compute $A$, $B$, $C$ and $\Delta$ at each point.

::solution
We have $f_x=3x^2-3$ and $f_y=2y-2$. The system $f_x=f_y=0$ gives $x=\pm1$, $y=1$, that is two stationary points $M_1(1, 1)$ and $M_2(-1, 1)$.

Second derivatives: $A=6x$, $B=0$, $C=2$.

At $M_1$: $A=6$, $\Delta=12>0$ and $A>0$, so $f$ has a minimum, $f(1, 1)=1-3+1-2=-3$.

At $M_2$: $A=-6$, $\Delta=-12<0$, so $M_2$ is not an extremum (it is a saddle point).

**Answer.** Minimum $f=-3$ at $(1, 1)$; no maximum. Review: [Extrema of functions of several variables](lesson:uni-multivariable-extrema).
:::

:::exercise Applied
A workshop's output is $Q=\sqrt{xy}$ (hundreds of products), where $x$ is the number of machine hours and $y$ the number of worker hours. Each machine hour costs $2$ million dong, each worker hour costs $8$ million dong, and the budget is $160$ million dong. Using Lagrange multipliers, find $x$ and $y$ that maximise output.

::hint
**What you need:** for an extremum subject to $g(x,y)=0$, solve $\nabla Q=\lambda\nabla g$ together with $g=0$.

**Steps:**
1. Write the constraint $2x+8y=160$.
2. Set up the Lagrange system and divide the first two equations to eliminate $\lambda$.

::solution
The constraint is $g(x,y)=2x+8y-160=0$ with $x,y>0$. The Lagrange system is
$$\frac12\sqrt{\frac yx}=2\lambda,\qquad\frac12\sqrt{\frac xy}=8\lambda.$$
Dividing the first equation by the second gives $\dfrac yx=\dfrac14$, that is $x=4y$. Substituting into the constraint: $8y+8y=160$, so $y=10$, $x=40$, and $Q=\sqrt{400}=20$.

This is the maximum, because on the constraint segment $Q$ is $0$ at both ends ($x=0$ or $y=0$) and there is only one stationary point. Notice that at the optimum the workshop spends $2\cdot40=80$ million on machines and $8\cdot10=80$ million on workers: the budget is split equally, a well-known property of production functions of this form.

**Answer.** $40$ machine hours and $10$ worker hours; maximum output $2000$ products. Review: [Extrema of functions of several variables](lesson:uni-multivariable-extrema).
:::

## After marking

Sort the questions you got wrong into three groups: did not remember the formula, remembered it but used it under the wrong conditions, and made an arithmetic slip. The first group needs another read of the [Calculus 1 formula sheet](lesson:uni-calculus-1-formula-sheet); the second needs the theorem section of the matching lesson; the third needs more practice and checking each step. After a few days, redo the questions you got wrong without looking at the solutions.
