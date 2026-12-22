---
title: "Algebraic expressions and polynomials in one variable"
slug: algebraic-expressions-and-polynomials-in-one-variable-grade-7
grade: 7
chapter: g7-algebraic-expressions
description: "Explore algebraic expressions and polynomials in one variable with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 7."
---

## Getting started

A box has a volume of $(x^3+6x^2+8x)$ cm³. It’s $x$ cm high and $(x+2)$ cm wide. How can you work backwards to find its length?

Working backwards from a volume means knowing how to write, add, multiply and divide expressions with letters. This guide takes those steps one at a time, starting from the simplest algebraic expressions.

## Key ideas

:::definition Algebraic expression
An algebraic expression is an expression made of numbers, letters (standing for numbers, called **variables**) and the signs of operations: addition, subtraction, multiplication, division and powers, possibly with brackets. When we replace the letters by numbers, we get the **value of the expression**.
:::

:::definition Degree, leading coefficient, constant term
Take a polynomial that has been simplified and arranged in descending powers.
- The **degree** of the polynomial is the highest exponent of the variable.
- The **leading coefficient** is the coefficient of the term with the highest exponent.
- The **constant term** is the term that has no variable (the coefficient of $x^0$).
:::

:::definition Root of a polynomial
A number $a$ is a **root** of the polynomial $P(x)$ if $P(a)=0$.
:::

:::theorem Rules for adding and subtracting polynomials
- To **add** two polynomials, remove the brackets, then combine the like terms (terms with the same power of the variable) by adding their coefficients.
- To **subtract** a polynomial $B$ from a polynomial $A$, write $A-(B)$, remove the brackets by **changing the sign of every term of $B$**, then combine the like terms.
:::

:::theorem Rules for multiplying polynomials
- **Monomial by monomial:** multiply the coefficients and multiply the powers of the variable, $ax^m\cdot bx^n=ab\,x^{m+n}$.
- **Monomial by polynomial:** multiply the monomial by each term of the polynomial and add the products, $A(B+C)=AB+AC$.
- **Polynomial by polynomial:** multiply each term of one polynomial by each term of the other and add the products, then combine like terms.
:::

:::definition Division of polynomials
Let $A$ (the dividend) and $B$ (the divisor) be polynomials with $B\neq0$. Dividing $A$ by $B$ gives a polynomial $Q$ (the **quotient**) and a polynomial $R$ (the **remainder**) such that
$$A=B\cdot Q+R,$$
where $R=0$ or the degree of $R$ is less than the degree of $B$. If $R=0$ we say that $A$ is **divisible** by $B$ and the division is exact; if $R\neq0$ it is a division with a remainder.
:::

## Worked examples

### Example 1. Testing possible roots by substitution

Use this when you want to check whether a number is a root, simply by substituting it.

:::example
Let $P(x)=x^3-2x^2+x-2$.

a) Find $P(0)$, $P(1)$ and $P(2)$.

b) Which of the numbers $0$, $1$, $2$ is a root of $P(x)$?

**Key idea.** $a$ is a root of $P(x)$ when $P(a)=0$.

**How to start**
1. a) Substitute $x=0$, $x=1$, $x=2$ into $P(x)$ in turn.
2. b) Compare each value with $0$.

**Solution**

a) $P(0)=-2$. We have $P(1)=1-2+1-2=-2$. We have $P(2)=8-8+2-2=0$.

b) Only $P(2)=0$, while $P(0)=-2\neq0$ and $P(1)=-2\neq0$.

So $x=2$ is a root of $P(x)$; the numbers $0$ and $1$ are not roots.

**Answer.** a) $-2$; $-2$; $0$; b) $x=2$.
:::

### Example 2. Expanding products of polynomials

When expanding products, writing terms in descending powers makes it much harder to lose one.

:::example
Work out:

a) $(x-2)(x^2+2x+4)$.

b) $(2x+3)(x-1)$.

**Key idea.** Multiply each term of one polynomial by each term of the other, then combine like terms.

**How to start**
1. a) There are $6$ products; two pairs of terms will cancel.
2. b) There are $4$ products; combine $-2x$ and $3x$.

**Solution**

To multiply two polynomials, we multiply each term of one polynomial by every term of the other and add the products.

a) We have
$$(x-2)(x^2+2x+4)=x^3+2x^2+4x-2x^2-4x-8.$$

Combining like terms:
$$x^3+(2x^2-2x^2)+(4x-4x)-8=x^3-8.$$

b) We have
$$(2x+3)(x-1)=2x^2-2x+3x-3=2x^2+x-3.$$

So a) the result is $x^3-8$; b) the result is $2x^2+x-3$.
:::

### Example 3. Dividing polynomials and checking the remainder

