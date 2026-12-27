---
title: Systems of linear equations
description: Systems in matrix form, solving by Gaussian elimination, the Kronecker–Capelli theorem, Cramer's rule, systems with a parameter, and homogeneous systems.
minutes: 55
---

:::goals
- Write a system of linear equations in matrix form and set up the augmented matrix.
- Solve any system by Gaussian elimination, including systems with infinitely many solutions written in terms of parameters.
- Use the Kronecker–Capelli theorem to tell whether a system has a unique solution, infinitely many, or none.
- Use Cramer's rule for square systems, analyse systems with a parameter, and study homogeneous systems.
:::

A system of linear equations is several first-degree equations at once, like the old "chickens and dogs" puzzle from primary school. At school you solved three equations in three unknowns by substitution or elimination. But in engineering, economics or data science, systems can have thousands or millions of unknowns, and we need a systematic method that works by hand for small systems and by computer for large ones.

That method is **Gaussian elimination**, which you met in the lesson on matrices. This lesson uses it to solve every system, and answers a deeper question: when does a system have solutions, and how many? The answer is surprisingly neat, and only needs a comparison of two numbers called ranks.

:::note Where this sits in a syllabus
This matches the section on systems of linear equations in chapter 2 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Systems in matrix form

:::definition System of linear equations
A system of $m$ equations in $n$ unknowns
$$\begin{cases}a_{11}x_1+a_{12}x_2+\dots+a_{1n}x_n=b_1\\\quad\vdots\\a_{m1}x_1+a_{m2}x_2+\dots+a_{mn}x_n=b_m\end{cases}$$
is written compactly as $AX=B$, where $A=(a_{ij})$ is the **coefficient matrix**, $X$ is the column of unknowns and $B$ is the column of right-hand sides. The matrix $\overline{A}=\left(A\mid B\right)$, with the extra column $B$, is the **augmented matrix**. A system with $B=0$ is called **homogeneous**.
:::

Elementary row operations on $\overline{A}$ correspond to swapping two equations, multiplying an equation by a non-zero number, and adding a multiple of one equation to another. These operations do not change the solution set. So to solve a system, bring $\overline{A}$ to row echelon form and solve from the last equation upwards.

## Gaussian elimination

:::example A system with a unique solution
Solve $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$

**Solution.** Set up the augmented matrix and eliminate: $R_2-2R_1$, $R_3-R_1$, then swap the last two rows for convenience:
$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&-3&-1&-9\end{array}\right)\xrightarrow{R_3+3R_2}\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&0&-7&-21\end{array}\right).$$

Back-substitution: the last row gives $-7z=-21$, so $z=3$. The second row gives $y=-4+2z=2$. The first row gives $x=6-y-z=1$.

Therefore the system has the unique solution $(x,y,z)=(1,2,3)$. You can substitute into the three original equations to check.
:::

:::example A system with infinitely many solutions
Solve $\begin{cases}x+2y-z=1\\2x+4y+z=5\\3x+6y=6\end{cases}$

**Solution.** Eliminate with $R_2-2R_1$ and $R_3-3R_1$, then $R_3-R_2$:
$$\left(\begin{array}{ccc|c}1&2&-1&1\\2&4&1&5\\3&6&0&6\end{array}\right)\to\left(\begin{array}{ccc|c}1&2&-1&1\\0&0&3&3\\0&0&3&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&2&-1&1\\0&0&3&3\\0&0&0&0\end{array}\right).$$

The last row is $0=0$, always true. Two equations remain for three unknowns. The leading entries are in the columns of $x$ and $z$; the remaining unknown, $y$, is a **free variable**. Let $y=t$. The second row gives $z=1$, and the first gives $x=1-2t+z=2-2t$.

Therefore the system has infinitely many solutions $(x,y,z)=(2-2t,t,1)$ with $t\in\mathbb{R}$. Geometrically, the three planes meet in a line, because the third equation is the sum of the first two.
:::

## The Kronecker–Capelli theorem

