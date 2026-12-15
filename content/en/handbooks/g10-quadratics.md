---
title: Quadratic functions
slug: quadratic-functions-grade-10
grade: 10
chapter: functions-quadratics
description: A summary of functions, quadratic functions, the sign of a quadratic and radical equations, with eight worked problem types and practice.
minutes: 150
---

:::goals
- Find the domain of a function, evaluate a function given by one or several formulas, and prove that a function is increasing or decreasing on an interval.
- Find the vertex and the axis of symmetry of a quadratic function, draw up its table of variations and find its greatest or least value.
- Build the formula of a quadratic function from given information.
- Find the sign of a quadratic expression, solve quadratic inequalities and find the parameter $m$ for which a quadratic is always positive or always negative.
- Solve the two types of radical equation that reduce to quadratic equations and reject extraneous solutions.
- Solve real-life problems about parabolic arches, the height of a thrown object and maximum profit.
:::

A shop that lowers its price sells more, but makes less on each item. How big a discount gives the largest total profit? A ball is kicked into the air and falls back down: when is it higher than the roof? Will a lorry fit under a curved arch? These sound like different questions, yet once you write them as formulas, all three lead to an expression of the form $ax^2+bx+c$. Once you understand quadratic functions and the sign of a quadratic expression, you can answer them by calculation rather than by guessing.

This handbook gathers the whole chapter in one place. Read the Key facts first, and pay attention to the lines that explain why, because understanding the reason stays with you longer than memorising. Then work through each problem type: read the method, and follow the worked examples slowly, especially the way they are set out. Finally, try the practice questions on paper yourself. Open a hint only when you are genuinely stuck, and open the solution only once you have an answer of your own.

## Key facts

### 1. Functions and graphs

:::definition Function
Let $D\subset\mathbb{R}$ be a non-empty set. If each value $x\in D$ corresponds to **one and only one** value $y\in\mathbb{R}$, we have a **function** $y=f(x)$.
- $x$ is the variable and $D$ is the **domain** of the function.
- The **range** is $T=\{f(x)\mid x\in D\}$.
- The **graph** of the function is the set of points $M(x, f(x))$ in the coordinate plane, with $x\in D$.
:::

When a function is given by a formula and nothing else is said, its domain is the set of values of $x$ for which the formula makes sense:

| Expression | Condition for it to make sense |
|---|---|
| $\dfrac{A}{B}$ | $B\neq 0$ |
| $\sqrt{A}$ | $A\ge 0$ |
| $\dfrac{A}{\sqrt{B}}$ | $B>0$ |

:::definition Increasing and decreasing functions
Let $y=f(x)$ be defined on an interval $K$.
- The function is **increasing** on $K$ if for all $x_1, x_2\in K$ with $x_1<x_2$ we have $f(x_1)<f(x_2)$.
- The function is **decreasing** on $K$ if for all $x_1, x_2\in K$ with $x_1<x_2$ we have $f(x_1)>f(x_2)$.
:::

Increasing means that as $x$ grows, $y$ grows: the graph rises from left to right. To prove it, we usually look at the quotient
$$T=\frac{f(x_2)-f(x_1)}{x_2-x_1}\qquad(x_1, x_2\in K,\ x_1\neq x_2).$$
If $T>0$ for all $x_1\neq x_2$, the numerator and the denominator always have the same sign, so a larger $x$ gives a larger $f(x)$: the function is increasing. If $T<0$, the function is decreasing.

### 2. Quadratic functions

:::definition Quadratic function
A **quadratic function** is a function given by $y=ax^2+bx+c$ with $a\neq 0$. Its domain is $\mathbb{R}$ and its graph is a **parabola**. Write $\Delta=b^2-4ac$.
- The **vertex** is $I\left(-\dfrac{b}{2a}, -\dfrac{\Delta}{4a}\right)$.
- The **axis of symmetry** is the line $x=-\dfrac{b}{2a}$.
- $a>0$: the parabola opens upwards and the vertex is its lowest point. $a<0$: it opens downwards and the vertex is its highest point.
:::

Why is the vertex there? Completing the square gives
$$ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}.$$
A square is never negative and equals $0$ only when $x=-\dfrac{b}{2a}$. So when $a>0$, $y$ is smallest there; when $a<0$, $y$ is largest there. In practice, work out $x_I=-\dfrac{b}{2a}$ and substitute it into the function to get $y_I$; this is usually quicker than remembering $-\dfrac{\Delta}{4a}$.

Table of variations when $a>0$:

| $x$ | $-\infty$ | | $-\dfrac{b}{2a}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | decreasing | $-\dfrac{\Delta}{4a}$ | increasing | $+\infty$ |

Table of variations when $a<0$:

| $x$ | $-\infty$ | | $-\dfrac{b}{2a}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | increasing | $-\dfrac{\Delta}{4a}$ | decreasing | $-\infty$ |

It follows that when $a>0$ the function has least value $-\dfrac{\Delta}{4a}$ at $x=-\dfrac{b}{2a}$ and no greatest value on $\mathbb{R}$; when $a<0$ it is the other way round.

