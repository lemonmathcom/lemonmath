---
title: Linear inequalities in two variables
slug: linear-inequalities-two-variables-grade-10
grade: 10
chapter: linear-inequalities
description: Theory of linear inequalities and systems in two variables, seven problem types with worked examples, and practice exercises.
minutes: 140
---

:::goals
- Recognise linear inequalities and systems of linear inequalities in two variables, and check whether a pair of numbers is a solution.
- Describe the solution region of one inequality: the half-plane bounded by which line, containing or not containing which point, with or without its boundary.
- Find the solution region of a system and the coordinates of the vertices of the polygonal region.
- Write a system of inequalities whose solution region is a given triangle or half-plane.
- Find the maximum and minimum of $F=ax+by$ on a polygonal region by comparing its values at the vertices.
- Solve real-life problems about production, diets and profit by setting up a system of inequalities.
:::

A small workshop makes two kinds of product. Each one uses machine time and materials, and both are limited. The owner's question is an everyday one: how many of each should we make per day to earn the most? Every "no more than" limit is a linear inequality in two variables, the whole set of limits is a system, and the answer sits at one of a few "corners" of the solution region.

Read the Key facts first and pause at the "why" lines. Then go through the problem types one by one: read the method, and follow each worked example slowly, paying attention to how it is set out. There are no figures in this handbook, so keep some squared paper handy and sketch each region from its description. For the practice, work on paper first, open the hint only when you are really stuck, and open the solution only once you have an answer of your own.

## Key facts

### 1. Linear inequalities in two variables

:::definition Linear inequality in two variables
A **linear inequality in two variables** $x, y$ is an inequality of one of the forms
$$ax+by<c,\qquad ax+by>c,\qquad ax+by\le c,\qquad ax+by\ge c,$$
where $a, b, c$ are given real numbers and $a$ and $b$ are not both $0$.

Each pair of numbers $(x_0, y_0)$ with $ax_0+by_0<c$ (respectively $>, \le, \ge$) is called a **solution** of the inequality.
:::

"Linear" means each variable appears only to the power $1$, with no product $xy$, no variable in a denominator and none under a square root. One of the two coefficients may be $0$: $3y\ge 2$ is still a linear inequality in two variables. Always simplify before you decide.

A solution is an **ordered** pair: the first number is the value of $x$, the second is the value of $y$. A linear inequality in two variables always has infinitely many solutions.

### 2. The solution region of an inequality

In the coordinate plane $Oxy$, the set of points whose coordinates are solutions of an inequality is called the **solution region** of that inequality.

:::theorem A line divides the plane
The line $d: ax+by=c$ divides the coordinate plane into two half-planes. One of them (not including $d$) is the solution region of $ax+by<c$; the other (not including $d$) is the solution region of $ax+by>c$.

The solution region of $ax+by\le c$ (or $ax+by\ge c$) is the corresponding half-plane **including** the line $d$.
:::

The line $d$ is called the **boundary** of the half-plane. Because a whole half-plane is either all "true" or all "false", testing one representative point tells you about the entire half.

:::definition Steps to find the solution region of $ax+by<c$
1. Draw the line $d: ax+by=c$ (find two of its points, usually where it meets the axes).
2. Take a point $M(x_0, y_0)$ that is **not on** $d$. Usually take $O(0, 0)$ if $d$ does not pass through the origin; if $d$ passes through $O$, take $(1, 0)$ or $(0, 1)$.
3. Work out $ax_0+by_0$ and compare it with $c$. If $ax_0+by_0<c$, the solution region is the half-plane bounded by $d$ that contains $M$; otherwise it is the half-plane bounded by $d$ that does not contain $M$.
4. Decide whether the boundary is included from the inequality sign.

Do the same for the signs $>, \le, \ge$.
:::

| Inequality sign | Boundary $d$ | When drawing | How to say it |
|---|---|---|---|
| $<$ or $>$ | not in the region | dashed line | "boundary $d$ not included" |
| $\le$ or $\ge$ | in the region | solid line | "boundary $d$ included" |

Some special cases you will meet often:

| Inequality | Boundary | Solution region |
|---|---|---|
| $x\ge 0$ | the $Oy$ axis | the half-plane to the right of $Oy$, axis included |
| $x\le k$ | the vertical line $x=k$ | the half-plane to the left of $x=k$, boundary included |
| $y>k$ | the horizontal line $y=k$ | the half-plane above $y=k$, boundary not included |

**A quick cross-check.** When $b>0$, keeping $x$ fixed and increasing $y$ makes $ax+by$ larger, so the region of $ax+by>c$ lies **above** $d$ and that of $ax+by<c$ lies below; when $b<0$ it is the other way round. Use this to check your answer, not instead of the test point.

### 3. Systems of linear inequalities in two variables

:::definition System of linear inequalities in two variables
A **system of linear inequalities in two variables** consists of several linear inequalities in $x, y$ for which we look for common solutions. Each common solution is a **solution** of the system.

The set of points whose coordinates are solutions of the system is the **solution region** of the system. It is the **intersection** of the solution regions of the individual inequalities.
:::

