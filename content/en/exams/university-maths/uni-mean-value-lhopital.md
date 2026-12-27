---
title: The mean value theorems and L'Hôpital's rule
description: The theorems of Fermat, Rolle, Lagrange and Cauchy, using them to prove roots and inequalities, then L'Hôpital's rule for every indeterminate form.
minutes: 50
---

:::goals
- State the theorems of Fermat, Rolle, Lagrange and Cauchy, and see what they mean geometrically.
- Use Rolle's theorem to prove that an equation has a root, or exactly one root.
- Use Lagrange's theorem to prove inequalities.
- Find limits with L'Hôpital's rule for the forms $\frac00$, $\frac\infty\infty$, $0\cdot\infty$, $\infty-\infty$, $0^0$, $\infty^0$, $1^\infty$.
:::

On many motorways, cameras do not measure speed at a single point. They record when a car enters and when it leaves a long stretch of road. If the average speed is over the limit, the driver is fined, even though nobody "caught" the car speeding at any particular spot. The reasoning behind this kind of fine is a theorem: if the average speed was $120$ km/h, then at some moment the speedometer read exactly $120$.

That theorem is **Lagrange's mean value theorem**, and it is the link between the derivative, an idea at a single point, and the behaviour of a function over a whole interval. With it we can prove things we used to take for granted, such as "a positive derivative means the function is increasing". The lesson ends with L'Hôpital's rule, a consequence of Cauchy's theorem, which handles limits that the table of infinitesimals cannot.

:::note Where this sits in a syllabus
This matches the section on theorems about differentiable functions and L'Hôpital's rule in chapter 1 of Calculus I; at MIT it belongs to 18.01.
:::

## Extrema and Fermat's theorem

:::theorem Fermat's theorem
If $f$ has a local extremum at a point $c$ inside an open interval and $f$ is differentiable at $c$, then $f'(c)=0$.
:::

The reason is very intuitive: at the top of a hill, if the tangent still sloped upwards, walking a little further would take you higher, contradicting the assumption that it is the top. The converse is false: $f(x)=x^3$ has $f'(0)=0$ but $0$ is not an extremum.

## The three mean value theorems

