---
title: AP Calculus justification lab: how to write reasons that score
description: Eight places where AP Calculus students lose reasoning points, each with a losing answer beside a full-mark one, plus sentence cards to practice.
minutes: 45
type: guide
---

:::goals
- Recognize the eight kinds of reasoning that lose the most free-response points.
- Tell a local argument from a global one.
- Write short reasons that name the right function.
- Turn an incomplete answer into one that scores.
:::

Picture two students who both find the exact moment when a tank holds the most water. One earns the justification point and the other does not, although the final numbers are identical. On the 2025 AP Calculus AB exam, only about $7\%$ of papers earned that point in Question 1. The others were not missing knowledge. They were missing a line.

So this page teaches no new theorem. Each section puts a losing answer beside a full-mark one so that you can see which line is missing. The sample answers were written by Lemonmath as illustrations; they are not real student papers. The percentages come from the College Board's [2025 Chief Reader Report](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-calculus-ab-bc.pdf).

## The eight hardest reasoning points

The table shows which points few students earned. The fewer who earned one, the more it is worth your practice time.

| Reasoning point | Question on the 2025 exam | Papers that earned it |
|---|---|---|
| Sign analysis of both velocities on the whole interval | AB Question 5 | about $3\%$ |
| Why this is the point farthest from the axis | BC Question 2 | about $6\%$ |
| Why this is the maximum on the whole interval | AB Question 1 | about $7\%$ |
| Checking both endpoints of the interval of convergence | BC Question 6 | about $14\%$ |
| Explaining inflection points from the given graph | AB Question 4 | about $18\%$ |
| Saying that differentiable implies continuous | AB Question 3 | about $27\%$ |
| Using the Lagrange error bound correctly | BC Question 5 | about $28\%$ |

## Four traps shared by AB and BC

### 1. The greatest value on an interval is not just a relative maximum

A derivative that changes from positive to negative tells you the point is higher than its *near neighbors*. It says nothing about a point farther away, least of all an endpoint.

:::compare Find the absolute maximum of f on [0, 6]
Let $f(x)=\dfrac{x^3}{3}-\dfrac{5x^2}{2}+4x+2$, so $f'(x)=(x-1)(x-4)$.
::lose
"$f'(1)=0$ and $f'$ changes from positive to negative at $x=1$. So $f$ has its absolute maximum at $x=1$, and it equals $\dfrac{23}{6}$."
::earn
"$f$ is continuous on $[0, 6]$ and $f'(x)=0$ at $x=1$ and $x=4$. We have $f(0)=2$, $f(1)=\dfrac{23}{6}$, $f(4)=-\dfrac23$ and $f(6)=8$. The absolute maximum is $8$, at $x=6$."
::why
The losing answer is not only missing a reason; it is wrong, because the greatest value is at an endpoint. A safe habit is a small table with both endpoints and every critical point.
:::

### 2. Analyze the sign on the whole interval, not at a few points

:::compare When does the particle move left, for t in [0, 5]?
The velocity of the particle is $v(t)=t^2-4t+3$.
::lose
"$v(0)=3>0$ and $v(2)=-1<0$. So the particle moves left around $t=2$."
::earn
"$v(t)=(t-1)(t-3)=0$ at $t=1$ and $t=3$. We have $v(t)>0$ on $(0, 1)$, $v(t)<0$ on $(1, 3)$ and $v(t)>0$ on $(3, 5)$. The particle moves left for $1<t<3$ because $v(t)<0$ there."
::why
Testing a few whole numbers does not show where the sign changes. Solve $v(t)=0$ first, then state the sign on *every* subinterval up to the end.
:::

### 3. Name the right function when you talk about inflection points

:::compare Why does g have an inflection point at x = 3?
You are given the graph of $f$, and $g(x)=\displaystyle\int_0^xf(t)\,dt$. On the graph, $f$ increases up to $x=3$ and then decreases.
::lose
"Because the graph changes from increasing to decreasing at $x=3$."
::earn
"Because $g'=f$ and $f$ changes from increasing to decreasing at $x=3$."
::why
Whose graph is "the graph"? The reader is not allowed to guess for you. Drop "it", "the graph" and "the function" when they stand alone, and write the name: $f$, $g$ or $g'$.
:::

### 4. Differentiable, therefore continuous, and only then the theorem

