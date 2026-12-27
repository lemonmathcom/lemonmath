---
title: Euclidean spaces, orthogonality and least squares
description: Inner products, length and angle, orthonormal bases, the Gram–Schmidt process, orthogonal projection and the method of least squares.
minutes: 60
---

:::goals
- Understand a general inner product and use it to measure length, angle and distance, even between functions.
- Find coordinates in an orthonormal basis using inner products alone.
- Orthonormalise a set of vectors with the Gram–Schmidt process.
- Find orthogonal projections and solve least-squares problems with the normal equations.
:::

In the earlier lessons a vector space had only addition and multiplication by numbers. We could not yet say which vector is longer, whether two vectors are perpendicular, or which point is nearest. This lesson adds exactly one tool, the **inner product**, and at once all the familiar geometry from school comes back, now working in spaces of many dimensions and even for functions.

The biggest reward comes at the end: the method of **least squares**. When measured data do not lie exactly on a line, a system of equations has no exact solution, but we can still find the "nearest" answer. That answer is an orthogonal projection, and it is the foundation of trend lines in spreadsheets, of regression in statistics and of many machine-learning algorithms.

:::note Where this sits in a syllabus
This matches the sections on Euclidean spaces, orthonormal bases and Gram–Schmidt in chapter 5 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Inner products, length and angle

:::definition Inner product
An **inner product** on a real vector space $V$ is a rule assigning to each pair $u,v$ a number $\langle u,v\rangle$ such that, for all $u,v,w\in V$ and every number $k$:
- $\langle u,v\rangle=\langle v,u\rangle$;
- $\langle u+w,v\rangle=\langle u,v\rangle+\langle w,v\rangle$ and $\langle ku,v\rangle=k\langle u,v\rangle$;
- $\langle u,u\rangle\geq0$, with equality only when $u=0$.

A vector space with an inner product is a **Euclidean space**. The length (norm) of $u$ is $\|u\|=\sqrt{\langle u,u\rangle}$.
:::

Two main examples. On $\mathbb{R}^n$ the usual inner product is $\langle x,y\rangle=x_1y_1+\dots+x_ny_n$. On a space of polynomials or continuous functions on $[a,b]$ we use $\langle f,g\rangle=\int_a^bf(x)g(x)\,dx$.

:::theorem The Cauchy–Schwarz inequality
For all $u,v$ in a Euclidean space,
$$|\langle u,v\rangle|\leq\|u\|\,\|v\|,$$
with equality if and only if $u$ and $v$ are proportional. This lets us define the **angle** $\theta\in[0,\pi]$ between two non-zero vectors by $\cos\theta=\dfrac{\langle u,v\rangle}{\|u\|\,\|v\|}$. Two vectors are **orthogonal** if $\langle u,v\rangle=0$.
:::

:::example The angle between two functions
On the space of polynomials with inner product $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$, find the angle between $p=1$ and $q=x$.

**Solution.** We have
$$\langle1,x\rangle=\int_0^1x\,dx=\frac12,\qquad\|1\|^2=\int_0^11\,dx=1,\qquad\|x\|^2=\int_0^1x^2\,dx=\frac13.$$
So
$$\cos\theta=\frac{1/2}{1\cdot\frac1{\sqrt3}}=\frac{\sqrt3}2,\qquad\theta=\frac\pi6.$$

Therefore the angle between the functions $1$ and $x$ is $30^\circ$. "The angle between two functions" sounds strange, but this very idea lets engineers split a sound signal into vibrations that are perpendicular to one another.
:::

## Orthogonal sets and orthonormal bases

:::theorem Orthogonal sets
A set of non-zero vectors that are pairwise orthogonal is always linearly independent. If $\{e_1,\dots,e_n\}$ is an **orthonormal basis** (pairwise orthogonal and each of length $1$) then for every $v$,
$$v=\langle v,e_1\rangle e_1+\dots+\langle v,e_n\rangle e_n.$$
:::

So with an orthonormal basis, finding coordinates needs no system of equations: each coordinate is just an inner product. A square matrix $Q$ whose columns form an orthonormal basis of $\mathbb{R}^n$ is an **orthogonal matrix**. It satisfies $Q^TQ=I$, that is $Q^{-1}=Q^T$, and it preserves length: $\|Qx\|=\|x\|$. Rotations and reflections all have orthogonal matrices.

