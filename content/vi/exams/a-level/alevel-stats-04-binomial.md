---
title: A-level Thống kê 4: phân bố nhị thức
description: "Gói luyện A-level, điều kiện áp dụng, tính xác suất, kì vọng: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 70
type: pack
textlang: en
---

Trước khi dùng phân bố nhị thức, bạn nêu đủ điều kiện trong bối cảnh. Người chấm cho điểm riêng phần này.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The binomial distribution: when it is a suitable model, calculating $P(X=r)$ and cumulative probabilities, the mean and variance, finding $n$ or $p$ from given information, and criticising a binomial model in context.

## Key ideas

**Conditions for a binomial model.** A random variable $X$ counting the number of "successes" can be modelled as $X \sim B(n, p)$ when:

1. there is a **fixed number of trials**, $n$;
2. each trial has **two outcomes** (success or failure);
3. the trials are **independent**;
4. the **probability of success, $p$, is the same** for every trial.

In an exam, always state conditions **in the context of the question** (for example "whether one seed germinates does not affect whether another does"), not just as a list of words.

**Probability function.** If $X \sim B(n,p)$, then for $r = 0, 1, \dots, n$
$$P(X=r) = \binom{n}{r} p^r (1-p)^{n-r}, \qquad \binom{n}{r} = \frac{n!}{r!\,(n-r)!}.$$

**Cumulative probabilities.** Calculators give $P(X \le r)$ directly ("binomial CD"). Convert everything to this form:

| You want | Write it as |
|---|---|
| $P(X < r)$ | $P(X \le r-1)$ |
| $P(X \ge r)$ | $1 - P(X \le r-1)$ |
| $P(X > r)$ | $1 - P(X \le r)$ |
| $P(a \le X \le b)$ | $P(X \le b) - P(X \le a-1)$ |
| $P(a < X < b)$ | $P(X \le b-1) - P(X \le a)$ |

Because $X$ is discrete, the strict/non-strict inequality matters: $P(X<5) \neq P(X \le 5)$.

**Mean and variance.** If $X \sim B(n,p)$:
$$E(X) = np, \qquad \operatorname{Var}(X) = np(1-p), \qquad \text{standard deviation} = \sqrt{np(1-p)}.$$
Given the mean and variance, divide: $\dfrac{\operatorname{Var}(X)}{E(X)} = 1-p$, which gives $p$, then $n = \dfrac{E(X)}{p}$.

**Finding $n$ (or $p$).** "At least one success" problems use $P(X \ge 1) = 1 - (1-p)^n$. Solve the inequality with logarithms, remembering that dividing by $\ln(1-p) < 0$ **reverses** the inequality, and that $n$ must be a whole number. Equations such as $P(X=1)=P(X=2)$ can be simplified by cancelling common factors of $p$ and $(1-p)$.

**Two-stage problems.** Often a binomial probability from one situation becomes the $p$ of a second binomial (for example, "a box is returned if it has more than 2 faulty items; find the probability that at least 2 of 10 boxes are returned"). Keep 4 or more decimal places of the first probability (or the calculator value) for the second stage.

**Modelling criticisms.** Typical reasons a binomial model may be unsuitable:
- trials not independent (people in the same group influence each other; items made in the same batch share faults);
- probability not constant (time of day, weather, learning or fatigue);
- the number of trials is not fixed;
- sampling without replacement from a small population (then $p$ changes from trial to trial).

**How to write answers.** Define the random variable and its distribution ("Let $X$ = number of …, $X \sim B(25, 0.08)$"), write the probability statement you need, convert it to a cumulative form if necessary, and give probabilities to 4 decimal places (or 3 s.f.).

## Worked examples

:::example
At a café, 30% of customers order their drink with oat milk, independently of each other. A random sample of 15 customers is taken. Let $X$ be the number in the sample who order oat milk.

(a) Find $P(X = 4)$. **(2)**

(b) Find $P(X \le 4)$. **(1)**

