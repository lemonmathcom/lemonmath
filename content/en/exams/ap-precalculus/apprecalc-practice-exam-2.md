---
title: AP Precalculus practice exam 2
description: "A second full AP Precalculus practice exam in the 2027 format: 42 multiple-choice questions marked instantly and 4 free-response questions with scoring."
minutes: 175
type: test
---

This exam has the same format as [practice exam 1](lesson:apprecalc-practice-exam-1), with new questions throughout. Take it after you have gone back over your mistakes in exam 1, so that the score shows what has really improved. All questions are written by Lemonmath; they are not real AP questions, and the result is not an AP score.

## How to take this exam

| | Section I, Part A | Section I, Part B | Section II, Part A | Section II, Part B |
|---|---|---|---|---|
| Questions | 29 multiple choice | 13 multiple choice | Exercises 1 and 2 | Exercises 3 and 4 |
| Time | 65 minutes | 40 minutes | 35 minutes | 35 minutes |
| Calculator | not allowed | graphing calculator | graphing calculator | not allowed |

1. Time each part and keep the solutions closed while you work. Submit a multiple-choice part when its time is up to see your score.
2. Unless a question says otherwise, the domain of each function is every real number for which it is defined, and angles are in radians.
3. In the calculator parts, give decimals correct to 3 places after the decimal point.

## Section I, Part A: no calculator

:::quiz test
::mc TH
Let $f(x) = x^3 - 2x$. What is the average rate of change of $f$ over the interval $[1, 3]$?
A. $10$
B. $11$
C. $22$
D. $25$
::key B
$f(3) = 21$, $f(1) = -1$, so $\dfrac{21 - (-1)}{3 - 1} = 11$.

::mc TH
Let $p(x) = -3(x-1)^2(x+2)^3$. Which of the following describes the end behaviour of $p$?
A. $\lim_{x \to -\infty} p(x) = -\infty$ and $\lim_{x \to \infty} p(x) = -\infty$
B. $\lim_{x \to -\infty} p(x) = \infty$ and $\lim_{x \to \infty} p(x) = -\infty$
C. $\lim_{x \to -\infty} p(x) = -\infty$ and $\lim_{x \to \infty} p(x) = \infty$
D. $\lim_{x \to -\infty} p(x) = \infty$ and $\lim_{x \to \infty} p(x) = \infty$
::key B
The leading term is $-3x^2 \cdot x^3 = -3x^5$ (odd degree, negative leading coefficient), so $p \to \infty$ as $x \to -\infty$ and $p \to -\infty$ as $x \to \infty$.

::mc TH
Let $r(x) = \dfrac{x^2 - 9}{x^2 - x - 6}$. Which of the following is true about the graph of $r$?
A. It has vertical asymptotes at $x = 3$ and $x = -2$, and no holes.
B. It has a hole at $x = -2$ and a vertical asymptote at $x = 3$.
C. It has a hole at $x = 3$ and a vertical asymptote at $x = -2$.
D. It has zeros at $x = 3$ and $x = -3$, and a vertical asymptote at $x = -2$.
::key C
$r(x) = \dfrac{(x-3)(x+3)}{(x-3)(x+2)}$; the common factor $x - 3$ gives a hole at $x = 3$ (at $y = \tfrac{6}{5}$), and $x + 2$ left in the denominator gives a vertical asymptote at $x = -2$. The only zero is $x = -3$.

::mc TH
What is $\displaystyle \lim_{x \to -\infty} \frac{5 - 2x^2}{x^2 + 4}$?
A. $\dfrac{5}{4}$
B. $2$
C. $-\infty$
D. $-2$
::key D
Numerator and denominator both have degree 2, so the limit is the ratio of leading coefficients, $\dfrac{-2}{1} = -2$.

::mc TH
The point $(4, 5)$ is on the graph of $y = f(x)$. Let $g(x) = -2f(x - 3) + 1$. Which point must be on the graph of $g$?
A. $(1, -9)$
B. $(7, 11)$
C. $(7, -9)$
D. $(7, -12)$
::key C
Shift right 3: $x = 4 + 3 = 7$; output $-2(5) + 1 = -9$.

::mc VD
What is the solution set of $(x + 1)(x - 2)(x - 5) < 0$?
A. $-1 < x < 2$ or $x > 5$
B. $x < -1$ or $2 < x < 5$
C. $x < -1$ or $x > 5$
D. $2 < x < 5$
::key B
The zeros $-1, 2, 5$ split the line; the product is negative for $x < -1$ and for $2 < x < 5$.

::mc VD
Selected values of a function $f$ are shown in the table.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $f(x)$ | 1 | 2 | 5 | 10 | 13 | 14 | 12 |

Based on the average rates of change of $f$ over consecutive intervals of length 1, on which of the following intervals is the graph of $f$ most likely increasing and concave down?
A. $[0, 3]$
B. $[4, 6]$
C. $[0, 2]$
D. $[2, 5]$
::key D
Rates over $[0,1], [1,2], \dots, [5,6]$ are $1, 3, 5, 3, 1, -2$. On $[2,5]$ they are $5, 3, 1$: positive and decreasing, so increasing and concave down.

::mc VD
A polynomial $p$ of degree 3 has real coefficients and leading coefficient 1. Two of its zeros are $-2$ and $1 + 2i$. Which of the following is $p(x)$?
A. $x^3 + 4x^2 + 9x + 10$
B. $x^3 - 4x^2 + 9x - 10$
C. $x^3 + x + 10$
D. $x^3 - 7x - 6$
::key C
Complex zeros come in conjugate pairs: $(x - (1+2i))(x - (1-2i)) = x^2 - 2x + 5$, and $(x+2)(x^2 - 2x + 5) = x^3 + x + 10$.

