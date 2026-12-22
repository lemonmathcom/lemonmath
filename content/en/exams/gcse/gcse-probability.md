---
title: "Probability: tree diagrams and Venn diagrams"
description: "GCSE Maths Higher: relative frequency, sample spaces, tree diagrams with and without replacement, Venn diagrams and conditional probability."
minutes: 40
---

:::goals
- Use the probability scale, the fact that probabilities of all outcomes add up to $1$, relative frequency and expected outcomes.
- List outcomes in a sample space diagram and use it to find probabilities.
- Draw and use tree diagrams for events with and without replacement.
- Read and complete Venn diagrams, and use the notation $A\cup B$, $A\cap B$ and $A'$.
- Find conditional probabilities from two-way tables and Venn diagrams.
:::

A bag holds $5$ red and $3$ blue sweets. You take one, eat it, then take another. Is the chance that both are red the same as if you had put the first one back? Most people feel that the difference must be tiny. In fact it changes the answer from $\dfrac{25}{64}\approx0.39$ to $\dfrac{20}{56}\approx0.36$, and GCSE questions are built on exactly this kind of detail.

Probability questions on the Higher paper usually start gently, with a table or a spinner, and finish with a tree diagram, a Venn diagram or a "given that" question. The good news is that only a few ideas sit underneath all of them: count carefully, multiply along a branch, add across branches, and ask yourself what the whole group is before you divide.

## The probability scale, relative frequency and expected outcomes

Every probability lies between $0$ (impossible) and $1$ (certain). If the outcomes of an experiment cannot happen together and cover every possibility, their probabilities add up to $1$. In particular
$$P(\text{not }A)=1-P(A).$$

When we cannot work a probability out from symmetry (a biased dice, a drawing pin landing point up), we estimate it by experiment. The **relative frequency** is
$$\text{relative frequency}=\frac{\text{number of times the event happens}}{\text{number of trials}}.$$
More trials give a more reliable estimate. The **expected number** of times an event happens in $n$ trials is $n\times P(A)$. It is a long-run average, not a promise.

:::example Finding a missing probability
A spinner can land on red, blue, green or yellow. The table shows some of the probabilities.

| Colour | red | blue | green | yellow |
|---|---|---|---|---|
| Probability | $0.3$ | $0.25$ | $x$ | $2x$ |

Find $x$, and the probability that the spinner does **not** land on yellow.

**Solution.** The four outcomes cover every possibility, so the probabilities add up to $1$:
$$0.3+0.25+x+2x=1.$$

Hence $3x=0.45$, so $x=0.15$, and $P(\text{yellow})=2x=0.3$.

Then $P(\text{not yellow})=1-0.3=0.7$.

So $x=0.15$ and the probability of not landing on yellow is $0.7$.
:::

:::example Relative frequency
Mai spins a different spinner $200$ times and it lands on red $46$ times.

a) Estimate the probability that it lands on red.

b) She will spin it $500$ more times. How many times should she expect red?

**Solution.** a) The relative frequency of red is
$$\frac{46}{200}=0.23.$$

b) Using $0.23$ as the probability, the expected number of reds in $500$ spins is
$$500\times0.23=115.$$

So the estimate is $0.23$, and Mai should expect about $115$ reds. The real number will usually be close to $115$, not exactly $115$.
:::

## Sample spaces and tree diagrams

A **sample space diagram** lists every outcome of two simple experiments in a grid. It works well when all outcomes are equally likely, such as two fair dice: there are $6\times6=36$ outcomes.

:::example Two dice
Two fair six-sided dice are rolled and the scores are added. Find the probability that the total is $8$.

**Solution.** The sample space has $6\times6=36$ equally likely outcomes. The pairs that give a total of $8$ are
$$(2, 6),\ (3, 5),\ (4, 4),\ (5, 3),\ (6, 2).$$

There are $5$ of them, so
$$P(\text{total }8)=\frac{5}{36}.$$

So the probability that the total is $8$ is $\dfrac{5}{36}$. Note that $(3, 5)$ and $(5, 3)$ are different outcomes: the dice are different.
:::

A **tree diagram** shows one experiment after another. Two rules do all the work:
- **multiply** along the branches to get the probability of one path ("this **and** then that");
- **add** the results of different paths that give the event you want ("this path **or** that path").

Without replacement, the second set of branches changes: there is one item fewer, and one fewer of the colour already taken.

