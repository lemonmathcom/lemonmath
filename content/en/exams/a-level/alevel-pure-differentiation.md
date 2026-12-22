---
title: "Pure Mathematics: differentiation"
description: "A-level Pure Mathematics: first principles, chain, product and quotient rules, stationary points, tangents, rates of change, implicit and parametric curves."
minutes: 50
---

:::goals
- Differentiate from first principles and use the derivatives of $x^n$, $e^x$, $\ln x$, $\sin x$, $\cos x$ and $\tan x$.
- Use the chain, product and quotient rules, including for connected rates of change.
- Find stationary points, decide their nature, and find tangents, normals and points of inflection.
- Differentiate curves given implicitly or by parametric equations.
:::

A doctor gives a patient a tablet, and the amount of medicine in the blood rises, peaks and slowly falls. When is it highest? When is it falling fastest? Both questions are about how quickly one quantity changes as another changes, and that is exactly what a derivative measures. In A-level Pure Mathematics, differentiation is the tool you reach for most often: it finds maxima and minima, tangents and normals, and the speed at which a balloon or a puddle grows.

Differentiation appears on every paper that contains Pure Mathematics. In England, Edexcel 9MA0 has two Pure papers (Papers 1 and 2, 2 hours and 100 marks each), while AQA 7357 and OCR A H240 each have three 2-hour, 100-mark papers that all contain Pure questions. In Cambridge 9709, basic differentiation is in Paper 1 (Pure Mathematics 1) and the product, quotient, implicit and parametric work is in Paper 3. The specifications differ in a few places, and the notes in this lesson say where.

Checked on 21 December 2026 against [the Pearson Edexcel 9MA0 specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 at a glance](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [AQA 7357 differentiation content](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/g-differentiation), [OCR H240 at a glance](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) and [the Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## First principles and the standard derivatives

The gradient of a curve at a point is the limit of the gradients of chords that get shorter and shorter. Take two points on $y=f(x)$, at $x$ and at $x+h$. The chord between them has gradient $\dfrac{f(x+h)-f(x)}{h}$. As $h$ tends to $0$, the chord turns into the tangent:

:::theorem Derivative from first principles
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.$$
Standard results: $\dfrac{d}{dx}\left(x^n\right)=nx^{n-1}$, $\dfrac{d}{dx}\left(e^{kx}\right)=ke^{kx}$, $\dfrac{d}{dx}(\ln x)=\dfrac1x$, $\dfrac{d}{dx}(\sin kx)=k\cos kx$, $\dfrac{d}{dx}(\cos kx)=-k\sin kx$, $\dfrac{d}{dx}(\tan kx)=k\sec^2 kx$ (angles in radians).
:::

Why radians? The result $\dfrac{d}{dx}(\sin x)=\cos x$ relies on $\dfrac{\sin h}{h}\to1$ as $h\to0$, and that is only true when $h$ is measured in radians. In degrees every trigonometric derivative would carry an awkward factor $\dfrac{\pi}{180}$.

Edexcel and AQA ask for proofs from first principles for small positive integer powers of $x$ and for $\sin x$ and $\cos x$. Cambridge describes the gradient as the limit of the gradients of chords, so the idea matters there too.

:::example Differentiation from first principles
Prove, from first principles, that the derivative of $x^3$ is $3x^2$. [4 marks]

**Solution.** Let $f(x)=x^3$. Expanding $(x+h)^3$, we have
$$f(x+h)-f(x)=x^3+3x^2h+3xh^2+h^3-x^3=3x^2h+3xh^2+h^3.$$

Dividing by $h$ (with $h\neq0$):
$$\frac{f(x+h)-f(x)}{h}=3x^2+3xh+h^2.$$

As $h\to0$, the terms $3xh$ and $h^2$ tend to $0$. Hence
$$f'(x)=\lim_{h\to0}\left(3x^2+3xh+h^2\right)=3x^2.$$

So the derivative of $x^3$ is $3x^2$.
:::

## The chain, product and quotient rules

Most functions on a paper are built from simpler ones: one inside another, two multiplied, or one divided by another. Each way of building has its own rule.

:::theorem Three rules
- Chain rule: if $y=f(u)$ and $u=g(x)$, then $\dfrac{dy}{dx}=\dfrac{dy}{du}\times\dfrac{du}{dx}$.
- Product rule: $\dfrac{d}{dx}(uv)=u\dfrac{dv}{dx}+v\dfrac{du}{dx}$.
- Quotient rule: $\dfrac{d}{dx}\left(\dfrac{u}{v}\right)=\dfrac{v\dfrac{du}{dx}-u\dfrac{dv}{dx}}{v^2}$.
:::

The quotient rule explains the derivative of $\tan x$: with $u=\sin x$ and $v=\cos x$, the numerator is $\cos^2x+\sin^2x=1$, so $\dfrac{d}{dx}(\tan x)=\dfrac{1}{\cos^2x}=\sec^2x$. The rules also combine: $e^{3x}$ already needs the chain rule before you multiply it by anything.

:::example Product rule and stationary points
A curve has equation $y=x^2e^{3x}$.
a) Find $\dfrac{dy}{dx}$. [3 marks]
b) Find the exact coordinates of the stationary points of the curve. [3 marks]

