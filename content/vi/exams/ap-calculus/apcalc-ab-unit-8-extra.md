---
title: AP Calculus AB, Unit 8: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 8, ứng dụng của tích phân: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 8](lesson:apcalc-ab-unit-8-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
What is the average value of $f(x) = 6x^2 - 4x + 1$ on the interval $[1, 3]$?
A. $19$
B. $23$
C. $38$
D. $43$
::key A
$\frac{1}{3 - 1}\int_1^3 (6x^2 - 4x + 1)\,dx = \frac{1}{2}\left[2x^3 - 2x^2 + x\right]_1^3 = \frac{1}{2}(39 - 1) = 19$. Choice C forgets to divide by the interval length $2$; D is $f(3)$; B averages $f(1)$ and $f(3)$.

::mc TH
What is the average value of $g(x) = 12x - 3x^2$ on the interval $[0, 4]$?
A. $8$
B. $12$
C. $16$
D. $32$
::key A
$\frac{1}{4}\int_0^4 (12x - 3x^2)\,dx = \frac{1}{4}\left[6x^2 - x^3\right]_0^4 = \frac{1}{4}(96 - 64) = 8$. Choice D forgets to divide; C divides by $2$ instead of the interval length $4$; B is $g(2)$, the value at the midpoint.

::mc TH
A particle moves along the $x$-axis with velocity $v(t) = 3t^2 - 12$ for $0 \le t \le 3$. At time $t = 0$ the particle is at $x = -2$. What is the position of the particle at time $t = 3$?
A. $-11$
B. $-9$
C. $13$
D. $21$
::key A
$x(3) = -2 + \int_0^3 (3t^2 - 12)\,dt = -2 + (27 - 36) = -11$. Choice B is the displacement alone; D adds the total distance $16 + 7 = 23$ instead of the displacement; C adds $v(3) = 15$.

::mc TH
A cart moves along a straight track with velocity $v(t) = 8 - 2t$ meters per second for $0 \le t \le 6$. At time $t = 0$ the cart is at position $5$ meters. What is the position of the cart at time $t = 6$?
A. $1$
B. $12$
C. $17$
D. $25$
::key C
$x(6) = 5 + \int_0^6 (8 - 2t)\,dt = 5 + (48 - 36) = 17$ meters. Choice B is the displacement alone; D adds the total distance $16 + 4 = 20$; A adds $v(6) = -4$.

::mc VD
What is the area of the region bounded by the graphs of $y = x^2 - 2x$ and $y = x + 4$?
A. $\dfrac{20}{3}$
B. $\dfrac{56}{3}$
C. $\dfrac{125}{6}$
D. $\dfrac{55}{2}$
::key C
$x^2 - 2x = x + 4$ gives $x = -1$ and $x = 4$; the line is on top. Area $= \int_{-1}^{4} (-x^2 + 3x + 4)\,dx = \frac{125}{6}$. Choice B uses $0$ as the lower limit; D forgets to subtract the parabola; A integrates only the parabola.

::mc VD
What is the area of the region bounded by the graphs of $y = 4x - x^2$ and $y = x^2$?
A. $\dfrac{8}{3}$
B. $\dfrac{16}{3}$
C. $8$
D. $\dfrac{32}{3}$
::key A
$4x - x^2 = x^2$ gives $x = 0$ and $x = 2$. Area $= \int_0^2 (4x - 2x^2)\,dx = 8 - \frac{16}{3} = \frac{8}{3}$. Choice B forgets to subtract $x^2$; D uses the $x$-intercepts $0$ and $4$ of the upper curve; C drops both $x^2$ terms.

::mc TH
A parking garage holds 35 cars at 7 a.m. ($t = 0$). For $0 \le t \le 3$ hours, cars enter the garage at a rate of $E(t) = 30 + 12t$ cars per hour, and no cars leave. How many cars are in the garage at $t = 3$?
A. $101$
B. $144$
C. $179$
D. $233$
::key C
$35 + \int_0^3 (30 + 12t)\,dt = 35 + (90 + 54) = 179$ cars. Choice B leaves out the initial 35 cars; D treats the rate as constant at $E(3) = 66$; A is $35 + E(3)$.

::mc TH
At time $t = 0$ there are 18 centimeters of snow on a ski run. For $0 \le t \le 3$ hours, snow machines add snow at a rate of $s(t) = \dfrac{4}{t + 1} + 2$ centimeters per hour, and no snow melts. What is the depth of the snow, in centimeters, at $t = 3$?
A. $6 + 8\ln 2$
B. $18 + 8\ln 2$
C. $24 + 8\ln 2$
D. $27$
::key C
$18 + \int_0^3 \left(\frac{4}{t + 1} + 2\right)dt = 18 + 4\ln 4 + 6 = 24 + 8\ln 2$ cm. Choice A leaves out the initial 18 cm; B forgets to integrate the constant $2$; D treats the rate as constant at $s(3) = 3$.

::mc VD
The region bounded by the graph of $y = x^2 + 1$, the $x$-axis, the $y$-axis, and the line $x = 1$ is revolved about the $x$-axis. What is the volume of the resulting solid?
A. $\dfrac{6\pi}{5}$
B. $\dfrac{4\pi}{3}$
C. $\dfrac{16\pi}{9}$
D. $\dfrac{28\pi}{15}$
::key D
$\pi\int_0^1 (x^2 + 1)^2\,dx = \pi\int_0^1 (x^4 + 2x^2 + 1)\,dx = \pi\left(\frac{1}{5} + \frac{2}{3} + 1\right) = \frac{28\pi}{15}$. Choice A squares term by term and loses the middle term $2x^2$; B forgets to square the radius; C squares the integral $\int_0^1 (x^2 + 1)\,dx = \frac{4}{3}$ instead of the radius.

::mc VD
The region bounded by the graph of $y = e^x$, the $x$-axis, the $y$-axis, and the line $x = 1$ is revolved about the $x$-axis. What is the volume of the resulting solid?
A. $\pi(e - 1)$
B. $\dfrac{\pi(e^2 - 1)}{2}$
C. $\dfrac{\pi e^2}{2}$
D. $\pi(e^2 - 1)$
::key B
$\pi\int_0^1 (e^x)^2\,dx = \pi\left[\frac{e^{2x}}{2}\right]_0^1 = \frac{\pi(e^2 - 1)}{2}$. Choice A forgets to square the radius; D forgets the factor $\frac{1}{2}$; C forgets the value at the lower limit, $e^0 = 1$.

::mc VD
The base of a solid is the region bounded by the graphs of $y = x$ and $y = x^2$. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?
A. $\dfrac{\pi}{240}$
B. $\dfrac{1}{30}$
C. $\dfrac{2}{15}$
D. $\dfrac{1}{6}$
::key B
Side $= x - x^2$ for $0 \le x \le 1$, so $V = \int_0^1 (x - x^2)^2\,dx = \frac{1}{3} - \frac{1}{2} + \frac{1}{5} = \frac{1}{30}$. Choice C uses $x^2 - x^4$ (difference of squares); D forgets to square; A uses semicircles.

::mc VD
The base of a solid is the triangular region bounded by the line $y = 6 - 2x$ and the coordinate axes. Cross sections of the solid perpendicular to the $x$-axis are squares. What is the volume of the solid?
A. $9$
B. $\dfrac{9\pi}{2}$
C. $18$
D. $36$
::key D
Side $= 6 - 2x$ for $0 \le x \le 3$, so $V = \int_0^3 (6 - 2x)^2\,dx = \int_0^3 (36 - 24x + 4x^2)\,dx = 108 - 108 + 36 = 36$. Choice A forgets to square (it is the area of the base); C uses the triangle formula $\frac{1}{2}s^2$; B uses semicircles.

::mc VD
Which of the following gives the area of the region bounded by the curves $x = y^2$ and $x = y + 2$?
A. $\displaystyle\int_{-1}^{2} \left(y + 2 - y^2\right)dy$
B. $\displaystyle\int_{-1}^{2} \left(y^2 - y - 2\right)dy$
C. $\displaystyle\int_{-2}^{1} \left(y + 2 - y^2\right)dy$
D. $\displaystyle\int_{0}^{4} \left(\sqrt{x} - x + 2\right)dx$
::key A
$y^2 = y + 2$ gives $y = -1$ and $y = 2$. The line $x = y + 2$ is to the right (at $y = 0$: $2 > 0$), so the integrand is $(y + 2) - y^2$. Choice B subtracts in the wrong order (negative value); C uses the wrong $y$-limits; D uses $x - 2$ as the lower boundary for all of $0 \le x \le 4$, but for $0 \le x \le 1$ the lower boundary is $y = -\sqrt{x}$.

::mc VD
Which of the following gives the area of the region bounded by the curves $x = 3 - y^2$ and $x = 2y$?
A. $\displaystyle\int_{-3}^{1} \left(y^2 + 2y - 3\right)dy$
B. $\displaystyle\int_{-3}^{1} \left(3 - y^2 - 2y\right)dy$
C. $\displaystyle\int_{-1}^{3} \left(3 - y^2 - 2y\right)dy$
D. $\displaystyle\int_{-3}^{1} \left(3 - y^2\right)dy$
::key B
$3 - y^2 = 2y$ gives $y = -3$ and $y = 1$. The parabola is to the right (at $y = 0$: $3 > 0$), so the integrand is $(3 - y^2) - 2y$; the area is $\frac{32}{3}$. Choice A subtracts in the wrong order; C uses the wrong $y$-limits; D forgets to subtract the line $x = 2y$.

::mc VD
Let $R$ be the region bounded by the graphs of $y = x$ and $y = x^2$. Which of the following gives the volume of the solid generated when $R$ is revolved about the line $y = -2$?
A. $\displaystyle\pi\int_{0}^{1} \left[(x + 2)^2 - (x^2 + 2)^2\right]dx$
B. $\displaystyle\pi\int_{0}^{1} \left[(x - 2)^2 - (x^2 - 2)^2\right]dx$
C. $\displaystyle\pi\int_{0}^{1} \left(x - x^2\right)^2 dx$
D. $\displaystyle\pi\int_{0}^{1} \left(x^2 - x^4\right)dx$
::key A
The axis $y = -2$ is two units below the $x$-axis, so each radius is the curve's height plus $2$: outer radius $x + 2$ (the line is on top for $0 \le x \le 1$), inner radius $x^2 + 2$. Choice B subtracts $2$ instead of adding; D revolves about the $x$-axis; C squares the difference of the radii.

::mc VD
Let $R$ be the region bounded by the graph of $y = x^2$ and the line $y = 4$. Which of the following gives the volume of the solid generated when $R$ is revolved about the line $y = 5$?
A. $\displaystyle\pi\int_{-2}^{2} \left[(5 - x^2)^2 - 1\right]dx$
B. $\displaystyle\pi\int_{-2}^{2} \left(4 - x^2\right)^2 dx$
C. $\displaystyle\pi\int_{0}^{2} \left[(5 - x^2)^2 - 1\right]dx$
D. $\displaystyle\pi\int_{-2}^{2} \left(16 - x^4\right)dx$
::key A
The curves meet at $x = \pm 2$. The axis $y = 5$ is above $R$, so the outer radius is $5 - x^2$ (distance to the parabola) and the inner radius is $5 - 4 = 1$. Choice B squares the difference of the radii; C uses only $0 \le x \le 2$ (half the solid); D revolves about the $x$-axis.

::mc VDC
A particle moves along a line with acceleration $a(t) = 12t^2$. At time $t = 0$ the velocity of the particle is $-4$ and its position is $2$. What is the total distance the particle travels during the time interval $0 \le t \le 2$?
A. $8$
B. $10$
C. $11$
D. $14$
::key D
$v(t) = 4t^3 - 4$, which is $0$ at $t = 1$. Distance $= \left|\int_0^1 (4t^3 - 4)\,dt\right| + \int_1^2 (4t^3 - 4)\,dt = 3 + 11 = 14$. Choice A is the displacement; B is the position at $t = 2$; C counts only the second leg.

::mc VDC
A particle moves along a line with acceleration $a(t) = 4 - 2t$. At time $t = 0$ the velocity of the particle is $-3$ and its position is $6$. What is the total distance the particle travels during the time interval $0 \le t \le 4$?
A. $\dfrac{4}{3}$
B. $4$
C. $\dfrac{14}{3}$
D. $\dfrac{32}{3}$
::key B
$v(t) = -3 + 4t - t^2 = -(t - 1)(t - 3)$, which changes sign at $t = 1$ and $t = 3$. With $F(t) = -3t + 2t^2 - \frac{t^3}{3}$: $\int_0^1 v = -\frac{4}{3}$, $\int_1^3 v = \frac{4}{3}$, $\int_3^4 v = -\frac{4}{3}$, so the distance is $\frac{4}{3} + \frac{4}{3} + \frac{4}{3} = 4$. Choice A is the size of the displacement, $\left|\int_0^4 v(t)\,dt\right|$; C is the position $x(4) = 6 - \frac{4}{3}$; D forgets the initial velocity and integrates $4t - t^2$.

::mc VD
What is the average value of $f(x) = e^{2x}$ on the interval $[0, \ln 3]$?
A. $\dfrac{4}{\ln 3}$
B. $4$
C. $\dfrac{9}{2\ln 3}$
D. $\dfrac{8}{\ln 3}$
::key A
$\frac{1}{\ln 3}\int_0^{\ln 3} e^{2x}\,dx = \frac{1}{\ln 3}\cdot\frac{e^{2\ln 3} - 1}{2} = \frac{1}{\ln 3}\cdot\frac{9 - 1}{2} = \frac{4}{\ln 3}$. Choice B forgets to divide by the interval length; D forgets the factor $\frac{1}{2}$; C forgets the value at the lower limit, $e^0 = 1$.

::mc VD
What is the average value of $f(x) = \dfrac{x}{x^2 + 1}$ on the interval $[0, 2]$?
A. $\dfrac{1}{5}$
B. $\dfrac{\ln 5}{4}$
C. $\dfrac{\arctan 2}{2}$
D. $\dfrac{\ln 5}{2}$
::key B
With $u = x^2 + 1$: $\int_0^2 \frac{x}{x^2 + 1}\,dx = \frac{1}{2}\ln 5$, so the average value is $\frac{1}{2}\cdot\frac{\ln 5}{2} = \frac{\ln 5}{4}$. Choice D forgets to divide by the interval length $2$; C integrates as if the function were $\frac{1}{x^2 + 1}$; A averages $f(0)$ and $f(2)$.

::mc VD
There are 120 visitors in a museum at noon ($t = 0$). For $0 \le t \le 5$ hours, the net rate at which the number of visitors changes, in visitors per hour, is given by a function $R$ whose graph consists of line segments joining the points $(0, 30)$, $(2, 10)$, $(3, 0)$, and $(5, -20)$. How many visitors are in the museum at $t = 5$?
A. $25$
B. $95$
C. $145$
D. $185$
::key C
Net change $= \int_0^5 R(t)\,dt = 40 + 5 - 20 = 25$ (trapezoid, triangle above the axis, triangle below), so $120 + 25 = 145$ visitors. Choice D counts the last triangle as positive; A is only the net change; B subtracts the net change.

::mc VD
A reservoir holds 200 thousand cubic meters of water at time $t = 0$ days. For $0 \le t \le 8$, the net rate at which the amount of water changes, in thousand cubic meters per day, is given by a function $F$ whose graph consists of line segments joining the points $(0, 6)$, $(3, 0)$, $(5, -4)$, and $(8, -4)$. How many thousand cubic meters of water are in the reservoir at $t = 8$?
A. $193$
B. $199$
C. $207$
D. $225$
::key A
Net change $= \int_0^8 F(t)\,dt = 9 - 4 - 12 = -7$, so $200 - 7 = 193$ thousand cubic meters. Choice D counts every region as positive ($200 + 25$); C adds $7$ instead of subtracting; B treats the region on $[5, 8]$ as a triangle (area $6$) instead of a rectangle (area $12$).

::mc VD
The base of a solid is the region bounded by the graph of $y = \sqrt{x}$, the $x$-axis, and the line $x = 4$. Cross sections of the solid perpendicular to the $x$-axis are semicircles whose diameters lie in the base. What is the volume of the solid?
A. $\dfrac{2\pi}{3}$
B. $\pi$
C. $2\pi$
D. $4\pi$
::key B
Diameter $= \sqrt{x}$, so the semicircle area is $\frac{\pi}{8}(\sqrt{x})^2 = \frac{\pi x}{8}$ and $V = \int_0^4 \frac{\pi x}{8}\,dx = \pi$. Choice D uses $\sqrt{x}$ as the radius; C uses a full circle with diameter $\sqrt{x}$; A forgets to square the diameter.

::mc VD
The base of a solid is the region bounded by the graphs of $y = 2x$ and $y = x^2$. Cross sections of the solid perpendicular to the $x$-axis are semicircles whose diameters lie in the base. What is the volume of the solid?
A. $\dfrac{2\pi}{15}$
B. $\dfrac{\pi}{6}$
C. $\dfrac{4\pi}{15}$
D. $\dfrac{8\pi}{15}$
::key A
Diameter $= 2x - x^2$ for $0 \le x \le 2$, so $V = \frac{\pi}{8}\int_0^2 (2x - x^2)^2\,dx = \frac{\pi}{8}\cdot\frac{16}{15} = \frac{2\pi}{15}$. Choice D uses the diameter as the radius; C uses full circles; B forgets to square.

::mc VD
What is the total area of the regions enclosed by the graphs of $y = x^3 - x^2$ and $y = 2x$?
A. $\dfrac{5}{12}$
B. $\dfrac{9}{4}$
C. $\dfrac{8}{3}$
D. $\dfrac{37}{12}$
::key D
$x^3 - x^2 = 2x$ gives $x(x - 2)(x + 1) = 0$, so $x = -1, 0, 2$. On $[-1, 0]$ the cubic is on top and on $[0, 2]$ the line is on top: area $= \int_{-1}^{0} (x^3 - x^2 - 2x)\,dx + \int_0^2 (2x + x^2 - x^3)\,dx = \frac{5}{12} + \frac{8}{3} = \frac{37}{12}$. Choice B is $\left|\int_{-1}^{2} (x^3 - x^2 - 2x)\,dx\right|$ (no split, the regions partly cancel); A and C are single regions.

::mc VD
What is the total area of the regions bounded by the graphs of $y = \sin x$ and $y = \cos x$ and the lines $x = 0$ and $x = \pi$?
A. $\sqrt{2} - 1$
B. $2$
C. $1 + \sqrt{2}$
D. $2\sqrt{2}$
::key D
The curves cross at $x = \frac{\pi}{4}$. Area $= \int_0^{\pi/4} (\cos x - \sin x)\,dx + \int_{\pi/4}^{\pi} (\sin x - \cos x)\,dx = (\sqrt{2} - 1) + (1 + \sqrt{2}) = 2\sqrt{2}$. Choice B is $\left|\int_0^{\pi} (\cos x - \sin x)\,dx\right|$ (no split); A and C are single regions.

::mc VDC
Let $R$ be the region in the first quadrant bounded by the graph of $y = \sqrt{x}$, the line $y = 2$, and the $y$-axis. What is the volume of the solid generated when $R$ is revolved about the line $x = -1$?
A. $\dfrac{16\pi}{15}$
B. $\dfrac{8\pi}{3}$
C. $\dfrac{32\pi}{5}$
D. $\dfrac{176\pi}{15}$
::key D
For $0 \le y \le 2$ the region runs from $x = 0$ to $x = y^2$. Washers about $x = -1$: outer radius $y^2 + 1$, inner radius $1$. $V = \pi\int_0^2 \left[(y^2 + 1)^2 - 1\right]dy = \pi\int_0^2 (y^4 + 2y^2)\,dy = \pi\left(\frac{32}{5} + \frac{16}{3}\right) = \frac{176\pi}{15}$. Choice C revolves about the $y$-axis; B forgets to square the radii; A uses radii measured to $x = 1$ ($y^2 - 1$ and $1$).

::mc VDC
Let $R$ be the region bounded by the line $y = x$, the $x$-axis, and the line $x = 2$. What is the volume of the solid generated when $R$ is revolved about the line $x = 4$?
A. $\dfrac{8\pi}{3}$
B. $\dfrac{16\pi}{3}$
C. $\dfrac{32\pi}{3}$
D. $\dfrac{56\pi}{3}$
::key C
For $0 \le y \le 2$ the region runs from $x = y$ to $x = 2$. Washers about $x = 4$: outer radius $4 - y$, inner radius $4 - 2 = 2$. $V = \pi\int_0^2 \left[(4 - y)^2 - 4\right]dy = \pi\int_0^2 (12 - 8y + y^2)\,dy = \pi\left(24 - 16 + \frac{8}{3}\right) = \frac{32\pi}{3}$. Choice A squares the difference of the radii; B revolves about the $y$-axis; D leaves out the inner radius.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
What is the area of the region bounded by the graphs of $y = 5 - x^2$ and $y = e^{x/2}$?
A. $6.120$
B. $9.443$
C. $10.309$
D. $14.191$
::key C
The curves intersect at $x = a \approx -2.15875$ and $x = b \approx 1.64901$ (store them). $5 - x^2 \ge e^{x/2}$ between them, so area $= \int_a^b \left(5 - x^2 - e^{x/2}\right)dx = 10.309$. Choice D forgets to subtract $e^{x/2}$; B uses the $x$-intercepts $\pm\sqrt{5}$ of the parabola as limits; A uses only $a \le x \le 0$.

::mc VD
What is the area of the region bounded by the graphs of $y = \sqrt{x + 3}$ and $y = x^2 - 2x$?
A. $0.553$
B. $5.323$
C. $6.375$
D. $6.928$
::key D
The curves intersect at $x = a \approx -0.59693$ and $x = b \approx 2.84891$. $\sqrt{x + 3} \ge x^2 - 2x$ between them, so area $= \int_a^b \left(\sqrt{x + 3} - x^2 + 2x\right)dx = 6.928$. Choice B uses the $x$-intercepts $0$ and $2$ of the parabola as limits; C uses only $0 \le x \le b$; A uses only $a \le x \le 0$.

::mc VD
A particle moves along the $x$-axis with velocity $v(t) = 4\sin(0.9t) - \dfrac{t}{3}$ for $0 \le t \le 7$. What is the total distance traveled by the particle over this time interval?
A. $6.629$
B. $7.031$
C. $8.166$
D. $22.228$
::key D
Distance $= \int_0^7 |v(t)|\,dt = 22.228$ (radian mode); $v$ changes sign once, at $t \approx 3.19155$. Choice C is $\left|\int_0^7 v(t)\,dt\right|$, the size of the displacement; B counts only the motion before $t \approx 3.19155$; A comes from degree mode.

::mc VD
A particle moves along the $x$-axis with velocity $v(t) = 5 - te^{0.2t}$ for $0 \le t \le 6$. What is the total distance traveled by the particle over this time interval?
A. $8.259$
B. $11.601$
C. $19.860$
D. $28.119$
::key D
$v(t) = 0$ at $t \approx 2.83572$, and $\int_0^6 |v(t)|\,dt = 28.119$. Choice B is the size of the displacement; A counts only $0 \le t \le 2.83572$; C counts only $2.83572 \le t \le 6$.

::mc VD
An empty storage tank begins filling at time $t = 0$. Water flows in at a rate of $R(t) = 60 + 25\arctan t$ liters per minute, where $t$ is measured in minutes, and no water leaves. At what time $t$ will the tank contain 800 liters of water?
A. $1.092$
B. $8.309$
C. $8.861$
D. $13.333$
::key C
Solve $\int_0^T (60 + 25\arctan t)\,dt = 800$ with the calculator: $T = 8.861$ minutes. Choice B solves $R(T)\cdot T = 800$ (rate times time); D ignores the arctan term ($800/60$); A comes from degree mode.

::mc VD
A tank contains 500 gallons of oil at time $t = 0$. Oil is pumped out of the tank at a rate of $g(t) = \dfrac{35}{1 + 0.2t} + 10$ gallons per minute, where $t$ is measured in minutes, and no oil is added. At what time $t$ will 100 gallons of oil remain in the tank?
A. $2.622$
B. $8.889$
C. $15.396$
D. $25.380$
::key C
400 gallons must be pumped out: solve $\int_0^T g(t)\,dt = 400$, so $T = 15.396$ minutes. Choice A solves $\int_0^T g(t)\,dt = 100$ (confuses the amount left with the amount removed); B treats the rate as constant at $g(0) = 45$; D solves $g(T)\cdot T = 400$.

::mc VD
Let $R$ be the region bounded by the graphs of $y = 3 - x^2$ and $y = \cos x$. What is the volume of the solid generated when $R$ is revolved about the line $y = -2$?
A. $25.389$
B. $47.286$
C. $54.835$
D. $109.670$
::key D
The curves meet at $x = \pm c$ with $c \approx 1.79512$, and $3 - x^2 \ge \cos x$ between them. Both curves stay above $y = -2$, so the radii are the heights plus $2$: $V = \pi\int_{-c}^{c} \left[(3 - x^2 + 2)^2 - (\cos x + 2)^2\right]dx = 109.670$. Choice C uses only $0 \le x \le c$; B revolves about the $x$-axis; A squares the difference of the radii.

::mc VD
Let $R$ be the region bounded by the graphs of $y = 2e^{-x^2}$ and $y = x^2$. What is the volume of the solid generated when $R$ is revolved about the line $y = 3$?
A. $11.517$
B. $13.886$
C. $30.238$
D. $58.009$
::key C
The curves meet at $x = \pm d$ with $d \approx 0.92337$, and $2e^{-x^2} \ge x^2$ between them. The axis $y = 3$ is above $R$, so the outer radius is $3 - x^2$ and the inner radius is $3 - 2e^{-x^2}$: $V = \pi\int_{-d}^{d} \left[(3 - x^2)^2 - (3 - 2e^{-x^2})^2\right]dx = 30.238$. Choice D uses radii $2e^{-x^2} + 3$ and $x^2 + 3$ (axis $y = -3$); B revolves about the $x$-axis; A squares the difference of the radii.

::mc VD
The depth of the water at a harbor entrance, in meters, is modeled by $D(t) = 6 + 2.5\cos\!\left(\dfrac{\pi t}{6.2}\right)$, where $t$ is the number of hours after midnight. What is the average depth of the water from $t = 2$ to $t = 9$?
A. $3.656$
B. $4.705$
C. $6.472$
D. $32.936$
::key B
$\frac{1}{9 - 2}\int_2^9 D(t)\,dt = \frac{32.93605}{7} = 4.705$ meters. Choice D forgets to divide by 7; C averages only $D(2)$ and $D(9)$; A is $D(5.5)$, the depth at the middle time.

::mc VD
The concentration of a medication in a patient's bloodstream, in milligrams per liter, is modeled by $C(t) = 12te^{-0.4t}$, where $t$ is the number of hours after the dose is given. What is the average concentration from $t = 1$ to $t = 6$?
A. $-0.302$
B. $7.288$
C. $7.875$
D. $9.450$
::key D
$\frac{1}{6 - 1}\int_1^6 C(t)\,dt = \frac{47.25053}{5} = 9.450$ mg/L. Choice A is the average rate of change $\frac{C(6) - C(1)}{5}$, not the average value; C divides by $6$ instead of the interval length $5$; B averages only $C(1)$ and $C(6)$.

::mc VDC
The base of a solid is the region bounded by the graphs of $y = 3 - x^2$ and $y = e^x$. Cross sections of the solid perpendicular to the $x$-axis are equilateral triangles. What is the volume of the solid?
A. $2.106$
B. $2.753$
C. $5.506$
D. $6.358$
::key B
The curves meet at $x = a \approx -1.67723$ and $x = b \approx 0.83449$. Side $s = 3 - x^2 - e^x$, so $V = \int_a^b \frac{\sqrt{3}}{4}\left(3 - x^2 - e^x\right)^2 dx = 2.753$. Choice D uses squares; C uses $\frac{\sqrt{3}}{2}s^2$; A uses only $a \le x \le 0$.

::mc VDC
The base of a solid is the region bounded by the graphs of $y = 1 + \sin x$ and $y = x^2$. Cross sections of the solid perpendicular to the $x$-axis are equilateral triangles. What is the volume of the solid?
A. $0.602$
B. $0.711$
C. $1.422$
D. $1.642$
::key B
The curves meet at $x = a \approx -0.63673$ and $x = b \approx 1.40962$. Side $s = 1 + \sin x - x^2$, so $V = \int_a^b \frac{\sqrt{3}}{4}\left(1 + \sin x - x^2\right)^2 dx = 0.711$. Choice D uses squares; C uses $\frac{\sqrt{3}}{2}s^2$; A uses only $0 \le x \le b$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A water park opens at 10 a.m. ($t = 0$) with 400 visitors already inside (season-pass holders). For $0 \le t \le 8$, where $t$ is measured in hours, visitors arrive at a rate modeled by
$$A(t) = 220 + 90\sin(0.5t)$$
visitors per hour, and visitors leave at a rate modeled by
$$L(t) = 20 + 6t^2$$
visitors per hour.

(a) How many visitors arrive at the water park during $0 \le t \le 8$? [2 points]

(b) Is the number of visitors in the park increasing or decreasing at time $t = 7$? Give a reason for your answer. [2 points]

(c) Find the average rate at which visitors arrive over the time interval $2 \le t \le 6$. Indicate units of measure. [2 points]

(d) At what time $t$, for $0 \le t \le 8$, is the number of visitors in the park greatest? Find that number of visitors. Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^8 A(t)\,dt = 2057.656$ visitors.

(b) Let $V(t)$ be the number of visitors in the park at time $t$. Then $V'(t) = A(t) - L(t)$, and $V'(7) = A(7) - L(7) = 188.430 - 314 = -125.570 < 0$. The number of visitors is decreasing at $t = 7$ because the rate at which visitors leave is greater than the rate at which they arrive.

(c) $\displaystyle\frac{1}{6 - 2}\int_2^6 A(t)\,dt = 288.863$ visitors per hour.

(d) $V(t) = 400 + \displaystyle\int_0^t \left(A(x) - L(x)\right)dx$ and $V'(t) = A(t) - L(t)$. On $0 \le t \le 8$, $V'(t) = 0$ only at $t = c = 5.972$ (calculator).

| $t$ | $V(t)$ |
|---|---|
| $0$ | $400$ |
| $5.972$ | $400 + \int_0^{5.972}(A - L)\,dt = 1526.245$ |
| $8$ | $400 + \int_0^{8}(A - L)\,dt = 1273.656$ |

By the Candidates Test, the number of visitors is greatest at $t = 5.972$ hours, when there are about $1526.245$ visitors. (Also: $V' > 0$ on $[0, 5.972)$ and $V' < 0$ on $(5.972, 8]$, so the only interior critical point is the absolute maximum.)

**Answer:** (a) 2057.656 visitors; (b) decreasing, since $A(7) - L(7) = -125.570 < 0$; (c) 288.863 visitors per hour; (d) greatest at $t = 5.972$, about 1526.245 visitors.

**Scoring notes**

- Missing $dt$ is fine. Units are required only in (c); a correct number without units earns the first point of (c) only.
- In (a), an answer of $2457.656$ (adding the initial 400 visitors) does not earn the answer point; the question asks only for the visitors who arrive.
- In (d), an answer with no justification earns at most the first two points. A candidates table that leaves out an endpoint does not earn the justification point.
:::

:::rubric
a | Definite integral $\int_0^8 A(t)\,dt$
a | Answer $2057.656$.
b | Considers $A(7) - L(7)$ (or compares $A(7) = 188.430$ with $L(7) = 314$)
b | "decreasing" with a reason based on that comparison.
c | $\frac{1}{4}\int_2^6 A(t)\,dt$
c | Answer $288.863$ with units visitors per hour.
d | Sets $A(t) - L(t) = 0$ (considers $V'(t) = 0$)
d | Identifies $t = 5.972$ and finds $V(5.972) = 1526.245$
d | Justification (Candidates Test using $V(0) = 400$ and $V(8) = 1273.656$, or a sign analysis of $V'$ on the whole interval).
:::

:::exercise (9 points), calculator allowed
Let $f(x) = 2 + 2\cos x$ and $g(x) = x^2 - 2x$. Let $R$ be the region enclosed by the graphs of $f$ and $g$. The graphs intersect at $x = a$ and $x = b$, where $a < 0 < b$.

(a) Find the area of $R$. [2 points]

(b) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $x$-axis is an isosceles right triangle with one leg in $R$. Find the volume of the solid. [2 points]

(c) Find the volume of the solid generated when $R$ is revolved about the horizontal line $y = 5$. [3 points]

(d) The vertical line $x = k$ divides $R$ into two regions of equal area. Write, but do not solve, an equation involving one or more integrals whose solution gives $k$. [2 points]

::solution
Intersections (calculator): $f(x) = g(x)$ at $a = -1.01413$ and $b = 2.29449$; store them. On $a < x < b$, $f(x) > g(x)$.

(a) Area $= \displaystyle\int_a^b \left(f(x) - g(x)\right)dx = 9.676$.

(b) Each leg has length $f(x) - g(x)$, so each triangle has area $\frac{1}{2}\left(f(x) - g(x)\right)^2$:
$$V = \int_a^b \frac{1}{2}\left(f(x) - g(x)\right)^2 dx = 17.244.$$

(c) On $[a, b]$ both graphs lie below $y = 5$ (the largest value of $f$ is $4$ and the largest value of $g$ on $[a, b]$ is about $3.057$). The graph of $g$ is farther from $y = 5$, so the outer radius is $5 - g(x)$ and the inner radius is $5 - f(x)$:
$$V = \pi\int_a^b \left[\left(5 - g(x)\right)^2 - \left(5 - f(x)\right)^2\right]dx = 213.590.$$

(d) $\displaystyle\int_a^k \left(f(x) - g(x)\right)dx = \frac{1}{2}\int_a^b \left(f(x) - g(x)\right)dx$, with $a = -1.01413$ and $b = 2.29449$. (Equivalent: $\int_a^k (f - g)\,dx = \int_k^b (f - g)\,dx$. Not required: $k = 0.571$.)

**Answer:** (a) 9.676; (b) 17.244; (c) 213.590; (d) $\int_a^k (f - g)\,dx = \frac{1}{2}\int_a^b (f - g)\,dx$.

**Scoring notes**

- The intersection values do not earn a point by themselves, but they must be correct (to 3 decimal places, or stored) for the answer points.
- In (b), using $(f(x) - g(x))^2$ (squares) earns no points.
- In (c), an integrand of the form $\left[(5 - g(x)) - (5 - f(x))\right]^2$ earns only the first point. Radii $f(x) + 5$ and $g(x) + 5$ (distances to $y = -5$) also earn only the first point.
- In (d), the right side may be written as the number $4.838$ (half of the area from (a)); setting the integral equal to the full area $9.676$ earns only the first point.
:::

:::rubric
a | Integral $\int_a^b (f(x) - g(x))\,dx$ with correct limits (the limits may be shown as decimals)
a | Answer $9.676$.
b | Integrand $\frac{1}{2}(f(x) - g(x))^2$
b | Answer $17.244$.
c | Constant $\pi$ and limits $a$ and $b$
c | Integrand $(5 - g(x))^2 - (5 - f(x))^2$
c | Answer $213.590$.
d | One integral with limits $a$ and $k$ (or $k$ and $b$) of $f(x) - g(x)$
d | Correct equation.
:::

:::exercise (9 points), no calculator
A particle moves along the $x$-axis for $0 \le t \le 11$ seconds. Its velocity $v(t)$, in meters per second, is a continuous function whose graph consists of line segments joining the points $(0, 6)$, $(3, 0)$, $(5, -4)$, $(8, -4)$, $(10, 0)$, and $(11, 2)$. At time $t = 0$ the particle is at position $x = 4$.

(a) Find the position of the particle at time $t = 8$. [2 points]

(b) Find the total distance traveled by the particle over the time interval $0 \le t \le 11$. [2 points]

(c) Is the speed of the particle increasing or decreasing at time $t = 4$? Give a reason for your answer. [2 points]

(d) At what time $t$, for $0 \le t \le 11$, is the particle farthest to the left? Find its position at that time. Justify your answer. [3 points]

::solution
Areas between the graph of $v$ and the $t$-axis: $[0, 3]$: $9$; $[3, 5]$: $-4$; $[5, 8]$: $-12$; $[8, 10]$: $-4$; $[10, 11]$: $1$.

(a) $x(8) = 4 + \displaystyle\int_0^8 v(t)\,dt = 4 + (9 - 4 - 12) = -3$.

(b) Total distance $= \displaystyle\int_0^{11} |v(t)|\,dt = 9 + 4 + 12 + 4 + 1 = 30$ meters.

(c) $v(4) = -2 < 0$, and $a(4) = v'(4) = \dfrac{-4 - 0}{5 - 3} = -2 < 0$. Since velocity and acceleration have the same sign at $t = 4$, the speed is increasing.

(d) $x'(t) = v(t)$. In $(0, 11)$, $v$ changes sign only at $t = 3$ (from positive to negative) and at $t = 10$ (from negative to positive). So the particle moves left on $(3, 10)$ and right on $(0, 3)$ and $(10, 11)$; $t = 10$ is the only candidate for the leftmost position besides the endpoints.

Candidates: $x(0) = 4$, $x(10) = 4 + (9 - 4 - 12 - 4) = -7$, $x(11) = -7 + 1 = -6$. (The other critical point, $t = 3$, gives a relative maximum, $x(3) = 13$.) The particle is farthest to the left at $t = 10$, at position $x = -7$.

**Answer:** (a) $x(8) = -3$; (b) 30 meters; (c) increasing, since $v(4) = -2 < 0$ and $a(4) = -2 < 0$; (d) $t = 10$, at $x = -7$.

**Scoring notes**

- In (a), an answer of $-7$ (no initial position) earns 1 point.
- In (b), the displacement $-10$ (or $10$) earns no points.
- In (c), stating only "$a(4) < 0$, so speed decreases" earns no points; the sign of $v(4)$ is needed.
- In (d), "$t = 10$ because $v(10) = 0$" alone does not earn the justification point. A sign analysis that ignores the left endpoint $t = 0$ does not earn the justification point, because the particle also moves right on $(0, 3)$.
:::

:::rubric
a | Uses $x(0) + \int_0^8 v(t)\,dt$ (initial position and an integral or area sum)
a | Answer $-3$.
b | $\int_0^{11} |v(t)|\,dt$ or a sum of absolute areas
b | Answer $30$.
c | $v(4) < 0$ and $a(4) < 0$ (values or signs)
c | "increasing" with the reason that $v$ and $a$ have the same sign.
d | Considers where $v(t) = 0$ / changes sign ($t = 10$)
d | Answer $t = 10$, $x = -7$
d | Justification (Candidates Test with $x(0) = 4$, $x(10) = -7$, $x(11) = -6$, or the sign of $v$: negative on $(3, 10)$, positive on $(10, 11)$, together with $x(0) = 4 > -7$).
:::

:::exercise (9 points), no calculator
Let $R$ be the region in the first quadrant enclosed by the graphs of $y = 2\sqrt{x}$ and $y = \dfrac{x^2}{4}$.

(a) Find the area of $R$. [2 points]

(b) For $0 \le x \le 4$, let $h(x) = 2\sqrt{x} - \dfrac{x^2}{4}$ be the vertical distance between the two graphs. Find the average value of $h$ on the interval $[0, 4]$. [2 points]

(c) Region $R$ is the base of a solid. For this solid, each cross section perpendicular to the $y$-axis is a square. Find the volume of the solid. [2 points]

(d) Find the volume of the solid generated when $R$ is revolved about the vertical line $x = 6$. [3 points]

::solution
The graphs meet where $2\sqrt{x} = \frac{x^2}{4}$, that is $x^{3/2} = 8$, so $x = 0$ and $x = 4$ (points $(0, 0)$ and $(4, 4)$). For $0 < x < 4$, $2\sqrt{x} > \frac{x^2}{4}$.

(a) Area $= \displaystyle\int_0^4 \left(2\sqrt{x} - \frac{x^2}{4}\right)dx = \left[\frac{4}{3}x^{3/2} - \frac{x^3}{12}\right]_0^4 = \frac{32}{3} - \frac{16}{3} = \frac{16}{3}$.

(b) Average value $= \dfrac{1}{4 - 0}\displaystyle\int_0^4 h(x)\,dx = \frac{1}{4}\cdot\frac{16}{3} = \frac{4}{3}$.

(c) In terms of $y$: $y = 2\sqrt{x}$ gives $x = \dfrac{y^2}{4}$ (left boundary) and $y = \dfrac{x^2}{4}$ gives $x = 2\sqrt{y}$ (right boundary), for $0 \le y \le 4$. The side of the square at height $y$ is $2\sqrt{y} - \dfrac{y^2}{4}$:
$$V = \int_0^4 \left(2\sqrt{y} - \frac{y^2}{4}\right)^2 dy = \int_0^4 \left(4y - y^{5/2} + \frac{y^4}{16}\right)dy = 32 - \frac{256}{7} + \frac{64}{5} = \frac{288}{35}.$$

(d) Washers perpendicular to the $y$-axis. The left boundary $x = \frac{y^2}{4}$ is farther from $x = 6$, so the outer radius is $6 - \frac{y^2}{4}$ and the inner radius is $6 - 2\sqrt{y}$:
$$V = \pi\int_0^4 \left[\left(6 - \frac{y^2}{4}\right)^2 - \left(6 - 2\sqrt{y}\right)^2\right]dy = \pi\int_0^4 \left(24\sqrt{y} - 4y - 3y^2 + \frac{y^4}{16}\right)dy$$
$$= \pi\left[16y^{3/2} - 2y^2 - y^3 + \frac{y^5}{80}\right]_0^4 = \pi\left(128 - 32 - 64 + \frac{64}{5}\right) = \frac{224\pi}{5}.$$

**Answer:** (a) $\frac{16}{3}$; (b) $\frac{4}{3}$; (c) $\frac{288}{35}$; (d) $\frac{224\pi}{5}$.

**Scoring notes**

- Answers need not be simplified; for example, $\pi\left(128 - 32 - 64 + \frac{64}{5}\right)$ earns the answer point in (d).
- In (b), an answer of $\frac{16}{3}$ (no division by the interval length) earns only the first point if the $\frac{1}{4}$ factor is shown, and no points otherwise.
- In (c) and (d), an integral in $x$ with the $y$-limits $0$ to $4$ for the wrong variable earns no points. In (d), radii written in terms of $x$ earn no points.
- In (d), an integrand $\left[\left(6 - \frac{y^2}{4}\right) - \left(6 - 2\sqrt{y}\right)\right]^2$ earns only the first point.
:::

:::rubric
a | Integral $\int_0^4 \left(2\sqrt{x} - \frac{x^2}{4}\right)dx$
a | Answer $\frac{16}{3}$.
b | $\frac{1}{4}\int_0^4 h(x)\,dx$
b | Answer $\frac{4}{3}$ (consistent with the area found in (a)).
c | Integral $\int_0^4 \left(2\sqrt{y} - \frac{y^2}{4}\right)^2 dy$
c | Answer $\frac{288}{35}$.
d | Constant $\pi$ and limits $0$ and $4$ in $y$
d | Integrand $\left(6 - \frac{y^2}{4}\right)^2 - \left(6 - 2\sqrt{y}\right)^2$
d | Answer $\frac{224\pi}{5}$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Average value of a polynomial | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 2 | Average value of a polynomial | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 3 | Position from velocity and initial position | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 4 | Position from velocity and initial position | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 5 | Area between two curves (in $x$) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 6 | Area between two curves (in $x$) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 7 | Amount at time $t$ = initial amount + accumulated rate | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 8 | Amount at time $t$ = initial amount + accumulated rate | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 9 | Disc method about the $x$-axis | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 10 | Disc method about the $x$-axis | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 11 | Volume with square cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 12 | Volume with square cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 13 | Area with respect to $y$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 14 | Area with respect to $y$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 15 | Washer method about $y = -2$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 16 | Washer method about $y = 5$ (setup) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 17 | Total distance from acceleration | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 18 | Total distance from acceleration (two direction changes) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 19 | Average value of an exponential | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 20 | Average value with $\ln$ ($u$-substitution) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume), [Kĩ thuật tính tích phân](lesson:apcalc-integration-techniques) |
| 21 | Net change from a piecewise-linear rate graph | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 22 | Net change from a piecewise-linear rate graph | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 23 | Volume with semicircle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 24 | Volume with semicircle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 25 | Area of regions with more than one intersection | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 26 | Area of regions with more than one intersection | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 27 | Washer method about a vertical line $x = -1$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 28 | Washer method about a vertical line $x = 4$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 29 | Area between curves with calculator intersections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 30 | Area between curves with calculator intersections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 31 | Total distance vs displacement (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 32 | Total distance vs displacement (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 33 | Solving an accumulation equation for time | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 34 | Solving an accumulation equation for time | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc) |
| 35 | Washer method about $y = -2$ (calculator) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 36 | Washer method about $y = 3$ (calculator) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 37 | Average value in context | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 38 | Average value in context (vs average rate of change) | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 39 | Volume with equilateral-triangle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| 40 | Volume with equilateral-triangle cross sections | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume) |
| FRQ 1 | Rate in / rate out, average rate, absolute maximum by Candidates Test | [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2 | Area, triangle cross sections, washer about $y = 5$, equal-area line | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 3 | Particle motion from a velocity graph: position, distance, speed, farthest left | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Tích phân, tổng Riemann và định lí cơ bản](lesson:apcalc-accumulation-ftc), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Area, average value, square cross sections in $y$, washer about $x = 6$ | [Diện tích, thể tích và giá trị trung bình](lesson:apcalc-area-volume), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
