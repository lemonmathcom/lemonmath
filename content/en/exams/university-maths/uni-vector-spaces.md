---
title: Vector spaces and linear independence
description: Vector spaces through familiar examples, subspaces, linear combinations and span, and linear independence and dependence with ways to test them.
minutes: 55
---

:::goals
- Understand what a vector space is through the examples $\mathbb{R}^n$, matrices, polynomials and functions.
- Check whether a subset is a subspace.
- Write a vector as a linear combination of other vectors, and understand span.
- Decide whether a set of vectors is linearly independent or dependent, using the definition, determinants and rank.
:::

At school, a vector is an arrow in the plane that can be added to another by the parallelogram rule and multiplied by a number. In first year, mathematics does something bold: it forgets the arrow and keeps only the two operations and their rules. Anything that can be added and multiplied by numbers following exactly those rules is called a vector.

It sounds abstract, but that abstraction is where the power lies. Matrices, polynomials, functions, sound signals and digital images all become "vectors", and everything we know about geometric vectors, such as splitting a vector into components along given directions, works for them too. This lesson introduces that language and its most important idea: **linear independence**.

:::note Where this sits in a syllabus
This matches the sections on vector spaces, subspaces and linear independence in chapter 3 of a first-year Algebra course; at MIT it belongs to 18.06.
:::

## Vector spaces

:::definition Vector space
A set $V$ with an addition $u+v$ and a multiplication by real numbers $ku$ is a **vector space** if, for all $u,v,w\in V$ and all numbers $k,l$:
1. $u+v=v+u$ and $(u+v)+w=u+(v+w)$;
2. there is a vector $0$ with $u+0=u$, and each $u$ has a negative $-u$ with $u+(-u)=0$;
3. $k(u+v)=ku+kv$, $(k+l)u=ku+lu$, $k(lu)=(kl)u$ and $1u=u$.
:::

Important examples:
- $\mathbb{R}^n$, the set of $n$-tuples $(x_1,\dots,x_n)$, added and scaled componentwise.
- $M_{m\times n}$, the set of $m\times n$ matrices, with matrix addition and multiplication by numbers.
- $P_n$, the set of polynomials of degree at most $n$, with polynomial addition and multiplication by numbers.
- The set of continuous functions on $[a, b]$, with $(f+g)(x)=f(x)+g(x)$ and $(kf)(x)=kf(x)$.

You do not need to memorise each axiom; they just say that addition and scaling "behave as you would expect". What matters is that every vector space contains a zero vector, and the operations never take you outside $V$.

## Subspaces

:::theorem Subspace test
A non-empty subset $W$ of a vector space $V$ is a **subspace** (that is, a vector space in its own right with the operations of $V$) if and only if:
- $u,v\in W$ implies $u+v\in W$;
- $u\in W$ and $k\in\mathbb{R}$ imply $ku\in W$.
:::

A quick consequence for ruling things out: a subspace always contains the zero vector (take $k=0$). In $\mathbb{R}^3$ the subspaces are: $\{0\}$, lines through the origin, planes through the origin, and $\mathbb{R}^3$ itself. A line or plane not through the origin is not a subspace.

:::example Three subsets, three answers
Which of the following are subspaces of $\mathbb{R}^3$ or $\mathbb{R}^2$?
$W=\{(x,y,z): x+y-2z=0\}$, $\quad U=\{(x,y,z): x+y=1\}$, $\quad S=\{(x,y): xy\geq0\}$.

**Solution.** For $W$: take $u=(x_1,y_1,z_1)$ and $v=(x_2,y_2,z_2)$ in $W$. Then
$$(x_1+x_2)+(y_1+y_2)-2(z_1+z_2)=(x_1+y_1-2z_1)+(x_2+y_2-2z_2)=0,$$
so $u+v\in W$; similarly $ku\in W$. So $W$ is a subspace, a plane through the origin.

For $U$: the zero vector $(0, 0, 0)$ does not satisfy $x+y=1$, so $U$ is not a subspace.

For $S$: $(1, 0)$ and $(0, -1)$ are both in $S$, but their sum $(1, -1)$ has $xy=-1<0$. Addition leads outside $S$, so $S$ is not a subspace.