On a closed interval $[\alpha, \beta]$, the greatest and least values can only occur at the endpoints $\alpha$, $\beta$ or at $x_I$ (if $x_I\in[\alpha, \beta]$). Work out these values and compare them.

To sketch a parabola, find the vertex, the axis of symmetry, the $y$-intercept $(0, c)$, the $x$-intercepts (if any), take a few more points in pairs symmetric about the axis and join them with a smooth curve.

### 3. The sign of a quadratic expression

:::definition Quadratic expression
A **quadratic expression** (in $x$) is an expression $f(x)=ax^2+bx+c$ with $a\neq 0$. Its discriminant is $\Delta=b^2-4ac$. When $b=2b'$ you may use $\Delta'=b'^2-ac$ instead (it has the same sign as $\Delta$).
:::

:::theorem The sign theorem for a quadratic expression
Let $f(x)=ax^2+bx+c$ $(a\neq 0)$.
- If $\Delta<0$, then $f(x)$ has the same sign as $a$ for every $x\in\mathbb{R}$.
- If $\Delta=0$, then $f(x)$ has the same sign as $a$ for every $x\neq-\dfrac{b}{2a}$, and $f\left(-\dfrac{b}{2a}\right)=0$.
- If $\Delta>0$, $f(x)$ has two roots $x_1<x_2$: $f(x)$ has the same sign as $a$ when $x<x_1$ or $x>x_2$, and the opposite sign to $a$ when $x_1<x<x_2$.
:::

Sign table when $\Delta>0$ (a handy way to remember it: "opposite inside, same outside"):

| $x$ | $(-\infty, x_1)$ | $x_1$ | $(x_1, x_2)$ | $x_2$ | $(x_2, +\infty)$ |
|---|---|---|---|---|---|
| $f(x)$ | same sign as $a$ | $0$ | opposite sign to $a$ | $0$ | same sign as $a$ |

The reason: when $\Delta>0$ we can write $f(x)=a(x-x_1)(x-x_2)$. Outside the two roots, the factors $x-x_1$ and $x-x_2$ have the same sign, so their product is positive; between the roots they have opposite signs, so their product is negative.

A **quadratic inequality** in one unknown has the form $ax^2+bx+c<0$ (or $>0$, $\le 0$, $\ge 0$) with $a\neq 0$. Solving it means finding the values of $x$ that give the expression the required sign.

The most useful consequence of the theorem is the condition for a quadratic to keep the same sign on all of $\mathbb{R}$:

| Requirement | Condition (when $a\neq 0$) |
|---|---|
| $f(x)>0$ for all $x$ | $a>0$ and $\Delta<0$ |
| $f(x)\ge 0$ for all $x$ | $a>0$ and $\Delta\le 0$ |
| $f(x)<0$ for all $x$ | $a<0$ and $\Delta<0$ |
| $f(x)\le 0$ for all $x$ | $a<0$ and $\Delta\le 0$ |

If the coefficient $a$ contains a parameter, you must deal with the case $a=0$ separately, because then the expression is no longer quadratic.

### 4. Equations that reduce to quadratic equations

:::theorem Two types of radical equation
$$\sqrt{ax^2+bx+c}=\sqrt{dx^2+ex+f}\iff\begin{cases}dx^2+ex+f\ge 0\\ ax^2+bx+c=dx^2+ex+f\end{cases}$$
$$\sqrt{ax^2+bx+c}=dx+e\iff\begin{cases}dx+e\ge 0\\ ax^2+bx+c=(dx+e)^2\end{cases}$$
Method: square both sides, solve the resulting quadratic (or linear) equation, then **check** each value in the original equation or in the condition.
:::

Why check? From $A=B$ we get $A^2=B^2$, but from $A^2=B^2$ we only get $A=B$ or $A=-B$. Squaring can introduce **extraneous solutions**. In the first type it is enough for one expression under a root to be non-negative, because the two expressions are equal. In the second type there is no need to write $ax^2+bx+c\ge 0$, because it is already equal to a square.

## Common problem types

### Type 1. Finding the domain and evaluating a function

**Method.**
1. List every condition: denominators not zero, expressions under a square root non-negative, and positive if the root is in a denominator.
2. Solve the conditions and take their intersection.
3. For a function given by several formulas, first see which interval $x$ lies in, then choose the formula.

:::example Finding the domain
Find the domain of each function:

a) $y=\dfrac{x+2}{x^2+x-6}$;

b) $y=\sqrt{4-x}+\dfrac{1}{\sqrt{x+2}}$.

**Solution.**
a) The function is defined when $x^2+x-6\neq 0$.

We have $x^2+x-6=0\iff x=2$ or $x=-3$.

So the domain is $D=\mathbb{R}\setminus\{-3, 2\}$.

b) The function is defined when
$$\begin{cases}4-x\ge 0\\ x+2>0\end{cases}\iff\begin{cases}x\le 4\\ x>-2.\end{cases}$$
So the domain is $D=(-2, 4]$.
:::

:::example A function given by two formulas
Let $f(x)=\begin{cases}x^2-1 & \text{if } x\le 2\\ 5-x & \text{if } x>2.\end{cases}$

a) Find $f(-1)$, $f(2)$ and $f(3)$.

