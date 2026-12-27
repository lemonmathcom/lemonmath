---
title: Inverse matrices and the rank of a matrix
description: Inverse matrices, when they exist, finding them with cofactors and with Gauss–Jordan, matrix equations, the rank of a matrix and rank with a parameter.
minutes: 55
---

:::goals
- Understand the inverse matrix, the condition for it to exist, and its properties.
- Find an inverse using the adjugate matrix and using the Gauss–Jordan method.
- Solve matrix equations of the form $AX=B$ and $XA=B$.
- Find the rank of a matrix, including a matrix with a parameter, and understand what rank means.
:::

With real numbers, dividing by $a$ means multiplying by $a^{-1}=\dfrac1a$, and it only works when $a\neq0$. Matrices have a similar kind of "division": multiplying by the **inverse matrix**. But not every non-zero matrix has an inverse. The condition for one to exist, as you will see, lies in the determinant.

This lesson also introduces a number just as important as the determinant: the **rank**. While the determinant only tells you whether a square matrix is "degenerate", the rank tells you exactly how much independent information any matrix contains, square or rectangular. The two ideas go together: a square matrix of order $n$ is invertible exactly when its rank is $n$.

:::note Where this sits in a syllabus
This matches the sections on inverse matrices and the rank of a matrix in chapter 2 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## The inverse matrix

:::definition Inverse matrix
A square matrix $A$ of order $n$ is **invertible** if there is a matrix $B$ of order $n$ with $AB=BA=I_n$. Then $B$ is unique; it is called the **inverse** of $A$ and written $A^{-1}$.
:::

:::theorem When an inverse exists, and a formula
$A$ is invertible if and only if $\det A\neq0$, and then
$$A^{-1}=\frac{1}{\det A}\,C^T,$$
where $C=(A_{ij})$ is the matrix of cofactors; $C^T$ is called the **adjugate** of $A$. For order two:
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$
:::

The necessary condition is easy to see: if $AA^{-1}=I$ then $\det A\cdot\det A^{-1}=1$, so $\det A\neq0$ and $\det A^{-1}=\dfrac{1}{\det A}$. Other properties: $(AB)^{-1}=B^{-1}A^{-1}$ (the order reverses, like taking off your shoes before your socks), $\left(A^T\right)^{-1}=\left(A^{-1}\right)^T$ and $\left(A^{-1}\right)^{-1}=A$.

:::example A $2\times2$ inverse and a matrix equation
Let $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Find $A^{-1}$, then solve the equation $AX=B$.

**Solution.** We have $\det A=6-5=1$, so
$$A^{-1}=\frac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}.$$
Check: $AA^{-1}=\begin{pmatrix}6-5&-2+2\\15-15&-5+6\end{pmatrix}=I$.

Multiplying both sides of $AX=B$ on the left by $A^{-1}$:
$$X=A^{-1}B=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.$$

Therefore $X=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. Note: for $XA=B$ you must multiply on the **right**, $X=BA^{-1}$, and the result is usually different.
:::

## The Gauss–Jordan method

For matrices of order three or more, computing nine or sixteen cofactors is error-prone. A neater way is **Gauss–Jordan**: write the matrix $\left(A\mid I\right)$ and use elementary row operations to turn the left half into $I$. The right half is then $A^{-1}$. If a row of zeros appears in the left half along the way, $A$ is not invertible.

:::example A $3\times3$ inverse by Gauss–Jordan
Find the inverse of $A=\begin{pmatrix}1&2&0\\0&1&1\\1&0&1\end{pmatrix}$.

**Solution.** Start from $\left(A\mid I\right)$ and do $R_3-R_1$:
$$\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\1&0&1&0&0&1\end{array}\right)\to\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&-2&1&-1&0&1\end{array}\right).$$
Do $R_3+2R_2$, then divide row three by $3$:
$$\to\left(\begin{array}{ccc|ccc}1&2&0&1&0&0\\0&1&1&0&1&0\\0&0&1&-\frac13&\frac23&\frac13\end{array}\right).$$
Clear upwards: $R_2-R_3$, then $R_1-2R_2$:
$$\to\left(\begin{array}{ccc|ccc}1&0&0&\frac13&-\frac23&\frac23\\0&1&0&\frac13&\frac13&-\frac13\\0&0&1&-\frac13&\frac23&\frac13\end{array}\right).$$

