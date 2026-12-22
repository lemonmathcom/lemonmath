---
title: "Pure Mathematics: sequences, series and the binomial expansion"
description: "A-level Pure Mathematics: arithmetic and geometric series, sum to infinity, sigma notation, recurrence relations and the binomial expansion for rational n."
minutes: 45
---

:::goals
- Use the $n$th term and the sum of arithmetic and geometric series, the sum to infinity of a convergent geometric series, and sigma notation.
- Work with sequences given by a recurrence relation, and recognise increasing, decreasing and periodic sequences.
- Expand $(a+bx)^n$ for a positive integer $n$, and find a particular term or coefficient.
- Expand $(1+x)^n$ for a rational $n$, state the values of $x$ for which it is valid, and use it for approximations.
:::

Imagine dropping a tennis ball onto a hard floor and watching it bounce, each time a little lower than before, until it seems to settle on the ground. If every bounce reaches the same fraction of the height before it, the heights form a geometric sequence, and a beautiful question appears: the ball bounces again and again, apparently forever, so can the total distance it travels still be a finite number? With the sum to infinity, the answer turns out to be a calm and definite yes, and you will be able to work out exactly how far the ball goes.

Sequences and series are where A-level mathematics starts to think about patterns that go on and on. Some of them grow by adding the same amount each time, some by multiplying, and some are built one term from the one before, like savings that earn interest and receive a deposit every month. The binomial expansion belongs to the same family of ideas: it writes a power such as $(1+x)^n$ as a series, and when $n$ is a fraction or negative, that series never ends. The binomial coefficients you meet here are the same ones that drive the [binomial distribution](lesson:alevel-stats-binomial-normal), and the recurrence relations prepare the ground for the iterations in [numerical methods](lesson:alevel-pure-vectors-numerical).

:::note Which specification?
In England (Edexcel 9MA0, AQA 7357, OCR A H240, which follow the same Department for Education subject content), this topic includes sequences given by an $n$th term or by a recurrence relation $x_{n+1}=f(x_n)$, increasing, decreasing and periodic sequences, sigma notation, arithmetic and geometric series with the sum to infinity when $|r|<1$, and the binomial expansion of $(a+bx)^n$, first for positive integer $n$ and then for any rational $n$, valid for $\left|\dfrac{bx}{a}\right|<1$. Pure Mathematics is examined in Edexcel Papers 1 and 2 (2 hours, 100 marks each); in AQA 7357 this content can appear on all three 2-hour, 100-mark papers.

In Cambridge 9709, arithmetic and geometric progressions, the sum to infinity and the expansion of $(a+b)^n$ for positive integer $n$ are in Paper 1 (1 hour 50 minutes, 75 marks). The expansion of $(1+x)^n$ for rational $n$ with $|x|<1$, including adapted forms and their range of validity, is in Paper 3 (1 hour 50 minutes, 75 marks); finding the general term of such an expansion is not required. Sigma notation and recurrence relations are not listed in the 9709 Pure Mathematics content, so Cambridge students can treat those parts of this lesson as extra practice.

Checked on 21 December 2026 against the [Pearson Edexcel A level Mathematics specification](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf), [AQA 7357 subject content: sequences and series](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content/d-sequences-and-series), [AQA 7357 at a glance](https://www.aqa.org.uk/subjects/mathematics/as-and-a-level/mathematics-7357/specification/specification-at-a-glance) and the [Cambridge 9709 syllabus for 2026–2027](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf).
:::

## Arithmetic and geometric series

:::theorem Arithmetic and geometric series
- **Arithmetic:** first term $a$, common difference $d$. The $n$th term is $u_n=a+(n-1)d$, and the sum of the first $n$ terms is
$$S_n=\frac n2\big(2a+(n-1)d\big)=\frac n2(a+l),$$
where $l$ is the last term.
- **Geometric:** first term $a$, common ratio $r$. The $n$th term is $u_n=ar^{n-1}$, and for $r\ne1$
$$S_n=\frac{a\left(1-r^n\right)}{1-r}.$$
- **Sum to infinity:** if $|r|<1$, then $r^n\to0$ and $S_\infty=\dfrac{a}{1-r}$.
- **Sigma notation:** $\displaystyle\sum_{r=1}^{n}u_r=u_1+u_2+\dots+u_n$.
:::

Why does the arithmetic formula work? Write the sum forwards and then backwards, one line under the other. Each column then adds up to the same total, first term plus last term, and there are $n$ columns, so twice the sum is $n(a+l)$. The geometric formula has an equally gentle origin: multiply $S_n$ by $r$, and almost every term reappears, so subtracting the two lines leaves only $a-ar^n$.

The sum to infinity deserves a moment of thought, because it can feel strange at first. When $|r|<1$, each new term is a smaller and smaller piece, and the partial sums creep towards a fixed number without ever passing it. When $|r|\ge1$, the terms do not shrink, and no finite total exists.

:::example A sum in sigma notation
a) Evaluate $\displaystyle\sum_{r=1}^{40}(3r+2)$. [3 marks]
b) Find the least value of $n$ for which $\displaystyle\sum_{r=1}^{n}(3r+2)>1000$. [4 marks]