**Solution.** a) Let $u=x^2$ and $v=e^{3x}$. Then $\dfrac{du}{dx}=2x$ and, by the chain rule, $\dfrac{dv}{dx}=3e^{3x}$. By the product rule:
$$\frac{dy}{dx}=x^2\cdot3e^{3x}+e^{3x}\cdot2x=xe^{3x}(3x+2).$$

b) Stationary points satisfy $\dfrac{dy}{dx}=0$. Since $e^{3x}>0$ for all $x$, we need $x(3x+2)=0$, so $x=0$ or $x=-\dfrac23$.

When $x=0$, $y=0$. When $x=-\dfrac23$, $y=\dfrac49e^{-2}$.

So the stationary points are $(0, 0)$ and $\left(-\dfrac23, \dfrac49e^{-2}\right)$.
:::

The next example needs the quotient rule, and its answer is a point where a logarithm and a power meet.

:::example Quotient rule and a maximum
A curve has equation $y=\dfrac{\ln x}{x}$, $x>0$. Find the coordinates of its stationary point and show that it is a maximum. [6 marks]

**Solution.** Let $u=\ln x$ and $v=x$. By the quotient rule:
$$\frac{dy}{dx}=\frac{x\cdot\dfrac1x-\ln x\cdot1}{x^2}=\frac{1-\ln x}{x^2}.$$

Setting $\dfrac{dy}{dx}=0$ gives $\ln x=1$, so $x=e$ and $y=\dfrac{\ln e}{e}=\dfrac1e$.

To decide its nature, look at the sign of $\dfrac{dy}{dx}$. The denominator $x^2$ is positive. For $x<e$ we have $\ln x<1$, so $\dfrac{dy}{dx}>0$. For $x>e$ we have $\ln x>1$, so $\dfrac{dy}{dx}<0$.

The gradient changes from positive to negative, so the stationary point $\left(e, \dfrac1e\right)$ is a maximum.
:::

## Stationary points, tangents, normals and concavity

At a stationary point $\dfrac{dy}{dx}=0$. The second derivative usually tells you which kind: if $\dfrac{d^2y}{dx^2}>0$ the point is a minimum, and if $\dfrac{d^2y}{dx^2}<0$ it is a maximum. If $\dfrac{d^2y}{dx^2}=0$ the test says nothing, and you look at the sign of $\dfrac{dy}{dx}$ on each side instead.

The second derivative also describes the shape. A curve is **convex** where $f''(x)>0$ (it bends upwards, like a cup) and **concave** where $f''(x)<0$. A **point of inflection** is a point where the curve changes from one to the other, so $f''(x)$ changes sign there.

The **tangent** at a point has the gradient of the curve there. The **normal** is perpendicular to the tangent, so its gradient is $-\dfrac1m$ when the tangent has gradient $m$.

:::note Where the specifications differ
The Edexcel and AQA specifications include convex and concave sections and points of inflection; if you take OCR, check its specification for the same wording. The Cambridge 9709 syllabus uses the second derivative for maxima and minima, but says that knowledge of points of inflexion is not included.
:::

:::example Maximum, minimum and point of inflection
A curve has equation $y=x^3-3x^2-9x+5$.
a) Find the coordinates of the stationary points and determine their nature. [6 marks]
b) Find the point of inflection and state the set of values of $x$ for which the curve is concave. [3 marks]

**Solution.** a) We have $\dfrac{dy}{dx}=3x^2-6x-9=3(x+1)(x-3)$.