To find the solution region of a system, find the region of each inequality and take the part they share. In many problems this common part is a polygon (a triangle, a quadrilateral, a pentagon...), called a **polygonal region**.

:::definition Vertex of a polygonal region
Each vertex of a polygonal region is the intersection point of two boundary lines whose coordinates also satisfy **all** the inequalities of the system.
:::

Why the second condition? Two boundary lines that are not parallel always meet, but the meeting point may lie outside the region; if it breaks even one inequality, it is rejected.

### 4. Maximum and minimum of $F=ax+by$ on a polygonal region

:::theorem The maximum and minimum occur at vertices
If the solution region of a system of linear inequalities in two variables is a polygonal region, then the expression $F=ax+by$ (with $a, b$ not both $0$) reaches its maximum and its minimum on that region at **vertices** of the polygon.
:::

**Why at a vertex?** The points with $ax+by=k$ lie on a line; as $k$ changes we get parallel lines. Increasing $k$ slides the line in one direction, and the last position where it still touches the polygon always passes through a vertex (sometimes it touches a whole edge, and then both ends of that edge give the same value).

Method:
1. Find the polygonal region and the coordinates of all its vertices.
2. Work out $F$ at each vertex and put the values in a table.
3. The largest value in the table is the maximum of $F$ on the region, the smallest is the minimum.

When the region is not a polygon but stretches out without end (an unbounded region), $F$ may have no maximum or no minimum; in that case you cannot conclude from the table of vertex values alone.

## Common problem types

### Type 1. Recognising linear inequalities in two variables

**Method.**
1. Simplify the inequality (expand, move terms across, collect).
2. Check that it has the form $ax+by<c$ (or $>, \le, \ge$): no $x^2$, $y^2$ or $xy$, no variable in a denominator or under a root.
3. Check that $a$ and $b$ are not both $0$. When a coefficient contains a parameter $m$, find the values of $m$ that make these conditions hold.

:::example Which are linear inequalities in two variables?
a) Which of the following are linear inequalities in two variables?
$$(1)\ 2x-7y>3;\quad (2)\ x^2+y\le 1;\quad (3)\ 3y-1\ge 0;\quad (4)\ \dfrac{2}{x}+y<1;\quad (5)\ x(y+2)-xy\le 5.$$

b) Find $m$ so that $(m-1)x^2+2x-3y\le 4$ is a linear inequality in two variables.

**Solution.**
a) Inequality $(1)$ has the form $ax+by>c$ with $a=2$, $b=-7$, $c=3$. Inequality $(3)$ can be written as $0x+3y\ge 1$, where $a=0$ and $b=3$ are not both $0$. Both are linear inequalities in two variables.

Inequality $(2)$ contains $x^2$ and inequality $(4)$ has $x$ in a denominator, so neither is linear.

For $(5)$, we have $x(y+2)-xy=xy+2x-xy=2x$, so $(5)$ is equivalent to $2x+0y\le 5$, which is a linear inequality in two variables.

So the linear inequalities in two variables are $(1)$, $(3)$ and $(5)$.

b) The inequality is linear when the $x^2$ term disappears, that is, when $m-1=0$, so $m=1$. The inequality then becomes $2x-3y\le 4$, which has the required form.

So $m=1$.
:::

:::warning Forgetting that one coefficient may be $0$
Many students think $3y-1\ge 0$ "has only one variable" and so is not a linear inequality in two variables. The definition only requires that $a$ and $b$ are **not both** $0$. For example, $(m^2-4)x+(m-2)y>1$ is a linear inequality in two variables for every $m\neq 2$: when $m=-2$ we get $0x-4y>1$, which is still valid.
:::

### Type 2. Checking whether a pair is a solution of an inequality or a system

**Method.**
1. Substitute $x=x_0$, $y=y_0$ into **each** inequality.
2. Work it out and compare, paying attention to strict ($<, >$) or non-strict ($\le, \ge$) signs.
3. The pair is a solution of the system if and only if it satisfies every inequality; failing one is enough to rule it out.

:::example Which pairs solve the system?
Consider the system
$$\begin{cases} x+2y\le 7\\ 3x-y>1\\ y\ge 0.\end{cases}$$
Which of the pairs $(1, 2)$, $(2, 1)$, $(3, 3)$, $(4, -1)$, $(3, 2)$ are solutions of the system?

**Solution.**
For $(1, 2)$: $1+2\cdot 2=5\le 7$ (true), but $3\cdot 1-2=1>1$ (false). So $(1, 2)$ is not a solution.

For $(2, 1)$: $2+2=4\le 7$ (true), $6-1=5>1$ (true), $1\ge 0$ (true). So $(2, 1)$ is a solution.

For $(3, 3)$: $3+6=9\le 7$ (false). So $(3, 3)$ is not a solution.

For $(4, -1)$: $4-2=2\le 7$ (true), $12+1=13>1$ (true), but $-1\ge 0$ (false). So $(4, -1)$ is not a solution.

For $(3, 2)$: $3+4=7\le 7$ (true), $9-2=7>1$ (true), $2\ge 0$ (true). So $(3, 2)$ is a solution.

