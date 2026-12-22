---
title: "Polynomials in several variables"
slug: polynomials-in-several-variables-grade-8
grade: 8
chapter: g8-polynomials
description: "Explore polynomials in several variables with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

Can a long expression full of $x$ and $y$ have the same value for every pair of numbers you choose? In the ninth practice problem, look for terms that cancel as soon as you remove the brackets.

The secret is to simplify before you substitute anything. This guide helps you work neatly with monomials, polynomials in several variables and the operations on them.

## Key ideas

:::definition Monomial
A **monomial** is a number, a variable or a product of numbers and variables raised to non-negative integer powers. A non-zero constant has degree $0$. The zero polynomial has no degree in this guide.
:::

:::definition Monomial in simplest form, coefficient, variable part, degree
A monomial **in simplest form** is a monomial made of one number multiplied by powers of the variables, with each variable appearing only once.

In the monomial in simplest form $-5x^2y$:
- the number $-5$ is the **coefficient**;
- $x^2y$ is the **variable part**;
- the **degree** of the monomial is the sum of the exponents of the variables: $2+1=3$.
:::

:::definition Like monomials
Two monomials with non-zero coefficients and **the same variable part** are called **like monomials**.

To add (subtract) like monomials, add (subtract) the coefficients and keep the variable part the same.
:::

:::theorem Multiplying two monomials
To multiply two monomials, multiply the coefficients together and multiply the variable parts together (for the same variable, add the exponents):
$$(a\,x^m y^n)\cdot(b\,x^p y^q)=ab\,x^{m+p}y^{n+q}.$$
:::

:::definition Polynomial
A **polynomial** is a sum of monomials. Each monomial in the sum is a **term** of the polynomial. A term that is just a number is the **constant term**.

To **simplify a polynomial** is to add its like terms. The **degree of a polynomial** is the highest degree among its terms in simplified form.
:::

:::theorem Multiplying a monomial by a polynomial
To multiply a monomial by a polynomial, multiply the monomial by each term of the polynomial and add the products:
$$A(B+C-D)=AB+AC-AD.$$
:::

:::theorem Multiplying two polynomials
To multiply one polynomial by another, multiply each term of the first by every term of the second and add the products:
$$(A+B)(C+D)=AC+AD+BC+BD.$$
Then simplify by adding like terms.
:::

:::definition Divisibility
Let $A$ and $B$ be monomials with $B\neq0$. We say that $A$ is **divisible** by $B$ if every variable of $B$ is also a variable of $A$, with an exponent no larger than its exponent in $A$. The quotient $A\div B$ is then a monomial.
:::

## Worked examples

### Example 1. Reading the coefficient and degree of a monomial

Use this to read the coefficient, variables and degree of a monomial.

:::example
For the monomial $-4x^3yz^2$, give:

a) its coefficient;

b) its variable part;

c) its degree.

**Key idea.** The coefficient is the number in front; the degree is the sum of the exponents (remember $y=y^1$).

**How to start**
1. Find the number in front.
2. Write the variable part that is left.
3. Add the exponents $3$, $1$, $2$.

**Solution**

The monomial $-4x^3yz^2$ is already simplified: it is a number (the coefficient) times powers of distinct variables.

a) The coefficient is the number in front of the variables, that is $-4$.

b) The variable part consists of the variables with their exponents, that is $x^3yz^2$.

c) The degree is the sum of the exponents of the variables: $3+1+2=6$ (the variable $y$ has exponent $1$).

So the coefficient is $-4$, the variable part is $x^3yz^2$ and the degree is $6$.
:::

### Example 2. Adding and subtracting polynomials

Adding and subtracting polynomials is really collecting like terms, so arrange them first.

:::example
Let $M=x^2+2xy-y^2$ and $N=3x^2-xy+2y^2$. Find $M+N$ and $M-N$.

**Key idea.** Adding and subtracting polynomials in two variables works just as for one variable.

**How to start**
1. Add the terms with the same variable part $x^2$, $xy$, $y^2$.
2. For $M-N$, change the signs of the terms of $N$.

**Solution**

To add two polynomials, we remove the brackets and group the like terms.
$$\begin{aligned}M+N&=(x^2+2xy-y^2)+(3x^2-xy+2y^2)\\&=(x^2+3x^2)+(2xy-xy)+(-y^2+2y^2)\\&=4x^2+xy+y^2.\end{aligned}$$

When a minus sign comes before a pair of brackets, change the sign of every term inside as you remove them.
$$\begin{aligned}M-N&=(x^2+2xy-y^2)-(3x^2-xy+2y^2)\\&=x^2+2xy-y^2-3x^2+xy-2y^2\\&=(x^2-3x^2)+(2xy+xy)+(-y^2-2y^2)\\&=-2x^2+3xy-3y^2.\end{aligned}$$

