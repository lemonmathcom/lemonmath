---
title: Linear Algebra, formula sheet for revision
description: Every definition, theorem and formula you need for first-year Linear Algebra on one page, with the conditions for each, ready to print before the final exam.
minutes: 15
type: pack
---

This page collects the most important results of the Algebra course, from complex numbers and matrices to quadratic forms, in the same order as the lessons in the course. Linear Algebra has fewer computational formulas than Calculus, but many "if and only if" theorems that link the ideas together. Once you hold those links, you can answer most of the theory questions in an exam.

When you revise, pay attention to the last section: a list of conditions equivalent to "the matrix is invertible". Almost every lesson in the course comes back to that list.

## Complex numbers

- $z=a+bi$, $\bar z=a-bi$, $|z|=\sqrt{a^2+b^2}$, $z\bar z=|z|^2$.
- Polar form $z=r(\cos\varphi+i\sin\varphi)$; to multiply, multiply the moduli and add the arguments.
- De Moivre: $z^n=r^n(\cos n\varphi+i\sin n\varphi)$.
- $n$-th roots: $\sqrt[n]r\left(\cos\dfrac{\varphi+2k\pi}n+i\sin\dfrac{\varphi+2k\pi}n\right)$, $k=0,1,\dots,n-1$.

## Matrices

- $(AB)_{ij}$ = row $i$ of $A$ times column $j$ of $B$; the product exists when the number of columns of $A$ equals the number of rows of $B$.
- In general $AB\neq BA$. $(AB)^T=B^TA^T$, $(AB)^{-1}=B^{-1}A^{-1}$.
- The three elementary row operations: swap two rows, multiply a row by a non-zero number, add a multiple of one row to another.

## Determinants

- Expansion along row $i$: $\det A=\displaystyle\sum_ja_{ij}A_{ij}$, where $A_{ij}=(-1)^{i+j}M_{ij}$.
- Triangular matrix: the determinant is the product of the diagonal entries.
- Swapping two rows changes the sign. Multiplying a row by $k$ multiplies the determinant by $k$. Adding a multiple of one row to another changes nothing.
- $\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det(kA)=k^n\det A$ for $A$ of order $n$, $\det A^{-1}=\dfrac1{\det A}$.
- $|\det A|$ is the area (order $2$) or volume (order $3$) of the shape built on the column vectors.

## Inverse matrices and rank

- $A$ is invertible if and only if $\det A\neq0$; $A^{-1}=\dfrac1{\det A}C^T$, where $C$ is the matrix of cofactors.
- Order two: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
- Gauss–Jordan: reduce $(A\mid I)$ to $(I\mid A^{-1})$.
- Rank $r(A)$ = number of non-zero rows in echelon form = maximum number of linearly independent columns (or rows). Elementary row operations do not change the rank.

## Systems of linear equations

- **Kronecker–Capelli (Rouché–Capelli):** $AX=b$ has a solution if and only if $r(A)=r(A\mid b)$. Then, if $r=n$ (the number of unknowns) the solution is unique, and if $r<n$ there are infinitely many, with $n-r$ free unknowns.
- **Cramer:** if $\det A\neq0$ then $x_j=\dfrac{\det A_j}{\det A}$, where $A_j$ is $A$ with column $j$ replaced by $b$.
- The homogeneous system $AX=0$ has a non-zero solution if and only if $r(A)<n$; its solution space has dimension $n-r(A)$.
- General solution of $AX=b$ = one particular solution + the general solution of $AX=0$.

## Vector spaces

