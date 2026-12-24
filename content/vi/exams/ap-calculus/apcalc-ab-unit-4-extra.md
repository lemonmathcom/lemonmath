---
title: AP Calculus AB, Unit 4: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 4, ứng dụng đạo hàm trong thực tế: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 4](lesson:apcalc-ab-unit-4-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
The amount of fuel in the tank of a portable generator is modeled by $F(t)$, measured in liters, where $t$ is the number of hours after noon. Which of the following is the best interpretation of the statement $F'(3) = -2.4$?
A. At 3 p.m., the tank holds 2.4 liters less fuel than it did at noon.
B. At 3 p.m., the amount of fuel in the tank is decreasing at a rate of 2.4 liters per hour.
C. From noon to 3 p.m., the amount of fuel decreased at an average rate of 2.4 liters per hour.
D. At 3 p.m., the tank holds 2.4 liters of fuel.
::key B
$F'(3)$ is the instantaneous rate of change at $t = 3$ (3 p.m.) in liters per hour; the negative sign means the fuel is decreasing. A is a net change, C an average rate, D a value of $F$.

::mc TH
The depth of the snow at a mountain weather station is modeled by $S(d)$, measured in centimeters, where $d$ is the number of days after March 1. Which of the following is the best interpretation of the statement $S'(15) = -0.8$?
A. Fifteen days after March 1, the snow is 0.8 centimeter deep.
B. During the first 15 days after March 1, the snow depth decreased by a total of 0.8 centimeter.
C. Fifteen days after March 1, the rate at which the snow depth is decreasing is itself decreasing by 0.8 centimeter per day per day.
D. Fifteen days after March 1, the snow depth is decreasing at a rate of 0.8 centimeter per day.
::key D
$S'(15)$ is an instantaneous rate at $d = 15$ in centimeters per day, and it is negative, so the depth is decreasing. A is a value of $S$, B a net change, C describes $S''$.

::mc TH
The amount of water in a swimming pool, in liters, is given by $Q(t)$, where $t$ is the number of hours after a hose is turned on. In what units is $Q''(t)$ measured?
A. liters per hour per hour
B. liters per hour
C. hours per liter
D. square liters per hour
::key A
$Q'$ is in liters per hour, so $Q'' = \frac{d}{dt}Q'$ is in liters per hour per hour.

::mc TH
The air pressure at an altitude of $a$ meters above sea level is $p(a)$ kilopascals. In what units is $p''(a)$ measured?
A. kilopascals per meter
B. meters per kilopascal per kilopascal
C. kilopascals per meter per meter
D. square kilopascals per meter
::key C
$p'$ is in kilopascals per meter, and differentiating again with respect to $a$ (meters) gives kilopascals per meter per meter. A is the unit of $p'$.

::mc VD
A particle moves along the $x$-axis. Its velocity $v(t)$, for $0 \le t \le 8$, is given by a graph that consists of line segments joining the points $(0,3)$, $(2,1)$, $(4,-3)$, $(6,-3)$ and $(8,1)$. On which of the following intervals is the speed of the particle decreasing for the entire interval?
A. $2 < t < 4$
B. $4 < t < 6$
C. $0 < t < 2$
D. $6 < t < 8$
::key C
Speed is $|v|$. On $0 < t < 2$, $v$ falls from $3$ to $1$ and stays positive, so the speed falls the whole time. On $(2,4)$ and $(6,8)$, $v$ crosses $0$ (at $t = 2.5$ and $t = 7$), so the speed falls and then rises; on $(4,6)$ the speed is constant.

::mc VD
A particle moves along the $x$-axis. Its velocity $v(t)$, for $0 \le t \le 9$, is given by a graph that consists of line segments joining the points $(0,0)$, $(3,-3)$, $(5,1)$, $(7,1)$ and $(9,-1)$. On which of the following intervals is the speed of the particle increasing for the entire interval?
A. $0 < t < 3$
B. $3 < t < 5$
C. $5 < t < 7$
D. $7 < t < 9$
::key A
On $0 < t < 3$, $v$ goes from $0$ down to $-3$, so $|v|$ rises from $0$ to $3$ the whole time. On $(3,5)$ and $(7,9)$, $v$ crosses $0$ (at $t = 4.5$ and $t = 8$); on $(5,7)$ the speed is constant.

::mc VD
A particle moves along a line with velocity $v(t) = t^2 - 6t + 8$ for $t \ge 0$. For which values of $t$ is the particle speeding up?
A. $2 < t < 4$ only
B. $0 < t < 2$ and $3 < t < 4$
C. $t > 3$ only
D. $2 < t < 3$ and $t > 4$
::key D
$v = (t-2)(t-4)$ and $a = 2t - 6$. Same signs: $2 < t < 3$ ($v < 0$, $a < 0$) and $t > 4$ ($v > 0$, $a > 0$). B lists where the particle slows down; A is where $v < 0$.

::mc VD
A particle moves along a line with velocity $v(t) = -t^2 + 5t - 4$ for $t \ge 0$. For which values of $t$ is the particle speeding up?
A. $1 < t < 4$ only
B. $1 < t < \frac52$ and $t > 4$
C. $0 < t < 1$ and $\frac52 < t < 4$
D. $t > \frac52$ only
::key B
$v = -(t-1)(t-4)$ and $a = -2t + 5$. Same signs: $1 < t < \frac52$ ($v > 0$, $a > 0$) and $t > 4$ ($v < 0$, $a < 0$). C lists where it slows down; A is where $v > 0$.

::mc VD
A spherical snowball melts so that its volume decreases at a constant rate of $12$ cubic centimeters per minute. The snowball keeps its spherical shape. At the instant its radius is $3$ centimeters, at what rate is the radius changing, in centimeters per minute? (The volume of a sphere is $V = \frac{4}{3}\pi r^3$.)
A. $-\dfrac{1}{3\pi}$
B. $-\dfrac{4}{3\pi}$
C. $-\dfrac{1}{\pi}$
D. $-\dfrac{1}{9\pi}$
::key A
$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$, so $-12 = 4\pi(9)\frac{dr}{dt}$ and $\frac{dr}{dt} = -\frac{1}{3\pi}$. B drops the 4; C forgets the 3 from the power rule; D uses $r^3$ in place of $r^2$.

::mc VD
The radius of a spherical balloon increases at a constant rate of $0.5$ centimeter per second as it is filled with helium. At the instant the radius is $6$ centimeters, at what rate is the volume of the balloon increasing, in cubic centimeters per second? (The volume of a sphere is $V = \frac{4}{3}\pi r^3$.)
A. $24\pi$
B. $18\pi$
C. $72\pi$
D. $144\pi$
::key C
$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt} = 4\pi(36)(0.5) = 72\pi$. A forgets the 3 from the power rule; B drops the 4; D forgets to multiply by $\frac{dr}{dt}$.

