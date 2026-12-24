---
title: AP Calculus AB, Unit 4: phiếu luyện
description: "Phiếu luyện AP Calculus AB Unit 4, ứng dụng đạo hàm trong thực tế: 20 câu trắc nghiệm chấm ngay, 4 câu tự luận 9 điểm có lời giải."
minutes: 100
type: pack
textlang: en
---

Ở Unit 4, con số luôn đi kèm ý nghĩa và đơn vị. Bạn tập viết trọn một câu trả lời trong bối cảnh, vì đó là chỗ người chấm cho điểm.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The meaning of the derivative in context (with units), straight-line motion, rates of change in applied settings, related rates, local linearity (tangent-line approximation, overestimate or underestimate) and L'Hôpital's rule for $\frac{0}{0}$ and $\frac{\infty}{\infty}$ forms.

## Part A: no calculator

:::quiz test
::mc TH
The volume of water in a city reservoir is modeled by $W(t)$, measured in millions of liters, where $t$ is the number of days after June 1. Which of the following is the best interpretation of the statement $W'(12) = -3.5$?
A. Twelve days after June 1, the reservoir holds 3.5 million liters less water than it did on June 1.
B. During the first 12 days after June 1, the volume of water decreased at an average rate of 3.5 million liters per day.
C. Twelve days after June 1, the volume of water in the reservoir is decreasing at a rate of 3.5 million liters per day.
D. Twelve days after June 1, the rate at which the volume is decreasing is itself decreasing by 3.5 million liters per day per day.
::key C
$W'(12)$ is an instantaneous rate at $t = 12$ in millions of liters per day; the negative sign means decreasing. A describes a net change, B an average rate, D a second derivative.

::mc TH
The height of a sunflower, in centimeters, is given by $H(w)$, where $w$ is the number of weeks after the seed is planted. In what units is $H''(w)$ measured?
A. centimeters per week per week
B. centimeters per week
C. weeks per centimeter
D. square centimeters per week
::key A
$H'$ is in cm per week, so $H'' = \frac{d}{dw}H'$ is in centimeters per week per week.

::mc VD
A particle moves along the $x$-axis. Its velocity $v(t)$, for $0 \le t \le 8$, is given by a graph that consists of line segments joining the points $(0,-2)$, $(2,2)$, $(4,2)$, $(6,-2)$ and $(8,0)$. On which of the following intervals is the speed of the particle decreasing for the entire interval?
A. $0 < t < 2$
B. $4 < t < 6$
C. $2 < t < 4$
D. $6 < t < 8$
::key D
Speed is $|v|$. On $6 < t < 8$, $v$ goes from $-2$ up to $0$, so $|v|$ falls from $2$ to $0$ the whole time. On $(0,2)$ and $(4,6)$, $v$ crosses $0$, so the speed falls and then rises; on $(2,4)$ the speed is constant.

::mc VD
A particle moves along a line with velocity $v(t) = t^2 - 4t + 3$ for $t \ge 0$. For which values of $t$ is the particle speeding up?
A. $1 < t < 2$ and $t > 3$
B. $t > 2$ only
C. $1 < t < 3$ only
D. $0 < t < 1$ and $2 < t < 3$
::key A
$v = (t-1)(t-3)$ and $a = 2t - 4$. The particle speeds up where $v$ and $a$ have the same sign: on $1 < t < 2$ (both negative) and $t > 3$ (both positive). D lists where it slows down.

::mc VD
A spherical gumball dissolves in water so that its volume decreases at a constant rate of $20$ cubic millimeters per minute. The gumball keeps its spherical shape. At the instant its radius is $10$ millimeters, at what rate is the radius changing, in millimeters per minute? (The volume of a sphere is $V = \frac{4}{3}\pi r^3$.)
A. $-\dfrac{1}{5\pi}$
B. $-\dfrac{1}{20\pi}$
C. $-\dfrac{3}{20\pi}$
D. $-\dfrac{1}{2\pi}$
::key B
$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$, so $-20 = 4\pi(100)\frac{dr}{dt}$ and $\frac{dr}{dt} = -\frac{1}{20\pi}$. A drops the 4; C forgets the 3 from the power rule.

