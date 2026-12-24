---
title: AP Calculus AB, Unit 7: luyện thêm
description: "Luyện thêm AP Calculus AB Unit 7, phương trình vi phân: 40 câu trắc nghiệm và 4 câu tự luận cùng dạng với phiếu luyện."
minutes: 140
type: pack
textlang: en
---

Mỗi hai câu trắc nghiệm ở đây cùng dạng với một câu của [phiếu luyện Unit 7](lesson:apcalc-ab-unit-7-worksheet). Bạn sai dạng nào ở phiếu trước thì tìm đúng cặp câu đó để làm lại.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

## Part A: no calculator

:::quiz test
::mc TH
A company with 800 employees releases a new internal app. The number of employees $A$ who have installed the app grows at a rate that is jointly proportional to the number of employees who have installed it and the number who have not. Which differential equation models this situation, where $k$ is a positive constant?
A. $\dfrac{dA}{dt}=\dfrac{kA}{800-A}$
B. $\dfrac{dA}{dt}=k(800-A)$
C. $\dfrac{dA}{dt}=kA(800-A)$
D. $\dfrac{dA}{dt}=kA+800$
::key C
"Jointly proportional to $A$ and $800-A$" means $k$ times their product. B uses only the employees without the app; A divides instead of multiplying.

::mc TH
The height $h$ of a young tree increases at a rate that is inversely proportional to the square of its height. Which differential equation models this situation, where $k$ is a positive constant?
A. $\dfrac{dh}{dt}=\dfrac{k}{h^2}$
B. $\dfrac{dh}{dt}=kh^2$
C. $\dfrac{dh}{dt}=\dfrac{k}{\sqrt h}$
D. $\dfrac{dh}{dt}=k-h^2$
::key A
"Inversely proportional to $h^2$" means $\frac{k}{h^2}$. B is directly proportional; D subtracts instead of dividing.

::mc TH
Which of the following functions is a solution of the differential equation $\dfrac{dy}{dx}=\dfrac{3y}{x}$ for $x>0$?
A. $y=3x$
B. $y=e^{3x}$
C. $y=x^3+2$
D. $y=-4x^3$
::key D
For $y=-4x^3$, $\frac{dy}{dx}=-12x^2$ and $\frac{3y}{x}=\frac{-12x^3}{x}=-12x^2$. For A, $\frac{dy}{dx}=3$ but $\frac{3y}{x}=9$; B and C fail in the same way.

::mc TH
Which of the following functions is a solution of the differential equation $\dfrac{dy}{dx}=y-x$?
A. $y=x$
B. $y=x+1+2e^{x}$
C. $y=e^{x}$
D. $y=x+1-e^{-x}$
::key B
For $y=x+1+2e^x$, $\frac{dy}{dx}=1+2e^x$ and $y-x=1+2e^x$. For D, $\frac{dy}{dx}=1+e^{-x}$ but $y-x=1-e^{-x}$ (sign of the exponential term).

::mc VD
The table gives the slope of a slope field at five points.

| Point $(x,y)$ | $(0,1)$ | $(1,0)$ | $(2,1)$ | $(1,1)$ | $(0,-1)$ |
|---|---|---|---|---|---|
| Slope | $-2$ | $1$ | $0$ | $-1$ | $2$ |

Which differential equation could produce this slope field?
A. $\dfrac{dy}{dx}=2x-y$
B. $\dfrac{dy}{dx}=x-2y$
C. $\dfrac{dy}{dx}=2y-x$
D. $\dfrac{dy}{dx}=xy-1$
::key B
$x-2y$ gives $0-2=-2$, $1-0=1$, $2-2=0$, $1-2=-1$, $0+2=2$, matching every entry. C has every sign reversed; A gives $-1$ at $(0,1)$.

::mc VD
The table gives the slope of a slope field at five points.

| Point $(x,y)$ | $(0,1)$ | $(1,0)$ | $(1,2)$ | $(2,1)$ | $(0,-2)$ |
|---|---|---|---|---|---|
| Slope | $1$ | $-1$ | $3$ | $-1$ | $4$ |

Which differential equation could produce this slope field?
A. $\dfrac{dy}{dx}=x^2-y$
B. $\dfrac{dy}{dx}=y-x^2$
C. $\dfrac{dy}{dx}=x-y^2$
D. $\dfrac{dy}{dx}=y^2-x$
::key D
$y^2-x$ gives $1$, $-1$, $4-1=3$, $1-2=-1$, $4$, matching every entry. B also gives $1$ and $-1$ at the first two points but $2-1=1$ at $(1,2)$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=(y-1)(y-4)$ with $f(0)=2$. What is $\displaystyle\lim_{x\to\infty}f(x)$?
A. $1$
B. $2$
C. $4$
D. The solution increases without bound.
::key A
At $y=2$, $\frac{dy}{dx}=(1)(-2)=-2<0$. For $1<y<4$ the slope is negative, so the solution decreases toward the equilibrium $y=1$ and cannot cross it.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=(3-y)(y+2)$ with $f(0)=5$. What is $\displaystyle\lim_{x\to\infty}f(x)$?
A. $-2$
B. $5$
C. $3$
D. The solution decreases without bound.
::key C
At $y=5$, $\frac{dy}{dx}=(-2)(7)=-14<0$, and the slope is negative for all $y>3$, so the solution decreases toward the equilibrium $y=3$ without crossing it. D ignores the equilibrium.

