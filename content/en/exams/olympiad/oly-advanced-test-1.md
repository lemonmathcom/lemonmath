---
title: "Advanced olympiad practice test 1"
description: "A harder 25-question paper in the style of the UKMT Senior Challenge and the AMC 12: 75 minutes, no calculator, full solutions."
minutes: 75
type: test
---

This is the first advanced Lemonmath olympiad paper. It is a step up from [papers 1 to 5](lesson:oly-practice-test-5) and follows the style of the UKMT Senior Mathematical Challenge and the AMC 12, with **25 questions in 75 minutes and no calculator**. All questions are new and written by Lemonmath; they are not real UKMT or AMC questions. Each question has **4 options** (the real papers have 5), and every correct answer earns one mark. Five questions come from each of the two advanced lessons, [inequalities](lesson:oly-inequalities) and [congruences](lesson:oly-congruences), and five from each of algebra, geometry and counting. Do not worry if this paper feels hard at first: it is meant to stretch you.

## How to take this test

1. Set a timer for **75 minutes**. Use only a pen and rough paper: no calculator, no ruler for measuring.
2. Questions 1 to 15 each need one clear idea. Aim to finish them in about 35 minutes.
3. Questions 16 to 25 need two or three steps. Guess the equality case, try a small modulus, or test the options.
4. Submit to see your score, then read the solution of every question you missed, and of every question you guessed.

## The test

:::quiz test
::mc NB
What is the remainder when $2026^2$ is divided by $7$?
A. $2$
B. $4$
C. $3$
D. $1$
::key A
$2026=7\times289+3$, so $2026\equiv3\pmod7$ and $2026^2\equiv9\equiv2\pmod7$.

::mc NB
What is the least value of $x+\dfrac4x$ for $x>0$?
A. $2$
B. $4$
C. $5$
D. $8$
::key B
By AM-GM, $x+\dfrac4x\ge2\sqrt4=4$, with equality at $x=2$.

::mc NB
If $x+\dfrac1x=3$, what is $x^2+\dfrac1{x^2}$?
A. $9$
B. $11$
C. $7$
D. $6$
::key C
Square both sides: $x^2+2+\dfrac1{x^2}=9$, so $x^2+\dfrac1{x^2}=7$.

::mc NB
A right triangle has legs $5$ and $12$. What is the radius of the circle through its three vertices?
A. $13$
B. $6$
C. $7$
D. $6.5$
::key D
The hypotenuse is $\sqrt{25+144}=13$. In a right triangle the hypotenuse is a diameter of this circle, so the radius is $13\div2=6.5$.

::mc NB
In how many different orders can the five letters of the word LEMON be written?
A. $120$
B. $60$
C. $25$
D. $24$
::key A
The five letters are all different, so there are $5!=5\times4\times3\times2\times1=120$ orders.

::mc TH
What is the last digit of $2026^{2026}$?
A. $2$
B. $6$
C. $4$
D. $8$
::key B
$2026$ ends in $6$, and $6\times6=36$ ends in $6$ again. So every power of $2026$ ends in $6$.

::mc TH
Positive numbers $a$ and $b$ satisfy $ab=16$. What is the least value of $a+b$?
A. $4$
B. $16$
C. $8$
D. $10$
::key C
By AM-GM, $a+b\ge2\sqrt{ab}=2\sqrt{16}=8$, with equality at $a=b=4$.

::mc TH
The roots of $x^2-7x+5=0$ are $r$ and $s$. What is $r^2+s^2$?
A. $49$
B. $44$
C. $59$
D. $39$
::key D
By Vieta, $r+s=7$ and $rs=5$. So $r^2+s^2=(r+s)^2-2rs=49-10=39$.

::mc TH
What is the area of a triangle with sides $13$, $14$ and $15$?
A. $84$
B. $91$
C. $105$
D. $78$
::key A
Drop the height onto the side $14$; it splits that side into $5$ and $9$, because $13^2-5^2=15^2-9^2=144$. So the height is $12$ and the area is $\dfrac12\times14\times12=84$.

::mc TH
How many diagonals does a polygon with $12$ sides have?
A. $66$
B. $54$
C. $60$
D. $48$
::key B
From each vertex there are $12-3=9$ diagonals, and each diagonal is counted from both ends: $\dfrac{12\times9}{2}=54$.

