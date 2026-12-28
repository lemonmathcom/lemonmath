---
title: Conditional probability and Bayes' formula
description: Conditional probability, the multiplication rule, independence, Bernoulli trials, the law of total probability and Bayes' formula.
minutes: 55
---

:::goals
- Understand conditional probability as probability "updated" by new information.
- Use the multiplication rule and independence to find probabilities of joint events.
- Apply Bernoulli's formula to $n$ repeated independent trials.
- Use the law of total probability to add up several "routes", and Bayes' formula to reason back from an outcome to its cause.
:::

Probabilities are not fixed forever: they change when we learn something. The chance of rain this afternoon is one number, but if you look out of the window and see dark clouds rolling in, that number goes up. This lesson teaches you to compute that change exactly, a skill used every day by doctors reading test results, spam filters and artificial intelligence models.

The heart of the lesson is a pair of formulas: the law of total probability and Bayes' formula. They appear on almost every Probability and Statistics exam, and they are also where our intuition most often fails. You will see that a test "$99\%$ accurate" can come back positive when the real chance of disease is only about $17\%$.

:::note This lesson in the syllabus
Matches the end of chapter 1 (conditional probability, the multiplication rule, total probability, Bayes, Bernoulli trials) of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Conditional probability

The probability of $A$ given that $B$ has happened, written $P(A\mid B)$, is defined by
$$P(A\mid B)=\frac{P(AB)}{P(B)},\qquad P(B)>0.$$
The meaning is natural: once we know $B$ happened, the sample space "shrinks" to $B$, and we only care about the part of $A$ inside $B$. For equally likely outcomes this means
$$P(A\mid B)=\frac{\text{number of outcomes in both }A\text{ and }B}{\text{number of outcomes in }B}.$$

:::example A family with two children
A family has two children. Assume each child is a boy or a girl with equal probability, independently. Given that the family has at least one boy, find the probability that both children are boys.

**Solution.** The sample space (in birth order) is $\{BB,BG,GB,GG\}$, equally likely. Let $C$ be "at least one boy", $C=\{BB,BG,GB\}$, and $A$ be "two boys", $A=\{BB\}$. Hence
$$P(A\mid C)=\frac{P(AC)}{P(C)}=\frac{1/4}{3/4}=\frac13.$$
So the probability is $\frac13$, not $\frac12$ as many people guess. The information "at least one boy" only removes $GG$, leaving three possibilities, of which just one is two boys. If the information were "the first child is a boy", the answer would be $\frac12$.
:::

## The multiplication rule and independence

Rewriting the definition gives the **multiplication rule**:
$$P(AB)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A).$$
For several events, $P(A_1A_2\cdots A_n)=P(A_1)\,P(A_2\mid A_1)\,P(A_3\mid A_1A_2)\cdots$. This is the natural way to find the probability of a chain of events happening in turn, such as drawing several cards without replacement.

Two events $A$ and $B$ are **independent** if knowing $B$ does not change the probability of $A$, that is $P(A\mid B)=P(A)$, or equivalently
$$P(AB)=P(A)\,P(B).$$
If $A$ and $B$ are independent, so are the pairs $\left(A,\overline{B}\right)$, $\left(\overline{A},B\right)$, $\left(\overline{A},\overline{B}\right)$. Keep apart two ideas that are often confused: **exclusive** means $P(AB)=0$ (they cannot happen together), while **independent** means $P(AB)=P(A)P(B)$ (they do not influence each other). Two exclusive events with positive probabilities are never independent, since knowing one happened tells you for sure that the other did not.

:::example The reliability of a circuit
A circuit has components $1$ and $2$ in parallel, and this pair in series with component $3$. The components fail independently, and they work with probabilities $0.9$, $0.8$ and $0.95$. Find the probability that the circuit works.

**Solution.** The parallel pair works when at least one component works; it fails only when both fail, with probability $0.1\cdot0.2=0.02$. So the parallel pair works with probability $0.98$.