**Solution.** a) The terms are $5, 8, 11, \dots, 122$: an arithmetic series with $a=5$, $d=3$ and last term $l=3\times40+2=122$. Hence
$$\sum_{r=1}^{40}(3r+2)=\frac{40}{2}(5+122)=20\times127=2540.$$

b) The sum of the first $n$ terms is
$$S_n=\frac n2\big(2\times5+3(n-1)\big)=\frac{n(3n+7)}{2}.$$

We need $n(3n+7)>2000$, that is $3n^2+7n-2000>0$. The positive root of $3n^2+7n-2000=0$ is
$$n=\frac{-7+\sqrt{49+24000}}{6}\approx24.7.$$

**Check.** $S_{24}=\dfrac{24\times79}{2}=948$ and $S_{25}=\dfrac{25\times82}{2}=1025$.

So the least value is $n=25$.
:::

:::example A geometric series and its sum to infinity
The second term of a geometric series is $12$ and the fifth term is $1.5$.
a) Find the common ratio and the first term. [3 marks]
b) Find the sum to infinity. [2 marks]
c) Find the least value of $n$ for which the difference between $S_\infty$ and $S_n$ is less than $0.01$. [4 marks]

**Solution.** a) We have $ar=12$ and $ar^4=1.5$. Dividing the second equation by the first:
$$r^3=\frac{1.5}{12}=\frac18,\qquad r=\frac12.$$

Hence $a=\dfrac{12}{r}=24$.

b) Since $|r|<1$, the sum to infinity exists:
$$S_\infty=\frac{24}{1-\frac12}=48.$$

c) We have
$$S_\infty-S_n=\frac{a}{1-r}-\frac{a\left(1-r^n\right)}{1-r}=\frac{ar^n}{1-r}=48\left(\frac12\right)^n.$$

We need $48\left(\dfrac12\right)^n<0.01$, that is $2^n>4800$. Taking logarithms, $n>\dfrac{\ln4800}{\ln2}\approx12.2$.

So the least value is $n=13$.
:::

:::graph The partial sums $S_n=48\left(1-0.5^n\right)$ creep up towards $S_\infty=48$
alt: A curve rising steeply from 24 at n = 1 and levelling off just below the dashed horizontal line at height 48, with the partial sums for n = 1, 2, 3, 4 and 5 marked
x: 0..10
y: 0..56
shape: free
plot: 48*(1 - 0.5^x) ; 1..10
hline: 48 ; dashed
point: (1, 24) "S1" below-right
point: (2, 36) "S2" below-right
point: (3, 42) "S3" below-right
point: (4, 45) ""
point: (5, 46.5) ""
label: (8, 51) "48"
:::

## Recurrence relations and the behaviour of a sequence

A sequence does not need a formula for its $n$th term. It can also be built step by step, by a **recurrence relation** such as $u_{n+1}=f(u_n)$ together with a first term. This is exactly how a savings account grows month by month, and it is how a calculator iteration works.

:::theorem Describing a sequence
- A sequence is **increasing** if $u_{n+1}>u_n$ for all $n$, and **decreasing** if $u_{n+1}<u_n$ for all $n$.
- A sequence is **periodic** if its terms repeat in a cycle: $u_{n+k}=u_n$ for all $n$. The smallest such $k$ is the **order** (or period).
:::

To decide whether a sequence is increasing, look at the sign of the difference $u_{n+1}-u_n$, not just at the first few terms, because a sequence can rise at first and then turn round. For a periodic sequence, the whole trick is to find one complete cycle, and then long sums become short ones.

:::example A recurrence with an unknown constant
A sequence is defined by $u_1=2$ and $u_{n+1}=ku_n+1$, where $k$ is a positive constant. Given that $u_3=16$:
a) find the value of $k$; [3 marks]
b) find $\displaystyle\sum_{r=1}^{4}u_r$; [2 marks]
c) explain why the sequence is increasing. [2 marks]

**Solution.** a) We have $u_2=2k+1$, so $u_3=k(2k+1)+1=2k^2+k+1$. Since $u_3=16$:
$$2k^2+k-15=0\iff(2k-5)(k+3)=0.$$

