---
title: Derivatives and differentials
description: Derivatives from the definition, inverse and inverse trig functions, parametric curves, higher derivatives with Leibniz's rule, and differentials for estimates.
minutes: 50
---

:::goals
- Find a derivative at a point from the definition, especially where a function changes formula.
- Know the derivatives of the inverse trigonometric functions and see why they look the way they do.
- Differentiate parametric functions, and use logarithmic differentiation when both base and exponent vary.
- Find an $n$th derivative with Leibniz's rule, and use differentials to estimate a quantity quickly.
:::

At school you differentiated $x^3$, $\sin x$ and $e^x$, and you learnt that a derivative is the gradient of a tangent and an instantaneous speed. Most of that carries straight over to first year, so this lesson does not start again from scratch. It fills the gaps that Calculus I exams like to probe: the derivative at the "join" of a piecewise function, the derivatives of $\arcsin x$ and $\arctan x$, tenth or $n$th derivatives, and differentials.

One idea runs through the whole lesson. Near a point, the graph of a differentiable function looks almost like a straight line. Zoom in far enough and the curve "straightens out" into its tangent. The differential is the name first year gives to that line, and it lets you estimate $\sqrt{4.02}$, or the paint needed to coat a ball, with a single multiplication.

:::note Where this sits in a syllabus
This matches the section on derivatives and differentials in chapter 1 of Calculus I; at MIT it belongs to the start of 18.01.
:::

## The derivative at a point

:::definition Derivative
Let $f$ be defined on an interval containing $x_0$. If the limit
$$f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$$
exists and is finite, we say $f$ is **differentiable** at $x_0$ and call that number the derivative of $f$ at $x_0$. Replacing $h\to0$ by $h\to0^+$ or $h\to0^-$ gives the **right derivative** $f'(x_0^+)$ and the **left derivative** $f'(x_0^-)$. $f$ is differentiable at $x_0$ exactly when both one-sided derivatives exist and are equal.
:::

If $f$ is differentiable at $x_0$, then $f$ is continuous at $x_0$, because $f(x_0+h)-f(x_0)=\dfrac{f(x_0+h)-f(x_0)}{h}\cdot h\to f'(x_0)\cdot0=0$. The converse is false: continuous does not mean differentiable. A graph with a "corner" is the most familiar example.

For elementary functions you use the table and the rules. The definition is really needed only at points where the formula stops working, such as where a function changes formula or where an expression is undefined.

:::example A corner and a smooth join
Decide whether $f(x)=|x|$ and $g(x)=x|x|$ are differentiable at $x=0$.

**Solution.** For $f$, we have $\dfrac{f(h)-f(0)}{h}=\dfrac{|h|}{h}$. As $h\to0^+$ the ratio equals $1$; as $h\to0^-$ it equals $-1$. So $f'(0^+)=1\neq-1=f'(0^-)$, and $f$ is not differentiable at $0$, even though it is continuous there.

For $g$, we have $\dfrac{g(h)-g(0)}{h}=\dfrac{h|h|}{h}=|h|\to0$ as $h\to0$. So $g'(0)=0$.

Therefore $|x|$ is not differentiable at $0$, while $x|x|$ is differentiable at $0$ with derivative $0$. One extra factor of $x$ has "rounded off" the corner.
:::

## Rules, and the derivative of an inverse

The sum, product and quotient rules and the chain rule $\left(f(u(x))\right)'=f'(u)\cdot u'(x)$ are the same as at school. First year adds one more rule, for inverse functions.

:::theorem Derivative of an inverse function
Let $y=f(x)$ be continuous and strictly monotonic on an interval, and differentiable at $x_0$ with $f'(x_0)\neq0$. Then the inverse $x=f^{-1}(y)$ is differentiable at $y_0=f(x_0)$ and
$$\left(f^{-1}\right)'(y_0)=\frac{1}{f'(x_0)}.$$
:::

Geometrically, the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y=x$, so the gradient of a tangent becomes its reciprocal. Applying this to $y=\arcsin x$, that is $x=\sin y$ with $y\in\left[-\frac\pi2,\frac\pi2\right]$, gives $(\arcsin x)'=\dfrac{1}{\cos y}=\dfrac{1}{\sqrt{1-\sin^2y}}=\dfrac{1}{\sqrt{1-x^2}}$. We may take the positive root because $\cos y\geq0$ on that interval. Doing the same for the others gives the table below.

