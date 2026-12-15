---
title: Trigonometry
slug: trigonometry-grade-11
grade: 11
chapter: trig-functions
description: Trigonometric angles, formulas, functions and basic equations in one summary, with 8 problem types worked in full and 10 practice exercises.
minutes: 150
---

:::goals
- Convert between degrees and radians, find arc lengths and locate the point that represents a trigonometric angle.
- Find trigonometric values using the table of special values, the signs by quadrant, the basic identities and related angles.
- Use the addition, double-angle, product-to-sum and sum-to-product formulas to evaluate, simplify and prove.
- Find the domain, parity, period and range of trigonometric functions.
- Solve basic trigonometric equations and equations that reduce to them, and pick out the solutions in a given interval.
- Solve real-life problems about oscillations, observation wheels and day length.
:::

A cabin on an observation wheel goes up and comes down, a pendulum swings back and forth, summer days grow long and then shorten towards winter. Repeating motions like these are described by the trigonometric functions. This chapter stretches what you know about sine and cosine of an angle in a triangle into a tool for any angle at all, and then uses it to answer questions such as "for how long is the cabin above $46$ m?". It is also the groundwork for derivatives and integrals in later years.

Start with the key facts, and whenever something feels hazy, open the matching Lemonmath lesson again. Then work through the types one at a time: read the method, try each example on paper yourself and only then compare with the solution. In the practice section, give each exercise your best effort before opening the hint, and open the solution only once you have an answer of your own. With equations, get into the habit of checking one solution on your calculator.

## Key facts

### Trigonometric angles and their measures

:::definition Trigonometric angle
Take two rays $Ou$ and $Ov$. A ray $Om$ turning about $O$ from position $Ou$ to position $Ov$ in a fixed direction forms the trigonometric angle $(Ou, Ov)$, with initial ray $Ou$ and terminal ray $Ov$. Anticlockwise is the positive direction. If one measure of $(Ou, Ov)$ is $\alpha$, then every measure of it has the form $\alpha+k2\pi$ (or $\alpha^\circ+k360^\circ$), $k\in\mathbb Z$.
:::

**Chasles' relation.** If the angle $(Ou, Ov)$ has measure $a$ and the angle $(Ov, Ow)$ has measure $b$, then the angle $(Ou, Ow)$ has measure $a+b+k2\pi$, $k\in\mathbb Z$.

:::definition Radian
A central angle that cuts off an arc as long as the radius measures $1$ radian. Since $180^\circ=\pi$ rad, we get $1^\circ=\dfrac\pi{180}$ rad and $1$ rad $=\left(\dfrac{180}{\pi}\right)^\circ\approx57.3^\circ$.
:::

An arc of a circle of radius $R$ with central angle $\alpha$ (in radians) has length $l=R\alpha$. This tidy formula is the reason we use radians; an angle given in degrees must be converted to radians first.

| Degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
|---|---|---|---|---|---|---|---|---|
| Radians | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ | $\dfrac{2\pi}3$ | $\dfrac{3\pi}4$ | $\dfrac{5\pi}6$ | $\pi$ |

### Trigonometric values of an angle

:::definition Trigonometric values
On the unit circle (centre $O$, radius $1$, anticlockwise as the positive direction, starting point $A(1, 0)$), let $M(x_M, y_M)$ be the point representing the trigonometric angle $\alpha$. Then
$$\cos\alpha=x_M,\qquad \sin\alpha=y_M,\qquad \tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}\ (\cos\alpha\neq0),\qquad \cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}\ (\sin\alpha\neq0).$$
:::

- $-1\le\sin\alpha\le1$ and $-1\le\cos\alpha\le1$ for every $\alpha$.
- $\tan\alpha$ is defined when $\alpha\neq\dfrac\pi2+k\pi$; $\cot\alpha$ is defined when $\alpha\neq k\pi$ ($k\in\mathbb Z$).
- $\sin(\alpha+k2\pi)=\sin\alpha$, $\cos(\alpha+k2\pi)=\cos\alpha$, $\tan(\alpha+k\pi)=\tan\alpha$, $\cot(\alpha+k\pi)=\cot\alpha$.

The sign of $\cos\alpha$ is the sign of the $x$-coordinate of $M$, and the sign of $\sin\alpha$ is the sign of its $y$-coordinate:

| Quadrant containing $M$ | I | II | III | IV |
|---|---|---|---|---|
| $\sin\alpha$ | $+$ | $+$ | $-$ | $-$ |
| $\cos\alpha$ | $+$ | $-$ | $-$ | $+$ |
| $\tan\alpha$, $\cot\alpha$ | $+$ | $-$ | $+$ | $-$ |

| $\alpha$ | $0$ | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ |
|---|---|---|---|---|---|
| $\sin\alpha$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}2$ | $\dfrac{\sqrt3}2$ | $1$ |
| $\cos\alpha$ | $1$ | $\dfrac{\sqrt3}2$ | $\dfrac{\sqrt2}2$ | $\dfrac12$ | $0$ |
| $\tan\alpha$ | $0$ | $\dfrac{\sqrt3}3$ | $1$ | $\sqrt3$ | undefined |
| $\cot\alpha$ | undefined | $\sqrt3$ | $1$ | $\dfrac{\sqrt3}3$ | $0$ |

:::theorem Basic trigonometric identities
For every $\alpha$ for which the expressions are defined:
$$\sin^2\alpha+\cos^2\alpha=1,\qquad \tan\alpha\cdot\cot\alpha=1,\qquad 1+\tan^2\alpha=\dfrac1{\cos^2\alpha},\qquad 1+\cot^2\alpha=\dfrac1{\sin^2\alpha}.$$
:::

The first identity comes from the fact that $M(\cos\alpha, \sin\alpha)$ lies on the circle $x^2+y^2=1$; dividing both sides by $\cos^2\alpha$ or by $\sin^2\alpha$ gives the last two.

