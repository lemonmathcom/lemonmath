---
title: Rules of differentiation
description: Learn the derivatives of common functions and the sum, product, quotient and chain rules to differentiate quickly and write equations of tangents.
minutes: 25
---

:::goals
- Recall the derivatives of constants, powers, roots, exponential functions and logarithmic functions.
- Use the sum, difference, product, quotient and chain rules to differentiate.
- Write the equation of a tangent and find points with a horizontal tangent using the rules.
- Apply the derivative to problems on motion, growth and profit.
:::

Suppose an object moves along a straight line and after $t$ seconds is $s(t)=t^3-6t^2+9t$ metres from the origin (hypothetical figures). We have $s(1)=4$, $s(2)=2$, $s(3)=0$, $s(4)=4$. The object moves forward, then back, then forward again. Finding the velocity at each moment from the definition means setting up a long limit every time. Is there a quick way to find the velocity at every instant, and to tell when the object is momentarily at rest?

## Exploration: finding the pattern

Using the definition, we find $(x^n)'$ for a few values of $n$: simplify the quotient $\dfrac{x^n-x_0^n}{x-x_0}$, then let $x\to x_0$.

| Function | $x^2$ | $x^3$ | $x^4$ |
|---|---|---|---|
| Quotient $\dfrac{x^n-x_0^n}{x-x_0}$ | $x+x_0$ | $x^2+xx_0+x_0^2$ | $x^3+x^2x_0+xx_0^2+x_0^3$ |
| Derivative at $x_0$ | $2x_0$ | $3x_0^2$ | $4x_0^3$ |

The pattern is clear: the derivative of $x^n$ is $nx^{n-1}$. We now gather this pattern and other rules into a set of formulas.

## Derivatives of common functions

:::theorem Table of derivatives
For constants $c$, $a$ ($a>0$, $a\neq1$):
- $(c)'=0$, $(x)'=1$.
- $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$).
- $(\sqrt x)'=\dfrac1{2\sqrt x}$ ($x>0$), $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ ($x\neq0$).
- $(e^x)'=e^x$, $(a^x)'=a^x\ln a$.
- $(\ln x)'=\dfrac1x$, $(\log_ax)'=\dfrac1{x\ln a}$ ($x>0$).
:::

## Rules of differentiation

:::theorem Sum, difference, product and quotient rules
Suppose $u=u(x)$ and $v=v(x)$ are differentiable. Then
- $(u\pm v)'=u'\pm v'$ and $(ku)'=ku'$ ($k$ a constant).
- $(uv)'=u'v+uv'$.
- $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ (for $v\neq0$).
:::

:::theorem Chain rule
If $y=f(u)$ and $u=g(x)$ are both differentiable, then $y'_x=f'(u)\cdot g'(x)$. In particular:
$$\left(u^n\right)'=nu^{n-1}u',\qquad\left(e^u\right)'=u'e^u,\qquad(\ln u)'=\frac{u'}{u}.$$
:::

**Why is this true?** For the product rule, write
$$\frac{u(x+h)v(x+h)-u(x)v(x)}{h}=u(x+h)\cdot\frac{v(x+h)-v(x)}{h}+v(x)\cdot\frac{u(x+h)-u(x)}{h}.$$
As $h\to0$, $u(x+h)\to u(x)$ (since $u$ is continuous, being differentiable), and the two quotients tend to $v'(x)$ and $u'(x)$. So the right side tends to $uv'+vu'$. For $(x^n)'$, use $\dfrac{x^n-x_0^n}{x-x_0}=x^{n-1}+x^{n-2}x_0+\dots+x_0^{n-1}$, which has $n$ terms, each tending to $x_0^{n-1}$, so the sum tends to $nx_0^{n-1}$. The chain rule says "the rate of change of $y$ with respect to $x$ equals the rate of $y$ with respect to $u$ times the rate of $u$ with respect to $x$".

## Examples

We begin with the table of derivatives and the sum rule.

:::example Basic differentiation
Differentiate:

a) $f(x)=3x^4-2x^2+5x-7$, then find $f'(1)$.