| Function | Derivative | Function | Derivative |
|---|---|---|---|
| $\arcsin x$ | $\dfrac{1}{\sqrt{1-x^2}}$ | $\arctan x$ | $\dfrac{1}{1+x^2}$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1-x^2}}$ | $\operatorname{arccot} x$ | $-\dfrac{1}{1+x^2}$ |
| $a^x$ | $a^x\ln a$ | $\log_a x$ | $\dfrac{1}{x\ln a}$ |

For a function of the form $u(x)^{v(x)}$, such as $x^x$, you cannot use the rule for $x^\alpha$ or for $a^x$, because both the base and the exponent vary. The method is **logarithmic differentiation**: take $\ln$ of both sides, then differentiate.

:::example The chain rule and logarithmic differentiation
Differentiate $y=\ln\left(x+\sqrt{x^2+1}\right)$, and $z=x^x$ for $x>0$.

**Solution.** For $y$, let $u=x+\sqrt{x^2+1}$. Then $u'=1+\dfrac{x}{\sqrt{x^2+1}}=\dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}$. So
$$y'=\frac{u'}{u}=\frac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}\cdot\frac{1}{x+\sqrt{x^2+1}}=\frac{1}{\sqrt{x^2+1}}.$$

For $z$, take logs: $\ln z=x\ln x$. Differentiating both sides with respect to $x$,
$$\frac{z'}{z}=\ln x+x\cdot\frac1x=\ln x+1.$$
So $z'=x^x(\ln x+1)$.

Therefore $y'=\dfrac{1}{\sqrt{x^2+1}}$ and $(x^x)'=x^x(\ln x+1)$. An expression as tangled as $y$ has a surprisingly neat derivative.
:::

### Parametric functions

Many curves are described by giving both $x$ and $y$ in terms of a parameter $t$, such as the position of an object over time. If $x=x(t)$ and $y=y(t)$ are differentiable and $x'(t)\neq0$, the gradient of the tangent is
$$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}.$$

:::example The tangent to an ellipse
An ellipse is given by $x=2\cos t$, $y=\sin t$. Find $\dfrac{dy}{dx}$ at the point where $t=\dfrac\pi4$.

**Solution.** We have $x'(t)=-2\sin t$ and $y'(t)=\cos t$. So
$$\frac{dy}{dx}=\frac{\cos t}{-2\sin t}=-\frac12\cot t.$$

At $t=\dfrac\pi4$, $\cot\dfrac\pi4=1$, so $\dfrac{dy}{dx}=-\dfrac12$.

Therefore the tangent at the point $\left(\sqrt2,\dfrac{\sqrt2}{2}\right)$ has gradient $-\dfrac12$.
:::

## Higher derivatives and Leibniz's rule

The second derivative is $f''=(f')'$, and so on up to order $n$, written $f^{(n)}$. A few functions have an $n$th derivative that can be written as a formula, because they repeat in a pattern:
$$\left(e^{ax}\right)^{(n)}=a^ne^{ax},\qquad(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}{2}\right),\qquad\left(\frac{1}{x+a}\right)^{(n)}=\frac{(-1)^n\,n!}{(x+a)^{n+1}}.$$

For a product of two functions, the $n$th derivative looks exactly like the binomial expansion.

:::theorem Leibniz's rule
If $u$ and $v$ have derivatives up to order $n$, then
$$(uv)^{(n)}=\sum_{k=0}^{n}\binom{n}{k}u^{(k)}v^{(n-k)}=u^{(n)}v+\binom n1u^{(n-1)}v'+\binom n2u^{(n-2)}v''+\dots+uv^{(n)}.$$
:::

The rule pays off most when one factor is a low-degree polynomial: its higher derivatives are $0$, so only a few terms survive.

:::example A tenth derivative
Find the tenth derivative of $y=x^2e^x$.

