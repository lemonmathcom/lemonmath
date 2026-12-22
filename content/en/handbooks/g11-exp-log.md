---
title: "Exponentials and logarithms"
slug: exponentials-and-logarithms-grade-11
grade: 11
chapter: exp-log
description: "Explore exponentials and logarithms with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 11."
---

## Getting started

A solution’s pH depends on the logarithm of its hydrogen ion concentration. If the concentration increases tenfold, which way does the pH move, and by how much?

A tenfold change that moves the pH by just one step is the magic of logarithms. This guide moves from powers with real exponents to exponential and logarithmic functions and the equations that use them.

## Key ideas

:::theorem Properties of powers with real exponents
For $a>0$, $b>0$ and all real numbers $\alpha$, $\beta$:
- $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$; $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$; $(a^{\alpha})^{\beta}=a^{\alpha\beta}$.
- $(ab)^{\alpha}=a^{\alpha}b^{\alpha}$; $\left(\dfrac ab\right)^{\alpha}=\dfrac{a^{\alpha}}{b^{\alpha}}$.
- If $a>1$, then $a^{\alpha}>a^{\beta}\Leftrightarrow\alpha>\beta$. If $0<a<1$, then $a^{\alpha}>a^{\beta}\Leftrightarrow\alpha<\beta$.
:::

:::definition Logarithm
Let $a>0$, $a\neq1$ and $b>0$. The number $\alpha$ satisfying $a^{\alpha}=b$ is called the **logarithm to base $a$** of $b$, written $\log_a b$. Thus
$$\log_a b=\alpha\Leftrightarrow a^{\alpha}=b.$$
:::

:::theorem Rules for logarithms
For $a>0$, $a\neq1$, $M>0$, $N>0$ and every real number $\alpha$:
- $\log_a(MN)=\log_aM+\log_aN$.
- $\log_a\dfrac{M}{N}=\log_aM-\log_aN$.
- $\log_a\left(M^{\alpha}\right)=\alpha\log_aM$.
:::

:::theorem Change of base formula
For $a>0$, $a\neq1$, $b>0$, $c>0$, $c\neq1$:
$$\log_ab=\frac{\log_cb}{\log_ca},\qquad\log_ab=\frac{1}{\log_ba}\ (b\neq1).$$
:::

:::definition Exponential function
Let $a>0$, $a\neq1$. The function $y=a^x$ is called the **exponential function to base $a$**.
:::

:::theorem Properties of the logarithmic function $y=\log_ax$
- The domain is $(0, +\infty)$ and the range is $\mathbb{R}$.
- If $a>1$ the function is increasing on $(0, +\infty)$; if $0<a<1$ it is decreasing on $(0, +\infty)$.
- The graph always passes through $(1, 0)$ and $(a, 1)$, lies entirely to the right of the $y$-axis, and has the $y$-axis ($x=0$) as a vertical asymptote.
- The functions $y=a^x$ and $y=\log_ax$ are inverses of each other; their graphs are symmetric about the line $y=x$.
:::

:::theorem Basic equations
For $a>0$, $a\neq1$:
- **Exponential equation.** $a^x=b$: if $b>0$ there is exactly one solution $x=\log_ab$; if $b\le0$ there is no solution. Also, $a^{f(x)}=a^{g(x)}\Leftrightarrow f(x)=g(x)$.
- **Logarithmic equation.** $\log_ax=b$ has exactly one solution $x=a^b$ for every real number $b$. Also, $\log_af(x)=\log_ag(x)\Leftrightarrow f(x)=g(x)>0$.
:::

:::theorem Basic inequalities
For $a>0$, $a\neq1$ (stated for the sign $>$; the other signs are similar):
- $a^{f(x)}>a^{g(x)}\Leftrightarrow f(x)>g(x)$ if $a>1$; $\Leftrightarrow f(x)<g(x)$ if $0<a<1$.
- $\log_af(x)>\log_ag(x)\Leftrightarrow f(x)>g(x)>0$ if $a>1$; $\Leftrightarrow0<f(x)<g(x)$ if $0<a<1$.
:::

