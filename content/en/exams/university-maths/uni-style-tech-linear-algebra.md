---
title: "Computer-based multiple-choice practice: Linear algebra (engineering)"
description: A 15-question, 30-minute paper in the computer-based style of engineering schools: complex numbers, determinants, rank, systems, vector spaces, eigenvalues.
minutes: 30
type: test
---

First-year linear algebra brings a lot of new ideas at once, and computer-based tests like to ask exactly where those ideas are easy to mix up: rank versus determinant, a subspace versus any subset, the eigenvalues of $A$ versus those of $A^2$. This paper trains you to spot those places quickly.

There are 15 questions to answer in 30 minutes. Lemonmath wrote the paper in the same style as [Computer-based multiple-choice practice: Calculus 1](lesson:uni-style-tech-calculus-1), following the structure of the sample tests for first-year maths courses that the School of Applied Mathematics and Informatics at Hanoi University of Science and Technology published. It is not a real exam from any university.

## How to take this paper

| | Questions 1–15 |
|---|---|
| Time | 30 minutes |
| Question types | 12 single-answer multiple choice, 3 fill-in answers |
| Notes | not allowed |

1. Set a 30-minute timer and work straight through. When time is up, submit to see your score.
2. For determinants and rank, use row operations before you expand: one or two steps often show the answer straight away.
3. Each fill-in answer is a whole number.

## The paper

:::quiz test
::mc NB
The complex number $(1 + i)^{10}$ equals
A. $32$
B. $32i$
C. $-32i$
D. $1024i$
::key B
$1 + i = \sqrt{2}\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$. By De Moivre's formula, $(1 + i)^{10} = 2^5\left(\cos\dfrac{5\pi}{2} + i\sin\dfrac{5\pi}{2}\right) = 32i$.

::mc TH
Which number is a root of $z^3 = -8$?
A. $2$
B. $-1 + i\sqrt{3}$
C. $1 + i\sqrt{3}$
D. $2i$
::key C
$-8 = 8(\cos\pi + i\sin\pi)$, so the roots are $2\left(\cos\dfrac{\pi + 2k\pi}{3} + i\sin\dfrac{\pi + 2k\pi}{3}\right)$, $k = 0, 1, 2$, that is $1 + i\sqrt{3}$, $-2$ and $1 - i\sqrt{3}$. The cube of $-1 + i\sqrt{3}$ is $8$, not $-8$.

::mc TH
The negation of "$\forall x,\ P(x) \Rightarrow Q(x)$" is
A. $\exists x,\ P(x) \wedge \overline{Q(x)}$
B. $\forall x,\ P(x) \wedge \overline{Q(x)}$
C. $\exists x,\ \overline{P(x)} \Rightarrow \overline{Q(x)}$
D. $\forall x,\ \overline{P(x)} \vee Q(x)$
::key A
The negation of "for all" is "there exists", and $P \Rightarrow Q$ is equivalent to $\overline{P} \vee Q$, so its negation is $P \wedge \overline{Q}$.

::sa TH
Evaluate $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 6 \end{vmatrix}$.
::key -1
Do $R_2 - 2R_1$ and $R_3 - 3R_1$: the determinant becomes $\begin{vmatrix} 1 & 2 & 3 \\ 0 & -1 & -2 \\ 0 & -2 & -3 \end{vmatrix} = (-1)(-3) - (-2)(-2) = 3 - 4 = -1$.

::mc TH
Let $A$ be a $3 \times 3$ matrix with $\det A = 4$. Then $\det(2A^{-1})$ equals
A. $\dfrac{1}{2}$
B. $8$
C. $32$
D. $2$
::key D
$\det(2A^{-1}) = 2^3\det(A^{-1}) = \dfrac{8}{\det A} = 2$. The factor $2$ comes out as $2^3$ because the matrix has three rows.

::mc VD
Let $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & m \\ 1 & 2 & 3 \end{pmatrix}$. Which statement is true?
A. $r(A) = 1$ when $m = 2$
B. $r(A) = 2$ for every $m$
C. $r(A) = 3$ when $m \ne 2$
D. $r(A) = 2$ when $m = 2$ and $r(A) = 3$ when $m \ne 2$
::key B
Column 2 is twice column 1, so $r(A) \le 2$. Rows 1 and 3 are not proportional, so $r(A) \ge 2$. Hence $r(A) = 2$ for every $m$. This is a common trap: seeing a parameter and assuming the rank must change.

::mc TH
The system $\begin{cases} x + y + z = 1 \\ x + my + z = 2 \\ x + y + mz = 3 \end{cases}$ has a unique solution if and only if
A. $m \ne 1$
B. $m \ne 0$
C. $m = 1$
D. for every $m$
::key A
The determinant of the coefficient matrix is $(m - 1)^2$. By Cramer's rule the solution is unique when it is non-zero, that is $m \ne 1$.