b) $g(x)=\sqrt x+\dfrac1x$.

**Solution.** a) $f'(x)=3\cdot4x^3-2\cdot2x+5=12x^3-4x+5$. Hence $f'(1)=12-4+5=13$.

b) $g'(x)=\dfrac1{2\sqrt x}-\dfrac1{x^2}$.

So a) $f'(x)=12x^3-4x+5$, $f'(1)=13$; b) $g'(x)=\dfrac1{2\sqrt x}-\dfrac1{x^2}$.
:::

Next we use the product and quotient rules.

:::example Product and quotient rules
Differentiate:

a) $y=(x^2+1)(x^3-x)$.

b) $y=\dfrac{2x+1}{x+3}$.

**Solution.** a) Let $u=x^2+1$, $v=x^3-x$. Then $y'=2x(x^3-x)+(x^2+1)(3x^2-1)=2x^4-2x^2+3x^4+2x^2-1=5x^4-1$.

**Check.** Expanding gives $y=x^5-x$, so $y'=5x^4-1$ ✓.

b) Let $u=2x+1$, $v=x+3$. Then $y'=\dfrac{2(x+3)-(2x+1)\cdot1}{(x+3)^2}=\dfrac{5}{(x+3)^2}$.

So a) $y'=5x^4-1$; b) $y'=\dfrac{5}{(x+3)^2}$.
:::

Composite, exponential and logarithmic functions need the chain rule.

:::example Composite functions
Differentiate:

a) $y=(3x-1)^5$.

b) $y=e^{2x-1}$.

c) $y=\ln(x^2+1)$.

d) $y=x\,e^x$.

**Solution.** a) $y'=5(3x-1)^4\cdot3=15(3x-1)^4$.

b) $y'=(2x-1)'e^{2x-1}=2e^{2x-1}$.

c) $y'=\dfrac{(x^2+1)'}{x^2+1}=\dfrac{2x}{x^2+1}$.

d) Product rule: $y'=1\cdot e^x+x\cdot e^x=(x+1)e^x$.

So a) $15(3x-1)^4$; b) $2e^{2x-1}$; c) $\dfrac{2x}{x^2+1}$; d) $(x+1)e^x$.
:::

The derivative gives the gradient, and from it we can write a tangent.

:::example Tangents using the rules
Let $f(x)=x^3-3x+1$.

a) Write the equation of the tangent at the point with $x$-coordinate $2$.

b) Find the points on the graph where the tangent is horizontal.

**Solution.** a) $f'(x)=3x^2-3$, so $f'(2)=9$ and $f(2)=8-6+1=3$. The tangent is $y=9(x-2)+3=9x-15$.

b) The tangent is horizontal when $f'(x)=0$, that is $3x^2-3=0$, so $x=\pm1$. We have $f(1)=-1$ and $f(-1)=3$.

So a) $y=9x-15$; b) the points $(1, -1)$ and $(-1, 3)$.
:::

Now we return to the motion problem from the start, using all four steps.

:::example Application: when is the object momentarily at rest?
Suppose an object has $s(t)=t^3-6t^2+9t$ metres after $t$ seconds (hypothetical figures), $t\ge0$. Find the times when the velocity is $0$ and the positions then.

**Solution.**

*Understand.* The velocity is $v(t)=s'(t)$. We must solve $v(t)=0$ and then find $s$ at the solutions.

*Plan.* Use the table of derivatives and the sum rule to get $v(t)$, then solve a quadratic equation.

*Solve.* $v(t)=3t^2-12t+9=3(t-1)(t-3)$. So $v(t)=0$ when $t=1$ or $t=3$. We have $s(1)=4$ and $s(3)=0$.

*Look back.* Is the result reasonable? From the 1st to the 3rd second, $v<0$ (since $(t-1)(t-3)<0$), so the object moves back from $4$ to $0$: this agrees with $s(1)=4$, $s(2)=2$, $s(3)=0$. If the object is momentarily at rest, does it reverse direction? At $t=1$ and $t=3$ the sign of $v$ changes, so it does. If the sign did not change (for example $v=3t^2$ at $t=0$), the object would only pause briefly and then continue in the same direction.
:::

