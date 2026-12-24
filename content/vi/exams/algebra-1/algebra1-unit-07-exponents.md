---
title: Algebra 1, Unit 7: luỹ thừa và hàm mũ
description: "Algebra 1 kiểu Mỹ, Unit 7, luỹ thừa và hàm mũ: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Từ quy tắc luỹ thừa, unit này đi đến hàm mũ, tăng trưởng và suy giảm. Đây là phần học sớm hơn chương trình Việt Nam.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** The laws of exponents (including zero and negative exponents), scientific notation, exponential growth and decay with $y = a(1 + r)^t$, comparing linear and exponential change, and geometric sequences.

## Key ideas

- **Laws of exponents** (for nonzero bases):
  - Product: $x^a \cdot x^b = x^{a+b}$. Example: $x^2 \cdot x^5 = x^7$.
  - Quotient: $\dfrac{x^a}{x^b} = x^{a-b}$. Example: $\dfrac{y^9}{y^4} = y^5$.
  - Power of a power: $(x^a)^b = x^{ab}$. Example: $(m^3)^2 = m^6$.
  - Power of a product or quotient: $(xy)^a = x^a y^a$, $\left(\dfrac{x}{y}\right)^a = \dfrac{x^a}{y^a}$. Example: $(3k)^2 = 9k^2$.
  - Zero exponent: $x^0 = 1$. Example: $(-12)^0 = 1$.
  - Negative exponent: $x^{-n} = \dfrac{1}{x^n}$. Example: $4^{-2} = \dfrac{1}{16}$, and $\dfrac{1}{x^{-3}} = x^3$.
- **Scientific notation:** $c \times 10^n$ with $1 \le c < 10$ and $n$ an integer. Large numbers have positive $n$ ($72{,}000 = 7.2 \times 10^4$); small numbers have negative $n$ ($0.0031 = 3.1 \times 10^{-3}$). To multiply, multiply the $c$ parts and add the exponents, then adjust so $1 \le c < 10$.
- **Exponential function:** $y = a \cdot b^x$ with $a \ne 0$, $b > 0$, $b \ne 1$. $a$ is the **initial value** ($y$ when $x = 0$); $b$ is the **growth/decay factor**.
  - $b > 1$: exponential **growth**. $0 < b < 1$: exponential **decay**.
- **Percent growth and decay:** $y = a(1 + r)^t$ for growth at rate $r$ per period; $y = a(1 - r)^t$ for decay. Example: 6% growth means factor $1.06$; 15% decay means factor $0.85$.
- **Linear vs exponential:** over equal steps in $x$, a **linear** function adds the same amount (constant difference); an **exponential** function multiplies by the same factor (constant ratio). An increasing exponential function eventually exceeds any increasing linear function.
- **Geometric sequence:** each term is the previous term times a common ratio $r$: $a_n = a_1 \cdot r^{\,n-1}$. Example: $2, 6, 18, 54, \ldots$ has $r = 3$.

## Worked examples

:::example
Simplify $\dfrac{(3x^4y^{-2})^2}{9x^3y^{-5}}$. Write the answer with positive exponents.

**Step 1 (power of a product):** $(3x^4y^{-2})^2 = 3^2 x^{8} y^{-4} = 9x^8y^{-4}$.

**Step 2 (divide coefficients):** $\dfrac{9}{9} = 1$.

**Step 3 (quotient rule):** $x^{8-3} = x^5$ and $y^{-4-(-5)} = y^{1}$.

**Answer:** $x^5y$.
:::

:::example
Compute and write in scientific notation: (a) $(6.4 \times 10^5)(2.5 \times 10^{-8})$; (b) $\dfrac{4.8 \times 10^3}{1.6 \times 10^{-2}}$.

**(a)** Multiply the decimals: $6.4 \times 2.5 = 16$. Add the exponents: $10^{5 + (-8)} = 10^{-3}$. So the product is $16 \times 10^{-3}$. Since $16$ is not between 1 and 10, rewrite $16 = 1.6 \times 10^1$: the answer is $1.6 \times 10^{-2}$.

**(b)** Divide the decimals: $4.8 \div 1.6 = 3$. Subtract the exponents: $10^{3 - (-2)} = 10^5$. The answer is $3 \times 10^5$.
:::