**Solution.** Let $u=e^x$ and $v=x^2$. Then $u^{(k)}=e^x$ for every $k$, while $v'=2x$, $v''=2$ and $v^{(k)}=0$ for $k\geq3$. By Leibniz's rule, only the first three terms are non-zero:
$$y^{(10)}=e^x\cdot x^2+\binom{10}{1}e^x\cdot2x+\binom{10}{2}e^x\cdot2=e^x\left(x^2+20x+90\right).$$

Therefore $y^{(10)}=e^x\left(x^2+20x+90\right)$. Differentiating one step at a time would take ten long calculations.
:::

## Differentials and linear approximation

:::definition Differential
If $f$ is differentiable at $x$, the **differential** of $f$ at $x$ for an increment $\Delta x$ is
$$df=f'(x)\,\Delta x.$$
For $f(x)=x$ we get $dx=\Delta x$, so we usually write $df=f'(x)\,dx$.
:::

The true increment $\Delta f=f(x+\Delta x)-f(x)$ is the rise along the curve; the differential $df$ is the rise along the tangent. When $\Delta x$ is small the two are close, and their difference is much smaller than $\Delta x$. This gives the approximation
$$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\,\Delta x.$$
For example, with $f(x)=\sqrt x$, $x_0=4$ and $\Delta x=0.02$, we get $\sqrt{4.02}\approx2+\dfrac{1}{2\sqrt4}\cdot0.02=2.005$, while the true value is $2.00499\ldots$

:::example Paint on a ball
A decorative wooden ball of radius $12$ cm is given a coat of paint $0.1$ cm thick. Use differentials to estimate the volume of paint needed, to the nearest cm$^3$.

**Solution.** A ball of radius $r$ has volume $V=\dfrac43\pi r^3$, so $V'(r)=4\pi r^2$. The paint is $\Delta V$ for $r=12$ and $\Delta r=0.1$. We have
$$\Delta V\approx dV=4\pi r^2\,\Delta r=4\pi\cdot144\cdot0.1=57.6\pi\approx181\ \text{cm}^3.$$

Therefore about $181$ cm$^3$ of paint is needed. Notice that $4\pi r^2$ is the surface area of the sphere: a thin coat has volume roughly area times thickness. The exact value is about $182.5$ cm$^3$, an error of under one per cent.
:::

:::warning Common slips
- **Finding the derivative at a join by differentiating each formula and substituting.** This only works if the function is continuous there; the safest route is the definition.
- **Losing the minus sign** in $(\arccos x)'=-\dfrac{1}{\sqrt{1-x^2}}$ and $(\operatorname{arccot}x)'=-\dfrac{1}{1+x^2}$.
- **Using $(x^\alpha)'=\alpha x^{\alpha-1}$ on $x^x$.** The result $x\cdot x^{x-1}=x^x$ is wrong; you need logarithmic differentiation.
- **For parametric functions, the second derivative is not $\dfrac{y''(t)}{x''(t)}$.** It is $\dfrac{d}{dx}\left(\dfrac{dy}{dx}\right)=\dfrac{\left(\frac{dy}{dx}\right)'_t}{x'(t)}$.
:::

## Common exam question types

Exam questions on derivatives rarely just ask you to apply the table. They usually test whether you understand the definition and can choose the right technique for each kind of function.

| Type | How to spot it | What to do |
|---|---|---|
| Differentiability at a join | a piecewise function, "differentiable at $x_0$" | check continuity first, then compare the left and right derivatives from the definition |
| Functions of the form $u^v$ | the variable is in both base and exponent | take logarithms of both sides, then differentiate |
| Implicit functions | $F(x,y)=0$ that cannot be solved for $y$ | differentiate both sides with respect to $x$, treating $y=y(x)$ |
| Parametric functions | $x=x(t)$, $y=y(t)$ | $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$ |
| $n$-th derivatives | "find $y^{(n)}$" | split into partial fractions, or use Leibniz's formula |
| Approximation | "use differentials to approximate" | $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$ with an easy $x_0$ |

:::example Choosing parameters for differentiability at a join (exam style)
Find $a$ and $b$ such that $f(x)=x^2$ for $x\le1$ and $f(x)=ax+b$ for $x>1$ is differentiable at $x=1$.