::mc VD
Two delivery robots move along perpendicular aisles that meet at a corner of a warehouse. At a certain instant, robot P is 6 meters east of the corner and moving east at 2 meters per second, and robot Q is 8 meters north of the corner and moving north at 1 meter per second. At that instant, at what rate is the distance between the two robots changing, in meters per second?
A. $0.4$
B. $2$
C. $\sqrt{5}$
D. $3$
::key B
$D^2 = x^2 + y^2$, $D = 10$, so $10\frac{dD}{dt} = 6(2) + 8(1)$ and $\frac{dD}{dt} = 2$. Adding speeds (D) or using the speed of one robot relative to the other ($\sqrt{5}$) is not the rate of change of the distance.

::mc VD
A function $f$ satisfies $f(2) = 5$ and $f'(2) = -3$, and $f''(x) > 0$ for all $x$. The line tangent to the graph of $f$ at $x = 2$ is used to approximate $f(2.1)$. Which of the following gives the approximation and describes it correctly?
A. $4.7$, an underestimate
B. $4.7$, an overestimate
C. $5.3$, an underestimate
D. $5.3$, an overestimate
::key A
$L(2.1) = 5 - 3(0.1) = 4.7$. Since $f'' > 0$, the graph is concave up and lies above its tangent line, so the approximation is an underestimate.

::mc TH
The line tangent to the graph of $y = \sqrt{x}$ at $x = 16$ is used to approximate $\sqrt{16.8}$. What is the approximation?
A. $4.2$
B. $4.05$
C. $4.1$
D. $4.8$
::key C
$\frac{d}{dx}\sqrt{x} = \frac{1}{2\sqrt{x}} = \frac{1}{8}$ at $x = 16$, so $\sqrt{16.8} \approx 4 + \frac{0.8}{8} = 4.1$. A uses slope $\frac14$.

::mc VD
$$\lim_{x \to 0} \frac{e^{3x} - 1 - 3x}{x^2} =$$
A. $0$
B. $\dfrac{3}{2}$
C. $3$
D. $\dfrac{9}{2}$
::key D
The form is $\frac00$. L'Hôpital twice: $\frac{3e^{3x} - 3}{2x}$ (still $\frac00$), then $\frac{9e^{3x}}{2} \to \frac92$. B forgets the chain-rule factor 3 in the second step.

::mc VD
$$\lim_{x \to \infty} \frac{\ln(2x + 1)}{\ln x} =$$
A. $2$
B. $\ln 2$
C. $1$
D. The limit does not exist (it is $\infty$).
::key C
The form is $\frac{\infty}{\infty}$. L'Hôpital gives $\frac{2/(2x+1)}{1/x} = \frac{2x}{2x+1} \to 1$. A treats $\ln(2x+1)$ as $2\ln x$.

::mc VD
Let $f$ be a differentiable function with $f(2) = 7$ and $f'(2) = 6$. What is $\displaystyle\lim_{x \to 2} \frac{f(x) - 7}{x^3 - 8}$?
A. $0$
B. $\dfrac{1}{2}$
C. $2$
D. $6$
::key B
Numerator and denominator both tend to 0 (since $f$ is continuous). L'Hôpital: $\frac{f'(2)}{3(2)^2} = \frac{6}{12} = \frac12$. D forgets to differentiate the denominator.

::mc VD
A gas sealed in a syringe is kept at a constant temperature, so its pressure $P$, in kilopascals, and its volume $V$, in cubic centimeters, satisfy $PV = 600$. At the instant when $V = 30$ cubic centimeters, the volume is increasing at a rate of $2$ cubic centimeters per second. At that instant, what is the rate of change of the pressure, in kilopascals per second?
A. $\dfrac{4}{3}$
B. $-\dfrac{2}{3}$
C. $-3$
D. $-\dfrac{4}{3}$
::key D
When $V = 30$, $P = 20$. Differentiate: $P'V + PV' = 0$, so $P' = -\frac{20 \cdot 2}{30} = -\frac43$. B forgets to multiply by $\frac{dV}{dt}$ (it uses $-\frac{600}{V^2}$ alone).