:::example
(a) A town has 2,400 residents, and its population grows 5% per year. Estimate the population after 3 years.
(b) A used car is worth \$18,000 and loses 12% of its value each year. Write a model and find its value after 2 years.

**(a)** Growth factor $1 + 0.05 = 1.05$. $P = 2400(1.05)^3 = 2400(1.157625) = 2778.3$. About **2,778 residents**.

**(b)** Decay factor $1 - 0.12 = 0.88$. Model: $V = 18000(0.88)^t$. After 2 years: $V = 18000(0.7744) = 13{,}939.20$. The car is worth **\$13,939.20**.
:::

:::example
(a) Decide whether each table is linear or exponential.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 4 | 10 | 16 | 22 |
| $g(x)$ | 4 | 10 | 25 | 62.5 |

(b) Find the 7th term of the geometric sequence $5, 15, 45, \ldots$

**(a)** $f$: differences are $6, 6, 6$ (constant), so $f$ is **linear**: $f(x) = 6x + 4$. $g$: ratios are $\frac{10}{4} = 2.5$, $\frac{25}{10} = 2.5$, $\frac{62.5}{25} = 2.5$ (constant), so $g$ is **exponential**: $g(x) = 4(2.5)^x$.

**(b)** $a_1 = 5$, $r = \frac{15}{5} = 3$. $a_7 = 5 \cdot 3^{6} = 5 \cdot 729 = 3645$.
:::

## Common mistakes

:::warning
- Multiplying exponents when you should add them: $x^3 \cdot x^4 = x^7$, not $x^{12}$.
- Thinking a negative exponent makes a number negative: $2^{-3} = \frac{1}{8}$, not $-8$ or $-6$.
- Forgetting to raise the coefficient to the power: $(2x^3)^4 = 16x^{12}$, not $2x^{12}$ or $8x^{12}$.
- Using $r$ instead of $1 + r$ (or $1 - r$) as the factor: 4% decay uses $0.96$, not $0.04$ or $1.04$.
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc NB
Which expression is equivalent to $x^5 \cdot x^3$?
A. $x^8$
B. $x^{15}$
C. $x^2$
D. $2x^8$
::key A
Add the exponents: $x^{5+3} = x^8$. Choice B multiplies the exponents.

::mc TH
What is the value of $7^0 + 2^{-1}$?
A. $\frac{1}{2}$
B. $\frac{15}{2}$
C. $\frac{3}{2}$
D. $-1$
::key C
$7^0 = 1$ and $2^{-1} = \frac{1}{2}$, so the sum is $\frac{3}{2}$. Choice A treats $7^0$ as 0; B treats it as 7.

::mc NB
Which expression is equivalent to $(y^4)^3$?
A. $y^7$
B. $y^{12}$
C. $y^{64}$
D. $3y^4$
::key B
Multiply the exponents: $y^{4 \cdot 3} = y^{12}$. Choice A adds them.

::mc NB
How is $0.00052$ written in scientific notation?
A. $5.2 \times 10^{-3}$
B. $5.2 \times 10^{4}$
C. $5.2 \times 10^{-5}$
D. $5.2 \times 10^{-4}$
::key D
Move the decimal 4 places right to get $5.2$, so the exponent is $-4$. Choice C counts 5 places.

::mc TH
Which function represents exponential decay?
A. $y = 3(1.2)^x$
B. $y = 5(0.7)^x$
C. $y = 0.8(2)^x$
D. $y = -4x + 9$
::key B
The factor $0.7$ is between 0 and 1, so it is decay. A and C have factors greater than 1 (growth); D is linear.

::mc TH
What is the value of $2^{-3}$?
A. $\frac{1}{8}$
B. $-8$
C. $-6$
D. $\frac{1}{6}$
::key A
$2^{-3} = \frac{1}{2^3} = \frac{1}{8}$. C multiplies $2 \times (-3)$; B makes the result negative.

::mc NB
What is the initial value of the function $y = 250(1.04)^t$?
A. $1.04$
B. $4$
C. $250$
D. $260$
::key C
At $t = 0$, $y = 250(1.04)^0 = 250$. Choice A is the growth factor.

::mc TH
What is the common ratio of the geometric sequence $3, 12, 48, 192, \ldots$?
A. $9$
B. $36$
C. $3$
D. $4$
::key D
$12 \div 3 = 4$ (and $48 \div 12 = 4$). Choice A (9) is the difference of the first two terms.