::mc TH
What is the remainder when $2^{2026}+3^{2026}$ is divided by $5$?
A. $0$
B. $1$
C. $3$
D. $4$
::key C
By Fermat, $2^4\equiv3^4\equiv1\pmod5$, and $2026=4\times506+2$. So the sum is $\equiv2^2+3^2=13\equiv3\pmod5$.

::mc TH
Real numbers $x$ and $y$ satisfy $x+2y=5$. What is the least value of $x^2+y^2$?
A. $\dfrac{25}{3}$
B. $1$
C. $25$
D. $5$
::key D
By Cauchy-Schwarz, $25=(x+2y)^2\le(1^2+2^2)(x^2+y^2)=5(x^2+y^2)$, so $x^2+y^2\ge5$, with equality at $x=1$, $y=2$.

::mc TH
What is $1+3+5+\cdots+99$, the sum of the first $50$ odd numbers?
A. $2500$
B. $2450$
C. $5000$
D. $2550$
::key A
The sum of the first $n$ odd numbers is $n^2$, so the sum is $50^2=2500$. Or pair them: $25$ pairs, each adding up to $100$.

::mc TH
A circle is drawn inside a square of side $10$, touching all four sides. A smaller square is drawn inside the circle with its four corners on the circle. What is the area of the smaller square?
A. $25$
B. $50$
C. $75$
D. $40$
::key B
The circle has diameter $10$, which is the diagonal of the small square. A square with diagonal $d$ has area $\dfrac{d^2}{2}=\dfrac{100}{2}=50$.

::mc TH
A two-digit number is chosen at random. What is the probability that it is divisible by $3$ or by $5$?
A. $\dfrac12$
B. $\dfrac8{15}$
C. $\dfrac7{15}$
D. $\dfrac25$
::key C
There are $90$ two-digit numbers: $30$ multiples of $3$, $18$ multiples of $5$ and $6$ multiples of $15$. So $30+18-6=42$ numbers work, and $\dfrac{42}{90}=\dfrac7{15}$.

::mc VD
How many pairs of positive integers $(x, y)$ satisfy $4x+7y=100$?
A. $2$
B. $4$
C. $3$
D. $5$
::key C
Modulo $4$: $7y\equiv0$, so $4$ divides $y$. Then $y=4, 8, 12$ give $x=18, 11, 4$, and $y=16$ is too big.

::mc VD
Positive numbers $x$ and $y$ satisfy $2x+3y=12$. What is the greatest value of $xy$?
A. $6$
B. $12$
C. $9$
D. $4$
::key A
By AM-GM, $2x\times3y\le\left(\dfrac{2x+3y}{2}\right)^2=36$, so $6xy\le36$ and $xy\le6$. Equality holds when $2x=3y=6$, that is $x=3$, $y=2$.

::mc VD
Numbers $x$ and $y$ satisfy $x+y=5$ and $xy=3$. What is $x^3+y^3$?
A. $125$
B. $98$
C. $70$
D. $80$
::key D
$x^3+y^3=(x+y)^3-3xy(x+y)=125-3\times3\times5=125-45=80$.

::mc VD
Two circles have radii $3$ and $5$, and their centres are $10$ apart. A line touches both circles, and both circles lie on the same side of it. What is the distance between the two points of contact?
A. $6$
B. $4\sqrt6$
C. $8$
D. $2\sqrt{21}$
::key B
Draw the radii to the points of contact; both are perpendicular to the line. Through the smaller centre, draw a line parallel to the tangent. It makes a right triangle with hypotenuse $10$ and one leg $5-3=2$. The other leg is $\sqrt{100-4}=\sqrt{96}=4\sqrt6$. ($6$ would be the answer for a tangent passing between the circles.)

::mc VD
How many solutions in positive integers does $a+b+c=10$ have?
A. $45$
B. $66$
C. $28$
D. $36$
::key D
Write $10$ as ten ones in a row. There are $9$ gaps between them; choosing $2$ gaps for the dividers splits the ones into three positive parts. So there are $\dbinom92=36$ solutions.

::mc VDC
Which of these numbers can **not** be written as a sum of three perfect squares?
A. $2026$
B. $2027$
C. $2028$
D. $2031$
::key D
Squares are $\equiv0$, $1$ or $4\pmod8$, and a sum of three of them is never $\equiv7\pmod8$. Since $2031=8\times253+7$, it cannot be written this way. The others can, for example $2026=45^2+1^2+0^2$.

