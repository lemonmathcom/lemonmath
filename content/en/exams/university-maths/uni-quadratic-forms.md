---
title: Quadratic forms and symmetric matrices
description: The matrix of a quadratic form, orthogonal diagonalisation of symmetric matrices, canonical form, Sylvester's criterion and identifying conics.
minutes: 60
---

:::goals
- Write down the symmetric matrix of a quadratic form, and the form from its matrix.
- Orthogonally diagonalise a symmetric matrix to bring a quadratic form to canonical form.
- Decide the sign of a quadratic form using eigenvalues or Sylvester's criterion.
- Identify a conic with an $xy$ term and find the largest and smallest values on the unit circle.
:::

The expression $5x^2+4xy+2y^2$ looks messy mainly because of the cross term $4xy$. If we rotate the axes through exactly the right angle, that term disappears, and the curve $5x^2+4xy+2y^2=6$ is revealed as an ellipse with tilted axes. The angle is not found by guesswork: it is already sitting in the eigenvectors of a symmetric matrix.

The final lesson of Linear Algebra brings together almost everything you have learnt: matrices, eigenvalues, orthonormal bases. The result is a tool with very wide use. You have already met it as the matrix of second derivatives when finding extrema of functions of several variables; in mechanics it is the energy of a system of springs; in statistics it is the variance of a combination of variables.

:::note Where this sits in a syllabus
This matches the section on quadratic forms and orthogonal diagonalisation in chapter 5 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## A quadratic form and its matrix

:::definition Quadratic form
A **quadratic form** on $\mathbb{R}^n$ is a homogeneous polynomial of degree two in $x_1,\dots,x_n$. Every quadratic form can be written uniquely as
$$q(x)=x^TAx,$$
where $A$ is **symmetric** ($A^T=A$): the entry $a_{ii}$ is the coefficient of $x_i^2$, and $a_{ij}=a_{ji}$ is **half** the coefficient of $x_ix_j$.
:::

The rule "halve the cross coefficients" is where most slips happen. For example $q=3x^2+2xy+3y^2$ has matrix $\begin{pmatrix}3&1\\1&3\end{pmatrix}$, not $\begin{pmatrix}3&2\\2&3\end{pmatrix}$. You can check by multiplying $x^TAx$ back out.

:::example Writing the matrix of a quadratic form
Write the matrix of $q(x,y,z)=x^2+2y^2-z^2+4xy-6yz$.

**Solution.** The square coefficients $1$, $2$, $-1$ go on the diagonal. The coefficient of $xy$ is $4$, so $a_{12}=a_{21}=2$; there is no $xz$ term, so $a_{13}=0$; the coefficient of $yz$ is $-6$, so $a_{23}=a_{32}=-3$. Therefore
$$A=\begin{pmatrix}1&2&0\\2&2&-3\\0&-3&-1\end{pmatrix}.$$
Check: expanding $x^TAx$ gives back exactly $q$.
:::

## Orthogonal diagonalisation and canonical form

:::theorem The spectral theorem for symmetric matrices
Every real symmetric matrix $A$ has real eigenvalues, and eigenvectors for different eigenvalues are orthogonal. Hence there exist an orthogonal matrix $Q$ and a diagonal matrix $D$ with
$$A=QDQ^T.$$
Under the change of variables $x=Qy$, the quadratic form becomes the **canonical form**
$$q=\lambda_1y_1^2+\lambda_2y_2^2+\dots+\lambda_ny_n^2.$$
:::

The method: find the eigenvalues, find eigenvectors, normalise them (and orthonormalise with Gram–Schmidt inside each eigenspace if an eigenvalue is repeated), then use them as the columns of $Q$. Since $Q$ is orthogonal, the change of variables $x=Qy$ is just a rotation (possibly with a reflection) of the axes, so it keeps the shape and size of curves.

:::example Bringing a form to canonical form
Bring $q=3x^2+2xy+3y^2$ to canonical form by an orthogonal change of variables.

**Solution.** The matrix is $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, with $\operatorname{tr}A=6$ and $\det A=8$, so the eigenvalues are $2$ and $4$.

For $\lambda=2$: eigenvector $(1, -1)$, normalised to $\frac1{\sqrt2}(1, -1)$. For $\lambda=4$: eigenvector $(1, 1)$, normalised to $\frac1{\sqrt2}(1, 1)$. The two vectors are orthogonal, just as the theorem says.