## Worked examples

### Example 1. Writing roots as fractional powers

Use this to rewrite roots as fractional powers, which often makes a calculation shorter.

:::example
For $a>0$, write each expression in the form $a^{r}$ with $r$ rational:

a) $\sqrt{a}\cdot\sqrt[3]{a}$.

b) $\dfrac{a^2}{\sqrt[3]{a}}$.

c) $\dfrac{1}{a\sqrt{a}}$.

**Key idea.** $\sqrt[n]{a}=a^{1/n}$ and the properties of powers.

**How to start**
1. Change every root into a power with a rational exponent.
2. Add or subtract the exponents.

**Solution**

Since $a>0$, we use $\sqrt{a}=a^{1/2}$, $\sqrt[3]{a}=a^{1/3}$ and the laws $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$, $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $\dfrac1{a^{\alpha}}=a^{-\alpha}$.

a) We have
$$\sqrt{a}\cdot\sqrt[3]{a}=a^{1/2}\cdot a^{1/3}=a^{\frac12+\frac13}=a^{\frac36+\frac26}=a^{5/6}.$$

b) We have
$$\frac{a^2}{\sqrt[3]{a}}=\frac{a^2}{a^{1/3}}=a^{2-\frac13}=a^{\frac53}.$$

c) We have $a\sqrt a=a\cdot a^{1/2}=a^{1+\frac12}=a^{3/2}$, so
$$\frac{1}{a\sqrt a}=\frac{1}{a^{3/2}}=a^{-3/2}.$$

So a) $a^{5/6}$; b) $a^{5/3}$; c) $a^{-3/2}$.
:::

### Example 2. Using logarithms to calculate pH

A logarithm answers the question of which power gives a number, and its rules turn products into sums.

:::example
The pH of a solution is given by $\mathrm{pH}=-\log[\mathrm{H}^+]$ ($[\mathrm{H}^+]$ in mol/litre).

a) A solution has $[\mathrm{H}^+]=2\cdot10^{-4}$ (hypothetical figure). Find its pH (to two decimal places).

b) A solution has $\mathrm{pH}=6.5$. Find $[\mathrm{H}^+]$, written as $c\cdot10^{-7}$ with $c$ to one decimal place.

**Key idea.** $\mathrm{pH}=-\log[\mathrm{H}^+]$ and $[\mathrm{H}^+]=10^{-\mathrm{pH}}$.

**How to start**
1. a) Split $\log\left(2\cdot10^{-4}\right)=\log2-4$.
2. b) Write $10^{-6.5}=10^{0.5}\cdot10^{-7}$.

**Solution**

The pH is given by $\mathrm{pH}=-\log[\mathrm{H}^+]$, where $[\mathrm{H}^+]$ is in mol/litre.

a) With $[\mathrm{H}^+]=2\cdot10^{-4}$, we have
$$\mathrm{pH}=-\log\left(2\cdot10^{-4}\right)=-\left(\log2+\log10^{-4}\right)=-(\log2-4)=4-\log2.$$
Using a calculator, $\log2\approx0.3010$, so $\mathrm{pH}\approx4-0.3010=3.699\approx3.70$ (to two decimal places).

b) With $\mathrm{pH}=6.5$, from $-\log[\mathrm{H}^+]=6.5$ we get $\log[\mathrm{H}^+]=-6.5$, so
$$[\mathrm{H}^+]=10^{-6.5}=10^{0.5}\cdot10^{-7}.$$
Using a calculator, $10^{0.5}=\sqrt{10}\approx3.16\approx3.2$ (to one decimal place), so $[\mathrm{H}^+]\approx3.2\cdot10^{-7}$.

So a) $\mathrm{pH}\approx3.70$; b) $[\mathrm{H}^+]\approx3.2\cdot10^{-7}$ mol/litre.
:::

### Example 3. How long does it take a deposit to double?

Exponential growth answers questions about doubling time, and logarithms let you solve for the time.