Hence, among the given pairs, the solutions of the system are $(2, 1)$ and $(3, 2)$.
:::

:::warning A point exactly on the boundary
The pair $(1, 2)$ lies on the line $3x-y=1$; with the strict sign $>$, a point on the boundary is **not** a solution. The pair $(3, 2)$ lies on the line $x+2y=7$ but is still a solution because the sign there is $\le$. Look carefully at the sign before you decide.
:::

### Type 3. Finding the solution region of one inequality

**Method.**
1. Write the boundary line $d: ax+by=c$ and find two of its points.
2. Choose a test point not on $d$ (usually $O$) and substitute it into the inequality.
3. Conclude: the solution region is the half-plane bounded by $d$ that contains (or does not contain) the test point, boundary included (signs $\le, \ge$) or not included (signs $<, >$).

:::example The origin is not in the region
Find the solution region of the inequality $2x-5y>10$.

**Solution.**
The boundary of the region is the line $d: 2x-5y=10$.

Putting $y=0$ gives $2x=10$, $x=5$; putting $x=0$ gives $-5y=10$, $y=-2$. So $d$ passes through $A(5, 0)$ and $B(0, -2)$.

The point $O(0, 0)$ is not on $d$. Substituting it into the inequality gives $2\cdot 0-5\cdot 0=0>10$, which is false. Therefore $O$ is not in the solution region.

So the solution region is the half-plane bounded by $d: 2x-5y=10$ (the line through $A(5, 0)$ and $B(0, -2)$) that does not contain the origin $O$, boundary $d$ not included (because the sign is $>$).
:::

:::example The boundary passes through the origin
Find the solution region of the inequality $4x+y<0$.

**Solution.**
The boundary of the region is the line $d: 4x+y=0$. It passes through $O(0, 0)$ and $C(1, -4)$, since $4\cdot 1+(-4)=0$.

Since $O$ lies on $d$, we cannot use $O$ as the test point. Choose $M(1, 0)$, which is not on $d$ because $4\cdot 1+0=4\neq 0$.

Substituting $M$ into the inequality: $4\cdot 1+0=4<0$, which is false. Therefore $M$ is not in the solution region.

The sign of the inequality is $<$, so the boundary $d$ is not part of the region.

So the solution region is the half-plane bounded by $d: 4x+y=0$ (the line through $O$ and $C(1, -4)$) that does not contain $M(1, 0)$, boundary $d$ not included.
:::

:::warning Choosing a test point on the boundary
If in the example above you still substitute $O(0, 0)$, you get $0<0$, which is false, and it is easy to draw the wrong conclusion about which side the region is on. In fact $O$ lies on the boundary and belongs to neither half-plane, so that test tells you nothing.
:::

### Type 4. Finding the solution region of a system and its vertices

**Method.**
1. For each inequality, find its half-plane (bounded by which line, containing which point).
2. The solution region of the system is the common part of these half-planes.
3. Find the intersection point of each pair of boundary lines by solving a pair of simultaneous equations; keep only the points that satisfy **every** inequality of the system. These are the vertices.
4. List the vertices in a table and describe the region in words.

:::example The solution region is a triangle
Find the solution region of the system
$$\begin{cases} 2x-y\le 4\\ x-3y\ge -8\\ x+2y\ge 2\end{cases}$$
and the coordinates of its vertices.

**Solution.**
Let $d_1: 2x-y=4$, $d_2: x-3y=-8$, $d_3: x+2y=2$. Substitute $O(0, 0)$ into each inequality:

$0\le 4$ and $0\ge -8$ are true, while $0\ge 2$ is false. So the regions of the first two inequalities are the half-planes bounded by $d_1$ and by $d_2$ that contain $O$; the region of the third is the half-plane bounded by $d_3$ that does not contain $O$; all boundaries are included.

Intersection of $d_1$ and $d_3$: from $d_1$, $y=2x-4$; substituting into $d_3$ gives $x+4x-8=2$, so $x=2$, $y=0$. This gives $A(2, 0)$.

Intersection of $d_1$ and $d_2$: substituting $y=2x-4$ into $d_2$ gives $x-6x+12=-8$, so $x=4$, $y=4$. This gives $B(4, 4)$.

Intersection of $d_2$ and $d_3$: subtracting, $(x+2y)-(x-3y)=2-(-8)$, so $5y=10$, $y=2$, $x=-2$. This gives $C(-2, 2)$.

Substituting into the system, all three points satisfy it (for example, $C(-2, 2)$: $-6\le 4$, $-8\ge -8$, $2\ge 2$).

So the solution region of the system is the triangle $ABC$ with $A(2, 0)$, $B(4, 4)$, $C(-2, 2)$, edges included.
:::

:::warning Accepting an intersection point outside the region
For instance, if a system contains $x\ge 0$, $y\ge 1$ and $x-y\le 2$, the lines $x=0$ and $x-y=2$ meet at $(0, -2)$; this point breaks $y\ge 1$, so it is **not** a vertex. Sketch the region to see which lines are neighbours, and always substitute each intersection point into the whole system.
:::

### Type 5. Writing a system for a given region

