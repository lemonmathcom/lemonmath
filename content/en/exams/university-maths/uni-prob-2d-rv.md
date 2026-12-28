---
title: Two-dimensional random variables
description: Joint distribution tables, marginal and conditional distributions, independence, covariance, the correlation coefficient and how diversification lowers risk.
minutes: 55
---

:::goals
- Write and read the joint distribution table of two discrete random variables, and find marginal and conditional distributions.
- Check whether two random variables are independent.
- Compute the covariance and correlation coefficient and understand what they mean.
- Use the variance of a sum to see why diversification reduces risk.
:::

In practice we rarely care about just one quantity. A doctor looks at blood pressure and cholesterol together, an investor follows the prices of several shares, a university weighs both exam marks and school records. The most interesting question is usually: are the two quantities **related**, and how strongly?

This lesson extends what you know to a pair of random variables $(X,Y)$. The two most important new ideas are covariance and the correlation coefficient, numbers that measure whether $X$ and $Y$ tend to rise together, move in opposite directions, or have nothing to do with each other. They are also the basis of linear regression, the most widely used tool in data analysis.

:::note This lesson in the syllabus
Matches chapter 3 (multidimensional random variables) of a Probability and Statistics course; at MIT it belongs to 18.05.
:::

## Joint distribution tables

For two discrete variables $X$ and $Y$, the **joint distribution table** gives the probability $p_{ij}=P(X=x_i,Y=y_j)$ of each pair of values. All the cells add up to $1$.

Adding along rows or columns gives the **marginal distributions**:
$$P(X=x_i)=\sum_jp_{ij},\qquad P(Y=y_j)=\sum_ip_{ij}.$$
The **conditional distribution** of $Y$ given $X=x_i$ divides row $i$ by its total:
$$P(Y=y_j\mid X=x_i)=\frac{p_{ij}}{P(X=x_i)}.$$
$X$ and $Y$ are **independent** if and only if $p_{ij}=P(X=x_i)\,P(Y=y_j)$ for **every** $i$ and $j$. One failing cell is enough to conclude that they are dependent.

:::example Reading a joint distribution table
A shop records, for each customer, $X=1$ if they use a loyalty card and $X=0$ if not, and $Y$, the number of items bought ($1$, $2$ or $3$). The joint distribution table is:

| $X\backslash Y$ | $1$ | $2$ | $3$ |
|---|---|---|---|
| $0$ | $0.1$ | $0.2$ | $0.1$ |
| $1$ | $0.2$ | $0.3$ | $0.1$ |

Find the marginal distributions of $X$ and $Y$, check independence, and find the distribution of $Y$ given that the customer uses a card.

**Solution.** Adding rows: $P(X=0)=0.4$, $P(X=1)=0.6$. Adding columns: $P(Y=1)=0.3$, $P(Y=2)=0.5$, $P(Y=3)=0.2$.

First cell: $P(X=0,Y=1)=0.1$, while $P(X=0)P(Y=1)=0.4\cdot0.3=0.12$. They differ, so $X$ and $Y$ are dependent.

Given $X=1$: divide row two by $0.6$ to get $P(Y=1\mid X=1)=\frac13$, $P(Y=2\mid X=1)=\frac12$, $P(Y=3\mid X=1)=\frac16$. The conditional mean is $E(Y\mid X=1)=\frac13+1+\frac12\approx1.83$.

Compared with the whole shop ($E(Y)=1.9$), card users buy slightly fewer items on average. Information like this helps the shop judge its loyalty scheme.
:::

## Covariance and correlation

**Covariance** measures the tendency of $X$ and $Y$ to vary together:
$$\operatorname{cov}(X,Y)=E\big[(X-EX)(Y-EY)\big]=E(XY)-E(X)E(Y),$$
with $E(XY)=\sum_{i,j}x_iy_jp_{ij}$. Positive covariance means that when $X$ is large, $Y$ tends to be large; negative means the opposite.

Covariance depends on the units, so it is standardised into the **correlation coefficient**:
$$\rho(X,Y)=\frac{\operatorname{cov}(X,Y)}{\sigma(X)\,\sigma(Y)},\qquad-1\leq\rho\leq1.$$
$|\rho|=1$ if and only if $Y=aX+b$ (a perfect linear relationship); $\rho$ near $0$ means a weak linear relationship.