:::example
Suppose a sum of money in a deposit grows by $5\%$ each year, compounded annually (hypothetical figures). After at least how many whole years is the amount at least double the original?

**Key idea.** The amount after $n$ years is $A\cdot1.05^n$; the function $1.05^n$ is increasing.

**How to start**
1. Set up the condition $1.05^n\ge2$.
2. Calculate $n_0=\log_{1.05}2$, then take the smallest whole number that is large enough.

**Solution**

Let $A$ be the original amount and $n$ the number of whole years ($n\in\mathbb{N}^*$). Since the amount grows by $5\%$ each year, compounded annually, after $n$ years it is $A\cdot1.05^n$.

The amount is at least double the original when
$$A\cdot1.05^n\ge2A\iff1.05^n\ge2.$$

Since the base $1.05>1$, the function $y=\log_{1.05}t$ is increasing; hence
$$n\ge\log_{1.05}2=\frac{\ln2}{\ln1.05}\approx14.2.$$

Since $n$ is an integer, $n\ge15$, and the smallest value is $n=15$.

Check: $1.05^{14}\approx1.98<2$ and $1.05^{15}\approx2.08\ge2$.

So after at least $15$ years the amount is at least double the original.
:::

### Example 4. Testing claims about exponential and logarithmic equations

With exponential and logarithmic equations, state the conditions before you rearrange anything.

:::example
Decide whether each statement is true or false:

a) The equation $5^x=0$ has no solution.

b) $x=2$ is a solution of the equation $2^x+3^x=5$.

c) The solution set of the inequality $\log_{1/2}x>1$ is $\left(\dfrac12, +\infty\right)$.

d) The equation $\log_3(x^2)=4$ has two solutions.

**Key idea.** $a^x>0$; monotonicity; $\log_3(x^2)=4\Leftrightarrow x^2=3^4$.

**How to start**
1. Substitute the value directly (part b).
2. Part c: reverse when the base is less than $1$; part d: solve $x^2=81$.

**Solution**

a) **True.** The exponential function $y=5^x$ always takes positive values: $5^x>0$ for all $x$. Hence $5^x=0$ is impossible and the equation has no solution.

b) **False.** Substituting $x=2$ into the left-hand side: $2^2+3^2=4+9=13\neq5$. So $x=2$ is not a solution.

c) **False.** Condition: $x>0$. We have $1=\log_{1/2}\dfrac12$, so $\log_{1/2}x>\log_{1/2}\dfrac12$. Since the base $\dfrac12<1$, the inequality is equivalent to $0<x<\dfrac12$. The solution set is $\left(0, \dfrac12\right)$, not $\left(\dfrac12, +\infty\right)$.

d) **True.** Condition: $x^2>0$, that is $x\neq0$. We have $\log_3\left(x^2\right)=4\Leftrightarrow x^2=3^4=81\Leftrightarrow x=\pm9$. Both values satisfy $x\neq0$, so the equation has two solutions.

So statements a), d) are true; statements b), c) are false.

**Answer.** a) True; b) False; c) False; d) True.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Multiplying the exponents when multiplying powers of the same base.**

**Common slip.** $2^3\cdot2^4=2^{12}$.

**Why?** When we multiply powers of the same base we add the exponents.

**Try this instead.** $2^3\cdot2^4=2^7$.
:::

:::warning
**Logarithm of a sum.**

**Common slip.** $\log_2(4+4)=\log_24+\log_24=4$.

**Why?** The rule exists only for products; $\log_a(M+N)$ cannot be split.

**Try this instead.** $\log_2(4+4)=\log_28=3$.
:::

:::warning
**Mixing up monotonicity.**

**Common slip.** $y=\left(\dfrac12\right)^x$ is increasing because $\dfrac12>0$.

**Why?** Monotonicity depends on whether the base is greater or less than $1$, not on its sign.

**Try this instead.** The base $\dfrac12<1$, so the function is decreasing.
:::

:::warning
**Ignoring the domain condition of a logarithm.**