::mc VD
The graph of $h(x) = \dfrac{x^2 + 3x - 1}{x - 1}$ has a slant asymptote. Which of the following is an equation of the slant asymptote?
A. $y = x + 3$
B. $y = x + 4$
C. $y = x + 2$
D. $y = 1$
::key B
$x^2 + 3x - 1 = (x - 1)(x + 4) + 3$, so $h(x) = x + 4 + \dfrac{3}{x - 1}$ and the slant asymptote is $y = x + 4$.

::mc TH
In an arithmetic sequence, $a_3 = 11$ and $a_8 = 31$. What is $a_{20}$?
A. $79$
B. $83$
C. $75$
D. $91$
::key A
$5d = 31 - 11$, so $d = 4$; $a_{20} = a_8 + 12d = 31 + 48 = 79$.

::mc TH
In a geometric sequence, $g_2 = 12$ and $g_5 = -96$. What is $g_7$?
A. $-384$
B. $384$
C. $-192$
D. $768$
::key A
$r^3 = \dfrac{-96}{12} = -8$, so $r = -2$; $g_7 = g_5 \cdot r^2 = -96 \cdot 4 = -384$.

::mc TH
Let $f(x) = e^{2x}$ and $g(x) = \ln x + 1$ for $x > 0$. Which of the following is equivalent to $f(g(x))$?
A. $2x + 1$
B. $x^2 + e^2$
C. $e^2 x^2$
D. $2ex$
::key C
$f(g(x)) = e^{2(\ln x + 1)} = e^{2\ln x} \cdot e^2 = e^2 x^2$.

::mc TH
What is the value of $\log_2 48 - \log_2 3$?
A. $4$
B. $\log_2 45$
C. $16$
D. $3$
::key A
$\log_2 48 - \log_2 3 = \log_2 16 = 4$.

::mc VD
What are all solutions of $\log_3(x + 1) + \log_3(x - 1) = 1$?
A. $x = -2$ and $x = 2$
B. $x = \dfrac{3}{2}$
C. $x = 2$ only
D. $x = \sqrt{10}$
::key C
$\log_3\big((x+1)(x-1)\big) = 1$ gives $x^2 - 1 = 3$, so $x = \pm 2$; $x = -2$ makes the arguments negative, so only $x = 2$.

::mc TH
Let $f(x) = 3 + \ln(x - 2)$ for $x > 2$. Which of the following is $f^{-1}(x)$?
A. $e^{x-3} + 2$
B. $e^{x-2} + 3$
C. $e^{x+3} - 2$
D. $\dfrac{1}{3 + \ln(x - 2)}$
::key A
Solve $x = 3 + \ln(y - 2)$: $y - 2 = e^{x-3}$, so $f^{-1}(x) = e^{x-3} + 2$.

::mc VD
For a set of data, the points $(x, \log_{10} y)$ lie exactly on the line $\log_{10} y = 0.5x + 1$. Which of the following expresses $y$ as a function of $x$?
A. $y = \sqrt{10} \cdot 10^x$
B. $y = 10\,(0.5)^x$
C. $y = 10\,\left(\sqrt{10}\right)^x$
D. $y = e\,\left(e^{0.5}\right)^x$
::key C
$y = 10^{0.5x + 1} = 10 \cdot (10^{0.5})^x = 10\left(\sqrt{10}\right)^x$.

::mc VD
The number of members of a hiking club is modelled by $M(t) = 500(1.04)^t$, where $t$ is measured in years. Which expression gives the growth factor of $M$ per month?
A. $(1.04)^{1/12}$
B. $1 + \dfrac{0.04}{12}$
C. $(1.04)^{12}$
D. $\dfrac{1.04}{12}$
::key A
A yearly factor of 1.04 spread over 12 equal months gives a monthly factor $b$ with $b^{12} = 1.04$, so $b = (1.04)^{1/12}$.

::mc TH
Let $g(x) = \log_2(x + 4) - 1$. What is the $x$-intercept of the graph of $g$?
A. $x = -2$
B. $x = -3$
C. $x = -4$
D. $x = 0$
::key A
$\log_2(x + 4) = 1$ gives $x + 4 = 2$, so $x = -2$.

::mc VD
An exponential function $f$ satisfies $f(0) = 80$ and $f(2) = 20$. What is $f(5)$?
A. $-70$
B. $5$
C. $2.5$
D. $1.25$
::key C
$b^2 = \dfrac{20}{80} = \dfrac14$, so $b = \dfrac12$ and $f(5) = 80\left(\dfrac12\right)^5 = 2.5$.

::mc TH
What is the exact value of $\cos\left(\dfrac{5\pi}{3}\right) + \tan\left(\dfrac{3\pi}{4}\right)$?
A. $\dfrac{3}{2}$
B. $\dfrac{\sqrt{3} - 2}{2}$
C. $-\dfrac{3}{2}$
D. $-\dfrac{1}{2}$
::key D
$\cos\dfrac{5\pi}{3} = \dfrac12$ and $\tan\dfrac{3\pi}{4} = -1$, so the sum is $-\dfrac12$.

::mc TH
An angle $\theta$ in standard position has its terminal ray passing through the point $(-5, 12)$. What is $\sec\theta$?
A. $\dfrac{13}{12}$
B. $-\dfrac{5}{13}$
C. $-\dfrac{12}{5}$
D. $-\dfrac{13}{5}$
::key D
$r = \sqrt{(-5)^2 + 12^2} = 13$, so $\sec\theta = \dfrac{r}{x} = -\dfrac{13}{5}$.

::mc TH
What are the period and the range of $y = 3\sin(4x - \pi) + 2$?
A. Period $\dfrac{\pi}{2}$; range $[-3, 3]$
B. Period $8\pi$; range $[-1, 5]$
C. Period $\dfrac{\pi}{2}$; range $[-1, 5]$
D. Period $2\pi$; range $[-1, 5]$
::key C
Period $\dfrac{2\pi}{4} = \dfrac{\pi}{2}$; amplitude 3 about the midline $y = 2$ gives range $[-1, 5]$.