**Method.**
1. Write the equation of the line containing each edge (boundary) in the form $ax+by=c$. For a line through two points, you can find $a, b$ by substituting both points into $ax+by=c$.
2. Take a point that is certainly inside the region (a vertex not on the edge in question, or $O$) and substitute it into $ax+by$ to see which sign to use.
3. Use $\le, \ge$ if the boundary is included and $<, >$ if it is not.

:::example A system whose region is a triangle
The triangle $ABC$ has $A(1, 1)$, $B(5, 1)$, $C(1, 4)$. Write a system of linear inequalities in two variables whose solution region is the triangle $ABC$, edges included.

**Solution.**
The edge $AB$ lies on the line $y=1$. The point $C(1, 4)$ has $y=4>1$, so the triangle lies in the half-plane $y\ge 1$.

The edge $AC$ lies on the line $x=1$. The point $B(5, 1)$ has $x=5>1$, so the triangle lies in the half-plane $x\ge 1$.

The line $BC$ has the form $ax+by=c$. Substituting $B(5, 1)$ and $C(1, 4)$:
$$5a+b=c,\qquad a+4b=c.$$
Choosing $c=19$ gives $a=3$, $b=4$. Check: $3\cdot 5+4\cdot 1=19$ and $3\cdot 1+4\cdot 4=19$. So $BC: 3x+4y=19$.

Substituting $A(1, 1)$: $3+4=7<19$, so the triangle lies in the half-plane $3x+4y\le 19$.

Hence the required system is
$$\begin{cases} x\ge 1\\ y\ge 1\\ 3x+4y\le 19.\end{cases}$$
:::

### Type 6. Maximum and minimum of $F=ax+by$ on a polygonal region

**Method.**
1. Find the solution region of the system and the vertices of the polygon (Type 4).
2. Work out $F$ at each vertex.
3. Compare: the maximum and minimum of $F$ on the region are the largest and smallest values found; say at which vertex each occurs.

:::example The minimum is reached along a whole edge
Find the maximum and minimum values of $F=x+2y$ on the solution region of the system
$$\begin{cases} 2x-y\le 4\\ x-3y\ge -8\\ x+2y\ge 2.\end{cases}$$

**Solution.**
By the example in Type 4, the solution region is the triangle with vertices $A(2, 0)$, $B(4, 4)$, $C(-2, 2)$.

We work out $F$ at the vertices:
$$F(2, 0)=2+0=2,\qquad F(4, 4)=4+8=12,\qquad F(-2, 2)=-2+4=2.$$

The minimum value $2$ is reached at both $A$ and $C$. These two vertices lie on the boundary line $x+2y=2$, so every point of the edge $AC$ gives $F=2$.

So the maximum value of $F$ is $12$, reached at $x=4$, $y=4$; the minimum value of $F$ is $2$, reached at every point of the edge $AC$ (for example at $(2, 0)$ and $(-2, 2)$).
:::

:::warning Working out $F$ at a few "nice" points instead of the vertices
Working out $F$ at $O(0, 0)$ or at a few convenient points and taking the largest is wrong: $O$ is sometimes not even in the region (as in the example above). Work out $F$ at **all** the vertices, and only at the vertices.
:::

### Type 7. Real-life problems: production, diets, profit

**Method.**
1. Name the unknowns $x, y$ with their units and the conditions $x\ge 0$, $y\ge 0$.
2. Put the data in a table, turn each limit into an inequality and collect them into a system.
3. Write the profit or cost $F=ax+by$.
4. Find the vertices of the region, work out $F$ at each vertex and answer in words.

:::example A production plan with the largest profit
A furniture workshop makes two kinds of bookshelf: type I and type II. Each shelf goes through three stages, taking the following numbers of hours:

| Stage | Type I | Type II | Maximum hours per day |
|---|---|---|---|
| Cutting | $1$ hour | $1$ hour | $10$ hours |
| Assembly | $1$ hour | $3$ hours | $24$ hours |
| Painting | $2$ hours | $1$ hour | $16$ hours |

Each type I shelf makes a profit of $60$ thousand đồng and each type II shelf a profit of $80$ thousand đồng. How many shelves of each type should the workshop make per day to maximise its profit? What is that profit?

**Solution.**
Let $x$ and $y$ be the numbers of type I and type II shelves made in one day ($x\ge 0$, $y\ge 0$).

The cutting time is $x+y$, the assembly time is $x+3y$ and the painting time is $2x+y$. We have the system
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\le 10\\ x+3y\le 24\\ 2x+y\le 16.\end{cases}$$

The daily profit (in thousand đồng) is $F=60x+80y$.

Substituting $O(0, 0)$ into the last three inequalities gives true statements, so the region is the common part of three half-planes containing $O$, inside the first quadrant. The vertices are:

| Vertex | Intersection of | Coordinates |
|---|---|---|
| $O$ | $x=0$ and $y=0$ | $(0, 0)$ |
| $A$ | $y=0$ and $2x+y=16$ | $(8, 0)$ |
| $B$ | $2x+y=16$ and $x+y=10$ | subtracting: $x=6$, $y=4$ |
| $C$ | $x+y=10$ and $x+3y=24$ | subtracting: $2y=14$, $y=7$, $x=3$ |
| $D$ | $x+3y=24$ and $x=0$ | $(0, 8)$ |