:::theorem Trigonometric values of related angles
- Opposite angles: $\sin(-\alpha)=-\sin\alpha$, $\cos(-\alpha)=\cos\alpha$, $\tan(-\alpha)=-\tan\alpha$, $\cot(-\alpha)=-\cot\alpha$.
- Supplementary angles: $\sin(\pi-\alpha)=\sin\alpha$, $\cos(\pi-\alpha)=-\cos\alpha$, $\tan(\pi-\alpha)=-\tan\alpha$, $\cot(\pi-\alpha)=-\cot\alpha$.
- Angles differing by $\pi$: $\sin(\pi+\alpha)=-\sin\alpha$, $\cos(\pi+\alpha)=-\cos\alpha$, $\tan(\pi+\alpha)=\tan\alpha$, $\cot(\pi+\alpha)=\cot\alpha$.
- Complementary angles: $\sin\left(\dfrac\pi2-\alpha\right)=\cos\alpha$, $\cos\left(\dfrac\pi2-\alpha\right)=\sin\alpha$, $\tan\left(\dfrac\pi2-\alpha\right)=\cot\alpha$, $\cot\left(\dfrac\pi2-\alpha\right)=\tan\alpha$.
:::

Each line is a reflection of the point $M$: in the $x$-axis (opposite angles), the $y$-axis (supplementary angles), the origin $O$ (angles differing by $\pi$) or the line $y=x$ (complementary angles).

### Trigonometric formulas

:::theorem Addition formulas
$$\begin{aligned}\cos(a\pm b)&=\cos a\cos b\mp\sin a\sin b,\\ \sin(a\pm b)&=\sin a\cos b\pm\cos a\sin b,\\ \tan(a\pm b)&=\dfrac{\tan a\pm\tan b}{1\mp\tan a\tan b}\quad(\text{when the expressions are defined}).\end{aligned}$$
:::

:::theorem Double-angle and power-reduction formulas
$$\sin2a=2\sin a\cos a,\qquad \cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a,\qquad \tan2a=\dfrac{2\tan a}{1-\tan^2a},$$
$$\cos^2a=\dfrac{1+\cos2a}2,\qquad \sin^2a=\dfrac{1-\cos2a}2.$$
:::

:::theorem Product-to-sum formulas
$$\begin{aligned}\cos a\cos b&=\dfrac12\left[\cos(a-b)+\cos(a+b)\right],\\ \sin a\sin b&=\dfrac12\left[\cos(a-b)-\cos(a+b)\right],\\ \sin a\cos b&=\dfrac12\left[\sin(a-b)+\sin(a+b)\right].\end{aligned}$$
:::

:::theorem Sum-to-product formulas
$$\begin{aligned}\cos u+\cos v&=2\cos\dfrac{u+v}2\cos\dfrac{u-v}2, & \cos u-\cos v&=-2\sin\dfrac{u+v}2\sin\dfrac{u-v}2,\\ \sin u+\sin v&=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2, & \sin u-\sin v&=2\cos\dfrac{u+v}2\sin\dfrac{u-v}2.\end{aligned}$$
:::

You only need to know the addition formulas well: put $b=a$ to get the double-angle formulas; add or subtract two addition formulas to get the product-to-sum formulas; read those backwards with $u=a+b$, $v=a-b$ to get the sum-to-product formulas.

### Trigonometric functions

:::definition Periodic function
A function $y=f(x)$ with domain $D$ is periodic if there is a number $T>0$ such that for every $x\in D$ we have $x\pm T\in D$ and $f(x+T)=f(x)$. The smallest such positive $T$ (if it exists) is the period of the function.
:::

| | $y=\sin x$ | $y=\cos x$ | $y=\tan x$ | $y=\cot x$ |
|---|---|---|---|---|
| Domain | $\mathbb R$ | $\mathbb R$ | $x\neq\dfrac\pi2+k\pi$ | $x\neq k\pi$ |
| Range | $[-1, 1]$ | $[-1, 1]$ | $\mathbb R$ | $\mathbb R$ |
| Even or odd | odd | even | odd | odd |
| Period | $2\pi$ | $2\pi$ | $\pi$ | $\pi$ |
| Increasing on | $\left(-\dfrac\pi2+k2\pi, \dfrac\pi2+k2\pi\right)$ | $(-\pi+k2\pi, k2\pi)$ | $\left(-\dfrac\pi2+k\pi, \dfrac\pi2+k\pi\right)$ | nowhere |
| Decreasing on | $\left(\dfrac\pi2+k2\pi, \dfrac{3\pi}2+k2\pi\right)$ | $(k2\pi, \pi+k2\pi)$ | nowhere | $(k\pi, \pi+k\pi)$ |

**The graphs in words.** On $[0, 2\pi]$ the graph of $y=\sin x$ passes through $(0, 0)$, $\left(\dfrac\pi2, 1\right)$, $(\pi, 0)$, $\left(\dfrac{3\pi}2, -1\right)$, $(2\pi, 0)$, like one wave. The graph of $y=\cos x$ has the same shape shifted $\dfrac\pi2$ to the left (because $\cos x=\sin\left(x+\dfrac\pi2\right)$). The graph of $y=\tan x$ is made of rising branches between consecutive vertical asymptotes $x=\dfrac\pi2+k\pi$; the graph of $y=\cot x$ is made of falling branches between the asymptotes $x=k\pi$. The graph of an odd function is symmetric about the origin $O$, and the graph of an even function is symmetric about the $y$-axis.

:::theorem Period and range of the extended forms
For $a\neq0$, $b\neq0$: the functions $y=a\sin(bx+c)+d$ and $y=a\cos(bx+c)+d$ are periodic with period $T=\dfrac{2\pi}{|b|}$ and have range $[d-|a|, d+|a|]$. The functions $y=\tan(bx+c)$ and $y=\cot(bx+c)$ are periodic with period $\dfrac\pi{|b|}$.
:::

Why? When $x$ increases by $\dfrac{2\pi}{|b|}$, the quantity $bx+c$ changes by exactly $2\pi$, so the values of sine and cosine repeat.

### Basic trigonometric equations

:::theorem Solution formulas ($k\in\mathbb Z$)
- $\sin x=m$: no solution if $|m|>1$; if $|m|\le1$ and $\sin\alpha=m$, then $x=\alpha+k2\pi$ or $x=\pi-\alpha+k2\pi$.
- $\cos x=m$: no solution if $|m|>1$; if $|m|\le1$ and $\cos\alpha=m$, then $x=\alpha+k2\pi$ or $x=-\alpha+k2\pi$.
- $\tan x=m$ (any $m$): if $\tan\alpha=m$, then $x=\alpha+k\pi$.
- $\cot x=m$ (any $m$): if $\cot\alpha=m$, then $x=\alpha+k\pi$.
- Special cases: $\sin x=0\Leftrightarrow x=k\pi$; $\sin x=\pm1\Leftrightarrow x=\pm\dfrac\pi2+k2\pi$; $\cos x=0\Leftrightarrow x=\dfrac\pi2+k\pi$; $\cos x=1\Leftrightarrow x=k2\pi$; $\cos x=-1\Leftrightarrow x=\pi+k2\pi$.
:::