Polynomial division looks a lot like the long division you already know, so set it out in columns and go step by step.

:::example
Work out the following divisions and write each result in the form $A=B\cdot Q+R$:

a) $(x^2+3x+5)\div(x+1)$.

b) $(x^3+x^2-4x+5)\div(x-1)$.

**Key idea.** a division with a remainder stops when the degree of the remainder is less than the degree of the divisor.

**How to start**
1. a) Two steps of division; the remainder is a number.
2. b) Three steps of division; watch the signs when subtracting.

**Solution**

a) Step 1: $x^2\div x=x$; $x(x+1)=x^2+x$; $(x^2+3x)-(x^2+x)=2x$; bring down $5$ to get $2x+5$. Step 2: $2x\div x=2$; $2(x+1)=2x+2$; $(2x+5)-(2x+2)=3$. The remainder is $3$, of degree $0$, which is less than the degree $1$ of the divisor. So $x^2+3x+5=(x+1)(x+2)+3$.

b) Step 1: $x^3\div x=x^2$; $x^2(x-1)=x^3-x^2$; $(x^3+x^2)-(x^3-x^2)=2x^2$; bring down $-4x$ to get $2x^2-4x$. Step 2: $2x^2\div x=2x$; $2x(x-1)=2x^2-2x$; $(2x^2-4x)-(2x^2-2x)=-2x$; bring down $5$ to get $-2x+5$. Step 3: $-2x\div x=-2$; $-2(x-1)=-2x+2$; $(-2x+5)-(-2x+2)=3$. So $x^3+x^2-4x+5=(x-1)(x^2+2x-2)+3$.

**Answer.** a) quotient $x+2$, remainder $3$; b) quotient $x^2+2x-2$, remainder $3$.
:::

### Example 4. Modelling a rectangular plot with one variable

This type connects algebra with real life: from a description in words, you build an expression with a variable.

:::example
A rectangular plot of land is $4$ m longer than it is wide. Let the width be $x$ (m).

a) Write expressions for the perimeter and the area of the plot.

b) Find the perimeter and the area when $x=6$.

**Solution**

a) The length is $x+4$ (m). The perimeter is $2\cdot(x+x+4)=2(2x+4)=4x+8$ (m). The area is $x(x+4)$ (m²).

b) Substituting $x=6$ into the expressions, we get perimeter $4\cdot6+8=32$ (m) and area $6\cdot(6+4)=60$ (m²).

So a) the perimeter is $4x+8$ and the area is $x(x+4)$; b) when $x=6$ the perimeter is $32$ m and the area is $60$ m².
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Finding the degree before simplifying.**

**Common slip.** $x^3-x^3+2x$ has degree $3$.

**Why?** The two $x^3$ terms cancel.

**Try this instead.** It simplifies to $2x$, of degree $1$.
:::

:::warning
**Forgetting to change signs when subtracting.**

**Common slip.** $(2x^2+3x)-(x^2-3x)=2x^2+3x-x^2-3x=x^2$.

**Why?** The minus sign before the bracket changes the sign of both terms inside, so $-(-3x)=+3x$.

**Try this instead.** $2x^2+3x-x^2+3x=x^2+6x$.
:::

:::warning
**Dividing each term by the first term of the divisor.**

**Common slip.** $(x^2+7x+10)\div(x+2)=x^2\div x+7x\div x+10\div2=x+7+5$.

**Why?** Dividing term by term is only for a monomial divisor, and $x+2$ has two terms.

**Try this instead.** Set out the division step by step, which gives $x+5$.
:::

:::warning
**Wrong sign when squaring a negative number.**

**Common slip.** $3\cdot(-2)^2=-12$.

**Why?** $(-2)^2=(-2)(-2)=4$, not $-4$.

**Try this instead.** $3\cdot4=12$.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Multiply the quotient by the divisor, then add the remainder. You should get the polynomial you started with, including every sign.

### Recall

:::exercise Recall
Work out the following divisions:

a) $20x^6\div(5x^2)$.

b) $(-18x^4)\div(6x)$.

c) $15x^3\div(-5x^3)$.

::hint
**Key idea.** $ax^m\div bx^n=\dfrac ab\,x^{m-n}$.

**How to start**
1. Divide the coefficients.
2. Subtract the exponent of the divisor from the exponent of the dividend.

::solution
a) We have $20\div5=4$ and $x^6\div x^2=x^4$, so $20x^6\div(5x^2)=4x^4$.

b) We have $(-18)\div6=-3$ and $x^4\div x=x^3$, so $(-18x^4)\div(6x)=-3x^3$.

c) We have $15\div(-5)=-3$ and $x^3\div x^3=1$, so $15x^3\div(-5x^3)=-3$.

