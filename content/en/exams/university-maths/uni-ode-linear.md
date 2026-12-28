---
title: First-order linear, Bernoulli and exact equations
description: Integrating factors for first-order linear equations, Bernoulli equations, exact equations, mixing problems and circuits.
minutes: 55
---

:::goals
- Solve first-order linear equations with an integrating factor, and understand why the method always works.
- Reduce a Bernoulli equation to a linear equation.
- Recognise an exact equation and find its general integral.
- Find an integrating factor that depends only on $x$ or only on $y$.
:::

In the last lesson every equation could be separated. But a simple equation such as $y'+y=x$ cannot: there is no way to move $y$ to one side and $x$ to the other. The pattern "derivative plus a multiple of the function equals a function of $x$" appears everywhere, from electric circuits and mixing tanks to prices adjusting to a market, so it deserves a method of its own.

That method rests on a small but beautiful idea: multiply both sides by a cleverly chosen function, and the left-hand side becomes the derivative of a product. The same idea of "turning the left-hand side into a derivative" leads to exact equations in the second half of the lesson.

:::note This lesson in the syllabus
Matches the first-order linear, Bernoulli and exact equations part of Calculus 3 at Hanoi University of Science and Technology; at MIT it belongs to 18.03.
:::

## First-order linear equations

:::definition First-order linear equation
A **first-order linear** equation has the form
$$y'+p(x)y=q(x),$$
where $p,q$ are continuous on an interval. If $q\equiv0$, the equation is called **homogeneous**.
:::

Multiply both sides by $\mu(x)=e^{\int p(x)\,dx}$. Since $\mu'=p\mu$, the left-hand side becomes $\mu y'+\mu'y=(\mu y)'$. The equation turns into $(\mu y)'=\mu q$, and all that remains is to take an antiderivative.

:::theorem Solution formula
With $\mu(x)=e^{\int p(x)\,dx}$ (called the **integrating factor**), the general solution of $y'+p(x)y=q(x)$ is
$$y=\frac1{\mu(x)}\left(\int\mu(x)q(x)\,dx+C\right).$$
:::

You do not need to memorise the final formula. Just remember three steps: compute $\mu$, write $(\mu y)'=\mu q$, integrate. When computing $\mu$, any antiderivative of $p$ will do; no constant is needed.

:::example Two linear equations
a) Solve $y'+2y=e^{-x}$. b) Solve $y'-\dfrac yx=x^2$ for $x>0$.

**Solution.** a) $\mu=e^{2x}$. We get $\left(ye^{2x}\right)'=e^{x}$, so $ye^{2x}=e^x+C$, that is,
$$y=e^{-x}+Ce^{-2x}.$$
b) $p=-\frac1x$, $\mu=e^{-\ln x}=\frac1x$. We get $\left(\frac yx\right)'=x$, so $\frac yx=\frac{x^2}2+C$, that is,
$$y=\frac{x^3}2+Cx.$$
:::

:::example An initial value problem with trigonometric functions
Solve $y'+y\tan x=\cos x$, $y(0)=1$, on $\left(-\frac\pi2, \frac\pi2\right)$.

**Solution.** $\int\tan x\,dx=-\ln\cos x$, so $\mu=\frac1{\cos x}$. The equation becomes $\left(\frac y{\cos x}\right)'=1$, hence $\frac y{\cos x}=x+C$ and $y=(x+C)\cos x$. From $y(0)=1$ we get $C=1$:
$$y=(x+1)\cos x.$$
:::

The general solution always has the shape "one particular solution plus $C$ times a solution of the homogeneous equation". In example a, $e^{-x}$ is a particular solution and $Ce^{-2x}$ is the general solution of $y'+2y=0$. This structure returns, unchanged, for second-order equations.

## Mixing problems

:::example A tank of brine
A tank holds $100$ litres of pure water. Brine with concentration $0.5$ kg/litre flows in at $4$ litres/minute; the mixture is stirred and flows out at $4$ litres/minute. Find the amount of salt in the tank after $25$ minutes.

