---
title: "Olympiad practice test 3"
description: "A third 25-question paper in the style of the UKMT Intermediate Challenge and the AMC 10: 60 minutes, no calculator, a solution to every question."
minutes: 60
type: test
---

This is the third Lemonmath olympiad paper. Like [the first](lesson:oly-practice-test-1) and [the second](lesson:oly-practice-test-2), it follows the style of the UKMT Intermediate Mathematical Challenge and the AMC 10, with **25 questions in 60 minutes and no calculator**. All questions are new and written by Lemonmath; they are not real UKMT or AMC questions. Each question has **4 options** (the real papers have 5), and every correct answer earns one mark. This paper covers all five areas from [the self-study guide](lesson:olympiad-overview), including logic and reasoning, and the questions get harder as you go.

## How to take this test

1. Set a timer for **60 minutes**. Use only a pen and rough paper: no calculator, no ruler for measuring.
2. Go through the first fifteen questions steadily. Most need one idea and a little care.
3. Spend the rest of your time on questions 16 to 25. Try small cases, draw a picture, or test the options.
4. Submit to see your score, then read the solution of every question you missed, and of every question you guessed.

## The test

:::quiz test
::mc NB
What is the remainder when $2026$ is divided by $9$?
A. $0$
B. $1$
C. $2$
D. $8$
::key B
A number leaves the same remainder as its digit sum when divided by $9$. The digit sum is $2+0+2+6=10$, and $10$ leaves remainder $1$.

::mc NB
What is $2026-2025+2024-2023+\cdots+2-1$?
A. $2026$
B. $1012$
C. $1013$
D. $0$
::key C
Pair the terms: $(2026-2025)+(2024-2023)+\cdots+(2-1)$. Each pair is $1$, and there are $2026\div2=1013$ pairs.

::mc NB
A rectangle measures $12$ cm by $5$ cm. How long is its diagonal?
A. $17$ cm
B. $15$ cm
C. $12$ cm
D. $13$ cm
::key D
The diagonal is the hypotenuse of a right triangle with legs $5$ and $12$: $\sqrt{25+144}=\sqrt{169}=13$ cm.

::mc NB
An is older than Binh, Chi is younger than Binh, and Dung is older than An. Who is the youngest?
A. Chi
B. Binh
C. An
D. Dung
::key A
From oldest to youngest: Dung, An, Binh, Chi. So Chi is the youngest.

::mc NB
In how many ways can $4$ friends stand in a line?
A. $16$
B. $24$
C. $12$
D. $4$
::key B
There are $4$ choices for the first place, $3$ for the second, $2$ for the third and $1$ for the last: $4\times3\times2\times1=24$.

::mc TH
How many multiples of $7$ are there from $1$ to $100$?
A. $14$
B. $15$
C. $13$
D. $7$
::key A
The multiples are $7, 14, \ldots, 98$, and $98=7\times14$. So there are $14$ of them.

::mc TH
If $\dfrac x3+\dfrac x4=14$, what is $x$?
A. $12$
B. $42$
C. $24$
D. $28$
::key C
$\dfrac x3+\dfrac x4=\dfrac{7x}{12}$, so $\dfrac{7x}{12}=14$ and $x=24$. Check: $8+6=14$.

::mc TH
Each exterior angle of a regular polygon is $24^\circ$. How many sides does it have?
A. $15$
B. $12$
C. $18$
D. $24$
::key A
The exterior angles add up to $360^\circ$, so there are $360\div24=15$ sides.

::mc TH
Hung gives half of his marbles to Nam, then gives $3$ marbles to Lan, and has $7$ left. How many marbles did Hung have at first?
A. $10$
B. $17$
C. $20$
D. $26$
::key C
Work backwards: before giving $3$ to Lan he had $7+3=10$, which was half of what he started with. So he had $20$.

::mc TH
Two fair dice are rolled. What is the probability that the total is $7$?
A. $\dfrac1{12}$
B. $\dfrac16$
C. $\dfrac7{36}$
D. $\dfrac17$
::key B
There are $36$ equally likely outcomes. A total of $7$ comes from $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$, $(6, 1)$: $6$ outcomes, so the probability is $\dfrac6{36}=\dfrac16$.

::mc TH
What is the highest common factor of $84$ and $120$?
A. $6$
B. $24$
C. $12$
D. $4$
::key C
$84=2^2\times3\times7$ and $120=2^3\times3\times5$. The common part is $2^2\times3=12$.

::mc TH
A triangle has sides $7$, $24$ and $25$. What is its area?
A. $84$
B. $168$
C. $87$
D. $100$
::key A
$7^2+24^2=49+576=625=25^2$, so the triangle is right-angled with legs $7$ and $24$. Its area is $\dfrac{7\times24}2=84$.

::mc TH
A car drives at $60$ km/h for $3$ hours, then at $40$ km/h for $2$ hours. What is its average speed for the whole journey?
A. $50$ km/h
B. $52$ km/h
C. $54$ km/h
D. $48$ km/h
::key B
The distance is $60\times3+40\times2=180+80=260$ km in $5$ hours, so the average speed is $260\div5=52$ km/h. It is not $50$, the mean of the two speeds, because the car spends longer at $60$ km/h.