:::example Coordinates in an orthonormal basis
Let $e_1=\frac1{\sqrt2}(1, 1)$ and $e_2=\frac1{\sqrt2}(1, -1)$. Check that this is an orthonormal basis of $\mathbb{R}^2$ and find the coordinates of $v=(5, 1)$.

**Solution.** We have $\langle e_1,e_2\rangle=\frac12(1-1)=0$ and $\|e_1\|^2=\|e_2\|^2=\frac12(1+1)=1$, so $\{e_1,e_2\}$ is an orthonormal basis.

The coordinates of $v$ are
$$\langle v,e_1\rangle=\frac{5+1}{\sqrt2}=3\sqrt2,\qquad\langle v,e_2\rangle=\frac{5-1}{\sqrt2}=2\sqrt2.$$
Check: $3\sqrt2\,e_1+2\sqrt2\,e_2=(3, 3)+(2, -2)=(5, 1)$.

Therefore the coordinates of $v$ are $(3\sqrt2,2\sqrt2)$, found with just two inner products.
:::

## The Gram–Schmidt process

:::theorem Gram–Schmidt orthonormalisation
From a linearly independent set $u_1,\dots,u_k$, form in turn
$$v_1=u_1,\qquad v_j=u_j-\sum_{i<j}\frac{\langle u_j,v_i\rangle}{\langle v_i,v_i\rangle}v_i,$$
then set $e_j=\dfrac{v_j}{\|v_j\|}$. The set $e_1,\dots,e_k$ is orthonormal and spans the same subspace as $u_1,\dots,u_k$.
:::

The idea is very visual: at each step we take the new vector and "shave off" its projections onto the directions we already have, keeping only the perpendicular part. A tip for hand calculation: you may multiply $v_j$ by a positive number to clear fractions before normalising, since that does not change its direction.

:::example Gram–Schmidt in three dimensions
Orthonormalise $u_1=(1, 1, 0)$, $u_2=(1, 0, 1)$, $u_3=(0, 1, 1)$.

**Solution.** Step 1: $v_1=(1, 1, 0)$, $\|v_1\|^2=2$.

Step 2: $\langle u_2,v_1\rangle=1$, so
$$v_2=(1, 0, 1)-\frac12(1, 1, 0)=\left(\tfrac12,-\tfrac12,1\right).$$
Multiplying by $2$ to tidy up, take $v_2=(1, -1, 2)$, $\|v_2\|^2=6$.

Step 3: $\langle u_3,v_1\rangle=1$ and $\langle u_3,v_2\rangle=-1+2=1$, so
$$v_3=(0, 1, 1)-\frac12(1, 1, 0)-\frac16(1, -1, 2)=\left(-\tfrac23,\tfrac23,\tfrac23\right).$$
Take $v_3=(-1, 1, 1)$, $\|v_3\|^2=3$. Check: $\langle v_1,v_3\rangle=0$ and $\langle v_2,v_3\rangle=-1-1+2=0$.

Therefore an orthonormal basis is
$$e_1=\tfrac1{\sqrt2}(1, 1, 0),\quad e_2=\tfrac1{\sqrt6}(1, -1, 2),\quad e_3=\tfrac1{\sqrt3}(-1, 1, 1).$$
:::

## Orthogonal projection and least squares

:::theorem Orthogonal projection
Let $W$ be a finite-dimensional subspace of a Euclidean space $V$. Every $b\in V$ can be written uniquely as $b=p+(b-p)$ with $p\in W$ and $b-p$ orthogonal to every vector of $W$. The vector $p$ is the **orthogonal projection** of $b$ onto $W$, and it is the vector of $W$ **nearest to $b$**: $\|b-p\|\leq\|b-w\|$ for every $w\in W$.

If $W$ has an orthonormal basis $e_1,\dots,e_k$ then $p=\sum\langle b,e_i\rangle e_i$. If $W$ is the column space of a matrix $A$ (with independent columns) then $p=A\hat x$, where $\hat x$ solves the **normal equations**
$$A^TA\,\hat x=A^Tb.$$
:::

When the system $Ax=b$ has no solution, because there are more equations than unknowns and the data contain errors, the solution $\hat x$ of the normal equations makes the sum of squared errors $\|Ax-b\|^2$ as small as possible. This is the **least-squares solution**.

:::example The trend line of a lemonade stand
A new lemonade stand sells $1$, $3$, $4$, $4$ hundred cups in weeks $0$, $1$, $2$, $3$. Find the line $y=c+mx$ that best fits the data in the least-squares sense, and predict the sales in week $4$.