::mc TH
A workshop's weekly cost, in dollars, of making $x$ desk lamps is $C(x) = 0.02x^2 + 5x + 300$. Then $C'(100) = 9$. Which of the following is the best interpretation of this value?
A. The average cost per lamp of making 100 lamps is 9 dollars.
B. When 100 lamps are being made, the cost increases by approximately 9 dollars for each additional lamp.
C. Making 100 lamps costs exactly 9 dollars more than making 99 lamps.
D. The total cost of making 100 lamps is increasing at 9 dollars per week.
::key B
$C'(100) = 9$ dollars per lamp is the approximate cost of one more lamp at a level of 100 lamps. A: the average cost is $C(100)/100 = 10$. C: the exact difference is $C(100) - C(99) = 8.98$. D: the units are dollars per lamp, not dollars per week.

::mc VD
A particle moves along the $x$-axis with position $x(t) = t^3 - 9t^2 + 24t$ for $0 \le t \le 5$. What is the total distance the particle travels from $t = 0$ to $t = 5$?
A. $20$
B. $24$
C. $28$
D. $36$
::key C
$v = 3(t-2)(t-4)$, so the particle turns at $t = 2$ and $t = 4$. $x(0) = 0$, $x(2) = 20$, $x(4) = 16$, $x(5) = 20$. Distance $= 20 + 4 + 4 = 28$. A is the displacement; B misses the last leg.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 15
::mc VD
A particle moves along a line with velocity $v(t) = 1.5\cos\!\left(\frac{t^2}{2}\right) - 0.3t$ for $0 \le t \le 3$. What is the acceleration of the particle at the first time $t > 0$ when the particle is at rest?
A. $-2.549$
B. $-1.723$
C. $-1.019$
D. $-0.300$
::key A
Solve $v(t) = 0$ on the calculator: $t \approx 1.580606$. Then $a(t) = -1.5t\sin\!\left(\frac{t^2}{2}\right) - 0.3$ gives $a \approx -2.549$. B forgets the chain-rule factor $t$.

::mc VD
A cylindrical tank with radius $1.5$ meters holds water. Water drains from the tank at a rate of $R(t) = 0.3 + 0.1\sin t$ cubic meters per minute, where $t$ is in minutes, and no water enters the tank. At time $t = 2$, at what rate is the depth of the water changing, in meters per minute?
A. $-0.083$
B. $-0.014$
C. $-0.043$
D. $-0.055$
::key D
$V = \pi(1.5)^2h$, so $\frac{dh}{dt} = \frac{-R(2)}{2.25\pi} = \frac{-(0.3 + 0.1\sin 2)}{2.25\pi} \approx -0.055$. A uses $r$ instead of $r^2$; B uses the diameter; C has the calculator in degree mode.

::mc VD
Let $g(x) = x\ln(x^2 + 3)$. The line tangent to the graph of $g$ at $x = 1$ is used to approximate $g(1.3)$. What is the approximation?
A. $2.009$
B. $1.536$
C. $1.952$
D. $1.886$
::key C
$g(1) = \ln 4$ and $g'(x) = \ln(x^2+3) + \frac{2x^2}{x^2+3}$, so $g'(1) = \ln 4 + 0.5$. $L(1.3) = \ln 4 + 0.3(\ln 4 + 0.5) \approx 1.952$. A is the actual value $g(1.3)$; B forgets the product rule; D is $g'(1)$.

::mc VD
After a storm, the depth of a river at a measuring station is modeled by $D(t) = 2 + 3te^{-0.4t}$ meters, where $t$ is the number of hours after the storm ends. At what rate is the depth of the river changing at time $t = 3$, in meters per hour?
A. $0.904$
B. $-0.181$
C. $-0.361$
D. $4.711$
::key B
$D'(t) = 3e^{-0.4t}(1 - 0.4t)$, so $D'(3) = 3e^{-1.2}(-0.2) \approx -0.181$. A is the average rate on $[0,3]$; C forgets the product rule; D is $D(3)$.