::mc VDC
Positive numbers $x$ and $y$ satisfy $x+y=1$. What is the least value of $\left(x+\dfrac1x\right)^2+\left(y+\dfrac1y\right)^2$?
A. $8$
B. $\dfrac{25}{2}$
C. $9$
D. $\dfrac{25}{4}$
::key B
By Cauchy-Schwarz, $A^2+B^2\ge\dfrac{(A+B)^2}{2}$. Here $A+B=1+\dfrac1x+\dfrac1y\ge1+\dfrac{(1+1)^2}{x+y}=5$. So the expression is at least $\dfrac{25}{2}$, with equality at $x=y=\dfrac12$.

::mc VDC
What is $\dfrac1{1\times3}+\dfrac1{3\times5}+\dfrac1{5\times7}+\cdots+\dfrac1{99\times101}$?
A. $\dfrac{50}{101}$
B. $\dfrac{49}{99}$
C. $\dfrac{100}{101}$
D. $\dfrac12$
::key A
Each term splits: $\dfrac1{k(k+2)}=\dfrac12\left(\dfrac1k-\dfrac1{k+2}\right)$. The sum telescopes to $\dfrac12\left(1-\dfrac1{101}\right)=\dfrac12\times\dfrac{100}{101}=\dfrac{50}{101}$.

::mc VDC
A triangle has sides $7$, $8$ and $9$. What is the radius of its inscribed circle?
A. $2$
B. $2\sqrt5$
C. $\sqrt5$
D. $3$
::key C
The half-perimeter is $s=12$. By Heron's formula the area is $\sqrt{12\times5\times4\times3}=\sqrt{720}=12\sqrt5$. Since area $=rs$, the radius is $r=\dfrac{12\sqrt5}{12}=\sqrt5$.

::mc VDC
Three fair dice are rolled one after another. What is the probability that the three numbers are in strictly increasing order?
A. $\dfrac5{18}$
B. $\dfrac16$
C. $\dfrac{10}{27}$
D. $\dfrac5{54}$
::key D
There are $6^3=216$ outcomes. Each choice of $3$ different numbers gives exactly one increasing order, so there are $\dbinom63=20$ good outcomes, and $\dfrac{20}{216}=\dfrac5{54}$.
:::

## After the test

Use this table to see which lesson to review for each question you missed.

| Question | Review |
|---|---|
| 1 | [Congruences and integer equations](lesson:oly-congruences) |
| 2 | [Inequalities: squares, AM-GM and Cauchy-Schwarz](lesson:oly-inequalities) |
| 3 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 4 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 5 | [Counting and probability](lesson:oly-counting) |
| 6 | [Congruences and integer equations](lesson:oly-congruences) |
| 7 | [Inequalities: squares, AM-GM and Cauchy-Schwarz](lesson:oly-inequalities) |
| 8 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 9 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 10 | [Counting and probability](lesson:oly-counting) |
| 11 | [Congruences and integer equations](lesson:oly-congruences) |
| 12 | [Inequalities: squares, AM-GM and Cauchy-Schwarz](lesson:oly-inequalities) |
| 13 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 14 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 15 | [Counting and probability](lesson:oly-counting) |
| 16 | [Congruences and integer equations](lesson:oly-congruences) |
| 17 | [Inequalities: squares, AM-GM and Cauchy-Schwarz](lesson:oly-inequalities) |
| 18 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 19 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 20 | [Counting and probability](lesson:oly-counting) |
| 21 | [Congruences and integer equations](lesson:oly-congruences) |
| 22 | [Inequalities: squares, AM-GM and Cauchy-Schwarz](lesson:oly-inequalities) |
| 23 | [Algebra: identities, equations and sequences](lesson:oly-algebra) |
| 24 | [Geometry: angles, areas and right triangles](lesson:oly-geometry) |
| 25 | [Counting and probability](lesson:oly-counting) |

A score of $15$ or more on this paper is a strong result. Questions 21 to 25 are close to the hardest questions on the real papers, so getting even two of them right means you are well on your way. Write down every trick you learned today in your notebook, and come back to this paper in a few weeks.
