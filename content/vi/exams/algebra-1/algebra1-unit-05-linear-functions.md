---
title: Algebra 1, Unit 5: hàm bậc nhất và đồ thị
description: "Algebra 1 kiểu Mỹ, Unit 5, hàm bậc nhất và đồ thị: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Đường thẳng được viết theo ba dạng khác nhau trong sách Mỹ. Bạn tập chuyển qua lại giữa ba dạng đó.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Slope, the three forms of a linear equation (slope-intercept, point-slope, standard), intercepts, parallel and perpendicular lines, writing equations from two points or a table, and reading the meaning of slope and intercept in real situations.

## Key ideas

- **Slope** measures steepness: $m = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{\text{rise}}{\text{run}}$. Example: through $(1, 2)$ and $(3, 8)$, $m = \frac{8-2}{3-1} = 3$.
  - Positive slope: the line rises from left to right. Negative slope: it falls.
  - Horizontal line $y = c$ has slope $0$. Vertical line $x = c$ has **undefined** slope (and is not a function).
- **Slope-intercept form:** $y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept (the point $(0, b)$). Example: $y = -2x + 5$ has slope $-2$ and $y$-intercept $5$.
- **Point-slope form:** $y - y_1 = m(x - x_1)$ for a line with slope $m$ through $(x_1, y_1)$. Watch the signs: $y + 3 = 4(x - 1)$ passes through $(1, -3)$.
- **Standard form:** $Ax + By = C$ with integers $A, B, C$ (usually $A \ge 0$). Slope is $-\dfrac{A}{B}$.
- **Intercepts:** set $y = 0$ to find the $x$-intercept; set $x = 0$ to find the $y$-intercept. Example: $2x + 3y = 12$ has $x$-intercept $6$ and $y$-intercept $4$.
- **Parallel lines** have equal slopes (and different intercepts). **Perpendicular lines** have slopes that are opposite reciprocals: $m_1 \cdot m_2 = -1$. Example: slope $\frac{2}{5}$ is perpendicular to slope $-\frac{5}{2}$.
- **From a table:** if $x$ goes up by equal steps and $y$ changes by the same amount each step, the relationship is linear; slope $= \dfrac{\Delta y}{\Delta x}$.
- **Linear models:** in $y = mx + b$, the slope is the *rate of change* (units of $y$ per unit of $x$) and $b$ is the *starting value* (the value of $y$ when $x = 0$).

## Worked examples

:::example
Find the slope of the line through $(-1, 6)$ and $(3, -2)$, then write its equation in slope-intercept form.

**Step 1 (slope):** $m = \dfrac{-2 - 6}{3 - (-1)} = \dfrac{-8}{4} = -2$.

**Step 2 (find $b$):** Substitute one point into $y = -2x + b$: $6 = -2(-1) + b$, so $6 = 2 + b$ and $b = 4$.

**Step 3 (check with the other point):** $-2(3) + 4 = -2$. ✓

**Answer:** $y = -2x + 4$.
:::

:::example
Write $3x - 4y = 8$ in slope-intercept form. Then give the slope and both intercepts.

**Step 1:** Subtract $3x$ from both sides: $-4y = -3x + 8$.

**Step 2:** Divide every term by $-4$: $y = \dfrac{3}{4}x - 2$.

**Step 3:** Slope $= \dfrac{3}{4}$; $y$-intercept $= -2$.

**Step 4 ($x$-intercept):** Set $y = 0$ in the original equation: $3x = 8$, so $x = \dfrac{8}{3}$.

**Answer:** $y = \frac{3}{4}x - 2$; slope $\frac{3}{4}$; $x$-intercept $\frac{8}{3}$; $y$-intercept $-2$.
:::

:::example
Line $\ell$ is $2x + y = 5$. Write equations of the lines through $(4, -1)$ that are (a) parallel to $\ell$ and (b) perpendicular to $\ell$.