Setting $\dfrac{dy}{dx}=0$ gives $x=-1$ or $x=3$. Substituting into the equation of the curve: when $x=-1$, $y=-1-3+9+5=10$; when $x=3$, $y=27-27-27+5=-22$.

The second derivative is $\dfrac{d^2y}{dx^2}=6x-6$.

At $x=-1$: $\dfrac{d^2y}{dx^2}=-12<0$, so $(-1, 10)$ is a maximum.

At $x=3$: $\dfrac{d^2y}{dx^2}=12>0$, so $(3, -22)$ is a minimum.

b) $\dfrac{d^2y}{dx^2}=6x-6=0$ when $x=1$, and $y=1-3-9+5=-6$. The second derivative is negative for $x<1$ and positive for $x>1$, so it changes sign at $x=1$.

So $(1, -6)$ is a point of inflection, and the curve is concave for $x<1$.
:::

:::graph The curve $y=x^3-3x^2-9x+5$
alt: A cubic curve rising to a maximum at (-1, 10), falling through the point of inflection (1, -6) to a minimum at (3, -22), then rising again
x: -3..5
y: -26..14
shape: free
plot: x^3 - 3x^2 - 9x + 5
point: (-1, 10) "max (-1, 10)" above
point: (3, -22) "min (3, -22)" below
point: (1, -6) "inflection (1, -6)" right
vline: 1 ; dashed
:::

The picture shows what the algebra said: the curve bends downwards to the left of the dashed line and upwards to the right of it.

:::example Tangent and normal
The curve $C$ has equation $y=x\ln x$, $x>0$. Find the equations of the tangent and the normal to $C$ at the point where $x=e$. [5 marks]

**Solution.** When $x=e$, $y=e\ln e=e$, so the point is $(e, e)$.

By the product rule, $\dfrac{dy}{dx}=x\cdot\dfrac1x+\ln x=1+\ln x$. When $x=e$, the gradient is $1+1=2$.

The tangent is $y-e=2(x-e)$, that is $y=2x-e$.

The normal has gradient $-\dfrac12$, so its equation is $y-e=-\dfrac12(x-e)$, that is $y=-\dfrac12x+\dfrac{3e}{2}$.

So the tangent is $y=2x-e$ and the normal is $y=-\dfrac12x+\dfrac{3e}{2}$.
:::

## Connected rates, implicit and parametric differentiation

Many quantities change with time together. If the radius of a balloon depends on time and the volume depends on the radius, the chain rule links their rates: $\dfrac{dV}{dt}=\dfrac{dV}{dr}\times\dfrac{dr}{dt}$. Write down what you know, what you want, and the link between them.

:::example Connected rates of change
Air is pumped into a spherical balloon at a constant rate of $50$ cm³ per second. Find the rate at which the radius is increasing at the moment when the radius is $10$ cm. [4 marks]

**Solution.** Let $V$ (cm³) be the volume and $r$ (cm) the radius at time $t$ (s). We have $V=\dfrac43\pi r^3$, so $\dfrac{dV}{dr}=4\pi r^2$.

By the chain rule, $\dfrac{dV}{dt}=\dfrac{dV}{dr}\times\dfrac{dr}{dt}$, so
$$\frac{dr}{dt}=\frac{dV/dt}{dV/dr}=\frac{50}{4\pi\cdot10^2}=\frac{1}{8\pi}\approx0.0398.$$

So the radius is increasing at about $0.0398$ cm per second.
:::

Not every curve is written as $y=f(x)$. For $x^2+xy+y^2=7$ you cannot easily make $y$ the subject, but you can still differentiate every term with respect to $x$. A term in $y$ is differentiated by the chain rule: $\dfrac{d}{dx}\left(y^2\right)=2y\dfrac{dy}{dx}$. This is **implicit differentiation**.

:::example Implicit differentiation
A curve has equation $x^2+xy+y^2=7$.
a) Show that the point $(1, 2)$ lies on the curve. [1 mark]
b) Find the equation of the tangent to the curve at $(1, 2)$, in the form $ax+by+c=0$. [5 marks]

**Solution.** a) Substituting $x=1$, $y=2$: $1+2+4=7$, so the point lies on the curve.

b) Differentiating each term with respect to $x$ (the product rule for $xy$, the chain rule for $y^2$):
$$2x+\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0.$$

