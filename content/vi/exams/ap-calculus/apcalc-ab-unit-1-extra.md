---
title: AP Calculus AB, Unit 1: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 1, giới hạn và liên tục: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 1](lesson:apcalc-ab-unit-1-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
$$\lim_{x\to -4}\frac{x^2+x-12}{x^2+4x}=$$
A. $0$
B. $\dfrac{7}{4}$
C. $1$
D. nonexistent
::key B
$\dfrac{(x+4)(x-3)}{x(x+4)}=\dfrac{x-3}{x}\to\dfrac{-7}{-4}=\dfrac74$. The $0/0$ form means "simplify first", not D; C ($1$) is the ratio of leading coefficients, the limit as $x\to\infty$.

::mc TH
$$\lim_{x\to 5}\frac{2x^2-7x-15}{x^2-25}=$$
A. $2$
B. $0$
C. nonexistent
D. $\dfrac{13}{10}$
::key D
$2x^2-7x-15=(2x+3)(x-5)$, so the quotient is $\dfrac{2x+3}{x+5}\to\dfrac{13}{10}$. A is the ratio of leading coefficients.

::mc TH
The table gives selected values of a function $f$. Also, $f(-1)=2$.

| $x$ | $-1.1$ | $-1.01$ | $-1.001$ | $-0.999$ | $-0.99$ | $-0.9$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $-3.331$ | $-3.030$ | $-3.003$ | $-2.997$ | $-2.970$ | $-2.729$ |

Assuming the pattern in the table continues, which of the following is the best estimate of $\lim_{x\to -1} f(x)$?
A. $-3$
B. $2$
C. $-\dfrac{1}{2}$
D. The limit does not exist because $f(-1)$ does not match the table.
::key A
The values approach $-3$ from both sides. The limit does not depend on $f(-1)=2$, so B and D are wrong; C averages $-3$ and $2$.

::mc TH
The table gives selected values of a function $g$. Also, $g(3)=0$.

| $x$ | 2.9 | 2.99 | 2.999 | 3.001 | 3.01 | 3.1 |
|---|---|---|---|---|---|---|
| $g(x)$ | 1.475 | 1.4975 | 1.49975 | 1.50025 | 1.5025 | 1.525 |

Assuming the pattern in the table continues, what is the best estimate of $\lim_{x\to 3} g(x)$?
A. $0$
B. $1.475$
C. $1.5$
D. The limit does not exist because $g(3)=0$.
::key C
From both sides the values approach $1.5$. The value $g(3)=0$ does not affect the limit; B is only the first table entry.

::mc TH
The function $f$ is defined by
$$f(x)=\begin{cases} 3-x, & x<2\\ 5, & x=2\\ x^2-3, & x>2.\end{cases}$$
Which of the following statements is true?
A. $\lim_{x\to 2} f(x)=5$
B. $\lim_{x\to 2^-} f(x)=1$, and $f$ is continuous from the left at $x=2$.
C. $\lim_{x\to 2} f(x)=1$, and $f$ is not continuous at $x=2$.
D. $\lim_{x\to 2} f(x)$ does not exist.
::key C
$\lim_{x\to2^-}f(x)=3-2=1$ and $\lim_{x\to2^+}f(x)=4-3=1$, so $\lim_{x\to2}f(x)=1$, but $f(2)=5\ne1$, so $f$ is not continuous at 2. B fails because $f(2)\ne1$.

::mc TH
The function $g$ is defined by
$$g(x)=\begin{cases} \dfrac{6}{x}, & x<2\\ 3, & x=2\\ x+2, & x>2.\end{cases}$$
Which of the following statements is true?
A. $\lim_{x\to 2^-} g(x)=g(2)$, and $\lim_{x\to 2} g(x)$ does not exist.
B. $\lim_{x\to 2} g(x)=3$
C. $\lim_{x\to 2^+} g(x)=4$, and $g$ is continuous from the right at $x=2$.
D. $\lim_{x\to 2} g(x)=4$
::key A
$\lim_{x\to2^-}g(x)=\frac62=3=g(2)$ and $\lim_{x\to2^+}g(x)=4$. The one-sided limits differ, so the limit does not exist. C fails because $g(2)=3\ne4$.

::mc VD
$$\lim_{x\to 0}\frac{\sqrt{x+16}-4}{x}=$$
A. $0$
B. $\dfrac{1}{4}$
C. nonexistent
D. $\dfrac{1}{8}$
::key D
$\dfrac{x}{x(\sqrt{x+16}+4)}=\dfrac{1}{\sqrt{x+16}+4}\to\dfrac18$. B uses $4$ instead of $4+4$.

::mc VD
$$\lim_{x\to 5}\frac{x-5}{\sqrt{x+4}-3}=$$
A. $\dfrac{1}{6}$
B. $6$
C. $3$
D. nonexistent
::key B
Multiply by $\sqrt{x+4}+3$: $\dfrac{(x-5)(\sqrt{x+4}+3)}{x-5}=\sqrt{x+4}+3\to6$. A is the reciprocal; C forgets the second $3$.

::mc VD
A function $f$ satisfies $5x+2\le f(x)\le x^2+x+6$ for all real numbers $x$. What is $\lim_{x\to 2} f(x)$?
A. $12$
B. $6$
C. $2$
D. It cannot be determined without a formula for $f$.
::key A
Both bounds equal $12$ at $x=2$, and $x^2+x+6-(5x+2)=(x-2)^2\ge0$, so the bounds are valid. By the squeeze theorem the limit is $12$.

::mc VD
A function $g$ satisfies $2-|x-1|\le g(x)\le 2+(x-1)^2$ for all real numbers $x$. What is $\lim_{x\to 1} g(x)$?
A. $1$
B. $3$
C. $0$
D. $2$
::key D
$\lim_{x\to1}(2-|x-1|)=2=\lim_{x\to1}(2+(x-1)^2)$, and the lower bound never exceeds the upper one. By the squeeze theorem the limit is $2$.

::mc VD
$$\lim_{x\to 0}\frac{\sin(5x)}{2x^2-3x}=$$
A. $\dfrac{5}{3}$
B. $-\dfrac{5}{3}$
C. $-\dfrac{1}{3}$
D. $0$
::key B
$\dfrac{\sin5x}{x(2x-3)}=\dfrac{\sin5x}{x}\cdot\dfrac1{2x-3}\to5\cdot\left(-\dfrac13\right)$. A drops the sign; C forgets that $\frac{\sin5x}{x}\to5$.

::mc VD
$$\lim_{x\to 0}\frac{x^2+2x}{\sin(6x)}=$$
A. $3$
B. $2$
C. $\dfrac{1}{3}$
D. $0$
::key C
$\dfrac{x(x+2)}{\sin6x}=\dfrac{x}{\sin6x}\cdot(x+2)\to\dfrac16\cdot2=\dfrac13$. A inverts the ratio; B forgets the factor $\frac16$.

::mc VD
Let $f(x)=\dfrac{x^2+x-2}{x^2+3x+2}$. Which of the following describes the discontinuities of $f$?
A. Vertical asymptotes at $x=-2$ and $x=-1$
B. A removable discontinuity at $x=-1$ and a vertical asymptote at $x=-2$
C. Removable discontinuities at $x=-2$ and $x=-1$
D. A removable discontinuity at $x=-2$ and a vertical asymptote at $x=-1$
::key D
$f(x)=\dfrac{(x+2)(x-1)}{(x+2)(x+1)}$. The factor $x+2$ cancels, so $\lim_{x\to-2}f(x)=\frac{-3}{-1}=3$ exists (removable); at $x=-1$ the numerator tends to $-2\ne0$, giving a vertical asymptote.

::mc VD
Let $g(x)=\dfrac{x^3-4x}{x^2-2x}$. Which of the following describes the discontinuities of $g$?
A. Removable discontinuities at $x=0$ and $x=2$
B. Vertical asymptotes at $x=0$ and $x=2$
C. A vertical asymptote at $x=0$ and a removable discontinuity at $x=2$
D. A removable discontinuity at $x=0$ and a vertical asymptote at $x=2$
::key A
$g(x)=\dfrac{x(x-2)(x+2)}{x(x-2)}=x+2$ for $x\ne0,2$. Both factors cancel, so both limits exist ($2$ and $4$): two removable discontinuities and no vertical asymptote.

::mc TH
$$\lim_{x\to\infty}\frac{6x^2+x}{3-9x^2}=$$
A. $\dfrac{2}{3}$
B. $2$
C. $-\dfrac{2}{3}$
D. $0$
::key C
Divide by $x^2$: $\dfrac{6+1/x}{3/x^2-9}\to-\dfrac69=-\dfrac23$. A drops the sign; B uses the first-written coefficients $6/3$.

::mc TH
$$\lim_{x\to-\infty}\frac{2x^2-7}{5x^3+x}=$$
A. $\dfrac{2}{5}$
B. $0$
C. $-\infty$
D. $-7$
::key B
The degree of the denominator is larger: $\dfrac{2/x-7/x^3}{5+1/x^2}\to0$. A compares the wrong coefficients; C treats the degree comparison backwards.

::mc VD
Which of the following gives all horizontal asymptotes of the graph of $y=\dfrac{\sqrt{9x^2+4}}{2x+1}$?
A. $y=\dfrac{3}{2}$ only
B. $y=\dfrac{3}{2}$ and $y=-\dfrac{3}{2}$
C. $y=\dfrac{9}{2}$ and $y=-\dfrac{9}{2}$
D. $y=3$ and $y=-3$
::key B
$\sqrt{9x^2+4}\approx3|x|$. As $x\to\infty$, $\frac{3x}{2x}\to\frac32$; as $x\to-\infty$, $\frac{-3x}{2x}\to-\frac32$. C forgets to take the square root of 9; D forgets the 2 in $2x+1$.

::mc VD
Which of the following gives all horizontal asymptotes of the graph of $y=\dfrac{5x-2}{\sqrt{x^2+3x}}$?
A. $y=5$ only
B. $y=5$ and $x=-3$
C. $y=25$ and $y=-25$
D. $y=5$ and $y=-5$
::key D
$\sqrt{x^2+3x}=|x|\sqrt{1+3/x}$, so the quotient tends to $5$ as $x\to\infty$ and to $-5$ as $x\to-\infty$. $x=-3$ is a vertical asymptote, not a horizontal one (B).

::mc VD
Let $f(x)=\begin{cases} kx-1, & x\le 3\\ x^2+2k, & x>3,\end{cases}$ where $k$ is a constant. For what value of $k$ is $f$ continuous at $x=3$?
A. $10$
B. $2$
C. $\dfrac{10}{3}$
D. $8$
::key A
Need $3k-1=3^2+2k$, so $k=10$. B comes from writing $9-2k$; D from writing $3k+1$.

::mc VD
Let $g(x)=\begin{cases} x^2+kx, & x<-1\\ 3x+k, & x\ge -1,\end{cases}$ where $k$ is a constant. For what value of $k$ is $g$ continuous at $x=-1$?
A. $-1$
B. $1$
C. $2$
D. $4$
::key C
$\lim_{x\to-1^-}g(x)=1-k$ and $g(-1)=-3+k$. Setting $1-k=-3+k$ gives $k=2$. A treats $3x$ as $+3$; D forgets the $k$ on the right.

::mc TH
$$\lim_{x\to 3^+}\frac{2-x}{x^2-9}=$$
A. $\infty$
B. $-\dfrac{1}{6}$
C. $-\infty$
D. $0$
::key C
As $x\to3^+$, the numerator $\to-1<0$ and $x^2-9\to0$ through positive values, so the quotient $\to-\infty$.

::mc TH
$$\lim_{x\to -1^-}\frac{x+4}{x^2+x}=$$
A. $\infty$
B. $-\infty$
C. $3$
D. $-3$
::key A
$x^2+x=x(x+1)$. As $x\to-1^-$, $x<0$ and $x+1<0$, so $x(x+1)\to0$ through positive values; the numerator $\to3>0$, so the quotient $\to\infty$.

::mc VD
The function $f$ is continuous on the closed interval $[0,8]$. Selected values of $f$ are given in the table.

| $x$ | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| $f(x)$ | 4 | 1 | 3 | $-2$ | 0 |

What is the least number of solutions that the equation $f(x)=2$ must have on the interval $[0,8]$?
A. $1$
B. $2$
C. $4$
D. $3$
::key D
$f(x)-2$ takes the values $2,\,-1,\,1,\,-4,\,-2$. It changes sign on $[0,2]$, $[2,4]$ and $[4,6]$, so by the IVT there are at least 3 solutions. B counts solutions of $f(x)=0$ instead.

::mc VD
The function $g$ is continuous on the closed interval $[-2,2]$. Selected values of $g$ are given in the table.

| $x$ | $-2$ | $-1$ | 0 | 1 | 2 |
|---|---|---|---|---|---|
| $g(x)$ | 0.5 | 3 | 1 | 1.5 | $-1$ |

What is the least number of solutions that the equation $g(x)=2$ must have on the interval $[-2,2]$?
A. $1$
B. $2$
C. $3$
D. $4$
::key B
$g(x)-2$ takes the values $-1.5,\,1,\,-1,\,-0.5,\,-3$. It changes sign only on $[-2,-1]$ and $[-1,0]$, so at least 2 solutions. A counts zeros of $g$.

::mc VD
Let $g(x)=\dfrac{x^2+2x}{|x+2|}$ for $x\ne -2$. Which of the following best describes the behavior of $g$ at $x=-2$?
A. $g$ has a jump discontinuity at $x=-2$.
B. $g$ has a removable discontinuity at $x=-2$.
C. $g$ has an infinite discontinuity (vertical asymptote) at $x=-2$.
D. $g$ is continuous at $x=-2$.
::key A
$g(x)=\dfrac{x(x+2)}{|x+2|}$ is $x$ for $x>-2$ and $-x$ for $x<-2$. The right limit is $-2$ and the left limit is $2$: finite and different, so it is a jump.

::mc VD
Let $h(x)=\dfrac{x-4}{|x^2-16|}$ for $x\ne \pm4$. Which of the following best describes the behavior of $h$ at $x=4$?
A. $h$ has a removable discontinuity at $x=4$.
B. $h$ has an infinite discontinuity (vertical asymptote) at $x=4$.
C. $h$ has a jump discontinuity at $x=4$.
D. $h$ is continuous at $x=4$.
::key C
For $-4<x<4$, $h(x)=\dfrac{x-4}{(4-x)(x+4)}=-\dfrac1{x+4}\to-\dfrac18$; for $x>4$, $h(x)=\dfrac1{x+4}\to\dfrac18$. Finite, unequal one-sided limits: a jump. (The vertical asymptote is at $x=-4$, not $x=4$.)

::mc VDC
$$\lim_{x\to\infty}\left(\sqrt{x^2-8x}-x\right)=$$
A. $4$
B. $-4$
C. $0$
D. $-\infty$
::key B
$\dfrac{-8x}{\sqrt{x^2-8x}+x}=\dfrac{-8}{\sqrt{1-8/x}+1}\to-4$. A drops the sign; C is the "$\infty-\infty=0$" mistake.

::mc VDC
$$\lim_{x\to\infty}\left(\sqrt{4x^2+10x}-2x\right)=$$
A. $5$
B. $0$
C. $10$
D. $\dfrac{5}{2}$
::key D
$\dfrac{10x}{\sqrt{4x^2+10x}+2x}=\dfrac{10}{\sqrt{4+10/x}+2}\to\dfrac{10}{4}=\dfrac52$. A uses $1+1$ instead of $2+2$ in the denominator.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
Let $f(x)=\ln(x+1)+x^2$. Because $f$ is continuous and increasing on $[0,2]$, $f(0)=0$, and $f(2)\approx 5.099$, the Intermediate Value Theorem guarantees exactly one value $c$ with $0<c<2$ such that $f(c)=3$. What is the value of $c$?
A. $1.732$
B. $1.607$
C. $1.099$
D. $1.450$
::key D
Solve $\ln(c+1)+c^2=3$ on the calculator: $c\approx1.450$. A ignores the logarithm ($c=\sqrt3$); B uses $\log_{10}$; C is $\ln3$.

::mc VD
Let $g(x)=3x-\cos x$. Because $g$ is continuous and increasing, $g(0)=-1$, and $g(2)\approx 6.416$, the Intermediate Value Theorem guarantees a value $c$ with $0<c<2$ such that $g(c)=2$. What is the value of $c$?
A. $0.879$
B. $1.000$
C. $0.667$
D. $0.354$
::key A
Solve $3c-\cos c=2$: $c\approx0.879$. B is the result in degree mode; C ignores $\cos c$; D solves $3c+\cos c=2$.

::mc VD
Let $f(x)=\begin{cases} \ln\!\left(x^2+k\right), & x<3\\ k-1, & x\ge 3,\end{cases}$ where $k$ is a positive constant. For what value of $k$ is $f$ continuous at $x=3$?
A. $-9.000$
B. $2.749$
C. $3.528$
D. $2.437$
::key C
Continuity needs $\lim_{x\to3^-}\ln(x^2+k)=f(3)$, so $\ln(9+k)=k-1$. The calculator gives $k\approx3.528$ (the other solution, about $-9.000$, is not positive). B uses $\ln(3+k)$; D forgets the $-1$.

::mc VD
Let $g(x)=\begin{cases} kx^2, & x\le 1\\ 2\cos(kx), & x>1,\end{cases}$ where $k$ is a constant. For what value of $k$ is $g$ continuous at $x=1$?
A. $0.739$
B. $1.030$
C. $1.999$
D. $0.370$
::key B
Continuity needs $\lim_{x\to1^+}2\cos(kx)=g(1)$, so $k=2\cos k$, giving $k\approx1.030$ (the only solution). C is the result in degree mode; A solves $k=\cos k$; D uses $x=2$.

::mc VD
Using a table of values or a graph, what is $\lim_{x\to 0}\dfrac{5^x-1}{2x}$, to three decimal places?
A. $1.609$
B. $0.805$
C. $2.500$
D. $0.699$
::key B
A table with $x=\pm0.001$ gives about $0.8054$ and $0.8041$, so the limit is about $0.805$ (exactly $\frac12\ln5$). A forgets the factor $\frac12$; D uses $\log_{10}5$.

::mc VD
Using a table of values or a graph, what is $\lim_{x\to 0}\dfrac{2^x-1}{3^x-1}$, to three decimal places?
A. $0.667$
B. $1.585$
C. $0.693$
D. $0.631$
::key D
A table with $x=\pm0.001$ gives values near $0.631$ (exactly $\frac{\ln2}{\ln3}$). A is $\frac23$ from the bases; B is the reciprocal; C is $\ln2$.

::mc VDC
Let $g(x)=\dfrac{4x^2+5\sin x}{x^2+1}$. The graph of $g$ has a horizontal asymptote. What is the least positive value of $x$ at which the graph of $g$ intersects this horizontal asymptote?
A. $0.927$
B. $0.644$
C. $2.214$
D. $0.570$
::key A
$\lim_{x\to\pm\infty}g(x)=4$. Set $g(x)=4$: $5\sin x=4$, so $x=\sin^{-1}(0.8)\approx0.927$. C is the second crossing; B uses $\cos^{-1}$; D drops the denominator.

::mc VDC
Let $h(x)=\dfrac{x^2+6\cos(2x)}{x^2+2}$. The graph of $h$ has a horizontal asymptote. What is the least positive value of $x$ at which the graph of $h$ intersects this horizontal asymptote?
A. $1.231$
B. $0.702$
C. $0.615$
D. $0.955$
::key C
$\lim_{x\to\pm\infty}h(x)=1$. Set $h(x)=1$: $6\cos2x=2$, so $2x=\cos^{-1}\frac13$ and $x\approx0.615$. A forgets to divide by 2; D is the next crossing; B drops the $+2$.

::mc VD
The graph of $f(x)=\dfrac{x-1}{x^3+2x+5}$ has exactly one vertical asymptote. What is its equation?
A. $x=1.000$
B. $x=-1.710$
C. $x=-1.328$
D. $x=1.328$
::key C
The denominator is zero where $x^3+2x+5=0$; since $3x^2+2>0$ there is only one real root, $x\approx-1.328$, and the numerator is not zero there. A is the zero of the numerator; B solves $x^3=-5$.

::mc VD
The graph of $g(x)=\dfrac{3}{x-\cos x}$ has exactly one vertical asymptote. What is its equation?
A. $x=0.739$
B. $x=1.000$
C. $x=0.000$
D. $x=1.571$
::key A
The denominator is zero where $x=\cos x$; since $1+\sin x\ge0$ the function $x-\cos x$ is increasing, so there is one root, $x\approx0.739$. B is the result in degree mode.

::mc VD
Let $f(x)=\dfrac{(x^2-4)\sin x}{x+2}$ for $x\ne -2$. What value should be assigned to $f(-2)$ so that $f$ is continuous at $x=-2$?
A. $0.909$
B. $-3.637$
C. $0.140$
D. $3.637$
::key D
For $x\ne-2$, $f(x)=(x-2)\sin x\to(-4)\sin(-2)=4\sin2\approx3.637$. B mishandles $\sin(-2)=-\sin2$; C is degree mode; A forgets the factor $x-2$.

::mc VD
Let $g(x)=\dfrac{(x^2-3x-4)\ln x}{x-4}$ for $x>0$, $x\ne 4$. What value should be assigned to $g(4)$ so that $g$ is continuous at $x=4$?
A. $1.386$
B. $6.931$
C. $3.010$
D. $0.000$
::key B
For $x\ne4$, $g(x)=(x+1)\ln x\to5\ln4\approx6.931$. A forgets the factor $x+1$; C uses $\log_{10}$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
During a 4-hour online launch event for a new video game, players log in to a special server. After the event ends, the number of players still logged in to that server falls. The number of players logged in is modeled by
$$N(t)=\begin{cases} 200+120\ln(1+2t), & 0\le t\le 4\\[2mm] 300+k\,e^{-0.4(t-4)}, & t>4,\end{cases}$$
where $t$ is measured in hours after the event starts and $k$ is a constant.

(a) Find the value of $k$ for which $N$ is continuous at $t=4$. [2 points]

(b) Find $\lim_{t\to\infty}N(t)$. Interpret the meaning of this limit in the context of the problem. [2 points]

(c) Use the value of $k$ from part (a). Explain why there must be a time $t$, for $4\le t\le 12$, at which 350 players are logged in. [2 points]

(d) Using the value of $k$ from part (a), find all times $t$, for $0\le t\le 12$, at which $N(t)=400$. [3 points]

::solution
(a) $N(4)=200+120\ln9\approx463.667$. For continuity at $t=4$ we need $\lim_{t\to4^+}N(t)=300+k$ to equal $N(4)$:
$300+k=200+120\ln9$, so $k=120\ln9-100\approx163.667$.

(b) As $t\to\infty$, $e^{-0.4(t-4)}\to0$, so $\lim_{t\to\infty}N(t)=300$.
In the long run, the number of players logged in to the server gets closer and closer to 300 players.

(c) With $k\approx163.667$, $N$ is continuous on $[4,12]$: the formula $300+ke^{-0.4(t-4)}$ is continuous for $t>4$, and $N$ is continuous at $t=4$ by part (a).
$N(4)\approx463.667$ and $N(12)=300+163.667e^{-3.2}\approx306.671$. Since $N(12)<350<N(4)$, the Intermediate Value Theorem guarantees a time $t$ in $[4,12]$ with $N(t)=350$.

(d) On $0\le t\le4$: $200+120\ln(1+2t)=400$ gives $\ln(1+2t)=\frac53$, so $t=\dfrac{e^{5/3}-1}{2}\approx2.147$.
On $4<t\le12$: $300+163.667e^{-0.4(t-4)}=400$ gives $t=4+\dfrac{\ln(1.63667)}{0.4}\approx5.232$.
The first piece is strictly increasing and the second is strictly decreasing, so these are the only times: $t\approx2.147$ and $t\approx5.232$ hours.

**Answer:** (a) $k=120\ln9-100\approx163.667$; (b) $300$: in the long run about 300 players stay logged in; (c) $N$ continuous, $N(12)\approx306.671<350<463.667\approx N(4)$, so IVT applies; (d) $t\approx2.147$ and $t\approx5.232$ hours.

**Scoring notes**

- In (c), no point is earned for the conclusion if continuity is not mentioned.
- In (c), values given to fewer decimals are fine if the comparison $N(12)<350<N(4)$ is clearly correct.
- In (d), an answer with only one time earns at most 2 points.
- A rounded $k$ (for example $k=163.67$) used in (c) and (d) is accepted if the answers are still correct to 3 decimal places; otherwise one rounding point is lost for the whole question.
:::

:::rubric
a | Sets up continuity, $300+k=200+120\ln9$ (or $300+k=N(4)$ with $N(4)\approx463.667$)
a | $k\approx163.667$
b | Limit $=300$
b | Interpretation: the number of players logged in approaches 300 in the long run (the word "players", or equivalent, is needed for this point)
c | States that $N$ is continuous on $[4,12]$ and gives $N(4)\approx463.667$ and $N(12)\approx306.671$
c | Conclusion using the Intermediate Value Theorem, with $350$ between $N(12)$ and $N(4)$
d | Sets $N(t)=400$ for each piece (both equations shown or clearly used)
d | $t\approx2.147$
d | $t\approx5.232$
:::

:::exercise (9 points), no calculator
The function $f$ is defined on the closed interval $[-3,5]$. Its graph consists of three line segments and one isolated point, described as follows.

- For $-3\le x<1$: the segment from $(-3,-2)$ to $(1,2)$, with a solid dot at $(-3,-2)$ and an open circle at $(1,2)$.
- For $1\le x<3$: the segment from $(1,-1)$ to $(3,3)$, with a solid dot at $(1,-1)$ and an open circle at $(3,3)$.
- At $x=3$: a solid dot at $(3,0)$, so $f(3)=0$.
- For $3<x\le5$: the segment from $(3,3)$ to $(5,1)$, with an open circle at $(3,3)$ and a solid dot at $(5,1)$.

(a) Find $\lim_{x\to1^-}f(x)$ and $\lim_{x\to1^+}f(x)$. Does $\lim_{x\to1}f(x)$ exist? Give a reason for your answer. [2 points]

(b) Find $\lim_{x\to0}f\!\left(1-x^2\right)$. Show the work that leads to your answer. [2 points]

(c) For each of $x=1$ and $x=3$, state whether $f$ has a removable discontinuity or a jump discontinuity there. Justify each answer using limits. [2 points]

(d) Let $p(x)=(x-1)\,f(x)$. Is $p$ continuous at $x=1$? Is $p$ continuous at $x=3$? Justify your answers using the definition of continuity. [3 points]

::solution
(a) From the first segment, $\lim_{x\to1^-}f(x)=2$. From the second segment, $\lim_{x\to1^+}f(x)=-1$.
Since $2\ne-1$, the one-sided limits are not equal, so $\lim_{x\to1}f(x)$ does not exist.

(b) Let $u=1-x^2$. As $x\to0$ (with $x\ne0$), $u\to1$ and $u<1$, so $u$ approaches 1 from the left.
Therefore $\lim_{x\to0}f(1-x^2)=\lim_{u\to1^-}f(u)=2$. (The value $f(1)=-1$ is not used.)

(c) At $x=1$: the one-sided limits are $2$ and $-1$, which are finite and not equal. This is a jump discontinuity.
At $x=3$: $\lim_{x\to3^-}f(x)=3$ and $\lim_{x\to3^+}f(x)=3$, so $\lim_{x\to3}f(x)=3$ exists, but $f(3)=0\ne3$. This is a removable discontinuity.

(d) At $x=1$: $\lim_{x\to1^-}p(x)=0\cdot2=0$ and $\lim_{x\to1^+}p(x)=0\cdot(-1)=0$, so $\lim_{x\to1}p(x)=0$. Also $p(1)=0\cdot f(1)=0\cdot(-1)=0$. Since $\lim_{x\to1}p(x)=p(1)$, $p$ is continuous at $x=1$, even though $f$ is not.
At $x=3$: $\lim_{x\to3}p(x)=(3-1)\cdot\lim_{x\to3}f(x)=2\cdot3=6$, but $p(3)=2\cdot f(3)=2\cdot0=0$. Since $\lim_{x\to3}p(x)\ne p(3)$, $p$ is not continuous at $x=3$.

**Answer:** (a) $2$ and $-1$; the limit does not exist; (b) $2$; (c) jump at $x=1$, removable at $x=3$; (d) continuous at $x=1$ since $\lim_{x\to1}p(x)=0=p(1)$; not continuous at $x=3$ since $\lim_{x\to3}p(x)=6\ne0=p(3)$.

**Scoring notes**

- In (b), the answer $-1$ (using $f(1)$) earns no points; the answer $2$ with no reasoning earns only the answer point.
- In (d), "$f$ is not continuous at 1, so $p$ is not continuous at 1" earns no point for $x=1$.
- In (d), the last point needs both $\lim_{x\to3}p(x)$ and $p(3)$ (correct or consistent with earlier work).
:::

:::rubric
a | Both one-sided limits, $2$ and $-1$
a | "does not exist" with the reason that the one-sided limits are not equal
b | Identifies that $1-x^2\to1$ from the left (values less than 1)
b | Answer $2$
c | $x=1$ jump, with unequal finite one-sided limits
c | $x=3$ removable, with $\lim_{x\to3}f(x)=3\ne f(3)=0$
d | At $x=1$: $\lim_{x\to1}p(x)=0=p(1)$, so $p$ is continuous at $x=1$
d | $\lim_{x\to3}p(x)=6$
d | $p(3)=0\ne6$, so $p$ is not continuous at $x=3$
:::

:::exercise (9 points), no calculator
Let $f$ be the function defined by
$$f(x)=\begin{cases}\dfrac{2x^2+ax+6}{x-3}, & x<3\\[2mm] bx-5, & x\ge3,\end{cases}$$
where $a$ and $b$ are constants.

(a) Find the value of $a$ for which $\lim_{x\to3^-}f(x)$ exists as a finite number. Give a reason for your answer, and find the value of this limit. [2 points]

(b) Using the value of $a$ from part (a), find the value of $b$ for which $f$ is continuous at $x=3$. [2 points]

(c) Using the values of $a$ and $b$ from parts (a) and (b), explain why there must be a value $c$, with $1<c<5$, such that $f(c)=7$. [2 points]

(d) Using the values of $a$ and $b$ from parts (a) and (b), find $\lim_{x\to\infty}\dfrac{f(x)}{\sqrt{9x^2+4}}$ and $\lim_{x\to-\infty}\dfrac{f(x)}{\sqrt{9x^2+4}}$. Write the equations of all horizontal asymptotes of the graph of $y=\dfrac{f(x)}{\sqrt{9x^2+4}}$. [3 points]

::solution
(a) As $x\to3^-$, the denominator $x-3\to0$. For the quotient to have a finite limit, the numerator must also approach 0: $2\cdot3^2+3a+6=0$, so $a=-8$.
Then $\dfrac{2x^2-8x+6}{x-3}=\dfrac{2(x-1)(x-3)}{x-3}=2x-2$ for $x<3$, so $\lim_{x\to3^-}f(x)=4$.

(b) $\lim_{x\to3^+}f(x)=f(3)=3b-5$. Continuity requires $3b-5=4$, so $b=3$.

(c) With $a=-8$, $b=3$: $f(x)=2x-2$ for $x<3$ and $f(x)=3x-5$ for $x\ge3$. Each piece is continuous, and $f$ is continuous at $x=3$ by part (b), so $f$ is continuous on $[1,5]$.
$f(1)=0$ and $f(5)=10$. Since $0<7<10$, the Intermediate Value Theorem guarantees a value $c$ in $(1,5)$ with $f(c)=7$.

(d) For large positive $x$, $f(x)=3x-5$ and
$$\frac{3x-5}{\sqrt{9x^2+4}}=\frac{3-5/x}{\sqrt{9+4/x^2}}\to\frac33=1.$$
For large negative $x$, $f(x)=2x-2$ and $\sqrt{9x^2+4}=|x|\sqrt{9+4/x^2}=-x\sqrt{9+4/x^2}$, so
$$\frac{2x-2}{\sqrt{9x^2+4}}=\frac{2-2/x}{-\sqrt{9+4/x^2}}\to-\frac23.$$
The horizontal asymptotes are $y=1$ and $y=-\frac23$.

**Answer:** (a) $a=-8$, limit $4$; (b) $b=3$; (c) $f$ continuous on $[1,5]$, $f(1)=0<7<10=f(5)$, so IVT applies; (d) $1$ and $-\frac23$; asymptotes $y=1$ and $y=-\frac23$.

**Scoring notes**

- In (a), $a=-8$ found only by trying values, with no reason, earns only the limit point if the limit is correct.
- In (b), an answer consistent with an incorrect limit from (a) earns both points if the work is correct.
- In (d), the answer $+\frac23$ for $x\to-\infty$ (treating $\sqrt{9x^2}$ as $3x$) earns no point for that limit.
- In (d), the asymptote point is earned for two equations consistent with the two limits found.
:::

:::rubric
a | $a=-8$ with the reason that the numerator must approach 0 because the denominator approaches 0
a | Limit $=4$
b | Continuity condition $3b-5=4$ (or $3b-5=$ the limit from (a))
b | $b=3$
c | States $f$ is continuous on $[1,5]$ and gives $f(1)=0$, $f(5)=10$
c | Conclusion using the Intermediate Value Theorem
d | $\lim_{x\to\infty}=1$
d | $\lim_{x\to-\infty}=-\frac23$
d | $y=1$ and $y=-\frac23$
:::

:::exercise (9 points), no calculator
Let $R(x)=\dfrac{3x^2+3x-18}{x^2-4}$.

(a) Find $\lim_{x\to2}R(x)$. Explain why $R$ has a removable discontinuity at $x=2$, and give the value that $R(2)$ should be assigned to remove it. [2 points]

(b) Find $\lim_{x\to-2^-}R(x)$ and $\lim_{x\to-2^+}R(x)$. What do these limits show about the graph of $R$? [2 points]

(c) Find $\lim_{x\to\infty}R(x)$. Does the graph of $R$ ever intersect its horizontal asymptote? Justify your answer. [2 points]

(d) Let $h$ be the function defined by $h(x)=R(x)+x^2\sin\!\left(\dfrac{2}{x}\right)$ for $x\ne0$ (and $x\ne\pm2$), and $h(0)=c$, where $c$ is a constant. Use the squeeze theorem to find $\lim_{x\to0}x^2\sin\!\left(\dfrac{2}{x}\right)$, and then find the value of $c$ for which $h$ is continuous at $x=0$. [3 points]

::solution
(a) $R(x)=\dfrac{3(x+3)(x-2)}{(x-2)(x+2)}=\dfrac{3(x+3)}{x+2}$ for $x\ne\pm2$.
$\lim_{x\to2}R(x)=\dfrac{3\cdot5}{4}=\dfrac{15}{4}$. The limit exists but $R(2)$ is undefined, so the discontinuity is removable; assigning $R(2)=\dfrac{15}{4}$ removes it.

(b) Near $x=-2$, $R(x)=\dfrac{3(x+3)}{x+2}$ with numerator $\to3>0$.
As $x\to-2^-$, $x+2\to0$ through negative values, so $R(x)\to-\infty$. As $x\to-2^+$, $x+2\to0$ through positive values, so $R(x)\to+\infty$.
The graph of $R$ has a vertical asymptote at $x=-2$.

(c) $\lim_{x\to\infty}R(x)=\lim_{x\to\infty}\dfrac{3+3/x-18/x^2}{1-4/x^2}=3$, so $y=3$ is the horizontal asymptote.
$R(x)=3$ would need $3(x+3)=3(x+2)$, that is $9=6$, which is impossible. (Working with the original form gives $3x^2+3x-18=3x^2-12$, so $x=2$, but $x=2$ is not in the domain of $R$.) So the graph never intersects $y=3$.

(d) Since $-1\le\sin(2/x)\le1$ and $x^2>0$ for $x\ne0$: $-x^2\le x^2\sin(2/x)\le x^2$. Because $\lim_{x\to0}(-x^2)=0=\lim_{x\to0}x^2$, the squeeze theorem gives $\lim_{x\to0}x^2\sin(2/x)=0$.
$R$ is continuous at $x=0$ (its denominator is $-4\ne0$), so $\lim_{x\to0}h(x)=R(0)+0=\dfrac{-18}{-4}=\dfrac92$.
For continuity at $0$ we need $h(0)=\lim_{x\to0}h(x)$, so $c=\dfrac92$.

**Answer:** (a) $\frac{15}{4}$; removable; $R(2)=\frac{15}{4}$; (b) $-\infty$ (left) and $+\infty$ (right), vertical asymptote $x=-2$; (c) $3$; no, $R(x)=3$ has no solution in the domain; (d) limit $0$, $c=\frac92$.

**Scoring notes**

- In (b), giving both one-sided limits with the signs reversed earns only the asymptote point.
- In (c), a response that solves $3x^2+3x-18=3x^2-12$ and gets $x=2$ earns the second point only if it states that $x=2$ is not in the domain of $R$; "yes, at $x=2$" earns no point.
- In (d), the bounds $-|x|^2\le\dots\le|x|^2$ or $-x^2\le\dots\le x^2$ are both fine (here $x^2\ge0$, so no case split is needed).
- In (d), "$\sin(2/x)$ is bounded, so the product goes to 0" without stated bounds earns the second point but not the first.
:::

:::rubric
a | $\lim_{x\to2}R(x)=\frac{15}{4}$
a | Removable because the limit exists (finite) while $R(2)$ is undefined; assign $R(2)=\frac{15}{4}$
b | $\lim_{x\to-2^-}R(x)=-\infty$ and $\lim_{x\to-2^+}R(x)=\infty$
b | Vertical asymptote $x=-2$
c | $\lim_{x\to\infty}R(x)=3$
c | "no" with the reason that $R(x)=3$ has no solution in the domain of $R$
d | Valid bounds, $-x^2\le x^2\sin(2/x)\le x^2$
d | Squeeze theorem conclusion, limit $=0$ (both bounding limits stated)
d | $c=\frac92$
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1 | Limit by factoring (0/0 form) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 2 | Limit by factoring (0/0 form) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 3 | Estimating a limit from a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 4 | Estimating a limit from a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 5 | One-sided limits of a piecewise function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 6 | One-sided limits of a piecewise function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 7 | Limit by rationalizing | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 8 | Limit by rationalizing | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 9 | Squeeze theorem | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 10 | Squeeze theorem | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 11 | Special trig limit $\frac{\sin kx}{x}$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 12 | Special trig limit $\frac{\sin kx}{x}$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 13 | Removable discontinuity vs vertical asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 14 | Removable discontinuity vs vertical asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 15 | Limit at infinity of a rational function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 16 | Limit at infinity of a rational function | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 17 | Horizontal asymptotes with a radical ($x\to\pm\infty$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 18 | Horizontal asymptotes with a radical ($x\to\pm\infty$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 19 | Continuity of a piecewise function (find $k$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 20 | Continuity of a piecewise function (find $k$) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 21 | Infinite one-sided limit | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 22 | Infinite one-sided limit | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 23 | Intermediate Value Theorem with a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 24 | Intermediate Value Theorem with a table | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 25 | Jump discontinuity (absolute value) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 26 | Jump discontinuity (absolute value) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 27 | Limit at infinity, $\infty-\infty$ form | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 28 | Limit at infinity, $\infty-\infty$ form | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 29 | IVT: solving $f(c)=N$ with a calculator | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 30 | IVT: solving $f(c)=N$ with a calculator | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 31 | Continuity with a transcendental equation for $k$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 32 | Continuity with a transcendental equation for $k$ | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 33 | Estimating a limit numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 34 | Estimating a limit numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 35 | Where a graph crosses its horizontal asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 36 | Where a graph crosses its horizontal asymptote | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 37 | Vertical asymptote at a root found numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 38 | Vertical asymptote at a root found numerically | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 39 | Removing a discontinuity (radian mode) | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| 40 | Removing a discontinuity | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity) |
| FRQ 1 | Continuity of a piecewise model, limit at infinity in context, IVT | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2 | Limits and discontinuities from a piecewise-linear graph, limit of a composite | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 3 | Constants for continuity, IVT, horizontal asymptotes with a radical | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 4 | Removable discontinuity, vertical and horizontal asymptotes, squeeze theorem | [Giới hạn và tính liên tục](lesson:apcalc-limits-continuity), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |

</div>
