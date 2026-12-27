---
title: Elementary, composite and inverse functions
description: Composite functions and their domains, when a function has an inverse, the inverse trigonometric functions arcsin, arccos, arctan, and hyperbolic functions.
minutes: 45
---

:::goals
- Form composite functions and find their domains correctly.
- Recognise when a function has an inverse and find a formula for it.
- Work confidently with $\arcsin$, $\arccos$, $\arctan$ and their ranges.
- Meet the hyperbolic functions $\sinh$, $\cosh$, $\tanh$ and one real use of them.
:::

You press $\sin^{-1}(0.5)$ on a calculator and get $30^\circ$. But $\sin150^\circ$ is also $0.5$, and so is $\sin390^\circ$. So by what rule did the calculator "choose" $30^\circ$? The answer lies in the idea of an inverse function, which first-year calculus uses from the very first weeks, for example when you differentiate $\arctan x$ or integrate $\displaystyle\int\frac{dx}{1+x^2}$.

This lesson revisits composite functions, then goes deeper into inverse functions and two families that school maths has not covered: the inverse trigonometric functions and the hyperbolic functions. Once you are sure of their domains and ranges, you will avoid traps that catch even quick calculators.

:::note Where this sits in a syllabus
This matches the opening of chapter 1 (Differential calculus of one variable) of Calculus I: functions, inverse functions and the basic elementary functions.
:::

## Composite functions and their domains

For two functions $f$ and $g$, the **composite function** $f\circ g$ is given by $(f\circ g)(x)=f\big(g(x)\big)$: apply $g$ first, then feed the result into $f$. The composite is defined only at those $x$ where $g(x)$ is defined **and** $g(x)$ lies in the domain of $f$. This point is easy to lose when you simplify a formula too quickly.

:::example Order of composition and domains
Let $f(x)=\sqrt x$ and $g(x)=x^2-1$. Find $f\circ g$ and $g\circ f$, and the domain of each.

**Solution.** We have $(f\circ g)(x)=f(x^2-1)=\sqrt{x^2-1}$. This is defined when $x^2-1\ge0$, that is when $x\le-1$ or $x\ge1$. So its domain is $(-\infty, -1]\cup[1, +\infty)$.

We have $(g\circ f)(x)=g\left(\sqrt x\right)=\left(\sqrt x\right)^2-1=x-1$. The final formula looks as if it works on all of $\mathbb{R}$, but to evaluate $g\circ f$ we must first be able to compute $\sqrt x$, so we need $x\ge0$.

So $(f\circ g)(x)=\sqrt{x^2-1}$ with domain $(-\infty, -1]\cup[1, +\infty)$, and $(g\circ f)(x)=x-1$ with domain $[0, +\infty)$. The two composites are different, which shows that composition is not commutative.
:::

## Inverse functions

In the previous lesson we saw that a map has an inverse exactly when it is a bijection. For functions of one variable there is a convenient way to recognise a bijection.

:::theorem When an inverse exists
If $f$ is continuous and **strictly** increasing (or strictly decreasing) on an interval $I$, then $f$ is a bijection from $I$ onto $J=f(I)$. The inverse $f^{-1}: J\to I$ is also continuous and has the same monotonicity as $f$. On the same axes, the graphs of $f$ and $f^{-1}$ are reflections of each other in the line $y=x$.
:::

Why a reflection in $y=x$? The point $(a, b)$ lies on the graph of $f$ when $f(a)=b$, which also means $f^{-1}(b)=a$, so the point $(b, a)$ lies on the graph of $f^{-1}$. Swapping the coordinates is exactly reflecting in $y=x$.

To find a formula for the inverse, solve $y=f(x)$ for $x$, then rename the variable if you like.

:::example Finding an inverse
Show that $f(x)=\ln(x-1)+2$ has an inverse on $(1, +\infty)$ and find it.

**Solution.** The function $f$ is continuous and strictly increasing on $(1, +\infty)$, because $\ln$ is increasing. As $x\to1^+$, $f(x)\to-\infty$, and as $x\to+\infty$, $f(x)\to+\infty$, so $f\big((1, +\infty)\big)=\mathbb{R}$. Hence $f$ has an inverse $f^{-1}:\mathbb{R}\to(1, +\infty)$.