Collecting the terms in $\dfrac{dy}{dx}$:
$$\frac{dy}{dx}(x+2y)=-(2x+y)\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{2x+y}{x+2y}.$$

At $(1, 2)$: $\dfrac{dy}{dx}=-\dfrac{4}{5}$.

The tangent is $y-2=-\dfrac45(x-1)$, that is $5y-10=-4x+4$, or $4x+5y-14=0$.

So the tangent at $(1, 2)$ is $4x+5y-14=0$.
:::

When both $x$ and $y$ are given in terms of a parameter $t$, the chain rule gives $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$. You never need the Cartesian equation to find a gradient.

:::example Parametric differentiation
A curve is given by $x=e^t$, $y=t^2-4t$.
a) Find $\dfrac{dy}{dx}$ in terms of $t$. [2 marks]
b) Find the coordinates of the stationary point. [2 marks]
c) Find the equation of the tangent at the point where $t=0$. [2 marks]

**Solution.** a) We have $\dfrac{dx}{dt}=e^t$ and $\dfrac{dy}{dt}=2t-4$, so
$$\frac{dy}{dx}=\frac{2t-4}{e^t}.$$

b) $\dfrac{dy}{dx}=0$ when $2t-4=0$, that is $t=2$. Then $x=e^2$ and $y=4-8=-4$, so the stationary point is $\left(e^2, -4\right)$.

c) When $t=0$: $x=1$, $y=0$ and $\dfrac{dy}{dx}=\dfrac{-4}{1}=-4$. The tangent is $y-0=-4(x-1)$, that is $y=-4x+4$.

So the stationary point is $\left(e^2, -4\right)$ and the tangent at $t=0$ is $y=-4x+4$.
:::

Notice how every technique in this section is the chain rule in a different coat. Seeing that connection makes the new topics feel much less new. Edexcel and AQA ask for implicit and parametric differentiation for the first derivative only, and Cambridge Paper 3 asks for the first derivative of such curves too.

:::warning Common traps
- **Forgetting the inside derivative.** $\dfrac{d}{dx}\left(e^{3x}\right)$ is $3e^{3x}$, not $e^{3x}$; $\dfrac{d}{dx}(\sin 2x)$ is $2\cos2x$.
- **Swapping the quotient rule.** The numerator is $v\,u'-u\,v'$: the minus sign makes the order matter.
- **Degrees in a calculus question.** The derivatives of trigonometric functions hold only in radians.
- **Substituting into the wrong equation.** The $y$-coordinate of a stationary point comes from the curve, not from $\dfrac{dy}{dx}$.
- **Concluding from $f''(x)=0$.** A zero second derivative does not prove a point of inflection; check that $f''(x)$ changes sign.
- **Implicit terms.** $\dfrac{d}{dx}(xy)=y+x\dfrac{dy}{dx}$, not just $\dfrac{dy}{dx}$.
These slips happen to strong students too. A quick habit of checking each term against the rule you meant to use catches most of them.
:::

:::tip Check a gradient with your calculator
Many scientific calculators can work out the gradient of a function at a point numerically. After finding $\dfrac{dy}{dx}$ by hand, evaluate it at one value of $x$ and compare it with the calculator's value. If they differ, you have found a slip before the examiner did. The working must still be written out, because the marks are for the method.
:::

:::terms
- derivative, gradient function | đạo hàm
- first principles | định nghĩa đạo hàm (bằng giới hạn)
- chain rule | quy tắc đạo hàm của hàm hợp
- product rule, quotient rule | quy tắc đạo hàm của tích, của thương
- stationary point | điểm dừng
- second derivative | đạo hàm cấp hai
- point of inflection | điểm uốn
- convex, concave | lồi, lõm
- tangent, normal | tiếp tuyến, pháp tuyến
- connected rates of change | tốc độ biến thiên liên quan
- implicit differentiation | đạo hàm của hàm ẩn
- parametric equations | phương trình tham số
:::

Differentiation runs through the whole of Pure, from stationary points to connected rates of change. Each time you write a step, ask yourself which rule you used so the examiner can follow you.

## Similar exercises

:::exercise First principles
Prove, from first principles, that the derivative of $x^2-5x$ is $2x-5$. [4 marks]

::hint
**What you need:** $f'(x)=\lim\limits_{h\to0}\dfrac{f(x+h)-f(x)}{h}$.

