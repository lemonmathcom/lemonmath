---
title: "Derivatives"
slug: derivatives-grade-11
grade: 11
chapter: derivatives
description: "Explore derivatives with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

A ball thrown straight up reaches a height of $s(t)=20t-5t^2$ metres after $t$ seconds. Can you tell from this formula when the ball stops rising and starts to fall?

Asking when the ball stops rising is really asking about a derivative. This guide moves from what a derivative means to the rules for finding one and the second derivative, so you can read the change hidden in each formula.

## Key ideas

:::definition Derivative at a point
Let $y=f(x)$ be defined on an interval $(a, b)$ and let $x_0\in(a, b)$. If the limit
$$\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$$
exists and is finite, it is called the **derivative** of $f$ at $x_0$, written $f'(x_0)$, and $f$ is said to be **differentiable** at $x_0$. Putting $x=x_0+h$, we also have
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}.$$
:::

:::theorem Equation of a tangent
If $f$ is differentiable at $x_0$, the tangent to the graph at the point $M(x_0, f(x_0))$ has equation
$$y=f'(x_0)(x-x_0)+f(x_0).$$
:::

:::theorem Differentiable implies continuous
If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$.
:::

:::theorem Table of derivatives
For constants $c$, $a$ ($a>0$, $a\neq1$):
- $(c)'=0$, $(x)'=1$.
- $(x^n)'=nx^{n-1}$ ($n\in\mathbb{N}^*$).
- $(\sqrt x)'=\dfrac1{2\sqrt x}$ ($x>0$), $\left(\dfrac1x\right)'=-\dfrac1{x^2}$ ($x\neq0$).
- $(e^x)'=e^x$, $(a^x)'=a^x\ln a$.
- $(\ln x)'=\dfrac1x$, $(\log_ax)'=\dfrac1{x\ln a}$ ($x>0$).
:::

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

:::definition Second derivative
Let $y=f(x)$ have a derivative $f'(x)$ on an interval. If $f'$ is itself differentiable, the derivative of $f'$ is called the **second derivative** of $f$, written $f''(x)$ or $y''$:
$$f''(x)=\left(f'(x)\right)'.$$
:::

:::theorem Mechanical meaning: acceleration
If a motion has distance $s=s(t)$, then the velocity is $v(t)=s'(t)$ and the **acceleration** is
$$a(t)=v'(t)=s''(t).$$
The unit of acceleration is m/s$^2$.
:::

## Worked examples

### Example 1. When does a derivative exist?

Use this to decide where a derivative exists, which is about whether the graph has a sharp corner or a break.

:::example
Decide whether each statement is true or false:

a) The function $y=|x|$ is differentiable at $x=0$.

b) If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$.

c) The derivative $f'(x_0)$ is the gradient of the tangent to the graph at the point with $x$-coordinate $x_0$.

d) For $f(x)=x^3$, $f'(2)=6$.

**Key idea.** The definition of the derivative; the link between differentiable and continuous; the geometric meaning.

**How to start**
1. Recall the two one-sided limits of $|x|$ at $0$.
2. Part d: use the result $f'(2)=12$ already found.

**Solution**

a) **False.** For $y=|x|$ we have $y(0)=0$ and the quotient $\dfrac{|x|-0}{x-0}=\dfrac{|x|}{x}$. The right-hand limit is $1$ and the left-hand limit is $-1$; the two limits differ, so $y=|x|$ is not differentiable at $x=0$.

b) **True.** If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$. Indeed, for $x\neq x_0$:
$$f(x)-f(x_0)=\frac{f(x)-f(x_0)}{x-x_0}\cdot(x-x_0)\to f'(x_0)\cdot0=0\quad(x\to x_0),$$
that is, $\lim_{x\to x_0}f(x)=f(x_0)$.

c) **True.** By the geometric meaning of the derivative, $f'(x_0)$ is the gradient of the tangent to the graph of $y=f(x)$ at the point with $x$-coordinate $x_0$.

d) **False.** For $f(x)=x^3$ we have $f'(x)=3x^2$, so $f'(2)=3\cdot4=12$, not $6$.

So statements b), c) are true; statements a), d) are false.

**Answer.** a) False; b) True; c) True; d) False.
:::

### Example 2. Checking differentiation rules

The rules let you differentiate quickly, as long as you spot products, quotients and composite functions correctly.

:::example
Decide whether each statement is true or false:

a) $\left(\sqrt x\right)'=\dfrac1{\sqrt x}$.

b) $(uv)'=u'v+uv'$.

c) $\left(e^{2x}\right)'=2e^{2x}$.