More generally, with $u$ and $v$ expressions in $x$:
$$\sin u=\sin v\Leftrightarrow\left[\begin{aligned}u&=v+k2\pi\\ u&=\pi-v+k2\pi\end{aligned}\right.,\qquad \cos u=\cos v\Leftrightarrow\left[\begin{aligned}u&=v+k2\pi\\ u&=-v+k2\pi\end{aligned}\right.,$$
and $\tan u=\tan v\Leftrightarrow u=v+k\pi$ (when $\tan u$ and $\tan v$ are defined). When a problem uses degrees, replace $\pi$ by $180^\circ$ and $2\pi$ by $360^\circ$; never mix degrees and radians in one formula.

## Common problem types

### Type 1. Converting units, arc length, measures of trigonometric angles

**Method.**
1. Degrees to radians: multiply by $\dfrac\pi{180}$; radians to degrees: multiply by $\dfrac{180}{\pi}$ (that is, replace $\pi$ by $180^\circ$).
2. Arc length: $l=R\alpha$ with $\alpha$ in radians.
3. To find the point representing an angle $\beta$, add or subtract a multiple of $2\pi$ to bring $\beta$ into $[0, 2\pi)$.

:::example Converting units, arc length and quadrants
a) Convert $108^\circ$ to radians and convert $\dfrac{7\pi}{12}$ to degrees.

b) A wheel of radius $30$ cm turns about its axle through an angle of $150^\circ$. Find the distance travelled by a point on the rim of the wheel.

c) In which quadrant is the point representing the trigonometric angle of measure $-\dfrac{25\pi}6$?

**Solution.**
a) We have $108^\circ=108\cdot\dfrac\pi{180}=\dfrac{3\pi}5$ and $\dfrac{7\pi}{12}=\dfrac{7\cdot180^\circ}{12}=105^\circ$.

b) In radians, $150^\circ=\dfrac{5\pi}6$. A point on the rim travels along an arc of a circle of radius $R=30$ cm, so the distance is
$$l=R\alpha=30\cdot\dfrac{5\pi}6=25\pi\approx78.54\ \text{(cm)}.$$

c) We have $-\dfrac{25\pi}6+3\cdot2\pi=\dfrac{11\pi}6$, so the angle $-\dfrac{25\pi}6$ is represented by the same point as the angle $\dfrac{11\pi}6$. Since $\dfrac{3\pi}2<\dfrac{11\pi}6<2\pi$, this point lies in quadrant IV.

So $108^\circ=\dfrac{3\pi}5$ and $\dfrac{7\pi}{12}=105^\circ$; a point on the rim travels $25\pi\approx78.54$ cm; the angle $-\dfrac{25\pi}6$ is represented by a point in quadrant IV.
:::

### Type 2. Finding trigonometric values and simplifying with related angles

**Method.**
1. Remove multiples of $2\pi$ (for sine and cosine) or of $\pi$ (for tangent and cotangent), then use related angles to reach a special angle.
2. Given one trigonometric value: use a basic identity to find the square of the value you want, then choose the sign from the quadrant.

:::example Large angles and a simplification
a) Find $\cos\dfrac{17\pi}3$ and $\sin\left(-\dfrac{29\pi}6\right)$.

b) Simplify $A=\sin(\pi+x)+\cos\left(\dfrac\pi2-x\right)+\cot(\pi-x)\tan x$ (for $x$ such that the expression is defined).

**Solution.**
a) We have $\dfrac{17\pi}3=6\pi-\dfrac\pi3$, so $\cos\dfrac{17\pi}3=\cos\left(-\dfrac\pi3\right)=\cos\dfrac\pi3=\dfrac12$.

We have $-\dfrac{29\pi}6=-6\pi+\dfrac{7\pi}6$ and $\dfrac{7\pi}6=\pi+\dfrac\pi6$, so $\sin\left(-\dfrac{29\pi}6\right)=\sin\left(\pi+\dfrac\pi6\right)=-\sin\dfrac\pi6=-\dfrac12$.

b) By the related-angle formulas, $\sin(\pi+x)=-\sin x$, $\cos\left(\dfrac\pi2-x\right)=\sin x$ and $\cot(\pi-x)=-\cot x$. Therefore
$$A=-\sin x+\sin x-\cot x\tan x=-1.$$

So $\cos\dfrac{17\pi}3=\dfrac12$, $\sin\left(-\dfrac{29\pi}6\right)=-\dfrac12$ and $A=-1$.
:::

:::example Given $\tan\alpha$, find the other values
Let $\tan\alpha=-2$ with $\dfrac\pi2<\alpha<\pi$.

a) Find $\cos\alpha$, $\sin\alpha$ and $\cot\alpha$.

b) Find $P=\dfrac{2\sin\alpha+\cos\alpha}{\sin\alpha-3\cos\alpha}$.

**Solution.**
a) We have $\cot\alpha=\dfrac1{\tan\alpha}=-\dfrac12$.

From $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$ we get $\cos^2\alpha=\dfrac1{1+4}=\dfrac15$. Since $\dfrac\pi2<\alpha<\pi$, $\cos\alpha<0$, hence $\cos\alpha=-\dfrac1{\sqrt5}=-\dfrac{\sqrt5}5$.

Then $\sin\alpha=\tan\alpha\cdot\cos\alpha=(-2)\cdot\left(-\dfrac{\sqrt5}5\right)=\dfrac{2\sqrt5}5$ (positive, as it should be in quadrant II).

b) Since $\cos\alpha\neq0$, divide the numerator and the denominator by $\cos\alpha$:
$$P=\dfrac{2\tan\alpha+1}{\tan\alpha-3}=\dfrac{-4+1}{-2-3}=\dfrac35.$$

So $\cos\alpha=-\dfrac{\sqrt5}5$, $\sin\alpha=\dfrac{2\sqrt5}5$, $\cot\alpha=-\dfrac12$ and $P=\dfrac35$.
:::

:::warning Forgetting to choose the sign
The identity $\sin^2\alpha+\cos^2\alpha=1$ only gives you a square. Write one clear sentence choosing the sign from the quadrant; many students lose marks by leaving $\cos\alpha=\dfrac{\sqrt5}5$ when $\alpha$ is obtuse.
:::

### Type 3. Using the addition, double-angle and transformation formulas