**Solution.** A differentiable function must be continuous. The right limit at $1$ is $a+b$ and $f(1)=1$, so we need $a+b=1$.

The left derivative at $1$ is $(x^2)'\big|_{x=1}=2$. With $a+b=1$, the right derivative is
$$\lim_{h\to0^+}\frac{a(1+h)+b-1}{h}=\lim_{h\to0^+}\frac{ah}{h}=a.$$
The function is differentiable when the one-sided derivatives agree: $a=2$, hence $b=-1$.

Therefore $a=2$ and $b=-1$. Geometrically, the line $y=2x-1$ is exactly the tangent to the parabola at $(1, 1)$, so the two pieces join smoothly, without a corner.
:::

:::graph The parabola $y=x^2$ joins smoothly with the tangent $y=2x-1$ at $(1, 1)$
alt: On the left is the parabola y equals x squared; from the point (1, 1) on, the graph continues as the line y equals 2x minus 1, which is exactly the tangent to the parabola there, so the join has no corner
x: -2..3
y: -1..5
plot: x^2 ; -2..1
plot: 2*x-1 ; 1..3
plot: x^2 ; 1..2.2 ; dashed
point: (1, 1)
:::

:::example Approximating with differentials (exam style)
Use differentials to approximate $\sqrt[3]{8.06}$.

**Solution.** Take $f(x)=\sqrt[3]x$ at $x_0=8$, with $\Delta x=0.06$. We have $f(8)=2$ and
$$f'(x)=\frac1{3\sqrt[3]{x^2}},\qquad f'(8)=\frac1{3\cdot4}=\frac1{12}.$$
Hence
$$\sqrt[3]{8.06}\approx f(8)+f'(8)\cdot0.06=2+\frac{0.06}{12}=2.005.$$

Therefore $\sqrt[3]{8.06}\approx2.005$. A calculator gives $2.004988\ldots$, so the error is only about one hundred-thousandth. The key is to choose $x_0$ close to $8.06$ where $f$ and $f'$ can be worked out mentally.
:::

## Key terms

:::terms
- derivative | đạo hàm
- differentiable | khả vi
- left / right derivative | đạo hàm trái / phải
- derivative of an inverse function | đạo hàm hàm ngược
- logarithmic differentiation | đạo hàm loga
- parametric function | hàm cho dưới dạng tham số
- higher-order derivative | đạo hàm cấp cao
- differential | vi phân
- linear approximation | xấp xỉ tuyến tính
:::

## Summary