::mc VDC
A point moves along the curve $y = \ln(x^2 + 1)$ so that $\frac{dx}{dt} = 3$ units per second. At the instant when $x = 2$, at what rate is the distance from the point to the origin changing, in units per second?
A. $3.842$
B. $2.337$
C. $2.400$
D. $9.863$
::key A
$\frac{dy}{dt} = \frac{2x}{x^2+1}\cdot\frac{dx}{dt} = 2.4$, $y = \ln 5$, $s = \sqrt{4 + (\ln 5)^2}$. Then $\frac{ds}{dt} = \frac{x\frac{dx}{dt} + y\frac{dy}{dt}}{s} \approx 3.842$. B drops the $y$-term; D forgets to divide by $s$.

::mc VDC
A particle moves along the $x$-axis with position $x(t) = 2t - 3\sin t$ for $0 \le t \le 3$. What is the total distance the particle travels from $t = 0$ to $t = 3$?
A. $5.577$
B. $0.554$
C. $6.131$
D. $6.685$
::key D
$v = 2 - 3\cos t = 0$ at $t = \cos^{-1}(2/3) \approx 0.841069$, where $v$ changes from negative to positive. $x(0) = 0$, $x(0.841069) \approx -0.553931$, $x(3) \approx 5.576640$. Distance $\approx 0.553931 + 6.130571 = 6.685$. A is the displacement.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A drone is filming an outdoor event. An observer stands on level ground; treat the observer as a point on the ground. For $0 \le t \le 12$ seconds, the drone's altitude above the ground is $A(t) = 20 + 1.5t + 6\sin(0.5t)$ meters, and the horizontal distance between the observer and the point on the ground directly below the drone is $x(t) = 40 + 2.5t$ meters.

(a) Find $A'(4)$. Using correct units, interpret the meaning of $A'(4)$ in the context of the problem. [2 points]

(b) Find $A''(4)$. At time $t = 4$, is the drone's altitude increasing at an increasing rate or increasing at a decreasing rate? Give a reason for your answer. [2 points]

(c) Let $D(t)$ be the distance between the observer and the drone. Find the rate at which $D(t)$ is changing at time $t = 4$. [2 points]

(d) Let $\theta(t)$ be the angle of elevation, in radians, from the observer to the drone. Find the rate at which $\theta$ is changing at time $t = 4$. Is the angle of elevation increasing or decreasing at that time? Explain your reasoning. [3 points]

::solution
(a) $A'(t) = 1.5 + 3\cos(0.5t)$, so $A'(4) = 1.5 + 3\cos 2 = 0.252$ (0.25156...). At time $t = 4$ seconds, the drone's altitude is increasing at a rate of $0.252$ meters per second.

(b) $A''(t) = -1.5\sin(0.5t)$, so $A''(4) = -1.5\sin 2 = -1.364$. Since $A'(4) > 0$ and $A''(4) < 0$, the altitude is increasing at a decreasing rate at $t = 4$.

(c) $D = \sqrt{x^2 + A^2}$, so $\dfrac{dD}{dt} = \dfrac{x\,x' + A\,A'}{\sqrt{x^2 + A^2}}$. At $t = 4$: $x(4) = 50$, $x'(4) = 2.5$, $A(4) = 31.455785$, $A'(4) = 0.251559$. Then $D'(4) = \dfrac{50(2.5) + 31.455785(0.251559)}{\sqrt{50^2 + 31.455785^2}} = 2.250$ meters per second.

(d) $\tan\theta = \dfrac{A}{x}$. Differentiating with respect to $t$: $\sec^2\theta\,\dfrac{d\theta}{dt} = \dfrac{A'x - Ax'}{x^2}$, which simplifies to $\dfrac{d\theta}{dt} = \dfrac{A'x - Ax'}{x^2 + A^2}$. At $t = 4$:
$$\frac{d\theta}{dt} = \frac{0.251559(50) - 31.455785(2.5)}{50^2 + 31.455785^2} = -0.019 \text{ radians per second}.$$
Since $\frac{d\theta}{dt} < 0$ at $t = 4$, the angle of elevation is decreasing at that time. (Even though the drone is rising, it is moving away horizontally fast enough that the angle shrinks.)