**Method.**
1. Split the angle into a sum or difference of special angles ($\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$, ...) and use an addition formula; for a doubled angle or a square, use the double-angle or power-reduction formulas.
2. Turn a product of sines and cosines into a sum; turn a sum of two sines (two cosines) into a product to simplify.

:::example Values from a given value
Let $\sin a=\dfrac35$ with $0<a<\dfrac\pi2$. Find $\sin2a$, $\cos2a$ and $\cos\left(a+\dfrac\pi3\right)$.

**Solution.**
Since $0<a<\dfrac\pi2$, $\cos a>0$, so $\cos a=\sqrt{1-\dfrac9{25}}=\dfrac45$.

By the double-angle formulas:
$$\sin2a=2\sin a\cos a=2\cdot\dfrac35\cdot\dfrac45=\dfrac{24}{25},\qquad \cos2a=1-2\sin^2a=1-\dfrac{18}{25}=\dfrac7{25}.$$

By the addition formula:
$$\cos\left(a+\dfrac\pi3\right)=\cos a\cos\dfrac\pi3-\sin a\sin\dfrac\pi3=\dfrac45\cdot\dfrac12-\dfrac35\cdot\dfrac{\sqrt3}2=\dfrac{4-3\sqrt3}{10}.$$

So $\sin2a=\dfrac{24}{25}$, $\cos2a=\dfrac7{25}$ and $\cos\left(a+\dfrac\pi3\right)=\dfrac{4-3\sqrt3}{10}$.
:::

:::example Products and sums
a) Find $\cos75^\circ\cos15^\circ$.

b) Prove that $\dfrac{\sin3x+\sin x}{\cos3x+\cos x}=\tan2x$ for every $x$ for which both sides are defined.

**Solution.**
a) By the product-to-sum formula:
$$\cos75^\circ\cos15^\circ=\dfrac12\left[\cos60^\circ+\cos90^\circ\right]=\dfrac12\left(\dfrac12+0\right)=\dfrac14.$$

b) Turn the numerator and the denominator into products:
$$\sin3x+\sin x=2\sin2x\cos x,\qquad \cos3x+\cos x=2\cos2x\cos x.$$
When both sides are defined, $\cos2x\cos x\neq0$, so
$$\dfrac{\sin3x+\sin x}{\cos3x+\cos x}=\dfrac{2\sin2x\cos x}{2\cos2x\cos x}=\dfrac{\sin2x}{\cos2x}=\tan2x.$$

So $\cos75^\circ\cos15^\circ=\dfrac14$, and the identity in part b) is proved.
:::

### Type 4. Domain, parity and period of trigonometric functions

**Method.**
1. Domain: denominators are non-zero; the argument of $\tan$ is not $\dfrac\pi2+k\pi$; the argument of $\cot$ is not $k\pi$.
2. Parity: check that the domain is symmetric ($x\in D\Rightarrow -x\in D$), then compare $f(-x)$ with $f(x)$.
3. Period: use $T=\dfrac{2\pi}{|b|}$ (sine, cosine) or $T=\dfrac\pi{|b|}$ (tangent, cotangent).

:::example Domain, parity and period
a) Find the domain of $y=\tan\left(2x-\dfrac\pi3\right)$.

b) Decide whether each of the functions $f(x)=\sin x\cos2x$ and $g(x)=\sin^2x+\cos x$ is even or odd.

c) Find the period of each of the functions $y=3\sin(2x+1)$ and $y=\tan\dfrac{x}3$.

**Solution.**
a) The function is defined when $2x-\dfrac\pi3\neq\dfrac\pi2+k\pi$, that is $2x\neq\dfrac{5\pi}6+k\pi$, or $x\neq\dfrac{5\pi}{12}+k\dfrac\pi2$ ($k\in\mathbb Z$).

b) Both functions have domain $\mathbb R$, which is symmetric. For every $x\in\mathbb R$:
$$f(-x)=\sin(-x)\cos(-2x)=-\sin x\cos2x=-f(x),\qquad g(-x)=(-\sin x)^2+\cos x=g(x).$$
Hence $f$ is odd and $g$ is even.

c) The function $y=3\sin(2x+1)$ has $b=2$, so its period is $\dfrac{2\pi}2=\pi$. The function $y=\tan\dfrac{x}3$ has $b=\dfrac13$, so its period is $\dfrac\pi{1/3}=3\pi$.

So the domain in part a) is $D=\mathbb R\setminus\left\{\dfrac{5\pi}{12}+k\dfrac\pi2 \mid k\in\mathbb Z\right\}$; $f$ is odd and $g$ is even; the functions in part c) have periods $\pi$ and $3\pi$ respectively.
:::

### Type 5. Range, greatest and least values

**Method.**
1. Start from $-1\le\sin u\le1$, $-1\le\cos u\le1$ (or $0\le\sin^2u\le1$) and multiply and add step by step to bound $y$.
2. For $y=a\sin x+b\cos x$, use an addition formula to write it as a single function $\sqrt{a^2+b^2}\sin(x+\varphi)$.
3. Always show an $x$ at which equality holds before stating the greatest or least value.

:::example The range of $y=\sin x+\sqrt3\cos x$
Find the range of the function $y=\sin x+\sqrt3\cos x$.

**Solution.**
We have
$$y=2\left(\dfrac12\sin x+\dfrac{\sqrt3}2\cos x\right)=2\left(\sin x\cos\dfrac\pi3+\cos x\sin\dfrac\pi3\right)=2\sin\left(x+\dfrac\pi3\right).$$
Since $\sin\left(x+\dfrac\pi3\right)$ takes every value in $[-1, 1]$, $y$ takes every value in $[-2, 2]$; for instance $y=2$ when $x=\dfrac\pi6$ and $y=-2$ when $x=-\dfrac{5\pi}6$.

So the range of the function is $[-2, 2]$; its greatest value is $2$ and its least value is $-2$.
:::

### Type 6. Basic trigonometric equations

**Method.**
1. Bring the equation to the form $\sin u=m$, $\cos u=m$, $\tan u=m$ or $\cot u=m$; for sine and cosine check that $|m|\le1$.
2. Write $m$ as a trigonometric value of some angle $\alpha$ (a special angle, or one from the calculator).
3. Apply the solution formula to $u$, then solve for $x$: remember to divide the $k2\pi$ (or $k\pi$) term by the coefficient of $x$ as well.

:::example Solving basic trigonometric equations
Solve the following equations:

a) $2\cos\left(2x-\dfrac\pi4\right)+\sqrt2=0$;

b) $\cot3x=-1$;

c) $\sin x=\dfrac13$.

**Solution.**
a) The equation is equivalent to $\cos\left(2x-\dfrac\pi4\right)=-\dfrac{\sqrt2}2=\cos\dfrac{3\pi}4$. Hence
$$\left[\begin{aligned}2x-\dfrac\pi4&=\dfrac{3\pi}4+k2\pi\\ 2x-\dfrac\pi4&=-\dfrac{3\pi}4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}2x&=\pi+k2\pi\\ 2x&=-\dfrac\pi2+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi2+k\pi\\ x&=-\dfrac\pi4+k\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

b) Condition: $\sin3x\neq0$. We have $-1=\cot\dfrac{3\pi}4$, so $3x=\dfrac{3\pi}4+k\pi$, that is $x=\dfrac\pi4+k\dfrac\pi3$ ($k\in\mathbb Z$); these values satisfy the condition, since $\cot3x=-1$ is defined there.

c) Since $\left|\dfrac13\right|\le1$, there is an angle $\alpha$ with $\sin\alpha=\dfrac13$ (the calculator gives $\alpha\approx0.3398$ rad, about $19.47^\circ$). Then $x=\alpha+k2\pi$ or $x=\pi-\alpha+k2\pi$ ($k\in\mathbb Z$).

So a) $x=\dfrac\pi2+k\pi$, $x=-\dfrac\pi4+k\pi$; b) $x=\dfrac\pi4+k\dfrac\pi3$; c) $x=\alpha+k2\pi$, $x=\pi-\alpha+k2\pi$ with $\sin\alpha=\dfrac13$ ($k\in\mathbb Z$).
:::

:::warning Mixing up the formulas for sine and cosine
For $\cos x=\cos\alpha$ the two families are $\pm\alpha+k2\pi$, not $\pi-\alpha+k2\pi$. A second common slip: solving $2x=\pi+k2\pi$ and writing $x=\dfrac\pi2+k2\pi$, forgetting to divide $k2\pi$ by $2$. Checking with $k=1$ shows at once that solutions have gone missing.
:::

### Type 7. Equations that reduce to basic ones; solutions in an interval

**Method.**
1. Use a formula (double angle, addition, sum-to-product, complementary angles) to reach the form $\sin u=\sin v$, $\cos u=\cos v$ or a product $A\cdot B=0$.
2. A quadratic in one trigonometric function: put $t=\sin x$ (or $\cos x$), with the condition $-1\le t\le1$.
3. Solutions in an interval: substitute each family into the condition, solve for $k$ and pick the integer values of $k$.

:::example Reducing to a product and to $\cos u=\cos v$
Solve the following equations:

a) $\sin2x=\cos x$;

b) $\cos3x=\cos\left(x+\dfrac\pi4\right)$.

**Solution.**
a) Using the double-angle formula, the equation becomes $2\sin x\cos x-\cos x=0$, that is
$$\cos x(2\sin x-1)=0\Leftrightarrow\left[\begin{aligned}&\cos x=0\\ &\sin x=\dfrac12\end{aligned}\right..$$
From $\cos x=0$ we get $x=\dfrac\pi2+k\pi$. From $\sin x=\dfrac12=\sin\dfrac\pi6$ we get $x=\dfrac\pi6+k2\pi$ or $x=\dfrac{5\pi}6+k2\pi$.

b) By the solution formula for $\cos u=\cos v$:
$$\left[\begin{aligned}3x&=x+\dfrac\pi4+k2\pi\\ 3x&=-x-\dfrac\pi4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}2x&=\dfrac\pi4+k2\pi\\ 4x&=-\dfrac\pi4+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi8+k\pi\\ x&=-\dfrac\pi{16}+k\dfrac\pi2\end{aligned}\right..$$

So equation a) has solutions $x=\dfrac\pi2+k\pi$, $x=\dfrac\pi6+k2\pi$, $x=\dfrac{5\pi}6+k2\pi$; equation b) has solutions $x=\dfrac\pi8+k\pi$, $x=-\dfrac\pi{16}+k\dfrac\pi2$ ($k\in\mathbb Z$).
:::

:::example Solutions in a closed interval
Find the solutions in $[0, 2\pi]$ of the equation $\sin\left(2x+\dfrac\pi6\right)=\dfrac12$.

**Solution.**
Since $\dfrac12=\sin\dfrac\pi6$,
$$\left[\begin{aligned}2x+\dfrac\pi6&=\dfrac\pi6+k2\pi\\ 2x+\dfrac\pi6&=\dfrac{5\pi}6+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=k\pi\\ x&=\dfrac\pi3+k\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

For the family $x=k\pi$: $0\le k\pi\le2\pi\Leftrightarrow0\le k\le2$, so $k\in\{0, 1, 2\}$, giving $x=0$, $x=\pi$, $x=2\pi$.

For the family $x=\dfrac\pi3+k\pi$: $0\le\dfrac\pi3+k\pi\le2\pi\Leftrightarrow-\dfrac13\le k\le\dfrac53$, so $k\in\{0, 1\}$, giving $x=\dfrac\pi3$, $x=\dfrac{4\pi}3$.

So the equation has $5$ solutions in $[0, 2\pi]$: $0$, $\dfrac\pi3$, $\pi$, $\dfrac{4\pi}3$, $2\pi$.
:::

:::warning Closed or open interval?
The closed interval $[0, 2\pi]$ includes both endpoints; the open interval $(0, 2\pi)$ does not. In the example above, if the question asked for $(0, 2\pi)$, only $3$ solutions would remain. Read the brackets carefully before choosing $k$.
:::

### Type 8. Real-life problems: wheels, oscillations, day length

**Method.**
1. Read what each quantity means: the amplitude $|a|$, the mean value $d$, the period $\dfrac{2\pi}{|b|}$, the allowed time range.
2. "Greatest, least" questions use the range of sine and cosine; "when does it equal..." questions lead to a basic equation.
3. Keep only the solutions that fit the real situation, and answer with units.

:::example An oscillating object
The displacement (cm) of an oscillating object at time $t$ (seconds) is $x(t)=6\cos\left(\pi t+\dfrac\pi3\right)$, $t\ge0$.

a) Find the period of the oscillation.

b) During $0\le t\le2$, at which times is the displacement $-3$ cm?