Therefore only $W$ is a subspace. The set $S$ contains the origin and is closed under scaling, but it is not closed under addition.
:::

## Linear combinations and span

:::definition Linear combination and span
A vector $u$ is a **linear combination** of $v_1,\dots,v_k$ if $u=c_1v_1+\dots+c_kv_k$ for some numbers $c_1,\dots,c_k$. The set of all linear combinations of $v_1,\dots,v_k$ is a subspace, called their **span**, written $\operatorname{span}\{v_1,\dots,v_k\}$.
:::

Asking whether a vector lies in a span is exactly asking whether a system of linear equations has a solution, with the coefficients $c_i$ as unknowns.

:::example Writing a vector as a combination
Write $u=(1, 7, -4)$ as a linear combination of $v_1=(1, -3, 2)$ and $v_2=(2, -1, 1)$, if possible.

**Solution.** We need $a$ and $b$ with $av_1+bv_2=u$, that is
$$\begin{cases}a+2b=1\\-3a-b=7\\2a+b=-4\end{cases}$$
From the first equation, $a=1-2b$. Substituting into the second: $-3+6b-b=7$, so $b=2$ and $a=-3$. Checking the third: $2(-3)+2=-4$, which holds.

Therefore $u=-3v_1+2v_2$. With three equations and only two unknowns the system could have had no solution; the fact that it does tells us that $u$ lies exactly in the plane spanned by $v_1$ and $v_2$.
:::

## Linear independence and dependence

:::definition Linear independence
Vectors $v_1,\dots,v_k$ are **linearly independent** if
$$c_1v_1+\dots+c_kv_k=0\quad\text{implies}\quad c_1=\dots=c_k=0.$$
Otherwise, if there are $c_i$ not all zero satisfying the equation, they are **linearly dependent**.
:::

A set is linearly dependent exactly when at least one vector is a linear combination of the others, that is, it is "redundant". For $k$ vectors in $\mathbb{R}^n$, form the matrix whose rows (or columns) are the vectors: the set is independent exactly when the rank of the matrix is $k$. When $k=n$, the set is independent exactly when the determinant is non-zero. Any set of more than $n$ vectors in $\mathbb{R}^n$ is dependent.

:::example Two sets of three vectors
Decide whether $(1, 2, 3)$, $(4, 5, 6)$, $(7, 8, 9)$ are linearly independent, and the same for $(1, 1, 0)$, $(0, 1, 1)$, $(1, 0, 1)$.

**Solution.** For the first set,
$$\begin{vmatrix}1&2&3\\4&5&6\\7&8&9\end{vmatrix}=0,$$
so the set is linearly dependent. Specifically, $(1, 2, 3)-2(4, 5, 6)+(7, 8, 9)=(0, 0, 0)$: the middle vector is the average of the other two.

For the second set,
$$\begin{vmatrix}1&1&0\\0&1&1\\1&0&1\end{vmatrix}=1\cdot1-1\cdot(0-1)+0=2\neq0,$$
so the set is linearly independent.

Therefore the first set is dependent and the second independent. The three vectors of the first set lie in one plane through the origin, while those of the second "point out" into all three dimensions.
:::

:::example Mixing foods to hit a target exactly
Suppose one serving of each of three foods provides protein, fat and carbohydrate (in grams) of $A=(10, 2, 20)$, $B=(5, 10, 5)$, $C=(0, 5, 30)$. A dietitian wants a meal with exactly $(30, 52, 100)$ grams. How many servings of each food are needed?

**Solution.** We need $a$, $b$, $c$ with $aA+bB+cC=(30, 52, 100)$:
$$\begin{cases}10a+5b=30\\2a+10b+5c=52\\20a+5b+30c=100\end{cases}$$
From the first equation, $b=6-2a$. Substituting into the other two:
$$2a+60-20a+5c=52\iff-18a+5c=-8,\qquad20a+30-10a+30c=100\iff10a+30c=70.$$
From the last equation, $a=7-3c$; substituting, $-126+54c+5c=-8$, so $59c=118$, $c=2$, $a=1$, $b=4$.

