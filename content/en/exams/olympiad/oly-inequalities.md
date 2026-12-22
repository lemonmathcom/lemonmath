---
title: "Inequalities: squares, AM-GM and Cauchy-Schwarz"
description: "Advanced olympiad inequalities: squares are never negative, the AM-GM inequality, Cauchy-Schwarz, and finding the least or greatest value."
minutes: 50
---

:::goals
- Prove an inequality by writing one side minus the other as a sum of squares.
- Use the AM-GM inequality to find the least value of a sum or the greatest value of a product.
- Use the Cauchy-Schwarz inequality, including its fraction form, when a condition links the variables.
- Always check when equality holds, so that the "least value" you find can really be reached.
:::

At UKMT Senior or AMC 12 level, a question like "find the least value of ..." or "show that ... for all positive $x$" appears on almost every paper. Many students try calculus, or they test a few numbers and guess. There is a much shorter road: three small tools, all built on one simple fact, that a square is never negative. Once you know them, these questions often take only two or three lines.

## Squares are never negative

For every real number $t$ we have $t^2\ge0$, with equality only when $t=0$. Taking $t=a-b$ gives the most useful inequality of all:

$$a^2+b^2\ge 2ab,$$

with equality only when $a=b$. To prove an inequality, a good first move is to bring everything to one side and try to write it as a **sum of squares**.

:::example Three squares
Show that $a^2+b^2+c^2\ge ab+bc+ca$ for all real numbers $a$, $b$, $c$. When does equality hold?

**Solution.** Write down the inequality $a^2+b^2\ge2ab$ three times, once for each pair:

$$a^2+b^2\ge2ab,\quad b^2+c^2\ge2bc,\quad c^2+a^2\ge2ca.$$

Adding them gives $2(a^2+b^2+c^2)\ge2(ab+bc+ca)$. Dividing by $2$ gives the result.

Equality needs $a=b$, $b=c$ and $c=a$ all at once, that is $a=b=c$.
:::

## The AM-GM inequality

For two non-negative numbers, the **arithmetic mean** is at least the **geometric mean**:

:::theorem The AM-GM inequality
If $a\ge0$ and $b\ge0$, then $\dfrac{a+b}{2}\ge\sqrt{ab}$, with equality only when $a=b$. For three non-negative numbers, $\dfrac{a+b+c}{3}\ge\sqrt[3]{abc}$, with equality only when $a=b=c$.
:::

The two-number version is just $(\sqrt a-\sqrt b)^2\ge0$ written out. AM-GM is the right tool in two situations: when a **product is fixed** and you want the least **sum**, and when a **sum is fixed** and you want the greatest **product**.

:::example A number plus its reciprocal
Find the least value of $x+\dfrac{9}{x}$ for $x>0$.

**Solution.** The product of the two terms is $x\times\dfrac9x=9$, which is fixed. By AM-GM,

$$x+\dfrac9x\ge2\sqrt{x\times\dfrac9x}=2\sqrt9=6.$$

Equality holds when $x=\dfrac9x$, that is $x^2=9$, so $x=3$. Check: $3+\dfrac93=6$.

So the least value is $6$, reached at $x=3$.
:::

:::example Splitting a term
Find the least value of $x^2+\dfrac{16}{x}$ for $x>0$.

**Solution.** Using the two terms as they are does not work, because their product $16x$ is not fixed. Instead, split $\dfrac{16}{x}$ into two equal halves and use AM-GM for three numbers:

$$x^2+\dfrac8x+\dfrac8x\ge3\sqrt[3]{x^2\times\dfrac8x\times\dfrac8x}=3\sqrt[3]{64}=3\times4=12.$$

Equality holds when $x^2=\dfrac8x$, that is $x^3=8$, so $x=2$. Check: $4+\dfrac{16}{2}=4+8=12$.

So the least value is $12$, reached at $x=2$.
:::

## The Cauchy-Schwarz inequality