(c) Find $P(3 < X \le 7)$. **(2)**

(d) Find the probability that at least 6 of the customers order oat milk. **(2)**

*(Total 7 marks)*

**Solution**

$X \sim B(15, 0.3)$.

(a) $P(X=4) = \binom{15}{4}(0.3)^4(0.7)^{11} = 1365 \times 0.0081 \times 0.019773\ldots = 0.2186$ (4 d.p.). **M1** for the correct binomial expression, **A1** for **0.2186**.

(b) From the calculator, $P(X \le 4) = \boldsymbol{0.5155}$. **B1**

(c) $P(3 < X \le 7) = P(X \le 7) - P(X \le 3) = 0.9500 - 0.2969 = \boldsymbol{0.6531}$. **M1** for $P(X\le 7) - P(X \le 3)$, **A1** for 0.6531.

(d) $P(X \ge 6) = 1 - P(X \le 5) = 1 - 0.7216 = \boldsymbol{0.2784}$. **M1** for $1 - P(X \le 5)$, **A1** for 0.2784.
:::

:::example
A garden centre sells packets of 12 seeds. The probability that a seed germinates is 0.85.

(a) State two assumptions needed for the number of seeds in a packet that germinate to be modelled by a binomial distribution. **(2)**

(b) Find the probability that exactly 10 seeds in a packet germinate. **(2)**

(c) Find the probability that at least 10 seeds in a packet germinate. **(2)**

(d) Find the mean and the standard deviation of the number of seeds that germinate in a packet. **(2)**

A gardener buys 4 packets.

(e) Find the probability that at least 3 of the 4 packets each have at least 10 seeds that germinate. **(3)**

*(Total 11 marks)*

**Solution**

(a) Any two of: whether one seed germinates is independent of whether any other seed in the packet germinates; the probability of germinating is 0.85 for every seed; there is a fixed number (12) of seeds in a packet. **B1 B1** (each must be in context).

(b) Let $G \sim B(12, 0.85)$. $P(G = 10) = \binom{12}{10}(0.85)^{10}(0.15)^2 = 66 \times 0.196874\ldots \times 0.0225 = \boldsymbol{0.2924}$. **M1 A1**

(c) $P(G \ge 10) = 1 - P(G \le 9) = 1 - 0.2642 = \boldsymbol{0.7358}$. **M1 A1**

(d) Mean $= 12 \times 0.85 = \boldsymbol{10.2}$. Variance $= 12 \times 0.85 \times 0.15 = 1.53$, so s.d. $= \sqrt{1.53} = \boldsymbol{1.24}$ (3 s.f.). **B1** mean, **B1** s.d.

(e) Let $Y$ = number of packets (out of 4) with at least 10 germinating. $Y \sim B(4, 0.7358)$.
$P(Y \ge 3) = \binom{4}{3}(0.7358)^3(0.2642) + (0.7358)^4 = 0.4210 + 0.2931 = \boldsymbol{0.714}$ (3 s.f.).
**M1** for identifying $B(4, \text{their (c)})$, **M1** for $P(Y=3)+P(Y=4)$ with correct binomial terms, **A1** 0.714 (accept 0.7141).
:::

:::example
(a) The probability that a battery from a certain factory is faulty is 0.04, independently of other batteries. Find the smallest number of batteries that must be tested so that the probability of finding at least one faulty battery is greater than 0.5. **(4)**

(b) The random variable $Y \sim B(n, p)$ has mean 7.2 and variance 2.88. Find $n$ and $p$. **(4)**

*(Total 8 marks)*

**Solution**

(a) Let $X \sim B(n, 0.04)$. We need $P(X \ge 1) > 0.5$, i.e. $1 - 0.96^n > 0.5$, so $0.96^n < 0.5$.
Taking logs: $n \ln 0.96 < \ln 0.5$. Dividing by $\ln 0.96$ (negative) reverses the inequality: $n > \dfrac{\ln 0.5}{\ln 0.96} = 16.98\ldots$
Check: $0.96^{16} = 0.5204 > 0.5$ and $0.96^{17} = 0.4996 < 0.5$. So the smallest number is **$n = 17$**.
**M1** for $1 - 0.96^n$ (or $0.96^n$) used, **M1** for $0.96^n < 0.5$, **dM1** for solving with logs or trial (showing values either side), **A1** for $n = 17$.