Substituting into the system, all five points satisfy it (for example $C(3, 7)$: $2\cdot 3+7=13\le 16$), so the solution region is the pentagon $OABCD$.

We work out $F$ at the vertices:

| Vertex | $O(0, 0)$ | $A(8, 0)$ | $B(6, 4)$ | $C(3, 7)$ | $D(0, 8)$ |
|---|---|---|---|---|---|
| $F=60x+80y$ | $0$ | $480$ | $680$ | $740$ | $640$ |

The maximum of $F$ is $740$, reached at $x=3$, $y=7$ (both whole numbers, so the plan can be carried out).

So the workshop should make $3$ type I shelves and $7$ type II shelves per day, giving the largest profit of $740$ thousand đồng.
:::

:::example Mixing feed at the lowest cost
A farm mixes chicken feed from two kinds of bran, I and II. Each kilogram of bran I contains $2$ units of protein and $1$ unit of fibre; each kilogram of bran II contains $1$ unit of protein and $2$ units of fibre. Each batch needs at least $8$ units of protein and $7$ units of fibre; the store has only $5$ kg of bran I and $6$ kg of bran II. Bran I costs $20$ thousand đồng per kg and bran II costs $15$ thousand đồng per kg. How many kilograms of each should be used per batch to keep the cost as low as possible?

**Solution.**
Let $x$ and $y$ (kg) be the amounts of bran I and bran II used in one batch.

From the problem we have the system
$$\begin{cases} 0\le x\le 5,\ 0\le y\le 6\\ 2x+y\ge 8\\ x+2y\ge 7.\end{cases}$$

The cost of one batch (in thousand đồng) is $T=20x+15y$.

Substituting $O(0, 0)$ into $2x+y\ge 8$ and $x+2y\ge 7$ gives false statements, so the region lies on the side of these two lines away from $O$, inside the rectangle $0\le x\le 5$, $0\le y\le 6$. The vertices are:

| Vertex | Intersection of | Coordinates |
|---|---|---|
| $A$ | $2x+y=8$ and $y=6$ | $(1, 6)$ |
| $B$ | $2x+y=8$ and $x+2y=7$ | double the first equation and subtract: $3x=9$, $x=3$, $y=2$ |
| $C$ | $x+2y=7$ and $x=5$ | $(5, 1)$ |
| $D$ | $x=5$ and $y=6$ | $(5, 6)$ |

Substituting into the system, all four points satisfy it (for example $A(1, 6)$: $1+12=13\ge 7$), so the solution region is the quadrilateral $ABCD$.

| Vertex | $A(1, 6)$ | $B(3, 2)$ | $C(5, 1)$ | $D(5, 6)$ |
|---|---|---|---|---|
| $T=20x+15y$ | $110$ | $90$ | $115$ | $190$ |

The minimum of $T$ is $90$, reached at $x=3$, $y=2$.

So each batch should use $3$ kg of bran I and $2$ kg of bran II, at the lowest cost of $90$ thousand đồng.
:::

:::warning Forgetting the "available" limits and non-negativity
Limits such as "the store has only $5$ kg" or "the number of items cannot be negative" are inequalities of the system too. Leave them out and the vertex you find may be a plan that cannot be carried out. Underline every "at most", "at least" and "no more than" in the question.
:::

## Practice

### Basic

:::exercise
Consider the system
$$\begin{cases} 2x+y\le 6\\ x-y>-1.\end{cases}$$
Which of the pairs $(1, 1)$, $(2, 3)$, $(0, 1)$, $(3, -2)$ are solutions of the system?

::hint
**What you need:** a pair is a solution of a system when it satisfies every inequality of the system.

**Steps:**
1. Substitute each pair into $2x+y$ and compare with $6$.
2. Substitute into $x-y$ and compare with $-1$, remembering that $>$ is strict.

::solution
For $(1, 1)$: $2+1=3\le 6$ (true), $1-1=0>-1$ (true). So $(1, 1)$ is a solution.

For $(2, 3)$: $4+3=7\le 6$ (false). So $(2, 3)$ is not a solution.

For $(0, 1)$: $0+1=1\le 6$ (true), but $0-1=-1>-1$ (false). So $(0, 1)$ is not a solution.

For $(3, -2)$: $6-2=4\le 6$ (true), $3+2=5>-1$ (true). So $(3, -2)$ is a solution.

So the solutions of the system are $(1, 1)$ and $(3, -2)$.

**Answer.** $(1, 1)$ and $(3, -2)$.
:::

:::exercise
Find the solution region of the inequality $x-2y\le 4$: give the boundary line, two of its points, the test point and your conclusion.

::hint
**What you need:** the steps for finding the solution region of a linear inequality in two variables.

**Steps:**
1. Find where $x-2y=4$ meets the two axes.
2. Substitute $O(0, 0)$ into the inequality.
3. The sign $\le$ tells you whether the boundary is included.

::solution
The boundary of the region is the line $d: x-2y=4$.

