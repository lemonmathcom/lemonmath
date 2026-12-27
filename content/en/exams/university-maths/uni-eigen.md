---
title: Eigenvalues, eigenvectors and diagonalisation
description: Eigenvalues and eigenvectors, the characteristic polynomial, when a matrix is diagonalisable, matrix powers and the steady state of a Markov process.
minutes: 60
---

:::goals
- Understand eigenvectors as directions that a matrix only stretches, without turning them.
- Find eigenvalues from the characteristic polynomial and find the corresponding eigenvectors.
- Know when a matrix is diagonalisable and write $A=PDP^{-1}$.
- Use diagonalisation to compute $A^n$ and find the steady state of a repeated process.
:::

Most vectors are both stretched and turned by a matrix. Yet there are usually a few special directions where the matrix only multiplies a vector by a number, as if it were stretching along a fixed axis. Those directions are the **eigenvectors**, and the stretch factors are the **eigenvalues**. Once you know them, you understand a matrix at the deepest level: what it does, in which directions, and how strongly.

This is the part of Linear Algebra that other subjects use most. Search engines ranking web pages, vibrations of a bridge, and the long-term pattern of the weather or of market share all come down to finding eigenvalues. In this lesson you will see a calculation that looks very heavy, $A^{100}$, become light once $A$ has been diagonalised.

:::note Where this sits in a syllabus
This matches the section on eigenvalues, eigenvectors and diagonalisation at the end of chapter 4 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Eigenvalues and eigenvectors

:::definition Eigenvalue, eigenvector
Let $A$ be a square matrix of order $n$. A number $\lambda$ is an **eigenvalue** of $A$ if there is a vector $v\neq0$ with
$$Av=\lambda v.$$
Then $v$ is an **eigenvector** for $\lambda$. The eigenvectors for $\lambda$ together with the zero vector form the **eigenspace** $E_\lambda$, which is exactly the solution space of $(A-\lambda I)X=0$.
:::

The condition $v\neq0$ matters, because $A0=\lambda0$ holds for every $\lambda$. Geometrically, $Av$ lies on the same line as $v$: if $\lambda>1$ then $v$ is lengthened, if $0<\lambda<1$ it is shortened, if $\lambda<0$ it is flipped, and if $\lambda=0$ it is squashed to the origin. A non-zero multiple of an eigenvector is still an eigenvector, so we usually need just one representative vector for each direction.

## The characteristic polynomial

:::theorem The characteristic equation
A number $\lambda$ is an eigenvalue of $A$ if and only if
$$\det(A-\lambda I)=0.$$
The left-hand side is a polynomial of degree $n$ in $\lambda$, the **characteristic polynomial** of $A$. For a $2\times2$ matrix it is $\lambda^2-(\operatorname{tr}A)\lambda+\det A$, where $\operatorname{tr}A$ is the sum of the entries on the main diagonal.
:::

The reason: the system $(A-\lambda I)X=0$ has a non-zero solution exactly when its coefficient matrix is singular. This gives a two-step method: solve the characteristic equation to get the eigenvalues, then for each eigenvalue solve the homogeneous system to get eigenvectors. Two handy checks: the sum of the eigenvalues (with multiplicity) equals $\operatorname{tr}A$, and their product equals $\det A$. For a triangular matrix, the eigenvalues are just the diagonal entries.

:::example Finding eigenvalues and eigenvectors
Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.

**Solution.** We have $\operatorname{tr}A=7$ and $\det A=12-2=10$, so the characteristic equation is
$$\lambda^2-7\lambda+10=0\iff\lambda=2\ \text{or}\ \lambda=5.$$

For $\lambda=2$: $A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$, and the system gives $2x+y=0$. Taking $x=1$ gives $v_1=(1, -2)$.

For $\lambda=5$: $A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$, and the system gives $x=y$. Take $v_2=(1, 1)$.

Check: $Av_1=(4-2,2-6)=(2, -4)=2v_1$ and $Av_2=(5, 5)=5v_2$. The sum of the eigenvalues is $2+5=7=\operatorname{tr}A$ and the product is $10=\det A$.