:::diagram Taking two sweets without replacement
alt: A tree diagram. From the start, a branch with probability five eighths goes to Red and a branch with probability three eighths goes to Blue. From Red, branches with probabilities four sevenths and three sevenths go to Red and Blue. From Blue, branches with probabilities five sevenths and two sevenths go to Red and Blue.
point S 0,0 left "Start"
point R1 3,1.6 above "Red"
point B1 3,-1.6 below "Blue"
point RR 6.5,2.4 right "Red"
point RB 6.5,0.8 right "Blue"
point BR 6.5,-0.8 right "Red"
point BB 6.5,-2.4 right "Blue"
segment S R1
segment S B1
segment R1 RR
segment R1 RB
segment B1 BR
segment B1 BB
label 1.2,1.2 "5/8"
label 1.2,-1.2 "3/8"
label 4.7,2.4 "4/7"
label 4.7,0.9 "3/7"
label 4.7,-0.9 "5/7"
label 4.7,-2.4 "2/7"
:::

:::example Same colour, with and without replacement
A bag holds $5$ red and $3$ blue sweets. Two sweets are taken at random.

a) Find the probability that both sweets are the same colour if the first sweet is **not** replaced.

b) Find the same probability if the first sweet **is** replaced.

**Solution.** a) Without replacement, after a red sweet there are $4$ red out of $7$; after a blue sweet there are $2$ blue out of $7$ (see the tree diagram). Multiplying along each branch and adding the two paths:
$$P(\text{same})=\frac58\times\frac47+\frac38\times\frac27=\frac{20}{56}+\frac{6}{56}=\frac{26}{56}=\frac{13}{28}.$$

b) With replacement, the bag is the same for the second sweet:
$$P(\text{same})=\frac58\times\frac58+\frac38\times\frac38=\frac{25}{64}+\frac{9}{64}=\frac{34}{64}=\frac{17}{32}.$$

So the probability is $\dfrac{13}{28}\approx0.46$ without replacement and $\dfrac{17}{32}\approx0.53$ with replacement. Taking a sweet away makes a second sweet of the same colour less likely.
:::

## Venn diagrams and set notation

A Venn diagram sorts a group into overlapping sets inside a rectangle, the **universal set** $\xi$.

| Notation | Meaning | In words |
|---|---|---|
| $A\cap B$ | in $A$ and in $B$ | the overlap |
| $A\cup B$ | in $A$ or in $B$ or both | everything inside the circles |
| $A'$ | not in $A$ | everything outside circle $A$ |

Always fill a Venn diagram **from the middle outwards**: write the overlap first, then subtract it from each set.

:::diagram Languages studied by 40 students
alt: A rectangle containing two overlapping circles labelled F and S. The part of F only shows 16, the overlap shows 7, the part of S only shows 11, and 6 is written outside both circles.
point P 0,0 ""
point Q 1.6,0 ""
point U1 -1.8,-1.6 ""
point U2 3.4,-1.6 ""
point U3 3.4,1.6 ""
point U4 -1.8,1.6 ""
polygon U1 U2 U3 U4
circle P 1.2
circle Q 1.2
label -0.9,1.0 "F"
label 2.5,1.0 "S"
label -0.4,0 "16"
label 0.8,0 "7"
label 2.0,0 "11"
label 2.9,-1.3 "6"
:::

:::example Reading a Venn diagram
In a class of $40$ students, $23$ study French ($F$), $18$ study Spanish ($S$) and $7$ study both.

a) How many students study neither language?

b) Find $P(F\cup S)$ and $P(F\cap S')$.

c) A student who studies Spanish is chosen at random. Find the probability that this student also studies French.

**Solution.** a) We fill the diagram from the middle: $7$ in the overlap, $23-7=16$ in French only and $18-7=11$ in Spanish only. Then the number inside the circles is $16+7+11=34$, so
$$40-34=6\text{ students study neither language}.$$

b) $F\cup S$ is everything inside the circles, so $P(F\cup S)=\dfrac{34}{40}=\dfrac{17}{20}$.

$F\cap S'$ means French and not Spanish, that is French only, so $P(F\cap S')=\dfrac{16}{40}=\dfrac25$.

c) We now look only at the $18$ Spanish students; $7$ of them study French, so
$$P(F\mid S)=\frac{7}{18}.$$