Solving $y=\ln(x-1)+2$ for $x$:
$$\ln(x-1)=y-2\iff x-1=e^{y-2}\iff x=e^{y-2}+1.$$

So the inverse is $f^{-1}(x)=e^{x-2}+1$, defined on $\mathbb{R}$.
:::

## The inverse trigonometric functions

The function $\sin$ is not a bijection on $\mathbb{R}$: every value in $[-1, 1]$ is taken infinitely often. To get an inverse, we **restrict** $\sin$ to an interval where it is increasing and takes every value from $-1$ to $1$. The standard choice is $\left[-\dfrac\pi2, \dfrac\pi2\right]$. That is the rule the calculator used when it returned $30^\circ$.

:::definition Inverse trigonometric functions
- $y=\arcsin x\iff \sin y=x$ and $-\dfrac\pi2\le y\le\dfrac\pi2$; defined for $x\in[-1, 1]$.
- $y=\arccos x\iff \cos y=x$ and $0\le y\le\pi$; defined for $x\in[-1, 1]$.
- $y=\arctan x\iff \tan y=x$ and $-\dfrac\pi2<y<\dfrac\pi2$; defined for every $x\in\mathbb{R}$.
:::

Calculators usually write $\sin^{-1}$ for $\arcsin$. This notation means the inverse function, **not** $\dfrac{1}{\sin x}$.

:::graph The graph of $y=\arctan x$ and its horizontal asymptotes $y=\pm\dfrac\pi2$
alt: The arctan curve rising through the origin, approaching y equals pi over 2 on the right and y equals minus pi over 2 on the left
x: -6..6
y: -2..2
plot: arctan(x)
hline: 1.5708 ; dashed
hline: -1.5708 ; dashed
label: (4, 1.85) "y = π/2"
label: (-4, -1.85) "y = −π/2"
:::

:::example Values, and a trap
Find $\arcsin\left(-\dfrac12\right)$, $\arccos\left(-\dfrac{\sqrt2}{2}\right)$, $\arctan\sqrt3$ and $\arcsin\left(\sin\dfrac{5\pi}{6}\right)$.

**Solution.** In each case we look for the angle that lies in the right range.

Since $\sin\left(-\dfrac\pi6\right)=-\dfrac12$ and $-\dfrac\pi6\in\left[-\dfrac\pi2, \dfrac\pi2\right]$, we get $\arcsin\left(-\dfrac12\right)=-\dfrac\pi6$.

Since $\cos\dfrac{3\pi}{4}=-\dfrac{\sqrt2}{2}$ and $\dfrac{3\pi}{4}\in[0, \pi]$, we get $\arccos\left(-\dfrac{\sqrt2}{2}\right)=\dfrac{3\pi}{4}$.

Since $\tan\dfrac\pi3=\sqrt3$ and $\dfrac\pi3\in\left(-\dfrac\pi2, \dfrac\pi2\right)$, we get $\arctan\sqrt3=\dfrac\pi3$.

For the last expression, $\sin\dfrac{5\pi}{6}=\dfrac12$, so $\arcsin\left(\sin\dfrac{5\pi}{6}\right)=\arcsin\dfrac12=\dfrac\pi6$. The answer is not $\dfrac{5\pi}{6}$, because $\dfrac{5\pi}{6}$ lies outside $\left[-\dfrac\pi2, \dfrac\pi2\right]$.

So the four values are $-\dfrac\pi6$, $\dfrac{3\pi}{4}$, $\dfrac\pi3$ and $\dfrac\pi6$.
:::

When you need a trigonometric function of an inverse trigonometric function, the neatest method is to draw a right-angled triangle, or to use $\sin^2+\cos^2=1$ together with the correct sign of the angle.

:::example A trigonometric function of arctan
Find $\cos(\arctan2)$.

**Solution.** Let $\alpha=\arctan2$. Then $\tan\alpha=2$ and $\alpha\in\left(-\dfrac\pi2, \dfrac\pi2\right)$, so $\cos\alpha>0$.