:::graph Graph of position $s(t)=t^3-6t^2+9t$ with horizontal tangents at $t=1$ and $t=3$
alt: A cubic curve rising to the point (1, 4), falling to the point (3, 0), then rising again; the tangent is horizontal at these two points
x: 0..4.2
y: -1..6.2
plot: x^3-6*x^2+9*x
point: (1, 4) "" above
point: (3, 0) "" below
label: (0.2, 5.5) "s(t)"
:::

The quotient rule tells us how much attention a video is getting now, not just how many views it has collected.

:::example When does a video cool down?
Suppose that a funny class video has $V(t)=\dfrac{900t}{t+3}$ views $t$ hours after it is posted ($t\ge0$).

a) Find $V'(t)$.

b) Compare the rate at which views increase at the moment of posting with the rate $6$ hours later (to the nearest whole number).

**Solution.** a) By the quotient rule,
$$V'(t)=\frac{(900t)'(t+3)-900t\,(t+3)'}{(t+3)^2}=\frac{900(t+3)-900t}{(t+3)^2}=\frac{2700}{(t+3)^2}.$$

b) At the moment of posting, $V'(0)=\dfrac{2700}{3^2}=300$ (views per hour).

After $6$ hours, $V'(6)=\dfrac{2700}{9^2}\approx33$ (views per hour).

So after $6$ hours the rate is only about $33$ views per hour, $\dfrac19$ of the rate at the start.

**Remark.** The number of views $V(6)=600$ is still greater than at any earlier time. The video keeps gaining views but it has cooled down: $V$ is about how many, $V'$ is about how fast.
:::

:::warning Common mistakes
- **The derivative of a product is the product of the derivatives.** **Incorrect** $(x\cdot x^2)'=1\cdot2x=2x$. **Why?** The product rule has two terms, $u'v+uv'$. **Correction** $(x^3)'=3x^2$, and $1\cdot x^2+x\cdot2x=3x^2$.
- **Losing the minus sign or the order in the quotient rule.** **Incorrect** $\left(\dfrac uv\right)'=\dfrac{uv'-u'v}{v^2}$. **Why?** Reversing the order gives the opposite sign. **Correction** $\dfrac{u'v-uv'}{v^2}$; for example $\left(\dfrac1x\right)'=\dfrac{0\cdot x-1\cdot1}{x^2}=-\dfrac1{x^2}$.
- **Forgetting to multiply by the derivative of the inner function.** **Incorrect** $\left(e^{2x}\right)'=e^{2x}$. **Why?** The chain rule requires the extra factor $(2x)'=2$. **Correction** $\left(e^{2x}\right)'=2e^{2x}$.
- **Confusing the derivative of an exponential with that of a power.** **Incorrect** $\left(2^x\right)'=x\cdot2^{x-1}$. **Why?** $2^x$ has a fixed base and a variable exponent; it is not a power of $x$. **Correction** $\left(2^x\right)'=2^x\ln2$.
:::

Your turn. Type your answer and press **Check**. Answers are marked by value, so any equal way of writing it counts as correct; press **Maths keyboard** to type fractions and powers as on paper.

:::answer The derivative of a polynomial
Differentiate $y=x^3-2x^2+5x-7$.
::key 3x^2 - 4x + 5
::solution
Differentiate term by term: $(x^3)'=3x^2$, $(2x^2)'=2\cdot2x=4x$, $(5x)'=5$, and the derivative of the constant $7$ is $0$. So
$$y'=3x^2-4x+5.$$
:::

:::answer The derivative of a product
Differentiate $y=(2x+1)(x^2-3)$.
::key 6x^2 + 2x - 6
::simplest
::solution
Let $u=2x+1$ and $v=x^2-3$, so $u'=2$ and $v'=2x$. By the product rule $(uv)'=u'v+uv'$:
$$y'=2(x^2-3)+(2x+1)\cdot2x=2x^2-6+4x^2+2x=6x^2+2x-6.$$
:::