So $k=\dfrac52$ or $k=-3$. Since $k>0$, $k=\dfrac52$.

b) With $k=2.5$: $u_2=6$, $u_3=16$, $u_4=2.5\times16+1=41$. Hence
$$\sum_{r=1}^{4}u_r=2+6+16+41=65.$$

c) Since $u_1=2>0$, and $u_n>0$ gives $u_{n+1}=2.5u_n+1>0$, every term is positive. Then
$$u_{n+1}-u_n=1.5u_n+1>0\quad\text{for all } n.$$

So each term is greater than the one before, and the sequence is increasing.
:::

:::example A periodic sequence
A sequence is defined by $u_1=2$ and $u_{n+1}=\dfrac{1}{1-u_n}$.
a) Find $u_2$, $u_3$ and $u_4$, and state the order of the sequence. [3 marks]
b) Find $\displaystyle\sum_{r=1}^{100}u_r$. [3 marks]

**Solution.** a) We have
$$u_2=\frac{1}{1-2}=-1,\qquad u_3=\frac{1}{1-(-1)}=\frac12,\qquad u_4=\frac{1}{1-\frac12}=2.$$

Since $u_4=u_1$ and each term depends only on the one before, the terms repeat in the cycle $2, -1, \dfrac12$. So the sequence is periodic with order $3$.

b) One cycle has sum $2-1+\dfrac12=\dfrac32$. Since $100=33\times3+1$, the first $100$ terms are $33$ full cycles followed by $u_{100}=u_1=2$. Hence
$$\sum_{r=1}^{100}u_r=33\times\frac32+2=49.5+2=51.5.$$

So the sum is $51.5$.
:::

## The binomial expansion for a positive integer n

:::theorem The binomial expansion
For a positive integer $n$:
$$(a+b)^n=a^n+\binom n1a^{n-1}b+\binom n2a^{n-2}b^2+\dots+\binom nra^{n-r}b^r+\dots+b^n,$$
where $\dbinom nr=\dfrac{n!}{r!(n-r)!}$. In particular
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\dots+x^n.$$
:::

Where do the coefficients come from? When you multiply out $n$ brackets $(a+b)(a+b)\cdots(a+b)$, a term $a^{n-r}b^r$ appears once for each way of choosing $r$ of the brackets to give a $b$. There are $\dbinom nr$ such choices, which is why the same numbers appear in Pascal's triangle and in probability.

:::example First terms and an approximation
a) Find the first four terms, in ascending powers of $x$, of the binomial expansion of $(2-3x)^6$. Give each term in its simplest form. [4 marks]
b) Use your expansion with a suitable value of $x$ to estimate $1.97^6$, giving your answer to 4 significant figures. [2 marks]

**Solution.** a) With $a=2$, $b=-3x$ and $n=6$, the first four terms are
$$\begin{aligned}(2-3x)^6&=2^6+\binom61 2^5(-3x)+\binom62 2^4(-3x)^2+\binom63 2^3(-3x)^3+\dots\\&=64+6\times32\times(-3x)+15\times16\times9x^2+20\times8\times(-27x^3)+\dots\\&=64-576x+2160x^2-4320x^3+\dots\end{aligned}$$

b) We need $2-3x=1.97$, so $x=0.01$. Substituting:
$$1.97^6\approx64-5.76+0.216-0.00432=58.45168.$$

So $1.97^6\approx58.45$ to 4 significant figures.

**Check.** A calculator gives $1.97^6=58.4517\ldots$, so the four terms are already accurate to 4 significant figures, because $x$ is small.
:::

## The binomial expansion for any rational n

:::theorem The general binomial expansion
For any rational $n$ and $|x|<1$:
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\frac{n(n-1)(n-2)}{3!}x^3+\dots$$
When $n$ is not a positive integer, the series never stops. To expand $(a+bx)^n$, take out the factor $a^n$ first:
$$(a+bx)^n=a^n\left(1+\frac{b}{a}x\right)^n,\qquad\text{valid for }\left|\frac{bx}{a}\right|<1.$$
:::

Why the condition $|x|<1$? For a fraction or a negative power, the terms of the series contain $x, x^2, x^3, \dots$ with coefficients that do not shrink to zero fast enough on their own. If $|x|\ge1$, the terms do not get smaller and the series cannot settle on a value, just like a geometric series with $|r|\ge1$. Inside the interval, the more terms you take, the closer you get, as the graph shows.

