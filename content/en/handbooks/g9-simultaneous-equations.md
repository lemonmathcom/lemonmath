---
title: "Systems of Two Linear Equations in Two Variables"
slug: "systems-of-two-linear-equations-in-two-variables"
grade: 9
chapter: "g9-simultaneous-equations"
description: "Solve simultaneous linear equations by substitution or elimination and decide how many solutions a system has. Includes 4 worked examples and 10 practice questions with hints and solutions."
---

## 1. Getting started

You’ve bought two types of notebook at different prices. You know the price of each type, how many notebooks you bought altogether and the total bill. Can you work out how many of each type you took home?

**Try this.** Substitute your values into both original equations. A pair can satisfy one equation perfectly and still fail the other.

## 2. Key ideas

### 2.1. Linear equations in two variables

A linear equation in two variables $x,y$ has the form:

$ax+by=c$.

Here, $a,b,c$ are real numbers, and $a$ and $b$ are not both zero.

An ordered pair $(x_0,y_0)$ is called a solution of the equation if:

$ax_0+by_0=c$.

For example, the ordered pair $(2,3)$ is a solution of $2x+y=7$ because $2\cdot2+3=7$.

The set of points representing the solutions of a linear equation in two variables forms a straight line in the coordinate plane.

### 2.2. Systems of two linear equations in two variables

The general form of a system is:

$\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$.

In each equation, the two variable coefficients are not both zero.

A solution of the system is an ordered pair $(x,y)$ that satisfies both equations simultaneously.

An ordered pair that satisfies only one equation is not a solution of the system.

Solving a system means finding all its solutions or establishing that it has no solution.

### 2.3. The number of solutions of a system

Each equation in the system represents a straight line. Therefore, the number of solutions corresponds to the relative positions of the two lines:

- Intersecting lines: the system has exactly one solution.
- Distinct parallel lines: the system has no solution.
- Coincident lines: the system has infinitely many solutions.

You can also determine the number of solutions using algebraic transformations without drawing graphs.

If eliminating a variable produces a false statement such as $0=5$, the system has no solution.

If one equation reduces to $0=0$ and the remaining equation is a linear equation in two variables, the system has infinitely many solutions.

### 2.4. The substitution method

Substitution transforms a system of two equations in two variables into an equation containing only one variable.

The process involves:

1. Expressing one variable in terms of the other using one equation.
2. Substituting that expression into the other equation.
3. Solving the resulting equation in one variable.
4. Finding the remaining variable.
5. Checking and stating the solution.

This method is particularly convenient when a variable has already been isolated or has a coefficient of $1$ or $-1$.

### 2.5. The elimination method

Elimination involves adding or subtracting two equations to eliminate one variable.

You can multiply both sides of an equation by a non-zero number to create equal or opposite coefficients.

After eliminating a variable, solve the resulting equation and substitute the answer into one of the original equations.

Do not multiply only some terms while leaving other terms or the right-hand side unchanged.

### 2.6. Solving word problems by forming systems

For real-world problems, follow three stages:

- Form the system: define the variables, state their units and restrictions, and express the relationships as equations.
- Solve the system: use an appropriate method to find its solution.
- Answer the question: check the solution against the real-world restrictions and state the result in the required form.

A solution that is algebraically correct may still be unsuitable for the problem, such as a negative or non-integer number of objects.

## 3. Four key problem types

### Type 1. Solving systems by substitution

Substitution works best when one equation already has an unknown with a coefficient of one.

**What to look for.** One equation already has the form $x=ay+b$ or $y=ax+b$, or one variable has a coefficient of $1$ or $-1$.

**Work it through**

1. Choose the equation in which it is easiest to isolate a variable.
2. Substitute the expression into the remaining equation.
3. Solve the resulting equation in one variable.
4. Find the second variable and check the solution.

:::example Substituting one expression into another equation

Solve the system:

$\begin{cases}x=2y-1\\3x+y=11\end{cases}$.

Substitute $x=2y-1$ into the second equation:

$3(2y-1)+y=11$.

Expand:

$6y-3+y=11$.

Therefore, $7y=14$, giving $y=2$.

Substitute into the first equation:

$x=2\cdot2-1=3$.

Check:

$3=2\cdot2-1$.

$3\cdot3+2=11$.

Hence, the system has the unique solution $(x,y)=(3,2)$.

:::

### Type 2. Solving systems by elimination

Elimination is handy when one unknown has equal or opposite coefficients in the two equations.