::mc VD
Which function is the particular solution of $\dfrac{dy}{dx}=-\dfrac{x}{y}$ with $y(0)=-2$?
A. $y=-\sqrt{4-x^2}$
B. $y=\sqrt{4-x^2}$
C. $y=-\sqrt{x^2+4}$
D. $y=-\sqrt{4-\dfrac{x^2}{2}}$
::key A
$y\,dy=-x\,dx\Rightarrow y^2=-x^2+C$; $y(0)=-2$ gives $y^2=4-x^2$, and the negative branch is needed because $y(0)<0$. B has the wrong sign; C drops the minus sign from $-x\,dx$.

::mc VD
Which function is the particular solution of $\dfrac{dy}{dx}=\dfrac{x^2}{y^2}$ with $y(0)=2$?
A. $y=x+2$
B. $y=\sqrt[3]{x^3+8}$
C. $y=\sqrt[3]{x^3+2}$
D. $y=\sqrt[3]{\dfrac{x^3}{3}+8}$
::key B
$y^2\,dy=x^2\,dx\Rightarrow \frac{y^3}{3}=\frac{x^3}{3}+C$; $y(0)=2$ gives $y^3=x^3+8$. C uses $y(0)$ instead of $y(0)^3$; D forgets to multiply $\frac{x^3}{3}$ by 3.

::mc TH
The amount $Q$ of a medicine in a patient's body satisfies $\dfrac{dQ}{dt}=-kQ$ for a positive constant $k$, where $t$ is measured in hours. The amount is 243 milligrams at $t=0$ and 81 milligrams at $t=4$. What is the amount at $t=12$?
A. 27 milligrams
B. 3 milligrams
C. 18 milligrams
D. 9 milligrams
::key D
The amount falls by a factor of 3 every 4 hours: $243\to81\to27\to9$ at $t=12$. A is the amount at $t=8$.

::mc TH
The mass $M$ of a radioactive sample satisfies $\dfrac{dM}{dt}=-kM$ for a positive constant $k$, where $t$ is measured in years. The mass is 96 grams at $t=0$ and 24 grams at $t=10$. What is the mass at $t=15$?
A. 6 grams
B. 18 grams
C. 12 grams
D. 4 grams
::key C
The mass falls to $\frac14$ in 10 years, so it halves every 5 years: $96\to48\to24\to12$ at $t=15$. A is the mass at $t=20$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=y^2-x$ with $f(2)=1$. What is the approximation of $f(2.1)$ obtained from the line tangent to the graph of $f$ at $x=2$?
A. $0.9$
B. $1.1$
C. $0.7$
D. $0.8$
::key A
$f'(2)=1^2-2=-1$, so $f(2.1)\approx1+(-1)(0.1)=0.9$. B uses slope $+1$.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=xy+1$ with $f(1)=2$. What is the approximation of $f(1.1)$ obtained from the line tangent to the graph of $f$ at $x=1$?
A. $2.2$
B. $2.1$
C. $1.7$
D. $2.3$
::key D
$f'(1)=(1)(2)+1=3$, so $f(1.1)\approx2+3(0.1)=2.3$. A forgets the $+1$; C uses slope $-3$.

::mc VD
A solution curve of $\dfrac{dy}{dx}=2x-y^2$ passes through the point $(1,2)$. What is the value of $\dfrac{d^2y}{dx^2}$ at that point?
A. $2$
B. $10$
C. $-6$
D. $-2$
::key B
$\frac{d^2y}{dx^2}=2-2y\frac{dy}{dx}$. At $(1,2)$, $\frac{dy}{dx}=2-4=-2$, so $\frac{d^2y}{dx^2}=2-2(2)(-2)=10$. A forgets the chain-rule term; D forgets the factor $\frac{dy}{dx}$; C has a sign slip.

::mc VD
A solution curve of $\dfrac{dy}{dx}=y^2-3x$ passes through the point $(2,-3)$. What is the value of $\dfrac{d^2y}{dx^2}$ at that point?
A. $-3$
B. $-9$
C. $-21$
D. $15$
::key C
$\frac{d^2y}{dx^2}=2y\frac{dy}{dx}-3$. At $(2,-3)$, $\frac{dy}{dx}=9-6=3$, so $\frac{d^2y}{dx^2}=2(-3)(3)-3=-21$. A forgets the chain-rule term; B forgets the factor $\frac{dy}{dx}$.

::mc VD
In a slope field, all segments along any vertical line are parallel to one another. The segments are horizontal along the line $x=-2$, and they have negative slope at every point to the right of $x=-2$. Which differential equation could have this slope field?
A. $\dfrac{dy}{dx}=x+2$
B. $\dfrac{dy}{dx}=-x-2$
C. $\dfrac{dy}{dx}=y+2$
D. $\dfrac{dy}{dx}=-2-y$
::key B
Parallel segments along vertical lines mean $\frac{dy}{dx}$ depends only on $x$ (rules out C and D). $-x-2=0$ on $x=-2$ and $-x-2<0$ for $x>-2$; A is positive there.

