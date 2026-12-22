---
title: "Special identities and factorising"
slug: special-identities-and-factorising-grade-8
grade: 8
chapter: g8-special-identities
description: "Explore special identities and factorising with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

Could you work out $103^2$ or $61\cdot59$ in your head? The trick is to spot a round number close to the numbers you’ve been given.

Spotting a nearby round number is really using an algebraic identity. This guide helps you master the seven special identities and use them to factorise polynomials.

## Key ideas

:::theorem Square of a sum
For any two numbers (or expressions) $a$ and $b$,
$$(a+b)^2=a^2+2ab+b^2.$$
The square of a sum equals the square of the first number, plus twice the product of the two numbers, plus the square of the second number.
:::

:::theorem Square of a difference
For any two numbers (or expressions) $a$ and $b$,
$$(a-b)^2=a^2-2ab+b^2.$$
The square of a difference equals the square of the first number, minus twice the product of the two numbers, plus the square of the second number.
:::

:::theorem Difference of two squares
For any two numbers (or expressions) $a$ and $b$,
$$a^2-b^2=(a-b)(a+b).$$
The difference of two squares equals the product of the difference and the sum of the two numbers.
:::

:::theorem Cube of a sum
For any two numbers (or expressions) $a$ and $b$,
$$(a+b)^3=a^3+3a^2b+3ab^2+b^3.$$
:::

:::theorem Cube of a difference
For any two numbers (or expressions) $a$ and $b$,
$$(a-b)^3=a^3-3a^2b+3ab^2-b^3.$$
:::

:::theorem Sum and difference of two cubes
For any two numbers (or expressions) $a$ and $b$,
$$a^3+b^3=(a+b)(a^2-ab+b^2),$$
$$a^3-b^3=(a-b)(a^2+ab+b^2).$$
:::

:::definition Factorising a polynomial
To **factorise a polynomial** is to rewrite it as a **product** of polynomials. Each polynomial in the product is a **factor**.
:::

## Worked examples

### Example 1. Completing algebraic identities

Use this to fill in a missing piece of an identity, which is also how quick mental calculations work.

:::example
Fill in the blanks to make a correct identity:

a) $x^2+10x+\ldots=(x+\ldots)^2$.

b) $9x^2-\ldots+4=(3x-2)^2$.

c) $\ldots-36=(x-6)(x+6)$.

**Key idea.** Compare with $a^2\pm2ab+b^2$ and $a^2-b^2$.

**How to start**
1. Find $a$ and $b$ from the terms you are given.
2. Work out the missing term.

**Solution**

a) We have $a=x$ and $2ab=10x$, so $b=5$. Hence $x^2+10x+25=(x+5)^2$.

b) We have $a=3x$, $b=2$, so the middle term is $2\cdot3x\cdot2=12x$. Hence $9x^2-12x+4=(3x-2)^2$.

c) $(x-6)(x+6)=x^2-36$, so the blank is $x^2$.

So a) $25$ and $5$; b) $12x$; c) $x^2$.
:::

### Example 2. Recognising cubes and their factors

Cube identities are longer, so keep a careful eye on the sign of each term.

:::example
Write each expression as the cube of a sum (or difference), or as a product:

a) $x^3+12x^2+48x+64$.

b) $8x^3-125$.

c) $27+x^3$.

**Key idea.** Read the identities backwards.

**How to start**
1. Recognise $a$ and $b$ (the first and last terms are cubes).
2. Choose the matching identity.

**Solution**

a) We see that $x^3=x^3$, $64=4^3$, $12x^2=3\cdot x^2\cdot4$ and $48x=3\cdot x\cdot4^2$. With $a=x$, $b=4$, the expression has the form $a^3+3a^2b+3ab^2+b^3$, so
$$x^3+12x^2+48x+64=x^3+3\cdot x^2\cdot4+3\cdot x\cdot4^2+4^3=(x+4)^3.$$

b) We have $8x^3=(2x)^3$ and $125=5^3$. Using the difference of two cubes $a^3-b^3=(a-b)(a^2+ab+b^2)$ with $a=2x$, $b=5$:
$$8x^3-125=(2x)^3-5^3=(2x-5)\left(4x^2+10x+25\right).$$

c) $27=3^3$. Using the sum of two cubes $a^3+b^3=(a+b)(a^2-ab+b^2)$ with $a=3$, $b=x$:
$$27+x^3=3^3+x^3=(3+x)\left(9-3x+x^2\right).$$

So a) $(x+4)^3$; b) $(2x-5)(4x^2+10x+25)$; c) $(3+x)(9-3x+x^2)$.
:::

### Example 3. Factorising by grouping terms

Factorising simplifies expressions and solves equations, and grouping terms is often the way in.

:::example
Factorise by grouping terms:

a) $xy+2x+3y+6$.

b) $x^2-2xy+x-2y$.

c) $a^2-ab-4a+4b$.

**Key idea.** Put terms together so that each group has a common factor and the groups share a new common factor.

**How to start**
1. Group the first two terms and the last two terms.
2. Take out the common factor in each group, then the new common factor.

**Solution**

We group the terms so that each group has a common factor, then take out the common factor of the whole expression.

a) Group the first two terms and the last two terms:
$$xy+2x+3y+6=(xy+2x)+(3y+6)=x(y+2)+3(y+2)=(y+2)(x+3).$$

b) Group the first two terms and the last two terms:
$$x^2-2xy+x-2y=(x^2-2xy)+(x-2y)=x(x-2y)+(x-2y)=(x-2y)(x+1).$$

c) Group the first two terms and the last two terms:
$$a^2-ab-4a+4b=(a^2-ab)-(4a-4b)=a(a-b)-4(a-b)=(a-b)(a-4).$$

So a) $(y+2)(x+3)$; b) $(x-2y)(x+1)$; c) $(a-b)(a-4)$.
:::

### Example 4. Expanding the square of a binomial

Expanding a binomial square with all three terms is the foundation for everything above.

:::example
Expand:

a) $(x+4)^2$.

b) $(3x-2y)^2$.

**Solution**

a) With $a=x$, $b=4$:
$$(x+4)^2=x^2+2\cdot x\cdot4+4^2=x^2+8x+16.$$

b) With $a=3x$, $b=2y$:
$$(3x-2y)^2=(3x)^2-2\cdot3x\cdot2y+(2y)^2=9x^2-12xy+4y^2.$$

So a) $x^2+8x+16$; b) $9x^2-12xy+4y^2$.
:::

## Common mistakes

These slips catch a lot of people, even after they have learned the rules. Reading them once makes it much easier to notice when you are about to make one.

:::warning
**Forgetting the term $2ab$.**

**Common slip.** $(x+3)^2=x^2+9$.

**Why?** It loses the two cross products $3x+3x$.

**Try this instead.** $(x+3)^2=x^2+6x+9$.
:::

:::warning
**Dropping the two middle terms.**

**Common slip.** $(x+2)^3=x^3+8$.

**Why?** $3\cdot x^2\cdot2$ and $3\cdot x\cdot2^2$ are missing.

**Try this instead.** $(x+2)^3=x^3+6x^2+12x+8$.
:::

:::warning
**Not taking out the whole common factor.**

**Common slip.** $6x^2y-9xy^2=3x(2xy-3y^2)$.

**Why?** The terms in the bracket still have the common factor $y$.

**Try this instead.** $6x^2y-9xy^2=3xy(2x-3y)$.
:::

:::warning
**Wrong sign on the last term.**

**Common slip.** $(x-4)^2=x^2-8x-16$.

**Why?** $(-4)^2=+16$.

**Try this instead.** $(x-4)^2=x^2-8x+16$.
:::

## Practice at four levels

The four levels get harder as you go, so start wherever feels comfortable. Even a rough attempt of your own makes the worked solution click much faster.

**Pause and check.** Expand your factors again. Compare each term with the original expression, paying particular attention to the middle term and its sign.

### Recall

:::exercise Recall
Expand:

a) $(x+7)^2$.

b) $(x-6)^2$.

c) $(2x+1)^2$.

::hint
**Key idea.** $(a+b)^2=a^2+2ab+b^2$ and $(a-b)^2=a^2-2ab+b^2$.

**How to start**
1. Identify $a$ and $b$.
2. Write the three terms $a^2$, $\pm2ab$, $b^2$.

::solution
Apply the identities for the square of a sum and the square of a difference:
$$(A+B)^2=A^2+2AB+B^2,\qquad(A-B)^2=A^2-2AB+B^2.$$

a) With $A=x$ and $B=7$, we have
$$(x+7)^2=x^2+2\cdot x\cdot7+7^2=x^2+14x+49.$$

b) With $A=x$ and $B=6$, we have
$$(x-6)^2=x^2-2\cdot x\cdot6+6^2=x^2-12x+36.$$

c) With $A=2x$ and $B=1$, we have
$$(2x+1)^2=(2x)^2+2\cdot2x\cdot1+1^2=4x^2+4x+1.$$

So a) $x^2+14x+49$; b) $x^2-12x+36$; c) $4x^2+4x+1$.
:::

:::exercise Recall
Expand:

a) $(x+1)^3$.

b) $(x-3)^3$.

c) $(2x+1)^3$.

::hint
**Key idea.** $(a+b)^3=a^3+3a^2b+3ab^2+b^3$ and $(a-b)^3=a^3-3a^2b+3ab^2-b^3$.

