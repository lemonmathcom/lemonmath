---
title: A-level Thống kê 3: biến ngẫu nhiên rời rạc
description: "Gói luyện A-level, bảng phân bố, kì vọng, phương sai: ý chính, ví dụ mẫu và câu hỏi kèm lời giải, thang điểm M, A, B."
minutes: 70
type: pack
textlang: en
---

Mọi câu ở đây bắt đầu từ một bảng phân bố. Bạn kiểm tổng xác suất bằng 1 trước, nhiều lỗi sẽ lộ ra ngay.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, đúng ngôn ngữ bạn sẽ gặp khi đi thi. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Probability distributions of discrete random variables, cumulative distribution functions, expectation and variance, the rules for $E(aX+b)$ and $\text{Var}(aX+b)$, and the discrete uniform distribution.

## Key ideas

**Discrete random variable** A variable $X$ that takes a countable set of values $x_1, x_2, \ldots$, each with a probability. Its **probability distribution** can be a table or a probability function $P(X = x) = \ldots$.
- Every probability satisfies $0 \le P(X = x) \le 1$, and $\displaystyle\sum_{\text{all } x} P(X = x) = 1$. Use the sum to find unknown constants.

**Cumulative distribution function**
$$F(x_0) = P(X \le x_0) = \sum_{x \le x_0} P(X = x).$$
- $F$ never decreases and the last value is 1.
- To recover the distribution: $P(X = x) = F(x) - F(\text{previous value})$.
- Useful conversions for integer-valued $X$: $P(X < 4) = P(X \le 3) = F(3)$; $P(X \ge 4) = 1 - F(3)$; $P(2 < X \le 5) = F(5) - F(2)$.

**Expectation (mean)**
$$E(X) = \mu = \sum x\,P(X = x), \qquad E(X^2) = \sum x^2\,P(X = x), \qquad E(g(X)) = \sum g(x)\,P(X = x).$$

**Variance**
$$\text{Var}(X) = \sigma^2 = E(X^2) - [E(X)]^2 .$$
The standard deviation is $\sqrt{\text{Var}(X)}$. Variance is never negative.

**Linear functions of $X$** For constants $a$ and $b$:
$$E(aX + b) = aE(X) + b, \qquad \text{Var}(aX + b) = a^2\,\text{Var}(X).$$
Adding $b$ shifts the distribution but does not change its spread; multiplying by $a$ multiplies the variance by $a^2$ (so $\text{Var}(-X) = \text{Var}(X)$).

**Discrete uniform distribution** If $X$ takes the values $1, 2, \ldots, n$, each with probability $\tfrac{1}{n}$:
$$E(X) = \frac{n+1}{2}, \qquad \text{Var}(X) = \frac{n^2 - 1}{12}.$$
For values that are equally spaced but do not start at 1 (e.g. $2, 4, \ldots, 2n$), write them as a linear function of a standard uniform variable and use the rules above. Model assumption: each outcome equally likely (fair spinner, fair dice, random number generator).

**Writing answers** Show the sum (e.g. $1(0.2) + 2(0.3) + \ldots$) before the result, give exact values where they are simple, and otherwise 3 s.f. When asked to "show" a result, every step must be visible.

## Worked examples

:::example
The discrete random variable $X$ has probability function
$$P(X = x) = k(x + 1), \qquad x = 0, 1, 2, 3 .$$

(a) Find the value of $k$. (2)

(b) Find $E(X)$. (2)

(c) Find $\text{Var}(X)$. (3)

(d) Find $E(5 - 2X)$ and $\text{Var}(5 - 2X)$. (2)

**Solution**

(a) $k(1 + 2 + 3 + 4) = 1 \Rightarrow 10k = 1 \Rightarrow k = 0.1$.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(X = x)$ | 0.1 | 0.2 | 0.3 | 0.4 |

(b) $E(X) = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = 2$.

(c) $E(X^2) = 0 + 1(0.2) + 4(0.3) + 9(0.4) = 5$. $\text{Var}(X) = 5 - 2^2 = 1$.

(d) $E(5 - 2X) = 5 - 2(2) = 1$. $\text{Var}(5 - 2X) = (-2)^2(1) = 4$.