**Solution.** If every point lay on the line, we would have $Ax=b$ with
$$A=\begin{pmatrix}1&0\\1&1\\1&2\\1&3\end{pmatrix},\quad x=\begin{pmatrix}c\\m\end{pmatrix},\quad b=\begin{pmatrix}1\\3\\4\\4\end{pmatrix}.$$
This system has no solution. We form the normal equations:
$$A^TA=\begin{pmatrix}4&6\\6&14\end{pmatrix},\qquad A^Tb=\begin{pmatrix}12\\23\end{pmatrix}.$$
Solving $4c+6m=12$, $6c+14m=23$: the first equation gives $c=3-1.5m$, and substituting gives $18+5m=23$, so $m=1$ and $c=1.5$.

Therefore the trend line is $y=1.5+x$, predicting about $5.5$ hundred cups in week $4$. A prediction beyond the range of the data is only a rough guide, since the numbers show sales levelling off in week $3$.
:::

:::warning Common slips
- **Forgetting to normalise** after Gram–Schmidt: the $v_j$ are only orthogonal, not yet orthonormal.
- **Subtracting projections onto the original $u_i$** instead of onto the orthogonalised $v_i$.
- **Writing $Q^{-1}=Q$** for every orthogonal matrix. The correct statement is $Q^{-1}=Q^T$.
- **Trying to solve $Ax=b$ directly** when it has no solution. Switch to the normal equations $A^TA\hat x=A^Tb$.
:::

## Common exam question types

Euclidean spaces carry the familiar school geometry (length, angle, perpendicularity, projection) into every vector space. Most exam questions revolve around the inner product and projections, so learn two formulas by heart: $\cos\varphi=\dfrac{\langle u,v\rangle}{\|u\|\|v\|}$, and the projection onto $\operatorname{span}\{e\}$ is $\dfrac{\langle b,e\rangle}{\langle e,e\rangle}e$.

| Type | How to spot it | What to do |
|---|---|---|
| Checking an inner product | "prove $\langle\cdot,\cdot\rangle$ is an inner product" | check symmetry, linearity, and $\langle u,u\rangle>0$ for $u\neq0$ (often by completing the square) |
| Length, angle, orthogonality | an inner product given by an integral or an unusual formula | apply the given definition exactly, not the usual dot product |
| Gram–Schmidt | "orthonormalise" | subtract the projections onto the vectors found so far, then divide by the length |
| Orthogonal complement | "find $W^\perp$" | solve $\langle x,w_i\rangle=0$ for vectors $w_i$ spanning $W$ |
| Projection and distance | "the projection of $b$ onto $W$", "the distance from $b$ to $W$" | you need an **orthogonal** basis of $W$; the distance is $\|b-\operatorname{proj}_Wb\|$ |
| Least squares | "the line of best fit" | solve the normal equations $A^TA\hat x=A^Tb$ |

:::example An orthogonal complement in $\mathbb R^4$ (exam style)
Let $W=\operatorname{span}\{(1, 1, 0, 1),(1, 0, 1, 1)\}\subset\mathbb R^4$. Find a basis and the dimension of $W^\perp$.

**Solution.** A vector $x=(x_1,x_2,x_3,x_4)$ lies in $W^\perp$ if and only if it is orthogonal to both spanning vectors:
$$\begin{cases}x_1+x_2+x_4=0\\x_1+x_3+x_4=0\end{cases}$$
With $x_1=a$ and $x_4=b$ free, we get $x_2=x_3=-a-b$. So
$$x=a(1, -1, -1, 0)+b(0, -1, -1, 1).$$
These two vectors are independent, so $\dim W^\perp=2$ with basis $\{(1, -1, -1, 0),(0, -1, -1, 1)\}$. Check: $\dim W+\dim W^\perp=2+2=4$, exactly the dimension of $\mathbb R^4$.
:::

:::example Projection onto a plane and distance (exam style)
Let $u_1=(1, 0, 1)$, $u_2=(1, 1, -1)$ and $b=(2, 1, 4)$. Find the orthogonal projection of $b$ onto $W=\operatorname{span}\{u_1,u_2\}$ and the distance from $b$ to $W$.

