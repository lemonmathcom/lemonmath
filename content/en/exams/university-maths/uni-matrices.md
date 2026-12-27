---
title: Matrices and matrix operations
description: Matrices, addition, multiplication and why it is not commutative, the transpose and special matrices, powers of matrices, row operations and echelon form.
minutes: 50
---

:::goals
- Add matrices, multiply them by numbers, multiply two matrices and transpose, fluently.
- Understand why $AB$ is usually different from $BA$, and the properties of matrix multiplication.
- Find powers of a matrix by induction, and recognise special matrices.
- Use elementary row operations to bring a matrix to row echelon form.
:::

A spreadsheet, a digital photo, a class's mark sheet, or a table of the chances of sun or rain tomorrow: all of these are arrays of numbers arranged in rows and columns. Mathematics calls them **matrices**, and Linear Algebra is the study of working with them as if they were ordinary numbers: adding, multiplying, and even "dividing".

The first surprise of the subject is that matrix multiplication is not like multiplying numbers. It is defined by a strange-looking "row times column" rule, and the result depends on the order: $AB$ is usually different from $BA$. This lesson explains where that rule comes from, and why it is exactly what makes matrices so useful, from computer graphics to weather forecasting.

:::note Where this sits in a syllabus
This matches the section on matrices in chapter 2 of a first-year Algebra course; at MIT it is the start of 18.06.
:::

## Matrices and the basic operations

:::definition Matrix
An **$m\times n$ matrix** is an array of numbers with $m$ rows and $n$ columns, written $A=(a_{ij})_{m\times n}$, where $a_{ij}$ is the entry in row $i$ and column $j$. A matrix with $m=n$ is a **square matrix of order $n$**.
:::

Two matrices of the same size are added entry by entry; multiplying a matrix by a number $k$ multiplies every entry by $k$. The **transpose** $A^T$ is formed by turning rows into columns: the entry in row $i$, column $j$ of $A^T$ is $a_{ji}$.

:::definition Matrix multiplication
Let $A$ be $m\times n$ and $B$ be $n\times p$. The product $C=AB$ is the $m\times p$ matrix with
$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=\sum_{k=1}^na_{ik}b_{kj}.$$
In short: the entry $c_{ij}$ is the dot product of **row $i$** of $A$ with **column $j$** of $B$. The product is defined only when the number of columns of $A$ equals the number of rows of $B$.
:::

The "row times column" rule is not arbitrary. It is chosen so that multiplying matrices corresponds to **doing two linear transformations one after the other**, as you will see clearly in the lesson on linear maps. Doing two things in a different order usually gives a different result, just as putting on a shirt and then a coat is quite different from putting on a coat and then a shirt.

:::example Matrix multiplication is not commutative
Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$. Find $AB$ and $BA$.

**Solution.** The entry in row $1$, column $1$ of $AB$ is row $1$ of $A$ times column $1$ of $B$: $1\cdot1+2\cdot3=7$. Doing the same for the other entries,
$$AB=\begin{pmatrix}1\cdot1+2\cdot3&1\cdot0+2\cdot1\\0\cdot1+1\cdot3&0\cdot0+1\cdot1\end{pmatrix}=\begin{pmatrix}7&2\\3&1\end{pmatrix},$$
$$BA=\begin{pmatrix}1\cdot1+0\cdot0&1\cdot2+0\cdot1\\3\cdot1+1\cdot0&3\cdot2+1\cdot1\end{pmatrix}=\begin{pmatrix}1&2\\3&7\end{pmatrix}.$$

Therefore $AB\neq BA$. Two such "simple" matrices are enough to show that matrix multiplication is not commutative.
:::

## Properties of multiplication and special matrices

Matrix multiplication is associative, $(AB)C=A(BC)$, and distributive, $A(B+C)=AB+AC$, and $(AB)^T=B^TA^T$ (the order reverses). But it is **not** commutative, and there is no cancellation law: $AB=0$ does not imply $A=0$ or $B=0$. For example, $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