::mc VD
A sinusoidal function has a maximum at $(1, 9)$, and its next minimum is at $(4, 1)$. Which of the following could define the function?
A. $y = 4\cos\left(\dfrac{\pi}{6}(x - 1)\right) + 5$
B. $y = 4\cos\left(\dfrac{\pi}{3}(x - 1)\right) + 5$
C. $y = 8\cos\left(\dfrac{\pi}{3}(x - 1)\right) + 5$
D. $y = 4\cos\left(\dfrac{\pi}{3}(x + 1)\right) + 5$
::key B
Amplitude $\dfrac{9 - 1}{2} = 4$, midline $y = 5$, half a period is $4 - 1 = 3$, so period 6 and $b = \dfrac{2\pi}{6} = \dfrac{\pi}{3}$; a cosine with a maximum at $x = 1$ is shifted right 1.

::mc TH
What is the value of $\arcsin\left(\sin\dfrac{5\pi}{6}\right)$?
A. $\dfrac{5\pi}{6}$
B. $-\dfrac{\pi}{6}$
C. $\dfrac{1}{2}$
D. $\dfrac{\pi}{6}$
::key D
$\sin\dfrac{5\pi}{6} = \dfrac12$, and $\arcsin$ returns an angle in $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$, so the answer is $\dfrac{\pi}{6}$.

::mc TH
What are all solutions of $2\cos x + \sqrt{3} = 0$ on the interval $0 \le x < 2\pi$?
A. $x = \dfrac{\pi}{6}$ and $x = \dfrac{11\pi}{6}$
B. $x = \dfrac{5\pi}{6}$ and $x = \dfrac{7\pi}{6}$
C. $x = \dfrac{2\pi}{3}$ and $x = \dfrac{4\pi}{3}$
D. $x = \dfrac{7\pi}{6}$ and $x = \dfrac{11\pi}{6}$
::key B
$\cos x = -\dfrac{\sqrt3}{2}$ in Quadrants II and III: $x = \dfrac{5\pi}{6}, \dfrac{7\pi}{6}$.

::mc TH
A point has polar coordinates $(r, \theta) = \left(4, \dfrac{2\pi}{3}\right)$. What are its rectangular coordinates?
A. $\left(2\sqrt{3}, -2\right)$
B. $\left(-2, 2\sqrt{3}\right)$
C. $\left(-2\sqrt{3}, 2\right)$
D. $\left(2, 2\sqrt{3}\right)$
::key B
$x = 4\cos\dfrac{2\pi}{3} = -2$, $y = 4\sin\dfrac{2\pi}{3} = 2\sqrt3$.

::mc VDC
Consider the polar function $r = 2 - 4\sin\theta$. Which of the following is true on the interval $\dfrac{\pi}{6} < \theta < \dfrac{\pi}{2}$?
A. $r$ is positive and increasing, so the distance between the point $(r, \theta)$ and the origin is increasing.
B. $r$ is negative and decreasing, so the distance between the point $(r, \theta)$ and the origin is decreasing.
C. $r$ is positive and decreasing, so the distance between the point $(r, \theta)$ and the origin is decreasing.
D. $r$ is negative and decreasing, so the distance between the point $(r, \theta)$ and the origin is increasing.
::key D
$r\left(\tfrac{\pi}{6}\right) = 0$ and $r\left(\tfrac{\pi}{2}\right) = -2$; $\sin\theta$ increases so $r$ decreases and is negative, which means $|r|$, the distance from the origin, increases.

::mc VD
If $\sin\theta = \dfrac{3}{5}$ and $\dfrac{\pi}{2} < \theta < \pi$, what is $\sin(2\theta)$?
A. $\dfrac{24}{25}$
B. $\dfrac{6}{5}$
C. $-\dfrac{24}{25}$
D. $\dfrac{7}{25}$
::key C
$\cos\theta = -\dfrac45$ in Quadrant II, so $\sin 2\theta = 2\left(\dfrac35\right)\left(-\dfrac45\right) = -\dfrac{24}{25}$.

::mc VD
Where does the graph of $y = \tan(2x)$ have vertical asymptotes? ($k$ is any integer.)
A. $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$
B. $x = \dfrac{\pi}{2} + k\pi$
C. $x = \dfrac{k\pi}{2}$
D. $x = \dfrac{\pi}{4} + k\pi$
::key A
$\tan(2x)$ is undefined where $\cos(2x) = 0$: $2x = \dfrac{\pi}{2} + k\pi$, so $x = \dfrac{\pi}{4} + \dfrac{k\pi}{2}$.
:::

## Section I, Part B: graphing calculator

:::quiz test
::from 30
::mc VD
The graphs of $f(x) = x^3 - 4x + 1$ and $g(x) = 0.5x + 2.4$ intersect at three points. What is the greatest $x$-coordinate of these points of intersection?
A. $2.262$
B. $-1.944$
C. $-0.318$
D. $1.155$
::key A
Solve $x^3 - 4.5x - 1.4 = 0$ (or intersect the graphs); the solutions are $x \approx -1.944, -0.318, 2.262$, and the greatest is $2.262$.

::mc VD
A driver records the fuel efficiency $E$, in kilometres per litre, of a car at several constant speeds $s$, in kilometres per hour.

| $s$ (km/h) | 40 | 60 | 80 | 100 | 120 |
|---|---|---|---|---|---|
| $E$ (km/L) | 14.2 | 17.1 | 18.0 | 16.6 | 13.6 |

Using a quadratic regression model for $E$ as a function of $s$, what is the predicted fuel efficiency at a speed of 95 km/h?
A. $15.772$
B. $16.950$
C. $16.600$
D. $17.220$
::key D
Quadratic regression gives $E \approx -0.0025179s^2 + 0.394357s + 2.48$; at $s = 95$, $E \approx 17.220$ km/L.