d) $\left(2^x\right)'=2^x$.

**Key idea.** The table of derivatives and the chain rule.

**How to start**
1. Compare each statement with the formulas.
2. Watch the coefficients and the factor $\ln a$.

**Solution**

a) **False.** The correct formula is $\left(\sqrt x\right)'=\dfrac1{2\sqrt x}$ $(x>0)$, not $\dfrac1{\sqrt x}$.

b) **True.** This is the product rule: $(uv)'=u'v+uv'$.

c) **True.** By the chain rule with $u=2x$: $\left(e^{2x}\right)'=e^{2x}\cdot(2x)'=2e^{2x}$.

d) **False.** The correct formula is $\left(a^x\right)'=a^x\ln a$, so $\left(2^x\right)'=2^x\ln2$, which differs from $2^x$ because $\ln2\neq1$.

So statements b), c) are true; statements a), d) are false.

**Answer.** a) False; b) True; c) True; d) False.
:::

### Example 3. From height to velocity and acceleration

Velocity is the derivative of height, and acceleration is the derivative of velocity.

:::example
Suppose a ball is thrown vertically and after $t$ seconds is at height $s(t)=20t-5t^2$ metres (hypothetical figures).

a) Find the velocity at $t=1$ and the acceleration.

b) After how long does the ball reach its greatest height, and what is that height?

**Key idea.** $v=s'$, $a=s''$; at the highest point the velocity is $0$.

**How to start**
1. Find $v(t)$ and $a(t)$.
2. Solve $v(t)=0$ and then find $s$.

**Solution**

The velocity is $v(t)=s'(t)$ and the acceleration is $a(t)=s''(t)$, with $t\ge0$. From $s(t)=20t-5t^2$ we get
$$v(t)=20-10t,\qquad a(t)=-10.$$

a) Substituting $t=1$, we get $v(1)=20-10=10$ (m/s). The acceleration is the constant $a=-10$ (m/s$^2$) at every moment.

b) The ball is at its greatest height when the velocity changes sign from positive to negative, that is when $v(t)=0$. Solving $20-10t=0$ gives $t=2$. For $0\le t<2$ we have $v(t)>0$ (the ball is rising) and for $t>2$ we have $v(t)<0$ (the ball is falling). The greatest height is
$$s(2)=20\cdot2-5\cdot2^2=40-20=20\ \text{(m)}.$$

So a) $v(1)=10$ m/s and the acceleration is $-10$ m/s$^2$; b) after $2$ seconds the ball reaches its greatest height, which is $20$ m.

**Answer.** a) $v(1)=10$ m/s, $a=-10$ m/s$^2$; b) $t=2$ seconds, height $20$ m.
:::

### Example 4. Finding a derivative from first principles

Working from first principles is slower, but it shows why the rules are true.

:::example
Calculate from the definition:

a) $f(x)=x^2$ at $x_0=3$.

b) $f(x)=\dfrac1x$ at $x_0=2$.

**Solution**

a) For $x\neq3$: $\dfrac{x^2-9}{x-3}=\dfrac{(x-3)(x+3)}{x-3}=x+3$. As $x\to3$ this tends to $6$. So $f'(3)=6$.

b) For $x\neq2$:
$$\frac{\frac1x-\frac12}{x-2}=\frac{\frac{2-x}{2x}}{x-2}=-\frac{1}{2x}.$$
As $x\to2$ this tends to $-\dfrac14$. So $f'(2)=-\dfrac14$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Substituting $x=x_0$ straight into the quotient.**

**Common slip.** $\dfrac{x^2-9}{x-3}$ at $x=3$ gives $\dfrac00=0$, so $f'(3)=0$.

**Why?** $\dfrac00$ is undefined; we must cancel the factor $x-3$ first.

**Try this instead.** The quotient equals $x+3$, so the limit is $6$.
:::

:::warning
**The derivative of a product is the product of the derivatives.**

**Common slip.** $(x\cdot x^2)'=1\cdot2x=2x$.

**Why?** The product rule has two terms, $u'v+uv'$.

**Try this instead.** $(x^3)'=3x^2$, and $1\cdot x^2+x\cdot2x=3x^2$.
:::

:::warning
**Confusing the second derivative with the square of the derivative.**