**Step 1:** Rewrite $\ell$: $y = -2x + 5$, so its slope is $-2$.

**(a) Parallel:** slope $-2$. Using point-slope: $y - (-1) = -2(x - 4)$, so $y + 1 = -2x + 8$ and $y = -2x + 7$.

**(b) Perpendicular:** slope is the opposite reciprocal of $-2$, which is $\frac{1}{2}$. Then $y + 1 = \frac{1}{2}(x - 4)$, so $y + 1 = \frac{1}{2}x - 2$ and $y = \frac{1}{2}x - 3$.

**Check:** $(-2)\cdot\frac{1}{2} = -1$ ✓, and both lines give $y = -1$ when $x = 4$ ✓.
:::

:::example
Priya saves the same amount each week. After 3 weeks Priya's savings account holds \$145, and after 8 weeks it holds \$270. Write a linear model, explain the slope and intercept, and predict the balance after 20 weeks.

**Step 1 (rate):** $m = \dfrac{270 - 145}{8 - 3} = \dfrac{125}{5} = 25$ dollars per week.

**Step 2 (start):** $145 = 25(3) + b$, so $b = 145 - 75 = 70$.

**Step 3 (model):** $S = 25w + 70$.

**Meaning:** The slope $25$ means Priya adds \$25 each week. The intercept $70$ means the account held \$70 at week 0, before the weekly saving started.

**Step 4 (predict):** $S = 25(20) + 70 = 570$. After 20 weeks the balance is \$570.
:::

## Common mistakes

:::warning
- Subtracting the coordinates in a different order on top and bottom, e.g. $\frac{y_2 - y_1}{x_1 - x_2}$, which flips the sign of the slope.
- Sign errors in point-slope form: the line $y - 5 = 3(x + 2)$ passes through $(-2, 5)$, not $(2, 5)$.
- Using the reciprocal but forgetting the opposite sign (or vice versa) for perpendicular slopes: the perpendicular slope to $\frac{2}{3}$ is $-\frac{3}{2}$, not $\frac{3}{2}$ or $-\frac{2}{3}$.
- Reading the slope straight from standard form: in $4x + 2y = 6$ the slope is $-2$, not $4$. Solve for $y$ first or use $-\frac{A}{B}$.
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc TH
What is the slope of the line that passes through $(2, 5)$ and $(6, 13)$?
A. $\frac{1}{2}$
B. $8$
C. $2$
D. $4$
::key C
$m = \frac{13 - 5}{6 - 2} = \frac{8}{4} = 2$. Choice A divides run by rise.

::mc NB
For the line $y = -3x + 7$, which statement is true?
A. The slope is $-3$ and the $y$-intercept is $7$.
B. The slope is $7$ and the $y$-intercept is $-3$.
C. The slope is $3$ and the $y$-intercept is $7$.
D. The slope is $-3$ and the $y$-intercept is $-7$.
::key A
In $y = mx + b$, $m = -3$ and $b = 7$. Choice B swaps the roles.

::mc TH
What is the $x$-intercept of the line $4x + 5y = 20$?
A. $4$
B. $-5$
C. $20$
D. $5$
::key D
Set $y = 0$: $4x = 20$, so $x = 5$. Choice A is the $y$-intercept ($5y = 20$).

::mc NB
Which equation describes a horizontal line?
A. $x = 6$
B. $y = 6$
C. $y = 6x$
D. $y = x + 6$
::key B
$y = 6$ has the same $y$-value for every $x$, so it is horizontal. $x = 6$ is vertical.

::mc TH
Which equation has slope $\frac{2}{3}$ and $y$-intercept $-4$?
A. $y = \frac{2}{3}x - 4$
B. $y = -4x + \frac{2}{3}$
C. $y = \frac{2}{3}x + 4$
D. $y = \frac{3}{2}x - 4$
::key A
Substitute $m = \frac{2}{3}$, $b = -4$ into $y = mx + b$. Choice D uses the reciprocal slope.