Therefore $A$ has eigenvalue $2$ with eigenvector $(1, -2)$, and eigenvalue $5$ with eigenvector $(1, 1)$.
:::

## Diagonalisation

:::theorem When a matrix is diagonalisable
A square matrix $A$ of order $n$ is **diagonalisable**, meaning there exist an invertible matrix $P$ and a diagonal matrix $D$ with
$$A=PDP^{-1},$$
if and only if $A$ has $n$ linearly independent eigenvectors. The columns of $P$ are those eigenvectors, and the diagonal of $D$ holds the corresponding eigenvalues, in the same order.
:::

Two cases come up often. If $A$ has $n$ distinct eigenvalues then $A$ is diagonalisable, because eigenvectors for different eigenvalues are always linearly independent. If an eigenvalue has multiplicity $k$, its eigenspace must have dimension exactly $k$; one dimension short and $A$ is not diagonalisable. Every real symmetric matrix is diagonalisable, as the next lesson will make clear.

:::example A repeated eigenvalue, still diagonalisable
Diagonalise $B=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.

**Solution.** We have $B=I+J$, where $J$ is the matrix of all $1$s. Computing directly,
$$\det(B-\lambda I)=-(\lambda-1)^2(\lambda-4),$$
so $B$ has eigenvalue $\lambda=1$ (multiplicity $2$) and $\lambda=4$.

For $\lambda=1$: $B-I=J$, so the system reduces to the single equation $x+y+z=0$, whose solution space is $2$-dimensional with basis $(-1, 1, 0)$, $(-1, 0, 1)$.

For $\lambda=4$: $B-4I=\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$, whose solutions are $x=y=z$, giving the eigenvector $(1, 1, 1)$.

The three eigenvectors are linearly independent, so
$$P=\begin{pmatrix}-1&-1&1\\1&0&1\\0&1&1\end{pmatrix},\qquad D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&4\end{pmatrix},\qquad B=PDP^{-1}.$$
Check: the sum of the eigenvalues is $1+1+4=6=\operatorname{tr}B$.

Therefore $B$ is diagonalisable despite the repeated eigenvalue, because the eigenspace for the eigenvalue of multiplicity $2$ has the full $2$ dimensions.
:::

:::example A matrix that is not diagonalisable
Show that $C=\begin{pmatrix}2&1&0\\0&3&1\\0&0&2\end{pmatrix}$ is not diagonalisable.

**Solution.** $C$ is upper triangular, so its eigenvalues are the diagonal entries: $\lambda=2$ (multiplicity $2$) and $\lambda=3$.

For $\lambda=2$: $C-2I=\begin{pmatrix}0&1&0\\0&1&1\\0&0&0\end{pmatrix}$ has rank $2$, so the eigenspace $E_2$ has only $3-2=1$ dimension, spanned by $(1, 0, 0)$.

The eigenspaces have total dimension $1+1=2<3$, so we cannot find $3$ linearly independent eigenvectors.

Therefore $C$ is not diagonalisable. A double eigenvalue with only one eigen-direction is the warning sign to check for whenever a root is repeated.
:::

## Matrix powers and repeated processes

When $A=PDP^{-1}$, the factors $P^{-1}P$ in the middle cancel:
$$A^n=PD^nP^{-1},\qquad D^n=\operatorname{diag}(\lambda_1^n,\dots,\lambda_n^n).$$
So instead of multiplying $A$ by itself $n$ times, we only raise the eigenvalues to the power $n$. This also reveals the long-term behaviour: the component for the eigenvalue of largest absolute value eventually dominates the others.

:::example A formula for the powers
For $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ from the first example, find $A^n$.

**Solution.** From the eigenvectors $(1, -2)$ and $(1, 1)$ we take
$$P=\begin{pmatrix}1&1\\-2&1\end{pmatrix},\quad D=\begin{pmatrix}2&0\\0&5\end{pmatrix},\quad P^{-1}=\frac13\begin{pmatrix}1&-1\\2&1\end{pmatrix}.$$
Then
$$A^n=PD^nP^{-1}=\frac13\begin{pmatrix}2^n+2\cdot5^n&5^n-2^n\\2\cdot5^n-2\cdot2^n&2\cdot2^n+5^n\end{pmatrix}.$$
Check with $n=1$: the top-left entry is $\frac13(2+10)=4$, which is correct.