**Solution.**
a) The function has the form $a\cos(bt+c)$ with $b=\pi$, so the period is $T=\dfrac{2\pi}{\pi}=2$ (seconds).

b) We have $x(t)=-3\Leftrightarrow\cos\left(\pi t+\dfrac\pi3\right)=-\dfrac12=\cos\dfrac{2\pi}3$, so
$$\left[\begin{aligned}\pi t+\dfrac\pi3&=\dfrac{2\pi}3+k2\pi\\ \pi t+\dfrac\pi3&=-\dfrac{2\pi}3+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}t&=\dfrac13+2k\\ t&=-1+2k\end{aligned}\right.\quad(k\in\mathbb Z).$$
With $0\le t\le2$: the first family gives $t=\dfrac13$ ($k=0$); the second gives $t=1$ ($k=1$).

So the period is $2$ seconds, and the displacement is $-3$ cm at $t=\dfrac13$ s and $t=1$ s.
:::

## Practice

### Basic

:::exercise
Let $\cos\alpha=\dfrac23$ with $-\dfrac\pi2<\alpha<0$. Find $\sin\alpha$, $\tan\alpha$ and $\cot\alpha$.

::hint
**What you need:** $\sin^2\alpha+\cos^2\alpha=1$; the sign of $\sin\alpha$ in quadrant IV.

**Steps:**
1. Find $\sin^2\alpha$, then choose the sign of $\sin\alpha$.
2. Find $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ and $\cot\alpha=\dfrac1{\tan\alpha}$.

::solution
We have $\sin^2\alpha=1-\cos^2\alpha=1-\dfrac49=\dfrac59$.

Since $-\dfrac\pi2<\alpha<0$, the point representing $\alpha$ lies in quadrant IV, so $\sin\alpha<0$ and $\sin\alpha=-\dfrac{\sqrt5}3$.

Then $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=-\dfrac{\sqrt5}3\cdot\dfrac32=-\dfrac{\sqrt5}2$ and $\cot\alpha=\dfrac1{\tan\alpha}=-\dfrac2{\sqrt5}=-\dfrac{2\sqrt5}5$.

So $\sin\alpha=-\dfrac{\sqrt5}3$, $\tan\alpha=-\dfrac{\sqrt5}2$, $\cot\alpha=-\dfrac{2\sqrt5}5$.

**Answer.** $\sin\alpha=-\dfrac{\sqrt5}3$; $\tan\alpha=-\dfrac{\sqrt5}2$; $\cot\alpha=-\dfrac{2\sqrt5}5$.
:::

:::exercise
Without a calculator, find the value of each expression:

a) $\sin\dfrac\pi{12}$;

b) $\cos^2\dfrac\pi8-\sin^2\dfrac\pi8$;

c) $\sin75^\circ+\sin15^\circ$.

::hint
**What you need:** the addition, double-angle and sum-to-product formulas.

**Steps:**
1. Write $\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$.
2. Notice that $\cos^2a-\sin^2a=\cos2a$.
3. Use $\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2$.

::solution
a) By the addition formula:
$$\sin\dfrac\pi{12}=\sin\left(\dfrac\pi3-\dfrac\pi4\right)=\dfrac{\sqrt3}2\cdot\dfrac{\sqrt2}2-\dfrac12\cdot\dfrac{\sqrt2}2=\dfrac{\sqrt6-\sqrt2}4.$$

b) By the double-angle formula: $\cos^2\dfrac\pi8-\sin^2\dfrac\pi8=\cos\dfrac\pi4=\dfrac{\sqrt2}2$.

c) By the sum-to-product formula:
$$\sin75^\circ+\sin15^\circ=2\sin45^\circ\cos30^\circ=2\cdot\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2=\dfrac{\sqrt6}2.$$

So the values are $\dfrac{\sqrt6-\sqrt2}4$, $\dfrac{\sqrt2}2$ and $\dfrac{\sqrt6}2$ respectively.

**Answer.** a) $\dfrac{\sqrt6-\sqrt2}4$; b) $\dfrac{\sqrt2}2$; c) $\dfrac{\sqrt6}2$.
:::

:::exercise
Solve the following equations:

a) $\cos x=-\dfrac12$;

b) $\sin\left(x+\dfrac\pi6\right)=1$;

c) $\sqrt3\tan2x-1=0$.

::hint
**What you need:** the solution formulas for basic trigonometric equations and the special cases.

**Steps:**
1. Write $-\dfrac12=\cos\dfrac{2\pi}3$.
2. $\sin u=1\Leftrightarrow u=\dfrac\pi2+k2\pi$.
3. Reach $\tan2x=\dfrac{\sqrt3}3=\tan\dfrac\pi6$, and remember to divide $k\pi$ by $2$ as well.

::solution
a) We have $\cos x=\cos\dfrac{2\pi}3\Leftrightarrow x=\pm\dfrac{2\pi}3+k2\pi$ ($k\in\mathbb Z$).

b) We have $\sin\left(x+\dfrac\pi6\right)=1\Leftrightarrow x+\dfrac\pi6=\dfrac\pi2+k2\pi\Leftrightarrow x=\dfrac\pi3+k2\pi$ ($k\in\mathbb Z$).

c) Condition: $\cos2x\neq0$. The equation is equivalent to $\tan2x=\dfrac1{\sqrt3}=\tan\dfrac\pi6$, so $2x=\dfrac\pi6+k\pi$, that is $x=\dfrac\pi{12}+k\dfrac\pi2$ ($k\in\mathbb Z$). These values satisfy the condition, since $\tan2x$ is defined there.

So a) $x=\pm\dfrac{2\pi}3+k2\pi$; b) $x=\dfrac\pi3+k2\pi$; c) $x=\dfrac\pi{12}+k\dfrac\pi2$ ($k\in\mathbb Z$).

**Answer.** a) $x=\pm\dfrac{2\pi}3+k2\pi$; b) $x=\dfrac\pi3+k2\pi$; c) $x=\dfrac\pi{12}+k\dfrac\pi2$.
:::

### Applying

:::exercise
a) Find the domain of $y=\dfrac{\tan x}{\cos x+1}$.

b) Find the period and the range of $y=2\sin\dfrac{x}2+1$.

::hint
**What you need:** when $\tan$ and a fraction are defined; the period $T=\dfrac{2\pi}{|b|}$ and the range $[d-|a|, d+|a|]$.

**Steps:**
1. You need both $\cos x\neq0$ and $\cos x\neq-1$.
2. Identify $a$, $b$ and $d$.