Important properties:
- If $X$ and $Y$ are independent then $E(XY)=E(X)E(Y)$, so $\operatorname{cov}=0$. The converse is **false**: $\operatorname{cov}=0$ only says there is no **linear** relationship.
- $V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\operatorname{cov}(X,Y)$.

:::example Computing covariance and correlation
For the table in the shop example, find $\operatorname{cov}(X,Y)$ and $\rho(X,Y)$.

**Solution.** $E(X)=0.6$; $E(Y)=0.3+1+0.6=1.9$. Only the row $X=1$ contributes to $E(XY)$:
$$E(XY)=1\cdot(1\cdot0.2+2\cdot0.3+3\cdot0.1)=1.1.$$
Hence $\operatorname{cov}(X,Y)=1.1-0.6\cdot1.9=-0.04$.

$V(X)=0.6-0.36=0.24$; $E\left(Y^2\right)=0.3+2+1.8=4.1$, $V(Y)=4.1-3.61=0.49$. So
$$\rho=\frac{-0.04}{\sqrt{0.24}\cdot0.7}\approx-0.117.$$
The correlation is negative but very weak: using a card tells you almost nothing about whether a customer will buy more or less.
:::

:::example Diversifying a portfolio
Two shares have annual returns $X$ and $Y$ with standard deviations $10\%$ and $20\%$ and correlation $-0.5$. An investor splits the money equally between them. Find the standard deviation of the portfolio's return.

**Solution.** The portfolio return is $R=0.5X+0.5Y$, and $\operatorname{cov}(X,Y)=\rho\,\sigma_X\sigma_Y=-0.5\cdot10\cdot20=-100$ (in $\%^2$). Hence
$$V(R)=0.25\cdot100+0.25\cdot400+2\cdot0.25\cdot(-100)=25+100-50=75,$$
and $\sigma(R)=\sqrt{75}\approx8.7\%$.

So the portfolio has a standard deviation of about $8.7\%$, **lower** than even the safer share. This is the magic of diversification: when two investments move in opposite directions, they offset each other. The idea earned Harry Markowitz the Nobel Prize in Economics in $1990$.
:::

## Continuous two-dimensional variables

For two continuous variables the table becomes a **joint density** $f(x,y)\geq0$, with $\iint_{\mathbb R^2}f=1$ and
$$P\big((X,Y)\in D\big)=\iint_Df(x,y)\,dx\,dy.$$
Marginal densities: $f_X(x)=\int f(x,y)\,dy$, $f_Y(y)=\int f(x,y)\,dx$. The variables are independent if and only if $f(x,y)=f_X(x)f_Y(y)$. This is where the double integrals of Calculus 2 are used.

:::example A joint density on a square
$(X,Y)$ has density $f(x,y)=k(x+y)$ on the square $[0, 1]^2$. Find $k$, the marginal density of $X$, and $P(X+Y<1)$.

**Solution.** $\int_0^1\int_0^1(x+y)\,dy\,dx=\int_0^1\left(x+\frac12\right)dx=1$, so $k=1$.

Marginal density: $f_X(x)=\int_0^1(x+y)\,dy=x+\frac12$ on $[0, 1]$.

The region $x+y<1$ is the triangle below the diagonal:
$$P(X+Y<1)=\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\int_0^1\left(\frac12-\frac{x^2}2\right)dx=\frac12-\frac16=\frac13.$$
So $k=1$, $f_X(x)=x+\frac12$ and $P(X+Y<1)=\frac13$. The variables are not independent, since $(x+y)$ cannot be split into a function of $x$ times a function of $y$.
:::

## Common exam question types

A two-dimensional random variable question almost always starts with a joint table. Add a "total" row and column to the table straight away: the marginals appear for free, and every later calculation uses them.

| Type | How to spot it | What to do |
|---|---|---|
| A parameter in the table | a table with unknowns plus one condition | all cells add up to $1$, plus the given condition |
| Marginal, conditional distributions | "find the distribution of $X$", "given $Y=\ldots$" | add rows and columns; divide a row by its total |
| Checking independence | "are $X$ and $Y$ independent" | compare $p_{ij}$ with the product of the marginals; one failing cell is enough |
| Covariance, correlation | "find $\operatorname{cov}$, $\rho$" | $E(XY)-E(X)E(Y)$, divided by $\sigma_X\sigma_Y$ |
| Variance of a combination | $V(2X-Y)$, portfolios | $a^2V(X)+b^2V(Y)+2ab\operatorname{cov}$ |
| Continuous two-dimensional | a density $f(x,y)$ | double integrals; sketch the region carefully |

