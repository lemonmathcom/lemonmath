---
title: "Olympiad practice test 4"
description: "A fourth 25-question paper in the style of the UKMT Intermediate Challenge and the AMC 10: 60 minutes, no calculator, full solutions."
minutes: 60
type: test
---

This is the fourth Lemonmath olympiad paper. It follows the style of the UKMT Intermediate Mathematical Challenge and the AMC 10, like [papers 1](lesson:oly-practice-test-1), [2](lesson:oly-practice-test-2) and [3](lesson:oly-practice-test-3), with **25 questions in 60 minutes and no calculator**. All questions are new and written by Lemonmath; they are not real UKMT or AMC questions. Each question has **4 options** (the real papers have 5), and every correct answer earns one mark. There are five questions from each area of [the self-study guide](lesson:olympiad-overview), and the questions get harder as you go.

## How to take this test

1. Set a timer for **60 minutes**. Use only a pen and rough paper: no calculator, no ruler for measuring.
2. Go through the first fifteen questions steadily. Most need one idea and a little care.
3. Spend the rest of your time on questions 16 to 25. Try small cases, draw a picture, or test the options.
4. Submit to see your score, then read the solution of every question you missed, and of every question you guessed.

## The test

:::quiz test
::mc NB
Which of these numbers is divisible by both $3$ and $4$?
A. $2026$
B. $2028$
C. $2030$
D. $2034$
::key B
A number divisible by $4$ has its last two digits divisible by $4$: only $2028$ passes ($28=4\times7$). Its digit sum is $2+0+2+8=12$, a multiple of $3$, so $2028$ works.

::mc NB
What is $3^2+4^2-5^2$?
A. $0$
B. $4$
C. $2$
D. $50$
::key A
$9+16-25=0$. This is the famous $3$, $4$, $5$ right triangle in disguise.

::mc NB
Three angles of a quadrilateral are $80^\circ$, $95^\circ$ and $110^\circ$. What is the fourth angle?
A. $65^\circ$
B. $85^\circ$
C. $75^\circ$
D. $95^\circ$
::key C
The angles of a quadrilateral add up to $360^\circ$, and $80+95+110=285$. So the fourth angle is $360^\circ-285^\circ=75^\circ$.

::mc NB
Five children stand in a line. Lan is third from the left, Minh stands just to the right of Lan, and Hoa is at the right-hand end. What is Minh's place, counting from the right?
A. $1$
B. $2$
C. $3$
D. $4$
::key B
Number the places $1$ to $5$ from the left. Lan is in place $3$, so Minh is in place $4$ and Hoa in place $5$. Counting from the right, Minh is $2$nd.

::mc NB
A menu has $3$ starters and $4$ main courses. How many different meals of one starter and one main course can you choose?
A. $7$
B. $24$
C. $64$
D. $12$
::key D
Each of the $3$ starters can go with each of the $4$ main courses: $3\times4=12$ meals. Adding to get $7$ is the usual slip.

::mc TH
What is the lowest common multiple of $12$ and $18$?
A. $6$
B. $72$
C. $36$
D. $216$
::key C
$12=2^2\times3$ and $18=2\times3^2$. Take the highest power of each prime: $2^2\times3^2=36$. ($6$ is the highest common factor, and $216$ is just $12\times18$.)

::mc TH
Three consecutive whole numbers add up to $72$. What is the largest of them?
A. $25$
B. $24$
C. $26$
D. $23$
::key A
The middle number is the mean: $72\div3=24$. So the numbers are $23$, $24$, $25$, and the largest is $25$.

::mc TH
A right-angled triangle has hypotenuse $13$ and one of its shorter sides is $5$. What is its area?
A. $60$
B. $65$
C. $78$
D. $30$
::key D
The other short side is $\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12$. The area is $\dfrac{5\times12}2=30$.

::mc TH
Knights always tell the truth and knaves always lie. A says: \"We are both knights.\" B says: \"A is a knave.\" What are they?
A. Both are knights
B. Both are knaves
C. A is a knight and B is a knave
D. A is a knave and B is a knight
::key D
If A were a knight, B would be a knight too, but then B's words \"A is a knave\" would be true, which is impossible. So A is a knave. Then B's words are true, so B is a knight.

::mc TH
A bag holds $3$ red, $5$ blue and $2$ green balls. One ball is taken at random. What is the probability that it is not blue?
A. $\dfrac12$
B. $\dfrac3{10}$
C. $\dfrac15$
D. $\dfrac25$
::key A
There are $10$ balls, and $3+2=5$ of them are not blue. So the probability is $\dfrac5{10}=\dfrac12$.

::mc TH
The four-digit number $\overline{3a52}$ is divisible by $9$, where $a$ is a digit. What is $a$?
A. $1$
B. $8$
C. $9$
D. $0$
::key B
The digit sum $3+a+5+2=10+a$ must be a multiple of $9$. With $a$ from $0$ to $9$, only $10+8=18$ works, so $a=8$.

::mc TH
What is the sum of the interior angles of an octagon?
A. $720^\circ$
B. $900^\circ$
C. $1080^\circ$
D. $1440^\circ$
::key C
An octagon splits into $8-2=6$ triangles from one vertex, so its angles add up to $6\times180^\circ=1080^\circ$.

::mc TH
If $2^x=32$, what is $2^{x+2}$?
A. $34$
B. $64$
C. $128$
D. $1024$
::key C
$2^{x+2}=2^x\times2^2=32\times4=128$. You do not even need to find $x$.

