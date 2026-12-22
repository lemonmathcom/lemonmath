---
title: "Counting and probability"
description: "Competition counting: the multiplication principle, arrangements, choosing groups, Pascal's triangle, counting the complement and probability by counting."
minutes: 45
---

:::goals
- Use the multiplication principle to count arrangements, with and without repetition.
- Tell when order matters and use $n!$ and $\dbinom{n}{r}$ correctly.
- Count the complement and avoid counting things twice.
- Find a probability by counting equally likely outcomes.
:::

How many different four-digit PIN codes can you make if no digit is used twice? You could start writing them down, but you would be busy for a very long time. Counting problems ask "how many?" about things that are far too many to list, and they reward a clever way of organising the count. Competition papers love them, and probability questions are usually counting questions in disguise: once you can count the outcomes, the probability is a fraction. In this lesson you will build a small toolkit that handles most of them.

## The multiplication principle

:::theorem Multiplication principle
If a task is done in stages, with $m$ ways for the first stage and, for each of these, $n$ ways for the second stage, then the whole task can be done in $m\times n$ ways. The same holds for three or more stages.
:::

Arranging $n$ different objects in a row: $n$ choices for the first place, $n-1$ for the second, and so on, giving $n!=n\times(n-1)\times\cdots\times2\times1$ arrangements.

:::example PIN codes with different digits
How many four-digit PIN codes (digits $0$ to $9$, a first digit of $0$ allowed) have four different digits?

**Solution.** There are $10$ choices for the first digit, $9$ for the second (any digit except the first), $8$ for the third and $7$ for the fourth.

So there are $10\times9\times8\times7=5040$ such codes.
:::

A useful trick when some objects must stay together: **glue them into one block**, arrange the blocks, then arrange the objects inside the block.

:::example Two letters side by side
In how many ways can the letters of the word LEMON be arranged? In how many of these are the two vowels E and O next to each other?

**Solution.** The five letters are all different, so there are $5!=120$ arrangements.

Now glue E and O into one block. We arrange $4$ objects (the block, L, M, N) in $4!=24$ ways, and inside the block the order can be EO or OE: $2$ ways.

So $120$ arrangements in all, and $24\times2=48$ with the vowels together.
:::

## Choosing groups: when order does not matter

Choosing a captain and then a vice-captain is different from choosing a pair of players: in the second case, the pair {Anh, Bình} is the same as {Bình, Anh}. When order does not matter, each group was counted $r!$ times among the ordered choices, so we divide.

:::theorem Choosing r from n
The number of ways to choose $r$ objects from $n$ different objects, when order does not matter, is
$$\binom{n}{r}=\frac{n!}{r!\,(n-r)!}=\frac{n(n-1)\cdots(n-r+1)}{r!}.$$
Also $\dbinom{n}{r}=\dbinom{n}{n-r}$: choosing who is in is the same as choosing who is out.
:::

:::example Handshakes and diagonals
a) At a meeting, each of $10$ people shakes hands once with every other person. How many handshakes are there?
b) How many diagonals does an octagon have?

**Solution.** a) Each handshake is a choice of $2$ people from $10$, and order does not matter: $\dbinom{10}{2}=\dfrac{10\times9}{2}=45$.

b) Any $2$ of the $8$ vertices give a segment: $\dbinom82=28$ segments. Of these, $8$ are sides.

So there are $45$ handshakes, and the octagon has $28-8=20$ diagonals.
:::

The numbers $\dbinom{n}{r}$ form **Pascal's triangle**: each number is the sum of the two above it. Row $n$ lists $\dbinom{n}{0}, \dbinom{n}{1}, \ldots, \dbinom{n}{n}$.

:::diagram Pascal's triangle, rows 0 to 5: each number is the sum of the two just above it
alt: A triangle of numbers with rows 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1
point R00 0.0,5 "1"
point R10 -0.6,4 "1"
point R11 0.6,4 "1"
point R20 -1.2,3 "1"
point R21 0.0,3 "2"
point R22 1.2,3 "1"
point R30 -1.8,2 "1"
point R31 -0.6,2 "3"
point R32 0.6,2 "3"
point R33 1.8,2 "1"
point R40 -2.4,1 "1"
point R41 -1.2,1 "4"
point R42 0.0,1 "6"
point R43 1.2,1 "4"
point R44 2.4,1 "1"
point R50 -3.0,0 "1"
point R51 -1.8,0 "5"
point R52 -0.6,0 "10"
point R53 0.6,0 "10"
point R54 1.8,0 "5"
point R55 3.0,0 "1"
:::

## Counting the complement and avoiding double counting

"At least one" is often hard to count directly but easy to count backwards: count **everything**, then subtract the cases with **none**.

:::example At least one 7
How many three-digit numbers contain at least one digit $7$?

**Solution.** There are $900$ three-digit numbers (from $100$ to $999$).

Those with no $7$: the first digit is one of $8$ digits (not $0$, not $7$), and each other digit is one of $9$ digits (not $7$). That gives $8\times9\times9=648$.