So $6$ students study neither, $P(F\cup S)=\dfrac{17}{20}$, $P(F\cap S')=\dfrac25$ and $P(F\mid S)=\dfrac{7}{18}$.
:::

## Conditional probability and two-way tables

Part c) of the last example was a **conditional probability**: "given that" the student studies Spanish, the whole group shrinks to the Spanish students. In general
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{n(A\cap B)}{n(B)}.$$
Two events are **independent** when one does not change the probability of the other; then $P(A\mid B)=P(A)$ and $P(A\cap B)=P(A)\times P(B)$.

:::example Revision and the mock exam
A teacher records whether $80$ students revised for at least $10$ hours and whether they passed a mock exam.

| | Passed | Failed | Total |
|---|---|---|---|
| Revised $10$ h or more | $36$ | $9$ | $45$ |
| Revised less than $10$ h | $14$ | $21$ | $35$ |
| Total | $50$ | $30$ | $80$ |

a) A student who revised for $10$ hours or more is chosen at random. Find the probability that this student passed.

b) A student who passed is chosen at random. Find the probability that this student revised for $10$ hours or more.

**Solution.** a) The group is the $45$ students who revised $10$ h or more; $36$ of them passed:
$$P(\text{passed}\mid\text{revised}\ge10)=\frac{36}{45}=\frac45.$$

b) Now the group is the $50$ students who passed; $36$ of them revised $10$ h or more:
$$P(\text{revised}\ge10\mid\text{passed})=\frac{36}{50}=\frac{18}{25}.$$

So the answers are $\dfrac45=0.8$ and $\dfrac{18}{25}=0.72$. The same $36$ students are on top each time; only the group underneath changes, and that is why the two answers differ.
:::

:::warning Common traps
- **Without replacement:** reduce **both** the top and the bottom of the second fraction when the same colour is taken again.
- **"At least one":** use $1-P(\text{none})$ instead of adding many branches.
- **Venn diagrams:** fill the overlap first; writing $23$ inside the French-only region counts the $7$ twice.
- **Conditional probability:** the denominator is the "given" group, not the whole sample.
- **Expected outcomes:** $500\times0.23=115$ is what you expect on average, so do not round it to a "nicer" number.
:::

:::tip Quick checks
On a tree diagram, the probabilities on each pair of branches from one point add up to $1$, and the probabilities of all final paths add up to $1$. Check this before answering. For fractions on the non-calculator paper, leave answers unsimplified only if the question allows it; $\dfrac{26}{56}$ simplifies to $\dfrac{13}{28}$.
:::

:::terms
- relative frequency | tần suất (tần số tương đối)
- expected number | số lần kì vọng
- sample space diagram | bảng không gian mẫu
- tree diagram | sơ đồ cây
- with / without replacement | có hoàn lại / không hoàn lại
- Venn diagram | biểu đồ Ven
- universal set | tập vũ trụ
- intersection / union / complement | giao / hợp / phần bù
- conditional probability | xác suất có điều kiện
- independent events | biến cố độc lập
- two-way table | bảng hai chiều
:::

Tree diagrams and Venn diagrams help you organise every possibility clearly. Check whether the question is with or without replacement, because that changes the later branches.

## Similar exercises

:::exercise
A four-sided spinner is labelled A, B, C and D. $P(\text{A})=0.35$, $P(\text{B})=x$, $P(\text{C})=0.25$ and $P(\text{D})=3x$.

a) Find $x$.

b) Find the probability that the spinner lands on A or D.

::hint
**What you need:** the four probabilities add up to $1$; for outcomes that cannot happen together, $P(\text{A or D})=P(\text{A})+P(\text{D})$.

**Steps:**
1. Form and solve an equation in $x$.
2. Add $P(\text{A})$ and $P(\text{D})$.

::solution
a) The probabilities add up to $1$:
$$0.35+x+0.25+3x=1.$$

Hence $4x=0.4$, so $x=0.1$.

b) $P(\text{D})=3x=0.3$, so
$$P(\text{A or D})=0.35+0.3=0.65.$$

So $x=0.1$ and the probability of A or D is $0.65$.

**Answer.** a) $x=0.1$; b) $0.65$.
:::

:::exercise
A dice is rolled $300$ times and lands on six $72$ times.

a) Estimate the probability of rolling a six with this dice.

b) Do the results suggest the dice is biased? Give a reason.

c) The dice is rolled $50$ more times. Estimate how many sixes there will be.

::hint
**What you need:** relative frequency $=\dfrac{\text{frequency}}{\text{trials}}$; for a fair dice $P(6)=\dfrac16\approx0.167$; expected number $=n\times P$.