Therefore the meal needs $1$ serving of $A$, $4$ of $B$ and $2$ of $C$. Because $A$, $B$, $C$ are linearly independent (the determinant is $2950\neq0$), every target in $\mathbb{R}^3$ corresponds to exactly one set of servings; if that set contains a negative number, the target cannot be met in practice.
:::

:::warning Common slips
- **Forgetting to check the zero vector** when testing a subspace; it is the quickest way to rule one out.
- **Thinking that two non-zero vectors must be independent.** $(1, 2)$ and $(2, 4)$ are both non-zero but proportional, so dependent.
- **Concluding independence after finding one set of zero coefficients.** All-zero coefficients always work; you must show they are the only ones.
- **Using a determinant for a non-square set**, such as two vectors in $\mathbb{R}^3$. Use rank instead.
:::

## Common exam question types

Vector spaces are the first "abstract" chapter, yet the exam questions are quite familiar. Almost every one comes down to a linear system, and your job is to write that system correctly.

| Type | How to spot it | What to do |
|---|---|---|
| Checking a subspace | "is $W$ a subspace?" | check $0\in W$ and closure under addition and scalar multiplication; to disprove, one counterexample is enough |
| Linear combinations | "express $u$ in terms of $v_1,\dots,v_k$" | set $u=\sum a_iv_i$ and solve for the $a_i$ |
| Membership of a span | "find $m$ with $u\in\operatorname{span}\{\dots\}$" | the system above is consistent, that is $r(A)=r(\overline{A})$ |
| Linear independence | $n$ vectors in $\mathbb R^n$ | compute the determinant of the matrix of the vectors: non-zero means independent |
| Independence, $k\neq n$ vectors | $k$ vectors in $\mathbb R^n$ with $k\neq n$ | compute the rank; independent when it equals $k$; if $k>n$ they are certainly dependent |
| A general proof | "given $u$, $v$, $w$ independent, prove..." | write a combination equal to $0$, collect coefficients of $u$, $v$, $w$, and set each to $0$ |

:::example Subspaces of a polynomial space (exam style)
In $P_2$ (polynomials of degree at most $2$), which of these are subspaces: $U=\{p: p(1)=0\}$, $V=\{p: p(0)=1\}$, $W=\{p: p(-x)=p(x)\}$?

**Solution.** *The set $U$.* The zero polynomial satisfies $0(1)=0$. If $p(1)=q(1)=0$, then $(p+q)(1)=0$ and $(kp)(1)=k\cdot0=0$. So $U$ is a subspace.

*The set $V$.* The zero polynomial takes the value $0\neq1$ at $0$, so $0\notin V$. Hence $V$ is not a subspace.

*The set $W$.* These are the even polynomials, of the form $a+cx^2$. The sum of two even polynomials and a multiple of an even polynomial are even, and the zero polynomial is even. So $W$ is a subspace.

Conclusion: $U$ and $W$ are subspaces, $V$ is not. A general remark: a condition "equals $0$" usually gives a subspace, while "equals a non-zero number" does not, because the set misses the zero vector.
:::

:::example Finding a parameter for membership of a span (exam style)
Let $v_1=(1, 2, 1)$, $v_2=(2, 1, -1)$ and $u=(1,m,2)$. Find $m$ such that $u\in\operatorname{span}\{v_1,v_2\}$.

**Solution.** We need $a$, $b$ with $u=av_1+bv_2$, that is
$$\begin{cases}a+2b=1\\2a+b=m\\a-b=2\end{cases}$$
From the first and third equations, $3b=-1$, so $b=-\frac13$ and $a=\frac53$. Substituting into the second: $m=\frac{10}3-\frac13=3$.

So $m=3$. Geometrically, $\operatorname{span}\{v_1,v_2\}$ is the plane through the origin with equation $x-y+z=0$ (its normal is $v_1\times v_2$), and requiring $u$ to lie on it also gives $1-m+2=0$, that is $m=3$. Two methods agreeing is a good sign that you can trust the answer.
:::

## Key terms

:::terms
- vector space | không gian vectơ
- subspace | không gian con
- linear combination | tổ hợp tuyến tính
- span | không gian sinh
- linearly independent | độc lập tuyến tính
- linearly dependent | phụ thuộc tuyến tính
- zero vector | vectơ không
:::