From $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$ we get $\cos^2\alpha=\dfrac{1}{1+4}=\dfrac15$. Since $\cos\alpha>0$, $\cos\alpha=\dfrac{1}{\sqrt5}$.

So $\cos(\arctan2)=\dfrac{1}{\sqrt5}=\dfrac{\sqrt5}{5}$.
:::

## Hyperbolic functions

The following three functions are built from $e^x$ and $e^{-x}$, yet they share many properties with the trigonometric functions, so they are called hyperbolic functions:
$$\sinh x=\frac{e^x-e^{-x}}{2},\qquad \cosh x=\frac{e^x+e^{-x}}{2},\qquad \tanh x=\frac{\sinh x}{\cosh x}.$$
Their basic identity is $\cosh^2x-\sinh^2x=1$, which sounds like $\cos^2x+\sin^2x=1$ with a minus sign. The function $\sinh$ is increasing on $\mathbb{R}$, so it has an inverse, $\operatorname{arsinh}x=\ln\left(x+\sqrt{x^2+1}\right)$.

What made $\cosh$ famous is that a flexible, uniform cable hanging from its two ends always sags into the curve $y=a\cosh\dfrac xa$, called a **catenary**. It is the shape of a power line between two poles, or of the chain across a car park entrance.

:::example How far a cable sags
A cable hangs between two poles of equal height, $40$ m apart. Choose axes so that the cable is $y=50\cosh\dfrac{x}{50}$ for $x\in[-20, 20]$ (in metres). Find the sag of the cable, that is the difference in height between the points of support and the lowest point (to 2 decimal places).

**Solution.** The function $\cosh$ is even and increasing on $[0, +\infty)$, so the lowest point of the cable is at $x=0$, with $y(0)=50\cosh0=50$. The supports are at $x=\pm20$, at height
$$y(20)=50\cosh0.4=50\cdot\frac{e^{0.4}+e^{-0.4}}{2}\approx50\cdot1.081072=54.0536.$$

The sag is $y(20)-y(0)\approx54.0536-50\approx4.05$ (m).

So the cable sags about $4.05$ m below its points of support.
:::

:::warning Common slips
- **$\arcsin(\sin x)=x$ for every $x$.** This holds only when $x\in\left[-\dfrac\pi2, \dfrac\pi2\right]$. On the other hand, $\sin(\arcsin x)=x$ holds for every $x\in[-1, 1]$.
- **Reading $\sin^{-1}x$ as $\dfrac{1}{\sin x}$.** On calculators and in many books, $\sin^{-1}$ means $\arcsin$.
- **Simplifying a composite and forgetting the original domain.** $\left(\sqrt x\right)^2=x$ only when $x\ge0$.
- **Inverting a function that is not monotonic.** Restrict it to an interval where it is monotonic first, as with $\sin$ and $\cos$.
:::

## Common exam question types

This lesson is the foundation of Calculus 1: domains, inverse functions and inverse trigonometric functions turn up in almost every limit, derivative and integral afterwards. Questions about them directly are usually short, but they often hide a trap about ranges.

| Type | How to spot it | What to do |
|---|---|---|
| The domain of a composite function | nested roots, $\ln$, $\arcsin$, fractions | write every condition: an even root needs $\geq0$, $\ln$ needs $>0$, $\arcsin$ and $\arccos$ need $[-1,1]$, denominators $\neq0$; then intersect |
| Finding an inverse | "show it has an inverse and find it" | prove it is monotonic (or bijective), solve $y=f(x)$ for $x$, rename the variables; state the domain of $f^{-1}$ |
| Evaluating inverse trig functions | $\arcsin(\sin a)$ with $a$ outside $\left[-\frac\pi2,\frac\pi2\right]$ | bring $a$ into the right range using periodicity and symmetry |
| Composing with trig functions | $\cos(\arctan a)$, $\sin(\arccos a)$ | name the angle $t$, draw a right triangle or use the basic identity, and watch the sign |
| Equations with inverse trig functions | $\arctan x+\arctan2x=\frac\pi4$ | take $\tan$ of both sides, solve, then **check**, since extraneous roots can appear |
| Hyperbolic functions | $\sinh$, $\cosh$, $e^x\pm e^{-x}$ | rewrite in terms of $e^x$ and set $t=e^x>0$ |

