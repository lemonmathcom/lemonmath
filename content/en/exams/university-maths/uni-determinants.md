---
title: Determinants
description: Determinants of order n by Laplace expansion, the properties that make them quick to compute, reduction to triangular form, Vandermonde, and area and volume.
minutes: 50
---

:::goals
- Compute determinants of order two and three, and expand a determinant of order $n$ along a row or a column.
- Use the properties of determinants to compute quickly, especially by reducing to triangular form.
- Evaluate determinants with special structure, such as the Vandermonde determinant and patterned determinants of order $n$.
- Understand the geometry: the absolute value of a determinant is an area or a volume.
:::

Every square matrix has a number attached to it called its **determinant**. That number answers several questions at once: does a system of equations have a unique solution, does the matrix have an inverse, by what factor does a transformation enlarge or shrink areas. When the determinant is $0$, everything "degenerates": the system has no solution or infinitely many, the matrix has no inverse, and shapes are squashed flat into a lower dimension.

At school you may have met $2\times2$ determinants when solving two equations in two unknowns. First year extends them to any order $n$. Computing straight from the definition is very cumbersome, because a determinant of order $n$ has $n!$ terms; the secret is to use the properties cleverly to turn the matrix into a form whose determinant can be read off at once.

:::note Where this sits in a syllabus
This matches the section on determinants in chapter 2 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Determinants of order two, three and $n$

:::definition Determinant
For a matrix of order two, $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$.

For a square matrix of order $n$, let $M_{ij}$ be the determinant of the order $n-1$ matrix obtained by deleting row $i$ and column $j$, and let $A_{ij}=(-1)^{i+j}M_{ij}$ be the **cofactor** of $a_{ij}$. The determinant is given by **Laplace expansion** along any row $i$:
$$\det A=a_{i1}A_{i1}+a_{i2}A_{i2}+\dots+a_{in}A_{in}.$$
Expanding along a column gives the same result.
:::

The signs $(-1)^{i+j}$ form a chessboard, starting with plus in the top left corner. For order three there is also the **rule of Sarrus**: add the three products along the main diagonal and the two lines parallel to it, then subtract the three products along the other diagonal and the two lines parallel to it. This rule is only for order three; it does not extend to order four.

:::example A $3\times3$ determinant two ways
Find $\det A$ for $A=\begin{pmatrix}1&2&3\\4&5&6\\7&8&10\end{pmatrix}$.

**Solution.** By the rule of Sarrus,
$$\det A=1\cdot5\cdot10+2\cdot6\cdot7+3\cdot4\cdot8-3\cdot5\cdot7-1\cdot6\cdot8-2\cdot4\cdot10=230-233=-3.$$

Checking by expansion along row $1$:
$$\det A=1\begin{vmatrix}5&6\\8&10\end{vmatrix}-2\begin{vmatrix}4&6\\7&10\end{vmatrix}+3\begin{vmatrix}4&5\\7&8\end{vmatrix}=1\cdot2-2\cdot(-2)+3\cdot(-3)=-3.$$

Therefore $\det A=-3$. If the last entry were $9$ instead of $10$, the determinant would be $0$, because row $3$ would then equal twice row $2$ minus row $1$.
:::

## Properties of determinants

:::theorem Properties of determinants
Let $A$ be a square matrix of order $n$.
1. $\det A^T=\det A$; so every property of rows also holds for columns.
2. Swapping two rows changes the sign of the determinant.
3. Multiplying a row by $k$ multiplies the determinant by $k$; so $\det(kA)=k^n\det A$.
4. Adding a multiple of one row to another leaves the determinant unchanged.
5. A matrix with two equal or proportional rows, or a row of zeros, has determinant $0$.
6. The determinant of a triangular matrix is the product of the entries on the main diagonal.
7. $\det(AB)=\det A\cdot\det B$.
:::

Property 4 is the key: Gaussian elimination uses only row swaps (sign change) and adding multiples of rows (no change), so we can reduce the matrix to triangular form and multiply the diagonal entries. This takes about $n^3$ operations instead of $n!$, and it is how computers actually do it.