Therefore $A^n$ is given by the formula above. For large $n$, $A^n\approx\frac{5^n}{3}\begin{pmatrix}2&1\\2&1\end{pmatrix}$, so every column points almost along the eigenvector $(1, 1)$ of the largest eigenvalue.
:::

:::example Long-term weather
In a certain region, if today is sunny then tomorrow is sunny with probability $0.8$ and rainy with probability $0.2$; if today is rainy then tomorrow is sunny with probability $0.4$ and rainy with probability $0.6$. In the long run, roughly what fraction of days are sunny?

**Solution.** Let $x_k=(s_k,r_k)$ be the probabilities of sun and rain on day $k$. Then $x_{k+1}=Mx_k$ with
$$M=\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}.$$
We have $\operatorname{tr}M=1.4$ and $\det M=0.48-0.08=0.4$, so the eigenvalues are the roots of $\lambda^2-1.4\lambda+0.4=0$, namely $\lambda=1$ and $\lambda=0.4$.

For $\lambda=1$: the system $(M-I)X=0$ gives $-0.2s+0.4r=0$, so $s=2r$ and an eigenvector is $(2, 1)$. Scaling so the entries add to $1$ gives $\left(\frac23,\frac13\right)$.

Since $0.4^k\to0$, the component for the eigenvalue $0.4$ dies away, and $x_k$ tends to $\left(\frac23,\frac13\right)$ whether the first day was sunny or rainy.

Therefore in the long run about $\frac23$ of the days are sunny. This method, finding the eigenvector for eigenvalue $1$, is also the core idea of the page-ranking algorithm that search engines once used.
:::

:::warning Common slips
- **Accepting $v=0$ as an eigenvector.** An eigenvector must be non-zero.
- **Mismatching the order of $P$ and $D$.** Column $j$ of $P$ must belong to the $j$-th diagonal entry of $D$.
- **Concluding diagonalisable just because the eigenvalues were found.** With a repeated eigenvalue, check the dimension of its eigenspace.
- **Writing $A^n=P^nD^nP^{-n}$.** The correct formula is $A^n=PD^nP^{-1}$.
:::

## Common exam question types

Eigenvalues and diagonalisation appear on almost every Linear Algebra final, usually as the question worth the most marks. Keep one principle in mind: an $n\times n$ matrix $A$ is diagonalisable if and only if the dimensions of its eigenspaces add up to $n$, that is, each eigenvalue of multiplicity $k$ must have $k$ independent eigenvectors.

| Type | How to spot it | What to do |
|---|---|---|
| Eigenvalues and eigenvectors | a numerical matrix | solve $\det(A-\lambda I)=0$, then for each $\lambda$ solve $(A-\lambda I)x=0$ |
| Diagonalisation | "diagonalise $A$", "find $P$ with $P^{-1}AP$ diagonal" | $P$ has the eigenvectors as columns, $D$ the eigenvalues in the same column order |
| A parameter | "find $m$ for which $A$ is diagonalisable" | for an eigenvalue of multiplicity $k$, require $r(A-\lambda I)=n-k$ |
| Computing $A^n$ | a high power | $A^n=PD^nP^{-1}$ |
| Eigenvalues of an expression in $A$ | "given the eigenvalues of $A$, find $\det(\dots)$" | the eigenvalues of $f(A)$ are $f(\lambda)$; $\det A$ is their product and $\operatorname{tr}A$ their sum |
| Proving a property | "$A^2=A$", "$A$ invertible" | take $Ax=\lambda x$ with $x\neq0$, then apply $A$ to both sides again |

:::example Finding a parameter for diagonalisability (exam style)
Let $A=\begin{pmatrix}1&0&0\\m&1&0\\1&0&2\end{pmatrix}$. Find $m$ for which $A$ is diagonalisable, and diagonalise $A$ for that $m$.

