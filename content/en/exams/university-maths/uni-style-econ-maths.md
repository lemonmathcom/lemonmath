---
title: "Multiple-choice practice: Mathematics for economists (economics)"
description: A 20-question, 30-minute paper in the multiple-choice style of economics schools: marginal values, elasticity, profit, surplus, continuous interest, production.
minutes: 30
type: test
---

At economics universities, first-year maths rarely asks for a bare calculation. Every derivative comes with a meaning: marginal revenue, the price elasticity of demand, the marginal product of labour. This paper trains you to read an economics question quickly, see the maths behind it, and then get the calculation right.

There are 20 questions to answer in 30 minutes. Lemonmath wrote the paper, following the structure of the Mathematics for Economists exam that the Faculty of Mathematical Economics at the National Economics University in Hanoi published: 40 four-option multiple-choice questions in 60 minutes, no notes. This paper is half that length with the same time per question, so it is also the first half of a real exam sitting. It is not a real exam from any university.

## How to take this paper

| | Questions 1–20 |
|---|---|
| Time | 30 minutes |
| Question types | 17 single-answer multiple choice, 3 fill-in answers |
| Calculator | allowed |

1. Set a 30-minute timer, work straight through, then submit to see your score.
2. For each worded question, underline three things before you calculate: which quantity is the variable, which is the function, and whether the question asks for a value, a derivative or an integral.
3. Each fill-in answer is a whole number. Decimals in the options are rounded to two decimal places.

## The paper

:::quiz test
::mc TH
The demand function for a product is $Q = 100 - 2P$. The marginal revenue at output $Q = 30$ is
A. $20$
B. $30$
C. $40$
D. $10$
::key A
From the demand function, $P = 50 - \dfrac{Q}{2}$, so revenue is $R(Q) = PQ = 50Q - \dfrac{Q^2}{2}$ and $MR = R'(Q) = 50 - Q$. At $Q = 30$: $MR = 20$.

::mc TH
For the demand function $Q = 100 - 2P$, the price elasticity of demand at $P = 20$ is
A. $-2$
B. $-\dfrac{1}{2}$
C. $-\dfrac{2}{3}$
D. $-\dfrac{3}{2}$
::key C
$\varepsilon = \dfrac{dQ}{dP}\cdot\dfrac{P}{Q}$. At $P = 20$ we have $Q = 60$, so $\varepsilon = -2 \cdot \dfrac{20}{60} = -\dfrac{2}{3}$: a $1\%$ price rise lowers the quantity demanded by about $0.67\%$.

::mc TH
The total cost function is $C(Q) = Q^3 - 6Q^2 + 15Q + 20$. The smallest value of the marginal cost is
A. $2$
B. $3$
C. $12$
D. $15$
::key B
$MC = C'(Q) = 3Q^2 - 12Q + 15$ is a parabola with vertex at $Q = 2$, so the smallest $MC$ is $12 - 24 + 15 = 3$. Note that the question asks for the value of $MC$, not for $Q$.

::sa VD
A monopolist has inverse demand $P = 60 - Q$ and cost function $C(Q) = Q^2 + 12Q + 20$. Find the maximum profit.
::key 268
Profit is $\pi(Q) = (60 - Q)Q - Q^2 - 12Q - 20 = -2Q^2 + 48Q - 20$. $\pi'(Q) = 0$ at $Q = 12$, and $\pi'' = -4 < 0$. The maximum profit is $\pi(12) = -288 + 576 - 20 = 268$.

::mc NB
With demand $Q_D = 40 - 2P$ and supply $Q_S = -5 + 3P$, the market equilibrium $(P, Q)$ is
A. $(9, 18)$
B. $(8, 24)$
C. $(10, 20)$
D. $(9, 22)$
::key D
Set $Q_D = Q_S$: $40 - 2P = -5 + 3P$, so $P = 9$ and $Q = 40 - 18 = 22$.

