---
title: 'Functions of several variables: limits, partial derivatives, differentials'
description: Limits along different paths, partial derivatives and total differentials, the chain rule and implicit functions, directional derivatives and the gradient.
minutes: 55
---

:::goals
- See why limits of functions of two variables are harder than in one variable, and show that a limit does not exist.
- Find partial derivatives of any order and total differentials, and use differentials to estimate errors.
- Differentiate composite functions of several variables and functions defined implicitly by an equation.
- Find directional derivatives, and understand that the gradient points in the direction of fastest increase.
:::

The temperature in a room depends on position, so it is a function of three coordinates. The price of a flat depends on its area, the number of rooms, the distance to the centre and much else. The real world rarely has just one variable, and that is why Calculus I at many universities ends with a chapter on functions of several variables.

The good news is that most ideas from one variable still work: a partial derivative is an ordinary derivative with the other variables held constant, and the differential is still the linear part of the increment. What is new, and fascinating, is **direction**. On a hillside, the slope depends on which way you walk, and there is one steepest direction that rainwater always follows. The gradient is the mathematical name for that direction.

:::note Where this sits in a syllabus
This matches the sections on limits, partial derivatives, differentials, the chain rule and implicit functions in the chapter on functions of several variables in Calculus I; at MIT it belongs to 18.02.
:::

## Limits and continuity

For a function of two variables, $\displaystyle\lim_{(x,y)\to(x_0,y_0)}f(x,y)=L$ means that $f(x,y)$ is as close to $L$ as we like whenever $(x,y)$ is close enough to $(x_0,y_0)$, **by any route at all**. On a line there are only two sides, but in the plane there are infinitely many paths to a point. This gives a way to prove that a limit does not exist: find two paths that give different limits.

:::example One limit that exists and one that does not
Consider $\displaystyle\lim_{(x,y)\to(0, 0)}\frac{xy}{x^2+y^2}$ and $\displaystyle\lim_{(x,y)\to(0, 0)}\frac{x^2y}{x^2+y^2}$.

**Solution.** For the first, approach along the line $y=kx$ (with $x\neq0$):
$$\frac{x\cdot kx}{x^2+k^2x^2}=\frac{k}{1+k^2}.$$
The result depends on $k$: along $y=0$ we get $0$, along $y=x$ we get $\dfrac12$. So the limit does not exist.

For the second, since $x^2\leq x^2+y^2$,
$$\left|\frac{x^2y}{x^2+y^2}\right|\leq|y|\to0.$$
By the squeeze theorem, the limit is $0$.

Therefore the first limit does not exist and the second equals $0$. Trying a few paths can only prove that a limit does **not** exist; to show that it exists, you need a bound that works for every route, as here.
:::

## Partial derivatives and the total differential

:::definition Partial derivatives and the total differential
The partial derivative of $f(x,y)$ with respect to $x$ at $(x_0,y_0)$ is
$$f_x(x_0,y_0)=\lim_{h\to0}\frac{f(x_0+h,y_0)-f(x_0,y_0)}{h},$$
that is, the derivative in $x$ with $y=y_0$ held fixed. Similarly for $f_y$. If the partial derivatives are continuous around the point, then $f$ is **differentiable** there, and the **total differential** of $f$ is
$$df=f_x\,dx+f_y\,dy.$$
:::

The second partial derivatives are $f_{xx}$, $f_{xy}$, $f_{yx}$, $f_{yy}$. **Schwarz's theorem** says that if $f_{xy}$ and $f_{yx}$ are continuous then they are equal, so the order of differentiation does not matter for the functions we usually meet. As in one variable, the differential gives the approximation
$$f(x_0+\Delta x,y_0+\Delta y)\approx f(x_0,y_0)+f_x\,\Delta x+f_y\,\Delta y.$$

:::example Partial derivatives and a quick mental estimate
Let $f(x,y)=x^y$ for $x>0$. Find the first partial derivatives, then use the differential to estimate $1.02^{2.01}$.

**Solution.** With $y$ held constant, $x^y$ is a power function of $x$; with $x$ held constant, it is an exponential function of $y$. So
$$f_x=yx^{y-1},\qquad f_y=x^y\ln x.$$

Take the base point $(1, 2)$ with $\Delta x=0.02$ and $\Delta y=0.01$. There $f(1, 2)=1$, $f_x(1, 2)=2$ and $f_y(1, 2)=1\cdot\ln1=0$. So
$$1.02^{2.01}\approx1+2\cdot0.02+0\cdot0.01=1.04.$$