::mc VDC
An open-top box is made from a 16 cm by 24 cm sheet of card by cutting a square of side $x$ cm from each corner and folding up the sides. The volume of the box is $V(x) = x(16 - 2x)(24 - 2x)$ cubic centimetres for $0 < x < 8$. What is the maximum possible volume of the box?
A. $540.829$
B. $3.139$
C. $512.000$
D. $1081.657$
::key A
The maximum of $V$ on $0 < x < 8$ occurs at $x \approx 3.139$, where $V \approx 540.829$ cm³ (choice B is the $x$-value, not the volume; D comes from using $x(16 - x)(24 - x)$, cutting only one side of each dimension).

::mc VD
Let $p(x) = 0.5x^4 - 2x^3 + x + 3$. On the interval $1 < x < 4$, $p$ has exactly one relative minimum. What is the $x$-coordinate of this relative minimum?
A. $2.942$
B. $2.000$
C. $3.743$
D. $0.442$
::key A
$p'(x) = 2x^3 - 6x^2 + 1 = 0$ at $x \approx 2.942$ in $(1, 4)$ (or use the calculator's minimum feature); $p$ changes from decreasing to increasing there.

::mc VD
A lab technician counts the number of bacteria colonies $N$ on a plate $t$ hours after the start of an experiment.

| $t$ (hours) | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| $N$ | 160 | 240 | 360 | 540 | 810 |

Using an exponential regression model $N = a \cdot b^t$ fitted to all five data points, what is the predicted number of colonies at $t = 9$?
A. $822.000$
B. $992.043$
C. $1012.500$
D. $955.571$
::key B
The data lie exactly on an exponential curve (each count is 1.5 times the one 2 hours earlier), so exponential regression gives $a = 160$ and $b = \sqrt{1.5} \approx 1.2247$; $N(9) = 160\,(1.5)^{4.5} \approx 992.043$. (A is the linear regression prediction, C assumes linear growth from $t = 8$ to $t = 10$, and D is the quadratic regression prediction.)

::mc VD
What is the solution of $e^{0.3x} = 5 - x$?
A. $5.365$
B. $2.731$
C. $2.269$
D. $1.609$
::key B
Intersect $y = e^{0.3x}$ and $y = 5 - x$: $x \approx 2.731$ (C is the $y$-coordinate of the intersection).

::mc VD
The amount of a medicine in a patient's bloodstream decreases by 6% each hour. After how many hours will 25% of the original amount remain?
A. $12.500$
B. $23.105$
C. $11.202$
D. $22.405$
::key D
$0.94^t = 0.25$, so $t = \dfrac{\ln 0.25}{\ln 0.94} \approx 22.405$ hours.

::mc VD
The loudness of a sound, in decibels, is $L = 10\log_{10}\left(\dfrac{I}{I_0}\right)$, where $I$ is the intensity of the sound and $I_0$ is a fixed reference intensity. If the intensity of a sound is multiplied by 3.5, by how many decibels does its loudness increase?
A. $35.000$
B. $12.528$
C. $5.441$
D. $0.544$
::key C
The new level minus the old level is $10\log_{10}(3.5) \approx 5.441$ dB.

::mc VDC
The number of hours of daylight in a certain city on day $t$ of the year is modelled by $D(t) = 2.7\sin\left(\dfrac{2\pi}{365}(t - 80)\right) + 12.1$ for $0 \le t \le 365$. What is the least value of $t$ for which $D(t) = 14$?
A. $45.346$
B. $217.154$
C. $171.250$
D. $125.346$
::key D
$\sin\left(\dfrac{2\pi}{365}(t - 80)\right) = \dfrac{1.9}{2.7}$; the first solution is $t = 80 + \dfrac{365}{2\pi}\arcsin\left(\dfrac{1.9}{2.7}\right) \approx 125.346$ (the second is $217.154$).

::mc VD
On the interval $0 < x < \pi$, the graphs of $y = 3\sin(2x)$ and $y = x - 1$ intersect at exactly one point. What is the $x$-coordinate of this point?
A. $0.207$
B. $1.167$
C. $1.000$
D. $1.489$
::key D
Graph both in radian mode and intersect: $x \approx 1.489$ (A and B solve $3\sin 2x = x + 1$ instead).

::mc VD
A kite is flown on a straight, taut string 60 metres long. The kite is 42 metres higher than the hand holding the string. What is the angle of elevation of the string, in radians?
A. $0.795$
B. $0.611$
C. $0.775$
D. $44.427$
::key C
$\sin\theta = \dfrac{42}{60} = 0.7$, so $\theta = \arcsin 0.7 \approx 0.775$ radians (D is the angle in degrees).

::mc VDC
Consider the polar function $r = 1 + 3\sin\theta$. What is the average rate of change of $r$ with respect to $\theta$ over the interval $\dfrac{\pi}{6} \le \theta \le \dfrac{\pi}{2}$?
A. $1.500$
B. $1.432$
C. $0.698$
D. $2.865$
::key B
$r\left(\tfrac{\pi}{2}\right) = 4$, $r\left(\tfrac{\pi}{6}\right) = 2.5$; $\dfrac{4 - 2.5}{\pi/3} = \dfrac{4.5}{\pi} \approx 1.432$.

::mc VD
The height, in centimetres, of a weight bouncing on a spring is modelled by $h(t) = 5\cos(0.8t) + 7$, where $t$ is in seconds. What is the average rate of change of $h$ over the interval $1 \le t \le 3$, in centimetres per second?
A. $-7.171$
B. $3.585$
C. $-0.002$
D. $-3.585$
::key D
$\dfrac{h(3) - h(1)}{3 - 1} = \dfrac{5\cos 2.4 - 5\cos 0.8}{2} \approx -3.585$ cm/s (C comes from degree mode).
:::

## Section II: free response

Write your answers on paper, then open the solution and tick the points your paper has earned. Each exercise is worth 6 points, so the section is out of 24.

<div class="frq-total"></div>

### Part A: graphing calculator (35 minutes)

