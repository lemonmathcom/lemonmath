---
title: "Pure Mathematics: integration"
description: "A-level Pure Mathematics: integrals, areas between curves, substitution, by parts, partial fractions, the trapezium rule and differential equations."
minutes: 50
---

:::goals
- Find indefinite integrals and evaluate definite integrals of standard functions.
- Find areas under a curve and between two curves, taking care with regions below the $x$-axis.
- Integrate by substitution, by parts and by using partial fractions.
- Estimate an integral with the trapezium rule and solve first-order separable differential equations in context.
:::

A water meter shows how fast water flows, in litres per minute, but the bill is for the total amount used. A car's speedometer shows speed, but the trip counter shows distance. In both cases we know a rate and want a total, and integration is the step that turns one into the other. That is why integration in A-level Pure Mathematics is never only about rules: it measures areas, distances, volumes of water and the way a cup of tea cools.

Integration appears on every paper that contains Pure Mathematics. In England, Edexcel 9MA0 has two Pure papers (Papers 1 and 2, 2 hours and 100 marks each), while AQA 7357 and OCR A H240 each have three 2-hour, 100-mark papers that all contain Pure questions. In Cambridge 9709, basic integration and areas are in Paper 1, while substitution, integration by parts, partial fractions and differential equations are in Paper 3. Cambridge Paper 1 also includes volumes of revolution about an axis, which this lesson does not cover.

Checked on 21 December 2026 against [the Pearson Edexcel 9MA0 specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 at a glance](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance), [AQA 7357 numerical methods content](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/i-numerical-methods), [OCR H240 at a glance](https://ocr-live-prd95.cambridgeassessment.org.uk/qualifications/as-and-a-level/mathematics-a-h230-h240-from-2017/specification-at-a-glance) and [the Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).

## Indefinite and definite integrals

Integration reverses differentiation. If $F'(x)=f(x)$, then $\displaystyle\int f(x)\,dx=F(x)+c$, where $c$ is the constant of integration: many functions share the same derivative, and they differ only by a constant.

:::theorem Standard integrals
$\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+c$ $(n\neq-1)$, $\displaystyle\int\frac1x\,dx=\ln|x|+c$, $\displaystyle\int e^{kx}\,dx=\frac1ke^{kx}+c$,

$\displaystyle\int\sin kx\,dx=-\frac1k\cos kx+c$, $\displaystyle\int\cos kx\,dx=\frac1k\sin kx+c$, $\displaystyle\int\sec^2kx\,dx=\frac1k\tan kx+c$.

A definite integral: $\displaystyle\int_a^b f(x)\,dx=\Big[F(x)\Big]_a^b=F(b)-F(a)$.
:::

Why does $\dfrac1x$ get its own rule? The power rule would divide by $n+1=0$. The logarithm fills exactly that gap, because $\dfrac{d}{dx}(\ln x)=\dfrac1x$.

:::example An indefinite and a definite integral
a) Find $\displaystyle\int\left(6x^2+\frac4x-e^{-x}\right)dx$. [3 marks]
b) Evaluate $\displaystyle\int_1^4\left(3\sqrt{x}-\frac{2}{x^2}\right)dx$. [4 marks]

**Solution.** a) Integrating term by term:
$$\int\left(6x^2+\frac4x-e^{-x}\right)dx=2x^3+4\ln|x|+e^{-x}+c.$$

The last term: $\displaystyle\int e^{-x}\,dx=-e^{-x}$, so $-\displaystyle\int e^{-x}\,dx=+e^{-x}$.

b) Write the integrand with powers: $3x^{\frac12}-2x^{-2}$. Then
$$\int_1^4\left(3x^{\frac12}-2x^{-2}\right)dx=\Big[2x^{\frac32}+2x^{-1}\Big]_1^4=\left(16+\frac12\right)-(2+2)=\frac{25}{2}.$$

So the answers are $2x^3+4\ln|x|+e^{-x}+c$ and $\dfrac{25}{2}$.
:::