**Solution.** Let $Q(t)$ be the amount of salt (kg). Salt flows in at $0.5\cdot4=2$ kg/minute and out at $4\cdot\frac Q{100}$ kg/minute. So
$$Q'=2-0.04Q,\qquad Q(0)=0.$$
With $\mu=e^{0.04t}$: $\left(Qe^{0.04t}\right)'=2e^{0.04t}$, so $Qe^{0.04t}=50e^{0.04t}+C$. From $Q(0)=0$ we get $C=-50$:
$$Q=50\left(1-e^{-0.04t}\right),\qquad Q(25)=50\left(1-e^{-1}\right)\approx31.6\text{ kg}.$$
As $t\to\infty$, $Q\to50$ kg, exactly $100$ litres times $0.5$ kg/litre: the tank gradually takes on the concentration of the incoming brine.
:::

:::graph The amount of salt $Q=50\left(1-e^{-0.04t}\right)$ rises towards the equilibrium level of $50$ kg
alt: A curve rising from the origin, bending and approaching the dashed horizontal line Q = 50; a point marked at t = 25, Q about 31.6
x: -5..130
y: -5..60
plot: 50*(1-exp(-0.04*x)) ; 0..125
hline: 50 ; dashed
point: (25, 31.6) "t = 25"
:::

## Bernoulli equations

:::definition Bernoulli equation
A **Bernoulli** equation has the form $y'+p(x)y=q(x)y^\alpha$ with $\alpha\neq0,\ \alpha\neq1$.
:::

Divide both sides by $y^\alpha$ and let $z=y^{1-\alpha}$. Then $z'=(1-\alpha)y^{-\alpha}y'$, and the equation becomes linear in $z$:
$$z'+(1-\alpha)p(x)z=(1-\alpha)q(x).$$
For $\alpha>0$, $y=0$ is also a solution; add it to your answer.

:::example A Bernoulli equation
Solve $y'+\dfrac yx=xy^2$ for $x>0$.

**Solution.** $\alpha=2$; let $z=y^{-1}$, $z'=-y^{-2}y'$. Divide both sides by $-y^2$:
$$z'-\frac zx=-x.$$
With $\mu=\frac1x$: $\left(\frac zx\right)'=-1$, so $z=-x^2+Cx$. Therefore
$$y=\frac1{Cx-x^2},$$
together with the solution $y=0$.
:::

## Exact equations

:::definition Exact equation
The equation $M(x,y)\,dx+N(x,y)\,dy=0$ is called **exact** if the left-hand side is the total differential $dF$ of some function $F(x,y)$. Its general integral is then $F(x,y)=C$.
:::

:::theorem Test for exactness
If $M,N$ and their first partial derivatives are continuous on a simply connected region, then $M\,dx+N\,dy=0$ is exact if and only if
$$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$
:::

This is exactly the condition for a plane vector field to have a potential, which you met in the lesson on line integrals of the second kind. To find $F$, integrate $M$ with respect to $x$ (treating $y$ as constant) to get $F=\int M\,dx+\varphi(y)$; then differentiate with respect to $y$ and set it equal to $N$ to find $\varphi$.

:::example An exact equation
Solve $(2xy+3)\,dx+\left(x^2+4y\right)dy=0$.

**Solution.** $M_y=2x=N_x$, so the equation is exact. Integrate with respect to $x$: $F=x^2y+3x+\varphi(y)$. Differentiate with respect to $y$: $F_y=x^2+\varphi'(y)=x^2+4y$, so $\varphi=2y^2$. General integral:
$$x^2y+3x+2y^2=C.$$
:::

## Integrating factors

When $M_y\neq N_x$, we can sometimes multiply the equation by a function $\mu$ to make it exact. There are two easy cases:

- If $\dfrac{M_y-N_x}{N}$ depends only on $x$, call it $g(x)$, then $\mu=e^{\int g(x)\,dx}$.
- If $\dfrac{N_x-M_y}{M}$ depends only on $y$, call it $h(y)$, then $\mu=e^{\int h(y)\,dy}$.

:::example An integrating factor in $x$
Solve $\left(y+x^2\right)dx-x\,dy=0$.