**Common slip.** Solving $\log_2(x+1)+\log_2(x-1)=3$ gives $x=\pm3$, and both are accepted.

**Why?** For $x=-3$ we get $x+1=-2<0$, so the logarithm is meaningless.

**Try this instead.** Reject $x=-3$; the solution is $x=3$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Before taking logarithms, check that the arguments are positive. When solving an inequality, ask whether the base is above or below one.

### Recall

:::exercise Recall
Evaluate:

a) $\log_5125$.

b) $\log_2\dfrac18$.

c) $\log_{1/3}9$.

d) $\ln e^5$.

::hint
**Key idea.** $\log_ab=\alpha\Leftrightarrow a^{\alpha}=b$.

**How to start**
1. Write the number inside the logarithm as a power of the base.
2. Read off the exponent.

::solution
a) Since $5^3=125$, $\log_5125=3$.

b) Since $2^{-3}=\dfrac18$, $\log_2\dfrac18=-3$.

c) Since $\left(\dfrac13\right)^{-2}=9$, $\log_{1/3}9=-2$.

d) $\ln e^5=\log_ee^5=5$.

So a) $3$; b) $-3$; c) $-2$; d) $5$.
:::

:::exercise Recall
Solve:

a) $3^{2x-1}=27$.

b) $\left(\dfrac12\right)^{x+1}=8$.

c) $2^x=-3$.

d) $4^x=9$ (to two decimal places).

::hint
**Key idea.** $a^{f}=a^{g}\Leftrightarrow f=g$; $a^x=b$ ($b>0$) has the solution $x=\log_ab$; $a^x>0$ for all $x$.

**How to start**
1. Write the right side as a power of the base (parts a and b).
2. Part c: look at the sign of the right side; part d: use $\log_4$.

::solution
a) $27=3^3$, so $2x-1=3$ and $x=2$.

b) $8=\left(\dfrac12\right)^{-3}$, so $x+1=-3$ and $x=-4$.

c) $2^x>0$ for all $x$, so the equation has no solution.

d) $x=\log_49=\dfrac{\ln9}{\ln4}\approx1.58$.

So a) $x=2$; b) $x=-4$; c) no solution; d) $x\approx1.58$.
:::

### Understanding

:::exercise Understanding
Find the domain of each function:

a) $y=\log_2(3x+6)$.

b) $y=\log(x^2-5x+6)$.

c) $y=3^{\frac{1}{x-1}}$.

d) $y=\ln(2-|x|)$.

::hint
**Key idea.** $\log_au$ needs $u>0$; an exponential function with a positive base is defined wherever its exponent is defined.

**How to start**
1. Write the condition on the argument or exponent.
2. Solve the inequality, or the condition that a denominator is non-zero.

::solution
a) We need $3x+6>0$, that is $x>-2$.

b) We need $x^2-5x+6>0\Leftrightarrow(x-2)(x-3)>0$, that is $x<2$ or $x>3$.

c) We need $x-1\neq0$, that is $x\neq1$.

d) We need $2-|x|>0$, that is $|x|<2$, or $-2<x<2$.

So a) $(-2, +\infty)$; b) $(-\infty, 2)\cup(3, +\infty)$; c) $\mathbb{R}\setminus\{1\}$; d) $(-2, 2)$.
:::

:::exercise Understanding
Work out:

a) $2^{-5}$.

b) $(-3)^{-3}$.

c) $\left(\dfrac23\right)^{-2}$.

::hint
**Key idea.** $a^{-n}=\dfrac{1}{a^n}$ for $a\neq0$.

**How to start**
1. Write each power in the form $\dfrac{1}{a^n}$.
2. Watch the sign in part b and the reciprocal of the fraction in part c.

::solution
The bases $2$, $-3$, $\dfrac23$ are all non-zero. We use the definition of a power with a negative integer exponent: $a^{-n}=\dfrac{1}{a^n}$ ($a\neq0$, $n$ a positive integer), and its consequence $\left(\dfrac ab\right)^{-n}=\left(\dfrac ba\right)^n$.