**Steps:**
1. Expand $f(x+h)=(x+h)^2-5(x+h)$.
2. Subtract $f(x)$, divide by $h$, then let $h\to0$.

::solution
Let $f(x)=x^2-5x$. Then
$$f(x+h)-f(x)=x^2+2xh+h^2-5x-5h-x^2+5x=2xh+h^2-5h.$$

Dividing by $h$ (with $h\neq0$):
$$\frac{f(x+h)-f(x)}{h}=2x+h-5.$$

As $h\to0$, the term $h$ tends to $0$, so $f'(x)=2x-5$.

So the derivative of $x^2-5x$ is $2x-5$.

**Answer.** $f'(x)=2x-5$.
:::

:::exercise A product with an exponential
A curve has equation $y=x^3e^{-x}$. Find the exact coordinates of its stationary points. [5 marks]

::hint
**What you need:** the product rule, and $\dfrac{d}{dx}\left(e^{-x}\right)=-e^{-x}$.

**Steps:**
1. Differentiate and take out the common factor $x^2e^{-x}$.
2. Remember that $e^{-x}$ is never zero.

::solution
Let $u=x^3$ and $v=e^{-x}$, so $\dfrac{du}{dx}=3x^2$ and $\dfrac{dv}{dx}=-e^{-x}$. By the product rule:
$$\frac{dy}{dx}=x^3\left(-e^{-x}\right)+3x^2e^{-x}=x^2e^{-x}(3-x).$$

Since $e^{-x}>0$, $\dfrac{dy}{dx}=0$ when $x^2=0$ or $3-x=0$, that is $x=0$ or $x=3$.

When $x=0$, $y=0$. When $x=3$, $y=27e^{-3}$.

So the stationary points are $(0, 0)$ and $\left(3, 27e^{-3}\right)$.

**Answer.** $(0, 0)$ and $\left(3, 27e^{-3}\right)$.
:::

:::exercise A quotient
A curve has equation $y=\dfrac{2x+1}{x^2+2}$. Find the coordinates of its stationary points. [6 marks]

::hint
**What you need:** the quotient rule with $u=2x+1$, $v=x^2+2$.

**Steps:**
1. Simplify the numerator $2\left(x^2+2\right)-(2x+1)\cdot2x$.
2. Set the numerator equal to zero and factorise.

::solution
Let $u=2x+1$ and $v=x^2+2$, so $\dfrac{du}{dx}=2$ and $\dfrac{dv}{dx}=2x$. By the quotient rule:
$$\frac{dy}{dx}=\frac{2\left(x^2+2\right)-(2x+1)2x}{\left(x^2+2\right)^2}=\frac{-2x^2-2x+4}{\left(x^2+2\right)^2}=\frac{-2(x+2)(x-1)}{\left(x^2+2\right)^2}.$$

The denominator is never zero, so $\dfrac{dy}{dx}=0$ when $x=1$ or $x=-2$.

When $x=1$, $y=\dfrac{3}{3}=1$. When $x=-2$, $y=\dfrac{-3}{6}=-\dfrac12$.

So the stationary points are $(1, 1)$ and $\left(-2, -\dfrac12\right)$.

**Answer.** $(1, 1)$ and $\left(-2, -\dfrac12\right)$.
:::

:::exercise Nature of stationary points and inflection
A curve has equation $y=2x^3-3x^2-12x+4$.
a) Find the stationary points and determine their nature. [6 marks]
b) Find the point of inflection and the set of values of $x$ for which the curve is convex. [3 marks]

::hint
**What you need:** $\dfrac{dy}{dx}=6x^2-6x-12$ and $\dfrac{d^2y}{dx^2}=12x-6$.

**Steps:**
1. Solve $6(x-2)(x+1)=0$.
2. Use the sign of $\dfrac{d^2y}{dx^2}$ at each point.
3. Solve $12x-6=0$ and check the sign change.

::solution
a) We have $\dfrac{dy}{dx}=6x^2-6x-12=6(x-2)(x+1)$, which is zero when $x=2$ or $x=-1$.

When $x=2$, $y=16-12-24+4=-16$. When $x=-1$, $y=-2-3+12+4=11$.

The second derivative is $\dfrac{d^2y}{dx^2}=12x-6$. At $x=2$ it equals $18>0$, so $(2, -16)$ is a minimum. At $x=-1$ it equals $-18<0$, so $(-1, 11)$ is a maximum.