**Mark scheme**
- (a) M1 sums $k(x+1)$ over all four values and sets equal to 1; A1 $k = 0.1$.
- (b) M1 $\sum x\,P(X=x)$; A1 2.
- (c) M1 $\sum x^2\,P(X=x)$; M1 $E(X^2) - [E(X)]^2$; A1 1.
- (d) B1 $E(5-2X) = 1$; B1 $\text{Var}(5-2X) = 4$.

**Answers: (a) $k = 0.1$; (b) 2; (c) 1; (d) 1 and 4**
:::

:::example
The discrete random variable $X$ has the distribution below, where $a$ and $b$ are constants.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $P(X = x)$ | 0.1 | $a$ | 0.3 | $b$ | 0.15 |

Given that $E(X) = 3.05$:

(a) find the values of $a$ and $b$, (4)

(b) find $\text{Var}(X)$, (3)

(c) find $E(4X - 3)$ and $\text{Var}(4X - 3)$. (3)

**Solution**

(a) Sum of probabilities: $0.1 + a + 0.3 + b + 0.15 = 1 \Rightarrow a + b = 0.45$.
Mean: $0.1 + 2a + 0.9 + 4b + 0.75 = 3.05 \Rightarrow 2a + 4b = 1.3 \Rightarrow a + 2b = 0.65$.
Subtracting: $b = 0.2$, so $a = 0.25$.

(b) $E(X^2) = 1(0.1) + 4(0.25) + 9(0.3) + 16(0.2) + 25(0.15) = 0.1 + 1 + 2.7 + 3.2 + 3.75 = 10.75$.
$\text{Var}(X) = 10.75 - 3.05^2 = 10.75 - 9.3025 = 1.4475 = 1.45$ (3 s.f.).

(c) $E(4X - 3) = 4(3.05) - 3 = 9.2$. $\text{Var}(4X - 3) = 16(1.4475) = 23.16 = 23.2$ (3 s.f.).

**Mark scheme**
- (a) B1 $a + b = 0.45$; M1 forms $\sum x\,P(X=x) = 3.05$; M1 solves simultaneously; A1 $a = 0.25$, $b = 0.2$.
- (b) M1 $\sum x^2 P(X=x)$; M1 subtracts $3.05^2$; A1 1.4475 (accept 1.45).
- (c) B1 9.2; M1 $4^2\times\text{Var}(X)$; A1 23.2.

**Answers: (a) $a = 0.25$, $b = 0.2$; (b) 1.45; (c) 9.2 and 23.2**
:::

:::example
The discrete random variable $X$ takes the values 1, 2 and 3 and has cumulative distribution function
$$F(x) = \frac{(x + k)^2}{25}, \qquad x = 1, 2, 3,$$
where $k$ is a positive constant.

(a) Find $k$. (2)

(b) Find the probability distribution of $X$. (2)

(c) Find $E(X)$. (1)

(d) A fair spinner is numbered 1 to 8, and $Y$ is the score when it is spun once. Find $E(Y)$, $\text{Var}(Y)$ and $P(Y \ge 6)$. (3)

**Solution**

(a) $F(3) = 1$: $(3 + k)^2 = 25 \Rightarrow 3 + k = 5$ (taking $k > 0$), so $k = 2$.

(b) $F(1) = \frac{9}{25}$, $F(2) = \frac{16}{25}$, $F(3) = 1$.
$P(X = 1) = \frac{9}{25}$, $P(X = 2) = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$, $P(X = 3) = 1 - \frac{16}{25} = \frac{9}{25}$.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $P(X = x)$ | $\frac{9}{25}$ | $\frac{7}{25}$ | $\frac{9}{25}$ |

(c) The distribution is symmetric about 2, so $E(X) = 2$. (Check: $\frac{9 + 14 + 27}{25} = 2$.)

(d) $Y$ is discrete uniform on $1, \ldots, 8$: $E(Y) = \frac{8 + 1}{2} = 4.5$, $\text{Var}(Y) = \frac{8^2 - 1}{12} = 5.25$, $P(Y \ge 6) = \frac{3}{8}$.