## Areas under and between curves

The definite integral $\displaystyle\int_a^b f(x)\,dx$ gives the area between the curve and the $x$-axis when the curve is above the axis. Below the axis the integral is negative. Between two curves, integrate (upper curve $-$ lower curve) between the $x$-coordinates of the points of intersection.

:::example Area between a curve and a line
The line $y=x+2$ meets the curve $y=x^2-4x+6$ at the points $A$ and $B$. Find the area of the region enclosed by the line and the curve. [6 marks]

**Solution.** At the points of intersection, $x^2-4x+6=x+2$, that is $x^2-5x+4=0$, so $(x-1)(x-4)=0$ and $x=1$ or $x=4$.

For $1<x<4$ the line is above the curve (at $x=2$, the line gives $4$ and the curve gives $2$). So the area is
$$\int_1^4\Big[(x+2)-\left(x^2-4x+6\right)\Big]dx=\int_1^4\left(-x^2+5x-4\right)dx.$$

Integrating:
$$\Big[-\frac{x^3}{3}+\frac{5x^2}{2}-4x\Big]_1^4=\left(-\frac{64}{3}+40-16\right)-\left(-\frac13+\frac52-4\right)=\frac83+\frac{11}{6}=\frac92.$$

So the enclosed area is $\dfrac92$ square units.
:::

:::graph The region between $y=x+2$ and $y=x^2-4x+6$
alt: A straight line and an upward parabola crossing at x = 1 and x = 4, with the region between them shaded
x: -1..6
y: -1..10
shape: free
plot: x + 2
plot: x^2 - 4x + 6
fill: x + 2 ; x^2 - 4x + 6 ; 1..4
point: (1, 3) "A" left
point: (4, 6) "B" above-left
:::

The next example shows why a sketch matters: an integral can be zero even when the region clearly has area.

:::example A region below the x-axis
Find the total area between the curve $y=x^2-4x+3$, the $x$-axis and the lines $x=0$ and $x=3$. [5 marks]

**Solution.** The curve is $y=(x-1)(x-3)$, so it crosses the $x$-axis at $x=1$ and $x=3$. It is above the axis for $0<x<1$ and below it for $1<x<3$, so we integrate the two parts separately.

Let $F(x)=\dfrac{x^3}{3}-2x^2+3x$. Then
$$\int_0^1\left(x^2-4x+3\right)dx=F(1)-F(0)=\frac43,\qquad\int_1^3\left(x^2-4x+3\right)dx=F(3)-F(1)=0-\frac43=-\frac43.$$

The second integral is negative because that part lies below the axis; its area is $\dfrac43$.

So the total area is $\dfrac43+\dfrac43=\dfrac83$ square units. (The single integral from $0$ to $3$ equals $0$, which is not the area.)
:::

## Integration by substitution and by parts

Substitution is the chain rule run backwards. You change the variable to make the integrand simpler; in a definite integral, change the limits too, so you never have to return to $x$.

Integration by parts is the product rule run backwards:

:::theorem Integration by parts
$$\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.$$
Choose $u$ to be the factor that becomes simpler when differentiated (a power of $x$), unless there is a $\ln x$, which is usually the better choice for $u$.
:::

:::example Integration by substitution
Use the substitution $u=2x-1$ to find the exact value of $\displaystyle\int_1^5 x\sqrt{2x-1}\,dx$. [6 marks]

**Solution.** From $u=2x-1$ we get $x=\dfrac{u+1}{2}$ and $\dfrac{du}{dx}=2$, so $dx=\dfrac12\,du$.

Change the limits: when $x=1$, $u=1$; when $x=5$, $u=9$.

Substituting:
$$\int_1^5 x\sqrt{2x-1}\,dx=\int_1^9\frac{u+1}{2}\cdot u^{\frac12}\cdot\frac12\,du=\frac14\int_1^9\left(u^{\frac32}+u^{\frac12}\right)du.$$