**Solution.** $A$ is lower triangular, so its eigenvalues are the diagonal entries: $\lambda=1$ (multiplicity $2$) and $\lambda=2$ (multiplicity $1$).

For $\lambda=1$:
$$A-I=\begin{pmatrix}0&0&0\\m&0&0\\1&0&1\end{pmatrix}.$$
If $m\neq0$, the last two rows are independent, so $r(A-I)=2$ and the eigenspace has dimension $3-2=1<2$: $A$ is not diagonalisable. If $m=0$, $r(A-I)=1$ and the eigenspace has dimension $2$, which is enough.

For $m=0$: the eigenspace for $\lambda=1$ is spanned by $(0, 1, 0)$ and $(-1, 0, 1)$; for $\lambda=2$ by $(0, 0, 1)$. Hence
$$P=\begin{pmatrix}0&-1&0\\1&0&0\\0&1&1\end{pmatrix},\qquad P^{-1}AP=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}.$$
So $A$ is diagonalisable if and only if $m=0$. The lesson: when an eigenvalue is repeated, do not jump to a conclusion; count the dimension of its eigenspace.
:::

:::example Eigenvalues of an expression in $A$ (exam style)
A $3\times3$ matrix $A$ has eigenvalues $1$, $2$, $-1$. Find $\det\left(A^2+A+I\right)$ and $\operatorname{tr}\left(A^{-1}\right)$.

**Solution.** If $Ax=\lambda x$, then $(A^2+A+I)x=(\lambda^2+\lambda+1)x$, so the eigenvalues of $A^2+A+I$ are $\lambda^2+\lambda+1$, namely $3$, $7$, $1$. The determinant is the product of the eigenvalues:
$$\det\left(A^2+A+I\right)=3\cdot7\cdot1=21.$$
$A$ has no eigenvalue $0$, so it is invertible, and the eigenvalues of $A^{-1}$ are $1$, $\frac12$, $-1$. The trace is their sum:
$$\operatorname{tr}\left(A^{-1}\right)=1+\frac12-1=\frac12.$$
The two quantities are $21$ and $\frac12$, found without knowing a single entry of $A$. This is the power of eigenvalues: they capture what does not depend on the choice of basis.
:::

## Key terms

:::terms
- eigenvalue | trị riêng
- eigenvector | vectơ riêng
- eigenspace | không gian riêng
- characteristic polynomial | đa thức đặc trưng
- trace | vết của ma trận
- diagonalisation | chéo hoá
- diagonal matrix | ma trận chéo
- steady state | trạng thái ổn định
:::

## Summary

- $Av=\lambda v$ with $v\neq0$; eigenvalues are the roots of $\det(A-\lambda I)=0$.
- Eigenvectors for $\lambda$: the non-zero solutions of $(A-\lambda I)X=0$.
- The eigenvalues add up to $\operatorname{tr}A$ and multiply to $\det A$.
- Diagonalisable when there are $n$ independent eigenvectors; $A=PDP^{-1}$.
- $A^n=PD^nP^{-1}$; the largest eigenvalue decides the long-term behaviour.

## Practice

After finding an eigenvector, multiply it by the matrix to check. This test takes a few seconds and catches almost every arithmetic slip.

:::exercise
Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$.

::hint
**What you need:** the characteristic equation of a $2\times2$ matrix is $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.

**Steps:**
1. Compute $\operatorname{tr}A$ and $\det A$.
2. For each eigenvalue, solve $(A-\lambda I)X=0$.

::solution
We have $\operatorname{tr}A=2$ and $\det A=1-4=-3$, so $\lambda^2-2\lambda-3=0$, giving $\lambda=3$ or $\lambda=-1$.

For $\lambda=3$: $-2x+2y=0$, eigenvector $(1, 1)$. For $\lambda=-1$: $2x+2y=0$, eigenvector $(1, -1)$.

**Answer.** $\lambda=3$ with $(1, 1)$; $\lambda=-1$ with $(1, -1)$.
:::