**Answer:** (a) $A'(4) \approx 0.252$ m/s, altitude rising at $0.252$ m/s; (b) $A''(4) \approx -1.364$, increasing at a decreasing rate; (c) $D'(4) \approx 2.250$ m/s; (d) $\theta'(4) \approx -0.019$ rad/s, decreasing.

**Scoring notes**

- units are required only for the interpretation in (a); a value in (c) or (d) with no units still earns the answer point. In (d), using the angle in degrees mode earns at most the first point. The "decreasing" point in (d) can be earned with an incorrect negative value from a correct setup.
:::

:::rubric
a | $A'(4) = 0.252$ (or 0.251)
a | An interpretation that names time $t = 4$, the altitude increasing, and the units meters per second.
b | $A''(4) = -1.364$ (or $-1.363$)
b | "increasing at a decreasing rate" with the reason $A'(4) > 0$ and $A''(4) < 0$.
c | A correct expression for $\frac{dD}{dt}$ (chain rule on $\sqrt{x^2 + A^2}$, or implicit differentiation of $D^2 = x^2 + A^2$)
c | $2.250$.
d | A correct relation between $\theta$, $A$ and $x$ ($\tan\theta = A/x$ or $\theta = \arctan(A/x)$) differentiated with respect to $t$
d | $\frac{d\theta}{dt} = -0.019$ (or $-0.018$)
d | "decreasing" with the reason $\frac{d\theta}{dt} < 0$.
:::

:::exercise (9 points), calculator allowed
A particle moves along the $x$-axis. Its position at time $t$ seconds is $x(t) = 4\sin t + \frac{1}{2}t^2 - 3t$ meters, for $0 \le t \le 5$.

(a) Find the velocity of the particle at time $t = 2$. Is the particle moving to the left or to the right at time $t = 2$? Give a reason for your answer. [2 points]

(b) Is the speed of the particle increasing or decreasing at time $t = 2$? Give a reason for your answer. [2 points]

(c) Find all times $t$, for $0 < t < 5$, at which the particle changes direction. Justify your answer. [2 points]

(d) Find the total distance the particle travels from $t = 0$ to $t = 5$. [3 points]

::solution
(a) $v(t) = x'(t) = 4\cos t + t - 3$, so $v(2) = 4\cos 2 - 1 = -2.665$ (−2.66458...) meters per second. Since $v(2) < 0$, the particle is moving to the left at $t = 2$.

(b) $a(t) = v'(t) = -4\sin t + 1$, so $a(2) = -4\sin 2 + 1 = -2.637$. Since $v(2) < 0$ and $a(2) < 0$ have the same sign, the speed of the particle is increasing at $t = 2$.

(c) On the calculator, $v(t) = 0$ for $0 < t < 5$ at $t = 1.066207$ and $t = 4.364323$. $v(t)$ changes from positive to negative at $t = 1.066$ and from negative to positive at $t = 4.364$, so the particle changes direction at $t = 1.066$ and $t = 4.364$.

(d) The particle changes direction only at $t_1 = 1.066207$ and $t_2 = 4.364323$, so
- $x(0) = 0$, $x(t_1) = 0.871270$, $x(t_2) = -7.329448$, $x(5) = -6.335697$.
- Total distance $= |x(t_1) - x(0)| + |x(t_2) - x(t_1)| + |x(5) - x(t_2)| = 0.871270 + 8.200718 + 0.993751 = 10.066$ meters.

**Answer:** (a) $v(2) \approx -2.665$, moving left; (b) speed increasing ($v(2) < 0$, $a(2) < 0$); (c) $t \approx 1.066$ and $t \approx 4.364$; (d) total distance $\approx 10.066$ meters.

**Scoring notes**

