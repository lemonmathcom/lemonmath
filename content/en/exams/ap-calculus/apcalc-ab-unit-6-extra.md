---
title: AP Calculus AB Unit 6 extra practice: integration and accumulation
description: "More AP Calculus AB Unit 6 practice: 40 multiple-choice and 4 free-response questions that mirror the unit worksheet."
minutes: 140
type: pack
---

Every two multiple-choice questions here follow the type of one question on the [Unit 6 worksheet](lesson:apcalc-ab-unit-6-worksheet). If a type went wrong there, find its pair here and try again. All questions are written by Lemonmath in AP style; they are not real AP questions.

## Part A: no calculator

:::quiz test
::mc TH
$\displaystyle\int \left(6x^2 - \frac{4}{x^3}\right)dx =$
A. $2x^3 - 2x^{-2} + C$
B. $2x^3 + 2x^{-2} + C$
C. $12x + 12x^{-4} + C$
D. $2x^3 + 4x^{-2} + C$
::key B
$\int 6x^2\,dx = 2x^3$ and $\int -4x^{-3}\,dx = \frac{-4x^{-2}}{-2} = 2x^{-2}$. Choice A loses the sign from dividing by $-2$; C differentiates; D forgets to divide by the new exponent.

::mc TH
$\displaystyle\int \left(5x^4 + \frac{2}{\sqrt{x}}\right)dx =$
A. $x^5 + x^{1/2} + C$
B. $20x^3 - x^{-3/2} + C$
C. $x^5 + \frac{4}{3}x^{3/2} + C$
D. $x^5 + 4\sqrt{x} + C$
::key D
$\int 2x^{-1/2}\,dx = \frac{2x^{1/2}}{1/2} = 4\sqrt{x}$. Choice A multiplies by $\frac12$ instead of dividing; B differentiates; C raises the wrong power.

::mc TH
$\displaystyle\int_1^9 \left(\frac{2}{\sqrt{x}} + 1\right)dx =$
A. $16$
B. $21$
C. $8$
D. $-\frac{4}{3}$
::key A
An antiderivative is $4\sqrt{x} + x$, so the value is $(12 + 9) - (4 + 1) = 16$. Choice B forgets the lower limit; C integrates only the first term; D computes $f(9) - f(1)$.

::mc TH
$\displaystyle\int_1^4 \left(x^2 - 2\sqrt{x}\right)dx =$
A. $\frac{32}{3}$
B. $13$
C. $\frac{35}{3}$
D. $\frac{91}{3}$
::key C
An antiderivative is $\frac{x^3}{3} - \frac43x^{3/2}$, so the value is $\left(\frac{64}{3} - \frac{32}{3}\right) - \left(\frac13 - \frac43\right) = \frac{32}{3} + 1 = \frac{35}{3}$. Choice A forgets the lower limit; B computes $f(4) - f(1)$; D has a sign slip on the second term.

::mc TH
A bakery's ovens burn natural gas at a rate of $G(t)$ cubic meters per hour, where $t$ is the number of hours after 5:00 a.m. Which of the following is the best interpretation of $\displaystyle\int_2^6 G(t)\,dt = 18$?
A. From 7:00 a.m. to 11:00 a.m., the ovens burned gas at an average rate of 18 cubic meters per hour.
B. At 11:00 a.m., the ovens had burned a total of 18 cubic meters of gas since 5:00 a.m.
C. The ovens burned a total of 18 cubic meters of gas from 7:00 a.m. to 11:00 a.m.
D. The rate at which the ovens burned gas increased by 18 cubic meters per hour from 7:00 a.m. to 11:00 a.m.
::key C
The integral of a rate over $[2, 6]$ is the amount used from $t = 2$ (7:00 a.m.) to $t = 6$ (11:00 a.m.). The average rate would be $18/4 = 4.5$ cubic meters per hour, and B ignores the lower limit.

::mc TH
The population of a town is $P(t)$ people, where $t$ is measured in years since 2020, and $P$ is differentiable. Which of the following is the best interpretation of $\displaystyle\int_0^5 P'(t)\,dt = 340$?
A. The population of the town increased by 340 people from 2020 to 2025.
B. The population of the town in 2025 was 340 people.
C. From 2020 to 2025, the population grew at an average rate of 340 people per year.
D. The rate of population growth increased by 340 people per year from 2020 to 2025.
::key A
By the Fundamental Theorem of Calculus, $\int_0^5 P'(t)\,dt = P(5) - P(0)$, the net change in population over the 5 years. B confuses the change with the amount; C would be $340/5 = 68$ people per year.

::mc VD
The continuous function $f$ has the values shown in the table.

| $t$ | 0 | 1 | 4 | 6 | 9 |
|---|---|---|---|---|---|
| $f(t)$ | 5 | 2 | 6 | 3 | 7 |

What is the left Riemann sum approximation of $\displaystyle\int_0^9 f(t)\,dt$ using the four subintervals indicated by the table?
A. $47$
B. $39.5$
C. $36$
D. $32$
::key D
Widths are 1, 3, 2, 3. Left sum $= 5(1) + 2(3) + 6(2) + 3(3) = 32$. Choice A is the right sum, B the trapezoidal sum, and C uses equal widths of 2.25.

::mc VD
The continuous function $g$ has the values shown in the table.

| $t$ | 0 | 3 | 4 | 8 | 12 |
|---|---|---|---|---|---|
| $g(t)$ | 6 | 2 | 5 | 1 | 4 |