:::example The domain of a composite function (exam style)
Find the domain of $y=\arcsin\dfrac{x-1}2+\ln\left(4-x^2\right)$.

**Solution.** Two conditions must hold together.

$\arcsin u$ is defined for $-1\leq u\leq1$: $-1\leq\dfrac{x-1}2\leq1\iff-1\leq x\leq3$.

$\ln v$ is defined for $v>0$: $4-x^2>0\iff-2<x<2$.

Intersecting: $-1\leq x<2$. So the domain is $D=[-1,2)$. Note that the endpoint $-1$ is included because $\arcsin(-1)$ makes sense, while $2$ is excluded because $\ln0$ does not.
:::

:::example An arctan equation with an extraneous root (exam style)
Solve $\arctan x+\arctan2x=\dfrac\pi4$.

**Solution.** Take $\tan$ of both sides and use the addition formula:
$$\frac{x+2x}{1-2x^2}=1\iff2x^2+3x-1=0\iff x=\frac{-3\pm\sqrt{17}}4.$$
We must check, because taking $\tan$ is not an equivalence: two angles with the same tangent can differ by a multiple of $\pi$.

For $x=\frac{-3-\sqrt{17}}4\approx-1.78<0$, both $\arctan x$ and $\arctan2x$ are negative, so the sum is negative and cannot equal $\frac\pi4$: reject.

For $x=\frac{-3+\sqrt{17}}4\approx0.28$, both angles are small and positive, the sum lies in $\left(0,\frac\pi2\right)$ and has tangent $1$, so it equals $\frac\pi4$: accept.

So the equation has exactly one solution, $x=\dfrac{\sqrt{17}-3}4$. The graph below shows that the left side is increasing, so it crosses the line $y=\frac\pi4$ exactly once.
:::

:::graph The function $y=\arctan x+\arctan2x$ is increasing, so it crosses $y=\dfrac\pi4$ exactly once
alt: The graph rises from near minus pi on the left to near pi on the right and crosses the horizontal line y equals pi over 4 at a single point with x about 0.28
x: -4..4
y: -3.2..3.2
plot: arctan(x)+arctan(2*x) ; -4..4
hline: 0.7854 ; dashed
point: (0.2808, 0.7854) "solution"
:::

## Key terms

:::terms
- composite function | hàm hợp
- inverse function | hàm ngược
- strictly monotonic | đơn điệu thực sự
- domain / range | tập xác định / tập giá trị
- inverse trigonometric function | hàm lượng giác ngược
- hyperbolic function | hàm hyperbolic
- catenary | đường dây xích
- horizontal asymptote | tiệm cận ngang
:::

## Summary

- $(f\circ g)(x)=f\big(g(x)\big)$, defined when $g(x)$ is defined and lies in the domain of $f$.
- A continuous, strictly monotonic function on an interval has an inverse; the graphs are reflections in $y=x$.
- $\arcsin: [-1, 1]\to\left[-\frac\pi2, \frac\pi2\right]$, $\arccos: [-1, 1]\to[0, \pi]$, $\arctan:\mathbb{R}\to\left(-\frac\pi2, \frac\pi2\right)$.
- $\cosh^2x-\sinh^2x=1$; a cable hanging from both ends has the shape $y=a\cosh\frac xa$.

## Practice

Write a few lines of your own before opening each solution; the spot where you get stuck is exactly the spot worth studying.

:::exercise
Let $f(x)=\dfrac{1}{x-2}$ and $g(x)=x^2+1$. Find $f\circ g$ and $g\circ f$, and the domain of each.

::hint
**What you need:** $(f\circ g)(x)=f\big(g(x)\big)$; denominators must not be zero.

**Steps:**
1. Substitute $g(x)$ for $x$ in $f$.
2. Find the values that make a denominator zero.

::solution
We have
$$(f\circ g)(x)=\frac{1}{(x^2+1)-2}=\frac{1}{x^2-1}.$$
This is defined when $x^2-1\neq0$, that is when $x\neq\pm1$.

We have
$$(g\circ f)(x)=\left(\frac{1}{x-2}\right)^2+1.$$
This is defined when $x\neq2$.

