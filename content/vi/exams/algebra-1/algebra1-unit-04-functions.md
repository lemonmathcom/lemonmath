---
title: Algebra 1, Unit 4: hàm số
description: "Algebra 1 kiểu Mỹ, Unit 4, hàm số: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Kí hiệu f(x) xuất hiện khắp chương trình Mỹ từ lớp 8, sớm hơn cách học quen thuộc của ta. Unit này giúp bạn đọc và dùng nó thật tự nhiên.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Relations and functions, function notation, domain and range, evaluating functions, arithmetic sequences as linear functions, interpreting graphs described in words, and rate of change from a table.

## Key ideas

- A **relation** is any set of ordered pairs $(x, y)$. A **function** is a relation in which each input $x$ has **exactly one** output $y$. Outputs may repeat; inputs may not be paired with two different outputs.
  Example: $\{(1, 5), (2, 5)\}$ is a function; $\{(1, 5), (1, 6)\}$ is not.
- **Vertical line test:** a graph is a function if no vertical line crosses it more than once. A non-vertical line or a parabola that opens up or down passes; a circle or a vertical line fails.
- **Function notation:** $f(x)$ is read "$f$ of $x$" and means the output of $f$ at input $x$. It does **not** mean $f$ times $x$.
  Example: if $f(x) = 2x + 1$, then $f(3) = 2(3) + 1 = 7$. To solve $f(x) = 11$, set $2x + 1 = 11$, so $x = 5$.
- **Domain** = set of all inputs ($x$-values). **Range** = set of all outputs ($y$-values). For a real-world situation, the domain is often limited (for example, whole numbers of tickets, or time from 0 to 12 hours).
  Example: $f(x) = \sqrt{x - 3}$ needs $x - 3 \ge 0$, so the domain is $x \ge 3$.
- **Arithmetic sequence:** each term is found by adding the same **common difference** $d$. The $n$th term is $a_n = a_1 + (n - 1)d$. This is a linear function of $n$ whose domain is the positive integers.
  Example: $5, 8, 11, \dots$ has $d = 3$, so $a_n = 5 + 3(n - 1) = 3n + 2$.
- **Rate of change** between two points: $\dfrac{\text{change in } y}{\text{change in } x} = \dfrac{y_2 - y_1}{x_2 - x_1}$. If it is the same for every pair of rows in a table, the function is linear. For a non-linear function, the **average rate of change** on an interval uses the endpoints.
- **Reading graphs:** a rising graph means the output is increasing, a flat part means no change, a falling graph means decreasing. Steeper means a faster rate.

## Worked examples

:::example
Decide whether each relation is a function. (a) $\{(2, 5), (3, -1), (2, 7), (4, 5)\}$ (b) $\{(1, 4), (2, 4), (3, 4)\}$

**Solution.**
1. (a) List the inputs: 2, 3, 2, 4. The input 2 appears twice, with outputs 5 and 7.
2. One input has two different outputs, so (a) is **not** a function.
3. (b) The inputs 1, 2, 3 are all different, so each input has exactly one output.
4. The repeated output 4 is allowed, so (b) **is** a function. Its domain is $\{1, 2, 3\}$ and its range is $\{4\}$.

**Answer:** (a) not a function; (b) a function.
:::

:::example
Let $f(x) = 2x^2 - 3x + 1$ and $g(x) = 4x - 7$. (a) Find $f(-2)$. (b) Find $x$ so that $g(x) = 13$.

**Solution.**
1. (a) Substitute with parentheses: $f(-2) = 2(-2)^2 - 3(-2) + 1$.
2. Simplify: $2(4) + 6 + 1 = 8 + 6 + 1 = 15$.
3. (b) Set the rule equal to 13: $4x - 7 = 13$.
4. Solve: $4x = 20$, so $x = 5$. Check: $g(5) = 20 - 7 = 13$. ✓

**Answer:** (a) $f(-2) = 15$; (b) $x = 5$.
:::

:::example
The sequence $7, 11, 15, 19, \dots$ is arithmetic. (a) Write a rule for the $n$th term. (b) Find the 25th term.

**Solution.**
1. Common difference: $11 - 7 = 4$ (also $15 - 11 = 4$, $19 - 15 = 4$).
2. Use $a_n = a_1 + (n - 1)d$: $a_n = 7 + 4(n - 1) = 4n + 3$.
3. (b) $a_{25} = 4(25) + 3 = 103$.
4. As a function, $f(n) = 4n + 3$ with domain $\{1, 2, 3, \dots\}$; it is linear with rate of change 4.