b) Find $x$ such that $f(x)=3$.

**Solution.**
a) Since $-1\le 2$ and $2\le 2$, we have $f(-1)=(-1)^2-1=0$ and $f(2)=2^2-1=3$. Since $3>2$, $f(3)=5-3=2$.

b) Case $x\le 2$: $x^2-1=3\iff x^2=4\iff x=2$ or $x=-2$; both values satisfy $x\le 2$.

Case $x>2$: $5-x=3\iff x=2$, which does not satisfy $x>2$, so we reject it.

So $f(-1)=0$, $f(2)=3$, $f(3)=2$, and $f(x)=3$ when $x=-2$ or $x=2$.
:::

:::warning Forgetting to check each formula's interval
When you solve $f(x)=k$ for a piecewise function, a solution found from one formula must lie in that formula's own interval. In the example above, the value $x=2$ found from the formula $5-x$ is rejected, even though it is still a solution thanks to the other formula.
:::

### Type 2. Showing that a function is increasing or decreasing

**Method.**
1. Take any $x_1, x_2$ in the interval $K$ with $x_1\neq x_2$.
2. Simplify the quotient $T=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.
3. Use $x_1, x_2\in K$ to find the sign of $T$: if $T>0$ the function is increasing, if $T<0$ it is decreasing.

:::example Proof from the definition
Prove that:

a) the function $y=-3x+5$ is decreasing on $\mathbb{R}$;

b) the function $y=x^2+4x-1$ is increasing on the interval $(-2, +\infty)$.

**Solution.**
a) For $x_1\neq x_2$ we have
$$T=\frac{(-3x_2+5)-(-3x_1+5)}{x_2-x_1}=\frac{-3(x_2-x_1)}{x_2-x_1}=-3<0.$$
Hence the function is decreasing on $\mathbb{R}$.

b) Let $f(x)=x^2+4x-1$. For $x_1, x_2\in(-2, +\infty)$ with $x_1\neq x_2$ we have
$$T=\frac{(x_2^2-x_1^2)+4(x_2-x_1)}{x_2-x_1}=x_2+x_1+4.$$
Since $x_1>-2$ and $x_2>-2$, we get $x_1+x_2+4>0$, that is $T>0$.

Hence the function is increasing on the interval $(-2, +\infty)$.
:::

### Type 3. Vertex, table of variations, greatest and least values

**Method.**
1. Identify $a$, $b$, $c$; work out $x_I=-\dfrac{b}{2a}$, then $y_I=f(x_I)$.
2. Use the sign of $a$ to draw up the table of variations.
3. On an interval $[\alpha, \beta]$: work out $f(\alpha)$, $f(\beta)$, and $f(x_I)$ if $x_I\in[\alpha, \beta]$, then compare.

:::example The table of variations of a quadratic function
Consider the function $y=2x^2-12x+13$. Find the coordinates of its vertex and its axis of symmetry, draw up its table of variations and find its least value.

**Solution.** We have $a=2$, $b=-12$, $c=13$.

The $x$-coordinate of the vertex is $x_I=-\dfrac{-12}{2\cdot 2}=3$ and its $y$-coordinate is $y_I=2\cdot 3^2-12\cdot 3+13=-5$. The vertex is $I(3, -5)$ and the axis of symmetry is the line $x=3$.

Since $a=2>0$, the table of variations is:

| $x$ | $-\infty$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $+\infty$ | decreasing | $-5$ | increasing | $+\infty$ |

So the function is decreasing on $(-\infty, 3)$, increasing on $(3, +\infty)$, and its least value is $-5$, at $x=3$.
:::

:::example Greatest and least values on an interval
Find the greatest and least values of the function $y=-x^2+6x-4$ on the interval $[1, 4]$.

**Solution.** We have $a=-1<0$ and $x_I=-\dfrac{6}{2\cdot(-1)}=3\in[1, 4]$. The function is increasing on $(1, 3)$ and decreasing on $(3, 4)$.

The values at the vertex and at the two endpoints are
$$y(1)=1,\qquad y(3)=5,\qquad y(4)=4.$$

Comparing the three values, the largest is $5$ and the smallest is $1$.

So on $[1, 4]$ the function has greatest value $5$, at $x=3$, and least value $1$, at $x=1$.
:::

:::warning Taking the vertex value as the least value on an interval
When $a<0$ the vertex is the highest point, so the least value on an interval is at one of the endpoints. And when $x_I$ lies outside the interval, the function is increasing or decreasing on the whole interval, so both values you want are at the endpoints.
:::

### Type 4. Building a quadratic function from given information

**Method.**
1. Turn each piece of information into an equation in $a$, $b$, $c$: the graph passes through $M(x_0, y_0)$ gives $ax_0^2+bx_0+c=y_0$; the axis of symmetry $x=x_0$ gives $-\dfrac{b}{2a}=x_0$; the vertex $I(x_0, y_0)$ gives both.
2. Solve the system and remember to check that $a\neq 0$.

:::example Finding a parabola
Find the parabola $y=ax^2+bx+c$ in each case:

a) the parabola meets the $y$-axis at the point with $y$-coordinate $-5$ and has vertex $I(2, 3)$;