The number of non-zero rows in the row echelon form of a matrix is its **rank**, written $r(A)$. The next lesson studies this idea in depth; here we only need the way to count it.

:::theorem The Kronecker–Capelli theorem
The system $AX=B$ in $n$ unknowns has a solution if and only if $r(A)=r\left(\overline{A}\right)$. In that case:
- if $r(A)=n$, the solution is unique;
- if $r(A)<n$, there are infinitely many solutions, depending on $n-r(A)$ parameters.
:::

If $r(A)<r\left(\overline{A}\right)$, the echelon form has a row $\left(0\ \dots\ 0\mid c\right)$ with $c\neq0$, that is the impossible equation $0=c$, and the system has no solution.

## Cramer's rule and homogeneous systems

:::theorem Cramer's rule
If $A$ is a square matrix of order $n$ with $D=\det A\neq0$, the system $AX=B$ has the unique solution
$$x_i=\frac{D_i}{D},\qquad i=1,\dots,n,$$
where $D_i$ is the determinant of the matrix obtained by replacing column $i$ of $A$ by the column $B$.
:::

Cramer's rule is elegant in theory and handy for $2\times2$ and $3\times3$ systems or systems with a parameter, but for large systems Gaussian elimination is far faster. A **homogeneous system** $AX=0$ always has the trivial solution $X=0$; it has a non-trivial solution if and only if $r(A)<n$, and for square $A$ this is equivalent to $\det A=0$.

:::example A system with a parameter
Depending on $m$, how many solutions does the system $\begin{cases}mx+y=1\\x+my=1\end{cases}$ have?

**Solution.** We have
$$D=\begin{vmatrix}m&1\\1&m\end{vmatrix}=m^2-1,\quad D_x=\begin{vmatrix}1&1\\1&m\end{vmatrix}=m-1,\quad D_y=\begin{vmatrix}m&1\\1&1\end{vmatrix}=m-1.$$

If $m\neq\pm1$, then $D\neq0$ and the system has the unique solution $x=y=\dfrac{m-1}{m^2-1}=\dfrac{1}{m+1}$.

If $m=1$, both equations are $x+y=1$, so there are infinitely many solutions $(t,1-t)$.

If $m=-1$, the system is $-x+y=1$ and $x-y=1$; adding gives $0=2$, impossible, so there is no solution.

Therefore there is a unique solution for $m\neq\pm1$, infinitely many for $m=1$, and none for $m=-1$. Note that $D=0$ alone cannot tell infinitely many solutions from none; each value must be checked separately.
:::

:::example Balancing a chemical equation
Balance the combustion of propane: $a\,\mathrm{C_3H_8}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$, with $a$, $b$, $c$, $d$ the smallest positive integers.

**Solution.** The number of atoms of each element must be the same on both sides:
$$\text{C}:\ 3a=c,\qquad\text{H}:\ 8a=2d,\qquad\text{O}:\ 2b=2c+d.$$
This is a homogeneous system of three equations in four unknowns, so it certainly has a non-trivial solution. Take $a$ as the parameter: $c=3a$, $d=4a$, and $2b=6a+4a=10a$, so $b=5a$. Taking $a=1$,
$$\mathrm{C_3H_8}+5\,\mathrm{O_2}\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}.$$

Therefore $(a,b,c,d)=(1,5,3,4)$. Every chemical reaction can be balanced by solving a homogeneous system like this, and the solution always has one scaling parameter.
:::

:::warning Common slips
- **Doing column operations on the augmented matrix** as if they were row operations. Swapping columns reorders the unknowns; adding columns breaks the system.
- **Concluding "no solution" when $D=0$.** A zero determinant can mean infinitely many solutions; use elimination to find out.
- **Forgetting to name the free variables** when there are infinitely many solutions, or choosing a free variable in a column with a leading entry.
- **Using Cramer's rule for a non-square system** or when $D=0$.
:::

## Common exam question types