**Steps:**
1. Divide $72$ by $300$.
2. Compare with $\dfrac16$.
3. Multiply by $50$.

::solution
a) The relative frequency of a six is
$$\frac{72}{300}=0.24.$$

b) For a fair dice we would expect about $\dfrac16\times300=50$ sixes. $72$ is much more than $50$ after many rolls, so the results suggest the dice is biased towards six.

c) The expected number of sixes in $50$ rolls is
$$50\times0.24=12.$$

So the estimate is $0.24$, the dice seems biased, and about $12$ sixes are expected.

**Answer.** a) $0.24$; b) yes, $72$ is far above the $50$ expected; c) $12$.
:::

:::exercise
Two fair four-sided spinners, each numbered $1$, $2$, $3$, $4$, are spun.

a) Find the probability that the total is $5$.

b) Find the probability that the product of the two numbers is even.

::hint
**What you need:** a $4\times4$ sample space with $16$ equally likely outcomes; a product is odd only when both numbers are odd.

**Steps:**
1. List the pairs with total $5$.
2. Count the pairs with both numbers odd and subtract from $1$.

::solution
The sample space has $4\times4=16$ equally likely outcomes.

a) The pairs with a total of $5$ are $(1, 4)$, $(2, 3)$, $(3, 2)$, $(4, 1)$, so
$$P(\text{total }5)=\frac{4}{16}=\frac14.$$

b) The product is odd only when both numbers are odd: $(1, 1)$, $(1, 3)$, $(3, 1)$, $(3, 3)$. Hence
$$P(\text{product even})=1-\frac{4}{16}=\frac{12}{16}=\frac34.$$

So the probabilities are $\dfrac14$ and $\dfrac34$.

**Answer.** a) $\dfrac14$; b) $\dfrac34$.
:::

:::exercise
A box holds $4$ green and $6$ yellow pens. Two pens are taken at random without replacement.

a) Find the probability that at least one pen is green.

b) Find the probability that the two pens are different colours.

::hint
**What you need:** $P(\text{at least one green})=1-P(\text{no green})$; "different colours" is green then yellow, or yellow then green.

**Steps:**
1. $P(\text{both yellow})=\dfrac{6}{10}\times\dfrac59$.
2. Add the two paths for different colours.

::solution
a) No green means both pens are yellow:
$$P(\text{both yellow})=\frac{6}{10}\times\frac59=\frac{30}{90}=\frac13.$$

Hence $P(\text{at least one green})=1-\dfrac13=\dfrac23$.

b) The two paths are green then yellow, and yellow then green:
$$P(\text{different})=\frac{4}{10}\times\frac69+\frac{6}{10}\times\frac49=\frac{24}{90}+\frac{24}{90}=\frac{48}{90}=\frac{8}{15}.$$

So the probabilities are $\dfrac23$ and $\dfrac{8}{15}$.

**Answer.** a) $\dfrac23$; b) $\dfrac{8}{15}$.
:::

:::exercise
Of $50$ people asked, $28$ own a cat ($C$), $19$ own a dog ($D$) and $9$ own neither.

a) How many people own both a cat and a dog?

b) Find $P(C\cap D')$.

c) A cat owner is chosen at random. Find the probability that this person also owns a dog.

::hint
**What you need:** $n(C\cup D)=50-9$; $n(C\cap D)=n(C)+n(D)-n(C\cup D)$; $P(D\mid C)=\dfrac{n(C\cap D)}{n(C)}$.

**Steps:**
1. Find the number inside the circles.
2. Find the overlap, then fill the diagram.
3. Divide by the number of cat owners for c).

::solution
a) The number of people inside the circles is $50-9=41$. Adding the two sets counts the overlap twice, so
$$n(C\cap D)=28+19-41=6.$$

b) Cat only is $28-6=22$ people, so
$$P(C\cap D')=\frac{22}{50}=\frac{11}{25}.$$

c) The group is the $28$ cat owners, and $6$ of them own a dog:
$$P(D\mid C)=\frac{6}{28}=\frac{3}{14}.$$

So $6$ people own both, $P(C\cap D')=\dfrac{11}{25}$ and $P(D\mid C)=\dfrac{3}{14}$.

**Answer.** a) $6$; b) $\dfrac{11}{25}$; c) $\dfrac{3}{14}$.
:::

## Application exercises