What is the right Riemann sum approximation of $\displaystyle\int_0^{12} g(t)\,dt$ using the four subintervals indicated by the table?
A. $44$
B. $31$
C. $36$
D. $37.5$
::key B
Widths are 3, 1, 4, 4. Right sum $= 2(3) + 5(1) + 1(4) + 4(4) = 31$. Choice A is the left sum, C uses equal widths of 3, and D is the trapezoidal sum.

::mc VD
Which of the following is equal to $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\left(2+\frac{4k}{n}\right)^3\frac{4}{n}$?
A. $\displaystyle\int_2^6 x^3\,dx$
B. $\displaystyle\int_2^6 4x^3\,dx$
C. $\displaystyle\int_0^1 (2+4x)^3\,dx$
D. $\displaystyle\int_0^4 x^3\,dx$
::key A
$\Delta x = \frac4n$ and $x_k = 2 + \frac{4k}{n}$ run over $[2, 6]$ with $f(x) = x^3$, so the limit is $\int_2^6 x^3\,dx\ (= 320)$. Choice B puts the factor 4 of $\Delta x$ into the integrand; C uses $\Delta x = \frac1n$; D forgets to shift the interval.

::mc VD
Which of the following is equal to $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\sqrt{4+\frac{3k}{n}}\cdot\frac{3}{n}$?
A. $\displaystyle\int_0^3 \sqrt{x}\,dx$
B. $\displaystyle\int_4^7 \sqrt{x}\,dx$
C. $\displaystyle\int_4^7 3\sqrt{x}\,dx$
D. $\displaystyle\int_0^1 \sqrt{4+3x}\,dx$
::key B
$\Delta x = \frac3n$ and $x_k = 4 + \frac{3k}{n}$ run over $[4, 7]$ with $f(x) = \sqrt{x}$. Choice A forgets the shift by 4; C keeps the 3 inside the integrand; D is only one third of the limit.

::mc VD
Let $g(x) = \displaystyle\int_3^{x^3}\sqrt{t+1}\,dt$. What is $g'(2)$?
A. $3$
B. $12\sqrt{3}$
C. $36$
D. $\sqrt{3}$
::key C
$g'(x) = \sqrt{x^3 + 1}\cdot 3x^2$, so $g'(2) = \sqrt{9}\cdot 12 = 36$. Choice A forgets the chain-rule factor $3x^2$; B evaluates the integrand at $t = 2$ instead of $t = 8$.

::mc VD
Let $h(x) = \displaystyle\int_{3x}^{10}\sqrt{t^2+16}\,dt$. What is $h'(1)$?
A. $15$
B. $-5$
C. $-3\sqrt{17}$
D. $-15$
::key D
$h(x) = -\int_{10}^{3x}\sqrt{t^2+16}\,dt$, so $h'(x) = -3\sqrt{9x^2+16}$ and $h'(1) = -3(5) = -15$. Choice A misses the sign from the variable lower limit; B misses the factor 3; C evaluates the integrand at $t = 1$.

::mc TH
The functions $f$ and $g$ are continuous, with $\displaystyle\int_1^7 f(x)\,dx = 10$, $\displaystyle\int_1^4 f(x)\,dx = 3$, and $\displaystyle\int_4^7 g(x)\,dx = -2$. What is $\displaystyle\int_4^7 \big(3f(x) - 2g(x) + 2\big)\,dx$?
A. $49$
B. $27$
C. $25$
D. $31$
::key D
$\int_4^7 f = 10 - 3 = 7$, so the value is $3(7) - 2(-2) + 2(3) = 21 + 4 + 6 = 31$. Choice A adds 3 instead of subtracting it; B integrates the 2 as 2; C drops the constant.

::mc TH
The functions $f$ and $g$ are continuous, with $\displaystyle\int_{-2}^3 f(x)\,dx = 6$, $\displaystyle\int_{-2}^0 f(x)\,dx = 4$, and $\displaystyle\int_0^3 g(x)\,dx = 5$. What is $\displaystyle\int_3^0 \big(f(x) - 2g(x)\big)\,dx$?
A. $-8$
B. $0$
C. $8$
D. $12$
::key C
$\int_0^3 f = 6 - 4 = 2$, so $\int_0^3 (f - 2g) = 2 - 10 = -8$ and reversing the limits gives $8$. Choice A forgets to reverse the limits; B uses $\int_0^3 f = 10$.

::mc TH
$\displaystyle\int x^2\left(x^3 - 1\right)^4 dx =$
A. $\dfrac{(x^3-1)^5}{5} + C$
B. $\dfrac{(x^3-1)^5}{15} + C$
C. $\dfrac{3(x^3-1)^5}{5} + C$
D. $\dfrac{x^3(x^3-1)^5}{15} + C$
::key B
With $u = x^3 - 1$, $du = 3x^2\,dx$: $\frac13\int u^4\,du = \frac{u^5}{15} + C$. Choice A forgets the $\frac13$; C multiplies by 3 instead of dividing.