:::graph Near $x=0$ the parabola $y=1+\dfrac x2-\dfrac{x^2}{8}$ hugs the curve $y=\sqrt{1+x}$; outside $-1<x<1$ the two separate
alt: The curve y equals the square root of 1 plus x starting at (-1, 0), and a dashed parabola that lies almost on it between x = -1 and x = 1 and then bends away below it
x: -1.5..3
y: -0.5..2.5
plot: sqrt(1 + x) ; -1..3
plot: 1 + x/2 - x^2/8 ; dashed
vline: 1 ; dashed
point: (0, 1) "(0, 1)" above-left
:::

:::example A square root and its range of validity
a) Find the binomial expansion of $\sqrt{1-4x}$ in ascending powers of $x$, up to and including the term in $x^3$. [4 marks]
b) State the values of $x$ for which the expansion is valid. [1 mark]
c) By substituting $x=0.01$, find an approximation for $\sqrt6$, giving your answer to 5 decimal places. [3 marks]

**Solution.** a) Use $(1+y)^{\frac12}$ with $y=-4x$:
$$\begin{aligned}(1-4x)^{\frac12}&=1+\frac12(-4x)+\frac{\frac12\left(-\frac12\right)}{2!}(-4x)^2+\frac{\frac12\left(-\frac12\right)\left(-\frac32\right)}{3!}(-4x)^3+\dots\\&=1-2x-\frac18\times16x^2+\frac1{16}\times(-64x^3)+\dots\\&=1-2x-2x^2-4x^3+\dots\end{aligned}$$

b) The expansion is valid for $|-4x|<1$, that is $|x|<\dfrac14$.

c) Since $x=0.01$ lies inside the interval, substituting gives
$$\sqrt{0.96}\approx1-0.02-0.0002-0.000004=0.979796.$$

Also $\sqrt{0.96}=\sqrt{\dfrac{96}{100}}=\dfrac{4\sqrt6}{10}$, so $\sqrt6=\dfrac{10}{4}\sqrt{0.96}\approx2.5\times0.979796=2.44949$.

So $\sqrt6\approx2.44949$.
:::

:::example Taking out a factor and multiplying
Find the expansion of $\dfrac{1+x}{(2-x)^2}$ in ascending powers of $x$, up to and including the term in $x^2$, and state the values of $x$ for which it is valid. [6 marks]

**Solution.** First take out the factor $2^{-2}$:
$$(2-x)^{-2}=2^{-2}\left(1-\frac x2\right)^{-2}=\frac14\left(1-\frac x2\right)^{-2}.$$

Using $(1+y)^{-2}=1-2y+3y^2+\dots$ with $y=-\dfrac x2$:
$$\left(1-\frac x2\right)^{-2}=1+x+\frac34x^2+\dots$$

Multiplying by $(1+x)$ and keeping terms up to $x^2$:
$$(1+x)\left(1+x+\frac34x^2\right)=1+2x+\frac74x^2+\dots$$

Hence
$$\frac{1+x}{(2-x)^2}=\frac14+\frac12x+\frac7{16}x^2+\dots$$

The expansion of $\left(1-\dfrac x2\right)^{-2}$ is valid for $\left|\dfrac x2\right|<1$, that is $|x|<2$.

So $\dfrac{1+x}{(2-x)^2}=\dfrac14+\dfrac12x+\dfrac7{16}x^2+\dots$, valid for $|x|<2$.
:::

:::warning Common traps
- **Using $r=1$ or $|r|\ge1$ in the sum to infinity.** $S_\infty=\dfrac{a}{1-r}$ only exists when $|r|<1$.
- **Counting the terms of a sigma sum wrongly.** $\displaystyle\sum_{r=0}^{10}$ has $11$ terms, not $10$.
- **Forgetting to take out $a^n$.** $(2-x)^{-2}$ is not $2^{-2}\left(1-x\right)^{-2}$ and not $1-2(2-x)+\dots$; write $\dfrac14\left(1-\dfrac x2\right)^{-2}$ first.
- **Losing a sign or a power.** In $(-3x)^3$ both the $-3$ and the $x$ are cubed, giving $-27x^3$.
- **Stating the wrong range of validity.** For $(a+bx)^n$ the condition is $\left|\dfrac{bx}{a}\right|<1$, not $|x|<1$.
- **Judging "increasing" from two terms.** Show that $u_{n+1}-u_n$ has the same sign for every $n$.
Every one of these slips is small, and every one of them is easy to catch if you pause for a moment before writing the final line. Think back to the bouncing ball at the start of the lesson: it travels a finite distance only because its ratio is less than $1$, and the same quiet condition, $|r|<1$ or $|x|<1$, sits behind everything that goes on for ever in this topic.
:::