:::answer The derivative of a quotient
Differentiate $y=\dfrac{x+2}{x-1}$ (for $x\neq1$).
::key -3/(x - 1)^2
::simplest
::solution
Let $u=x+2$ and $v=x-1$, so $u'=1$ and $v'=1$. By the quotient rule $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$:
$$y'=\frac{1\cdot(x-1)-(x+2)\cdot1}{(x-1)^2}=\frac{x-1-x-2}{(x-1)^2}=\frac{-3}{(x-1)^2}.$$
:::

**Connections.** These rules rest on the [definition of the derivative](lesson:derivative-definition) and apply at once to [exponential and logarithmic functions](lesson:exp-log-functions). The lesson on the [second derivative](lesson:second-derivative) will differentiate the derivative itself, as acceleration is the derivative of velocity. In practice, these rules give the rate of change of distance, of a bacteria count or of profit without setting up a limit each time.

## Key terms

:::terms
- quy tắc tổng | sum rule
- quy tắc tích | product rule
- quy tắc thương | quotient rule
- hàm hợp | composite function
- quy tắc hàm hợp | chain rule
- hàm hằng | constant function
- tiếp tuyến nằm ngang | horizontal tangent
- tốc độ tăng trưởng | growth rate
- vận tốc | velocity
- bảng đạo hàm | table of derivatives
:::

## Summary

- $(c)'=0$; $(x^n)'=nx^{n-1}$; $(\sqrt x)'=\dfrac1{2\sqrt x}$; $\left(\dfrac1x\right)'=-\dfrac1{x^2}$.
- $(e^x)'=e^x$; $(a^x)'=a^x\ln a$; $(\ln x)'=\dfrac1x$; $(\log_ax)'=\dfrac1{x\ln a}$.
- $(u\pm v)'=u'\pm v'$; $(uv)'=u'v+uv'$; $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.
- Chain rule: $y'_x=f'(u)\,g'(x)$; $\left(u^n\right)'=nu^{n-1}u'$, $\left(e^u\right)'=u'e^u$, $(\ln u)'=\dfrac{u'}{u}$.
- Tangent: $y=f'(x_0)(x-x_0)+f(x_0)$; the tangent is horizontal when $f'(x_0)=0$.

The rules of differentiation are like a toolkit: know each tool and when to reach for it. With a complicated function, break it into sums, products, quotients or composites before you start.

## Practice

**A question to start with.** How does the exponent change when you differentiate a power?

:::exercise
Differentiate:

a) $y=x^5-4x^3+2x-9$.

b) $y=3\sqrt x-\dfrac2x$.

c) $y=\sqrt x-\dfrac{x^2}2+7$.

d) $y=\pi$.

::hint
**What you need:** the table of derivatives, $(u\pm v)'=u'\pm v'$, $(ku)'=ku'$.

**Steps:**
1. Differentiate term by term.
2. Add the results, remembering that a constant has derivative $0$.

::solution
We use the formulas $\left(x^n\right)'=nx^{n-1}$, $\left(\sqrt x\right)'=\dfrac{1}{2\sqrt x}$ $(x>0)$, $\left(\dfrac1x\right)'=-\dfrac{1}{x^2}$ $(x\neq0)$, $(c)'=0$, together with the rules for sums, differences and constant multiples.

a) $y'=5x^4-4\cdot3x^2+2-0=5x^4-12x^2+2$.

b) Condition: $x>0$. We have
$$y'=3\cdot\frac{1}{2\sqrt x}-2\cdot\left(-\frac{1}{x^2}\right)=\frac{3}{2\sqrt x}+\frac{2}{x^2}.$$

c) Condition: $x\ge0$ (the derivative is considered for $x>0$). We have
$$y'=\frac{1}{2\sqrt x}-\frac{2x}{2}+0=\frac{1}{2\sqrt x}-x.$$

d) Since $\pi$ is a constant, $y'=0$.

So the derivatives are $5x^4-12x^2+2$; $\dfrac{3}{2\sqrt x}+\dfrac{2}{x^2}$; $\dfrac{1}{2\sqrt x}-x$; $0$ respectively.