So $M+N=4x^2+xy+y^2$ and $M-N=-2x^2+3xy-3y^2$.
:::

### Example 3. Dividing each term by a monomial

When dividing by a monomial, work through one term at a time so nothing is missed.

:::example
Carry out the divisions:

a) $12x^3y^2\div(-4xy)$.

b) $(15x^4y^3-10x^2y^2+5xy)\div(5xy)$.

c) $(8x^3-4x^2+6x)\div(2x)$.

**Key idea.** Divide the coefficients, divide powers of the same variable ($x^m\div x^n=x^{m-n}$); to divide a polynomial by a monomial, divide each term.

**How to start**
1. Divide the coefficients.
2. Divide the powers of the same variable, then add the quotients.

**Solution**

We use the rule for dividing a monomial by a monomial (divide the coefficients, then divide the powers of the same base) and for dividing a polynomial by a monomial (divide each term by that monomial).

a) We have
$$12x^3y^2\div(-4xy)=\left(12\div(-4)\right)\cdot\left(x^3\div x\right)\cdot\left(y^2\div y\right)=-3x^2y.$$

b) Divide each term by $5xy$:
$$\begin{aligned}(15x^4y^3-10x^2y^2+5xy)\div(5xy)&=15x^4y^3\div(5xy)-10x^2y^2\div(5xy)+5xy\div(5xy)\\&=3x^3y^2-2xy+1.\end{aligned}$$

c) Divide each term by $2x$:
$$(8x^3-4x^2+6x)\div(2x)=8x^3\div(2x)-4x^2\div(2x)+6x\div(2x)=4x^2-2x+3.$$

So a) $-3x^2y$; b) $3x^3y^2-2xy+1$; c) $4x^2-2x+3$.
:::

### Example 4. Which expressions are monomials?

Before calculating, decide which expressions are monomials and which are not.

:::example
Of the expressions $5$, $-x^2y$, $2x+3$, $\dfrac{4}{y}$, $\dfrac{1}{3}xy^2$, which are monomials?

**Solution**

Check whether each expression is a number, a variable or a product of numbers and variables:

- $5$ is a number, so it is a monomial.
- $-x^2y$ is a product of $-1$ and variables, so it is a monomial.
- $2x+3$ contains an addition, so it is not a monomial.
- $\dfrac{4}{y}$ has a variable in the denominator, so it is not a monomial.
- $\dfrac{1}{3}xy^2$ is a product of the number $\dfrac13$ and variables, so it is a monomial.

So there are three monomials: $5$, $-x^2y$ and $\dfrac{1}{3}xy^2$.
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Thinking that $x+y$ is a monomial.** Some people write: $x+y$ is a monomial. The slip is that a monomial only has multiplication between numbers and variables, never addition. Right: $x+y$ is not a monomial.
:::

:::warning
**Not changing signs when removing a bracket with a minus sign.**

**Common slip.** $(x^2-3x)-(2x^2-x)=x^2-3x-2x^2-x$.

**Why?** The $-$ sign in front of the bracket acts on both $2x^2$ and $-x$.

**Try this instead.** $x^2-3x-2x^2+x=-x^2-2x$.
:::

:::warning
**Wrong sign when multiplying by a negative.**

**Common slip.** $-2x(x-3)=-2x^2-6x$.

**Why?** $(-2x)\cdot(-3)=+6x$.

**Try this instead.** $-2x(x-3)=-2x^2+6x$.
:::

:::warning
**Finding the degree by multiplying the exponents.** It is tempting to say the degree of $x^2y^3$ is $2\cdot3=6$. But the degree is the sum of the exponents, so the right answer is $2+3=5$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Try $x=2$ and $y=1$ in both expressions. A mismatch reveals an error. A match is a useful check, but you still need the algebra to prove the identity.

### Recall

:::exercise Recall
Find the coefficient and the degree of each monomial:

a) $6x^3y^2$.

b) $-x^2yz$.

c) $15$.

::hint
**Key idea.** The degree of a monomial is the sum of the exponents of its variables; a non-zero number has degree $0$.

**How to start**
1. Write the monomial as "number times variable part".
2. Add the exponents.

::solution
a) Coefficient $6$, degree $3+2=5$.

b) Coefficient $-1$, degree $2+1+1=4$.

c) Coefficient $15$, degree $0$.

So a) $6$ and $5$; b) $-1$ and $4$; c) $15$ and $0$.
:::

:::exercise Recall
Find the products:

a) $3x^2(2x-5)$.

