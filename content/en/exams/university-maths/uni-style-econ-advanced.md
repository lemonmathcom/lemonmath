---
title: "Advanced mathematics for economics: multiple choice and written practice"
description: A 90-minute paper with 15 multiple-choice questions and 3 written problems: matrices, Leontief model, equilibrium, constrained optimisation, tax and profit.
minutes: 90
type: test
---

Many economics universities set their Advanced Mathematics exam in two parts: a multiple-choice part that checks you have the concepts and calculations firmly in hand, and a written part that checks you can present an economics problem from start to finish. This paper lets you practise both, and above all practise splitting your time between them.

Lemonmath wrote the paper, following the assessment described in the Advanced Mathematics syllabus of the University of Economics and Law, Vietnam National University Ho Chi Minh City: the final exam has a multiple-choice part worth $60\%$ and a written part worth $40\%$. The 90-minute length and the number of questions are Lemonmath's choice. It is not a real exam from any university.

## How to take this paper

| | Part I: multiple choice | Part II: written |
|---|---|---|
| Content | 15 questions, $0.4$ points each | Problem 1 ($1.5$ points), Problem 2 ($1.5$ points), Problem 3 ($1$ point) |
| Suggested time | 40 minutes | 50 minutes |
| Calculator | allowed | allowed |

1. Do the multiple-choice part first; after 40 minutes, submit it to see your score for this part.
2. Write the written part on paper, with every step shown as in the exam. Only then open the hints and solutions and mark yourself with the scheme at the top of each solution.
3. In the written part, each economic result should come with one sentence on what it means. Most economics papers give part of the marks for that sentence.

## Part I: multiple choice (6 points)

:::quiz test
::mc NB
Let $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$. The matrix $A^2 - 5A$ equals
A. $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$
B. $\begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix}$
C. $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$
D. $\begin{pmatrix} 2 & 10 \\ 15 & 2 \end{pmatrix}$
::key C
$A^2 = \begin{pmatrix} 7 & 10 \\ 15 & 22 \end{pmatrix}$, so $A^2 - 5A = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = 2I$. This is also the Cayley–Hamilton theorem: $A^2 - 5A - 2I = 0$.

::mc TH
The determinant $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix}$ equals
A. $(b - a)(c - a)(c - b)$
B. $(a - b)(c - a)(c - b)$
C. $abc$
D. $(b - a)(c - a)(b + c)$
::key A
Do $C_2 - C_1$ and $C_3 - C_1$, then take out the factors $(b - a)$ and $(c - a)$; what remains is $\begin{vmatrix} 1 & 1 \\ b + a & c + a \end{vmatrix} = c - b$. This is the Vandermonde determinant.

::mc VD
A two-good market has $Q_{D1} = 10 - 2P_1 + P_2$, $Q_{S1} = -2 + 2P_1$, $Q_{D2} = 15 + P_1 - P_2$, $Q_{S2} = 4 + P_2$. The equilibrium prices $(P_1, P_2)$ are
A. $(8, 5)$
B. $(4, 4)$
C. $(6, 12)$
D. $(5, 8)$
::key D
Equilibrium in each market gives $\begin{cases} 4P_1 - P_2 = 12 \\ -P_1 + 2P_2 = 11 \end{cases}$, whose solution is $P_1 = 5$, $P_2 = 8$. Options B and C satisfy only the first equation, so remember to check both.

::mc TH
In a two-sector Leontief model, $a_{ij}$ is the value of sector $i$'s output that sector $j$ uses to produce one unit of value. The input coefficient matrix is $A = \begin{pmatrix} 0.2 & 0.3 \\ 0.4 & 0.1 \end{pmatrix}$. To produce output worth $100$, sector 1 uses output of sector 2 worth
A. $20$
B. $40$
C. $30$
D. $10$
::key B
Sector 1 is column 1 and sector 2's output is row 2, so the coefficient is $a_{21} = 0.4$. The value used is $0.4 \cdot 100 = 40$.