::mc TH
$\displaystyle\int \frac{\cos x}{(\sin x + 3)^2}\,dx =$
A. $-\dfrac{1}{\sin x + 3} + C$
B. $\dfrac{1}{\sin x + 3} + C$
C. $-\dfrac{1}{3(\sin x + 3)^3} + C$
D. $\ln\left|\sin x + 3\right| + C$
::key A
With $u = \sin x + 3$, $du = \cos x\,dx$: $\int u^{-2}\,du = -u^{-1} + C$. Choice B has a sign slip; D treats the integrand as $\frac{u'}{u}$.

::mc VD
Using the substitution $u = x^3 + 1$, the integral $\displaystyle\int_0^2 x^2\sqrt{x^3+1}\,dx$ is equal to which of the following?
A. $\displaystyle\int_0^2 \frac{1}{3}u^{1/2}\,du$
B. $\displaystyle\int_1^9 \frac{1}{3}u^{1/2}\,du$
C. $\displaystyle\int_1^9 3u^{1/2}\,du$
D. $\displaystyle\int_1^9 u^{1/2}\,du$
::key B
$x^2\,dx = \frac13\,du$, and the limits become $u(0) = 1$, $u(2) = 9$. Choice A keeps the $x$-limits; C multiplies by 3; D forgets the $\frac13$.

::mc VD
Using the substitution $u = \ln x$, the integral $\displaystyle\int_1^{e^2} \frac{(\ln x)^3}{x}\,dx$ is equal to which of the following?
A. $\displaystyle\int_0^2 u^3\,du$
B. $\displaystyle\int_1^{e^2} u^3\,du$
C. $\displaystyle\int_1^2 u^3\,du$
D. $\displaystyle\int_0^2 u^3 e^u\,du$
::key A
$du = \frac1x\,dx$, and the limits become $\ln 1 = 0$ and $\ln e^2 = 2$. Choice B keeps the $x$-limits; C uses $\ln 1 = 1$; D drops the factor $\frac1x$ (that integral equals $\int_1^{e^2}(\ln x)^3\,dx$).

::mc VD
The graph of the continuous function $f$ on $0 \le x \le 7$ consists of line segments joining the points $(0,3)$, $(2,-1)$, $(4,-1)$, $(5,1)$, and $(7,-3)$. Let $g(x) = \displaystyle\int_0^x f(t)\,dt$. What is $g(7)$?
A. $7.5$
B. $0$
C. $2$
D. $-2$
::key D
Signed areas: $[0,2]$: $2$; $[2,4]$: $-2$; $[4,5]$: $0$; $[5,7]$: $-2$. So $g(7) = -2$. Choice A adds all areas as positive; B is $g(5)$; C has the wrong sign.

::mc VD
The graph of the continuous function $f$ on $-2 \le x \le 6$ consists of line segments joining the points $(-2,0)$, $(0,4)$, $(2,0)$, $(3,-2)$, and $(6,-2)$. Let $g(x) = \displaystyle\int_2^x f(t)\,dt$. What is $g(-2)$?
A. $8$
B. $-4$
C. $-8$
D. $0$
::key C
$g(-2) = \int_2^{-2} f(t)\,dt = -\int_{-2}^2 f(t)\,dt = -8$ (triangle with base 4 and height 4). Choice A forgets the reversed limits; B uses only half the triangle.

::mc VD
The graph of the continuous function $f$ on $0 \le x \le 9$ consists of line segments joining the points $(0,1)$, $(2,5)$, $(4,5)$, $(6,-1)$, $(7,-3)$, and $(9,0)$. Let $g(x) = \displaystyle\int_0^x f(t)\,dt$. On which of the following intervals is the graph of $g$ concave up?
A. $\left(0, \frac{17}{3}\right)$ only
B. $(0, 4)$ and $(7, 9)$
C. $(0, 2)$ and $(7, 9)$
D. $(4, 7)$ only
::key C
$g'' = f'$, so $g$ is concave up where $f$ is increasing: on $(0, 2)$ (slope 2) and $(7, 9)$ (slope 1.5). On $(2, 4)$ $f$ is constant, so $g$ is linear there. Choice A is where $g$ is increasing ($f > 0$).

::mc VD
The graph of the continuous function $f$ on $-3 \le x \le 5$ consists of line segments joining the points $(-3,-1)$, $(-1,3)$, $(1,1)$, $(2,1)$, $(4,-3)$, and $(5,0)$. Let $g(x) = \displaystyle\int_{-3}^x f(t)\,dt$. On which of the following intervals is the graph of $g$ concave down?
A. $(-3, -1)$ and $(4, 5)$
B. $(-1, 4)$ only
C. $(-3, -2.5)$ and $(2.5, 5)$
D. $(-1, 1)$ and $(2, 4)$
::key D
$g$ is concave down where $g'' = f' < 0$, that is where $f$ decreases: $(-1, 1)$ and $(2, 4)$. Choice A is where $g$ is concave up; B includes $(1, 2)$, where $f$ is constant; C is where $g$ is decreasing.

::mc VD
$\displaystyle\int \frac{x^2+5}{x-2}\,dx =$
A. $\dfrac{x^2}{2} + 2x + 9\ln|x-2| + C$
B. $\dfrac{x^2}{2} - 2x + 9\ln|x-2| + C$
C. $\dfrac{x^2}{2} + 2x + \ln|x-2| + C$
D. $(x^2+5)\ln|x-2| + C$
::key A
$x^2 + 5 = (x - 2)(x + 2) + 9$, so the integrand is $x + 2 + \frac{9}{x-2}$. Choice B has a sign slip in the quotient; C uses the remainder 1.

::mc VD
$\displaystyle\int \frac{2x^2+x}{x+2}\,dx =$
A. $x^2 + 5x - 10\ln|x+2| + C$
B. $x^2 - 3x + 6\ln|x+2| + C$
C. $x^2 - 3x - 6\ln|x+2| + C$
D. $2x^2 - 3x + 6\ln|x+2| + C$
::key B
$2x^2 + x = (x + 2)(2x - 3) + 6$, so the integrand is $2x - 3 + \frac{6}{x+2}$, with antiderivative $x^2 - 3x + 6\ln|x+2|$. Choice A has a sign slip in the division; D forgets to halve $2x$.

::mc VD
$\displaystyle\int_{1}^{4} \frac{1}{x^2-2x+10}\,dx =$
A. $\dfrac{\pi}{12}$
B. $\dfrac{\pi}{4}$
C. $\arctan 3$
D. $\ln 2$
::key A
$x^2 - 2x + 10 = (x - 1)^2 + 9$, so the antiderivative is $\frac13\arctan\frac{x-1}{3}$ and the value is $\frac13\left(\arctan 1 - \arctan 0\right) = \frac{\pi}{12}$. Choice B forgets the $\frac13$; C treats the denominator as $(x-1)^2 + 1$.

::mc VD
$\displaystyle\int_{-1}^{2} \frac{1}{x^2+2x+4}\,dx =$
A. $\dfrac{\pi}{3}$
B. $\arctan 3$
C. $\dfrac{\pi}{3\sqrt{3}}$
D. $\ln 4$
::key C
$x^2 + 2x + 4 = (x + 1)^2 + 3$, so the antiderivative is $\frac{1}{\sqrt3}\arctan\frac{x+1}{\sqrt3}$; the value is $\frac{1}{\sqrt3}\arctan\sqrt3 = \frac{\pi}{3\sqrt3}$. Choice A forgets the $\frac{1}{\sqrt3}$; B treats the denominator as $(x+1)^2 + 1$.

::mc VD
The function $f$ is continuous, and for some constant $a$, $\displaystyle\int_a^x f(t)\,dt = x^2 + 3x - 10$ for all real numbers $x$. Which of the following could be the value of $a$?
A. $-2$
B. $-5$
C. $10$
D. $5$
::key B
At $x = a$ the integral is 0: $a^2 + 3a - 10 = (a + 5)(a - 2) = 0$, so $a = -5$ or $a = 2$; only $-5$ is listed. Choices A and D come from a sign slip in the factoring.

::mc VD
The function $f$ is continuous, and for some constant $a$, $\displaystyle\int_a^x f(t)\,dt = 2\sin x - 1$ for all real numbers $x$. Which of the following could be the value of $a$?
A. $\dfrac{\pi}{3}$
B. $-\dfrac{\pi}{6}$
C. $\dfrac{\pi}{2}$
D. $\dfrac{\pi}{6}$
::key D
At $x = a$: $2\sin a - 1 = 0$, so $\sin a = \frac12$, and $a = \frac{\pi}{6}$ is listed. Choice A solves $\cos a = \frac12$; B solves $\sin a = -\frac12$.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
Sand is delivered to a pile at a construction site at a rate of $s(t) = 3 + 2\sin\!\left(0.4\,t^{1.5}\right)$ tons per hour, for $0 \le t \le 8$, where $t$ is in hours. At time $t = 0$ the pile contains 15 tons of sand, and no sand is removed. To the nearest thousandth, how many tons of sand are in the pile at time $t = 8$?
A. $27.956$
B. $18.730$
C. $40.009$
D. $42.956$
::key D
Amount $= 15 + \int_0^8 s(t)\,dt = 15 + 27.956 = 42.956$ tons. Choice A leaves out the initial 15; B is $15 + s(8)$; C comes from degree mode.

::mc VD
At time $t = 0$ a water tower holds 500 thousand liters. For $0 \le t \le 5$, where $t$ is in hours, water flows out of the tower at a rate of $L(t) = 40 + 15\cos(0.4t)$ thousand liters per hour, and no water flows in. To the nearest thousandth, how many thousand liters of water are in the tower at time $t = 5$?
A. $734.099$
B. $265.901$
C. $234.099$
D. $466.242$
::key B
Amount $= 500 - \int_0^5 L(t)\,dt = 500 - 234.099 = 265.901$ thousand liters. Choice A adds the outflow; C is the outflow alone; D is $500 - L(5)$.

::mc VDC
Let $g(x) = \displaystyle\int_0^x \left(1.2 - e^{\cos t}\right)dt$ for $0 \le x \le 6$. At what value of $x$ in the open interval $0 < x < 6$ does $g$ have a relative minimum?
A. $4.896$
B. $3.142$
C. $1.387$
D. $0.182$
::key C
$g'(x) = 1.2 - e^{\cos x} = 0$ when $\cos x = \ln 1.2$, at $x \approx 1.387$ and $x \approx 4.896$. $g'$ changes from negative to positive at $x = 1.387$, so $g$ has a relative minimum there; at 4.896, $g'$ changes from positive to negative (relative maximum, choice A).

::mc VDC
Let $g(x) = \displaystyle\int_0^x \left(\sqrt{t}\cos t + 0.5\right)dt$ for $0 \le x \le 6$. At what value of $x$ in the open interval $0 < x < 6$ does $g$ have a relative maximum?
A. $1.938$
B. $4.474$
C. $1.571$
D. $4.712$
::key A
$g'(x) = \sqrt{x}\cos x + 0.5$ has zeros at $x \approx 1.938$ and $x \approx 4.474$ on $(0, 6)$. $g'$ changes from positive to negative at $x = 1.938$, so $g$ has a relative maximum there. Choice B is the relative minimum; C and D are zeros of $\cos x$ only.

::mc VD
The function $G$ is differentiable with $G'(x) = \cos\!\left(x^2\right)$ and $G(1) = 2$. What is $G(3)$?
A. $1.798$
B. $2.202$
C. $-0.202$
D. $1.089$
::key A
$G(3) = G(1) + \int_1^3 \cos(x^2)\,dx = 2 + (-0.202) = 1.798$. Choice B subtracts the integral; C is the integral alone; D is $2 + G'(3)$.

::mc VD
The function $H$ is differentiable with $H'(x) = \ln\!\left(2 + x^2\right)$ and $H(4) = 7$. What is $H(1)$?
A. $13.204$
B. $6.204$
C. $4.110$
D. $0.796$
::key D
$H(1) = H(4) - \int_1^4 \ln(2 + x^2)\,dx = 7 - 6.204 = 0.796$. Choice A adds the integral; B is the integral alone; C is $7 - H'(4)$.

::mc VD
Starting at time $t = 0$, a hose fills an empty trough at a rate of $w(t) = 4 + 3\sin(0.5t)$ liters per minute. At what time $t = T$ does the trough first contain 30 liters of water?
A. $7.500$
B. $4.863$
C. $6.761$
D. $9.182$
::key B
Solve $\int_0^T \big(4 + 3\sin(0.5t)\big)dt = 30$ with the calculator: $T = 4.863$ (the rate is positive, so the amount is increasing and this is the first time). Choice A ignores the sine term; C and D use an antiderivative with the wrong factor or sign.

::mc VD
At time $t = 0$ a tank contains 2 liters of ink. Starting at $t = 0$, ink is pumped into the tank at a rate of $p(t) = 1.5 + e^{-0.3t}$ liters per minute, and no ink leaves. At what time $t = T$ does the tank first contain 10 liters of ink?
A. $4.948$
B. $5.333$
C. $3.818$
D. $5.176$
::key C
Solve $2 + \int_0^T \big(1.5 + e^{-0.3t}\big)dt = 10$: $T = 3.818$. Choice A forgets the initial 2 liters; B ignores the exponential term; D uses an antiderivative with the factor 0.3 instead of $\frac{1}{0.3}$.

::mc VD
What is the value of $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\ln\!\left(1+\left(2+\frac{3k}{n}\right)^2\right)\frac{3}{n}$?
A. $3.406$
B. $22.812$
C. $7.604$
D. $2.535$
::key C
The limit is $\int_2^5 \ln(1 + x^2)\,dx = 7.604$. Choice A uses $[0, 3]$ without shifting; B multiplies by an extra 3; D uses $\Delta x = \frac1n$.

::mc VD
What is the value of $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{1+\left(-1+\frac{4k}{n}\right)^4}\cdot\frac{4}{n}$?
A. $1.106$
B. $1.965$
C. $0.491$
D. $7.862$
::key B
The limit is $\int_{-1}^3 \frac{1}{1 + x^4}\,dx = 1.965$. Choice A uses $[0, 4]$; C uses $\Delta x = \frac1n$; D multiplies by an extra 4.

::mc VD
Let $F(x) = \displaystyle\int_0^x \sqrt{4+t^3}\,dt$. What is the average rate of change of $F$ over the interval $[1, 4]$?
A. $14.086$
B. $2.003$
C. $4.430$
D. $4.695$
::key D
$\frac{F(4) - F(1)}{4 - 1} = \frac13\int_1^4 \sqrt{4 + t^3}\,dt = 4.695$. Choice A forgets to divide by 3; B is the average rate of change of $F'$; C is $F'(2.5)$.

::mc VD
Let $F(x) = \displaystyle\int_2^x \arctan\!\left(t^2\right)dt$. What is the average rate of change of $F$ over the interval $[-1, 2]$?
A. $0.572$
B. $1.716$
C. $0.180$
D. $0.245$
::key A
$\frac{F(2) - F(-1)}{2 - (-1)} = \frac13\int_{-1}^2 \arctan(t^2)\,dt = 0.572$. Choice B forgets to divide by 3; C is the average rate of change of $F'$; D is $F'(0.5)$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
During an 8-hour shift, grain is loaded into a silo and unloaded onto trucks. For $0 \le t \le 8$, where $t$ is measured in hours, grain is loaded into the silo at a rate of $L(t) = 18 + 6\sin(0.4t)$ tons per hour and unloaded from the silo at a rate of $D(t) = 4 + 2.5t$ tons per hour. At time $t = 0$ the silo contains 40 tons of grain.

(a) How many tons of grain are loaded into the silo during the time interval $0 \le t \le 8$? [2 points]

(b) Is the amount of grain in the silo increasing or decreasing at time $t = 5$? Give a reason for your answer. [2 points]

(c) How many tons of grain are in the silo at time $t = 8$? [2 points]

(d) At what time $t$, for $0 \le t \le 8$, is the amount of grain in the silo greatest? Justify your answer. [3 points]

::solution
(a) $\displaystyle\int_0^{8} L(t)\,dt = 173.974$ tons.

(b) $L(5) - D(5) = 23.456 - 16.5 = 6.956 > 0$. Since grain is loaded faster than it is unloaded at $t = 5$, the amount of grain in the silo is increasing at $t = 5$.

(c) Let $S(t)$ be the amount of grain in the silo at time $t$. $S(8) = 40 + \displaystyle\int_0^{8}\big(L(t) - D(t)\big)\,dt = 40 + 61.974 = 101.974$ tons.

(d) $S'(t) = L(t) - D(t)$. On $0 < t < 8$, $S'(t) = 0$ only at $t = 6.683$ (found with the calculator).

| $t$ | $S(t)$ |
|---|---|
| 0 | 40 |
| 6.683 | $40 + \int_0^{6.683}\big(L(t) - D(t)\big)dt = 106.118$ |
| 8 | 101.974 |

By the Candidates Test, the amount of grain in the silo is greatest at $t = 6.683$ hours, when the silo holds about 106.118 tons.
(Equivalent justification: $S'(t) > 0$ on $(0, 6.683)$ and $S'(t) < 0$ on $(6.683, 8)$, so $S$ has its absolute maximum on $[0, 8]$ at $t = 6.683$.)

**Answer:** (a) 173.974 tons; (b) increasing, since $L(5) > D(5)$; (c) 101.974 tons; (d) $t = 6.683$ hours.

**Scoring notes**

- Units are not required in this question.
- Missing $dt$ is fine. An integral with wrong limits in (a) or (c) earns the first point only if the integrand is correct and the limits are then corrected in the work.
- In (d), a Candidates Test that omits $t = 0$ or $t = 8$ does not earn the third point.
- In (b), a value of $S'(5)$ alone with no conclusion earns only the first point.
:::

:::rubric
a | Integral $\int_0^{8} L(t)\,dt$
a | Answer 173.974
b | Considers $L(5)$ and $D(5)$ (or $L(5) - D(5)$)
b | "increasing" with reason $L(5) > D(5)$
c | Integral $\int_0^{8}\big(L(t) - D(t)\big)dt$ (with or without the 40)
c | Answer 101.974
d | Sets $L(t) - D(t) = 0$ (or $S'(t) = 0$)
d | Identifies $t = 6.683$ as the candidate and evaluates $S$ there or argues the sign of $S'$
d | Answer $t = 6.683$ with justification (Candidates Test including both endpoints, or sign change of $S'$ from positive to negative at the only critical point on the interval)
:::

:::exercise (9 points), calculator allowed
The gates of a stadium open at time $t = 0$, and fans enter for the next 60 minutes. The rate at which fans enter the stadium is given by a twice-differentiable function $E$, where $E(t)$ is measured in people per minute and $t$ is measured in minutes. Selected values of $E(t)$ are shown in the table.

| $t$ (minutes) | 0 | 10 | 25 | 35 | 60 |
|---|---|---|---|---|---|
| $E(t)$ (people per minute) | 40 | 95 | 104 | 95 | 67 |

(a) Use a trapezoidal sum with the four subintervals indicated by the table to approximate $\displaystyle\int_0^{60} E(t)\,dt$. Using correct units, explain the meaning of $\displaystyle\int_0^{60} E(t)\,dt$ in the context of the problem. [2 points]

(b) Find the value of $\displaystyle\int_0^{60} E'(t)\,dt$. Using correct units, explain its meaning in the context of the problem. [2 points]

(c) The rate at which fans enter is modeled by $M(t) = 40 + 9t\,e^{-t/20}$ people per minute for $0 \le t \le 60$. Using the model, find the total number of people who enter the stadium during the 60 minutes. [2 points]

(d) Let $A(x) = \displaystyle\int_0^x M(t)\,dt$. Find the value of $x$, for $0 < x < 60$, at which $A(x) = 1200$. Is the graph of $A$ concave up or concave down at this value of $x$? Give a reason for your answer. [3 points]

::solution
(a)
$$\int_0^{60} E(t)\,dt \approx 10\cdot\frac{40+95}{2} + 15\cdot\frac{95+104}{2} + 10\cdot\frac{104+95}{2} + 25\cdot\frac{95+67}{2} = 675 + 1492.5 + 995 + 2025 = 5187.5.$$
$\int_0^{60} E(t)\,dt$ is the total number of people who enter the stadium during the first 60 minutes after the gates open, from $t = 0$ to $t = 60$ minutes.

(b) By the Fundamental Theorem of Calculus, $\displaystyle\int_0^{60} E'(t)\,dt = E(60) - E(0) = 67 - 40 = 27$. The rate at which fans enter the stadium is 27 people per minute greater at $t = 60$ than at $t = 0$.

(c) $\displaystyle\int_0^{60} M(t)\,dt = 5283.066$ people.

(d) Solve $\displaystyle\int_0^x M(t)\,dt = 1200$ with the calculator: $x = 14.768$.
$A''(x) = M'(x)$, and $M'(14.768) = 1.125 > 0$. Because $A'' > 0$ there (equivalently, $A' = M$ is increasing at $x = 14.768$), the graph of $A$ is concave up at $x = 14.768$.

**Answer:** (a) 5187.5 people (total who enter in the first 60 minutes); (b) 27 people per minute increase in the entry rate; (c) 5283.066 people; (d) $x = 14.768$, concave up since $M'(14.768) > 0$.

**Scoring notes**

- Units are required only in the explanations in (a) and (b); a missing unit loses the meaning point in that part.
- In (a), a trapezoidal sum that uses equal widths does not earn the first point; the meaning point is scored separately.
- In (b), the first point requires $E(60) - E(0) = 27$; a meaning that describes a number of people instead of a change in the rate (people per minute) does not earn the second point.
- In (d), the concavity point requires a value of $x$ in $(0, 20)$, where $M' > 0$; a conclusion with no reason earns no point.
:::

:::rubric
a | Trapezoidal sum with the correct uneven widths and answer 5187.5
a | Meaning: total number of people who enter the stadium from $t = 0$ to $t = 60$ minutes (units required)
b | Uses FTC: $E(60) - E(0) = 27$
b | Meaning: change in the entry rate over $0 \le t \le 60$, with units of people per minute (units required)
c | Integral $\int_0^{60} M(t)\,dt$
c | Answer 5283.066
d | Equation $\int_0^x M(t)\,dt = 1200$
d | $x = 14.768$
d | "concave up" with reason $M'(14.768) > 0$ (or $M$ increasing at that $x$)
:::

:::exercise (9 points), no calculator
The continuous function $f$ is defined on the closed interval $-4 \le x \le 6$. Its graph consists of two pieces:
- the lower half of the circle $(x + 2)^2 + y^2 = 4$, for $-4 \le x \le 0$;
- line segments joining the points $(0, 0)$, $(2, 4)$, $(4, 0)$, and $(6, -2)$.

Let $g(x) = \displaystyle\int_0^x f(t)\,dt$.

(a) Find $g(6)$ and $g(-4)$. [2 points]

(b) Find the $x$-coordinate of each point of inflection of the graph of $g$ on the open interval $-4 < x < 6$. Justify your answer. [2 points]

(c) Find the absolute maximum value of $g$ on the closed interval $-4 \le x \le 6$. Justify your answer. [2 points]

(d) Let $p(x) = \displaystyle\int_{-4}^{3x} f(t)\,dt$ for $-\frac43 \le x \le 2$. Write an equation for the line tangent to the graph of $p$ at $x = 1$. [3 points]

::solution
(a) $g(6) = \displaystyle\int_0^4 f + \int_4^6 f = 8 + (-2) = 6$.
(The triangle on $[0,4]$ has base 4 and height 4, area 8, above the axis; the triangle on $[4,6]$ has base 2 and height 2, area 2, below the axis.)
$g(-4) = \displaystyle\int_0^{-4} f(t)\,dt = -\int_{-4}^{0} f(t)\,dt = -(-2\pi) = 2\pi$ (the lower semicircle of radius 2 has area $2\pi$ below the axis).

(b) $g'(x) = f(x)$, so $g''(x) = f'(x)$. The graph of $f$ changes from decreasing to increasing at $x = -2$ (the lowest point of the semicircle) and from increasing to decreasing at $x = 2$, so $g'' = f'$ changes sign at $x = -2$ and $x = 2$. The graph of $g$ has points of inflection at $x = -2$ and $x = 2$. (At $x = 0$, $f$ is increasing on both sides, and at $x = 4$, $f$ is decreasing on both sides, so there is no inflection point there.)

(c) $g'(x) = f(x) = 0$ at $x = 0$ and $x = 4$ in the open interval (and $f(-4) = 0$ at the endpoint). Candidates:

| $x$ | $g(x)$ |
|---|---|
| $-4$ | $2\pi$ |
| $0$ | $0$ |
| $4$ | $8$ |
| $6$ | $6$ |

Since $\pi < 4$, $2\pi < 8$. The absolute maximum value of $g$ on $[-4, 6]$ is $8$, at $x = 4$.

(d) $p(1) = \displaystyle\int_{-4}^{3} f(t)\,dt = -2\pi + \int_0^2 f + \int_2^3 f = -2\pi + 4 + 3 = 7 - 2\pi$ (the trapezoid on $[2,3]$ has parallel sides 4 and 2 and width 1, area 3).
By FTC and the chain rule, $p'(x) = f(3x)\cdot 3$, so $p'(1) = 3f(3) = 3(2) = 6$.
Tangent line: $y = (7 - 2\pi) + 6(x - 1)$.

**Answer:** (a) $g(6) = 6$, $g(-4) = 2\pi$; (b) $x = -2$ and $x = 2$; (c) $8$, at $x = 4$; (d) $y = 7 - 2\pi + 6(x - 1)$.

**Scoring notes**

- Answers need not be simplified: $-2\pi + 4 + 3$ is fine.
- In (b), naming the critical points of $f$ or saying "$f' = 0$" without a sign change does not earn the justification point. An answer that includes $x = 0$ or $x = 4$ does not earn the first point.
- In (c), the answer "$x = 4$" without the value 8 earns only the first point; a Candidates Test that leaves out $x = -4$ does not earn the first point.
- In (d), $p'(1) = f(3) = 2$ (no chain rule) does not earn the second point, but a tangent line consistent with that slope and a correct $p(1)$ earns the third.
:::

:::rubric
a | $g(6) = 6$
a | $g(-4) = 2\pi$
b | $x = -2$ and $x = 2$ only
b | Justification: $g'' = f'$ changes sign (or $g' = f$ changes from decreasing to increasing, or increasing to decreasing) at these values
c | Considers $x = 4$ and both endpoints (a Candidates Test with $x = -4$, $4$, $6$ at minimum; $x = 0$ may be included)
c | Answer $8$ with justification (including the comparison $2\pi < 8$)
d | $p(1) = 7 - 2\pi$
d | $p'(x) = 3f(3x)$ (chain rule)
d | Tangent line equation $y = 7 - 2\pi + 6(x - 1)$
:::

:::exercise (9 points), no calculator
The function $f$ is twice differentiable for all real numbers. Selected values of $f$ and $f'$ are given in the table.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $f(x)$ | 3 | 1 | 0 | 5 | 7 | 4 |
| $f'(x)$ | $-1$ | $-2$ | 1 | 3 | 1 | $-4$ |

(a) Evaluate $\displaystyle\int_2^5 \big(3f'(x) + 2\big)\,dx$. Show the work that leads to your answer. [2 points]

(b) Evaluate $\displaystyle\int_1^3 f'(2x - 1)\,dx$. Show the work that leads to your answer. [2 points]

(c) Use a midpoint Riemann sum with three subintervals of equal length and values from the table to approximate $\displaystyle\int_0^6 f(x)\,dx$. [2 points]

(d) Let $w(x) = \displaystyle\int_2^{x^3} f(t)\,dt$. Find $w''(1)$. Show the work that leads to your answer. [3 points]

::solution
(a) $\displaystyle\int_2^5 \big(3f'(x) + 2\big)dx = 3\big(f(5) - f(2)\big) + 2(5 - 2) = 3(7 - 1) + 6 = 24$.

(b) Let $u = 2x - 1$, so $du = 2\,dx$; when $x = 1$, $u = 1$, and when $x = 3$, $u = 5$.
$$\int_1^3 f'(2x - 1)\,dx = \frac12\int_1^5 f'(u)\,du = \frac12\big(f(5) - f(1)\big) = \frac12(7 - 3) = 2.$$

(c) The subintervals are $[0, 2]$, $[2, 4]$ and $[4, 6]$ with midpoints 1, 3 and 5:
$$\int_0^6 f(x)\,dx \approx 2f(1) + 2f(3) + 2f(5) = 2(3) + 2(0) + 2(7) = 20.$$

(d) By FTC and the chain rule, $w'(x) = f(x^3)\cdot 3x^2$.
By the product and chain rules, $w''(x) = 6x\,f(x^3) + 3x^2\cdot f'(x^3)\cdot 3x^2 = 6x\,f(x^3) + 9x^4 f'(x^3)$.
$w''(1) = 6f(1) + 9f'(1) = 6(3) + 9(-1) = 9$.

**Answer:** (a) $24$; (b) $2$; (c) 20; (d) $w''(1) = 9$.

**Scoring notes**

- In (a), $3\big(f(5) - f(2)\big) + 2$ (treating $\int_2^5 2\,dx$ as 2) earns only the first point; the answer 20 earns no answer point.
- In (b), the answer 4 (missing the $\frac12$) earns no points; $\frac12\big(f(3) - f(1)\big)$ (limits not changed) earns no points.
- In (c), a trapezoidal, left or right sum earns no points.
- In (d), $w'(x) = f(x^3)$ (no chain rule) earns no points in (d). A correct $w'(x)$ with $w''(x) = 3x^2 f'(x^3)\cdot 3x^2$ (product rule missing) earns only the first point.
:::

:::rubric
a | Uses FTC: $\int_2^5 3f'(x)\,dx = 3\big(f(5) - f(2)\big)$
a | Answer $24$ (requires $\int_2^5 2\,dx = 6$)
b | Substitution with $\frac12$ factor and limits 1 to 5 (or antiderivative $\frac12 f(2x - 1)$)
b | Answer $2$
c | Midpoint sum $2f(1) + 2f(3) + 2f(5)$
c | Answer 20
d | $w'(x) = 3x^2 f(x^3)$
d | Product rule and chain rule for $w''(x)$
d | Answer 9
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1, 2 | Antiderivatives of power functions | [Integration techniques](lesson:apcalc-integration-techniques) |
| 3, 4 | Evaluating a definite integral with FTC | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 5, 6 | Meaning of a definite integral of a rate in context | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 7, 8 | Left and right Riemann sums from an uneven table | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 9, 10 | Definite integral as the limit of a Riemann sum | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 11, 12 | FTC part 1 with the chain rule (variable upper or lower limit) | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 13, 14 | Properties of definite integrals (additivity, reversed limits) | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 15, 16 | Indefinite integral by u-substitution | [Integration techniques](lesson:apcalc-integration-techniques) |
| 17, 18 | Definite u-substitution with change of limits | [Integration techniques](lesson:apcalc-integration-techniques) |
| 19, 20 | Accumulation function from a piecewise-linear graph | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 21, 22 | Concavity of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 23, 24 | Long division before integrating | [Integration techniques](lesson:apcalc-integration-techniques) |
| 25, 26 | Completing the square (arctangent form) | [Integration techniques](lesson:apcalc-integration-techniques) |
| 27, 28 | FTC: lower limit from an accumulation identity | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 29, 30 | Amount at time t from initial amount and integral of rate | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 31, 32 | Relative extremum of an accumulation function (calculator) | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 33, 34 | FTC part 2 to find a function value | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 35, 36 | Solving for a time when accumulated amount reaches a target | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 37, 38 | Evaluating a limit of a Riemann sum numerically | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| 39, 40 | Average rate of change of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc) |
| FRQ 1 | Rate in / rate out, amount at time t, Candidates Test | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 2 | Trapezoidal sum (uneven table), meaning of integrals, model integral, concavity of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [AP Calculus free-response types and how to write them](lesson:apcalc-frq-strategies) |
| FRQ 3 | Accumulation function from a graph: values, inflection, absolute maximum, FTC with chain rule | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [Justification lab: how to write reasons that score](lesson:apcalc-justification-lab) |
| FRQ 4 | FTC with a table, u-substitution with limits, midpoint sum, second derivative of an accumulation function | [Riemann sums, accumulation and the fundamental theorem](lesson:apcalc-accumulation-ftc), [Integration techniques](lesson:apcalc-integration-techniques) |