::mc VD
Inverse demand is $P = 50 - Q^2$ and the market sells $Q_0 = 5$ units. The consumer surplus is
A. $\dfrac{125}{3}$
B. $\dfrac{250}{3}$
C. $125$
D. $\dfrac{375}{2}$
::key B
At $Q_0 = 5$, $P_0 = 25$. The consumer surplus is $\displaystyle CS = \int_0^5 (50 - Q^2)\,dQ - P_0Q_0 = 250 - \frac{125}{3} - 125 = \frac{250}{3}$.

::mc TH
You deposit $100$ million dong at $8\%$ a year, compounded continuously. After $5$ years the amount (million dong) is about
A. $140.00$
B. $146.93$
C. $149.18$
D. $108.33$
::key C
Continuous compounding: $V = V_0e^{rt} = 100e^{0.4} \approx 149.18$. The option $146.93 = 100 \cdot 1.08^5$ is annual compounding, not continuous.

::mc TH
The present value of $200$ million dong received in $10$ years, at $5\%$ a year compounded continuously, is about (million dong)
A. $121.31$
B. $122.78$
C. $100.00$
D. $164.87$
::key A
$PV = Ve^{-rt} = 200e^{-0.5} \approx 121.31$. The option $122.78 = \dfrac{200}{1.05^{10}}$ is annual discounting.

::mc NB
The limit $\displaystyle\lim_{x \to +\infty}\left(1 + \frac{2}{x}\right)^x$ equals
A. $1$
B. $e$
C. $2e$
D. $e^2$
::key D
Write $\left(1 + \dfrac{2}{x}\right)^x = \left[\left(1 + \dfrac{2}{x}\right)^{x/2}\right]^2 \to e^2$. This is also why continuous compounding takes the form $e^{rt}$.

::sa TH
The production function is $Q = 10K^{0.4}L^{0.6}$. Find the marginal product of labour $MP_L$ at $K = 32$, $L = 1$.
::key 24
$MP_L = \dfrac{\partial Q}{\partial L} = 6K^{0.4}L^{-0.4}$. Since $32^{0.4} = 2^2 = 4$, $MP_L = 6 \cdot 4 \cdot 1 = 24$.

::mc TH
For the production function $Q = 10K^{0.4}L^{0.6}$, the elasticity of output with respect to labour is
A. $0.6$
B. $0.4$
C. $6$
D. $1$
::key A
$\varepsilon_{Q/L} = \dfrac{\partial Q}{\partial L}\cdot\dfrac{L}{Q} = \dfrac{6K^{0.4}L^{-0.4}\cdot L}{10K^{0.4}L^{0.6}} = 0.6$. For a Cobb–Douglas function, the elasticity with respect to each input is that input's exponent.

::mc NB
Let $z = x^2y^3$. The second partial derivative $z''_{xy}$ is
A. $2xy^3$
B. $6x^2y$
C. $6xy^2$
D. $3x^2y^2$
::key C
$z'_x = 2xy^3$, then differentiate with respect to $y$: $z''_{xy} = 6xy^2$.

::mc VD
The function $f(x, y) = x^3 - 3x + y^2 - 2y$
A. has a local minimum at $(-1, 1)$
B. has a local minimum at $(1, 1)$ and no extremum at $(-1, 1)$
C. has a local maximum at $(-1, 1)$ and a local minimum at $(1, 1)$
D. has local minima at both $(1, 1)$ and $(-1, 1)$
::key B
Stationary points: $3x^2 - 3 = 0$, $2y - 2 = 0$, giving $(\pm 1, 1)$. With $A = 6x$, $B = 0$, $C = 2$: at $(1, 1)$, $AC - B^2 = 12 > 0$ and $A > 0$, a minimum; at $(-1, 1)$, $AC - B^2 = -12 < 0$, no extremum.