::mc TH
Let $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & m & 6 \\ 3 & 6 & 9 \end{pmatrix}$. Which statement is true?
A. $r(A) = 1$ when $m = 4$ and $r(A) = 2$ when $m \ne 4$
B. $r(A) = 2$ for every $m$
C. $r(A) = 3$ when $m \ne 4$
D. $r(A) = 1$ for every $m$
::key A
Do $R_2 - 2R_1$ and $R_3 - 3R_1$: the rows become $(1, 2, 3)$, $(0, m - 4, 0)$, $(0, 0, 0)$. The rank is $1$ when $m = 4$ and $2$ when $m \ne 4$.

::mc TH
The vectors $u_1 = (1, 2, 1)$, $u_2 = (2, 1, m)$, $u_3 = (1, -1, 1)$ are linearly dependent when
A. $m = -2$
B. $m = 0$
C. $m = 2$
D. for no value of $m$
::key C
Three vectors in $\mathbb{R}^3$ are dependent when the determinant of the matrix they form is $0$. The determinant is $3m - 6$, which is $0$ when $m = 2$.

::mc TH
Let $A = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 3 & 0 \\ 4 & 5 & 1 \end{pmatrix}$. Which statement is true?
A. $A$ is not diagonalisable because it is not symmetric
B. $A$ has eigenvalues $2, 3, 5$
C. $A$ has eigenvalues $4, 5, 1$
D. $A$ has three distinct eigenvalues $1, 2, 3$, so it is diagonalisable
::key D
A triangular matrix has its diagonal entries as eigenvalues: $2, 3, 1$. A $3 \times 3$ matrix with three distinct eigenvalues is diagonalisable, symmetric or not.

::mc TH
The quadratic form $\omega(x, y) = x^2 + 4xy + y^2$ is
A. indefinite
B. positive definite
C. negative definite
D. positive semi-definite
::key A
The matrix $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ has eigenvalues $3$ and $-1$, of opposite signs. Checking directly: $\omega(1, 0) = 1 > 0$ while $\omega(1, -1) = -2 < 0$.

::mc TH
Demand is $Q = 50P^{-1.5}$. When the price rises by $2\%$, the quantity demanded falls by about
A. $1.5\%$
B. $3\%$
C. $2\%$
D. $0.75\%$
::key B
A power function $Q = aP^{b}$ has constant elasticity $\varepsilon = b = -1.5$. A $2\%$ price rise changes demand by about $-1.5 \cdot 2\% = -3\%$.

::mc TH
The utility function is $U = x^{0.5}y^{0.5}$. The marginal rate of substitution $MRS_{xy} = \dfrac{U'_x}{U'_y}$ at the bundle $(4, 9)$ is
A. $\dfrac{4}{9}$
B. $1$
C. $\dfrac{9}{4}$
D. $36$
::key C
$\dfrac{U'_x}{U'_y} = \dfrac{0.5x^{-0.5}y^{0.5}}{0.5x^{0.5}y^{-0.5}} = \dfrac{y}{x} = \dfrac{9}{4}$.

::mc TH
The production function $Q = K^{0.3}L^{0.7}$ has
A. constant returns to scale
B. increasing returns to scale
C. decreasing returns to scale
D. no homogeneity at all
::key A
$Q(tK, tL) = t^{0.3 + 0.7}Q(K, L) = tQ(K, L)$: the function is homogeneous of degree $1$. Multiplying every input by $t$ multiplies output by exactly $t$.

::mc NB
The antiderivative $\displaystyle\int xe^x\,dx$ is
A. $xe^x + C$
B. $(x - 1)e^x + C$
C. $(x + 1)e^x + C$
D. $\dfrac{x^2}{2}e^x + C$
::key B
By parts with $u = x$, $dv = e^x\,dx$: $\displaystyle\int xe^x\,dx = xe^x - \int e^x\,dx = (x - 1)e^x + C$.