**Mark scheme**
- (a) M1 sets $F(3) = 1$; A1 $k = 2$ (rejecting $k = -8$).
- (b) M1 subtracts consecutive values of $F$; A1 all three probabilities correct.
- (c) B1 2.
- (d) B1 4.5; B1 5.25; B1 $\frac{3}{8}$.

**Answers: (a) $k = 2$; (b) $\frac{9}{25}, \frac{7}{25}, \frac{9}{25}$; (c) 2; (d) 4.5, 5.25, $\frac{3}{8}$**
:::

## Common mistakes

:::warning
- Writing $\text{Var}(aX + b) = a\,\text{Var}(X) + b$: the constant $b$ disappears and $a$ is **squared**.
- Using $E(X^2) = [E(X)]^2$, or forgetting to subtract $[E(X)]^2$ when finding the variance.
- Confusing $F(x)$ with $P(X = x)$: subtract consecutive cumulative values to get individual probabilities.
- Mishandling strict inequalities for integer values: $P(X < 3) = P(X \le 2)$ and $P(X > 3) = 1 - P(X \le 3)$.
- Applying $\frac{n+1}{2}$ and $\frac{n^2-1}{12}$ to a uniform distribution that does not run $1, 2, \ldots, n$ without first writing it as $aX + b$.
:::

## Practice questions

:::exercise (4 marks)
The discrete random variable $X$ has the distribution below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X = x)$ | 0.15 | 0.25 | $k$ | 0.2 | 0.1 |

(a) Find $k$. (1)

(b) Find $P(X \ge 2)$. (1)

(c) Find $P(1 < X \le 3)$. (1)

(d) State the mode of $X$. (1)

::solution
(a) $0.15 + 0.25 + k + 0.2 + 0.1 = 1 \Rightarrow k = 0.3$.

(b) $P(X \ge 2) = 0.3 + 0.2 + 0.1 = 0.6$.

(c) $P(1 < X \le 3) = P(X = 2) + P(X = 3) = 0.3 + 0.2 = 0.5$.

(d) Mode $= 2$ (highest probability, 0.3).

**Mark scheme**

- (a) B1 0.3.
- (b) B1ft 0.6.
- (c) B1ft 0.5.
- (d) B1 2.

**Answers: (a) 0.3; (b) 0.6; (c) 0.5; (d) 2**
:::

:::exercise (5 marks)
The discrete random variable $X$ has probability function $P(X = x) = kx$ for $x = 2, 3, 4, 5$.

(a) Show that $k = \dfrac{1}{14}$. (2)

(b) Find $E(X)$, giving your answer as an exact fraction. (3)

::solution
(a) $k(2 + 3 + 4 + 5) = 1 \Rightarrow 14k = 1 \Rightarrow k = \dfrac{1}{14}$.

(b) $E(X) = \dfrac{2(2) + 3(3) + 4(4) + 5(5)}{14} = \dfrac{4 + 9 + 16 + 25}{14} = \dfrac{54}{14} = \dfrac{27}{7}$ ($\approx 3.86$).

**Mark scheme**

- (a) M1 $k(2+3+4+5) = 1$; A1 $k = \frac{1}{14}$ (cso).
- (b) M1 $\sum x\cdot kx$; M1 correct numerator 54 seen; A1 $\frac{27}{7}$.

**Answers: (a) shown; (b) $\frac{27}{7}$**
:::

:::exercise (5 marks)
A card is taken at random from ten cards numbered 1 to 10, and $X$ is the number on the card.

(a) Write down the name of the distribution of $X$, and find $E(X)$ and $\text{Var}(X)$. (3)

(b) Find $P(|X - 5.5| < 2)$. (2)

::solution
(a) $X$ has a **discrete uniform** distribution on $1, \ldots, 10$.
$E(X) = \dfrac{10 + 1}{2} = 5.5$, $\text{Var}(X) = \dfrac{10^2 - 1}{12} = \dfrac{99}{12} = 8.25$.

(b) $|X - 5.5| < 2 \iff 3.5 < X < 7.5 \iff X \in \{4, 5, 6, 7\}$, so the probability is $\dfrac{4}{10} = 0.4$.

**Mark scheme**

- (a) B1 discrete uniform; B1 5.5; B1 8.25.
- (b) M1 identifies the values 4, 5, 6, 7; A1 0.4.

