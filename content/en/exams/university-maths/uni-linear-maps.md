---
title: Linear maps
description: Linear maps and geometric examples, the matrix of a map in given bases, composition as matrix multiplication, kernel, image and the rank–nullity theorem.
minutes: 55
---

:::goals
- Recognise whether a map is linear, and see rotations, projections, reflections and differentiation as linear maps.
- Write down the matrix of a linear map with respect to given bases.
- Understand why composing two maps corresponds to multiplying their matrices.
- Find the kernel and image, and use the theorem $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.
:::

When you rotate a photo on your phone, enlarge it or flip it as in a mirror, the phone is applying a **linear map** to the coordinates of millions of pixels. Each such transformation is described completely by a small matrix, and doing two of them in a row means multiplying two matrices. This is exactly why matrix multiplication is defined by the "row times column" rule that the first lesson promised to explain.

Linear maps are the central objects of Linear Algebra; matrices are just how we "write them down" once a basis has been chosen. This lesson shows that connection, and the two subspaces attached to every map: what gets "squashed to $0$" (the kernel) and what comes out (the image). Their dimensions are linked by a simple but deep equation.

:::note Where this sits in a syllabus
This matches chapter 4 (linear maps) of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Linear maps

:::definition Linear map
Let $V$ and $W$ be vector spaces. A map $f:V\to W$ is **linear** if for all $u,v\in V$ and every number $k$,
$$f(u+v)=f(u)+f(v),\qquad f(ku)=kf(u).$$
:::

Consequences: $f(0)=0$, and $f$ turns linear combinations into linear combinations with the same coefficients. Familiar examples: rotation about the origin, projection onto a line through the origin, reflection in a line through the origin, enlargement with centre $O$, and differentiation $p\mapsto p'$ on a space of polynomials. A translation by a non-zero vector is **not** linear, because it moves the origin.

:::example Linear or not
Which of these maps from $\mathbb{R}^2$ to $\mathbb{R}^2$ are linear: $f(x,y)=(2x-y,x+3y)$, $g(x,y)=(x+1,y)$, $h(x,y)=(xy,x)$?

**Solution.** For $f$: each component is a linear combination of $x$ and $y$ with no constant, so for $u=(x_1,y_1)$ and $v=(x_2,y_2)$,
$$f(u+v)=\left(2(x_1+x_2)-(y_1+y_2),(x_1+x_2)+3(y_1+y_2)\right)=f(u)+f(v),$$
and similarly $f(ku)=kf(u)$. So $f$ is linear.

For $g$: $g(0, 0)=(1, 0)\neq(0, 0)$, so $g$ is not linear.

For $h$: $h(2, 2)=(4, 2)$ but $2h(1, 1)=2(1, 1)=(2, 2)$, so $h(2u)\neq2h(u)$ and $h$ is not linear.

Therefore only $f$ is linear. A quick rule for maps between spaces $\mathbb{R}^n$: linear exactly when each component is a linear combination of the variables, with no constants, products or powers.
:::

## The matrix of a linear map

:::theorem Matrix with respect to bases
Let $f:V\to W$ be linear, $\{e_1,\dots,e_n\}$ a basis of $V$ and $\{e'_1,\dots,e'_m\}$ a basis of $W$. Let $A$ be the $m\times n$ matrix whose column $j$ holds the coordinates of $f(e_j)$ with respect to the basis of $W$. Then for every $x\in V$,
$$[f(x)]=A\,[x].$$
For $V=\mathbb{R}^n$, $W=\mathbb{R}^m$ and the standard bases, $f(x)=Ax$.
:::

A linear map is completely determined by the images of the basis vectors. That is why a table of $mn$ numbers is enough to describe it. If $f$ has matrix $A$ and $g$ has matrix $B$, then $g\circ f$ (do $f$ first, then $g$) has matrix $BA$; the order is the reverse of reading order, just as in writing $g(f(x))$.

