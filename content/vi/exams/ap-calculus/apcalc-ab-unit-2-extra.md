---
title: AP Calculus AB, Unit 2: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 2, định nghĩa đạo hàm, các quy tắc cơ bản: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 2](lesson:apcalc-ab-unit-2-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
What is the average rate of change of $f(x) = 2x^3 - x$ on the interval $[-1, 2]$?
A. $15$
B. $5$
C. $23$
D. $\dfrac{13}{3}$
::key B
$f(2) = 14$ and $f(-1) = -1$, so $\dfrac{14 - (-1)}{2 - (-1)} = \dfrac{15}{3} = 5$. Choice A forgets to divide by $3$; choice D uses $f(-1) = 1$ (sign slip); choice C is $f'(2)$.

::mc TH
What is the average rate of change of $g(x) = x^2 + \dfrac{6}{x}$ on the interval $[1, 3]$?
A. $4$
B. $-4$
C. $\dfrac{16}{3}$
D. $2$
::key D
$g(3) = 11$ and $g(1) = 7$, so $\dfrac{11 - 7}{3 - 1} = 2$. Choice A forgets to divide by $2$; choice B is $g'(1)$; choice C is $g'(3)$.

::mc TH
$$\lim_{h \to 0} \frac{\sqrt{9+h} - 3}{h}$$
is equal to
A. $\dfrac{1}{6}$
B. $\dfrac{1}{3}$
C. $0$
D. The limit does not exist.
::key A
This is $f'(9)$ for $f(x) = \sqrt{x}$: $f'(x) = \dfrac{1}{2\sqrt{x}}$, so $f'(9) = \dfrac{1}{6}$. Choice B forgets the $\frac{1}{2}$ in the power rule; choice D comes from seeing $\frac{0}{0}$ and stopping.

::mc TH
$$\lim_{h \to 0} \frac{\cos\left(\frac{\pi}{3} + h\right) - \frac{1}{2}}{h}$$
is equal to
A. $\dfrac{\sqrt{3}}{2}$
B. $\dfrac{1}{2}$
C. $-\dfrac{\sqrt{3}}{2}$
D. $0$
::key C
This is $f'\!\left(\frac{\pi}{3}\right)$ for $f(x) = \cos x$: $-\sin\frac{\pi}{3} = -\dfrac{\sqrt{3}}{2}$. Choice A uses $\frac{d}{dx}\cos x = \sin x$; choice B is $\cos\frac{\pi}{3}$.

::mc TH
If $f(x) = 4x^2 - \dfrac{6}{x^2} + 3\sqrt[3]{x}$, what is $f'(1)$?
A. $-3$
B. $15$
C. $21$
D. $23$
::key C
$f'(x) = 8x + 12x^{-3} + x^{-2/3}$, so $f'(1) = 8 + 12 + 1 = 21$. Choice A loses the sign (the derivative of $-6x^{-2}$ is $+12x^{-3}$); choice B uses $6x^{-3}$; choice D treats the derivative of $3x^{1/3}$ as $3$.

::mc TH
If $g(x) = 2x^4 + 8\sqrt{x} - \dfrac{5}{x}$, what is $g'(1)$?
A. $17$
B. $7$
C. $21$
D. $12$
::key A
$g'(x) = 8x^3 + 4x^{-1/2} + 5x^{-2}$, so $g'(1) = 8 + 4 + 5 = 17$. Choice B loses the sign of the $\frac{5}{x^2}$ term; choice C forgets the $\frac{1}{2}$ from $\sqrt{x} = x^{1/2}$; choice D drops the $-\frac{5}{x}$ term.

::mc TH
The charge of a phone battery, $B(t)$ percent, is a differentiable function of time $t$ minutes after the phone is plugged in. Selected values are shown in the table.

| $t$ (minutes) | 0 | 10 | 15 | 25 | 30 |
|---|---|---|---|---|---|
| $B(t)$ (percent) | 20 | 34 | 41 | 52 | 57 |

Using the data in the table, what is the best estimate of $B'(20)$?
A. $1.0$ percent per minute
B. $1.2$ percent per minute
C. $1.4$ percent per minute
D. $1.1$ percent per minute
::key D
$20$ lies between $15$ and $25$, so $B'(20) \approx \dfrac{52 - 41}{25 - 15} = 1.1$ percent per minute. Choice A uses $[25, 30]$, which does not contain $20$; choices B and C use wider or one-sided intervals.

::mc TH
The water level in a drainage canal, $W(t)$ feet, is a differentiable function of time $t$ hours. Selected values are shown in the table.

| $t$ (hours) | 0 | 4 | 6 | 7 | 12 |
|---|---|---|---|---|---|
| $W(t)$ (feet) | 12.0 | 10.4 | 9.2 | 8.9 | 7.4 |

Using the data in the table, what is the best estimate of $W'(5)$?
A. $0.6$ feet per hour
B. $-0.6$ feet per hour
C. $-0.5$ feet per hour
D. $-0.3$ feet per hour
::key B
$5$ lies between $4$ and $6$, so $W'(5) \approx \dfrac{9.2 - 10.4}{6 - 4} = -0.6$ feet per hour. Choice A drops the sign; choice D uses $[6, 7]$, which does not contain $5$.

::mc VD
Let $f(x) = \begin{cases} x^2 - 2x + 3, & x < 2 \\ 2x - 1, & x \ge 2 \end{cases}$. Which of the following statements is true?
A. $f$ is not continuous at $x = 2$.
B. $f$ is continuous but not differentiable at $x = 2$.
C. $f$ is differentiable at $x = 2$, and $f'(2) = 2$.
D. $f$ is differentiable at $x = 2$, and $f'(2) = 3$.
::key C
Both pieces equal $3$ at $x = 2$, so $f$ is continuous. The slope from the left is $2x - 2 = 2$ and from the right is $2$; the one-sided derivatives agree, so $f$ is differentiable and $f'(2) = 2$.

::mc VD
Let $f(x) = \begin{cases} 4 - x^2, & x \le 1 \\ 2x + 2, & x > 1 \end{cases}$. Which of the following statements is true?
A. $f$ is not continuous at $x = 1$.
B. $f$ is continuous but not differentiable at $x = 1$.
C. $f$ is differentiable at $x = 1$, and $f'(1) = -2$.
D. $f$ is differentiable at $x = 1$, and $f'(1) = 2$.
::key A
$\lim_{x\to1^-} f(x) = 3 = f(1)$ but $\lim_{x\to1^+} f(x) = 4$, so $f$ is not continuous at $x = 1$ (and therefore not differentiable there). Choice C uses the left-hand slope $-2$ without checking continuity.

::mc VD
Let $f(x) = \begin{cases} kx^2 + 1, & x \le 1 \\ 4x + m, & x > 1 \end{cases}$, where $k$ and $m$ are constants. For which values of $k$ and $m$ is $f$ differentiable at $x = 1$?
A. $k = 2$ and $m = 1$
B. $k = 4$ and $m = -3$
C. $k = 1$ and $m = -2$
D. $k = 2$ and $m = -1$
::key D
Matching slopes: $2k(1) = 4$, so $k = 2$. Continuity: $k + 1 = 4 + m$, so $m = -1$. Choice A matches slopes but not values; choice C matches values but not slopes.

::mc VD
Let $f(x) = \begin{cases} x^3 + ax, & x < 1 \\ bx^2 + 2, & x \ge 1 \end{cases}$, where $a$ and $b$ are constants. For which values of $a$ and $b$ is $f$ differentiable at $x = 1$?
A. $a = 1$ and $b = 2$
B. $a = 5$ and $b = 4$
C. $a = 3$ and $b = 2$
D. No values of $a$ and $b$ make $f$ differentiable at $x = 1$.
::key B
Slopes: $3 + a = 2b$. Continuity: $1 + a = b + 2$. Subtracting gives $2 = b - 2$, so $b = 4$ and $a = 5$. Choice A satisfies only the slope condition; choice C satisfies only continuity.

::mc TH
If $g(x) = x^2 e^x$, then $g'(1) =$
A. $3e$
B. $2e$
C. $e$
D. $2e + 2$
::key A
$g'(x) = 2xe^x + x^2e^x$, so $g'(1) = 2e + e = 3e$. Choice B multiplies the two derivatives ($2x \cdot e^x$) or drops the second term; choice C drops the first term.

::mc TH
If $g(x) = \sqrt{x}\,\ln x$, then $g'(e^2) =$
A. $\dfrac{1}{e}$
B. $\dfrac{1}{2e^3}$
C. $\dfrac{e}{2}$
D. $\dfrac{2}{e}$
::key D
$g'(x) = \dfrac{\ln x}{2\sqrt{x}} + \dfrac{\sqrt{x}}{x}$. At $x = e^2$: $\dfrac{2}{2e} + \dfrac{1}{e} = \dfrac{2}{e}$. Choice A keeps only one of the two terms; choice B multiplies the two derivatives.

::mc TH
If $y = \dfrac{3x - 2}{x^2 + 1}$, what is the value of $\dfrac{dy}{dx}$ at $x = 1$?
A. $-1$
B. $1$
C. $2$
D. $\dfrac{3}{2}$
::key B
$y' = \dfrac{3(x^2+1) - (3x-2)(2x)}{(x^2+1)^2}$; at $x = 1$: $\dfrac{6 - 2}{4} = 1$. Choice A reverses the numerator; choice C forgets to square the denominator; choice D divides the two derivatives.

::mc TH
If $y = \dfrac{x^2}{2x + 1}$, what is the value of $\dfrac{dy}{dx}$ at $x = 1$?
A. $-\dfrac{4}{9}$
B. $\dfrac{4}{3}$
C. $\dfrac{4}{9}$
D. $1$
::key C
$y' = \dfrac{2x(2x+1) - x^2(2)}{(2x+1)^2}$; at $x = 1$: $\dfrac{6 - 2}{9} = \dfrac{4}{9}$. Choice A reverses the numerator; choice B forgets to square the denominator; choice D divides the two derivatives.

::mc VD
Which of the following is an equation of the line tangent to the graph of $f(x) = 3\cos x - 2\sin x$ at $x = \pi$?
A. $y = -3 + 2(x - \pi)$
B. $y = -3 - 2(x - \pi)$
C. $y = 3 + 2(x - \pi)$
D. $y = -3 + 2x$
::key A
$f(\pi) = -3$ and $f'(x) = -3\sin x - 2\cos x$, so $f'(\pi) = 2$. Choice B uses $\frac{d}{dx}\cos x = \sin x$ and $\frac{d}{dx}\sin x = -\cos x$; choice D forgets the $-\pi$ shift.

::mc VD
Which of the following is an equation of the line tangent to the graph of $f(x) = \sin x - 2\cos x$ at $x = \dfrac{\pi}{2}$?
A. $y = 1 - 2\left(x - \dfrac{\pi}{2}\right)$
B. $y = 2 + \left(x - \dfrac{\pi}{2}\right)$
C. $y = 1 + 2x$
D. $y = 1 + 2\left(x - \dfrac{\pi}{2}\right)$
::key D
$f\!\left(\frac{\pi}{2}\right) = 1$ and $f'(x) = \cos x + 2\sin x$, so $f'\!\left(\frac{\pi}{2}\right) = 2$. Choice A uses $\frac{d}{dx}\cos x = \sin x$; choice B swaps the value and the slope.

::mc VD
At what value of $x$ does the graph of $y = x^2 - 8\ln x$, for $x > 0$, have a horizontal tangent line?
A. $4$
B. $2$
C. $2\sqrt{2}$
D. $e^2$
::key B
$y' = 2x - \dfrac{8}{x} = 0$ gives $x^2 = 4$, so $x = 2$ ($x = -2$ is outside the domain). Choice A solves $2x = 8$; choice C solves $x^2 = 8$.

::mc VD
At what value of $x$ does the graph of $y = e^x - 5x + 1$ have a horizontal tangent line?
A. $5$
B. $\dfrac{1}{5}$
C. $\ln 5$
D. $e^5$
::key C
$y' = e^x - 5 = 0$ gives $e^x = 5$, so $x = \ln 5$. Choice D confuses $e^x = 5$ with $x = e^5$.

::mc VD
If $f(x) = x\tan x$, then $f'\!\left(\dfrac{\pi}{4}\right) =$
A. $2$
B. $1 + \dfrac{\pi}{4}$
C. $\dfrac{\pi}{2}$
D. $1 + \dfrac{\pi}{2}$
::key D
$f'(x) = \tan x + x\sec^2 x$, so $f'\!\left(\frac{\pi}{4}\right) = 1 + \dfrac{\pi}{4}(2) = 1 + \dfrac{\pi}{2}$. Choice A multiplies the two derivatives; choice B evaluates $\sec^2\frac{\pi}{4}$ as $1$; choice C drops the $\tan x$ term.

::mc VD
If $f(x) = \sec x\,(1 + \tan x)$, then $f'\!\left(\dfrac{\pi}{3}\right) =$
A. $14 + 2\sqrt{3}$
B. $8\sqrt{3}$
C. $6 + 2\sqrt{3}$
D. $10 + 2\sqrt{3}$
::key A
$f'(x) = \sec x\tan x\,(1 + \tan x) + \sec x\cdot\sec^2 x$. At $\frac{\pi}{3}$, $\sec = 2$, $\tan = \sqrt{3}$: $2\sqrt{3}(1 + \sqrt{3}) + 8 = 14 + 2\sqrt{3}$. Choice B multiplies the two derivatives; choice C drops the second term; choice D uses $\sec^2 x$ in place of $\sec^3 x$.

::mc VD
The graph of the function $f$ on $-1 \le x \le 6$ consists of three line segments joining the points $(-1, 4)$, $(1, 0)$, $(4, 6)$ and $(6, 3)$. Let $g(x) = (x + 1)\,f(x)$. What is $g'(3)$?
A. $8$
B. $2$
C. $12$
D. $6$
::key C
On $[1, 4]$ the slope is $\dfrac{6 - 0}{3} = 2$ and $f(3) = 4$. $g'(3) = f(3) + (3 + 1)f'(3) = 4 + 8 = 12$. Choice A drops the $f(3)$ term; choice B multiplies the two derivatives.

::mc VD
The graph of the function $f$ on $0 \le x \le 8$ consists of three line segments joining the points $(0, -2)$, $(3, 4)$, $(5, 0)$ and $(8, 3)$. Let $g(x) = (3 - x)\,f(x)$. What is $g'(4)$?
A. $2$
B. $0$
C. $4$
D. $-4$
::key B
On $[3, 5]$ the slope is $\dfrac{0 - 4}{2} = -2$ and $f(4) = 2$. $g'(4) = -f(4) + (3 - 4)f'(4) = -2 + 2 = 0$. Choice A drops the $-f(4)$ term; choice C uses $\frac{d}{dx}(3 - x) = 1$.

::mc TH
If $f(x) = \sec x - \tan x$, then $f'\!\left(\dfrac{\pi}{3}\right) =$
A. $4 - 2\sqrt{3}$
B. $2\sqrt{3} - 4$
C. $2\sqrt{3} + 4$
D. $-2\sqrt{3} - 4$
::key B
$f'(x) = \sec x\tan x - \sec^2 x$; at $\frac{\pi}{3}$: $2\sqrt{3} - 4$. The other choices come from sign errors.

::mc TH
If $f(x) = \cot x + \csc x$, then $f'\!\left(\dfrac{\pi}{6}\right) =$
A. $4 + 2\sqrt{3}$
B. $-4 + 2\sqrt{3}$
C. $4 - 2\sqrt{3}$
D. $-4 - 2\sqrt{3}$
::key D
$f'(x) = -\csc^2 x - \csc x\cot x$; at $\frac{\pi}{6}$, $\csc = 2$, $\cot = \sqrt{3}$: $-4 - 2\sqrt{3}$. The other choices come from sign errors in the derivatives of $\cot x$ and $\csc x$.

::mc VD
$$\lim_{x \to 1} \frac{\ln x}{x - 1}$$
is equal to
A. $1$
B. $0$
C. $e$
D. The limit does not exist.
::key A
Since $\ln 1 = 0$, the limit is $\lim_{x\to1}\dfrac{\ln x - \ln 1}{x - 1}$, the derivative of $\ln x$ at $1$: $\dfrac{1}{1} = 1$. Choice D comes from seeing $\frac{0}{0}$ and stopping.

::mc VD
$$\lim_{x \to \pi/4} \frac{\tan x - 1}{x - \frac{\pi}{4}}$$
is equal to
A. $1$
B. $\sqrt{2}$
C. $2$
D. The limit does not exist.
::key C
Since $\tan\frac{\pi}{4} = 1$, this is the derivative of $\tan x$ at $\frac{\pi}{4}$: $\sec^2\frac{\pi}{4} = 2$. Choice B uses $\sec x$ instead of $\sec^2 x$.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
Let $f(x) = \dfrac{\sqrt{x} + 2}{x^2 + \ln x}$. What is the value of $f'(2)$?
A. $0.622$
B. $0.727$
C. $0.079$
D. $-0.622$
::key D
Calculator derivative at $x = 2$ gives $f'(2) \approx -0.622$. Choice A reverses the quotient-rule numerator; choice B is $f(2)$; choice C divides the derivative of the numerator by the derivative of the denominator.

::mc VD
Let $f(x) = \dfrac{e^x - 1}{x^2 + \cos x}$. What is the value of $f'(0.8)$?
A. $1.060$
B. $-1.060$
C. $0.917$
D. $2.521$
::key A
Calculator derivative at $x = 0.8$ gives $f'(0.8) \approx 1.060$. Choice B reverses the numerator; choice C is $f(0.8)$; choice D divides the two derivatives.

::mc VD
Let $f(x) = x\cos x$. For what value of $x$ in the open interval $(0, 2)$ is the instantaneous rate of change of $f$ equal to the average rate of change of $f$ over $[0, 2]$?
A. $1.000$
B. $1.051$
C. $1.804$
D. $-0.416$
::key B
The average rate on $[0, 2]$ is $\dfrac{2\cos 2 - 0}{2} = \cos 2 \approx -0.416$. Solving $f'(x) = \cos x - x\sin x = \cos 2$ on $(0, 2)$ gives $x \approx 1.051$, the only solution there. Choice D is the average rate itself; choice C solves $f(x) = \cos 2$; choice A assumes the midpoint.

::mc VD
Let $f(x) = \sqrt{x} + \sin x$. For what value of $x$ in the open interval $(1, 4)$ is the instantaneous rate of change of $f$ equal to the average rate of change of $f$ over $[1, 4]$?
A. $2.500$
B. $1.938$
C. $2.142$
D. $-0.199$
::key C
The average rate on $[1, 4]$ is $\dfrac{(2 + \sin 4) - (1 + \sin 1)}{3} \approx -0.199$. Solving $f'(x) = \dfrac{1}{2\sqrt{x}} + \cos x = -0.199\ldots$ on $(1, 4)$ gives $x \approx 2.142$, the only solution there. Choice A assumes the midpoint; choice B solves $f'(x) = 0$; choice D is the average rate itself.

::mc VD
The line tangent to the graph of $y = x^2\cos x$ at $x = 2$ crosses the $x$-axis at what value of $x$?
A. $1.686$
B. $2.314$
C. $8.939$
D. $-1.665$
::key A
$y(2) = 4\cos 2 \approx -1.6646$ and $y' = 2x\cos x - x^2\sin x$, so $y'(2) \approx -5.3018$. Then $x = 2 - \dfrac{y(2)}{y'(2)} \approx 1.686$. Choice B is a sign slip; choice C is the $y$-intercept of the tangent line; choice D is $y(2)$.

::mc VD
The line tangent to the graph of $y = \tan x - x$ at $x = 1$ crosses the $x$-axis at what value of $x$?
A. $1.230$
B. $-1.868$
C. $0.557$
D. $0.770$
::key D
$y(1) = \tan 1 - 1 \approx 0.5574$ and $y' = \sec^2 x - 1$, so $y'(1) \approx 2.4255$. Then $x = 1 - \dfrac{y(1)}{y'(1)} \approx 0.770$. Choice A is a sign slip; choice B is the $y$-intercept; choice C is $y(1)$.

::mc VD
Let $f(x) = x^3 - 4\cos x$. On the interval $0 < x < 2$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y = 2x - 1$?
A. $1.366$
B. $0.394$
C. $0.805$
D. $1.408$
::key B
The line has slope $2$, so solve $f'(x) = 3x^2 + 4\sin x = 2$ on $(0, 2)$: $x \approx 0.394$. Choice A is where the graph of $f$ meets the line; choice C uses degree mode; choice D uses $\frac{d}{dx}\cos x = \sin x$.

::mc VD
Let $f(x) = \ln x + \sin x$. On the interval $0 < x < 3$, at what value of $x$ is the line tangent to the graph of $f$ parallel to the line $y = 0.5x + 2$?
A. $2.074$
B. $0.803$
C. $1.670$
D. $0.878$
::key C
The line has slope $0.5$, so solve $f'(x) = \dfrac{1}{x} + \cos x = 0.5$ on $(0, 3)$: $x \approx 1.670$, the only solution there. Choice A solves $f'(x) = 0$; choice B solves $f(x) = 0.5$; choice D uses $\frac{d}{dx}\sin x = -\cos x$.

::mc VD
The depth of the water at the end of a pier is $D(t) = 3 + 1.2\sin t + 0.5\sqrt{t}$ meters, where $t$ is measured in hours after midnight. What is the rate of change of the depth at $t = 5$ hours?
A. $0.452$ meters per hour
B. $1.307$ meters per hour
C. $2.967$ meters per hour
D. $0.564$ meters per hour
::key A
$D'(t) = 1.2\cos t + \dfrac{0.25}{\sqrt{t}}$, so $D'(5) \approx 0.452$ meters per hour. Choice B uses degree mode; choice C is $D(5)$; choice D uses $\frac{d}{dt}\sqrt{t} = \frac{1}{\sqrt{t}}$.

::mc VD
The number of bacteria in a culture is modeled by $P(t) = 200 + 40t\ln t$ for $t \ge 1$, where $t$ is measured in days. What is the rate of change of the number of bacteria at $t = 3$ days?
A. $331.833$ bacteria per day
B. $43.944$ bacteria per day
C. $13.333$ bacteria per day
D. $83.944$ bacteria per day
::key D
Product rule: $P'(t) = 40\ln t + 40t\cdot\dfrac{1}{t} = 40\ln t + 40$, so $P'(3) \approx 83.944$ bacteria per day. Choice A is $P(3)$; choice B drops the second term; choice C multiplies the two derivatives.

::mc VDC
What is the least positive value of $a$ for which the lines tangent to the graphs of $y = e^x$ and $y = 5x^2$ at $x = a$ are parallel?
A. $0.605$
B. $0.259$
C. $0.112$
D. $3.577$
::key C
Parallel tangent lines need $e^a = 10a$. The solutions are $a \approx 0.112$ and $3.577$; the least positive is $0.112$. Choice D is the larger solution; choice A solves $e^a = 5a^2$ (where the graphs meet); choice B solves $e^a = 5a$.

::mc VDC
What is the least positive value of $a$ for which the lines tangent to the graphs of $y = \sqrt{x}$ and $y = \sin x$ at $x = a$ are parallel?
A. $0.250$
B. $0.269$
C. $1.065$
D. $5.168$
::key B
Parallel tangent lines need $\dfrac{1}{2\sqrt{a}} = \cos a$. The positive solutions start $a \approx 0.269$, $1.065$, $4.939, \ldots$; the least is $0.269$. Choice C is the second solution; choice D solves $\dfrac{1}{\sqrt{a}} = \cos a$; choice A uses degree mode.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
A veterinarian tracks the weight of a growing puppy. The weight is modeled by a differentiable function $W$, where $W(t)$ is measured in kilograms and $t$ is measured in weeks. Selected values of $W(t)$ are given in the table.

| $t$ (weeks) | 0 | 2 | 5 | 7 | 10 |
|---|---|---|---|---|---|
| $W(t)$ (kilograms) | 3.0 | 4.4 | 6.9 | 8.1 | 9.6 |

(a) Use the data in the table to estimate $W'(6)$. Show the computations that lead to your answer. Using correct units, interpret the meaning of your estimate in the context of the problem. [2 points]

(b) The veterinarian also uses the model $M(t) = 3 + \dfrac{9t^2}{t^2 + 36}$ for the puppy's weight, in kilograms, for $0 \le t \le 10$. Find $M'(6)$. According to the model, is the puppy gaining weight faster or slower at $t = 6$ than your estimate from part (a) suggests? [2 points]

(c) Write an equation for the line tangent to the graph of $M$ at $t = 6$. Use this line to approximate the puppy's weight at $t = 6.4$ weeks. [2 points]

(d) Find all times $t$ in the open interval $0 < t < 10$ at which the instantaneous rate of change of $M$ equals the average rate of change of $M$ over the interval $0 \le t \le 10$. [3 points]

::solution
(a) $W'(6) \approx \dfrac{W(7) - W(5)}{7 - 5} = \dfrac{8.1 - 6.9}{2} = 0.6$ kilograms per week.

At time $t = 6$ weeks, the puppy's weight is increasing at a rate of approximately $0.6$ kilograms per week.

(b) By the quotient rule, $M'(t) = \dfrac{18t(t^2+36) - 9t^2(2t)}{(t^2+36)^2} = \dfrac{648t}{(t^2+36)^2}$, so $M'(6) = \dfrac{3888}{5184} = 0.75$ (a calculator derivative also gives $0.75$).

Since $M'(6) = 0.75 > 0.6$, the model says the puppy is gaining weight faster at $t = 6$ than the estimate from the data.

(c) $M(6) = 3 + \dfrac{324}{72} = 7.5$ and $M'(6) = 0.75$, so the tangent line is $y = 7.5 + 0.75(t - 6)$.

$M(6.4) \approx 7.5 + 0.75(0.4) = 7.8$ kilograms.

(d) $M(0) = 3$ and $M(10) = 3 + \dfrac{900}{136} \approx 9.6176$, so the average rate of change is $\dfrac{M(10) - M(0)}{10 - 0} = \dfrac{45}{68} \approx 0.662$ kilograms per week.

Solve $M'(t) = \dfrac{45}{68}$, that is, $\dfrac{648t}{(t^2+36)^2} = \dfrac{45}{68}$, with a calculator on $0 < t < 10$: $t \approx 1.492$ weeks and $t \approx 6.715$ weeks.

**Answer:** (a) $W'(6) \approx 0.6$ kg/week; (b) $M'(6) = 0.75$, faster; (c) $y = 7.5 + 0.75(t - 6)$, $M(6.4) \approx 7.8$ kg; (d) $t \approx 1.492$ weeks and $t \approx 6.715$ weeks.

**Scoring notes**

- In (a), the interpretation point is earned only with units; units are not required for the numerical estimate.
- In (b), the comparison point is earned for a "faster/slower" conclusion consistent with the student's own nonzero values from (a) and (b).
- In (c), the approximation point requires a tangent line through $(6, M(6))$; evaluating $M(6.4) \approx 7.790$ directly does not earn it.
- In (d), an answer that gives only one of the two times earns at most the first two points.
- In (d), using the table's average rate $\frac{9.6 - 3.0}{10} = 0.66$ instead of the model's does not earn the first point; setting $M'(t)$ equal to it can still earn the second point.
:::

:::rubric
a | Estimate $\dfrac{8.1 - 6.9}{7 - 5} = 0.6$ (a difference quotient using $t = 5$ and $t = 7$).
a | Interpretation that includes $t = 6$, "rate of change of the weight" (increasing at about $0.6$), and units of kilograms per week.
b | $M'(6) = 0.75$.
b | "faster", with a comparison of $M'(6)$ to the estimate from (a).
c | Tangent line $y = 7.5 + 0.75(t - 6)$ (any correct form).
c | Approximation $7.8$.
d | Average rate of change $\dfrac{M(10) - M(0)}{10} = 0.662$ (or $\frac{45}{68}$).
d | The equation $M'(t) = 0.662$ (or $M'(t)$ equal to their average rate).
d | Both answers $t = 1.492$ and $t = 6.715$.
:::

:::exercise (9 points), no calculator
The graph of the function $f$ on $-2 \le x \le 6$ consists of four line segments joining the points $(-2, 1)$, $(1, 4)$, $(3, 0)$, $(4, 2)$ and $(6, 2)$. The function $g$ is differentiable for all real numbers, and selected values of $g$ and $g'$ are given in the table.

| $x$ | $-1$ | $1$ | $2$ | $5$ |
|---|---|---|---|---|
| $g(x)$ | $3$ | $0$ | $-4$ | $1$ |
| $g'(x)$ | $-2$ | $5$ | $1$ | $4$ |

(a) Let $h(x) = f(x)\,g(x)$. Find $h'(2)$. [2 points]

(b) Let $k(x) = \dfrac{f(x)}{g(x)}$. Find $k'(-1)$. [2 points]

(c) Is $f$ continuous at $x = 1$? Is $f$ differentiable at $x = 1$? Justify your answers. [2 points]

(d) The product rule cannot be used to find $h'(1)$, because $f'(1)$ does not exist. Use the definition of the derivative to show that $h$ is differentiable at $x = 1$, and find $h'(1)$. [3 points]

::solution
From the graph: on $[-2, 1]$ the slope of $f$ is $\dfrac{4 - 1}{3} = 1$, so $f(-1) = 2$ and $f'(-1) = 1$; on $[1, 3]$ the slope is $\dfrac{0 - 4}{2} = -2$, so $f(2) = 2$ and $f'(2) = -2$. Also $f(1) = 4$.

(a) $h'(2) = f'(2)g(2) + f(2)g'(2) = (-2)(-4) + (2)(1) = 10$.

(b) $k'(-1) = \dfrac{f'(-1)g(-1) - f(-1)g'(-1)}{\left(g(-1)\right)^2} = \dfrac{(1)(3) - (2)(-2)}{3^2} = \dfrac{7}{9}$.

(c) $f$ is continuous at $x = 1$: the two segments meet at $(1, 4)$, so $\lim_{x\to1^-} f(x) = \lim_{x\to1^+} f(x) = f(1) = 4$.

$f$ is not differentiable at $x = 1$: $\lim_{x\to1^-}\dfrac{f(x)-f(1)}{x - 1} = 1$ (slope of the left segment) and $\lim_{x\to1^+}\dfrac{f(x)-f(1)}{x - 1} = -2$ (slope of the right segment). The one-sided limits are not equal, so $f'(1)$ does not exist.

(d) Since $g(1) = 0$, $h(1) = f(1)g(1) = 0$, and
$$h'(1) = \lim_{x\to1}\frac{h(x) - h(1)}{x - 1} = \lim_{x\to1}\frac{f(x)g(x) - 0}{x - 1} = \lim_{x\to1}\left[f(x)\cdot\frac{g(x) - g(1)}{x - 1}\right].$$
Because $f$ is continuous at $1$, $\lim_{x\to1} f(x) = f(1) = 4$. Because $g$ is differentiable at $1$, $\lim_{x\to1}\dfrac{g(x)-g(1)}{x-1} = g'(1) = 5$. Both limits exist, so the limit of the product exists and
$$h'(1) = (4)(5) = 20.$$
Therefore $h$ is differentiable at $x = 1$ with $h'(1) = 20$.

**Answer:** (a) $h'(2) = 10$; (b) $k'(-1) = \frac{7}{9}$; (c) continuous, not differentiable (one-sided slopes $1$ and $-2$); (d) $h'(1) = f(1)g'(1) = 20$.

**Scoring notes**

- In (b), the numerator in the reverse order, $f(-1)g'(-1) - f'(-1)g(-1)$, earns neither point.
- In (c), a "not differentiable because there is a corner" statement earns the point only if it refers to the different slopes on the two sides of $x = 1$.
- In (d), applying the product rule with a made-up value of $f'(1)$ earns no points. The answer $20$ with no limit work earns only the third point.
- An increment form such as $\displaystyle\lim_{\Delta x\to0}\frac{h(1+\Delta x)-h(1)}{\Delta x}$ is equally acceptable.
:::

:::rubric
a | Product rule with values: $f'(2)g(2) + f(2)g'(2)$.
a | Answer $10$.
b | Quotient rule with values (numerator in the correct order).
b | Answer $\dfrac{7}{9}$.
c | Continuous, with reason (the left limit, right limit and $f(1)$ are all $4$; "the segments meet at $(1, 4)$" is enough).
c | Not differentiable, with reason (the one-sided slopes $1$ and $-2$ are different).
d | A difference quotient for $h$ at $1$ that uses $h(1) = 0$, for example $\lim_{x\to1}\dfrac{f(x)g(x)}{x - 1}$.
d | Rewriting it as $f(x)\cdot\dfrac{g(x)-g(1)}{x - 1}$ and stating that $f(x) \to f(1)$ (continuity of $f$) and the quotient $\to g'(1)$ (differentiability of $g$).
d | $h'(1) = 20$.
:::

:::exercise (9 points), no calculator
Let $f$ be the function defined by $f(x) = (x + 2)e^x$.

(a) Find $f'(x)$. Write an equation for the line tangent to the graph of $f$ at $x = 0$. [2 points]

(b) Find the coordinates of each point on the graph of $f$ at which the tangent line is horizontal. [2 points]

(c) Find the value of $\displaystyle\lim_{h\to0}\frac{f(1+h) - f(1)}{h}$ and the value of $\displaystyle\lim_{x\to-2}\frac{f(x)}{x + 2}$. [2 points]

(d) The origin $(0, 0)$ is not on the graph of $f$. Find the $x$-coordinates of all points on the graph of $f$ at which the tangent line passes through the origin. [3 points]

::solution
(a) Product rule: $f'(x) = (1)e^x + (x + 2)e^x = (x + 3)e^x$.

$f(0) = 2$ and $f'(0) = 3$, so the tangent line is $y = 2 + 3x$.

(b) $f'(x) = (x + 3)e^x = 0$. Since $e^x > 0$ for all $x$, this happens only at $x = -3$. $f(-3) = (-1)e^{-3} = -e^{-3}$, so the point is $\left(-3, -e^{-3}\right)$.

(c) The first limit is the definition of $f'(1)$: $f'(1) = 4e$.

Since $f(-2) = 0$, $\dfrac{f(x)}{x + 2} = \dfrac{f(x) - f(-2)}{x - (-2)}$, so the second limit is $f'(-2) = (1)e^{-2} = e^{-2}$.

(d) The tangent line at $x = a$ is $y = (a + 2)e^a + (a + 3)e^a(x - a)$. It passes through $(0, 0)$ when
$$0 = (a + 2)e^a + (a + 3)e^a(0 - a) = e^a\left(-a^2 - 2a + 2\right).$$
Since $e^a \ne 0$, $a^2 + 2a - 2 = 0$, so $a = -1 - \sqrt{3}$ or $a = -1 + \sqrt{3}$.

**Answer:** (a) $f'(x) = (x + 3)e^x$, $y = 2 + 3x$; (b) $\left(-3, -e^{-3}\right)$; (c) $4e$ and $e^{-2}$; (d) $x = -1 - \sqrt{3}$ and $x = -1 + \sqrt{3}$.

**Scoring notes**

- In (a), the tangent-line point can be earned with the student's own (incorrect) value of $f'(0)$, as long as the line passes through $(0, 2)$.
- In (c), writing only "$f'(1)$" and "$f'(-2)$" without the values $4e$ and $e^{-2}$ earns neither point.
- In (d), setting the slope from $(0, 0)$ to $(a, f(a))$, namely $\frac{f(a)}{a}$, equal to $f'(a)$ is an equally valid setup and earns the first point.
:::

:::rubric
a | $f'(x) = e^x + (x + 2)e^x$ (or $(x + 3)e^x$).
a | Tangent line $y = 2 + 3x$.
b | $f'(x) = 0$ only at $x = -3$ (with $e^x \ne 0$ stated or used).
b | The point $\left(-3, -e^{-3}\right)$.
c | $4e$.
c | $e^{-2}$.
d | Tangent line at a general point $x = a$, $y = f(a) + f'(a)(x - a)$ with $f(a)$ and $f'(a)$ substituted.
d | Substituting $(0, 0)$ and reaching $a^2 + 2a - 2 = 0$ (or an equivalent equation).
d | Both values $a = -1 \pm \sqrt{3}$.
:::

:::exercise (9 points), no calculator
The side profile of a skateboard ramp is the graph of
$$h(x) = \begin{cases} a\sqrt{x}, & 0 \le x \le 4 \\ 4\ln x + c, & 4 < x \le 16 \end{cases}$$
where $a$ and $c$ are constants and $x$ and $h(x)$ are both measured in decimeters. For the ramp to be smooth, $h$ must be differentiable at $x = 4$.

(a) Find the values of $a$ and $c$ for which $h$ is differentiable at $x = 4$. [2 points]

(b) For the values found in part (a), find the average rate of change of $h$ over the interval $4 \le x \le 16$. Is this average rate of change greater than or less than $h'(6)$? Justify your answer. [2 points]

(c) In an earlier design, the builder used $a = 2$ and chose $c$ so that the two pieces meet at $x = 4$. Find this value of $c$. For this earlier design, use one-sided limits of difference quotients to explain why $h$ is not differentiable at $x = 4$. [2 points]

(d) For the design in part (a), a straight support beam starts at the point $(0, 6)$ on a vertical wall and touches the graph of $y = 4\ln x + c$, $4 < x \le 16$, at a point $(p, h(p))$ where the beam is tangent to the graph. Find $p$. [3 points]

::solution
(a) Differentiability at $x = 4$ needs matching slopes and continuity.

Slopes: $\dfrac{d}{dx}\left(a\sqrt{x}\right) = \dfrac{a}{2\sqrt{x}}$ gives $\dfrac{a}{4}$ at $x = 4$; $\dfrac{d}{dx}(4\ln x + c) = \dfrac{4}{x}$ gives $1$ at $x = 4$. So $\dfrac{a}{4} = 1$ and $a = 4$.

Continuity: $a\sqrt{4} = 4\ln 4 + c$, so $8 = 4\ln 4 + c$ and $c = 8 - 4\ln 4$ $(= 8 - 8\ln 2)$.

(b) $h(4) = 8$ and $h(16) = 4\ln 16 + 8 - 4\ln 4 = 8 + 4\ln 4$, so the average rate of change is
$$\frac{h(16) - h(4)}{16 - 4} = \frac{4\ln 4}{12} = \frac{\ln 4}{3} = \frac{2}{3}\ln 2.$$
$h'(6) = \dfrac{4}{6} = \dfrac{2}{3}$. Since $2 < e$, $\ln 2 < 1$, so $\dfrac{2}{3}\ln 2 < \dfrac{2}{3}$. The average rate of change is less than $h'(6)$.

(c) Continuity at $x = 4$ with $a = 2$: $2\sqrt{4} = 4 = 4\ln 4 + c$, so $c = 4 - 4\ln 4$ $(= 4 - 8\ln 2)$. Then $h(4) = 4$.

From the left: $\displaystyle\lim_{x\to4^-}\frac{h(x) - h(4)}{x - 4} = \lim_{x\to4^-}\frac{2\sqrt{x} - 4}{x - 4} = \lim_{x\to4^-}\frac{2(\sqrt{x} - 2)}{(\sqrt{x} - 2)(\sqrt{x} + 2)} = \lim_{x\to4^-}\frac{2}{\sqrt{x} + 2} = \frac{1}{2}$.

From the right: $\displaystyle\lim_{x\to4^+}\frac{h(x) - h(4)}{x - 4} = \lim_{x\to4^+}\frac{4\ln x - 4\ln 4}{x - 4} = \frac{d}{dx}(4\ln x)\Big|_{x=4} = 1$.

The one-sided limits of the difference quotient are $\frac{1}{2}$ and $1$, which are not equal, so $h'(4)$ does not exist for the earlier design.

(d) The tangent line at $x = p$ is $y = (4\ln p + c) + \dfrac{4}{p}(x - p)$. It passes through $(0, 6)$ when
$$6 = 4\ln p + c - 4, \quad\text{so}\quad 4\ln p = 10 - c = 2 + 4\ln 4.$$
Then $\ln p = \dfrac{1}{2} + \ln 4$, so $p = 4e^{1/2} = 4\sqrt{e}$. Since $1 < \sqrt{e} < 4$, $4 < p < 16$, so this point is on the curved piece. (The point of tangency is $(4\sqrt{e}, 10)$.)

**Answer:** (a) $a = 4$, $c = 8 - 4\ln 4$; (b) $\frac{\ln 4}{3} = \frac{2}{3}\ln 2$, less than $h'(6) = \frac{2}{3}$; (c) $c = 4 - 4\ln 4$, one-sided slopes $\frac{1}{2}$ and $1$; (d) $p = 4\sqrt{e}$.

**Scoring notes**

- In (a), the first point needs the slope condition $\frac{a}{4} = 1$. The second point needs the continuity equation $2a = 4\ln 4 + c$; it can be earned with the student's own value of $a$ substituted correctly.
- In (b), the comparison point needs a reason that does not rely on a decimal approximation from a calculator; "$\ln 2 < 1$ because $2 < e$" is enough.
- In (c), saying only "there is a corner" earns no point; the two one-sided limits must be shown.
- In (d), an answer from using the left piece $a\sqrt{x}$ earns no points; the answer may be left as $4e^{1/2}$.
:::

:::rubric
a | $a = 4$ from matching the derivatives at $x = 4$.
a | $c = 8 - 4\ln 4$ from continuity at $x = 4$.
b | Average rate of change $\dfrac{\ln 4}{3}$ (or $\dfrac{h(16)-h(4)}{12}$ correctly evaluated).
b | "less", with $h'(6) = \dfrac{2}{3}$ and the reason $\ln 2 < 1$ (or $\ln 4 < 2$).
c | $c = 4 - 4\ln 4$.
c | Both one-sided limits ($\frac{1}{2}$ and $1$) and the conclusion that they are unequal, so $h$ is not differentiable at $x = 4$.
d | Tangent line at $x = p$ with slope $\dfrac{4}{p}$.
d | Using $(0, 6)$ to get $4\ln p + c - 4 = 6$ (or an equivalent equation in $p$).
d | $p = 4\sqrt{e}$.
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1, 2 | Average rate of change on an interval | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 3, 4 | Recognizing $\lim_{h\to0}$ form as $f'(a)$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 5, 6 | Power, constant and sum rules (negative and fractional exponents) | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 7, 8 | Estimating a derivative from a table | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 9, 10 | Continuity versus differentiability of a piecewise function | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 11, 12 | Constants that make a piecewise function differentiable | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 13, 14 | Product rule with $e^x$ and $\ln x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 15, 16 | Quotient rule | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 17, 18 | Tangent line with $\sin x$ and $\cos x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 19, 20 | Horizontal tangent with $\ln x$ and $e^x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 21, 22 | Derivatives of $\tan x$ and $\sec x$ with the product rule | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 23, 24 | Product rule with a piecewise-linear graph | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 25, 26 | Derivatives of $\sec x$, $\tan x$, $\csc x$ and $\cot x$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 27, 28 | Recognizing $\lim_{x\to a}$ form as $f'(a)$ | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 29, 30 | Numerical derivative of a quotient | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 31, 32 | Instantaneous rate equal to average rate (solve with calculator) | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 33, 34 | Tangent line and its $x$-intercept | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 35, 36 | Tangent line parallel to a given line | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| 37, 38 | Rate of change in context (radian mode) | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 39, 40 | Parallel tangent lines to two curves | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| FRQ 1 | Table estimate, interpretation with units, model derivative, tangent line, average vs instantaneous rate | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 2 | Product and quotient rules from a graph and a table; differentiability from the definition | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 3 | Product rule with $e^x$, horizontal tangents, limit-definition recognition, tangent lines through an outside point | [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules) |
| FRQ 4 | Differentiability of a piecewise function, one-sided difference quotients, tangent line from a point on the $y$-axis | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Định nghĩa đạo hàm và các quy tắc tính](lesson:apcalc-differentiation-rules), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |

</div>