Integrating:
$$\frac14\Big[\frac25u^{\frac52}+\frac23u^{\frac32}\Big]_1^9=\frac14\left[\left(\frac{486}{5}+18\right)-\left(\frac25+\frac23\right)\right]=\frac14\cdot\frac{1712}{15}=\frac{428}{15}.$$

So the integral equals $\dfrac{428}{15}$.
:::

:::example Integration by parts
Find the exact value of $\displaystyle\int_0^1 xe^{2x}\,dx$. [5 marks]

**Solution.** Let $u=x$ and $\dfrac{dv}{dx}=e^{2x}$. Then $\dfrac{du}{dx}=1$ and $v=\dfrac12e^{2x}$.

By the formula for integration by parts:
$$\int_0^1 xe^{2x}\,dx=\Big[\frac12xe^{2x}\Big]_0^1-\int_0^1\frac12e^{2x}\,dx=\frac12e^2-\Big[\frac14e^{2x}\Big]_0^1.$$

Hence
$$\int_0^1 xe^{2x}\,dx=\frac12e^2-\left(\frac14e^2-\frac14\right)=\frac{e^2+1}{4}.$$

So the integral equals $\dfrac{e^2+1}{4}$.
:::

:::note Where the specifications differ
Edexcel asks for simple cases of substitution and integration by parts, and excludes reduction formulae. Cambridge Paper 3 asks you to use a given substitution and to recognise when integration by parts is useful. In both, the substitution is usually given to you.
:::

## Partial fractions, the trapezium rule and differential equations

A fraction such as $\dfrac{5x+1}{(x-1)(x+2)}$ is hard to integrate as it stands. Split into **partial fractions**, it becomes a sum of terms like $\dfrac{A}{x-1}$, and each of these integrates to a logarithm.

:::example Integration using partial fractions
a) Express $\dfrac{5x+1}{(x-1)(x+2)}$ in partial fractions. [3 marks]
b) Hence show that $\displaystyle\int_2^4\frac{5x+1}{(x-1)(x+2)}\,dx=\ln\frac{243}{8}$. [4 marks]

**Solution.** a) Write $\dfrac{5x+1}{(x-1)(x+2)}=\dfrac{A}{x-1}+\dfrac{B}{x+2}$, so $5x+1=A(x+2)+B(x-1)$.

Put $x=1$: $6=3A$, so $A=2$. Put $x=-2$: $-9=-3B$, so $B=3$.

Hence $\dfrac{5x+1}{(x-1)(x+2)}=\dfrac{2}{x-1}+\dfrac{3}{x+2}$.

b) Integrating each fraction:
$$\int_2^4\left(\frac{2}{x-1}+\frac{3}{x+2}\right)dx=\Big[2\ln(x-1)+3\ln(x+2)\Big]_2^4=(2\ln3+3\ln6)-(0+3\ln4).$$

Using the laws of logarithms:
$$2\ln3+3\ln\frac64=\ln9+\ln\frac{27}{8}=\ln\frac{243}{8}.$$

So the integral equals $\ln\dfrac{243}{8}$.
:::

Some integrals have no formula at all: $e^{x^2}$ has no antiderivative made of standard functions. The **trapezium rule** estimates the area with $n$ strips of equal width $h$:
$$\int_a^b y\,dx\approx\frac h2\Big[y_0+2\left(y_1+y_2+\dots+y_{n-1}\right)+y_n\Big].$$
If the curve is convex (bending upwards), each trapezium sits above the curve and the rule overestimates; if it is concave, the rule underestimates.

:::example The trapezium rule
Use the trapezium rule with $4$ strips to estimate $\displaystyle\int_0^1 e^{x^2}\,dx$, giving your answer to $3$ decimal places. State, with a reason, whether your estimate is an overestimate or an underestimate. [5 marks]

**Solution.** Here $h=\dfrac{1-0}{4}=0.25$. The ordinates, to $4$ decimal places, are:

| $x$ | $0$ | $0.25$ | $0.5$ | $0.75$ | $1$ |
|---|---|---|---|---|---|
| $y=e^{x^2}$ | $1$ | $1.0645$ | $1.2840$ | $1.7551$ | $2.7183$ |

By the trapezium rule:
$$\int_0^1 e^{x^2}\,dx\approx\frac{0.25}{2}\Big[1+2.7183+2(1.0645+1.2840+1.7551)\Big]=0.125\times11.9255\approx1.491.$$

The second derivative of $e^{x^2}$ is $(4x^2+2)e^{x^2}>0$, so the curve is convex. The tops of the trapezia lie above the curve.

So the estimate is $1.491$, and it is an overestimate.
:::

A **differential equation** links a quantity with its rate of change. When the variables can be separated, $\dfrac{dy}{dx}=f(x)g(y)$, rearrange to $\displaystyle\int\frac{1}{g(y)}\,dy=\int f(x)\,dx$, integrate both sides with one constant, then use the given condition to find it.

:::example A cooling cup of tea
A cup of tea is made at $90^\circ$C in a room at $20^\circ$C. Its temperature $\theta$ ($^\circ$C) after $t$ minutes satisfies $\dfrac{d\theta}{dt}=-k(\theta-20)$, where $k$ is a positive constant. After $5$ minutes the temperature is $70^\circ$C.
a) Show that $\theta=20+70e^{-kt}$ and find the value of $k$. [6 marks]
b) Find how long it takes for the tea to cool to $40^\circ$C. [2 marks]

**Solution.** a) Separating the variables:
$$\int\frac{1}{\theta-20}\,d\theta=\int-k\,dt\quad\Rightarrow\quad\ln(\theta-20)=-kt+c.$$

When $t=0$, $\theta=90$, so $c=\ln70$. Then $\ln\dfrac{\theta-20}{70}=-kt$, that is $\theta=20+70e^{-kt}$.

When $t=5$, $\theta=70$: $50=70e^{-5k}$, so $e^{-5k}=\dfrac57$ and
$$k=\frac15\ln\frac75\approx0.0673.$$

b) When $\theta=40$: $20=70e^{-kt}$, so $e^{-kt}=\dfrac27$ and $t=\dfrac{1}{k}\ln\dfrac72=\dfrac{5\ln3.5}{\ln1.4}\approx18.6$.

So $k\approx0.0673$, and the tea cools to $40^\circ$C after about $18.6$ minutes.

**Look back.** The model says the tea never quite reaches $20^\circ$C, because $70e^{-kt}>0$ for all $t$. That matches what we see: cooling slows down as the tea gets close to room temperature.
:::

:::note Where the specifications differ
Edexcel and AQA include the trapezium rule in A-level Mathematics. In Cambridge 9709 the trapezium rule is in Paper 2, which is taken only by AS candidates, and it is not in Paper 3. Both England and Cambridge include first-order separable differential equations in context.
:::

:::warning Common traps
- **Forgetting $+c$** in an indefinite integral, or adding it to a definite one.
- **Negative areas.** An integral over a region below the $x$-axis is negative. Find where the curve crosses the axis and split the integral.
- **Not changing the limits** in a substitution, or forgetting to replace $dx$.
- **Wrong choice of $u$ in parts.** With $x\ln x$, choose $u=\ln x$, because $\ln x$ is hard to integrate but easy to differentiate.
- **Counting strips or ordinates wrongly.** $4$ strips need $5$ ordinates, and only the middle ones are doubled.
- **A missing constant** in a differential equation. Add one constant as soon as you integrate, then find it from the condition.
Every one of these is a small slip that costs marks, not a gap in understanding. A sketch and a slow final line catch most of them.
:::

:::tip Check with your calculator
A scientific calculator can evaluate definite integrals numerically. After finding an exact answer such as $\dfrac{e^2+1}{4}$, compare its decimal value ($2.097$) with the calculator's value. Examiners want the exact working, so the calculator is a check, not a method.
:::