(b) $np = 7.2$ and $np(1-p) = 2.88$. Dividing: $1 - p = \dfrac{2.88}{7.2} = 0.4$, so **$p = 0.6$**, and $n = \dfrac{7.2}{0.6} = \boldsymbol{12}$.
**B1** both equations, **M1** dividing to find $1-p$, **A1** $p = 0.6$, **A1** $n = 12$.
:::

## Common mistakes

:::warning
- Treating $P(X < 5)$ as $P(X \le 5)$, or writing $P(X \ge 6) = 1 - P(X \le 6)$. Always convert carefully to $P(X \le \cdot)$.
- Stating conditions as bare words ("independent, fixed $n$") without referring to the context; examiners usually give no marks for this.
- Forgetting to reverse the inequality when dividing by $\ln(1-p)$, or giving a non-integer $n$.
- Giving the variance when the standard deviation is asked for (or vice versa).
- In two-stage problems, rounding the first probability to 2 d.p. before using it as the new $p$, which causes inaccurate final answers.
:::

## Practice questions

:::exercise (4 marks)
The random variable $X \sim B(12, 0.35)$. Find

(a) $P(X = 5)$ **(2)**

(b) $P(X \le 3)$ **(1)**

(c) $P(X > 6)$ **(1)**

::solution
$X \sim B(12, 0.35)$.

(a) $P(X = 5) = \binom{12}{5}(0.35)^5(0.65)^7 = 792 \times 0.0052522 \times 0.049022 = \boldsymbol{0.2039}$.
- M1: correct binomial expression $\binom{12}{5}(0.35)^5(0.65)^7$.
- A1: 0.2039 (awrt).

(b) $P(X \le 3) = \boldsymbol{0.3467}$.
- B1: 0.3467.

(c) $P(X > 6) = 1 - P(X \le 6) = 1 - 0.9154 = \boldsymbol{0.0846}$.
- B1: 0.0846.
:::

:::exercise (5 marks)
An online shop finds that 8% of its parcels arrive late. A random sample of 25 parcels is chosen, and $D$ is the number of these parcels that arrive late.

(a) State, in context, two conditions needed for $D$ to be modelled by $B(25, 0.08)$. **(2)**

(b) Find the probability that exactly 2 of the parcels arrive late. **(1)**

(c) Find the probability that at most 3 of the parcels arrive late. **(1)**

(d) Write down the mean of $D$. **(1)**

::solution
(a) Any two of, in context: whether one parcel is late is independent of whether any other parcel is late; each parcel has the same probability (0.08) of being late; there is a fixed number (25) of parcels; each parcel is either late or not late.
- B1 B1: two different conditions, each in context.

(b) $P(D = 2) = \binom{25}{2}(0.08)^2(0.92)^{23} = \boldsymbol{0.2821}$.
- B1: 0.2821.

(c) $P(D \le 3) = \boldsymbol{0.8649}$.
- B1: 0.8649.

(d) $E(D) = 25 \times 0.08 = \boldsymbol{2}$.
- B1: 2.
:::

:::exercise (6 marks)
The random variable $Y \sim B(20, 0.45)$. Find

(a) $P(Y = 9)$ **(2)**

(b) $P(6 \le Y < 11)$ **(2)**

(c) $P(Y \ge 12)$ **(2)**

::solution
$Y \sim B(20, 0.45)$.

(a) $P(Y = 9) = \binom{20}{9}(0.45)^9(0.55)^{11} = \boldsymbol{0.1771}$.
- M1: correct binomial expression.
- A1: 0.1771.

