---
title: Basis, dimension and change of coordinates
description: Bases and dimension, coordinates with respect to a basis, change-of-basis matrices, and bases of a span and of the solution space of a homogeneous system.
minutes: 55
---

:::goals
- Check whether a set of vectors is a basis, and know the dimension of the familiar spaces.
- Find the coordinates of a vector with respect to a given basis.
- Use a change-of-basis matrix to convert coordinates between two bases.
- Find a basis and the dimension of the span of a set of vectors and of the solution space of a homogeneous system.
:::

To give a stranger directions you might say "go $300$ m east and then $400$ m north", or "walk $500$ m along this street". Same destination, but the two descriptions use two different sets of axes. Linear Algebra calls such a set of axes a **basis**, and the numbers $300$ and $400$ are the **coordinates** with respect to it.

This lesson answers three questions. What is the smallest number of vectors needed to describe every vector of a space? That is its **dimension**, a number that measures the true "size" of the space. Once we have a basis, how do we find the coordinates of a vector? And when we switch to another basis, how do the coordinates change?

:::note Where this sits in a syllabus
This matches the sections on bases, dimension, coordinates and change of basis in chapter 3 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Basis and dimension

:::definition Basis and dimension
A set of vectors $\{e_1,\dots,e_n\}$ in a vector space $V$ is a **basis** of $V$ if it is linearly independent and spans $V$. Every basis of $V$ has the same number of vectors; that number is the **dimension** of $V$, written $\dim V$.
:::

A basis is "just enough": remove one vector and it no longer spans $V$; add one and the set becomes dependent. Some bases and dimensions to remember:
- $\mathbb{R}^n$: the standard basis $e_1=(1,0,\dots,0)$, ..., $e_n=(0,\dots,0,1)$, so $\dim\mathbb{R}^n=n$.
- $P_n$: the basis $1,x,x^2,\dots,x^n$, so $\dim P_n=n+1$.
- $M_{m\times n}$: the matrices with one entry equal to $1$ and the rest $0$, so $\dim M_{m\times n}=mn$.

In a space of dimension $n$, a set of exactly $n$ vectors is a basis if and only if it is linearly independent, and also if and only if it spans the space. So to check whether $n$ vectors in $\mathbb{R}^n$ form a basis, a single determinant is enough.

## Coordinates with respect to a basis

:::theorem Coordinates
If $\{e_1,\dots,e_n\}$ is a basis of $V$, every $x\in V$ can be written **uniquely** as $x=c_1e_1+\dots+c_ne_n$. The numbers $(c_1,\dots,c_n)$ are the **coordinates** of $x$ with respect to that basis.
:::

Uniqueness comes from independence: if there were two ways of writing $x$, their difference would be a combination equal to $0$, so every coefficient of the difference must be $0$.

:::example Checking a basis and finding coordinates
Prove that $B=\{(1, 1, 0),(0, 1, 1),(1, 0, 1)\}$ is a basis of $\mathbb{R}^3$ and find the coordinates of $x=(2, 3, 5)$ with respect to $B$.

**Solution.** The determinant of the three vectors is $2\neq0$ (found in the previous lesson), so they are linearly independent. Three independent vectors in a three-dimensional space form a basis.

Find $a$, $b$, $c$ with $a(1, 1, 0)+b(0, 1, 1)+c(1, 0, 1)=(2, 3, 5)$:
$$a+c=2,\qquad a+b=3,\qquad b+c=5.$$
Adding the three equations: $2(a+b+c)=10$, so $a+b+c=5$. Subtracting each in turn: $b=5-2=3$, $c=5-3=2$, $a=5-5=0$.

Therefore the coordinates of $x$ with respect to $B$ are $(0, 3, 2)$. Check: $3(0, 1, 1)+2(1, 0, 1)=(2, 3, 5)$.
:::

## The change-of-basis matrix