b) the parabola passes through the three points $A(1, 2)$, $B(-1, 8)$, $C(2, 5)$.

**Solution.**
a) The parabola meets the $y$-axis at $(0, -5)$, so $c=-5$. The vertex has $x$-coordinate $2$, so $-\dfrac{b}{2a}=2$, which gives $b=-4a$. The vertex $I(2, 3)$ lies on the parabola, so $4a+2b-5=3$. Substituting $b=-4a$ gives $4a-8a=8$, so $a=-2$ and $b=8$.

So the parabola is $y=-2x^2+8x-5$.

b) Substituting the coordinates of the three points gives the system
$$\begin{cases}a+b+c=2\\ a-b+c=8\\ 4a+2b+c=5.\end{cases}$$
Subtracting the first equation from the second gives $-2b=6$, so $b=-3$. Then $a+c=5$ and $4a+c=11$, so $a=2$ and $c=3$.

So the parabola is $y=2x^2-3x+3$.
:::

### Type 5. The sign of a quadratic expression and quadratic inequalities

**Method.**
1. Rearrange the inequality into the form $f(x)>0$ (or $<0$, $\ge 0$, $\le 0$).
2. Work out $\Delta$ (or $\Delta'$) and find the roots of $f(x)$, if any.
3. Apply the sign theorem, draw a sign table and choose the intervals with the required sign.
4. With $\le$ or $\ge$, include the roots of the quadratic as well.

:::example The sign of a quadratic expression
Find the sign of the quadratic expression $f(x)=-3x^2+5x+2$.

**Solution.** We have $a=-3<0$ and $\Delta=5^2-4\cdot(-3)\cdot 2=49>0$. The expression has two roots
$$x_1=\frac{-5+7}{-6}=-\frac13,\qquad x_2=\frac{-5-7}{-6}=2.$$

Sign table:

| $x$ | $\left(-\infty, -\frac13\right)$ | $-\frac13$ | $\left(-\frac13, 2\right)$ | $2$ | $(2, +\infty)$ |
|---|---|---|---|---|---|
| $f(x)$ | $-$ | $0$ | $+$ | $0$ | $-$ |

So $f(x)>0$ when $-\dfrac13<x<2$; $f(x)<0$ when $x<-\dfrac13$ or $x>2$; $f(x)=0$ when $x=-\dfrac13$ or $x=2$.
:::

:::example Solving quadratic inequalities
Solve the following inequalities:

a) $2x^2+x-6\ge 0$;

b) $x^2+2x+5<0$;

c) $9x^2-6x+1>0$.

**Solution.**
a) The expression $2x^2+x-6$ has $a=2>0$, $\Delta=1+48=49$ and two roots $x=-2$ and $x=\dfrac32$. It is non-negative when $x$ lies outside the interval between the roots or equals a root.

So $S=(-\infty, -2]\cup\left[\dfrac32, +\infty\right)$.

b) The expression $x^2+2x+5$ has $\Delta'=1-5=-4<0$ and $a=1>0$, so $x^2+2x+5>0$ for all $x$.

So the inequality has no solutions, $S=\varnothing$.

c) We have $9x^2-6x+1=(3x-1)^2\ge 0$ for all $x$, with equality only when $x=\dfrac13$.

So $S=\mathbb{R}\setminus\left\{\dfrac13\right\}$.
:::

:::warning Remembering "opposite inside, same outside" but forgetting the sign of $a$
"Opposite sign to $a$" means negative only when $a>0$. When $a<0$, as in the sign example above, the part between the roots is positive. Before you choose the intervals, always write down whether $a$ is positive or negative.
:::

### Type 6. Finding $m$ so that a quadratic is always positive or always negative

**Method.**
1. If the coefficient of $x^2$ contains $m$, deal separately with the value of $m$ that makes it $0$ and check that case directly.
2. When $a\neq 0$, use the table of conditions: always positive needs $a>0$, $\Delta<0$; always negative needs $a<0$, $\Delta<0$ (allow $\Delta=0$ if the requirement is $\ge$ or $\le$).
3. Solve the conditions for $m$ and combine the cases.

:::example The coefficient $a$ has no parameter
Find $m$ such that $x^2-2(m+1)x+m+7>0$ for all $x\in\mathbb{R}$.

**Solution.** The quadratic has $a=1>0$ and $\Delta'=(m+1)^2-(m+7)=m^2+m-6$.

Since $a>0$, the quadratic is positive for all $x$ if and only if $\Delta'<0$, that is $m^2+m-6<0$.

The quadratic $m^2+m-6$ (in $m$) has roots $m=-3$ and $m=2$ and a positive coefficient of $m^2$, so $m^2+m-6<0\iff -3<m<2$.

So $-3<m<2$.
:::

:::example The coefficient $a$ contains the parameter
Find $m$ such that $mx^2-4x+m<0$ for all $x\in\mathbb{R}$.

**Solution.** Case $m=0$: the inequality becomes $-4x<0$, which holds only for $x>0$, not for all $x$. So $m=0$ is rejected.