**Answer:** (a) $a_n = 4n + 3$; (b) 103.
:::

:::example
A tank is drained at a steady rate. The table shows the water left.

| Time $h$ (hours) | 0 | 2 | 5 | 8 |
|---|---|---|---|---|
| Water $W$ (liters) | 180 | 150 | 105 | 60 |

(a) Find the rate of change and interpret it. (b) Write a function for $W$. (c) Give a sensible domain and range.

**Solution.**
1. (a) From $h = 0$ to $h = 2$: $\frac{150 - 180}{2 - 0} = -15$. From 2 to 5: $\frac{105 - 150}{3} = -15$. From 5 to 8: $\frac{60 - 105}{3} = -15$. The rate is constant, so the function is linear. The tank loses 15 liters per hour.
2. (b) The starting amount is 180, so $W(h) = 180 - 15h$.
3. (c) The tank is empty when $180 - 15h = 0$, i.e. $h = 12$. So the domain is $0 \le h \le 12$.
4. The water goes from 180 down to 0, so the range is $0 \le W \le 180$.

**Answer:** (a) $-15$ liters per hour; (b) $W(h) = 180 - 15h$; (c) domain $0 \le h \le 12$, range $0 \le W \le 180$.
:::

## Common mistakes

:::warning
- Calling a relation "not a function" because an **output** repeats. Only a repeated **input** with different outputs breaks the rule.
- Reading $f(3)$ as "$f$ times 3", or confusing "find $f(4)$" with "find $x$ so that $f(x) = 4$".
- Mixing up domain (inputs, $x$) and range (outputs, $y$).
- Using $a_n = a_1 + nd$ instead of $a_1 + (n - 1)d$, which gives a term one step too far.
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc NB
Which relation is a function?
A. $\{(1, 2), (1, 3), (4, 5)\}$
B. $\{(2, 0), (3, 0), (4, 0)\}$
C. $\{(5, 1), (6, 2), (5, 9)\}$
D. $\{(0, 0), (0, 1), (1, 1)\}$
::key B
Every input (2, 3, 4) appears once; the repeated output 0 is allowed. A, C and D each pair one input with two outputs.

::mc TH
If $f(x) = 3x - 5$, what is $f(4)$?
A. 7
B. 2
C. 12
D. 17
::key A
$f(4) = 3(4) - 5 = 12 - 5 = 7$. Choice D adds 5 instead of subtracting.

::mc NB
What is the domain of the relation $\{(-1, 6), (0, 3), (2, 6), (5, -4)\}$?
A. $\{-4, 3, 6\}$
B. $\{-1, 0, 2, 5\}$
C. $\{-1, 0, 2, 5, 6\}$
D. $\{-4, -1, 0, 2, 3, 5, 6\}$
::key B
The domain is the set of first coordinates: $\{-1, 0, 2, 5\}$. Choice A is the range.

::mc TH
If $g(x) = x^2 + 1$, what is $g(-3)$?
A. $-8$
B. 7
C. 10
D. $-5$
::key C
$(-3)^2 + 1 = 9 + 1 = 10$. Choice A computes $-3^2$ as $-9$.

::mc TH
What is the next term of the arithmetic sequence $13, 9, 5, 1, \dots$?
A. $-3$
B. $-4$
C. 3
D. $-1$
::key A
The common difference is $-4$, so the next term is $1 - 4 = -3$.

::mc NB
What is the common difference of the arithmetic sequence $2.5, 4, 5.5, 7, \dots$?
A. $-1.5$
B. 2.5
C. 4
D. 1.5
::key D
$4 - 2.5 = 1.5$ (also $5.5 - 4$ and $7 - 5.5$).

::mc NB
Each choice describes a graph in the coordinate plane. Which graph does **not** represent a function?
A. A straight line that slants upward
B. A U-shaped parabola that opens upward
C. A circle centered at the origin with radius 3
D. A horizontal line through $(0, 2)$
::key C
A vertical line such as $x = 0$ crosses the circle twice (at $y = 3$ and $y = -3$), so it fails the vertical line test.

::mc TH
The height of a stack of paper in a printer tray, in centimeters, is $h(t) = 50 - 4t$, where $t$ is the number of minutes after the printer starts running. For what value of $t$ is $h(t) = 18$?
A. $-22$
B. 8
C. 17
D. 32
::key B
$50 - 4t = 18 \Rightarrow -4t = -32 \Rightarrow t = 8$. Choice A computes $h(18)$ instead.