:::theorem The Cauchy-Schwarz inequality
For all real numbers $a$, $b$, $x$, $y$:
$$(ax+by)^2\le(a^2+b^2)(x^2+y^2),$$
with equality only when $\dfrac xa=\dfrac yb$ (the two pairs are in proportion).
:::

It follows from expanding: the difference of the two sides is exactly $(ay-bx)^2\ge0$. Cauchy-Schwarz is the natural tool when a **linear condition** like $3x+4y=10$ is given and you want the least value of $x^2+y^2$.

:::example A line and a sum of squares
Real numbers $x$ and $y$ satisfy $3x+4y=10$. Find the least value of $x^2+y^2$.

**Solution.** By Cauchy-Schwarz with the pair $(3, 4)$:

$$10^2=(3x+4y)^2\le(3^2+4^2)(x^2+y^2)=25(x^2+y^2).$$

So $x^2+y^2\ge\dfrac{100}{25}=4$.

Equality needs $\dfrac x3=\dfrac y4=k$. Then $3(3k)+4(4k)=25k=10$, so $k=\dfrac25$, giving $x=\dfrac65$ and $y=\dfrac85$. Check: $\dfrac{36}{25}+\dfrac{64}{25}=\dfrac{100}{25}=4$.

So the least value is $4$.
:::

A very handy fraction form follows from Cauchy-Schwarz. For positive $x$ and $y$:

$$\dfrac{a^2}{x}+\dfrac{b^2}{y}\ge\dfrac{(a+b)^2}{x+y},$$

with equality when $\dfrac ax=\dfrac by$.

:::example A sum of fractions
Positive numbers $x$ and $y$ satisfy $x+y=1$. Find the least value of $\dfrac1x+\dfrac4y$.

**Solution.** Write $\dfrac4y$ as $\dfrac{2^2}{y}$ and use the fraction form:

$$\dfrac{1^2}{x}+\dfrac{2^2}{y}\ge\dfrac{(1+2)^2}{x+y}=\dfrac91=9.$$

Equality holds when $\dfrac1x=\dfrac2y$, so $y=2x$. With $x+y=1$ this gives $x=\dfrac13$ and $y=\dfrac23$. Check: $3+6=9$.

So the least value is $9$.
:::

:::warning Common traps
- **Forgetting the signs.** AM-GM needs non-negative numbers. For negative $x$, the sum $x+\dfrac1x$ is negative, so "$x+\dfrac1x\ge2$" is false.
- **A bound that is never reached.** Showing that an expression is $\ge5$ does not prove that $5$ is the least value. You must find values of the variables that give exactly $5$.
- **Using AM-GM when the product is not fixed.** For $x^2+\dfrac{16}{x}$, the bound $2\sqrt{16x}$ still depends on $x$, so it tells you nothing. Split the terms so that the product becomes a constant.
- **Mixing up which side is bigger.** In Cauchy-Schwarz the square of the sum of products is the **smaller** side.
These traps catch everyone. After every answer, ask: "At which values does equality hold, and do they satisfy the condition?"
:::

:::tip Guess the equality case first
In most olympiad inequalities, equality happens when the variables are equal, or in a simple ratio. Guess that case first (for example $x=3$ above). It tells you how to split the terms so that AM-GM or Cauchy-Schwarz becomes an equality exactly there.
:::

:::terms
- inequality | bất đẳng thức
- arithmetic mean | trung bình cộng
- geometric mean | trung bình nhân
- AM-GM inequality | bất đẳng thức Cô-si (AM-GM)
- Cauchy-Schwarz inequality | bất đẳng thức Bunhiacốpxki (Cauchy-Schwarz)
- sum of squares | tổng các bình phương
- equality case | trường hợp xảy ra dấu bằng
- least value | giá trị nhỏ nhất
:::

Inequalities ask you to find both the minimum and when equality holds. Only when you show the equality case is your solution truly complete.

## Similar exercises

:::exercise A square in disguise
Show that $x^2+9\ge6x$ for every real number $x$. When does equality hold?