- reporting the displacement $x(5) - x(0) = -6.336$ as the distance earns no answer point in (d). An answer in (d) that uses only one turning point earns at most the first point. Units are not required in this question.
:::

:::rubric
a | $v(2) = -2.665$ (or $-2.664$)
a | "left" with the reason $v(2) < 0$.
b | $a(2) = -2.637$, or for stating $a(2) < 0$
b | "increasing" with the reason that $v(2)$ and $a(2)$ have the same sign.
c | Both times $t = 1.066$ and $t = 4.364$
c | The justification that $v$ changes sign at each time. Saying only "$v(t) = 0$" does not earn the justification point.
d | Using the turning points to split the interval (or an equivalent method that accounts for both changes of direction)
d | The correct positions $x(0)$, $x(t_1)$, $x(t_2)$, $x(5)$ or the correct leg lengths
d | The answer $10.066$ (or 10.065).
:::

:::exercise (9 points), no calculator
An electric scooter is plugged in to charge. Its battery charge is modeled by a twice-differentiable function $C$, where $C(t)$ is measured in percent and $t$ is measured in minutes after the scooter is plugged in. Selected values of $C(t)$ and $C'(t)$ are shown in the table.

| $t$ (minutes) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| $C(t)$ (percent) | 12 | 31 | 46 | 57 | 65 |
| $C'(t)$ (percent per minute) | 2.0 | 1.7 | 1.3 | 0.9 | 0.7 |

(a) Using correct units, interpret the meaning of $C'(20) = 1.3$ in the context of the problem. Use the data in the table to estimate $C''(25)$. Show the computations that lead to your answer. [2 points]

(b) Write an equation for the line tangent to the graph of $C$ at $t = 30$, and use it to approximate $C(33)$. It is known that $C''(t) < 0$ for $0 < t < 40$. Is your approximation an overestimate or an underestimate of $C(33)$? Give a reason for your answer. [3 points]

(c) While the scooter charges, the battery's temperature $T$, in degrees Celsius, is modeled by $T = 18 + \dfrac{C^2}{500}$, where $C$ is the charge in percent. Find the rate at which the battery's temperature is changing at time $t = 30$. Indicate units of measure. [2 points]

(d) Find $\displaystyle\lim_{t \to 30} \frac{C(t) - 57}{\sin\!\left(\frac{\pi t}{30}\right)}$. Show the work that leads to your answer. [2 points]

::solution
(a) At $t = 20$ minutes, the battery charge is increasing at a rate of $1.3$ percent per minute.

$C''(25) \approx \dfrac{C'(30) - C'(20)}{30 - 20} = \dfrac{0.9 - 1.3}{10} = -0.04$ percent per minute per minute.

(b) $C(30) = 57$ and $C'(30) = 0.9$, so the tangent line is $y = 57 + 0.9(t - 30)$. Then $C(33) \approx 57 + 0.9(3) = 59.7$ percent.

Since $C''(t) < 0$ for $0 < t < 40$, the graph of $C$ is concave down there, so it lies below its tangent line at $t = 30$. The approximation $59.7$ is an overestimate of $C(33)$.

(c) $\dfrac{dT}{dt} = \dfrac{2C}{500}\cdot\dfrac{dC}{dt}$. At $t = 30$: $\dfrac{dT}{dt} = \dfrac{2(57)}{500}(0.9) = \dfrac{102.6}{500} = 0.2052$ degrees Celsius per minute.

