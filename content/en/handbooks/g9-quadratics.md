---
title: "The function y = ax², quadratic equations and Vieta's theorem"
slug: the-function-y-ax2-quadratic-equations-and-vieta-s-theorem-grade-9
grade: 9
chapter: g9-quadratics
description: "Explore the function y = ax², quadratic equations and Vieta's theorem with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 9."
---

## Getting started

A phone drops from 5 million đồng to 4.05 million đồng after two successive discounts at the same percentage rate. What percentage did the shop take off each time?

The discount problem leads to a quadratic equation, the heart of this chapter. This guide moves from the graph of y = ax² to solving quadratic equations and Viète's theorem.

## Key ideas

:::definition The function $y=ax^2$
A function of the form $y=ax^2$, where $a$ is a real number other than $0$, is defined for every real number $x$. The number $a$ is called the **coefficient** of the function.
:::

:::definition Quadratic equation in one unknown
A quadratic equation in one unknown (a quadratic equation, for short) is an equation of the form
$$ax^2+bx+c=0,$$
where $x$ is the unknown and $a$, $b$, $c$ are given numbers called the **coefficients**, with $a\neq0$.
:::

:::theorem The quadratic formula
Consider the equation $ax^2+bx+c=0$ ($a\neq0$) and its **discriminant** $\Delta=b^2-4ac$.
- If $\Delta>0$, the equation has two distinct roots $x_1=\dfrac{-b+\sqrt\Delta}{2a}$, $x_2=\dfrac{-b-\sqrt\Delta}{2a}$.
- If $\Delta=0$, the equation has a repeated root $x_1=x_2=-\dfrac{b}{2a}$.
- If $\Delta<0$, the equation has no solutions.
:::

:::theorem The formula with the reduced discriminant
Consider the equation $ax^2+bx+c=0$ ($a\neq0$) with $b=2b'$ and the reduced discriminant $\Delta'=b'^2-ac$.
- If $\Delta'>0$, the equation has two distinct roots $x_{1,2}=\dfrac{-b'\pm\sqrt{\Delta'}}{a}$.
- If $\Delta'=0$, the equation has a repeated root $x_1=x_2=-\dfrac{b'}{a}$.
- If $\Delta'<0$, the equation has no solutions.
:::

:::theorem Viète's theorem
If $x_1$, $x_2$ are the two roots of the equation $ax^2+bx+c=0$ ($a\neq0$), then
$$x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}.$$
:::

:::theorem Finding roots mentally
- If $a+b+c=0$, the equation $ax^2+bx+c=0$ has the roots $x_1=1$, $x_2=\dfrac ca$.
- If $a-b+c=0$, the equation has the roots $x_1=-1$, $x_2=-\dfrac ca$.
:::

:::theorem Two numbers from their sum and product
If two numbers have sum $S$ and product $P$, then they are the roots of the equation
$$x^2-Sx+P=0.$$
Such numbers exist when $S^2-4P\geq0$.
:::

:::definition The steps for solving a problem by forming an equation
**Step 1.** Form the equation:
- Choose the unknown and state a suitable condition on it (with units);
- Express the other unknown quantities in terms of the unknown and the known quantities;
- Form an equation showing the relation between the quantities.

**Step 2.** Solve the equation.

**Step 3.** Check which roots of the equation satisfy the condition on the unknown, then conclude.
:::

## Worked examples

### Example 1. Testing points on a parabola

Use this to check whether a point lies on a parabola by substituting its coordinates.

:::example
Which of the points $A(1, 2)$, $B(-2, 8)$, $C(3, 18)$, $D(-1, -2)$ lie on the graph of $y=2x^2$?

**Key idea.** $M(x_0, y_0)$ lies on the graph exactly when $y_0=2x_0^2$.

**Try this.** Work out $2x_0^2$ for each point and compare it with $y_0$.

**Solution**

A point $M(x_0, y_0)$ lies on the graph of $y=2x^2$ exactly when $y_0=2x_0^2$. We check each point in turn:

- $A(1, 2)$: $2\cdot1^2=2$, equal to the $y$-coordinate of $A$. Point $A$ lies on the graph.
- $B(-2, 8)$: $2\cdot(-2)^2=8$, equal to the $y$-coordinate of $B$. Point $B$ lies on the graph.
- $C(3, 18)$: $2\cdot3^2=18$, equal to the $y$-coordinate of $C$. Point $C$ lies on the graph.
- $D(-1, -2)$: $2\cdot(-1)^2=2\neq-2$. Point $D$ does not lie on the graph.

So the points $A$, $B$, $C$ lie on the graph of $y=2x^2$; the point $D$ does not.

**Answer.** $A$, $B$, $C$.
:::

### Example 2. Rearranging equations into quadratic form

Many equations only reveal themselves as quadratics after rearranging, so tidy them up first.

:::example
Solve the following equations:

a) $(x+1)(x-3)=2x-7$.

b) $x(x+2)=3(x+4)$.

**Key idea.** Expand and rearrange into the form $ax^2+bx+c=0$.

**How to start**
1. Expand both sides and move everything to the left-hand side.
2. Solve the resulting quadratic equation.

**Solution**

a) Expanding the left-hand side, we have $(x+1)(x-3)=x^2-2x-3$. The equation becomes
$$x^2-2x-3=2x-7\iff x^2-4x+4=0.$$

This equation has $a=1$, $b'=-2$, $c=4$, so $\Delta'=(-2)^2-1\cdot4=0$.

Hence the equation has the repeated root $x_1=x_2=-\dfrac{b'}{a}=2$.

So the equation has the solution $x=2$.

b) Expanding both sides, we have
$$x^2+2x=3x+12\iff x^2-x-12=0.$$

This equation has $a=1$, $b=-1$, $c=-12$, so
$$\Delta=(-1)^2-4\cdot1\cdot(-12)=1+48=49>0,\quad \sqrt\Delta=7.$$

The equation has two distinct roots
$$x_1=\frac{1+7}{2}=4;\qquad x_2=\frac{1-7}{2}=-3.$$

So the equation has two solutions, $x=4$ and $x=-3$.

**Answer.** a) $x=2$; b) $x=4$, $x=-3$.
:::

### Example 3. Using the sum and product of the roots

Viète's theorem gives the sum and product of the roots without solving the equation.

:::example
Let $x_1$, $x_2$ be the roots of the equation $x^2-3x-5=0$. Without solving the equation, find:

a) $x_1^2+x_2^2$.

b) $\dfrac1{x_1}+\dfrac1{x_2}$.

c) $x_1^2x_2+x_1x_2^2$.

**Key idea.** $S=x_1+x_2$, $P=x_1x_2$; write each expression in terms of $S$ and $P$.

**How to start**
1. Check that the equation has two roots and find $S$, $P$.
2. Use $S^2-2P$, $\dfrac SP$ and $x_1x_2(x_1+x_2)=PS$.

**Solution**

The equation $x^2-3x-5=0$ has $a=1$ and $c=-5$ of opposite signs, so it has two distinct roots $x_1$, $x_2$. By Viète's theorem,
$$S=x_1+x_2=3;\qquad P=x_1x_2=-5.$$

a) We have
$$x_1^2+x_2^2=\left(x_1+x_2\right)^2-2x_1x_2=S^2-2P=3^2-2\cdot(-5)=9+10=19.$$

b) Since $P=-5\neq0$, we have $x_1\neq0$ and $x_2\neq0$. Then
$$\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}=\frac{S}{P}=\frac{3}{-5}=-\frac35.$$

c) Taking out the common factor, we have
$$x_1^2x_2+x_1x_2^2=x_1x_2\left(x_1+x_2\right)=PS=(-5)\cdot3=-15.$$

So a) $x_1^2+x_2^2=19$; b) $\dfrac1{x_1}+\dfrac1{x_2}=-\dfrac35$; c) $x_1^2x_2+x_1x_2^2=-15$.
:::

### Example 4. Planning a daily production target

When a real problem leads to a quadratic, check each root against the conditions of the question.

:::example
According to plan, a production team must make $600$ products, the same number each day. Thanks to a technical improvement, the team makes $10$ more products each day and finishes $2$ days ahead of plan. How many products per day did the plan require?

**Key idea.** $\text{number of days}=\dfrac{\text{total number of products}}{\text{rate}}$.