Putting $y=0$ gives $x=4$; putting $x=0$ gives $y=-2$. So $d$ passes through $(4, 0)$ and $(0, -2)$.

The point $O(0, 0)$ is not on $d$. Substituting it into the inequality: $0-0=0\le 4$, which is true. Therefore $O$ is in the solution region.

The sign of the inequality is $\le$, so the boundary $d$ is part of the region.

So the solution region is the half-plane bounded by $d: x-2y=4$ that contains the origin, boundary $d$ included.

**Answer.** The half-plane bounded by $x-2y=4$ (through $(4, 0)$ and $(0, -2)$) containing $O$, boundary included.
:::

:::exercise
Find the solution region of the inequality $3x+2y>0$.

::hint
**What you need:** when the boundary passes through the origin, the test point must be a point other than $O$.

**Steps:**
1. Find another point of the line $3x+2y=0$ besides $O$.
2. Use the test point $(1, 0)$.
3. Conclude, remembering that the sign is strict.

::solution
The boundary of the region is the line $d: 3x+2y=0$. It passes through $O(0, 0)$ and $(2, -3)$, since $3\cdot 2+2\cdot(-3)=0$.

Since $O$ is on $d$, we choose the test point $M(1, 0)$, which is not on $d$ because $3\cdot 1+0=3\neq 0$.

Substituting $M$ into the inequality: $3\cdot 1+2\cdot 0=3>0$, which is true. Therefore $M$ is in the solution region.

The sign of the inequality is $>$, so the boundary $d$ is not part of the region.

So the solution region is the half-plane bounded by $d: 3x+2y=0$ that contains $M(1, 0)$, boundary $d$ not included.

**Answer.** The half-plane bounded by $3x+2y=0$ (through $O$ and $(2, -3)$) containing $(1, 0)$, boundary not included.
:::

:::exercise
Consider the system
$$\begin{cases} x\ge 0\\ y\ge 0\\ 2x+3y\le 12\\ x\le 3.\end{cases}$$
a) Find the coordinates of the vertices of the solution region.

b) Find the maximum and minimum values of $F=3x+y$ on the solution region.

::hint
**What you need:** a vertex is the intersection of two boundary lines that satisfies the whole system; $F=ax+by$ reaches its maximum and minimum at vertices.

**Steps:**
1. Find where $2x+3y=12$ meets $x=0$ and $x=3$.
2. Add the vertices $(0, 0)$ and $(3, 0)$.
3. Work out $F$ at the four vertices and compare.

::solution
a) The line $2x+3y=12$ meets the $Oy$ axis ($x=0$) at $(0, 4)$, and meets the line $x=3$ where $6+3y=12$, that is $y=2$, at $(3, 2)$. The line $x=3$ meets the $Ox$ axis at $(3, 0)$, and the two axes meet at $O(0, 0)$.

All four points satisfy the system. The point $(6, 0)$ where $2x+3y=12$ meets the $Ox$ axis breaks $x\le 3$, so it is not a vertex.

So the solution region is the quadrilateral with vertices $O(0, 0)$, $A(3, 0)$, $B(3, 2)$, $C(0, 4)$.

b) The region is polygonal, so $F$ reaches its maximum and minimum at the vertices:
$$F(0, 0)=0,\qquad F(3, 0)=9,\qquad F(3, 2)=11,\qquad F(0, 4)=4.$$

So the maximum value of $F$ is $11$, reached at $(3, 2)$; the minimum value of $F$ is $0$, reached at $(0, 0)$.

**Answer.** a) $(0, 0)$, $(3, 0)$, $(3, 2)$, $(0, 4)$; b) maximum $11$ at $(3, 2)$, minimum $0$ at $(0, 0)$.
:::

### Applying

:::exercise
Find all values of $m$ for which the pair $(1, 2)$ is a solution of the system
$$\begin{cases} mx+y\le 5\\ x+my>-3.\end{cases}$$

::hint
**What you need:** a pair is a solution of a system when it satisfies all the inequalities at once.

**Steps:**
1. Substitute $x=1$, $y=2$ into both inequalities to get two inequalities in $m$.
2. Solve each one and take the values common to both.

::solution
Substituting $x=1$, $y=2$ into the system gives
$$\begin{cases} m+2\le 5\\ 1+2m>-3.\end{cases}$$

The first inequality gives $m\le 3$. The second gives $2m>-4$, that is, $m>-2$.

So the pair $(1, 2)$ is a solution of the system if and only if $-2<m\le 3$.

**Answer.** $m\in(-2, 3]$.
:::

:::exercise
In the coordinate plane, the triangle $OBC$ has $O(0, 0)$, $B(6, 0)$, $C(2, 4)$. Write a system of linear inequalities in two variables whose solution region is the triangle $OBC$, edges included.

::hint
**What you need:** each edge lies on a boundary line; the sign of each inequality is decided by a vertex not on that edge.

**Steps:**
1. Write the equations of the lines $OB$, $OC$ and $BC$.
2. For each line, substitute the remaining vertex to choose between $\le$ and $\ge$.