::mc NB
The inverse of $A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$ is
A. $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$
B. $\begin{pmatrix} -3 & 1 \\ 5 & -2 \end{pmatrix}$
C. $\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}$
D. $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$
::key C
$\det A = 1$. For a $2 \times 2$ matrix, swap the two entries on the main diagonal, change the sign of the other two and divide by the determinant.

::mc TH
Which set is a subspace of $\mathbb{R}^3$?
A. $\{(x, y, z) : x + 2y - z = 1\}$
B. $\{(x, y, z) : x \ge 0\}$
C. $\{(x, y, z) : xy = 0\}$
D. $\{(x, y, z) : x + 2y - z = 0\}$
::key D
Set D is the solution set of one homogeneous linear equation, so it is closed under addition and scalar multiplication. Set A does not contain the zero vector; set B is not closed under multiplication by negative numbers; set C is not closed under addition, since $(1, 0, 0) + (0, 1, 0) = (1, 1, 0)$.

::sa TH
Find the dimension of the solution space of the homogeneous system $\begin{cases} x_1 + x_2 + x_4 = 0 \\ x_2 + x_3 + x_4 = 0 \\ x_1 + 2x_2 + x_3 + 2x_4 = 0 \end{cases}$
::key 2
The third equation is the sum of the first two, so the coefficient matrix has rank $2$. The dimension of the solution space is the number of unknowns minus the rank: $4 - 2 = 2$.

::mc TH
Let $f: \mathbb{R}^3 \to \mathbb{R}^2$ be the linear map $f(x, y, z) = (x + y,\ y + z)$. The dimension of $\operatorname{Ker} f$ is
A. $0$
B. $1$
C. $2$
D. $3$
::key B
$f(x, y, z) = 0$ when $x = -y$ and $z = -y$, so $\operatorname{Ker} f = \operatorname{span}\{(1, -1, 1)\}$ has dimension $1$. You can also use $\dim\operatorname{Ker} f = 3 - \dim\operatorname{Im} f = 3 - 2$.

::mc NB
The eigenvalues of $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ are
A. $2$ and $5$
B. $-2$ and $-5$
C. $1$ and $6$
D. $3$ and $4$
::key A
The characteristic equation $\lambda^2 - 7\lambda + 10 = 0$ gives $\lambda = 2$ and $\lambda = 5$. Quick check: their sum is the trace $7$ and their product is the determinant $10$.

::sa VD
A $3 \times 3$ matrix $A$ has eigenvalues $1, 2, 3$. Find $\det(A^2 + I)$.
::key 100
If $Av = \lambda v$ then $(A^2 + I)v = (\lambda^2 + 1)v$, so $A^2 + I$ has eigenvalues $2, 5, 10$. The determinant is the product of the eigenvalues: $2 \cdot 5 \cdot 10 = 100$.

::mc TH
The quadratic form $\omega(x, y) = x^2 + 2xy + my^2$ is positive definite if and only if
A. $m > 0$
B. $m \ge 1$
C. $m < 1$
D. $m > 1$
::key D
The matrix of the form is $\begin{pmatrix} 1 & 1 \\ 1 & m \end{pmatrix}$. Sylvester's criterion needs $1 > 0$ and $m - 1 > 0$. When $m = 1$, $\omega = (x + y)^2$ is only positive semi-definite.

::mc NB
In $\mathbb{R}^3$ with the standard inner product, the vectors $u = (1, 2, -1)$ and $v = (2, m, 4)$ are orthogonal when
A. $m = -1$
B. $m = 0$
C. $m = 1$
D. $m = 2$
::key C
$\langle u, v\rangle = 2 + 2m - 4 = 0$ when $m = 1$.
:::

## After marking

For each question you got wrong, review that lesson, then redo the question a day later without looking at the solution.

- Questions 1, 2: Review: [Complex numbers](lesson:uni-complex-numbers)
- Question 3: Review: [Logic, quantifiers, sets and maps](lesson:uni-logic-sets-maps)
- Questions 4, 5: Review: [Determinants](lesson:uni-determinants)
- Questions 6, 8: Review: [Inverse matrices and the rank of a matrix](lesson:uni-inverse-rank)
- Question 7: Review: [Systems of linear equations](lesson:uni-linear-systems)
- Questions 9, 10: Review: [Vector spaces and linear independence](lesson:uni-vector-spaces), [Basis, dimension and change of coordinates](lesson:uni-basis-dimension)
- Question 11: Review: [Linear maps](lesson:uni-linear-maps)
- Questions 12, 13: Review: [Eigenvalues, eigenvectors and diagonalisation](lesson:uni-eigen)
- Question 14: Review: [Quadratic forms and symmetric matrices](lesson:uni-quadratic-forms)
- Question 15: Review: [Euclidean spaces, orthogonality and least squares](lesson:uni-euclidean-spaces)

The three questions that cost the most marks in this kind of paper are 5, 6 and 9: one forgets the power when a constant leaves a determinant, one rushes to say the rank changes with the parameter, one forgets to check the zero vector. If you missed any of them, read the [Linear algebra formula sheet](lesson:uni-linear-algebra-formula-sheet) again and write one similar question for yourself.