Let $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ and $\begin{pmatrix}x\\y\end{pmatrix}=Q\begin{pmatrix}u\\v\end{pmatrix}$, that is $x=\frac{u+v}{\sqrt2}$, $y=\frac{-u+v}{\sqrt2}$. Then
$$q=2u^2+4v^2.$$

Therefore the canonical form is $2u^2+4v^2$. Substituting back to check: $2\cdot\frac{(x-y)^2}2+4\cdot\frac{(x+y)^2}2=3x^2+2xy+3y^2$.
:::

## The sign of a quadratic form

:::definition Positive definite, negative definite
A quadratic form $q$ (and its symmetric matrix $A$) is **positive definite** if $q(x)>0$ for every $x\neq0$; **negative definite** if $q(x)<0$ for every $x\neq0$; **indefinite** if $q$ takes both positive and negative values.
:::

:::theorem Two ways to decide the sign
1. By eigenvalues: $q$ is positive definite if and only if every eigenvalue of $A$ is positive; negative definite if and only if every eigenvalue is negative; indefinite when there are both positive and negative eigenvalues.
2. **Sylvester's criterion:** let $D_k$ be the leading principal minor of order $k$ (the determinant of the top-left $k\times k$ block of $A$). Then $q$ is positive definite if and only if $D_1>0$, $D_2>0$, …, $D_n>0$; negative definite if and only if the $D_k$ alternate in sign starting with $D_1<0$.
:::

The first way tells you more, but the second needs no high-degree equation, which makes it very handy for matrices of order $3$ and above. It is also why the condition for a minimum of a function of two variables reads $A>0$ and $AC-B^2>0$, as you saw earlier: that is Sylvester's criterion for the matrix of second derivatives.

:::example The energy of a system of springs
Three masses are joined in a chain by four identical springs between two walls. When the masses are displaced from equilibrium by $x_1$, $x_2$, $x_3$, the potential energy of the system is proportional to
$$E=x_1^2+(x_2-x_1)^2+(x_3-x_2)^2+x_3^2.$$
Show that $E$ is positive definite, meaning that the equilibrium is stable.

**Solution.** Expanding gives $E=2x_1^2+2x_2^2+2x_3^2-2x_1x_2-2x_2x_3$, with matrix
$$B=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}.$$
The leading principal minors are
$$D_1=2,\qquad D_2=4-1=3,\qquad D_3=\det B=2\cdot3-(-1)(-2)+0=4.$$
All three are positive, so by Sylvester, $E$ is positive definite.

Therefore every non-zero displacement increases the potential energy, and the system always tends to return to equilibrium. You can also see this directly from the formula, since $E$ is a sum of four squares that are all $0$ only when $x_1=x_2=x_3=0$; but for larger systems, Sylvester's criterion is the practical test.
:::

## Identifying conics and the maximum on a sphere

After an orthogonal change of variables, the curve $q(x,y)=c$ with $c>0$ has equation $\lambda_1u^2+\lambda_2v^2=c$. If both eigenvalues are positive it is an **ellipse**, with semi-axes $\sqrt{c/\lambda_1}$ and $\sqrt{c/\lambda_2}$ along the eigenvectors; if the eigenvalues have opposite signs it is a **hyperbola**.

Another very useful consequence: on the unit sphere $\|x\|=1$, a quadratic form attains its largest value, equal to the **largest eigenvalue**, and its smallest value, equal to the **smallest eigenvalue**, at the corresponding unit eigenvectors. The reason: in the new variables $q=\sum\lambda_iy_i^2$ with $\sum y_i^2=1$, so $q$ lies between $\lambda_{\min}$ and $\lambda_{\max}$.

:::example Identifying a conic
Identify the curve $5x^2+4xy+2y^2=6$ and find its axes.

**Solution.** The matrix is $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$, with $\operatorname{tr}A=7$ and $\det A=6$, so the eigenvalues are $1$ and $6$.

For $\lambda=1$: $4x+2y=0$, eigenvector $(1, -2)$. For $\lambda=6$: $-x+2y=0$, eigenvector $(2, 1)$.