So a) $4x^4$; b) $-3x^3$; c) $-3$.
:::

:::exercise Recall
Let $A=4x^2-3x+7$ and $B=x^2+5x-2$. Find $A+B$ and $A-B$.

::hint
**Key idea.** To add, combine like terms; to subtract, change the sign of every term of $B$.

**How to start**
1. Combine $4x^2+x^2$, $-3x+5x$ and $7-2$.
2. For $A-B$, write $-x^2-5x+2$ after removing the brackets.

::solution
To add or subtract two polynomials, we remove the brackets and group the like terms (terms of the same degree).

We have
$$A+B=(4x^2+x^2)+(-3x+5x)+(7-2)=5x^2+2x+5.$$

We have
$$\begin{aligned}A-B&=4x^2-3x+7-x^2-5x+2\\&=(4x^2-x^2)+(-3x-5x)+(7+2)\\&=3x^2-8x+9.\end{aligned}$$

So $A+B=5x^2+2x+5$ and $A-B=3x^2-8x+9$.
:::

### Understanding

:::exercise Understanding
A cinema sells adult tickets at $40$ thousand đồng and child tickets at $25$ thousand đồng. A group has $a$ adults and $b$ children.

a) Write an expression for the total cost of the group's tickets.

b) Find the total cost when $a=3$ and $b=2$.

::hint
**Key idea.** The cost of tickets is the number of tickets times the price of one ticket.

**How to start**
1. a) The adult tickets cost $40a$ and the child tickets cost $25b$.
2. b) Substitute $a=3$, $b=2$ into the expression you wrote.

::solution
a) The adult tickets cost $40a$ (thousand đồng) and the child tickets cost $25b$ (thousand đồng). The total cost is $40a+25b$ (thousand đồng).

b) Substituting $a=3$, $b=2$, we get $40\cdot3+25\cdot2=120+50=170$.

So a) the total cost is $40a+25b$ thousand đồng; b) when $a=3$ and $b=2$ the group pays $170$ thousand đồng.
:::

:::exercise Understanding
Let $A(x)=3x+2x^2-x^3+x^2-4-2x$.

a) Simplify $A(x)$ and arrange it in descending powers.

b) State the degree, leading coefficient and constant term of $A(x)$.

::hint
**Key idea.** Combine the terms with the same power of the variable.

**How to start**
1. a) Combine $2x^2+x^2$ and $3x-2x$.
2. b) Read them off the arranged polynomial.

::solution
a) $A(x)=-x^3+(2x^2+x^2)+(3x-2x)-4=-x^3+3x^2+x-4$.

b) The highest exponent is $3$, so the degree is $3$. The leading coefficient is $-1$. The constant term is $-4$.

So $A(x)=-x^3+3x^2+x-4$, with degree $3$, leading coefficient $-1$ and constant term $-4$.
:::

:::exercise Understanding
Work out $(x^3+2x^2-x-2)\div(x+2)$.

::hint
**Key idea.** After the first step, the result of the subtraction may lose a term.

**How to start**
1. Divide $x^3$ by $x$, multiply by $x+2$ and subtract; the $2x^2$ terms cancel.
2. Bring down the next terms and carry on.

::solution
Step 1: $x^3\div x=x^2$; $x^2(x+2)=x^3+2x^2$; $(x^3+2x^2)-(x^3+2x^2)=0$; bring down $-x$ to get $-x$, then bring down $-2$ to get $-x-2$.

Step 2: $-x\div x=-1$; $-1\cdot(x+2)=-x-2$; $(-x-2)-(-x-2)=0$.

The remainder is $0$. So $(x^3+2x^2-x-2)\div(x+2)=x^2-1$.

Check: $(x+2)(x^2-1)=x^3-x+2x^2-2=x^3+2x^2-x-2$, which is correct.

**Answer.** $x^2-1$.
:::

### Application

:::exercise Application
Work out $(x^4-16)\div(x-2)$.

::hint
**Key idea.** Use a zero coefficient for each missing power, writing $x^4-16=x^4+0x^3+0x^2+0x-16$.

**How to start**
1. At each step the term of the quotient goes down by one power.
2. There are $4$ steps of division.

::solution
Write $x^4-16=x^4+0x^3+0x^2+0x-16$.

Step 1: $x^4\div x=x^3$; $x^3(x-2)=x^4-2x^3$; the difference is $2x^3$; bring down $0x^2$ to get $2x^3+0x^2$. Step 2: $2x^3\div x=2x^2$; $2x^2(x-2)=2x^3-4x^2$; the difference is $4x^2$; bring down $0x$ to get $4x^2+0x$. Step 3: $4x^2\div x=4x$; $4x(x-2)=4x^2-8x$; the difference is $8x$; bring down $-16$ to get $8x-16$. Step 4: $8x\div x=8$; $8(x-2)=8x-16$; the difference is $0$.