**How to start**
1. Identify $a$ and $b$.
2. Write the four terms, paying attention to the signs.

::solution
Use the identity for the cube of a sum $(A+B)^3=A^3+3A^2B+3AB^2+B^3$ and the cube of a difference $(A-B)^3=A^3-3A^2B+3AB^2-B^3$.

a) With $A=x$, $B=1$, we have
$$(x+1)^3=x^3+3\cdot x^2\cdot1+3\cdot x\cdot1^2+1^3=x^3+3x^2+3x+1.$$

b) With $A=x$, $B=3$, we have
$$(x-3)^3=x^3-3\cdot x^2\cdot3+3\cdot x\cdot3^2-3^3=x^3-9x^2+27x-27.$$

c) With $A=2x$, $B=1$, we have
$$(2x+1)^3=(2x)^3+3\cdot(2x)^2\cdot1+3\cdot2x\cdot1^2+1^3=8x^3+12x^2+6x+1.$$

So a) $x^3+3x^2+3x+1$; b) $x^3-9x^2+27x-27$; c) $8x^3+12x^2+6x+1$.
:::

### Understanding

:::exercise Understanding
Factorise:

a) $4x^2-6x$.

b) $12x^3y-18x^2y^2$.

c) $5x(y-2)-3(y-2)$.

::hint
**Key idea.** $AB+AC=A(B+C)$; the common factor has the greatest common divisor of the coefficients and the common variables with their smallest exponents.

**How to start**
1. Find the common factor.
2. Divide each term by the common factor and write the results in the bracket.

::solution
We take out the common factor: find the greatest common divisor of the coefficients and the common powers of the variables.

a) The two terms $4x^2$ and $6x$ have common factor $2x$. We have
$$4x^2-6x=2x\cdot2x-2x\cdot3=2x(2x-3).$$

b) The greatest common divisor of $12$ and $18$ is $6$; the common variable part is $x^2y$. The common factor is $6x^2y$, so
$$12x^3y-18x^2y^2=6x^2y\cdot2x-6x^2y\cdot3y=6x^2y(2x-3y).$$

c) The two terms have common factor $(y-2)$. We have
$$5x(y-2)-3(y-2)=(y-2)(5x-3).$$

So a) $2x(2x-3)$; b) $6x^2y(2x-3y)$; c) $(y-2)(5x-3)$.
:::

:::exercise Understanding
Factorise using identities:

a) $9x^2-16y^2$.

b) $x^2-10x+25$.

c) $4x^2+12x+9$.

::hint
**Key idea.** $A^2-B^2=(A-B)(A+B)$ and $A^2\pm2AB+B^2=(A\pm B)^2$.

**How to start**
1. Recognise the shape of the polynomial.
2. Identify $A$ and $B$ and write the result.

::solution
a) We have $9x^2=(3x)^2$ and $16y^2=(4y)^2$. Using the difference of two squares $A^2-B^2=(A-B)(A+B)$:
$$9x^2-16y^2=(3x)^2-(4y)^2=(3x-4y)(3x+4y).$$

b) We have $x^2$, $25=5^2$ and $10x=2\cdot x\cdot5$. Using the square of a difference $A^2-2AB+B^2=(A-B)^2$:
$$x^2-10x+25=x^2-2\cdot x\cdot5+5^2=(x-5)^2.$$

c) We have $4x^2=(2x)^2$, $9=3^2$ and $12x=2\cdot2x\cdot3$. Using the square of a sum $A^2+2AB+B^2=(A+B)^2$:
$$4x^2+12x+9=(2x)^2+2\cdot2x\cdot3+3^2=(2x+3)^2.$$

So a) $(3x-4y)(3x+4y)$; b) $(x-5)^2$; c) $(2x+3)^2$.
:::

:::exercise Understanding
Calculate mentally using identities:

a) $103^2$.

b) $98^2$.

c) $61\cdot59$.

::hint
**Key idea.** Rewrite each number as a multiple of $10$ or $100$ plus or minus a small number.

**How to start**
1. Write $103=100+3$, $98=100-2$, $61\cdot59=(60+1)(60-1)$.
2. Apply the matching identity.

::solution
We write each given number as a sum or a difference of a round number and a small number, then apply an identity.

a) $103=100+3$, so by the identity for the square of a sum,
$$103^2=(100+3)^2=100^2+2\cdot100\cdot3+3^2=10\,000+600+9=10\,609.$$

b) $98=100-2$, so by the identity for the square of a difference,
$$98^2=(100-2)^2=100^2-2\cdot100\cdot2+2^2=10\,000-400+4=9604.$$

c) We have $61=60+1$ and $59=60-1$, so by the difference of two squares identity,
$$61\cdot59=(60+1)(60-1)=60^2-1^2=3600-1=3599.$$