In new axes along these two directions, the equation becomes
$$u^2+6v^2=6\iff\frac{u^2}6+\frac{v^2}1=1.$$

Therefore the curve is an ellipse with semi-major axis $\sqrt6$ along the direction $(1, -2)$ and semi-minor axis $1$ along the direction $(2, 1)$. Without drawing anything, we already know exactly how the ellipse is tilted and how big it is.
:::

:::warning Common slips
- **Not halving the coefficient of $x_ix_j$** when forming the matrix.
- **Forgetting to normalise the eigenvectors**, so that $Q$ is not orthogonal and the change of variables distorts shapes.
- **Using Sylvester's criterion to conclude "semi-definite"** when some $D_k=0$. That case needs the eigenvalues.
- **Concluding negative definite when every $D_k<0$.** The correct condition is alternating signs: $D_1<0$, $D_2>0$, $D_3<0$, …
:::

## Common exam question types

Quadratic forms are often the last question on a Linear Algebra exam. There are two ways to reach a canonical form: an orthogonal change of variables (using eigenvalues, which preserves the geometric shape) and Lagrange's method (completing squares, faster but it distorts the shape). The question usually says which to use, so read it carefully.

| Type | How to spot it | What to do |
|---|---|---|
| Writing the matrix | "the matrix of $q$" | coefficients of $x_i^2$ on the diagonal; the coefficient of $x_ix_j$ is **halved** between the two symmetric positions |
| Canonical form by an orthogonal change | "orthogonal change of variables" | find the eigenvalues and orthonormal eigenvectors; $q=\sum\lambda_iy_i^2$ |
| Canonical form by Lagrange | "Lagrange's method", "complete the square" | gather every term containing $x_1$ into one square, then repeat with the next variable |
| No square terms | only $xy$, $yz$, $zx$ | substitute $x=u+v$, $y=u-v$ to create squares, then use Lagrange |
| Sign, parameters | "positive definite", "find $m$" | Sylvester's criterion: all leading principal minors are positive |
| Identifying a conic or quadric | an equation $q(x)=c$ | reduce $q$ orthogonally and read off an ellipse, hyperbola, ... |

:::example Lagrange's method (exam style)
Use Lagrange's method to reduce $q=x^2+2y^2+3z^2+2xy+4yz$ to canonical form and determine the sign of $q$.

**Solution.** Gather the terms containing $x$: $x^2+2xy=(x+y)^2-y^2$. Hence
$$q=(x+y)^2+y^2+4yz+3z^2.$$
Next gather the terms containing $y$: $y^2+4yz=(y+2z)^2-4z^2$, so
$$q=(x+y)^2+(y+2z)^2-z^2.$$
With $u=x+y$, $v=y+2z$, $w=z$ (an invertible change, triangular with $1$s on the diagonal), the canonical form is $q=u^2+v^2-w^2$.

There are both positive and negative coefficients, so $q$ is indefinite. For example, taking $u=v=0$, $w=1$, that is $z=1$, $y=-2$, $x=2$, gives $q(2, -2, 1)=-1<0$, while $q(1, 0, 0)=1>0$.
:::

:::example A quadratic form with no square terms (exam style)
Reduce $q=2xy+2yz+2zx$ to canonical form.

**Solution.** There is no square term to start from, so we create some with $x=u+v$, $y=u-v$, $z=z$:
$$q=2(u^2-v^2)+2(u-v)z+2(u+v)z=2u^2-2v^2+4uz.$$
Complete the square in $u$: $2u^2+4uz=2(u+z)^2-2z^2$. Hence
$$q=2(u+z)^2-2v^2-2z^2.$$
The canonical form has one positive and two negative coefficients. Check with eigenvalues: the matrix $\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$ has eigenvalues $2$, $-1$, $-1$, again one positive and two negative. By Sylvester's law of inertia, the numbers of positive and negative coefficients do not depend on how you reach the canonical form, even though the coefficients themselves may differ.
:::

## Key terms

:::terms
- quadratic form | dạng toàn phương
- symmetric matrix | ma trận đối xứng
- orthogonal diagonalisation | chéo hoá trực giao
- canonical form | dạng chính tắc
- positive definite | xác định dương
- negative definite | xác định âm
- indefinite | không xác định
- Sylvester's criterion | tiêu chuẩn Sylvester
:::