::mc TH
A tutoring center charges a one-time registration fee plus a fee for each session. The total cost, in dollars, for $s$ sessions is $C = 22s + 15$. What does the number $22$ represent?
A. The registration fee
B. The total cost of one session including registration
C. The cost of each session
D. The number of sessions
::key C
$22$ multiplies the number of sessions, so it is the rate: \$22 per session. The 15 is the registration fee.

::mc NB
Which point lies on the line $y = 5x - 2$?
A. $(1, 7)$
B. $(2, 8)$
C. $(-1, -3)$
D. $(0, 2)$
::key B
$5(2) - 2 = 8$ ✓. For A, $5(1) - 2 = 3 \ne 7$; for C, $5(-1) - 2 = -7 \ne -3$; for D, the $y$-value at $x = 0$ is $-2$, not $2$.

::mc TH
What is the slope of a line perpendicular to $y = 4x - 1$?
A. $4$
B. $-4$
C. $\frac{1}{4}$
D. $-\frac{1}{4}$
::key D
The opposite reciprocal of $4$ is $-\frac{1}{4}$. Choice B only changes the sign; C only takes the reciprocal.

::mc TH
Which is an equation of the line with slope $3$ that passes through $(1, -2)$?
A. $y = 3x + 1$
B. $y = 3x - 5$
C. $y = 3x - 1$
D. $y = 3x + 5$
::key B
$y - (-2) = 3(x - 1) \Rightarrow y + 2 = 3x - 3 \Rightarrow y = 3x - 5$. Choice C comes from writing $y - 2$ instead of $y + 2$.

::mc TH
The table shows points on a line.

| $x$ | 0 | 2 | 4 | 6 |
|---|---|---|---|---|
| $y$ | 7 | 4 | 1 | $-2$ |

Which equation represents the line?
A. $y = -3x + 7$
B. $y = -\frac{2}{3}x + 7$
C. $y = -\frac{3}{2}x + 7$
D. $y = \frac{3}{2}x + 7$
::key C
When $x$ increases by 2, $y$ decreases by 3, so $m = -\frac{3}{2}$; at $x = 0$, $y = 7$. Choice A uses $-3$ (change in $y$ per step of 2, not per unit).

::mc TH
Which line is parallel to $6x - 2y = 9$?
A. $y = 3x + 4$
B. $y = -3x + 1$
C. $y = \frac{1}{3}x + 2$
D. $y = -\frac{1}{3}x$
::key A
$-2y = -6x + 9 \Rightarrow y = 3x - \frac{9}{2}$, slope $3$. Only A has slope $3$.

::mc TH
Which equation represents the line through $(-2, 1)$ and $(4, -8)$?
A. $y = \frac{3}{2}x + 4$
B. $y = -\frac{2}{3}x - \frac{1}{3}$
C. $y = -\frac{3}{2}x + 4$
D. $y = -\frac{3}{2}x - 2$
::key D
$m = \frac{-8 - 1}{4 - (-2)} = -\frac{9}{6} = -\frac{3}{2}$. Then $1 = -\frac{3}{2}(-2) + b = 3 + b$, so $b = -2$. A and B pass through $(-2, 1)$ but not $(4, -8)$.

::mc TH
Which equation in standard form is equivalent to $y = \frac{2}{5}x - 3$?
A. $2x - 5y = -15$
B. $2x + 5y = 15$
C. $2x - 5y = 15$
D. $5x - 2y = 15$
::key C
Multiply by 5: $5y = 2x - 15$, so $-2x + 5y = -15$, or $2x - 5y = 15$. Choice A has the sign of the constant wrong.