:::example A parameter and the covariance (exam style)
$(X,Y)$ has joint table

| $X\backslash Y$ | $-1$ | $1$ |
|---|---|---|
| $0$ | $0.1$ | $a$ |
| $1$ | $b$ | $0.3$ |

It is known that $P(X=0)=0.4$. Find $a$ and $b$, compute $\operatorname{cov}(X,Y)$, and say whether $X$ and $Y$ are independent.

**Solution.** $P(X=0)=0.1+a=0.4$, so $a=0.3$. The cells add up to $1$: $0.1+0.3+b+0.3=1$, so $b=0.3$.

$E(X)=0.6$; $P(Y=-1)=0.4$ and $P(Y=1)=0.6$, so $E(Y)=0.2$. $E(XY)=1\cdot(-1)\cdot0.3+1\cdot1\cdot0.3=0$.

$\operatorname{cov}(X,Y)=0-0.6\cdot0.2=-0.12\neq0$, so $X$ and $Y$ are dependent.

So $a=b=0.3$, $\operatorname{cov}=-0.12$, and the variables are not independent.
:::

:::example Zero covariance yet dependent (exam style)
$X$ takes the values $-1$, $0$, $1$ with equal probabilities, and $Y=X^2$. Show that $\operatorname{cov}(X,Y)=0$ but $X$ and $Y$ are not independent.

**Solution.** $E(X)=0$ and $E(XY)=E\left(X^3\right)=\frac{-1+0+1}3=0$, so $\operatorname{cov}(X,Y)=0-0\cdot E(Y)=0$.

But $P(X=0,Y=1)=0$, while $P(X=0)P(Y=1)=\frac13\cdot\frac23=\frac29\neq0$. So the variables are dependent; in fact $Y$ is completely determined by $X$.

This example is the most important warning in the lesson: correlation measures only **linear** relationships. Two quantities can be tightly linked along a curve and still have zero correlation.
:::

## Key terms

:::terms
- joint distribution table | bảng phân phối đồng thời
- marginal distribution | phân phối biên
- conditional distribution | phân phối có điều kiện
- conditional expectation | kì vọng có điều kiện
- covariance | hiệp phương sai
- correlation coefficient | hệ số tương quan
- joint density | mật độ đồng thời
- diversification | đa dạng hoá
:::

## Summary

- Marginals: add rows and columns; conditional: divide a row (column) by its total.
- Independence: $p_{ij}=p_{i\cdot}\,p_{\cdot j}$ for every cell; continuous: $f=f_Xf_Y$.
- $\operatorname{cov}=E(XY)-EX\,EY$; $\rho=\frac{\operatorname{cov}}{\sigma_X\sigma_Y}\in[-1, 1]$; independence implies $\operatorname{cov}=0$, not conversely.
- $V(aX+bY)=a^2V(X)+b^2V(Y)+2ab\operatorname{cov}(X,Y)$.

## Practice

For every joint table, add the total row and column before anything else. The habit saves time and checks that the total is $1$.

:::exercise
$(X,Y)$ has $P(0, 0)=0.12$, $P(0, 1)=0.28$, $P(1, 0)=0.18$, $P(1, 1)=0.42$. Find the marginal distributions and check independence.

::hint
**What you need:** independence holds when every cell equals the product of the two marginals.

**Steps:**
1. $P(X=0)=0.4$, $P(Y=0)=0.3$.
2. Check all four cells.

::solution
$P(X=0)=0.4$, $P(X=1)=0.6$; $P(Y=0)=0.3$, $P(Y=1)=0.7$. The products are $0.4\cdot0.3=0.12$, $0.4\cdot0.7=0.28$, $0.6\cdot0.3=0.18$, $0.6\cdot0.7=0.42$, matching all four cells. So $X$ and $Y$ are independent.

**Answer.** Independent.
:::

:::exercise
Given $V(X)=4$, $V(Y)=9$ and $\operatorname{cov}(X,Y)=-2$, find $\rho(X,Y)$ and $V(2X-Y)$.

::hint
**What you need:** $\rho=\frac{\operatorname{cov}}{\sigma_X\sigma_Y}$; the variance of a linear combination.

**Steps:**
1. $\sigma_X=2$, $\sigma_Y=3$.
2. $V(2X-Y)=4V(X)+V(Y)-4\operatorname{cov}$.