Therefore $1.02^{2.01}\approx1.04$, while the true value is $1.0406\ldots$ The change in the exponent hardly matters, because the base is very close to $1$.
:::

## The chain rule and implicit functions

:::theorem Composite and implicit functions
- **Chain rule.** If $z=f(x,y)$ is differentiable and $x=x(t)$, $y=y(t)$ are differentiable, then
$$\frac{dz}{dt}=f_x\cdot x'(t)+f_y\cdot y'(t).$$
If $x$ and $y$ depend on two variables $u$ and $v$, then $z_u=f_x\,x_u+f_y\,y_u$, and similarly for $z_v$.
- **Implicit functions.** If the equation $F(x,y)=0$ defines $y$ as a differentiable function of $x$ and $F_y\neq0$, then $y'=-\dfrac{F_x}{F_y}$. If $F(x,y,z)=0$ defines $z=z(x,y)$ and $F_z\neq0$, then $z_x=-\dfrac{F_x}{F_z}$ and $z_y=-\dfrac{F_y}{F_z}$.
:::

The implicit function formula comes from the chain rule: differentiating both sides of $F\left(x,y(x)\right)=0$ with respect to $x$ gives $F_x+F_y\,y'=0$. It lets us find tangents to curves where $y$ cannot be solved for in terms of $x$.

:::example The tangent to the folium of Descartes
The curve $x^3+y^3=3xy$ (the folium of Descartes) passes through $\left(\frac32,\frac32\right)$. Find the gradient of the tangent there.

**Solution.** Let $F(x,y)=x^3+y^3-3xy$. Then $F_x=3x^2-3y$ and $F_y=3y^2-3x$, so
$$y'=-\frac{3x^2-3y}{3y^2-3x}=-\frac{x^2-y}{y^2-x}.$$
At $\left(\frac32,\frac32\right)$: $x^2-y=\dfrac94-\dfrac32=\dfrac34$ and $y^2-x=\dfrac34$, so $y'=-1$.

Therefore the tangent has gradient $-1$. This makes sense because the curve is symmetric in the line $y=x$, and $\left(\frac32,\frac32\right)$ lies on that line of symmetry.
:::

## Directional derivatives and the gradient

:::definition Gradient and directional derivative
The **gradient** of $f(x,y)$ is the vector $\nabla f=\left(f_x,f_y\right)$. The derivative of $f$ in the direction of a unit vector $\vec u=(u_1,u_2)$ is
$$D_{\vec u}f=\lim_{t\to0}\frac{f(x_0+tu_1,y_0+tu_2)-f(x_0,y_0)}{t}=\nabla f\cdot\vec u=f_xu_1+f_yu_2.$$
:::

Since $\nabla f\cdot\vec u=|\nabla f|\cos\theta$, where $\theta$ is the angle between the vectors, the directional derivative is largest when $\vec u$ points the same way as $\nabla f$, and then it equals $|\nabla f|$. In other words, the gradient points in the direction in which $f$ increases fastest, its length is that rate, and $-\nabla f$ is the direction of fastest decrease. Perpendicular to the gradient, $f$ does not change: that is the direction of the level curve.

:::example Water running down a hillside
The height of a hill (m) at the point $(x,y)$ (m) is modelled by $h(x,y)=500-0.002x^2-0.004y^2$. A walker stands at the point $(100, 50)$. In which direction is the climb steepest, how steep is it, and which way does rainwater flow there?

**Solution.** We have $h_x=-0.004x$ and $h_y=-0.008y$. At $(100, 50)$,
$$\nabla h=(-0.4, -0.4).$$

The steepest climb is in the direction of $\nabla h$, that is the direction of the vector $(-1, -1)$, towards the summit at the origin. The slope in that direction is
$$|\nabla h|=\sqrt{0.4^2+0.4^2}=0.4\sqrt2\approx0.57,$$
meaning that for each metre walked horizontally you rise about $0.57$ m.

Water flows in the direction of steepest descent, $-\nabla h$, which is the direction $(1, 1)$, away from the summit. Therefore the walker should climb in the direction $(-1, -1)$ with a slope of about $0.57$, while water flows the opposite way.
:::

