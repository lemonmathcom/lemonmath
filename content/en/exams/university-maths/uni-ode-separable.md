---
title: First-order separable and homogeneous equations
description: Differential equations, solutions and initial value problems, separable equations, homogeneous equations, and models of growth, cooling and logistic change.
minutes: 55
---

:::goals
- Understand a differential equation, its order, the general solution, a particular solution and an initial value problem.
- Solve separable equations and equations that reduce to separable form.
- Recognise and solve homogeneous equations with the substitution $y=ux$.
- Set up and solve the familiar models: exponential growth, Newton's law of cooling and the logistic model.
:::

Many laws of nature do not tell us how big a quantity is; they tell us **how fast it changes**. A cup of coffee cools quickly while it is hot and more slowly as it nears room temperature. A colony of bacteria grows faster the larger it gets. Statements like these are **differential equations**: equations that involve an unknown function together with its derivatives.

A course in differential equations teaches you to travel back from the rate of change to the quantity itself. This first lesson starts with the simplest and most common type: first-order equations in which the two variables can be separated onto the two sides. With one separation and two antiderivatives, you can already solve problems about cooling, radioactive decay and population growth.

:::note This lesson in the syllabus
Matches the first-order differential equations part of Calculus 3 (series and differential equations) at Hanoi University of Science and Technology; at MIT it belongs to 18.03.
:::

## Basic ideas

:::definition Differential equation and solution
An **ordinary differential equation** relates an independent variable $x$, an unknown function $y(x)$ and its derivatives $y',y'',\dots$. The **order** of the equation is the highest order of derivative that appears. A function $y=\varphi(x)$ is a **solution** if substituting it into the equation gives an identity.
:::

A first-order equation usually has a **general solution** containing one arbitrary constant $C$, that is, a family of infinitely many curves. Adding an **initial condition** $y(x_0)=y_0$ picks out exactly one curve from the family, called a **particular solution**. The problem of finding the solution that satisfies an initial condition is an **initial value problem** (also called a Cauchy problem).

:::theorem Existence and uniqueness
Consider $y'=f(x,y)$, $y(x_0)=y_0$. If $f$ and $f_y$ are continuous on a rectangle containing $(x_0, y_0)$, then the problem has exactly one solution on some interval containing $x_0$.
:::

## Separable equations

An equation of the form $y'=f(x)g(y)$, or $M(x)\,dx+N(y)\,dy=0$, is called **separable**: gather everything with $y$ on one side and everything with $x$ on the other, then integrate both sides:
$$\frac{dy}{g(y)}=f(x)\,dx\iff\int\frac{dy}{g(y)}=\int f(x)\,dx+C.$$
When you divide by $g(y)$, remember to check separately the values $y=y^*$ with $g(y^*)=0$: they are constant solutions and can be lost in the division.

:::example Two separable equations
a) Solve $y'=xy$, $y(0)=2$. b) Solve $\left(1+x^2\right)y'=1+y^2$, $y(0)=1$.

**Solution.** a) For $y\neq0$: $\frac{dy}y=x\,dx$, so $\ln\lvert y\rvert=\frac{x^2}2+C_1$, that is, $y=Ce^{x^2/2}$ (the constant $C$ also covers the solution $y=0$). From $y(0)=2$ we get $C=2$, so $y=2e^{x^2/2}$.

b) $\frac{dy}{1+y^2}=\frac{dx}{1+x^2}$, so $\arctan y=\arctan x+C$. From $y(0)=1$ we get $C=\frac\pi4$. Hence
$$y=\tan\left(\arctan x+\frac\pi4\right)=\frac{1+x}{1-x}\quad(x<1).$$
The last step uses the addition formula $\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}$.
:::

:::example Newton's law of cooling
By Newton's law of cooling, the rate of change of the temperature $T$ of an object is proportional to the difference between $T$ and the surrounding temperature: $T'=-k(T-T_m)$. A cup of coffee at $90$ °C sits in a room at $25$ °C, and after $5$ minutes it is at $70$ °C. When will the coffee reach $50$ °C?

**Solution.** Separate: $\frac{dT}{T-25}=-k\,dt$, so $T=25+65e^{-kt}$. From $T(5)=70$: $65e^{-5k}=45$, so $k=\frac15\ln\frac{65}{45}\approx0.0735$. We need $65e^{-kt}=25$:
$$t=\frac1k\ln\frac{65}{25}\approx\frac{0.956}{0.0735}\approx13\text{ minutes}.$$
Notice: in the first $5$ minutes the temperature drops by $20$ degrees, but the next $20$ degrees take $8$ minutes, because the difference from the room is now smaller.
:::

## Equations that reduce to separable form