::hint
**What you need:** move everything to one side.

**Steps:**
1. Write $x^2-6x+9$ as a square.
2. A square is never negative.

::solution
$x^2+9-6x=x^2-6x+9=(x-3)^2\ge0$, so $x^2+9\ge6x$.

Equality holds when $x-3=0$.

**Answer.** Equality holds only at $x=3$.
:::

:::exercise The least value of a sum
Find the least value of $x+\dfrac{16}{x}$ for $x>0$.

::hint
**What you need:** AM-GM for two numbers with a fixed product.

**Steps:**
1. The product of the two terms is $16$.
2. Use $a+b\ge2\sqrt{ab}$ and find when equality holds.

::solution
By AM-GM, $x+\dfrac{16}{x}\ge2\sqrt{16}=8$.

Equality holds when $x=\dfrac{16}{x}$, that is $x=4$. Check: $4+4=8$.

**Answer.** The least value is $8$, at $x=4$.
:::

:::exercise The best rectangle
A rectangle has perimeter $36$ cm. What is the greatest possible area?

::hint
**What you need:** AM-GM with a fixed sum.

**Steps:**
1. If the sides are $a$ and $b$, then $a+b=18$.
2. Use $ab\le\left(\dfrac{a+b}{2}\right)^2$.

::solution
The sides satisfy $a+b=18$. By AM-GM, $ab\le\left(\dfrac{18}{2}\right)^2=81$.

Equality holds when $a=b=9$, a square.

**Answer.** $81$ cm², for a $9$ cm by $9$ cm square.
:::

:::exercise A fixed sum
Real numbers $x$ and $y$ satisfy $x+y=8$. Find the least value of $x^2+y^2$.

::hint
**What you need:** Cauchy-Schwarz with the pair $(1, 1)$.

**Steps:**
1. $(x+y)^2\le(1^2+1^2)(x^2+y^2)$.
2. Divide by $2$.

::solution
$64=(x+y)^2\le2(x^2+y^2)$, so $x^2+y^2\ge32$.

Equality holds when $x=y=4$. Check: $16+16=32$.

**Answer.** $32$.
:::

:::exercise Three pairs
Show that $(a+b)(b+c)(c+a)\ge8abc$ for all positive numbers $a$, $b$, $c$.

::hint
**What you need:** AM-GM on each bracket.

**Steps:**
1. $a+b\ge2\sqrt{ab}$, and the same for the other two brackets.
2. Multiply the three inequalities (all sides are positive).

::solution
By AM-GM, $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$ and $c+a\ge2\sqrt{ca}$.

All sides are positive, so we may multiply: $(a+b)(b+c)(c+a)\ge8\sqrt{a^2b^2c^2}=8abc$.

**Answer.** The inequality holds, with equality only when $a=b=c$.
:::

## Application exercises

:::exercise Two reciprocals
Positive numbers $x$ and $y$ satisfy $x+y=1$. Find the least value of $\dfrac1x+\dfrac1y$.

::hint
**What you need:** the fraction form of Cauchy-Schwarz.

**Steps:**
1. $\dfrac{1^2}{x}+\dfrac{1^2}{y}\ge\dfrac{(1+1)^2}{x+y}$.
2. Find when equality holds.

::solution
$\dfrac1x+\dfrac1y\ge\dfrac{(1+1)^2}{x+y}=\dfrac41=4$.

Equality holds when $x=y=\dfrac12$. Check: $2+2=4$.

**Answer.** $4$.
:::

:::exercise Split the fraction
Find the least value of $x^2+\dfrac2x$ for $x>0$.

::hint
**What you need:** AM-GM for three numbers.

**Steps:**
1. Write $\dfrac2x=\dfrac1x+\dfrac1x$.
2. The product $x^2\times\dfrac1x\times\dfrac1x$ is constant.

::solution
$x^2+\dfrac1x+\dfrac1x\ge3\sqrt[3]{x^2\times\dfrac1x\times\dfrac1x}=3\sqrt[3]{1}=3$.