b) $-2xy(x^2-3y+1)$.

c) $\dfrac12x(4x^2-6x+2)$.

::hint
**Key idea.** Multiply the monomial by each term of the polynomial; $x^m\cdot x^n=x^{m+n}$.

**How to start**
1. Multiply the monomial by the first, second and third terms.
2. Watch the sign of each product.

::solution
We use the rule for multiplying a monomial by a polynomial: $A(B+C)=AB+AC$.

a) Multiply $3x^2$ by each term in the bracket:
$$3x^2(2x-5)=3x^2\cdot2x-3x^2\cdot5=6x^3-15x^2.$$

b) Multiply $-2xy$ by each term in the bracket:
$$\begin{aligned}-2xy(x^2-3y+1)&=-2xy\cdot x^2+(-2xy)(-3y)+(-2xy)\cdot1\\&=-2x^3y+6xy^2-2xy.\end{aligned}$$

c) Multiply $\dfrac12x$ by each term in the bracket:
$$\frac12x(4x^2-6x+2)=\frac12x\cdot4x^2-\frac12x\cdot6x+\frac12x\cdot2=2x^3-3x^2+x.$$

So a) $6x^3-15x^2$; b) $-2x^3y+6xy^2-2xy$; c) $2x^3-3x^2+x$.
:::

### Understanding

:::exercise Understanding
Of the expressions $-3$, $x^2y$, $x-2y$, $\dfrac{5}{x}$, $\dfrac{2}{3}ab$, $y^3$, which are monomials?

::hint
**Key idea.** a monomial is a number, a variable, or a product of numbers and variables.

**How to start**
1. See whether the expression contains an addition or a subtraction.
2. See whether any variable is in a denominator.

::solution
A monomial is an algebraic expression consisting only of a number, or a variable, or a product of numbers and variables (including powers of variables with natural-number exponents).

The expression $-3$ is a number, so it is a monomial.

The expression $x^2y$ is a product of variables, so it is a monomial.

The expression $x-2y$ contains a subtraction, so it is not a monomial.

The expression $\dfrac{5}{x}$ has a variable in the denominator, so it is not a monomial.

The expression $\dfrac23ab$ is a product of a number and variables, so it is a monomial.

The expression $y^3$ is a power of a variable, so it is a monomial.

So the monomials are $-3$, $x^2y$, $\dfrac23ab$, $y^3$.
:::

:::exercise Understanding
Work out:

a) $6xy^2+(-2xy^2)+xy^2$.

b) $9x^3y-4x^3y-x^3y$.

::hint
**Key idea.** For like monomials, add or subtract the coefficients and keep the variable part.

**How to start**
1. Check that the monomials have the same variable part.
2. Work out the algebraic sum of the coefficients.

::solution
The monomials in each part are like monomials (same variable part), so we add or subtract the coefficients and keep the variable part.

a) We have
$$6xy^2+(-2xy^2)+xy^2=(6-2+1)xy^2=5xy^2.$$

b) We have
$$9x^3y-4x^3y-x^3y=(9-4-1)x^3y=4x^3y.$$

So a) the result is $5xy^2$; b) the result is $4x^3y$.
:::

:::exercise Understanding
Let $A=2x^2-3x+5$ and $B=-x^2+4x-1$. Find $A+B$ and $A-B$.

::hint
**Key idea.** $A-B=A+(-B)$; when removing a bracket with a $-$ sign, change the signs.

**How to start**
1. Write $A+B$ and collect like terms.
2. Write $A-B$, change the signs of the terms of $B$, then collect.

::solution
To add two polynomials, we remove the brackets and group the like terms.
$$\begin{aligned}A+B&=(2x^2-3x+5)+(-x^2+4x-1)\\&=(2x^2-x^2)+(-3x+4x)+(5-1)\\&=x^2+x+4.\end{aligned}$$

To subtract, when removing brackets preceded by a minus sign we change the sign of every term inside.
$$\begin{aligned}A-B&=(2x^2-3x+5)-(-x^2+4x-1)\\&=2x^2-3x+5+x^2-4x+1\\&=(2x^2+x^2)+(-3x-4x)+(5+1)\\&=3x^2-7x+6.\end{aligned}$$

So $A+B=x^2+x+4$ and $A-B=3x^2-7x+6$.
:::

### Application

:::exercise Application
Suppose a shop sells $(2x+5)$ kg of rice per day at $(x+3)$ thousand đồng per kilogram. Write a polynomial for the daily takings (in thousand đồng), then find it when $x=10$.

::hint
**Key idea.** Takings $=$ number of kilograms $\times$ price per kilogram.

**How to start**
1. Multiply the two polynomials.
2. Substitute $x=10$.