::solution
$\rho=\frac{-2}{6}=-\frac13$. $V(2X-Y)=16+9-4\cdot(-2)=33$.

**Answer.** $-\dfrac13$; $33$.
:::

:::exercise
$X$ and $Y$ are independent with $E(X)=1$, $V(X)=1$, $E(Y)=2$, $V(Y)=3$. Find $E(XY)$, $V(X+Y)$ and $V(X-Y)$.

::hint
**What you need:** independence gives $E(XY)=EX\,EY$ and $\operatorname{cov}=0$.

**Steps:**
1. $E(XY)=1\cdot2$.
2. With $\operatorname{cov}=0$, $V(X\pm Y)=V(X)+V(Y)$.

::solution
$E(XY)=2$; $V(X+Y)=V(X-Y)=4$. Note that the variance of a difference is also the **sum** of the two variances.

**Answer.** $2$; $4$; $4$.
:::

:::exercise
For the table in the shop example, find the distribution of $Y$ given that the customer does not use a card ($X=0$), and $E(Y\mid X=0)$.

::hint
**What you need:** divide the row $X=0$ by $P(X=0)$.

**Steps:**
1. $P(X=0)=0.4$.
2. Divide $0.1$, $0.2$, $0.1$ by $0.4$.

::solution
$P(Y=1\mid X=0)=0.25$, $P(Y=2\mid X=0)=0.5$, $P(Y=3\mid X=0)=0.25$. $E(Y\mid X=0)=0.25+1+0.75=2$.

**Answer.** $0.25$; $0.5$; $0.25$; $E=2$.
:::

:::exercise
$(X,Y)$ has density $f(x,y)=6x$ on the region $0<x<y<1$. Check that $f$ is a density, and find the marginal density of $X$ and $E(X)$.

::hint
**What you need:** sketch the triangle; for fixed $x$, $y$ runs from $x$ to $1$.

**Steps:**
1. $\int_0^1\int_x^16x\,dy\,dx$.
2. $f_X(x)=\int_x^16x\,dy$.

::solution
$\int_0^1\int_x^16x\,dy\,dx=\int_0^16x(1-x)\,dx=3-2=1$. The marginal density is $f_X(x)=6x(1-x)$ on $(0, 1)$, and $E(X)=\int_0^16x^2(1-x)\,dx=2-\frac32=\frac12$.

**Answer.** $f_X(x)=6x(1-x)$; $E(X)=\dfrac12$.
:::

:::exercise
$(X,Y)$ has density $f(x,y)=e^{-x-y}$ for $x,y>0$. Are $X$ and $Y$ independent? Find $P(X+Y<1)$.

::hint
**What you need:** $e^{-x-y}=e^{-x}e^{-y}$; a double integral over a triangle.

**Steps:**
1. Split the density into a product.
2. $\int_0^1\int_0^{1-x}e^{-x-y}\,dy\,dx$.

::solution
$f=e^{-x}\cdot e^{-y}$, a product of two exponential densities, so $X$ and $Y$ are independent.
$$P(X+Y<1)=\int_0^1e^{-x}\left(1-e^{-(1-x)}\right)dx=\left(1-e^{-1}\right)-e^{-1}=1-2e^{-1}\approx0.264.$$

**Answer.** Independent; about $0.264$.
:::

:::exercise
Let $Y=-2X+3$ with $V(X)>0$. Find $\rho(X,Y)$.

::hint
**What you need:** $\operatorname{cov}(X,aX+b)=aV(X)$.

**Steps:**
1. $\operatorname{cov}=-2V(X)$ and $\sigma_Y=2\sigma_X$.
2. Divide.

::solution
$\rho=\frac{-2V(X)}{\sigma_X\cdot2\sigma_X}=-1$. A perfect decreasing linear relationship gives $\rho=-1$.

**Answer.** $-1$.
:::

:::exercise
Three classmates pay into a class fund. Their monthly payments are random variables $X_1$, $X_2$, $X_3$ (thousand dong) with means $50$, $70$, $80$, possibly dependent. Find the expected monthly total. Do you need anything more to find the variance of the total?

::hint
**What you need:** the mean of a sum is the sum of the means, independence or not; the variance needs covariances.

**Steps:**
1. Add the three means.
2. Write the formula for $V(X_1+X_2+X_3)$.