Linear systems appear on almost every Linear Algebra exam, usually as "solve and discuss". The key is the Kronecker–Capelli (Rouché–Capelli) theorem: compare the rank of the coefficient matrix $A$ with the rank of the augmented matrix $\overline{A}$.

| Type | How to spot it | What to do |
|---|---|---|
| Solving a numerical system | the coefficients are numbers | Gaussian elimination on $\overline{A}$ to echelon form, then back-substitute |
| Infinitely many solutions | fewer non-zero rows than unknowns | choose free unknowns and write the general solution in vector form |
| Discussing a square system | $n$ equations in $n$ unknowns with a parameter | compute $\det A$; when $\det A\neq0$ the solution is unique, and the values with $\det A=0$ are checked separately |
| Discussing a non-square system | the number of equations differs from the number of unknowns | eliminate, then compare $r(A)$ and $r(\overline{A})$ |
| Homogeneous systems | the right-hand side is $0$ | $0$ is always a solution; a non-zero solution exists if and only if $r(A)$ is less than the number of unknowns |
| A real-world problem | mixing, balancing, flows, a curve through points | name the unknowns and turn each condition into an equation |

:::example Discussing all three cases (exam style)
Solve and discuss, in terms of $m$, the system $\begin{cases}mx+y+z=1\\x+my+z=1\\x+y+mz=1\end{cases}$

**Solution.** The determinant of the coefficient matrix is
$$\det A=\begin{vmatrix}m&1&1\\1&m&1\\1&1&m\end{vmatrix}=(m-1)^2(m+2).$$
*Case $m\neq1$ and $m\neq-2$.* $\det A\neq0$, so the solution is unique. Adding the three equations gives $(m+2)(x+y+z)=3$; subtracting the second equation from the first gives $(m-1)(x-y)=0$, so $x=y$, and similarly $y=z$. Hence $x=y=z=\dfrac1{m+2}$.

*Case $m=1$.* All three equations are $x+y+z=1$, so $r(A)=r(\overline{A})=1<3$: there are infinitely many solutions $(x,y,z)=(1-s-t,\,s,\,t)$ with $s$, $t$ arbitrary.

*Case $m=-2$.* Adding the three equations gives $0=3$, which is impossible, so there is no solution.

Summary: a unique solution when $m\notin\{1,-2\}$, infinitely many when $m=1$, none when $m=-2$. The trick of adding the three equations comes from noticing that every row of the matrix has the same sum.
:::

:::example The general solution in vector form (exam style)
Solve $\begin{cases}x_1+2x_2-x_3+x_4=1\\2x_1+4x_2-x_3+3x_4=4\end{cases}$ and write the general solution in vector form.

**Solution.** Apply $R_2-2R_1$:
$$\left(\begin{array}{cccc|c}1&2&-1&1&1\\0&0&1&1&2\end{array}\right).$$
The rank is $2$ with $4$ unknowns, so there are $2$ free unknowns. Let $x_2=s$ and $x_4=t$. Row two gives $x_3=2-t$. Row one gives $x_1=1-2s+x_3-t=3-2s-2t$.

The general solution is
$$\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\begin{pmatrix}3\\0\\2\\0\end{pmatrix}+s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-2\\0\\-1\\1\end{pmatrix},\qquad s,t\in\mathbb R.$$
This form shows an important structure: the general solution is one particular solution plus the general solution of the homogeneous system. The two vectors attached to $s$ and $t$ form a basis of the solution space, which you will study in chapter 3.
:::

## Key terms

:::terms
- system of linear equations | hệ phương trình tuyến tính
- coefficient matrix | ma trận hệ số
- augmented matrix | ma trận mở rộng
- Gaussian elimination | phép khử Gauss
- free variable | ẩn tự do
- rank | hạng
- Cramer's rule | quy tắc Cramer
- homogeneous system | hệ thuần nhất
:::

## Summary