:::terms
- indefinite integral, constant of integration | nguyên hàm, hằng số
- definite integral | tích phân
- area between two curves | diện tích hình phẳng giới hạn bởi hai đường cong
- integration by substitution | phương pháp đổi biến
- integration by parts | phương pháp tích phân từng phần
- partial fractions | phân thức đơn giản (tách phân thức)
- trapezium rule, ordinate, strip | quy tắc hình thang, tung độ, dải
- overestimate, underestimate | ước lượng thừa, ước lượng thiếu
- differential equation | phương trình vi phân
- separating the variables | tách biến
:::

Integration asks you to recognise the form before you start calculating. Do not forget the constant of integration or the limits, because they are the easiest things to miss.

## Similar exercises

:::exercise A definite integral with powers
Evaluate $\displaystyle\int_1^9\frac{x-3}{\sqrt{x}}\,dx$. [4 marks]

::hint
**What you need:** $\dfrac{x-3}{\sqrt{x}}=x^{\frac12}-3x^{-\frac12}$.

**Steps:**
1. Split the fraction into two powers of $x$.
2. Integrate and substitute the limits.

::solution
We have $\dfrac{x-3}{\sqrt{x}}=x^{\frac12}-3x^{-\frac12}$. Then
$$\int_1^9\left(x^{\frac12}-3x^{-\frac12}\right)dx=\Big[\frac23x^{\frac32}-6x^{\frac12}\Big]_1^9.$$

Substituting the limits:
$$\left(\frac23\cdot27-6\cdot3\right)-\left(\frac23-6\right)=0-\left(-\frac{16}{3}\right)=\frac{16}{3}.$$

So the integral equals $\dfrac{16}{3}$.

**Answer.** $\dfrac{16}{3}$.
:::

:::exercise Area between a curve and a line
Find the area of the region enclosed by the curve $y=6x-x^2$ and the line $y=2x$. [5 marks]

::hint
**What you need:** the curve is above the line between the points of intersection.

**Steps:**
1. Solve $6x-x^2=2x$.
2. Integrate $\left(6x-x^2\right)-2x$ between the roots.

::solution
At the points of intersection, $6x-x^2=2x$, that is $x^2-4x=0$, so $x=0$ or $x=4$.

For $0<x<4$ the curve is above the line (at $x=1$: $5>2$). So the area is
$$\int_0^4\left(4x-x^2\right)dx=\Big[2x^2-\frac{x^3}{3}\Big]_0^4=32-\frac{64}{3}=\frac{32}{3}.$$

So the enclosed area is $\dfrac{32}{3}$ square units.

**Answer.** $\dfrac{32}{3}$.
:::

:::exercise A given substitution
Use the substitution $u=1+\sin x$ to find $\displaystyle\int_0^{\frac{\pi}{2}}\cos x\,(1+\sin x)^3\,dx$. [5 marks]

::hint
**What you need:** $\dfrac{du}{dx}=\cos x$, so $\cos x\,dx=du$.

**Steps:**
1. Change the limits: $x=0$ gives $u=1$, $x=\dfrac{\pi}{2}$ gives $u=2$.
2. Integrate $u^3$.

::solution
Let $u=1+\sin x$. Then $\dfrac{du}{dx}=\cos x$, so $\cos x\,dx=du$.

When $x=0$, $u=1$; when $x=\dfrac{\pi}{2}$, $u=2$. Hence
$$\int_0^{\frac{\pi}{2}}\cos x\,(1+\sin x)^3\,dx=\int_1^2u^3\,du=\Big[\frac{u^4}{4}\Big]_1^2=4-\frac14=\frac{15}{4}.$$

So the integral equals $\dfrac{15}{4}$.

**Answer.** $\dfrac{15}{4}$.
:::

:::exercise Parts with a logarithm
Find the exact value of $\displaystyle\int_1^e x^2\ln x\,dx$. [5 marks]