**Answers: (a) discrete uniform, 5.5, 8.25; (b) 0.4**
:::

:::exercise (6 marks)
The random variable $X$ has $E(X) = 2.4$ and $\text{Var}(X) = 1.6$.

(a) Find $E(5X + 3)$. (1)

(b) Find $\text{Var}(5X + 3)$. (2)

(c) Find $E(X^2)$. (1)

(d) Find $E(4 - 2X)$ and $\text{Var}(4 - 2X)$. (2)

::solution
(a) $E(5X + 3) = 5(2.4) + 3 = 15$.

(b) $\text{Var}(5X + 3) = 5^2(1.6) = 40$.

(c) $E(X^2) = \text{Var}(X) + [E(X)]^2 = 1.6 + 5.76 = 7.36$.

(d) $E(4 - 2X) = 4 - 2(2.4) = -0.8$. $\text{Var}(4 - 2X) = (-2)^2(1.6) = 6.4$.

**Mark scheme**

- (a) B1 15.
- (b) M1 $25\times 1.6$; A1 40.
- (c) B1 7.36.
- (d) B1 $-0.8$; B1 6.4.

**Answers: (a) 15; (b) 40; (c) 7.36; (d) −0.8 and 6.4**
:::

:::exercise (6 marks)
The discrete random variable $X$ takes the values 1, 2, 3, 4 and has cumulative distribution function
$$F(x) = \frac{x^2 + kx}{40}, \qquad x = 1, 2, 3, 4 .$$

(a) Find the value of $k$. (2)

(b) Find the probability distribution of $X$. (3)

(c) Find $P(X \ge 3)$. (1)

::solution
(a) $F(4) = 1$: $\dfrac{16 + 4k}{40} = 1 \Rightarrow 4k = 24 \Rightarrow k = 6$.

(b) $F(1) = \frac{7}{40}$, $F(2) = \frac{16}{40}$, $F(3) = \frac{27}{40}$, $F(4) = 1$.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $P(X = x)$ | $\frac{7}{40}$ | $\frac{9}{40}$ | $\frac{11}{40}$ | $\frac{13}{40}$ |

(c) $P(X \ge 3) = 1 - F(2) = 1 - \frac{16}{40} = \frac{24}{40} = 0.6$.

**Mark scheme**

- (a) M1 sets $F(4) = 1$; A1 $k = 6$.
- (b) M1 evaluates $F(1)$, $F(2)$, $F(3)$ with their $k$; M1 subtracts consecutive values; A1 all four correct.
- (c) B1 0.6.

**Answers: (a) $k = 6$; (b) $\frac{7}{40}, \frac{9}{40}, \frac{11}{40}, \frac{13}{40}$; (c) 0.6**
:::

:::exercise (7 marks)
The discrete random variable $X$ has the distribution below, where $a$ and $b$ are constants.

| $x$ | $-1$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| $P(X = x)$ | $a$ | 0.2 | $b$ | 0.25 | 0.1 |

Given that $E(X) = 0.95$:

(a) find $a$ and $b$, (4)

(b) find $\text{Var}(X)$. (3)

::solution
(a) Sum: $a + 0.2 + b + 0.25 + 0.1 = 1 \Rightarrow a + b = 0.45$.
Mean: $-a + 0 + b + 0.5 + 0.3 = 0.95 \Rightarrow b - a = 0.15$.
Adding: $2b = 0.6$, so $b = 0.3$ and $a = 0.15$.

(b) $E(X^2) = 1(0.15) + 0 + 1(0.3) + 4(0.25) + 9(0.1) = 0.15 + 0.3 + 1 + 0.9 = 2.35$.
$\text{Var}(X) = 2.35 - 0.95^2 = 2.35 - 0.9025 = 1.4475 = 1.45$ (3 s.f.).

**Mark scheme**

- (a) B1 $a + b = 0.45$; M1 forms $E(X) = 0.95$; M1 solves; A1 $a = 0.15$, $b = 0.3$.
- (b) M1 $\sum x^2 P(X = x)$ (note $(-1)^2 = 1$); M1 subtracts $0.95^2$; A1 1.45 (accept 1.4475).

**Answers: (a) $a = 0.15$, $b = 0.3$; (b) 1.45**
:::