::mc VD
Two cyclists leave a crossroads on perpendicular roads. At a certain instant, cyclist P is 9 kilometers west of the crossroads and riding west at 16 kilometers per hour, and cyclist Q is 12 kilometers south of the crossroads and riding south at 12 kilometers per hour. At that instant, at what rate is the distance between the cyclists changing, in kilometers per hour?
A. $28$
B. $20$
C. $4$
D. $19.2$
::key D
$D^2 = x^2 + y^2$ with $x = 9$, $y = 12$, $D = 15$, so $15\frac{dD}{dt} = 9(16) + 12(12) = 288$ and $\frac{dD}{dt} = 19.2$. A adds the speeds; B is the relative speed $\sqrt{16^2 + 12^2}$; C subtracts the speeds.

::mc VD
Two roads cross at right angles. At a certain instant, a bus is 6 kilometers east of the intersection and driving west, toward the intersection, at 30 kilometers per hour, and a van is 8 kilometers north of the intersection and driving north, away from it, at 45 kilometers per hour. At that instant, at what rate is the distance between the bus and the van changing, in kilometers per hour?
A. $54$
B. $18$
C. $75$
D. $15$
::key B
$x = 6$ with $\frac{dx}{dt} = -30$ (moving toward the intersection), $y = 8$ with $\frac{dy}{dt} = 45$, $D = 10$. Then $10\frac{dD}{dt} = 6(-30) + 8(45) = 180$, so $\frac{dD}{dt} = 18$. A uses $+30$ for the bus; C adds speeds; D subtracts speeds.

::mc VD
A function $g$ satisfies $g(1) = -2$ and $g'(1) = 4$, and $g''(x) < 0$ for all $x$. The line tangent to the graph of $g$ at $x = 1$ is used to approximate $g(0.8)$. Which of the following gives the approximation and describes it correctly?
A. $-2.8$, an underestimate
B. $-2.8$, an overestimate
C. $-1.2$, an underestimate
D. $-1.2$, an overestimate
::key B
$L(0.8) = -2 + 4(-0.2) = -2.8$. Since $g'' < 0$, the graph is concave down and lies below its tangent line, so the tangent-line value is an overestimate. C and D use $+0.2$ for the step.

::mc VD
A function $h$ satisfies $h(3) = 1$ and $h'(3) = 2$, and $h''(x) > 0$ for all $x$. The line tangent to the graph of $h$ at $x = 3$ is used to approximate $h(2.9)$. Which of the following gives the approximation and describes it correctly?
A. $1.2$, an overestimate
B. $1.2$, an underestimate
C. $0.8$, an overestimate
D. $0.8$, an underestimate
::key D
$L(2.9) = 1 + 2(-0.1) = 0.8$. Since $h'' > 0$, the graph is concave up and lies above its tangent line (on both sides of $x = 3$), so $0.8$ is an underestimate.

::mc TH
The line tangent to the graph of $y = \sqrt[3]{x}$ at $x = 27$ is used to approximate $\sqrt[3]{28.35}$. What is the approximation?
A. $3.05$
B. $3.45$
C. $3.15$
D. $4.35$
::key A
$\frac{d}{dx}x^{1/3} = \frac{1}{3}x^{-2/3} = \frac{1}{27}$ at $x = 27$, so $\sqrt[3]{28.35} \approx 3 + \frac{1.35}{27} = 3.05$. B uses slope $\frac13$; C forgets the factor $\frac13$ (slope $\frac19$); D uses slope 1.

::mc TH
The line tangent to the graph of $y = \sqrt{x}$ at $x = 25$ is used to approximate $\sqrt{24.6}$. What is the approximation?
A. $4.92$
B. $5.04$
C. $4.96$
D. $4.6$
::key C
The slope at $x = 25$ is $\frac{1}{2\sqrt{25}} = \frac{1}{10}$, so $\sqrt{24.6} \approx 5 + \frac{1}{10}(-0.4) = 4.96$. A uses slope $\frac15$; B moves in the wrong direction.

::mc VD
$$\lim_{x \to 0} \frac{1 - \cos(4x)}{x^2} =$$
A. $0$
B. $2$
C. $8$
D. $16$
::key C
Form $\frac00$. L'Hôpital: $\frac{4\sin(4x)}{2x}$ (still $\frac00$), then $\frac{16\cos(4x)}{2} \to 8$. B forgets the chain-rule factor 4 in the second step; D forgets the 2 from differentiating $x^2$.