::mc TH
A drawer holds socks in $4$ colours, many of each. What is the smallest number you must take out, without looking, to be sure of $2$ socks of the same colour?
A. $4$
B. $5$
C. $8$
D. $9$
::key B
With $4$ socks you might have one of each colour. With $5$ socks, two must share a colour (pigeonhole principle).

::mc TH
Eight people each shake hands once with every other person. How many handshakes are there?
A. $64$
B. $56$
C. $28$
D. $16$
::key C
Each handshake is a choice of $2$ people from $8$: $\dbinom82=\dfrac{8\times7}2=28$. (Counting $8\times7=56$ counts each handshake twice.)

::mc VD
What is the smallest number greater than $1$ that leaves remainder $1$ when divided by each of $2, 3, 4, 5$ and $6$?
A. $31$
B. $121$
C. $59$
D. $61$
::key D
The number minus $1$ is divisible by each of $2, 3, 4, 5, 6$, so it is a multiple of their LCM, $60$. The smallest such number greater than $1$ is $60+1=61$.

::mc VD
A circle fits exactly inside a right-angled triangle with legs $6$ and $8$, touching all three sides. What is its radius?
A. $2$
B. $3$
C. $4$
D. $5$
::key A
The hypotenuse is $10$. Joining the centre to the three vertices splits the triangle into three triangles of height $r$, so the area $24$ equals $\dfrac r2(6+8+10)=12r$. So $r=2$.

::mc VD
If $a+b=5$ and $ab=3$, what is $a^3+b^3$?
A. $98$
B. $125$
C. $110$
D. $80$
::key D
$(a+b)^3=a^3+b^3+3ab(a+b)$, so $a^3+b^3=125-3\times3\times5=125-45=80$.

::mc VD
On an island, knights always tell the truth and knaves always lie. A says: \"B is a knave.\" B says: \"C is a knave.\" C says: \"A and B are both knaves.\" How many of them are knights?
A. $0$
B. $1$
C. $2$
D. $3$
::key B
If C were a knight, A and B would both be knaves; but then A's statement \"B is a knave\" would be true, which is impossible. So C is a knave, B's statement is true, B is a knight, and A's statement is false, so A is a knave. Exactly $1$ knight.

::mc VD
How many three-digit numbers have three different digits?
A. $720$
B. $648$
C. $900$
D. $504$
::key B
The first digit can be $1$ to $9$ ($9$ choices). The second can be any digit except the first ($9$ choices), and the third any digit except those two ($8$ choices): $9\times9\times8=648$.

::mc VDC
What are the last two digits of $7^{2026}$?
A. $49$
B. $43$
C. $07$
D. $01$
::key A
$7^2=49$, $7^3=343$, $7^4=2401$, which ends in $01$. So the last two digits repeat every $4$ powers. Since $2026=4\times506+2$, $7^{2026}$ ends like $7^2$: $49$.

::mc VDC
A regular hexagon has side $2$. What is its area?
A. $12$
B. $4\sqrt3$
C. $3\sqrt3$
D. $6\sqrt3$
::key D
The hexagon splits into $6$ equilateral triangles of side $2$. Each has height $\sqrt{2^2-1^2}=\sqrt3$ and area $\dfrac{2\sqrt3}2=\sqrt3$. The total is $6\sqrt3$.

::mc VDC
What is $\dfrac1{\sqrt1+\sqrt2}+\dfrac1{\sqrt2+\sqrt3}+\cdots+\dfrac1{\sqrt{99}+\sqrt{100}}$?
A. $10$
B. $99$
C. $1$
D. $9$
::key D
Multiply top and bottom by $\sqrt{k+1}-\sqrt k$: $\dfrac1{\sqrt k+\sqrt{k+1}}=\sqrt{k+1}-\sqrt k$. The sum telescopes to $\sqrt{100}-\sqrt1=10-1=9$.

::mc VDC
An ant walks along the lines of a grid of $4$ by $3$ squares, from the bottom-left corner to the top-right corner, moving only right or up. How many different routes are there?
A. $12$
B. $21$
C. $70$
D. $35$
::key D
Every route has $4$ steps right and $3$ steps up, $7$ steps in all. A route is fixed by choosing which $3$ of the $7$ steps go up: $\dbinom73=35$.

::mc VDC
The numbers $1, 2, \ldots, 20$ are written on a board. At each step you rub out two numbers $a$ and $b$ and write $a+b-1$. After $19$ steps one number is left. What is it?
A. $210$
B. $209$
C. $191$
D. $190$
::key C
Each step lowers the total by exactly $1$, whatever you choose. The total starts at $1+2+\cdots+20=210$ and $19$ steps take away $19$, leaving $210-19=191$.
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

Compare your score with your scores on the first two papers. If one area keeps costing you marks, spend a week on its lesson before trying another paper. Keep adding every new trick to your notebook.