Therefore $A^{-1}=\dfrac13\begin{pmatrix}1&-2&2\\1&1&-1\\-1&2&1\end{pmatrix}$. The factor $\dfrac13$ matches $\det A=3$, just as the adjugate formula predicts.
:::

## The rank of a matrix

:::definition Rank
The **rank** of a matrix $A$, written $r(A)$, is the highest order of a non-zero minor of $A$. An equivalent way to find it: $r(A)$ is the number of non-zero rows in any row echelon form of $A$.
:::

Elementary row operations do not change the rank, so in practice you eliminate and count. The rank is at most the number of rows and at most the number of columns; $r(A)=r\left(A^T\right)$; and for square $A$ of order $n$, $r(A)=n$ exactly when $\det A\neq0$. The meaning of rank becomes clearer in the next lesson: it is the largest number of linearly independent rows (or columns).

:::example The rank of a matrix with a parameter
Find the rank of $A=\begin{pmatrix}1&1&1&2\\1&2&3&m\\2&3&4&5\end{pmatrix}$ in terms of $m$.

**Solution.** Do $R_2-R_1$ and $R_3-2R_1$, then $R_3-R_2$:
$$A\to\begin{pmatrix}1&1&1&2\\0&1&2&m-2\\0&1&2&1\end{pmatrix}\to\begin{pmatrix}1&1&1&2\\0&1&2&m-2\\0&0&0&3-m\end{pmatrix}.$$

If $m\neq3$ there are three non-zero rows, so $r(A)=3$. If $m=3$ the last row is $0$, so $r(A)=2$.

Therefore $r(A)=3$ for $m\neq3$ and $r(A)=2$ for $m=3$. When $m=3$, row three is the sum of the first two, so it carries no new information.
:::

## An application: coding with matrices

:::example A simple Hill cipher
Number the letters $A=1$, $B=2$, ..., $Z=26$ and a space as $0$. Someone encodes each pair of letters $(p_1,p_2)$ as $(c_1,c_2)$ by multiplying by $K=\begin{pmatrix}2&1\\1&1\end{pmatrix}$. Encode the word "HI", then show how the receiver decodes it.

**Solution.** We have $H=8$, $I=9$. Encoding:
$$K\begin{pmatrix}8\\9\end{pmatrix}=\begin{pmatrix}2\cdot8+9\\8+9\end{pmatrix}=\begin{pmatrix}25\\17\end{pmatrix}.$$
The coded message is $(25, 17)$.

The receiver knows $K$, and $\det K=2-1=1\neq0$, so $K$ is invertible with $K^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$. Decoding:
$$K^{-1}\begin{pmatrix}25\\17\end{pmatrix}=\begin{pmatrix}25-17\\-25+34\end{pmatrix}=\begin{pmatrix}8\\9\end{pmatrix},$$
which gives back "HI".

Therefore the coded message is $(25, 17)$, decoded with $K^{-1}$. The coding matrix must be invertible; if $\det K=0$, two different messages could give the same code and nobody could decode it. Real ciphers do this with modular arithmetic, which makes them much harder to break.
:::

:::warning Common slips
- **Forgetting to transpose** the matrix of cofactors when forming the adjugate.
- **Writing $(AB)^{-1}=A^{-1}B^{-1}$.** The order must reverse: $B^{-1}A^{-1}$.
- **Solving $XA=B$ as $X=A^{-1}B$.** It should be $X=BA^{-1}$, because multiplication is not commutative.
- **Mixing column operations with row operations in Gauss–Jordan.** Use only row operations on $\left(A\mid I\right)$.
:::

## Common exam question types

Inverses and rank often share a question with determinants and linear systems. The thing to remember is the thread connecting them: for an $n\times n$ matrix $A$, the following are equivalent: $A$ is invertible, $\det A\neq0$, $r(A)=n$, and $AX=0$ has only the solution $0$.