**How to start**
1. Let the planned rate be $x$ (products per day), $x\in\mathbb{N}^*$.
2. Form the equation $\dfrac{600}{x}-\dfrac{600}{x+10}=2$.

**Solution**

Let the planned number of products per day be $x$ ($x\in\mathbb{N}^*$). From the problem we have the equation

$$\frac{600}{x}-\frac{600}{x+10}=2\Leftrightarrow6000=2x(x+10)\Leftrightarrow x^2+10x-3000=0.$$

We have $\Delta'=25+3000=3025$ and $\sqrt{\Delta'}=55$, so $x=-5+55=50$ (satisfies the condition) or $x=-60$ (rejected).

So the plan required $50$ products per day.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Squaring the coefficient as well.**

**Common slip.** For $y=-2x^2$ at $x=-3$, working out $y=(-2\cdot(-3))^2=36$.

**Why?** Only $x$ is squared.

**Try this instead.** $y=-2\cdot(-3)^2=-18$. Many people slip here.
:::

:::warning
**Wrong sign of $b$.** Wrong: for $2x^2-5x+2=0$, writing $x=\dfrac{-5\pm3}{4}$. Why is it wrong? Because $-b=-(-5)=5$. Right: $x=\dfrac{5\pm3}{4}$.
:::

:::warning
**Forgetting to check $\Delta$.** Wrong: for $x^2-2x+5=0$, writing $S=2$, $P=5$, so $x_1^2+x_2^2=4-10=-6$. Why is it wrong? Because $\Delta'=1-5<0$, so the equation has no solutions, and a sum of two squares cannot be negative anyway. Right: check that $\Delta\geq0$ first.
:::

:::warning
**Not checking the condition.** Wrong: "the speed is $30$ km/h or $-40$ km/h". Right: reject the roots that break the condition ($x>0$) before concluding. Many people forget this.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** If you have two roots, check their sum and product against the coefficients. Then ask whether both roots make sense in the original problem.

### Recall

:::exercise Recall
Consider the function $y=3x^2$. Find the value of $y$ when $x=-2$, $x=0$, $x=\dfrac13$ and $x=\sqrt3$.

::hint
**Key idea.** Substitute the value of $x$ into the formula, square first, then multiply by $3$.

**How to start**
1. Work out $x^2$ for each value.
2. Multiply the result by $3$.

::solution
Substituting each value of $x$ in turn into $y=3x^2$, we get:

- For $x=-2$: $y=3\cdot(-2)^2=3\cdot4=12$.
- For $x=0$: $y=3\cdot0^2=0$.
- For $x=\dfrac13$: $y=3\cdot\left(\dfrac13\right)^2=3\cdot\dfrac19=\dfrac13$.
- For $x=\sqrt3$: $y=3\cdot\left(\sqrt3\right)^2=3\cdot3=9$.

So the values of $y$ are $12$; $0$; $\dfrac13$; $9$ respectively.
:::

:::exercise Recall
Solve the following equations:

a) $5x^2-20=0$.

b) $-2x^2+6x=0$.

::hint
**Key idea.** If $b=0$, rewrite as $x^2=k$; if $c=0$, take out a common factor.

**How to start**
1. a) Rearrange and divide by $5$.
2. b) Write $-2x(x-3)=0$.

::solution
a) $5x^2-20=0$, so $5x^2=20$, that is $x^2=4$.

Hence $x=2$ or $x=-2$.

So the equation has two solutions, $x=2$ and $x=-2$.

b) Taking out the common factor, we have
$$-2x^2+6x=0\iff -2x(x-3)=0.$$

So $-2x=0$ or $x-3=0$, so $x=0$ or $x=3$.

So the equation has two solutions, $x=0$ and $x=3$.

**Answer.** a) $x=2$, $x=-2$; b) $x=0$, $x=3$.
:::

### Understanding

:::exercise Understanding
Without solving, find the sum and the product of the roots (if any) of each equation:

a) $x^2-6x+2=0$.

b) $3x^2+5x-4=0$.

c) $x^2+x+1=0$.

::hint
**Key idea.** Viète's theorem, used only when the equation has roots.

**How to start**
1. Check that $\Delta\geq0$ or that $a$ and $c$ have opposite signs.
2. Work out $-\dfrac ba$ and $\dfrac ca$.