::hint
**What you need:** take $u=\ln x$ and $\dfrac{dv}{dx}=x^2$.

**Steps:**
1. $\dfrac{du}{dx}=\dfrac1x$ and $v=\dfrac{x^3}{3}$.
2. The new integral is $\displaystyle\int\frac{x^2}{3}\,dx$.

::solution
Let $u=\ln x$ and $\dfrac{dv}{dx}=x^2$. Then $\dfrac{du}{dx}=\dfrac1x$ and $v=\dfrac{x^3}{3}$. By parts:
$$\int_1^e x^2\ln x\,dx=\Big[\frac{x^3}{3}\ln x\Big]_1^e-\int_1^e\frac{x^2}{3}\,dx=\frac{e^3}{3}-\Big[\frac{x^3}{9}\Big]_1^e.$$

Hence
$$\int_1^e x^2\ln x\,dx=\frac{e^3}{3}-\frac{e^3-1}{9}=\frac{2e^3+1}{9}.$$

So the integral equals $\dfrac{2e^3+1}{9}$.

**Answer.** $\dfrac{2e^3+1}{9}$.
:::

:::exercise Partial fractions
a) Express $\dfrac{4}{(x-1)(x+1)}$ in partial fractions. [2 marks]
b) Hence find $\displaystyle\int_3^5\frac{4}{(x-1)(x+1)}\,dx$, giving your answer in the form $\ln k$. [4 marks]

::hint
**What you need:** $4=A(x+1)+B(x-1)$; then $\ln a-\ln b=\ln\dfrac ab$.

**Steps:**
1. Put $x=1$ and $x=-1$.
2. Integrate to $2\ln\dfrac{x-1}{x+1}$.

::solution
a) Write $\dfrac{4}{(x-1)(x+1)}=\dfrac{A}{x-1}+\dfrac{B}{x+1}$, so $4=A(x+1)+B(x-1)$. Putting $x=1$ gives $A=2$; putting $x=-1$ gives $B=-2$.

Hence $\dfrac{4}{(x-1)(x+1)}=\dfrac{2}{x-1}-\dfrac{2}{x+1}$.

b) Integrating:
$$\int_3^5\left(\frac{2}{x-1}-\frac{2}{x+1}\right)dx=\Big[2\ln\frac{x-1}{x+1}\Big]_3^5=2\ln\frac46-2\ln\frac24.$$

Using the laws of logarithms:
$$2\ln\left(\frac23\div\frac12\right)=2\ln\frac43=\ln\frac{16}{9}.$$

So the integral equals $\ln\dfrac{16}{9}$.

**Answer.** a) $\dfrac{2}{x-1}-\dfrac{2}{x+1}$; b) $\ln\dfrac{16}{9}$.
:::

## Application exercises

:::exercise How much water flows down a river
Engineers measure the depth of a river $12$ m wide every $2$ m from one bank to the other:

| distance from bank (m) | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| depth (m) | $0$ | $1.2$ | $2.0$ | $2.4$ | $2.1$ | $1.3$ | $0$ |

a) Use the trapezium rule with all the data to estimate the area of the cross-section of the river. [3 marks]
b) The water flows at an average speed of $0.5$ m/s. Estimate the volume of water passing this point each second. [2 marks]

::hint
**What you need:** $h=2$, $6$ strips; volume per second $=$ area $\times$ speed.

**Steps:**
1. Add the end depths, plus twice the middle depths.
2. Multiply by $\dfrac h2=1$.

::solution
a) Here $h=2$, so $\dfrac h2=1$. By the trapezium rule:
$$A\approx1\times\Big[0+0+2(1.2+2.0+2.4+2.1+1.3)\Big]=2\times9.0=18.0.$$

So the cross-section has an area of about $18.0$ m².

b) Each second, the water that passes forms a prism with this cross-section and length $0.5$ m:
$$V\approx18.0\times0.5=9.0.$$

So about $9.0$ m³ of water passes each second.