::mc TH
Marginal cost is $MC(Q) = 2Q + 10$ and the fixed cost is $50$. The total cost of producing $Q = 10$ is
A. $200$
B. $150$
C. $300$
D. $250$
::key D
$C(Q) = \displaystyle\int (2Q + 10)\,dQ = Q^2 + 10Q + C_0$, where $C_0 = C(0) = 50$ is the fixed cost. So $C(10) = 100 + 100 + 50 = 250$.

::mc TH
The improper integral $\displaystyle\int_0^{+\infty} te^{-t}\,dt$
A. equals $0$
B. diverges
C. equals $1$
D. equals $2$
::key C
An antiderivative is $-(t + 1)e^{-t}$. Its limit at $+\infty$ is $0$ and its value at $0$ is $-1$, so the integral is $0 - (-1) = 1$.

::mc VD
The isoquant $K^{0.5}L^{0.5} = 10$ defines $K$ as a function of $L$. At $L = 4$, $\dfrac{dK}{dL}$ equals
A. $-4$
B. $-\dfrac{1}{4}$
C. $\dfrac{25}{4}$
D. $-\dfrac{25}{4}$
::key D
From $KL = 100$, $K = \dfrac{100}{L}$, so $\dfrac{dK}{dL} = -\dfrac{100}{L^2} = -\dfrac{25}{4}$ at $L = 4$. To use one unit less labour at the same output, the firm needs about $6.25$ more units of capital.
:::

## Part II: written (4 points)

:::exercise Problem 1. The Leontief model (1.5 points)
An economy has two sectors with input coefficient matrix $A = \begin{pmatrix} 0.2 & 0.3 \\ 0.4 & 0.1 \end{pmatrix}$, where $a_{ij}$ is the value of sector $i$'s output that sector $j$ uses to produce one unit of value. Final demand for the two sectors' output is $d = (60, 30)$ (billion dong).

a) Find the total output $x = (x_1, x_2)$ of each sector.

b) If final demand for sector 1 rises by $6$ billion dong and demand for sector 2 stays the same, by how much must each sector's output rise?

c) At the output found in part a, how many billion dong of sector 2's output does sector 1 use?

::hint
**What you need:** total output satisfies $x = Ax + d$, that is $(I - A)x = d$. The matrix $(I - A)^{-1}$ is called the total requirements matrix.

**Steps:**
1. Find $I - A$, its determinant and $(I - A)^{-1}$.
2. Multiply $(I - A)^{-1}$ by $d$.
3. In part b, multiply $(I - A)^{-1}$ by the increase $\Delta d = (6, 0)$ only.
4. In part c, use $a_{21}x_1$.

::solution
**Marking:** part a $0.75$ points, part b $0.5$ points, part c $0.25$ points.

a) $I - A = \begin{pmatrix} 0.8 & -0.3 \\ -0.4 & 0.9 \end{pmatrix}$ has determinant $0.72 - 0.12 = 0.6 \ne 0$, so

$$(I - A)^{-1} = \frac{1}{0.6}\begin{pmatrix} 0.9 & 0.3 \\ 0.4 & 0.8 \end{pmatrix} = \begin{pmatrix} 1.5 & 0.5 \\ \frac{2}{3} & \frac{4}{3} \end{pmatrix}.$$

Hence $x = (I - A)^{-1}d = \left(1.5 \cdot 60 + 0.5 \cdot 30,\ \frac{2}{3}\cdot 60 + \frac{4}{3}\cdot 30\right) = (105, 80)$ (billion dong).

Check: $x_1 = 0.2 \cdot 105 + 0.3 \cdot 80 + 60 = 21 + 24 + 60 = 105$, and $x_2 = 0.4 \cdot 105 + 0.1 \cdot 80 + 30 = 42 + 8 + 30 = 80$. Correct.

b) $\Delta x = (I - A)^{-1}\Delta d = (1.5 \cdot 6,\ \frac{2}{3}\cdot 6) = (9, 4)$. Sector 1 must produce $9$ billion dong more and sector 2 $4$ billion dong more.