::solution
The edge $OB$ lies on the $Ox$ axis, the line $y=0$. The vertex $C(2, 4)$ has $y=4>0$, so the triangle lies in the half-plane $y\ge 0$.

The line $OC$ passes through $O(0, 0)$ and $C(2, 4)$, so its equation is $y=2x$, or $2x-y=0$. Substituting $B(6, 0)$: $2\cdot 6-0=12>0$, so the triangle lies in the half-plane $2x-y\ge 0$.

The line $BC$ passes through $B(6, 0)$ and $C(2, 4)$. We have $6+0=6$ and $2+4=6$, so $BC: x+y=6$. Substituting $O(0, 0)$: $0<6$, so the triangle lies in the half-plane $x+y\le 6$.

Hence the required system is
$$\begin{cases} y\ge 0\\ 2x-y\ge 0\\ x+y\le 6.\end{cases}$$

**Answer.** $y\ge 0$, $2x-y\ge 0$, $x+y\le 6$.
:::

:::exercise
Consider the system
$$\begin{cases} x+2y\ge 2\\ x-2y\le 2\\ x+y\le 8\\ 4x-3y\ge -3.\end{cases}$$
a) Find the coordinates of the vertices of the solution region, given that it is a quadrilateral.

b) Find the maximum and minimum values of $F=x-y$ on the solution region.

::hint
**What you need:** a vertex is the intersection of two neighbouring boundary lines that satisfies the whole system.

**Steps:**
1. Find the intersection of each pair of neighbouring boundary lines (four pairs).
2. Substitute each point into all four inequalities to check it.
3. Work out $F$ at the four vertices.

::solution
a) Let $d_1: x+2y=2$, $d_2: x-2y=2$, $d_3: x+y=8$, $d_4: 4x-3y=-3$.

Intersection of $d_1$ and $d_2$: adding gives $2x=4$, so $x=2$, $y=0$. This gives $A(2, 0)$.

Intersection of $d_2$ and $d_3$: subtracting, $(x+y)-(x-2y)=8-2$, so $3y=6$, $y=2$, $x=6$. This gives $B(6, 2)$.

Intersection of $d_3$ and $d_4$: substituting $y=8-x$ into $d_4$ gives $4x-24+3x=-3$, so $7x=21$, $x=3$, $y=5$. This gives $C(3, 5)$.

Intersection of $d_4$ and $d_1$: substituting $x=2-2y$ into $d_4$ gives $8-8y-3y=-3$, so $11y=11$, $y=1$, $x=0$. This gives $D(0, 1)$.

Substituting into the system, all four points satisfy every inequality (for example $C(3, 5)$: $13\ge 2$, $-7\le 2$, $8\le 8$, $-3\ge -3$).

So the solution region is the quadrilateral $ABCD$ with $A(2, 0)$, $B(6, 2)$, $C(3, 5)$, $D(0, 1)$.

b) We work out $F=x-y$ at the vertices:
$$F(2, 0)=2,\qquad F(6, 2)=4,\qquad F(3, 5)=-2,\qquad F(0, 1)=-1.$$

So the maximum value of $F$ is $4$, reached at $(6, 2)$; the minimum value of $F$ is $-2$, reached at $(3, 5)$.

**Answer.** a) $(2, 0)$, $(6, 2)$, $(3, 5)$, $(0, 1)$; b) maximum $4$, minimum $-2$.
:::

:::exercise
A farming household has $8$ hectares of land on which to grow maize and soya beans. Each hectare of maize needs $2$ days of labour, each hectare of soya beans needs $3$ days of labour, and the household has at most $18$ days of labour. Each hectare of maize makes a profit of $12$ million đồng and each hectare of soya beans a profit of $15$ million đồng. How many hectares of each crop should the household grow to maximise its profit?

::hint
**What you need:** set up a system from the limits; the largest profit occurs at a vertex of the region.

**Steps:**
1. Let $x$, $y$ (ha) be the areas of maize and soya beans; write the limits on land and on labour.
2. Find the vertices of the region.
3. Work out the profit $F=12x+15y$ at each vertex.

::solution
Let $x$ and $y$ (ha) be the areas planted with maize and with soya beans ($x\ge 0$, $y\ge 0$).

The total area is at most $8$ ha: $x+y\le 8$. The total labour is at most $18$ days: $2x+3y\le 18$. We have the system
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\le 8\\ 2x+3y\le 18.\end{cases}$$

The profit (in million đồng) is $F=12x+15y$.

Intersection of $x+y=8$ and $2x+3y=18$: substituting $x=8-y$ gives $16-2y+3y=18$, so $y=2$, $x=6$.

The line $x+y=8$ meets the $Ox$ axis at $(8, 0)$ (which satisfies $16\le 18$); the line $2x+3y=18$ meets the $Oy$ axis at $(0, 6)$ (which satisfies $6\le 8$). So the solution region is the quadrilateral with vertices $(0, 0)$, $(8, 0)$, $(6, 2)$, $(0, 6)$.

We work out $F$ at the vertices:
$$F(0, 0)=0,\quad F(8, 0)=96,\quad F(6, 2)=72+30=102,\quad F(0, 6)=90.$$

The maximum of $F$ is $102$, reached at $x=6$, $y=2$.