**Answer.** a) $18.0$ m²; b) $9.0$ m³ per second.
:::

:::exercise A leaking tank
Water leaks from a tank through a hole in the bottom. The depth of water, $h$ m, after $t$ minutes satisfies $\dfrac{dh}{dt}=-0.2\sqrt{h}$. At first the depth is $16$ m.
a) Solve the differential equation to show that $\sqrt{h}=4-0.1t$. [5 marks]
b) Find how long it takes for the tank to empty. [1 mark]
c) Give one limitation of the model. [1 mark]

::hint
**What you need:** $\displaystyle\int h^{-\frac12}\,dh=2h^{\frac12}$.

**Steps:**
1. Separate: $\displaystyle\int h^{-\frac12}\,dh=\int-0.2\,dt$.
2. Use $h=16$ when $t=0$.

::solution
a) Separating the variables:
$$\int h^{-\frac12}\,dh=\int-0.2\,dt\quad\Rightarrow\quad2\sqrt{h}=-0.2t+c.$$

When $t=0$, $h=16$: $2\cdot4=c$, so $c=8$. Dividing by $2$ gives $\sqrt{h}=4-0.1t$.

b) The tank is empty when $h=0$, that is $4-0.1t=0$, so $t=40$.

c) For example, the formula gives $4-0.1t<0$ after $40$ minutes, which cannot be a value of $\sqrt{h}$, so the model is only valid for $0\le t\le40$. It also assumes the hole never gets blocked.

So the tank empties after $40$ minutes.

**Answer.** b) $40$ minutes.
:::

:::exercise A cyclist setting off
A cyclist sets off from rest at a traffic light. The cyclist's speed $t$ seconds later is modelled by $v=10te^{-0.5t}$ m/s for $0\le t\le4$. Find the exact distance she travels in the first $4$ seconds, and give it to $3$ significant figures. [6 marks]

::hint
**What you need:** distance $=\displaystyle\int_0^4 v\,dt$; integration by parts with $u=t$.

**Steps:**
1. $\displaystyle\int te^{-0.5t}\,dt=-2te^{-0.5t}+2\int e^{-0.5t}\,dt$.
2. Substitute the limits and multiply by $10$.

::solution
The distance is $s=\displaystyle\int_0^4 10te^{-0.5t}\,dt$.

Let $u=t$ and $\dfrac{dv}{dt}=e^{-0.5t}$, so $\dfrac{du}{dt}=1$ and $v=-2e^{-0.5t}$. By parts:
$$\int te^{-0.5t}\,dt=-2te^{-0.5t}+\int2e^{-0.5t}\,dt=-2te^{-0.5t}-4e^{-0.5t}+c.$$

Hence
$$s=10\Big[-2te^{-0.5t}-4e^{-0.5t}\Big]_0^4=10\Big[\left(-8e^{-2}-4e^{-2}\right)-(-4)\Big]=40-120e^{-2}.$$

So the distance is $40-120e^{-2}\approx23.8$ m.

**Answer.** $40-120e^{-2}\approx23.8$ m.
:::

:::exercise Challenge: how news spreads
In a school, the proportion $p$ of students who have heard a piece of news, $t$ hours after it starts to spread, is modelled by $\dfrac{dp}{dt}=0.8p(1-p)$. At $t=0$, $p=0.1$.
a) Show that $\dfrac{1}{p(1-p)}=\dfrac1p+\dfrac{1}{1-p}$. [1 mark]
b) Solve the differential equation to show that $\ln\dfrac{p}{1-p}=0.8t-\ln9$. [5 marks]
c) Find how long it takes for $90\%$ of the students to hear the news. [2 marks]

::hint
**What you need:** $\displaystyle\int\frac{1}{1-p}\,dp=-\ln(1-p)$.

**Steps:**
1. Separate: $\displaystyle\int\frac{1}{p(1-p)}\,dp=\int0.8\,dt$.
2. Use partial fractions from part a).
3. Find the constant from $p=0.1$, then put $p=0.9$.

