---
title: "Linear functions and their graphs"
slug: linear-functions-and-their-graphs-grade-8
grade: 8
chapter: g8-linear-equations-functions
description: "Explore linear functions and their graphs with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

A car park charges 12,000 đồng on entry and another 4,000 đồng per hour. Where can you see each charge on a graph of cost against time?

Every part of that price shows up somewhere on the graph, which is exactly the idea behind this chapter. The guide moves from what a function is to linear functions, their graphs and their gradients.

## Key ideas

:::definition Function
If a quantity $y$ depends on a changing quantity $x$ in such a way that for **each** value of $x$ we can find **exactly one** corresponding value of $y$, then $y$ is called a **function** of $x$, and $x$ is called the **variable**.

We write $y=f(x)$. The value of the function $f$ at $x=a$ is written $f(a)$.
:::

:::definition Graph of a function
The **graph of a function** $y=f(x)$ is the set of all points $M(x, f(x))$ on the coordinate plane, for $x$ in the domain.
:::

:::theorem The graph of a linear function
The graph of a linear function $y=ax+b$, where $a\ne0$, is a straight line. It is called the line $y=ax+b$.

To draw the graph, find two distinct points on it, then draw the straight line through them.
:::

:::definition Linear function and gradient
In this guide, a **linear function** has the form $y=ax+b$, where $a$ and $b$ are given numbers and $a\neq0$. Its graph is a **straight line**.

The number $a$ is called the **gradient** of the line $y=ax+b$.
:::

:::theorem Gradient from two points
The line through the points $A(x_1, y_1)$ and $B(x_2, y_2)$ with $x_1\neq x_2$ has gradient
$$a=\frac{y_2-y_1}{x_2-x_1}.$$
:::

:::theorem Position of two lines
Let $d: y=ax+b$ and $d': y=a'x+b'$ be two lines.
- $d\parallel d'$ (parallel) when $a=a'$ and $b\neq b'$.
- $d\equiv d'$ (coincident) when $a=a'$ and $b=b'$.
- $d$ and $d'$ intersect when $a\neq a'$.
:::

## Worked examples

### Example 1. Testing whether a point lies on a line

Use this to check whether a point lies on a graph by substituting its coordinates.

:::example
Which of the points $A(1, 2)$, $B(2, 2)$, $C(0, 3)$, $D(-1, 4)$ lie on the graph of $y=-x+3$?

**Key idea.** a point $(a, b)$ lies on the graph when $b=f(a)$.

**How to start**
1. Work out $-a+3$ for each point.
2. Compare with the $y$-coordinate.

**Solution**

A point lies on the graph of $y=-x+3$ when its coordinates satisfy the relation $y=-x+3$. We substitute the x-coordinate of each point into the formula and compare the result with the y-coordinate.

For $A(1, 2)$: $-1+3=2$, which equals the y-coordinate $2$, so $A$ lies on the graph.

For $B(2, 2)$: $-2+3=1\neq2$, so $B$ does not lie on the graph.

For $C(0, 3)$: $-0+3=3$, which equals the y-coordinate $3$, so $C$ lies on the graph.

For $D(-1, 4)$: $-(-1)+3=4$, which equals the y-coordinate $4$, so $D$ lies on the graph.

So $A$, $C$, $D$ lie on the graph of $y=-x+3$.

**Answer.** $A$, $C$, $D$.
:::

### Example 2. Drawing a line through its intercepts

The graph of a linear function is a straight line, so two points are all you need.

:::example
Draw the graph of $y=2x+6$ using its two intercepts.

**Key idea.** Set $x=0$ to find the point on the y-axis; set $y=0$ to find the point on the x-axis.

**How to start**
1. Find the two points $P$ and $Q$.
2. Draw the straight line $PQ$.

**Solution**

The graph of a linear function is a straight line, so it is enough to find two distinct points on it. We choose its two intercepts with the coordinate axes.

Intercept with the y-axis: setting $x=0$, we get $y=2\cdot0+6=6$. The point is $P(0, 6)$.

Intercept with the x-axis: setting $y=0$, we get $2x+6=0$, so $2x=-6$ and $x=-3$. The point is $Q(-3, 0)$.

To draw it: in the coordinate plane $Oxy$, plot the points $P(0, 6)$ and $Q(-3, 0)$, then draw the straight line through them.

So the graph of $y=2x+6$ is the straight line $PQ$ through $P(0, 6)$ and $Q(-3, 0)$.
:::

### Example 3. Plotting a line with a fractional gradient

The gradient tells you how steep a line is and which way it slopes, even when it is a fraction.

:::example
Draw the graph of $y=\dfrac{x}{2}+1$.