::mc VD
$$\lim_{x \to 0} \frac{\ln(1 + 2x) - 2x}{x^2} =$$
A. $-2$
B. $-1$
C. $0$
D. $2$
::key A
Form $\frac00$. L'Hôpital: $\frac{\frac{2}{1+2x} - 2}{2x}$ (still $\frac00$), then $\frac{-\frac{4}{(1+2x)^2}}{2} \to -2$. B forgets the chain-rule factor 2 in the second step; D is a sign slip.

::mc VD
$$\lim_{x \to \infty} \frac{\ln(x^2 + 4)}{\ln(3x)} =$$
A. $\dfrac{2}{3}$
B. $1$
C. $2$
D. The limit does not exist (it is $\infty$).
::key C
Form $\frac{\infty}{\infty}$. L'Hôpital: $\frac{2x/(x^2+4)}{1/x} = \frac{2x^2}{x^2+4} \to 2$. A divides the coefficients 2 and 3; B treats every ratio of logarithms as 1.

::mc VD
$$\lim_{x \to \infty} \frac{x^2}{e^{0.5x}} =$$
A. $0$
B. $4$
C. $8$
D. The limit does not exist (it is $\infty$).
::key A
Form $\frac{\infty}{\infty}$ twice: $\frac{2x}{0.5e^{0.5x}}$, then $\frac{2}{0.25e^{0.5x}} \to 0$. C keeps only the constants $\frac{2}{0.25}$ and forgets that $e^{0.5x} \to \infty$.

::mc VD
Let $g$ be a differentiable function with $g(3) = 4$ and $g'(3) = -5$. What is $\displaystyle\lim_{x \to 3} \frac{g(x) - 4}{x^2 - 9}$?
A. $0$
B. $-5$
C. $\dfrac{5}{6}$
D. $-\dfrac{5}{6}$
::key D
Both $g(x) - 4 \to 0$ (since $g$ is continuous) and $x^2 - 9 \to 0$. L'Hôpital: $\frac{g'(3)}{2(3)} = -\frac56$. B forgets to differentiate the denominator; C is a sign slip.

::mc VD
Let $h$ be a differentiable function with $h(0) = 5$ and $h'(0) = 3$. What is $\displaystyle\lim_{x \to 0} \frac{h(x) - 5}{\sin(2x)}$?
A. $3$
B. $\dfrac{3}{2}$
C. $6$
D. $0$
::key B
Form $\frac00$ because $h$ is continuous and $\sin 0 = 0$. L'Hôpital: $\frac{h'(0)}{2\cos 0} = \frac32$. A forgets the chain-rule factor 2; C multiplies by 2 instead of dividing.

::mc VD
A baker rolls a rectangular sheet of dough so that its area stays $600$ square centimeters. Its length $L$ and width $W$, in centimeters, satisfy $LW = 600$. At the instant when $L = 30$ centimeters, the length is increasing at a rate of $1.5$ centimeters per second. At that instant, what is the rate of change of the width, in centimeters per second?
A. $-1$
B. $1$
C. $-\dfrac{2}{3}$
D. $-\dfrac{9}{4}$
::key A
When $L = 30$, $W = 20$. Differentiate $LW = 600$: $L'W + LW' = 0$, so $W' = -\frac{20(1.5)}{30} = -1$. C uses $-\frac{600}{L^2}$ without multiplying by $\frac{dL}{dt}$; D computes $-\frac{L\,L'}{W}$.

::mc VD
In a circuit with a constant voltage of 12 volts, the current $I$, in amperes, and the resistance $R$, in ohms, satisfy $IR = 12$. At the instant when $R = 4$ ohms, the resistance is increasing at a rate of $0.5$ ohm per second. At that instant, what is the rate of change of the current, in amperes per second?
A. $\dfrac{3}{8}$
B. $-\dfrac{3}{4}$
C. $-\dfrac{3}{8}$
D. $-\dfrac{3}{2}$
::key C
When $R = 4$, $I = 3$. Differentiate: $I'R + IR' = 0$, so $I' = -\frac{3(0.5)}{4} = -\frac38$. B uses $-\frac{12}{R^2}$ alone; D divides by $\frac{dR}{dt}$ instead of multiplying.

::mc TH
A bakery's daily profit, in dollars, from selling $n$ loaves of bread in a day is $P(n) = -0.01n^2 + 4n - 50$. Then $P'(150) = 1$. Which of the following is the best interpretation of this value?
A. When 150 loaves are sold, the average profit per loaf is 1 dollar.
B. Selling 150 loaves gives a profit exactly 1 dollar greater than selling 149 loaves.
C. When 150 loaves are sold, the total daily profit is 1 dollar.
D. When 150 loaves are sold, the profit increases by approximately 1 dollar for each additional loaf sold.
::key D
$P'(150) = -0.02(150) + 4 = 1$ dollar per loaf, the approximate extra profit from one more loaf at a level of 150 loaves. A: the average profit is $\frac{P(150)}{150} = \frac{325}{150} \approx 2.17$. B: the exact difference is $P(150) - P(149) = 1.01$. C: $P(150) = 325$.