:::theorem Rolle, Lagrange and Cauchy
Let $f$ and $g$ be continuous on $[a, b]$ and differentiable on $(a, b)$.
- **Rolle.** If $f(a)=f(b)$, there is $c\in(a, b)$ with $f'(c)=0$.
- **Lagrange.** There is $c\in(a, b)$ with $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
- **Cauchy.** If $g'(x)\neq0$ on $(a, b)$, there is $c\in(a, b)$ with $\dfrac{f'(c)}{g'(c)}=\dfrac{f(b)-f(a)}{g(b)-g(a)}$.
:::

Geometrically, Lagrange says there is a point where the tangent is parallel to the chord joining the two ends of the graph. Rolle is the special case where the chord is horizontal. The proof of Lagrange also goes through Rolle: the function $\varphi(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$ has $\varphi(a)=\varphi(b)$, so $\varphi'(c)=0$ at some point $c$.

Lagrange gives three consequences that you will use all year. On an interval: if $f'(x)=0$ then $f$ is constant; if $f'(x)>0$ then $f$ is increasing; if $f'(x)<0$ then $f$ is decreasing. For instance, with $x_1<x_2$ we have $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$, and the sign of the right-hand side is the sign of $f'(c)$.

:::example Using Rolle to prove a root exists
Let $a$, $b$, $c$ be real numbers. Prove that the equation $4ax^3+3bx^2+2cx=a+b+c$ has at least one root in the interval $(0, 1)$.

**Solution.** The left-hand side looks like the derivative of a quartic. Consider
$$F(x)=ax^4+bx^3+cx^2-(a+b+c)x.$$
$F$ is a polynomial, so it is continuous on $[0, 1]$ and differentiable on $(0, 1)$. We have $F(0)=0$ and $F(1)=a+b+c-(a+b+c)=0$.

By Rolle's theorem, there is $x_0\in(0, 1)$ with $F'(x_0)=0$, that is $4ax_0^3+3bx_0^2+2cx_0-(a+b+c)=0$.

Therefore the equation has at least one root in $(0, 1)$. A general tip: when a question asks about roots of an expression that "looks like a derivative", find its antiderivative and apply Rolle.
:::

:::example Using Lagrange to prove an inequality
Prove that for every $x>0$, $\dfrac{x}{1+x}<\ln(1+x)<x$.

**Solution.** Consider $f(t)=\ln(1+t)$ on the interval $[0, x]$. It is continuous and differentiable, with $f'(t)=\dfrac{1}{1+t}$. By Lagrange's theorem, there is $c\in(0, x)$ with
$$\ln(1+x)-\ln1=\frac{1}{1+c}\cdot x,\quad\text{that is}\quad\ln(1+x)=\frac{x}{1+c}.$$

Since $0<c<x$, we have $1<1+c<1+x$, so $\dfrac{x}{1+x}<\dfrac{x}{1+c}<x$.

Therefore $\dfrac{x}{1+x}<\ln(1+x)<x$ for every $x>0$. We never needed to know what $c$ is, only where it lies.
:::

:::example An average speed camera
A car passes the start of a $24$ km stretch of motorway at 8:00 and the end at 8:12. The speed limit is $100$ km/h. Prove that at some moment the car was travelling at exactly $120$ km/h.

**Solution.** Let $s(t)$ be the distance travelled (km) $t$ hours after 8:00. Distance changes continuously and its derivative is the instantaneous speed $v(t)=s'(t)$. We have $s(0)=0$, and $12$ minutes is $0.2$ hours, so $s(0.2)=24$.

By Lagrange's theorem on $[0, 0.2]$, there is $t_0\in(0, 0.2)$ with
$$v(t_0)=\frac{s(0.2)-s(0)}{0.2-0}=\frac{24}{0.2}=120.$$

Therefore at time $t_0$ the car was doing exactly $120$ km/h, which is $20$ km/h over the limit. The argument also shows why no camera needs to stand where the car was speeding.
:::

## L'Hôpital's rule

:::theorem L'Hôpital's rule
Suppose $f$ and $g$ are differentiable near $a$ (except possibly at $a$), $g'(x)\neq0$ there, and $\displaystyle\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=0$, or both tend to $\pm\infty$. If $\displaystyle\lim_{x\to a}\frac{f'(x)}{g'(x)}=L$ (finite or infinite), then
$$\lim_{x\to a}\frac{f(x)}{g(x)}=L.$$
The result also holds for $x\to a^\pm$ and $x\to\pm\infty$.
:::

The idea comes from Cauchy's theorem: for the form $\frac00$, $\dfrac{f(x)}{g(x)}=\dfrac{f(x)-f(a)}{g(x)-g(a)}=\dfrac{f'(c)}{g'(c)}$ with $c$ between $a$ and $x$, and as $x\to a$, $c\to a$ too. Note: you differentiate the numerator and the denominator separately, **not** the whole fraction.

:::example The form $\frac00$, using L'Hôpital more than once
Find $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$.

**Solution.** As $x\to0$, the numerator and denominator both tend to $0$. By L'Hôpital's rule,
$$\lim_{x\to0}\frac{x-\sin x}{x^3}=\lim_{x\to0}\frac{1-\cos x}{3x^2}.$$
The new limit is still of the form $\frac00$. As $x\to0$, $1-\cos x\sim\dfrac{x^2}{2}$, so
$$\lim_{x\to0}\frac{1-\cos x}{3x^2}=\lim_{x\to0}\frac{x^2/2}{3x^2}=\frac16.$$

Therefore the limit is $\dfrac16$. The table of equivalents could not be used straight away, because $x-\sin x$ is a difference; L'Hôpital opens the way and the table finishes it quickly.
:::

### The other indeterminate forms

All the remaining forms can be turned into $\frac00$ or $\frac\infty\infty$:
- $0\cdot\infty$: write $uv=\dfrac{u}{1/v}$.
- $\infty-\infty$: combine into a single fraction.
- $0^0$, $\infty^0$, $1^\infty$: write $u^v=e^{v\ln u}$ and find the limit of $v\ln u$ (a $0\cdot\infty$ form).

Two results worth remembering: for every $n>0$, $\displaystyle\lim_{x\to+\infty}\frac{x^n}{e^x}=0$ and $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x^n}=0$. In short: exponentials grow faster than any power, and powers grow faster than logarithms.

:::warning Common slips
- **Using L'Hôpital when there is no indeterminate form.** $\displaystyle\lim_{x\to0}\frac{\cos x}{x+1}=1$, but differentiating top and bottom gives $\frac{-\sin0}{1}=0$, which is wrong.
- **Differentiating the whole fraction** with the quotient rule instead of the numerator and denominator separately.
- **Concluding that a limit does not exist because $\lim\frac{f'}{g'}$ does not exist.** For $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}$, the ratio of derivatives $1+\cos x$ oscillates, but dividing top and bottom by $x$ shows the limit is $1$. The rule only works one way.
- **Forgetting to check "continuous on the closed interval" before using Rolle**, for example with $f(x)=\dfrac1{x^2}$ on $[-1, 1]$.
:::