**Solution.** $M_y=1$, $N_x=-1$, so it is not exact. $\frac{M_y-N_x}N=\frac2{-x}$ depends only on $x$, so $\mu=e^{-2\ln\lvert x\rvert}=\frac1{x^2}$. Multiply:
$$\left(\frac y{x^2}+1\right)dx-\frac1x\,dy=0,$$
and now $M_y=\frac1{x^2}=N_x$. We find $F=-\frac yx+x$, so $x-\frac yx=C$, that is, $y=x^2-Cx$.

In fact this equation is also the linear equation $y'-\frac yx=x$. Both methods give the same result: the integrating factor of a linear equation is a special case.
:::

## Common exam question types

In an exam, the first-order question usually gives an equation that you must recognise yourself as linear, Bernoulli or exact. The table below helps you sort it quickly.

| Type | How to recognise it | Method |
|---|---|---|
| Linear | $y$ and $y'$ appear only to the first power and are not multiplied together | $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$ |
| Bernoulli | like linear, but the right side has an extra $y^\alpha$ | let $z=y^{1-\alpha}$ |
| Exact | the form $M\,dx+N\,dy=0$ with $M_y=N_x$ | find $F$; answer $F=C$ |
| Needs an integrating factor | $M_y\neq N_x$ | try $\frac{M_y-N_x}N$ in $x$ or $\frac{N_x-M_y}M$ in $y$ |
| Linear in $x$ | awkward in $y$, but $\frac{dx}{dy}$ is linear | treat $x$ as a function of $y$ |

:::example A linear equation with $e^{x^2}$ (exam)
Solve $y'-2xy=xe^{x^2}$.

**Solution.** $\mu=e^{-x^2}$. We get $\left(ye^{-x^2}\right)'=x$, so $ye^{-x^2}=\frac{x^2}2+C$:
$$y=\left(\frac{x^2}2+C\right)e^{x^2}.$$
:::

:::example A Bernoulli equation (exam)
Solve $y'-y=xy^2$.

**Solution.** Let $z=y^{-1}$; divide both sides by $-y^2$: $z'+z=-x$. With $\mu=e^x$: $\left(ze^x\right)'=-xe^x$, so $ze^x=(1-x)e^x+C$, that is, $z=1-x+Ce^{-x}$. Therefore
$$y=\frac1{1-x+Ce^{-x}},$$
together with the solution $y=0$.
:::

## Key terms

:::terms
- first-order linear equation | phương trình tuyến tính cấp một
- homogeneous linear equation | phương trình thuần nhất
- integrating factor | thừa số tích phân
- Bernoulli equation | phương trình Bernoulli
- exact equation | phương trình vi phân toàn phần
- general integral, implicit general solution | tích phân tổng quát
- mixing problem | bài toán pha trộn
- equilibrium | trạng thái cân bằng
:::

## Summary

- $y'+p y=q$: $\mu=e^{\int p\,dx}$, $(\mu y)'=\mu q$.
- General solution = one particular solution + the general solution of the homogeneous equation.
- Bernoulli $y'+py=qy^\alpha$: let $z=y^{1-\alpha}$ to get a linear equation.
- $M\,dx+N\,dy=0$ is exact when $M_y=N_x$; the answer is $F(x,y)=C$.
- Integrating factors: $\frac{M_y-N_x}N=g(x)$ gives $\mu(x)$, $\frac{N_x-M_y}M=h(y)$ gives $\mu(y)$.

## Practice

Before you solve, write down $p(x)$ and $q(x)$, or work out $M_y$ and $N_x$. Those two lines tell you at once which road to take.

:::exercise
Solve $y'+y=x$.

::hint
**What you need:** linear equations, $\mu=e^x$.

**Steps:**
1. $\left(ye^x\right)'=xe^x$.
2. $\int xe^x\,dx=(x-1)e^x$.

::solution
$ye^x=(x-1)e^x+C$, so $y=x-1+Ce^{-x}$.

**Answer.** $y=x-1+Ce^{-x}$.
:::

:::exercise
Solve $y'+2xy=2x$, $y(0)=3$.

::hint
**What you need:** $\mu=e^{x^2}$.

**Steps:**
1. $\left(ye^{x^2}\right)'=2xe^{x^2}$.
2. Integrate, then use the initial condition.