**Solution.** First, $\langle u_1,u_2\rangle=1+0-1=0$, so $\{u_1,u_2\}$ is an orthogonal basis of $W$ and we may project piece by piece:
$$\operatorname{proj}_Wb=\frac{\langle b,u_1\rangle}{\|u_1\|^2}u_1+\frac{\langle b,u_2\rangle}{\|u_2\|^2}u_2=\frac62u_1+\frac{-1}3u_2=\left(\frac83,-\frac13,\frac{10}3\right).$$
What is left, $b-\operatorname{proj}_Wb=\left(-\frac23,\frac43,\frac23\right)$, is orthogonal to both $u_1$ and $u_2$ (you can check), and its length is the distance:
$$d(b,W)=\frac13\sqrt{4+16+4}=\frac{2\sqrt6}3.$$
An important caution: adding the separate projections works only for an orthogonal basis. If the question gives two non-orthogonal vectors, apply Gram–Schmidt first.
:::

## Key terms

:::terms
- inner product | tích vô hướng
- norm | chuẩn
- Euclidean space | không gian Euclid
- orthogonal | trực giao
- orthonormal basis | cơ sở trực chuẩn
- orthogonal matrix | ma trận trực giao
- orthogonal projection | hình chiếu trực giao
- least squares | bình phương tối thiểu
:::

## Summary

- $\|u\|=\sqrt{\langle u,u\rangle}$, $\cos\theta=\frac{\langle u,v\rangle}{\|u\|\|v\|}$, thanks to Cauchy–Schwarz.
- In an orthonormal basis, the $i$-th coordinate of $v$ is $\langle v,e_i\rangle$.
- Gram–Schmidt: subtract the projections onto the directions already found, then normalise.
- $Q$ orthogonal: $Q^TQ=I$, and it preserves length.
- Least-squares solution: $A^TA\hat x=A^Tb$; $A\hat x$ is the projection of $b$.

## Practice

After each Gram–Schmidt step, check that the new vector is orthogonal to the earlier ones. An inner product of $0$ is the clearest proof that you are on track.

:::exercise
Find $m$ so that $u=(1,m,2)$ is orthogonal to $v=(3, 1, -2)$, then compute $\|u\|$ and $\|v\|$ for that $m$.

::hint
**What you need:** orthogonal means $\langle u,v\rangle=0$.

**Steps:**
1. Compute $\langle u,v\rangle$ in terms of $m$.
2. Solve, then compute the lengths.

::solution
We have $\langle u,v\rangle=3+m-4=m-1$, which is $0$ when $m=1$. Then $u=(1, 1, 2)$, $\|u\|=\sqrt{1+1+4}=\sqrt6$, and $\|v\|=\sqrt{9+1+4}=\sqrt{14}$.

**Answer.** $m=1$; $\|u\|=\sqrt6$, $\|v\|=\sqrt{14}$.
:::

:::exercise
Prove Pythagoras' theorem in a Euclidean space: $\|u+v\|^2=\|u\|^2+\|v\|^2$ if and only if $\langle u,v\rangle=0$.

::hint
**What you need:** $\|w\|^2=\langle w,w\rangle$ and the linearity of the inner product.

**Steps:**
1. Expand $\langle u+v,u+v\rangle$.
2. Compare with $\|u\|^2+\|v\|^2$.

::solution
We have $\|u+v\|^2=\langle u+v,u+v\rangle=\|u\|^2+2\langle u,v\rangle+\|v\|^2$. So $\|u+v\|^2=\|u\|^2+\|v\|^2$ if and only if $2\langle u,v\rangle=0$, that is $\langle u,v\rangle=0$.

**Answer.** Proved.
:::

:::exercise
Find an orthonormal basis of the subspace $W$ of $\mathbb{R}^3$ spanned by $u_1=(1, 0, 1)$ and $u_2=(1, 1, 1)$.

::hint
**What you need:** the Gram–Schmidt process.

**Steps:**
1. $v_1=u_1$.
2. $v_2=u_2-\frac{\langle u_2,v_1\rangle}{\langle v_1,v_1\rangle}v_1$, then normalise both.

::solution
We have $v_1=(1, 0, 1)$, $\|v_1\|^2=2$. Since $\langle u_2,v_1\rangle=2$,
$$v_2=(1, 1, 1)-\frac22(1, 0, 1)=(0, 1, 0).$$
Normalising: $e_1=\frac1{\sqrt2}(1, 0, 1)$, $e_2=(0, 1, 0)$.

**Answer.** $e_1=\frac1{\sqrt2}(1, 0, 1)$, $e_2=(0, 1, 0)$.
:::

:::exercise
Let $Q=\dfrac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$. Show that $Q$ is orthogonal and find $Q^{-1}$.

::hint
**What you need:** $Q$ is orthogonal when its columns are orthonormal, and then $Q^{-1}=Q^T$.