- System $AX=B$; bring $\left(A\mid B\right)$ to echelon form, then back-substitute.
- There are solutions exactly when $r(A)=r\left(\overline{A}\right)$; unique when this equals $n$, infinitely many when it is less than $n$ (with $n-r$ free variables).
- Cramer: if $\det A\neq0$ then $x_i=\frac{D_i}{D}$.
- A homogeneous system has a non-trivial solution exactly when $r(A)<n$; for square $A$, exactly when $\det A=0$.

## Practice

After finding a solution, substitute it back into every original equation. It is the cheapest check there is, and one of the most effective.

:::exercise
Solve $\begin{cases}2x+y-z=8\\-3x-y+2z=-11\\-2x+y+2z=-3\end{cases}$ by Gaussian elimination.

::hint
**What you need:** eliminate to echelon form; you may multiply a row by a non-zero number before adding.

**Steps:**
1. Replace row two by $2R_2+3R_1$ and row three by $R_3+R_1$.
2. Clear the second column and back-substitute.

::solution
Replace $R_2$ by $2R_2+3R_1$ and $R_3$ by $R_3+R_1$:
$$\left(\begin{array}{ccc|c}2&1&-1&8\\-3&-1&2&-11\\-2&1&2&-3\end{array}\right)\to\left(\begin{array}{ccc|c}2&1&-1&8\\0&1&1&2\\0&2&1&5\end{array}\right)\xrightarrow{R_3-2R_2}\left(\begin{array}{ccc|c}2&1&-1&8\\0&1&1&2\\0&0&-1&1\end{array}\right).$$
Back-substitution: $z=-1$; $y=2-z=3$; $2x=8-y+z=4$, so $x=2$.

**Answer.** $(x,y,z)=(2,3,-1)$.
:::

:::exercise
Solve $\begin{cases}x_1+x_2-x_3+x_4=2\\2x_1+3x_2+x_3-x_4=5\\x_1+2x_2+2x_3-2x_4=3\end{cases}$

::hint
**What you need:** a system with infinitely many solutions; the number of free variables is $n-r$.

**Steps:**
1. $R_2-2R_1$, $R_3-R_1$, then $R_3-R_2$.
2. Take $x_3$ and $x_4$ as free variables.

::solution
Eliminating:
$$\left(\begin{array}{cccc|c}1&1&-1&1&2\\2&3&1&-1&5\\1&2&2&-2&3\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&-1&1&2\\0&1&3&-3&1\\0&1&3&-3&1\end{array}\right)\to\left(\begin{array}{cccc|c}1&1&-1&1&2\\0&1&3&-3&1\\0&0&0&0&0\end{array}\right).$$
We have $r(A)=r\left(\overline{A}\right)=2<4$, so there are infinitely many solutions with $4-2=2$ free variables. Let $x_3=s$, $x_4=t$. The second row gives $x_2=1-3s+3t$; the first gives $x_1=2-x_2+s-t=1+4s-4t$.

**Answer.** $(x_1,x_2,x_3,x_4)=(1+4s-4t,\ 1-3s+3t,\ s,\ t)$, $s,t\in\mathbb{R}$.
:::

:::exercise
Find $m$ so that the system $\begin{cases}x+y+z=1\\x+2y+3z=2\\x+3y+mz=4\end{cases}$ has a unique solution, and find $m$ so that it has no solution.

::hint
**What you need:** eliminate, then look at the last row.

**Steps:**
1. $R_2-R_1$, $R_3-R_1$, then $R_3-2R_2$.
2. The last row has the form $\left(0\ 0\ m-5\mid1\right)$.

::solution
Eliminating:
$$\left(\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\\1&3&m&4\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&2&m-1&3\end{array}\right)\to\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&0&m-5&1\end{array}\right).$$

If $m\neq5$, then $r(A)=r\left(\overline{A}\right)=3$ and the solution is unique. If $m=5$, the last row reads $0=1$, impossible, so there is no solution.

**Answer.** A unique solution when $m\neq5$; no solution when $m=5$.
:::

:::exercise
Use Cramer's rule to solve $\begin{cases}2x+3y=7\\3x-y=5\end{cases}$

::hint
**What you need:** $x=\dfrac{D_x}{D}$, $y=\dfrac{D_y}{D}$.