The series circuit works when both the parallel pair and component $3$ work. By independence,
$$P=0.98\cdot0.95=0.931.$$
So the circuit works with probability $0.931$. An easy rule: in series, multiply the probabilities of **working**; in parallel, multiply the probabilities of **failing**. This is why critical systems such as aircraft always have backup components in parallel.
:::

## Bernoulli trials

Suppose we repeat, independently, $n$ times, an experiment with just two outcomes: "success" with probability $p$ and "failure" with probability $q=1-p$. The probability of exactly $k$ successes is
$$P_n(k)=C_n^k\,p^k\,q^{n-k},\qquad k=0, 1,\dots,n.$$
The formula has two easy parts: $p^kq^{n-k}$ is the probability of one particular sequence with $k$ successes, and $C_n^k$ is the number of ways to place those $k$ successes.

The most likely number of successes $k_0$ satisfies $(n+1)p-1\leq k_0\leq(n+1)p$. When $(n+1)p$ is not an integer, $k_0$ is its integer part.

:::example Guessing a multiple-choice test
A test has $10$ questions, each with $4$ options and exactly one correct. A student who has not studied guesses all $10$. Find the probability of at least $5$ correct answers, and the most likely number of correct answers.

**Solution.** Each question is a Bernoulli trial with $p=\frac14$, $q=\frac34$, $n=10$. Hence
$$P(\geq5)=\sum_{k=5}^{10}C_{10}^k\left(\frac14\right)^k\left(\frac34\right)^{10-k}\approx0.078.$$
The most likely number: $(n+1)p=\frac{11}4=2.75$, so $k_0=2$, with $P_{10}(2)=C_{10}^2\cdot\frac{1}{16}\cdot\left(\frac34\right)^8\approx0.28$.

So the chance of $5$ or more is only about $7.8\%$, and the most likely result is $2$ correct. This is a gentle reminder that no guessing strategy can replace studying.
:::

## The law of total probability and Bayes' formula

Suppose $H_1,\dots,H_n$ form a partition (exactly one $H_i$ happens in each trial), often called **hypotheses**. An event $A$ can happen "through" any hypothesis. The **law of total probability** adds the probability over every route:
$$P(A)=\sum_{i=1}^nP(H_i)\,P(A\mid H_i).$$
Knowing that $A$ happened, we want to know which hypothesis it "came from". **Bayes' formula** answers:
$$P(H_k\mid A)=\frac{P(H_k)\,P(A\mid H_k)}{P(A)}.$$
The probabilities $P(H_i)$ are called **prior** probabilities (before the information), and $P(H_k\mid A)$ is the **posterior** probability (after learning $A$). Bayes' formula is exactly the rule for updating belief in the light of new evidence.

One layout keeps you from mistakes: draw a **probability tree**. The first branches are the hypotheses with $P(H_i)$, the next branches are $A$ with $P(A\mid H_i)$. Total probability is the sum of the products along the branches leading to $A$; Bayes is the share of one branch in that sum.

:::example Which workshop made the defective item
A factory has three workshops producing $50\%$, $30\%$ and $20\%$ of all items, with defect rates $2\%$, $3\%$ and $4\%$. An item from the factory is chosen at random. Find the probability that it is defective. If it is defective, find the probability that workshop three made it.

**Solution.** Let $H_i$ be "made by workshop $i$" and $A$ be "defective". By total probability,
$$P(A)=0.5\cdot0.02+0.3\cdot0.03+0.2\cdot0.04=0.010+0.009+0.008=0.027.$$
By Bayes,
$$P(H_3\mid A)=\frac{0.2\cdot0.04}{0.027}=\frac{0.008}{0.027}\approx0.296.$$
So the overall defect rate is $2.7\%$, and a defective item came from workshop three with probability about $29.6\%$. Notice that workshop three makes only $20\%$ of the items but nearly $30\%$ of the defectives, because its defect rate is the highest.
:::