:::warning Common slips
- **Concluding that a limit exists because it agrees along a few straight lines.** Some functions give the same limit along every straight line and still have no limit, such as $\dfrac{xy^2}{x^2+y^4}$ along the curve $x=y^2$.
- **Thinking that having partial derivatives means differentiable.** In two variables, partial derivatives existing is not enough; the function need not even be continuous.
- **Forgetting to normalise the direction vector** in a directional derivative: $\vec u$ must have length $1$.
- **Losing the minus sign** in the implicit function formula $y'=-\dfrac{F_x}{F_y}$.
:::

## Common exam question types

Differential calculus of several variables has many kinds of question, but most come down to understanding that a partial derivative is "the derivative in one variable, holding the others fixed". The table helps you recognise them quickly.

| Type | How to spot it | What to do |
|---|---|---|
| A double limit that does not exist | "prove it does not exist" | find two paths to the point giving different limits, such as $y=kx$, $x=y^2$ |
| A double limit that exists | "evaluate", usually equal to $0$ | bound the absolute value by an expression tending to $0$, or switch to polar coordinates |
| Partial derivatives at a special point | a piecewise function at $(0, 0)$ | use the definition: $f_x(0, 0)=\lim\frac{f(h,0)-f(0, 0)}h$ |
| Approximation | "use the total differential" | $f(x_0+\Delta x,y_0+\Delta y)\approx f+f_x\Delta x+f_y\Delta y$ |
| Chain rule, implicit functions | $z=f(u,v)$ with $u,v$ depending on $x,y$; or $F(x,y,z)=0$ | draw a dependency tree, or use $z_x=-\dfrac{F_x}{F_z}$ |
| Directional derivatives | "in the direction of $\vec l$", "increases fastest" | normalise $\vec l$ and compute $\nabla f\cdot u$; the direction of fastest increase is $\nabla f$ |

:::example A double limit that exists, by bounding (exam style)
Find $\displaystyle\lim_{(x,y)\to(0, 0)}\frac{x^2y}{x^2+y^2}$.

**Solution.** Every straight line $y=kx$ gives $0$, but that alone is not enough. We bound directly: since $x^2\le x^2+y^2$,
$$\left|\frac{x^2y}{x^2+y^2}\right|=\frac{x^2}{x^2+y^2}\,|y|\le|y|\xrightarrow[(x,y)\to(0, 0)]{}0.$$
By the squeeze principle, the limit is $0$.

Therefore the limit exists and equals $0$. Tip: when the degree of the numerator exceeds that of the denominator (here $3>2$), the limit is usually $0$, and the proof splits off a bounded factor such as $\frac{x^2}{x^2+y^2}\le1$.
:::

:::example The direction of fastest temperature increase (exam style)
The temperature on a metal plate is $T(x,y)=x^2+3xy$ (degrees Celsius, coordinates in cm). At the point $M(1, 2)$, find the rate of change of temperature in the direction of $\vec l=(3, 4)$, and say in which direction the temperature increases fastest.

**Solution.** We have $T_x=2x+3y$ and $T_y=3x$, so $\nabla T(M)=(8, 3)$. The unit vector in the direction of $\vec l$ is $u=\left(\frac35,\frac45\right)$. Hence
$$D_uT(M)=8\cdot\frac35+3\cdot\frac45=\frac{36}5=7.2\ (\text{degrees per cm}).$$
The temperature increases fastest in the direction of $\nabla T(M)=(8, 3)$, at the rate $|\nabla T(M)|=\sqrt{73}\approx8.54$ degrees per cm.

Therefore, in the direction of $\vec l$ the temperature rises $7.2$ degrees per cm, and the fastest increase is in the direction $(8, 3)$. The figure shows that the gradient is always perpendicular to the isotherm through the point.
:::

:::graph Isotherms $x^2+3xy=c$ and the gradient at $M(1, 2)$, perpendicular to the curve through $M$
alt: Three isotherm curves for c equal to 3, 7 and 11 in the first quadrant; from the point M(1, 2) on the curve c equals 7 a segment points in the gradient direction (8, 3), perpendicular to the isotherm at M
x: 0..3.5
y: 0..3.5
plot: (3-x^2)/(3*x) ; 0.3..1.7 ; dashed
plot: (7-x^2)/(3*x) ; 0.6..2.6
plot: (11-x^2)/(3*x) ; 1..3.3 ; dashed
segment: (1, 2) (2.6, 2.6)
point: (1, 2) "M"
label: (2.75, 2.75) "∇T"
:::

## Key terms

:::terms
- function of several variables | hàm nhiều biến
- partial derivative | đạo hàm riêng
- total differential | vi phân toàn phần
- differentiable | khả vi
- implicit function | hàm ẩn
- gradient | gradient
- directional derivative | đạo hàm theo hướng
- level curve | đường đồng mức
:::