b) $12x-6=0$ when $x=\dfrac12$, and then $y=\dfrac14-\dfrac34-6+4=-\dfrac52$. The second derivative is negative for $x<\dfrac12$ and positive for $x>\dfrac12$, so it changes sign.

So $\left(\dfrac12, -\dfrac52\right)$ is a point of inflection and the curve is convex for $x>\dfrac12$.

**Answer.** a) maximum $(-1, 11)$, minimum $(2, -16)$; b) $\left(\dfrac12, -\dfrac52\right)$, convex for $x>\dfrac12$.
:::

:::exercise A normal to an implicit curve
A curve has equation $x^3+y^3=9$. Find the equation of the normal to the curve at the point $(1, 2)$. [5 marks]

::hint
**What you need:** $\dfrac{d}{dx}\left(y^3\right)=3y^2\dfrac{dy}{dx}$; the normal gradient is $-\dfrac1m$.

**Steps:**
1. Differentiate implicitly and find $\dfrac{dy}{dx}$ at $(1, 2)$.
2. Take the negative reciprocal and use $y-y_1=m(x-x_1)$.

::solution
First, $1^3+2^3=9$, so $(1, 2)$ lies on the curve.

Differentiating implicitly with respect to $x$:
$$3x^2+3y^2\frac{dy}{dx}=0\quad\Rightarrow\quad\frac{dy}{dx}=-\frac{x^2}{y^2}.$$

At $(1, 2)$ the gradient of the tangent is $-\dfrac14$, so the gradient of the normal is $4$.

The normal is $y-2=4(x-1)$, that is $y=4x-2$.

So the normal at $(1, 2)$ is $y=4x-2$.

**Answer.** $y=4x-2$.
:::

## Application exercises

:::exercise Filling a cone
Water is poured at $6$ cm³ per second into a container shaped like an inverted cone. When the depth of water is $h$ cm, the volume of water is $V=\dfrac{1}{12}\pi h^3$ cm³. Find the rate at which the depth is increasing when $h=4$. [4 marks]

::hint
**What you need:** $\dfrac{dV}{dt}=\dfrac{dV}{dh}\times\dfrac{dh}{dt}$.

**Steps:**
1. Find $\dfrac{dV}{dh}$ and evaluate it at $h=4$.
2. Divide $6$ by that value.

::solution
We have $V=\dfrac{1}{12}\pi h^3$, so $\dfrac{dV}{dh}=\dfrac14\pi h^2$. When $h=4$, $\dfrac{dV}{dh}=\dfrac14\pi\cdot16=4\pi$.

By the chain rule, $\dfrac{dV}{dt}=\dfrac{dV}{dh}\times\dfrac{dh}{dt}$, so
$$\frac{dh}{dt}=\frac{6}{4\pi}=\frac{3}{2\pi}\approx0.477.$$

So the depth is increasing at about $0.477$ cm per second when the water is $4$ cm deep.

**Answer.** $\dfrac{3}{2\pi}\approx0.477$ cm/s.
:::

:::exercise The least metal for a drinks can
A closed cylindrical can must hold $330$ cm³ of drink. Its radius is $r$ cm.
a) Show that the total surface area is $A=2\pi r^2+\dfrac{660}{r}$. [3 marks]
b) Find the value of $r$ that makes $A$ a minimum, and show that it is a minimum. Give the minimum area to $3$ significant figures. [5 marks]

::hint
**What you need:** volume $\pi r^2h=330$; surface area $2\pi r^2+2\pi rh$.

**Steps:**
1. Write $h$ in terms of $r$ and substitute.
2. Solve $\dfrac{dA}{dr}=0$, then check the sign of $\dfrac{d^2A}{dr^2}$.

::solution
a) Let $h$ (cm) be the height. The volume gives $\pi r^2h=330$, so $h=\dfrac{330}{\pi r^2}$. The area of the two ends and the curved surface is
$$A=2\pi r^2+2\pi rh=2\pi r^2+2\pi r\cdot\frac{330}{\pi r^2}=2\pi r^2+\frac{660}{r}.$$

b) Differentiating, $\dfrac{dA}{dr}=4\pi r-\dfrac{660}{r^2}$. Setting this equal to zero:
$$4\pi r^3=660\quad\Rightarrow\quad r^3=\frac{165}{\pi}\quad\Rightarrow\quad r\approx3.74.$$