The equation $y'=f(ax+by+c)$ becomes separable with the substitution $u=ax+by+c$, because then $u'=a+bf(u)$ contains only $u$.

:::example The substitution $u=x+y$
Solve $y'=(x+y)^2$.

**Solution.** Let $u=x+y$, so $u'=1+y'=1+u^2$. Separate: $\frac{du}{1+u^2}=dx$, so $\arctan u=x+C$. Therefore $x+y=\tan(x+C)$, that is,
$$y=\tan(x+C)-x.$$
:::

## Homogeneous equations

An equation $y'=f\left(\frac yx\right)$ is called **homogeneous**: the right-hand side depends only on the ratio $\frac yx$. You can recognise it because replacing $x$ by $tx$ and $y$ by $ty$ leaves the right-hand side unchanged. The substitution $y=ux$ gives $y'=u+xu'$, and the equation becomes
$$xu'=f(u)-u,$$
a separable equation in $u$ and $x$.

:::example A homogeneous equation
Solve $y'=\dfrac{x^2+y^2}{xy}$.

**Solution.** Divide top and bottom by $x^2$: $y'=\frac{1+u^2}u$ with $u=\frac yx$. Substitute $y'=u+xu'$:
$$u+xu'=\frac1u+u\iff xu'=\frac1u\iff u\,du=\frac{dx}x.$$
Integrate: $\frac{u^2}2=\ln\lvert x\rvert+C$. Back to $y$:
$$y^2=2x^2\left(\ln\lvert x\rvert+C\right).$$
:::

## The logistic model

Exponential growth $P'=rP$ gives $P=P_0e^{rt}$, which grows without bound. In reality an environment can support at most $K$ individuals, so growth slows as $P$ approaches $K$. The **logistic model** $P'=rP\left(1-\frac PK\right)$ has solution
$$P(t)=\frac{K}{1+Ae^{-rt}},\qquad A=\frac{K-P_0}{P_0}.$$

:::example A population with a limit
A reserve can support at most $1000$ deer. At first there are $100$ deer, with growth rate $r=0.5$ per year. When will the herd reach $500$ deer?

**Solution.** $A=\frac{1000-100}{100}=9$, so $P=\frac{1000}{1+9e^{-0.5t}}$. We need $1+9e^{-0.5t}=2$, so $e^{-0.5t}=\frac19$:
$$t=2\ln9\approx4.39\text{ years}.$$
This is also when the herd grows fastest: the logistic curve changes concavity at $P=\frac K2$.
:::

:::graph The logistic curve $P=\dfrac{1000}{1+9e^{-0.5t}}$: almost exponential at first, then slowing and approaching the capacity $K=1000$
alt: An S-shaped curve starting at 100, rising fastest around t = 4.4 and levelling off towards the dashed horizontal line P = 1000
x: -1..16
y: -50..1100
plot: 1000/(1+9*exp(-0.5*x)) ; 0..15
hline: 1000 ; dashed
point: (4.39, 500) "P = 500"
:::

## Common exam question types

A first-order equation is usually the first question in the differential equations part of a paper, worth about $1$ point. The first job is recognition: the type of equation decides the whole method.

| Type | How to recognise it | Method |
|---|---|---|
| Separable | $y'=f(x)g(y)$ | $y$ on one side, $x$ on the other, integrate; check solutions with $g(y)=0$ |
| Reducible to separable | $y'=f(ax+by+c)$ | let $u=ax+by+c$ |
| Homogeneous | right side unchanged when $(x,y)$ becomes $(tx,ty)$ | let $y=ux$, $y'=u+xu'$ |
| Initial value problem | an extra condition $y(x_0)=y_0$ | find the general solution, then substitute to find $C$ |
| Model | "rate proportional to…", cooling, decay, population | set up the equation, solve, use the data to find constants |

:::example An initial value problem with exponentials (exam)
Solve $y'=e^{x-y}$, $y(0)=1$.

**Solution.** $y'=e^xe^{-y}$; separate: $e^y\,dy=e^x\,dx$, so $e^y=e^x+C$. From $y(0)=1$: $e=1+C$, so $C=e-1$. Therefore
$$y=\ln\left(e^x+e-1\right).$$
:::

:::example A homogeneous equation with an initial condition (exam)
Solve $xy'=y+xe^{y/x}$, $y(1)=0$, for $x>0$.

**Solution.** Divide by $x$: $y'=\frac yx+e^{y/x}$, a homogeneous equation. Let $y=ux$: $u+xu'=u+e^u$, so $e^{-u}du=\frac{dx}x$. Integrate: $-e^{-u}=\ln x+C$. From $y(1)=0$ ($u=0$ when $x=1$): $C=-1$. Hence $e^{-y/x}=1-\ln x$, and
$$y=-x\ln\left(1-\ln x\right),\qquad0<x<e.$$
:::