So $(f\circ g)(x)=\dfrac{1}{x^2-1}$ with domain $\mathbb{R}\setminus\{-1, 1\}$, and $(g\circ f)(x)=\dfrac{1}{(x-2)^2}+1$ with domain $\mathbb{R}\setminus\{2\}$.

**Answer.** $\dfrac{1}{x^2-1}$ on $\mathbb{R}\setminus\{\pm1\}$; $\dfrac{1}{(x-2)^2}+1$ on $\mathbb{R}\setminus\{2\}$.
:::

:::exercise
Find the inverse of $f(x)=\dfrac{3x-1}{x+2}$, $f:\mathbb{R}\setminus\{-2\}\to\mathbb{R}\setminus\{3\}$.

::hint
**What you need:** solve $y=f(x)$ for $x$.

**Steps:**
1. Cross-multiply and collect the terms containing $x$ on one side.
2. Divide by the coefficient of $x$, noting that $y\neq3$.

::solution
For $y\neq3$, solve $y=\dfrac{3x-1}{x+2}$ for $x\neq-2$:
$$y(x+2)=3x-1\iff yx-3x=-1-2y\iff x(y-3)=-(2y+1)\iff x=\frac{2y+1}{3-y}.$$

This value is not $-2$, since $\dfrac{2y+1}{3-y}=-2$ would give $2y+1=2y-6$, which is impossible. So each $y\neq3$ has exactly one $x$, and $f$ is a bijection.

Hence $f^{-1}(x)=\dfrac{2x+1}{3-x}$ for $x\neq3$.

**Answer.** $f^{-1}(x)=\dfrac{2x+1}{3-x}$.
:::

:::exercise
Find $\arcsin\dfrac{\sqrt3}{2}$, $\arccos\left(-\dfrac12\right)$, $\arctan(-1)$ and $\arccos\left(\cos\dfrac{4\pi}{3}\right)$.

::hint
**What you need:** the ranges of $\arcsin$, $\arccos$ and $\arctan$.

**Steps:**
1. Find the angle with the given trigonometric value that lies in the right range.
2. For the last expression, work out $\cos\dfrac{4\pi}{3}$ first.

::solution
Since $\sin\dfrac\pi3=\dfrac{\sqrt3}{2}$ and $\dfrac\pi3\in\left[-\dfrac\pi2, \dfrac\pi2\right]$, $\arcsin\dfrac{\sqrt3}{2}=\dfrac\pi3$.

Since $\cos\dfrac{2\pi}{3}=-\dfrac12$ and $\dfrac{2\pi}{3}\in[0, \pi]$, $\arccos\left(-\dfrac12\right)=\dfrac{2\pi}{3}$.

Since $\tan\left(-\dfrac\pi4\right)=-1$ and $-\dfrac\pi4\in\left(-\dfrac\pi2, \dfrac\pi2\right)$, $\arctan(-1)=-\dfrac\pi4$.

We have $\cos\dfrac{4\pi}{3}=-\dfrac12$, so $\arccos\left(\cos\dfrac{4\pi}{3}\right)=\arccos\left(-\dfrac12\right)=\dfrac{2\pi}{3}$.

So the four values are $\dfrac\pi3$, $\dfrac{2\pi}{3}$, $-\dfrac\pi4$ and $\dfrac{2\pi}{3}$.

**Answer.** $\dfrac\pi3$; $\dfrac{2\pi}{3}$; $-\dfrac\pi4$; $\dfrac{2\pi}{3}$.
:::

:::exercise
Find $\sin\left(\arccos\left(-\dfrac35\right)\right)$ and $\tan\left(\arcsin\dfrac{5}{13}\right)$.

::hint
**What you need:** $\sin^2\alpha+\cos^2\alpha=1$; the sign of each trigonometric function on the range of the inverse function.

**Steps:**
1. Let $\alpha=\arccos\left(-\dfrac35\right)\in[0, \pi]$, so $\sin\alpha\ge0$.
2. Let $\beta=\arcsin\dfrac5{13}\in\left[-\dfrac\pi2, \dfrac\pi2\right]$, so $\cos\beta\ge0$.