## Summary

- Vector space: a set with addition and scaling obeying the familiar rules; examples $\mathbb{R}^n$, $M_{m\times n}$, $P_n$, continuous functions.
- Subspace: closed under addition and scaling; always contains $0$.
- $u\in\operatorname{span}\{v_i\}$ exactly when the system $\sum c_iv_i=u$ has a solution.
- Independent: $\sum c_iv_i=0$ only when every $c_i=0$; test by rank (equal to the number of vectors) or determinant (non-zero).

## Practice

For subspace questions, try the zero vector first, then check closure. For independence questions, look for a vector that is a multiple or a sum of the others.

:::exercise
Which of these are subspaces of $\mathbb{R}^3$: $W_1=\{(x,y,z): 2x-y+z=0\}$, $W_2=\{(x,y,z): x=y^2\}$?

::hint
**What you need:** the subspace test.

**Steps:**
1. For $W_1$: check closure under addition and scaling.
2. For $W_2$: find a vector whose multiple leaves the set.

::solution
For $W_1$: if $u$ and $v$ satisfy $2x-y+z=0$, so do their sum and multiples, because the expression is linear and the right-hand side is $0$. So $W_1$ is a subspace.

For $W_2$: $u=(1, 1, 0)\in W_2$ since $1=1^2$, but $2u=(2, 2, 0)$ has $2\neq2^2$. So $W_2$ is not closed under scaling and is not a subspace.

**Answer.** $W_1$ is a subspace; $W_2$ is not.
:::

:::exercise
Prove that the set of symmetric $2\times2$ matrices is a subspace of $M_{2\times2}$.

::hint
**What you need:** $A$ is symmetric when $A^T=A$; $(A+B)^T=A^T+B^T$.

**Steps:**
1. The set is non-empty since it contains the zero matrix.
2. Check sums and multiples.

::solution
The zero matrix is symmetric, so the set is non-empty. If $A^T=A$ and $B^T=B$, then $(A+B)^T=A^T+B^T=A+B$ and $(kA)^T=kA^T=kA$. So sums and multiples of symmetric matrices are symmetric.

**Answer.** Proved.
:::

:::exercise
Decide whether $v_1=(1, 2, -1)$, $v_2=(2, 1, 1)$, $v_3=(3, 0, 3)$ are linearly independent. If they are dependent, give a relation.

::hint
**What you need:** the determinant of the matrix of the three vectors.

**Steps:**
1. Find the determinant.
2. If it is $0$, solve $av_1+bv_2+cv_3=0$.

::solution
We have
$$\begin{vmatrix}1&2&-1\\2&1&1\\3&0&3\end{vmatrix}=1(3-0)-2(6-3)+(-1)(0-3)=3-6+3=0,$$
so the vectors are linearly dependent. Solving $av_1+bv_2+cv_3=0$ gives a solution $(a,b,c)=(1, -2, 1)$: indeed $v_1-2v_2+v_3=(1-4+3,2-2+0,-1-2+3)=(0, 0, 0)$.

**Answer.** Dependent; $v_1-2v_2+v_3=0$.
:::

:::exercise
Find $m$ so that $(1,1,m)$, $(1,m,1)$, $(m,1,1)$ are linearly dependent.

::hint
**What you need:** three vectors in $\mathbb{R}^3$ are dependent exactly when the determinant is $0$.

**Steps:**
1. Add every column to column $1$ to get the factor $m+2$.
2. Set the determinant to $0$.

::solution
The determinant of these three vectors was found in the lesson on linear systems: $-(m+2)(m-1)^2$. It is $0$ when $m=1$ or $m=-2$.

For $m=1$ the three vectors coincide; for $m=-2$ their sum is $(0, 0, 0)$.

**Answer.** $m=1$ or $m=-2$.
:::

:::exercise
In $P_2$, write $p(x)=3+2x+x^2$ as a linear combination of $1$, $1+x$, $1+x+x^2$.

::hint
**What you need:** compare the coefficients of each power of $x$.