Case $m\neq 0$: the left-hand side is a quadratic with $a=m$ and $\Delta'=4-m^2$. It is negative for all $x$ if and only if
$$\begin{cases}m<0\\ 4-m^2<0\end{cases}\iff\begin{cases}m<0\\ m<-2\ \text{or}\ m>2\end{cases}\iff m<-2.$$

So $m<-2$.
:::

:::warning Forgetting the case $a=0$
With $mx^2-4x+m$, if you only write "$a<0$ and $\Delta'<0$" you have quietly assumed $m\neq 0$. Here $m=0$ is rejected, so the answer does not change, but in some problems the value of $m$ that makes $a=0$ does work, and forgetting it loses part of the answer.
:::

### Type 7. Radical equations that reduce to quadratic equations

**Method.**
1. Square both sides to remove the roots and get a quadratic (or linear) equation.
2. Solve that equation.
3. Check: for $\sqrt{f(x)}=\sqrt{g(x)}$, check $g(x)\ge 0$ (or $f(x)\ge 0$); for $\sqrt{f(x)}=dx+e$, check $dx+e\ge 0$.
4. State the values that pass the check.

:::example The type $\sqrt{f(x)}=\sqrt{g(x)}$
Solve the equation $\sqrt{2x^2-5x+1}=\sqrt{x^2-x-2}$.

**Solution.** Squaring both sides gives
$$2x^2-5x+1=x^2-x-2\iff x^2-4x+3=0\iff x=1\ \text{or}\ x=3.$$

Check: for $x=1$, $x^2-x-2=-2<0$, so the root is undefined and we reject it. For $x=3$, $x^2-x-2=4\ge 0$ and both sides equal $\sqrt4=2$, so we accept it.

So the equation has the solution $x=3$.
:::

:::example The type $\sqrt{f(x)}=dx+e$
Solve the equation $\sqrt{2x^2-6x+1}=x-2$.

**Solution.** Squaring both sides gives
$$2x^2-6x+1=(x-2)^2\iff x^2-2x-3=0\iff x=-1\ \text{or}\ x=3.$$

Check the condition $x-2\ge 0$: for $x=-1$ the right-hand side is $-3<0$, so we reject it; for $x=3$ the left-hand side is $\sqrt{18-18+1}=1$ and the right-hand side is $3-2=1$, so we accept it.

So the equation has the solution $x=3$.
:::

:::warning Two expressions under the roots that are equal but both negative
In the first example, at $x=1$ both expressions under the roots equal $-2$. They are "equal", so this value slips through the squaring, but the square root of a negative number is undefined. That is why the check must never be skipped.
:::

### Type 8. Real-life problems

**Method.**
1. Choose the unknown (or a coordinate system), and state its units and the conditions on it.
2. Write a quadratic function for the quantity in question.
3. Use the vertex to find a greatest or least value; use the sign of a quadratic to answer "when is it larger or smaller".
4. Check the conditions and answer in words, with units.

:::example A lorry under a parabolic arch
An arch has the shape of a parabola. Its two feet are $8$ m apart and its height (from the top down to the ground) is $6$ m. A lorry $4$ m wide and $4$ m high drives through the middle of the arch. Can the lorry get through?

**Solution.** Choose a coordinate system with origin $O$ at the midpoint between the two feet, the $x$-axis along the ground and the $y$-axis through the top of the arch (units: metres). Then the feet are $(-4, 0)$ and $(4, 0)$, and the top is $(0, 6)$.

The parabola is symmetric about the $y$-axis and passes through $(\pm4, 0)$, so it has the form $y=a(x^2-16)$. The top $(0, 6)$ gives $-16a=6$, so $a=-\dfrac38$. Hence $y=-\dfrac38x^2+6$.

The lorry is $4$ m wide and drives through the middle, so the edges of its body are at $x=\pm2$. There the height of the arch is
$$y=-\frac38\cdot 4+6=4.5\ \text{(m)}.$$

Since $4.5>4$, the lorry's body does not touch the arch.

So the lorry can get through the arch.
:::

:::example How big a discount gives the most profit
A shop buys shirts at $80$ thousand đồng each and sells them at $120$ thousand đồng each, selling $300$ shirts a month. A survey shows that for every $1$ thousand đồng taken off the price, it sells $25$ more shirts a month. At what price should the shop sell to make the greatest monthly profit? Find that profit.

**Solution.** Let $x$ (thousand đồng) be the discount, $0\le x\le 40$. Then the selling price is $120-x$, the profit on each shirt is $40-x$ (thousand đồng), and the shop sells $300+25x$ shirts a month.

The monthly profit (thousand đồng) is
$$P(x)=(40-x)(300+25x)=-25x^2+700x+12000.$$

This is a quadratic function with $a=-25<0$, so it reaches its greatest value at $x=-\dfrac{700}{2\cdot(-25)}=14\in[0, 40]$, where
$$P(14)=26\cdot 650=16900.$$

So the shop should sell the shirts at $106$ thousand đồng each; the greatest profit is then $16900$ thousand đồng, that is $16.9$ million đồng a month.
:::

## Practice

### Basic

:::exercise
Find the domain of each function:

a) $y=\dfrac{3x}{x^2-9}$;

b) $y=\sqrt{-x^2+2x+8}$.