:::example Reading a test result
A disease affects $1\%$ of a population. A test is positive for $99\%$ of people with the disease and falsely positive for $5\%$ of people without it. Someone takes the test and gets a positive result. Find the probability that they really have the disease.

**Solution.** Let $B$ be "has the disease" and $D$ be "tests positive". We have $P(B)=0.01$, $P(D\mid B)=0.99$, $P\left(D\mid\overline{B}\right)=0.05$. By total probability,
$$P(D)=0.01\cdot0.99+0.99\cdot0.05=0.0099+0.0495=0.0594.$$
By Bayes,
$$P(B\mid D)=\frac{0.0099}{0.0594}\approx0.167.$$
So even though the test is "$99\%$ sensitive", a person testing positive has only about a $17\%$ chance of the disease. The reason: the disease is rare, so among $10\,000$ people about $99$ ill people test truly positive, but about $495$ healthy people test falsely positive. That is why doctors always order a confirmatory test.
:::

:::graph For a rare disease, most positive results are false positives: the probability of disease given a positive test against how common the disease is
alt: The curve rises from 0 when the disease rate is 0, reaches about 0.17 at a rate of 1% and about 0.69 at 10%, then approaches 1
x: 0..0.3
y: 0..1
plot: 0.99*x/(0.99*x+0.05*(1-x)) ; 0..0.3
point: (0.01, 0.1667) "1%"
point: (0.1, 0.6875) "10%"
:::

## Common exam question types

The conditional probability question is usually the second on the paper, and carries many marks. The most important step is to recognise whether the question is "forward" (the probability of an outcome) or "backward" (given the outcome, what was the cause).

| Type | How to spot it | What to do |
|---|---|---|
| Direct conditional probability | "given that", "if it is known" | shrink the sample space, or use $\frac{P(AB)}{P(B)}$ |
| A chain of events | "in turn", "without replacement" | multiplication rule |
| Systems, independent shooters | "independent", series, parallel | multiply probabilities; "at least one" via the complement |
| Repeating the same trial | $n$ times, same probability $p$ | Bernoulli's formula |
| An outcome from several sources | several machines, boxes, moving balls between boxes | choose a partition, law of total probability |
| Given the outcome, find the source | "given the item is defective, find the probability it came from..." | Bayes' formula, reusing the $P(A)$ just found |

:::example Moving a ball between boxes (exam style)
Box I has $3$ white and $2$ black balls; box II has $4$ white and $1$ black. A ball is drawn at random from box I and put into box II, then a ball is drawn at random from box II.
a) Find the probability that the second ball is white.
b) Given that the second ball is white, find the probability that the transferred ball was black.

**Solution.** The partition is the colour of the transferred ball: $H_1$ "a white ball is moved", $P(H_1)=\frac35$; $H_2$ "a black ball is moved", $P(H_2)=\frac25$. After the move, box II has $6$ balls.

a) Moving a white ball leaves $5$ white in box II; moving a black ball leaves $4$ white. Let $A$ be "the second ball is white":
$$P(A)=\frac35\cdot\frac56+\frac25\cdot\frac46=\frac{15}{30}+\frac8{30}=\frac{23}{30}.$$
b) By Bayes,
$$P(H_2\mid A)=\frac{\frac25\cdot\frac46}{\frac{23}{30}}=\frac{8/30}{23/30}=\frac8{23}\approx0.348.$$
The answers are $\frac{23}{30}$ and $\frac8{23}$. Before the result, the chance a black ball was moved was $\frac25=0.4$; knowing a white ball came out lowers it to about $0.35$, just as intuition suggests.
:::

:::example Three independent shooters (exam style)
Three shooters independently fire one shot each at a target, hitting with probabilities $0.7$, $0.8$ and $0.9$. Find the probability of exactly two hits, and the probability that the target is hit at least once.