## Common exam question types

This lesson gives exams two kinds of question: proofs using the mean value theorems, and limits using L'Hôpital's rule. The first kind is marked heavily on checking the hypotheses, the second on identifying the indeterminate form.

| Type | How to spot it | What to do |
|---|---|---|
| Proving an equation has a root | "there exists $c$ such that…", "$f'$ has a root" | find a function with two equal values and use Rolle |
| An inequality | the difference $f(b)-f(a)$ compared with $b-a$ | Lagrange, then bound $f'(c)$ |
| A unique root | "has exactly one root" | the intermediate value theorem for existence, monotonicity (or Rolle) for uniqueness |
| $\frac00$, $\frac\infty\infty$ | substituting gives one of these forms | L'Hôpital, possibly several times, simplifying after each |
| $0\cdot\infty$, $\infty-\infty$ | a product or a difference | turn it into a quotient: $fg=\dfrac{f}{1/g}$, or a common denominator |
| $1^\infty$, $0^0$, $\infty^0$ | a power with the variable in the exponent | take logarithms: $\lim u^v=e^{\lim v\ln u}$ |

:::example The form $\infty^0$ (exam style)
Find $\displaystyle\lim_{x\to+\infty}\left(x+e^x\right)^{1/x}$.

**Solution.** The base tends to $+\infty$ and the exponent to $0$: the form $\infty^0$. Let $y=(x+e^x)^{1/x}$; then
$$\ln y=\frac{\ln(x+e^x)}{x},$$
of the form $\frac\infty\infty$. Applying L'Hôpital twice,
$$\lim_{x\to+\infty}\frac{\ln(x+e^x)}{x}=\lim_{x\to+\infty}\frac{1+e^x}{x+e^x}=\lim_{x\to+\infty}\frac{e^x}{1+e^x}=1.$$
For the last step you can also divide top and bottom by $e^x$ instead of using L'Hôpital.

So $\ln y\to1$, and the required limit is $e$. Intuition: for large $x$, $e^x$ dominates $x$, so the expression is close to $(e^x)^{1/x}=e$.
:::

:::example When L'Hôpital does not apply (exam style)
Find $\displaystyle\lim_{x\to+\infty}\frac{x+\sin x}{x-\sin x}$. Why can L'Hôpital's rule not be used?

**Solution.** This is the form $\frac\infty\infty$. Differentiating top and bottom gives $\dfrac{1+\cos x}{1-\cos x}$, which oscillates forever and has no limit. L'Hôpital's rule only says something **when** the limit of the quotient of derivatives exists, so here it gives no conclusion.

Divide top and bottom by $x$:
$$\frac{x+\sin x}{x-\sin x}=\frac{1+\frac{\sin x}x}{1-\frac{\sin x}x}\to\frac{1+0}{1-0}=1,$$
because $\left|\frac{\sin x}x\right|\le\frac1x\to0$.

Therefore the limit is $1$. The lesson: when L'Hôpital produces an expression with no limit, that does **not** mean the original limit fails to exist; it only means you need another method.
:::

:::graph The graph of $y=\dfrac{x+\sin x}{x-\sin x}$ oscillates less and less around the line $y=1$
alt: The graph oscillates up and down around the horizontal line y equals 1, with the oscillations shrinking as x increases from 2 to 40
x: 0..40
y: 0..3
plot: (x+sin(x))/(x-sin(x)) ; 2..40
hline: 1 ; dashed
:::

## Key terms

