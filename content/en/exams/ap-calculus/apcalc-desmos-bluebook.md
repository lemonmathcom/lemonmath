---
title: Desmos in Bluebook: 7 moves for AP Calculus
description: Seven Desmos moves for the 2027 AP Calculus exam: radians, exact intersections, derivatives, integrals, distance, polar curves, and what to write by hand.
minutes: 35
type: guide
---

:::goals
- Know which parts of the exam open Desmos and which do not.
- Master seven moves that cover every calculator question.
- Keep full precision in the middle steps so the final three decimals are right.
- Write the setup on paper before you copy a calculator result.
:::

Since AP Calculus moved to Bluebook, the Desmos graphing calculator sits right inside the exam screen. You may also bring up to two approved handheld graphing calculators. A scientific calculator does not replace a graphing calculator on this exam, so Desmos is worth practicing properly.

The good news is that you do not need all of Desmos. The exam expects four abilities: graph a function, solve an equation, find a derivative at a point and evaluate a definite integral. The seven moves below cover all four.

## When Desmos is available

| Part of the exam (from May 2027) | Questions | Time | Desmos |
|---|---|---|---|
| Multiple choice, Part A | 29 | 62 minutes | not available |
| Multiple choice, Part B | 13 | 38 minutes | available, graphing calculator required |
| Free response, Part A | 2 | 30 minutes | available, graphing calculator required |
| Free response, Part B | 4 | 60 minutes | not available |

Checked on December 23, 2026 against the College Board's [AP Calculus AB exam page](https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam) and [calculator policy](https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/exam-policies/calculator-policy). About two thirds of the testing time has no calculator, so Desmos helps on 15 questions while your hand skills carry the other 33.

## The seven core moves

Open Desmos in a Bluebook practice test, or the free web version, and type along. The exam version can differ from the web version in small ways, so run through all seven moves inside Bluebook at least once before exam day.

**1. Check radians.** Type `cos(pi)`. You must see $-1$. If you see another number, press the wrench icon and choose Radians. Do this first, because degree mode spoils every question with a trig function.

**2. Name your functions.** Type `f(x)=1+2ln(x+1)` and `g(x)=1+x^2/3`. From then on you write only `f` and `g`. Retyping a formula is exactly when a parenthesis goes missing.

**3. Find an intersection and keep every digit.** If you click the intersection, Desmos shows only three decimals: $(2.842, 3.692)$. To get the full value, add a line `f(b)~g(b){2<b<4}`. The `~` asks Desmos to find $b$, and the braces limit the search. Desmos returns $b=2.84176$ and remembers the name $b$ for later lines.

**4. A derivative at a point.** Type `f'(1.5)`. For the second derivative type `f''(1.5)`. Desmos gives a number, not a derivative formula.

**5. A definite integral.** Type `int` and the $\int$ sign appears; fill in the limits and the integrand: $\displaystyle\int_0^b\big(f(x)-g(x)\big)\,dx$. Remember the `dx`. The result here is $2.10809$.

**6. Total distance.** For a velocity $v$, type $\displaystyle\int_0^5|v(t)|\,dt$. The absolute value bars are on the keypad, or type `abs(v(t))`. Without them you get displacement, not distance.

**7. Parametric and polar curves (BC).** Type `(x(t),y(t))` for a parametric curve and `r=3+2sin(2theta)` for a polar one. For an area, define `R(t)=3+2sin(2t)` and type $\dfrac12\displaystyle\int_0^{\pi/2}R(t)^2\,dt$. The result is $14.6394$.

## You may press it, but you must still write it

The calculator gives a number. The setup point lives in the line you write *before* that number. This table draws the boundary.

| Task | Desmos does | Your paper must show |
|---|---|---|
| Solve an equation | finds the solution | the equation, such as $C(t)=U(t)$, then the solution |
| Derivative at a point | finds the value | $C'(8)\approx-1.482$ in standard notation |
| Definite integral | finds the value | the integral with limits and $dx$, then the result |
| Greatest value on an interval | evaluates each candidate | the list of candidates, the comparison, the conclusion |
| Increasing, concavity, inflection | draws a graph so you can *check* | a reason using the sign of $f'$ or $f''$; "the graph shows it" is not accepted |

Do not copy calculator syntax onto your paper. The reader reads $\displaystyle\int_0^4E(t)\,dt$, not `int(E,0,4)`.

## Three questions to try with Desmos

:::example Multiple choice, Part B: equal rates of change
Let $f(x)=e^{0.4x}$ and $g(x)=3\sin x$ for $0\le x\le1.5$. At what value of $x$ are the lines tangent to the two graphs parallel?
A. $0.142$
B. $0.402$
C. $1.041$
D. $1.341$

**Solution.** The tangent lines are parallel when $f'(x)=g'(x)$. Graph `f'(x)` and `g'(x)` and find where they meet on $[0, 1.5]$: $x\approx1.341$. The answer is **D**.

Option B solves $f(x)=g(x)$, which is where the graphs cross. Typing the functions instead of their derivatives is the most common slip here.
:::

:::example Multiple choice, Part B: distance is not displacement
A particle has velocity $v(t)=\cos\left(t^2\right)$ for $0\le t\le2$. Which number is closest to the total distance traveled by the particle?
A. $0.461$
B. $0.977$
C. $1.493$
D. $1.955$

**Solution.** The total distance is $\displaystyle\int_0^2\left|\cos\left(t^2\right)\right|dt\approx1.493$. The answer is **C**.

Option A is $\displaystyle\int_0^2\cos\left(t^2\right)dt$, the displacement. Option B is the distance traveled before the particle turns around.
:::

:::example Free response, Part A: from the screen to the paper
Water flows into a tank at a rate of $R(t)=6\sqrt{t}\,e^{-t/5}$ liters per minute for $0\le t\le10$. At time $t=0$ the tank holds $8$ liters. How many liters are in the tank at time $t=10$?

**Solution.** On the screen: type `R(t)=6sqrt(t)e^(-t/5)`, then $8+\displaystyle\int_0^{10}R(t)\,dt$.

On paper, write exactly two lines:
$$8+\int_0^{10}R(t)\,dt\approx51.906.$$

So at time $t=10$ minutes the tank holds about $51.906$ liters. The first line earns the setup point, and the number with its units earns the answer point.
:::

## Slips that happen under pressure

:::warning
- **Rounding midway.** With $b=2.8$ instead of $2.84176$, the area in move 5 comes out as $2.107$ instead of $2.108$. Name the value and call it by name.
- **Missing parentheses in a denominator.** `1/x+1` means $\dfrac1x+1$; you need `1/(x+1)` for $\dfrac{1}{x+1}$.
- **Squaring the wrong thing.** `sin(x)^2` is $\left(\sin x\right)^2$, while `sin(x^2)` is $\sin\left(x^2\right)$.
- **Trusting the window.** There may be another intersection off the screen. Set the $x$-axis to the interval in the question before you count solutions.
- **Too few digits.** An answer needs three decimal places: $1.303$, not $1.3$.
:::

Try three sessions of 20 minutes that do nothing but these seven moves. Then take Part A of the [AB free-response exam](lesson:apcalc-frq-exam-ab) or the [BC one](lesson:apcalc-frq-exam-bc) with a 30-minute timer. Once your fingers stop searching for syntax, your mind is free to think about the problem.