## Summary

- $q=x^TAx$ with $A$ symmetric; off-diagonal entries are half the cross coefficients.
- A symmetric matrix can be orthogonally diagonalised: $A=QDQ^T$.
- With $x=Qy$: $q=\sum\lambda_iy_i^2$.
- Positive definite when every eigenvalue is positive, or when every $D_k>0$.
- On $\|x\|=1$: $\lambda_{\min}\leq q\leq\lambda_{\max}$.

## Practice

After forming the matrix, multiply $x^TAx$ back out at a simple vector such as $(1, 1)$ and compare with the value of $q$. This test catches a forgotten halving straight away.

:::exercise
Write the matrix of $q=x^2-6xy+5y^2$ and compute $q(1, 1)$ in two ways.

::hint
**What you need:** the off-diagonal entries are half the coefficient of $xy$.

**Steps:**
1. Form $A$.
2. Compute $q(1, 1)$ directly and as $x^TAx$.

::solution
We have $A=\begin{pmatrix}1&-3\\-3&5\end{pmatrix}$. Directly: $q(1, 1)=1-6+5=0$. With the matrix: $A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}-2\\2\end{pmatrix}$, and multiplying by $(1\ 1)$ gives $-2+2=0$.

**Answer.** $A=\begin{pmatrix}1&-3\\-3&5\end{pmatrix}$; $q(1, 1)=0$.
:::

:::exercise
Bring $q=2x^2+2xy+2y^2$ to canonical form by an orthogonal change of variables.

::hint
**What you need:** the columns of $Q$ are the normalised eigenvectors.

**Steps:**
1. Find the eigenvalues of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
2. Find eigenvectors, normalise, form $Q$.

::solution
The matrix has $\operatorname{tr}=4$ and $\det=3$, so the eigenvalues are $1$ and $3$. Unit eigenvectors: $\frac1{\sqrt2}(1, -1)$ for $\lambda=1$ and $\frac1{\sqrt2}(1, 1)$ for $\lambda=3$.

With $Q=\frac1{\sqrt2}\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ and $x=Qy$, we get $q=y_1^2+3y_2^2$.

**Answer.** $q=y_1^2+3y_2^2$ with $x=\frac{y_1+y_2}{\sqrt2}$, $y=\frac{-y_1+y_2}{\sqrt2}$.
:::

:::exercise
Decide the sign of the quadratic form $q=x^2+4xy+y^2$, and give a point where $q<0$.

::hint
**What you need:** eigenvalues of opposite signs mean the form is indefinite.

**Steps:**
1. Find the eigenvalues of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$.
2. Try the eigenvector for the negative eigenvalue.

::solution
The matrix has $\operatorname{tr}=2$ and $\det=-3$, so the eigenvalues are $3$ and $-1$, of opposite signs. So $q$ is indefinite. The eigenvector for $-1$ is $(1, -1)$, and $q(1, -1)=1-4+1=-2<0$; whereas $q(1, 1)=6>0$.

**Answer.** Indefinite; for example $q(1, -1)=-2$.
:::

:::exercise
Find $m$ such that the quadratic form $q=x^2+2y^2+mz^2+2xy+2yz$ is positive definite.

::hint
**What you need:** Sylvester's criterion.

**Steps:**
1. Form the matrix $A$.
2. Compute $D_1$, $D_2$, $D_3$ and make them positive.

::solution
The matrix is $A=\begin{pmatrix}1&1&0\\1&2&1\\0&1&m\end{pmatrix}$. We have $D_1=1>0$, $D_2=2-1=1>0$ and
$$D_3=\det A=1(2m-1)-1(m-0)+0=m-1.$$
So $q$ is positive definite if and only if $m>1$.

**Answer.** $m>1$.
:::

:::exercise
Prove that if $A$ is symmetric, $Av_1=\lambda_1v_1$ and $Av_2=\lambda_2v_2$ with $\lambda_1\neq\lambda_2$, then $v_1$ is orthogonal to $v_2$.

::hint
**What you need:** for symmetric $A$, $\langle Au,v\rangle=\langle u,Av\rangle$, because $(Au)^Tv=u^TA^Tv=u^TAv$.