:::terms
- local extremum | cực trị địa phương
- Fermat's theorem | định lí Fermat
- Rolle's theorem | định lí Rolle
- Lagrange's mean value theorem | định lí giá trị trung bình Lagrange
- Cauchy's mean value theorem | định lí Cauchy
- chord | dây cung
- L'Hôpital's rule | quy tắc L'Hôpital
- indeterminate form | dạng vô định
:::

## Summary

- Fermat: a local extremum at an interior point where $f$ is differentiable has $f'(c)=0$.
- Rolle: if $f(a)=f(b)$ there is $c$ with $f'(c)=0$. Lagrange: $f'(c)=\frac{f(b)-f(a)}{b-a}$.
- Consequences: $f'=0$ means constant; $f'>0$ means increasing on an interval.
- L'Hôpital: for $\frac00$ or $\frac\infty\infty$, $\lim\frac fg=\lim\frac{f'}{g'}$ if the right-hand side exists.
- Forms $0^0$, $\infty^0$, $1^\infty$: write $u^v=e^{v\ln u}$.

## Practice

For every question that uses a theorem, check all its hypotheses before you conclude, because that is the first thing a marker looks at.

:::exercise
Check that $f(x)=x^2-4x+3$ satisfies the hypotheses of Rolle's theorem on $[1, 3]$, and find the corresponding point $c$.

::hint
**What you need:** Rolle's theorem.

**Steps:**
1. Check continuity, differentiability and $f(1)=f(3)$.
2. Solve $f'(c)=0$.

::solution
$f$ is a polynomial, so it is continuous on $[1, 3]$ and differentiable on $(1, 3)$. We have $f(1)=1-4+3=0$ and $f(3)=9-12+3=0$, so $f(1)=f(3)$.

We have $f'(x)=2x-4$, so $f'(c)=0$ when $c=2\in(1, 3)$.

Therefore $f$ satisfies Rolle's theorem on $[1, 3]$, with $c=2$.

**Answer.** $c=2$.
:::

:::exercise
Find the point $c$ in Lagrange's theorem for $f(x)=x^3$ on the interval $[0, 2]$.

::hint
**What you need:** $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

**Steps:**
1. Find the gradient of the chord $\dfrac{f(2)-f(0)}{2}$.
2. Set $3c^2$ equal to it and pick the root in $(0, 2)$.

::solution
The gradient of the chord is $\dfrac{f(2)-f(0)}{2-0}=\dfrac{8}{2}=4$. We have $f'(c)=3c^2$, so $3c^2=4$, that is $c=\pm\dfrac{2}{\sqrt3}$.

Only $c=\dfrac{2}{\sqrt3}\approx1.15$ lies in $(0, 2)$.

Therefore $c=\dfrac{2}{\sqrt3}$.

**Answer.** $c=\dfrac{2}{\sqrt3}$.
:::

:::exercise
Prove that for all real numbers $a$ and $b$, $|\arctan a-\arctan b|\leq|a-b|$.

::hint
**What you need:** Lagrange's theorem; $(\arctan x)'=\dfrac{1}{1+x^2}\leq1$.

**Steps:**
1. The case $a=b$ is obvious.
2. For $a\neq b$, apply Lagrange on the interval between $a$ and $b$.

::solution
If $a=b$, both sides are $0$. Suppose $a\neq b$. The function $f(x)=\arctan x$ is continuous and differentiable on $\mathbb{R}$, with $f'(x)=\dfrac{1}{1+x^2}$. By Lagrange's theorem, there is $c$ between $a$ and $b$ with
$$\arctan a-\arctan b=\frac{1}{1+c^2}(a-b).$$

Since $0<\dfrac{1}{1+c^2}\leq1$, we get $|\arctan a-\arctan b|\leq|a-b|$.

Therefore the inequality holds for all $a$ and $b$.

**Answer.** Proved.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\frac{\tan x-x}{x-\sin x}$.

::hint
**What you need:** L'Hôpital's rule; $\tan^2x=\dfrac{1}{\cos^2x}-1$.

**Steps:**
1. Differentiate the numerator and denominator once.
2. Simplify $\dfrac{\tan^2x}{1-\cos x}$ with equivalent infinitesimals.

::solution
As $x\to0$, the numerator and denominator both tend to $0$. By L'Hôpital's rule,
$$\lim_{x\to0}\frac{\tan x-x}{x-\sin x}=\lim_{x\to0}\frac{\frac{1}{\cos^2x}-1}{1-\cos x}=\lim_{x\to0}\frac{\tan^2x}{1-\cos x}.$$

As $x\to0$, $\tan^2x\sim x^2$ and $1-\cos x\sim\dfrac{x^2}{2}$, so the limit is $\dfrac{x^2}{x^2/2}=2$.

Therefore the limit is $2$.

**Answer.** $2$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0^+}x^x$.