::mc VD
Which line passes through $(4, 1)$ and is perpendicular to $y = -\frac{2}{3}x + 5$?
A. $y = -\frac{2}{3}x + \frac{11}{3}$
B. $y = \frac{3}{2}x - 5$
C. $y = \frac{3}{2}x + 1$
D. $y = -\frac{3}{2}x + 7$
::key B
The perpendicular slope is $\frac{3}{2}$. $y - 1 = \frac{3}{2}(x - 4) \Rightarrow y = \frac{3}{2}x - 5$. A is parallel (not perpendicular); D uses the reciprocal without changing the sign.

::mc VD
A tank holds 900 liters of water. It drains at a constant rate, and after 12 minutes it holds 660 liters. Which equation gives the volume $V$, in liters, after $t$ minutes?
A. $V = 900 + 20t$
B. $V = 660 - 20t$
C. $V = 900 - 55t$
D. $V = 900 - 20t$
::key D
The tank lost $900 - 660 = 240$ L in 12 min, so the rate is $20$ L/min and the start value is $900$. Choice C divides 660 by 12.

::mc TH
The equation of a line is $y - 4 = -2(x + 3)$. Which statement is true?
A. The line passes through $(-3, 4)$ and has slope $-2$.
B. The line passes through $(3, 4)$ and has slope $-2$.
C. The line passes through $(-3, 4)$ and has slope $2$.
D. The line passes through $(3, -4)$ and has slope $-2$.
::key A
$y - 4 = -2(x - (-3))$, so the point is $(-3, 4)$ and the slope is $-2$. Choice B ignores the sign inside the parentheses.

::mc VD
The lines $2x + ky = 7$ and $3x - 6y = 1$ are perpendicular. What is the value of $k$?
A. $-4$
B. $-1$
C. $1$
D. $4$
::key C
$3x - 6y = 1$ has slope $\frac{3}{6} = \frac{1}{2}$. $2x + ky = 7$ has slope $-\frac{2}{k}$. Perpendicular: $-\frac{2}{k}\cdot\frac{1}{2} = -1 \Rightarrow k = 1$. Choice A ($k = -4$) makes the lines parallel.

::mc VD
A line with slope $4$ passes through $(a, 7)$ and $(3, -5)$. What is the value of $a$?
A. $0$
B. $-6$
C. $3$
D. $6$
::key D
$\frac{7 - (-5)}{a - 3} = 4 \Rightarrow \frac{12}{a - 3} = 4 \Rightarrow a - 3 = 3 \Rightarrow a = 6$. Choice A gives slope $-4$.

::mc VD
A taxi fare is a linear function of distance. A 4-mile ride costs \$13.40 and a 9-mile ride costs \$24.40. Which is the best interpretation of the $y$-intercept of the fare function?
A. \$4.60, the fee charged before any miles are driven
B. \$2.20, the cost per mile
C. \$13.40, the cost of a 4-mile ride
D. \$4.60, the cost per mile
::key A
Slope $= \frac{24.40 - 13.40}{9 - 4} = 2.20$ per mile. Intercept $= 13.40 - 2.20(4) = 4.60$, the fare at 0 miles (a base fee). B is the slope, not the intercept; D gives the right number with the wrong meaning.

::mc VD
Line $\ell$ has $x$-intercept $6$ and $y$-intercept $-4$. Which is an equation of the line through the origin that is perpendicular to $\ell$?
A. $y = \frac{3}{2}x$
B. $y = -\frac{3}{2}x$
C. $y = \frac{2}{3}x$
D. $y = -\frac{2}{3}x$
::key B
$\ell$ passes through $(6, 0)$ and $(0, -4)$, so its slope is $\frac{-4 - 0}{0 - 6} = \frac{2}{3}$. The perpendicular slope is $-\frac{3}{2}$, and through the origin $b = 0$. Choice A comes from a sign error in the slope of $\ell$.

::sa TH
What is the slope of the line through $(-3, 4)$ and $(5, 10)$?
::key 3/4 | 0.75
$m = \frac{10 - 4}{5 - (-3)} = \frac{6}{8} = \frac{3}{4}$.