Some square matrices have their own names:
- **The identity matrix** $I_n$: entries on the main diagonal are $1$ and all others are $0$; $AI=IA=A$.
- **A diagonal matrix**: every entry off the main diagonal is $0$.
- **An upper (lower) triangular matrix**: every entry below (above) the main diagonal is $0$.
- **A symmetric matrix**: $A^T=A$, that is $a_{ij}=a_{ji}$.

The sum of the entries on the main diagonal is the **trace** of the matrix, written $\operatorname{tr}A$. A property worth remembering: $\operatorname{tr}(AB)=\operatorname{tr}(BA)$, even though $AB$ and $BA$ may differ.

:::example Powers of a matrix
Let $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Find $A^n$ for positive integers $n$.

**Solution.** Trying a few: $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $A^3=A^2A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. We guess $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ and prove it by induction.

For $n=1$ the formula holds. Suppose it holds for $n=k$. Then
$$A^{k+1}=A^kA=\begin{pmatrix}1&k\\0&1\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}1&k+1\\0&1\end{pmatrix},$$
so it holds for $n=k+1$.

Therefore $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$ for every $n\geq1$. Geometrically, $A$ is a horizontal "shear" of the plane, and doing it $n$ times shears $n$ times as far.
:::

## Elementary row operations and echelon form

:::definition Row operations and echelon form
The three **elementary row operations** are: swapping two rows; multiplying a row by a non-zero number; adding a multiple of one row to another.

A matrix is in **row echelon form** if any rows of zeros are at the bottom, and the first non-zero entry of each row (its **leading entry**) is to the right of the leading entry of the row above.
:::

Every matrix can be brought to row echelon form by row operations, using a procedure called **Gaussian elimination**: use the first row to clear the entries below its leading entry, then repeat on the rest of the matrix. This is the single most important algorithm in Linear Algebra; later lessons use it to find determinants, solve systems of equations, and find ranks and inverses.

:::example Reducing to echelon form
Bring the matrix $A=\begin{pmatrix}1&2&1\\2&4&3\\3&6&5\end{pmatrix}$ to row echelon form and count the non-zero rows.

**Solution.** Subtract twice row $1$ from row $2$, and three times row $1$ from row $3$ (written $R_2-2R_1$, $R_3-3R_1$):
$$A\to\begin{pmatrix}1&2&1\\0&0&1\\0&0&2\end{pmatrix}\xrightarrow{R_3-2R_2}\begin{pmatrix}1&2&1\\0&0&1\\0&0&0\end{pmatrix}.$$

The last matrix is in row echelon form, with leading entries in columns $1$ and $3$.

Therefore the echelon form has $2$ non-zero rows. This number is called the **rank** of the matrix, and it tells you how much independent information the matrix really "contains"; we study it in detail in the lesson on rank.
:::

## Matrices in a forecasting problem

:::example Forecasting the weather with a matrix
In a city, if today is sunny then tomorrow is sunny with probability $0.8$; if today is rainy then tomorrow is sunny with probability $0.4$. Today is sunny. Find the probability that tomorrow and the day after are sunny.

**Solution.** Form the **transition matrix** $P$, with rows for today's state and columns for tomorrow's (in the order sunny, rainy):
$$P=\begin{pmatrix}0.8&0.2\\0.4&0.6\end{pmatrix}.$$
Today's state is the row vector $s_0=\begin{pmatrix}1&0\end{pmatrix}$. Tomorrow's probability distribution is
$$s_1=s_0P=\begin{pmatrix}0.8&0.2\end{pmatrix}.$$
The distribution for the day after is
$$s_2=s_1P=\begin{pmatrix}0.8\cdot0.8+0.2\cdot0.4&0.8\cdot0.2+0.2\cdot0.6\end{pmatrix}=\begin{pmatrix}0.72&0.28\end{pmatrix}.$$

Therefore the probability of sun is $0.8$ tomorrow and $0.72$ the day after. In general, after $n$ days $s_n=s_0P^n$: powers of a matrix forecast the future. This model is called a Markov chain, widely used in economics, biology and even algorithms that rank web pages.
:::