**Steps:**
1. Find $D$.
2. Replace the relevant column by the right-hand side to get $D_x$ and $D_y$.

::solution
We have $D=\begin{vmatrix}2&3\\3&-1\end{vmatrix}=-2-9=-11$, $D_x=\begin{vmatrix}7&3\\5&-1\end{vmatrix}=-7-15=-22$, $D_y=\begin{vmatrix}2&7\\3&5\end{vmatrix}=10-21=-11$. So $x=\dfrac{-22}{-11}=2$ and $y=\dfrac{-11}{-11}=1$.

**Answer.** $(x,y)=(2,1)$.
:::

:::exercise
Find $m$ so that the homogeneous system $\begin{cases}x+y+mz=0\\x+my+z=0\\mx+y+z=0\end{cases}$ has a non-trivial solution.

::hint
**What you need:** a square homogeneous system has a non-trivial solution exactly when $\det A=0$.

**Steps:**
1. Find $\det A$ (add every column to column $1$).
2. Solve $\det A=0$.

::solution
Add columns $2$ and $3$ to column $1$: every entry of column $1$ becomes $m+2$. Take it out and subtract rows:
$$\det A=(m+2)\begin{vmatrix}1&1&m\\1&m&1\\1&1&1\end{vmatrix}=(m+2)\begin{vmatrix}1&1&m\\0&m-1&1-m\\0&0&1-m\end{vmatrix}=-(m+2)(m-1)^2.$$
So $\det A=0$ when $m=1$ or $m=-2$.

**Answer.** $m=1$ or $m=-2$.
:::

:::exercise
Find the parabola $y=ax^2+bx+c$ through the three points $(1,2)$, $(2,3)$, $(3,6)$.

::hint
**What you need:** each point gives one linear equation in $a$, $b$, $c$.

**Steps:**
1. Set up $a+b+c=2$, $4a+2b+c=3$, $9a+3b+c=6$.
2. Subtract consecutive equations to remove $c$.

::solution
We have $a+b+c=2$, $4a+2b+c=3$, $9a+3b+c=6$. Subtracting the first equation from the second, and the second from the third,
$$3a+b=1,\qquad5a+b=3.$$
Subtracting these gives $2a=2$, so $a=1$, $b=-2$, and $c=2-a-b=3$.

**Answer.** $y=x^2-2x+3$.
:::

:::exercise
Find $a$ and $b$ such that the system $\begin{cases}x+2y=3\\2x+ay=b\end{cases}$ has infinitely many solutions.

::hint
**What you need:** a square system has a unique solution when $\det A\neq0$; when $\det A=0$, compare the two equations.

**Steps:**
1. Compute $\det A$ and find $a$ that makes it $0$.
2. For that $a$, find $b$ that makes the two equations equivalent.

::solution
$\det A=a-4$. If $a\neq4$, the solution is unique. With $a=4$, the second equation is $2x+4y=b$, while twice the first is $2x+4y=6$. There are infinitely many solutions when $b=6$ (the two equations coincide) and none when $b\neq6$.

**Answer.** $a=4$, $b=6$.
:::

:::exercise
Find $m$ such that the system $\begin{cases}x+y=2\\x-y=0\\2x+y=m\end{cases}$ has a solution.

::hint
**What you need:** a system is consistent if and only if $r(A)=r(\overline{A})$; for a small system, solve two equations and substitute into the third.

**Steps:**
1. Solve the first two equations.
2. Substitute the solution into the third.

::solution
The first two equations give $x=y=1$. The system is consistent if and only if this satisfies the third: $2+1=m$. For $m\neq3$, $r(A)=2$ but $r(\overline{A})=3$, so there is no solution.

**Answer.** $m=3$.
:::

:::exercise Applied
A shop mixes three kinds of nuts: cashews at $400$ thousand dong per kg, almonds at $300$ thousand dong per kg and walnuts at $200$ thousand dong per kg, to make $10$ kg of a mix costing $280$ thousand dong per kg on average. There are twice as many walnuts as cashews by weight. How many kilograms of each are needed?