:::tip Check with your calculator
Many calculators have a $\Sigma$ key: type $\displaystyle\sum_{r=1}^{40}(3r+2)$ directly and compare with your formula. To check an expansion, put a small value such as $x=0.01$ into both the original expression and your series: the two numbers should agree to several decimal places. If they do not, look first at the signs and at the factor $a^n$.
:::

:::terms
- arithmetic sequence, arithmetic series | cấp số cộng, tổng của cấp số cộng
- common difference | công sai
- geometric sequence, geometric series | cấp số nhân, tổng của cấp số nhân
- common ratio | công bội
- sum to infinity | tổng của cấp số nhân lùi vô hạn
- sigma notation | kí hiệu tổng sigma
- recurrence relation | hệ thức truy hồi
- increasing, decreasing, periodic sequence | dãy số tăng, dãy số giảm, dãy số tuần hoàn
- binomial expansion, binomial coefficient | khai triển nhị thức Newton, hệ số nhị thức
- ascending powers of $x$ | luỹ thừa tăng dần của $x$
- range of validity | khoảng giá trị để khai triển đúng
:::

Arithmetic and geometric sequences and the binomial expansion are all about spotting the pattern. For rational n, remember to state the range of x for which the expansion is valid.

## Similar exercises

:::exercise A sigma sum and a target
a) Evaluate $\displaystyle\sum_{r=1}^{30}(5r-1)$. [3 marks]
b) Find the least value of $n$ for which $\displaystyle\sum_{r=1}^{n}(5r-1)>2000$. [4 marks]

::hint
**What you need:** the terms form an arithmetic series with $a=4$ and $d=5$; $S_n=\dfrac n2\big(2a+(n-1)d\big)$.

**Steps:**
1. Find the last term and use $S_n=\dfrac n2(a+l)$.
2. Write $S_n$ in terms of $n$ and solve the quadratic inequality.
3. Check the two whole numbers on either side of the root.

::solution
a) The terms are $4, 9, 14, \dots$, an arithmetic series with $a=4$ and $d=5$. The last term is $l=5\times30-1=149$. Hence
$$\sum_{r=1}^{30}(5r-1)=\frac{30}{2}(4+149)=15\times153=2295.$$

b) The sum of the first $n$ terms is
$$S_n=\frac n2\big(8+5(n-1)\big)=\frac{n(5n+3)}{2}.$$

We need $5n^2+3n-4000>0$. The positive root of $5n^2+3n-4000=0$ is $n=\dfrac{-3+\sqrt{80009}}{10}\approx27.99$.

Checking: $S_{27}=\dfrac{27\times138}{2}=1863$ and $S_{28}=\dfrac{28\times143}{2}=2002$.

So the least value is $n=28$.

**Answer.** a) $2295$; b) $n=28$.
:::

:::exercise Two terms of a geometric series
The third term of a geometric series is $36$ and the sixth term is $\dfrac43$.
a) Find the common ratio and the first term. [3 marks]
b) Find the sum to infinity. [2 marks]
c) Find the least value of $n$ for which $S_\infty-S_n<0.1$. [4 marks]

::hint
**What you need:** $ar^2=36$, $ar^5=\dfrac43$; $S_\infty-S_n=\dfrac{ar^n}{1-r}$.

**Steps:**
1. Divide to find $r^3$.
2. Use $S_\infty=\dfrac{a}{1-r}$.
3. Solve the inequality with logarithms.

::solution
a) Dividing $ar^5=\dfrac43$ by $ar^2=36$ gives $r^3=\dfrac{4}{108}=\dfrac1{27}$, so $r=\dfrac13$. Hence $a=\dfrac{36}{r^2}=324$.

b) Since $|r|<1$:
$$S_\infty=\frac{324}{1-\frac13}=486.$$

c) We have $S_\infty-S_n=\dfrac{ar^n}{1-r}=486\left(\dfrac13\right)^n$. We need $486\left(\dfrac13\right)^n<0.1$, that is $3^n>4860$, so $n>\dfrac{\ln4860}{\ln3}\approx7.73$.

Checking: $\dfrac{486}{3^7}\approx0.222$ and $\dfrac{486}{3^8}\approx0.0741$.

So the least value is $n=8$.

**Answer.** a) $r=\dfrac13$, $a=324$; b) $486$; c) $n=8$.
:::

:::exercise Another periodic sequence
A sequence is defined by $u_1=3$ and $u_{n+1}=1-\dfrac{1}{u_n}$.
a) Show that the sequence is periodic and state its order. [3 marks]
b) Find $\displaystyle\sum_{r=1}^{50}u_r$. [3 marks]

::hint
**What you need:** work out terms until the first term comes back.

**Steps:**
1. Find $u_2$, $u_3$ and $u_4$.
2. Write $50$ as a number of full cycles plus a remainder.