**Key idea.** Drawing a line needs only two points.

**How to start**
1. Choose two easy values of $x$, for example $0$ and $2$.
2. Work out $y$ and join the two points.

**Solution**

The graph of a linear function is a straight line, so we only need two distinct points on it.

For $x=0$, $y=\dfrac02+1=1$, giving the point $(0, 1)$.

For $x=2$, $y=\dfrac22+1=2$, giving the point $(2, 2)$.

The table of values is:

| $x$ | $0$ | $2$ |
|---|---|---|
| $y$ | $1$ | $2$ |

Draw the coordinate axes $Oxy$, plot the points $(0, 1)$ and $(2, 2)$ and join them; this gives the required line. Since $a=\dfrac12>0$, the line rises. It also passes through $(-2, 0)$, because when $x=-2$ we get $y=\dfrac{-2}{2}+1=0$.

So the graph of $y=\dfrac{x}{2}+1$ is the line through the points $(0, 1)$ and $(2, 2)$.
:::

### Example 4. When does a table define a function?

When a function is given as a table, check that every input has exactly one output.

:::example
In each table, is $y$ a function of $x$?

a) Table 1:

| $x$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $y$ | $5$ | $5$ | $6$ | $7$ |

b) Table 2:

| $x$ | $1$ | $2$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $3$ | $4$ | $5$ | $6$ |

**Solution**

a) Each value of $x$ ($1$, $2$, $3$, $4$) has exactly one value of $y$. The values $x=1$ and $x=2$ both give $y=5$, but this does not break the definition. So $y$ is a function of $x$.

b) The value $x=2$ has two values $y=4$ and $y=5$. So $y$ is not a function of $x$.
:::

## Common mistakes

If you have tripped over any of these, you are in good company. Each one comes with the reason and a fix, so you understand it rather than just memorise it.

:::warning
**Confusing a function with a one-to-one relation.**

**Common slip.** "the table $x:1,2$ with $y:5,5$ is not a function because the two $y$ values are equal".

**Why?** The definition requires only that each $x$ has exactly one $y$.

**Try this instead.** It is still a function; a relation fails only when one $x$ gives two different $y$.
:::

:::warning
**Forgetting the condition $a\ne0$.** Wrong: “$y=5$ is linear with $a=0$.” Correct: it is a constant function, because the value never changes.
:::

:::warning
**Using the constant term as the gradient.**

**Common slip.** The gradient of $y=3x-2$ is $-2$.

**Why?** The gradient is the coefficient of $x$, while $-2$ is the $y$-coordinate where the line meets the $y$-axis.

**Try this instead.** The gradient of $y=3x-2$ is $3$.
:::

:::warning
**Evaluating at a point outside the domain.**

**Common slip.** $f(2)=\dfrac{3}{2-2}=\dfrac30=0$ for $f(x)=\dfrac{3}{x-2}$.

**Why?** We cannot divide by $0$, so $f(2)$ is not defined.

**Try this instead.** Check the domain before substituting.
:::

## Practice at four levels

Take your time and work upwards from recall. Getting stuck for a minute on scratch paper is part of how an idea settles in.

**Pause and check.** Pick two points on the line and divide the change in height by the change in horizontal position. Repeat with another pair. Does the gradient stay the same?

### Recall

:::exercise Recall
Find the gradient $a$ and the constant $b$ of each function:

a) $y=-3x+5$.

b) $y=\dfrac{x}{4}-1$.

c) $y=4-2x$.

d) $y=7x$.

::hint
**Key idea.** Write each one in the form $y=ax+b$.

**How to start**
1. Put the term containing $x$ first.
2. Read off $a$ and $b$.

::solution
A linear function has the form $y=ax+b$, where $a$ is the gradient and $b$ is the constant (the $y$-intercept). We bring each function to this form.

a) The function $y=-3x+5$ already has the form $y=ax+b$, so $a=-3$, $b=5$.

b) $y=\dfrac{x}{4}-1=\dfrac14x-1$, so $a=\dfrac14$, $b=-1$.

c) $y=4-2x=-2x+4$, so $a=-2$, $b=4$.

d) $y=7x=7x+0$, so $a=7$, $b=0$.

So a) $(a, b)=(-3, 5)$; b) $\left(\dfrac14, -1\right)$; c) $(-2, 4)$; d) $(7, 0)$.
:::

:::exercise Recall
Which of the following formulas give a linear function? For each linear function, state $a$ and $b$.

a) $y=4x+1$; b) $y=-3x$; c) $y=6$; d) $y=x^2-4$.