**Steps:**
1. Write $p=a\cdot1+b(1+x)+c(1+x+x^2)$.
2. Compare the coefficients of $x^2$, $x$ and the constant term.

::solution
Write $3+2x+x^2=a+b(1+x)+c(1+x+x^2)=(a+b+c)+(b+c)x+cx^2$. Comparing coefficients: $c=1$; $b+c=2$ so $b=1$; $a+b+c=3$ so $a=1$.

Therefore $p=1\cdot1+1\cdot(1+x)+1\cdot(1+x+x^2)$.

**Answer.** $p=1+(1+x)+(1+x+x^2)$.
:::

:::exercise
Let $u$, $v$, $w$ be linearly independent. Prove that $u+v$, $v+w$, $w+u$ are also linearly independent.

::hint
**What you need:** the definition of linear independence.

**Steps:**
1. Suppose $a(u+v)+b(v+w)+c(w+u)=0$; collect terms in $u$, $v$, $w$.
2. Use the independence of $u$, $v$, $w$ to get a system of equations.

::solution
Suppose $a(u+v)+b(v+w)+c(w+u)=0$. Collecting terms: $(a+c)u+(a+b)v+(b+c)w=0$. Since $u$, $v$, $w$ are independent,
$$a+c=0,\qquad a+b=0,\qquad b+c=0.$$
Adding the three equations: $2(a+b+c)=0$, so $a+b+c=0$. Subtracting each equation in turn gives $b=0$, $c=0$, $a=0$.

Therefore $u+v$, $v+w$, $w+u$ are linearly independent.

**Answer.** Proved.
:::

:::exercise
Is $W=\{(x,y,z)\in\mathbb R^3: xy=0\}$ a subspace of $\mathbb R^3$?

::hint
**What you need:** a subspace must be closed under addition; to disprove it, one counterexample is enough.

**Steps:**
1. Pick two vectors in $W$, one with $x=0$ and one with $y=0$.
2. Check their sum.

::solution
The vectors $(1, 0, 0)$ and $(0, 1, 0)$ are both in $W$, since $1\cdot0=0$ and $0\cdot1=0$. But their sum $(1, 1, 0)$ has $xy=1\neq0$, so it is not in $W$. Hence $W$ is not closed under addition. Geometrically, $W$ is the union of the planes $x=0$ and $y=0$, and a union of two subspaces is usually not a subspace.

**Answer.** No.
:::

:::exercise
Let $u$ and $v$ be linearly independent. Find $m$ such that $u+mv$ and $mu+v$ are linearly independent.

::hint
**What you need:** write a linear combination equal to $0$, collect the coefficients of $u$ and $v$, and use the independence of $u$ and $v$.

**Steps:**
1. Suppose $a(u+mv)+b(mu+v)=0$ and collect terms in $u$ and $v$.
2. The homogeneous system in $a$, $b$ has only the zero solution when its determinant is non-zero.

::solution
We get $(a+mb)u+(ma+b)v=0$. Since $u$ and $v$ are independent, $a+mb=0$ and $ma+b=0$. This system has only $a=b=0$ if and only if $\begin{vmatrix}1&m\\m&1\end{vmatrix}=1-m^2\neq0$. For $m=1$ the two vectors coincide; for $m=-1$ they are opposite.

**Answer.** $m\neq\pm1$.
:::

:::exercise Applied
A smoothie is made from banana and yoghurt. Suppose one serving of banana has $1$ g of protein and $27$ g of carbohydrate, and one serving of yoghurt has $10$ g of protein and $15$ g of carbohydrate. An athlete wants a smoothie with exactly $22$ g of protein and $84$ g of carbohydrate. How many servings of each are needed?

::hint
**What you need:** write $(22, 84)$ as a linear combination of $(1, 27)$ and $(10, 15)$.

**Steps:**
1. Set up $a+10b=22$, $27a+15b=84$.
2. Substitute $a=22-10b$.

::solution
We need $a(1, 27)+b(10, 15)=(22, 84)$, that is $a+10b=22$ and $27a+15b=84$. Substituting $a=22-10b$ into the second,
$$27(22-10b)+15b=84\iff594-255b=84\iff b=2.$$
So $a=2$.