::solution
First we check whether the equation has roots, then we apply Viète's theorem: if the equation $ax^2+bx+c=0$ has roots $x_1$, $x_2$, then $x_1+x_2=-\dfrac ba$ and $x_1x_2=\dfrac ca$.

a) The equation $x^2-6x+2=0$ has $b'=-3$ and $\Delta'=(-3)^2-1\cdot2=7>0$, so it has two distinct roots. By Viète's theorem,
$$x_1+x_2=6;\qquad x_1x_2=2.$$

b) The equation $3x^2+5x-4=0$ has $a=3$ and $c=-4$ of opposite signs, so it has two distinct roots. By Viète's theorem,
$$x_1+x_2=-\frac53;\qquad x_1x_2=-\frac43.$$

c) The equation $x^2+x+1=0$ has $\Delta=1^2-4\cdot1\cdot1=-3<0$, so it has no solutions; there is no sum or product to find.

So a) the sum is $6$ and the product is $2$; b) the sum is $-\dfrac53$ and the product is $-\dfrac43$; c) the equation has no solutions.
:::

:::exercise Understanding
Make a table of values and draw the graph of $y=-\dfrac12x^2$ for $x\in\{-4, -2, 0, 2, 4\}$. Describe the position of the graph.

::hint
**Key idea.** If $a<0$, the parabola lies below the $x$-axis and $O$ is its highest point.

**How to start**
1. Work out $y$ at each value of $x$.
2. Plot the points and join them with a smooth curve.

::solution
We have the table of values:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y$ | $-8$ | $-2$ | $0$ | $-2$ | $-8$ |

So the graph is a parabola with vertex $O$ through these points, lying below the $x$-axis with the $y$-axis as its axis of symmetry; $O$ is its highest point.

**Answer.** A parabola with vertex $O$ through the points in the table, lying below the $x$-axis.
:::

:::exercise Understanding
Find two consecutive even natural numbers whose product is $224$.

::hint
**Key idea.** Two consecutive even numbers differ by $2$.

**How to start**
1. Let the smaller number be $x$ and the larger $x+2$.
2. Solve $x(x+2)=224$.

::solution
Let the smaller number be $x$ ($x$ an even natural number). We have the equation $x(x+2)=224\Leftrightarrow x^2+2x-224=0$. We have $\Delta'=1+224=225$, so $x=-1+15=14$ (satisfies the condition) or $x=-1-15=-16$ (rejected).

So the two numbers are $14$ and $16$.
:::

### Application

:::exercise Application
Suppose the price of a mobile phone falls from $5$ million đồng to $4.05$ million đồng after two reductions, each by the same percentage of the price just before it. By what percentage is the price reduced each time?

::hint
**Key idea.** Each reduction by $r$ multiplies the price by $1-r$.

**How to start**
1. Form the equation $5(1-r)^2=4.05$ with $0<r<1$.
2. Solve it as $X^2=k$.

::solution
Let the rate of each reduction be $r$ ($0<r<1$). From the problem we have the equation

$$5(1-r)^2=4.05\Leftrightarrow(1-r)^2=0.81\Leftrightarrow1-r=0.9\ \text{(since }1-r>0).$$

Hence $r=0.1$.

So the price is reduced by $10\%$ each time.
:::

:::exercise Application
A rectangular sports pitch has a perimeter of $120$ m and an area of $875$ m². Find its length and width.

::hint
**Key idea.** The two sides have sum $S=60$ and product $P=875$.

**How to start**
1. Form the equation $x^2-60x+875=0$.
2. Solve it with the reduced discriminant.

::solution
The two sides of the pitch are the roots of $x^2-60x+875=0$. We have $\Delta'=900-875=25$, so $x=30\pm5$, that is $x=35$ or $x=25$.

So the pitch is $35$ m long and $25$ m wide.
:::

:::exercise Application
a) Solve the equation $2x^2-3x-5=0$.

b) Find the coordinates of the points where the parabola $(P): y=x^2$ meets the line $(d): y=x+2$.

c) Solve the equation $x^2-2\sqrt2x-6=0$.

::hint
**Key idea.** The quadratic formula; the $x$-coordinates of the points where $(P)$ meets $(d)$ are the roots of $x^2=x+2$.