::mc VD
In a slope field, all segments along any horizontal line are parallel to one another. The segments are horizontal along the lines $y=-1$ and $y=4$, and they have positive slope at every point between these two lines. Which differential equation could have this slope field?
A. $\dfrac{dy}{dx}=(y+1)(4-y)$
B. $\dfrac{dy}{dx}=(y+1)(y-4)$
C. $\dfrac{dy}{dx}=(x+1)(4-x)$
D. $\dfrac{dy}{dx}=(y-1)(4-y)$
::key A
The slope depends only on $y$ (rules out C), is $0$ at $y=-1$ and $y=4$ (rules out D), and $(y+1)(4-y)>0$ for $-1<y<4$, while B is negative there.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=e^{-y}\cos x$ with $f(0)=0$. What is $f\left(\dfrac{\pi}{2}\right)$?
A. $0$
B. $\ln 3$
C. $1$
D. $\ln 2$
::key D
$e^y\,dy=\cos x\,dx\Rightarrow e^y=\sin x+C$; $f(0)=0$ gives $C=1$, so $f(x)=\ln(\sin x+1)$ and $f\left(\frac{\pi}{2}\right)=\ln2$. A drops the constant.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=xe^{-2y}$ with $f(0)=0$. What is $f\left(\sqrt3\right)$?
A. $\ln 4$
B. $\dfrac12\ln 3$
C. $\ln 2$
D. $\dfrac12\ln\dfrac52$
::key C
$e^{2y}\,dy=x\,dx\Rightarrow\frac{e^{2y}}{2}=\frac{x^2}{2}+C$; $f(0)=0$ gives $C=\frac12$, so $e^{2y}=x^2+1$, $f(x)=\frac12\ln(x^2+1)$ and $f(\sqrt3)=\frac12\ln4=\ln2$. A forgets the $\frac12$; B drops the constant.

::mc TH
A quantity $y$ satisfies $\dfrac{dy}{dt}=-0.3y$ and $y(0)=120$. What is $y(10)$?
A. $120e^{-3}$
B. $120e^{-0.3}$
C. $120-e^{3}$
D. $120e^{3}$
::key A
$y=120e^{-0.3t}$, so $y(10)=120e^{-3}$. B evaluates at $t=1$; D has the wrong sign.

::mc TH
A quantity $y$ satisfies $\dfrac{dy}{dt}=1.5y$ and $y(0)=4$. What is $y(2)$?
A. $4e^{1.5}$
B. $4e^{3}$
C. $4+e^{3}$
D. $16$
::key B
$y=4e^{1.5t}$, so $y(2)=4e^{3}$. D treats the growth as linear ($4+1.5\cdot4\cdot2$).

::mc VDC
Let $y=f(x)$ be the particular solution of $\dfrac{dy}{dx}=3x^2y^2$ with $f(0)=\dfrac18$. What is the domain of this particular solution?
A. $x>2$
B. All real numbers
C. $x<2$
D. $-2<x<2$
::key C
$-\frac1y=x^3+C$ and $f(0)=\frac18$ gives $C=-8$, so $y=\frac{1}{8-x^3}$. The denominator is $0$ at $x=2$, and the interval must contain $x=0$, so the domain is $x<2$. D treats $x^3=8$ as if it had two roots.

::mc VDC
Let $y=f(x)$ be the particular solution of $\dfrac{dy}{dx}=y^2\cos x$ with $f(0)=-\dfrac12$. What is the domain of this particular solution?
A. $-\dfrac{\pi}{2}<x<\dfrac{\pi}{2}$
B. $x>0$
C. $-2<x<2$
D. All real numbers
::key D
$-\frac1y=\sin x+C$ and $f(0)=-\frac12$ gives $C=2$, so $y=-\frac{1}{\sin x+2}$. Since $\sin x+2\ge1>0$ for every $x$, the solution is defined for all real numbers.

::mc VD
A radioactive substance with amount $A$ satisfies $\dfrac{dA}{dt}=kA$, where $t$ is in days, and its half-life is 8 days. What is the value of $k$?
A. $-\dfrac{\ln 2}{8}$
B. $\dfrac{\ln 2}{8}$
C. $-8\ln 2$
D. $-\dfrac{1}{16}$
::key A
$\frac12A_0=A_0e^{8k}$ gives $k=\frac{\ln(1/2)}{8}=-\frac{\ln2}{8}$. B is the growth constant (wrong sign); C inverts the ratio.

::mc VD
A population $P$ satisfies $\dfrac{dP}{dt}=kP$, where $t$ is in years, and the population triples every 5 years. What is the value of $k$?
A. $\dfrac35$
B. $5\ln 3$
C. $\dfrac{\ln 5}{3}$
D. $\dfrac{\ln 3}{5}$
::key D
$3P_0=P_0e^{5k}$ gives $k=\frac{\ln3}{5}$. B multiplies instead of dividing; A treats the growth as linear.

::mc VDC
Let $y=h(x)$ be the particular solution of $\dfrac{dy}{dx}=x+y$ with $h(0)=-1$. Which of the following statements is true?
A. $h$ is increasing at $x=0$.
B. The graph of $h$ is concave up at $x=0$.
C. $h(x)=-x-1$ for all $x$.
D. $h(1)=0$.
::key C
For $y=-x-1$, $\frac{dy}{dx}=-1$ and $x+y=x-x-1=-1$, and $y(0)=-1$, so it is the particular solution. Then $h'(0)=-1<0$ (not A), $h''=0$ (not B) and $h(1)=-2$ (not D).