:::warning Common slips
- **Multiplying matrices entry by entry**, as with addition. Multiplication is "row times column".
- **Writing $(AB)^T=A^TB^T$.** The order must reverse: $(AB)^T=B^TA^T$.
- **Expanding $(A+B)^2=A^2+2AB+B^2$.** This only holds when $AB=BA$; in general $(A+B)^2=A^2+AB+BA+B^2$.
- **Multiplying matrices whose sizes do not match.** Always check that the number of columns of the first equals the number of rows of the second.
:::

## Common exam question types

Matrix questions are usually the "easy marks" at the start of the paper, but a single wrong product can cost them. Recognising the type lets you choose the shortest computation, which means fewer steps and fewer places to slip.

| Type | How to spot it | What to do |
|---|---|---|
| Computing $A^n$ | "find $A^n$", "compute $A^{2026}$" | compute the first few powers, guess, then use induction; or split $A=I+N$ with $N^k=0$ |
| A matrix polynomial | "compute $f(A)$" for a polynomial $f$ | replace $x$ by $A$ and a constant $c$ by $cI$ |
| Reducing high powers | you know $A^2=pA+qI$ | lower the degree step by step: $A^3=pA^2+qA=\dots$ |
| Commuting matrices | "find $X$ with $AX=XA$" | treat the entries of $X$ as unknowns and compare position by position |
| Echelon form with a parameter | the matrix contains $m$ | use row operations and avoid dividing by an expression in $m$; treat separately the values that make it $0$ |
| A general proof | "there is no", "for every $A$" | use the trace $\operatorname{tr}$, the transpose, or compare sizes |

:::example Powers of a matrix of the form $I+N$ (exam style)
Let $A=\begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix}$. Find $A^n$ for every positive integer $n$.

**Solution.** Write $A=I+N$ with $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$. Then $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$ and $N^3=0$.

Since $I$ commutes with every matrix, the binomial theorem applies:
$$A^n=(I+N)^n=I+nN+\frac{n(n-1)}2N^2,$$
and every term from $N^3$ on is $0$. Hence
$$A^n=\begin{pmatrix}1&n&\frac{n(n-1)}2\\0&1&n\\0&0&1\end{pmatrix}.$$
For $n=5$ the top right entry is $10$, which you can check by multiplying directly. Note that the binomial theorem holds only when the two matrices commute, and here they do because one of them is $I$.
:::

:::example Lowering the degree with a polynomial that kills the matrix (exam style)
Let $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$. Compute $A^2-5A+6I$, then use the result to write $A^3$ in terms of $A$ and $I$.

**Solution.** We have $A^2=\begin{pmatrix}4&5\\0&9\end{pmatrix}$, so
$$A^2-5A+6I=\begin{pmatrix}4-10+6&5-5\\0&9-15+6\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$
Therefore $A^2=5A-6I$. Multiplying both sides by $A$:
$$A^3=5A^2-6A=5(5A-6I)-6A=19A-30I=\begin{pmatrix}8&19\\0&27\end{pmatrix}.$$
This agrees with the direct product $A^2\cdot A$. Going further, one can prove $A^n=\begin{pmatrix}2^n&3^n-2^n\\0&3^n\end{pmatrix}$; the numbers $2$ and $3$ are the roots of $x^2-5x+6$, and you will meet them again as "eigenvalues" at the end of chapter 4.
:::

## Key terms

:::terms
- matrix | ma trận
- square matrix | ma trận vuông
- transpose | ma trận chuyển vị
- identity matrix | ma trận đơn vị
- symmetric matrix | ma trận đối xứng
- trace | vết
- elementary row operation | phép biến đổi sơ cấp
- row echelon form | dạng bậc thang
:::

## Summary

- $AB$ is defined when the number of columns of $A$ equals the number of rows of $B$; $c_{ij}$ = row $i$ of $A$ times column $j$ of $B$.
- Associative and distributive, but not commutative; $(AB)^T=B^TA^T$; $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
- Powers of a matrix: work out the first few, guess, prove by induction.
- The three elementary row operations bring any matrix to row echelon form.

## Practice

For every product, write down the sizes of the two matrices first, to see whether the product is defined and what size it has.

:::exercise
Let $A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}$. Find $AA^T$ and comment on the result.