**How to start**
1. a) Work out $\Delta$.
2. b) Solve $x^2-x-2=0$, then work out $y=x^2$.
3. c) Use $b'=-\sqrt2$.

::solution
a) The equation $2x^2-3x-5=0$ has $a=2$, $b=-3$, $c=-5$. We have
$$\Delta=(-3)^2-4\cdot2\cdot(-5)=9+40=49>0,\quad \sqrt\Delta=7.$$

The equation has two distinct roots
$$x_1=\frac{3+7}{4}=\frac52;\qquad x_2=\frac{3-7}{4}=-1.$$

So the equation has two solutions, $x=\dfrac52$ and $x=-1$.

b) The $x$-coordinates of the intersection points of $(P)$ and $(d)$ are the solutions of the equation
$$x^2=x+2\iff x^2-x-2=0.$$

We have $\Delta=(-1)^2-4\cdot1\cdot(-2)=9$, $\sqrt\Delta=3$, so $x_1=\dfrac{1+3}{2}=2$ and $x_2=\dfrac{1-3}{2}=-1$.

For $x=2$ we get $y=2^2=4$; for $x=-1$ we get $y=(-1)^2=1$.

So $(P)$ and $(d)$ meet at the two points $(2, 4)$ and $(-1, 1)$.

c) The equation $x^2-2\sqrt2x-6=0$ has $a=1$, $b'=-\sqrt2$, $c=-6$. We have
$$\Delta'=\left(-\sqrt2\right)^2-1\cdot(-6)=2+6=8>0,\quad \sqrt{\Delta'}=2\sqrt2.$$

The equation has two distinct roots
$$x_1=\sqrt2+2\sqrt2=3\sqrt2;\qquad x_2=\sqrt2-2\sqrt2=-\sqrt2.$$

So the equation has two solutions, $x=3\sqrt2$ and $x=-\sqrt2$.

**Answer.** a) $\dfrac52$; $-1$. b) $(2, 4)$, $(-1, 1)$. c) $3\sqrt2$; $-\sqrt2$.
:::

### Challenge

:::exercise Challenge
In grade 9 science (the lesson on kinetic and potential energy), the kinetic energy of an object of mass $m$ (kg) moving at speed $v$ (m/s) is $W=\dfrac12mv^2$ (J). Suppose a ball has mass $0.4$ kg; then $W=0.2v^2$.

a) Find the kinetic energy of the ball when $v=10$ m/s.

b) The ball has kinetic energy $45$ J. What is its speed?

::hint
**Key idea.** $W=0.2v^2$ is a function of the form $y=ax^2$ with $a=0.2$; the speed $v>0$.

**How to start**
1. Substitute $v=10$.
2. Solve $0.2v^2=45$.

::solution
a) We have $W=0.2\cdot10^2=20$ (J).

b) $0.2v^2=45\Leftrightarrow v^2=225$. Since $v>0$, $v=15$.

So the kinetic energy is $20$ J, and the required speed is $15$ m/s.

**Remark.** Multiplying the speed by $1.5$ multiplies the kinetic energy by $1.5^2=2.25$; a vehicle going twice as fast has four times the kinetic energy.

**Answer.** a) $20$ J; b) $15$ m/s.
:::

:::exercise Challenge
The parabola $y=x^2$ meets the line $y=mx+4$ at two points. Their $y$-coordinates add up to 17. Find the positive value of $m$.

::hint
The two horizontal coordinates are roots of one quadratic. How can you express the sum of their squares in terms of their sum and product?

::solution
The intersections satisfy $x^2-mx-4=0$. By Viète’s formulae, $x_1+x_2=m$ and $x_1x_2=-4$. Thus $17=x_1^2+x_2^2=m^2+8$. Since $m$ is positive, $m=3$. The two points are $(-1,1)$ and $(4,16)$.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [The function y = ax² (a ≠ 0)](lesson:function-y-equals-ax2)
- [Quadratic equations in one unknown](lesson:quadratic-equations)
- [Viète's theorem and its applications](lesson:vietes-theorem)
- [Solving word problems by forming equations](lesson:g9-equation-word-problems)

When you can work through the examples on your own, the [chapter review test](review:g9-quadratics) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