::solution
The takings are $(2x+5)(x+3)=2x^2+6x+5x+15=2x^2+11x+15$ (thousand đồng).

When $x=10$, the takings are $2\cdot100+11\cdot10+15=325$ (thousand đồng). (Check: $25\cdot13=325$.)

So the takings are $2x^2+11x+15$ thousand đồng, which equals $325$ thousand đồng when $x=10$.
:::

:::exercise Application
Find the mistakes in Ha's work and correct them.

a) $4x^2+3x^2=7x^4$.

b) $(-2x)\cdot(3x^2)=-6x^2$.

c) The degree of the monomial $5x^3y$ is $3$.

::hint
**Key idea.** Adding like monomials keeps the variable part; multiplying monomials adds the exponents; the degree is the sum of the exponents.

**How to start**
1. See which rule each part should use.
2. Check by replacing $x$ with $2$.

::solution
We check each step of Ha's work against the rules for monomials.

a) Rule: when adding like monomials, we add the coefficients and keep the variable part. Ha made a mistake in the variable part (writing $x^4$). The correct work is
$$4x^2+3x^2=(4+3)x^2=7x^2.$$
Try $x=2$: $4\cdot4+3\cdot4=16+12=28$ and $7\cdot4=28$.

b) Rule: when multiplying powers with the same base, we add the exponents. Ha made a mistake in the exponent, because $x\cdot x^2=x^{1+2}=x^3$. The correct work is
$$(-2x)\cdot(3x^2)=(-2\cdot3)\cdot x^3=-6x^3.$$

c) The degree of a monomial is the sum of the exponents of its variables. Ha forgot the exponent of $y$ (which is $1$). The correct work is that the degree of $5x^3y$ is $3+1=4$.

So Ha made a mistake in all three parts; the correct results are a) $7x^2$; b) $-6x^3$; c) degree $4$.
:::

:::exercise Application
Find the polynomial $C$ such that $C+(x^2-2xy)=3x^2+xy-y^2$.

::hint
**Key idea.** If $C+B=A$ then $C=A-B$.

**How to start**
1. Write $C=(3x^2+xy-y^2)-(x^2-2xy)$.
2. Remove the brackets (changing signs), then simplify.

::solution
From $C+(x^2-2xy)=3x^2+xy-y^2$, to find $C$ we subtract the known term from the sum:
$$C=(3x^2+xy-y^2)-(x^2-2xy).$$

Removing the brackets preceded by a minus sign (changing the sign of every term inside) and grouping like terms:
$$\begin{aligned}C&=3x^2+xy-y^2-x^2+2xy\\&=(3x^2-x^2)+(xy+2xy)-y^2\\&=2x^2+3xy-y^2.\end{aligned}$$

So $C=2x^2+3xy-y^2$.
:::

### Challenge

:::exercise Challenge
Prove that the value of the expression
$$E=(4x^2-3xy+y^2+7)+(-x^2+2xy-3y^2)-(3x^2-xy-2y^2)$$
does not depend on $x$ or $y$.

::hint
**Key idea.** Simplify the polynomial; if every term containing a variable cancels, only a number remains.

**How to start**
1. Remove the brackets, changing signs in the third bracket.
2. Group the terms with the same variable part $x^2$, $xy$, $y^2$.

::solution
$E=4x^2-3xy+y^2+7-x^2+2xy-3y^2-3x^2+xy+2y^2$. Grouping like terms:
$$\begin{aligned} E&=(4x^2-x^2-3x^2)+(-3xy+2xy+xy)+(y^2-3y^2+2y^2)+7\\ &=0+0+0+7=7. \end{aligned}$$
So $E=7$ for all $x$, $y$, and the value of $E$ does not depend on $x$ or $y$.
:::

:::exercise Challenge
Find $x$ and $y$ if $x+y=7$ and $(2x-y)(x+3y)-(x-y)(2x+5y)=42$.

::hint
Expand the products and collect like terms. Can you spot a factor whose value you already know?

::solution
The squared terms in $x$ cancel, leaving $2xy+2y^2=2y(x+y)$. Since $x+y=7$, the equation becomes $14y=42$. This gives $y=3$ and $x=4$. Substitution gives $5\cdot13-1\cdot23=42$, as required.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Monomials](lesson:monomials)
- [Polynomials. Adding and subtracting polynomials](lesson:polynomials-several-variables)
- [Multiplying polynomials. Dividing a polynomial by a monomial](lesson:g8-multiplying-polynomials)

When you can solve the examples without peeking at the solutions, give the [chapter review test](review:g8-polynomials) a go. If anything still feels shaky, a practice level below will help it settle.