::mc VDC
Let $y=h(x)$ be the particular solution of $\dfrac{dy}{dx}=x^2-y$ with $h(0)=2$. Which of the following statements is true?
A. $h$ is increasing at $x=0$.
B. The graph of $h$ is concave up at $x=0$.
C. $h$ has a relative minimum at $x=0$.
D. $h(x)=x^2+2$ for all $x$.
::key B
$h'(0)=0^2-2=-2$ and $\frac{d^2y}{dx^2}=2x-\frac{dy}{dx}$, so $h''(0)=0-(-2)=2>0$: concave up. $h'(0)<0$ rules out A and C (no critical point at $x=0$). For D, $y=x^2+2$ gives $\frac{dy}{dx}=2x$ but $x^2-y=-2$, so it is not a solution.
:::

## Part B: graphing calculator allowed

:::quiz test
::from 29
::mc VD
A yeast population $P$ satisfies $\dfrac{dP}{dt}=kP$, where $t$ is in hours. The population is 500 at $t=0$ and 800 at $t=3$. At what time does the population reach 2000?
A. $2.950$
B. $15.000$
C. $8.849$
D. $5.849$
::key C
$2000=500(1.6)^{t/3}$, so $t=\dfrac{3\ln4}{\ln1.6}\approx8.849$. A forgets that the growth factor is per 3 hours; D uses the ratio $\frac{2000}{800}$ from $t=0$.

::mc VD
The amount $D$ of a drug in a patient's bloodstream, in milligrams, satisfies $\dfrac{dD}{dt}=kD$, where $t$ is in hours. The amount is 300 at $t=1$ and 180 at $t=5$. At what time is the amount 50 milligrams?
A. $15.030$
B. $14.030$
C. $4.508$
D. $9.333$
::key A
$D(t)=300(0.6)^{(t-1)/4}$; $50=300(0.6)^{(t-1)/4}$ gives $t=1+\dfrac{4\ln(1/6)}{\ln0.6}\approx15.030$. B forgets that the first value is at $t=1$, not $t=0$.

::mc VD
A bowl of soup cools in a room held at 20°C. Its temperature $S(t)$, in degrees Celsius, satisfies $\dfrac{dS}{dt}=-0.08(S-20)$, where $t$ is in minutes, and $S(0)=95$. At what rate, in degrees Celsius per minute, is the temperature of the soup decreasing at $t=10$?
A. $6.000$
B. $2.696$
C. $33.700$
D. $13.353$
::key B
$S=20+75e^{-0.08t}$, so $S'(10)=-0.08(75)e^{-0.8}=-6e^{-0.8}\approx-2.696$: decreasing at $2.696$ °C per minute. A is the rate at $t=0$; C is $S(10)-20$.

::mc VD
A metal rod is placed in boiling water held at 100°C. The temperature $R(t)$ of the rod, in degrees Celsius, satisfies $\dfrac{dR}{dt}=0.2(100-R)$, where $t$ is in minutes, and $R(0)=15$. At what time is the temperature of the rod increasing at a rate of 5 degrees Celsius per minute?
A. $14.166$
B. $6.931$
C. $1.224$
D. $6.119$
::key D
$R=100-85e^{-0.2t}$ and $R'(t)=17e^{-0.2t}=5$ gives $t=5\ln\frac{17}{5}\approx6.119$. A forgets the factor $0.2$ in $R'$; C forgets to divide by $0.2$ when solving.

::mc VDC
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=y\,e^{-x^2}$ with $f(0)=2$. What is $f(1)$?
A. $4.221$
B. $2.747$
C. $3.763$
D. $4.110$
::key A
$\frac{dy}{y}=e^{-x^2}dx$, so $f(1)=2e^{\int_0^1e^{-t^2}dt}\approx2e^{0.746824}\approx4.221$. B adds the integral to 2; C integrates $e^{-x}$ instead of $e^{-x^2}$.

::mc VDC
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=(y+1)\sqrt{1+x^3}$ with $f(0)=1$. What is $f(1)$?
A. $6.078$
B. $2.111$
C. $5.078$
D. $3.039$
::key C
$\frac{dy}{y+1}=\sqrt{1+x^3}\,dx$, so $\ln\frac{y+1}{2}=\int_0^x\sqrt{1+t^3}\,dt$ and $f(1)=2e^{1.111448}-1\approx5.078$. A forgets the $-1$; D forgets the factor 2 from $f(0)+1$ and the $-1$.

::mc VD
A snowball melts so that its volume $V$, in cubic centimetres, satisfies $\dfrac{dV}{dt}=-0.6V^{1/3}$, where $t$ is in minutes, and $V(0)=50$. At what time has the snowball completely melted?
A. $22.620$
B. $83.333$
C. $15.080$
D. $33.930$
::key D
$V^{-1/3}dV=-0.6\,dt\Rightarrow\frac32V^{2/3}=\frac32(50)^{2/3}-0.6t$. $V=0$ when $t=\dfrac{1.5(50)^{2/3}}{0.6}\approx33.930$. A drops the factor $\frac32$; C uses $\frac23$ instead.