:::compare Is there a time when the temperature is exactly 60?
The temperature $T(t)$ is differentiable, with $T(2)=55$ and $T(5)=68$.
::lose
"Yes, because $60$ is between $55$ and $68$."
::earn
"$T$ is differentiable, so $T$ is continuous on $[2, 5]$. Because $T(2)=55<60<68=T(5)$, the intermediate value theorem gives a time $c$ in $(2, 5)$ with $T(c)=60$."
::why
A function that is not continuous could jump over $60$ and never reach it. Continuity is the real reason, and the question has already given it to you under the name "differentiable".
:::

## Two reasons that often come out backward

### 5. Speeding up or slowing down

:::compare Is the speed of the particle increasing or decreasing at t = 2?
You know that $v(2)=-3$ and $a(2)=-1$.
::lose
"Decreasing, because the acceleration is negative."
::earn
"Increasing, because $v(2)<0$ and $a(2)<0$ have the same sign."
::why
The velocity is at $-3$ and going lower, so its size is growing. The particle rushes left faster and faster. Always give the signs of *both* quantities.
:::

### 6. Overestimate or underestimate

:::compare Does the tangent line at x = 1 over- or underestimate f(1.2)?
You know that $f''(x)>0$ for all $x$ in $[1, 2]$.
::lose
"An underestimate, because $f$ is increasing."
::earn
"An underestimate, because $f''(x)>0$ on $[1, 1.2]$, so the graph of $f$ is concave up and the tangent line lies below it."
::why
Same conclusion, but only one reason is right. For tangent lines and trapezoids, talk about concavity. For left and right Riemann sums, talk about increasing and decreasing.
:::

## Two BC-only traps

### 7. The endpoints of an interval of convergence

:::compare Does the series converge at x = 4?
At $x=4$ the series becomes $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n}{\sqrt n}$.
::lose
"It converges by the alternating series test."
::earn
"The series alternates, the terms $\dfrac{1}{\sqrt n}$ decrease, and $\displaystyle\lim_{n\to\infty}\frac{1}{\sqrt n}=0$. So the series converges by the alternating series test, and $x=4$ is in the interval of convergence."
::why
Naming the test is not enough; show that its conditions hold. Do this at *both* endpoints, including the one where the series diverges.
:::

### 8. An error bound is a ceiling, not the error itself

:::compare Show that the error is less than 0.01
You know that $\left|f^{(4)}(x)\right|\le6$ on $[0, 0.4]$, and $T_3$ is the third-degree Taylor polynomial of $f$ about $0$.
::lose
"Error $=\dfrac{6}{4!}(0.4)^4=0.0064$."
::earn
"$\left|f(0.4)-T_3(0.4)\right|\le\dfrac{6}{4!}(0.4)^4=0.0064<0.01$."
::why
We do not know the size of the error. We only know it is no larger than $0.0064$. The $\le$ sign and the absolute value are exactly what earns the point.
:::

## Sentence cards: what they ask, what you write

Read the prompt, say your answer out loud, then turn the card. Once a day for a week, and these sentences will come to you when you need them.

:::warmup Twelve sentence cards
? "Justify that $f$ has a relative maximum at $x=a$."
= "$f'$ changes from positive to negative at $x=a$."
? "Justify that $f$ has a relative minimum at $x=a$."
= "$f'$ changes from negative to positive at $x=a$."
? "Find the absolute maximum of $f$ on $[a, b]$. Justify."
= "$f$ is continuous on $[a, b]$. The candidates are the endpoints and the critical points." Then make the table of values and compare.
? "Explain why the graph of $f$ has a point of inflection at $x=a$."
= "$f''$ changes sign at $x=a$." If you are given the graph of $f'$: "$f'$ changes from increasing to decreasing at $x=a$."
? "Must there be a time $c$ with $f(c)=k$?"
= "$f$ is differentiable, so $f$ is continuous on $[a, b]$. Because $k$ is between $f(a)$ and $f(b)$, the IVT guarantees such a $c$."
? "Must there be a time $c$ with $f'(c)=m$?"
= "$f$ is differentiable on $(a, b)$ and continuous on $[a, b]$, and $\dfrac{f(b)-f(a)}{b-a}=m$. By the MVT, there is such a $c$."
? "Is the speed increasing at $t=c$?"
= "Yes, because $v(c)$ and $a(c)$ have the same sign."
? "When does the particle change direction?"
= "At $t=c$, because $v$ changes sign at $t=c$."
? "Is the left Riemann sum an underestimate?"
= "Yes, because $f$ is increasing on $[a, b]$."
? "Is the tangent line approximation an overestimate?"
= "Yes, because $f''(x)<0$ on the interval, so the graph of $f$ is concave down and the tangent line lies above it."
? "Interpret $R'(3)$ in context."
= "At time $t=3$ hours, the rate at which water enters the tank is increasing (or decreasing) at ... liters per hour per hour." Three parts: time, quantity, units.
? "Use L'Hôpital's rule."
= "$\displaystyle\lim_{x\to a}f(x)=0$ and $\displaystyle\lim_{x\to a}g(x)=0$, so L'Hôpital's rule applies." Do not write $\dfrac00$ as if it were an answer.
:::