::solution
Let $\alpha=\arccos\left(-\dfrac35\right)$. Then $\cos\alpha=-\dfrac35$ and $\alpha\in[0, \pi]$, so $\sin\alpha\ge0$. Hence
$$\sin\alpha=\sqrt{1-\frac{9}{25}}=\frac45.$$

Let $\beta=\arcsin\dfrac5{13}$. Then $\sin\beta=\dfrac5{13}$ and $\beta\in\left[-\dfrac\pi2, \dfrac\pi2\right]$, so $\cos\beta\ge0$. Hence
$$\cos\beta=\sqrt{1-\frac{25}{169}}=\frac{12}{13},\qquad \tan\beta=\frac{\sin\beta}{\cos\beta}=\frac{5}{12}.$$

So $\sin\left(\arccos\left(-\dfrac35\right)\right)=\dfrac45$ and $\tan\left(\arcsin\dfrac5{13}\right)=\dfrac5{12}$.

**Answer.** $\dfrac45$; $\dfrac5{12}$.
:::

:::exercise
Prove that for every $x>0$, $\arctan x+\arctan\dfrac1x=\dfrac\pi2$.

::hint
**What you need:** the two acute angles of a right-angled triangle add up to $\dfrac\pi2$; the tangent of an acute angle is opposite over adjacent.

**Steps:**
1. Draw a right-angled triangle with legs $1$ and $x$.
2. Write both acute angles using $\arctan$.

::solution
Take a triangle $ABC$ with a right angle at $C$, $BC=x$ and $AC=1$. The angles $A$ and $B$ are acute and $A+B=\dfrac\pi2$.

We have $\tan A=\dfrac{BC}{AC}=x$ and $\tan B=\dfrac{AC}{BC}=\dfrac1x$. Since $A$ and $B$ lie in $\left(0, \dfrac\pi2\right)\subset\left(-\dfrac\pi2, \dfrac\pi2\right)$, we get $A=\arctan x$ and $B=\arctan\dfrac1x$.

Hence $\arctan x+\arctan\dfrac1x=A+B=\dfrac\pi2$.

So the identity holds for every $x>0$. (For $x<0$ the sum is $-\dfrac\pi2$.)

**Answer.** Proved.
:::

:::exercise
Solve the equations:

a) $\arcsin(2x-1)=\dfrac\pi6$;

b) $\arctan\left(x^2-1\right)=\dfrac\pi4$.

::hint
**What you need:** $\arcsin u=\alpha$ with $\alpha\in\left[-\frac\pi2, \frac\pi2\right]$ exactly when $u=\sin\alpha$; similarly for $\arctan$.

**Steps:**
1. Take $\sin$ (or $\tan$) of both sides.
2. Solve the resulting algebraic equation.

::solution
a) Since $\dfrac\pi6\in\left[-\dfrac\pi2, \dfrac\pi2\right]$, the equation is equivalent to $2x-1=\sin\dfrac\pi6=\dfrac12$. So $x=\dfrac34$.

b) Since $\dfrac\pi4\in\left(-\dfrac\pi2, \dfrac\pi2\right)$, the equation is equivalent to $x^2-1=\tan\dfrac\pi4=1$, that is $x^2=2$. So $x=\pm\sqrt2$.

So a) $x=\dfrac34$; b) $x=\sqrt2$ or $x=-\sqrt2$.

**Answer.** a) $x=\dfrac34$; b) $x=\pm\sqrt2$.
:::

:::exercise
Show that $f(x)=e^{2x}+1$ has an inverse, and find the inverse together with its domain.

::hint
**What you need:** a strictly increasing function has an inverse; the domain of $f^{-1}$ is the range of $f$.

**Steps:**
1. Study the monotonicity and the range of $f$.
2. Solve $y=e^{2x}+1$ for $x$.

::solution
$f'(x)=2e^{2x}>0$, so $f$ is increasing on $\mathbb R$ and hence a bijection from $\mathbb R$ onto its range $(1,+\infty)$ (since $e^{2x}$ takes every positive value). Solving $y=e^{2x}+1$: $e^{2x}=y-1$, $x=\frac12\ln(y-1)$.