::solution
a) The function is defined when $\cos x\neq0$ (so that $\tan x$ exists) and $\cos x+1\neq0$. We have $\cos x\neq0\Leftrightarrow x\neq\dfrac\pi2+k\pi$ and $\cos x\neq-1\Leftrightarrow x\neq\pi+k2\pi$. Hence the domain is
$$D=\mathbb R\setminus\left\{\dfrac\pi2+k\pi,\ \pi+k2\pi \mid k\in\mathbb Z\right\}.$$

b) The function has the form $a\sin(bx)+d$ with $a=2$, $b=\dfrac12$, $d=1$. Its period is $T=\dfrac{2\pi}{1/2}=4\pi$. Since $-1\le\sin\dfrac{x}2\le1$, we get $-1\le y\le3$, and $y$ takes every value in $[-1, 3]$.

So a) $D=\mathbb R\setminus\left\{\dfrac\pi2+k\pi,\ \pi+k2\pi \mid k\in\mathbb Z\right\}$; b) the period is $4\pi$ and the range is $[-1, 3]$.

**Answer.** a) $x\neq\dfrac\pi2+k\pi$ and $x\neq\pi+k2\pi$; b) $T=4\pi$, range $[-1, 3]$.
:::

:::exercise
Find the greatest and least values of the function $y=4\sin^2x-4\sin x+3$.

::hint
**What you need:** if $t=\sin x$, then $-1\le t\le1$.

**Steps:**
1. Write $y=(2t-1)^2+2$ and bound $(2t-1)^2$ for $-1\le t\le1$.
2. Show an $x$ at which equality holds.

::solution
Let $t=\sin x$, with $-1\le t\le1$. Then
$$y=4t^2-4t+3=(2t-1)^2+2.$$

Since $-1\le t\le1$, we have $-3\le2t-1\le1$, so $0\le(2t-1)^2\le9$, that is $2\le y\le11$.

We have $y=2$ when $t=\dfrac12$, i.e. $\sin x=\dfrac12$, for example $x=\dfrac\pi6$. We have $y=11$ when $t=-1$, i.e. $\sin x=-1$, for example $x=-\dfrac\pi2$.

So the greatest value of the function is $11$ and the least value is $2$.

**Answer.** Greatest value $11$ (when $\sin x=-1$), least value $2$ (when $\sin x=\dfrac12$).
:::

:::exercise
Find the solutions in the open interval $(-\pi, \pi)$ of the equation $\tan\left(x-\dfrac\pi4\right)=-\sqrt3$, and find their sum.

::hint
**What you need:** $\tan u=\tan\alpha\Leftrightarrow u=\alpha+k\pi$; choosing integer $k$ from an inequality.

**Steps:**
1. Write $-\sqrt3=\tan\left(-\dfrac\pi3\right)$ and find the family of solutions.
2. Solve $-\pi<x<\pi$ for $k$.

::solution
We have $-\sqrt3=\tan\left(-\dfrac\pi3\right)$, so
$$x-\dfrac\pi4=-\dfrac\pi3+k\pi\Leftrightarrow x=-\dfrac\pi{12}+k\pi\quad(k\in\mathbb Z).$$

The condition $-\pi<-\dfrac\pi{12}+k\pi<\pi\Leftrightarrow-\dfrac{11}{12}<k<\dfrac{13}{12}$. Since $k$ is an integer, $k\in\{0, 1\}$, giving $x=-\dfrac\pi{12}$ and $x=\dfrac{11\pi}{12}$.

The sum of the two solutions is $-\dfrac\pi{12}+\dfrac{11\pi}{12}=\dfrac{10\pi}{12}=\dfrac{5\pi}6$.

So the equation has two solutions in $(-\pi, \pi)$, namely $-\dfrac\pi{12}$ and $\dfrac{11\pi}{12}$, and their sum is $\dfrac{5\pi}6$.

**Answer.** $x=-\dfrac\pi{12}$, $x=\dfrac{11\pi}{12}$; sum $\dfrac{5\pi}6$.
:::

:::exercise
Solve the following equations:

a) $2\cos^2x+\cos x-1=0$;

b) $\sin2x=\cos\left(x+\dfrac\pi6\right)$.

::hint
**What you need:** a quadratic equation in $\cos x$; $\cos v=\sin\left(\dfrac\pi2-v\right)$.

**Steps:**
1. Put $t=\cos x$ ($-1\le t\le1$) and solve the quadratic.
2. Rewrite the right-hand side as $\sin\left(\dfrac\pi3-x\right)$, then use the solution formula for $\sin u=\sin v$.

::solution
a) Let $t=\cos x$, $-1\le t\le1$. The equation becomes $2t^2+t-1=0$, with roots $t=\dfrac12$ and $t=-1$, both in $[-1, 1]$.

From $\cos x=\dfrac12=\cos\dfrac\pi3$ we get $x=\pm\dfrac\pi3+k2\pi$. From $\cos x=-1$ we get $x=\pi+k2\pi$.

b) We have $\cos\left(x+\dfrac\pi6\right)=\sin\left(\dfrac\pi2-x-\dfrac\pi6\right)=\sin\left(\dfrac\pi3-x\right)$. The equation becomes $\sin2x=\sin\left(\dfrac\pi3-x\right)$, so
$$\left[\begin{aligned}2x&=\dfrac\pi3-x+k2\pi\\ 2x&=\pi-\dfrac\pi3+x+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}x&=\dfrac\pi9+k\dfrac{2\pi}3\\ x&=\dfrac{2\pi}3+k2\pi\end{aligned}\right.\quad(k\in\mathbb Z).$$

So equation a) has solutions $x=\pm\dfrac\pi3+k2\pi$, $x=\pi+k2\pi$; equation b) has solutions $x=\dfrac\pi9+k\dfrac{2\pi}3$, $x=\dfrac{2\pi}3+k2\pi$ ($k\in\mathbb Z$).

**Answer.** a) $x=\pm\dfrac\pi3+k2\pi$, $x=\pi+k2\pi$. b) $x=\dfrac\pi9+k\dfrac{2\pi}3$, $x=\dfrac{2\pi}3+k2\pi$.
:::

:::exercise
In a certain city, the number of hours of daylight on a day in the middle of month $t$ of the year ($t\in\{1, 2, \ldots, 12\}$) is modelled by
$$d(t)=12+1.5\sin\dfrac{\pi(t-3)}6.$$

a) Which month has the longest day and which has the shortest? How many hours long is the day then?