**Solution.** "Exactly two hits" consists of three exclusive cases, depending on who misses:
$$P=0.7\cdot0.8\cdot0.1+0.7\cdot0.2\cdot0.9+0.3\cdot0.8\cdot0.9=0.056+0.126+0.216=0.398.$$
"At least one hit": the complement is that all three miss, with probability $0.3\cdot0.2\cdot0.1=0.006$, so
$$P=1-0.006=0.994.$$
The two probabilities are $0.398$ and $0.994$. Note that the three hit probabilities differ here, so Bernoulli's formula does not apply; each case must be listed.
:::

## Key terms

:::terms
- conditional probability | xác suất có điều kiện
- multiplication rule | công thức nhân
- independent | độc lập
- Bernoulli trials | dãy phép thử Bernoulli
- law of total probability | công thức xác suất đầy đủ
- Bayes' formula | công thức Bayes
- prior probability | xác suất tiên nghiệm
- posterior probability | xác suất hậu nghiệm
- false positive | dương tính giả
- probability tree | cây xác suất
:::

## Summary

- $P(A\mid B)=\frac{P(AB)}{P(B)}$; multiplication rule $P(AB)=P(B)P(A\mid B)$.
- Independence: $P(AB)=P(A)P(B)$; quite different from exclusiveness.
- Bernoulli: $P_n(k)=C_n^kp^kq^{n-k}$ for $n$ independent trials with the same $p$.
- Total probability: $P(A)=\sum P(H_i)P(A\mid H_i)$; Bayes: $P(H_k\mid A)=\frac{P(H_k)P(A\mid H_k)}{P(A)}$.

## Practice

For problems with several "sources", draw the probability tree before writing any formula. The tree shows you the partition and the conditional probabilities you need straight away.

:::exercise
Given $P(A)=0.6$, $P(B)=0.5$, $P(AB)=0.3$, find $P(A\mid B)$ and $P(B\mid A)$. Are $A$ and $B$ independent?

::hint
**What you need:** the definition of conditional probability; the independence test $P(AB)=P(A)P(B)$.

**Steps:**
1. Divide $P(AB)$ by $P(B)$, then by $P(A)$.
2. Compare $P(AB)$ with $P(A)P(B)$.

::solution
$P(A\mid B)=\frac{0.3}{0.5}=0.6$ and $P(B\mid A)=\frac{0.3}{0.6}=0.5$. Since $P(A)P(B)=0.3=P(AB)$, the events are independent, which agrees with $P(A\mid B)=P(A)$.

**Answer.** $0.6$; $0.5$; independent.
:::

:::exercise
Two cards are drawn in turn, without replacement, from a $52$-card deck. Find the probability that both are aces.

::hint
**What you need:** the multiplication rule with conditional probability.

**Steps:**
1. The first card is an ace: $\frac4{52}$.
2. Given that, the second is an ace: $\frac3{51}$.

::solution
$$P=\frac4{52}\cdot\frac3{51}=\frac{12}{2652}=\frac1{221}\approx0.0045.$$

**Answer.** $\dfrac1{221}$.
:::

:::exercise
A fair coin is tossed $6$ times. Find the probability of exactly $3$ heads.

::hint
**What you need:** Bernoulli's formula with $n=6$, $p=\frac12$.

**Steps:**
1. Write $P_6(3)=C_6^3\left(\frac12\right)^6$.
2. Compute $C_6^3=20$.

::solution
$$P_6(3)=C_6^3\left(\frac12\right)^3\left(\frac12\right)^3=\frac{20}{64}=\frac5{16}.$$

**Answer.** $\dfrac5{16}$.
:::

:::exercise
Three components work independently, each with probability $0.9$. Find the probability that the system works if the components are in series, and if they are in parallel.

::hint
**What you need:** series works when every component works; parallel works when at least one does.