- $f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}$; differentiable implies continuous, but not the other way round.
- $(f^{-1})'(y_0)=\frac{1}{f'(x_0)}$; $(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$, $(\arctan x)'=\frac{1}{1+x^2}$.
- For $u^v$, take $\ln$ of both sides and differentiate. Parametric: $\frac{dy}{dx}=\frac{y'(t)}{x'(t)}$.
- Leibniz: $(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}$.
- $df=f'(x)\,dx$ and $f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\,\Delta x$.

## Practice

Work each one on paper first. For the higher-derivative questions, try the first few orders to see the pattern for yourself.

:::exercise
Let $f(x)=x^2\sin\dfrac1x$ for $x\neq0$ and $f(0)=0$. Use the definition to find $f'(0)$.

::hint
**What you need:** the definition of the derivative; the squeeze theorem.

**Steps:**
1. Write the ratio $\dfrac{f(h)-f(0)}{h}$ and simplify.
2. Use $\left|\sin\dfrac1h\right|\leq1$.

::solution
We have
$$\frac{f(h)-f(0)}{h}=\frac{h^2\sin\frac1h}{h}=h\sin\frac1h.$$

Since $\left|h\sin\dfrac1h\right|\leq|h|$ and $|h|\to0$ as $h\to0$, the squeeze theorem gives $h\sin\dfrac1h\to0$.

Therefore $f'(0)=0$.

**Answer.** $f'(0)=0$.
:::

:::exercise
Differentiate $y=x\arcsin x+\sqrt{1-x^2}$ on the interval $(-1, 1)$.

::hint
**What you need:** the product rule, $(\arcsin x)'=\dfrac{1}{\sqrt{1-x^2}}$, the chain rule.

**Steps:**
1. Differentiate $x\arcsin x$ with the product rule.
2. Differentiate $\sqrt{1-x^2}$ and add.

::solution
We have
$$\left(x\arcsin x\right)'=\arcsin x+\frac{x}{\sqrt{1-x^2}}$$
and
$$\left(\sqrt{1-x^2}\right)'=\frac{-2x}{2\sqrt{1-x^2}}=-\frac{x}{\sqrt{1-x^2}}.$$

Adding, the two fractions cancel, so $y'=\arcsin x$.

Therefore $y'=\arcsin x$. This is also how one finds an antiderivative of $\arcsin x$.

**Answer.** $y'=\arcsin x$.
:::

:::exercise
Differentiate $y=x^{\sin x}$ for $x>0$.

::hint
**What you need:** logarithmic differentiation.

**Steps:**
1. Take logs: $\ln y=\sin x\ln x$.
2. Differentiate both sides, then multiply by $y$.

::solution
Taking logs, $\ln y=\sin x\cdot\ln x$. Differentiating both sides with respect to $x$,
$$\frac{y'}{y}=\cos x\ln x+\frac{\sin x}{x}.$$

So $y'=x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}{x}\right)$.

**Answer.** $y'=x^{\sin x}\left(\cos x\ln x+\dfrac{\sin x}{x}\right)$.
:::

:::exercise
Find the $n$th derivative of $y=\dfrac{1}{x^2-1}$.

::hint
**What you need:** partial fractions; $\left(\dfrac{1}{x+a}\right)^{(n)}=\dfrac{(-1)^nn!}{(x+a)^{n+1}}$.

**Steps:**
1. Write $\dfrac{1}{x^2-1}=\dfrac12\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)$.
2. Apply the formula to each fraction.

::solution
We have $\dfrac{1}{x^2-1}=\dfrac{1}{(x-1)(x+1)}=\dfrac12\left(\dfrac{1}{x-1}-\dfrac{1}{x+1}\right)$.

Applying the formula for the $n$th derivative of $\dfrac{1}{x+a}$ with $a=-1$ and $a=1$ gives
$$y^{(n)}=\frac{(-1)^n\,n!}{2}\left(\frac{1}{(x-1)^{n+1}}-\frac{1}{(x+1)^{n+1}}\right).$$

That is the formula for the $n$th derivative. For $n=1$ it gives $-\dfrac12\left(\dfrac{1}{(x-1)^2}-\dfrac{1}{(x+1)^2}\right)=\dfrac{-2x}{(x^2-1)^2}$, which matches differentiating directly.

**Answer.** $y^{(n)}=\dfrac{(-1)^n\,n!}{2}\left(\dfrac{1}{(x-1)^{n+1}}-\dfrac{1}{(x+1)^{n+1}}\right)$.
:::

:::exercise
Find the twentieth derivative of $y=x^2\sin x$.

::hint
**What you need:** Leibniz's rule; $(\sin x)^{(k)}=\sin\left(x+\dfrac{k\pi}{2}\right)$.

**Steps:**
1. Let $u=\sin x$, $v=x^2$; only the first three terms are non-zero.
2. Simplify $\sin\left(x+10\pi\right)$, $\sin\left(x+\dfrac{19\pi}{2}\right)$, $\sin(x+9\pi)$.

::solution
Let $u=\sin x$ and $v=x^2$. Since $v^{(k)}=0$ for $k\geq3$, Leibniz's rule gives
$$y^{(20)}=x^2u^{(20)}+\binom{20}{1}2x\,u^{(19)}+\binom{20}{2}2\,u^{(18)}.$$

We have $u^{(20)}=\sin(x+10\pi)=\sin x$, $u^{(19)}=\sin\left(x+\dfrac{19\pi}{2}\right)=-\cos x$ and $u^{(18)}=\sin(x+9\pi)=-\sin x$. With $\binom{20}{1}=20$ and $\binom{20}{2}=190$, we get
$$y^{(20)}=x^2\sin x-40x\cos x-380\sin x.$$

**Answer.** $y^{(20)}=x^2\sin x-40x\cos x-380\sin x$.
:::

:::exercise
A point on the rim of a wheel rolling without slipping traces the cycloid $x=t-\sin t$, $y=1-\cos t$. Find $\dfrac{dy}{dx}$ in terms of $t$, and its value at $t=\dfrac\pi2$.

::hint
**What you need:** $\dfrac{dy}{dx}=\dfrac{y'(t)}{x'(t)}$.

**Steps:**
1. Find $x'(t)$ and $y'(t)$.
2. Form the ratio and substitute $t=\dfrac\pi2$.

::solution
We have $x'(t)=1-\cos t$ and $y'(t)=\sin t$. For $t$ with $\cos t\neq1$,
$$\frac{dy}{dx}=\frac{\sin t}{1-\cos t}=\frac{2\sin\frac t2\cos\frac t2}{2\sin^2\frac t2}=\cot\frac t2.$$

At $t=\dfrac\pi2$, $\dfrac{dy}{dx}=\cot\dfrac\pi4=1$.

Therefore $\dfrac{dy}{dx}=\cot\dfrac t2$, which equals $1$ at $t=\dfrac\pi2$.

**Answer.** $\cot\dfrac t2$; at $t=\dfrac\pi2$ it equals $1$.
:::

:::exercise
The function $y=y(x)$ is given by the equation $x^3+y^3=3xy$ (the folium of Descartes). Find $y'$ at the point $\left(\frac32,\frac32\right)$.

::hint
**What you need:** differentiate both sides with respect to $x$, treating $y$ as a function of $x$: $(y^3)'=3y^2y'$, $(xy)'=y+xy'$.

**Steps:**
1. Differentiate both sides and solve for $y'$.
2. Substitute the coordinates of the point.

::solution
Differentiating both sides with respect to $x$: $3x^2+3y^2y'=3y+3xy'$, so
$$y'=\frac{y-x^2}{y^2-x}.$$
The point $\left(\frac32,\frac32\right)$ lies on the curve because $\frac{27}8+\frac{27}8=\frac{27}4=3\cdot\frac94$. There
$$y'=\frac{\frac32-\frac94}{\frac94-\frac32}=\frac{-\frac34}{\frac34}=-1.$$

**Answer.** $y'=-1$.
:::

:::exercise
Find the $n$-th derivative of $y=xe^x$.

::hint
**What you need:** Leibniz's formula $(uv)^{(n)}=\sum\binom nk u^{(k)}v^{(n-k)}$.

**Steps:**
1. Take $u=x$, $v=e^x$; note that $u^{(k)}=0$ for $k\ge2$.
2. Only two terms remain.

::solution
With $u=x$ and $v=e^x$: $u'=1$, $u^{(k)}=0$ for $k\ge2$, and $v^{(m)}=e^x$. Leibniz's formula keeps only the terms $k=0$ and $k=1$:
$$y^{(n)}=x\,e^x+\binom n1\cdot1\cdot e^x=(x+n)e^x.$$
Check with $n=1$: $y'=e^x+xe^x=(x+1)e^x$, which is correct.

**Answer.** $y^{(n)}=(x+n)e^x$.
:::

:::exercise Applied
To measure the height of a tower, a surveyor stands $50$ m from its base and measures the angle of elevation of the top as $45^\circ$. The height is $h=50\tan\alpha$. If the angle measurement could be out by $1^\circ$, use differentials to estimate the error in the calculated height, to one decimal place in metres.

::hint
**What you need:** $dh=h'(\alpha)\,d\alpha$, with the angle in radians.

**Steps:**
1. Find $h'(\alpha)=\dfrac{50}{\cos^2\alpha}$ at $\alpha=\dfrac\pi4$.
2. Convert $1^\circ=\dfrac{\pi}{180}$ rad and multiply.

::solution
We have $h'(\alpha)=\dfrac{50}{\cos^2\alpha}$. At $\alpha=\dfrac\pi4$, $\cos^2\alpha=\dfrac12$, so $h'\left(\dfrac\pi4\right)=100$.

With $d\alpha=1^\circ=\dfrac{\pi}{180}$ rad,
$$dh=100\cdot\frac{\pi}{180}\approx1.7\ \text{m}.$$

Therefore the calculated height could be out by about $1.7$ m. A single degree of error in the angle costs nearly $2$ m, which is why surveyors need accurate angle instruments.

**Answer.** About $1.7$ m.
:::

:::exercise Challenge
Prove that $\arctan x+\arctan\dfrac1x=\dfrac\pi2$ for every $x>0$. You may use the fact that a function whose derivative is $0$ on an interval is constant on that interval (proved in the next lesson).

::hint
**What you need:** the derivative of $\arctan$ and the chain rule.

**Steps:**
1. Let $F(x)=\arctan x+\arctan\dfrac1x$ and find $F'(x)$.
2. Find $F(1)$ to pin down the constant.

::solution
Let $F(x)=\arctan x+\arctan\dfrac1x$ for $x>0$. Then
$$F'(x)=\frac{1}{1+x^2}+\frac{1}{1+\frac{1}{x^2}}\cdot\left(-\frac{1}{x^2}\right)=\frac{1}{1+x^2}-\frac{1}{x^2+1}=0.$$

Since $F'(x)=0$ on the interval $(0,+\infty)$, $F$ is constant there. And $F(1)=\arctan1+\arctan1=\dfrac\pi4+\dfrac\pi4=\dfrac\pi2$.

Therefore $\arctan x+\arctan\dfrac1x=\dfrac\pi2$ for every $x>0$. For $x<0$ the sum equals $-\dfrac\pi2$: the constant can differ on two separate intervals.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The derivative of $y=\arctan x$ is
A. $\dfrac{1}{\sqrt{1-x^2}}$.
B. $\dfrac{1}{\cos^2x}$.
C. $\dfrac{1}{1+x^2}$.
D. $-\dfrac{1}{1+x^2}$.
::key C
Option A is the derivative of $\arcsin x$; option B is the derivative of $\tan x$; option D is the derivative of $\operatorname{arccot}x$.

::mc TH
The derivative of $y=\ln(\sin x)$ on the interval $(0,\pi)$ is
A. $\cot x$.
B. $\dfrac{1}{\sin x}$.
C. $\tan x$.
D. $\cos x\ln(\sin x)$.
::key A
$y'=\dfrac{(\sin x)'}{\sin x}=\dfrac{\cos x}{\sin x}=\cot x$. Option B forgets to multiply by the derivative of the inner function.