b) In which months is $d(t)=12.75$ hours?

::hint
**What you need:** the range of $\sin$; the equation $\sin u=m$.

**Steps:**
1. $d$ is greatest when $\sin\dfrac{\pi(t-3)}6=1$ and least when it equals $-1$; keep the integers $t$ from $1$ to $12$.
2. Part b) leads to $\sin\dfrac{\pi(t-3)}6=\dfrac12$.

::solution
a) Since $-1\le\sin\dfrac{\pi(t-3)}6\le1$, we have $10.5\le d(t)\le13.5$.

$d(t)=13.5$ when $\dfrac{\pi(t-3)}6=\dfrac\pi2+k2\pi$, that is $t=6+12k$; with $1\le t\le12$ we get $t=6$.

$d(t)=10.5$ when $\dfrac{\pi(t-3)}6=-\dfrac\pi2+k2\pi$, that is $t=12k$; with $1\le t\le12$ we get $t=12$.

b) We have $d(t)=12.75\Leftrightarrow\sin\dfrac{\pi(t-3)}6=\dfrac12=\sin\dfrac\pi6$, so
$$\left[\begin{aligned}\dfrac{\pi(t-3)}6&=\dfrac\pi6+k2\pi\\ \dfrac{\pi(t-3)}6&=\dfrac{5\pi}6+k2\pi\end{aligned}\right.\Leftrightarrow\left[\begin{aligned}t&=4+12k\\ t&=8+12k\end{aligned}\right.\quad(k\in\mathbb Z).$$
With $1\le t\le12$ we get $t=4$ and $t=8$.

So month 6 has the longest day ($13.5$ hours) and month 12 the shortest ($10.5$ hours); $d(t)=12.75$ hours in months 4 and 8.

**Answer.** a) Month 6: $13.5$ hours; month 12: $10.5$ hours. b) Months 4 and 8.
:::

### Challenge

:::exercise
An observation wheel turns at a steady rate, one revolution every $20$ minutes. The height (metres) of a cabin $t$ minutes after it is at its lowest point is
$$h(t)=32-28\cos\dfrac{\pi t}{10},\qquad 0\le t\le20.$$
During this revolution, for how long in total is the cabin higher than $46$ m?

::hint
**What you need:** the equation $\cos u=m$; $\cos$ is decreasing on $[0, \pi]$ and increasing on $[\pi, 2\pi]$.

**Steps:**
1. Solve $h(t)=46$ for $0\le t\le20$.
2. Use how $h$ increases or decreases on $[0, 10]$ and $[10, 20]$ to find when $h(t)>46$.

::solution
Let $u=\dfrac{\pi t}{10}$; when $0\le t\le20$, $0\le u\le2\pi$.

We have $h(t)=46\Leftrightarrow\cos u=\dfrac{32-46}{28}=-\dfrac12$. On $[0, 2\pi]$ this equation has two solutions, $u=\dfrac{2\pi}3$ and $u=\dfrac{4\pi}3$, corresponding to $t=\dfrac{20}3$ and $t=\dfrac{40}3$.

On $[0, \pi]$ (that is $0\le t\le10$), $\cos u$ is decreasing, so $h$ is increasing: the cabin rises from $4$ m to $60$ m. On $[\pi, 2\pi]$ (that is $10\le t\le20$), $\cos u$ is increasing, so $h$ is decreasing: the cabin comes down. Hence $h(t)>46$ exactly when $\dfrac{20}3<t<\dfrac{40}3$.

The time spent above $46$ m is $\dfrac{40}3-\dfrac{20}3=\dfrac{20}3$ minutes, that is $6$ minutes $40$ seconds.

So during one revolution the cabin is higher than $46$ m for $\dfrac{20}3$ minutes ($6$ minutes $40$ seconds).

**Answer.** $\dfrac{20}3$ minutes ($6$ minutes $40$ seconds).
:::

:::exercise
Find all the solutions in $[0, \pi]$ of the equation $\sin x+\sin3x=\sin2x$, and find their sum.

::hint
**What you need:** $\sin u+\sin v=2\sin\dfrac{u+v}2\cos\dfrac{u-v}2$; product equations.

**Steps:**
1. Turn the left-hand side into $2\sin2x\cos x$ and take out the common factor $\sin2x$.
2. Solve $\sin2x=0$ and $\cos x=\dfrac12$, keep the solutions in $[0, \pi]$ and do not count any twice.

::solution
By the sum-to-product formula, $\sin3x+\sin x=2\sin2x\cos x$. The equation becomes
$$2\sin2x\cos x-\sin2x=0\Leftrightarrow\sin2x(2\cos x-1)=0\Leftrightarrow\left[\begin{aligned}&\sin2x=0\\ &\cos x=\dfrac12\end{aligned}\right..$$

From $\sin2x=0$: $2x=k\pi$, that is $x=k\dfrac\pi2$. The condition $0\le k\dfrac\pi2\le\pi\Leftrightarrow0\le k\le2$ gives $x=0$, $x=\dfrac\pi2$, $x=\pi$.

From $\cos x=\dfrac12$: $x=\pm\dfrac\pi3+k2\pi$. In $[0, \pi]$ there is only $x=\dfrac\pi3$ (the family $-\dfrac\pi3+k2\pi$ has no value in this interval). This value is different from the three solutions above.

The sum of the solutions is $0+\dfrac\pi3+\dfrac\pi2+\pi=\dfrac{11\pi}6$.

So the equation has $4$ solutions in $[0, \pi]$, namely $0$, $\dfrac\pi3$, $\dfrac\pi2$, $\pi$, and their sum is $\dfrac{11\pi}6$.

**Answer.** $0$; $\dfrac\pi3$; $\dfrac\pi2$; $\pi$; sum $\dfrac{11\pi}6$.
:::

## A last word

The whole chapter grows from one point $M$ moving round the unit circle: its $x$-coordinate is the cosine, its $y$-coordinate is the sine, and after one full turn everything repeats. When a formula will not stay in your head or an equation looks strange, go back to that picture and ask yourself where $M$ is. If any part still feels shaky, revisit [Trigonometric values of angles](lesson:angle-trig-values), [Trigonometric formulas](lesson:trig-formulas), [Trigonometric functions](lesson:trig-function-graphs) and [Basic trigonometric equations](lesson:basic-trig-equations). Solve a few equations each day, check a solution on your calculator, and you will find that a question like "for how long is the cabin above $46$ m?" becomes routine.