**Common slip.** $(e^{2x})''=\left((e^{2x})'\right)^2=4e^{4x}$.

**Why?** $y''$ is the derivative of $y'$, not the square of $y'$.

**Try this instead.** $(e^{2x})''=\left(2e^{2x}\right)'=4e^{2x}$.
:::

:::warning
**Assuming continuous means differentiable.**

**Common slip.** $y=|x|$ is continuous at $0$, so it is differentiable at $0$.

**Why?** The converse of the theorem is false; the one-sided limits are $1$ and $-1$.

**Try this instead.** $|x|$ is continuous but not differentiable at $0$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Check the units as you differentiate. If position is in metres and time is in seconds, what units should velocity and acceleration have?

### Recall

:::exercise Recall
Differentiate:

a) $y=x^5-4x^3+2x-9$.

b) $y=3\sqrt x-\dfrac2x$.

c) $y=\sqrt x-\dfrac{x^2}2+7$.

d) $y=\pi$.

::hint
**Key idea.** The table of derivatives, $(u\pm v)'=u'\pm v'$, $(ku)'=ku'$.

**How to start**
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

:::exercise Recall
Find the second derivative:

a) $y=x^5-2x^3+x$.

b) $y=e^{3x}$.

c) $y=\ln(2x+1)$.

d) $y=x^2e^x$.

::hint
**Key idea.** $y''=(y')'$; the product, quotient and chain rules.

**How to start**
1. Find $y'$ first.
2. Differentiate $y'$, using the rules again if needed.

::solution
The second derivative of $y=f(x)$ is $y''=(y')'$. We use the formulas $(x^n)'=nx^{n-1}$, $\left(e^{kx}\right)'=ke^{kx}$, $(\ln u)'=\dfrac{u'}{u}$, $(uv)'=u'v+uv'$ and $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.

a) The function is defined on $\mathbb R$. We have $y'=5x^4-6x^2+1$. Hence
$$y''=(5x^4-6x^2+1)'=20x^3-12x.$$

b) $y'=3e^{3x}$. Hence
$$y''=3\cdot3e^{3x}=9e^{3x}.$$

c) Condition: $2x+1>0$, that is $x>-\dfrac12$. We have $y'=\dfrac{2}{2x+1}$. Hence
$$y''=\frac{0\cdot(2x+1)-2\cdot2}{(2x+1)^2}=-\frac{4}{(2x+1)^2}.$$

d) By the product rule, we have
$$y'=2xe^x+x^2e^x=(x^2+2x)e^x.$$
Applying the same rule to $y'$, we get
$$\begin{aligned}y''&=(2x+2)e^x+(x^2+2x)e^x\\&=(x^2+4x+2)e^x.\end{aligned}$$

So a) $y''=20x^3-12x$; b) $y''=9e^{3x}$; c) $y''=-\dfrac{4}{(2x+1)^2}$; d) $y''=(x^2+4x+2)e^x$.

**Answer.** a) $20x^3-12x$; b) $9e^{3x}$; c) $-\dfrac4{(2x+1)^2}$; d) $(x^2+4x+2)e^x$.
:::

### Understanding

:::exercise Understanding
Calculate the derivative from the definition:

a) $f(x)=2x^2-x$ at $x_0=1$.

b) $f(x)=x^3$ at $x_0=2$.

c) $f(x)=\dfrac1x$ at $x_0=-1$.

d) $f(x)=\sqrt x$ at $x_0=4$.

::hint
**Key idea.** $f'(x_0)=\displaystyle\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$.

**How to start**
1. Form the quotient and factorise the numerator to show a factor $x-x_0$ (part d: multiply by the conjugate).
2. Cancel, then let $x\to x_0$.

::solution
Apply the definition: $f'(x_0)=\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$.

a) $f(1)=2\cdot1^2-1=1$. For $x\neq1$:
$$\frac{f(x)-f(1)}{x-1}=\frac{2x^2-x-1}{x-1}=\frac{(2x+1)(x-1)}{x-1}=2x+1.$$
As $x\to1$, $2x+1\to3$. So $f'(1)=3$.

b) $f(2)=2^3=8$. For $x\neq2$:
$$\frac{f(x)-f(2)}{x-2}=\frac{x^3-8}{x-2}=\frac{(x-2)\left(x^2+2x+4\right)}{x-2}=x^2+2x+4.$$
As $x\to2$, $x^2+2x+4\to4+4+4=12$. So $f'(2)=12$.

c) $f(-1)=\dfrac1{-1}=-1$. For $x\neq0$, $x\neq-1$:
$$\frac{f(x)-f(-1)}{x-(-1)}=\frac{\frac1x+1}{x+1}=\frac{\frac{1+x}{x}}{x+1}=\frac1x.$$
As $x\to-1$, $\dfrac1x\to-1$. So $f'(-1)=-1$.