The second derivative is $\dfrac{d^2A}{dr^2}=4\pi+\dfrac{1320}{r^3}$, which is positive for $r>0$, so this is a minimum.

Substituting $r\approx3.745$: $A\approx2\pi(3.745)^2+\dfrac{660}{3.745}\approx264$.

So the area is least when $r\approx3.74$ cm, and the minimum area is about $264$ cm². (The height is then $h\approx7.49$ cm, twice the radius.)

**Answer.** $r\approx3.74$ cm; $A\approx264$ cm².
:::

:::exercise A parametric curve
A curve is given by $x=2t-1$, $y=t^3-3t^2$.
a) Find $\dfrac{dy}{dx}$ in terms of $t$. [2 marks]
b) Find the coordinates of the stationary points. [3 marks]
c) Find the equation of the normal at the point where $t=1$. [3 marks]

::hint
**What you need:** $\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}$.

**Steps:**
1. $\dfrac{dx}{dt}=2$ and $\dfrac{dy}{dt}=3t^2-6t$.
2. Stationary points: $3t^2-6t=0$.
3. At $t=1$, find the point and the gradient, then take the negative reciprocal.

::solution
a) We have $\dfrac{dx}{dt}=2$ and $\dfrac{dy}{dt}=3t^2-6t$, so $\dfrac{dy}{dx}=\dfrac{3t^2-6t}{2}$.

b) $\dfrac{dy}{dx}=0$ when $3t(t-2)=0$, that is $t=0$ or $t=2$. When $t=0$ the point is $(-1, 0)$; when $t=2$ it is $(3, 8-12)=(3, -4)$.

c) When $t=1$: $x=1$, $y=1-3=-2$, and $\dfrac{dy}{dx}=\dfrac{3-6}{2}=-\dfrac32$. The normal has gradient $\dfrac23$, so its equation is
$$y+2=\frac23(x-1)\iff3y+6=2x-2\iff2x-3y-8=0.$$

So the stationary points are $(-1, 0)$ and $(3, -4)$, and the normal at $t=1$ is $2x-3y-8=0$.

**Answer.** a) $\dfrac{3t^2-6t}{2}$; b) $(-1, 0)$, $(3, -4)$; c) $2x-3y-8=0$.
:::

:::exercise Medicine in the blood
The concentration of a medicine in a patient's blood, $t$ hours after a tablet is taken, is modelled by $C=20te^{-0.5t}$ mg per litre.
a) Find the time at which the concentration is greatest, and the greatest concentration to $3$ significant figures. [5 marks]
b) Show that $\dfrac{d^2C}{dt^2}=5(t-4)e^{-0.5t}$ and hence find the time at which the concentration is falling fastest. [4 marks]

::hint
**What you need:** the product rule; the concentration falls fastest where $\dfrac{dC}{dt}$ is least, at a point of inflection.

**Steps:**
1. $\dfrac{dC}{dt}=20e^{-0.5t}(1-0.5t)$.
2. Differentiate again with the product rule.
3. Solve $\dfrac{d^2C}{dt^2}=0$ and check the sign change.

::solution
a) By the product rule:
$$\frac{dC}{dt}=20e^{-0.5t}+20t\left(-0.5e^{-0.5t}\right)=20e^{-0.5t}(1-0.5t).$$

Since $e^{-0.5t}>0$, $\dfrac{dC}{dt}=0$ when $t=2$. The gradient is positive for $t<2$ and negative for $t>2$, so this is a maximum. Then $C=40e^{-1}\approx14.7$.

b) Differentiate $\dfrac{dC}{dt}=20e^{-0.5t}-10te^{-0.5t}$ again:
$$\frac{d^2C}{dt^2}=-10e^{-0.5t}-10e^{-0.5t}+5te^{-0.5t}=5(t-4)e^{-0.5t}.$$

This is zero when $t=4$; it is negative for $t<4$ and positive for $t>4$. So $\dfrac{dC}{dt}$ is least at $t=4$, where $\dfrac{dC}{dt}=20e^{-2}(1-2)\approx-2.71$.

So the concentration is greatest, about $14.7$ mg per litre, after $2$ hours, and it is falling fastest $4$ hours after the tablet is taken.