## Key terms

:::terms
- ordinary differential equation | phương trình vi phân thường
- order of an equation | cấp của phương trình
- general solution | nghiệm tổng quát
- particular solution | nghiệm riêng
- initial condition | điều kiện ban đầu
- initial value problem | bài toán Cauchy
- separable equation | phương trình tách biến
- homogeneous equation | phương trình đẳng cấp
- logistic model | mô hình logistic
- Newton's law of cooling | định luật làm nguội Newton
:::

## Summary

- The general solution contains a constant $C$; an initial condition picks out a particular solution.
- Separable: $\int\frac{dy}{g(y)}=\int f(x)\,dx+C$; do not forget the constant solutions $g(y)=0$.
- $y'=f(ax+by+c)$: let $u=ax+by+c$.
- Homogeneous $y'=f\left(\frac yx\right)$: let $y=ux$, giving $xu'=f(u)-u$.
- Cooling: $T=T_m+(T_0-T_m)e^{-kt}$; logistic: $P=\frac{K}{1+Ae^{-rt}}$.

## Practice

For each exercise, the first line you write should be the type of the equation. Recognising the type correctly is half the work.

:::exercise
Solve $y'=2xy^2$, $y(0)=1$.

::hint
**What you need:** separable equations.

**Steps:**
1. $\frac{dy}{y^2}=2x\,dx$.
2. Integrate and substitute the initial condition.

::solution
$-\frac1y=x^2+C$. From $y(0)=1$: $C=-1$. So $y=\frac1{1-x^2}$, defined on $(-1, 1)$.

The solution blows up as $x\to1$, even though the right-hand side of the equation is perfectly smooth: a solution of a differential equation may exist only on a bounded interval.

**Answer.** $y=\frac1{1-x^2}$.
:::

:::exercise
Solve $y'=y\cos x$, $y(0)=1$.

::hint
**What you need:** separate: $\frac{dy}y=\cos x\,dx$.

**Steps:**
1. $\ln\lvert y\rvert=\sin x+C$.
2. Substitute $y(0)=1$.

::solution
$y=Ce^{\sin x}$, and $y(0)=1$ gives $C=1$. So $y=e^{\sin x}$.

**Answer.** $y=e^{\sin x}$.
:::

:::exercise
Solve $xy'=2y$, $y(1)=3$.

::hint
**What you need:** separate: $\frac{dy}y=\frac{2\,dx}x$.

**Steps:**
1. $\ln\lvert y\rvert=2\ln\lvert x\rvert+C$.
2. $y=Cx^2$.

::solution
$y=Cx^2$, and $y(1)=3$ gives $C=3$. So $y=3x^2$.

**Answer.** $y=3x^2$.
:::

:::exercise
Solve $y'=\dfrac{x+y}x$.

::hint
**What you need:** homogeneous equations, $y'=1+\frac yx$.

**Steps:**
1. Let $y=ux$: $u+xu'=1+u$.
2. $xu'=1$.

::solution
$u'=\frac1x$, so $u=\ln\lvert x\rvert+C$ and $y=x\left(\ln\lvert x\rvert+C\right)$.

**Answer.** $y=x\left(\ln\lvert x\rvert+C\right)$.
:::

:::exercise
Solve $y'=\dfrac yx+\tan\dfrac yx$.

::hint
**What you need:** homogeneous equations.

**Steps:**
1. Let $y=ux$: $xu'=\tan u$.
2. $\cot u\,du=\frac{dx}x$.

::solution
$\ln\lvert\sin u\rvert=\ln\lvert x\rvert+C_1$, so $\sin u=Cx$. Therefore $\sin\frac yx=Cx$.

**Answer.** $\sin\frac yx=Cx$.
:::

:::exercise
Solve $y'=(x+y+1)^2$.

::hint
**What you need:** let $u=x+y+1$.

**Steps:**
1. $u'=1+u^2$.
2. $\arctan u=x+C$.

::solution
$x+y+1=\tan(x+C)$, so $y=\tan(x+C)-x-1$.

**Answer.** $y=\tan(x+C)-x-1$.
:::

:::exercise
The amount of carbon-14 in a sample decreases according to $N'=-\lambda N$, with a half-life of $5730$ years. An ancient piece of wood has only $30\%$ of the carbon-14 found in fresh wood. Estimate its age.

::hint
**What you need:** $N=N_0e^{-\lambda t}$, $\lambda=\frac{\ln2}{5730}$.

**Steps:**
1. Solve $e^{-\lambda t}=0.3$.
2. $t=\frac{\ln(1/0.3)}{\lambda}$.