| Type | How to spot it | What to do |
|---|---|---|
| A $2\times2$ inverse | a $2\times2$ matrix | swap the two diagonal entries, change the sign of the other two, divide by $\det A$ |
| A $3\times3$ or larger inverse | a numerical matrix | Gauss–Jordan on $(A\mid I)$; or the adjugate for $3\times3$ |
| A parameter | "find $m$ for which $A$ is invertible" | solve $\det A\neq0$; if $A^{-1}$ is also asked, use the adjugate to keep $m$ |
| Matrix equations | $AX=B$, $XA=B$, $AX=X+B$ | rewrite as $MX=N$, then multiply by $M^{-1}$ **on the correct side** |
| Rank with a parameter | "find the rank in terms of $m$" | reduce to echelon form, or use the largest non-zero minor |
| A polynomial that kills $A$ | you know $A^2+pA+qI=0$ with $q\neq0$ | write $A(A+pI)=-qI$, so $A^{-1}=-\frac1q(A+pI)$ |

:::example The inverse of a matrix with a parameter (exam style)
Let $A=\begin{pmatrix}1&0&m\\0&1&0\\m&0&1\end{pmatrix}$. Find $m$ for which $A$ is invertible, and find $A^{-1}$ in that case.

**Solution.** Expanding along row two: $\det A=1\cdot\begin{vmatrix}1&m\\m&1\end{vmatrix}=1-m^2$. So $A$ is invertible if and only if $m\neq\pm1$.

The cofactors are $A_{11}=1$, $A_{13}=-m$, $A_{22}=1-m^2$, $A_{31}=-m$, $A_{33}=1$, and the rest are $0$. The matrix is symmetric, so its adjugate is too, and
$$A^{-1}=\frac1{1-m^2}\begin{pmatrix}1&0&-m\\0&1-m^2&0\\-m&0&1\end{pmatrix},\qquad m\neq\pm1.$$
Check with $m=0$: $A=I$ and the formula gives $A^{-1}=I$, as it should. With a parameter, the adjugate is often tidier than Gauss–Jordan, because you never have to divide by an expression in $m$ halfway through.
:::

:::example The matrix equation $AX=X+B$ (exam style)
Let $A=\begin{pmatrix}2&1\\3&3\end{pmatrix}$ and $B=\begin{pmatrix}1&2\\1&3\end{pmatrix}$. Find the matrix $X$ with $AX=X+B$.

**Solution.** Rearrange: $AX-X=B$, that is $(A-I)X=B$. Note that you must write $X=IX$ before factorising; writing $(A-1)X$ is wrong, because you cannot subtract a number from a matrix.

We have $A-I=\begin{pmatrix}1&1\\3&2\end{pmatrix}$, $\det(A-I)=-1\neq0$, and $(A-I)^{-1}=\begin{pmatrix}-2&1\\3&-1\end{pmatrix}$. Multiplying on the left:
$$X=(A-I)^{-1}B=\begin{pmatrix}-2&1\\3&-1\end{pmatrix}\begin{pmatrix}1&2\\1&3\end{pmatrix}=\begin{pmatrix}-1&-1\\2&3\end{pmatrix}.$$
So $X=\begin{pmatrix}-1&-1\\2&3\end{pmatrix}$. You can check: $AX=\begin{pmatrix}0&1\\3&6\end{pmatrix}$ and $X+B=\begin{pmatrix}0&1\\3&6\end{pmatrix}$, which match.
:::

## Key terms

:::terms
- inverse matrix | ma trận nghịch đảo
- invertible | khả nghịch
- singular matrix | ma trận suy biến
- adjugate matrix | ma trận phụ hợp
- Gauss–Jordan method | phương pháp Gauss–Jordan
- matrix equation | phương trình ma trận
- rank | hạng
- minor | định thức con
:::

## Summary

