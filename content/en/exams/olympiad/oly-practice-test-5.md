---
title: "Olympiad practice test 5"
description: "A fifth 25-question paper in the style of the UKMT Intermediate Challenge and the AMC 10, a little harder: 60 minutes, no calculator, full solutions."
minutes: 60
type: test
---

This is the fifth Lemonmath olympiad paper, and the last of this set. Like [paper 4](lesson:oly-practice-test-4), it follows the style of the UKMT Intermediate Mathematical Challenge and the AMC 10, with **25 questions in 60 minutes and no calculator**, but its later questions are a little harder. All questions are new and written by Lemonmath; they are not real UKMT or AMC questions. Each question has **4 options** (the real papers have 5), and every correct answer earns one mark. There are five questions from each area of [the self-study guide](lesson:olympiad-overview).

## How to take this test

1. Set a timer for **60 minutes**. Use only a pen and rough paper: no calculator, no ruler for measuring.
2. Go through the first fifteen questions steadily. Most need one idea and a little care.
3. Spend the rest of your time on questions 16 to 25. Try small cases, draw a picture, or test the options.
4. Submit to see your score, then read the solution of every question you missed, and of every question you guessed.

## The test

:::quiz test
::mc NB
Which of these numbers is a multiple of $11$?
A. $2025$
B. $2024$
C. $2026$
D. $2027$
::key B
Use the alternating digit sum: for $2024$ it is $2-0+2-4=0$, which is a multiple of $11$. Indeed $2024=11\times184$.

::mc NB
What is $\dfrac{2^{10}}{2^7}$?
A. $8$
B. $3$
C. $16$
D. $2$
::key A
Subtract the powers: $2^{10-7}=2^3=8$.

::mc NB
A circle has radius $3$. What is its area?
A. $6\pi$
B. $9\pi$
C. $3\pi$
D. $18\pi$
::key B
Area $=\pi r^2=\pi\times3^2=9\pi$. ($6\pi$ is the circumference.)

::mc NB
What is the next number in the list $2, 6, 12, 20, 30, \ldots$?
A. $40$
B. $44$
C. $42$
D. $36$
::key C
The gaps are $4, 6, 8, 10$, so the next gap is $12$ and the next number is $30+12=42$. Each term is $n(n+1)$: $1\times2, 2\times3, \ldots, 6\times7=42$.

::mc NB
A coin is tossed and a die is rolled. How many different outcomes are there?
A. $8$
B. $6$
C. $36$
D. $12$
::key D
The coin has $2$ outcomes and the die has $6$, so together there are $2\times6=12$.

::mc TH
What is the sum of all the positive divisors of $28$?
A. $56$
B. $28$
C. $42$
D. $64$
::key A
The divisors are $1, 2, 4, 7, 14, 28$, and $1+2+4+7+14+28=56$. Without $28$ itself they add up to $28$, so $28$ is a perfect number.

::mc TH
A shop raises a price by $20\%$, then lowers the new price by $20\%$. What happens to the price overall?
A. It is unchanged
B. It falls by $4\%$
C. It rises by $4\%$
D. It falls by $2\%$
::key B
Multiply by $1.2$ and then by $0.8$: $1.2\times0.8=0.96$. The final price is $96\%$ of the first one, a fall of $4\%$. The second $20\%$ is taken from a bigger price.

::mc TH
What is each interior angle of a regular decagon (a polygon with $10$ sides)?
A. $150^\circ$
B. $135^\circ$
C. $144^\circ$
D. $160^\circ$
::key C
Each exterior angle is $360^\circ\div10=36^\circ$, so each interior angle is $180^\circ-36^\circ=144^\circ$.

::mc TH
One of four friends broke a window. An says: \"Binh did it.\" Binh says: \"Dung did it.\" Chi says: \"I didn't do it.\" Dung says: \"Binh is lying.\" Exactly one of them is lying. Who broke the window?
A. An
B. Binh
C. Chi
D. Dung
::key B
Binh and Dung contradict each other, so exactly one of them lies, and An and Chi both tell the truth. An's true statement says Binh did it. Check: then Binh lies and Dung, An and Chi tell the truth.

::mc TH
Two fair dice are rolled. What is the probability that at least one of them shows a six?
A. $\dfrac13$
B. $\dfrac1{36}$
C. $\dfrac5{18}$
D. $\dfrac{11}{36}$
::key D
Count the opposite: neither die shows a six in $5\times5=25$ of the $36$ outcomes. So the probability is $1-\dfrac{25}{36}=\dfrac{11}{36}$. Adding $\dfrac16+\dfrac16$ counts the double six twice.

::mc TH
What is the largest three-digit multiple of $13$?
A. $988$
B. $999$
C. $975$
D. $991$
::key A
$999=13\times76+11$, so the largest multiple below $1000$ is $999-11=988=13\times76$.

::mc TH
A cuboid measures $3$ by $4$ by $12$. How long is the diagonal from one corner to the opposite corner?
A. $12$
B. $19$
C. $13$
D. $15$
::key C
The diagonal of the $3$ by $4$ base is $5$. The diagonal of the cuboid is then $\sqrt{5^2+12^2}=\sqrt{169}=13$.