::solution
a) We have
$$u_2=1-\frac13=\frac23,\qquad u_3=1-\frac32=-\frac12,\qquad u_4=1-(-2)=3.$$

Since $u_4=u_1$ and each term depends only on the one before, the terms repeat in the cycle $3, \dfrac23, -\dfrac12$. So the sequence is periodic with order $3$.

b) One cycle has sum $3+\dfrac23-\dfrac12=\dfrac{19}{6}$. Since $50=16\times3+2$, the first $50$ terms are $16$ full cycles followed by $u_{49}=3$ and $u_{50}=\dfrac23$. Hence
$$\sum_{r=1}^{50}u_r=16\times\frac{19}{6}+3+\frac23=\frac{152}{3}+\frac{11}{3}=\frac{163}{3}.$$

So the sum is $\dfrac{163}{3}\approx54.3$.

**Answer.** a) order $3$; b) $\dfrac{163}{3}$.
:::

:::exercise First terms of a binomial expansion
a) Find the first four terms, in ascending powers of $x$, of the binomial expansion of $(3+2x)^5$. [4 marks]
b) Use your expansion to estimate $3.02^5$, giving your answer to 2 decimal places. [2 marks]

::hint
**What you need:** $\dbinom51=5$, $\dbinom52=10$, $\dbinom53=10$.

**Steps:**
1. Write each term as $\dbinom5r3^{5-r}(2x)^r$.
2. Choose $x$ so that $3+2x=3.02$.

::solution
a) With $a=3$, $b=2x$ and $n=5$:
$$\begin{aligned}(3+2x)^5&=3^5+5\times3^4(2x)+10\times3^3(2x)^2+10\times3^2(2x)^3+\dots\\&=243+810x+1080x^2+720x^3+\dots\end{aligned}$$

b) We need $3+2x=3.02$, so $x=0.01$. Substituting:
$$3.02^5\approx243+8.1+0.108+0.00072=251.20872.$$

So $3.02^5\approx251.21$.

**Answer.** a) $243+810x+1080x^2+720x^3$; b) $251.21$.
:::

:::exercise A square root with a factor to take out
a) Find the binomial expansion of $\sqrt{4-x}$ in ascending powers of $x$, up to and including the term in $x^3$. [5 marks]
b) State the values of $x$ for which the expansion is valid. [1 mark]
c) Use your expansion with $x=0.1$ to estimate $\sqrt{3.9}$, giving your answer to 6 decimal places. [2 marks]

::hint
**What you need:** $\sqrt{4-x}=2\left(1-\dfrac x4\right)^{\frac12}$.

**Steps:**
1. Expand $(1+y)^{\frac12}$ with $y=-\dfrac x4$.
2. Multiply every term by $2$.
3. The condition is $\left|\dfrac x4\right|<1$.

::solution
a) Taking out the factor $4^{\frac12}=2$:
$$\sqrt{4-x}=2\left(1-\frac x4\right)^{\frac12}.$$

Using $(1+y)^{\frac12}=1+\dfrac12y-\dfrac18y^2+\dfrac1{16}y^3+\dots$ with $y=-\dfrac x4$:
$$\left(1-\frac x4\right)^{\frac12}=1-\frac x8-\frac{x^2}{128}-\frac{x^3}{1024}+\dots$$

Hence
$$\sqrt{4-x}=2-\frac x4-\frac{x^2}{64}-\frac{x^3}{512}+\dots$$

b) The expansion is valid for $\left|\dfrac x4\right|<1$, that is $|x|<4$.

c) Substituting $x=0.1$:
$$\sqrt{3.9}\approx2-0.025-0.00015625-0.000001953\approx1.974842.$$

So $\sqrt{3.9}\approx1.974842$, which agrees with the calculator value to 6 decimal places.

**Answer.** a) $2-\dfrac x4-\dfrac{x^2}{64}-\dfrac{x^3}{512}$; b) $|x|<4$; c) $1.974842$.
:::

## Application exercises

:::exercise Saving a little more each week
A student saves £20 in the first week, and in each week after that saves £3 more than in the week before.
a) Find the amount saved in week $20$. [2 marks]
b) Find the total saved in the first $20$ weeks. [2 marks]
c) Find the number of weeks it takes for the total saved to exceed £2000 for the first time. [4 marks]

::hint
**What you need:** an arithmetic series with $a=20$ and $d=3$.

**Steps:**
1. $u_{20}=a+19d$.
2. $S_{20}=\dfrac{20}{2}(a+l)$.
3. Solve $S_n>2000$ and check the whole numbers on either side of the root.