::mc TH
The table shows a linear function.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $y$ | 5 | 8 | 11 | 14 |

Which rule fits the table?
A. $y = x + 4$
B. $y = 5x$
C. $y = 3x + 2$
D. $y = 3x + 5$
::key C
The rate of change is 3 per step in $x$; at $x = 1$, $3(1) + b = 5$ gives $b = 2$. Choice A works only for $x = 1$.

::mc TH
What is the domain of $f(x) = \sqrt{x - 3}$?
A. $x \ge 3$
B. $x > 3$
C. $x \ge -3$
D. All real numbers
::key A
The expression under the square root must be at least 0: $x - 3 \ge 0$, so $x \ge 3$. Choice B wrongly leaves out $x = 3$, where $f(3) = 0$.

::mc TH
Which rule gives the $n$th term of the arithmetic sequence $6, 10, 14, 18, \dots$?
A. $a_n = 4n + 6$
B. $a_n = 4n + 2$
C. $a_n = 6n + 4$
D. $a_n = 2n + 4$
::key B
$a_n = 6 + 4(n - 1) = 4n + 2$. Check: $a_1 = 6$, $a_2 = 10$. Choice A uses $a_1 + nd$ and gives $a_1 = 10$.

::mc TH
If $f(x) = -2x^2 + x$, what is $f(-3)$?
A. 33
B. $-15$
C. $-21$
D. 15
::key C
$-2(-3)^2 + (-3) = -2(9) - 3 = -18 - 3 = -21$. Choice A squares $-2x$ instead.

::mc TH
A graph shows a hiker's distance from camp over 5 hours. From hour 0 to hour 2 the graph rises steadily from 0 km to 4 km. From hour 2 to hour 3 it is a horizontal segment. From hour 3 to hour 5 it falls steadily back to 0 km. What was the hiker doing between hour 2 and hour 3?
A. Walking back toward camp
B. Staying 4 km from camp (resting)
C. Walking away from camp faster than before
D. Arriving back at camp
::key B
A horizontal segment means the distance did not change, so the hiker stayed 4 km from camp.

::mc TH
The table shows a linear function. What is its rate of change?

| $x$ | $-2$ | 1 | 4 | 10 |
|---|---|---|---|---|
| $y$ | 9 | 3 | $-3$ | $-15$ |
A. $-2$
B. 2
C. $-\frac{1}{2}$
D. $-6$
::key A
$\frac{3 - 9}{1 - (-2)} = \frac{-6}{3} = -2$, and every other pair of rows gives $-2$ as well. Choice C inverts the ratio.

::mc TH
If $f(x) = 5 - x$ and $g(x) = 2x + 1$, what is $f(2) + g(-3)$?
A. 8
B. $-2$
C. 2
D. $-8$
::key B
$f(2) = 3$ and $g(-3) = -6 + 1 = -5$; $3 + (-5) = -2$.

::mc VD
What is the range of $f(x) = |x| - 3$?
A. All real numbers
B. $y \ge 0$
C. $y \le -3$
D. $y \ge -3$
::key D
$|x| \ge 0$ for all $x$, so $|x| - 3 \ge -3$, and every value $\ge -3$ is reached. Choice B is the range of $|x|$ alone.

::mc VD
In an arithmetic sequence, the 3rd term is 14 and the 8th term is 39. What is the 20th term?
A. 94
B. 99
C. 104
D. 100
::key B
From term 3 to term 8 is 5 steps: $5d = 39 - 14 = 25$, so $d = 5$ and $a_1 = 14 - 2(5) = 4$. Then $a_{20} = 4 + 19(5) = 99$. Choice C uses $a_1 + 20d = 104$, one step too far; choice A stops one step short.

::mc VD
For the function $f(x) = ax - 7$, $f(3) = 11$. What is $f(-2)$?
A. $-5$
B. 5
C. $-19$
D. 19
::key C
$3a - 7 = 11 \Rightarrow a = 6$, so $f(-2) = 6(-2) - 7 = -19$.

::mc VD
A kayak rental costs $C(h) = 15 + 8h$ dollars, where $h$ is a whole number of hours from 1 to 6. What is the range of $C$?
A. $\{1, 2, 3, 4, 5, 6\}$
B. All real numbers from 23 to 63
C. $\{15, 23, 31, 39, 47, 55, 63\}$
D. $\{23, 31, 39, 47, 55, 63\}$
::key D
The domain is $\{1, 2, 3, 4, 5, 6\}$; the outputs are $15 + 8h$: 23, 31, 39, 47, 55, 63. Choice C includes $h = 0$, which is not allowed; choice B ignores that $h$ must be a whole number.