**Steps:**
1. Check the inner products between columns and the length of each column.
2. Write down $Q^T$.

::solution
The columns (before multiplying by $\frac13$) are $(1, 2, 2)$, $(2, 1, -2)$, $(2, -2, 1)$. Their pairwise inner products are $2+2-4=0$, $2-4+2=0$, $4-2-2=0$. Each column has length $\sqrt9=3$, which becomes $1$ after multiplying by $\frac13$. So the columns are orthonormal and $Q$ is orthogonal.

Hence $Q^{-1}=Q^T=\dfrac13\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}$, which is $Q$ itself, because $Q$ is symmetric.

**Answer.** $Q$ is orthogonal; $Q^{-1}=Q^T=Q$.
:::

:::exercise
Find the orthogonal projection of $b=(2, 3, 4)$ onto the line spanned by $a=(1, 1, 1)$, and the distance from $b$ to that line.

::hint
**What you need:** the projection onto the line spanned by $a$ is $\frac{\langle b,a\rangle}{\langle a,a\rangle}a$.

**Steps:**
1. Compute $\langle b,a\rangle$ and $\langle a,a\rangle$.
2. The distance is $\|b-p\|$.

::solution
We have $\langle b,a\rangle=9$ and $\langle a,a\rangle=3$, so $p=3(1, 1, 1)=(3, 3, 3)$. Then $b-p=(-1, 0, 1)$, which is orthogonal to $a$, and the distance is $\|b-p\|=\sqrt2$.

**Answer.** $p=(3, 3, 3)$; distance $\sqrt2$.
:::

:::exercise
With the inner product $\langle p,q\rangle=\int_{-1}^1p(x)q(x)\,dx$ on $P_2$, apply Gram–Schmidt to $1$, $x$, $x^2$ (no need to normalise).

::hint
**What you need:** the integral of an odd function over $[-1,1]$ is $0$.

**Steps:**
1. Check that $\langle1,x\rangle=0$.
2. Compute $\langle x^2,1\rangle$, $\langle1,1\rangle$, $\langle x^2,x\rangle$.

::solution
We have $v_1=1$. Since $\langle x,1\rangle=\int_{-1}^1x\,dx=0$, $v_2=x$.

Next, $\langle x^2,1\rangle=\frac23$, $\langle1,1\rangle=2$ and $\langle x^2,x\rangle=0$. So
$$v_3=x^2-\frac{2/3}{2}\cdot1-0\cdot x=x^2-\frac13.$$

The three polynomials $1$, $x$, $x^2-\frac13$ are pairwise orthogonal. Up to constant factors they are the first Legendre polynomials, widely used in physics and in numerical integration.

**Answer.** $1$, $x$, $x^2-\frac13$.
:::

:::exercise
Find the unit vectors orthogonal to both $u=(1, 2, 2)$ and $v=(2, 1, -2)$.

::hint
**What you need:** in $\mathbb R^3$ the cross product $u\times v$ is orthogonal to both $u$ and $v$.

**Steps:**
1. Compute $u\times v$.
2. Divide by its length, remembering both directions.

::solution
$$u\times v=\left(2\cdot(-2)-2\cdot1,\ 2\cdot2-1\cdot(-2),\ 1\cdot1-2\cdot2\right)=(-6, 6, -3)=-3(2, -2, 1).$$
The vector $(2, -2, 1)$ has length $3$. The space of vectors orthogonal to $u$ and $v$ has dimension $1$, so there are exactly two unit vectors.

**Answer.** $\pm\dfrac13(2, -2, 1)$.
:::

:::exercise
Prove that $\langle u,v\rangle=2u_1v_1+u_1v_2+u_2v_1+u_2v_2$ defines an inner product on $\mathbb R^2$.

::hint
**What you need:** the three inner product axioms; complete the square to prove positive definiteness.

**Steps:**
1. Check symmetry and linearity in $u$.
2. Write $\langle u,u\rangle$ as a sum of squares.

::solution
Swapping $u$ and $v$ leaves the expression unchanged, so it is symmetric. It is of first degree in $u_1$, $u_2$, so it is linear in $u$. Finally,
$$\langle u,u\rangle=2u_1^2+2u_1u_2+u_2^2=u_1^2+(u_1+u_2)^2\geq0,$$
with equality if and only if $u_1=0$ and $u_1+u_2=0$, that is $u=0$.

**Answer.** Proved.
:::