:::theorem Changing coordinates
Let $B$ and $B'$ be two bases of $V$. Let $P$ be the matrix whose columns are the coordinates of the vectors of $B'$ with respect to $B$; $P$ is called the **change-of-basis matrix** from $B$ to $B'$. Then for every $x$,
$$[x]_B=P\,[x]_{B'},\qquad [x]_{B'}=P^{-1}[x]_B.$$
:::

In other words, given coordinates in the new basis, multiply by $P$ to get coordinates in the old basis; going the other way needs $P^{-1}$. The change-of-basis matrix is always invertible because its columns are linearly independent. When $B$ is the standard basis of $\mathbb{R}^n$, the columns of $P$ are simply the vectors of $B'$.

:::example Coordinates along the streets
On a map, a point is given by east–north coordinates $(x,y)$ (metres). In one district the streets run in the directions of the unit vectors $e'_1=\left(\frac35,\frac45\right)$ (along the street) and $e'_2=\left(-\frac45,\frac35\right)$ (across). A shop is at $(100, 200)$. From the origin, how far must you walk along the street, and then how far across?

**Solution.** The change-of-basis matrix from the standard basis to $B'=\{e'_1,e'_2\}$ has columns $e'_1$ and $e'_2$:
$$P=\begin{pmatrix}\frac35&-\frac45\\\frac45&\frac35\end{pmatrix}.$$
The two columns are perpendicular and of length $1$, so $P^{-1}=P^T$ (you can check that $P^TP=I$). So
$$[x]_{B'}=P^T\begin{pmatrix}100\\200\end{pmatrix}=\begin{pmatrix}\frac35\cdot100+\frac45\cdot200\\-\frac45\cdot100+\frac35\cdot200\end{pmatrix}=\begin{pmatrix}220\\40\end{pmatrix}.$$

Therefore you walk $220$ m along the street and then $40$ m across. The distance from the origin is still $\sqrt{220^2+40^2}=\sqrt{100^2+200^2}\approx224$ m, because switching to another set of perpendicular axes does not change lengths.
:::

## Bases of a span and of a solution space

The dimension of $\operatorname{span}\{v_1,\dots,v_k\}$ equals the rank of the matrix with rows $v_1,\dots,v_k$. To find a basis, eliminate and take the non-zero rows, or pick out the original vectors that correspond to them.

For a homogeneous system $AX=0$ in $n$ unknowns, the solution set is a subspace of $\mathbb{R}^n$ of dimension $n-r(A)$, exactly the number of free variables. A basis consists of the solutions obtained by setting one free variable equal to $1$ and the others equal to $0$, in turn.

:::example Two subspaces of $\mathbb{R}^4$
Find a basis and the dimension of $U=\operatorname{span}\{v_1,v_2,v_3,v_4\}$ with $v_1=(1, 2, 0, 1)$, $v_2=(2, 4, 1, 3)$, $v_3=(1, 2, 1, 2)$, $v_4=(0, 0, 1, 1)$, and of the solution space $W$ of the system $\begin{cases}x_1+2x_2-x_3+x_4=0\\2x_1+4x_2-x_3+3x_4=0\end{cases}$

**Solution.** For $U$, a careful look shows $v_3=v_2-v_1$ and $v_4=v_3-v_1=v_2-2v_1$. The vectors $v_1$ and $v_2$ are not proportional, so they are independent. So $\{v_1,v_2\}$ is a basis and $\dim U=2$.

For $W$, eliminate: the second equation minus twice the first gives $x_3+x_4=0$. Let $x_2=s$ and $x_4=t$ be free; then $x_3=-t$ and $x_1=-2s+x_3-x_4=-2s-2t$. So
$$(x_1,x_2,x_3,x_4)=s(-2, 1, 0, 0)+t(-2, 0, -1, 1).$$

Therefore $\dim U=2$ with basis $\{v_1,v_2\}$, and $\dim W=4-2=2$ with basis $\{(-2, 1, 0, 0),(-2, 0, -1, 1)\}$. Both are "planes" in four-dimensional space.
:::

:::warning Common slips
- **Getting the order wrong in the change-of-coordinates formula.** The matrix $P$ turns **new** coordinates into **old** ones: $[x]_B=P[x]_{B'}$.
- **Thinking that $\dim P_n=n$.** A polynomial of degree at most $n$ has $n+1$ coefficients, so $\dim P_n=n+1$.
- **Taking the rows of the echelon form as a basis of the solution space.** Those rows span the row space; a basis of the solution space comes from the free variables.
- **Forgetting that the order of the basis vectors matters** for coordinates: reordering the basis reorders the coordinates.
:::

## Common exam question types

Bases and dimension are the heart of the vector space chapter. Exam questions usually ask you to "find a basis and the dimension" of a space given in one of several forms, so you need to know how to turn each form into a matrix.

| Type | How to spot it | What to do |
|---|---|---|
| A span of vectors | $\operatorname{span}\{v_1,\dots,v_k\}$ | put the vectors in rows and reduce to echelon form; the non-zero rows form a basis |
| A solution space | $\{x: Ax=0\}$ | solve the system; each free unknown gives one basis vector; the dimension is the number of unknowns minus $r(A)$ |
| A space given by conditions | polynomials or matrices with constraints | write the general element in terms of the free parameters and split it into a linear combination |
| Coordinates, change of basis | "coordinates with respect to $B$" | solve a system, or use $[x]_B=P^{-1}[x]_E$ |
| Extending to a basis | "extend to a basis of $\mathbb R^n$" | add suitable standard vectors and check that the determinant is non-zero |
| Sum and intersection | $U+V$, $U\cap V$ | $U+V$ is spanned by the two bases together; use $\dim(U+V)=\dim U+\dim V-\dim(U\cap V)$ |

:::example The sum and intersection of two subspaces (exam style)
Let $U=\operatorname{span}\{(1, 0, 1),(0, 1, 1)\}$ and $V=\operatorname{span}\{(1, 1, 0),(1, 2, 1)\}$ in $\mathbb R^3$. Find the dimension of $U+V$ and a basis of $U\cap V$.

**Solution.** Each space is a plane through the origin. The cross product of its two spanning vectors gives a normal: $U$ has equation $x+y-z=0$ and $V$ has equation $x-y+z=0$.

The two planes are different, so $U+V$ strictly contains $U$; hence $\dim(U+V)=3$, that is $U+V=\mathbb R^3$. By the dimension formula,
$$\dim(U\cap V)=\dim U+\dim V-\dim(U+V)=2+2-3=1.$$
Solve $x+y-z=0$ and $x-y+z=0$: adding gives $x=0$, then $y=z$. So $U\cap V=\operatorname{span}\{(0, 1, 1)\}$.

Conclusion: $\dim(U+V)=3$, and $U\cap V$ has basis $\{(0, 1, 1)\}$, which is exactly the line where the two planes meet.
:::

:::example Extending to a basis (exam style)
Extend $u_1=(1, 2, 0, 1)$, $u_2=(0, 1, 1, 0)$ to a basis of $\mathbb R^4$.

**Solution.** The two vectors are not proportional, so they are independent. Try adding $e_3=(0, 0, 1, 0)$ and $e_4=(0, 0, 0, 1)$, and look at the determinant of the matrix whose four rows are the four vectors:
$$\begin{vmatrix}1&2&0&1\\0&1&1&0\\0&0&1&0\\0&0&0&1\end{vmatrix}=1\cdot1\cdot1\cdot1=1\neq0,$$
since the matrix is upper triangular.

Therefore $\{u_1,u_2,e_3,e_4\}$ is a basis of $\mathbb R^4$. How to choose: look at where the first non-zero entry (the "pivot") of each given vector sits, here columns one and two, and add the standard vectors for the missing columns.
:::

## Key terms

:::terms
- basis | cơ sở
- standard basis | cơ sở chính tắc
- dimension | số chiều
- coordinates | toạ độ
- change-of-basis matrix | ma trận chuyển cơ sở
- solution space | không gian nghiệm
- row space | không gian hàng
:::

## Summary

- Basis: linearly independent and spans $V$; the number of its vectors is $\dim V$.
- $\dim\mathbb{R}^n=n$, $\dim P_n=n+1$, $\dim M_{m\times n}=mn$.
- Coordinates with respect to a basis are unique; find them by solving a system.
- $[x]_B=P[x]_{B'}$, where the columns of $P$ are the coordinates of $B'$ with respect to $B$.
- $\dim\operatorname{span}=$ rank; the solution space of $AX=0$ has dimension $n-r(A)$.

## Practice

For coordinate questions, multiply back to check once you have solved. For basis questions, compare the number of vectors with the dimension before computing anything.

:::exercise
Prove that $\{1,1+x,(1+x)^2\}$ is a basis of $P_2$ and find the coordinates of $p(x)=2-x+3x^2$ with respect to it.

::hint
**What you need:** three vectors in a three-dimensional space form a basis when they are independent; compare coefficients.

**Steps:**
1. Write $p=a+b(1+x)+c(1+2x+x^2)$.
2. Compare the coefficients of $x^2$, $x$ and the constant; a unique solution shows the set is a basis.

::solution
Write $2-x+3x^2=a+b(1+x)+c(1+2x+x^2)=(a+b+c)+(b+2c)x+cx^2$. Comparing coefficients: $c=3$; $b+2c=-1$ so $b=-7$; $a+b+c=2$ so $a=6$.

The system always has a unique solution for every $p$ (its coefficient matrix is triangular with non-zero diagonal), so the three polynomials span $P_2$ and are independent; they form a basis. The coordinates of $p$ are $(6, -7, 3)$.

Interestingly, $6=p(-1)$, $-7=p'(-1)$ and $3=\dfrac{p''(-1)}{2}$: this is exactly the Taylor expansion of $p$ at $x=-1$.

**Answer.** $(6, -7, 3)$.
:::

:::exercise
Find the dimension and a basis of $W=\{(x,y,z,t): x+y+z+t=0\}$.

::hint
**What you need:** the solution space of one homogeneous equation in four unknowns.

**Steps:**
1. The rank is $1$, so there are $3$ free variables.
2. Take $y$, $z$, $t$ as free.

::solution
$W$ is the solution space of one equation of rank $1$, so $\dim W=4-1=3$. Let $y=s$, $z=u$, $t=v$; then $x=-s-u-v$, and
$$(x,y,z,t)=s(-1, 1, 0, 0)+u(-1, 0, 1, 0)+v(-1, 0, 0, 1).$$

**Answer.** $\dim W=3$; basis $\{(-1, 1, 0, 0),(-1, 0, 1, 0),(-1, 0, 0, 1)\}$.
:::

:::exercise
Find the dimension of the span of $(1, 1, 1)$, $(1, 2, 3)$, $(2, 3, 4)$.

::hint
**What you need:** the dimension equals the rank.

**Steps:**
1. Notice that the third vector is the sum of the first two.
2. The first two are not proportional.

::solution
We have $(2, 3, 4)=(1, 1, 1)+(1, 2, 3)$, while $(1, 1, 1)$ and $(1, 2, 3)$ are not proportional. So the rank is $2$ and the span has dimension $2$, a plane through the origin.

**Answer.** $2$.
:::

:::exercise
Let $B=\{u_1=(1, 2),u_2=(3, 5)\}$ be a basis of $\mathbb{R}^2$. Use the change-of-basis matrix to find the coordinates of $x=(4, 7)$ with respect to $B$.

::hint
**What you need:** $[x]_B=P^{-1}x$, where $P$ has columns $u_1$ and $u_2$.

**Steps:**
1. $P=\begin{pmatrix}1&3\\2&5\end{pmatrix}$, $\det P=-1$.
2. Find $P^{-1}$ and multiply.

::solution
We have $P=\begin{pmatrix}1&3\\2&5\end{pmatrix}$, $\det P=5-6=-1$, so $P^{-1}=\begin{pmatrix}-5&3\\2&-1\end{pmatrix}$. So
$$[x]_B=\begin{pmatrix}-5&3\\2&-1\end{pmatrix}\begin{pmatrix}4\\7\end{pmatrix}=\begin{pmatrix}1\\1\end{pmatrix}.$$
Check: $u_1+u_2=(4, 7)$.

**Answer.** $(1, 1)$.
:::

:::exercise
Find the dimension and a basis of the space of symmetric $2\times2$ matrices.

::hint
**What you need:** a symmetric $2\times2$ matrix has the form $\begin{pmatrix}a&b\\b&c\end{pmatrix}$.

**Steps:**
1. Split according to $a$, $b$, $c$.
2. Check that the three matrices obtained are independent.

::solution
Every symmetric $2\times2$ matrix can be written
$$\begin{pmatrix}a&b\\b&c\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+c\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$
These three matrices span the space, and a combination equals the zero matrix only when $a=b=c=0$, so they are independent.

**Answer.** The dimension is $3$, with the three matrices above as a basis.
:::

:::exercise
What is the change-of-basis matrix from the standard basis $E$ of $\mathbb{R}^2$ to the basis $B=\{(1, 1),(1, -1)\}$? Find the coordinates of $(5, 1)$ with respect to $B$.

::hint
**What you need:** the columns of the change-of-basis matrix are the vectors of $B$.

**Steps:**
1. $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
2. Solve $a+b=5$, $a-b=1$.

::solution
The change-of-basis matrix is $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. The coordinates $(a,b)$ of $(5, 1)$ satisfy $P\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}5\\1\end{pmatrix}$, that is $a+b=5$, $a-b=1$, so $a=3$, $b=2$.

**Answer.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; coordinates $(3, 2)$.
:::

:::exercise
Find a basis and the dimension of the solution space of $\begin{cases}x+2y-z+t=0\\2x+4y+z-t=0\end{cases}$

::hint
**What you need:** the dimension of the solution space is the number of unknowns minus the rank of the coefficient matrix; each free unknown gives one basis vector.

**Steps:**
1. Eliminate with $R_2-2R_1$.
2. Choose the free unknowns and set each in turn to $1$ and the others to $0$.

::solution
After $R_2-2R_1$: $3z-3t=0$, so $z=t$. From the first equation, $x=-2y+z-t=-2y$. With $y=s$ and $t=r$ free:
$$(x,y,z,t)=s(-2, 1, 0, 0)+r(0, 0, 1, 1).$$
The rank is $2$ with $4$ unknowns, so the dimension is $2$.

**Answer.** Dimension $2$, with basis $\{(-2, 1, 0, 0),(0, 0, 1, 1)\}$.
:::

:::exercise
Find the dimension and a basis of $W=\{p\in P_3: p(1)=p(-1)=0\}$.

::hint
**What you need:** a polynomial with roots $1$ and $-1$ is divisible by $x^2-1$.

**Steps:**
1. Write $p(x)=(x^2-1)(a+bx)$.
2. Expand and split according to $a$ and $b$.

::solution
Since $p(1)=p(-1)=0$, $p$ is divisible by $(x-1)(x+1)=x^2-1$, and $p$ has degree at most $3$, so $p(x)=(x^2-1)(a+bx)=a(x^2-1)+b(x^3-x)$. The polynomials $x^2-1$ and $x^3-x$ have different degrees, so they are linearly independent.

**Answer.** $\dim W=2$, with basis $\{x^2-1,\ x^3-x\}$.
:::

:::exercise Applied
In the district from the example (along the street $e'_1=\left(\frac35,\frac45\right)$, across $e'_2=\left(-\frac45,\frac35\right)$), someone walks $100$ m along the street and then $50$ m across in the opposite direction, so their street coordinates are $(100, -50)$. What are their east–north coordinates?

::hint
**What you need:** $[x]_E=P[x]_{B'}$.

**Steps:**
1. Multiply $P$ by $(100, -50)$.
2. Check that length is preserved.

::solution
We have
$$[x]_E=P\begin{pmatrix}100\\-50\end{pmatrix}=\begin{pmatrix}\frac35\cdot100-\frac45\cdot(-50)\\\frac45\cdot100+\frac35\cdot(-50)\end{pmatrix}=\begin{pmatrix}100\\50\end{pmatrix}.$$

Therefore the person is $100$ m east and $50$ m north of the origin. Check: $\sqrt{100^2+50^2}=\sqrt{100^2+(-50)^2}$, so the length is unchanged.

**Answer.** $(100, 50)$.
:::

:::exercise Challenge
Prove that two different planes through the origin in $\mathbb{R}^3$ always meet in a line through the origin.

::hint
**What you need:** four vectors in $\mathbb{R}^3$ are always linearly dependent.

**Steps:**
1. Take a basis $\{u_1,u_2\}$ of the first plane and $\{w_1,w_2\}$ of the second.
2. From a dependence relation among the four vectors, build a non-zero vector in both planes.

::solution
Let $\{u_1,u_2\}$ be a basis of the plane $U$ and $\{w_1,w_2\}$ a basis of the plane $W$. Four vectors in $\mathbb{R}^3$ are linearly dependent, so there are numbers, not all zero, with
$$a_1u_1+a_2u_2+b_1w_1+b_2w_2=0.$$
Let $v=a_1u_1+a_2u_2=-(b_1w_1+b_2w_2)$. The vector $v$ lies in both $U$ and $W$. If $v=0$ then $a_1=a_2=0$ (since $u_1$, $u_2$ are independent) and $b_1=b_2=0$, a contradiction. So $v\neq0$, and the line through the origin in the direction of $v$ lies in both planes.

The intersection of $U$ and $W$ is a subspace containing $v$; it cannot be a whole plane because $U\neq W$. So the intersection is exactly that line.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The dimension of $\mathbb{R}^4$ is
A. $1$.
B. $2$.
C. $4$.
D. $16$.
::key C
The standard basis has $4$ vectors.

::mc TH
The dimension of $P_3$, the space of polynomials of degree at most $3$, is
A. $1$.
B. $2$.
C. $3$.
D. $4$.
::key D
The basis $1$, $x$, $x^2$, $x^3$ has $4$ vectors.

::mc TH
The coordinates of $(3, 1)$ with respect to the basis $\{(1, 1),(1, -1)\}$ are
A. $(2, 1)$.
B. $(1, 2)$.
C. $(3, 1)$.
D. $(4, 2)$.
::key A
$a+b=3$ and $a-b=1$ give $a=2$, $b=1$.

::mc VD
A homogeneous system in $3$ unknowns has a coefficient matrix of rank $1$. Its solution space has dimension
A. $1$.
B. $2$.
C. $3$.
D. $0$.
::key B
$n-r=3-1=2$.

::tf NB TH TH VD
Let $B=\{(1, 0, 0),(1, 1, 0),(1, 1, 1)\}$. Decide whether each statement is true or false:
a) $B$ is a basis of $\mathbb{R}^3$.
b) The coordinates of $(1, 1, 1)$ with respect to $B$ are $(0, 0, 1)$.
c) The coordinates of $(3, 2, 1)$ with respect to $B$ are $(1, 1, 1)$.
d) Adding the vector $(0, 0, 1)$ to $B$, the four vectors are still linearly independent.
::key T T T F
a) True: the determinant is $1$. b) True. c) True: the sum of the three vectors is $(3, 2, 1)$. d) False: four vectors in $\mathbb{R}^3$ are always dependent.

::sa TH
Find the dimension of $M_{2\times3}$, the space of $2\times3$ matrices.
::key 6
$\dim M_{m\times n}=mn=6$.

::sa VD
In the district from the example, a café is at east–north position $(50, 100)$ (metres). From the origin, how many metres must you walk along the street?
::key 110
The along-street coordinate is $\frac35\cdot50+\frac45\cdot100=110$ m.
:::