::mc TH
The fuel consumption of a car traveling at a constant speed of $v$ kilometers per hour is $F(v)$ liters per 100 kilometers. It is known that $F'(80) = 0.12$. Which of the following is the best interpretation of this value?
A. At 80 kilometers per hour, the car uses 0.12 liter of fuel per 100 kilometers.
B. At a speed of 80 kilometers per hour, each additional 1 kilometer per hour of speed increases the fuel consumption by approximately 0.12 liter per 100 kilometers.
C. Increasing the speed from 80 to 81 kilometers per hour increases the fuel consumption by exactly 0.12 liter per 100 kilometers.
D. While the car travels at 80 kilometers per hour, its fuel consumption is increasing at 0.12 liter per 100 kilometers per hour of driving time.
::key B
$F'(80)$ has units liters per 100 kilometers per (kilometer per hour), so it describes the approximate change in consumption for one more km/h of speed at 80 km/h. A is a value of $F$; C claims an exact change; D treats the input as time.

::mc VD
A particle moves along the $x$-axis with position $x(t) = t^3 - 6t^2 + 9t$ for $0 \le t \le 4$. What is the total distance the particle travels from $t = 0$ to $t = 4$?
A. $4$
B. $8$
C. $12$
D. $16$
::key C
$v = 3(t-1)(t-3)$, so the particle turns at $t = 1$ and $t = 3$. $x(0) = 0$, $x(1) = 4$, $x(3) = 0$, $x(4) = 4$. Distance $= 4 + 4 + 4 = 12$. A is the displacement; B misses the last leg.

::mc VD
A particle moves along the $x$-axis with position $x(t) = 2t^3 - 15t^2 + 36t$ for $0 \le t \le 5$. What is the total distance the particle travels from $t = 0$ to $t = 5$?
A. $55$
B. $57$
C. $56$
D. $29$
::key B
$v = 6(t-2)(t-3)$, so the particle turns at $t = 2$ and $t = 3$. $x(0) = 0$, $x(2) = 28$, $x(3) = 27$, $x(5) = 55$. Distance $= 28 + 1 + 28 = 57$. A is the displacement; C misses the short middle leg.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
A particle moves along a line with velocity $v(t) = 2\cos(0.4t^2) - 0.5t$ for $0 \le t \le 3$. What is the acceleration of the particle at the first time $t > 0$ when the particle is at rest?
A. $-2.945$
B. $-2.314$
C. $-1.123$
D. $-0.500$
::key A
Solve $v(t) = 0$ on the calculator: $t \approx 1.685174$. Then $a(t) = -2\sin(0.4t^2)\cdot 0.8t - 0.5 = -1.6t\sin(0.4t^2) - 0.5$ gives $a \approx -2.945$. B forgets the chain-rule factor $0.8t$; C is $a(1)$; D is $a(0)$.

::mc VD
A particle moves along a line with velocity $v(t) = 3 - te^{0.4t}$ for $0 \le t \le 4$. What is the acceleration of the particle at the time when the particle is at rest?
A. $-0.755$
B. $-1.888$
C. $-1.000$
D. $-3.088$
::key D
Solve $te^{0.4t} = 3$: $t \approx 1.588910$. Then $a(t) = -(e^{0.4t} + 0.4te^{0.4t})$ gives $a \approx -3.088$. A and B each keep only one term of the product rule; C is $a(0)$.

::mc VD
A cylindrical tank with radius $2$ meters is being filled. Water is pumped in at a rate of $R(t) = 0.8 + 0.3\cos t$ cubic meters per minute, where $t$ is in minutes, and no water leaves the tank. At time $t = 1.5$, at what rate is the depth of the water changing, in meters per minute?
A. $0.131$
B. $0.065$
C. $0.016$
D. $0.088$
::key B
$V = \pi(2)^2h = 4\pi h$, so $\frac{dh}{dt} = \frac{R(1.5)}{4\pi} = \frac{0.8 + 0.3\cos 1.5}{4\pi} \approx 0.065$. A uses $r$ instead of $r^2$; C uses the diameter; D has the calculator in degree mode.

::mc VD
A cylindrical rain tank has radius $0.8$ meter. Water flows in at a constant rate of $2.5$ cubic meters per hour, and at the same time water is drawn out at a rate of $D(t) = 0.5 + 0.4\sqrt{t}$ cubic meters per hour, where $t$ is in hours. At time $t = 3$, at what rate is the depth of the water changing, in meters per hour?
A. $-0.593$
B. $0.520$
C. $0.650$
D. $0.163$
::key C
$\frac{dV}{dt} = 2.5 - D(3) \approx 1.307180$ and $V = 0.64\pi h$, so $\frac{dh}{dt} = \frac{1.307180}{0.64\pi} \approx 0.650$. A ignores the inflow; B uses $r$ instead of $r^2$; D uses the diameter.

::mc VD
Let $g(x) = x^2e^{-0.5x}$. The line tangent to the graph of $g$ at $x = 2$ is used to approximate $g(2.4)$. What is the approximation?
A. $1.735$
B. $1.177$
C. $0.736$
D. $1.766$
::key D
$g(2) = 4e^{-1}$ and $g'(x) = (2x - 0.5x^2)e^{-0.5x}$, so $g'(2) = 2e^{-1}$. $L(2.4) = 4e^{-1} + 0.4(2e^{-1}) \approx 1.766$. A is the actual value $g(2.4)$; B forgets the product rule; C is $g'(2)$.

::mc VD
Let $g(x) = \sqrt{x}\,\cos x$. The line tangent to the graph of $g$ at $x = 1$ is used to approximate $g(1.25)$. What is the approximation?
A. $0.397$
B. $0.353$
C. $0.435$
D. $-0.571$
::key A
$g(1) = \cos 1$ and $g'(x) = \frac{\cos x}{2\sqrt{x}} - \sqrt{x}\sin x$, so $g'(1) \approx -0.571320$. $L(1.25) = \cos 1 + 0.25g'(1) \approx 0.397$. B is the actual value; C forgets the product rule; D is $g'(1)$.