**Answer.** $f^{-1}(x)=\dfrac12\ln(x-1)$, defined on $(1,+\infty)$.
:::

:::exercise
Find $\arcsin(\sin10)$ (angles in radians).

::hint
**What you need:** $\arcsin(\sin a)=a$ only when $a\in\left[-\frac\pi2,\frac\pi2\right]$; otherwise find the angle in that interval with the same sine.

**Steps:**
1. Compare $10$ with multiples of $\pi\approx3.14$: $3\pi\approx9.42$.
2. Use $\sin(3\pi+t)=-\sin t$.

::solution
Write $10=3\pi+t$ with $t=10-3\pi\approx0.58$. Then $\sin10=\sin(3\pi+t)=-\sin t=\sin(-t)$. The angle $-t=3\pi-10\approx-0.58$ lies in $\left[-\frac\pi2,\frac\pi2\right]$, so
$$\arcsin(\sin10)=3\pi-10.$$
A very common slip is to answer $10$; but $\arcsin$ only gives values in $\left[-\frac\pi2,\frac\pi2\right]$, and $10$ is outside that interval.

**Answer.** $3\pi-10$.
:::

:::exercise Applied
A painting $1.5$ m tall hangs on a wall, with its lower edge $0.5$ m above the viewer's eye level. The viewer stands $x$ metres from the wall. The viewing angle (between the lines of sight to the lower and upper edges) is
$$\theta(x)=\arctan\frac2x-\arctan\frac{0.5}{x}.$$
Find $\theta$ when the viewer stands $1$ m and $2$ m from the wall (to 1 decimal place of a degree). From which position does the painting look "bigger"?

::hint
**What you need:** the upper edge is $0.5+1.5=2$ m above eye level; a line of sight makes the angle $\arctan\dfrac{\text{height}}{x}$ with the horizontal.

**Steps:**
1. Substitute $x=1$, then $x=2$.
2. Compare the two angles.

::solution
The line of sight to the upper edge makes the angle $\arctan\dfrac2x$ with the horizontal, and the line of sight to the lower edge makes the angle $\arctan\dfrac{0.5}{x}$. The viewing angle is their difference.

For $x=1$: $\theta(1)=\arctan2-\arctan0.5\approx63.43^\circ-26.57^\circ\approx36.9^\circ$.

For $x=2$: $\theta(2)=\arctan1-\arctan0.25\approx45^\circ-14.04^\circ\approx31.0^\circ$.

So at $1$ m from the wall the viewing angle is about $36.9^\circ$, larger than the $31.0^\circ$ at $2$ m, so the painting looks "bigger". In the lesson on curve sketching you will find the distance that gives the largest viewing angle.

**Answer.** $\theta(1)\approx36.9^\circ$; $\theta(2)\approx31.0^\circ$; standing at $1$ m.
:::

:::exercise Challenge
a) Prove that $\cosh^2x-\sinh^2x=1$ for every $x\in\mathbb{R}$.

b) Show that $\cosh$ has an inverse on $[0, +\infty)$, and find a formula for the inverse $\cosh^{-1}:[1, +\infty)\to[0, +\infty)$.

::hint
**What you need:** the definitions of $\cosh$ and $\sinh$ in terms of $e^x$; solving a quadratic in $t=e^x$.

**Steps:**
1. Part a): expand both squares.
2. Part b): let $t=e^x\ge1$, solve $t^2-2yt+1=0$ and pick the root $t\ge1$.

::solution
a) We have
$$\cosh^2x-\sinh^2x=\frac{e^{2x}+2+e^{-2x}}{4}-\frac{e^{2x}-2+e^{-2x}}{4}=\frac44=1.$$

b) For $0\le x_1<x_2$ we have $\cosh x_2-\cosh x_1=\dfrac{(e^{x_2}-e^{x_1})(1-e^{-x_1-x_2})}{2}>0$, since $e^{x_2}>e^{x_1}$ and $e^{-x_1-x_2}<1$. So $\cosh$ is continuous and strictly increasing on $[0, +\infty)$, with $\cosh0=1$ and $\cosh x\to+\infty$ as $x\to+\infty$. Hence $\cosh$ is a bijection from $[0, +\infty)$ onto $[1, +\infty)$.