So $900-648=252$ three-digit numbers contain at least one $7$.
:::

When two kinds of objects overlap, add them and subtract the overlap once: $|A\cup B|=|A|+|B|-|A\cap B|$. This idea is called **inclusion–exclusion**.

## Probability by counting

:::theorem Probability of equally likely outcomes
If all outcomes are equally likely, the probability of an event is
$$P=\frac{\text{number of favourable outcomes}}{\text{total number of outcomes}}.$$
The probability that an event does not happen is $1-P$.
:::

:::example Two dice
Two fair six-sided dice are rolled. Find the probability that
a) the sum is $7$;
b) at least one die shows a $6$.

**Solution.** There are $6\times6=36$ equally likely outcomes.

a) The pairs with sum $7$ are $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$: $6$ outcomes. So $P=\dfrac{6}{36}=\dfrac16$.

b) Count the complement: no $6$ on either die happens in $5\times5=25$ ways. So $P=1-\dfrac{25}{36}=\dfrac{11}{36}$.
:::

:::warning Common traps
- **Order matters or not?** Ask: would swapping two chosen things give a different result? A captain and vice-captain, yes; a team of two, no.
- **Counting the same thing twice.** When two conditions overlap, subtract the overlap once.
- **A leading zero.** A "three-digit number" cannot start with $0$; a PIN code can.
- **Outcomes that are not equally likely.** The sums of two dice are not equally likely: a sum of $7$ comes up six times as often as a sum of $2$. Count ordered pairs instead.
These traps catch everyone, so take your time. Come back to the PIN codes: one stage at a time, one choice at a time.
:::

:::tip Check with a small case
If a formula gives the answer for $10$ people, test it on $3$ people, where you can list everything. Three people make $\dbinom32=3$ handshakes: AB, AC, BC. It works.
:::

:::terms
- multiplication principle | quy tắc nhân
- arrangement, permutation | cách sắp xếp, hoán vị, chỉnh hợp
- factorial | giai thừa
- combination, choose | tổ hợp, chọn
- Pascal's triangle | tam giác Pascal
- complement | phần bù, biến cố đối
- inclusion–exclusion | nguyên lí bao hàm – loại trừ
- equally likely outcomes | các kết quả đồng khả năng
:::

Counting is where double counting and missed cases happen most. Test your method on a small case before applying it to large numbers.

## Similar exercises

:::exercise Books on a shelf
In how many ways can $6$ different books be arranged in a row on a shelf?

::hint
**What you need:** $n$ different objects can be arranged in $n!$ ways.

**Steps:**
1. Count the choices for each place on the shelf.
2. Multiply.

::solution
There are $6$ choices for the first place, $5$ for the second, and so on.

So the number of arrangements is $6!=6\times5\times4\times3\times2\times1=720$.

**Answer.** $720$.
:::

:::exercise Choosing three
In how many ways can a teacher choose $3$ students from a group of $7$ to clean the board?

::hint
**What you need:** order does not matter, so use $\dbinom{n}{r}$.

**Steps:**
1. Write $\dbinom73=\dfrac{7\times6\times5}{3!}$.
2. Simplify.

::solution
The three students form a group, and order does not matter.

So the number of ways is $\dbinom73=\dfrac{7\times6\times5}{3\times2\times1}=35$.

**Answer.** $35$.
:::

:::exercise Only odd digits
How many three-digit numbers have all three digits odd?

::hint
**What you need:** the odd digits are $1, 3, 5, 7, 9$, and digits may repeat.

**Steps:**
1. Count the choices for each of the three digits.
2. Multiply.

::solution
Each digit can be any of the $5$ odd digits $1, 3, 5, 7, 9$, and none of them is $0$, so the first digit is fine.

So there are $5\times5\times5=125$ such numbers.

**Answer.** $125$.
:::

:::exercise Four letters from MATHS
How many four-letter "words" (any order of letters, meaningful or not) can be made from the letters of MATHS, using each letter at most once?

::hint
**What you need:** the multiplication principle, with one fewer choice at each stage.

**Steps:**
1. Count the choices for the first, second, third and fourth letters.
2. Multiply.

::solution
The five letters M, A, T, H, S are all different.

There are $5$ choices for the first letter, $4$ for the second, $3$ for the third and $2$ for the fourth.

So there are $5\times4\times3\times2=120$ words.

**Answer.** $120$.
:::

:::exercise Two red counters
A bag contains $4$ red counters and $6$ blue counters. Two counters are taken out at random, without replacement. Find the probability that both are red.

::hint
**What you need:** probability as favourable over total, with groups of $2$.

**Steps:**
1. Count all pairs: $\dbinom{10}{2}$.
2. Count the red pairs: $\dbinom42$.

::solution
The number of ways to take $2$ counters from $10$ is $\dbinom{10}{2}=45$, all equally likely.

The number of ways to take $2$ red counters from $4$ is $\dbinom42=6$.