::mc VD
The number of fish in a newly stocked pond is modeled by $P(t) = \dfrac{400}{1 + 7e^{-0.3t}}$, where $t$ is the number of years after stocking. At what rate is the number of fish changing at time $t = 5$, in fish per year?
A. $21.227$
B. $28.557$
C. $95.189$
D. $156.133$
::key B
$P'(t) = \frac{400(7)(0.3)e^{-0.3t}}{(1 + 7e^{-0.3t})^2}$, so $P'(5) \approx 28.557$ fish per year. A is the average rate on $[0,5]$; C forgets the chain-rule factor 0.3; D is $P(5)$.

::mc VD
The water level at a harbor pier, in meters, is modeled by $H(t) = 3 + 1.2\sin(0.5t) + 0.1t$, where $t$ is the number of hours after midnight. At what rate is the water level changing at time $t = 7$, in meters per hour?
A. $-1.024$
B. $0.040$
C. $0.699$
D. $-0.462$
::key D
$H'(t) = 0.6\cos(0.5t) + 0.1$, so $H'(7) = 0.6\cos 3.5 + 0.1 \approx -0.462$. A forgets the chain-rule factor 0.5; B is the average rate on $[0,7]$; C has the calculator in degree mode.

::mc VDC
A point moves along the curve $y = e^{0.5x}$ so that $\frac{dx}{dt} = 2$ units per second. At the instant when $x = 1$, at what rate is the distance from the point to the origin changing, in units per second?
A. $1.037$
B. $4.718$
C. $2.447$
D. $1.649$
::key C
$\frac{dy}{dt} = 0.5e^{0.5x}\frac{dx}{dt} = e^{0.5} \approx 1.648721$ at $x = 1$, and $s = \sqrt{1 + e}$. Then $\frac{ds}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{s} = \frac{2 + e}{\sqrt{1+e}} \approx 2.447$. A drops the $y$-term; B forgets to divide by $s$; D is $\frac{dy}{dt}$.

::mc VDC
A point moves along the curve $y = 2\sin x$ so that $\frac{dx}{dt} = -1.5$ units per second. At the instant when $x = 1$, at what rate is the distance from the point to the point $(4, 0)$ changing, in units per second?
A. $0.515$
B. $-0.515$
C. $1.308$
D. $-2.160$
::key A
$s = \sqrt{(x-4)^2 + y^2}$, $y = 2\sin 1$, $\frac{dy}{dt} = 2\cos 1\,(-1.5)$. Then $\frac{ds}{dt} = \frac{(x-4)\frac{dx}{dt} + y\frac{dy}{dt}}{s} = \frac{(-3)(-1.5) + y\frac{dy}{dt}}{s} \approx 0.515$. B uses $\frac{dx}{dt} = +1.5$; C drops the $y$-term; D measures the distance to the origin.

::mc VDC
A particle moves along the $x$-axis with position $x(t) = t^2 - 5\sin t$ for $0 \le t \le 3$. What is the total distance the particle travels from $t = 0$ to $t = 3$?
A. $8.294$
B. $3.246$
C. $11.541$
D. $14.787$
::key D
$v = 2t - 5\cos t = 0$ at $t \approx 1.110511$, where $v$ changes from negative to positive. $x(0) = 0$, $x(1.110511) \approx -3.246394$, $x(3) \approx 8.294400$. Distance $\approx 3.246394 + 11.540794 = 14.787$. A is the displacement; B and C are the single legs.

::mc VDC
A particle moves along the $x$-axis with position $x(t) = e^{0.5t} - 3t$ for $0 \le t \le 4$. What is the total distance the particle travels from $t = 0$ to $t = 4$?
A. $5.611$
B. $5.890$
C. $5.751$
D. $0.140$
::key B
$v = 0.5e^{0.5t} - 3 = 0$ at $t = 2\ln 6 \approx 3.583519$, where $v$ changes from negative to positive. $x(0) = 1$, $x(3.583519) \approx -4.750557$, $x(4) \approx -4.610944$. Distance $\approx 5.750557 + 0.139613 = 5.890$. A is the size of the displacement; C and D are the single legs.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A scientist standing on level ground tracks a small weather balloon; treat the scientist as a point on the ground. For $0 \le t \le 20$ seconds, the balloon's height above the ground is $H(t) = 10 + 3t + 5\cos(0.4t)$ meters, and the horizontal distance between the scientist and the point on the ground directly below the balloon is $x(t) = 25 + 0.5t + 0.05t^2$ meters.

(a) Find $H'(5)$. Using correct units, interpret the meaning of $H'(5)$ in the context of the problem. [2 points]

(b) Find $H''(5)$. At time $t = 5$, is the balloon's height increasing at an increasing rate or increasing at a decreasing rate? Give a reason for your answer. [2 points]

(c) Let $D(t)$ be the distance between the scientist and the balloon. Find the rate at which $D(t)$ is changing at time $t = 5$. [2 points]

(d) Let $\theta(t)$ be the angle of elevation, in radians, from the scientist to the balloon. Find the rate at which $\theta$ is changing at time $t = 5$. Is the angle of elevation increasing or decreasing at that time? Explain your reasoning. [3 points]

::solution
(a) $H'(t) = 3 - 2\sin(0.4t)$, so $H'(5) = 3 - 2\sin 2 = 1.181$ (1.18140...). At time $t = 5$ seconds, the balloon's height is increasing at a rate of $1.181$ meters per second.