Given $y\ge1$, solve $y=\dfrac{e^x+e^{-x}}{2}$ with $x\ge0$. Letting $t=e^x\ge1$, we get $t^2-2yt+1=0$, so
$$t=y\pm\sqrt{y^2-1}.$$

The two roots have product $1$, so the root $y-\sqrt{y^2-1}$ is at most $1$ and the root $y+\sqrt{y^2-1}$ is at least $1$. Since $t\ge1$, we take $t=y+\sqrt{y^2-1}$, giving $x=\ln\left(y+\sqrt{y^2-1}\right)$.

So $\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right)$ for $x\ge1$.

**Answer.** a) Proved; b) $\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right)$.
:::

## Mini test

:::quiz
::mc NB
The range of $y=\arcsin x$ is
A. $[-1, 1]$.
B. $[0, \pi]$.
C. $\left[-\dfrac\pi2, \dfrac\pi2\right]$.
D. $\left(-\dfrac\pi2, \dfrac\pi2\right)$.
::key C
$\arcsin$ is the inverse of $\sin$ restricted to $\left[-\frac\pi2, \frac\pi2\right]$. Option A is the domain; option B is the range of $\arccos$.

::mc TH
The value of $\arccos\left(-\dfrac{\sqrt3}{2}\right)$ is
A. $-\dfrac\pi6$.
B. $\dfrac{5\pi}{6}$.
C. $\dfrac{2\pi}{3}$.
D. $\dfrac\pi6$.
::key B
We need the angle in $[0, \pi]$ whose cosine is $-\frac{\sqrt3}{2}$, which is $\frac{5\pi}{6}$. Option A is impossible, since $\arccos$ never takes negative values.

::mc TH
Let $f(x)=2x+3$ and $g(x)=x^2$. The value of $(g\circ f)(1)$ is
A. $5$.
B. $11$.
C. $16$.
D. $25$.
::key D
$(g\circ f)(1)=g\big(f(1)\big)=g(5)=25$. Option A is $(f\circ g)(1)=f(1)=5$, the composition in the opposite order.

::mc VD
The inverse of $f(x)=e^{2x}-1$, $f:\mathbb{R}\to(-1, +\infty)$, is
A. $f^{-1}(x)=\dfrac12\ln(x+1)$.
B. $f^{-1}(x)=\ln(2x+1)$.
C. $f^{-1}(x)=2\ln(x+1)$.
D. $f^{-1}(x)=\dfrac12\ln x+1$.
::key A
From $y=e^{2x}-1$ we get $e^{2x}=y+1$, so $x=\frac12\ln(y+1)$.

::tf NB TH TH VD
Let $f(x)=\arctan x$. Decide whether each statement is true or false.
a) The domain of $f$ is $\mathbb{R}$.
b) The range of $f$ is $\left[-\dfrac\pi2, \dfrac\pi2\right]$.
c) $f$ is an odd function.
d) $\arctan\left(\tan\dfrac{3\pi}{4}\right)=\dfrac{3\pi}{4}$.
::key T F T F
a) True. b) False: the range is the open interval $\left(-\frac\pi2, \frac\pi2\right)$, because $\tan$ is undefined at $\pm\frac\pi2$. c) True: $\arctan(-x)=-\arctan x$. d) False: $\tan\frac{3\pi}{4}=-1$, so the result is $-\frac\pi4$.

::sa TH
Work out the value of $4\sin\left(\arccos0.6\right)$.
::key 3.2
$\arccos0.6\in[0, \pi]$, so its sine is non-negative and equals $\sqrt{1-0.36}=0.8$. Hence the expression equals $4\cdot0.8=3.2$.

::sa VD
The chain across a car park entrance hangs between two posts $20$ m apart and has the shape $y=25\cosh\dfrac{x}{25}$ for $x\in[-10, 10]$ (in metres). How many metres does the chain sag below its points of support (give your answer to 2 decimal places)?
::key 2.03
The sag is $25\cosh0.4-25\cosh0=25(\cosh0.4-1)\approx25\cdot0.081072\approx2.03$ m.
:::