::mc TH
Which expression is equivalent to $\dfrac{12a^7b^2}{4a^2b^5}$?
A. $3a^5b^3$
B. $8a^5b^3$
C. $\dfrac{3a^5}{b^3}$
D. $\dfrac{3}{a^5b^3}$
::key C
$\frac{12}{4} = 3$, $a^{7-2} = a^5$, $b^{2-5} = b^{-3} = \frac{1}{b^3}$. Choice A ignores the negative sign of the $b$ exponent.

::mc TH
Which expression is equivalent to $(2x^3)^4$?
A. $8x^{12}$
B. $16x^{12}$
C. $16x^7$
D. $2x^{12}$
::key B
$2^4 x^{3 \cdot 4} = 16x^{12}$. Choice A uses $2 \times 4 = 8$; D forgets to raise 2 to the 4th power.

::mc TH
What is $(4 \times 10^6)(3.5 \times 10^{-2})$ written in scientific notation?
A. $7.5 \times 10^4$
B. $1.4 \times 10^4$
C. $14 \times 10^{-12}$
D. $1.4 \times 10^5$
::key D
$4 \times 3.5 = 14$ and $10^{6 + (-2)} = 10^4$, so $14 \times 10^4 = 1.4 \times 10^5$. Choice B forgets to adjust the exponent when changing 14 to 1.4.

::mc VD
Nadia puts \$800 in a savings account that earns 3% interest compounded once a year. Which expression gives the balance, in dollars, after 6 years?
A. $800(1.03)^6$
B. $800(0.97)^6$
C. $800(1.3)^6$
D. $800 + 0.03(6)$
::key A
3% growth means factor $1.03$, applied 6 times. B is decay; C uses 30%.

::mc VD
A town has 15,000 residents, and its population decreases by 4% each year. What will the population be after 2 years?
A. 13,800
B. 13,824
C. 14,400
D. 16,224
::key B
$15000(0.96)^2 = 15000(0.9216) = 13{,}824$. Choice A subtracts 600 people twice (linear thinking); D uses growth $1.04$.

::mc TH
Which statement best describes the relationship in the table?

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $y$ | 6 | 9 | 13.5 | 20.25 |
A. Linear, with a rate of change of 3
B. Exponential, with a growth factor of 3
C. Exponential, with a growth factor of 1.5
D. Linear, with a rate of change of 1.5
::key C
Ratios: $\frac{9}{6} = \frac{13.5}{9} = \frac{20.25}{13.5} = 1.5$. The differences ($3, 4.5, 6.75$) are not constant, so it is not linear.

::mc VD
Which expression is equivalent to $\dfrac{x^{-2}y^3}{x^4y^{-1}}$ for nonzero $x$ and $y$?
A. $\dfrac{y^4}{x^6}$
B. $\dfrac{y^2}{x^2}$
C. $x^2y^4$
D. $\dfrac{y^4}{x^2}$
::key A
$x^{-2-4} = x^{-6}$ and $y^{3-(-1)} = y^4$, giving $\frac{y^4}{x^6}$. Choice D gets $y^4$ right but ignores the $x^4$ in the denominator.

::mc VD
A geometric sequence has first term $2$ and common ratio $-3$. What is the 6th term?
A. $-1458$
B. $486$
C. $1458$
D. $-486$
::key D
$a_6 = 2(-3)^{5} = 2(-243) = -486$. Choice B forgets the sign (odd power of a negative is negative); C uses the exponent 6.

::mc VD
If $9^x = 27^{x-1}$, what is the value of $x$?
A. $1$
B. $3$
C. $-3$
D. $\frac{3}{5}$
::key B
$9^x = 3^{2x}$ and $27^{x-1} = 3^{3x-3}$. So $2x = 3x - 3$ and $x = 3$.

::mc VD
Two investments each start at \$500. Investment A grows by \$60 every year. Investment B grows by 8% every year (compounded yearly). After how many whole years is Investment B's value first greater than Investment A's?
A. $9$
B. $10$
C. $11$
D. $12$
::key C
A: $500 + 60t$; B: $500(1.08)^t$. At $t = 10$: A $= 1100$, B $\approx 1079.46$ (A is still larger). At $t = 11$: A $= 1160$, B $\approx 1165.82$ (B is larger). So the answer is 11.

