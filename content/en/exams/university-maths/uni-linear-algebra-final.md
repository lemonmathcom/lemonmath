---
title: Linear Algebra final exam practice paper
description: A 120-minute written paper of 11 questions on complex numbers, matrices, linear systems, vector spaces, linear maps, eigenvalues and quadratic forms.
minutes: 120
type: exam
---

This paper imitates an Algebra final exam at a technical university: fully written, $11$ questions, $120$ minutes, closed book. The questions follow the order of the course, from complex numbers to quadratic forms, mixing computation with proof. Time yourself, do the whole paper on paper as if it were real, and only then open the hints and solutions to mark your work.

In Linear Algebra one wrong sign can spoil a whole question. So after each question, spend half a minute checking: multiply the inverse by the original matrix, substitute the solution into the system, multiply the eigenvector by the matrix. For any question you got wrong, use the "Review" link at the end of its solution to go back to the right lesson.

## Part 1. Complex numbers, matrices and linear systems

:::exercise
Find all complex numbers $z$ with $z^3=8i$, and write them in the form $a+bi$.

::hint
**What you need:** the $n$-th roots of $r(\cos\varphi+i\sin\varphi)$ are $\sqrt[n]r\left(\cos\frac{\varphi+2k\pi}n+i\sin\frac{\varphi+2k\pi}n\right)$.

**Steps:**
1. Write $8i$ in polar form.
2. Take $k=0,1,2$.

::solution
We have $8i=8\left(\cos\frac\pi2+i\sin\frac\pi2\right)$. The cube roots are
$$z_k=2\left(\cos\left(\frac\pi6+\frac{2k\pi}3\right)+i\sin\left(\frac\pi6+\frac{2k\pi}3\right)\right),\quad k=0,1,2.$$
For $k=0$: $z_0=2\left(\frac{\sqrt3}2+\frac i2\right)=\sqrt3+i$. For $k=1$ (angle $\frac{5\pi}6$): $z_1=-\sqrt3+i$. For $k=2$ (angle $\frac{3\pi}2$): $z_2=-2i$.

Check: $(-2i)^3=-8i^3=8i$.

**Answer.** $\sqrt3+i$, $-\sqrt3+i$, $-2i$. Review: [Complex numbers](lesson:uni-complex-numbers).
:::

:::exercise
Find the matrix $X$ with $XA=B$, where $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.

::hint
**What you need:** if $A$ is invertible then $XA=B\iff X=BA^{-1}$ (multiply by $A^{-1}$ on the **right**).

**Steps:**
1. Compute $A^{-1}$ with the $2\times2$ formula.
2. Multiply $BA^{-1}$ in the correct order.

::solution
We have $\det A=4-6=-2\neq0$, so
$$A^{-1}=-\frac12\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}.$$
Hence
$$X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}=\begin{pmatrix}-2&1\\-\frac52&\frac32\end{pmatrix}.$$
Check: $XA=\begin{pmatrix}-2+3&-4+4\\-\frac52+\frac92&-5+6\end{pmatrix}=B$.

A common slip is to write $X=A^{-1}B$; since matrix multiplication is not commutative, that is wrong.

**Answer.** $X=\begin{pmatrix}-2&1\\-\frac52&\frac32\end{pmatrix}$. Review: [Inverse matrices and the rank of a matrix](lesson:uni-inverse-rank).
:::

:::exercise
Evaluate the determinant $D(x)=\begin{vmatrix}x&1&1\\1&x&1\\1&1&x\end{vmatrix}$ and find $x$ such that $D(x)=0$.

::hint
**What you need:** adding columns to the first column does not change the determinant; a common factor of a column can be taken out.

**Steps:**
1. Add columns 2 and 3 to column 1, and take out $x+2$.
2. Subtract row 1 from the other two rows to get a triangular matrix.

::solution
Adding the last two columns to the first makes every entry of the first column $x+2$:
$$D=(x+2)\begin{vmatrix}1&1&1\\1&x&1\\1&1&x\end{vmatrix}=(x+2)\begin{vmatrix}1&1&1\\0&x-1&0\\0&0&x-1\end{vmatrix}=(x+2)(x-1)^2.$$
So $D(x)=0$ if and only if $x=1$ or $x=-2$.

**Answer.** $D(x)=(x+2)(x-1)^2$; $x=1$ or $x=-2$. Review: [Determinants](lesson:uni-determinants).
:::

:::exercise
Find the inverse of $A=\begin{pmatrix}1&0&2\\2&-1&3\\4&1&8\end{pmatrix}$ by Gauss–Jordan elimination.

::hint
**What you need:** elementary row operations take $(A\mid I)$ to $(I\mid A^{-1})$.