**Steps:**
1. Series: multiply the probabilities of working.
2. Parallel: $1$ minus the product of the failure probabilities.

::solution
Series: $0.9^3=0.729$. Parallel: $1-0.1^3=0.999$.

**Answer.** $0.729$ and $0.999$.
:::

:::exercise
A shooter has $3$ bullets and fires in turn until hitting the target or running out. Each shot hits with probability $0.6$, independently. Find the probability that all $3$ bullets are used.

::hint
**What you need:** the third bullet is used when the first two miss.

**Steps:**
1. The third shot is fired if and only if the first two miss.
2. Multiply the two miss probabilities.

::solution
All bullets are used when the first two miss (the third is fired whether it hits or not). Hence $P=0.4\cdot0.4=0.16$.

**Answer.** $0.16$.
:::

:::exercise
Machine $A$ makes $60\%$ of the items with a $1\%$ defect rate; machine $B$ makes $40\%$ with a $2.5\%$ defect rate. An item chosen at random is defective. Find the probability that machine $A$ made it.

::hint
**What you need:** total probability, then Bayes.

**Steps:**
1. $P(\text{defective})=0.6\cdot0.01+0.4\cdot0.025$.
2. Divide machine $A$'s share by the total.

::solution
$P(\text{defective})=0.006+0.010=0.016$. By Bayes, $P(A\mid\text{defective})=\frac{0.006}{0.016}=0.375$. Although machine $A$ makes more items, most defectives come from machine $B$.

**Answer.** $0.375$.
:::

:::exercise
In an inbox, $40\%$ of messages are spam. The phrase "huge discount" appears in $30\%$ of spam and in $2\%$ of normal messages. A new message contains the phrase. Find the probability that it is spam.

::hint
**What you need:** Bayes' formula with the two hypotheses "spam" and "normal".

**Steps:**
1. Find the probability that a message contains the phrase.
2. Divide the spam share by the total.

::solution
$P(\text{phrase})=0.4\cdot0.3+0.6\cdot0.02=0.12+0.012=0.132$. Hence
$$P(\text{spam}\mid\text{phrase})=\frac{0.12}{0.132}\approx0.909.$$
This is the principle of the Bayesian spam filter: each word is a piece of evidence that updates the probability.

**Answer.** About $0.91$.
:::

:::exercise
A type of seed germinates with probability $80\%$. Five seeds are sown. Find the probability that at least $4$ germinate.

::hint
**What you need:** Bernoulli's formula, adding the cases $k=4$ and $k=5$.

**Steps:**
1. $P_5(4)=C_5^4(0.8)^4(0.2)$.
2. $P_5(5)=(0.8)^5$.

::solution
$$P=5\cdot0.8^4\cdot0.2+0.8^5=0.4096+0.32768=0.73728.$$

**Answer.** About $0.737$.
:::

:::exercise Applied
With the test from the example on reading a test result ($1\%$ prevalence, $99\%$ true positives, $5\%$ false positives), a person is tested twice, the two results being independent given their disease status, and both are positive. Find the probability that the person has the disease.

::hint
**What you need:** Bayes with the evidence "two positives"; given the disease status, the two tests are independent, so multiply.

**Steps:**
1. $P(\text{two positives}\mid\text{ill})=0.99^2$; $P(\text{two positives}\mid\text{healthy})=0.05^2$.
2. Apply Bayes.

::solution
$$P(\text{ill}\mid\text{two positives})=\frac{0.01\cdot0.99^2}{0.01\cdot0.99^2+0.99\cdot0.05^2}=\frac{0.009801}{0.009801+0.002475}\approx0.798.$$
Just one more test raises the probability from about $17\%$ to about $80\%$. That is why diagnostic procedures always include a repeat test.

**Answer.** About $0.80$.
:::

:::exercise Challenge
A TV game has three doors: behind one is a car, behind the other two are goats. You pick door $1$. The host, who knows where the car is, opens one of the other two doors with a goat (choosing at random if both have goats), say door $3$. You may switch to door $2$. Should you switch?