d) $f(4)=\sqrt4=2$. For $x>0$, $x\neq4$:
$$\frac{f(x)-f(4)}{x-4}=\frac{\sqrt x-2}{x-4}=\frac{\sqrt x-2}{(\sqrt x-2)(\sqrt x+2)}=\frac{1}{\sqrt x+2}.$$
As $x\to4$, $\dfrac{1}{\sqrt x+2}\to\dfrac14$. So $f'(4)=\dfrac14$.

So $f'(1)=3$, $f'(2)=12$, $f'(-1)=-1$, $f'(4)=\dfrac14$.
:::

:::exercise Understanding
Write the equation of the tangent to the graph:

a) $y=x^2$ at the point with $x$-coordinate $-1$.

b) $y=x^3$ at the point with $x$-coordinate $2$.

c) $y=\dfrac1x$ at the point with $x$-coordinate $\dfrac12$.

::hint
**Key idea.** $y=f'(x_0)(x-x_0)+f(x_0)$; $(x^2)'=2x$, $(x^3)'=3x^2$, $\left(\dfrac1x\right)'=-\dfrac1{x^2}$.

**How to start**
1. Calculate $f(x_0)$ and $f'(x_0)$.
2. Substitute into the formula and simplify.

::solution
The equation of the tangent to the graph of $y=f(x)$ at the point with $x$-coordinate $x_0$ is
$$y=f'(x_0)(x-x_0)+f(x_0).$$

a) For $f(x)=x^2$ we have $f'(x)=2x$. At $x_0=-1$: $f(-1)=1$ and $f'(-1)=-2$. The tangent is
$$y=-2(x+1)+1=-2x-1.$$

b) For $f(x)=x^3$ we have $f'(x)=3x^2$. At $x_0=2$: $f(2)=8$ and $f'(2)=12$. The tangent is
$$y=12(x-2)+8=12x-16.$$

c) For $f(x)=\dfrac1x$ we have $f'(x)=-\dfrac{1}{x^2}$. At $x_0=\dfrac12$: $f\left(\dfrac12\right)=2$ and $f'\left(\dfrac12\right)=-\dfrac{1}{1/4}=-4$. The tangent is
$$y=-4\left(x-\frac12\right)+2=-4x+4.$$

So the tangents are $y=-2x-1$, $y=12x-16$ and $y=-4x+4$ respectively.
:::

:::exercise Understanding
Suppose an object moves with $s(t)=t^3-3t^2+5t$ metres after $t$ seconds (hypothetical figures).

a) Find the velocity and acceleration at $t=2$. Is the motion speeding up or slowing down?

b) Find the time when the acceleration is $0$ and the velocity then.

::hint
**Key idea.** $v=s'$, $a=s''$; speeding up when $v$ and $a$ have the same sign.

**How to start**
1. Find $v(t)$ and $a(t)$.
2. Substitute the values and check the signs.

::solution
The instantaneous velocity is the first derivative of the position and the instantaneous acceleration is the second derivative: $v(t)=s'(t)$, $a(t)=s''(t)$, with $t\ge0$. From $s(t)=t^3-3t^2+5t$ we get
$$v(t)=3t^2-6t+5,\qquad a(t)=6t-6.$$

a) Substituting $t=2$, we get $v(2)=3\cdot4-6\cdot2+5=5$ (m/s) and $a(2)=6\cdot2-6=6$ (m/s$^2$). Since $v(2)>0$ and $a(2)>0$ have the same sign, the motion is speeding up at $t=2$.

b) Solving $a(t)=0$, that is $6t-6=0$, gives $t=1$ (which satisfies $t\ge0$). Then $v(1)=3-6+5=2$ (m/s).

So a) at $t=2$ seconds the velocity is $5$ m/s, the acceleration is $6$ m/s$^2$ and the motion is speeding up; b) the acceleration is $0$ at $t=1$ second, when the velocity is $2$ m/s.

**Answer.** a) $v=5$ m/s, $a=6$ m/s$^2$, speeding up; b) $t=1$ second, $v=2$ m/s.
:::

### Application

:::exercise Application
Suppose an object falls freely and after $t$ seconds has fallen $s(t)=5t^2$ metres (hypothetical figures).

a) Find the instantaneous velocity at $t=3$ from the definition.

b) Using $s'(t)=10t$, after how many seconds does the object reach a velocity of $40$ m/s?

::hint
**Key idea.** $v(t_0)=s'(t_0)$.

**How to start**
1. a) Simplify $\dfrac{5t^2-45}{t-3}$.
2. b) Solve $10t=40$.