## Your turn: repair the answer

Each of the four answers below has a right or nearly right conclusion but misses the reasoning point. Give yourself about a minute to rewrite each one.

:::exercise
For $h'(x)=x(x-3)$ on $[-1, 4]$, a student writes: "The derivative is $0$ at $x=3$, so $h$ has a relative minimum at $x=3$." Repair the sentence.

::hint
**What you need:** $h'(3)=0$ only says that $x=3$ is a critical point.

::solution
For $0<x<3$ we have $h'(x)<0$. For $3<x<4$ we have $h'(x)>0$.

A full-mark sentence: "$h$ has a relative minimum at $x=3$ because $h'$ changes from negative to positive there."

**Answer.** Add the reason that $h'$ changes from negative to positive at $x=3$.
:::

:::exercise
Again $h'(x)=x(x-3)$ on $[-1, 4]$, and $h(0)=5$. A student writes: "The absolute minimum of $h$ is at $x=3$ because it is the only relative minimum." Check the claim and write a global argument.

::hint
**What you need:** $h(x)=\dfrac{x^3}{3}-\dfrac{3x^2}{2}+5$. The candidates are $-1$, $0$, $3$, $4$.

::solution
$h$ is continuous on $[-1, 4]$ and $h'(x)=0$ at $x=0$ and $x=3$. We have
$$h(-1)=-\frac13-\frac32+5=\frac{19}{6},\quad h(0)=5,\quad h(3)=9-\frac{27}{2}+5=\frac12,\quad h(4)=\frac{64}{3}-24+5=\frac73.$$

The smallest of these four numbers is $\dfrac12$.

So the absolute minimum of $h$ on $[-1, 4]$ is $\dfrac12$, at $x=3$. The student found the right place, but without comparing the endpoints there was no global argument.

**Answer.** $\dfrac12$, at $x=3$.
:::

:::exercise
A function $W$ is twice differentiable, with $W'(1)=2$ and $W'(4)=8$. A student writes: "There is a $c$ with $W''(c)=2$ because $\dfrac{8-2}{4-1}=2$." What is missing?

::hint
**What you need:** the mean value theorem is being applied to $W'$, so the hypotheses must be about $W'$.

::solution
The hypotheses of the theorem are missing.

A full-mark answer: "$W$ is twice differentiable, so $W'$ is differentiable and therefore continuous on $[1, 4]$. Because $\dfrac{W'(4)-W'(1)}{4-1}=2$, the mean value theorem gives a $c$ in $(1, 4)$ with $W''(c)=2$."

**Answer.** The missing line: $W'$ is differentiable and therefore continuous on $[1, 4]$.
:::

:::exercise
The number of visitors in a museum changes at a rate of $V(t)$ people per hour, and $V'(2)=-15$. A student writes: "At time $t=2$, the number of visitors is decreasing by $15$ people." Repair the sentence.

::hint
**What you need:** $V$ is already a rate. $V'$ tells you how that rate is changing.

::solution
$V'(2)$ is about $V$, the *rate of change* of the number of visitors, not about the number itself.

A full-mark sentence: "At time $t=2$ hours, the rate of change of the number of visitors is decreasing at $15$ people per hour per hour."

Whether the number of visitors is rising or falling at that moment depends on the sign of $V(2)$, which is not given.

**Answer.** The rate of change of the number of visitors is decreasing at $15$ people per hour per hour.
:::

If you take only one thing from this page, take this question: "Does my reader have to guess anything?" When the answer is no, the reasoning point is nearly yours. Now try the [AB free-response exam](lesson:apcalc-frq-exam-ab) or the [BC free-response exam](lesson:apcalc-frq-exam-bc).
