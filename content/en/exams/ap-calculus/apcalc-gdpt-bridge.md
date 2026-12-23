---
title: From Vietnam's Grade 11–12 math to AP Calculus: what carries over
description: A unit-by-unit map from Vietnam's 2018 Grade 11–12 math program to AP Calculus: what you already know, what AP asks more strictly and what is new.
minutes: 30
type: guide
---

:::goals
- See which AP Calculus units already have a base in Grade 11–12 math.
- Spot the topics that share a name but ask for a different kind of answer.
- List what is truly new, so you do not start over from zero.
- Choose a plan that fits the grade you are in.
:::

"But I have already learned derivatives and integrals." That is half true. Students from Vietnam arrive at AP Calculus with a real head start: limits, derivatives, curve sketching, areas. Then many are surprised by their free-response scores.

Missing formulas are not the reason. AP asks about the same ideas in another way: reading from a table, writing reasons in sentences, naming theorems. This page puts the two programs side by side so you can see what carries over and what to add.

## The ten units, side by side

Vietnam's three main textbook series all follow the same learning outcomes of the 2018 national program, so this table works for any of them, even if the chapter order differs.

| Unit | Grade 11–12 math already gives you | AP Calculus adds | Status |
|---|---|---|---|
| 1. Limits, continuity | [Limits of functions](lesson:function-limits), [continuity](lesson:continuity), [asymptotes](lesson:asymptotes) | Squeeze theorem, limits from graphs and tables, the intermediate value theorem written as an argument | **Base in place** |
| 2. Derivative: definition, rules | [Definition](lesson:derivative-definition), [rules](lesson:differentiation-rules) | Estimating a derivative from a table, recognizing a limit as a derivative | **Base in place** |
| 3. Composite, implicit, inverse | Chain rule, [second derivative](lesson:second-derivative) | Implicit differentiation, inverse functions, $\arcsin x$ and $\arctan x$ | **Half new** |
| 4. Applications in context | Velocity, acceleration, [real problems](lesson:derivative-real-problems) | Related rates, linear approximation, L'Hôpital's rule, interpretations with units | **Half new** |
| 5. Curve analysis, extrema | [Monotonicity, extrema](lesson:monotonicity-extrema), [maximum and minimum values](lesson:max-min-values) | Mean value theorem, concavity, inflection points, reasons in sentences | **Same name, stricter** |
| 6. Integration, accumulation | [Antiderivatives](lesson:antiderivatives), [definite integrals](lesson:definite-integrals) | Riemann and trapezoidal sums, the derivative of $\displaystyle\int_a^xf(t)\,dt$, substitution; BC adds parts, partial fractions, improper integrals | **Mostly new** |
| 7. Differential equations | Not in the core program | Slope fields, separation, exponential models; BC adds Euler and logistic growth | **New** |
| 8. Applications of integration | [Area and volume](lesson:integral-applications) | Average value, cross sections of any shape, rotation about lines other than the $x$-axis | **Same name, stricter** |
| 9. Parametric, vector, polar (BC) | Vectors, coordinates | All the calculus of parametric and polar curves | **New** |
| 10. Infinite series (BC) | [Geometric progressions](lesson:geometric-progressions), [infinite geometric sums](lesson:sequence-limits) | Convergence tests, Taylor series, error bounds | **New** |

The middle column follows the learning outcomes in Vietnam's 2018 math program (Circular 32/2018). Substitution, integration by parts, inflection points and differential equations are not in its core outcomes. If your school teaches them anyway, so much the better.

## One idea, two ways to answer

Read this part slowly. The two examples take problems you already know and rewrite them the way AP wants to see them.

:::example From a table of variations to a sentence
Find the absolute maximum of $f(x)=x^3-3x^2+2$ on $[0, 4]$ and justify your answer.

**Solution.** In a Grade 12 paper you would draw a table of variations and conclude. In AP that table is scratch work; the reason has to be in words.

We have $f'(x)=3x^2-6x=3x(x-2)$, which is $0$ at $x=0$ and $x=2$.

$f$ is continuous on $[0, 4]$, so we compare the candidates: $f(0)=2$, $f(2)=-2$, $f(4)=18$.

So the absolute maximum value of $f$ on $[0, 4]$ is $18$, at $x=4$.