:::example The matrix of differentiation
Find the matrix of $D:P_3\to P_2$, $D(p)=p'$, with respect to the bases $\{1,x,x^2,x^3\}$ and $\{1,x,x^2\}$. Use it to differentiate $p=5-x+4x^2+2x^3$.

**Solution.** The images of the basis vectors are $D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$. Writing their coordinates in $\{1,x,x^2\}$ as columns,
$$A=\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}.$$
The coordinates of $p$ are $(5, -1, 4, 2)$, so
$$A\begin{pmatrix}5\\-1\\4\\2\end{pmatrix}=\begin{pmatrix}-1\\8\\6\end{pmatrix},$$
that is $p'=-1+8x+6x^2$.

Therefore differentiation, an idea from calculus, becomes matrix multiplication once a basis is chosen. This is the founding idea of many numerical methods.
:::

:::example Rotations and the addition formulas
Rotation about the origin through an angle $\theta$ (anticlockwise) has matrix $R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Use the product $R_\alpha R_\beta$ to derive the addition formulas for $\cos$ and $\sin$.

**Solution.** The rotation sends $e_1=(1, 0)$ to $(\cos\theta,\sin\theta)$ and $e_2=(0, 1)$ to $(-\sin\theta,\cos\theta)$, so the columns of $R_\theta$ are as given.

Rotating by $\beta$ and then by $\alpha$ is rotating by $\alpha+\beta$, so $R_\alpha R_\beta=R_{\alpha+\beta}$. The left-hand side is
$$R_\alpha R_\beta=\begin{pmatrix}\cos\alpha\cos\beta-\sin\alpha\sin\beta&-(\cos\alpha\sin\beta+\sin\alpha\cos\beta)\\\sin\alpha\cos\beta+\cos\alpha\sin\beta&\cos\alpha\cos\beta-\sin\alpha\sin\beta\end{pmatrix}.$$
Comparing with the first column of $R_{\alpha+\beta}$,
$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\qquad\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta.$$

Therefore the two addition formulas from school are just one matrix multiplication. Graphics software and video games rotate shapes exactly this way, combining many transformations into a single matrix before applying it to millions of points.
:::

## Kernel, image and the rank–nullity theorem

:::definition Kernel and image
For a linear map $f:V\to W$:
- the **kernel** $\operatorname{Ker}f=\{x\in V: f(x)=0\}$ is a subspace of $V$;
- the **image** $\operatorname{Im}f=\{f(x): x\in V\}$ is a subspace of $W$.
:::

:::theorem The rank–nullity theorem
If $V$ is finite-dimensional, then
$$\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V.$$
For $f(x)=Ax$: $\operatorname{Ker}f$ is the solution space of $AX=0$, and $\operatorname{Im}f$ is the span of the columns of $A$, with dimension $r(A)$.
:::

The theorem says that the dimension of $V$ is "shared" between two parts: the part squashed to $0$ and what remains after the transformation. A frequently used consequence: $f$ is injective exactly when $\operatorname{Ker}f=\{0\}$.

:::example Kernel and image
Let $f:\mathbb{R}^3\to\mathbb{R}^2$, $f(x,y,z)=(x+y-z,\ 2x+3y-z)$. Find a basis and the dimension of $\operatorname{Ker}f$ and $\operatorname{Im}f$.

**Solution.** The matrix of $f$ is $A=\begin{pmatrix}1&1&-1\\2&3&-1\end{pmatrix}$. Solving $AX=0$: row two minus twice row one gives $y+z=0$, so $y=-z$; row one gives $x=-y+z=2z$. Letting $z=t$,
$$\operatorname{Ker}f=\{t(2, -1, 1): t\in\mathbb{R}\},\qquad\dim\operatorname{Ker}f=1.$$