**Answer.** a) $5x^4-12x^2+2$; b) $\dfrac3{2\sqrt x}+\dfrac2{x^2}$; c) $\dfrac1{2\sqrt x}-x$; d) $0$.
:::

:::exercise
Differentiate:

a) $y=(2x-1)(x^2+3)$.

b) $y=x^2e^x$.

c) $y=\dfrac{2x+3}{x-1}$.

d) $y=\dfrac{\ln x}{x}$.

::hint
**What you need:** $(uv)'=u'v+uv'$ and $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

**Steps:**
1. Identify $u$ and $v$, and find $u'$ and $v'$.
2. Substitute into the formula and simplify.

::solution
a) Apply the product rule $(uv)'=u'v+uv'$ with $u=2x-1$, $v=x^2+3$:
$$\begin{aligned}y'&=2\left(x^2+3\right)+(2x-1)\cdot2x\\&=2x^2+6+4x^2-2x\\&=6x^2-2x+6.\end{aligned}$$

b) Apply the product rule with $u=x^2$, $v=e^x$:
$$y'=2xe^x+x^2e^x=x(x+2)e^x.$$

c) Condition: $x\neq1$. Apply the quotient rule $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$ with $u=2x+3$, $v=x-1$:
$$y'=\frac{2(x-1)-(2x+3)\cdot1}{(x-1)^2}=\frac{2x-2-2x-3}{(x-1)^2}=\frac{-5}{(x-1)^2}.$$

d) Condition: $x>0$. Apply the quotient rule with $u=\ln x$, $v=x$:
$$y'=\frac{\frac1x\cdot x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}.$$

So the derivatives are $6x^2-2x+6$; $x(x+2)e^x$; $-\dfrac{5}{(x-1)^2}$; $\dfrac{1-\ln x}{x^2}$ respectively.

**Answer.** a) $6x^2-2x+6$; b) $x(x+2)e^x$; c) $-\dfrac5{(x-1)^2}$; d) $\dfrac{1-\ln x}{x^2}$.
:::

:::exercise
Differentiate:

a) $y=(2x+1)^6$.

b) $y=\sqrt{x^2+1}$.

c) $y=e^{x^2}$.

d) $y=\ln(3x-2)$.

::hint
**What you need:** the chain rule; $\left(\sqrt u\right)'=\dfrac{u'}{2\sqrt u}$.

**Steps:**
1. Identify the inner function $u$ and find $u'$.
2. Multiply the derivative of the outer function (with respect to $u$) by $u'$.

::solution
We use the chain rule: if $y=f(u(x))$ then $y'=f'(u)\cdot u'(x)$.

a) With $u=2x+1$ and $y=u^6$:
$$y'=6(2x+1)^5\cdot(2x+1)'=6(2x+1)^5\cdot2=12(2x+1)^5.$$

b) Since $x^2+1>0$ for all $x$, the function is defined on $\mathbb{R}$. With $u=x^2+1$ and $y=\sqrt u$:
$$y'=\frac{u'}{2\sqrt u}=\frac{2x}{2\sqrt{x^2+1}}=\frac{x}{\sqrt{x^2+1}}.$$

c) With $u=x^2$ and $y=e^u$:
$$y'=e^{x^2}\cdot\left(x^2\right)'=2xe^{x^2}.$$

d) Condition: $3x-2>0$, that is $x>\dfrac23$. With $u=3x-2$ and $y=\ln u$:
$$y'=\frac{(3x-2)'}{3x-2}=\frac{3}{3x-2}.$$

So the derivatives are $12(2x+1)^5$; $\dfrac{x}{\sqrt{x^2+1}}$; $2xe^{x^2}$; $\dfrac{3}{3x-2}$ respectively.

**Answer.** a) $12(2x+1)^5$; b) $\dfrac{x}{\sqrt{x^2+1}}$; c) $2xe^{x^2}$; d) $\dfrac3{3x-2}$.
:::

:::exercise
Write the equation of the tangent to the graph:

a) $y=x^3-3x+1$ at the point with $x$-coordinate $0$.

b) $y=\ln x$ at the point with $x$-coordinate $1$.

c) $y=e^{2x}$ at the point with $x$-coordinate $0$.

