---
title: "Computer-based multiple-choice practice: Calculus 1 (engineering)"
description: A 15-question, 30-minute paper in the computer-based style used by engineering schools: Maclaurin series, infinitesimals, continuity, integrals, extrema.
minutes: 30
type: test
---

At many engineering universities, the Calculus 1 exam now includes a part taken on a computer: little time, many questions, and each question asks about one idea, usually exactly where students tend to slip. This paper lets you get used to that rhythm before the real exam room.

There are 15 questions to answer in 30 minutes, about 2 minutes each. Lemonmath wrote the paper, following the structure of the Calculus 1 sample test that the School of Applied Mathematics and Informatics at Hanoi University of Science and Technology published (15 questions in 30 minutes: single-answer, multiple-answer and fill-in questions). It is not a real exam from any university.

## How to take this paper

| | Questions 1–15 |
|---|---|
| Time | 30 minutes |
| Question types | 12 single-answer multiple choice, 3 fill-in answers |
| Notes | not allowed |

1. Set a 30-minute timer, close your notes and work straight through. When time is up, submit to see your score.
2. If a question takes more than 3 minutes and you are still stuck, skip it and come back later. On a computer-based test every question is worth the same, so one hard question is not worth losing three easy ones.
3. For fill-in answers, write decimals with a point, for example $2.005$, or fractions as $4/3$.
4. Your university's paper may include "select all correct answers" questions. Here they are rewritten as "which statement is true" so the computer can mark them, but the thinking is the same: you have to check every option.

## The paper

:::quiz test
::mc TH
The Maclaurin expansion of $f(x) = \cos 2x$ up to the $x^4$ term is
A. $1 - 2x^2 + \dfrac{2}{3}x^4 + o(x^4)$
B. $1 - x^2 + \dfrac{1}{24}x^4 + o(x^4)$
C. $1 - 2x^2 + \dfrac{4}{3}x^4 + o(x^4)$
D. $1 - 4x^2 + \dfrac{2}{3}x^4 + o(x^4)$
::key A
Put $u = 2x$ into $\cos u = 1 - \dfrac{u^2}{2} + \dfrac{u^4}{24} + o(u^4)$: you get $1 - 2x^2 + \dfrac{16x^4}{24} = 1 - 2x^2 + \dfrac{2}{3}x^4$.

::mc NB
The limit $\displaystyle\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$ equals
A. $0$
B. $\dfrac{1}{2}$
C. $1$
D. $+\infty$
::key B
Since $e^x = 1 + x + \dfrac{x^2}{2} + o(x^2)$, the numerator is $\dfrac{x^2}{2} + o(x^2)$, so the limit is $\dfrac{1}{2}$.

::mc TH
As $x \to 0$, the infinitesimal $\alpha(x) = \ln(1 + 3x^2) - \sin^2 x$ is equivalent to
A. $3x^2$
B. $4x^2$
C. $2x^2$
D. $x^2$
::key C
$\ln(1 + 3x^2) = 3x^2 + o(x^2)$ and $\sin^2 x = x^2 + o(x^2)$, so $\alpha(x) = 2x^2 + o(x^2) \sim 2x^2$. The two leading terms do not cancel, so subtracting them is allowed.

::mc TH
Let $f(x) = \dfrac{x^2 - 1}{x^2 - x}$. Which statement is true?
A. $f$ is continuous on $\mathbb{R}$
B. $x = 0$ and $x = 1$ are both removable discontinuities
C. $x = 0$ is a removable discontinuity and $x = 1$ is a discontinuity of the second kind
D. $x = 1$ is a removable discontinuity and $x = 0$ is a discontinuity of the second kind
::key D
For $x \ne 0, x \ne 1$ we have $f(x) = \dfrac{x + 1}{x}$. At $x = 1$ the limit is $2$, which is finite, so the discontinuity is removable. At $x = 0$ the one-sided limits are infinite, so it is of the second kind.