By the rank–nullity theorem, $\dim\operatorname{Im}f=3-1=2=\dim\mathbb{R}^2$, so $\operatorname{Im}f=\mathbb{R}^2$, with a basis given for example by the first two columns $(1, 2)$ and $(1, 3)$.

Therefore $\operatorname{Ker}f$ is the line spanned by $(2, -1, 1)$ and $\operatorname{Im}f$ is the whole plane $\mathbb{R}^2$. The map "squashes" one dimension of three-dimensional space to a point and covers all of two-dimensional space.
:::

:::warning Common slips
- **Writing the images $f(e_j)$ as rows instead of columns** when forming the matrix.
- **Getting the order of a composition wrong.** The matrix of $g\circ f$ is $BA$, not $AB$.
- **Treating a translation as linear.** A linear map always fixes the origin.
- **Taking the rows of $A$ as a basis of $\operatorname{Im}f$.** The image is spanned by the **columns** of $A$.
:::

## Common exam question types

Linear maps tie together everything you have learnt: matrices, systems, bases and dimension. Exam questions usually ask for a matrix, the kernel and image, or an application of the rank–nullity theorem $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.

| Type | How to spot it | What to do |
|---|---|---|
| Checking linearity | "is $f$ linear?" | test $f(0)=0$ first; an added constant, a product or a power of the variables usually means not linear |
| The matrix in the standard basis | $f$ given by a formula | column $j$ is $f(e_j)$ |
| The matrix in another basis | "with respect to the basis $B$" | column $j$ is the coordinate vector of $f(u_j)$ in $B$; or $A_B=P^{-1}AP$ |
| Kernel and image | "find $\operatorname{Ker}f$ and $\operatorname{Im}f$" | $\operatorname{Ker}f$ is the solution set of $Ax=0$; $\operatorname{Im}f$ is spanned by the columns of $A$ |
| A parameter | "find $m$ for which $f$ is an isomorphism", "$\operatorname{Ker}f\neq\{0\}$" | look at $\det A$ when $f:V\to V$ |
| Finding $f$ from a few images | $f(u_1)$, $f(u_2)$ given, with $u_1$, $u_2$ a basis | write $x$ in terms of $u_1$, $u_2$ and use linearity |

:::example The matrix in a non-standard basis (exam style)
Let $f:\mathbb R^2\to\mathbb R^2$, $f(x,y)=(x+y,\,x-y)$, and the basis $B=\{u_1=(1, 1),\,u_2=(1, 2)\}$. Find the matrix of $f$ with respect to $B$.

**Solution.** We have $f(u_1)=(2, 0)$ and $f(u_2)=(3, -1)$. Find their coordinates in $B$:

$(2, 0)=au_1+bu_2$ gives $a+b=2$, $a+2b=0$, so $b=-2$ and $a=4$.

$(3, -1)=cu_1+du_2$ gives $c+d=3$, $c+2d=-1$, so $d=-4$ and $c=7$.

Put the coordinates in columns:
$$A_B=\begin{pmatrix}4&7\\-2&-4\end{pmatrix}.$$
Checking with $A_B=P^{-1}AP$, where $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, gives the same matrix. The matrices $A$ and $A_B$ look quite different, yet they have the same trace ($0$) and the same determinant ($-2$), because they represent the same map.
:::

:::example A parameter that makes the kernel non-zero (exam style)
Let $f:\mathbb R^3\to\mathbb R^3$, $f(x,y,z)=(x+2y+z,\ 2x+y+3z,\ 3x+3y+mz)$. Find $m$ such that $\operatorname{Ker}f\neq\{0\}$, and for that $m$ find a basis of $\operatorname{Ker}f$ and the dimension of $\operatorname{Im}f$.

**Solution.** The matrix of $f$ has determinant
$$\det A=\begin{vmatrix}1&2&1\\2&1&3\\3&3&m\end{vmatrix}=-3(m-4).$$
$\operatorname{Ker}f\neq\{0\}$ if and only if $\det A=0$, that is $m=4$.