::mc TH
If $\sqrt{x+5}=4$, what is $x$?
A. $21$
B. $-1$
C. $3$
D. $11$
::key D
Square both sides: $x+5=16$, so $x=11$. Check: $\sqrt{16}=4$.

::mc TH
I think of a number. I double it, add $6$, divide by $4$ and get $5$. What was my number?
A. $7$
B. $8$
C. $14$
D. $4$
::key A
Work backwards and undo each step: $5\times4=20$, $20-6=14$, $14\div2=7$.

::mc TH
Three different prizes are given to $5$ students, and no student gets more than one prize. In how many ways can this be done?
A. $10$
B. $125$
C. $60$
D. $15$
::key C
The first prize can go to $5$ students, the second to $4$ and the third to $3$: $5\times4\times3=60$. The answer $10$ would be right only if the prizes were the same.

::mc VD
How many whole numbers from $1$ to $100$ are divisible by neither $2$ nor $3$?
A. $34$
B. $33$
C. $17$
D. $50$
::key B
There are $50$ multiples of $2$, $33$ of $3$ and $16$ of $6$, so $50+33-16=67$ numbers are divisible by $2$ or $3$. That leaves $100-67=33$.

::mc VD
The diagonals of a rhombus are $10$ and $24$. What is its perimeter?
A. $68$
B. $48$
C. $60$
D. $52$
::key D
The diagonals of a rhombus cut each other in half at right angles, so each side is the hypotenuse of a right triangle with legs $5$ and $12$: $13$. The perimeter is $4\times13=52$.

::mc VD
What is $\dfrac{2026^2-2025^2}{4051}$?
A. $1$
B. $2026$
C. $4051$
D. $2$
::key A
$2026^2-2025^2=(2026-2025)(2026+2025)=1\times4051$. Dividing by $4051$ gives $1$.

::mc VD
Ten people from an island of knights (who always tell the truth) and knaves (who always lie) sit around a round table. Each says: \"The person on my right is a knave.\" How many knights are there?
A. $0$
B. $10$
C. $5$
D. $4$
::key C
A knight's right-hand neighbour is a knave, and a knave's right-hand neighbour is a knight. So knights and knaves alternate around the table, and with $10$ seats there are $5$ of each.

::mc VD
How many four-digit numbers have digits that add up to $3$?
A. $15$
B. $10$
C. $20$
D. $6$
::key B
The first digit is $1$, $2$ or $3$. If it is $3$, the rest is $000$: $1$ number. If it is $2$, one other digit is $1$: $3$ numbers. If it is $1$, the other three digits add up to $2$: either one $2$ ($3$ ways) or two $1$s ($3$ ways). In total $1+3+6=10$.

::mc VDC
What is the smallest positive whole number $n$ for which $n!=1\times2\times\cdots\times n$ is divisible by $1000$?
A. $10$
B. $15$
C. $20$
D. $25$
::key B
$1000=2^3\times5^3$, and factors of $2$ are plentiful, so $n!$ needs three factors of $5$. They come from $5$, $10$ and $15$, so $n=15$. ($10!$ has only two.)

::mc VDC
A square is drawn inside a circle with its four corners on the circle. A smaller circle is drawn inside the square, touching all four sides. What is the area of the big circle divided by the area of the small circle?
A. $2$
B. $\sqrt2$
C. $4$
D. $\pi$
::key A
Let the square have side $2$. The small circle has radius $1$. The big circle's diameter is the square's diagonal, $2\sqrt2$, so its radius is $\sqrt2$. The ratio of areas is $\dfrac{(\sqrt2)^2}{1^2}=2$.

::mc VDC
A sequence starts $a_1=1$, and each term is found from the one before by $a_{n+1}=a_n+2n$. What is $a_{20}$?
A. $400$
B. $421$
C. $361$
D. $381$
::key D
$a_{20}=1+2(1+2+\cdots+19)=1+2\times190=381$. In general $a_n=n^2-n+1$, and $20^2-20+1=381$.

::mc VDC
In how many ways can $6$ people sit around a round table, if two seatings count as the same when everyone has the same neighbours on the left and on the right?
A. $720$
B. $60$
C. $120$
D. $36$
::key C
Seat one person anywhere: only the order of the others around them matters. The other $5$ can be arranged in $5!=120$ ways. ($720=6!$ counts each seating $6$ times, once for each turn of the table.)

::mc VDC
A frog starts at $0$ on a number line. Each jump takes it $1$ step left or $1$ step right. Where could it be after exactly $2025$ jumps?
A. $0$
B. $2024$
C. $-2026$
D. $1$
::key D
Each jump changes the position by $1$, so its parity flips every time. After an odd number of jumps the position is odd, which rules out $0$ and $2024$. It cannot be further than $2025$ from $0$, which rules out $-2026$. The frog can reach $1$, for example by $1013$ jumps right and $1012$ left.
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

You have now worked through five papers. Look back over your notebook and the questions you missed: those are the tricks to practise before the real competition. You can also take [paper 1](lesson:oly-practice-test-1) again a few weeks later and see how much faster you are.