::solution
$E(X_1+X_2+X_3)=50+70+80=200$ thousand dong. The variance needs all three variances and all three covariances: $V=\sum V(X_i)+2\sum_{i<j}\operatorname{cov}(X_i,X_j)$.

**Answer.** $200$ thousand dong; the variances and covariances are also needed.
:::

:::exercise Applied
Two shares have independent returns (correlation $0$), with standard deviations $10\%$ and $20\%$. An investor puts a fraction $w$ of the money in the first share and $1-w$ in the second. Find $w$ making the portfolio's risk (standard deviation) smallest, and that smallest risk.

::hint
**What you need:** $V(w)=w^2\cdot100+(1-w)^2\cdot400$; minimise a quadratic.

**Steps:**
1. Differentiate: $V'(w)=200w-800(1-w)$.
2. Solve $V'(w)=0$.

::solution
$V'(w)=0\iff1000w=800\iff w=0.8$. Then $V=0.64\cdot100+0.04\cdot400=80$ and $\sigma=\sqrt{80}\approx8.9\%$.

Although the second share is twice as risky, putting $20\%$ of the money into it still makes the portfolio **less risky** than holding the first share alone ($10\%$).

**Answer.** $w=0.8$; standard deviation about $8.9\%$.
:::

:::exercise Challenge
Prove that $|\rho(X,Y)|\leq1$ for any two random variables with positive variances.

::hint
**What you need:** a variance is never negative; a quadratic that is non-negative for every $t$ has a non-positive discriminant.

**Steps:**
1. Consider $g(t)=V(Y-tX)=V(Y)-2t\operatorname{cov}(X,Y)+t^2V(X)\geq0$ for all $t$.
2. The reduced discriminant is $\leq0$.

::solution
$g(t)\geq0$ for all $t$, and $g$ is a quadratic with positive leading coefficient, so its reduced discriminant is non-positive:
$$\operatorname{cov}(X,Y)^2-V(X)V(Y)\leq0\iff\rho^2\leq1.$$
Equality holds when some $t$ gives $V(Y-tX)=0$, that is, $Y-tX$ is constant: exactly a perfect linear relationship.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
If $X$ and $Y$ are independent, then
A. $\operatorname{cov}(X,Y)=1$.
B. $E(XY)=E(X)E(Y)$.
C. $V(X-Y)=V(X)-V(Y)$.
D. $\rho(X,Y)=-1$.
::key B
Independence implies $E(XY)=E(X)E(Y)$, so the covariance is $0$.

::mc TH
Given $E(X)=2$, $E(Y)=3$, $E(XY)=5$, the value of $\operatorname{cov}(X,Y)$ is
A. $-1$.
B. $1$.
C. $11$.
D. $0$.
::key A
$5-2\cdot3=-1$.

::mc TH
Given $V(X)=1$, $V(Y)=4$, $\operatorname{cov}(X,Y)=1$, the value of $V(X+Y)$ is
A. $5$.
B. $6$.
C. $7$.
D. $3$.
::key C
$1+4+2\cdot1=7$.

::mc VD
Which correlation coefficient shows the strongest linear relationship?
A. $0.6$.
B. $-0.9$.
C. $0.1$.
D. $-0.3$.
::key B
Strength depends on $|\rho|$; the sign only says whether the variables move together or oppositely.

::tf NB TH TH VD
$(X,Y)$ has $P(0, 0)=0.2$, $P(0, 1)=0.3$, $P(1, 0)=0.1$, $P(1, 1)=0.4$. Decide whether each statement is true or false:
a) $P(X=1)=0.5$.
b) $E(XY)=0.4$.
c) $X$ and $Y$ are independent.
d) $\operatorname{cov}(X,Y)>0$.
::key T T F T
a) True: $0.1+0.4$. b) True: only the cell $(1, 1)$ contributes. c) False: $P(X=0)P(Y=0)=0.5\cdot0.3=0.15\neq0.2$. d) True: $0.4-0.5\cdot0.7=0.05>0$.

::sa TH
Given $\operatorname{cov}(X,Y)=3$, $\sigma_X=2$ and $\sigma_Y=5$, find $\rho(X,Y)$.
::key 0.3
$\frac3{10}=0.3$.

::sa VD
$X$ and $Y$ are independent with $V(X)=2$ and $V(Y)=3$. Find $V(3X-2Y+1)$.
::key 30
$9\cdot2+4\cdot3=30$.
:::