So $(x^4-16)\div(x-2)=x^3+2x^2+4x+8$.

Check: $(x-2)(x^3+2x^2+4x+8)=x^4+2x^3+4x^2+8x-2x^3-4x^2-8x-16=x^4-16$, which is correct.

**Answer.** $x^3+2x^2+4x+8$.
:::

:::exercise Application
A cuboid box has volume $(x^3+6x^2+8x)$ cm³ and height $x$ cm. Its base is a rectangle of width $(x+2)$ cm.

a) Find an expression for the area of the base.

b) Find an expression for the length of the base.

c) Find the length of the base when $x=2$.

::hint
**Key idea.** Volume equals base area times height; base area equals length times width.

**How to start**
1. a) Divide the volume by the height $x$.
2. b) Divide the base area by $x+2$.

::solution
a) The base area equals the volume divided by the height: $(x^3+6x^2+8x)\div x=x^2+6x+8$ (cm²).

b) The length of the base equals the base area divided by the width $x+2$. Step 1: $x^2\div x=x$; $x(x+2)=x^2+2x$; $(x^2+6x+8)-(x^2+2x)=4x+8$. Step 2: $4x\div x=4$; $4(x+2)=4x+8$; the difference is $0$. So the length of the base is $x+4$ (cm).

c) When $x=2$, the length of the base is $2+4=6$ (cm). Check: the volume is $8+24+16=48$ (cm³) and $4\cdot6\cdot2=48$.

So a) $x^2+6x+8$ (cm²); b) $x+4$ (cm); c) $6$ cm.
:::

:::exercise Application
(Revision of multiplying and adding polynomials.) Work out $(x^3-2x^2+x+4)\div(x-2)$, then check the result by multiplication.

::hint
**Key idea.** $A=B\cdot Q+R$.

**How to start**
1. After the first step, the result of the subtraction is just $x+4$.
2. Multiply $(x-2)$ by the quotient and add the remainder.

::solution
Step 1: $x^3\div x=x^2$; $x^2(x-2)=x^3-2x^2$; $(x^3-2x^2)-(x^3-2x^2)=0$; bring down $x$ and $4$ to get $x+4$ (the term in $x$ of the quotient is $0$). Step 2: $x\div x=1$; $1\cdot(x-2)=x-2$; $(x+4)-(x-2)=6$. The remainder is $6$, of degree $0$, which is less than the degree of the divisor.

The quotient is $x^2+1$ and the remainder is $6$. Check: $(x-2)(x^2+1)=x^3+x-2x^2-2=x^3-2x^2+x-2$ and $x^3-2x^2+x-2+6=x^3-2x^2+x+4$, which is correct.

So $x^3-2x^2+x+4=(x-2)(x^2+1)+6$.
:::

### Challenge

:::exercise Challenge
a) Show that the polynomial $x^2+4$ has no roots.

b) Find the roots of the polynomial $(x-1)(x+2)$.

::hint
**Key idea.** The square of any number is not negative; a product of two numbers is $0$ when one of them is $0$.

**How to start**
1. a) Compare $x^2$ with $0$, then deduce the result for $x^2+4$.
2. b) Set each factor equal to $0$.

::solution
a) For every number $x$ we have $x^2\geq0$, so $x^2+4\geq4>0$. So the value of $x^2+4$ is never $0$, which means the polynomial has no roots.

b) The product $(x-1)(x+2)$ is $0$ when $x-1=0$ or $x+2=0$, that is $x=1$ or $x=-2$. We see that for $x=1$, $(1-1)(1+2)=0$, and for $x=-2$, $(-2-1)(-2+2)=0$.

So a) the polynomial $x^2+4$ has no roots; b) the two roots are $x=1$ and $x=-2$.
:::

:::exercise Challenge
The polynomial $P(x)=ax^2+bx+3$ satisfies $P(2)=15$ and $P(-2)=7$. Find $a$ and $b$, then work out $P(3)$.

::hint
Compare the equations you get at 2 and $-2$. Which terms disappear when you add them?

::solution
Substitution gives $4a+2b=12$ and $4a-2b=4$. Adding gives $8a=16$, so $a=2$. The first equation then gives $b=2$. Finally, $P(3)=2\cdot9+2\cdot3+3=27$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [Algebraic expressions. Polynomials in one variable](lesson:algebraic-expressions)
- [Adding and subtracting polynomials in one variable. Multiplying polynomials in one variable](lesson:g7-add-subtract-polynomials)
- [Dividing polynomials in one variable](lesson:dividing-polynomials)

When you can work through the examples on your own, the [chapter review test](review:g7-algebraic-expressions) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