## Summary

- A two-variable limit must hold along every route; two paths giving two values means no limit.
- $f_x$: differentiate in $x$ with $y$ held constant; $df=f_xdx+f_ydy$; Schwarz: $f_{xy}=f_{yx}$.
- Chain rule: $\frac{dz}{dt}=f_xx'+f_yy'$. Implicit: $y'=-\frac{F_x}{F_y}$, $z_x=-\frac{F_x}{F_z}$.
- $D_{\vec u}f=\nabla f\cdot\vec u$; the gradient points in the direction of fastest increase, at rate $|\nabla f|$.

## Practice

When you take a partial derivative in one variable, lightly underline the other variable as a reminder that it is a constant for now.

:::exercise
Find the first partial derivatives of $z=\arctan\dfrac yx$.

::hint
**What you need:** $(\arctan u)'=\dfrac{u'}{1+u^2}$, with the other variable held constant.

**Steps:**
1. For $z_x$: $u=\dfrac yx$, $u_x=-\dfrac{y}{x^2}$.
2. For $z_y$: $u_y=\dfrac1x$.

::solution
With $u=\dfrac yx$, we have $1+u^2=\dfrac{x^2+y^2}{x^2}$. So
$$z_x=\frac{-\frac{y}{x^2}}{\frac{x^2+y^2}{x^2}}=-\frac{y}{x^2+y^2},\qquad z_y=\frac{\frac1x}{\frac{x^2+y^2}{x^2}}=\frac{x}{x^2+y^2}.$$

**Answer.** $z_x=-\dfrac{y}{x^2+y^2}$, $z_y=\dfrac{x}{x^2+y^2}$.
:::

:::exercise
Prove that $z=\ln(x^2+y^2)$ satisfies the equation $z_{xx}+z_{yy}=0$.

::hint
**What you need:** second partial derivatives.

**Steps:**
1. $z_x=\dfrac{2x}{x^2+y^2}$; find $z_{xx}$ with the quotient rule.
2. Do the same for $y$ and add.

::solution
We have $z_x=\dfrac{2x}{x^2+y^2}$, so
$$z_{xx}=\frac{2(x^2+y^2)-2x\cdot2x}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2}.$$
Since $x$ and $y$ play the same role, $z_{yy}=\dfrac{2(x^2-y^2)}{(x^2+y^2)^2}$. Adding gives $0$.

Therefore $z_{xx}+z_{yy}=0$. This is Laplace's equation; it describes steady temperature on a flat plate.

**Answer.** Proved.
:::

:::exercise
Show that $\displaystyle\lim_{(x,y)\to(0, 0)}\frac{xy^2}{x^2+y^4}$ does not exist.

::hint
**What you need:** two paths giving two different limits.

**Steps:**
1. Along the axis $y=0$.
2. Along the curve $x=y^2$.

::solution
Along $y=0$ (with $x\neq0$), the expression is $0$, so the limit along this path is $0$.

Along $x=y^2$ (with $y\neq0$), the expression is $\dfrac{y^2\cdot y^2}{y^4+y^4}=\dfrac12$.

Two paths give two different values, so the limit does not exist. Notice that along every straight line $y=kx$ the limit is $0$; only the parabola reveals the problem.

**Answer.** It does not exist.
:::

:::exercise
Use the total differential to estimate $\sqrt{3.02^2+3.97^2}$.

::hint
**What you need:** $f(x,y)=\sqrt{x^2+y^2}$ at $(3, 4)$.

**Steps:**
1. $f(3, 4)=5$, $f_x=\dfrac{x}{\sqrt{x^2+y^2}}$, $f_y=\dfrac{y}{\sqrt{x^2+y^2}}$.
2. $\Delta x=0.02$, $\Delta y=-0.03$.

::solution
For $f(x,y)=\sqrt{x^2+y^2}$, at $(3, 4)$ we have $f=5$, $f_x=\dfrac35$, $f_y=\dfrac45$. With $\Delta x=0.02$ and $\Delta y=-0.03$,
$$\sqrt{3.02^2+3.97^2}\approx5+0.6\cdot0.02+0.8\cdot(-0.03)=5+0.012-0.024=4.988.$$

**Answer.** About $4.988$.
:::

:::exercise
Let $z=e^{xy}$ with $x=t^2$ and $y=\ln t$ ($t>0$). Find $\dfrac{dz}{dt}$ using the chain rule.