a) We have
$$2^{-5}=\frac{1}{2^5}=\frac{1}{32}.$$

b) $(-3)^{-3}=\dfrac{1}{(-3)^3}$. Since $(-3)^3=-27$,
$$(-3)^{-3}=\frac{1}{-27}=-\frac{1}{27}.$$

c) We have
$$\left(\frac23\right)^{-2}=\left(\frac32\right)^2=\frac{3^2}{2^2}=\frac94.$$

So a) $\dfrac1{32}$; b) $-\dfrac1{27}$; c) $\dfrac94$.
:::

:::exercise Understanding
Work out:

a) $\dfrac{7^{\sqrt5+1}}{7^{\sqrt5-1}}$.

b) $\left(3^{\sqrt2}\right)^{\sqrt2}$.

c) $4^{\sqrt3}\cdot2^{2-2\sqrt3}$.

::hint
**Key idea.** $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $(a^{\alpha})^{\beta}=a^{\alpha\beta}$; write $4=2^2$.

**How to start**
1. Write everything with one base.
2. Add, subtract or multiply the exponents.

::solution
For $a>0$ and real numbers $\alpha$, $\beta$, we use the laws of powers with real exponents: $\dfrac{a^{\alpha}}{a^{\beta}}=a^{\alpha-\beta}$, $\left(a^{\alpha}\right)^{\beta}=a^{\alpha\beta}$, $a^{\alpha}\cdot a^{\beta}=a^{\alpha+\beta}$.

a) By the law for a quotient of powers, we have
$$\frac{7^{\sqrt5+1}}{7^{\sqrt5-1}}=7^{(\sqrt5+1)-(\sqrt5-1)}=7^2=49.$$

b) By the law for a power of a power, we have
$$\left(3^{\sqrt2}\right)^{\sqrt2}=3^{\sqrt2\cdot\sqrt2}=3^2=9.$$

c) Since $4=2^2$, we have $4^{\sqrt3}=\left(2^2\right)^{\sqrt3}=2^{2\sqrt3}$. Hence
$$4^{\sqrt3}\cdot2^{2-2\sqrt3}=2^{2\sqrt3+\left(2-2\sqrt3\right)}=2^2=4.$$

So a) $49$; b) $9$; c) $4$.
:::

### Application

:::exercise Application
Suppose a radioactive substance has a half-life of $5$ days (hypothetical figures) and an initial mass of $100$ g. After $t$ days the mass remaining is $m(t)=100\cdot\left(\dfrac12\right)^{t/5}$ grams.

a) How many grams remain after $12$ days (to the nearest whole number)?

b) After how many days will $10$ g remain (to one decimal place)?

::hint
**Key idea.** $m(t)$ is an exponential function with base $\dfrac12$; $\left(\dfrac12\right)^{u}=c\Leftrightarrow u=\log_{1/2}c$.

**How to start**
1. a) Substitute $t=12$ and use a calculator.
2. b) Solve $\left(\dfrac12\right)^{t/5}=0.1$, finding $\dfrac t5$ with a logarithm.

::solution
The mass remaining after $t$ days is $m(t)=100\cdot\left(\dfrac12\right)^{t/5}$ (grams).

a) Substituting $t=12$, we get
$$m(12)=100\cdot\left(\frac12\right)^{12/5}=100\cdot2^{-2.4}\approx18.9.$$
To the nearest whole number, $m(12)\approx19$ g. So after $12$ days about $19$ g remain.

b) We need $t$ with $m(t)=10$, that is
$$100\cdot\left(\frac12\right)^{t/5}=10\iff\left(\frac12\right)^{t/5}=0.1.$$
Taking logarithms to base $\dfrac12$ on both sides, we get
$$\frac t5=\log_{1/2}0.1=\log_210,$$
so
$$t=5\log_210\approx5\cdot3.3219\approx16.6.$$
So after about $16.6$ days, $10$ g remain.

**Answer.** a) $19$ g; b) $16.6$ days.
:::

:::exercise Application
Work out the value of $\left(3^{\sqrt5-1}\right)^{\sqrt5+1}$.