::hint
**What you need:** $y=f'(x_0)(x-x_0)+f(x_0)$.

**Steps:**
1. Find $f(x_0)$ and $f'(x_0)$ using the rules.
2. Substitute into the formula.

::solution
The tangent at the point with $x$-coordinate $x_0$ is $y=f'(x_0)(x-x_0)+f(x_0)$.

a) For $f(x)=x^3-3x+1$ we have $f'(x)=3x^2-3$. At $x_0=0$: $f'(0)=-3$ and $f(0)=1$. The tangent is
$$y=-3(x-0)+1=-3x+1.$$

b) For $f(x)=\ln x$ (condition $x>0$) we have $f'(x)=\dfrac1x$. At $x_0=1$: $f'(1)=1$ and $f(1)=\ln1=0$. The tangent is
$$y=1\cdot(x-1)+0=x-1.$$

c) For $f(x)=e^{2x}$ we have $f'(x)=2e^{2x}$. At $x_0=0$: $f'(0)=2$ and $f(0)=1$. The tangent is
$$y=2(x-0)+1=2x+1.$$

So the tangents are $y=-3x+1$, $y=x-1$ and $y=2x+1$ respectively.

**Answer.** a) $y=-3x+1$; b) $y=x-1$; c) $y=2x+1$.
:::

:::exercise
Decide whether each statement is true or false:

a) $\left(\sqrt x\right)'=\dfrac1{\sqrt x}$.

b) $(uv)'=u'v+uv'$.

c) $\left(e^{2x}\right)'=2e^{2x}$.

d) $\left(2^x\right)'=2^x$.

::hint
**What you need:** the table of derivatives and the chain rule.

**Steps:**
1. Compare each statement with the formulas.
2. Watch the coefficients and the factor $\ln a$.

::solution
a) **False.** The correct formula is $\left(\sqrt x\right)'=\dfrac1{2\sqrt x}$ $(x>0)$, not $\dfrac1{\sqrt x}$.

b) **True.** This is the product rule: $(uv)'=u'v+uv'$.

c) **True.** By the chain rule with $u=2x$: $\left(e^{2x}\right)'=e^{2x}\cdot(2x)'=2e^{2x}$.

d) **False.** The correct formula is $\left(a^x\right)'=a^x\ln a$, so $\left(2^x\right)'=2^x\ln2$, which differs from $2^x$ because $\ln2\neq1$.

So statements b), c) are true; statements a), d) are false.

**Answer.** a) False; b) True; c) True; d) False.
:::

:::exercise
Suppose the number of bacteria in a culture after $t$ hours is $N(t)=1000e^{0.3t}$ (hypothetical figures).

a) Find $N'(t)$.

b) Find the rate of growth at $t=2$ (to the nearest whole number, in bacteria per hour).

c) Calculate $\dfrac{N'(t)}{N(t)}$ and state its meaning.

::hint
**What you need:** $\left(e^{kt}\right)'=ke^{kt}$.

**Steps:**
1. a) Use the chain rule.
2. c) Divide $N'$ by $N$ and simplify.

::solution
The number of bacteria is $N(t)=1000e^{0.3t}$, where $t$ is the number of hours ($t\ge0$). The rate of growth is the derivative $N'(t)$.

a) Using the chain rule $\left(e^{kt}\right)'=ke^{kt}$:
$$N'(t)=1000\cdot0.3e^{0.3t}=300e^{0.3t}.$$

b) Substituting $t=2$, we get
$$N'(2)=300e^{0.6}\approx300\cdot1.8221\approx547\ \text{(bacteria per hour)}.$$

c) For every $t$:
$$\frac{N'(t)}{N(t)}=\frac{300e^{0.3t}}{1000e^{0.3t}}=0.3.$$
This ratio is constant, equal to $0.3=30\%$. Meaning: at every moment the bacteria count grows by $30\%$ per hour of the current count.

So $N'(t)=300e^{0.3t}$; at $t=2$ the rate of growth is about $547$ bacteria per hour; and $\dfrac{N'(t)}{N(t)}=0.3$.