::solution
$t=5730\cdot\frac{\ln(10/3)}{\ln2}\approx5730\cdot\frac{1.204}{0.693}\approx9950$ years.

**Answer.** About $9950$ years.
:::

:::exercise
A colony of bacteria grows at a rate proportional to its size and doubles every $3$ hours. When will it be $10$ times its initial size?

::hint
**What you need:** $N=N_0e^{rt}$ with $e^{3r}=2$.

**Steps:**
1. $r=\frac{\ln2}3$.
2. Solve $e^{rt}=10$.

::solution
$t=\frac{\ln10}r=3\cdot\frac{\ln10}{\ln2}\approx9.97$ hours, almost $10$ hours.

**Answer.** About $10$ hours.
:::

:::exercise Applied
By Torricelli's law, the water level $h$ (m) in a tank with a hole in its base falls according to $h'=-k\sqrt h$. At first the water is $4$ m deep; after $10$ minutes it is $1$ m deep. How long after the start is the tank empty?

::hint
**What you need:** separate: $\frac{dh}{\sqrt h}=-k\,dt$.

**Steps:**
1. $2\sqrt h=2\sqrt{h_0}-kt$.
2. Find $k$ from the data, then solve $h=0$.

::solution
$2\sqrt h=4-kt$. At $t=10$: $2=4-10k$, so $k=0.2$. The tank is empty when $4-0.2t=0$, that is, $t=20$ minutes.

Notice: in the first half of the time the level drops $3$ m, in the second half only $1$ m, because the water flows out more weakly as the level falls.

**Answer.** $20$ minutes.
:::

:::exercise Challenge
Show that the problem $y'=\sqrt[3]y$, $y(0)=0$ has at least two different solutions on $[0, +\infty)$. Does this contradict the existence and uniqueness theorem?

::hint
**What you need:** the theorem requires $f_y$ to be continuous.

**Steps:**
1. Check that $y=0$ is a solution.
2. Separate to find another: $y^{-1/3}dy=dx$.

::solution
$y\equiv0$ is clearly a solution. For $y>0$: $\frac32y^{2/3}=x+C$; with $C=0$ we get $y=\left(\frac{2x}3\right)^{3/2}$, which also satisfies $y(0)=0$. Check: $y'=\left(\frac{2x}3\right)^{1/2}=\sqrt[3]{y}$.

No contradiction: $f(x,y)=\sqrt[3]y$ is continuous, but $f_y=\frac1{3\sqrt[3]{y^2}}$ is not continuous (not even defined) at $y=0$, so the theorem does not apply. This example shows why the condition on the derivative cannot be dropped.

**Answer.** Two solutions, $y=0$ and $y=\left(\frac{2x}3\right)^{3/2}$.
:::

## Mini quiz

:::quiz
::mc NB
The order of the equation $y''+\left(y'\right)^3=x$ is
A. $1$.
B. $2$.
C. $3$.
D. $5$.
::key B
The order is the highest derivative present, here $y''$.

::mc TH
The general solution of $y'=3y$ is
A. $y=3x+C$.
B. $y=e^{3x}+C$.
C. $y=Cx^3$.
D. $y=Ce^{3x}$.
::key D
Separate: $\ln\lvert y\rvert=3x+C_1$.

::mc TH
To solve a homogeneous equation, we substitute
A. $y=ux$.
B. $y=u+x$.
C. $y=e^u$.
D. $u=x^2+y^2$.
::key A
Then $y'=u+xu'$ and the equation becomes separable.

::mc VD
The solution of $y'=y^2$, $y(0)=1$ is
A. $y=e^x$.
B. $y=1+x$.
C. $y=\frac1{1-x}$.
D. $y=\frac1{1+x}$.
::key C
$-\frac1y=x+C$ with $C=-1$.

::tf NB TH TH VD
Consider $y'=-2y$, $y(0)=5$. Decide whether each statement is true or false:
a) The solution is $y=5e^{-2x}$.
b) $y(1)\approx0.68$.
c) $y\to0$ as $x\to+\infty$.
d) $y$ falls to half its initial value at $x=\ln2$.
::key T T T F
a) True. b) True: $5e^{-2}\approx0.677$. c) True. d) False: $e^{-2x}=\frac12$ when $x=\frac{\ln2}2$.

::sa TH
Given $y'=2x$, $y(0)=1$, find $y(2)$.
::key 5
$y=x^2+1$, $y(2)=5$.

::sa VD
An object at $90$ °C is placed in surroundings at $20$ °C and cools according to $T'=-0.1(T-20)$ ($t$ in minutes). Find its temperature after $10$ minutes (to one decimal place).
::key 45.8
$T=20+70e^{-1}\approx45.8$.
:::