For $m=4$, row three is the sum of the first two rows. Solve $x+2y+z=0$, $2x+y+3z=0$: the second minus twice the first gives $-3y+z=0$, so $z=3y$, and then $x=-2y-z=-5y$. Hence $\operatorname{Ker}f=\operatorname{span}\{(-5, 1, 3)\}$.

By rank–nullity, $\dim\operatorname{Im}f=3-1=2$. So $m=4$, $\operatorname{Ker}f$ has basis $\{(-5, 1, 3)\}$, and the image is a plane; since row three is the sum of the first two, every image vector $(u,v,w)$ satisfies $w=u+v$.
:::

:::graph The map $f(x,y)=(2x+y,\,y)$ sends the unit square to a parallelogram of area $|\det A|=2$
alt: The unit square with vertices (0, 0), (1, 0), (1, 1), (0, 1), and its image, the parallelogram with vertices (0, 0), (2, 0), (3, 1), (1, 1), which has twice the area
x: -0.5..3.5
y: -0.5..1.8
segment: (0, 0) (1, 0)
segment: (1, 0) (1, 1)
segment: (1, 1) (0, 1)
segment: (0, 1) (0, 0)
segment: (0, 0) (2, 0)
segment: (2, 0) (3, 1)
segment: (3, 1) (1, 1)
segment: (1, 1) (0, 0)
point: (2, 0) "f(e₁)"
point: (1, 1) "f(e₂)"
:::

## Key terms

:::terms
- linear map | ánh xạ tuyến tính
- matrix of a linear map | ma trận của ánh xạ
- composition | hợp thành
- rotation | phép quay
- projection | phép chiếu
- kernel | hạt nhân
- image | ảnh
- rank–nullity theorem | định lí số chiều
:::

## Summary

- $f$ is linear: $f(u+v)=f(u)+f(v)$, $f(ku)=kf(u)$; always $f(0)=0$.
- Column $j$ of the matrix holds the coordinates of $f(e_j)$; $[f(x)]=A[x]$.
- $g\circ f$ has matrix $BA$; $R_\alpha R_\beta=R_{\alpha+\beta}$.
- $\operatorname{Ker}f$: solutions of $AX=0$; $\operatorname{Im}f$: spanned by the columns of $A$.
- $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$.

## Practice

When forming the matrix of a map, write out the image of each basis vector first, then arrange them as columns. This slow but sure method avoids mixing up rows and columns.

:::exercise
Find the matrix of $f:\mathbb{R}^3\to\mathbb{R}^2$, $f(x,y,z)=(x-2y+z,\ 3x+z)$, with respect to the standard bases.

::hint
**What you need:** column $j$ is $f(e_j)$.

**Steps:**
1. Find $f(1, 0, 0)$, $f(0, 1, 0)$, $f(0, 0, 1)$.
2. Arrange them as three columns.

::solution
We have $f(1, 0, 0)=(1, 3)$, $f(0, 1, 0)=(-2, 0)$, $f(0, 0, 1)=(1, 1)$. As columns,
$$A=\begin{pmatrix}1&-2&1\\3&0&1\end{pmatrix}.$$
Notice that each row of $A$ holds the coefficients of one component of $f$.

**Answer.** $A=\begin{pmatrix}1&-2&1\\3&0&1\end{pmatrix}$.
:::

:::exercise
A linear map $f:\mathbb{R}^2\to\mathbb{R}^2$ satisfies $f(1, 1)=(3, 1)$ and $f(1, -1)=(1, 5)$. Find $f(x,y)$ and the matrix of $f$ with respect to the standard basis.

::hint
**What you need:** write $e_1$ and $e_2$ in terms of $(1, 1)$ and $(1, -1)$, then use linearity.

**Steps:**
1. $(1, 0)=\frac12\left[(1, 1)+(1, -1)\right]$, $(0, 1)=\frac12\left[(1, 1)-(1, -1)\right]$.
2. Find $f(1, 0)$ and $f(0, 1)$.