::mc TH
The $n$th derivative of $y=e^{2x}$ is
A. $2e^{2x}$.
B. $n\,e^{2x}$.
C. $2n\,e^{2x}$.
D. $2^ne^{2x}$.
::key D
Each differentiation brings another factor of $2$, so after $n$ of them we get $2^ne^{2x}$.

::mc VD
At $x=1$, the function $f(x)=|x-1|$
A. has derivative $0$.
B. is continuous but not differentiable.
C. is not continuous.
D. has derivative $1$.
::key B
The right derivative is $1$ and the left derivative is $-1$, so there is no derivative; the function is still continuous at $1$.

::tf NB TH TH VD
Let $f(x)=x^3$, at $x_0=1$ with increment $\Delta x=dx=0.1$. Decide whether each statement is true or false:
a) $f'(1)=3$.
b) The differential is $df=0.3$.
c) The increment $\Delta f=f(1.1)-f(1)$ is exactly equal to $df$.
d) By linear approximation, $1.01^3\approx1.03$.
::key T T F T
a) True: $f'(x)=3x^2$. b) True: $df=3\cdot0.1$. c) False: $\Delta f=1.331-1=0.331\neq0.3$. d) True: $1+3\cdot0.01=1.03$; the exact value is $1.030301$.

::sa TH
Let $f(x)=xe^{2x}$. Find $f''(0)$.
::key 4
$f'(x)=e^{2x}(1+2x)$ and $f''(x)=e^{2x}(4+4x)$, so $f''(0)=4$.

::sa VD
A square copper sheet with side $50$ cm is heated, and each side grows by $0.02$ cm. Use differentials to estimate how many cm$^2$ the area of the sheet increases by.
::key 2
$S=a^2$, so $dS=2a\,da=2\cdot50\cdot0.02=2$ cm$^2$.
:::