So the probability is $\dfrac{6}{45}=\dfrac{2}{15}$.

**Answer.** $\dfrac{2}{15}$.
:::

## Application exercises

:::exercise No zero at all
How many positive integers less than $1000$ contain no digit $0$?

::hint
**What you need:** split by the number of digits.

**Steps:**
1. Count the one-digit, two-digit and three-digit numbers with no $0$.
2. Add.

::solution
With no $0$, each digit is one of $1, 2, \ldots, 9$.

There are $9$ such one-digit numbers, $9\times9=81$ two-digit numbers and $9\times9\times9=729$ three-digit numbers.

So there are $9+81+729=819$ such numbers.

**Answer.** $819$.
:::

:::exercise Captain and team
A class has $12$ students.
a) In how many ways can the class choose a captain and a vice-captain?
b) In how many ways can it choose a team of $3$ for a quiz?

::hint
**What you need:** in a) order matters; in b) it does not.

**Steps:**
1. For a), multiply the choices for each role.
2. For b), use $\dbinom{12}{3}$.

::solution
a) There are $12$ choices for the captain and then $11$ for the vice-captain: $12\times11=132$ ways.

b) A team is a group, so order does not matter: $\dbinom{12}{3}=\dfrac{12\times11\times10}{3\times2\times1}=220$ ways.

**Answer.** a) $132$; b) $220$.
:::

:::exercise Walking on a grid
On a grid of streets, you walk from the bottom-left corner $(0, 0)$ to the point $(4, 3)$, one block at a time, always moving right or up. How many different routes are there?

::hint
**What you need:** every route is $7$ moves, of which $3$ are "up".

**Steps:**
1. Count the moves: $4$ right and $3$ up.
2. Choose which $3$ of the $7$ moves are "up".

::solution
Every route has $4$ moves to the right and $3$ moves up, $7$ moves in all.

A route is fixed once we choose which $3$ of the $7$ moves go up.

So there are $\dbinom73=35$ routes.

**Answer.** $35$.
:::

:::exercise Three different numbers
Three fair dice are rolled. Find the probability that they show three different numbers.

::hint
**What you need:** count ordered outcomes, which are equally likely.

**Steps:**
1. The total is $6^3$.
2. Count the outcomes with three different numbers using the multiplication principle.

::solution
There are $6^3=216$ equally likely outcomes.

For three different numbers there are $6$ choices for the first die, $5$ for the second and $4$ for the third: $6\times5\times4=120$ outcomes.

So the probability is $\dfrac{120}{216}=\dfrac59$.

**Answer.** $\dfrac59$.
:::

:::exercise Challenge: not divisible by 2, 3 or 5
How many integers from $1$ to $100$ are divisible by none of $2$, $3$ and $5$?

::hint
**What you need:** inclusion–exclusion for three sets.

**Steps:**
1. Count the multiples of $2, 3, 5$, of $6, 10, 15$ and of $30$.
2. Use $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$, then subtract from $100$.

::solution
From $1$ to $100$ there are $50$ multiples of $2$, $33$ of $3$ and $20$ of $5$; $16$ multiples of $6$, $10$ of $10$ and $6$ of $15$; and $3$ multiples of $30$.

The numbers divisible by at least one of $2, 3, 5$ number $50+33+20-16-10-6+3=74$.

So $100-74=26$ numbers are divisible by none of them.

**Answer.** $26$.
:::

:::quiz
::mc NB
What is the value of $5!$?
A. $25$
B. $60$
C. $120$
D. $720$
::key C
$5!=5\times4\times3\times2\times1=120$.

::mc NB
In how many ways can you choose $2$ students from $6$?
A. $12$
B. $15$
C. $30$
D. $36$
::key B
$\dbinom62=\dfrac{6\times5}{2}=15$.

::mc TH
Two fair coins are tossed. What is the probability that both show heads?
A. $\dfrac14$
B. $\dfrac12$
C. $\dfrac13$
D. $\dfrac34$
::key A
The outcomes HH, HT, TH, TT are equally likely, and only HH works.

::mc TH
How many diagonals does a hexagon have?
A. $6$
B. $12$
C. $15$
D. $9$
::key D
$\dbinom62-6=15-6=9$.

::tf TH TH TH VD
A group has $8$ people.
a) There are $28$ ways to choose $2$ of them.
b) There are $28$ ways to choose a president and a secretary from them.
c) They can stand in a line in $40320$ ways.
d) There are fewer ways to choose $3$ of them than to choose $5$ of them.
::key T F T F
a) True: $\dbinom82=28$. b) False: order matters, so $8\times7=56$. c) True: $8!=40320$. d) False: $\dbinom83=\dbinom85=56$.

::sa TH
How many two-digit numbers have two different digits?
::key 81
$90$ two-digit numbers, minus the $9$ with equal digits ($11, 22, \ldots, 99$).

::sa NB
Six friends each shake hands once with every other friend. How many handshakes are there?
::key 15
$\dbinom62=15$.
:::