**Answer.** a) $300e^{0.3t}$; b) $547$ bacteria per hour; c) $0.3$.
:::

:::exercise
Suppose the profit from selling $q$ items is $P(q)=-0.5q^2+40q-100$ (million dong) (hypothetical figures).

a) Find $P'(q)$.

b) Find $q$ such that $P'(q)=0$ and calculate the profit there.

c) Explain why this is the greatest profit.

::hint
**What you need:** $P(q)$ is a quadratic whose $q^2$ coefficient is negative; $P'(q)=0$ means a horizontal tangent.

**Steps:**
1. Differentiate term by term.
2. Solve $P'(q)=0$ and substitute into $P$.

::solution
a) $P'(q)=-q+40$.

b) $P'(q)=0$ when $q=40$, and $P(40)=-0.5\cdot1600+1600-100=700$ (million dong).

c) The parabola $P(q)$ has coefficient $-0.5<0$, so it opens downwards, and its vertex (horizontal tangent) is the highest point. So the greatest profit is $700$ million dong when $q=40$.

**Answer.** a) $-q+40$; b) $q=40$, $P=700$ million dong; c) the vertex of a downward-opening parabola.
:::

:::exercise
Suppose the temperature of a cup of water after $t$ minutes is $T(t)=20+60e^{-0.1t}$ ($^\circ$C) (hypothetical figures). Find $T'(10)$ (to one decimal place) and state its meaning.

::hint
**What you need:** $\left(e^{kt}\right)'=ke^{kt}$, $e^{-1}=\dfrac1e\approx0.3679$.

**Steps:**
1. Find $T'(t)$ using the chain rule.
2. Substitute $t=10$.

::solution
The temperature is $T(t)=20+60e^{-0.1t}$ ($^\circ$C), where $t$ is the number of minutes ($t\ge0$). The rate of change of temperature is $T'(t)$.

By the chain rule:
$$T'(t)=0+60\cdot(-0.1)e^{-0.1t}=-6e^{-0.1t}.$$

Substituting $t=10$, we get
$$T'(10)=-6e^{-1}=-\frac6e\approx-2.2.$$

The negative sign shows that the temperature is falling.

So at the 10th minute the temperature of the water is falling by about $2.2\,^\circ$C per minute.

**Answer.** $T'(10)\approx-2.2$ ($^\circ$C per minute), meaning the temperature is falling.
:::

:::exercise
Revisit logarithms. Using $a^x=e^{x\ln a}$ and the change of base formula $\log_ax=\dfrac{\ln x}{\ln a}$, differentiate:

a) $y=3^x$.

b) $y=\log_2x$.

::hint
**What you need:** $(e^u)'=u'e^u$ and $(\ln x)'=\dfrac1x$.

**Steps:**
1. Rewrite the function using $e$ or $\ln$.
2. Differentiate, remembering that $\ln a$ is a constant.

::solution
a) We have $3^x=e^{x\ln3}$. Apply the chain rule with $u=x\ln3$ (where $\ln3$ is a constant):
$$y'=e^{x\ln3}\cdot(x\ln3)'=\ln3\cdot e^{x\ln3}=3^x\ln3.$$

b) Condition: $x>0$. By the change of base formula, $y=\log_2x=\dfrac{\ln x}{\ln2}$, where $\dfrac1{\ln2}$ is a constant. Therefore
$$y'=\frac{1}{\ln2}\cdot(\ln x)'=\frac{1}{x\ln2}.$$

So $\left(3^x\right)'=3^x\ln3$ and $\left(\log_2x\right)'=\dfrac{1}{x\ln2}$.

**Answer.** a) $3^x\ln3$; b) $\dfrac1{x\ln2}$.
:::

:::exercise Challenge
Let $f(x)=(x-1)(x-2)(x-3)$. Find $f'(1)+f'(2)+f'(3)$.

::hint
**What you need:** the product rule for three factors: $(uvw)'=u'vw+uv'w+uvw'$.

**Steps:**
1. Find $f'(x)$ using the product rule.
2. Substitute $x=1,2,3$: two of the three terms vanish each time.