Written out: "$f$ is continuous on $[0, 4]$. The candidates are $x=0$, $x=2$ and $x=4$. Since $f(0)=2$, $f(2)=-2$ and $f(4)=18$, the absolute maximum value is $18$."
:::

:::example An integral with no formula
A cyclist's velocity is measured at a few moments. Use a trapezoidal sum with three subintervals to estimate the distance traveled in the first $6$ minutes.

| $t$ (minutes) | $0$ | $1$ | $4$ | $6$ |
|---|---|---|---|---|
| $v(t)$ (meters per minute) | $0$ | $180$ | $240$ | $200$ |

**Solution.** In Grade 12 you need a formula for $v$ to find an antiderivative. Here there is no formula, only four numbers. AP likes this type very much, and the subintervals are often unequal.

Each subinterval is a trapezoid, so
$$\int_0^6v(t)\,dt\approx1\cdot\frac{0+180}{2}+3\cdot\frac{180+240}{2}+2\cdot\frac{240+200}{2}=90+630+440=1160.$$

So the cyclist travels about $1160$ meters in the first $6$ minutes.
:::

## Small differences that trip people up

- **Decimal mark.** AP writes $3.142$ with a point and wants exactly three digits after it. The habit of rounding to two places costs points.
- **Intervals.** AP writes $(a, b)$ and $[a, b]$ with commas, not semicolons.
- **Notation.** In AP, $\tan^{-1}x$ means $\arctan x$, not $\dfrac{1}{\tan x}$.
- **No need to simplify.** You may stop at $\dfrac{24.5}{12}$. A wrong simplification can lose the answer point.
- **Units.** When a question says "indicate units of measure", the units are worth a point of their own.
- **"Must there be ..." questions.** They are asking for a theorem: intermediate value for a value of the function, mean value for a value of the derivative.

## Three plans by grade

**In Grade 10.** You have the most time, so do not rush into calculus. Make functions, trigonometry, exponentials and logarithms solid first. The [AP Precalculus](exam:ap-precalculus) track is a good stepping stone.

**In Grade 11.** Whenever your class covers a derivative topic, read the matching AP lesson. Spend the last two months of the school year on Units 3 and 4, where school leaves the biggest gaps.

**In Grade 12, exam in May.** Time is short, so be selective. Here is an 18-week frame to stretch or shrink:

| Weeks | Main work |
|---|---|
| 1–2 | Take the [diagnostic](lesson:apcalc-diagnostic); skim Units 1, 2 |
| 3–5 | Units 3, 4: [implicit and inverse](lesson:apcalc-implicit-inverse), [related rates](lesson:apcalc-contextual-applications) |
| 6–7 | Unit 5: [arguing about extrema](lesson:apcalc-analytical-applications), with the [justification lab](lesson:apcalc-justification-lab) |
| 8–11 | Units 6, 7: the most new material; do not cut time here |
| 12–13 | Unit 8: [area and volume](lesson:apcalc-area-volume); practice [Desmos](lesson:apcalc-desmos-bluebook) |
| 14–16 | AB: practice exams and corrections. BC: Units 9, 10 |
| 17–18 | Timed [multiple choice](lesson:apcalc-practice-exam-ab) and [free response](lesson:apcalc-frq-exam-ab), then the [final week](lesson:apcalc-final-week) |

If you are taking BC, start Units 9 and 10 about three weeks earlier than this frame suggests.

## Words to know first

The exam and your answers are in English. These are the phrases that matter most, with their Vietnamese equivalents.

:::terms
increasing | đồng biến
decreasing | nghịch biến
relative maximum, relative minimum | cực đại, cực tiểu
absolute maximum, absolute minimum | giá trị lớn nhất, nhỏ nhất
critical point | điểm tới hạn
point of inflection | điểm uốn
concave up, concave down | lõm lên, lõm xuống
differentiable, continuous | khả vi, liên tục
rate of change | tốc độ thay đổi
tangent line | tiếp tuyến
slope field | trường hướng
separation of variables | tách biến
cross section | thiết diện
total distance, displacement | tổng quãng đường, độ dời
justify your answer | giải thích câu trả lời
units of measure | đơn vị đo
:::

Look back at the first table and you will see that you are not starting from zero. The base is there, and the new parts have clear names, ready to be learned one at a time. The next step is a light one: the 18 questions of the [diagnostic](lesson:apcalc-diagnostic) will tell you which unit to start with.