::hint
**What you need:** the transpose and matrix multiplication.

**Steps:**
1. $A^T$ is $3\times2$, so $AA^T$ is $2\times2$.
2. Each entry is the dot product of two rows of $A$.

::solution
We have $A^T=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$. The $(i,j)$ entry of $AA^T$ is the dot product of rows $i$ and $j$ of $A$:
$$AA^T=\begin{pmatrix}1+4+9&4+10+18\\4+10+18&16+25+36\end{pmatrix}=\begin{pmatrix}14&32\\32&77\end{pmatrix}.$$

The result is symmetric. This is always true, because $\left(AA^T\right)^T=\left(A^T\right)^TA^T=AA^T$.

**Answer.** $AA^T=\begin{pmatrix}14&32\\32&77\end{pmatrix}$, a symmetric matrix.
:::

:::exercise
Let $A=\begin{pmatrix}a&1\\0&a\end{pmatrix}$. Prove that $A^n=\begin{pmatrix}a^n&na^{n-1}\\0&a^n\end{pmatrix}$ for every $n\geq1$.

::hint
**What you need:** mathematical induction.

**Steps:**
1. Check $n=1$.
2. Multiply $A^k$ by $A$ and simplify.

::solution
For $n=1$ the right-hand side is $\begin{pmatrix}a&1\\0&a\end{pmatrix}=A$. Suppose the formula holds for $n=k$. Then
$$A^{k+1}=\begin{pmatrix}a^k&ka^{k-1}\\0&a^k\end{pmatrix}\begin{pmatrix}a&1\\0&a\end{pmatrix}=\begin{pmatrix}a^{k+1}&a^k+ka^k\\0&a^{k+1}\end{pmatrix}=\begin{pmatrix}a^{k+1}&(k+1)a^k\\0&a^{k+1}\end{pmatrix}.$$
So the formula holds for $n=k+1$, and by induction for every $n\geq1$.

**Answer.** Proved.
:::

:::exercise
Let $A$ and $B$ be symmetric matrices of the same order. Prove that $AB$ is symmetric if and only if $AB=BA$.

::hint
**What you need:** $(AB)^T=B^TA^T$.

**Steps:**
1. Find $(AB)^T$ when $A^T=A$ and $B^T=B$.
2. Compare with $AB$.

::solution
Since $A^T=A$ and $B^T=B$, we have $(AB)^T=B^TA^T=BA$.

So $AB$ is symmetric, meaning $(AB)^T=AB$, if and only if $BA=AB$.

**Answer.** Proved.
:::

:::exercise
Bring the matrix $\begin{pmatrix}1&-1&2&1\\2&-1&5&4\\1&0&3&3\end{pmatrix}$ to row echelon form and state the number of non-zero rows.

::hint
**What you need:** Gaussian elimination.

**Steps:**
1. $R_2-2R_1$, $R_3-R_1$.
2. Clear the second column.

::solution
Doing $R_2-2R_1$ and $R_3-R_1$:
$$\begin{pmatrix}1&-1&2&1\\0&1&1&2\\0&1&1&2\end{pmatrix}\xrightarrow{R_3-R_2}\begin{pmatrix}1&-1&2&1\\0&1&1&2\\0&0&0&0\end{pmatrix}.$$

Therefore the echelon form has $2$ non-zero rows. The original third row equals the second row minus the first, so it carries no new information.

**Answer.** $2$ non-zero rows.
:::

:::exercise
Find every $2\times2$ matrix $X$ that commutes with $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, that is $AX=XA$.

::hint
**What you need:** let $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and compare entries.

**Steps:**
1. Find $AX$ and $XA$.
2. Set corresponding entries equal.

::solution
Let $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Then
$$AX=\begin{pmatrix}a+c&b+d\\c&d\end{pmatrix},\qquad XA=\begin{pmatrix}a&a+b\\c&c+d\end{pmatrix}.$$
Comparing: $a+c=a$ gives $c=0$; $b+d=a+b$ gives $d=a$; the other two entries then agree automatically.

Therefore $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$ with $a$ and $b$ arbitrary.