:::exercise Function concepts (6 points)
The function $f$ is given by
$$f(x) = \frac{2x^2 - 8}{x^2 - x - 6}.$$
The function $g$ is decreasing and defined for all real numbers. Selected values of $g$ are shown in the table.

| $x$ | $-2$ | $-1$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| $g(x)$ | 7 | 5 | 4 | 1 | 0 | $-2$ | $-5$ |

(A) (i) Find the value of $f(g(2))$, or indicate that it is not defined.

(ii) Find the value of $g^{-1}(f(4))$, or indicate that it is not defined.

(B) (i) Find all real zeros of $f$ and all values of $x$ at which the graph of $f$ has a vertical asymptote. Give a reason for your answers.

(ii) The graph of $f$ has a hole at $x = -2$. Write a limit expression that gives the $y$-coordinate of the hole, and find the coordinates of the hole.

(C) (i) Find the average rate of change of $g$ over the interval $-1 \le x \le 3$. Show the work that leads to your answer.

(ii) Describe the end behaviour of $f$ using limit notation, and describe the behaviour of $f$ to the right of $x = 3$ using limit notation. Give a reason for each answer.

::hint
- Composition works from the inside out: read $g(2)$ from the table, then substitute into $f$. For $g^{-1}$, look for the input of $g$ that produces a given output.
- Factor the numerator and denominator of $f$ completely. A factor that cancels gives a hole; a factor left only in the denominator gives a vertical asymptote; a factor left only in the numerator gives a zero.
- Average rate of change is $\dfrac{g(b) - g(a)}{b - a}$.
- End behaviour of a rational function with equal degrees is the ratio of leading coefficients; near a vertical asymptote, check the sign of the simplified expression on one side.

::solution
Factor first:
$$f(x) = \frac{2(x-2)(x+2)}{(x-3)(x+2)} = \frac{2(x-2)}{x-3}, \quad x \ne -2.$$

**(A)(i)** $g(2) = 0$, so $f(g(2)) = f(0) = \dfrac{2(0)^2 - 8}{0^2 - 0 - 6} = \dfrac{-8}{-6} = \dfrac{4}{3}$.

**(A)(ii)** $f(4) = \dfrac{2(16) - 8}{16 - 4 - 6} = \dfrac{24}{6} = 4$. From the table, $g(0) = 4$, and since $g$ is decreasing it is one-to-one, so $g^{-1}(4) = 0$. Therefore $g^{-1}(f(4)) = 0$.

**(B)(i)** Zero: $x = 2$, because the factor $x - 2$ makes the numerator 0 and does not make the denominator 0. ($x = -2$ is not a zero because it also makes the denominator 0.)
Vertical asymptote: $x = 3$, because the factor $x - 3$ makes the denominator 0 and does not cancel with a factor of the numerator.

**(B)(ii)** The $y$-coordinate of the hole is
$$\lim_{x \to -2} f(x) = \lim_{x \to -2} \frac{2(x-2)}{x-3} = \frac{2(-4)}{-5} = \frac{8}{5}.$$
The hole is at $\left(-2, \dfrac{8}{5}\right)$.

**(C)(i)**
$$\frac{g(3) - g(-1)}{3 - (-1)} = \frac{-2 - 5}{4} = -\frac{7}{4}.$$

**(C)(ii)** The numerator and denominator of $f$ both have degree 2, with leading coefficients 2 and 1, so
$$\lim_{x \to \infty} f(x) = 2 \quad \text{and} \quad \lim_{x \to -\infty} f(x) = 2.$$
(The graph has horizontal asymptote $y = 2$.) For $x$ slightly greater than 3, $\dfrac{2(x-2)}{x-3}$ has numerator near $2$ (positive) and denominator a small positive number, so
$$\lim_{x \to 3^+} f(x) = \infty.$$

**Answer:** (A) $\tfrac43$; $0$. (B) zero $x = 2$, vertical asymptote $x = 3$; hole $\left(-2, \tfrac85\right)$. (C) $-\tfrac74$; $\lim_{x\to\pm\infty} f(x) = 2$, $\lim_{x\to 3^+} f(x) = \infty$.
:::

:::rubric
- | **(A)(i)** $\dfrac{4}{3}$ with $g(2) = 0$ shown or clearly used.
- | **(A)(ii)** $0$, with $f(4) = 4$ shown. An answer of 0 with no supporting work does not earn the point.
- | **(B)(i)** zero $x = 2$ and vertical asymptote $x = 3$, both with a reason based on the factors. Listing $x = -2$ as a zero or an asymptote does not earn the point.
- | **(B)(ii)** a correct limit expression ($\lim_{x \to -2} f(x)$) and the point $\left(-2, \tfrac{8}{5}\right)$.
- | **(C)(i)** $-\dfrac{7}{4}$ with the difference quotient shown.
- | **(C)(ii)** both $\lim_{x \to \pm\infty} f(x) = 2$ (at least $x \to \infty$) and $\lim_{x \to 3^+} f(x) = \infty$, with reasons (degrees/leading coefficients; sign of numerator and denominator). Correct limits written without limit notation do not earn the point.
:::

:::exercise Modelling a non-periodic context (6 points)
A cup of tea is left to cool in a room where the temperature stays at 22 °C. The temperature of the tea, in degrees Celsius, is measured at several times $t$, in minutes, after it is poured.

| $t$ (minutes) | 0 | 5 | 10 | 20 |
|---|---|---|---|---|
| Temperature (°C) | 90 | 74.8 | 62.5 | 46.6 |

The temperature of the tea is modelled by $T(t) = a \cdot b^t + c$, where $c = 22$ is the room temperature.

(A) (i) Use the data at $t = 0$ to find the value of $a$. Explain what $a$ represents in the context of the problem.

(ii) Use the data at $t = 0$ and $t = 10$ to find the value of $b$. Give your answer to 3 decimal places.

(B) (i) Use the model to estimate the temperature of the tea at $t = 30$ minutes.

(ii) The table below shows the values of $\ln(\text{temperature} - 22)$ for the data, rounded to 3 decimal places.