(b) $P(6 \le Y < 11) = P(Y \le 10) - P(Y \le 5) = 0.7507 - 0.0553 = \boldsymbol{0.6954}$.
- M1: $P(Y \le 10) - P(Y \le 5)$ (correct end points).
- A1: 0.6954.

(c) $P(Y \ge 12) = 1 - P(Y \le 11) = 1 - 0.8692 = \boldsymbol{0.1308}$.
- M1: $1 - P(Y \le 11)$.
- A1: 0.1308.
:::

:::exercise (6 marks)
In netball practice, Priya scores from each shot with probability 0.7, independently of her other shots. She takes 10 shots.

(a) Find the probability that she scores exactly 8 times. **(2)**

(b) Find the probability that she scores at least 8 times. **(2)**

(c) Find the mean and the variance of the number of times she scores. **(2)**

::solution
Let $S \sim B(10, 0.7)$.

(a) $P(S = 8) = \binom{10}{8}(0.7)^8(0.3)^2 = 45 \times 0.057648 \times 0.09 = \boldsymbol{0.2335}$.
- M1: correct binomial expression.
- A1: 0.2335.

(b) $P(S \ge 8) = 1 - P(S \le 7) = 1 - 0.6172 = \boldsymbol{0.3828}$.
(Or $P(S=8)+P(S=9)+P(S=10) = 0.2335 + 0.1211 + 0.0282$.)
- M1: $1 - P(S \le 7)$ or sum of three correct terms.
- A1: 0.3828.

(c) Mean $= 10 \times 0.7 = \boldsymbol{7}$; variance $= 10 \times 0.7 \times 0.3 = \boldsymbol{2.1}$.
- B1: mean 7.
- B1: variance 2.1.
:::

:::exercise (6 marks)
The random variable $X \sim B(n, p)$ has mean 6 and variance 4.2.

(a) Find the values of $n$ and $p$. **(4)**

(b) Find $P(X = 6)$. **(2)**

::solution
(a) $np = 6$ and $np(1-p) = 4.2$. Dividing, $1 - p = \dfrac{4.2}{6} = 0.7$, so **$p = 0.3$** and $n = \dfrac{6}{0.3} = \boldsymbol{20}$.
- B1: both equations $np = 6$, $np(1-p) = 4.2$.
- M1: dividing (or substituting) to obtain $1 - p$.
- A1: $p = 0.3$.
- A1: $n = 20$.

(b) $X \sim B(20, 0.3)$: $P(X = 6) = \binom{20}{6}(0.3)^6(0.7)^{14} = \boldsymbol{0.1916}$.
- M1: correct expression with their $n$ and $p$.
- A1: 0.1916.
:::

:::exercise (6 marks)
The probability that a visitor to a museum buys a guidebook is 0.12, independently of other visitors.

(a) Find the probability that, of 20 randomly chosen visitors, exactly 3 buy a guidebook. **(2)**

(b) Find the smallest number of visitors needed so that the probability that at least one of them buys a guidebook is greater than 0.95. **(4)**

::solution
(a) $G \sim B(20, 0.12)$: $P(G = 3) = \binom{20}{3}(0.12)^3(0.88)^{17} = \boldsymbol{0.2242}$.
- M1: correct binomial expression.
- A1: 0.2242.

(b) With $n$ visitors, $P(\text{at least one}) = 1 - 0.88^n > 0.95$, so $0.88^n < 0.05$.
$n > \dfrac{\ln 0.05}{\ln 0.88} = 23.43\ldots$ (inequality reverses because $\ln 0.88 < 0$).
Check: $0.88^{23} = 0.0529 > 0.05$, $0.88^{24} = 0.0465 < 0.05$. So **24 visitors**.
- M1: $1 - 0.88^n$ seen.
- M1: $0.88^n < 0.05$ (or $1 - 0.88^n > 0.95$).
- dM1: solving using logs, or trying values either side of the answer.
- A1: 24.
:::

:::exercise (7 marks)
The random variable $X \sim B(9, p)$, where $0 < p < 1$. It is given that $P(X = 1) = P(X = 2)$.