(b) $H''(t) = -0.8\cos(0.4t)$, so $H''(5) = -0.8\cos 2 = 0.333$ (0.33291...). Since $H'(5) > 0$ and $H''(5) > 0$, the height is increasing at an increasing rate at $t = 5$.

(c) $D = \sqrt{x^2 + H^2}$, so $\dfrac{dD}{dt} = \dfrac{x\,x' + H\,H'}{\sqrt{x^2 + H^2}}$. At $t = 5$: $x(5) = 28.75$, $x'(t) = 0.5 + 0.1t$ so $x'(5) = 1$, $H(5) = 22.919266$, $H'(5) = 1.181405$. Then
$$D'(5) = \frac{28.75(1) + 22.919266(1.181405)}{\sqrt{28.75^2 + 22.919266^2}} = 1.518 \text{ meters per second}.$$

(d) $\tan\theta = \dfrac{H}{x}$. Differentiating with respect to $t$: $\sec^2\theta\,\dfrac{d\theta}{dt} = \dfrac{H'x - Hx'}{x^2}$, which simplifies to $\dfrac{d\theta}{dt} = \dfrac{H'x - Hx'}{x^2 + H^2}$. At $t = 5$:
$$\frac{d\theta}{dt} = \frac{1.181405(28.75) - 22.919266(1)}{28.75^2 + 22.919266^2} = 0.008 \text{ radians per second}.$$
Since $\frac{d\theta}{dt} > 0$ at $t = 5$, the angle of elevation is increasing at that time.

**Answer:** (a) $H'(5) \approx 1.181$ m/s, height rising at $1.181$ m/s; (b) $H''(5) \approx 0.333$, increasing at an increasing rate; (c) $D'(5) \approx 1.518$ m/s; (d) $\theta'(5) \approx 0.008$ rad/s, increasing.

**Scoring notes**

- units are required only for the interpretation in (a); values in (c) and (d) with no units still earn the answer point. In (d), a calculator in degree mode earns at most the first point. The "increasing" point in (d) can be earned with an incorrect positive value from a correct setup.
:::

:::rubric
a | $H'(5) = 1.181$
a | An interpretation that names time $t = 5$, the height increasing, and the units meters per second.
b | $H''(5) = 0.333$ (or 0.332)
b | "increasing at an increasing rate" with the reason $H'(5) > 0$ and $H''(5) > 0$.
c | A correct expression for $\frac{dD}{dt}$ (chain rule on $\sqrt{x^2 + H^2}$, or implicit differentiation of $D^2 = x^2 + H^2$)
c | $1.518$.
d | A correct relation between $\theta$, $H$ and $x$ ($\tan\theta = H/x$ or $\theta = \arctan(H/x)$) differentiated with respect to $t$
d | $\frac{d\theta}{dt} = 0.008$
d | "increasing" with the reason $\frac{d\theta}{dt} > 0$.
:::

:::exercise (9 points), calculator allowed
A particle moves along the $x$-axis. Its position at time $t$ seconds is $x(t) = 3\sin t + 0.4t^2 - 2t$ meters, for $0 \le t \le 6$.

(a) Find the velocity of the particle at time $t = 3$. Is the particle moving to the left or to the right at time $t = 3$? Give a reason for your answer. [2 points]

(b) Is the speed of the particle increasing or decreasing at time $t = 3$? Give a reason for your answer. [2 points]

(c) Find all times $t$, for $0 < t < 6$, at which the particle changes direction. Justify your answer. [2 points]

(d) Find the total distance the particle travels from $t = 0$ to $t = 6$. [3 points]

::solution
(a) $v(t) = x'(t) = 3\cos t + 0.8t - 2$, so $v(3) = 3\cos 3 + 0.4 = -2.570$ (−2.56997...) meters per second. Since $v(3) < 0$, the particle is moving to the left at $t = 3$.

(b) $a(t) = v'(t) = -3\sin t + 0.8$, so $a(3) = -3\sin 3 + 0.8 = 0.377$. Since $v(3) < 0$ and $a(3) > 0$ have opposite signs, the speed of the particle is decreasing at $t = 3$.

(c) On the calculator, $v(t) = 0$ for $0 < t < 6$ at $t = 1.223436$ and $t = 4.232223$. $v(t)$ changes from positive to negative at $t = 1.223$ and from negative to positive at $t = 4.232$, so the particle changes direction at $t = 1.223$ and $t = 4.232$.

(d) The particle changes direction only at $t_1 = 1.223436$ and $t_2 = 4.232223$, so
- $x(0) = 0$, $x(t_1) = 0.972670$, $x(t_2) = -3.960516$, $x(6) = 1.561754$.
- Total distance $= |x(t_1) - x(0)| + |x(t_2) - x(t_1)| + |x(6) - x(t_2)| = 0.972670 + 4.933186 + 5.522270 = 11.428$ meters.

**Answer:** (a) $v(3) \approx -2.570$, moving left; (b) speed decreasing ($v(3) < 0$, $a(3) > 0$); (c) $t \approx 1.223$ and $t \approx 4.232$; (d) total distance $\approx 11.428$ meters.

**Scoring notes**

- reporting the displacement $x(6) - x(0) = 1.562$ as the distance earns no answer point in (d). An answer in (d) that uses only one turning point earns at most the first point. Units are not required in this question.
:::

:::rubric
a | $v(3) = -2.570$ (or $-2.569$)
a | "left" with the reason $v(3) < 0$.
b | $a(3) = 0.377$ (or 0.376), or for stating $a(3) > 0$
b | "decreasing" with the reason that $v(3)$ and $a(3)$ have opposite signs.
c | Both times $t = 1.223$ and $t = 4.232$
c | The justification that $v$ changes sign at each time. Saying only "$v(t) = 0$" does not earn the justification point.
d | Using the turning points to split the interval (or an equivalent method that accounts for both changes of direction)
d | The correct positions $x(0)$, $x(t_1)$, $x(t_2)$, $x(6)$ or the correct leg lengths
d | The answer $11.428$.
:::