::mc TH
A city's population $y(t)$ (thousands) grows according to $y' = 0.05y$ with $y(0) = 200$. Then
A. $y(t) = 200 + 0.05t$
B. $y(t) = 200e^{-0.05t}$
C. $y(t) = 0.05e^{200t}$
D. $y(t) = 200e^{0.05t}$
::key D
The separable equation $\dfrac{dy}{y} = 0.05\,dt$ gives $y = Ce^{0.05t}$, and $y(0) = 200$ gives $C = 200$.

::sa TH
An income stream pays $100$ million dong a year for ever, at $10\%$ a year compounded continuously. How many million dong is its present value $\displaystyle\int_0^{+\infty} 100e^{-0.1t}\,dt$?
::key 1000
$\displaystyle\int_0^{+\infty} 100e^{-0.1t}\,dt = \lim_{b \to +\infty}\left[-1000e^{-0.1t}\right]_0^b = 1000$.

::mc NB
The total cost function is $C(Q) = 5Q + 200$. As output $Q$ becomes very large, the average cost tends to
A. $5$
B. $200$
C. $0$
D. $205$
::key A
$AC = \dfrac{C(Q)}{Q} = 5 + \dfrac{200}{Q} \to 5$: the fixed cost is shared over so many units that it hardly matters. The line $AC = 5$ is a horizontal asymptote.

::mc TH
The graph of $y = x^3 - 6x^2$ has an inflection point at
A. $x = 0$
B. $x = 4$
C. $x = 2$
D. $x = -2$
::key C
$y'' = 6x - 12$ changes sign at $x = 2$, so the graph has an inflection point at $x = 2$.

::mc TH
The cost function is $C(Q) = Q^2 + 5Q$. When output rises from $10$ to $10.2$, cost rises by about
A. $25$
B. $5$
C. $2.5$
D. $0.2$
::key B
$\Delta C \approx C'(10)\,\Delta Q = 25 \cdot 0.2 = 5$. The exact increase is $5.04$, very close.

::mc VD
Demand is $Q = 200 - P^2$ and the price $P$ rises at $0.5$ a month. When $P = 8$, the quantity demanded changes at a rate of
A. $8$ a month
B. $-16$ a month
C. $-4$ a month
D. $-8$ a month
::key D
By the chain rule, $\dfrac{dQ}{dt} = \dfrac{dQ}{dP}\cdot\dfrac{dP}{dt} = -2P \cdot 0.5 = -8$: demand falls by $8$ units a month.

::mc TH
The largest and smallest values of $f(x) = x^3 - 3x^2$ on $[-1, 3]$ are
A. $0$ and $-2$
B. $0$ and $-4$
C. $4$ and $-4$
D. $0$ and $-20$
::key B
$f'(x) = 3x^2 - 6x = 0$ at $x = 0$ or $x = 2$. Compare $f(-1) = -4$, $f(0) = 0$, $f(2) = -4$, $f(3) = 0$: the largest is $0$ and the smallest is $-4$.
:::

## After marking

This paper mostly uses Calculus 1, dressed in the language of economics. For each question you got wrong, review the maths behind it.

- Questions 1, 2, 3, 18, 19: Review: [Derivatives and differentials](lesson:uni-derivatives-differentials)
- Questions 4, 17, 20: Review: [Curve sketching and asymptotes](lesson:uni-curve-sketching)
- Questions 6, 15: Review: [The definite integral and its applications](lesson:uni-definite-integral-applications), [Improper integrals](lesson:uni-improper-integrals)
- Question 9: Review: [Limits of sequences](lesson:uni-sequence-limits)
- Questions 10, 11, 12: Review: [Functions of several variables: limits, partial derivatives, differentials](lesson:uni-multivariable-differential)
- Question 13: Review: [Extrema of functions of several variables](lesson:uni-multivariable-extrema)
- Question 14: Review: [First-order separable and homogeneous equations](lesson:uni-ode-separable)

The distractors in questions 3, 7 and 8 are there on purpose: annual compounding in place of continuous compounding, and the value of $Q$ in place of the value of $MC$. If you picked one of them, the slip is not in the calculation but in reading the question, and the habit of underlining the quantity being asked for fixes it.