(d) $C$ is differentiable, so it is continuous and $\lim_{t\to30}(C(t) - 57) = C(30) - 57 = 0$. Also $\lim_{t\to30}\sin\!\left(\frac{\pi t}{30}\right) = \sin\pi = 0$. The limit has the form $\frac00$, so by L'Hôpital's rule (the limit of $C'(t)$ exists and equals $C'(30)$ because $C$ is twice differentiable, so $C'$ is continuous)
$$\lim_{t \to 30} \frac{C(t) - 57}{\sin\!\left(\frac{\pi t}{30}\right)} = \lim_{t\to30}\frac{C'(t)}{\frac{\pi}{30}\cos\!\left(\frac{\pi t}{30}\right)} = \frac{0.9}{\frac{\pi}{30}\cos\pi} = -\frac{27}{\pi}.$$

**Answer:** (a) charge rising at 1.3 %/min at $t = 20$; $C''(25) \approx -0.04$; (b) $y = 57 + 0.9(t - 30)$, $C(33) \approx 59.7$, overestimate (concave down); (c) $0.2052\ ^\circ$C/min; (d) $-\frac{27}{\pi}$.

**Scoring notes**

- in (d), an answer with no statement that the limit is of the form $\frac00$ (both limits equal 0) earns at most the second point. In (b), "overestimate" with no reason, or with the reason "$C'$ is decreasing in the table" only, does not earn the third point; the reason must use $C'' < 0$ on the interval (concavity).
:::

:::rubric
a | An interpretation that names $t = 20$, the charge increasing, and the units percent per minute
a | The difference quotient $\frac{0.9 - 1.3}{30 - 20} = -0.04$. (Units of $C''(25)$ are not required.)
b | The tangent line equation
b | $C(33) \approx 59.7$
b | "overestimate" with the reason that $C'' < 0$ (graph of $C$ concave down, so it lies below the tangent line).
c | The chain rule $\frac{dT}{dt} = \frac{2C}{500}\cdot C'(t)$
c | $\frac{2(57)(0.9)}{500} = 0.2052$ with units $^\circ$C per minute. A correct value with missing or wrong units earns only the first point.
d | Showing both the numerator and the denominator have limit 0 and applying L'Hôpital's rule
d | $-\frac{27}{\pi}$ (or $\frac{0.9 \cdot 30}{-\pi}$, unsimplified is fine).
:::

:::exercise (9 points), no calculator
A planter has the shape of an inverted square pyramid (vertex at the bottom). It is 30 centimeters deep, and its square top has sides of length 40 centimeters. Water is added by a drip line. When the water is $h$ centimeters deep, the surface of the water is a square with side $s = \frac{4}{3}h$ centimeters, and the volume of water is $V = \frac{1}{3}s^2h$ cubic centimeters.

(a) Show that $V = \frac{16}{27}h^3$. Water enters the planter at a constant rate of 50 cubic centimeters per minute, and no water leaves. At what rate is the depth of the water changing at the instant the water is 15 centimeters deep? [2 points]

(b) At the instant in part (a), at what rate is the area of the water's surface changing? Indicate units of measure. [2 points]

(c) On another day the planter starts empty, and a small hole in the planter lets water leak out at a rate of $0.5A$ cubic centimeters per minute, where $A$ is the area of the water's surface in square centimeters. The drip line again adds 50 cubic centimeters per minute. At what rate is the depth of the water changing at the instant the water is 5 centimeters deep? [2 points]

(d) With the drip line and the hole as in part (c), find the depth $h$ at which the depth of the water is neither increasing nor decreasing. For depths less than this value, is the depth increasing or decreasing? Explain your reasoning. [3 points]

::solution
(a) $V = \frac13\left(\frac43h\right)^2h = \frac13\cdot\frac{16}{9}h^2\cdot h = \frac{16}{27}h^3$.

$\dfrac{dV}{dt} = \dfrac{16}{9}h^2\dfrac{dh}{dt}$. With $\frac{dV}{dt} = 50$ and $h = 15$: $50 = \frac{16}{9}(225)\frac{dh}{dt} = 400\frac{dh}{dt}$, so $\frac{dh}{dt} = \frac{1}{8}$ centimeter per minute.

(b) $A = s^2 = \frac{16}{9}h^2$, so $\dfrac{dA}{dt} = \dfrac{32}{9}h\dfrac{dh}{dt} = \dfrac{32}{9}(15)\left(\dfrac18\right) = \dfrac{20}{3}$ square centimeters per minute.

(c) Now $\frac{dV}{dt} = 50 - 0.5A$. Note that $\frac{dV}{dt} = \frac{16}{9}h^2\frac{dh}{dt} = A\frac{dh}{dt}$. When $h = 5$, $A = \frac{16}{9}(25) = \frac{400}{9}$, so
$$\frac{400}{9}\cdot\frac{dh}{dt} = 50 - 0.5\cdot\frac{400}{9} = \frac{250}{9}, \qquad \frac{dh}{dt} = \frac{250}{400} = \frac58 \text{ centimeter per minute}.$$

(d) $A\dfrac{dh}{dt} = 50 - 0.5A$, so $\dfrac{dh}{dt} = \dfrac{50}{A} - 0.5$. The depth is neither increasing nor decreasing when $\frac{dh}{dt} = 0$, that is, when $A = 100$: $\frac{16}{9}h^2 = 100$, $h^2 = \frac{225}{4}$, $h = 7.5$ centimeters.

For $0 < h < 7.5$, $A = \frac{16}{9}h^2 < 100$, so $\frac{50}{A} > 0.5$ and $\frac{dh}{dt} > 0$. The depth is increasing when the water is less than 7.5 centimeters deep (water drips in faster than it leaks out).

**Answer:** (a) $\frac{dh}{dt} = \frac18$ cm/min; (b) $\frac{dA}{dt} = \frac{20}{3}$ cm²/min; (c) $\frac{dh}{dt} = \frac58$ cm/min; (d) $h = 7.5$ cm; for $h < 7.5$ the depth increases.

**Scoring notes**

- the "show that" point in (a) needs the substitution $s = \frac43h$ written out; simply restating $V = \frac{16}{27}h^3$ does not earn it, but the student may still use the result and earn the second point. A value $\frac18$ with no derivative work does not earn the second point. Answers need not be simplified (for example, $\frac{50}{400}$ is fine in (a)). Units are required only in (b).
:::

:::rubric
a | The "show that": substituting $s = \frac43h$ into $V = \frac13s^2h$ to get $\frac{16}{27}h^3$
a | $\frac{dh}{dt} = \frac18$ from $\frac{dV}{dt} = \frac{16}{9}h^2\frac{dh}{dt}$ with $\frac{dV}{dt} = 50$, $h = 15$.
b | $\frac{dA}{dt} = \frac{32}{9}h\frac{dh}{dt}$
b | $\frac{20}{3}$ with units cm²/min. A correct value with missing or wrong units earns only the first point.
c | Setting up $\frac{16}{9}h^2\frac{dh}{dt} = 50 - 0.5A$ with $A$ written in terms of $h$ (or evaluated)
c | $\frac{dh}{dt} = \frac58$.
d | Setting $\frac{dh}{dt} = 0$ (equivalently $50 = 0.5A$)
d | $h = 7.5$
d | "increasing" with a reason based on the sign of $\frac{dh}{dt}$ (for $h < 7.5$, inflow $50$ exceeds outflow $0.5A$, so $\frac{dh}{dt} > 0$).
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Interpreting a derivative in context | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 2 | Units of a second derivative | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 3 | Speed from a velocity graph | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 4 | Speeding up / slowing down from $v$ and $a$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 5 | Related rates: sphere | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 6 | Related rates: Pythagorean distance | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 7 | Tangent-line approximation, over/under from concavity | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 8 | Local linearity of $\sqrt{x}$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 9 | L'Hôpital's rule, $\frac00$ applied twice | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 10 | L'Hôpital's rule, $\frac{\infty}{\infty}$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 11 | L'Hôpital's rule with given values of $f$ | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 12 | Related rates with a product relation ($PV = k$) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 13 | Marginal cost interpretation | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 14 | Total distance from position and turning points | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 15 | Acceleration at rest (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 16 | Related rates: draining cylinder (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 17 | Tangent-line approximation with product rule (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 18 | Rate of change in an applied model (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 19 | Related rates: point moving on a curve (calculator) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 20 | Total distance with a calculator turning point | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| FRQ 1 | Applied rates, second derivative meaning, related rates (distance and angle) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 2 | Particle motion: direction, speed, turning points, total distance | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 3 | Table: interpretation with units, local linearity, chain rule, L'Hôpital | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Related rates: inverted pyramid with inflow and leak | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