(a) Show that $p = 0.2$. **(4)**

(b) Find $P(X \ge 3)$. **(2)**

(c) Write down $E(X)$. **(1)**

::solution
(a) $P(X = 1) = 9p(1-p)^8$ and $P(X = 2) = 36p^2(1-p)^7$.
Setting equal: $9p(1-p)^8 = 36p^2(1-p)^7$. Since $p \ne 0$ and $p \ne 1$, divide by $9p(1-p)^7$: $1 - p = 4p$, so $5p = 1$ and $p = 0.2$. ✔
- M1: correct expression for either probability.
- A1: both expressions correct and set equal.
- M1: cancelling common factors $p(1-p)^7$ to get a linear equation.
- A1: $p = 0.2$ with no errors seen (given answer).

(b) $X \sim B(9, 0.2)$: $P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.7382 = \boldsymbol{0.2618}$.
- M1: $1 - P(X \le 2)$.
- A1: 0.2618.

(c) $E(X) = 9 \times 0.2 = \boldsymbol{1.8}$.
- B1: 1.8.
:::

:::exercise (7 marks)
A teacher models the number of students, $L$, in a class of 30 who arrive late on a Monday morning as $L \sim B(30, 0.1)$.

(a) Give two reasons why this binomial model might not be suitable. **(2)**

(b) Using the model, find
 (i) $P(L \le 2)$ **(1)**
 (ii) the probability that more than 5 students arrive late. **(2)**

(c) Find the smallest value of $k$ such that $P(L > k) < 0.05$. **(2)**

::solution
(a) Any two sensible reasons in context, for example: students may travel together (for example siblings, or friends on the same bus), so lateness is not independent; the probability of being late is not the same for every student (some live further away); a problem such as bad weather or a train delay would affect many students at once.
- B1 B1: two different reasons in context.

(b)(i) $P(L \le 2) = \boldsymbol{0.4114}$.
- B1: 0.4114.

(b)(ii) $P(L > 5) = 1 - P(L \le 5) = 1 - 0.9268 = \boldsymbol{0.0732}$.
- M1: $1 - P(L \le 5)$.
- A1: 0.0732.

(c) $P(L > 5) = 0.0732 > 0.05$ but $P(L > 6) = 1 - P(L \le 6) = 1 - 0.9742 = 0.0258 < 0.05$. So **$k = 6$**.
- M1: considering $1 - P(L \le k)$ for at least two values, including $k=6$ or $k=5$.
- A1: $k = 6$.
:::

:::exercise (8 marks)
The probability that the 07:40 bus is late on a working day is 0.2, independently of other days. A working week has 5 days.

(a) Find the probability that the bus is late on exactly 2 days in a working week. **(2)**

(b) Find the probability that, in 20 working days, the bus is late on more than 5 days. **(2)**

A "bad week" is a working week in which the bus is late on at least 2 days.

(c) Find the probability that exactly 2 of the next 6 working weeks are bad weeks. **(4)**

::solution
(a) $W \sim B(5, 0.2)$: $P(W = 2) = \binom{5}{2}(0.2)^2(0.8)^3 = 10 \times 0.04 \times 0.512 = \boldsymbol{0.2048}$.
- M1: correct binomial expression.
- A1: 0.2048.

(b) $T \sim B(20, 0.2)$: $P(T > 5) = 1 - P(T \le 5) = 1 - 0.8042 = \boldsymbol{0.1958}$.
- M1: $B(20, 0.2)$ and $1 - P(T \le 5)$.
- A1: 0.1958.

(c) $P(\text{bad week}) = P(W \ge 2) = 1 - P(W \le 1) = 1 - 0.7373 = 0.2627$.
Let $B \sim B(6, 0.2627)$: $P(B = 2) = \binom{6}{2}(0.2627)^2(0.7373)^4 = 15 \times 0.069011 \times 0.295513 = \boldsymbol{0.306}$ (3 s.f.).
- M1: $1 - P(W \le 1)$ for a bad week.
- A1: 0.2627 (or better).
- M1: $\binom{6}{2}p^2(1-p)^4$ with their $p$.
- A1: 0.306 (accept 0.3059).
:::