::solution
a) The weekly amounts form an arithmetic sequence with $a=20$ and $d=3$. Hence $u_{20}=20+19\times3=77$.

b) The total for $20$ weeks is
$$S_{20}=\frac{20}{2}(20+77)=970.$$

c) The total after $n$ weeks is
$$S_n=\frac n2\big(40+3(n-1)\big)=\frac{n(3n+37)}{2}.$$

We need $3n^2+37n-4000>0$. The positive root of $3n^2+37n-4000=0$ is $n=\dfrac{-37+\sqrt{49369}}{6}\approx30.9$.

Checking: $S_{30}=\dfrac{30\times127}{2}=1905$ and $S_{31}=\dfrac{31\times130}{2}=2015$.

So the student saves £77 in week $20$, £970 in the first $20$ weeks, and the total first exceeds £2000 in week $31$.

**Answer.** a) £77; b) £970; c) $31$ weeks.
:::

:::exercise How far does a bouncing ball travel?
A ball is dropped from a height of $2$ m onto a hard floor. After each bounce it rises to $60\%$ of the height from which it last fell.
a) Find the height reached after the fifth bounce, in centimetres to 1 decimal place. [2 marks]
b) Find the total distance travelled by the ball before it comes to rest, according to this model. [4 marks]
c) Give one reason why the model is not realistic. [1 mark]

::hint
**What you need:** the heights after each bounce form a geometric sequence with first term $1.2$ and ratio $0.6$; each of these heights is travelled twice, up and down.

**Steps:**
1. Height after the fifth bounce: $2\times0.6^5$.
2. Total distance $=2+2\times S_\infty$ of the bounce heights.

::solution
a) After the $n$th bounce the ball rises to $2\times0.6^n$ m. After the fifth bounce this is $2\times0.6^5=0.15552$ m, which is about $15.6$ cm.

b) The first fall is $2$ m. After that, the ball rises and falls the heights $1.2, 0.72, 0.432, \dots$, each twice. These heights form a geometric series with $a=1.2$ and $r=0.6$, and since $|r|<1$,
$$S_\infty=\frac{1.2}{1-0.6}=3.$$

So the total distance is $2+2\times3=8$ m.

c) The model gives the ball infinitely many bounces, while a real ball stops after a finite number, because some energy is lost in other ways and very small bounces cannot happen.

**Answer.** a) about $15.6$ cm; b) $8$ m.
:::

:::exercise A daily dose of medicine
A patient takes $100$ mg of a medicine every morning. By the next morning, $40\%$ of the medicine in the body remains. The amount $u_n$ mg in the body just after the $n$th dose satisfies
$$u_1=100,\qquad u_{n+1}=0.4u_n+100.$$
a) Find $u_2$, $u_3$ and $u_4$. [3 marks]
b) Given that the sequence converges to a limit $L$, find the exact value of $L$. [2 marks]
c) The doctor wants the amount just after a dose never to exceed $170$ mg. Use the model to explain whether this is achieved. [2 marks]

::hint
**What you need:** if $u_n\to L$, then also $u_{n+1}\to L$, so $L=0.4L+100$.

**Steps:**
1. Apply the recurrence three times.
2. Solve $L=0.4L+100$.
3. Show that every term stays below $L$.

::solution
a) We have
$$u_2=0.4\times100+100=140,\quad u_3=0.4\times140+100=156,\quad u_4=0.4\times156+100=162.4.$$

b) If the sequence converges to $L$, then $L=0.4L+100$, so $0.6L=100$ and $L=\dfrac{500}{3}\approx166.7$.

c) We have $u_1=100<\dfrac{500}{3}$. If $u_n<\dfrac{500}{3}$, then $u_{n+1}<0.4\times\dfrac{500}{3}+100=\dfrac{500}{3}$. So every term is less than $\dfrac{500}{3}\approx166.7$ mg.

So, according to the model, the amount rises towards about $166.7$ mg but never reaches it, and the limit of $170$ mg is never exceeded.

**Answer.** a) $140$, $156$, $162.4$; b) $L=\dfrac{500}{3}$; c) yes, every amount is below $166.7$ mg.
:::

:::exercise The term independent of x
Find the term independent of $x$ in the binomial expansion of $\left(2x+\dfrac{1}{x^2}\right)^6$. [4 marks]

::hint
**What you need:** the general term is $\dbinom6r(2x)^{6-r}\left(\dfrac1{x^2}\right)^r$.

**Steps:**
1. Collect the power of $x$ in the general term.
2. Set that power equal to $0$ and solve for $r$.

::solution
The general term of the expansion is
$$\binom6r(2x)^{6-r}\left(\frac1{x^2}\right)^r=\binom6r2^{6-r}x^{6-r}x^{-2r}=\binom6r2^{6-r}x^{6-3r}.$$