- $W\subseteq V$ is a subspace when $0\in W$ and $W$ is closed under addition and multiplication by numbers.
- $v_1,\dots,v_k$ are linearly independent when $c_1v_1+\dots+c_kv_k=0$ only for $c_1=\dots=c_k=0$. For $k$ vectors in $\mathbb{R}^n$: independent if and only if the matrix they form has rank $k$.
- Basis = an independent set that spans $V$. Every basis has the same number of vectors, called $\dim V$. In an $n$-dimensional space, $n$ independent vectors form a basis.
- $\dim\mathbb{R}^n=n$, $\dim P_n=n+1$, $\dim M_{m\times n}=mn$.
- Change of basis: $P$ has as columns the coordinates of the new basis $B'$ in the old basis $B$; $[x]_B=P[x]_{B'}$, $[x]_{B'}=P^{-1}[x]_B$.

## Linear maps

- $f(u+v)=f(u)+f(v)$, $f(ku)=kf(u)$; always $f(0)=0$.
- The matrix of $f$: column $j$ holds the coordinates of $f(e_j)$. The composition $g\circ f$ has matrix $BA$.
- $\operatorname{Ker}f$ is the solution space of $AX=0$; $\operatorname{Im}f$ is spanned by the columns of $A$, $\dim\operatorname{Im}f=r(A)$.
- Rank–nullity: $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$. $f$ is injective if and only if $\operatorname{Ker}f=\{0\}$.

## Eigenvalues and diagonalisation

- $Av=\lambda v$, $v\neq0$; the eigenvalues are the roots of $\det(A-\lambda I)=0$.
- Order two: $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$. Sum of eigenvalues $=\operatorname{tr}A$, product $=\det A$.
- Diagonalisable if and only if there are $n$ linearly independent eigenvectors; $n$ distinct eigenvalues are enough. For an eigenvalue of multiplicity $k$, we need $\dim E_\lambda=k$.
- $A=PDP^{-1}$ (columns of $P$ are eigenvectors, in the same order as $D$); $A^n=PD^nP^{-1}$.

## Euclidean spaces

- $\|u\|=\sqrt{\langle u,u\rangle}$; Cauchy–Schwarz $|\langle u,v\rangle|\leq\|u\|\|v\|$; $\cos\theta=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$.
- Orthonormal basis: $v=\sum\langle v,e_i\rangle e_i$.
- Gram–Schmidt: $v_j=u_j-\displaystyle\sum_{i<j}\frac{\langle u_j,v_i\rangle}{\langle v_i,v_i\rangle}v_i$, then normalise.
- Projection onto the line spanned by $a$: $\dfrac{\langle b,a\rangle}{\langle a,a\rangle}a$.
- Least squares: solve the normal equations $A^TA\hat x=A^Tb$.
- Orthogonal matrix: $Q^TQ=I$, $Q^{-1}=Q^T$, $\|Qx\|=\|x\|$, $\det Q=\pm1$.

## Quadratic forms

- $q=x^TAx$ with $A$ symmetric; off-diagonal entries are half the coefficient of $x_ix_j$.
- Real symmetric matrices: real eigenvalues, eigenvectors for different eigenvalues are orthogonal, $A=QDQ^T$.
- With $x=Qy$: $q=\sum\lambda_iy_i^2$ (canonical form).
- Positive definite if and only if every eigenvalue is positive, if and only if every leading principal minor $D_k>0$ (Sylvester). Negative definite: $D_1<0$, $D_2>0$, $D_3<0$, …
- On $\|x\|=1$: $\lambda_{\min}\leq q(x)\leq\lambda_{\max}$.

## Conditions equivalent to "invertible"

For a square matrix $A$ of order $n$, the following are equivalent:
1. $A$ is invertible.
2. $\det A\neq0$.
3. $r(A)=n$.
4. $AX=0$ has only the solution $X=0$.
5. $AX=b$ has a unique solution for every $b$.
6. The columns (or rows) of $A$ are linearly independent and form a basis of $\mathbb{R}^n$.
7. $0$ is not an eigenvalue of $A$.
8. The map $x\mapsto Ax$ is a bijection.

## Quick self-check

:::quiz
::mc NB
For $3\times3$ matrices $A$ and $B$ with $\det A=2$ and $\det B=-3$, the value of $\det(2AB)$ is
A. $-12$.
B. $-48$.
C. $12$.
D. $-6$.
::key B
$\det(2AB)=2^3\cdot2\cdot(-3)=-48$.

::mc TH
The homogeneous system $AX=0$ with $A$ of size $4\times6$ and $r(A)=3$ has a solution space of what dimension?
A. $1$.
B. $4$.
C. $3$.
D. $6$.
::key C
$n-r=6-3=3$.

::mc TH
A $2\times2$ matrix has $\operatorname{tr}A=4$ and $\det A=-5$. Its eigenvalues are
A. $5$ and $-1$.
B. $4$ and $-5$.
C. $1$ and $-5$.
D. $-5$ and $-1$.
::key A
The roots of $\lambda^2-4\lambda-5=0$.

::sa TH
Find $\dim P_3$, the dimension of the space of polynomials of degree at most $3$.
::key 4
The basis $\{1,x,x^2,x^3\}$ has $4$ vectors.

::sa VD
Find $m$ such that the matrix $\begin{pmatrix}1&2\\3&m\end{pmatrix}$ is not invertible.
::key 6
$\det=m-6=0$.
:::