So the household should grow $6$ ha of maize and $2$ ha of soya beans, giving the largest profit of $102$ million đồng.

**Answer.** $6$ ha of maize and $2$ ha of soya beans; profit $102$ million đồng.
:::

### Challenge

:::exercise
Let $D$ be the solution region of the system
$$\begin{cases} x\ge 0,\ y\ge 0\\ x+y\ge 4\\ x+3y\ge 6.\end{cases}$$
Consider $F=2x+3y$.

a) Prove that $F$ has no maximum value on $D$.

b) Find the minimum value of $F$ on $D$.

::hint
**What you need:** $D$ is unbounded, so it is not a polygonal region; you have to prove the result directly.

**Steps:**
1. For a), look at the points $(t, 0)$ with $t\ge 6$.
2. For b), find the corner points of $D$ and the values of $F$ there.
3. Find two numbers $p, q\ge 0$ with $2x+3y=p(x+y)+q(x+3y)$, then use two inequalities of the system to bound $F$ from below.

::solution
a) For every number $t\ge 6$, the point $(t, 0)$ is in $D$, since $t\ge 0$, $0\ge 0$, $t+0\ge 4$, $t+0\ge 6$. At that point $F=2t$. Taking $t$ as large as we like makes $F$ as large as we like, so no number is the maximum of $F$ on $D$.

So $F$ has no maximum value on $D$.

b) The corner points of $D$ are where $x=0$ meets $x+y=4$, namely $(0, 4)$; where $x+y=4$ meets $x+3y=6$, namely $(3, 1)$ (subtracting gives $2y=2$); and where $x+3y=6$ meets $y=0$, namely $(6, 0)$. We have $F(0, 4)=12$, $F(3, 1)=9$, $F(6, 0)=12$.

Because $D$ is unbounded, we prove that $F\ge 9$ on the whole of $D$. Find $p, q$ with $2x+3y=p(x+y)+q(x+3y)$, that is, $p+q=2$ and $p+3q=3$. Solving gives $q=\dfrac12$, $p=\dfrac32$. Hence, for every $(x, y)\in D$:
$$F=\dfrac32(x+y)+\dfrac12(x+3y)\ge \dfrac32\cdot 4+\dfrac12\cdot 6=9.$$

Equality holds when $x+y=4$ and $x+3y=6$, that is, at $(3, 1)$, and this point is in $D$.

So the minimum value of $F$ on $D$ is $9$, reached at $x=3$, $y=1$.

**Answer.** a) There is no maximum; b) the minimum is $9$, at $(3, 1)$.
:::

:::exercise
Consider the system
$$\begin{cases} x\ge 0,\ y\ge 0\\ 2x+y\le 8\\ x+3y\le 9.\end{cases}$$
Find $m$ so that the maximum value of $F=x+my$ on the solution region of the system is $6$.

::hint
**What you need:** the maximum of $F$ on a polygonal region is the largest of the values of $F$ at the vertices.

**Steps:**
1. Find the four vertices of the region.
2. Write $F$ at each vertex in terms of $m$.
3. Try each vertex that could give the maximum $6$, then check that the other vertices do not exceed $6$.

::solution
Intersection of $2x+y=8$ and $x+3y=9$: from $y=8-2x$ we get $x+24-6x=9$, so $x=3$, $y=2$.

The line $2x+y=8$ meets the $Ox$ axis at $(4, 0)$ (which satisfies $4\le 9$); the line $x+3y=9$ meets the $Oy$ axis at $(0, 3)$ (which satisfies $3\le 8$). The region is the quadrilateral with vertices $(0, 0)$, $(4, 0)$, $(3, 2)$, $(0, 3)$.

The values of $F$ at the vertices are
$$F(0, 0)=0,\qquad F(4, 0)=4,\qquad F(3, 2)=3+2m,\qquad F(0, 3)=3m.$$

The maximum of $F$ is the largest of these four numbers. Since $0$ and $4$ are not $6$, we need $3+2m=6$ or $3m=6$.

Case $3+2m=6$, that is $m=\dfrac32$: then $3m=\dfrac92<6$ and $4<6$, so the maximum is exactly $6$ (this works).

Case $3m=6$, that is $m=2$: then $3+2m=7>6$, so the maximum is $7$, which does not work.

So $m=\dfrac32$.

**Answer.** $m=\dfrac32$.
:::

## A last word

Think back to the small workshop at the start: out of countless possible plans, the best one sits at a vertex of the solution region. Remember the chain of ideas: each inequality is a half-plane, a system is their common part, a vertex is an intersection point that satisfies the whole system, and the maximum and minimum are found at the vertices. Add two habits: the test point must not lie on the boundary, and every intersection point must be substituted back into the whole system. If anything still feels shaky, look again at the lessons [Linear inequalities in two variables](lesson:linear-inequality-two-variables), [Systems of linear inequalities in two variables](lesson:systems-linear-inequalities) and [Equation of a line](lesson:equation-of-a-line). Then take some squared paper, redraw the region of each example yourself, and redo the exercises where you needed the hint; after a few sketches by hand it will start to feel natural.