- $A$ is invertible exactly when $\det A\neq0$; $A^{-1}=\frac{1}{\det A}C^T$; for order two: swap the main diagonal, negate the other diagonal.
- Gauss–Jordan: $\left(A\mid I\right)\to\left(I\mid A^{-1}\right)$.
- $(AB)^{-1}=B^{-1}A^{-1}$; $AX=B\Rightarrow X=A^{-1}B$; $XA=B\Rightarrow X=BA^{-1}$.
- The rank is the number of non-zero rows in echelon form; a square matrix of order $n$ is invertible exactly when its rank is $n$.

## Practice

After finding $A^{-1}$, multiply out $AA^{-1}$, at least one row by one column. The check takes a minute.

:::exercise
Use the adjugate to find the inverse of $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.

::hint
**What you need:** $A^{-1}=\dfrac{1}{\det A}C^T$.

**Steps:**
1. Find $\det A=4$.
2. Find the nine cofactors; since $A$ is symmetric, so is $C$.

::solution
We have $\det A=2(4-1)-1(2-1)+1(1-2)=6-1-1=4$. The cofactors: $A_{11}=A_{22}=A_{33}=4-1=3$; $A_{12}=-(2-1)=-1$, $A_{13}=1-2=-1$, $A_{23}=-(2-1)=-1$, and by symmetry $A_{21}=A_{31}=A_{32}=-1$. So
$$A^{-1}=\frac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}.$$
Check row one of $A$ times column one: $\dfrac14(6-1-1)=1$.

**Answer.** $A^{-1}=\dfrac14\begin{pmatrix}3&-1&-1\\-1&3&-1\\-1&-1&3\end{pmatrix}$.
:::

:::exercise
Solve the matrix equation $XA=B$ with $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $B=\begin{pmatrix}5&6\\7&8\end{pmatrix}$.

::hint
**What you need:** $X=BA^{-1}$.

**Steps:**
1. $A^{-1}=\dfrac{1}{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}$.
2. Multiply $B$ by $A^{-1}$ in the right order.

::solution
We have $\det A=4-6=-2$, so $A^{-1}=\dfrac{1}{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$. So
$$X=BA^{-1}=\begin{pmatrix}5&6\\7&8\end{pmatrix}\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}=\begin{pmatrix}-10+9&5-3\\-14+12&7-4\end{pmatrix}=\begin{pmatrix}-1&2\\-2&3\end{pmatrix}.$$
Check: $XA=\begin{pmatrix}-1+6&-2+8\\-2+9&-4+12\end{pmatrix}=B$.

**Answer.** $X=\begin{pmatrix}-1&2\\-2&3\end{pmatrix}$.
:::

:::exercise
Find the rank of $\begin{pmatrix}1&2&-1&3&1\\2&4&1&0&3\\3&6&0&3&4\\1&2&2&-3&3\end{pmatrix}$.

::hint
**What you need:** eliminate and count the non-zero rows.

**Steps:**
1. Clear column $1$ using row $1$.
2. The other three rows look alike in the middle columns; subtract them from each other.

::solution
Do $R_2-2R_1$, $R_3-3R_1$, $R_4-R_1$:
$$\begin{pmatrix}1&2&-1&3&1\\0&0&3&-6&1\\0&0&3&-6&1\\0&0&3&-6&2\end{pmatrix}\to\begin{pmatrix}1&2&-1&3&1\\0&0&3&-6&1\\0&0&0&0&0\\0&0&0&0&1\end{pmatrix},$$
after $R_3-R_2$ and $R_4-R_2$. Swapping the last two rows gives an echelon form with three non-zero rows.

**Answer.** The rank is $3$.
:::

:::exercise
Find $m$ so that $A=\begin{pmatrix}1&1&1\\1&2&m\\1&4&m^2\end{pmatrix}$ is invertible.

::hint
**What you need:** invertible exactly when $\det A\neq0$.

**Steps:**
1. Do $R_2-R_1$, $R_3-R_1$, then expand along column $1$.
2. Factorise the determinant.

::solution
Doing $R_2-R_1$, $R_3-R_1$ and expanding along column $1$:
$$\det A=\begin{vmatrix}1&1&1\\0&1&m-1\\0&3&m^2-1\end{vmatrix}=(m^2-1)-3(m-1)=(m-1)(m+1-3)=(m-1)(m-2).$$
So $A$ is invertible exactly when $m\neq1$ and $m\neq2$.