::mc VD
What is the average rate of change of $f(x) = x^2$ from $x = 1$ to $x = 5$?
A. 6
B. 4
C. 24
D. 10
::key A
$\frac{f(5) - f(1)}{5 - 1} = \frac{25 - 1}{4} = 6$. Choice C forgets to divide by the change in $x$.

::sa TH
If $f(x) = 7 - 2x$, what is $f(-4)$?
::key 15
$7 - 2(-4) = 7 + 8 = 15$.

::sa TH
What is the 15th term of the arithmetic sequence $3, 8, 13, \dots$?
::key 73
$d = 5$; $a_{15} = 3 + 14(5) = 73$.

::sa TH
If $g(x) = \dfrac{x + 5}{3}$, for what value of $x$ is $g(x) = 4$?
::key 7
$\frac{x + 5}{3} = 4 \Rightarrow x + 5 = 12 \Rightarrow x = 7$.

::sa TH
The table shows the temperature of a liquid being heated at a constant rate. What is the rate of change, in degrees per minute?

| Time (minutes) | 0 | 5 | 10 |
|---|---|---|---|
| Temperature (°C) | 20 | 32.5 | 45 |
::key 5/2 | 2.5
$\frac{32.5 - 20}{5 - 0} = \frac{12.5}{5} = 2.5$ (and $\frac{45 - 32.5}{5} = 2.5$).

::sa VD
The relation $\{(1, 4), (3, k), (5, 8), (3, 10)\}$ is a function. What is the value of $k$?
::key 10
The input 3 appears twice, so for a function both pairs must have the same output: $k = 10$.

::sa TH
If $f(x) = 2x - 3$, what is the value of $f(f(4))$?
::key 7
$f(4) = 8 - 3 = 5$, then $f(5) = 10 - 3 = 7$.

::sa VD
An arithmetic sequence has first term $-8$ and common difference 3.5. Which term of the sequence is equal to 41? (Enter the term number $n$.)
::key 15
$-8 + (n - 1)(3.5) = 41 \Rightarrow (n - 1)(3.5) = 49 \Rightarrow n - 1 = 14 \Rightarrow n = 15$.

::sa VD
The total amount a customer has paid for a streaming service is a linear function of the number of months $m$, including a one-time sign-up fee. After 3 months the customer has paid \$52, and after 8 months \$112. What is the sign-up fee, in dollars (the amount at $m = 0$)?
::key 16
Rate $= \frac{112 - 52}{8 - 3} = \frac{60}{5} = 12$ dollars per month. At $m = 0$: $52 - 3(12) = 16$.

::sa VD
What is the average rate of change of $f(x) = x^2 - 4x$ from $x = -1$ to $x = 3$?
::key -2
$f(-1) = 1 + 4 = 5$ and $f(3) = 9 - 12 = -3$; $\frac{-3 - 5}{3 - (-1)} = \frac{-8}{4} = -2$.

::sa VD
A candle is 30 cm tall when it is lit and burns at a constant rate. After 2 hours it is 25.5 cm tall. How many hours after it is lit will the candle be 12 cm tall?
::key 8
The candle burns $\frac{30 - 25.5}{2} = 2.25$ cm per hour, so $h(t) = 30 - 2.25t$. Set $30 - 2.25t = 12$: $2.25t = 18$, $t = 8$.
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Identifying functions |
| 2 | Evaluating functions |
| 3 | Domain of a relation |
| 4 | Evaluating functions |
| 5 | Arithmetic sequences |
| 6 | Common difference |
| 7 | Vertical line test |
| 8 | Solving $f(x) = k$ |
| 9 | Rule from a table |
| 10 | Domain of a function |
| 11 | $n$th term of a sequence |
| 12 | Evaluating functions |
| 13 | Interpreting a graph |
| 14 | Rate of change from a table |
| 15 | Evaluating two functions |
| 16 | Range of a function |
| 17 | Arithmetic sequences |
| 18 | Finding a parameter |
| 19 | Range in context |
| 20 | Average rate of change |
| 21 | Evaluating functions |
| 22 | Arithmetic sequences |
| 23 | Solving $g(x) = k$ |
| 24 | Rate of change from a table |
| 25 | Identifying functions |
| 26 | Function notation |
| 27 | Arithmetic sequences |
| 28 | Linear function from two points |
| 29 | Average rate of change |
| 30 | Linear model word problem |

</div>