:::exercise
A $2\times2$ matrix $A$ has $\operatorname{tr}A=7$ and $\det A=10$. Find its eigenvalues and say whether $A$ is diagonalisable.

::hint
**What you need:** the eigenvalues add up to the trace and multiply to the determinant.

**Steps:**
1. Form the equation $\lambda^2-7\lambda+10=0$.
2. Check whether the two eigenvalues are distinct.

::solution
The eigenvalues are the roots of $\lambda^2-7\lambda+10=0$, namely $\lambda=2$ and $\lambda=5$. They are distinct, so $A$ has two linearly independent eigenvectors and is therefore diagonalisable.

**Answer.** $2$ and $5$; diagonalisable.
:::

:::exercise
Diagonalise $E=\begin{pmatrix}3&1\\0&2\end{pmatrix}$ and find $E^n$.

::hint
**What you need:** a triangular matrix has its diagonal entries as eigenvalues; $E^n=PD^nP^{-1}$.

**Steps:**
1. Find eigenvectors for $\lambda=3$ and $\lambda=2$.
2. Form $P$, $D$, $P^{-1}$ and multiply.

::solution
The eigenvalues are $3$ and $2$. For $\lambda=3$: $E-3I=\begin{pmatrix}0&1\\0&-1\end{pmatrix}$ gives $y=0$, eigenvector $(1, 0)$. For $\lambda=2$: $E-2I=\begin{pmatrix}1&1\\0&0\end{pmatrix}$ gives $x=-y$, eigenvector $(-1, 1)$.

Take $P=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$, $D=\begin{pmatrix}3&0\\0&2\end{pmatrix}$, $P^{-1}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Then
$$E^n=PD^nP^{-1}=\begin{pmatrix}3^n&3^n-2^n\\0&2^n\end{pmatrix}.$$
Check with $n=1$: this gives exactly $E$.

**Answer.** $E=PDP^{-1}$ as above; $E^n=\begin{pmatrix}3^n&3^n-2^n\\0&2^n\end{pmatrix}$.
:::

:::exercise
Find the eigenvalues of $T=\begin{pmatrix}1&4&7\\0&2&5\\0&0&3\end{pmatrix}$ and say whether $T$ is diagonalisable, without finding eigenvectors.

::hint
**What you need:** a triangular matrix has its eigenvalues on the diagonal; $n$ distinct eigenvalues guarantee diagonalisability.

**Steps:**
1. Read off the diagonal entries.
2. Compare them.

::solution
$T$ is upper triangular, so $\det(T-\lambda I)=(1-\lambda)(2-\lambda)(3-\lambda)$ and the eigenvalues are $1$, $2$, $3$. The three eigenvalues are distinct, so $T$ has three linearly independent eigenvectors and is diagonalisable.

**Answer.** Eigenvalues $1$, $2$, $3$; diagonalisable.
:::

:::exercise
Prove that if $A$ is invertible and $\lambda$ is an eigenvalue of $A$, then $\lambda\neq0$ and $\frac1\lambda$ is an eigenvalue of $A^{-1}$.

::hint
**What you need:** the definition $Av=\lambda v$ with $v\neq0$.

**Steps:**
1. Suppose $\lambda=0$ and find a contradiction.
2. Multiply both sides of $Av=\lambda v$ by $A^{-1}$.

::solution
If $\lambda=0$ then $Av=0$ with $v\neq0$, contradicting the invertibility of $A$ (then $AX=0$ has only the zero solution). So $\lambda\neq0$.

Multiplying both sides of $Av=\lambda v$ by $A^{-1}$ gives $v=\lambda A^{-1}v$, that is $A^{-1}v=\frac1\lambda v$ with $v\neq0$. So $\frac1\lambda$ is an eigenvalue of $A^{-1}$, with the same eigenvector $v$.

**Answer.** Proved.
:::

:::exercise
Let $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$. Find its eigenvalues and eigenspace, and explain why $A$ is not diagonalisable.

::hint
**What you need:** diagonalisable if and only if there are $n$ linearly independent eigenvectors.