::solution
$ye^{x^2}=e^{x^2}+C$, so $y=1+Ce^{-x^2}$. From $y(0)=3$ we get $C=2$.

This equation is also separable: $y'=2x(1-y)$. Try solving it that way to see both roads lead to the same answer.

**Answer.** $y=1+2e^{-x^2}$.
:::

:::exercise
Solve $xy'+2y=x^2$ for $x>0$.

::hint
**What you need:** divide by $x$ to get the standard form $y'+\frac2xy=x$.

**Steps:**
1. $\mu=x^2$.
2. $\left(x^2y\right)'=x^3$.

::solution
$x^2y=\frac{x^4}4+C$, so $y=\frac{x^2}4+\frac C{x^2}$.

**Answer.** $y=\frac{x^2}4+\frac C{x^2}$.
:::

:::exercise
Solve $y'+\dfrac yx=\sin x$ for $x>0$.

::hint
**What you need:** $\mu=x$.

**Steps:**
1. $(xy)'=x\sin x$.
2. Integrate by parts.

::solution
$\int x\sin x\,dx=\sin x-x\cos x$. So $xy=\sin x-x\cos x+C$, that is,
$$y=\frac{\sin x}x-\cos x+\frac Cx.$$

**Answer.** $y=\frac{\sin x+C}x-\cos x$.
:::

:::exercise
Solve the Bernoulli equation $y'+y=y^2e^x$.

::hint
**What you need:** $\alpha=2$; let $z=y^{-1}$.

**Steps:**
1. Divide by $-y^2$: $z'-z=-e^x$.
2. $\mu=e^{-x}$.

::solution
$\left(ze^{-x}\right)'=-1$, so $ze^{-x}=C-x$ and $z=(C-x)e^x$. Therefore $y=\frac{e^{-x}}{C-x}$, together with $y=0$.

**Answer.** $y=\frac{e^{-x}}{C-x}$ and $y=0$.
:::

:::exercise
Solve $\left(3x^2+y\cos x\right)dx+\left(\sin x-4y^3\right)dy=0$.

::hint
**What you need:** check $M_y=N_x$.

**Steps:**
1. $M_y=\cos x=N_x$.
2. $F=x^3+y\sin x+\varphi(y)$.

::solution
$F_y=\sin x+\varphi'(y)=\sin x-4y^3$, so $\varphi=-y^4$. General integral: $x^3+y\sin x-y^4=C$.

**Answer.** $x^3+y\sin x-y^4=C$.
:::

:::exercise
Solve $(2x+y)\,dx+(x+2y)\,dy=0$, $y(1)=1$.

::hint
**What you need:** exact equations.

**Steps:**
1. $M_y=1=N_x$.
2. Find $F$, then substitute $x=1$, $y=1$.

::solution
$F=x^2+xy+y^2$. At $(1, 1)$: $F=3$. So the solution is the curve $x^2+xy+y^2=3$ (the branch through $(1, 1)$).

**Answer.** $x^2+xy+y^2=3$.
:::

:::exercise
Solve $y\,dx+\left(2x-ye^y\right)dy=0$ using an integrating factor that depends only on $y$.

::hint
**What you need:** $\frac{N_x-M_y}M$ depends only on $y$.

**Steps:**
1. $M_y=1$, $N_x=2$, $\frac{N_x-M_y}M=\frac1y$, so $\mu=y$.
2. Solve $y^2\,dx+\left(2xy-y^2e^y\right)dy=0$.

::solution
After multiplying by $\mu=y$: $M_y=2y=N_x$. $F=xy^2+\varphi(y)$, $F_y=2xy+\varphi'=2xy-y^2e^y$, so $\varphi=-\int y^2e^y\,dy=-\left(y^2-2y+2\right)e^y$.

**Answer.** $xy^2-\left(y^2-2y+2\right)e^y=C$.
:::

:::exercise Applied
A tank holds $200$ litres of water with $10$ kg of salt dissolved in it. Pure water flows in at $5$ litres/minute, and the well-stirred mixture flows out at $5$ litres/minute. When will the tank contain $5$ kg of salt?

::hint
**What you need:** salt flowing out = outflow rate times concentration.