::hint
**What you need:** the form $0^0$; $u^v=e^{v\ln u}$.

**Steps:**
1. Write $x^x=e^{x\ln x}$.
2. Find $\lim x\ln x=\lim\dfrac{\ln x}{1/x}$ with L'Hôpital.

::solution
We have $x^x=e^{x\ln x}$. The limit of the exponent is a $0\cdot\infty$ form:
$$\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{1/x}=\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0.$$

Since the exponential function is continuous, $\displaystyle\lim_{x\to0^+}x^x=e^0=1$.

Therefore the limit is $1$.

**Answer.** $1$.
:::

:::exercise
Find $\displaystyle\lim_{x\to0}\left(\frac1x-\frac{1}{e^x-1}\right)$.

::hint
**What you need:** the form $\infty-\infty$: combine, then use L'Hôpital or equivalent infinitesimals.

**Steps:**
1. Combine: $\dfrac{e^x-1-x}{x(e^x-1)}$.
2. Replace $e^x-1\sim x$ in the denominator (it is a factor), then use L'Hôpital on $\dfrac{e^x-1-x}{x^2}$.

::solution
Combining the fractions gives
$$\frac1x-\frac{1}{e^x-1}=\frac{e^x-1-x}{x(e^x-1)}.$$

In the denominator, $e^x-1$ is a factor and $e^x-1\sim x$, so the limit equals $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$. This is a $\frac00$ form; by L'Hôpital,
$$\lim_{x\to0}\frac{e^x-1-x}{x^2}=\lim_{x\to0}\frac{e^x-1}{2x}=\lim_{x\to0}\frac{x}{2x}=\frac12.$$

Therefore the limit is $\dfrac12$.

**Answer.** $\dfrac12$.
:::

:::exercise
Find $\displaystyle\lim_{x\to+\infty}x^{1/x}$.

::hint
**What you need:** the form $\infty^0$; take logarithms, then use L'Hôpital.

**Steps:**
1. Let $y=x^{1/x}$ and find $\lim\ln y=\lim\dfrac{\ln x}x$.
2. Deduce $\lim y$.

::solution
Let $y=x^{1/x}$; then $\ln y=\dfrac{\ln x}x$, of the form $\frac\infty\infty$. By L'Hôpital,
$$\lim_{x\to+\infty}\frac{\ln x}x=\lim_{x\to+\infty}\frac{1/x}{1}=0.$$
Hence $\lim y=e^0=1$.

**Answer.** $1$.
:::

:::exercise
Use Lagrange's theorem to prove that for every $x>0$,
$$\frac{x}{1+x}<\ln(1+x)<x.$$

::hint
**What you need:** Lagrange for $f(t)=\ln t$ on the interval $[1,1+x]$.

**Steps:**
1. Write $\ln(1+x)-\ln1=\dfrac1c\cdot x$ with $1<c<1+x$.
2. Bound $\dfrac1c$ between $\dfrac1{1+x}$ and $1$.

::solution
The function $f(t)=\ln t$ is continuous on $[1,1+x]$ and differentiable on $(1,1+x)$. By Lagrange there is $c\in(1,1+x)$ with
$$\ln(1+x)-\ln1=\frac1c\cdot x.$$
Since $1<c<1+x$, we have $\dfrac1{1+x}<\dfrac1c<1$. Multiplying by $x>0$,
$$\frac{x}{1+x}<\ln(1+x)<x.$$

**Answer.** Proved.
:::

:::exercise Applied
A cup of coffee cools from $90^\circ$C to $30^\circ$C in $20$ minutes. Treat the temperature as a differentiable function of time. Prove that at some moment the coffee was cooling at exactly $3^\circ$C per minute.

::hint
**What you need:** Lagrange's theorem for the temperature function $T(t)$.