:::exercise (9 points), no calculator
A cup of coffee is left on a desk to cool. Its temperature is modeled by a twice-differentiable function $F$, where $F(t)$ is measured in degrees Celsius and $t$ is measured in minutes after the coffee is poured. Selected values of $F(t)$ and $F'(t)$ are shown in the table.

| $t$ (minutes) | 0 | 4 | 8 | 12 | 16 |
|---|---|---|---|---|---|
| $F(t)$ (°C) | 90 | 74 | 62 | 53 | 47 |
| $F'(t)$ (°C per minute) | −4.4 | −3.5 | −2.6 | −1.9 | −1.3 |

(a) Using correct units, interpret the meaning of $F'(8) = -2.6$ in the context of the problem. Use the data in the table to estimate $F''(10)$. Show the computations that lead to your answer. [2 points]

(b) Write an equation for the line tangent to the graph of $F$ at $t = 12$, and use it to approximate $F(14)$. It is known that $F''(t) > 0$ for $0 < t < 16$. Is your approximation an overestimate or an underestimate of $F(14)$? Give a reason for your answer. [3 points]

(c) The concentration of aroma compounds in the air just above the cup, in parts per million (ppm), is modeled by $Q = 0.002F^2 + 5$, where $F$ is the temperature of the coffee in degrees Celsius. Find the rate at which this concentration is changing at time $t = 12$. Indicate units of measure. [2 points]

(d) Find $\displaystyle\lim_{t \to 12} \frac{F(t) - 53}{\ln\!\left(\frac{t}{12}\right)}$. Show the work that leads to your answer. [2 points]

::solution
(a) At $t = 8$ minutes, the temperature of the coffee is decreasing at a rate of $2.6$ degrees Celsius per minute.

$F''(10) \approx \dfrac{F'(12) - F'(8)}{12 - 8} = \dfrac{-1.9 - (-2.6)}{4} = \dfrac{0.7}{4} = 0.175$ degrees Celsius per minute per minute.

(b) $F(12) = 53$ and $F'(12) = -1.9$, so the tangent line is $y = 53 - 1.9(t - 12)$. Then $F(14) \approx 53 - 1.9(2) = 49.2$ degrees Celsius.

Since $F''(t) > 0$ for $0 < t < 16$, the graph of $F$ is concave up there, so it lies above its tangent line at $t = 12$. The approximation $49.2$ is an underestimate of $F(14)$.

(c) $\dfrac{dQ}{dt} = 0.004F\cdot\dfrac{dF}{dt}$. At $t = 12$: $\dfrac{dQ}{dt} = 0.004(53)(-1.9) = 0.212(-1.9) = -0.4028$ ppm per minute.