::mc VD
A sample of a radioactive material has a mass of 80 grams. Its mass is cut in half every 6 hours. What is its mass, in grams, after 1 full day?
A. $2.5$
B. $10$
C. $20$
D. $5$
::key D
24 hours is $24 \div 6 = 4$ half-lives: $80\left(\frac{1}{2}\right)^4 = 5$. Choice B uses 3 halvings; A uses 5.

::mc VDC
For every integer $n$, the expression $\dfrac{2^{n+2} - 2^n}{2^n}$ is equal to which number?
A. $3$
B. $4$
C. $2$
D. $2^{n+1}$
::key A
$\frac{2^{n+2}}{2^n} - \frac{2^n}{2^n} = 2^2 - 1 = 3$. Choice B forgets to subtract the second term.

::sa TH
What is the value of $5^3 \cdot 5^{-1}$?
::key 25
$5^{3 + (-1)} = 5^2 = 25$.

::sa TH
What is the value of $\dfrac{3^5}{(3^2)^2}$?
::key 3
$(3^2)^2 = 3^4$, so $\frac{3^5}{3^4} = 3$.

::sa TH
The number $6.3 \times 10^4$ is how many times as large as $9 \times 10^1$?
::key 700
$\frac{6.3}{9} \times 10^{4-1} = 0.7 \times 10^3 = 700$.

::sa TH
What is the value of $\left(\frac{1}{2}\right)^{-3}$?
::key 8
$\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$.

::sa TH
If $f(x) = 40(1.5)^x$, what is $f(3)$?
::key 135
$40(1.5)^3 = 40(3.375) = 135$.

::sa VD
If $x^a \cdot x^4 = x^{11}$ and $(x^b)^3 = x^{-6}$ for all nonzero $x$, what is the value of $a - b$?
::key 9
$a + 4 = 11 \Rightarrow a = 7$; $3b = -6 \Rightarrow b = -2$; $a - b = 7 - (-2) = 9$.

::sa VD
In a geometric sequence, the 2nd term is 12 and the 5th term is 324. What is the 1st term?
::key 4
From the 2nd to the 5th term the ratio is applied 3 times: $r^3 = \frac{324}{12} = 27$, so $r = 3$. Then $a_1 = \frac{12}{3} = 4$.

::sa VD
A painting is worth \$2,500 and its value increases by 6% each year. To the nearest dollar, what will it be worth after 4 years?
::key 3156
$2500(1.06)^4 = 2500(1.26247696) \approx 3156.19$, which rounds to \$3,156.

::sa VD
An exponential function $f(x) = a \cdot b^x$ with $b > 0$ has $f(1) = 6$ and $f(3) = 54$. What is $f(4)$?
::key 162
$\frac{f(3)}{f(1)} = b^2 = 9$, so $b = 3$ (since $b > 0$) and $a = \frac{6}{3} = 2$. $f(4) = 2 \cdot 3^4 = 162$.

::sa VD
A bacteria culture starts with 300 cells and doubles every 4 hours. How many hours after the start will the culture have 9,600 cells?
::key 20
$300 \cdot 2^{t/4} = 9600 \Rightarrow 2^{t/4} = 32 = 2^5 \Rightarrow \frac{t}{4} = 5 \Rightarrow t = 20$ hours.
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Product rule |
| 2 | Zero and negative exponents |
| 3 | Power of a power |
| 4 | Scientific notation (small numbers) |
| 5 | Identifying growth and decay |
| 6 | Negative exponents |
| 7 | Initial value of an exponential function |
| 8 | Geometric sequence ratio |
| 9 | Quotient rule with coefficients |
| 10 | Power of a product |
| 11 | Multiplying in scientific notation |
| 12 | Compound growth model |
| 13 | Exponential decay |
| 14 | Linear vs exponential from a table |
| 15 | Negative exponents in quotients |
| 16 | Geometric sequence term |
| 17 | Equations with a common base |
| 18 | Comparing linear and exponential growth |
| 19 | Half-life |
| 20 | Factoring powers of 2 |
| 21 | Product rule with a negative exponent |
| 22 | Power and quotient rules |
| 23 | Dividing in scientific notation |
| 24 | Negative exponent of a fraction |
| 25 | Evaluating an exponential function |
| 26 | Solving for exponents |
| 27 | Geometric sequence from two terms |
| 28 | Exponential growth word problem |
| 29 | Exponential function from two points |
| 30 | Doubling-time word problem |

</div>