::solution
The instantaneous velocity at time $t_0$ is $v(t_0)=s'(t_0)=\lim_{t\to t_0}\dfrac{s(t)-s(t_0)}{t-t_0}$.

a) $s(3)=5\cdot3^2=45$. For $t\neq3$:
$$\frac{s(t)-s(3)}{t-3}=\frac{5t^2-45}{t-3}=\frac{5(t-3)(t+3)}{t-3}=5(t+3).$$
As $t\to3$, $5(t+3)\to30$. So $v(3)=30$ m/s.

b) The velocity at time $t$ is $v(t)=s'(t)=10t$. Setting $v(t)=40$ gives $10t=40$, so $t=4$ (seconds), which satisfies $t>0$.

So the instantaneous velocity at $t=3$ seconds is $30$ m/s, and the object reaches a velocity of $40$ m/s after $4$ seconds.
:::

:::exercise Application
Suppose the temperature of a cup of water after $t$ minutes is $T(t)=20+60e^{-0.1t}$ ($^\circ$C) (hypothetical figures). Find $T'(10)$ (to one decimal place) and state its meaning.

::hint
**Key idea.** $\left(e^{kt}\right)'=ke^{kt}$, $e^{-1}=\dfrac1e\approx0.3679$.

**How to start**
1. Find $T'(t)$ using the chain rule.
2. Substitute $t=10$.

::solution
The temperature is $T(t)=20+60e^{-0.1t}$ ($^\circ$C), where $t$ is the number of minutes ($t\ge0$). The rate of change of temperature is $T'(t)$.

By the chain rule:
$$T'(t)=0+60\cdot(-0.1)e^{-0.1t}=-6e^{-0.1t}.$$

Substituting $t=10$, we get
$$T'(10)=-6e^{-1}=-\frac6e\approx-2.2.$$

The negative sign shows that the temperature is falling.

So after $10$ minutes the temperature of the water is falling at a rate of about $2.2\,^\circ\text{C}$ per minute.

**Answer.** $T'(10)\approx-2.2$ ($^\circ$C per minute), meaning the temperature is falling.
:::

:::exercise Application
Revisit logarithms. Using $a^x=e^{x\ln a}$ and the change of base formula $\log_ax=\dfrac{\ln x}{\ln a}$, differentiate:

a) $y=3^x$.

b) $y=\log_2x$.

::hint
**Key idea.** $(e^u)'=u'e^u$ and $(\ln x)'=\dfrac1x$.

**How to start**
1. Rewrite the function using $e$ or $\ln$.
2. Differentiate, remembering that $\ln a$ is a constant.

::solution
a) $3^x=e^{x\ln3}$. Apply the chain rule with $u=x\ln3$ (where $\ln3$ is a constant):
$$y'=e^{x\ln3}\cdot(x\ln3)'=\ln3\cdot e^{x\ln3}=3^x\ln3.$$

b) Condition: $x>0$. By the change of base formula, $y=\log_2x=\dfrac{\ln x}{\ln2}$, where $\dfrac1{\ln2}$ is a constant. Therefore
$$y'=\frac{1}{\ln2}\cdot(\ln x)'=\frac{1}{x\ln2}.$$

So $\left(3^x\right)'=3^x\ln3$ and $\left(\log_2x\right)'=\dfrac{1}{x\ln2}$.

**Answer.** a) $3^x\ln3$; b) $\dfrac1{x\ln2}$.
:::

### Challenge

:::exercise Challenge
Let $f(x)=(x-1)(x-2)(x-3)$. Find $f'(1)+f'(2)+f'(3)$.

::hint
**Key idea.** The product rule for three factors: $(uvw)'=u'vw+uv'w+uvw'$.

**How to start**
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
:::

:::exercise Challenge
A business produces $x$ units, where $0\le x\le50$. Its revenue is $R=160x$ and its cost is $C=2x^2+40x+700$, both in thousands of đồng. What is the greatest profit it can make?

::hint
Write profit as revenue minus cost. Where does its derivative change from positive to negative?

::solution
Profit in thousands of đồng is $P(x)=-2x^2+120x-700$. Its derivative $P'(x)=120-4x$ is positive before 30 and negative after 30. Since 30 lies in the allowed range, producing 30 units gives the maximum profit of $P(30)=1100$ thousand đồng, or 1,100,000 đồng.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [The derivative](lesson:derivative-definition)
- [Rules of differentiation](lesson:differentiation-rules)
- [The second derivative](lesson:second-derivative)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:derivatives) a go. If anything still feels shaky, a practice level below will help it settle.