**Steps:**
1. Compute $\langle Av_1,v_2\rangle$ in two ways.
2. Deduce $(\lambda_1-\lambda_2)\langle v_1,v_2\rangle=0$.

::solution
We have $\langle Av_1,v_2\rangle=\lambda_1\langle v_1,v_2\rangle$. On the other hand, since $A$ is symmetric, $\langle Av_1,v_2\rangle=\langle v_1,Av_2\rangle=\lambda_2\langle v_1,v_2\rangle$. Subtracting gives $(\lambda_1-\lambda_2)\langle v_1,v_2\rangle=0$, and since $\lambda_1\neq\lambda_2$, $\langle v_1,v_2\rangle=0$.

**Answer.** Proved.
:::

:::exercise
Find the largest and smallest values of $q=7x^2+4xy+4y^2$ on the circle $x^2+y^2=1$, and the points where they occur.

::hint
**What you need:** on the unit circle, $\lambda_{\min}\leq q\leq\lambda_{\max}$, attained at unit eigenvectors.

**Steps:**
1. Find the eigenvalues of $\begin{pmatrix}7&2\\2&4\end{pmatrix}$.
2. Find unit eigenvectors.

::solution
The matrix has $\operatorname{tr}=11$ and $\det=28-4=24$, so the eigenvalues are $8$ and $3$.

For $\lambda=8$: $-x+2y=0$, unit eigenvectors $\pm\frac1{\sqrt5}(2, 1)$. For $\lambda=3$: $4x+2y=0$, unit eigenvectors $\pm\frac1{\sqrt5}(1, -2)$.

Check at $\frac1{\sqrt5}(2, 1)$: $q=\frac{28+8+4}5=8$.

**Answer.** Largest $8$ at $\pm\frac1{\sqrt5}(2, 1)$; smallest $3$ at $\pm\frac1{\sqrt5}(1, -2)$.
:::

:::exercise
Use Lagrange's method to reduce $q=x^2+4xy+5y^2$ to canonical form and determine its sign.

::hint
**What you need:** complete the square in $x$.

**Steps:**
1. Write $x^2+4xy=(x+2y)^2-4y^2$.
2. Collect what is left in $y$.

::solution
$$q=(x+2y)^2-4y^2+5y^2=(x+2y)^2+y^2.$$
With $u=x+2y$ and $v=y$: $q=u^2+v^2$. Both coefficients are positive, so $q$ is positive definite ($q=0$ only when $u=v=0$, that is $x=y=0$).

**Answer.** $q=u^2+v^2$, positive definite.
:::

:::exercise
Find $m$ such that $q=x^2+y^2+z^2+2mxy$ is positive definite.

::hint
**What you need:** Sylvester's criterion.

**Steps:**
1. Write the matrix of $q$ (the coefficient $2m$ of $xy$ is halved).
2. Require all three leading principal minors to be positive.

::solution
The matrix is $A=\begin{pmatrix}1&m&0\\m&1&0\\0&0&1\end{pmatrix}$. The leading principal minors are $\Delta_1=1>0$, $\Delta_2=1-m^2$, $\Delta_3=\det A=1-m^2$. We need $1-m^2>0$.

**Answer.** $-1<m<1$.
:::

:::exercise Applied
The shoreline of an artificial lake is described by the equation $5x^2-6xy+5y^2=8$, where one unit on each axis is $10$ m. Identify the shape of the lake, find the lengths of its major and minor axes (in metres) and the area of its surface.

::hint
**What you need:** the ellipse $\frac{u^2}{a^2}+\frac{v^2}{b^2}=1$ has major axis $2a$, minor axis $2b$ and area $\pi ab$.

**Steps:**
1. Find the eigenvalues and eigenvectors of $\begin{pmatrix}5&-3\\-3&5\end{pmatrix}$.
2. Write the equation in the new axes, then convert units.

::solution
The matrix has $\operatorname{tr}=10$ and $\det=25-9=16$, so the eigenvalues are $2$ and $8$, with eigenvectors $(1, 1)$ and $(1, -1)$.

In the new axes the equation is $2u^2+8v^2=8$, that is $\frac{u^2}4+\frac{v^2}1=1$. This is an ellipse with $a=2$ and $b=1$ (units of $10$ m), with its major axis along the line $y=x$.