**What to look for.** The coefficients of one variable are equal, opposite or easily transformed into equal or opposite coefficients.

**Work it through**

1. Choose the variable to eliminate.
2. Multiply the equations by suitable numbers if necessary.
3. Add or subtract the equations to eliminate the chosen variable.
4. Find both variables and check the solution.

:::example Eliminating a variable with opposite coefficients

Solve the system:

$\begin{cases}3x+2y=4\\5x-3y=13\end{cases}$.

Multiply both sides of the first equation by $3$ and both sides of the second equation by $2$:

$\begin{cases}9x+6y=12\\10x-6y=26\end{cases}$.

Add the equations:

$19x=38$.

Therefore, $x=2$.

Substitute this value into the first equation:

$3\cdot2+2y=4$.

Thus, $2y=-2$, giving $y=-1$.

Check:

$3\cdot2+2(-1)=4$.

$5\cdot2-3(-1)=13$.

Hence, the unique solution is $(2,-1)$.

:::

### Type 3. Determining the number of solutions of systems with parameters

With a parameter, compare the coefficients to see when the system has one, none or infinitely many solutions.

**What to look for.** One or more coefficients contain parameters, and the problem asks when the system has a unique solution, no solution or infinitely many solutions.

**Work it through**

1. Eliminate one variable using an appropriate transformation.
2. Identify parameter values that make the remaining coefficient equal to zero.
3. Consider each case separately.
4. Find the solution or state the number of solutions.

:::example How two parameters affect the number of solutions

Consider the system:

$\begin{cases}2x-y=4\\4x+my=k\end{cases}$.

Here, $m,k$ are real parameters.

Subtract twice the first equation from the second:

$(m+2)y=k-8$.

Case 1: If $m\ne-2$, we have:

$y=\dfrac{k-8}{m+2}$.

From the first equation:

$x=\dfrac{4+y}{2}=2+\dfrac{k-8}{2(m+2)}$.

The system has a unique solution.

Case 2: If $m=-2$ and $k=8$, the equation obtained after elimination becomes $0=0$.

The two equations are equivalent. The system has infinitely many solutions of the form:

$(x,y)=(2+\dfrac t2,t)$, where $t\in\mathbb R$.

Case 3: If $m=-2$ and $k\ne8$, we obtain $0=k-8$, which is a false statement.

The system has no solution.

The important point is to consider the case $m=-2$ before dividing by $m+2$.

:::

### Type 4. Solving real-world problems by forming systems

When forming a system from a real problem, choose clear unknowns and check the solution against the conditions.

**What to look for.** The problem contains two unknown quantities and provides two relationships that allow you to form a system of equations.

**Work it through**

1. Define two variables and state appropriate restrictions.
2. Form an equation for each piece of information.
3. Solve the system.
4. Check the restrictions and answer using the appropriate real-world units.

:::example How many notebooks of each type did the group buy?

A group buys $15$ notebooks. One type costs $12\,000$ Vietnamese dong each, and the other costs $17\,000$ dong each. The total cost is $210\,000$ dong. Find the number of notebooks of each type.

Let $x,y$ represent the numbers of notebooks of the first and second types, respectively.

Restrictions: $x,y$ are non-negative integers.

From the total number of notebooks:

$x+y=15$.

Expressing the costs in thousands of dong:

$12x+17y=210$.

We obtain the system:

$\begin{cases}x+y=15\\12x+17y=210\end{cases}$.

Subtract $12$ times the first equation from the second equation:

$5y=210-180=30$.

Therefore, $y=6$ and $x=9$.

Check: $9+6=15$ and $12\cdot9+17\cdot6=210$.

Both results are non-negative integers.

Hence, the group purchases $9$ notebooks costing $12\,000$ dong each and $6$ notebooks costing $17\,000$ dong each.

:::

## 4. Three common mistakes and how to avoid them

:::warning Mistake 1. Sign errors during substitution

If $y=2x-3$, substituting it into $x-2y$ gives:

$x-2(2x-3)=x-4x+6=-3x+6$.

The result $-3x-6$ is incorrect.

Place the substituted expression inside parentheses before expanding.

:::

:::warning Mistake 2. Failing to multiply the entire equation

When multiplying the equation $2x-y=5$ by $3$, the correct result is $6x-3y=15$.

Writing $6x-3y=5$ changes the solution set of the equation.

Check every term on both sides after multiplication.

:::

:::warning Mistake 3. Checking only one equation