**Answer.** a) $t=2$ h, $C\approx14.7$ mg/l; b) $t=4$ h.
:::

:::exercise Challenge: horizontal tangents
A curve has equation $x^2-xy+y^2=12$. Find the coordinates of the points on the curve where the tangent is parallel to the $x$-axis. [6 marks]

::hint
**What you need:** implicit differentiation; a horizontal tangent means $\dfrac{dy}{dx}=0$, so the numerator is zero.

**Steps:**
1. Find $\dfrac{dy}{dx}$ in terms of $x$ and $y$.
2. The numerator gives a relation between $y$ and $x$.
3. Substitute that relation into the equation of the curve.

::solution
Differentiating implicitly:
$$2x-\left(y+x\frac{dy}{dx}\right)+2y\frac{dy}{dx}=0\quad\Rightarrow\quad\frac{dy}{dx}(2y-x)=y-2x\quad\Rightarrow\quad\frac{dy}{dx}=\frac{y-2x}{2y-x}.$$

The tangent is parallel to the $x$-axis when $\dfrac{dy}{dx}=0$, that is $y=2x$ (with $2y-x\neq0$).

Substituting $y=2x$ into the equation of the curve:
$$x^2-2x^2+4x^2=12\iff3x^2=12\iff x=2\ \text{or}\ x=-2.$$

So $y=4$ or $y=-4$. At these points $2y-x=6$ and $-6$, which are not zero.

So the tangent is parallel to the $x$-axis at $(2, 4)$ and $(-2, -4)$.

**Answer.** $(2, 4)$ and $(-2, -4)$.
:::

:::quiz
::mc NB
What is $\dfrac{d}{dx}(\sin3x)$?
A. $\cos3x$
B. $-3\cos3x$
C. $3\cos3x$
D. $3\sin3x$
::key C
By the chain rule, the inside derivative $3$ multiplies $\cos3x$. Option A forgets the $3$; option B has the sign of the derivative of cosine.

::mc TH
What is $\dfrac{d}{dx}\big(\ln(2x)\big)$?
A. $\dfrac1x$
B. $\dfrac{1}{2x}$
C. $\dfrac2x$
D. $\ln2$
::key A
$\ln(2x)=\ln2+\ln x$, so the derivative is $\dfrac1x$. Option B forgets to multiply by the inside derivative $2$.

::mc TH
The curve $y=x^2\sin x$ has gradient at $x=\pi$ equal to
A. $2\pi$
B. $\pi^2$
C. $0$
D. $-\pi^2$
::key D
$\dfrac{dy}{dx}=2x\sin x+x^2\cos x$; at $x=\pi$ this is $0+\pi^2(-1)=-\pi^2$. Option B forgets that $\cos\pi=-1$.

::mc VD
For the curve $y^2=4x$, the gradient at the point $(1, 2)$ is
A. $2$
B. $1$
C. $4$
D. $\dfrac12$
::key B
$2y\dfrac{dy}{dx}=4$, so $\dfrac{dy}{dx}=\dfrac2y=1$ at $y=2$. Option A forgets to divide by $y$.

::tf TH TH VD VD
A curve has equation $y=x^3-6x^2$. Decide whether each statement is true or false.
a) $\dfrac{dy}{dx}=3x^2-6x$.
b) The curve has stationary points at $x=0$ and $x=4$.
c) The point $(4, -32)$ is a minimum.
d) The curve has a point of inflection at $(2, -16)$.
::key F T T T
$\dfrac{dy}{dx}=3x^2-12x=3x(x-4)$, so a) is false and b) is true. c) True: $\dfrac{d^2y}{dx^2}=6x-12=12>0$ at $x=4$, and $y=64-96=-32$. d) True: $6x-12$ changes sign at $x=2$, and $y=8-24=-16$.

::sa VD
The radius of a circle increases at $0.5$ cm per second. Find the rate of increase of its area, in cm² per second, when the radius is $4$ cm (give your answer to 1 decimal place).
::key 12.6
$\dfrac{dA}{dt}=2\pi r\dfrac{dr}{dt}=2\pi\cdot4\cdot0.5=4\pi\approx12.6$.

::sa TH
Find the gradient of the curve $y=e^{2x}$ at the point where $x=\ln3$.
::key 18
$\dfrac{dy}{dx}=2e^{2x}=2e^{2\ln3}=2\cdot9=18$.
:::