**Steps:**
1. Clear the first column with $R_2-2R_1$ and $R_3-4R_1$.
2. Continue with the second and third columns, then clear upwards.

::solution
We reduce:
$$\left(\begin{array}{ccc|ccc}1&0&2&1&0&0\\2&-1&3&0&1&0\\4&1&8&0&0&1\end{array}\right)\xrightarrow[R_3-4R_1]{R_2-2R_1}\left(\begin{array}{ccc|ccc}1&0&2&1&0&0\\0&-1&-1&-2&1&0\\0&1&0&-4&0&1\end{array}\right).$$
$R_3+R_2$ gives the row $(0\ 0\ {-1}\mid-6\ 1\ 1)$, and multiplying by $-1$ gives $(0\ 0\ 1\mid6\ {-1}\ {-1})$. Next, $R_2+R_3$ gives $(0\ {-1}\ 0\mid4\ 0\ {-1})$, and multiplying by $-1$ gives $(0\ 1\ 0\mid-4\ 0\ 1)$. Finally $R_1-2R_3$ gives $(1\ 0\ 0\mid-11\ 2\ 2)$.

Therefore
$$A^{-1}=\begin{pmatrix}-11&2&2\\-4&0&1\\6&-1&-1\end{pmatrix}.$$
Check the first row of $AA^{-1}$: $(1\cdot(-11)+2\cdot6,\ 1\cdot2+2\cdot(-1),\ 1\cdot2+2\cdot(-1))=(1, 0, 0)$.

**Answer.** $A^{-1}=\begin{pmatrix}-11&2&2\\-4&0&1\\6&-1&-1\end{pmatrix}$. Review: [Inverse matrices and the rank of a matrix](lesson:uni-inverse-rank).
:::

:::exercise
Solve, and discuss in terms of $m$ and $k$, the system
$$\begin{cases}x+y+z=1\\2x+3y+z=3\\x+2y+mz=k.\end{cases}$$

::hint
**What you need:** the Kronecker–Capelli theorem; when $\det A\neq0$ the solution is unique.

**Steps:**
1. Reduce the augmented matrix to echelon form.
2. Treat $m\neq0$ and $m=0$ separately.

::solution
Reducing the augmented matrix:
$$\left(\begin{array}{ccc|c}1&1&1&1\\2&3&1&3\\1&2&m&k\end{array}\right)\xrightarrow[R_3-R_1]{R_2-2R_1}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-1&1\\0&1&m-1&k-1\end{array}\right)\xrightarrow{R_3-R_2}\left(\begin{array}{ccc|c}1&1&1&1\\0&1&-1&1\\0&0&m&k-2\end{array}\right).$$

If $m\neq0$: $r(A)=r(\overline{A})=3$, and there is a unique solution $z=\dfrac{k-2}m$, $y=1+z$, $x=1-y-z=-2z$.

If $m=0$ and $k\neq2$: the last row reads $0=k-2\neq0$, so there is no solution.

If $m=0$ and $k=2$: $r(A)=r(\overline{A})=2<3$, so there are infinitely many solutions $(x,y,z)=(-2t,1+t,t)$, $t\in\mathbb{R}$.

**Answer.** $m\neq0$: unique solution $\left(-\frac{2(k-2)}m,1+\frac{k-2}m,\frac{k-2}m\right)$; $m=0$, $k\neq2$: no solution; $m=0$, $k=2$: infinitely many solutions $(-2t,1+t,t)$. Review: [Systems of linear equations](lesson:uni-linear-systems).
:::

## Part 2. Vector spaces and linear maps

:::exercise
Let $W=\{(x,y,z,t)\in\mathbb{R}^4: x+y-z=0,\ y+z-t=0\}$. Prove that $W$ is a subspace of $\mathbb{R}^4$, and find a basis and the dimension of $W$.

::hint
**What you need:** the solution set of a homogeneous system is a subspace of dimension $n-r$.

**Steps:**
1. Recognise $W$ as the solution set of a homogeneous system.
2. Take $y$ and $z$ as free unknowns and express $x$ and $t$ in terms of them.

::solution
$W$ is the solution set of the homogeneous system $AX=0$ with $A=\begin{pmatrix}1&1&-1&0\\0&1&1&-1\end{pmatrix}$, so it is a subspace of $\mathbb{R}^4$. Indeed $0\in W$, and if $AX=0$ and $AY=0$ then $A(X+Y)=0$ and $A(kX)=0$.