Therefore the smoothie needs $2$ servings of banana and $2$ of yoghurt. The two nutrient vectors are linearly independent, so every target (protein, carbohydrate) has exactly one recipe, as long as the numbers found are not negative.

**Answer.** $2$ servings of banana, $2$ of yoghurt.
:::

:::exercise Challenge
In the space of functions on $\mathbb{R}$, prove that $e^x$, $e^{2x}$, $e^{3x}$ are linearly independent.

::hint
**What you need:** if a linear combination is the zero function, so are all its derivatives; the Vandermonde determinant.

**Steps:**
1. Suppose $ae^x+be^{2x}+ce^{3x}=0$ for all $x$; differentiate twice.
2. Put $x=0$ to get a system of three equations with a Vandermonde matrix.

::solution
Suppose $ae^x+be^{2x}+ce^{3x}=0$ for all $x$. Differentiating once and twice,
$$ae^x+2be^{2x}+3ce^{3x}=0,\qquad ae^x+4be^{2x}+9ce^{3x}=0.$$
Putting $x=0$ in all three equations,
$$a+b+c=0,\qquad a+2b+3c=0,\qquad a+4b+9c=0.$$
The coefficient matrix is the Vandermonde matrix for $1$, $2$, $3$, with determinant $(2-1)(3-1)(3-2)=2\neq0$. So the only solution is $a=b=c=0$.

Therefore the three functions are linearly independent. The same method shows that $e^{k_1x},\dots,e^{k_nx}$ with different $k_i$ are always independent, which matters a great deal when solving differential equations.

**Answer.** Proved.
:::

## Mini test

:::quiz
::mc NB
Which of these is a subspace of $\mathbb{R}^2$?
A. $\{(x,y): x+y=1\}$.
B. $\{(x,0): x\in\mathbb{R}\}$.
C. $\{(x,y): x\geq0\}$.
D. $\{(x,y): y=x^2\}$.
::key B
The $x$-axis is a line through the origin. Option A does not contain $0$; option C is not closed under multiplication by $-1$; option D is not closed under addition.

::mc TH
Which set of vectors is linearly dependent?
A. $(1, 0)$, $(0, 1)$.
B. $(1, 1)$, $(1, -1)$.
C. $(2, 1)$, $(1, 2)$.
D. $(1, 2)$, $(2, 4)$.
::key D
$(2, 4)=2(1, 2)$.

::mc TH
Write $(3, 5)=a(1, 1)+b(1, 2)$. Then $(a,b)$ is
A. $(2, 1)$.
B. $(3, 5)$.
C. $(1, 2)$.
D. $(5, 3)$.
::key C
$a+b=3$ and $a+2b=5$ give $b=2$, $a=1$.

::mc VD
The vectors $(1,m)$ and $(m,4)$ are linearly dependent when
A. $m=\pm2$.
B. $m=4$.
C. $m=0$.
D. $m=\pm4$.
::key A
$\begin{vmatrix}1&m\\m&4\end{vmatrix}=4-m^2=0$.

::tf NB TH TH VD
Let $u=(1, 0, 1)$, $v=(0, 1, 1)$, $w=(1, 1, 2)$. Decide whether each statement is true or false:
a) $w=u+v$.
b) $u$, $v$, $w$ are linearly independent.
c) $u$, $v$ are linearly independent.
d) The vector $(2, 3, 5)$ lies in $\operatorname{span}\{u,v\}$.
::key T F T T
a) True. b) False: it follows from a). c) True: the two vectors are not proportional. d) True: $2u+3v=(2, 3, 5)$.

::sa TH
Write $(5, 7)=a(1, 1)+b(1, 2)$. Find $a$.
::key 3
$a+b=5$ and $a+2b=7$ give $b=2$, $a=3$.

::sa VD
A glass of juice is mixed from two juices. Suppose one serving of the first has $(2, 30)$ (mg of vitamin C, kcal) and one serving of the second has $(5, 20)$. To get exactly $(14, 100)$, how many servings of the second juice are needed?
::key 2
$2a+5b=14$ and $30a+20b=100$ give $a=2$, $b=2$.
:::