::hint
**What you need:** set up a system of three linear equations.

**Steps:**
1. Let $x$, $y$, $z$ be the weights of cashews, almonds and walnuts.
2. Use the total weight, the total cost and $z=2x$.

::solution
Let $x$, $y$, $z$ (kg) be the weights of cashews, almonds and walnuts. Then
$$\begin{cases}x+y+z=10\\400x+300y+200z=2800\\z=2x\end{cases}$$
Substituting $z=2x$, the first equation gives $y=10-3x$. Substituting into the second,
$$400x+300(10-3x)+400x=2800\iff-100x=-200\iff x=2.$$
So $z=4$ and $y=4$.

Therefore the shop needs $2$ kg of cashews, $4$ kg of almonds and $4$ kg of walnuts. Check: $800+1200+800=2800$ thousand dong for $10$ kg.

**Answer.** $2$ kg of cashews, $4$ kg of almonds, $4$ kg of walnuts.
:::

:::exercise Challenge
Prove that a homogeneous system with more unknowns than equations always has a non-trivial solution.

::hint
**What you need:** the rank is at most the number of rows; the Kronecker–Capelli theorem.

**Steps:**
1. With $m$ equations and $n$ unknowns, $m<n$, show that $r(A)\leq m$.
2. Compare $r(A)$ with $n$.

::solution
A homogeneous system always has the solution $X=0$, so $r(A)=r\left(\overline{A}\right)$. The echelon form of $A$ has at most $m$ rows, so $r(A)\leq m<n$.

By the Kronecker–Capelli theorem, the system has infinitely many solutions, depending on $n-r(A)\geq1$ parameters. So there is a non-zero solution.

Therefore the system always has a non-trivial solution. The propane equation above is an example: three equations, four unknowns.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The system $AX=B$ has a solution if and only if
A. $\det A\neq0$.
B. $r(A)=r\left(\overline{A}\right)$.
C. $r(A)=n$.
D. $B=0$.
::key B
The Kronecker–Capelli theorem. Option A applies only to square systems and is the condition for a unique solution.

::mc TH
The value of $x$ in the solution of $\begin{cases}2x+y=5\\x-y=1\end{cases}$ is
A. $2$.
B. $1$.
C. $3$.
D. $\dfrac53$.
::key A
Adding the equations: $3x=6$, so $x=2$.

::mc TH
A homogeneous system $AX=0$ with $A$ square and $\det A\neq0$
A. has no solution.
B. has infinitely many solutions.
C. has a non-zero solution.
D. has only the trivial solution.
::key D
By Cramer's rule the solution is unique, and it is $X=0$.

::mc VD
A system in three unknowns has $r(A)=r\left(\overline{A}\right)=2$. Then the system
A. has a unique solution.
B. has no solution.
C. has infinitely many solutions depending on one parameter.
D. has infinitely many solutions depending on two parameters.
::key C
The number of parameters is $n-r=3-2=1$.

::tf NB TH TH VD
Consider the system $\begin{cases}x+y=2\\2x+2y=m\end{cases}$. Decide whether each statement is true or false:
a) For $m=4$, the system has infinitely many solutions.
b) For $m\neq4$, the system has no solution.
c) The determinant of the coefficient matrix is $0$.
d) For $m=0$, the system has a unique solution.
::key T T T F
a), b), c) True. d) False: for $m=0$ there is no solution; the system never has a unique solution because the determinant is $0$.

::sa TH
Solve $\begin{cases}x+y+z=6\\y+z=5\\z=3\end{cases}$ and find the product $xyz$.
::key 6
Back-substitution: $z=3$, $y=2$, $x=1$, so $xyz=6$.

::sa VD
An old Vietnamese puzzle: chickens and dogs together make $36$ animals with $100$ legs in all. How many dogs are there?
::key 14
$x+y=36$ and $2x+4y=100$ give $y=14$ dogs and $x=22$ chickens.
:::