:::exercise
On her way to school, Linh passes two sets of traffic lights. The probability that the first set is red is $0.4$. If the first set is red, the probability that the second set is red is $0.7$; if the first set is not red, the probability that the second set is red is $0.2$.

a) Draw a tree diagram for this situation.

b) Find the probability that exactly one set of lights is red.

c) Find the probability that at least one set of lights is red.

::hint
**What you need:** the second branches depend on the first (conditional probabilities); multiply along, add across; $1-P(\text{neither red})$.

**Steps:**
1. First branches $0.4$ and $0.6$; second branches $0.7$, $0.3$ after red and $0.2$, $0.8$ after not red.
2. Exactly one: red then not red, or not red then red.
3. At least one: $1-0.6\times0.8$.

::solution
a) The first pair of branches is red $0.4$ and not red $0.6$. After red, the second pair is red $0.7$ and not red $0.3$. After not red, it is red $0.2$ and not red $0.8$.

b) Exactly one set is red on two paths:
$$0.4\times0.3+0.6\times0.2=0.12+0.12=0.24.$$

c) Neither set is red with probability $0.6\times0.8=0.48$, so
$$P(\text{at least one red})=1-0.48=0.52.$$

So the probability of exactly one red is $0.24$ and of at least one red is $0.52$.

**Answer.** b) $0.24$; c) $0.52$.
:::

:::exercise
A screening test for a condition is given to $200$ people. $20$ of them have the condition. The test is positive for $18$ of the $20$ people with the condition and for $9$ of the $180$ people without it.

a) Copy and complete a two-way table for this information.

b) A person's test is positive. Find the probability that this person has the condition.

::hint
**What you need:** a two-way table with rows "condition / no condition" and columns "positive / negative"; $P(\text{condition}\mid\text{positive})=\dfrac{n(\text{condition and positive})}{n(\text{positive})}$.

**Steps:**
1. Fill in the table and the totals.
2. Divide by the total number of positive tests.

::solution
a) The table is:

| | Positive | Negative | Total |
|---|---|---|---|
| Condition | $18$ | $2$ | $20$ |
| No condition | $9$ | $171$ | $180$ |
| Total | $27$ | $173$ | $200$ |

b) The group is the $27$ people with a positive test, and $18$ of them have the condition:
$$P(\text{condition}\mid\text{positive})=\frac{18}{27}=\frac23.$$

So a positive result means a $\dfrac23$ chance of having the condition. Even a good test gives many false alarms when the condition is rare, which is why a positive screening result is usually checked again.

**Answer.** b) $\dfrac23$.
:::

:::exercise
$\xi=\{1, 2, 3, \ldots, 15\}$, $A$ is the set of multiples of $3$ and $B$ is the set of odd numbers in $\xi$. A number is chosen at random from $\xi$.

a) List the members of $A\cap B$ and of $A'\cap B$.

b) Find $P(A\cup B)$.

c) Find $P(A\mid B)$.

::hint
**What you need:** $A=\{3, 6, 9, 12, 15\}$, $B=\{1, 3, 5, \ldots, 15\}$; $A'$ means "not a multiple of $3$".

**Steps:**
1. Write out $A$ and $B$.
2. Count $A\cup B$ carefully (no number twice).
3. Restrict to $B$ for c).

::solution
We have $A=\{3, 6, 9, 12, 15\}$ and $B=\{1, 3, 5, 7, 9, 11, 13, 15\}$.

a) The odd multiples of $3$ are $A\cap B=\{3, 9, 15\}$. The odd numbers that are not multiples of $3$ are $A'\cap B=\{1, 5, 7, 11, 13\}$.

b) $A\cup B=\{1, 3, 5, 6, 7, 9, 11, 12, 13, 15\}$ has $10$ members, so
$$P(A\cup B)=\frac{10}{15}=\frac23.$$

c) Given that the number is odd, the group is the $8$ members of $B$, and $3$ of them are in $A$:
$$P(A\mid B)=\frac38.$$

So $P(A\cup B)=\dfrac23$ and $P(A\mid B)=\dfrac38$.

**Answer.** a) $\{3, 9, 15\}$ and $\{1, 5, 7, 11, 13\}$; b) $\dfrac23$; c) $\dfrac38$.
:::

:::exercise
At a school fair, a game costs £$1$ to play. The player rolls two fair dice and wins £$5$ if both dice show the same number. The game is played $60$ times.

a) How many wins should the stall expect?

b) How much profit should the stall expect to make?

