---
title: "Olympiad practice test 2"
description: "A second 25-question paper in the style of the UKMT Intermediate Challenge and the AMC 10: 60 minutes, no calculator, a solution to every question."
minutes: 60
type: test
---

This is the second Lemonmath olympiad paper. Like [the first one](lesson:oly-practice-test-1), it follows the style of the UKMT Intermediate Mathematical Challenge and the AMC 10, with **25 questions in 60 minutes and no calculator**. All questions are new and written by Lemonmath; they are not real UKMT or AMC questions. Each question has **4 options** (the real papers have 5), and every correct answer earns one mark. This paper covers all five areas from [the self-study guide](lesson:olympiad-overview), including geometry and algebra, and the questions get harder as you go.

## How to take this test

1. Set a timer for **60 minutes**. Use only a pen and rough paper: no calculator, no ruler for measuring.
2. Go through the first fifteen questions steadily. Most need one idea and a little care.
3. Spend the rest of your time on questions 16 to 25. Try small cases, draw a picture, or test the options.
4. Submit to see your score, then read the solution of every question you missed, and of every question you guessed.

## The test

:::quiz test
::mc NB
What is the value of $1+2-3+4+5-6+7+8-9$?
A. $9$
B. $15$
C. $45$
D. $0$
::key A
Group in threes: $(1+2-3)+(4+5-6)+(7+8-9)=0+3+6=9$.

::mc NB
Which of these numbers is prime?
A. $51$
B. $57$
C. $59$
D. $91$
::key C
$51=3\times17$, $57=3\times19$ and $91=7\times13$. Only $59$ has no divisor other than $1$ and itself.

::mc NB
A square has perimeter $36$ cm. What is its area?
A. $36$ cm²
B. $81$ cm²
C. $144$ cm²
D. $72$ cm²
::key B
Each side is $36\div4=9$ cm, so the area is $9^2=81$ cm².

::mc NB
What is $25\%$ of $80\%$ of $200$?
A. $50$
B. $160$
C. $20$
D. $40$
::key D
$80\%$ of $200$ is $160$, and $25\%$ of $160$ is a quarter of it: $40$.

::mc NB
Today is a Friday. What day of the week will it be in $100$ days?
A. Saturday
B. Sunday
C. Monday
D. Thursday
::key B
$100=7\times14+2$. After whole weeks it is Friday again, and $2$ more days take us to Sunday.

::mc TH
How many two-digit numbers have digits that add up to $5$?
A. $5$
B. $4$
C. $6$
D. $9$
::key A
They are $14, 23, 32, 41, 50$. Do not forget $50$, and remember that $05$ is not a two-digit number.

::mc TH
If $3x-7=2x+5$, what is $x$?
A. $2$
B. $-2$
C. $6$
D. $12$
::key D
Subtract $2x$ from both sides and add $7$: $x=5+7=12$.

::mc TH
An isosceles triangle has one angle of $100^\circ$. What is each of the other two angles?
A. $80^\circ$
B. $50^\circ$
C. $40^\circ$
D. $100^\circ$
::key C
Two angles of $100^\circ$ would already be more than $180^\circ$, so $100^\circ$ is the apex angle. The other two are $(180^\circ-100^\circ)\div2=40^\circ$ each.

::mc TH
What is the smallest positive number divisible by each of $2, 3, 4, 5$ and $6$?
A. $60$
B. $120$
C. $30$
D. $720$
::key A
It is the LCM: $4=2^2$, so we need $2^2\times3\times5=60$.

::mc TH
A fair coin is tossed $3$ times. What is the probability of exactly $2$ heads?
A. $\dfrac14$
B. $\dfrac38$
C. $\dfrac12$
D. $\dfrac23$
::key B
There are $2^3=8$ equally likely outcomes, and exactly $2$ heads happens in $3$ of them (the tail can be first, second or third).

::mc TH
The mean of four numbers is $15$. When one number is removed, the mean of the other three is $12$. Which number was removed?
A. $3$
B. $27$
C. $12$
D. $24$
::key D
The four numbers add up to $4\times15=60$ and the three add up to $3\times12=36$. The removed number is $60-36=24$.

::mc TH
A circle has circumference $10\pi$. What is its area?
A. $10\pi$
B. $100\pi$
C. $25\pi$
D. $50\pi$
::key C
$2\pi r=10\pi$ gives $r=5$, so the area is $\pi\times5^2=25\pi$.

::mc TH
What is the last digit of $2^{2026}$?
A. $4$
B. $2$
C. $6$
D. $8$
::key A
The last digits of the powers of $2$ repeat $2, 4, 8, 6$. Since $2026=4\times506+2$, the last digit is the same as for $2^2$: $4$.