::hint
**What you need:** denominators are not zero; expressions under a square root are non-negative; the sign theorem for a quadratic expression.

**Steps:**
1. For a), find the values that make the denominator $0$ and remove them.
2. For b), solve the inequality $-x^2+2x+8\ge 0$.

::solution
a) The function is defined when $x^2-9\neq 0$, that is $x\neq 3$ and $x\neq -3$. So $D=\mathbb{R}\setminus\{-3, 3\}$.

b) The function is defined when $-x^2+2x+8\ge 0$. The quadratic $-x^2+2x+8$ has $a=-1<0$ and roots $x=-2$ and $x=4$, so it is non-negative when $-2\le x\le 4$.

So the domain is $D=[-2, 4]$.

**Answer.** a) $D=\mathbb{R}\setminus\{-3, 3\}$; b) $D=[-2, 4]$.
:::

:::exercise
Consider the function $y=-x^2-4x+5$.

a) Find the coordinates of the vertex, the axis of symmetry and the points where the graph meets the coordinate axes.

b) Draw up the table of variations and find the greatest value of the function.

::hint
**What you need:** the vertex $x_I=-\dfrac{b}{2a}$, $y_I=f(x_I)$; when $a<0$, the function increases and then decreases.

**Steps:**
1. Work out $x_I$ and $y_I$.
2. Put $x=0$ to find where the graph meets the $y$-axis, and solve $y=0$ to find where it meets the $x$-axis.
3. Draw up the table of variations according to the sign of $a$.

::solution
a) We have $a=-1$, $b=-4$, $c=5$, so $x_I=-\dfrac{-4}{2\cdot(-1)}=-2$ and $y_I=-4+8+5=9$. The vertex is $I(-2, 9)$ and the axis of symmetry is $x=-2$.

When $x=0$, $y=5$: the graph meets the $y$-axis at $(0, 5)$. Solving $-x^2-4x+5=0$ gives $x=1$ or $x=-5$: the graph meets the $x$-axis at $(1, 0)$ and $(-5, 0)$.

b) Since $a=-1<0$, the table of variations is:

| $x$ | $-\infty$ | | $-2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $y$ | $-\infty$ | increasing | $9$ | decreasing | $-\infty$ |

So the function is increasing on $(-\infty, -2)$, decreasing on $(-2, +\infty)$, and has greatest value $9$, at $x=-2$.

**Answer.** a) $I(-2, 9)$, axis $x=-2$, meets the axes at $(0, 5)$, $(1, 0)$, $(-5, 0)$; b) greatest value $9$, at $x=-2$.
:::

:::exercise
Solve the following inequalities:

a) $x^2-x-12<0$;

b) $-2x^2+3x-5\le 0$;

c) $4x^2+4x+1\le 0$.

::hint
**What you need:** the sign theorem for a quadratic expression.

**Steps:**
1. Work out $\Delta$ and find the roots (if any) of each quadratic.
2. Note the sign of $a$ and choose the part with the required sign.

::solution
a) The quadratic $x^2-x-12$ has $a=1>0$ and roots $x=-3$ and $x=4$, so it is negative when $-3<x<4$. So $S=(-3, 4)$.

b) The quadratic $-2x^2+3x-5$ has $\Delta=9-40=-31<0$ and $a=-2<0$, so $-2x^2+3x-5<0$ for all $x$. So $S=\mathbb{R}$.

c) We have $4x^2+4x+1=(2x+1)^2\ge 0$ for all $x$, so the inequality holds only when $(2x+1)^2=0$, that is $x=-\dfrac12$. So $S=\left\{-\dfrac12\right\}$.

**Answer.** a) $S=(-3, 4)$; b) $S=\mathbb{R}$; c) $S=\left\{-\dfrac12\right\}$.
:::

:::exercise
Solve the equation $\sqrt{x^2+4x-5}=\sqrt{2x+3}$.

::hint
**What you need:** $\sqrt{f(x)}=\sqrt{g(x)}\iff g(x)\ge 0$ and $f(x)=g(x)$.

**Steps:**
1. Square both sides and solve the quadratic equation.
2. Check the condition $2x+3\ge 0$ for each value.

::solution
Squaring both sides gives
$$x^2+4x-5=2x+3\iff x^2+2x-8=0\iff x=2\ \text{or}\ x=-4.$$

Check: for $x=-4$, $2x+3=-5<0$, so we reject it. For $x=2$, $2x+3=7\ge 0$ and $x^2+4x-5=7$, so both sides equal $\sqrt7$ and we accept it.

So the equation has the solution $x=2$.

**Answer.** $x=2$.
:::

### Applying

:::exercise
Prove that the function $y=\dfrac{4}{x-3}$ is decreasing on the interval $(3, +\infty)$.

::hint
**What you need:** a function is decreasing on $K$ when $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}<0$ for all $x_1\neq x_2$ in $K$.

**Steps:**
1. Put $f(x_2)-f(x_1)$ over a common denominator.
2. Simplify the quotient and find its sign when $x_1, x_2>3$.