**Answer.** $m\neq1$ and $m\neq2$.
:::

:::exercise
Let $A$ be a square matrix with $A^2-3A+2I=0$. Prove that $A$ is invertible and express $A^{-1}$ in terms of $A$.

::hint
**What you need:** find $B$ with $AB=I$.

**Steps:**
1. Rewrite as $A(3I-A)=2I$.
2. Divide by $2$.

::solution
From $A^2-3A+2I=0$ we get $3A-A^2=2I$, that is $A(3I-A)=2I$. Let $B=\dfrac12(3I-A)$; then $AB=I$, and similarly $BA=I$ because $A$ commutes with $3I-A$.

Therefore $A$ is invertible and $A^{-1}=\dfrac12(3I-A)$.

**Answer.** $A^{-1}=\dfrac{3I-A}{2}$.
:::

:::exercise
Prove that if $A$ is invertible then $A^T$ is invertible and $\left(A^T\right)^{-1}=\left(A^{-1}\right)^T$.

::hint
**What you need:** $(AB)^T=B^TA^T$.

**Steps:**
1. Transpose both sides of $AA^{-1}=I$.
2. Do the same with $A^{-1}A=I$.

::solution
Transposing $AA^{-1}=I$ gives $\left(A^{-1}\right)^TA^T=I^T=I$. Transposing $A^{-1}A=I$ gives $A^T\left(A^{-1}\right)^T=I$.

Therefore $\left(A^{-1}\right)^T$ is the inverse of $A^T$.

**Answer.** Proved.
:::

:::exercise
Find the rank of $A=\begin{pmatrix}1&m&1\\m&1&1\\1&1&m\end{pmatrix}$ in terms of $m$.

::hint
**What you need:** a $3\times3$ matrix has rank $3$ if and only if its determinant is non-zero; when the determinant is $0$, examine each value separately.

**Steps:**
1. Compute $\det A$ and factorise it.
2. For each value with $\det A=0$, look for a non-zero $2\times2$ minor.

::solution
We have $\det A=-(m-1)^2(m+2)$. If $m\neq1$ and $m\neq-2$, then $r(A)=3$.

For $m=1$, all three rows equal $(1,1,1)$, so $r(A)=1$.

For $m=-2$, $\det A=0$ but the minor $\begin{vmatrix}1&-2\\-2&1\end{vmatrix}=-3\neq0$, so $r(A)=2$.

**Answer.** $r(A)=3$ when $m\notin\{1,-2\}$; $r(A)=1$ when $m=1$; $r(A)=2$ when $m=-2$.
:::

:::exercise
Use Gauss–Jordan elimination to find the inverse of $A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$.

::hint
**What you need:** transform $(A\mid I)$ into $(I\mid A^{-1})$ using row operations only.

**Steps:**
1. Apply $R_2-R_3$ to clear column three in row two.
2. Apply $R_1-R_2-R_3$ (using the new row two) to clear row one.

::solution
From $\left(A\mid I\right)$, apply $R_2\to R_2-R_3$, then $R_1\to R_1-R_2-R_3$ (using the new rows two and three):
$$\left(\begin{array}{ccc|ccc}1&0&0&1&-1&0\\0&1&0&0&1&-1\\0&0&1&0&0&1\end{array}\right).$$
Check: $A\cdot A^{-1}=I$.

**Answer.** $A^{-1}=\begin{pmatrix}1&-1&0\\0&1&-1\\0&0&1\end{pmatrix}$.
:::

:::exercise Applied
A friend receives a coded message made of three pairs of numbers, $(41, 29)$, $(54, 41)$, $(42, 28)$, encoded as in the Hill cipher example but with the matrix $K=\begin{pmatrix}3&1\\2&1\end{pmatrix}$. Decode the message.

::hint
**What you need:** multiply each pair by $K^{-1}$; $A=1$, ..., $Z=26$, space $=0$.