:::exercise Applied
You hang weights of $1$, $2$ and $3$ N on a spring and measure extensions of $2.1$, $3.9$ and $6.0$ cm. By Hooke's law the extension is proportional to the force: $y=kx$. Find $k$ by least squares (round to two decimal places).

::hint
**What you need:** with one unknown, the normal equation is $(a^Ta)\hat k=a^Tb$, where $a$ is the column of forces and $b$ the column of extensions.

**Steps:**
1. Compute $a^Ta=1+4+9$.
2. Compute $a^Tb$ and divide.

::solution
With $a=(1, 2, 3)$ and $b=(2.1, 3.9, 6.0)$, we have $a^Ta=14$ and
$$a^Tb=2.1+7.8+18=27.9.$$
So $\hat k=\frac{27.9}{14}\approx1.99$.

Therefore the spring stretches about $1.99$ cm per newton. Geometrically, $\hat k\,a$ is the projection of the measurement vector $b$ onto the line spanned by $a$, which is why it is the best fit.

**Answer.** $k\approx1.99$ cm/N.
:::

:::exercise Challenge
Prove the Cauchy–Schwarz inequality $|\langle u,v\rangle|\leq\|u\|\,\|v\|$.

::hint
**What you need:** $\langle u+tv,u+tv\rangle\geq0$ for every real $t$.

**Steps:**
1. Deal with the case $v=0$ separately.
2. For $v\neq0$, expand into a quadratic in $t$ and use the condition that its discriminant is not positive.

::solution
If $v=0$, both sides are $0$. Suppose $v\neq0$. For every $t$,
$$0\leq\langle u+tv,u+tv\rangle=\|v\|^2t^2+2\langle u,v\rangle t+\|u\|^2.$$
This quadratic in $t$ has leading coefficient $\|v\|^2>0$ and is never negative, so its (reduced) discriminant is not positive:
$$\langle u,v\rangle^2-\|u\|^2\|v\|^2\leq0.$$
Taking square roots gives $|\langle u,v\rangle|\leq\|u\|\,\|v\|$.

Equality holds when the quadratic has a root $t_0$, that is $u+t_0v=0$, meaning $u$ and $v$ are proportional. The proof uses only the properties of the inner product, so it holds for vectors and functions alike.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The usual inner product of $(1, 2, 3)$ and $(2, 0, -1)$ is
A. $5$.
B. $-1$.
C. $1$.
D. $0$.
::key B
$2+0-3=-1$.

::mc TH
The length of the vector $(2, -1, 2)$ is
A. $5$.
B. $\sqrt5$.
C. $9$.
D. $3$.
::key D
$\sqrt{4+1+4}=3$.

::mc TH
Which vector is orthogonal to $(1, 1, 1)$?
A. $(1, -2, 1)$.
B. $(1, 1, 0)$.
C. $(2, 1, 1)$.
D. $(1, 0, 0)$.
::key A
$1-2+1=0$.

::mc VD
Let $Q$ be an orthogonal $3\times3$ matrix and $\|x\|=5$. Then $\|Qx\|$ equals
A. $25$.
B. $15$.
C. $5$.
D. $\sqrt5$.
::key C
An orthogonal matrix preserves length.

::tf NB TH TH VD
Let $e_1=\frac1{\sqrt2}(1, 1)$ and $e_2=\frac1{\sqrt2}(1, -1)$. Decide whether each statement is true or false:
a) $e_1$ is orthogonal to $e_2$.
b) $\|e_1+e_2\|=2$.
c) The coordinates of $(3, 1)$ in the basis $\{e_1,e_2\}$ are $(2\sqrt2,\sqrt2)$.
d) The matrix with columns $e_1$, $e_2$ is its own inverse.
::key T F T T
a) True. b) False: $\|e_1+e_2\|=\sqrt2$ by Pythagoras. c) True: $\frac{3+1}{\sqrt2}=2\sqrt2$ and $\frac{3-1}{\sqrt2}=\sqrt2$. d) True: the matrix is orthogonal and symmetric.

::sa TH
With the inner product $\langle p,q\rangle=\int_0^1p(x)q(x)\,dx$, compute $\langle x,x^2\rangle$.
::key 0.25
$\int_0^1x^3\,dx=\frac14$.

::sa VD
A seedling is $4$, $6$ and $7$ cm tall in weeks $1$, $2$ and $3$. Find the gradient of the least-squares line $y=c+mx$, that is, the average growth rate in cm per week.
::key 1.5
The normal equations give $m=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}=\frac32$.
:::