**Answer.** $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$, $a,b\in\mathbb{R}$.
:::

:::exercise
Let $A=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$ and $B=\begin{pmatrix}1&3\\-2&1\end{pmatrix}$. Find $2A-3B$ and $AB$.

::hint
**What you need:** addition, multiplication by a number and matrix multiplication.

**Steps:**
1. Work out each entry of $2A-3B$.
2. Find $AB$ by the row times column rule.

::solution
We have
$$2A-3B=\begin{pmatrix}4&-2\\2&0\end{pmatrix}-\begin{pmatrix}3&9\\-6&3\end{pmatrix}=\begin{pmatrix}1&-11\\8&-3\end{pmatrix},$$
$$AB=\begin{pmatrix}2\cdot1+(-1)(-2)&2\cdot3+(-1)\cdot1\\1\cdot1+0\cdot(-2)&1\cdot3+0\cdot1\end{pmatrix}=\begin{pmatrix}4&5\\1&3\end{pmatrix}.$$

**Answer.** $2A-3B=\begin{pmatrix}1&-11\\8&-3\end{pmatrix}$, $AB=\begin{pmatrix}4&5\\1&3\end{pmatrix}$.
:::

:::exercise
Let $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Prove that $A^n=2^{n-1}A$ for every $n\geq1$, then compute $A^{10}$.

::hint
**What you need:** induction on $n$; multiplying a matrix by a number.

**Steps:**
1. Compute $A^2$ and compare it with $A$.
2. Assume $A^k=2^{k-1}A$ and compute $A^{k+1}=A^kA$.

::solution
We have $A^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2A$. The formula holds for $n=1$. If $A^k=2^{k-1}A$, then
$$A^{k+1}=A^kA=2^{k-1}A^2=2^{k-1}\cdot2A=2^kA,$$
so it holds for $n=k+1$. Hence $A^{10}=2^9A=512A$.

**Answer.** $A^{10}=\begin{pmatrix}512&512\\512&512\end{pmatrix}$.
:::

:::exercise
Reduce $A=\begin{pmatrix}1&2&1\\2&4&m\\3&6&3\end{pmatrix}$ to echelon form and state the number of non-zero rows in terms of $m$.

::hint
**What you need:** elementary row operations; treat separately the parameter value that makes an entry $0$.

**Steps:**
1. Clear the first column with $R_2-2R_1$ and $R_3-3R_1$.
2. Consider the two cases $m=2$ and $m\neq2$.

::solution
After $R_2\to R_2-2R_1$ and $R_3\to R_3-3R_1$:
$$A\to\begin{pmatrix}1&2&1\\0&0&m-2\\0&0&0\end{pmatrix}.$$
This is already in echelon form. If $m\neq2$ the second row is non-zero, so there are $2$ non-zero rows. If $m=2$, only the first row remains.

**Answer.** $2$ non-zero rows when $m\neq2$, and $1$ row when $m=2$.
:::

:::exercise Applied
A bakery makes bread rolls and cakes. Each roll needs $0.2$ kg of flour and $0.1$ kg of sugar; each cake needs $0.3$ kg of flour and $0.05$ kg of sugar. Over the next three days the bakery has orders for $100$ rolls and $50$ cakes, $80$ rolls and $70$ cakes, and $120$ rolls and $40$ cakes. Use matrix multiplication to find the flour and sugar needed each day and over all three days.

::hint
**What you need:** the order matrix (day × item) times the recipe matrix (item × ingredient).

**Steps:**
1. $Q=\begin{pmatrix}100&50\\80&70\\120&40\end{pmatrix}$, $R=\begin{pmatrix}0.2&0.1\\0.3&0.05\end{pmatrix}$.
2. Find $QR$ and add down the columns.

::solution
Let $Q$ be the order matrix (rows are days, columns are items) and $R$ the recipe matrix (rows are items, columns are flour and sugar). Then
$$QR=\begin{pmatrix}100\cdot0.2+50\cdot0.3&100\cdot0.1+50\cdot0.05\\80\cdot0.2+70\cdot0.3&80\cdot0.1+70\cdot0.05\\120\cdot0.2+40\cdot0.3&120\cdot0.1+40\cdot0.05\end{pmatrix}=\begin{pmatrix}35&12.5\\37&11.5\\36&14\end{pmatrix}.$$
Adding down the columns: total flour $35+37+36=108$ kg, total sugar $12.5+11.5+14=38$ kg.