:::exercise (10 marks)
A factory makes phone screens. Each screen is defective with probability 0.05, independently of other screens. Screens are packed in boxes of 30.

(a) Find the probability that a box contains no defective screens. **(1)**

(b) Find the probability that a box contains more than 2 defective screens. **(2)**

(c) Find the mean and the standard deviation of the number of defective screens in a box. **(2)**

A retailer returns any box that contains more than 2 defective screens. The retailer receives 10 boxes.

(d) Find the probability that at least 2 of the boxes are returned. **(3)**

(e) The screens in a box are all made in the same production run. Explain why this may make the binomial model unreliable. **(2)**

::solution
Let $X \sim B(30, 0.05)$.

(a) $P(X = 0) = 0.95^{30} = \boldsymbol{0.2146}$.
- B1: 0.2146.

(b) $P(X > 2) = 1 - P(X \le 2) = 1 - 0.8122 = \boldsymbol{0.1878}$.
- M1: $1 - P(X \le 2)$.
- A1: 0.1878.

(c) Mean $= 30 \times 0.05 = \boldsymbol{1.5}$; s.d. $= \sqrt{30 \times 0.05 \times 0.95} = \sqrt{1.425} = \boldsymbol{1.19}$ (3 s.f.).
- B1: mean 1.5.
- B1: s.d. 1.19.

(d) Let $R \sim B(10, 0.1878)$ be the number of boxes returned.
$P(R \ge 2) = 1 - P(R \le 1) = 1 - \left[(0.8122)^{10} + 10(0.1878)(0.8122)^9\right] = 1 - (0.1249 + 0.2888) = \boldsymbol{0.586}$ (3 s.f.).
- M1: $B(10, \text{their (b)})$.
- M1: $1 - [P(R=0) + P(R=1)]$.
- A1: 0.586 (accept 0.5862–0.5863).

(e) A fault in the production run (for example a badly set machine) would affect many screens in the same box, so whether one screen is defective is not independent of whether another is; also the probability of a defect may not be 0.05 for every run.
- B1: identifies independence (or constant probability) as the condition at risk.
- B1: explanation in context (screens from the same run share causes of faults).
:::

:::exercise (11 marks)
A multiple-choice quiz has 20 questions, each with 4 options, exactly one of which is correct. A student who does not know any answers guesses every question at random. Let $X$ be the number of questions this student answers correctly.

(a) Explain why $X$ can be modelled by a binomial distribution, and state its parameters. **(2)**

(b) Find $P(X = 5)$. **(2)**

The quiz setter wants the pass mark $k$ to be such that the probability of a student who guesses every answer reaching $k$ or more correct answers is less than 1%.

(c) Find the smallest possible value of $k$. **(3)**

A second student knows the correct answers to 8 of the questions and guesses the other 12 at random.

(d) Find the probability that this student gets at least 12 questions correct in total. **(2)**

(e) Find the expected total number of correct answers for this student, and the variance of this total. **(2)**

::solution
(a) There is a fixed number (20) of questions, each answered correctly or not, guesses are independent of each other and the probability of a correct guess is $\frac14$ for every question. So $X \sim B(20, 0.25)$.
- B1: reasons in context (at least independence and constant probability).
- B1: $n = 20$, $p = 0.25$.

(b) $P(X = 5) = \binom{20}{5}(0.25)^5(0.75)^{15} = \boldsymbol{0.2023}$.
- M1: correct expression.
- A1: 0.2023.