**Steps:**
1. Read the eigenvalues from the diagonal.
2. Find the rank of $A-3I$ to get the dimension of the eigenspace.

::solution
$A$ is triangular, so it has a single eigenvalue $\lambda=3$ (multiplicity $2$). We have $A-3I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ of rank $1$, and the system gives $y=0$, so $E_3$ is spanned by $(1, 0)$ and has dimension $1$.

We need $2$ independent eigenvectors but there is only one eigen-direction, so $A$ is not diagonalisable. Geometrically, $A$ is a shear combined with an enlargement, which keeps only the direction of the $x$-axis.

**Answer.** $\lambda=3$; $E_3$ is spanned by $(1, 0)$; not diagonalisable because an independent eigenvector is missing.
:::

:::exercise
Find the eigenvalues and eigenvectors of $A=\begin{pmatrix}0&1\\-2&3\end{pmatrix}$.

::hint
**What you need:** the characteristic equation of a $2\times2$ matrix is $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.

**Steps:**
1. Compute $\operatorname{tr}A$ and $\det A$ and solve the characteristic equation.
2. For each eigenvalue, solve $(A-\lambda I)x=0$.

::solution
$\operatorname{tr}A=3$ and $\det A=2$, so $\lambda^2-3\lambda+2=0$, giving $\lambda_1=1$, $\lambda_2=2$.

For $\lambda=1$: $A-I=\begin{pmatrix}-1&1\\-2&2\end{pmatrix}$ gives $x=y$, eigenvector $(1, 1)$.

For $\lambda=2$: $A-2I=\begin{pmatrix}-2&1\\-2&1\end{pmatrix}$ gives $y=2x$, eigenvector $(1, 2)$.

**Answer.** $\lambda=1$ with eigenvectors $t(1, 1)$; $\lambda=2$ with eigenvectors $t(1, 2)$, $t\neq0$.
:::

:::exercise
A square matrix $A$ satisfies $A^2=A$ (it is called idempotent). Prove that every eigenvalue of $A$ is $0$ or $1$.

::hint
**What you need:** if $Ax=\lambda x$ then $A^2x=\lambda^2x$; an eigenvector is non-zero.

**Steps:**
1. Take an eigenvector $x\neq0$ for $\lambda$ and compute $A^2x$ in two ways.
2. Compare to get $(\lambda^2-\lambda)x=0$.

::solution
Suppose $Ax=\lambda x$ with $x\neq0$. On one hand $A^2x=A(\lambda x)=\lambda^2x$. On the other hand $A^2x=Ax=\lambda x$. So $(\lambda^2-\lambda)x=0$, and since $x\neq0$, $\lambda^2-\lambda=0$, that is $\lambda\in\{0,1\}$. A familiar example is orthogonal projection onto a plane: vectors in the plane stay put ($\lambda=1$), and the normal vector is sent to $0$ ($\lambda=0$).

**Answer.** Proved.
:::

:::exercise Applied
A city has two mobile networks, A and B. Each month $10\%$ of A's customers switch to B and $30\%$ of B's customers switch to A; everyone else stays put. In the long run, what percentage of customers does network A have?

::hint
**What you need:** the steady state is the eigenvector for eigenvalue $1$, scaled so its entries add up to $1$.

**Steps:**
1. Form the transition matrix $M$ whose columns add up to $1$.
2. Solve $(M-I)X=0$.

::solution
Let $(a,b)$ be the shares of A and B. Then
$$M=\begin{pmatrix}0.9&0.3\\0.1&0.7\end{pmatrix}.$$
The system $(M-I)X=0$ gives $-0.1a+0.3b=0$, so $a=3b$ and an eigenvector is $(3, 1)$. Scaling gives $\left(\frac34,\frac14\right)$.

The other eigenvalue is $\operatorname{tr}M-1=0.6$, whose absolute value is less than $1$, so every starting distribution tends to this steady state.

Therefore in the long run network A has $75\%$ of the customers. Notice that the result does not depend on the starting shares, only on the switching rates.

**Answer.** $75\%$.
:::