::sa TH
What is the $y$-intercept of the line $5x - 2y = 18$?
::key -9
Set $x = 0$: $-2y = 18$, so $y = -9$.

::sa TH
A line has slope $-4$ and passes through $(2, 11)$. What is its $y$-intercept?
::key 19
$11 = -4(2) + b \Rightarrow b = 19$.

::sa TH
A line is parallel to $y = 7x + 1$ and passes through $(1, 3)$. What is its $y$-intercept?
::key -4
Parallel means slope $7$. $3 = 7(1) + b \Rightarrow b = -4$.

::sa TH
$f$ is a linear function with $f(0) = 5$ and $f(4) = 17$. What is $f(10)$?
::key 35
Slope $= \frac{17 - 5}{4 - 0} = 3$, so $f(x) = 3x + 5$ and $f(10) = 35$.

::sa VD
The line $4x + 3y = 24$ and the two coordinate axes form a triangle. What is the area of the triangle, in square units?
::key 24
$x$-intercept $6$, $y$-intercept $8$. Area $= \frac{1}{2}(6)(8) = 24$.

::sa VD
The line through $(-1, 2)$ and $(3, k)$ is perpendicular to the line $2x - 5y = 10$. What is the value of $k$?
::key -8
$2x - 5y = 10$ has slope $\frac{2}{5}$, so the perpendicular slope is $-\frac{5}{2}$. $\frac{k - 2}{3 - (-1)} = -\frac{5}{2} \Rightarrow k - 2 = -10 \Rightarrow k = -8$.

::sa VD
A candle is 30 cm tall when it is lit and burns down at a constant rate. Two hours after it is lit, it is 27 cm tall. How many hours after it is lit will the candle be 9 cm tall?
::key 14
The candle burns $\frac{30 - 27}{2} = 1.5$ cm per hour, so $h = 30 - 1.5t$. Set $30 - 1.5t = 9$: $1.5t = 21$, $t = 14$.

::sa VD
The points $(-2, 3)$, $(4, -1)$, and $(10, m)$ lie on the same line. What is the value of $m$?
::key -5
Slope $= \frac{-1 - 3}{4 - (-2)} = -\frac{2}{3}$. From $(4, -1)$ to $x = 10$ is 6 units right, so $m = -1 + \left(-\frac{2}{3}\right)(6) = -5$.

::sa VD
A bike rental shop charges a fixed fee plus an hourly rate. A 3-hour rental costs \$47 and a 7-hour rental costs \$83. What is the cost, in dollars, of a 10-hour rental?
::key 110
Hourly rate $= \frac{83 - 47}{7 - 3} = 9$; fixed fee $= 47 - 9(3) = 20$. Cost $= 20 + 9(10) = 110$.
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Slope from two points |
| 2 | Reading slope-intercept form |
| 3 | Intercepts from standard form |
| 4 | Horizontal and vertical lines |
| 5 | Writing slope-intercept form |
| 6 | Interpreting slope in context |
| 7 | Checking a point on a line |
| 8 | Perpendicular slopes |
| 9 | Point-slope to slope-intercept |
| 10 | Equation from a table |
| 11 | Parallel lines from standard form |
| 12 | Equation from two points |
| 13 | Converting to standard form |
| 14 | Perpendicular line through a point |
| 15 | Writing a linear model |
| 16 | Reading point-slope form |
| 17 | Perpendicular condition with a parameter |
| 18 | Slope formula with an unknown |
| 19 | Interpreting the intercept in context |
| 20 | Slope from intercepts; perpendicular line |
| 21 | Slope from two points |
| 22 | Intercepts from standard form |
| 23 | Finding $b$ from a point and slope |
| 24 | Parallel line through a point |
| 25 | Linear function from two values |
| 26 | Intercepts and area |
| 27 | Perpendicular line with an unknown |
| 28 | Linear model word problem |
| 29 | Collinear points |
| 30 | Linear model from two data points |

</div>