(d) $F$ is differentiable, so it is continuous and $\lim_{t\to12}(F(t) - 53) = F(12) - 53 = 0$. Also $\lim_{t\to12}\ln\!\left(\frac{t}{12}\right) = \ln 1 = 0$. The limit has the form $\frac00$, so by L'Hôpital's rule (the limit of $F'(t)$ exists and equals $F'(12)$ because $F$ is twice differentiable, so $F'$ is continuous)
$$\lim_{t \to 12} \frac{F(t) - 53}{\ln\!\left(\frac{t}{12}\right)} = \lim_{t\to12}\frac{F'(t)}{\frac{1}{t}} = \frac{-1.9}{\frac{1}{12}} = -22.8.$$

**Answer:** (a) temperature falling at 2.6 °C/min at $t = 8$; $F''(10) \approx 0.175$; (b) $y = 53 - 1.9(t - 12)$, $F(14) \approx 49.2$, underestimate (concave up); (c) $-0.4028$ ppm/min; (d) $-22.8$.

**Scoring notes**

- in (d), an answer with no statement that the limit is of the form $\frac00$ (both limits equal 0) earns at most the second point. In (b), "underestimate" with no reason, or with the reason "$F'$ is increasing in the table" only, does not earn the third point; the reason must use $F'' > 0$ on the interval (concavity).
:::

:::rubric
a | An interpretation that names $t = 8$, the temperature decreasing, and the units degrees Celsius per minute
a | The difference quotient $\frac{-1.9 - (-2.6)}{12 - 8} = 0.175$. (Units of $F''(10)$ are not required.)
b | The tangent line equation
b | $F(14) \approx 49.2$
b | "underestimate" with the reason that $F'' > 0$ (graph of $F$ concave up, so it lies above the tangent line).
c | The chain rule $\frac{dQ}{dt} = 0.004F\cdot F'(t)$
c | $0.004(53)(-1.9) = -0.4028$ with units ppm per minute. A correct value with missing or wrong units earns only the first point.
d | Showing both the numerator and the denominator have limit 0 and applying L'Hôpital's rule
d | $-22.8$ (or $\frac{-1.9}{1/12}$, unsimplified is fine).
:::

:::exercise (9 points), no calculator
A water trough is 200 centimeters long. Each cross-section is an isosceles triangle with its vertex at the bottom; the trough is 30 centimeters deep and 60 centimeters wide at the top. When the water is $h$ centimeters deep, the water's surface is a rectangle 200 centimeters long and $w = 2h$ centimeters wide, and the volume of water is $V = \frac12 wh \cdot 200$ cubic centimeters.

(a) Show that $V = 200h^2$. Water enters the trough at a constant rate of 600 cubic centimeters per minute, and no water leaves. At what rate is the depth of the water changing at the instant the water is 10 centimeters deep? [2 points]

(b) At the instant in part (a), at what rate is the area of the water's surface changing? Indicate units of measure. [2 points]

(c) On another day the trough starts with water 25 centimeters deep. Water again enters at 600 cubic centimeters per minute, and now water also leaks out at a rate of $0.1A$ cubic centimeters per minute, where $A$ is the area of the water's surface in square centimeters. At what rate is the depth of the water changing at the instant the water is 20 centimeters deep? [2 points]

(d) With the inflow and the leak as in part (c), find the depth $h$ at which the depth of the water is neither increasing nor decreasing. For depths greater than this value (and at most 30 centimeters), is the depth increasing or decreasing? Explain your reasoning. [3 points]

::solution
(a) $V = \frac12(2h)(h)(200) = 200h^2$.

$\dfrac{dV}{dt} = 400h\dfrac{dh}{dt}$. With $\frac{dV}{dt} = 600$ and $h = 10$: $600 = 4000\frac{dh}{dt}$, so $\frac{dh}{dt} = \frac{3}{20}$ centimeter per minute.

(b) $A = 200w = 400h$, so $\dfrac{dA}{dt} = 400\dfrac{dh}{dt} = 400\left(\dfrac{3}{20}\right) = 60$ square centimeters per minute.

(c) Now $\frac{dV}{dt} = 600 - 0.1A$. Note that $\frac{dV}{dt} = 400h\frac{dh}{dt} = A\frac{dh}{dt}$. When $h = 20$, $A = 8000$, so
$$8000\,\frac{dh}{dt} = 600 - 0.1(8000) = -200, \qquad \frac{dh}{dt} = -\frac{200}{8000} = -\frac{1}{40} \text{ centimeter per minute}.$$

(d) $A\dfrac{dh}{dt} = 600 - 0.1A$, so $\dfrac{dh}{dt} = \dfrac{600}{A} - 0.1$. The depth is neither increasing nor decreasing when $\frac{dh}{dt} = 0$, that is, when $A = 6000$: $400h = 6000$, $h = 15$ centimeters.

For $15 < h \le 30$, $A = 400h > 6000$, so $\frac{600}{A} < 0.1$ and $\frac{dh}{dt} < 0$. The depth is decreasing when the water is more than 15 centimeters deep (water leaks out faster than it flows in).

**Answer:** (a) $\frac{dh}{dt} = \frac{3}{20}$ cm/min; (b) $\frac{dA}{dt} = 60$ cm²/min; (c) $\frac{dh}{dt} = -\frac{1}{40}$ cm/min; (d) $h = 15$ cm; for $h > 15$ the depth decreases.

**Scoring notes**

- the "show that" point in (a) needs the substitution $w = 2h$ written out; simply restating $V = 200h^2$ does not earn it, but the student may still use the result and earn the second point. A value $\frac{3}{20}$ with no derivative work does not earn the second point. Answers need not be simplified (for example, $\frac{600}{4000}$ is fine in (a)). Units are required only in (b).
:::

:::rubric
a | The "show that": substituting $w = 2h$ into $V = \frac12wh\cdot200$ to get $200h^2$
a | $\frac{dh}{dt} = \frac{3}{20}$ from $\frac{dV}{dt} = 400h\frac{dh}{dt}$ with $\frac{dV}{dt} = 600$, $h = 10$.
b | $\frac{dA}{dt} = 400\frac{dh}{dt}$
b | $60$ with units cm²/min. A correct value with missing or wrong units earns only the first point.
c | Setting up $400h\frac{dh}{dt} = 600 - 0.1A$ with $A$ written in terms of $h$ (or evaluated)
c | $\frac{dh}{dt} = -\frac{1}{40}$.
d | Setting $\frac{dh}{dt} = 0$ (equivalently $600 = 0.1A$)
d | $h = 15$
d | "decreasing" with a reason based on the sign of $\frac{dh}{dt}$ (for $h > 15$, outflow $0.1A$ exceeds inflow $600$, so $\frac{dh}{dt} < 0$).
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1, 2 | Interpreting a derivative in context | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 3, 4 | Units of a second derivative | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 5, 6 | Speed from a velocity graph | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 7, 8 | Speeding up / slowing down from $v$ and $a$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 9, 10 | Related rates: sphere | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 11, 12 | Related rates: Pythagorean distance | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 13, 14 | Tangent-line approximation, over/under from concavity | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 15, 16 | Local linearity of a root function | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 17, 18 | L'Hôpital's rule, $\frac00$ applied twice | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 19, 20 | L'Hôpital's rule, $\frac{\infty}{\infty}$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 21, 22 | L'Hôpital's rule with given values of a function | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 23, 24 | Related rates with a product relation ($xy = k$) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 25, 26 | Marginal (rate) interpretation | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 27, 28 | Total distance from position and turning points | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 29, 30 | Acceleration at rest (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 31, 32 | Related rates: cylinder with inflow/outflow (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 33, 34 | Tangent-line approximation with product rule (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 35, 36 | Rate of change in an applied model (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 37, 38 | Related rates: point moving on a curve (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 39, 40 | Total distance with a calculator turning point | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| FRQ 1 | Applied rates, second derivative meaning, related rates (distance and angle) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 2 | Particle motion: direction, speed, turning points, total distance | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 3 | Table: interpretation with units, local linearity, chain rule, L'Hôpital | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Related rates: triangular trough with inflow and leak | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