::mc VD
Water drains from a tank so that the depth $h$ of the water, in metres, satisfies $\dfrac{dh}{dt}=-0.5\sqrt h$, where $t$ is in minutes, and $h(0)=7$. At what time is the depth 2 metres?
A. $10.583$
B. $4.926$
C. $2.463$
D. $10.000$
::key B
$h^{-1/2}dh=-0.5\,dt\Rightarrow2\sqrt h=2\sqrt7-0.5t$. $h=2$ when $t=4(\sqrt7-\sqrt2)\approx4.926$. C drops the factor 2; A is the time to empty the tank.

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=\sqrt{x+y^2}$ with $f(2)=1$. The line tangent to the graph of $f$ at $x=2$ is used to approximate $f(2.3)$. Which of the following gives the approximation and describes it correctly?
A. $1.520$, an underestimate
B. $1.520$, an overestimate
C. $1.900$, an underestimate
D. $1.900$, an overestimate
::key A
$f'(2)=\sqrt3$, so $f(2.3)\approx1+0.3\sqrt3\approx1.520$. $\frac{d^2y}{dx^2}=\dfrac{1+2y\frac{dy}{dx}}{2\sqrt{x+y^2}}=\dfrac{1+2\sqrt3}{2\sqrt3}>0$ at $(2,1)$, so the graph is concave up and the tangent line lies below it: an underestimate. C and D use slope 3 (forgot the square root).

::mc VD
Let $y=f(x)$ be the solution of $\dfrac{dy}{dx}=e^{-xy}$ with $f(1)=2$. The line tangent to the graph of $f$ at $x=1$ is used to approximate $f(1.5)$. Which of the following gives the approximation and describes it correctly?
A. $2.068$, an underestimate
B. $1.932$, an overestimate
C. $2.068$, an overestimate
D. $1.932$, an underestimate
::key C
$f'(1)=e^{-2}$, so $f(1.5)\approx2+0.5e^{-2}\approx2.068$. $\frac{d^2y}{dx^2}=-e^{-xy}\left(y+x\frac{dy}{dx}\right)=-e^{-2}(2+e^{-2})<0$ at $(1,2)$, so the graph is concave down and the tangent line lies above it: an overestimate. B and D use slope $-e^{-2}$.

::mc VD
A quantity $y$ satisfies $\dfrac{dy}{dt}=ky$ for a constant $k$. It is known that $y(1)=30$ and $y(6)=21$. What is the value of $y'(6)$?
A. $-1.800$
B. $-1.498$
C. $-2.140$
D. $-7.490$
::key B
$\frac{21}{30}=e^{5k}$ gives $k=\frac{\ln0.7}{5}\approx-0.071335$, and $y'(6)=ky(6)=21k\approx-1.498$. A is the average rate of change on $[1,6]$; C uses $y(1)$.

::mc VD
A quantity $y$ satisfies $\dfrac{dy}{dt}=ky$ for a constant $k$. It is known that $y(3)=120$ and $y(8)=200$. What is the value of $y'(3)$?
A. $16.000$
B. $20.433$
C. $61.299$
D. $12.260$
::key D
$\frac{200}{120}=e^{5k}$ gives $k=\frac{\ln(5/3)}{5}\approx0.102165$, and $y'(3)=120k\approx12.260$. A is the average rate of change on $[3,8]$; B uses $y(8)$.
:::

## Free response

Write each answer on paper first: 15 minutes for each question. Then open the solution and tick the points your paper has earned.

<div class="frq-total"></div>

:::exercise (9 points), calculator allowed
An aluminium casting is removed from its mould and left to cool in a workshop held at 30°C. The temperature of the casting is $C(t)$ degrees Celsius, where $t$ is the number of hours since it was removed. The temperature satisfies the differential equation
$$\frac{dC}{dt}=-0.24\,(C-30),$$
and $C(0)=680$. For all $t\ge0$, $C(t)>30$.

(a) Find $\dfrac{dC}{dt}$ at $t=0$. Using correct units, interpret this value in the context of the problem. [1 point]

(b) Find $\dfrac{d^2C}{dt^2}$ in terms of $C$. As time passes, is the temperature of the casting decreasing at an increasing rate or at a decreasing rate? Give a reason for your answer. [2 points]

(c) A second casting cools so that its temperature $S(t)$, in degrees Celsius, decreases at a rate proportional to the square of the difference between its temperature and the workshop temperature of 30°C. Write a differential equation for $S$. At the moment when $S=130$, the temperature of the second casting is decreasing at a rate of 25 degrees Celsius per hour. Find the constant of proportionality. [2 points]

(d) The particular solution for the first casting is $C(t)=30+650e^{-0.24t}$ (you do not need to verify this). The casting can be handled once its temperature has fallen to 45°C. Find the time $T$ at which $C(T)=45$. Find the average rate of change of $C$ over the interval $0\le t\le T$, and find the time $c$, with $0<c<T$, at which the instantaneous rate of change of $C$ equals this average rate. [4 points]

::solution
(a) $\dfrac{dC}{dt}\Big|_{t=0}=-0.24(680-30)=-156$. At the moment the casting is removed from the mould, its temperature is decreasing at a rate of 156 degrees Celsius per hour.

(b) $\dfrac{d^2C}{dt^2}=-0.24\,\dfrac{dC}{dt}=-0.24\big(-0.24(C-30)\big)=0.0576\,(C-30)$.

Since $C>30$, $\dfrac{dC}{dt}=-0.24(C-30)<0$ and $\dfrac{d^2C}{dt^2}=0.0576(C-30)>0$. The temperature is decreasing and its rate of change is negative and increasing (moving toward 0), so the temperature is decreasing at a decreasing rate.