**Steps:**
1. Set $T(0)=90$ and $T(20)=30$.
2. Find the average rate of change and apply Lagrange.

::solution
Let $T(t)$ be the temperature (°C) after $t$ minutes. $T$ is continuous on $[0, 20]$ and differentiable on $(0, 20)$, with $T(0)=90$ and $T(20)=30$.

By Lagrange's theorem, there is $t_0\in(0, 20)$ with
$$T'(t_0)=\frac{T(20)-T(0)}{20-0}=\frac{30-90}{20}=-3.$$

Therefore at time $t_0$ the temperature was falling at exactly $3^\circ$C per minute. In practice coffee cools quickly at first and then more slowly, so $t_0$ is usually in the first few minutes.

**Answer.** Proved, with $T'(t_0)=-3$.
:::

:::exercise Challenge
Prove that the equation $x^5+x-1=0$ has exactly one real root.

::hint
**What you need:** the intermediate value theorem for existence; Rolle's theorem for uniqueness.

**Steps:**
1. Look at $f(0)$ and $f(1)$ to get at least one root.
2. Suppose there are two roots $a<b$, apply Rolle and look at the sign of $f'$.

::solution
Let $f(x)=x^5+x-1$, a polynomial, so it is continuous and differentiable on $\mathbb{R}$.

Existence: $f(0)=-1<0$ and $f(1)=1>0$, so by the intermediate value theorem the equation has at least one root in $(0, 1)$.

Uniqueness: suppose the equation has two roots $a<b$. Then $f(a)=f(b)=0$, and by Rolle's theorem there is $c\in(a, b)$ with $f'(c)=0$. But $f'(x)=5x^4+1\geq1>0$ for every $x$, a contradiction.

Therefore the equation has exactly one real root, and it lies in $(0, 1)$.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
For $f$ continuous on $[a, b]$ and differentiable on $(a, b)$, Lagrange's theorem says there is $c\in(a, b)$ with
A. $f'(c)=0$.
B. $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
C. $f(c)=0$.
D. $f'(c)=f(b)-f(a)$.
::key B
Option A is Rolle's theorem, which needs $f(a)=f(b)$. Option D is missing the division by $b-a$.

::mc TH
$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$ equals
A. $1$.
B. $0$.
C. $\dfrac12$.
D. $+\infty$.
::key C
L'Hôpital twice: $\frac{e^x-1}{2x}\to\frac{e^x}{2}\to\frac12$.

::mc TH
$\displaystyle\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}$ equals
A. $0$.
B. $1$.
C. $2$.
D. $+\infty$.
::key A
L'Hôpital: $\frac{1/x}{1/(2\sqrt x)}=\frac{2}{\sqrt x}\to0$. Powers grow faster than logarithms.

::mc VD
Let $f(x)=x(x-1)(x-2)(x-3)$. How many real roots does $f'(x)=0$ have?
A. $1$.
B. $2$.
C. $4$.
D. $3$.
::key D
Rolle on $[0,1]$, $[1,2]$, $[2,3]$ gives at least three roots; $f'$ is a cubic, so it has at most three.

::tf NB TH TH VD
Let $f(x)=x^2$. Decide whether each statement is true or false:
a) $f$ satisfies the hypotheses of Lagrange's theorem on $[0, 2]$.
b) The point $c$ in Lagrange's theorem on $[0, 2]$ is $c=1$.
c) $f$ satisfies the hypotheses of Rolle's theorem on $[0, 2]$.
d) The point $c$ in Rolle's theorem on $[-1, 1]$ is $c=1$.
::key T T F F
a) True: it is a polynomial. b) True: $2c=\frac{4-0}{2}=2$. c) False: $f(0)\neq f(2)$. d) False: $c=0$, and $c$ must lie in the open interval $(-1, 1)$.

::sa TH
Find $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$ (give your answer to two decimal places).
::key 0.17
The limit is $\frac16\approx0.17$.

::sa VD
A tank holding $600$ litres of water is drained completely in $40$ minutes. By Lagrange's theorem, at some moment the water was flowing out at exactly how many litres per minute?
::key 15
The average rate is $\frac{600}{40}=15$ litres per minute, and by Lagrange the instantaneous rate equals it at some moment.
:::