::hint
**What you need:** $P(\text{double})=\dfrac{6}{36}$; expected number $=n\times P$; profit $=$ money taken $-$ prizes.

**Steps:**
1. Find the probability of a double.
2. Multiply by $60$.
3. Take away the prize money from £$60$.

::solution
a) There are $6$ doubles among the $36$ outcomes, so $P(\text{double})=\dfrac{6}{36}=\dfrac16$. The expected number of wins is
$$60\times\frac16=10.$$

b) The stall takes $60\times1=60$ pounds and expects to pay $10\times5=50$ pounds in prizes, so the expected profit is
$$60-50=10\text{ pounds}.$$

So the stall should expect about $10$ wins and a profit of about £$10$.

**Answer.** a) $10$; b) £$10$.
:::

:::exercise Challenge
A bag contains $n$ red counters and $3$ blue counters. Two counters are taken at random without replacement. The probability that both counters are blue is $\dfrac{1}{15}$.

a) Show that $n^2+5n-84=0$.

b) Find $n$.

::hint
**What you need:** there are $n+3$ counters at first and $n+2$ after one is taken.

**Steps:**
1. Write $P(\text{both blue})=\dfrac{3}{n+3}\times\dfrac{2}{n+2}$ and set it equal to $\dfrac{1}{15}$.
2. Cross-multiply and expand.
3. Factorise and keep the positive solution.

::solution
a) There are $n+3$ counters, so
$$P(\text{both blue})=\frac{3}{n+3}\times\frac{2}{n+2}=\frac{6}{(n+3)(n+2)}.$$

Setting this equal to $\dfrac{1}{15}$ and cross-multiplying:
$$(n+3)(n+2)=90.$$

Expanding, $n^2+5n+6=90$, so $n^2+5n-84=0$, as required.

b) Factorising, $(n+12)(n-7)=0$, so $n=-12$ or $n=7$. A number of counters cannot be negative, so $n=7$.

**Check.** $\dfrac{3}{10}\times\dfrac29=\dfrac{6}{90}=\dfrac{1}{15}$.

So there are $7$ red counters.

**Answer.** b) $n=7$.
:::

## Mini test

:::quiz
::mc NB
$P(A)=0.35$. The value of $P(A')$ is
A. $0.35$
B. $0.65$
C. $0.53$
D. $1.35$
::key B
$P(A')=1-0.35=0.65$.

::mc TH
A coin lands heads $18$ times in $60$ throws. The best estimate of the number of heads in $200$ throws is
A. $100$
B. $18$
C. $60$
D. $30$
::key C
Relative frequency $\dfrac{18}{60}=0.3$, and $200\times0.3=60$. Option A assumes the coin is fair, ignoring the evidence.

::mc TH
In a group of $30$ people, $n(A)=12$, $n(B)=15$ and $n(A\cap B)=5$. The number of people in $(A\cup B)'$ is
A. $8$
B. $3$
C. $22$
D. $13$
::key A
$n(A\cup B)=12+15-5=22$ and $30-22=8$. Option B forgets to subtract the overlap.

::mc VD
A bag holds $3$ red and $2$ blue balls. Two balls are taken without replacement. The probability that both are red is
A. $\dfrac{9}{25}$
B. $\dfrac35$
C. $\dfrac{6}{25}$
D. $\dfrac{3}{10}$
::key D
$\dfrac35\times\dfrac24=\dfrac{6}{20}=\dfrac{3}{10}$. Option A is the answer with replacement.

::tf TH TH TH VD
$P(A)=0.5$, $P(B)=0.4$ and $P(A\cap B)=0.2$. Decide whether each statement is true or false.
a) $A$ and $B$ are mutually exclusive.
b) $P(A\cup B)=0.7$.
c) $P(A\mid B)=0.5$.
d) $A$ and $B$ are independent.
::key F T T T
a) False, because $P(A\cap B)\ne0$. b) $0.5+0.4-0.2=0.7$. c) $\dfrac{0.2}{0.4}=0.5$. d) $0.5\times0.4=0.2=P(A\cap B)$.

::sa TH
A biased coin has $P(\text{head})=0.35$. It is thrown $400$ times. How many heads would you expect?
::key 140
$400\times0.35=140$.

::sa VD
A bag holds $4$ red and $6$ blue counters. A counter is taken, replaced, and a second counter is taken. Find the probability that both counters are blue, as a decimal.
::key 0.36
$0.6\times0.6=0.36$.
:::