Taking $y$ and $z$ free: $x=z-y$ and $t=y+z$. Then
$$(x,y,z,t)=y(-1, 1, 0, 1)+z(1, 0, 1, 1).$$
The vectors $(-1, 1, 0, 1)$ and $(1, 0, 1, 1)$ span $W$ and are not proportional, so they are linearly independent. This agrees with the formula $\dim W=4-r(A)=4-2=2$.

**Answer.** Basis $\{(-1, 1, 0, 1),(1, 0, 1, 1)\}$, $\dim W=2$. Review: [Basis, dimension and change of coordinates](lesson:uni-basis-dimension).
:::

:::exercise
Prove that $u_1=(1, 1, 0)$, $u_2=(0, 1, 1)$, $u_3=(1, 0, 1)$ form a basis of $\mathbb{R}^3$, and find the coordinates of $v=(2, 3, 5)$ in this basis.

::hint
**What you need:** three vectors in $\mathbb{R}^3$ form a basis when the determinant of the matrix they form is non-zero.

**Steps:**
1. Compute the determinant of the matrix with columns $u_1$, $u_2$, $u_3$.
2. Solve $au_1+bu_2+cu_3=v$.

::solution
We have
$$\begin{vmatrix}1&0&1\\1&1&0\\0&1&1\end{vmatrix}=1(1-0)-0+1(1-0)=2\neq0,$$
so $u_1$, $u_2$, $u_3$ are linearly independent, and three independent vectors in a $3$-dimensional space form a basis.

Solving $au_1+bu_2+cu_3=v$: $a+c=2$, $a+b=3$, $b+c=5$. Adding the three equations gives $a+b+c=5$, so $a=5-5=0$, $b=5-2=3$, $c=5-3=2$.

Check: $0\cdot u_1+3u_2+2u_3=(0, 3, 3)+(2, 0, 2)=(2, 3, 5)$.

**Answer.** It is a basis; the coordinates of $v$ are $(0, 3, 2)$. Review: [Basis, dimension and change of coordinates](lesson:uni-basis-dimension).
:::

:::exercise
Let $f:\mathbb{R}^3\to\mathbb{R}^3$ be the linear map $f(x,y,z)=(x+2y-z,\ y+z,\ x+y-2z)$. Find the matrix of $f$ in the standard basis, a basis of $\operatorname{Ker}f$ and a basis of $\operatorname{Im}f$.

::hint
**What you need:** $\operatorname{Ker}f$ is the solution set of $AX=0$; $\operatorname{Im}f$ is spanned by the columns of $A$; $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=3$.

**Steps:**
1. Write $A$ from the coefficients.
2. Solve $AX=0$, then pick independent columns.

::solution
The matrix of $f$ is
$$A=\begin{pmatrix}1&2&-1\\0&1&1\\1&1&-2\end{pmatrix}.$$
Solving $AX=0$: the second equation gives $y=-z$; substituting into the first gives $x=-2y+z=3z$; the third equation becomes $3z-z-2z=0$, which always holds. With $z=t$: $\operatorname{Ker}f=\{t(3, -1, 1)\}$, $\dim\operatorname{Ker}f=1$.

By rank–nullity, $\dim\operatorname{Im}f=3-1=2$. The first two columns $(1, 0, 1)$ and $(2, 1, 1)$ are not proportional, so they form a basis of $\operatorname{Im}f$.

**Answer.** $\operatorname{Ker}f$: basis $\{(3, -1, 1)\}$; $\operatorname{Im}f$: basis $\{(1, 0, 1),(2, 1, 1)\}$. Review: [Linear maps](lesson:uni-linear-maps).
:::

## Part 3. Eigenvalues, Euclidean spaces and quadratic forms

:::exercise
Diagonalise $A=\begin{pmatrix}4&0&1\\2&3&2\\1&0&4\end{pmatrix}$, that is, find an invertible $P$ and a diagonal $D$ with $A=PDP^{-1}$.

::hint
**What you need:** expand $\det(A-\lambda I)$ along column two; for a repeated eigenvalue, check the dimension of its eigenspace.

**Steps:**
1. Find the eigenvalues.
2. Find a basis of each eigenspace and check that there are $3$ vectors in all.

::solution
Expanding along column two (only the entry $3-\lambda$ is non-zero),
$$\det(A-\lambda I)=(3-\lambda)\begin{vmatrix}4-\lambda&1\\1&4-\lambda\end{vmatrix}=(3-\lambda)\left[(4-\lambda)^2-1\right]=(3-\lambda)^2(5-\lambda).$$
Eigenvalues: $\lambda=3$ (multiplicity $2$) and $\lambda=5$.

For $\lambda=3$: $A-3I=\begin{pmatrix}1&0&1\\2&0&2\\1&0&1\end{pmatrix}$ has rank $1$, the system reduces to $x+z=0$, and the eigenspace is $2$-dimensional with basis $(0, 1, 0)$, $(-1, 0, 1)$.