::solution
Let $f(x)=\dfrac{4}{x-3}$. For $x_1, x_2\in(3, +\infty)$ with $x_1\neq x_2$ we have
$$f(x_2)-f(x_1)=\frac{4}{x_2-3}-\frac{4}{x_1-3}=\frac{4(x_1-x_2)}{(x_1-3)(x_2-3)}.$$

Hence
$$T=\frac{f(x_2)-f(x_1)}{x_2-x_1}=\frac{-4}{(x_1-3)(x_2-3)}.$$

Since $x_1>3$ and $x_2>3$, $(x_1-3)(x_2-3)>0$, and therefore $T<0$.

So the function is decreasing on the interval $(3, +\infty)$.

**Answer.** Proved: $T=\dfrac{-4}{(x_1-3)(x_2-3)}<0$.
:::

:::exercise
Find the parabola $y=ax^2+bx+2$ that passes through the point $A(3, -4)$ and has axis of symmetry the line $x=2$. Find the coordinates of its vertex.

::hint
**What you need:** the axis of symmetry is $x=-\dfrac{b}{2a}$; a point lies on the graph when its coordinates satisfy the formula.

**Steps:**
1. Use the axis of symmetry to write $b$ in terms of $a$.
2. Substitute the coordinates of $A$ to find $a$, then $b$.
3. Work out the $y$-coordinate of the vertex at $x=2$.

::solution
The axis of symmetry is $x=2$, so $-\dfrac{b}{2a}=2$, which gives $b=-4a$.

The parabola passes through $A(3, -4)$, so $9a+3b+2=-4$. Substituting $b=-4a$ gives $9a-12a=-6$, so $a=2$ (which satisfies $a\neq 0$) and $b=-8$.

The parabola is $y=2x^2-8x+2$. The $y$-coordinate of the vertex is $y(2)=8-16+2=-6$.

So the parabola is $y=2x^2-8x+2$, with vertex $I(2, -6)$.

**Answer.** $y=2x^2-8x+2$; vertex $I(2, -6)$.
:::

:::exercise
Find the greatest and least values of the function $y=2x^2+4x-1$ on the interval $[-3, 0]$.

::hint
**What you need:** on a closed interval, the greatest and least values occur at the endpoints or at the vertex (if the vertex lies in the interval).

**Steps:**
1. Find $x_I$ and check whether $x_I\in[-3, 0]$.
2. Work out $y(-3)$, $y(x_I)$ and $y(0)$, then compare.

::solution
We have $a=2>0$ and $x_I=-\dfrac{4}{2\cdot 2}=-1\in[-3, 0]$. The function is decreasing on $(-3, -1)$ and increasing on $(-1, 0)$.

The values are
$$y(-3)=18-12-1=5,\qquad y(-1)=2-4-1=-3,\qquad y(0)=-1.$$

Comparing them, the greatest value is $5$ and the least value is $-3$.

So on $[-3, 0]$ the function has greatest value $5$, at $x=-3$, and least value $-3$, at $x=-1$.

**Answer.** Greatest $5$ (at $x=-3$); least $-3$ (at $x=-1$).
:::

:::exercise
Find $m$ such that the inequality $x^2-2mx+2m+3\ge 0$ holds for all $x\in\mathbb{R}$.

::hint
**What you need:** $f(x)\ge 0$ for all $x$ $\iff$ $a>0$ and $\Delta'\le 0$.

**Steps:**
1. Work out $\Delta'$ in terms of $m$.
2. Solve the quadratic inequality in $m$: $\Delta'\le 0$.

::solution
The quadratic has $a=1>0$ and $\Delta'=m^2-(2m+3)=m^2-2m-3$.

Since $a>0$, the quadratic is non-negative for all $x$ if and only if $\Delta'\le 0$, that is $m^2-2m-3\le 0$.

The quadratic $m^2-2m-3$ has roots $m=-1$ and $m=3$ and a positive coefficient of $m^2$, so $m^2-2m-3\le 0\iff -1\le m\le 3$.

So $-1\le m\le 3$.

**Answer.** $m\in[-1, 3]$.
:::

:::exercise
Solve the equation $\sqrt{-x^2+6x-7}=x-3$.

::hint
**What you need:** $\sqrt{f(x)}=g(x)\iff g(x)\ge 0$ and $f(x)=[g(x)]^2$.

**Steps:**
1. Square both sides and simplify to a quadratic equation.
2. Keep only the values that satisfy $x-3\ge 0$.

::solution
Squaring both sides gives
$$-x^2+6x-7=(x-3)^2\iff -x^2+6x-7=x^2-6x+9\iff 2x^2-12x+16=0.$$

Dividing both sides by $2$: $x^2-6x+8=0\iff x=2$ or $x=4$.

Check the condition $x-3\ge 0$: for $x=2$ the right-hand side is $-1<0$, so we reject it. For $x=4$ the left-hand side is $\sqrt{-16+24-7}=1$ and the right-hand side is $4-3=1$, so we accept it.

So the equation has the solution $x=4$.

**Answer.** $x=4$.
:::

:::exercise
A ball is thrown upwards from a height of $1$ m. Its height (in metres) after $t$ seconds is $h(t)=-5t^2+15t+1$.

a) Find the greatest height of the ball.

b) During which time interval is the ball higher than $11$ m?