**Steps:**
1. $\det K=1$, so $K^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$.
2. Multiply $K^{-1}$ by each pair and turn the numbers into letters.

::solution
We have $\det K=3-2=1$, so $K^{-1}=\begin{pmatrix}1&-1\\-2&3\end{pmatrix}$. Decoding each pair:
$$K^{-1}\begin{pmatrix}41\\29\end{pmatrix}=\begin{pmatrix}12\\5\end{pmatrix},\quad K^{-1}\begin{pmatrix}54\\41\end{pmatrix}=\begin{pmatrix}13\\15\end{pmatrix},\quad K^{-1}\begin{pmatrix}42\\28\end{pmatrix}=\begin{pmatrix}14\\0\end{pmatrix}.$$
Turning numbers into letters: $12=L$, $5=E$, $13=M$, $15=O$, $14=N$, and $0$ is a space.

Therefore the message is "LEMON". You can check by multiplying $K$ by $(12, 5)$ to get back $(41, 29)$.

**Answer.** LEMON.
:::

:::exercise Challenge
A square matrix $N$ is called **nilpotent** if $N^k=0$ for some positive integer $k$. Prove that then $I-N$ is invertible and $(I-N)^{-1}=I+N+N^2+\dots+N^{k-1}$.

::hint
**What you need:** multiply directly, as in $1-x^k=(1-x)(1+x+\dots+x^{k-1})$.

**Steps:**
1. Find $(I-N)\left(I+N+\dots+N^{k-1}\right)$.
2. The terms cancel, leaving $I-N^k$.

::solution
Let $S=I+N+N^2+\dots+N^{k-1}$. Then
$$(I-N)S=\left(I+N+\dots+N^{k-1}\right)-\left(N+N^2+\dots+N^k\right)=I-N^k=I.$$
Similarly $S(I-N)=I$, because $N$ commutes with all its own powers.

Therefore $I-N$ is invertible and $(I-N)^{-1}=S$. This is the matrix version of the geometric series $\dfrac{1}{1-x}=1+x+x^2+\dots$, except that it stops after finitely many terms.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
A square matrix $A$ is invertible if and only if
A. $A\neq0$.
B. $A$ is symmetric.
C. $\det A\neq0$.
D. $\det A=1$.
::key C
This is the condition for invertibility. Option A is false: $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ is non-zero but not invertible.

::mc TH
The inverse of $\begin{pmatrix}2&1\\5&3\end{pmatrix}$ is
A. $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.
B. $\begin{pmatrix}3&1\\5&2\end{pmatrix}$.
C. $\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$.
D. $\begin{pmatrix}-3&1\\5&-2\end{pmatrix}$.
::key A
$\det=1$; swap the main diagonal and negate the other diagonal.

::mc TH
For invertible $A$ and $B$ of the same order, $(AB)^{-1}$ equals
A. $A^{-1}B^{-1}$.
B. $AB$.
C. $BA$.
D. $B^{-1}A^{-1}$.
::key D
The order reverses: $(AB)\left(B^{-1}A^{-1}\right)=I$.

::mc VD
The rank of $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ is
A. $0$.
B. $1$.
C. $2$.
D. $4$.
::key B
Row two is twice row one, so the echelon form has only one non-zero row.

::tf NB TH TH VD
Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Decide whether each statement is true or false:
a) $r(A)=1$.
b) $A$ is invertible.
c) $A^{-1}=\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$.
d) $\det\left(A^{-1}\right)=-0.5$.
::key F T T T
a) False: $\det A=-2\neq0$, so $r(A)=2$. b) True. c) True. d) True: $\frac{1}{-2}$.

::sa TH
Let $A$ be square with $\det A=4$. Find $\det\left(A^{-1}\right)$.
::key 0.25
$\det\left(A^{-1}\right)=\frac{1}{\det A}=\frac14=0.25$.

::sa VD
Using the Hill cipher from the example with $K=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, the letter pair "CA" (that is $(3, 1)$) is encoded as which pair of numbers? Give the first number.
::key 7
$K\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}7\\4\end{pmatrix}$, so the first number is $7$.
:::