:::exercise (7 marks)
At a school fair, a player pays £1.50 to pick one card at random from a pack of 20. One card is gold and wins £10, four cards are silver and each wins £3, and the rest win nothing. Let $G$ be the player's profit in pounds (winnings minus the £1.50 paid).

(a) Find the probability distribution of $G$. (2)

(b) Find $E(G)$ and interpret its sign. (2)

(c) The organiser keeps the silver prize and the cost the same, but changes the gold prize to £$w$ so that $E(G) = -0.25$. Find $w$. (3)

::solution
(a) Gold: profit $10 - 1.5 = 8.5$ with probability $\frac{1}{20} = 0.05$. Silver: $3 - 1.5 = 1.5$ with probability $\frac{4}{20} = 0.2$. Nothing: $-1.5$ with probability $\frac{15}{20} = 0.75$.

| $g$ | 8.5 | 1.5 | $-1.5$ |
|---|---|---|---|
| $P(G = g)$ | 0.05 | 0.2 | 0.75 |

(b) $E(G) = 8.5(0.05) + 1.5(0.2) - 1.5(0.75) = 0.425 + 0.3 - 1.125 = -0.4$.
The player expects to **lose** 40p per game on average (so the fair makes money).

(c) $0.05(w - 1.5) + 0.3 - 1.125 = -0.25$
$0.05w - 0.075 - 0.825 = -0.25 \Rightarrow 0.05w = 0.65 \Rightarrow w = 13$.

**Mark scheme**

- (a) B1 values 8.5, 1.5, −1.5; B1 probabilities 0.05, 0.2, 0.75.
- (b) M1 $\sum g\,P(G = g)$; A1 $-0.4$ with interpretation (expected loss of 40p).
- (c) M1 forms an equation with $w - 1.5$ as the gold profit; dM1 solves a linear equation; A1 $w = 13$ (£13).

**Answers: (a) table above; (b) −£0.40, an expected loss; (c) £13**
:::

:::exercise (8 marks)
The discrete random variable $X$ takes the values 1, 2 and 3 with $P(X = 1) = P(X = 3) = p$ and $P(X = 2) = q$.

(a) Explain why $E(X) = 2$. (1)

(b) Show that $\text{Var}(X) = 2p$. (3)

(c) Given that $\text{Var}(X) = 0.6$, find $p$ and $q$. (2)

(d) Find $\text{Var}(3X - 1)$. (2)

::solution
(a) The distribution is symmetric about 2 (equal probabilities at 1 and 3), so $E(X) = 2$. (Or: $p + 2q + 3p = 4p + 2q = 2(2p + q) = 2$.)

(b) $2p + q = 1$, so $q = 1 - 2p$.
$E(X^2) = 1(p) + 4q + 9p = 10p + 4(1 - 2p) = 2p + 4$.
$\text{Var}(X) = (2p + 4) - 2^2 = 2p$.

(c) $2p = 0.6 \Rightarrow p = 0.3$, $q = 1 - 0.6 = 0.4$.

(d) $\text{Var}(3X - 1) = 9(0.6) = 5.4$.

**Mark scheme**

- (a) B1 symmetry argument or use of $2p + q = 1$.
- (b) B1 $q = 1 - 2p$; M1 $E(X^2) = p + 4q + 9p$; A1 $\text{Var}(X) = 2p$ (cso).
- (c) B1 $p = 0.3$; B1 $q = 0.4$.
- (d) M1 $3^2\times 0.6$; A1 5.4.

**Answers: (a) symmetry; (b) shown; (c) $p = 0.3$, $q = 0.4$; (d) 5.4**
:::

:::exercise (8 marks)
Two fair four-sided dice, each numbered 1 to 4, are rolled. The random variable $M$ is the larger of the two scores (or the common score if they are equal).

(a) Show that $P(M = 3) = \dfrac{5}{16}$. (2)

(b) Find the probability distribution of $M$. (2)

(c) Find $E(M)$. (2)

(d) Find $\text{Var}(M)$. (2)

::solution
There are 16 equally likely outcomes $(a, b)$.