(c) $\dfrac{dS}{dt}=-k(S-30)^2$ with $k>0$.

When $S=130$: $-25=-k(100)^2=-10000k$, so $k=0.0025$.

(d) $30+650e^{-0.24T}=45\Rightarrow T=\dfrac{\ln(650/15)}{0.24}\approx15.704$ hours.

Average rate of change: $\dfrac{C(T)-C(0)}{T-0}=\dfrac{45-680}{15.703\ldots}\approx-40.436$ degrees Celsius per hour.

$C$ is differentiable on $[0,T]$, so by the Mean Value Theorem such a $c$ exists. Solving $C'(c)=-0.24\left(650e^{-0.24c}\right)=-40.436\ldots$ gives $c\approx5.626$ hours.

**Answer:** (a) $-156$ °C per hour (decreasing); (b) $\frac{d^2C}{dt^2}=0.0576(C-30)>0$, so the temperature decreases at a decreasing rate; (c) $\frac{dS}{dt}=-k(S-30)^2$, $k=0.0025$; (d) $T\approx15.704$ hours, average rate $\approx-40.436$ °C per hour, $c\approx5.626$ hours.

**Scoring notes**

- the conclusion with no reference to the signs of $\frac{dC}{dt}$ and $\frac{d^2C}{dt^2}$ does not earn the second point.
- a model using $S^2$ instead of $(S-30)^2$ earns neither point.
- Units are not required in part (d).
- A response that finds $c$ from $C'(c)=$ an imported incorrect average rate earns the fourth point if consistent.
:::

:::rubric
a | Value $-156$ with interpretation (decreasing at 156 °C per hour at $t=0$). Units are required for this point.
b | $\dfrac{d^2C}{dt^2}=0.0576(C-30)$ (or $-0.24\frac{dC}{dt}$ with $\frac{dC}{dt}$ replaced)
b | Decreasing at a decreasing rate, with reason ($\frac{dC}{dt}<0$ and $\frac{d^2C}{dt^2}>0$ because $C>30$)
c | Differential equation $\frac{dS}{dt}=-k(S-30)^2$ (sign convention stated or consistent with the constant found)
c | $k=0.0025$ (or $k=-0.0025$ for the form $\frac{dS}{dt}=k(S-30)^2$)
d | Sets up $C(T)=45$ (or an equivalent equation)
d | $T\approx15.704$
d | Average rate of change $\approx-40.436$ (imported $T$ accepted)
d | $c\approx5.626$ from $C'(c)$ equal to the average rate
:::

:::exercise (9 points), calculator allowed
A start-up tracks the number of users $U(t)$ of its new app, in thousands, where $t$ is measured in weeks since launch. Selected values are shown in the table.

| $t$ (weeks) | 0 | 2 | 5 | 9 | 14 |
|---|---|---|---|---|---|
| $U(t)$ (thousands of users) | 1.5 | 2.1 | 3.4 | 5.9 | 11.6 |

$U$ is a differentiable function of $t$.

(a) Use the data in the table to estimate $U'(5)$. Show the computations that lead to your answer. Indicate units of measure. [2 points]

(b) The company models the growth with the differential equation $\dfrac{dU}{dt}=kU$, where $k$ is a constant, and the condition $U(0)=1.5$. Use separation of variables to show that the solution is $U(t)=1.5e^{kt}$, and find the value of $k$ for which the model agrees with the table at $t=9$. [3 points]

(c) Using the model from part (b), find $U'(5)$. Is the model's value greater than or less than your estimate from part (a)? [2 points]

(d) According to the model from part (b), at what time $t$ is the number of users growing at a rate of 2 thousand users per week? [2 points]

::solution
(a) $U'(5)\approx\dfrac{U(9)-U(2)}{9-2}=\dfrac{5.9-2.1}{7}\approx0.543$ thousand users per week.

(b) $\dfrac{dU}{U}=k\,dt\Rightarrow\ln|U|=kt+C$. With $U(0)=1.5$, $C=\ln1.5$, so $U=1.5e^{kt}$ (taking $U>0$).

$1.5e^{9k}=5.9\Rightarrow k=\dfrac{\ln(5.9/1.5)}{9}\approx0.152$ (more precisely $0.152165$).

(c) $U'(5)=kU(5)=k\cdot1.5e^{5k}\approx0.488$ thousand users per week. This is less than the estimate $0.543$ from part (a).

(d) $\dfrac{dU}{dt}=kU=2$ when $U=\dfrac2k\approx13.144$. Then $1.5e^{kt}=\dfrac2k$ gives $t=\dfrac1k\ln\left(\dfrac{2}{1.5k}\right)\approx14.264$ weeks.

**Answer:** (a) about $0.543$ thousand users per week; (b) $k=\frac{\ln(5.9/1.5)}{9}\approx0.152$; (c) $0.488$ thousand users per week, less than the estimate; (d) $t\approx14.264$ weeks.

**Scoring notes**

- $\frac{U(9)-U(5)}{4}=0.625$ or $\frac{U(5)-U(2)}{3}\approx0.433$ also earns both points if units are given. A difference quotient that does not use $U(5)$ and does not use values on both sides of $t=5$ earns no points.
- because the solution is given, the first two points require the separation work to be shown; simply checking that $1.5e^{kt}$ satisfies the equation earns neither of the first two points, but it can still earn the point for $k$.
- using the rounded value $k=0.152$ gives $t\approx14.287$; this is a rounding error and loses at most one point in the whole question.
:::