The major axis is $2a=4$ units, that is $40$ m; the minor axis is $2b=2$ units, that is $20$ m. The area is $\pi ab=2\pi$ square units, and each square unit is $100$ m$^2$, so about $200\pi\approx628$ m$^2$.

Therefore the lake is an ellipse lying diagonally along $y=x$, $40$ m long and $20$ m wide, with an area of about $628$ m$^2$.

**Answer.** An ellipse; major axis $40$ m, minor axis $20$ m; area $\approx628$ m$^2$.
:::

:::exercise Challenge
Use the spectral theorem to prove that a symmetric matrix $A$ is positive definite if and only if all its eigenvalues are positive.

::hint
**What you need:** $A=QDQ^T$ with $Q$ orthogonal, and $x\neq0$ if and only if $y=Q^Tx\neq0$.

**Steps:**
1. Write $x^TAx=y^TDy=\sum\lambda_iy_i^2$.
2. Prove both directions.

::solution
Write $A=QDQ^T$ and let $y=Q^Tx$. Since $Q$ is invertible, $x\neq0$ if and only if $y\neq0$. We have
$$x^TAx=x^TQDQ^Tx=y^TDy=\lambda_1y_1^2+\dots+\lambda_ny_n^2.$$

If every $\lambda_i>0$ then for $y\neq0$ the sum is a sum of non-negative numbers with at least one positive term, so $x^TAx>0$. Conversely, if $A$ is positive definite, take $x=v_i$, a unit eigenvector for $\lambda_i$: $v_i^TAv_i=\lambda_i\|v_i\|^2=\lambda_i$, which must be positive.

Therefore the two conditions are equivalent. The proof shows that the canonical form is a faithful "mirror" of every sign property of the quadratic form.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The symmetric matrix of the quadratic form $q=x^2+6xy-2y^2$ is
A. $\begin{pmatrix}1&6\\6&-2\end{pmatrix}$.
B. $\begin{pmatrix}1&6\\0&-2\end{pmatrix}$.
C. $\begin{pmatrix}1&3\\3&-2\end{pmatrix}$.
D. $\begin{pmatrix}1&-3\\-3&-2\end{pmatrix}$.
::key C
The coefficient of $xy$ is $6$; halving gives $3$ in both symmetric positions.

::mc TH
A symmetric $2\times2$ matrix $A$ has eigenvalues $3$ and $-1$. The canonical form of $q=x^TAx$ is
A. $3y_1^2+y_2^2$.
B. $2y_1^2$.
C. $-3y_1^2+y_2^2$.
D. $3y_1^2-y_2^2$.
::key D
The coefficients of the canonical form are the eigenvalues.

::mc TH
The quadratic form with matrix $\begin{pmatrix}2&1\\1&m\end{pmatrix}$ is positive definite if and only if
A. $m>0$.
B. $m>\frac12$.
C. $m>2$.
D. $m>1$.
::key B
$D_1=2>0$ and $D_2=2m-1>0$.

::mc VD
The largest value of $q=3x^2+2xy+3y^2$ on the circle $x^2+y^2=1$ is
A. $4$.
B. $3$.
C. $6$.
D. $8$.
::key A
The eigenvalues of $\begin{pmatrix}3&1\\1&3\end{pmatrix}$ are $2$ and $4$; the largest value is the largest eigenvalue.

::tf NB TH TH VD
Let $B=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$ and $q=x^TBx$. Decide whether each statement is true or false:
a) $B$ is symmetric.
b) The leading principal minors of $B$ are $2$, $3$, $4$.
c) $q(1, 1, 1)=6$.
d) $B$ has a negative eigenvalue.
::key T T F F
a) True. b) True. c) False: $q(1, 1, 1)=6-2-2=2$. d) False: $B$ is positive definite, so every eigenvalue is positive.

::sa TH
Find the value of $q=x^2-6xy+5y^2$ at $(2, 1)$.
::key -3
$4-12+5=-3$.

::sa VD
A machine part has an elliptical cross-section $2x^2+2xy+2y^2=3$ (units in cm). Find the area of the cross-section in cm$^2$, rounded to two decimal places.
::key 5.44
The eigenvalues $1$ and $3$ give $\frac{u^2}3+v^2=1$, so the area is $\pi\sqrt3\approx5.44$ cm$^2$.
:::