::solution
Apply the product rule for three factors $(uvw)'=u'vw+uv'w+uvw'$ with $u=x-1$, $v=x-2$, $w=x-3$:
$$f'(x)=(x-2)(x-3)+(x-1)(x-3)+(x-1)(x-2).$$

At $x=1$: the last two terms contain the factor $x-1=0$, so they vanish and only the first term remains:
$$f'(1)=(1-2)(1-3)=(-1)(-2)=2.$$

At $x=2$: the first and last terms contain the factor $x-2=0$, so only the middle term remains:
$$f'(2)=(2-1)(2-3)=1\cdot(-1)=-1.$$

At $x=3$: the first two terms contain the factor $x-3=0$, so only the last term remains:
$$f'(3)=(3-1)(3-2)=2\cdot1=2.$$

Therefore $f'(1)+f'(2)+f'(3)=2-1+2=3$.

So $f'(1)+f'(2)+f'(3)=3$.

**Answer.** $3$.
:::

## Mini test

:::quiz
::mc TH
Let $f(x)=x^3-3x^2+2x$. The value of $f'(2)$ is
A. $0$.
B. $4$.
C. $2$.
D. $6$.
::key C
$f'(x)=3x^2-6x+2$, so $f'(2)=12-12+2=2$. Option A drops the term $2$, and B and D come from calculation slips.

::mc TH
The derivative of $y=xe^x$ is
A. $(x+e)e^x$.
B. $e^x$.
C. $xe^x$.
D. $(x+1)e^x$.
::key D
$y'=1\cdot e^x+x\cdot e^x=(x+1)e^x$. Option B forgets the term $xe^x$, C forgets the term $e^x$, and A mistakes $1$ for $e$.

::mc TH
The derivative of $y=\dfrac{2x+1}{x+3}$ is
A. $\dfrac{5}{(x+3)^2}$.
B. $2$.
C. $-\dfrac{5}{(x+3)^2}$.
D. $\dfrac{4x+7}{(x+3)^2}$.
::key A
$y'=\dfrac{2(x+3)-(2x+1)}{(x+3)^2}=\dfrac5{(x+3)^2}$. Option B divides the derivatives, C reverses the sign of the numerator, and D adds instead of subtracting.

::mc VD
The derivative of $y=\ln(x^2+1)$ at $x=1$ is
A. $0$.
B. $1$.
C. $\dfrac12$.
D. $2$.
::key B
$y'=\dfrac{2x}{x^2+1}$, so $y'(1)=\dfrac22=1$. Option D forgets the denominator, C divides by $4$, and A confuses it with $\ln1$.

::tf NB TH TH TH
Let $f(x)=x^3-3x+1$. Decide whether each statement is true or false:
a) $f'(x)=3x^2-3$.
b) The gradient of the tangent at $x=0$ is $3$.
c) The tangent at $x=1$ is parallel to the $x$-axis.
d) The equation $f'(x)=0$ has two solutions, $x=\pm1$.
::key T F T T
a) True. b) False: $f'(0)=-3$. c) True: $f'(1)=0$. d) True: $3x^2-3=0\Leftrightarrow x=\pm1$.

::sa VD
Suppose the number of bacteria after $t$ hours is $N(t)=1000e^{0.3t}$. Find the rate of growth at $t=2$ (to the nearest whole number, in bacteria per hour).
::key 547
$N'(t)=300e^{0.3t}$, so $N'(2)=300e^{0.6}\approx300\cdot1.8221\approx547$.

::sa VD
Find the gradient of the tangent to the graph of $y=\dfrac{x^2+1}{x}$ at the point with $x$-coordinate $2$.
::key 0.75
$y'=\dfrac{2x\cdot x-(x^2+1)}{x^2}=\dfrac{x^2-1}{x^2}$, so $y'(2)=\dfrac34=0.75$.

::sa TH
Nam posts a video of his cat learning to use a slide. After $t$ hours it has $V(t)=50t^2+20t$ views. At $t=5$ hours, how fast is the number of views increasing, in views per hour?
::key 520
The rate of increase is $V'(t)=100t+20$. At $t=5$ this is $V'(5)=520$ (views per hour).
:::