::solution
We have $(1, 0)=\frac12\left[(1, 1)+(1, -1)\right]$, so $f(1, 0)=\frac12\left[(3, 1)+(1, 5)\right]=(2, 3)$. Similarly $(0, 1)=\frac12\left[(1, 1)-(1, -1)\right]$, so $f(0, 1)=\frac12\left[(3, 1)-(1, 5)\right]=(1, -2)$.

So the matrix is $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$ and $f(x,y)=(2x+y,\ 3x-2y)$. Check: $f(1, 1)=(3, 1)$.

**Answer.** $f(x,y)=(2x+y,\ 3x-2y)$, matrix $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$.
:::

:::exercise
Find a basis and the dimension of the kernel and the image of $f(x,y,z)=(x+y,\ y+z,\ x-z)$.

::hint
**What you need:** $\operatorname{Ker}f$ is the solution set of $AX=0$; $\dim\operatorname{Im}f=r(A)$.

**Steps:**
1. The matrix is $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&-1\end{pmatrix}$; find $\det A$.
2. Solve $AX=0$ and pick independent columns.

::solution
We have $\det A=1(-1-0)-1(0-1)+0=0$, so $r(A)<3$; the first two columns are not proportional, so $r(A)=2$.

Solving $AX=0$: $x+y=0$, $y+z=0$, $x-z=0$ give $x=-y$, $z=-y$. Letting $y=-t$: $\operatorname{Ker}f=\{t(1, -1, 1)\}$, of dimension $1$.

$\operatorname{Im}f$ has dimension $3-1=2$, with basis the first two columns $(1, 0, 1)$ and $(1, 1, 0)$.

**Answer.** $\operatorname{Ker}f$: basis $\{(1, -1, 1)\}$, dimension $1$; $\operatorname{Im}f$: basis $\{(1, 0, 1),(1, 1, 0)\}$, dimension $2$.
:::

:::exercise
Let $P$ be orthogonal projection onto the $x$-axis and $R$ rotation through $90^\circ$ about the origin. Find the matrix of "project onto the $x$-axis, then rotate through $90^\circ$" and of "rotate through $90^\circ$, then project onto the $x$-axis".

::hint
**What you need:** $P=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; doing $f$ then $g$ has matrix $BA$.

**Steps:**
1. Project then rotate: $RP$.
2. Rotate then project: $PR$.

::solution
Project then rotate has matrix
$$RP=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\1&0\end{pmatrix}.$$
Rotate then project has matrix
$$PR=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}0&-1\\0&0\end{pmatrix}.$$
The two results differ: the point $(1, 0)$ goes to $(0, 1)$ the first way but to $(0, 0)$ the second way.

**Answer.** $RP=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $PR=\begin{pmatrix}0&-1\\0&0\end{pmatrix}$.
:::

:::exercise
Prove that for every linear map $f:V\to W$, $\operatorname{Ker}f$ is a subspace of $V$.

::hint
**What you need:** the subspace test.

**Steps:**
1. $0\in\operatorname{Ker}f$.
2. Take $u,v\in\operatorname{Ker}f$ and look at $f(u+v)$ and $f(ku)$.

::solution
We have $f(0)=0$, so $0\in\operatorname{Ker}f$. If $u,v\in\operatorname{Ker}f$, then $f(u+v)=f(u)+f(v)=0+0=0$ and $f(ku)=kf(u)=0$. So $u+v$ and $ku$ are in $\operatorname{Ker}f$.

**Answer.** Proved.
:::

:::exercise
Let $f:P_2\to P_2$, $f(p)=p+p'$. Find the matrix of $f$ with respect to the basis $\{1,x,x^2\}$ and say whether $f$ is invertible.

::hint
**What you need:** find the image of each basis vector.