| $t$ | 0 | 5 | 10 | 20 |
|---|---|---|---|---|
| $\ln(\text{temperature} - 22)$ | 4.220 | 3.967 | 3.701 | 3.203 |

Explain how these values support using a model of the form $T(t) = a \cdot b^t + 22$.

(C) (i) The tea is comfortable to drink when its temperature is 50 °C. Use the model to find the time at which the tea reaches 50 °C.

(ii) Use limit notation to describe what the model predicts for the temperature of the tea in the long run. Give one reason why the model may not be accurate for some times or situations.

::hint
- In $T(t) = a b^t + c$, the value at $t = 0$ is $a + c$, and $c$ is the horizontal asymptote.
- To find $b$, substitute a second data point, subtract $c$, divide by $a$, then take a root.
- A model $y - c = a b^t$ means $\ln(y - c) = \ln a + t\ln b$, which is linear in $t$. So if $\ln(\text{temperature} - 22)$ changes at a roughly constant rate, an exponential model for the difference fits.
- Solve $T(t) = 50$ with logarithms or by intersecting graphs on the calculator.

::solution
**(A)(i)** $T(0) = a b^0 + 22 = a + 22 = 90$, so $a = 68$. In context, $a$ is the initial difference between the tea's temperature and the room's temperature: the tea starts 68 °C warmer than the room.

**(A)(ii)** $T(10) = 68 b^{10} + 22 = 62.5$, so $b^{10} = \dfrac{40.5}{68}$ and
$$b = \left(\frac{40.5}{68}\right)^{1/10} \approx 0.949.$$
(Unrounded, $b \approx 0.949499$.)

**(B)(i)** $T(30) = 68 b^{30} + 22 \approx 36.366$, so about $36.4$ °C. (Using the rounded value $b = 0.949$ gives about $36.1$ °C, which is also acceptable.)

**(B)(ii)** The average rates of change of $\ln(\text{temperature} - 22)$ between consecutive data points are
$$\frac{3.967 - 4.220}{5} \approx -0.051, \quad \frac{3.701 - 3.967}{5} \approx -0.053, \quad \frac{3.203 - 3.701}{10} \approx -0.050.$$
These are approximately equal, so the points $(t, \ln(\text{temperature} - 22))$ are close to a line. A linear relationship between $t$ and $\ln(T - 22)$ means $T - 22$ is approximately an exponential function of $t$, so $T(t) = a b^t + 22$ is appropriate. (The slope is about $\ln b$; $e^{-0.051} \approx 0.95$, consistent with part (A)(ii).)

**(C)(i)** Solve $68 b^t + 22 = 50$: $b^t = \dfrac{28}{68}$, so
$$t = \frac{\ln(28/68)}{\ln b} \approx 17.123 \text{ minutes}.$$
The tea reaches 50 °C about 17.1 minutes after it is poured. (With $b = 0.949$ the answer is about $16.95$ minutes, also acceptable.)

**(C)(ii)** Since $0 < b < 1$, $b^t \to 0$ as $t \to \infty$, so
$$\lim_{t \to \infty} T(t) = 22.$$
In the long run the model predicts the tea's temperature approaches the room temperature of 22 °C. A limitation: the model assumes the room temperature stays exactly 22 °C and nothing is done to the tea; if milk is added, the cup is covered or the room warms up, the model would no longer be accurate. (Other acceptable limitations: the model is based on only a few measurements, with $b$ found from just two of them, so predictions far beyond 20 minutes are less reliable; the model is not meaningful for $t < 0$, before the tea is poured.)

**Answer:** (A) $a = 68$; $b \approx 0.949$. (B) $T(30) \approx 36.4$ °C; the $\ln$ values are nearly linear in $t$. (C) about 17.1 minutes; $\lim_{t\to\infty} T(t) = 22$, with a limitation such as changing room temperature.
:::