So a) $10\,609$; b) $9604$; c) $3599$.
:::

### Application

:::exercise Application
Factorise completely:

a) $3x^3-12x$.

b) $2x^2-12x+18$.

c) $x^4-16$.

::hint
**Key idea.** Take out a common factor first, then use identities; continue until no further factorising is possible.

**How to start**
1. Find a common factor of all terms (if there is one).
2. Factorise what remains using identities.

::solution
Factorising completely means continuing until no factor can be factorised further.

a) Take out the common factor $3x$, then use the difference of two squares:
$$3x^3-12x=3x\left(x^2-4\right)=3x(x-2)(x+2).$$

b) Take out the common factor $2$, then use the square of a difference:
$$2x^2-12x+18=2\left(x^2-6x+9\right)=2(x-3)^2.$$

c) Use the difference of two squares twice, since $x^4=(x^2)^2$ and $16=4^2$:
$$x^4-16=\left(x^2\right)^2-4^2=\left(x^2-4\right)\left(x^2+4\right)=(x-2)(x+2)\left(x^2+4\right).$$

The factor $x^2+4$ cannot be factorised further (over the real numbers).

So a) $3x(x-2)(x+2)$; b) $2(x-3)^2$; c) $(x-2)(x+2)(x^2+4)$.
:::

:::exercise Application
Suppose a rectangular plot has perimeter $20$ m and area $21$ m². Let its sides be $a$ and $b$ (in m). Find $a^2+b^2$, that is, the total area of the two squares built on the two sides.

::hint
**Key idea.** $a^2+b^2=(a+b)^2-2ab$.

**How to start**
1. Find $a+b$ from the perimeter and $ab$ from the area.
2. Substitute into the formula.

::solution
The perimeter is $2(a+b)=20$, so $a+b=10$. The area is $ab=21$. Hence
$$a^2+b^2=(a+b)^2-2ab=10^2-2\cdot21=100-42=58.$$
(Check: the sides are $3$ m and $7$ m, and $3^2+7^2=9+49=58$.)

So $a^2+b^2=58\ (\text{m}^2)$.

**Answer.** $58\ \text{m}^2$.
:::

:::exercise Application
Suppose a square piece of card with side $12$ cm has a square of side $8$ cm cut out of one corner. Find the area of what remains by factorising.

::hint
**Key idea.** The remaining area is $12^2-8^2=(12-8)(12+8)$.

**How to start**
1. Write the difference of two squares.
2. Factorise it into a product, then calculate.

::solution
The remaining area equals the area of the square card minus the area of the square that is cut out:
$$S=12^2-8^2.$$

Using the difference of two squares $A^2-B^2=(A-B)(A+B)$, we have
$$S=(12-8)(12+8)=4\cdot20=80\ (\text{cm}^2).$$

Check: $12^2-8^2=144-64=80$.

So the remaining area is $80\ \text{cm}^2$.
:::

### Challenge

:::exercise Challenge
Prove that for every integer $n$, the expression $n^3-n$ is divisible by $6$.

::hint
**Key idea.** $n^3-n=n(n^2-1)$; among three consecutive integers one is divisible by $3$ and at least one is even.

**How to start**
1. Factorise $n^3-n$ as a product of three consecutive integers.
2. Argue about divisibility by $2$ and by $3$.

::solution
$n^3-n=n(n^2-1)=n(n-1)(n+1)=(n-1)\,n\,(n+1)$, which is the product of three consecutive integers.

Among three consecutive integers there is at least one even number, so the product is divisible by $2$. Among them there is also exactly one multiple of $3$, so the product is divisible by $3$. Since $2$ and $3$ are coprime, the product is divisible by $2\cdot3=6$.

So $n^3-n$ is divisible by $6$ for every integer $n$.

**Answer.** $n^3-n=(n-1)n(n+1)$ is divisible by $6$.
:::

:::exercise Challenge
You know that $x+y=7$ and $x^2+y^2=29$. Can you find $x^3+y^3$ without finding $x$ and $y$ separately?

::hint
Square the sum to find $xy$. Which identity links the sum of two cubes to $x+y$ and $xy$?

::solution
Expanding $(x+y)^2$ gives $2xy=49-29=20$, so $xy=10$. Now $x^3+y^3=(x+y)[(x+y)^2-3xy]=7(49-30)=133$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Difference of two squares. Square of a sum or a difference](lesson:squares-identities)
- [Cube of a sum. Cube of a difference. Sum and difference of two cubes](lesson:cubes-of-sums-differences)
- [Factorising polynomials](lesson:factorising-polynomials)

Once the examples feel comfortable, try the [chapter review test](review:g8-special-identities), or choose a level below for more practice. Whatever the result, each question you revisit deepens your grip on this chapter a little more.