:::rubric
a | Difference quotient using table values at or around $t=5$ (for example $\frac{U(9)-U(2)}{9-2}$)
a | Estimate with units (thousands of users per week)
b | Separation of variables
b | Antiderivatives and use of $U(0)=1.5$ to reach $U=1.5e^{kt}$
b | $k=\frac{\ln(5.9/1.5)}{9}\approx0.152$
c | $U'(5)\approx0.488$ (imported $k$ accepted if consistent)
c | Comparison consistent with the values in (a) and (c) ("less than" for the estimate $0.543$ or $0.625$; "greater than" for $0.433$)
d | Sets $kU=2$, or $1.5ke^{kt}=2$
d | $t\approx14.264$
:::

:::exercise (9 points), no calculator
Consider the differential equation
$$\frac{dy}{dx}=2x(y-1)^2.$$

(a) Find the slope given by the differential equation at each of the points $(-1,0)$, $(-1,2)$, $(0,3)$, $(1,0)$, $(1,3)$ and $(2,1)$. Describe the segments of the slope field along the line $y=1$, and explain what they say about the function $y=1$. [2 points]

(b) Let $y=f(x)$ be the particular solution with $f\left(\frac12\right)=2$. Write an equation for the line tangent to the graph of $f$ at $x=\frac12$, and use it to approximate $f(0.6)$. [2 points]

(c) Find $y=f(x)$, the particular solution with $f\left(\frac12\right)=2$, and state its domain. [5 points]

::solution
(a) Slopes: $(-1,0)$: $-2$; $(-1,2)$: $-2$; $(0,3)$: $0$; $(1,0)$: $2$; $(1,3)$: $8$; $(2,1)$: $0$.

Along $y=1$, $\frac{dy}{dx}=2x(0)^2=0$, so every segment is horizontal. The constant function $y=1$ therefore satisfies the differential equation: it is an equilibrium solution.

(b) $f'\left(\frac12\right)=2\cdot\frac12\cdot(2-1)^2=1$. Tangent line: $y=2+1\left(x-\frac12\right)$. Then $f(0.6)\approx2+0.1=2.1$.

(c) $\dfrac{dy}{(y-1)^2}=2x\,dx$

$-\dfrac{1}{y-1}=x^2+C$

At $\left(\frac12,2\right)$: $-1=\frac14+C\Rightarrow C=-\frac54$.

$-\dfrac{1}{y-1}=x^2-\dfrac54$, so $y-1=\dfrac{1}{\frac54-x^2}$ and
$$f(x)=1+\frac{1}{\frac54-x^2}=1+\frac{4}{5-4x^2}.$$
The solution is undefined where $x^2=\frac54$, that is at $x=\pm\frac{\sqrt5}{2}$, and it must be on an interval containing $x=\frac12$, so the domain is $-\frac{\sqrt5}{2}<x<\frac{\sqrt5}{2}$.

**Answer:** (a) $-2,\ -2,\ 0,\ 2,\ 8,\ 0$; horizontal segments along $y=1$, so $y=1$ is a solution; (b) $y=2+\left(x-\frac12\right)$, $f(0.6)\approx2.1$; (c) $f(x)=1+\frac{4}{5-4x^2}$, domain $-\frac{\sqrt5}{2}<x<\frac{\sqrt5}{2}$.

**Scoring notes**

- A response with no separation of variables earns 0 out of 5 points in (c).
- A response with no constant of integration can earn at most the first 2 points of (c).
- An antiderivative $\frac{1}{y-1}$ (sign error) earns the separation point but not the antiderivative point; later points can be earned if consistent.
:::

:::rubric
a | All six slopes correct
a | Segments along $y=1$ are horizontal (slope 0) and $y=1$ is a solution (equilibrium)
b | Tangent line $y=2+\left(x-\frac12\right)$
b | Approximation $f(0.6)\approx2.1$
c | Separation of variables
c | Antiderivatives
c | Constant of integration and uses the initial condition $f\left(\frac12\right)=2$
c | Solves for $y$: $f(x)=1+\frac{1}{\frac54-x^2}$
c | Domain $-\frac{\sqrt5}{2}<x<\frac{\sqrt5}{2}$ with reason (the solution is undefined at $x=\pm\frac{\sqrt5}{2}$ and the interval must contain $x=\frac12$)
:::

:::exercise (9 points), no calculator
Consider the differential equation
$$\frac{dy}{dx}=(3-y)(x-1).$$

(a) Find $\dfrac{d^2y}{dx^2}$ in terms of $x$ and $y$. [2 points]

(b) Let $y=f(x)$ be the particular solution with $f(1)=0$. Does $f$ have a relative minimum, a relative maximum, or neither at $x=1$? Justify your answer. [2 points]

(c) Show that $f(x)=3-3e^{-(x-1)^2/2}$ satisfies the differential equation and the condition $f(1)=0$. [2 points]

(d) Let $y=g(x)$ be the particular solution with $g(3)=2$. Write an equation for the line tangent to the graph of $g$ at $x=3$ and use it to approximate $g(3.1)$. Is this approximation an overestimate or an underestimate of $g(3.1)$? Give a reason for your answer. [3 points]