The ordered pair $(1,2)$ satisfies $x+y=3$ but does not satisfy $x-y=1$.

Therefore, it is not a solution of the system containing these two equations.

You must substitute your result into both original equations and check any real-world restrictions that apply.

:::

## 5. Practice problems

Choose a method based on the structure of each system rather than automatically using the same method for every problem.

### Level 1. Spot the pattern

:::exercise
Which of the ordered pairs $(3,1)$, $(2,3)$ and $(4,2)$ is a solution of the system $\begin{cases}2x+y=7\\x-y=2\end{cases}$?
::hint
Check each ordered pair in both equations. Does any pair work in just one of them?

::solution
For $(3,1)$: $2\cdot3+1=7$ and $3-1=2$. This ordered pair satisfies both equations.

For $(2,3)$: $2\cdot2+3=7$, but $2-3=-1\ne2$.

For $(4,2)$: $4-2=2$, but $2\cdot4+2=10\ne7$.

Only $(3,1)$ is a solution of the system.
:::

:::exercise
How many solutions does each of the following systems have?

a) $\begin{cases}x+2y=5\\2x+4y=10\end{cases}$.

b) $\begin{cases}3x-y=1\\6x-2y=5\end{cases}$.
::hint
Double the first equation and compare its coefficients and constant term directly with the second equation.

::solution
a) The second equation is twice the first equation. The equations are equivalent, so the system has infinitely many solutions.

The solutions have the form $(x,y)=(5-2t,t)$, where $t\in\mathbb R$.

b) Subtracting twice the first equation from the second equation gives $0=3$.

This is a false statement, so the system has no solution.
:::

### Level 2. Explain your reasoning

:::exercise
Solve $\begin{cases}y=3x-4\\2x+y=11\end{cases}$ using substitution.
::hint
Replace $y$ with $3x-4$ in the second equation so you have a single equation in $x$ to solve.

::solution
We obtain:

$2x+3x-4=11$.

Therefore, $5x=15$, giving $x=3$.

Then $y=3\cdot3-4=5$.

Check: $5=3\cdot3-4$ and $2\cdot3+5=11$.

Hence, the unique solution is $(3,5)$.
:::

:::exercise
Solve $\begin{cases}2x+3y=2\\4x-3y=22\end{cases}$ using elimination.
::hint
Notice that the $y$-terms have opposite coefficients, so adding the two equations will eliminate $y$ straight away.

::solution
Adding the equations gives:

$6x=24$.

Therefore, $x=4$.

Substitute into the first equation:

$8+3y=2$.

Thus, $3y=-6$, giving $y=-2$.

Check: $8-6=2$ and $16+6=22$.

Hence, the unique solution is $(4,-2)$.
:::

:::exercise
Solve the system $\begin{cases}\dfrac x2+\dfrac y3=2\\\dfrac x2-\dfrac y3=1\end{cases}$.
::hint
Add the equations to eliminate one unknown. Which unknown disappears if you subtract them instead?

::solution
Add the equations:

$x=3$.

Subtract the second equation from the first:

$\dfrac{2y}{3}=1$.

Therefore, $y=\dfrac32$.

Check:

$\dfrac32+\dfrac12=2$.

$\dfrac32-\dfrac12=1$.

Hence, the system has the unique solution $(3,\dfrac32)$.
:::

### Level 3. Apply the method

:::exercise
Find $a,b$ so that the line $y=ax+b$ passes through the points $A(2,7)$ and $B(-1,1)$.
::hint
Substitute each point's $x$ and $y$ coordinates into the line equation to form a pair of simultaneous equations.

::solution
Since the line passes through $A(2,7)$, we have $2a+b=7$.

Since it passes through $B(-1,1)$, we have $-a+b=1$.

This gives the system:

$\begin{cases}2a+b=7\\-a+b=1\end{cases}$.

Subtract the equations:

$3a=6$.

Therefore, $a=2$.

Substituting into the second equation gives $b=3$.

Check: $2\cdot2+3=7$ and $2(-1)+3=1$.

Hence, the required line is $y=2x+3$.
:::

:::exercise
A rectangle has a perimeter of $54$ cm. Its length is $5$ cm greater than its width. Find its length, width and area.
::hint
Halve the perimeter to get an equation for length plus width, then pair it with your second clue.

::solution
Let the length and width be $x,y$ cm, respectively, where $x>y>0$.

From the given information:

$\begin{cases}x+y=27\\x-y=5\end{cases}$.

Add the equations:

$2x=32$, giving $x=16$.

Therefore, $y=27-16=11$.

The area is $16\cdot11=176\,\mathrm{cm}^2$.

Check: $2(16+11)=54$ and $16-11=5$.

Hence, the length is $16$ cm, the width is $11$ cm, and the area is $176\,\mathrm{cm}^2$.
:::

:::exercise
A sugar solution with a mass concentration of $10\%$ is mixed with a sugar solution of concentration $25\%$ to produce $600$ g of a $19\%$ solution. Assume there is no loss during mixing. Find the initial mass of each solution.
::hint
Write one equation for the total mixture mass and a second equation for the total mass of sugar.

::solution
Let $x,y$ be the masses of the two solutions in grams, respectively, where $x,y>0$.

The total mass is given by:

$x+y=600$.

The mass of sugar in the resulting solution is:

$600\cdot19\%=114$ g.

$0.1x+0.25y=114$.

We obtain the system:

$\begin{cases}x+y=600\\0.1x+0.25y=114\end{cases}$.

Substitute $x=600-y$ into the second equation:

$60-0.1y+0.25y=114$.

Therefore, $0.15y=54$, giving $y=360$.

Then $x=240$.

Check: $240+360=600$ and $24+90=114$.

The final concentration is $\dfrac{114}{600}\cdot100\%=19\%$.

Hence, we need $240$ g of the $10\%$ solution and $360$ g of the $25\%$ solution.
:::

### Level 4. Take on a challenge

:::exercise
Consider the system $\begin{cases}mx+2y=6\\3x-y=1\end{cases}$, where $m$ is a real parameter. Determine when the system has a unique solution. Find $m$ so that this solution satisfies $x=y$.
::hint
Rearrange the second equation to express $y$ in terms of $x$. After substitution, when does the coefficient of $x$ vanish?

::solution
We have $y=3x-1$.

Substitute into the first equation:

$mx+2(3x-1)=6$.

Therefore, $(m+6)x=8$.

If $m=-6$, the equation becomes $0=8$, so the system has no solution.

If $m\ne-6$, the system has the unique solution:

$x=\dfrac8{m+6}$.

$y=\dfrac{18-m}{m+6}$.

For $x=y$, we need:

$\dfrac8{m+6}=\dfrac{18-m}{m+6}$.

Therefore, $8=18-m$, giving $m=10$.

This value satisfies the condition $m\ne-6$.

In this case, $x=y=\dfrac12$.

Check: $10\cdot\dfrac12+2\cdot\dfrac12=6$ and $3\cdot\dfrac12-\dfrac12=1$.

Hence, the system has a unique solution when $m\ne-6$, and the required value for $x=y$ is $m=10$.
:::

:::exercise
Find all integers $k$ for which the system $\begin{cases}2x+3y=17\\x-y=k\end{cases}$ has a solution $(x,y)$ consisting of two positive integers.
::hint
Use the first equation to bound $y$. Which values leave a positive even number for $2x$?

::solution
From $2x+3y=17$, we obtain:

$2x=17-3y$.

Since $x$ is a positive integer, we need $17-3y\geq2$.

Therefore, $y\leq5$.

In addition, $17-3y$ must be even. Since both $17$ and $3$ are odd, $y$ must be odd.

As $y$ is a positive integer no greater than $5$, we only need to consider $y=1,3,5$.

When $y=1$, we obtain $x=7$, giving $k=6$.

When $y=3$, we obtain $x=4$, giving $k=1$.

When $y=5$, we obtain $x=1$, giving $k=-4$.

Check:

$2\cdot7+3\cdot1=17$ and $7-1=6$.

$2\cdot4+3\cdot3=17$ and $4-3=1$.

$2\cdot1+3\cdot5=17$ and $1-5=-4$.

Every ordered pair consists of two positive integers. Considering all three possible values of $y$ ensures that no solutions have been missed.

Therefore, $k\in\{-4,1,6\}$.
:::

## 6. Keep learning

For the notebook problem, check the total number of books and the total cost separately. The answer must also make sense as a count of whole notebooks.

Use the same approach when you study these topics.

- Linear equations and inequalities in one variable.
- Linear functions and straight-line graphs.
- Quadratic equations in one variable.
- Real-world problems involving motion, work rates and proportions.

Revisit [Solving simultaneous equations](lesson:solving-simultaneous-equations), then try the [chapter review test](review:g9-simultaneous-equations). Go back to any questions you missed and try them again without the hints.