::hint
**Key idea.** a linear function has the form $y=ax+b$, where $a\ne0$.

**How to start**
1. Write each formula as $y=ax+b$ if possible.
2. Rule out the case where $a=0$ and the formula with an $x^2$ term.

::solution
A linear function has the form $y=ax+b$, where $a$ and $b$ are given numbers and $a\neq0$. We examine each formula.

a) The formula $y=4x+1$ has the form $y=ax+b$ with $a=4\neq0$, $b=1$. It is a linear function.

b) The formula $y=-3x$ can be written as $y=-3x+0$ with $a=-3\neq0$, $b=0$. It is a linear function.

c) The formula $y=6$ can be written as $y=0x+6$, which has $a=0$. It is not a linear function.

d) The formula $y=x^2-4$ contains $x^2$ and does not have the form $y=ax+b$. It is not a linear function.

So formulas a) and b) give linear functions, with a) $a=4$, $b=1$ and b) $a=-3$, $b=0$.

**Answer.** a) and b) are linear functions.
:::

### Understanding

:::exercise Understanding
In each table, is $y$ a function of $x$?

a) $x:0,1,2,3$ and $y:1,3,5,7$.

b) $x:1,1,2$ and $y:2,3,4$.

::hint
**Key idea.** Each value of $x$ must have exactly one value of $y$.

**How to start**
1. See whether any value of $x$ is repeated.
2. If so, compare the corresponding values of $y$.

::solution
The quantity $y$ is a function of the quantity $x$ if each value of $x$ determines exactly one value of $y$.

a) The values of $x$, namely $0$, $1$, $2$, $3$, are all different, and each value of $x$ has exactly one value of $y$ (respectively $1$, $3$, $5$, $7$). Hence $y$ is a function of $x$.

b) The value $x=1$ appears twice and corresponds to two different values $y=2$ and $y=3$. One value of $x$ gives two values of $y$, so $y$ is not a function of $x$.

So in table a) $y$ is a function of $x$; in table b) $y$ is not a function of $x$.

**Answer.** a) a function. b) not a function.
:::

:::exercise Understanding
Write the equation of the line through:

a) $A(-1, -3)$ and $B(2, 3)$.

b) $A(0, 5)$ and $B(4, 1)$.

::hint
**Key idea.** $a=\dfrac{y_2-y_1}{x_2-x_1}$, then find $b$.

**How to start**
1. Work out the gradient $a$.
2. Substitute the coordinates of one point to find $b$.

::solution
Let the required line be $y=ax+b$. The gradient of the line through $A(x_A, y_A)$ and $B(x_B, y_B)$ is $a=\dfrac{y_B-y_A}{x_B-x_A}$ (where $x_A\neq x_B$).

a) For $A(-1, -3)$ and $B(2, 3)$, we have
$$a=\frac{3-(-3)}{2-(-1)}=\frac63=2.$$

The line passes through $A$, so $-3=2\cdot(-1)+b$, hence $b=-3+2=-1$. The equation of the line is $y=2x-1$.

Check with $B$: $2\cdot2-1=3$, correct.

b) For $A(0, 5)$ and $B(4, 1)$, we have
$$a=\frac{1-5}{4-0}=\frac{-4}{4}=-1.$$

The line meets the $y$-axis at $A(0, 5)$, so $b=5$. The equation of the line is $y=-x+5$.

Check with $B$: $-4+5=1$, correct.

So a) $y=2x-1$; b) $y=-x+5$.
:::

:::exercise Understanding
Find the domain of each function:

a) $y=\dfrac{2}{x+3}$.

b) $y=\dfrac{x-1}{2x-6}$.

c) $y=x^2+1$.

::hint
**Key idea.** The denominator must not be $0$.

**How to start**
1. Set the denominator equal to $0$ and solve to find the value to exclude.
2. In c) there is no denominator.

::solution
The domain of a function given by a formula is the set of values of $x$ for which the expression makes sense.

a) The expression $\dfrac{2}{x+3}$ makes sense when the denominator is non-zero, that is $x+3\neq0$. Hence $x\neq-3$.

b) The expression $\dfrac{x-1}{2x-6}$ makes sense when $2x-6\neq0$, that is $2x\neq6$. Hence $x\neq3$.

c) The expression $x^2+1$ is a polynomial, so it makes sense for every value of $x$. Hence the domain is $\mathbb R$.

So the domains of the functions are: a) $x\neq-3$; b) $x\neq3$; c) $\mathbb R$.
:::

### Application

:::exercise Application
Make a table of values of $y=x+1$ for $x=-2,-1,0,1,2$ and describe the shape of the graph.

::hint
**Key idea.** The graph is the set of points $(x, y)$.