(c) Need $P(X \ge k) < 0.01$.
$P(X \ge 10) = 1 - P(X \le 9) = 1 - 0.9861 = 0.0139 > 0.01$.
$P(X \ge 11) = 1 - P(X \le 10) = 1 - 0.9961 = 0.0039 < 0.01$.
So the smallest pass mark is **$k = 11$**.
- M1: using $1 - P(X \le k-1)$.
- A1: both probabilities 0.0139 and 0.0039 seen (or equivalent cumulative values 0.9861 and 0.9961).
- A1: $k = 11$.

(d) Let $Y \sim B(12, 0.25)$ be the number of correct guesses. Total $= 8 + Y \ge 12 \iff Y \ge 4$.
$P(Y \ge 4) = 1 - P(Y \le 3) = 1 - 0.6488 = \boldsymbol{0.3512}$.
- M1: $Y \sim B(12, 0.25)$ and $P(Y \ge 4)$.
- A1: 0.3512.

(e) $E(8 + Y) = 8 + 12 \times 0.25 = \boldsymbol{11}$; $\operatorname{Var}(8 + Y) = \operatorname{Var}(Y) = 12 \times 0.25 \times 0.75 = \boldsymbol{2.25}$.
- B1: 11.
- B1: 2.25.
:::

:::exercise (12 marks)
A biologist is studying frogs in a large wetland. A proportion $p$ of the frogs carry a genetic marker. In a random sample of 15 frogs, the probability that none carries the marker is 0.0352 (to 4 d.p.).

(a) Show that $p = 0.2$, correct to 1 decimal place. **(3)**

Use $p = 0.2$ for the rest of the question. Let $X$ be the number of frogs carrying the marker in a sample of 15.

(b) Find $P(X \ge 4)$. **(2)**

The biologist takes a random sample of 15 frogs from each of 8 different ponds.

(c) Find the probability that exactly 3 of the 8 samples contain at least 4 frogs carrying the marker. **(3)**

(d) (i) Find the mean and the standard deviation of $X$. **(2)**
 (ii) Find the probability that $X$ lies within one standard deviation of its mean. **(2)**

::solution
(a) $P(X = 0) = (1-p)^{15} = 0.0352$, so $1 - p = 0.0352^{1/15}$.
$\ln(1-p) = \dfrac{\ln 0.0352}{15} = \dfrac{-3.3467}{15} = -0.22311$, so $1 - p = 0.80000$, giving $p = 0.200$, i.e. $p = 0.2$ to 1 d.p. ✔
(Alternatively, verify: $0.8^{15} = 0.03518 = 0.0352$ to 4 d.p.)
- M1: $(1-p)^{15} = 0.0352$.
- M1: taking the 15th root or logs correctly.
- A1: $p = 0.2$ with working shown (given answer).

(b) $X \sim B(15, 0.2)$: $P(X \ge 4) = 1 - P(X \le 3) = 1 - 0.6482 = \boldsymbol{0.3518}$.
- M1: $1 - P(X \le 3)$.
- A1: 0.3518.

(c) Let $M \sim B(8, 0.3518)$ be the number of ponds whose sample has at least 4 marked frogs.
$P(M = 3) = \binom{8}{3}(0.3518)^3(0.6482)^5 = 56 \times 0.043540 \times 0.114431 = \boldsymbol{0.279}$ (3 s.f.).
- M1: $B(8, \text{their (b)})$.
- M1: $\binom{8}{3}p^3(1-p)^5$.
- A1: 0.279.

(d)(i) Mean $= 15 \times 0.2 = \boldsymbol{3}$; s.d. $= \sqrt{15 \times 0.2 \times 0.8} = \sqrt{2.4} = \boldsymbol{1.55}$ (3 s.f.).
- B1: mean 3.
- B1: s.d. 1.55.

(d)(ii) Mean $\pm$ s.d. gives $1.45 < X < 4.55$, so $X \in \{2, 3, 4\}$.
$P(2 \le X \le 4) = P(X \le 4) - P(X \le 1) = 0.8358 - 0.1671 = \boldsymbol{0.6686}$.
- M1: identifying the values 2, 3, 4 and using $P(X \le 4) - P(X \le 1)$.
- A1: 0.6686.
:::

</div>