(a) $M = 3$ when the larger score is 3: $(3,1), (3,2), (3,3), (1,3), (2,3)$ — 5 outcomes, so $P(M = 3) = \frac{5}{16}$.
(Or $P(M \le 3) - P(M \le 2) = \frac{9}{16} - \frac{4}{16}$.)

(b) $P(M \le m) = \left(\frac{m}{4}\right)^2$, so

| $m$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $P(M = m)$ | $\frac{1}{16}$ | $\frac{3}{16}$ | $\frac{5}{16}$ | $\frac{7}{16}$ |

(c) $E(M) = \dfrac{1(1) + 2(3) + 3(5) + 4(7)}{16} = \dfrac{50}{16} = \dfrac{25}{8} = 3.125$.

(d) $E(M^2) = \dfrac{1 + 12 + 45 + 112}{16} = \dfrac{170}{16} = 10.625$.
$\text{Var}(M) = 10.625 - 3.125^2 = 10.625 - 9.765625 = 0.859375 = 0.859$ (3 s.f.).

**Mark scheme**

- (a) M1 lists the outcomes or uses $\frac{9}{16} - \frac{4}{16}$; A1 $\frac{5}{16}$ (cso).
- (b) B1 two further probabilities correct; B1 all four correct.
- (c) M1 $\sum m\,P(M = m)$; A1 3.125.
- (d) M1 $E(M^2) - [E(M)]^2$ with $E(M^2) = 10.625$; A1 0.859 (or $\frac{55}{64}$).

**Answers: (a) shown; (b) $\frac{1}{16}, \frac{3}{16}, \frac{5}{16}, \frac{7}{16}$; (c) 3.125; (d) $\frac{55}{64} = 0.859$**
:::

:::exercise (10 marks)
The discrete random variable $X$ has probability function
$$P(X = x) = \frac{k}{x}, \qquad x = 1, 2, 3, 6 .$$

(a) Show that $k = \dfrac{1}{2}$. (2)

(b) Find $E(X)$. (2)

(c) Find $\text{Var}(X)$. (3)

(d) The random variable $Y = 10 - 3X$. Find $E(Y)$, $\text{Var}(Y)$ and $P(Y > 0)$. (3)

::solution
(a) $k\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{6}\right) = 1 \Rightarrow 2k = 1 \Rightarrow k = \frac{1}{2}$.

| $x$ | 1 | 2 | 3 | 6 |
|---|---|---|---|---|
| $P(X = x)$ | $\frac{1}{2}$ | $\frac{1}{4}$ | $\frac{1}{6}$ | $\frac{1}{12}$ |

(b) $E(X) = \sum x\cdot\frac{k}{x} = 4k = 2$ (each term is $\frac{1}{2}$).

(c) $E(X^2) = \sum x^2\cdot\frac{1}{2x} = \frac{1}{2}(1 + 2 + 3 + 6) = 6$. $\text{Var}(X) = 6 - 2^2 = 2$.

(d) $E(Y) = 10 - 3(2) = 4$. $\text{Var}(Y) = 9(2) = 18$.
$Y > 0 \iff X < \frac{10}{3} \iff X \in \{1, 2, 3\}$, so $P(Y > 0) = 1 - \frac{1}{12} = \frac{11}{12}$.

**Mark scheme**

- (a) M1 sums $\frac{k}{x}$ over the four values; A1 $k = \frac{1}{2}$ (cso).
- (b) M1 $\sum x\,P(X = x)$; A1 2.
- (c) M1 $\sum x^2 P(X = x)$; A1 $E(X^2) = 6$; A1 $\text{Var}(X) = 2$.
- (d) B1 $E(Y) = 4$ and $\text{Var}(Y) = 18$; M1 converts $Y > 0$ to $X \le 3$; A1 $\frac{11}{12}$.

**Answers: (a) shown; (b) 2; (c) 2; (d) 4, 18, $\frac{11}{12}$**
:::

:::exercise (11 marks)
The discrete random variable $X$ has cumulative distribution function given in the table.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.25 | 0.55 | 0.8 | 1 |

(a) Find $P(X = 2)$. (1)

(b) Find the probability distribution of $X$. (2)

(c) Find $E(X)$. (2)

(d) Show that $\text{Var}(X) = 1.51$. (3)

