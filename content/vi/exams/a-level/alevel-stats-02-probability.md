---
title: A-level Thống kê 2: xác suất
description: "Gói luyện A-level, biểu đồ Venn, sơ đồ cây, xác suất có điều kiện: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 70
type: pack
textlang: en
---

Bạn tập vẽ biểu đồ Venn hoặc sơ đồ cây cho mỗi câu, kể cả khi đề không yêu cầu. Hình vẽ giúp thấy ngay đâu là điều kiện.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Set notation, Venn diagrams (given here as tables of regions), tree diagrams, conditional probability, and tests for independent and mutually exclusive events.

## Key ideas

**Set notation**
- $A \cap B$: both $A$ and $B$ happen. $A \cup B$: $A$ or $B$ (or both). $A'$: $A$ does not happen.
- $P(A') = 1 - P(A)$.
- Addition rule: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- For three events: $P(A\cup B\cup C) = P(A)+P(B)+P(C) - P(A\cap B) - P(A\cap C) - P(B\cap C) + P(A\cap B\cap C)$.

**Venn diagrams as tables of regions** A Venn diagram for $A$ and $B$ has four regions: "$A$ only" ($A\cap B'$), "$A$ and $B$" ($A\cap B$), "$B$ only" ($A'\cap B$) and "neither" ($A'\cap B'$). For three events there are eight regions. In this pack a Venn diagram is written as a table listing every region and its probability or frequency; the entries must add up to 1 (or to the total). **Fill in from the centre outwards**: start with the triple intersection, then the "two only" regions, then the "one only" regions, then "none".

**Conditional probability**
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad\text{so}\qquad P(A\cap B) = P(A\mid B)\,P(B).$$
With frequencies, restrict to the row/column or region for $B$ and count the part that is also in $A$.

**Tree diagrams** Probabilities on each set of branches from one point add to 1. Multiply along branches for "and"; add the end results of different paths for "or". The second-stage branches are conditional probabilities, e.g. $P(\text{late}\mid\text{rain})$. "Without replacement" changes the second-stage probabilities. For a "reverse" question such as $P(\text{first stage}\mid\text{second stage})$, use the definition of conditional probability with the totals from the tree.

**Mutually exclusive events** $A$ and $B$ cannot both happen: $P(A\cap B) = 0$, so $P(A\cup B) = P(A) + P(B)$. On a Venn diagram the circles do not overlap.

**Independent events** One happening does not change the probability of the other:
$$P(A \cap B) = P(A)\,P(B) \quad\Longleftrightarrow\quad P(A\mid B) = P(A).$$
To **test** for independence, calculate both sides from the data and compare them; write a conclusion. If $A$ and $B$ are independent, so are $A'$ and $B$, $A$ and $B'$, and $A'$ and $B'$.

**Writing answers** Give exact fractions where natural, or decimals to 3 s.f. (4 d.p. is also acceptable). Always state a conclusion after a test ("… so $A$ and $B$ are not independent"). Do not confuse "independent" with "mutually exclusive": two events with non-zero probabilities cannot be both.

## Worked examples

:::example
In a survey, 100 people were asked which of tea ($T$), coffee ($C$) and juice ($J$) they drank that day. The Venn diagram is given as a table of regions.

| Region | $T$ only | $C$ only | $J$ only | $T\cap C$ only | $T\cap J$ only | $C\cap J$ only | $T\cap C\cap J$ | none |
|---|---|---|---|---|---|---|---|---|
| Frequency | 18 | 22 | 9 | 12 | 6 | 8 | 5 | 20 |

A person is chosen at random.

(a) Find $P(T)$. (1)

(b) Find $P(T \cap C')$. (1)

(c) Find $P(J \mid C)$. (2)

(d) Find the probability that the person drank exactly two of the three drinks. (1)

(e) Determine whether the events $T$ and $C$ are independent. (3)

**Solution**

(a) $P(T) = \dfrac{18 + 12 + 6 + 5}{100} = 0.41$.

(b) $T$ but not $C$: "$T$ only" and "$T\cap J$ only": $P(T\cap C') = \dfrac{18 + 6}{100} = 0.24$.

(c) $C$ contains $22 + 12 + 8 + 5 = 47$ people, of whom $8 + 5 = 13$ are also in $J$:
$P(J\mid C) = \dfrac{13}{47} = 0.277$ (3 s.f.).

(d) $\dfrac{12 + 6 + 8}{100} = 0.26$.

(e) $P(C) = 0.47$ and $P(T\cap C) = \dfrac{12 + 5}{100} = 0.17$.
$P(T)P(C) = 0.41 \times 0.47 = 0.1927 \ne 0.17$, so $T$ and $C$ are **not independent**.

**Mark scheme**
- (a) B1 0.41.
- (b) B1 0.24.
- (c) M1 denominator 47 (or $P(C) = 0.47$) with a correct numerator; A1 $\frac{13}{47}$ or 0.277.
- (d) B1 0.26.
- (e) M1 finds $P(T\cap C) = 0.17$ and $P(C) = 0.47$; M1 compares $P(T)P(C)$ with $P(T\cap C)$; A1 0.1927 $\ne$ 0.17 with conclusion "not independent".

**Answers: (a) 0.41; (b) 0.24; (c) $\frac{13}{47} = 0.277$; (d) 0.26; (e) not independent**
:::

:::example
On any school day the probability that it rains is 0.3. If it rains, the probability that Sam's bus is late is 0.4. If it does not rain, the probability that the bus is late is 0.15.

(a) Find the probability that the bus is late on a randomly chosen school day. (2)

(b) Given that the bus is late, find the probability that it rained. (3)

(c) Find the probability that it does not rain and the bus is not late. (1)

**Solution**

Tree diagram: first branches Rain (0.3) / No rain (0.7). From Rain: Late (0.4) / Not late (0.6). From No rain: Late (0.15) / Not late (0.85).

(a) $P(L) = 0.3\times 0.4 + 0.7\times 0.15 = 0.12 + 0.105 = 0.225$.

(b) $P(R\mid L) = \dfrac{P(R\cap L)}{P(L)} = \dfrac{0.12}{0.225} = \dfrac{8}{15} = 0.533$ (3 s.f.).

(c) $0.7 \times 0.85 = 0.595$.

**Mark scheme**
- (a) M1 sum of two products; A1 0.225.
- (b) M1 numerator $0.3\times 0.4$; M1 divides by their $P(L)$; A1 $\frac{8}{15}$ or 0.533.
- (c) B1 0.595.

**Answers: (a) 0.225; (b) $\frac{8}{15} = 0.533$; (c) 0.595**
:::

:::example
The events $A$ and $B$ satisfy $P(A) = 0.4$, $P(B) = 0.35$ and $P(A\cup B) = 0.61$.

(a) Find $P(A\cap B)$. (2)

(b) Show that $A$ and $B$ are independent. (2)

(c) Find $P(A\mid B')$. (2)

(d) The event $C$ has $P(C) = 0.2$ and is mutually exclusive with $A$. Find $P(A\cup C)$. (1)

**Solution**

(a) $P(A\cap B) = P(A) + P(B) - P(A\cup B) = 0.4 + 0.35 - 0.61 = 0.14$.

(b) $P(A)P(B) = 0.4 \times 0.35 = 0.14 = P(A\cap B)$, so $A$ and $B$ are independent.

(c) $P(A\cap B') = P(A) - P(A\cap B) = 0.26$ and $P(B') = 0.65$, so $P(A\mid B') = \dfrac{0.26}{0.65} = 0.4$. (This equals $P(A)$, as expected for independent events.)

(d) $P(A\cup C) = 0.4 + 0.2 = 0.6$.

**Mark scheme**
- (a) M1 rearranges the addition rule; A1 0.14.
- (b) M1 computes $0.4\times 0.35$; A1 $= 0.14 = P(A\cap B)$ with conclusion.
- (c) M1 $\frac{P(A\cap B')}{P(B')}$ with $P(A\cap B') = 0.26$; A1 0.4.
- (d) B1 0.6.

**Answers: (a) 0.14; (b) shown; (c) 0.4; (d) 0.6**
:::

## Common mistakes

:::warning
- Dividing by the wrong total in a conditional probability: $P(A\mid B)$ divides by $P(B)$, not by $P(A)$ or by 1.
- Treating "$A$ only" as if it were $P(A)$: $P(A)$ includes every region inside $A$.
- Filling a three-set Venn diagram from the outside in, so that people in two or three sets are counted twice. Start with the centre.
- Thinking "mutually exclusive" means "independent", or stating "independent" without a numerical check. Mutually exclusive means $P(A\cap B) = 0$; independent means $P(A\cap B) = P(A)P(B)$ — compare the two numbers and write a conclusion.
- On a tree diagram for selection without replacement, forgetting to reduce both the numerator and the denominator on the second branches.
:::

## Practice questions

:::exercise (4 marks)
In a class of 40 students, 18 study French ($F$), 15 study Spanish ($S$) and 7 study both.

(a) Complete a table of the four Venn diagram regions ($F$ only, both, $S$ only, neither). (1)

(b) A student is chosen at random. Find $P(F\cup S)$. (1)

(c) Find $P(F'\cap S)$. (1)

(d) Find $P(F\mid S)$. (1)

::solution
(a) $F$ only $= 18 - 7 = 11$; both $= 7$; $S$ only $= 15 - 7 = 8$; neither $= 40 - 26 = 14$.

| Region | $F$ only | $F\cap S$ | $S$ only | neither |
|---|---|---|---|---|
| Frequency | 11 | 7 | 8 | 14 |

(b) $P(F\cup S) = \dfrac{26}{40} = 0.65$.

(c) $P(F'\cap S) = \dfrac{8}{40} = 0.2$.

(d) $P(F\mid S) = \dfrac{7}{15} = 0.467$ (3 s.f.).

**Mark scheme**

- (a) B1 all four regions correct.
- (b) B1 0.65.
- (c) B1 0.2.
- (d) B1 $\frac{7}{15}$.

**Answers: (a) 11, 7, 8, 14; (b) 0.65; (c) 0.2; (d) $\frac{7}{15} = 0.467$**
:::

:::exercise (5 marks)
The events $A$ and $B$ have $P(A) = 0.3$ and $P(B) = 0.5$.

(a) Find $P(A\cup B)$ if $A$ and $B$ are mutually exclusive. (1)

(b) Instead, $A$ and $B$ are independent. Find

 (i) $P(A\cup B)$, (2)

 (ii) $P(A'\cap B')$. (2)

::solution
(a) $P(A\cup B) = 0.3 + 0.5 = 0.8$.

(b)(i) $P(A\cap B) = 0.3\times 0.5 = 0.15$, so $P(A\cup B) = 0.3 + 0.5 - 0.15 = 0.65$.

(b)(ii) $P(A'\cap B') = 1 - P(A\cup B) = 0.35$ (or $0.7\times 0.5 = 0.35$).

**Mark scheme**

- (a) B1 0.8.
- (b)(i) M1 $P(A\cap B) = 0.15$ used in the addition rule; A1 0.65.
- (b)(ii) M1 $1 - P(A\cup B)$ or $P(A')P(B')$; A1 0.35.

**Answers: (a) 0.8; (b)(i) 0.65; (ii) 0.35**
:::

:::exercise (5 marks)
A bag contains 4 green counters and 6 yellow counters. Two counters are taken at random, one after the other, without replacement.

(a) Find the probability that both counters are yellow. (2)

(b) Find the probability that at least one counter is green. (1)

(c) Find the probability that the counters are different colours. (2)

::solution
(a) $P(YY) = \dfrac{6}{10}\times\dfrac{5}{9} = \dfrac{30}{90} = \dfrac{1}{3}$.

(b) $P(\text{at least one } G) = 1 - P(YY) = \dfrac{2}{3}$.

(c) $P(GY) + P(YG) = \dfrac{4}{10}\times\dfrac{6}{9} + \dfrac{6}{10}\times\dfrac{4}{9} = \dfrac{48}{90} = \dfrac{8}{15}$.

**Mark scheme**

- (a) M1 $\frac{6}{10}\times\frac{5}{9}$; A1 $\frac{1}{3}$.
- (b) B1ft $\frac{2}{3}$.
- (c) M1 sum of two correct products; A1 $\frac{8}{15}$.

**Answers: (a) $\frac{1}{3}$; (b) $\frac{2}{3}$; (c) $\frac{8}{15}$**
:::

:::exercise (6 marks)
A shop records the age group and the payment method of 200 customers.

| | Under 30 | 30–59 | 60 and over | Total |
|---|---|---|---|---|
| Card | 54 | 62 | 24 | 140 |
| Cash | 6 | 18 | 36 | 60 |
| Total | 60 | 80 | 60 | 200 |

A customer is chosen at random. $H$ is the event "pays cash" and $G$ is the event "aged 60 and over".

(a) Find $P(H)$. (1)

(b) Find $P(G\mid H)$. (2)

(c) Find the probability that a customer pays by card, given that they are under 30. (1)

(d) Determine whether $H$ and $G$ are independent. (2)

::solution
(a) $P(H) = \dfrac{60}{200} = 0.3$.

(b) $P(G\mid H) = \dfrac{36}{60} = 0.6$.

(c) $\dfrac{54}{60} = 0.9$.

(d) $P(H\cap G) = \dfrac{36}{200} = 0.18$, $P(H)P(G) = 0.3\times\dfrac{60}{200} = 0.3\times 0.3 = 0.09$. Since $0.18\ne 0.09$, $H$ and $G$ are **not independent**. (Alternatively, $P(G\mid H) = 0.6 \ne P(G) = 0.3$.)

**Mark scheme**

- (a) B1 0.3.
- (b) M1 restricts to the cash row; A1 0.6.
- (c) B1 0.9.
- (d) M1 compares $P(H\cap G)$ with $P(H)P(G)$ (or $P(G\mid H)$ with $P(G)$); A1 correct values and conclusion.

**Answers: (a) 0.3; (b) 0.6; (c) 0.9; (d) not independent**
:::

:::exercise (6 marks)
The Venn diagram for two events $A$ and $B$ is described by the regions below, where $p$ and $q$ are probabilities.

| Region | $A$ only | $A\cap B$ | $B$ only | neither |
|---|---|---|---|---|
| Probability | 0.2 | $p$ | $q$ | 0.3 |

The events $A$ and $B$ are independent.

(a) Find the values of $p$ and $q$. (4)

(b) Find $P(A\mid B')$. (2)

::solution
(a) The probabilities add to 1: $0.2 + p + q + 0.3 = 1$, so $p + q = 0.5$, i.e. $P(B) = 0.5$.
$P(A) = 0.2 + p$. Independence: $P(A\cap B) = P(A)P(B)$, so
$$p = (0.2 + p)(0.5) \;\Rightarrow\; 0.5p = 0.1 \;\Rightarrow\; p = 0.2,\quad q = 0.3 .$$

(b) $P(A\cap B') = 0.2$ and $P(B') = 0.2 + 0.3 = 0.5$, so $P(A\mid B') = \dfrac{0.2}{0.5} = 0.4$.

**Mark scheme**

- (a) M1 $p + q = 0.5$; M1 independence equation $p = (0.2+p)(p+q)$; dM1 solves; A1 $p = 0.2$, $q = 0.3$.
- (b) M1 $\frac{0.2}{0.5}$; A1 0.4.

**Answers: (a) $p = 0.2$, $q = 0.3$; (b) 0.4**
:::

:::exercise (7 marks)
In a group of 120 members of a sports centre:
- 50 go hiking ($H$), 55 go cycling ($C$), 40 go swimming ($S$);
- 25 go hiking and cycling, 18 go hiking and swimming, 22 go cycling and swimming;
- 10 do all three activities.

(a) Find the number of members in each of the eight Venn diagram regions. (4)

(b) A member is chosen at random. Find the probability that they do exactly one of the activities. (1)

(c) Given that a member does exactly two of the activities, find the probability that one of them is swimming. (2)

::solution
(a) Centre: $H\cap C\cap S = 10$.
Two only: $H\cap C$ only $= 25 - 10 = 15$; $H\cap S$ only $= 18 - 10 = 8$; $C\cap S$ only $= 22 - 10 = 12$.
One only: $H$ only $= 50 - 15 - 8 - 10 = 17$; $C$ only $= 55 - 15 - 12 - 10 = 18$; $S$ only $= 40 - 8 - 12 - 10 = 10$.
Union $= 17 + 18 + 10 + 15 + 8 + 12 + 10 = 90$, so none $= 120 - 90 = 30$.

| Region | $H$ only | $C$ only | $S$ only | $H\cap C$ only | $H\cap S$ only | $C\cap S$ only | all three | none |
|---|---|---|---|---|---|---|---|---|
| Frequency | 17 | 18 | 10 | 15 | 8 | 12 | 10 | 30 |

(b) Exactly one: $17 + 18 + 10 = 45$, so $\dfrac{45}{120} = 0.375$.

(c) Exactly two: $15 + 8 + 12 = 35$; of these, $8 + 12 = 20$ include swimming: $\dfrac{20}{35} = \dfrac{4}{7} = 0.571$ (3 s.f.).

**Mark scheme**

- (a) B1 centre 10; M1 subtracts 10 from the pairwise totals; A1 all "one only" regions correct; A1 none $= 30$.
- (b) B1ft 0.375.
- (c) M1 denominator 35; A1 $\frac{4}{7}$.

**Answers: (a) 17, 18, 10, 15, 8, 12, 10, 30; (b) 0.375; (c) $\frac{4}{7} = 0.571$**
:::

:::exercise (7 marks)
An online shop sends parcels from three warehouses: North sends 50% of parcels, Central 30% and South 20%. The proportions of parcels that arrive late are 2% from North, 3% from Central and 5% from South.

(a) Find the probability that a randomly chosen parcel arrives late. (3)

(b) Given that a parcel arrives late, find the probability that it came from South. (2)

(c) Given that a parcel arrives on time, find the probability that it came from North. (2)

::solution
Let $L$ be "arrives late".

(a) $P(L) = 0.5(0.02) + 0.3(0.03) + 0.2(0.05) = 0.010 + 0.009 + 0.010 = 0.029$.

(b) $P(\text{South}\mid L) = \dfrac{0.010}{0.029} = 0.345$ (3 s.f.).

(c) $P(L') = 0.971$; $P(\text{North}\cap L') = 0.5 \times 0.98 = 0.49$.
$P(\text{North}\mid L') = \dfrac{0.49}{0.971} = 0.505$ (3 s.f.).

**Mark scheme**

- (a) M1 at least two correct products; M1 adds three products; A1 0.029.
- (b) M1 $\frac{0.2\times 0.05}{\text{their } P(L)}$; A1 0.345.
- (c) M1 $\frac{0.5\times 0.98}{1 - \text{their } P(L)}$; A1 0.505.

**Answers: (a) 0.029; (b) 0.345; (c) 0.505**
:::

:::exercise (8 marks)
The events $A$ and $B$ are independent, with $P(A) = x$, $P(B) = 0.3$ and $P(A\cup B) = 0.58$.

(a) Show that $x = 0.4$. (3)

(b) Show that $A'$ and $B$ are also independent. (3)

(c) Find $P(A\mid A\cup B)$. (2)

::solution
(a) By independence $P(A\cap B) = 0.3x$. Addition rule: $0.58 = x + 0.3 - 0.3x$, so $0.7x = 0.28$ and $x = 0.4$.

(b) $P(A'\cap B) = P(B) - P(A\cap B) = 0.3 - 0.12 = 0.18$. $P(A')P(B) = 0.6\times 0.3 = 0.18$. These are equal, so $A'$ and $B$ are independent.

(c) $A \cap (A\cup B) = A$, so $P(A\mid A\cup B) = \dfrac{P(A)}{P(A\cup B)} = \dfrac{0.4}{0.58} = 0.690$ (3 s.f.).

**Mark scheme**

- (a) M1 $P(A\cap B) = 0.3x$; M1 substitutes into the addition rule; A1 $x = 0.4$ convincingly shown.
- (b) M1 $P(A'\cap B) = 0.3 - 0.12$; M1 $P(A')P(B) = 0.6\times 0.3$; A1 both 0.18 with conclusion.
- (c) M1 recognises numerator $P(A)$; A1 0.690 (or $\frac{20}{29}$).

**Answers: (a) shown; (b) shown; (c) $\frac{20}{29} = 0.690$**
:::

:::exercise (8 marks)
In a game, Priya has at most three attempts to throw a beanbag into a hoop. She stops as soon as she succeeds. The probability that she succeeds with her first attempt is 0.4. After each miss, the probability of success on the next attempt is 0.1 greater than on the previous attempt.

(a) Find the probability that she succeeds on her third attempt. (2)

(b) Find the probability that she succeeds at some point in the game. (3)

(c) Given that she succeeds, find the probability that she needed only one attempt. (3)

::solution
Success probabilities: 0.4 (1st), 0.5 (2nd), 0.6 (3rd).

(a) Miss, miss, success: $0.6\times 0.5\times 0.6 = 0.18$.

(b) $0.4 + 0.6\times 0.5 + 0.18 = 0.4 + 0.3 + 0.18 = 0.88$.
(Or $1 - 0.6\times 0.5\times 0.4 = 1 - 0.12 = 0.88$.)

(c) $P(\text{first}\mid\text{succeeds}) = \dfrac{0.4}{0.88} = \dfrac{5}{11} = 0.455$ (3 s.f.).

**Mark scheme**

- (a) M1 $0.6\times 0.5\times 0.6$; A1 0.18.
- (b) M1 adds three correct path probabilities (or uses $1 - P(\text{three misses})$); M1 $0.6\times0.5$ for the second path or $0.6\times 0.5\times 0.4$ for three misses; A1 0.88.
- (c) M1 numerator 0.4; M1 divides by their 0.88; A1 $\frac{5}{11}$.

**Answers: (a) 0.18; (b) 0.88; (c) $\frac{5}{11} = 0.455$**
:::

:::exercise (10 marks)
The events $A$, $B$ and $C$ satisfy
- $P(A) = 0.45$, $P(B) = 0.4$, $P(C) = 0.3$, $P(A\cap B) = 0.15$;
- $A$ and $C$ are mutually exclusive;
- $B$ and $C$ are independent.

(a) Find $P(B\cap C)$. (2)

(b) Find the probability of each region of the Venn diagram for $A$, $B$ and $C$. (4)

(c) Find $P(A'\cap B'\cap C')$. (1)

(d) Find $P(B\mid A\cup C)$. (3)

::solution
(a) $B$ and $C$ are independent, so $P(B\cap C) = 0.4\times 0.3 = 0.12$.

(b) $A$ and $C$ are mutually exclusive, so $P(A\cap C) = 0$ and $P(A\cap B\cap C) = 0$.
- $A\cap B$ only $= 0.15$; $B\cap C$ only $= 0.12$; $A\cap C$ only $= 0$; all three $= 0$.
- $A$ only $= 0.45 - 0.15 = 0.30$.
- $B$ only $= 0.4 - 0.15 - 0.12 = 0.13$.
- $C$ only $= 0.3 - 0.12 = 0.18$.
- none $= 1 - (0.30 + 0.13 + 0.18 + 0.15 + 0.12) = 0.12$.

| Region | $A$ only | $B$ only | $C$ only | $A\cap B$ only | $A\cap C$ only | $B\cap C$ only | all three | none |
|---|---|---|---|---|---|---|---|---|
| Probability | 0.30 | 0.13 | 0.18 | 0.15 | 0 | 0.12 | 0 | 0.12 |

(c) $P(A'\cap B'\cap C') = 0.12$.

(d) $P(A\cup C) = 0.45 + 0.3 = 0.75$. $P(B\cap(A\cup C)) = 0.15 + 0.12 = 0.27$.
$P(B\mid A\cup C) = \dfrac{0.27}{0.75} = 0.36$.

**Mark scheme**

- (a) M1 uses $P(B)P(C)$; A1 0.12.
- (b) B1 $A\cap C$ regions (including the centre) are 0; M1 subtracts intersections from $P(A)$, $P(B)$ or $P(C)$; A1 two of $A$ only, $B$ only, $C$ only correct; A1 all regions correct.
- (c) B1ft 0.12.
- (d) B1 $P(A\cup C) = 0.75$; M1 $\frac{P(B\cap(A\cup C))}{P(A\cup C)}$ with numerator 0.27; A1 0.36.

**Answers: (a) 0.12; (b) table above; (c) 0.12; (d) 0.36**
:::

:::exercise (11 marks)
A weather app forecasts rain on 30% of days. On days when it forecasts rain, it actually rains 80% of the time. On days when it forecasts no rain, it rains 10% of the time.

(a) Find the probability that it rains on a randomly chosen day. (2)

(b) Given that it rains, find the probability that the app forecast rain. (3)

(c) Two days are chosen at random; assume the days are independent. Find the probability that it rains on exactly one of the two days. (3)

(d) Given that it rained on both of the two days, find the probability that the app forecast rain on both days. (3)

::solution
Let $F$ = "forecasts rain", $R$ = "it rains".

(a) $P(R) = 0.3\times 0.8 + 0.7\times 0.1 = 0.24 + 0.07 = 0.31$.

(b) $P(F\mid R) = \dfrac{0.24}{0.31} = 0.774$ (3 s.f.).

(c) $P(\text{exactly one}) = 2\times 0.31\times 0.69 = 0.4278 = 0.428$ (3 s.f.).

(d) $P(\text{rains both}) = 0.31^2 = 0.0961$. $P(F \text{ and } R \text{ on both days}) = 0.24^2 = 0.0576$.
$P = \dfrac{0.0576}{0.0961} = 0.599$ (3 s.f.). (Equivalently $0.774\ldots^2$.)

**Mark scheme**

- (a) M1 sum of two products; A1 0.31.
- (b) M1 numerator $0.3\times 0.8$; M1 divides by their $P(R)$; A1 0.774.
- (c) M1 $0.31\times 0.69$; M1 multiplies by 2; A1 0.428.
- (d) M1 denominator $0.31^2$; M1 numerator $0.24^2$; A1 0.599.

**Answers: (a) 0.31; (b) 0.774; (c) 0.428; (d) 0.599**
:::

:::exercise (12 marks)
Box 1 contains 3 white and 2 black balls. Box 2 contains 2 white and 4 black balls. A fair six-sided dice is rolled. If it shows 1 or 2, Box 1 is used; otherwise Box 2 is used. Two balls are then taken at random from the chosen box, without replacement.

Let $W$ be the event "both balls are white" and $E$ the event "Box 1 is used".

(a) Show that $P(W) = \dfrac{13}{90}$. (4)

(b) Find $P(E\mid W)$. (3)

(c) Determine, with a reason, whether $E$ and $W$ are independent. (2)

(d) Find the probability that the two balls are the same colour. (3)

::solution
$P(E) = \dfrac{2}{6} = \dfrac{1}{3}$, $P(E') = \dfrac{2}{3}$.

(a) Box 1: $P(WW) = \dfrac{3}{5}\times\dfrac{2}{4} = \dfrac{3}{10}$. Box 2: $P(WW) = \dfrac{2}{6}\times\dfrac{1}{5} = \dfrac{1}{15}$.
$P(W) = \dfrac{1}{3}\times\dfrac{3}{10} + \dfrac{2}{3}\times\dfrac{1}{15} = \dfrac{1}{10} + \dfrac{2}{45} = \dfrac{9}{90} + \dfrac{4}{90} = \dfrac{13}{90}$.

(b) $P(E\mid W) = \dfrac{1/10}{13/90} = \dfrac{9}{13} = 0.692$ (3 s.f.).

(c) $P(E\mid W) = \dfrac{9}{13} \ne P(E) = \dfrac{1}{3}$, so $E$ and $W$ are **not independent**. (Or $P(E\cap W) = \frac{1}{10}$ but $P(E)P(W) = \frac{13}{270}$.)

(d) Box 1 same colour: $\dfrac{3}{10} + \dfrac{2}{5}\times\dfrac{1}{4} = \dfrac{3}{10} + \dfrac{1}{10} = \dfrac{2}{5}$.
Box 2 same colour: $\dfrac{1}{15} + \dfrac{4}{6}\times\dfrac{3}{5} = \dfrac{1}{15} + \dfrac{2}{5} = \dfrac{7}{15}$.
$P(\text{same}) = \dfrac{1}{3}\times\dfrac{2}{5} + \dfrac{2}{3}\times\dfrac{7}{15} = \dfrac{2}{15} + \dfrac{14}{45} = \dfrac{20}{45} = \dfrac{4}{9}$.

**Mark scheme**

- (a) B1 $P(E) = \frac{1}{3}$; M1 $\frac{3}{5}\times\frac{2}{4}$ or $\frac{2}{6}\times\frac{1}{5}$; M1 sum of two products weighted by $\frac{1}{3}$ and $\frac{2}{3}$; A1 $\frac{13}{90}$ (cso).
- (b) M1 numerator $\frac{1}{3}\times\frac{3}{10}$; M1 divides by $\frac{13}{90}$; A1 $\frac{9}{13}$.
- (c) M1 a valid comparison; A1 correct values and conclusion "not independent".
- (d) M1 "same colour" probability for one box; M1 combines both boxes with weights; A1 $\frac{4}{9}$.

**Answers: (a) shown; (b) $\frac{9}{13} = 0.692$; (c) not independent; (d) $\frac{4}{9}$**
:::

</div>