::mc TH
The differential of $y = (x^2 + 1)^x$ at $x = 1$ is
A. $2\ln 2\,dx$
B. $2\,dx$
C. $(1 + \ln 2)\,dx$
D. $2(1 + \ln 2)\,dx$
::key D
Take logarithms: $\ln y = x\ln(x^2 + 1)$, so $\dfrac{y'}{y} = \ln(x^2 + 1) + \dfrac{2x^2}{x^2 + 1}$. At $x = 1$: $y = 2$ and $y' = 2(\ln 2 + 1)$.

::mc VD
Given $\displaystyle\lim_{x \to 0} \frac{\ln(1 + ax) - x - bx^2}{x^2} = 0$, then
A. $a = 1,\ b = -\dfrac{1}{2}$
B. $a = 1,\ b = \dfrac{1}{2}$
C. $a = -1,\ b = -\dfrac{1}{2}$
D. $a = 2,\ b = -2$
::key A
$\ln(1 + ax) = ax - \dfrac{a^2x^2}{2} + o(x^2)$, so the numerator is $(a - 1)x - \left(\dfrac{a^2}{2} + b\right)x^2 + o(x^2)$. The limit is $0$ when $a = 1$ and $b = -\dfrac{1}{2}$.

::sa VD
Let $y = \dfrac{1}{x^2 - 1}$. Find $y^{(4)}(0)$.
::key -24
Split $y = \dfrac{1}{2}\left(\dfrac{1}{x - 1} - \dfrac{1}{x + 1}\right)$ and use $\left(\dfrac{1}{x - a}\right)^{(n)} = \dfrac{(-1)^n n!}{(x - a)^{n + 1}}$. At $x = 0$ with $n = 4$: $y^{(4)}(0) = \dfrac{1}{2}\left(\dfrac{24}{(-1)^5} - \dfrac{24}{1}\right) = -24$.

::sa TH
Use differentials to approximate $\sqrt{4.02}$ (give your answer to three decimal places).
::key 2.005
With $f(x) = \sqrt{x}$, $x_0 = 4$ and $\Delta x = 0.02$: $f(x_0 + \Delta x) \approx f(x_0) + f'(x_0)\Delta x = 2 + \dfrac{0.02}{4} = 2.005$.

::mc TH
Which improper integral converges?
A. $\displaystyle\int_1^{+\infty} \frac{dx}{\sqrt{x}}$
B. $\displaystyle\int_1^{+\infty} \frac{x + 1}{x^3 + 2}\,dx$
C. $\displaystyle\int_0^{1} \frac{dx}{x}$
D. $\displaystyle\int_1^{+\infty} \frac{x\,dx}{x^2 + 1}$
::key B
As $x \to +\infty$, $\dfrac{x + 1}{x^3 + 2} \sim \dfrac{1}{x^2}$, and $\displaystyle\int_1^{+\infty}\frac{dx}{x^2}$ converges. The other three compare with $\dfrac{1}{x^p}$ where $p \le 1$, so they diverge.

::mc TH
The value of $\displaystyle\int_0^{\pi/2} x\cos x\,dx$ is
A. $\dfrac{\pi}{2}$
B. $\dfrac{\pi}{2} + 1$
C. $\dfrac{\pi}{2} - 1$
D. $1$
::key C
Integrate by parts: $\displaystyle\int x\cos x\,dx = x\sin x + \cos x + C$. Evaluate: $\left(\dfrac{\pi}{2} + 0\right) - (0 + 1) = \dfrac{\pi}{2} - 1$.

::sa TH
Find the area of the region bounded by $y = x^2$ and $y = 2x$.
::key 4/3
The curves meet at $x = 0$ and $x = 2$, and on $[0, 2]$ we have $2x \ge x^2$. The area is $\displaystyle\int_0^2 (2x - x^2)\,dx = 4 - \frac{8}{3} = \frac{4}{3}$.

::mc NB
Let $z = x^2y + y^3$. The second partial derivative $z''_{xy}$ is
A. $2y$
B. $6y$
C. $2x + 3y^2$
D. $2x$
::key D
$z'_x = 2xy$, then differentiate with respect to $y$: $z''_{xy} = 2x$.

::mc TH
The function $z = x^2 + y^2 - 2x + 4y + 1$
A. has a local minimum at $(1, -2)$ with minimum value $-4$
B. has a local maximum at $(1, -2)$ with maximum value $-4$
C. has a local minimum at $(-1, 2)$ with minimum value $-4$
D. has no extremum
::key A
Rewrite $z = (x - 1)^2 + (y + 2)^2 - 4 \ge -4$, with equality when $x = 1, y = -2$. You can also solve $z'_x = z'_y = 0$ and check $AC - B^2 = 4 > 0$, $A = 2 > 0$.

::mc TH
The implicit function $y = y(x)$ is defined by $x^2 + xy + y^2 = 3$. At the point $(1, 1)$, $y'$ equals
A. $1$
B. $-1$
C. $-\dfrac{1}{2}$
D. $-3$
::key B
Differentiate both sides with respect to $x$: $2x + y + xy' + 2yy' = 0$. Put $x = y = 1$: $3 + 3y' = 0$, so $y' = -1$.

::mc TH
The graph of $y = \dfrac{x^2 + 1}{x - 1}$ has the oblique asymptote
A. $y = x$
B. $y = x - 1$
C. $y = x + 1$
D. $y = 2x + 1$
::key C
Polynomial division: $\dfrac{x^2 + 1}{x - 1} = x + 1 + \dfrac{2}{x - 1}$, and the remainder tends to $0$ as $x \to \pm\infty$.
:::

## After marking

This paper spreads its questions over the topics that computer-based tests like to ask about. For each question you got wrong, review that lesson and try the question again a day later.

- Questions 1, 3, 6: Review: [Taylor's formula and Maclaurin expansions](lesson:uni-taylor)
- Question 2: Review: [The mean value theorems and L'Hôpital's rule](lesson:uni-mean-value-lhopital)
- Question 4: Review: [Limits of functions, infinitesimals and continuity](lesson:uni-function-limits-continuity)
- Questions 5, 7, 8, 14: Review: [Derivatives and differentials](lesson:uni-derivatives-differentials)
- Question 15: Review: [Curve sketching and asymptotes](lesson:uni-curve-sketching)
- Questions 9, 10, 11: Review: [Techniques of indefinite integration](lesson:uni-integration-techniques), [The definite integral and its applications](lesson:uni-definite-integral-applications), [Improper integrals](lesson:uni-improper-integrals)
- Questions 12, 13: Review: [Functions of several variables: limits, partial derivatives, differentials](lesson:uni-multivariable-differential), [Extrema of functions of several variables](lesson:uni-multivariable-extrema)

If you get 12 or more right within 30 minutes, you are ready for the multiple-choice part. If you ran out of time, take the paper again three days later and notice which questions used the most minutes: usually those are the places where you still had to work out a formula instead of knowing it. Then the [Calculus 1 formula sheet](lesson:uni-calculus-1-formula-sheet) is the thing to read again.