Meaning: final demand rose only for sector 1, yet sector 2 must also produce more, because sector 1 uses sector 2's output as an input. Sector 1 must also rise by more than $6$ billion, because it uses some of its own output.

c) $a_{21}x_1 = 0.4 \cdot 105 = 42$ billion dong.

**Answer.** a) $x = (105, 80)$ billion dong; b) rises of $9$ and $4$ billion dong; c) $42$ billion dong.
:::

:::exercise Problem 2. Maximising output on a fixed budget (1.5 points)
A firm has production function $Q = 4K^{0.5}L^{0.5}$. A unit of capital costs $4$, a unit of labour costs $1$, and the budget for the two inputs is $400$.

a) Use the method of Lagrange multipliers to find the amounts of capital and labour that maximise output.

b) Check the second-order condition and find the maximum output.

c) State the economic meaning of the Lagrange multiplier at the optimum.

::hint
**What you need:** the problem is $\max Q(K, L)$ subject to $4K + L = 400$. The Lagrangian is $\mathcal{L} = Q(K, L) + \lambda(400 - 4K - L)$. The second-order condition uses the bordered Hessian $|\bar{H}|$: if $|\bar{H}| > 0$, the stationary point is a maximum.

**Steps:**
1. Write the three equations $\mathcal{L}'_K = 0$, $\mathcal{L}'_L = 0$, $\mathcal{L}'_\lambda = 0$.
2. Divide the first two equations to eliminate $\lambda$ and get a relation between $L$ and $K$.
3. Substitute into the budget constraint.
4. Build $|\bar{H}|$ with first row $(0,\ 4,\ 1)$, the coefficients of the constraint.

::solution
**Marking:** part a $0.75$ points, part b $0.5$ points, part c $0.25$ points.

a) The Lagrangian is $\mathcal{L} = 4K^{0.5}L^{0.5} + \lambda(400 - 4K - L)$. First-order conditions:

$$\mathcal{L}'_K = 2K^{-0.5}L^{0.5} - 4\lambda = 0,\qquad \mathcal{L}'_L = 2K^{0.5}L^{-0.5} - \lambda = 0,\qquad 4K + L = 400.$$

Dividing the first equation by the second gives $\dfrac{L}{K} = 4$, that is $L = 4K$. Substituting into the budget: $8K = 400$, so $K = 50$, $L = 200$, and $\lambda = 2\sqrt{\dfrac{K}{L}} = 2 \cdot \dfrac{1}{2} = 1$.

b) At $(50, 200)$: $\mathcal{L}''_{KK} = -K^{-1.5}L^{0.5} = -0.04$, $\mathcal{L}''_{LL} = -K^{0.5}L^{-1.5} = -0.0025$, $\mathcal{L}''_{KL} = K^{-0.5}L^{-0.5} = 0.01$. The bordered Hessian is

$$|\bar{H}| = \begin{vmatrix} 0 & 4 & 1 \\ 4 & -0.04 & 0.01 \\ 1 & 0.01 & -0.0025 \end{vmatrix} = 0.16 > 0,$$

so $(50, 200)$ is a constrained maximum. The maximum output is $Q = 4\sqrt{50 \cdot 200} = 4 \cdot 100 = 400$.

c) $\lambda = 1$ means: if the budget rises by $1$ unit of money, the maximum output rises by about $1$ unit. You can check this: for any budget $B$, the same method gives $K = \dfrac{B}{8}$, $L = \dfrac{B}{2}$ and $Q_{\max} = B$, so $\dfrac{dQ_{\max}}{dB} = 1 = \lambda$.

At the optimum the firm spends exactly half the budget on each input ($4K = L = 200$). This holds for every Cobb–Douglas function: the share of the budget spent on each input is proportional to that input's exponent.

**Answer.** a) $K = 50$, $L = 200$; b) a maximum, $Q_{\max} = 400$; c) $\lambda = 1$.
:::