::hint
**What you need:** Bayes with three hypotheses "the car is behind door $i$" and the evidence "the host opens door $3$".

**Steps:**
1. Find $P(\text{opens door }3\mid\text{car behind door }i)$ for $i=1, 2, 3$: $\frac12$, $1$, $0$.
2. Apply Bayes to find $P(\text{car behind door }2\mid\text{opens door }3)$.

::solution
Each door has prior $\frac13$. Let $M$ be "the host opens door $3$". Then $P(M)=\frac13\cdot\frac12+\frac13\cdot1+\frac13\cdot0=\frac12$. Hence
$$P(\text{car behind door }2\mid M)=\frac{\frac13\cdot1}{\frac12}=\frac23,\qquad P(\text{car behind door }1\mid M)=\frac{\frac13\cdot\frac12}{\frac12}=\frac13.$$
Switching wins with probability $\frac23$, twice as often as staying. The intuition "two doors left, so a half each" is wrong because the host does not open a door at random: their action carries information.

**Answer.** Switch; the probability of winning is $\dfrac23$.
:::

## Mini test

:::quiz
::mc NB
For $P(B)>0$, the conditional probability $P(A\mid B)$ equals
A. $\dfrac{P(AB)}{P(A)}$.
B. $P(A)P(B)$.
C. $\dfrac{P(AB)}{P(B)}$.
D. $P(A)+P(B)-P(AB)$.
::key C
This is the definition: divide the probability of the overlap by the probability of the known event.

::mc TH
$A$ and $B$ are independent with $P(A)=0.4$ and $P(B)=0.5$. Then $P(A+B)$ equals
A. $0.9$.
B. $0.7$.
C. $0.2$.
D. $0.6$.
::key B
$P(AB)=0.2$, so $P(A+B)=0.4+0.5-0.2=0.7$.

::mc TH
A fair coin is tossed $4$ times. The probability of exactly $2$ heads is
A. $\dfrac12$.
B. $\dfrac14$.
C. $\dfrac38$.
D. $\dfrac{5}{16}$.
::key C
$C_4^2\left(\frac12\right)^4=\frac6{16}=\frac38$.

::mc VD
Two identical boxes: box I has $2$ red and $3$ blue balls; box II has $4$ red and $1$ blue. A box is chosen at random and a ball drawn. The probability of a red ball is
A. $\dfrac35$.
B. $\dfrac12$.
C. $\dfrac25$.
D. $\dfrac45$.
::key A
$\frac12\cdot\frac25+\frac12\cdot\frac45=\frac15+\frac25=\frac35$.

::tf NB TH TH VD
A warehouse holds $70\%$ items from supplier $X$ (defect rate $2\%$) and $30\%$ from supplier $Y$ (defect rate $5\%$). An item is chosen at random. Decide whether each statement is true or false:
a) The events "from $X$" and "from $Y$" form a partition.
b) The probability that the item is defective is $0.035$.
c) The probability that the item is defective is $0.029$.
d) Given that the item is defective, the probability that it is from $Y$ exceeds $0.5$.
::key T F T T
a) True: each item comes from exactly one supplier. b) False. c) True: $0.7\cdot0.02+0.3\cdot0.05=0.014+0.015=0.029$. d) True: $\frac{0.015}{0.029}\approx0.517$.

::sa TH
Two items are drawn in turn without replacement from a box with $8$ good and $2$ defective items. Find the probability that both are good (to two decimal places).
::key 0.62
$\frac8{10}\cdot\frac79=\frac{56}{90}\approx0.62$.

::sa VD
A student answers $5$ true–false questions at random. Find the probability of at least $4$ correct (to two decimal places).
::key 0.19
$\left(C_5^4+C_5^5\right)\left(\frac12\right)^5=\frac6{32}=0.1875\approx0.19$.
:::