::hint
**What you need:** $\dfrac{dz}{dt}=z_x\,x'(t)+z_y\,y'(t)$.

**Steps:**
1. $z_x=ye^{xy}$, $z_y=xe^{xy}$.
2. $x'(t)=2t$, $y'(t)=\dfrac1t$.

::solution
We have $z_x=ye^{xy}$, $z_y=xe^{xy}$, $x'(t)=2t$ and $y'(t)=\dfrac1t$. So
$$\frac{dz}{dt}=e^{xy}\left(y\cdot2t+x\cdot\frac1t\right)=e^{t^2\ln t}\left(2t\ln t+t\right)=t^{t^2}\cdot t\,(2\ln t+1).$$

**Answer.** $\dfrac{dz}{dt}=t^{t^2+1}(2\ln t+1)$.
:::

:::exercise
The function $z=z(x,y)$ is defined by the equation $e^z=xyz$. Find $z_x$.

::hint
**What you need:** $z_x=-\dfrac{F_x}{F_z}$ with $F=e^z-xyz$.

**Steps:**
1. $F_x=-yz$, $F_z=e^z-xy$.
2. Replace $e^z$ by $xyz$ to simplify.

::solution
Let $F(x,y,z)=e^z-xyz$. Then $F_x=-yz$ and $F_z=e^z-xy$. So
$$z_x=-\frac{-yz}{e^z-xy}=\frac{yz}{e^z-xy}.$$
Replacing $e^z$ by $xyz$: $z_x=\dfrac{yz}{xyz-xy}=\dfrac{z}{x(z-1)}$.

**Answer.** $z_x=\dfrac{z}{x(z-1)}$.
:::

:::exercise
Show that the limit $\displaystyle\lim_{(x,y)\to(0, 0)}\frac{x^2-y^2}{x^2+y^2}$ does not exist.

::hint
**What you need:** if two paths to the same point give different limits, the double limit does not exist.

**Steps:**
1. Approach $(0, 0)$ along the line $y=kx$.
2. Notice that the result depends on $k$.

::solution
Along the line $y=kx$ ($x\neq0$):
$$\frac{x^2-k^2x^2}{x^2+k^2x^2}=\frac{1-k^2}{1+k^2}.$$
For $k=0$ this is $1$, for $k=1$ it is $0$. Two paths give two different limits, so the double limit does not exist.

**Answer.** It does not exist.
:::

:::exercise
Let $z=f(u,v)$ be differentiable, with $u=x+y$ and $v=x-y$. Prove that $z_x\cdot z_y=(f_u)^2-(f_v)^2$.

::hint
**What you need:** the chain rule $z_x=f_u\,u_x+f_v\,v_x$.

**Steps:**
1. Express $z_x$ and $z_y$ in terms of $f_u$ and $f_v$.
2. Multiply the two results.

::solution
We have $u_x=1$, $v_x=1$, $u_y=1$, $v_y=-1$. By the chain rule,
$$z_x=f_u+f_v,\qquad z_y=f_u-f_v.$$
Multiplying: $z_x\cdot z_y=(f_u+f_v)(f_u-f_v)=(f_u)^2-(f_v)^2$.

**Answer.** Proved.
:::

:::exercise Applied
A cylindrical jar is measured to have base radius $r=5$ cm and height $h=12$ cm, each measurement possibly out by $0.1$ cm. Use differentials to estimate the largest error in the calculated volume, to one decimal place in cm$^3$, and the relative error as a percentage.

::hint
**What you need:** $dV=V_r\,dr+V_h\,dh$ with $V=\pi r^2h$; take the absolute value of each term.

**Steps:**
1. $V_r=2\pi rh$, $V_h=\pi r^2$.
2. Relative error: $\dfrac{dV}{V}=2\dfrac{dr}{r}+\dfrac{dh}{h}$.

::solution
We have $V_r=2\pi rh=120\pi$ and $V_h=\pi r^2=25\pi$. The largest error occurs when both errors have the same sign:
$$|dV|\leq120\pi\cdot0.1+25\pi\cdot0.1=14.5\pi\approx45.6\ \text{cm}^3.$$

The relative error is $\dfrac{|dV|}{V}\leq2\cdot\dfrac{0.1}{5}+\dfrac{0.1}{12}\approx0.048$, about $4.8\%$.

Therefore the volume could be out by about $45.6$ cm$^3$, roughly $4.8\%$. The radius error contributes nearly five times as much as the height error, because the radius is smaller and appears squared.