::hint
**Key idea.** $(a^{\alpha})^{\beta}=a^{\alpha\beta}$ and $(x-1)(x+1)=x^2-1$.

**How to start**
1. Multiply the two exponents.
2. Work out $3$ to that power.

::solution
By the law for a power of a power $\left(a^{\alpha}\right)^{\beta}=a^{\alpha\beta}$ with $a=3>0$, we have
$$\left(3^{\sqrt5-1}\right)^{\sqrt5+1}=3^{(\sqrt5-1)(\sqrt5+1)}.$$

By the difference of two squares, $(\sqrt5-1)(\sqrt5+1)=(\sqrt5)^2-1^2=5-1=4$. It follows that
$$3^{(\sqrt5-1)(\sqrt5+1)}=3^4=81.$$

So the value of the expression is $81$.
:::

:::exercise Application
Revisit powers with rational exponents. For $a>0$, $a\neq1$, evaluate:

a) $\log_a\left(a^2\sqrt{a}\right)$.

b) $\log_a\dfrac{a}{\sqrt[3]{a}}$.

::hint
**Key idea.** $\sqrt[n]{a}=a^{1/n}$ and $\log_a\left(a^{\alpha}\right)=\alpha$.

**How to start**
1. Write the expression inside the logarithm in the form $a^{r}$.
2. Read off the exponent $r$.

::solution
For $a>0$, $a\neq1$, we use $\sqrt a=a^{\frac12}$, $\sqrt[3]a=a^{\frac13}$, $a^m\cdot a^n=a^{m+n}$, $\dfrac{a^m}{a^n}=a^{m-n}$ and $\log_aa^\alpha=\alpha$.

a) We have
$$a^2\sqrt a=a^2\cdot a^{\frac12}=a^{2+\frac12}=a^{\frac52}.$$
Therefore $\log_a\left(a^2\sqrt a\right)=\log_aa^{\frac52}=\dfrac52$.

b) We have
$$\frac{a}{\sqrt[3]a}=\frac{a^1}{a^{\frac13}}=a^{1-\frac13}=a^{\frac23}.$$
Therefore $\log_a\dfrac{a}{\sqrt[3]a}=\log_aa^{\frac23}=\dfrac23$.

So a) $\dfrac52$; b) $\dfrac23$.
:::

### Challenge

:::exercise Challenge
Solve $2^x+3^x=5^x$.

::hint
**Key idea.** Divide both sides by $5^x$ to get a sum of two decreasing functions; a monotonic function takes each value exactly once.

**How to start**
1. Guess a solution by trying small whole numbers.
2. Divide by $5^x$ and prove that solution is unique.

::solution
Try $x=1$: $2+3=5$, so $x=1$ is a solution.

Divide both sides by $5^x>0$: $\left(\dfrac25\right)^x+\left(\dfrac35\right)^x=1$. The left side is a sum of two decreasing functions (the bases $\dfrac25$ and $\dfrac35$ are both less than $1$), so it is decreasing on $\mathbb{R}$ and takes the value $1$ exactly once. Hence $x=1$ is the only solution.

**Answer.** $x=1$.
:::

:::exercise Challenge
A population starts at 200 and grows by 50% a year. Using the model $N(t)=200\cdot1.5^t$, find the first whole number of years $t$ for which the population reaches at least 1,000.

::hint
Divide the target by the initial population. After taking logarithms, check which whole year first meets the target.

::solution
We need $1.5^t\ge5$. Since the base exceeds one, $t\ge\ln5/\ln1.5\approx3.97$. The model gives $N(3)=675$ and $N(4)=1012.5$, so the first whole year that meets the target is year 4.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Powers with real exponents](lesson:real-exponents)
- [Logarithms](lesson:logarithms)
- [Exponential and logarithmic functions](lesson:exp-log-functions)
- [Exponential and logarithmic equations and inequalities](lesson:exp-log-equations)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:exp-log) a go. If anything still feels shaky, a practice level below will help it settle.