**Steps:**
1. $Q'=-\frac{5Q}{200}=-\frac Q{40}$.
2. $Q=10e^{-t/40}$; solve $Q=5$.

::solution
$Q=10e^{-t/40}$, and $Q=5$ when $e^{-t/40}=\frac12$, that is, $t=40\ln2\approx27.7$ minutes.

**Answer.** About $27.7$ minutes.
:::

:::exercise Challenge
The Riccati equation $y'=y^2-\dfrac2{x^2}$ ($x>0$) cannot be solved by the methods above. a) Find a solution of the form $y_1=\frac ax$. b) Let $y=y_1+\frac1z$ and show that $z$ satisfies a linear equation; hence find the general solution.

::hint
**What you need:** once one particular solution of a Riccati equation is known, the substitution $y=y_1+\frac1z$ reduces it to a linear equation.

**Steps:**
1. Substitute $y_1=\frac ax$: $a^2+a-2=0$.
2. With $y_1=\frac1x$, expand and simplify to get $z'+\frac2xz=-1$.

::solution
a) $-\frac a{x^2}=\frac{a^2-2}{x^2}$, so $a^2+a-2=0$, giving $a=1$ or $a=-2$. Take $y_1=\frac1x$.

b) $y'=-\frac1{x^2}-\frac{z'}{z^2}$, while $y^2-\frac2{x^2}=-\frac1{x^2}+\frac2{xz}+\frac1{z^2}$. Comparing: $-\frac{z'}{z^2}=\frac2{xz}+\frac1{z^2}$, that is, $z'+\frac2xz=-1$. With $\mu=x^2$: $\left(x^2z\right)'=-x^2$, so $x^2z=K'-\frac{x^3}3$ and $z=\frac{K-x^3}{3x^2}$ (with $K=3K'$). Therefore
$$y=\frac1x+\frac{3x^2}{K-x^3}.$$

**Answer.** $y=\frac1x+\frac{3x^2}{K-x^3}$ (the solution $y=\frac1x$ corresponds to $K\to\infty$).
:::

## Mini quiz

:::quiz
::mc NB
The integrating factor of $y'+3y=x$ is
A. $e^{3x}$.
B. $e^{-3x}$.
C. $3x$.
D. $e^{x}$.
::key A
$\mu=e^{\int3\,dx}=e^{3x}$.

::mc TH
Which of the following is a first-order linear equation?
A. $y'+y^2=x$.
B. $yy'=x$.
C. $y'=\sin y$.
D. $y'+xy=\sin x$.
::key D
$y$ and $y'$ appear only to the first power and are not multiplied together.

::mc TH
For the Bernoulli equation $y'+py=qy^3$, the right substitution is
A. $z=y^3$.
B. $z=y^{-2}$.
C. $z=y^2$.
D. $z=y^{-3}$.
::key B
$z=y^{1-\alpha}$ with $\alpha=3$.

::mc VD
The general integral of $2xy\,dx+\left(x^2+1\right)dy=0$ is
A. $x^2+y=C$.
B. $x^2y^2=C$.
C. $x^2y+y=C$.
D. $xy+y^2=C$.
::key C
$M_y=2x=N_x$; $F=x^2y+\varphi(y)$ with $\varphi'=1$.

::tf NB TH TH VD
Consider $y'+y=2$, $y(0)=0$. Decide whether each statement is true or false:
a) The solution is $y=2-2e^{-x}$.
b) $y(\ln2)=1$.
c) $y$ is increasing on $[0, +\infty)$.
d) $y\to0$ as $x\to+\infty$.
::key T T T F
a) True. b) True: $2-2\cdot\frac12=1$. c) True: $y'=2e^{-x}>0$. d) False: $y\to2$.

::sa TH
Given $y'+2y=4$, $y(0)=0$, find the limit of $y(x)$ as $x\to+\infty$.
::key 2
$y=2-2e^{-2x}\to2$.

::sa VD
A tank of $100$ litres of pure water receives brine at $0.5$ kg/litre at $4$ litres/minute and drains at $4$ litres/minute. Find the amount of salt (kg) after $25$ minutes, to one decimal place.
::key 31.6
$Q=50\left(1-e^{-1}\right)\approx31.6$.
:::