(e) The random variable $Y = aX + b$, where $a$ and $b$ are constants and $a > 0$. Given that $E(Y) = 20$ and $\text{Var}(Y) = 37.75$, find $a$ and $b$. (3)

::solution
(a) $P(X = 2) = F(2) - F(1) = 0.55 - 0.25 = 0.3$.

(b)

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $P(X = x)$ | 0.1 | 0.15 | 0.3 | 0.25 | 0.2 |

(c) $E(X) = 0 + 0.15 + 0.6 + 0.75 + 0.8 = 2.3$.

(d) $E(X^2) = 0 + 0.15 + 4(0.3) + 9(0.25) + 16(0.2) = 0.15 + 1.2 + 2.25 + 3.2 = 6.8$.
$\text{Var}(X) = 6.8 - 2.3^2 = 6.8 - 5.29 = 1.51$.

(e) $\text{Var}(Y) = a^2(1.51) = 37.75 \Rightarrow a^2 = 25 \Rightarrow a = 5$ (since $a > 0$).
$E(Y) = 5(2.3) + b = 20 \Rightarrow b = 8.5$.

**Mark scheme**

- (a) B1 0.3.
- (b) M1 subtracts consecutive $F$ values; A1 all five correct.
- (c) M1 $\sum x\,P(X = x)$; A1 2.3.
- (d) M1 $\sum x^2 P(X = x)$; A1 6.8; A1 $6.8 - 2.3^2 = 1.51$ (cso).
- (e) M1 $a^2\times 1.51 = 37.75$; A1 $a = 5$; A1 $b = 8.5$.

**Answers: (a) 0.3; (b) table above; (c) 2.3; (d) shown; (e) $a = 5$, $b = 8.5$**
:::

:::exercise (12 marks)
A random number generator produces an integer $X$ from $1, 2, \ldots, n$, each equally likely.

(a) Given that $E(X) = 8$, find $n$. (2)

(b) Find $\text{Var}(X)$. (2)

(c) Find the probability that $X$ is a multiple of 4. (2)

(d) A second program outputs $Y = 2X - 1$. Find $E(Y)$ and $\text{Var}(Y)$. (3)

(e) Find $P(Y > 20)$. (1)

(f) The generator produces two independent values $X_1$ and $X_2$. Find $P(X_1 = X_2)$. (2)

::solution
(a) $\dfrac{n + 1}{2} = 8 \Rightarrow n = 15$.

(b) $\text{Var}(X) = \dfrac{15^2 - 1}{12} = \dfrac{224}{12} = \dfrac{56}{3} = 18.7$ (3 s.f.).

(c) Multiples of 4 in $1, \ldots, 15$: 4, 8, 12, so $P = \dfrac{3}{15} = \dfrac{1}{5} = 0.2$.

(d) $E(Y) = 2(8) - 1 = 15$. $\text{Var}(Y) = 2^2\times\dfrac{56}{3} = \dfrac{224}{3} = 74.7$ (3 s.f.).

(e) $2X - 1 > 20 \iff X > 10.5 \iff X \in \{11, \ldots, 15\}$: $P(Y > 20) = \dfrac{5}{15} = \dfrac{1}{3}$.

(f) $P(X_1 = X_2) = \displaystyle\sum_{r=1}^{15} P(X_1 = r)P(X_2 = r) = 15\times\left(\frac{1}{15}\right)^2 = \frac{1}{15}$.

**Mark scheme**

- (a) M1 $\frac{n+1}{2} = 8$; A1 $n = 15$.
- (b) M1 $\frac{n^2 - 1}{12}$ with their $n$; A1 $\frac{56}{3}$ or 18.7.
- (c) M1 identifies 4, 8, 12; A1 0.2.
- (d) B1 $E(Y) = 15$; M1 $4\times\text{Var}(X)$; A1 74.7.
- (e) B1 $\frac{1}{3}$.
- (f) M1 sums $\left(\frac{1}{15}\right)^2$ over 15 values (or argues "the second must match the first"); A1 $\frac{1}{15}$.

**Answers: (a) 15; (b) $\frac{56}{3} = 18.7$; (c) 0.2; (d) 15 and $\frac{224}{3} = 74.7$; (e) $\frac{1}{3}$; (f) $\frac{1}{15}$**
:::

</div>