::solution
a) We have $\dfrac1p+\dfrac{1}{1-p}=\dfrac{(1-p)+p}{p(1-p)}=\dfrac{1}{p(1-p)}$.

b) Separating the variables and using part a):
$$\int\left(\frac1p+\frac{1}{1-p}\right)dp=\int0.8\,dt\quad\Rightarrow\quad\ln p-\ln(1-p)=0.8t+c.$$

When $t=0$, $p=0.1$: $c=\ln\dfrac{0.1}{0.9}=\ln\dfrac19=-\ln9$. Hence $\ln\dfrac{p}{1-p}=0.8t-\ln9$.

c) When $p=0.9$: $\ln9=0.8t-\ln9$, so $t=\dfrac{2\ln9}{0.8}=2.5\ln9\approx5.49$.

So $90\%$ of the students have heard the news after about $5.49$ hours.

**Answer.** c) $2.5\ln9\approx5.49$ hours.
:::

:::quiz
::mc NB
$\displaystyle\int e^{3x}\,dx$ is equal to
A. $3e^{3x}+c$
B. $\dfrac13e^{3x}+c$
C. $e^{3x}+c$
D. $\dfrac{1}{3x}e^{3x}+c$
::key B
Differentiating $\dfrac13e^{3x}$ gives $e^{3x}$. Option A differentiates instead of integrating.

::mc TH
$\displaystyle\int_1^e\frac2x\,dx$ is equal to
A. $1$
B. $2e-2$
C. $2$
D. $e$
::key C
$\Big[2\ln x\Big]_1^e=2\ln e-2\ln1=2$.

::mc TH
Using the substitution $u=x^2+1$, $\displaystyle\int\frac{2x}{x^2+1}\,dx$ is equal to
A. $\ln\left(x^2+1\right)+c$
B. $\dfrac{1}{x^2+1}+c$
C. $2\ln\left(x^2+1\right)+c$
D. $x^2\ln\left(x^2+1\right)+c$
::key A
$du=2x\,dx$, so the integral becomes $\displaystyle\int\frac1u\,du=\ln u+c$. Option C forgets that $2x\,dx$ is exactly $du$.

::mc VD
The trapezium rule is used to estimate $\displaystyle\int_0^1 f(x)\,dx$. For which function does it give an overestimate?
A. $f(x)=\ln(x+1)$
B. $f(x)=\sqrt{x+1}$
C. $f(x)=\sin x$
D. $f(x)=e^x$
::key D
$e^x$ is convex ($f''(x)=e^x>0$), so the trapezia lie above the curve. The other three are concave on $[0, 1]$.

::tf TH TH TH VD
The curve $y=x^2$ and the line $y=2x$ enclose a region $R$. Decide whether each statement is true or false.
a) The curve and the line meet where $x=0$ and $x=2$.
b) The area of $R$ is $\displaystyle\int_0^2\left(x^2-2x\right)dx$.
c) The area of $R$ is $\dfrac43$.
d) $\displaystyle\int_0^2 x^2\,dx=\dfrac83$.
::key T F T T
a) True: $x^2=2x$ gives $x=0$ or $x=2$. b) False: the line is above the curve, so it is $\displaystyle\int_0^2\left(2x-x^2\right)dx$; the integral written is $-\dfrac43$. c) True: $4-\dfrac83=\dfrac43$. d) True.

::sa TH
Evaluate $\displaystyle\int_0^2\left(3x^2+1\right)dx$.
::key 10
$\Big[x^3+x\Big]_0^2=8+2=10$.

::sa VD
The solution of $\dfrac{dy}{dx}=2xy$ with $y=3$ when $x=0$ is $y=3e^{x^2}$. Find $y$ when $x=1$ (give your answer to 1 decimal place).
::key 8.2
$y=3e^{1}\approx8.15$, which is $8.2$ to 1 decimal place.
:::