Therefore the three days need $35$, $37$ and $36$ kg of flour and $12.5$, $11.5$ and $14$ kg of sugar, a total of $108$ kg of flour and $38$ kg of sugar. With dozens of products and ingredients, a spreadsheet does this matrix product in an instant.

**Answer.** Each day: $(35, 12.5)$, $(37, 11.5)$, $(36, 14)$ kg; totals $108$ kg of flour and $38$ kg of sugar.
:::

:::exercise Challenge
Prove that there are no two square matrices $A$ and $B$ of order $n$ with $AB-BA=I_n$.

::hint
**What you need:** the trace, and $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

**Steps:**
1. Prove $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ by writing out the sums.
2. Take the trace of both sides of the equation.

::solution
First, $\operatorname{tr}(AB)=\displaystyle\sum_{i=1}^n\sum_{k=1}^na_{ik}b_{ki}$ and $\operatorname{tr}(BA)=\displaystyle\sum_{k=1}^n\sum_{i=1}^nb_{ki}a_{ik}$. The two sums have the same terms, so they are equal.

Suppose $A$ and $B$ satisfy $AB-BA=I_n$. Taking traces, the left-hand side is $\operatorname{tr}(AB)-\operatorname{tr}(BA)=0$, while the right-hand side is $\operatorname{tr}I_n=n\geq1$. A contradiction.

Therefore no such matrices exist. Interestingly, quantum mechanics needs an equation very like this one, and the way out is to use operators on infinite-dimensional spaces.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
If $A$ is $2\times3$ and $B$ is $3\times4$, then $AB$ is
A. $3\times3$.
B. $2\times3$.
C. $4\times2$.
D. $2\times4$.
::key D
The product has the number of rows of $A$ and the number of columns of $B$.

::mc TH
For matrices $A$ and $B$ with $AB$ defined, $(AB)^T$ equals
A. $A^TB^T$.
B. $B^TA^T$.
C. $AB$.
D. $BA$.
::key B
The transpose of a product is the product of the transposes in reverse order.

::mc TH
Let $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. The matrix $A^3$ is
A. $\begin{pmatrix}1&3\\0&1\end{pmatrix}$.
B. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$.
C. $\begin{pmatrix}3&3\\0&3\end{pmatrix}$.
D. $\begin{pmatrix}1&3\\3&1\end{pmatrix}$.
::key A
By the formula $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.

::mc VD
For all square matrices $A$ and $B$ of the same order, which statement is always true?
A. $AB=BA$.
B. $(A+B)^2=A^2+2AB+B^2$.
C. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.
D. $AB=0$ implies $A=0$ or $B=0$.
::key C
The other three fail for matrices met in this lesson.

::tf NB TH TH VD
Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Decide whether each statement is true or false:
a) $A$ is a symmetric matrix.
b) $A^T=\begin{pmatrix}1&3\\2&4\end{pmatrix}$.
c) $A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$.
d) $\operatorname{tr}A=4$.
::key F T T F
a) False: $a_{12}=2\neq3=a_{21}$. b) True. c) True. d) False: $\operatorname{tr}A=1+4=5$.

::sa TH
Let $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Find the entry in row $2$, column $1$ of $AB$.
::key 4
Row $2$ of $A$ times column $1$ of $B$: $3\cdot0+4\cdot1=4$.

::sa VD
With the weather model from the lesson (today sunny, transition matrix $P=\begin{pmatrix}0.8&0.2\\0.4&0.6\end{pmatrix}$), what is the probability of sun in three days' time? Give your answer to two decimal places.
::key 0.69
$s_3=s_2P$ with $s_2=\begin{pmatrix}0.72&0.28\end{pmatrix}$: $0.72\cdot0.8+0.28\cdot0.4=0.688\approx0.69$.
:::