:::exercise Challenge
The Fibonacci sequence $F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$ satisfies $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=Q^n\begin{pmatrix}1\\0\end{pmatrix}$ with $Q=\begin{pmatrix}1&1\\1&0\end{pmatrix}$. Use the eigenvalues of $Q$ to prove that $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$, where $\varphi=\frac{1+\sqrt5}2$ and $\psi=\frac{1-\sqrt5}2$.

::hint
**What you need:** if $v$ is an eigenvector for $\lambda$ then $Q^nv=\lambda^nv$.

**Steps:**
1. Show that $\varphi$ and $\psi$ are eigenvalues of $Q$ with eigenvectors $(\varphi,1)$ and $(\psi,1)$.
2. Write $(1, 0)$ as a combination of the two eigenvectors, then apply $Q^n$.

::solution
The characteristic equation is $\lambda^2-\lambda-1=0$, with roots $\varphi$ and $\psi$. Since $\varphi^2=\varphi+1$, we get $Q(\varphi,1)=(\varphi+1,\varphi)=\varphi(\varphi,1)$; similarly for $\psi$.

Since $\varphi-\psi=\sqrt5$, we have $(1, 0)=\frac1{\sqrt5}\left[(\varphi,1)-(\psi,1)\right]$. Applying $Q^n$,
$$Q^n\begin{pmatrix}1\\0\end{pmatrix}=\frac1{\sqrt5}\left[\varphi^n\begin{pmatrix}\varphi\\1\end{pmatrix}-\psi^n\begin{pmatrix}\psi\\1\end{pmatrix}\right].$$
Comparing second components gives $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$.

Since $|\psi|<1$, $\psi^n\to0$, and $\frac{F_{n+1}}{F_n}\to\varphi\approx1.618$, the golden ratio. This is a lovely example of the largest eigenvalue deciding the long-term behaviour.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
The eigenvalues of $\begin{pmatrix}2&0\\0&5\end{pmatrix}$ are
A. $0$ and $7$.
B. $2$ and $5$.
C. $10$ and $1$.
D. only $7$.
::key B
A diagonal matrix has its diagonal entries as eigenvalues.

::mc TH
A $2\times2$ matrix $A$ has $\operatorname{tr}A=5$ and $\det A=6$. Its eigenvalues are
A. $1$ and $6$.
B. $-2$ and $-3$.
C. $5$ and $6$.
D. $2$ and $3$.
::key D
The roots of $\lambda^2-5\lambda+6=0$.

::mc TH
The vector $(1, -1)$ is an eigenvector of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ for the eigenvalue
A. $-1$.
B. $1$.
C. $3$.
D. $0$.
::key A
$A(1, -1)=(-1, 1)=-1\cdot(1, -1)$.

::mc VD
A $3\times3$ matrix $A$ has eigenvalues $1$, $2$, $3$. Then $\det A^2$ equals
A. $6$.
B. $12$.
C. $36$.
D. $14$.
::key C
$\det A=1\cdot2\cdot3=6$, so $\det A^2=36$.

::tf NB TH TH VD
Let $A=\begin{pmatrix}3&1\\0&3\end{pmatrix}$. Decide whether each statement is true or false:
a) $A$ has two distinct eigenvalues.
b) $(1, 0)$ is an eigenvector of $A$.
c) $A$ is diagonalisable.
d) $\det A=9$.
::key F T F T
a) False: only $\lambda=3$ (multiplicity $2$). b) True: $A(1, 0)=(3, 0)$. c) False: the eigenspace has dimension $1$. d) True.

::sa TH
Find the largest eigenvalue of $\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
::key 6
$\lambda^2-7\lambda+6=0$ gives $\lambda=1$ or $\lambda=6$.

::sa VD
A bike-share scheme has $500$ bikes at two docks, A and B. Each day $20\%$ of the bikes at A are returned to B, and $30\%$ of the bikes at B are returned to A. In the long run, about how many bikes are at dock A?
::key 300
The eigenvector for eigenvalue $1$ of $\begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}$ is $(3, 2)$, so A has $\frac35\cdot500=300$ bikes.
:::