::solution
(a) By the product rule,
$$\frac{d^2y}{dx^2}=-\frac{dy}{dx}(x-1)+(3-y)=-(3-y)(x-1)^2+(3-y)=(3-y)\left[1-(x-1)^2\right].$$

(b) $f'(1)=(3-0)(1-1)=0$. At $(1,0)$: $\dfrac{d^2y}{dx^2}=(3)\left[1-0\right]=3>0$. Since $f'(1)=0$ and $f''(1)>0$, by the Second Derivative Test $f$ has a relative minimum at $x=1$.

(c) $f'(x)=-3e^{-(x-1)^2/2}\cdot\big(-(x-1)\big)=(x-1)\cdot3e^{-(x-1)^2/2}$.

Also $3-f(x)=3e^{-(x-1)^2/2}$, so $(3-f(x))(x-1)=(x-1)\cdot3e^{-(x-1)^2/2}=f'(x)$. The differential equation is satisfied.

$f(1)=3-3e^{0}=0$, so the condition is satisfied too.

(d) $g'(3)=(3-2)(3-1)=2$. Tangent line: $y=2+2(x-3)$, so $g(3.1)\approx2.2$.

At $(3,2)$: $\dfrac{d^2y}{dx^2}=(1)\left[1-(2)^2\right]=-3<0$, so the graph of $g$ is concave down near $x=3$. The tangent line lies above the graph there, so $2.2$ is an overestimate of $g(3.1)$.

**Answer:** (a) $(3-y)\left[1-(x-1)^2\right]$; (b) relative minimum at $x=1$ ($f'(1)=0$, $f''(1)=3>0$); (c) verified; (d) $y=2+2(x-3)$, $g(3.1)\approx2.2$, an overestimate.

**Scoring notes**

- an answer left as $-\frac{dy}{dx}(x-1)+(3-y)$ earns only the first point.
- the conclusion without naming both facts ($f'(1)=0$ and $f''(1)>0$) does not earn the second point.
- plugging in a single value of $x$ does not show that the equation is satisfied for all $x$.
:::

:::rubric
a | Product rule with a $\frac{dy}{dx}$ term (for example $-\frac{dy}{dx}(x-1)+(3-y)$)
a | Correct expression in terms of $x$ and $y$ only, $-(3-y)(x-1)^2+(3-y)$
b | $f'(1)=0$ and value of $\frac{d^2y}{dx^2}$ at $(1,0)$ (imported from (a) if consistent)
b | Relative minimum, justified by $f'(1)=0$ and $f''(1)>0$
c | Correct $f'(x)$ (chain rule)
c | Shows $f'(x)=(3-f(x))(x-1)$ and $f(1)=0$
d | Tangent line $y=2+2(x-3)$
d | Approximation $g(3.1)\approx2.2$
d | Overestimate, with reason ($\frac{d^2y}{dx^2}=-3<0$ at $(3,2)$, so the graph is concave down)
:::

## Which lesson each question comes from

| Question | Skill | Lesson |
|---|---|---|
| 1–2 | Writing a differential equation from a verbal model | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 3–4 | Verifying a solution of a differential equation | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 5–6 | Matching a differential equation to a table of slopes | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 7–8 | Reasoning with slope fields: equilibrium and long-run behaviour | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 9–10 | Particular solution by separation of variables | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 11–12 | Exponential decay $dA/dt=-kA$ | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 13–14 | Tangent-line approximation from a differential equation | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 15–16 | Second derivative from a differential equation (implicit) | [Đạo hàm hàm hợp, hàm ẩn và hàm ngược](lesson:apcalc-implicit-inverse) |
| 17–18 | Matching a differential equation to a described slope field | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 19–20 | Particular solution by separation of variables | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 21–22 | Exponential growth and decay $dy/dt=ky$ | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 23–24 | Domain of a particular solution | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 25–26 | Growth or decay constant from a doubling, tripling or half-life time | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 27–28 | Recognising a particular solution; extrema and concavity from the equation | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 29–30 | Exponential model from two data points | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 31–32 | Solving $dH/dt=k(M-H)$ and working with the rate | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 33–34 | Separation with a non-elementary integral (numerical) | [Kĩ thuật tính tích phân](lesson:apcalc-integration-techniques) |
| 35–36 | Separation of variables with a power of the dependent variable | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| 37–38 | Tangent-line approximation, over/under estimate | [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| 39–40 | Rate of change in an exponential model | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations) |
| FRQ 1 | Interpreting a rate with units, concavity from a differential equation, writing a model from words, MVT with a given solution | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations), [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |
| FRQ 2 | Estimating a derivative from a table; exponential model fitted to data | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations), [Tốc độ liên quan, chuyển động và xấp xỉ tuyến tính](lesson:apcalc-contextual-applications) |
| FRQ 3 | Slope values, equilibrium solution, tangent line, particular solution with domain | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations), [Các dạng câu tự luận AP Calculus và cách trình bày](lesson:apcalc-frq-strategies) |
| FRQ 4 | Second derivative from a DE, Second Derivative Test, verifying a solution, over/under estimate | [Phương trình vi phân và trường hướng](lesson:apcalc-differential-equations), [Phòng luyện lập luận: viết sao cho được điểm](lesson:apcalc-justification-lab) |

</div>