The term is independent of $x$ when $6-3r=0$, that is $r=2$.

This term is
$$\binom62\times2^4=15\times16=240.$$

So the term independent of $x$ is $240$.

**Answer.** $240$.
:::

:::exercise Challenge: recovering n from the first terms
The binomial expansion of $(1+ax)^n$, in ascending powers of $x$, begins
$$1-6x+27x^2+\dots$$
where $a$ and $n$ are constants and $n$ is not a positive integer.
a) Find the values of $a$ and $n$. [5 marks]
b) Find the coefficient of $x^3$. [2 marks]
c) State the values of $x$ for which the expansion is valid. [1 mark]

::hint
**What you need:** compare coefficients: $na=-6$ and $\dfrac{n(n-1)}{2}a^2=27$.

**Steps:**
1. Square the first equation and divide the second (doubled) by it to find $\dfrac{n-1}{n}$.
2. Find $n$, then $a$.
3. Use $\dfrac{n(n-1)(n-2)}{3!}a^3$.

::solution
a) Comparing coefficients with $(1+ax)^n=1+nax+\dfrac{n(n-1)}{2}a^2x^2+\dots$:
$$na=-6,\qquad\frac{n(n-1)}{2}a^2=27.$$

From the second equation, $n(n-1)a^2=54$. From the first, $n^2a^2=36$. Dividing:
$$\frac{n-1}{n}=\frac{54}{36}=\frac32\iff2n-2=3n\iff n=-2.$$

Then $a=\dfrac{-6}{n}=3$.

b) The coefficient of $x^3$ is
$$\frac{n(n-1)(n-2)}{3!}a^3=\frac{(-2)(-3)(-4)}{6}\times27=-4\times27=-108.$$

c) The expansion of $(1+3x)^{-2}$ is valid for $|3x|<1$, that is $|x|<\dfrac13$.

So $a=3$, $n=-2$, the coefficient of $x^3$ is $-108$, and the expansion is valid for $|x|<\dfrac13$.

**Answer.** a) $a=3$, $n=-2$; b) $-108$; c) $|x|<\dfrac13$.
:::

:::quiz
::mc NB
The sum to infinity of the geometric series $8+4+2+1+\dots$ is
A. $\dfrac{16}{3}$
B. $15$
C. $16$
D. It does not exist.
::key C
$a=8$, $r=\dfrac12$, so $S_\infty=\dfrac{8}{1-\frac12}=16$. Option A uses $1+r$ in place of $1-r$; option B adds only the first four terms.

::mc TH
The value of $\displaystyle\sum_{r=1}^{10}(2r+1)$ is
A. $120$
B. $110$
C. $21$
D. $121$
::key A
$2(1+2+\dots+10)+10=110+10=120$. Option B forgets the ten $1$s; option D starts the sum at $r=0$.

::mc NB
A sequence is defined by $u_1=3$ and $u_{n+1}=\dfrac{6}{u_n}$. Which statement describes the sequence?
A. It is increasing.
B. It is decreasing.
C. It is arithmetic.
D. It is periodic with order $2$.
::key D
The terms are $3, 2, 3, 2, \dots$, so the sequence is periodic with order $2$.

::mc TH
The binomial expansion of $(1-2x)^{-\frac12}$ in ascending powers of $x$ is valid for
A. $|x|<2$
B. $|x|<\dfrac12$
C. $|x|<1$
D. $x>-\dfrac12$
::key B
The condition is $|-2x|<1$, that is $|x|<\dfrac12$. Option C forgets the factor $2$; option A inverts it.

::tf NB TH TH TH
Consider the binomial expansion of $(2+x)^5$. Decide whether each statement is true or false.
a) The constant term is $32$.
b) The coefficient of $x$ is $10$.
c) The expansion has $6$ terms.
d) The coefficient of $x^2$ is $80$.
::key T F T T
a) True: $2^5=32$. b) False: $\dbinom51\times2^4=80$; $10$ comes from forgetting the power of $2$. c) True: $n+1=6$ terms. d) True: $\dbinom52\times2^3=10\times8=80$.

::sa TH
An arithmetic series has first term $7$ and common difference $4$. Find the sum of the first $15$ terms.
::key 525
$S_{15}=\dfrac{15}{2}(2\times7+14\times4)=\dfrac{15}{2}\times70=525$.

::sa VD
Find the coefficient of $x^2$ in the binomial expansion of $(1+2x)^{-3}$.
::key 24
$\dfrac{(-3)(-4)}{2!}(2x)^2=6\times4x^2=24x^2$.
:::