Equality holds when $x^2=\dfrac1x$, that is $x=1$. Check: $1+2=3$.

**Answer.** $3$, at $x=1$.
:::

:::exercise The nearest point on a line
Real numbers $x$ and $y$ satisfy $2x+y=5$. Find the least value of $x^2+y^2$.

::hint
**What you need:** Cauchy-Schwarz with the pair $(2, 1)$.

**Steps:**
1. $(2x+y)^2\le(2^2+1^2)(x^2+y^2)$.
2. Find the equality case from $\dfrac x2=\dfrac y1$.

::solution
$25=(2x+y)^2\le5(x^2+y^2)$, so $x^2+y^2\ge5$.

Equality holds when $x=2y$. Then $4y+y=5$, so $y=1$ and $x=2$. Check: $4+1=5$.

**Answer.** $5$.
:::

:::exercise Challenge: a product with a fixed sum
Positive numbers $a$, $b$, $c$ satisfy $a+b+c=12$. Find the greatest value of $abc$.

::hint
**What you need:** AM-GM for three numbers.

**Steps:**
1. $\sqrt[3]{abc}\le\dfrac{a+b+c}{3}$.
2. Cube both sides.

::solution
By AM-GM, $\sqrt[3]{abc}\le\dfrac{12}{3}=4$, so $abc\le4^3=64$.

Equality holds when $a=b=c=4$.

**Answer.** $64$.
:::

:::quiz
::mc NB
Which inequality is true for **all** real numbers $a$ and $b$?
A. $a^2+b^2\ge2ab$
B. $a+b\ge ab$
C. $a^2\ge a$
D. $a+b\ge2$
::key A
$a^2+b^2-2ab=(a-b)^2\ge0$. The others fail, for example at $a=b=\dfrac12$ for C and at $a=b=0$ for D.

::mc TH
What is the least value of $x+\dfrac{25}{x}$ for $x>0$?
A. $5$
B. $10$
C. $25$
D. $26$
::key B
By AM-GM, $x+\dfrac{25}{x}\ge2\sqrt{25}=10$, with equality at $x=5$.

::mc TH
Positive numbers $x$ and $y$ satisfy $x+y=10$. What is the greatest value of $xy$?
A. $20$
B. $50$
C. $25$
D. $100$
::key C
$xy\le\left(\dfrac{x+y}{2}\right)^2=25$, with equality at $x=y=5$.

::mc VD
Real numbers $x$ and $y$ satisfy $3x+4y=25$. What is the least value of $x^2+y^2$?
A. $5$
B. $625$
C. $49$
D. $25$
::key D
$625=(3x+4y)^2\le25(x^2+y^2)$, so $x^2+y^2\ge25$, with equality at $x=3$, $y=4$.

::tf NB TH TH VD
Decide whether each statement is true or false.
a) $x+\dfrac1x\ge2$ for every $x>0$.
b) Equality in $x+\dfrac1x\ge2$ holds at $x=2$.
c) $x^2+1\ge2x$ for every real number $x$.
d) The least value of $x+\dfrac1x$ for $x>0$ is $1$.
::key T F T F
By AM-GM, $x+\dfrac1x\ge2$ with equality only at $x=1$, so the least value is $2$. Also $x^2+1-2x=(x-1)^2\ge0$.

::sa TH
Find the least value of $x+\dfrac{36}{x}$ for $x>0$.
::key 12
By AM-GM, $x+\dfrac{36}{x}\ge2\sqrt{36}=12$, with equality at $x=6$.

::sa VD
Positive numbers $x$ and $y$ satisfy $x+y=1$. Find the least value of $\dfrac1x+\dfrac9y$.
::key 16
$\dfrac{1^2}{x}+\dfrac{3^2}{y}\ge\dfrac{(1+3)^2}{x+y}=16$, with equality at $x=\dfrac14$, $y=\dfrac34$.
:::