:::exercise Problem 3. Tax and a monopolist's profit (1 point)
A monopolist has demand $Q = 120 - 2P$ and cost function $C(Q) = 0.5Q^2 + 10Q + 200$.

a) Find the output, price and profit when the firm maximises profit.

b) The government sets a tax of $t$ per unit sold. Find the tax $t$ that maximises total tax revenue, and the price at that tax.

::hint
**What you need:** profit is revenue minus cost; a per-unit tax adds $tQ$ to cost. The firm chooses $Q$; the government chooses $t$ knowing how the firm will respond.

**Steps:**
1. Write the inverse demand $P = 60 - \dfrac{Q}{2}$.
2. Write $\pi(Q)$ and solve $\pi'(Q) = 0$.
3. With tax $t$, write $\pi_t(Q) = \pi(Q) - tQ$ and find $Q(t)$.
4. Tax revenue is $T(t) = t \cdot Q(t)$; find the $t$ that maximises it.

::solution
**Marking:** part a $0.5$ points, part b $0.5$ points.

a) $P = 60 - \dfrac{Q}{2}$, so profit is

$$\pi(Q) = \left(60 - \frac{Q}{2}\right)Q - 0.5Q^2 - 10Q - 200 = 50Q - Q^2 - 200.$$

$\pi'(Q) = 50 - 2Q = 0$ at $Q = 25$, and $\pi'' = -2 < 0$, so this is a maximum. Then $P = 60 - 12.5 = 47.5$ and $\pi = 1250 - 625 - 200 = 425$.

b) With tax $t$: $\pi_t(Q) = 50Q - Q^2 - 200 - tQ$, so $\pi_t'(Q) = 0$ at $Q(t) = \dfrac{50 - t}{2}$ (we need $t < 50$).

Tax revenue is $T(t) = t \cdot \dfrac{50 - t}{2} = \dfrac{50t - t^2}{2}$. $T'(t) = \dfrac{50 - 2t}{2} = 0$ at $t = 25$, and $T'' = -1 < 0$. The largest revenue is $T = \dfrac{25 \cdot 25}{2} = 312.5$.

Then $Q = 12.5$ and the price is $P = 60 - 6.25 = 53.75$.

Meaning: the tax is $25$ per unit but the price rises by only $53.75 - 47.5 = 6.25$. Most of the tax burden falls on the firm, because a monopolist cannot push its price much higher without losing customers.

**Answer.** a) $Q = 25$, $P = 47.5$, $\pi = 425$; b) $t = 25$, tax revenue $312.5$, price $53.75$.
:::

## After marking

Add the marks from both parts on a scale of $10$. For each question you got wrong, review the maths behind it.

- Questions 1, 5: Review: [Matrices and matrix operations](lesson:uni-matrices), [Inverse matrices and the rank of a matrix](lesson:uni-inverse-rank)
- Questions 2, 6: Review: [Determinants](lesson:uni-determinants), [Vector spaces and linear independence](lesson:uni-vector-spaces)
- Questions 3, 4 and Problem 1: Review: [Systems of linear equations](lesson:uni-linear-systems)
- Questions 7, 8: Review: [Eigenvalues, eigenvectors and diagonalisation](lesson:uni-eigen), [Quadratic forms and symmetric matrices](lesson:uni-quadratic-forms)
- Questions 9, 10, 11, 15: Review: [Functions of several variables: limits, partial derivatives, differentials](lesson:uni-multivariable-differential)
- Questions 12, 13, 14: Review: [Techniques of indefinite integration](lesson:uni-integration-techniques), [Improper integrals](lesson:uni-improper-integrals)
- Problems 2 and 3: Review: [Extrema of functions of several variables](lesson:uni-multivariable-extrema), [Curve sketching and asymptotes](lesson:uni-curve-sketching)

If your multiple-choice score is good but the written part lost marks, compare your work with the solution line by line: marks are usually lost by skipping the second-order check or the sentence on economic meaning, rarely in the arithmetic.