:::rubric
- | **(A)(i)** $a = 68$ with a correct interpretation as the initial temperature difference between the tea and the room (in °C). "$a$ is the starting temperature" does not earn the point.
- | **(A)(ii)** $b \approx 0.949$ (or $0.950$) with work that uses $T(10) = 62.5$.
- | **(B)(i)** about $36.4$ °C (accept $36.1$ to $36.6$ consistent with the student's $b$).
- | **(B)(ii)** states that the $\ln$ values change at an approximately constant rate (or are approximately linear in $t$), supported by at least two rates or a description of the pattern, and connects this to an exponential model for temperature $- 22$.
- | **(C)(i)** about $17.1$ minutes (accept $16.9$ to $17.3$ consistent with the student's $b$), with a correct equation or method shown.
- | **(C)(ii)** $\lim_{t \to \infty} T(t) = 22$ with interpretation **and** one reasonable limitation in context. Both are needed.
:::

### Part B: no calculator (35 minutes)

:::exercise Modelling a periodic context (6 points)
A Ferris wheel has a diameter of 40 metres, and its centre is 25 metres above the ground. The wheel turns at a constant speed and completes one revolution every 12 minutes. A rider boards at the lowest point of the wheel at time $t = 0$ minutes. The rider's height above the ground, in metres, is modelled by a sinusoidal function $h$.

(A) (i) Find the amplitude of $h$ and the equation of the midline of the graph of $h$.

(ii) Find the period of $h$, and find the times $t$, for $0 \le t \le 12$, at which the rider is at the highest point of the wheel.

(B) (i) Write an expression for $h(t)$ in the form $h(t) = a\sin\big(b(t + c)\big) + d$.

(ii) Use your model to find the rider's height at $t = 2$ minutes.

(C) (i) On the interval $3 < t < 6$, is $h$ increasing or decreasing? Is the rate of change of $h$ increasing or decreasing on this interval? Give a reason for your answers.

(ii) Find all times $t$, for $0 \le t \le 12$, at which the rider is exactly 35 metres above the ground.

::hint
- Amplitude is the radius of the wheel; the midline is the height of the centre.
- Period is the time for one revolution, and $b = \dfrac{2\pi}{\text{period}}$.
- A sine function starts at the midline going up. The rider is at the midline going up a quarter of a period after boarding at the bottom, which gives the horizontal shift.
- Sketch one cycle and mark the bottom, midline, top: concavity changes at the midline crossings.

::solution
**(A)(i)** The amplitude is the radius: $\dfrac{40}{2} = 20$ metres. The midline is the height of the centre: $y = 25$.

**(A)(ii)** The period is $12$ minutes. The rider starts at the lowest point, so the highest point is reached half a revolution later, at $t = 6$ minutes (the only such time in $0 \le t \le 12$).

**(B)(i)** $b = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$. The rider is at the bottom (5 m) at $t = 0$, at the midline going up at $t = 3$, at the top (45 m) at $t = 6$. A sine function with no shift is at the midline going up at $t = 0$, so shift right 3:
$$h(t) = 20\sin\left(\frac{\pi}{6}(t - 3)\right) + 25.$$
(Equivalently $h(t) = 25 - 20\cos\left(\dfrac{\pi}{6}t\right)$.)

**(B)(ii)**
$$h(2) = 20\sin\left(\frac{\pi}{6}(-1)\right) + 25 = 20\left(-\frac12\right) + 25 = 15 \text{ metres}.$$

**(C)(i)** On $3 < t < 6$, the rider moves from the midline (25 m) up to the top (45 m), so $h$ is **increasing**. The graph of $h$ is concave down between the midline crossing at $t = 3$ and the maximum at $t = 6$, so the rate of change of $h$ is **decreasing** (the rider rises more and more slowly as they approach the top).

**(C)(ii)** Set $25 - 20\cos\left(\dfrac{\pi}{6}t\right) = 35$: $\cos\left(\dfrac{\pi}{6}t\right) = -\dfrac12$. For $0 \le \dfrac{\pi}{6}t \le 2\pi$, $\dfrac{\pi}{6}t = \dfrac{2\pi}{3}$ or $\dfrac{4\pi}{3}$, so $t = 4$ or $t = 8$ minutes.

**Answer:** (A) amplitude 20, midline $y = 25$; period 12, top at $t = 6$. (B) $h(t) = 20\sin\left(\tfrac{\pi}{6}(t-3)\right) + 25$; $h(2) = 15$ m. (C) increasing, rate of change decreasing; $t = 4$ and $t = 8$.
:::

:::rubric
- | **(A)(i)** amplitude 20 **and** midline $y = 25$ (or $h = 25$).
- | **(A)(ii)** period 12 **and** $t = 6$.
- | **(B)(i)** a correct sine expression, e.g. $20\sin\left(\tfrac{\pi}{6}(t - 3)\right) + 25$; equivalent forms such as $20\sin\left(\tfrac{\pi}{6}(t + 9)\right) + 25$ or $-20\sin\left(\tfrac{\pi}{6}(t + 3)\right) + 25$ also earn the point.
- | **(B)(ii)** $15$ metres, consistent with the student's model from (B)(i).
- | **(C)(i)** increasing **and** rate of change decreasing, with a reason (moving from midline to maximum; concave down).
- | **(C)(ii)** $t = 4$ and $t = 8$, with supporting work. One correct time only does not earn the point.
:::

:::exercise Symbolic manipulations (6 points)
(A) (i) Solve $5^{x+1} = 3^{2x}$ for $x$. Give an exact answer in terms of natural logarithms.

(ii) For $x > 0$, rewrite $2\log_3 x - \log_3(9x)$ as an expression of the form $a + b\log_3 x$, where $a$ and $b$ are constants.

(B) (i) Solve $2\sin^2 x = 3\cos x + 3$ for all $x$ in the interval $0 \le x < 2\pi$.

(ii) Rewrite $\sin\left(x + \dfrac{\pi}{3}\right) + \sin\left(x - \dfrac{\pi}{3}\right)$ as a single trigonometric expression in terms of $\sin x$ only.

(C) Let $k(x) = \dfrac{\log_2(6 - x)}{x^2 - 9}$.

(i) Find the domain of $k$.

(ii) Find all zeros of $k$, and find the values of $x$ at which the graph of $k$ has a vertical asymptote.

::hint
- With different bases, take the natural logarithm of both sides and use $\ln(m^n) = n\ln m$; then collect the $x$-terms.
- Use $n\log_b m = \log_b m^n$ and $\log_b m - \log_b n = \log_b \dfrac{m}{n}$, then split the result.
- Replace $\sin^2 x$ with $1 - \cos^2 x$ to get a quadratic in $\cos x$.
- Use $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$.
- A logarithm needs a positive argument; a fraction needs a non-zero denominator.

::solution
**(A)(i)** Take $\ln$ of both sides: $(x + 1)\ln 5 = 2x\ln 3$. Then $x\ln 5 + \ln 5 = 2x\ln 3$, so $\ln 5 = x(2\ln 3 - \ln 5)$ and
$$x = \frac{\ln 5}{2\ln 3 - \ln 5} = \frac{\ln 5}{\ln(9/5)}.$$
(Approximately $2.738$, but the exact form is required.)

**(A)(ii)**
$$2\log_3 x - \log_3(9x) = \log_3 x^2 - \log_3(9x) = \log_3\frac{x^2}{9x} = \log_3\frac{x}{9} = \log_3 x - \log_3 9 = -2 + \log_3 x.$$
So $a = -2$ and $b = 1$.

**(B)(i)** Substitute $\sin^2 x = 1 - \cos^2 x$:
$$2 - 2\cos^2 x = 3\cos x + 3 \;\Longrightarrow\; 2\cos^2 x + 3\cos x + 1 = 0 \;\Longrightarrow\; (2\cos x + 1)(\cos x + 1) = 0.$$
So $\cos x = -\dfrac12$ or $\cos x = -1$. On $0 \le x < 2\pi$: $x = \dfrac{2\pi}{3}, \dfrac{4\pi}{3}$ from the first, and $x = \pi$ from the second. The solutions are $x = \dfrac{2\pi}{3}, \pi, \dfrac{4\pi}{3}$.

**(B)(ii)**
$$\sin\left(x + \frac{\pi}{3}\right) + \sin\left(x - \frac{\pi}{3}\right) = \left(\sin x\cos\frac{\pi}{3} + \cos x\sin\frac{\pi}{3}\right) + \left(\sin x\cos\frac{\pi}{3} - \cos x\sin\frac{\pi}{3}\right) = 2\sin x\cos\frac{\pi}{3} = 2\sin x\cdot\frac12 = \sin x.$$

**(C)(i)** The logarithm requires $6 - x > 0$, so $x < 6$. The denominator requires $x^2 - 9 \ne 0$, so $x \ne 3$ and $x \ne -3$. The domain is
$$(-\infty, -3) \cup (-3, 3) \cup (3, 6).$$

**(C)(ii)** Zeros: the numerator is zero when $\log_2(6 - x) = 0$, that is $6 - x = 1$, so $x = 5$. This is in the domain and the denominator is $16 \ne 0$ there, so $x = 5$ is the only zero.
Vertical asymptotes: at $x = -3$ and $x = 3$ the denominator is 0 while the numerator is $\log_2 9 \ne 0$ and $\log_2 3 \ne 0$, so the graph has vertical asymptotes at $x = -3$ and $x = 3$. (As $x \to 6^-$, $\log_2(6 - x) \to -\infty$ while the denominator approaches 27, so the graph also has a vertical asymptote at $x = 6$.)

**Answer:** (A) $x = \dfrac{\ln 5}{2\ln 3 - \ln 5}$; $-2 + \log_3 x$. (B) $x = \dfrac{2\pi}{3}, \pi, \dfrac{4\pi}{3}$; $\sin x$. (C) $(-\infty,-3)\cup(-3,3)\cup(3,6)$; zero $x = 5$, vertical asymptotes $x = \pm 3$ (and $x = 6$).
:::

:::rubric
- | **(A)(i)** $x = \dfrac{\ln 5}{2\ln 3 - \ln 5}$ or an equivalent exact form, with logarithm work shown. A decimal only does not earn the point.
- | **(A)(ii)** $-2 + \log_3 x$ (that is, $a = -2$, $b = 1$), with correct use of log properties.
- | **(B)(i)** all three solutions $\dfrac{2\pi}{3}, \pi, \dfrac{4\pi}{3}$ and no extra values, with the Pythagorean identity used to form a quadratic in $\cos x$.
- | **(B)(ii)** $\sin x$, with the sum and difference identities shown.
- | **(C)(i)** the correct domain (in interval or inequality notation) excluding both $x = 3$ and $x = -3$ and restricted to $x < 6$.
- | **(C)(ii)** zero $x = 5$ **and** vertical asymptotes at $x = -3$ and $x = 3$ (mentioning $x = 6$ as well is correct but not required).
:::

## Which lesson each question comes from

| Question | Topic | Lesson |
|---|---|---|
| 1 | Average rate of change of a polynomial | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 2 | End behaviour of a polynomial | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 3 | Holes and vertical asymptotes of a rational function | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 4 | Limit at infinity of a rational function | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 5 | Transformations of a point | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 6 | Polynomial inequality | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 7 | Concavity from rates of change in a table | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 8 | Complex zeros and building a polynomial | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 9 | Slant asymptote by polynomial division | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 10 | Arithmetic sequence | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 11 | Geometric sequence | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 12 | Composition of exponential and logarithmic functions | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 13 | Logarithm properties | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 14 | Logarithmic equation, extraneous solution | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 15 | Inverse of a logarithmic function | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 16 | Semi-log linear model | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 17 | Equivalent exponential forms (monthly factor) | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 18 | Graph of a logarithmic function | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 19 | Exponential function from two values | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 20 | Exact trig values | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 21 | Trig ratios from a point on the terminal ray | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 22 | Period and range of a sinusoid | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 23 | Sinusoid from a maximum and minimum | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 24 | Inverse sine and its range | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 25 | Solving a trig equation | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 26 | Polar to rectangular coordinates | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 27 | Polar function: sign of $r$ and distance from origin | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 28 | Double-angle identity | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 29 | Tangent function asymptotes | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 30 | Intersection of polynomial and line (calculator) | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 31 | Quadratic regression model | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations) |
| 32 | Polynomial model, maximum volume | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 33 | Relative minimum of a polynomial | [Rates of change and polynomial functions](lesson:apprecalc-rates-polynomials) |
| 34 | Exponential regression | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 35 | Exponential equation by graphing | [Sequences and exponential functions](lesson:apprecalc-sequences-exponentials) |
| 36 | Exponential decay, solving with logarithms | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 37 | Logarithmic scale (decibels) | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog) |
| 38 | Sinusoidal model (daylight) | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| 39 | Trig equation by graphing | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 40 | Inverse trig in context | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 41 | Average rate of change of a polar function | [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar) |
| 42 | Average rate of change of a sinusoid | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling) |
| FRQ 1 | Function concepts: composition, inverse from table, zeros, asymptotes, hole, end behaviour | [Rational functions, transformations and modelling](lesson:apprecalc-rational-transformations), [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| FRQ 2 | Non-periodic modelling: Newton-style cooling, semi-log check | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| FRQ 3 | Periodic modelling: Ferris wheel | [Trigonometric functions and periodic models](lesson:apprecalc-trig-functions-modelling), [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
| FRQ 4 | Symbolic manipulation: exponential/log equations, trig identities, domain | [Inverses, logarithms and semi-log plots](lesson:apprecalc-logarithms-semilog), [Trigonometric equations and polar functions](lesson:apprecalc-trig-equations-polar), [The four free-response types and how to score](lesson:apprecalc-frq-strategies) |