::mc TH
In a race, An finished ahead of Binh, Binh finished ahead of Dung, and Chi finished behind Dung. Who finished last?
A. Dung
B. Chi
C. Binh
D. An
::key B
Put the facts in a line: An, then Binh, then Dung, then Chi. So Chi is last.

::mc TH
How many diagonals does a hexagon have?
A. $6$
B. $12$
C. $15$
D. $9$
::key D
Any $2$ of the $6$ vertices make a segment: $\dbinom62=15$. Taking away the $6$ sides leaves $9$ diagonals.

::mc VD
A father is $3$ times as old as his son. In $12$ years he will be twice as old as his son. How old is the father now?
A. $24$
B. $48$
C. $36$
D. $42$
::key C
Let the son be $s$, so the father is $3s$. Then $3s+12=2(s+12)$, which gives $s=12$. The father is $36$.

::mc VD
A right-angled triangle has shorter sides $20$ and $21$. What is its perimeter?
A. $61$
B. $70$
C. $82$
D. $58$
::key B
$20^2+21^2=400+441=841=29^2$, so the hypotenuse is $29$ and the perimeter is $20+21+29=70$.

::mc VD
How many positive integers less than $100$ have exactly $3$ positive divisors?
A. $4$
B. $3$
C. $5$
D. $10$
::key A
A number with exactly $3$ divisors is the square of a prime ($p^2$ has divisors $1, p, p^2$). Below $100$: $4, 9, 25, 49$.

::mc VD
A committee of $3$ is chosen from $5$ boys and $4$ girls. How many committees include at least one girl?
A. $84$
B. $40$
C. $74$
D. $64$
::key C
Count the complement: all committees $\dbinom93=84$, minus the all-boy ones $\dbinom53=10$, gives $74$.

::mc VD
If $x+y=10$ and $x-y=4$, what is $xy$?
A. $24$
B. $40$
C. $14$
D. $21$
::key D
Adding gives $2x=14$, so $x=7$ and $y=3$. Then $xy=21$.

::mc VDC
A square of side $2$ has all four vertices on a circle. What is the area inside the circle but outside the square?
A. $2\pi-4$
B. $\pi-2$
C. $4\pi-4$
D. $\pi$
::key A
The diagonal $\sqrt{2^2+2^2}=\sqrt8$ is a diameter, so $r^2=\left(\dfrac{\sqrt8}2\right)^2=2$. The circle has area $2\pi$, and the square has area $4$.

::mc VDC
What is the sum of the digits of $10^{25}-25$?
A. $225$
B. $207$
C. $212$
D. $219$
::key D
Try small cases: $10^4-25=9975$ and $10^5-25=99975$. In general $10^{n}-25$ is $n-2$ nines followed by $75$. For $n=25$: $23\times9+7+5=207+12=219$.

::mc VDC
You climb a staircase of $8$ steps, taking either $1$ or $2$ steps at a time. In how many ways can you reach the top?
A. $21$
B. $34$
C. $55$
D. $28$
::key B
To reach step $n$, the last move came from step $n-1$ or step $n-2$, so $W_n=W_{n-1}+W_{n-2}$. Starting from $W_1=1$, $W_2=2$: $3, 5, 8, 13, 21, 34$. So $W_8=34$.

::mc VDC
For how many integers $n$ is $\dfrac{n+10}{n+1}$ also an integer?
A. $3$
B. $4$
C. $6$
D. $9$
::key C
$\dfrac{n+10}{n+1}=1+\dfrac9{n+1}$, so $n+1$ must divide $9$: $n+1\in\{1, 3, 9, -1, -3, -9\}$. That is $6$ integers, from $n=-10$ to $n=8$.

::mc VDC
What is the smallest positive integer with exactly $10$ positive divisors?
A. $48$
B. $80$
C. $60$
D. $120$
::key A
$10=10$ or $10=5\times2$, so the number is $p^9$ or $p^4q$. The smallest are $2^9=512$ and $2^4\times3=48$. ($60$ has $12$ divisors, and $80=2^4\times5$ is bigger than $48$.)
:::

## After the test

Use this table to see which lesson to review for each question you missed.

| Question | Review |
|---|---|
| 1 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 2 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 3 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 4 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 5 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 6 | [Counting and probability](lesson:oly-counting) |
| 7 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 8 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 9 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 10 | [Counting and probability](lesson:oly-counting) |
| 11 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 12 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 13 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 14 | Logic and reasoning (see [the self-study guide](lesson:olympiad-overview)) |
| 15 | [Counting and probability](lesson:oly-counting) |
| 16 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 17 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 18 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 19 | [Counting and probability](lesson:oly-counting) |
| 20 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 21 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 22 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 23 | [Counting and probability](lesson:oly-counting) |
| 24 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 25 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |

Compare your score with your score on the first paper. If one area keeps costing you marks, spend a week on its lesson before trying another paper. Keep adding every new trick to your notebook.