**Answer.** About $45.6$ cm$^3$, about $4.8\%$.
:::

:::exercise Challenge
Let $f(x,y)=\sqrt{|xy|}$. Prove that $f$ has partial derivatives at $(0, 0)$ but is not differentiable there.

::hint
**What you need:** $f$ differentiable at $(0, 0)$ means $f(h,k)-f(0, 0)-f_xh-f_yk=o\left(\sqrt{h^2+k^2}\right)$.

**Steps:**
1. Find $f_x(0, 0)$ and $f_y(0, 0)$ from the definition.
2. Take $h=k$ and show the remainder is not of higher order.

::solution
We have $f(h,0)=0$ for every $h$, so $f_x(0, 0)=\displaystyle\lim_{h\to0}\frac{0-0}{h}=0$. Similarly $f_y(0, 0)=0$.

If $f$ were differentiable at $(0, 0)$, then
$$\frac{f(h,k)-0-0\cdot h-0\cdot k}{\sqrt{h^2+k^2}}=\frac{\sqrt{|hk|}}{\sqrt{h^2+k^2}}\to0\quad\text{as }(h,k)\to(0, 0).$$
But along $h=k\neq0$ the expression equals $\dfrac{|h|}{\sqrt2|h|}=\dfrac{1}{\sqrt2}$, which does not tend to $0$.

Therefore $f$ has partial derivatives at $(0, 0)$ but is not differentiable there. Geometrically, the surface $z=\sqrt{|xy|}$ has "creases" along the two diagonals, so it has no tangent plane at the origin.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
Let $z=x^2y$. The partial derivative $z_x$ is
A. $x^2$.
B. $2xy$.
C. $2x$.
D. $2xy+x^2$.
::key B
With $y$ held constant, the derivative of $x^2y$ with respect to $x$ is $2xy$.

::mc TH
The gradient of $f(x,y)=x^2+3y$ at the point $(1, 2)$ is
A. $(1, 3)$.
B. $(2, 6)$.
C. $(5, 0)$.
D. $(2, 3)$.
::key D
$\nabla f=(2x,3)$, which at $(1, 2)$ is $(2, 3)$.

::mc TH
Let $z=\sin(xy)$. The partial derivative $z_{xy}$ is
A. $\cos(xy)-xy\sin(xy)$.
B. $-xy\sin(xy)$.
C. $\cos(xy)$.
D. $-\sin(xy)$.
::key A
$z_x=y\cos(xy)$; differentiating in $y$ gives $\cos(xy)-xy\sin(xy)$.

::mc VD
The derivative of $f(x,y)=x^2+y^2$ at $(1, 1)$ in the direction of the unit vector $\vec u=\left(\frac35,\frac45\right)$ is
A. $2$.
B. $4$.
C. $2.8$.
D. $2\sqrt2$.
::key C
$\nabla f(1, 1)=(2, 2)$, so $D_{\vec u}f=2\cdot\frac35+2\cdot\frac45=\frac{14}{5}=2.8$. Option D is the maximum value $|\nabla f|$.

::tf NB TH TH VD
Let $f(x,y)=\dfrac{xy}{x^2+y^2}$ for $(x,y)\neq(0, 0)$ and $f(0, 0)=0$. Decide whether each statement is true or false:
a) $f$ is continuous at $(0, 0)$.
b) The limit of $f$ along the line $y=0$ is $0$.
c) The limit of $f$ along the line $y=x$ is $\dfrac12$.
d) $f_x(0, 0)$ exists and equals $0$.
::key F T T T
a) False: two paths give two different limits. b), c) True. d) True: $f(h,0)=0$ for every $h$. The function has partial derivatives yet is not continuous.

::sa TH
Let $z=x^3y^2$. Find $z_y$ at the point $(1, 2)$.
::key 4
$z_y=2x^3y$, which at $(1, 2)$ is $4$.

::sa VD
The temperature on a metal plate is $T(x,y)=100-x^2-2y^2$ ($^\circ$C, coordinates in cm). An ant at $(2, 1)$ wants to crawl in the direction that cools it fastest. At what rate does the temperature fall, in $^\circ$C per cm, in that direction (to two decimal places)?
::key 5.66
$\nabla T=(-2x,-4y)=(-4, -4)$ at $(2, 1)$. The fastest cooling direction is $-\nabla T$, with rate $|\nabla T|=4\sqrt2\approx5.66$.
:::