**How to start**
1. Work out $y$ for each value of $x$.
2. Mark the points and observe them.

::solution
We get the table:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $y$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

The points $(-2, -1)$, $(-1, 0)$, $(0, 1)$, $(1, 2)$, $(2, 3)$ lie on a straight line rising to the right.

So the graph of $y=x+1$ is a straight line.

**Answer.** A straight line through the points in the table.
:::

:::exercise Application
Without drawing, find where the graph of $y=-\dfrac12x+3$ meets each coordinate axis.

::hint
**Key idea.** On the y-axis, $x=0$; on the x-axis, $y=0$.

**How to start**
1. Set $x=0$.
2. Solve $-\dfrac12x+3=0$.

::solution
The intersection with the y-axis has x-coordinate $x=0$; the intersection with the x-axis has y-coordinate $y=0$.

Intersection with the y-axis: setting $x=0$, we get $y=-\dfrac12\cdot0+3=3$. The point is $(0, 3)$.

Intersection with the x-axis: setting $y=0$, we get the equation
$$-\frac12x+3=0.$$
Hence $-\dfrac12x=-3$; multiplying both sides by $-2$, we get $x=6$. The point is $(6, 0)$.

So the graph meets the y-axis at $(0, 3)$ and the x-axis at $(6, 0)$.
:::

:::exercise Application
A car park charges an entry fee of 12 thousand đồng and a further 4 thousand đồng for each hour. Let $t$ be the number of hours and $C$ the cost in thousands of đồng, where $0\le t\le8$.

a) Write $C$ in terms of $t$. b) Find the cost for $5$ hours. c) Give the two endpoints of the part of the graph that fits the situation.

::hint
**Key idea.** Total cost equals the initial fee plus the time-based charge.

**How to start**
1. Form a rule of the form $C=at+b$.
2. Substitute $t=5$, then substitute the boundary values $t=0$ and $t=8$.

::solution
Let $t$ (hours) be the parking time and $C$ (thousands of đồng) the cost, where $0\le t\le8$.

a) The cost consists of the entry fee of $12$ thousand đồng and $4t$ thousand đồng for $t$ hours. Hence
$$C=4t+12.$$

b) For $t=5$, we have $C=4\cdot5+12=20+12=32$ (thousand đồng).

c) On $0\le t\le8$ the graph of $C=4t+12$ is a line segment. Its two endpoints correspond to $t=0$ and $t=8$.

When $t=0$: $C=4\cdot0+12=12$, giving the point $(0, 12)$.

When $t=8$: $C=4\cdot8+12=44$, giving the point $(8, 44)$.

So a) $C=4t+12$; b) the cost for $5$ hours is $32$ thousand đồng; c) the endpoints of the part of the graph are $(0, 12)$ and $(8, 44)$.
:::

### Challenge

:::exercise Challenge
Prove that the three points $A(1, 3)$, $B(2, 5)$, $C(4, 9)$ are collinear (lie on one straight line).

::hint
**Key idea.** Three points are collinear when the gradients of $AB$ and $AC$ are equal.

**How to start**
1. Find the gradient of line $AB$.
2. Find the gradient of line $AC$ and compare.

::solution
The gradient of $AB$ is $\dfrac{5-3}{2-1}=2$. The gradient of $AC$ is $\dfrac{9-3}{4-1}=\dfrac63=2$. The two gradients are equal and the lines $AB$ and $AC$ both pass through $A$, so they coincide.

So $A$, $B$, $C$ are collinear (all lie on the line $y=2x+1$).
:::

:::exercise Challenge
Two hire plans charge $y_A=30+8x$ and $y_B=54+5x$ for a journey of $x$ km. Both prices are in thousands of đồng. Where do the two graphs meet? Which plan costs less for a 12 km trip?

::hint
At the intersection both plans charge the same amount for the same journey.

::solution
Set $30+8x=54+5x$. Then $3x=24$, so $x=8$ and both plans cost 94,000 đồng. The graphs meet at $(8,94)$. At 12 km the costs are 126,000 and 114,000 đồng respectively, so plan B saves 12,000 đồng.
:::

## Keep learning

If you get stuck, follow the link for the step you want to revisit. These lessons are the basis for the examples and questions in this guide.

- [The idea of a function and its graph](lesson:intro-functions-graphs)
- [Linear functions and their graphs](lesson:linear-functions-graphs)
- [The gradient of a straight line](lesson:gradient-of-a-line)

When you can work through the examples on your own, the [chapter review test](review:g8-linear-equations-functions) is a good place to check yourself. If you would rather take it more slowly, pick a level below.