::hint
**What you need:** the vertex of a parabola; solving a quadratic inequality.

**Steps:**
1. For a), work out $t_I=-\dfrac{b}{2a}$, then $h(t_I)$.
2. For b), solve $-5t^2+15t+1>11$, which becomes $t^2-3t+2<0$.

::solution
a) The function $h(t)$ has $a=-5<0$, so it reaches its greatest value at $t=-\dfrac{15}{2\cdot(-5)}=1.5$, where
$$h(1.5)=-5\cdot 2.25+15\cdot 1.5+1=12.25.$$
So the greatest height of the ball is $12.25$ m, reached after $1.5$ seconds.

b) We solve
$$-5t^2+15t+1>11\iff -5t^2+15t-10>0\iff t^2-3t+2<0.$$

The quadratic $t^2-3t+2$ has roots $t=1$ and $t=2$ and a positive coefficient of $t^2$, so it is negative when $1<t<2$. In this interval $h(t)>11>0$, so the ball is still in the air.

So the ball is higher than $11$ m between $t=1$ and $t=2$ seconds, that is for $1<t<2$.

**Answer.** a) $12.25$ m (at $t=1.5$); b) $1<t<2$.
:::

### Challenge

:::exercise
Find $m$ such that the inequality $(m-1)x^2-2(m-1)x+3\le 0$ has no solutions.

::hint
**What you need:** the inequality $f(x)\le 0$ has no solutions if and only if $f(x)>0$ for all $x$.

**Steps:**
1. Rewrite the requirement as: $(m-1)x^2-2(m-1)x+3>0$ for all $x$.
2. Deal with $m=1$.
3. For $m\neq 1$: you need $m-1>0$ and $\Delta'<0$.

::solution
Let $f(x)=(m-1)x^2-2(m-1)x+3$. The inequality $f(x)\le 0$ has no solutions if and only if $f(x)>0$ for all $x\in\mathbb{R}$.

Case $m=1$: $f(x)=3>0$ for all $x$, so $m=1$ works.

Case $m\neq 1$: $f(x)$ is a quadratic with $a=m-1$ and
$$\Delta'=(m-1)^2-3(m-1)=(m-1)(m-4).$$
We need
$$\begin{cases}m-1>0\\ (m-1)(m-4)<0\end{cases}\iff\begin{cases}m>1\\ 1<m<4\end{cases}\iff 1<m<4.$$

Combining the two cases gives $1\le m<4$.

So the inequality has no solutions when $1\le m<4$.

**Answer.** $m\in[1, 4)$.
:::

:::exercise
An arch has the shape of a parabola, and its two feet $A$ and $B$ are $6$ m apart. At a point on the ground between $A$ and $B$, exactly $1$ m from the foot $A$, the vertical distance from the ground up to the arch is $2.5$ m.

a) Find the height of the arch.

b) A delivery truck with a load box $3$ m wide drives through the middle of the arch. How low must the box be for the truck to pass without touching the arch?

::hint
**What you need:** a parabola symmetric about the $y$-axis and passing through $(\pm3, 0)$ has the form $y=a(x^2-9)$.

**Steps:**
1. Put the origin at the midpoint of $AB$, with the $x$-axis along the ground.
2. The point $1$ m from $A$ has $x$-coordinate $-2$; use it to find $a$.
3. The height of the arch is $y(0)$; for b), work out $y(1.5)$.

::solution
Choose a coordinate system with origin $O$ at the midpoint of $AB$, the $x$-axis along the ground and the $y$-axis through the top of the arch (units: metres). Then $A(-3, 0)$, $B(3, 0)$, and the parabola has the form $y=a(x^2-9)$.

a) The point on the ground exactly $1$ m from $A$ has $x$-coordinate $-2$, so the arch passes through $(-2, 2.5)$. Hence
$$a(4-9)=2.5\iff a=-\frac12.$$
So $y=-\dfrac12(x^2-9)$. The height of the arch is $y(0)=\dfrac92=4.5$ (m).

b) The box is $3$ m wide and goes through the middle, so its edges are at $x=\pm1.5$. There the height of the arch is
$$y(1.5)=-\frac12(2.25-9)=3.375\ \text{(m)}.$$
Between the two edges ($|x|<1.5$) the arch is even higher, so the box only needs to be lower than $3.375$ m.

So the arch is $4.5$ m high, and the box must be lower than $3.375$ m.

**Answer.** a) $4.5$ m; b) lower than $3.375$ m.
:::

## A last word

If you take only one thing from this chapter, let it be this: everything turns on the sign of $a$ and the position of the vertex. The sign of $a$ tells you whether the parabola opens up or down, so it decides both the table of variations and the sign table; the vertex gives you the greatest or least value. And keep one more habit: whenever you square both sides, check your answers. If something still feels shaky, go back to the lessons [Functions](lesson:functions), [Quadratic functions](lesson:quadratic-function), [The sign of a quadratic expression](lesson:sign-of-quadratic) and [Equations that reduce to quadratic equations](lesson:equations-reducible-quadratic). Then come back and redo the practice questions for which you needed a hint the first time; working again through the very problems that tripped you up is the surest way to build confidence.