:::example Reducing to triangular form
Find $D=\begin{vmatrix}1&1&1&1\\1&2&3&4\\1&3&6&10\\1&4&10&20\end{vmatrix}$.

**Solution.** Subtract row $1$ from rows $2$, $3$ and $4$:
$$D=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&2&5&9\\0&3&9&19\end{vmatrix}.$$
Subtract twice row $2$ from row $3$ and three times row $2$ from row $4$, then three times row $3$ from row $4$:
$$D=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&3&10\end{vmatrix}=\begin{vmatrix}1&1&1&1\\0&1&2&3\\0&0&1&3\\0&0&0&1\end{vmatrix}.$$
This is triangular, so $D=1\cdot1\cdot1\cdot1=1$.

Therefore $D=1$. The entries come from Pascal's triangle, and the determinant of such Pascal matrices is always $1$, a lovely fact.
:::

:::example The $3\times3$ Vandermonde determinant
Prove that $\begin{vmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{vmatrix}=(b-a)(c-a)(c-b)$.

**Solution.** Subtract column $1$ from columns $2$ and $3$ (the determinant is unchanged):
$$\begin{vmatrix}1&0&0\\a&b-a&c-a\\a^2&b^2-a^2&c^2-a^2\end{vmatrix}=\begin{vmatrix}b-a&c-a\\(b-a)(b+a)&(c-a)(c+a)\end{vmatrix},$$
expanding along row $1$. Take out the factor $b-a$ from column $1$ and $c-a$ from column $2$:
$$(b-a)(c-a)\begin{vmatrix}1&1\\b+a&c+a\end{vmatrix}=(b-a)(c-a)(c-b).$$

Therefore the identity holds. A consequence: the determinant is non-zero exactly when $a$, $b$, $c$ are all different. This is why through three points with different $x$-coordinates there is always exactly one graph of the form $y=px^2+qx+r$.
:::

## The geometric meaning

For two vectors $\vec u=(a,c)$ and $\vec v=(b,d)$ in the plane, $\left|\begin{vmatrix}a&b\\c&d\end{vmatrix}\right|$ is the area of the parallelogram they span. In space, the absolute value of the $3\times3$ determinant formed from three vectors is the volume of the parallelepiped they span. The sign tells you the orientation: positive if the three vectors follow the right-hand rule.

So the area of a triangle with vertices $(x_1,y_1)$, $(x_2,y_2)$, $(x_3,y_3)$ is $\dfrac12\left|\begin{vmatrix}x_2-x_1&x_3-x_1\\y_2-y_1&y_3-y_1\end{vmatrix}\right|$. Cutting a polygon into triangles gives the **shoelace formula** for a polygon with vertices $(x_i,y_i)$ listed in order around it:
$$S=\frac12\left|\sum_{i=1}^n\left(x_iy_{i+1}-x_{i+1}y_i\right)\right|,\qquad(x_{n+1},y_{n+1})=(x_1,y_1).$$

:::example Measuring a plot of land
A quadrilateral plot of land has its four corners, in order around the boundary, at $(0, 0)$, $(40, 0)$, $(50, 30)$, $(10, 40)$ (in metres) on the land register map. Find the area of the plot.

**Solution.** By the shoelace formula, work out each term $x_iy_{i+1}-x_{i+1}y_i$:
$$0\cdot0-40\cdot0=0,\qquad40\cdot30-50\cdot0=1200,$$
$$50\cdot40-10\cdot30=1700,\qquad10\cdot0-0\cdot40=0.$$
So $S=\dfrac12|0+1200+1700+0|=1450$ m$^2$.

Therefore the plot has an area of $1450$ m$^2$. Surveying software computes the area of a parcel from the coordinates of its markers with exactly this formula, just with tens or hundreds of vertices.
:::

:::warning Common slips
- **Forgetting the sign of the cofactor**: $A_{ij}=(-1)^{i+j}M_{ij}$, with signs in a chessboard pattern.
- **Writing $\det(kA)=k\det A$.** It is $k^n\det A$, because every row is multiplied by $k$.
- **Writing $\det(A+B)=\det A+\det B$.** There is no such property; only $\det(AB)=\det A\det B$.
- **Using the rule of Sarrus for a $4\times4$ determinant.** The rule is valid only for order three.
:::

## Common exam question types

Determinant questions on exams are rarely just "expand and get a number". The examiner usually wants you to simplify with the properties, because expanding a $4\times4$ determinant directly can take ten minutes and invites sign errors.

| Type | How to spot it | What to do |
|---|---|---|
| A numerical determinant | a $3\times3$ or $4\times4$ matrix of numbers | create zeros in one row or column by adding rows, then expand along it |
| Proving it equals $0$ | letters $a$, $b$, $c$; "without expanding" | add columns to make two proportional columns, or a zero column |
| Factorising | the answer looks like $(b-a)(c-a)\dots$ | subtract rows so each row has a common factor, and take it out |
| Properties of $\det$ | "given $\det A$, find $\det(\dots)$" | $\det(kA)=k^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det A^{-1}=\frac1{\det A}$ |
| Equations and parameters | "solve $D(x)=0$", "find $m$ with $\det\neq0$" | reduce to a product and set each factor to $0$ |
| An $n\times n$ determinant | a matrix with a pattern | reduce to triangular form, or find a recurrence for $D_n$ in terms of $D_{n-1}$ |

:::example Proving it is $0$ without expanding (exam style)
Prove that for all $a$, $b$, $c$,
$$\begin{vmatrix}b+c&a&1\\c+a&b&1\\a+b&c&1\end{vmatrix}=0.$$

**Solution.** Add column two to column one (the determinant does not change):
$$\begin{vmatrix}a+b+c&a&1\\a+b+c&b&1\\a+b+c&c&1\end{vmatrix}=(a+b+c)\begin{vmatrix}1&a&1\\1&b&1\\1&c&1\end{vmatrix}.$$
The last determinant has equal first and third columns, so it is $0$.

Therefore the original determinant is $0$ for all $a$, $b$, $c$. How to spot it: when the entries of each row add up to the same thing across several columns, try adding the columns together.
:::

:::example Using the properties of determinants (exam style)
Let $A$ and $B$ be $3\times3$ matrices with $\det A=2$ and $\det B=-3$. Find $\det\left(2A^TB^2\right)$ and $\det\left(A^{-1}B\right)$.

**Solution.** For a $3\times3$ matrix, $\det(kM)=k^3\det M$. Hence
$$\det\left(2A^TB^2\right)=2^3\det A^T\,(\det B)^2=8\cdot2\cdot9=144.$$
Since $\det A\neq0$, $A$ is invertible with $\det A^{-1}=\frac1{\det A}=\frac12$, so
$$\det\left(A^{-1}B\right)=\frac12\cdot(-3)=-\frac32.$$
The two determinants are $144$ and $-\frac32$. The most common slip here is writing $\det(2A)=2\det A$; the $2$ must be raised to the size of the matrix, because it multiplies all three rows.
:::

## Key terms

:::terms
- determinant | định thức
- cofactor | phần bù đại số
- minor | định thức con
- Laplace expansion | khai triển Laplace
- rule of Sarrus | quy tắc Sarrus
- triangular matrix | ma trận tam giác
- Vandermonde determinant | định thức Vandermonde
- shoelace formula | công thức dây giày
:::

## Summary

- $\det A=\sum_ja_{ij}A_{ij}$ (expansion along row $i$), with $A_{ij}=(-1)^{i+j}M_{ij}$.
- Swap two rows: change sign; multiply a row by $k$: multiply by $k$; add a multiple of a row: no change; $\det A^T=\det A$.
- Triangular matrix: product of the diagonal. The fastest method is Gaussian elimination to triangular form.
- $\det(AB)=\det A\det B$, $\det(kA)=k^n\det A$.
- $|\det|$ is an area or a volume; the area of a polygon comes from the shoelace formula.

## Practice

Before computing, look for the row or column with the most zeros, or two rows that look nearly alike. A minute of looking saves ten minutes of arithmetic.

:::exercise
Find $\begin{vmatrix}2&-1&3\\1&0&2\\4&1&-1\end{vmatrix}$.

::hint
**What you need:** expand along a row that contains a zero.

**Steps:**
1. Expand along row $2$, with signs $-$, $+$, $-$.
2. The term with the zero disappears.

::solution
Expanding along row $2$ (signs $-$, $+$, $-$):
$$D=-1\cdot\begin{vmatrix}-1&3\\1&-1\end{vmatrix}+0-2\cdot\begin{vmatrix}2&-1\\4&1\end{vmatrix}=-1\cdot(1-3)-2\cdot(2+4)=2-12=-10.$$

**Answer.** $-10$.
:::

:::exercise
Solve the equation $\begin{vmatrix}x&1&1\\1&x&1\\1&1&x\end{vmatrix}=0$.

::hint
**What you need:** add all the columns to column $1$ to get a common factor.

**Steps:**
1. Column $1$ becomes $x+2$ in every row; take $x+2$ out.
2. Subtract rows to reach triangular form.

::solution
Add columns $2$ and $3$ to column $1$, then take out $x+2$:
$$D=(x+2)\begin{vmatrix}1&1&1\\1&x&1\\1&1&x\end{vmatrix}.$$
Subtract row $1$ from rows $2$ and $3$:
$$D=(x+2)\begin{vmatrix}1&1&1\\0&x-1&0\\0&0&x-1\end{vmatrix}=(x+2)(x-1)^2.$$
So $D=0$ when $x=-2$ or $x=1$.

**Answer.** $x=1$ or $x=-2$.
:::

:::exercise
Find the determinant of order $n$ whose main diagonal entries are all $a$ and whose other entries are all $b$.

::hint
**What you need:** add every column to the first, then subtract the first row from the others.

**Steps:**
1. Every entry of column $1$ becomes $a+(n-1)b$.
2. After subtracting rows, the matrix is triangular with diagonal $1$, $a-b$, ..., $a-b$.

::solution
Add columns $2$, ..., $n$ to column $1$: every entry of column $1$ becomes $a+(n-1)b$. Taking this factor out, column $1$ becomes all $1$s. Subtract row $1$ from rows $2$, ..., $n$: row $i$ then has $0$ in column $1$, $a-b$ on the diagonal and $0$ elsewhere. The matrix becomes upper triangular with diagonal $1$, $a-b$, ..., $a-b$.

Therefore the determinant is $\left(a+(n-1)b\right)(a-b)^{n-1}$. The previous question is the case $a=x$, $b=1$, $n=3$.

**Answer.** $\left(a+(n-1)b\right)(a-b)^{n-1}$.
:::

:::exercise
Let $A$ be a square matrix of order $3$ with $\det A=5$. Find $\det(2A)$, $\det\left(A^TA\right)$ and $\det(-A)$.

::hint
**What you need:** $\det(kA)=k^n\det A$, $\det(AB)=\det A\det B$, $\det A^T=\det A$.

**Steps:**
1. With $n=3$: $\det(2A)=2^3\det A$.
2. $\det\left(A^TA\right)=(\det A)^2$.

::solution
We have $\det(2A)=2^3\cdot5=40$, $\det\left(A^TA\right)=\det A^T\cdot\det A=5\cdot5=25$, and $\det(-A)=(-1)^3\cdot5=-5$.

**Answer.** $40$; $25$; $-5$.
:::

:::exercise
A matrix $A$ is called **skew-symmetric** if $A^T=-A$. Prove that every skew-symmetric matrix of odd order has determinant $0$.

::hint
**What you need:** $\det A^T=\det A$ and $\det(-A)=(-1)^n\det A$.

**Steps:**
1. Take determinants of both sides of $A^T=-A$.
2. Use the fact that $n$ is odd.

::solution
Taking determinants of $A^T=-A$: $\det A^T=\det(-A)$, that is $\det A=(-1)^n\det A$. For odd $n$, $(-1)^n=-1$, so $\det A=-\det A$, and therefore $\det A=0$.

**Answer.** Proved.
:::

:::exercise
Find $\begin{vmatrix}2&0&1&3\\1&1&0&2\\0&3&1&1\\1&0&2&1\end{vmatrix}$.

::hint
**What you need:** bring a row starting with $1$ to the top, clear column $1$, then expand.

**Steps:**
1. Swap rows $1$ and $2$ (the determinant changes sign).
2. Clear column $1$ and expand along it to get a $3\times3$ determinant.

::solution
Swap rows $1$ and $2$, changing the sign:
$$D=-\begin{vmatrix}1&1&0&2\\2&0&1&3\\0&3&1&1\\1&0&2&1\end{vmatrix}.$$
Subtract twice row $1$ from row $2$ and row $1$ from row $4$, then expand along column $1$:
$$D=-\begin{vmatrix}-2&1&-1\\3&1&1\\-1&2&-1\end{vmatrix}.$$
Expanding the $3\times3$ determinant along row $1$:
$$-2\cdot(-1-2)-1\cdot(-3+1)+(-1)\cdot(6+1)=6+2-7=1.$$
So $D=-1$.

**Answer.** $-1$.
:::

:::exercise
Prove that $\begin{vmatrix}1&a&bc\\1&b&ca\\1&c&ab\end{vmatrix}=(b-a)(c-a)(c-b)$.

::hint
**What you need:** subtract rows to create zeros; take a common factor out of a row.

**Steps:**
1. Apply $R_2-R_1$ and $R_3-R_1$.
2. Take $(b-a)$ out of row two and $(c-a)$ out of row three, then expand along column one.

::solution
After $R_2\to R_2-R_1$ and $R_3\to R_3-R_1$, row two becomes $(0,\,b-a,\,c(a-b))=(b-a)(0,\,1,\,-c)$ and row three becomes $(0,\,c-a,\,b(a-c))=(c-a)(0,\,1,\,-b)$. Hence
$$D=(b-a)(c-a)\begin{vmatrix}1&a&bc\\0&1&-c\\0&1&-b\end{vmatrix}=(b-a)(c-a)\left(-b+c\right).$$

**Answer.** $D=(b-a)(c-a)(c-b)$.
:::

:::exercise
Let $A$ be a $4\times4$ matrix with $\det A=3$. Starting from $A$, swap rows one and two, multiply row three by $2$, then add $5$ times row one to row four, giving a matrix $B$. Find $\det B$.

::hint
**What you need:** the effect of the three elementary row operations on a determinant.

**Steps:**
1. Swapping two rows changes the sign.
2. Multiplying a row by $k$ multiplies the determinant by $k$.
3. Adding a multiple of one row to another leaves it unchanged.

::solution
In turn: $3\to-3$ (swap), $-3\to-6$ (row three times $2$), $-6\to-6$ (adding a multiple of a row).

**Answer.** $\det B=-6$.
:::

:::exercise Applied
A block of stone is a tetrahedron with vertices $O(0, 0, 0)$, $A(2, 0, 0)$, $B(0, 3, 0)$, $C(1, 1, 4)$ (in metres). The volume of a tetrahedron is $\dfrac16$ of the absolute value of the determinant formed from the three vectors $\overrightarrow{OA}$, $\overrightarrow{OB}$, $\overrightarrow{OC}$. Find the volume of the block, and its mass if each cubic metre of stone weighs $2.5$ tonnes.

::hint
**What you need:** a tetrahedron has $\dfrac16$ of the volume of the parallelepiped.

**Steps:**
1. Form the determinant whose rows are the coordinates of the three vectors.
2. Arranged well, the matrix is lower triangular.

::solution
The determinant formed from the three vectors is
$$\begin{vmatrix}2&0&0\\0&3&0\\1&1&4\end{vmatrix}=2\cdot3\cdot4=24,$$
because the matrix is lower triangular. The volume of the tetrahedron is $V=\dfrac{24}{6}=4$ m$^3$, and its mass is $4\cdot2.5=10$ tonnes.

Therefore the block has volume $4$ m$^3$ and weighs about $10$ tonnes. The parallelepiped spanned by the three vectors has volume $24$ m$^3$, six times the tetrahedron, just as a pyramid has a third of the volume of a prism with the same base.

**Answer.** $4$ m$^3$; $10$ tonnes.
:::

:::exercise Challenge
Let $D_n$ be the determinant of order $n$ with $2$ on the main diagonal, $1$ directly above and below the diagonal, and $0$ elsewhere. Prove that $D_n=n+1$.

::hint
**What you need:** expand along row $1$ to get a recurrence.

**Steps:**
1. Prove $D_n=2D_{n-1}-D_{n-2}$.
2. Find $D_1$ and $D_2$, then use induction.

::solution
Expanding $D_n$ along row $1$, only two entries are non-zero: $2$ (position $(1, 1)$) and $1$ (position $(1, 2)$). The minor of entry $(1, 1)$ is $D_{n-1}$. The cofactor of entry $(1, 2)$ is $-1$ times a determinant whose first column has a single $1$ at the top; expanding that along its first column gives $D_{n-2}$. So
$$D_n=2D_{n-1}-D_{n-2}.$$

We have $D_1=2$ and $D_2=\begin{vmatrix}2&1\\1&2\end{vmatrix}=3$. Suppose $D_{k-1}=k$ and $D_{k-2}=k-1$; then $D_k=2k-(k-1)=k+1$. By induction, $D_n=n+1$ for every $n$.

Therefore $D_n=n+1$. This matrix appears constantly when differential equations are solved numerically, for example to simulate a vibrating string.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
$\begin{vmatrix}a&b\\c&d\end{vmatrix}$ equals
A. $ad-bc$.
B. $ab-cd$.
C. $ad+bc$.
D. $ac-bd$.
::key A
The product of the main diagonal minus the product of the other diagonal.

::mc TH
When two rows of a square matrix are swapped, the determinant
A. is unchanged.
B. becomes $0$.
C. changes sign.
D. doubles.
::key C
This is property 2 of determinants.

::mc TH
The determinant of $\begin{pmatrix}2&5&7\\0&3&1\\0&0&-1\end{pmatrix}$ is
A. $6$.
B. $4$.
C. $-1$.
D. $-6$.
::key D
Triangular matrix: $2\cdot3\cdot(-1)=-6$.

::mc VD
Let $A$ be square of order $3$ with $\det A=2$. Then $\det(3A)$ equals
A. $6$.
B. $54$.
C. $18$.
D. $8$.
::key B
$\det(3A)=3^3\cdot2=54$. Option A forgets the cube.

::tf NB TH TH VD
Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Decide whether each statement is true or false:
a) $\det A=-2$.
b) $\det A^T=2$.
c) $\det\left(A^2\right)=4$.
d) $\det(2A)=-4$.
::key T F T F
a) True: $4-6=-2$. b) False: $\det A^T=\det A=-2$. c) True: $(-2)^2$. d) False: $2^2\cdot(-2)=-8$.

::sa TH
Find $\begin{vmatrix}1&2&3\\0&4&5\\0&0&6\end{vmatrix}$.
::key 24
Triangular matrix: $1\cdot4\cdot6=24$.

::sa VD
Three tent pegs are pushed into the ground at $(0, 0)$, $(6, 0)$ and $(2, 5)$ (in metres). Find the area of the triangle they form, in m$^2$.
::key 15
$S=\frac12\left|\begin{vmatrix}6&2\\0&5\end{vmatrix}\right|=\frac12\cdot30=15$.
:::