**Steps:**
1. $f(1)=1$, $f(x)=x+1$, $f(x^2)=x^2+2x$.
2. Look at the determinant of the matrix.

::solution
We have $f(1)=1$, $f(x)=1+x$, $f(x^2)=2x+x^2$. Their coordinates in $\{1,x,x^2\}$ are $(1, 0, 0)$, $(1, 1, 0)$, $(0, 2, 1)$, so
$$A=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}.$$
The matrix is triangular with all diagonal entries $1$, so $\det A=1\neq0$ and $f$ is invertible.

**Answer.** $A=\begin{pmatrix}1&1&0\\0&1&2\\0&0&1\end{pmatrix}$; $f$ is invertible.
:::

:::exercise
A linear map $f:\mathbb R^3\to\mathbb R^2$ satisfies $f(1, 0, 0)=(1, 2)$, $f(0, 1, 0)=(0, 1)$, $f(0, 0, 1)=(3, -1)$. Find $f(2, -1, 3)$ and write down the matrix of $f$.

::hint
**What you need:** $f(x,y,z)=x\,f(e_1)+y\,f(e_2)+z\,f(e_3)$; column $j$ of the matrix is $f(e_j)$.

**Steps:**
1. Write $(2, -1, 3)=2e_1-e_2+3e_3$.
2. Use linearity.

::solution
$$f(2, -1, 3)=2(1, 2)-(0, 1)+3(3, -1)=(2+0+9,\ 4-1-3)=(11, 0).$$
The matrix of $f$ has the three given images as its columns.

**Answer.** $f(2, -1, 3)=(11, 0)$, with matrix $\begin{pmatrix}1&0&3\\2&1&-1\end{pmatrix}$.
:::

:::exercise
Let $f:\mathbb R^4\to\mathbb R^3$ be linear and surjective. Find $\dim\operatorname{Ker}f$. Is there an injective linear map from $\mathbb R^3$ to $\mathbb R^2$?

::hint
**What you need:** rank–nullity $\dim\operatorname{Ker}f+\dim\operatorname{Im}f=\dim V$; a linear map is injective if and only if $\operatorname{Ker}f=\{0\}$.

**Steps:**
1. Surjective means $\operatorname{Im}f$ is the whole target space.
2. For a map $\mathbb R^3\to\mathbb R^2$, the image has dimension at most $2$.

::solution
Surjectivity gives $\dim\operatorname{Im}f=3$, so $\dim\operatorname{Ker}f=4-3=1$.

For $g:\mathbb R^3\to\mathbb R^2$, $\dim\operatorname{Im}g\leq2$, so $\dim\operatorname{Ker}g\geq3-2=1$. The kernel is never $\{0\}$, so $g$ cannot be injective. Put simply, you cannot squeeze three-dimensional space into a plane without sending two different points to the same place.

**Answer.** $\dim\operatorname{Ker}f=1$; no such map exists.
:::

:::exercise Applied
A photo app stretches an image by a factor of $2$ horizontally and then rotates it through $90^\circ$ anticlockwise. Find the matrix of the combined transformation, the image of the point $(1, 1)$, and the factor by which areas in the picture change.

::hint
**What you need:** the stretch $S=\begin{pmatrix}2&0\\0&1\end{pmatrix}$, the rotation $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$; areas are multiplied by $|\det|$.

**Steps:**
1. The combined matrix is $RS$.
2. Find $RS\begin{pmatrix}1\\1\end{pmatrix}$ and $\det(RS)$.

::solution
The combined matrix is
$$RS=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}2&0\\0&1\end{pmatrix}=\begin{pmatrix}0&-1\\2&0\end{pmatrix}.$$
The point $(1, 1)$ goes to $RS\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-1\\2\end{pmatrix}$. We have $\det(RS)=0\cdot0-(-1)\cdot2=2$, so every area is multiplied by $2$.