For $\lambda=5$: $A-5I=\begin{pmatrix}-1&0&1\\2&-2&2\\1&0&-1\end{pmatrix}$ gives $z=x$ and $2x-2y+2x=0$, that is $y=2x$; eigenvector $(1, 2, 1)$.

There are three independent eigenvectors, so
$$P=\begin{pmatrix}0&-1&1\\1&0&2\\0&1&1\end{pmatrix},\qquad D=\begin{pmatrix}3&0&0\\0&3&0\\0&0&5\end{pmatrix}.$$
Check: $\operatorname{tr}A=11=3+3+5$ and $\det P=2\neq0$.

**Answer.** $A=PDP^{-1}$ with $P$ and $D$ as above. Review: [Eigenvalues, eigenvectors and diagonalisation](lesson:uni-eigen).
:::

:::exercise Applied
A maths club records its membership after months $1$, $2$, $3$, $4$ as $2$, $3$, $5$, $6$ tens of people. Find the line $y=c+mx$ that best fits the data by least squares, and predict the membership in month $5$.

::hint
**What you need:** the least-squares solution of $Ax=b$ satisfies the normal equations $A^TA\hat x=A^Tb$.

**Steps:**
1. Form $A$ with a column of $1$s and a column of months, and $b$ as the column of data.
2. Compute $A^TA$ and $A^Tb$, then solve the $2\times2$ system.

::solution
With $A=\begin{pmatrix}1&1\\1&2\\1&3\\1&4\end{pmatrix}$ and $b=(2, 3, 5, 6)$, we have
$$A^TA=\begin{pmatrix}4&10\\10&30\end{pmatrix},\qquad A^Tb=\begin{pmatrix}16\\47\end{pmatrix}.$$
Solving $4c+10m=16$, $10c+30m=47$: multiplying the first equation by $2.5$ gives $10c+25m=40$, and subtracting gives $5m=7$, so $m=1.4$ and $c=\dfrac{16-14}4=0.5$.

The trend line is $y=0.5+1.4x$. In month $5$: $y=0.5+7=7.5$ tens, about $75$ members. This is only a forecast from the current trend; the club may grow more slowly once it is large.

**Answer.** $y=0.5+1.4x$; about $75$ members. Review: [Euclidean spaces, orthogonality and least squares](lesson:uni-euclidean-spaces).
:::

:::exercise
Bring the quadratic form $q=2x^2+2y^2+2z^2+2xy+2yz+2zx$ to canonical form by an orthogonal change of variables, and decide whether $q$ is positive definite.

::hint
**What you need:** the columns of the orthogonal matrix $Q$ are orthonormal eigenvectors; for a repeated eigenvalue, use Gram–Schmidt inside the eigenspace.

**Steps:**
1. Write the matrix $A$ of $q$ and notice that $A=I+J$.
2. Find eigenvalues and eigenvectors, then orthonormalise.

::solution
The matrix of $q$ is $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$, with $\det(A-\lambda I)=-(\lambda-1)^2(\lambda-4)$; the eigenvalues are $1$ (multiplicity $2$) and $4$.

For $\lambda=1$: the eigenspace is the plane $x+y+z=0$, with basis $(-1, 1, 0)$, $(-1, 0, 1)$. Gram–Schmidt: $e_1=\frac1{\sqrt2}(-1, 1, 0)$; $v_2=(-1, 0, 1)-\frac12(-1, 1, 0)=\left(-\frac12,-\frac12,1\right)$, normalised to $e_2=\frac1{\sqrt6}(-1, -1, 2)$.

For $\lambda=4$: $e_3=\frac1{\sqrt3}(1, 1, 1)$.

Let $Q$ have columns $e_1$, $e_2$, $e_3$ and put $X=QY$; then
$$q=y_1^2+y_2^2+4y_3^2.$$
Every eigenvalue is positive, so $q$ is positive definite; checking with Sylvester: $D_1=2$, $D_2=3$, $D_3=4$ are all positive.

**Answer.** $q=y_1^2+y_2^2+4y_3^2$; positive definite. Review: [Quadratic forms and symmetric matrices](lesson:uni-quadratic-forms).
:::

## After marking

Linear Algebra has many proof questions, so when you mark, compare your wording line by line: did you state the conditions of the theorem, did you check the dimension of the eigenspace, did you substitute your solution back? Gaps in reasoning call for another read of the theorem section of the matching lesson and of the [Linear Algebra formula sheet](lesson:uni-linear-algebra-formula-sheet). After a few days, redo the questions you got wrong without looking at the solutions.