::mc TH
A snail is at the bottom of a wall $10$ m high. Each day it climbs $3$ m, and each night it slides back $2$ m. On which day does it first reach the top?
A. $7$
B. $8$
C. $10$
D. $5$
::key B
Each full day and night gains $1$ m. After $7$ days and $7$ nights the snail is at $7$ m, and on day $8$ it climbs $3$ m to reach $10$ m. Answering $10$ forgets that it does not slide back once it is at the top.

::mc TH
How many three-digit numbers can be made from the digits $1, 2, 3, 4, 5$ if no digit is used twice?
A. $60$
B. $125$
C. $10$
D. $120$
::key A
There are $5$ choices for the first digit, $4$ for the second and $3$ for the third: $5\times4\times3=60$.

::mc VD
How many zeros are there at the end of $25!=1\times2\times3\times\cdots\times25$?
A. $4$
B. $5$
C. $7$
D. $6$
::key D
Each zero needs a factor $10=2\times5$, and there are plenty of $2$s, so count the $5$s. The numbers $5, 10, 15, 20$ give one each and $25=5^2$ gives two: $4+2=6$ zeros.

::mc VD
A ladder $10$ m long leans against a wall, with its foot $6$ m from the wall. The foot slides $2$ m further from the wall. How far does the top of the ladder slide down?
A. $2$ m
B. $1$ m
C. $3$ m
D. $4$ m
::key A
At first the top is $\sqrt{10^2-6^2}=8$ m high. Afterwards the foot is $8$ m out and the top is $\sqrt{10^2-8^2}=6$ m high. It slides down $8-6=2$ m.

::mc VD
Twenty consecutive odd numbers add up to $2000$. What is the smallest of them?
A. $79$
B. $91$
C. $81$
D. $61$
::key C
Their mean is $2000\div20=100$, so the two middle numbers are $99$ and $101$. The smallest is $9$ steps of $2$ below $99$: $99-18=81$. Check: $81+83+\cdots+119=\dfrac{(81+119)\times20}2=2000$.

::mc VD
Five cups stand upside down on a table. In each move you must turn over exactly $2$ cups. What is the smallest number of moves needed to get all $5$ cups the right way up?
A. $3$
B. $4$
C. $5$
D. It is impossible
::key D
Look at the number of cups that are upside down. Each move changes it by $-2$, $0$ or $+2$, so it stays odd. It starts at $5$, which is odd, so it can never reach $0$. This is an invariant argument.

::mc VD
In how many ways can the letters of the word LEMON be arranged so that the two vowels E and O are next to each other?
A. $24$
B. $48$
C. $120$
D. $12$
::key B
Glue E and O into one block. Then there are $4$ items to arrange: $4!=24$ ways. Inside the block, EO or OE: $2$ ways. In total $24\times2=48$.

::mc VDC
What is the remainder when $2^{100}$ is divided by $7$?
A. $1$
B. $4$
C. $2$
D. $6$
::key C
$2^3=8$ leaves remainder $1$ when divided by $7$. Since $100=3\times33+1$, $2^{100}=(2^3)^{33}\times2$ leaves the same remainder as $1\times2=2$.

::mc VDC
Two circles, each of radius $5$, have their centres $8$ apart. How long is the common chord where they cross?
A. $6$
B. $8$
C. $5$
D. $3$
::key A
The common chord is cut in half by the line joining the centres, at its midpoint, $4$ from each centre. Half the chord is $\sqrt{5^2-4^2}=3$, so the chord is $6$.

::mc VDC
What is $1\times2+2\times3+3\times4+\cdots+9\times10$?
A. $385$
B. $330$
C. $285$
D. $300$
::key B
Use $k(k+1)=\dfrac{k(k+1)(k+2)-(k-1)k(k+1)}3$. The sum telescopes to $\dfrac{9\times10\times11}3=330$. You can also add $1^2+\cdots+9^2=285$ and $1+\cdots+9=45$.

::mc VDC
How many rectangles of any size can be found in a grid of $3$ rows and $4$ columns of squares?
A. $12$
B. $20$
C. $72$
D. $60$
::key D
A rectangle is fixed by choosing $2$ of the $5$ vertical lines and $2$ of the $4$ horizontal lines: $\dbinom52\times\dbinom42=10\times6=60$.

::mc VDC
What is the smallest number of different whole numbers you must choose from $1$ to $20$ to be sure that two of them add up to $21$?
A. $11$
B. $10$
C. $12$
D. $20$
::key A
Split the numbers into the $10$ pairs $(1, 20)$, $(2, 19)$, $\ldots$, $(10, 11)$, each adding to $21$. You can choose $10$ numbers, one from each pair, without success. With $11$ numbers, two come from the same pair (pigeonhole principle).
:::

## After the test

Use this table to see which lesson to review for each question you missed.

| Question | Review |
|---|---|
| 1 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 2 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 3 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 4 | [Logic and reasoning](lesson:oly-logic) |
| 5 | [Counting and probability](lesson:oly-counting) |
| 6 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 7 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 8 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 9 | [Logic and reasoning](lesson:oly-logic) |
| 10 | [Counting and probability](lesson:oly-counting) |
| 11 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 12 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 13 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 14 | [Logic and reasoning](lesson:oly-logic) |
| 15 | [Counting and probability](lesson:oly-counting) |
| 16 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 17 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 18 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 19 | [Logic and reasoning](lesson:oly-logic) |
| 20 | [Counting and probability](lesson:oly-counting) |
| 21 | [Number theory: divisibility, remainders and last digits](lesson:oly-number-theory) |
| 22 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 23 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 24 | [Counting and probability](lesson:oly-counting) |
| 25 | [Logic and reasoning](lesson:oly-logic) |

Write your score next to your scores on the earlier papers. A steady rise matters more than any single result. If one area still costs you marks, go back to its lesson before you try paper 5.