Therefore the matrix is $\begin{pmatrix}0&-1\\2&0\end{pmatrix}$, the point $(1, 1)$ goes to $(-1, 2)$, and areas double. The rotation does not change area ($\det R=1$), so all of the doubling comes from the stretch.

**Answer.** $\begin{pmatrix}0&-1\\2&0\end{pmatrix}$; $(-1, 2)$; areas double.
:::

:::exercise Challenge
Let $f:V\to V$ be linear with $\dim V=n$. Prove that if $\operatorname{Ker}f=\{0\}$ then $f$ is a bijection.

::hint
**What you need:** the rank–nullity theorem; a subspace with the same dimension as $V$ is $V$ itself.

**Steps:**
1. Show $f$ is injective from $\operatorname{Ker}f=\{0\}$.
2. Use rank–nullity to get $\operatorname{Im}f=V$.

::solution
Injective: if $f(u)=f(v)$ then $f(u-v)=0$, so $u-v\in\operatorname{Ker}f=\{0\}$, that is $u=v$.

Surjective: by the rank–nullity theorem, $\dim\operatorname{Im}f=n-\dim\operatorname{Ker}f=n-0=n$. $\operatorname{Im}f$ is a subspace of $V$ with the same dimension $n$, so $\operatorname{Im}f=V$.

Therefore $f$ is a bijection. For a map from a finite-dimensional space to itself, injective and surjective are the same thing; this fails in infinite-dimensional spaces.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
Which of these maps from $\mathbb{R}^2$ to $\mathbb{R}^2$ is linear?
A. $f(x,y)=(x+1,y)$.
B. $f(x,y)=(x^2,y)$.
C. $f(x,y)=(x-y,2x)$.
D. $f(x,y)=(xy,0)$.
::key C
Each component is a linear combination with no constant. Option A moves the origin; B and D fail under scaling.

::mc TH
The matrix of rotation through $90^\circ$ anticlockwise about the origin is
A. $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.
B. $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
C. $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.
D. $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
::key A
$e_1\mapsto(0, 1)$ and $e_2\mapsto(-1, 0)$. Option B is a clockwise rotation; D is reflection in $y=x$.

::mc TH
A linear map $f:\mathbb{R}^5\to\mathbb{R}^3$ has $\dim\operatorname{Im}f=3$. Then $\dim\operatorname{Ker}f$ is
A. $3$.
B. $2$.
C. $5$.
D. $8$.
::key B
$5-3=2$.

::mc VD
For $f:P_2\to P_2$, $f(p)=p'$, the dimension of $\operatorname{Ker}f$ is
A. $0$.
B. $2$.
C. $3$.
D. $1$.
::key D
$p'=0$ exactly when $p$ is constant, so $\operatorname{Ker}f$ is the constant polynomials, of dimension $1$.

::tf NB TH TH VD
Let $f(x,y)=(x+2y,\ 2x+4y)$. Decide whether each statement is true or false:
a) The matrix of $f$ is $\begin{pmatrix}1&2\\2&4\end{pmatrix}$.
b) $\dim\operatorname{Ker}f=1$.
c) $f$ is injective.
d) $\operatorname{Im}f$ is the line spanned by $(1, 2)$.
::key T T F T
a) True. b) True: the rank is $1$. c) False: $\operatorname{Ker}f\neq\{0\}$, for example $f(2, -1)=(0, 0)$. d) True: both columns are multiples of $(1, 2)$.

::sa TH
Let $f(x,y)=(3x-y,\ x+2y)$. Find the second component of $f(2, 1)$.
::key 4
$f(2, 1)=(5, 4)$.

::sa VD
A rectangle of area $6$ cm$^2$ is transformed by the matrix $\begin{pmatrix}2&1\\1&3\end{pmatrix}$. What is the area of the resulting shape, in cm$^2$?
::key 30
Areas are multiplied by $|\det|=|6-1|=5$, giving $30$ cm$^2$.
:::
