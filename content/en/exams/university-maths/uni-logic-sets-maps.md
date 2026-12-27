---
title: Logic, quantifiers, sets and maps
description: Read "for all" and "there exists" correctly, negate them without slips, handle set operations and tell injections, surjections and bijections apart.
minutes: 45
---

:::goals
- Read and write statements with the quantifiers $\forall$ and $\exists$, and negate them in the right order.
- Tell an implication apart from its converse and contrapositive, and use the words necessary and sufficient.
- Carry out set operations, including Cartesian products.
- Recognise injections, surjections and bijections and find inverse maps.
:::

In the second week of calculus you will meet a long sentence like this one: "The sequence $(u_n)$ has limit $L$ if for every $\varepsilon>0$ there is a natural number $N$ such that for every $n>N$ we have $|u_n-L|<\varepsilon$." It has three quantifiers in a row. Read quickly, it seems clear enough, but when you are asked to prove that a sequence does *not* converge, many students discover they have no idea where to begin.

The language of statements, sets and maps is the alphabet of university maths. You met most of it at school, so this lesson does not start from scratch. It focuses on the parts first-year courses use all the time and rarely explain again: negating a statement with several quantifiers, the contrapositive, and inverse maps.

:::note Where this sits in a syllabus
This matches chapter 1 (Sets, maps, complex numbers) of the first-year Algebra course at many engineering universities, and it underpins every proof in calculus.
:::

## Statements and logical connectives

A statement is a sentence that is either true or false, never both. From statements $P$ and $Q$ we can build new ones.

:::definition Basic connectives
- The negation $\overline{P}$ is true exactly when $P$ is false.
- The conjunction "$P$ and $Q$" ($P\wedge Q$) is true when both are true.
- The disjunction "$P$ or $Q$" ($P\vee Q$) is true when at least one of them is true.
- The implication $P\Rightarrow Q$ is false in exactly one case: $P$ true and $Q$ false.
:::

Why is "$P\Rightarrow Q$" true when $P$ is false? Think of the promise "If it rains, I'll bring an umbrella". On a sunny day the promise has not been broken, whether or not you carry an umbrella. It is broken only if it rains and you have no umbrella.

For an implication $P\Rightarrow Q$ we have its converse $Q\Rightarrow P$ and its contrapositive $\overline{Q}\Rightarrow\overline{P}$. The first two can differ in truth value, but the contrapositive always has the same truth value as the original. So when $P\Rightarrow Q$ is hard to prove directly, we may prove $\overline{Q}\Rightarrow\overline{P}$ instead. When $P\Rightarrow Q$ is true, we say $P$ is a **sufficient condition** for $Q$, and $Q$ is a **necessary condition** for $P$.

:::example Converse and contrapositive
Consider the statement "If an integer $n$ is divisible by $6$, then $n$ is divisible by $3$." State its converse and its contrapositive, and decide whether each of the three statements is true.

**Solution.** Let $P$ be "$n$ is divisible by $6$" and $Q$ be "$n$ is divisible by $3$".

The original statement $P\Rightarrow Q$ is true, because if $n=6k$ then $n=3\cdot(2k)$.

The converse $Q\Rightarrow P$ reads "If $n$ is divisible by $3$, then $n$ is divisible by $6$." It is false, because $n=3$ is divisible by $3$ but not by $6$.

The contrapositive $\overline{Q}\Rightarrow\overline{P}$ reads "If $n$ is not divisible by $3$, then $n$ is not divisible by $6$." It is true, because it has the same truth value as the original.

So the original statement and its contrapositive are true, and the converse is false. In other words, divisibility by $6$ is sufficient but not necessary for divisibility by $3$.
:::

## Quantifiers and how to negate them

:::definition Quantifiers
- $\forall x\in X,\ P(x)$ reads "for every $x$ in $X$, $P(x)$ holds".
- $\exists x\in X,\ P(x)$ reads "there exists $x$ in $X$ such that $P(x)$ holds".
:::

:::theorem Negating quantified statements
$$\overline{\forall x\in X,\ P(x)}\ \text{ is }\ \exists x\in X,\ \overline{P(x)};\qquad \overline{\exists x\in X,\ P(x)}\ \text{ is }\ \forall x\in X,\ \overline{P(x)}.$$
:::

The rule is natural. To refute "every student in the class has handed in the homework", you only need to point to **one** student who has not. With several quantifiers, work from left to right, swapping each $\forall$ for $\exists$ and vice versa, and negate the condition at the end. The set each quantifier runs over (such as $\varepsilon>0$) stays the same.

:::example Negating "bounded"
A sequence $(u_n)$ is called bounded if $\exists M>0,\ \forall n\in\mathbb{N},\ |u_n|\le M$. Write down the negation of this statement, then use it to show that the sequence $u_n=n^2$ is not bounded.

**Solution.** Swapping the quantifiers one by one and negating the final condition, we get: $(u_n)$ is not bounded if and only if
$$\forall M>0,\ \exists n\in\mathbb{N},\ |u_n|>M.$$

For $u_n=n^2$, take any $M>0$. Choose $n$ to be a natural number larger than $M$ (one always exists, since the natural numbers have no upper bound). Then $n\ge1$, so
$$|u_n|=n^2\ge n>M.$$

So for every $M>0$ there is an index $n$ with $|u_n|>M$, which means the sequence $u_n=n^2$ is not bounded.
:::

The order of quantifiers matters just as much. The statement "$\forall x\in\mathbb{R},\ \exists y\in\mathbb{R},\ x+y=0$" is true, because each $x$ has its own $y=-x$. But "$\exists y\in\mathbb{R},\ \forall x\in\mathbb{R},\ x+y=0$" is false, because no single $y$ makes $x+y=0$ for every $x$. In the definition of a limit, $N$ comes after $\varepsilon$ precisely so that $N$ is allowed to depend on $\varepsilon$.

## Sets and set operations

For sets $A$ and $B$ inside a universal set $X$, we have the intersection $A\cap B$, the union $A\cup B$, the difference $A\setminus B$ and the complement $\overline{A}=X\setminus A$. The two **De Morgan laws** link set operations with negation:
$$\overline{A\cup B}=\overline{A}\cap\overline{B},\qquad \overline{A\cap B}=\overline{A}\cup\overline{B}.$$

:::definition Cartesian product
The Cartesian product of $A$ and $B$ is the set of ordered pairs
$$A\times B=\{(a, b)\mid a\in A,\ b\in B\}.$$
If $A$ has $m$ elements and $B$ has $n$ elements, then $A\times B$ has $mn$ elements.
:::

The coordinate plane is exactly $\mathbb{R}\times\mathbb{R}=\mathbb{R}^2$. When you reach functions of several variables, you will work in $\mathbb{R}^2$ and $\mathbb{R}^3$ all the time.

:::example Operations on intervals
Let $A=[1, 5)$ and $B=(3, 7]$ be subsets of $\mathbb{R}$. Find $A\cap B$, $A\cup B$, $A\setminus B$ and $\overline{A}=\mathbb{R}\setminus A$.

**Solution.** Drawing both sets on a number line, the common part is the numbers greater than $3$ and less than $5$:
$$A\cap B=(3, 5).$$

The union consists of the numbers from $1$ to $7$, including both $1$ and $7$:
$$A\cup B=[1, 7].$$

The difference $A\setminus B$ consists of the numbers of $A$ that are not greater than $3$, so $3$ itself is included:
$$A\setminus B=[1, 3].$$

The complement of $A$ in $\mathbb{R}$ is $\overline{A}=(-\infty, 1)\cup[5, +\infty)$.

So $A\cap B=(3, 5)$, $A\cup B=[1, 7]$, $A\setminus B=[1, 3]$ and $\overline{A}=(-\infty, 1)\cup[5, +\infty)$.
:::

:::graph The sets $A=[1, 5)$ and $B=(3, 7]$ on a number line
alt: A number line with set A from 1 to 5 (1 included, 5 excluded) above and set B from 3 to 7 (3 excluded, 7 included) below, overlapping between 3 and 5
x: 0..8
y: -1.5..1.5
segment: (1, 0.5) (5, 0.5)
point: (1, 0.5) "1" above
open: (5, 0.5) "5" above
segment: (3, -0.5) (7, -0.5)
open: (3, -0.5) "3" below
point: (7, -0.5) "7" below
label: (0.4, 0.5) "A"
label: (7.6, -0.5) "B"
:::

## Maps, images and preimages

:::definition Map
A map $f: X\to Y$ is a rule that assigns to **each** element $x\in X$ **exactly one** element $f(x)\in Y$.
- For $A\subset X$, the image of $A$ is $f(A)=\{f(x)\mid x\in A\}$.
- For $B\subset Y$, the preimage of $B$ is $f^{-1}(B)=\{x\in X\mid f(x)\in B\}$.
:::

:::definition Injection, surjection, bijection
- $f$ is an **injection** if $f(x_1)=f(x_2)$ implies $x_1=x_2$: different elements have different images.
- $f$ is a **surjection** if $f(X)=Y$: every $y\in Y$ is the image of at least one $x$.
- $f$ is a **bijection** if it is both. It then has an inverse map $f^{-1}: Y\to X$, with $f^{-1}(y)=x$ exactly when $f(x)=y$.
:::

A useful way to remember: for each $y\in Y$, count the solutions $x\in X$ of the equation $f(x)=y$. Injective means there is always *at most one* solution, surjective means there is always *at least one*, and bijective means there is always *exactly one*. Notice that the same formula may or may not give a bijection, depending on the domain and codomain: $x\mapsto x^2$ is not injective on $\mathbb{R}$, but it is a bijection from $[0, +\infty)$ onto $[0, +\infty)$, with inverse $y\mapsto\sqrt y$.

:::example Finding an inverse map
Prove that $f:\mathbb{R}\setminus\{1\}\to\mathbb{R}\setminus\{2\}$, $f(x)=\dfrac{2x+1}{x-1}$ is a bijection, and find its inverse.

**Solution.** Take $y\in\mathbb{R}\setminus\{2\}$. We solve $f(x)=y$ for $x\neq1$:
$$\begin{aligned}
\frac{2x+1}{x-1}=y&\iff 2x+1=y(x-1)\\
&\iff x(y-2)=y+1\\
&\iff x=\frac{y+1}{y-2}\quad(\text{since } y\neq2).
\end{aligned}$$

This value is not $1$, because $\dfrac{y+1}{y-2}=1$ would give $y+1=y-2$, which is impossible. So for every $y\neq2$ the equation $f(x)=y$ has exactly one solution $x\in\mathbb{R}\setminus\{1\}$.

Hence $f$ is a bijection, and its inverse is $f^{-1}:\mathbb{R}\setminus\{2\}\to\mathbb{R}\setminus\{1\}$, $f^{-1}(y)=\dfrac{y+1}{y-2}$.
:::

:::example Converting temperatures: a familiar bijection
The formula converting degrees Celsius to degrees Fahrenheit is $F=1.8C+32$. Show that it is a bijection from $\mathbb{R}$ onto $\mathbb{R}$, find the formula for converting back, and find the Celsius temperature that corresponds to $98.6^\circ$F.

**Solution.** Consider $f:\mathbb{R}\to\mathbb{R}$, $f(C)=1.8C+32$. For every $F\in\mathbb{R}$, the equation $1.8C+32=F$ has exactly one solution
$$C=\frac{F-32}{1.8}.$$

So $f$ is a bijection, and the formula for converting back is $C=\dfrac{F-32}{1.8}$.

Substituting $F=98.6$, we get $C=\dfrac{98.6-32}{1.8}=\dfrac{66.6}{1.8}=37$.

So $98.6^\circ$F corresponds to $37^\circ$C. Because the conversion is a bijection, each Fahrenheit reading matches exactly one Celsius reading, so the two scales can never be confused.
:::

:::warning Common slips
- **Negating "and" but keeping "and".** The negation of "$x>0$ and $x<3$" is "$x\le0$ **or** $x\ge3$", exactly as De Morgan's laws say.
- **Negating the range of a quantifier.** The negation of "$\forall\varepsilon>0,\dots$" is "$\exists\varepsilon>0,\dots$", not "$\exists\varepsilon\le0$". The quantifier changes; the set $\varepsilon>0$ stays.
- **Mixing up converse and contrapositive.** Proving the converse does not prove the original statement.
- **Thinking only bijections have $f^{-1}(B)$.** The preimage $f^{-1}(B)$ of a set makes sense for every map. Only the *inverse map* $f^{-1}$ needs $f$ to be a bijection.
:::

## Common exam question types

Logic, sets and maps often make up the first question of a Linear Algebra exam (chapter 1). The questions are light on computation but demand careful writing: each step of reasoning needs a reason, and an "obvious" direction still has to be written out.

| Type | How to spot it | What to do |
|---|---|---|
| Negating a quantified statement | $\forall$, $\exists$, "for all", "there exists" | swap $\forall\leftrightarrow\exists$ and negate the last part; "$P\Rightarrow Q$" negates to "$P$ and not $Q$" |
| Proving a set identity | $A\setminus(B\cup C)=\dots$ | take $x$ in the left side and show it is in the right side, then do the reverse |
| Operations on intervals | subsets of $\mathbb R$ given by inequalities | solve each condition and draw them on a number line |
| Injectivity | "is $f$ injective?" | assume $f(x_1)=f(x_2)$ and deduce $x_1=x_2$; to disprove, give two different points with the same image |
| Surjectivity, finding the image | "surjective?", "find $f(X)$" | for an arbitrary $y$, solve $f(x)=y$ and see whether it has a solution in the domain |
| Preimages | "$f^{-1}(B)$" | solve the inequality $f(x)\in B$ (no inverse map is needed) |

:::example Proving a set identity (exam style)
Prove that for all sets $A$, $B$, $C$: $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$.

**Solution.** *The inclusion $\subset$.* Take $x\in A\setminus(B\cup C)$. Then $x\in A$ and $x\notin B\cup C$, that is $x\notin B$ and $x\notin C$. Hence $x\in A\setminus B$ and $x\in A\setminus C$, so $x$ lies in the right side.

*The inclusion $\supset$.* Take $x\in(A\setminus B)\cap(A\setminus C)$. Then $x\in A$, $x\notin B$ and $x\notin C$, so $x\notin B\cup C$, that is $x\in A\setminus(B\cup C)$.

Each set contains the other, so they are equal. This is De Morgan's law "inside $A$": removing a union is the same as removing each part and intersecting. A Venn diagram helps you believe the result, but the exam needs the element-by-element argument above.
:::

:::example Injectivity, surjectivity and the image (exam style)
Let $f:\mathbb R\to\mathbb R$, $f(x)=\dfrac{2x}{1+x^2}$. Is $f$ injective? Surjective? Find $f(\mathbb R)$.

**Solution.** *Not injective.* We have $f(2)=\frac45$ and $f\left(\frac12\right)=\frac{1}{5/4}=\frac45$: two different points with the same image.

*The image.* Since $1+x^2\geq2|x|$ (the AM–GM inequality, or $(|x|-1)^2\geq0$), we get $|f(x)|\leq1$. Conversely, for $y\in[-1,1]$ the equation $yx^2-2x+y=0$ has a solution: if $y=0$ then $x=0$; if $y\neq0$ the reduced discriminant $1-y^2\geq0$. So $f(\mathbb R)=[-1,1]$.

*Not surjective.* The image is $[-1,1]\neq\mathbb R$; for instance no $x$ gives $f(x)=2$.

So $f$ is neither injective nor surjective, and $f(\mathbb R)=[-1,1]$. Note that surjectivity depends on the target set: viewed as $f:\mathbb R\to[-1,1]$, the map is surjective.
:::

## Key terms

:::terms
- statement, proposition | mệnh đề
- implication | mệnh đề kéo theo
- converse | mệnh đề đảo
- contrapositive | mệnh đề phản đảo
- necessary / sufficient condition | điều kiện cần / đủ
- universal / existential quantifier | lượng từ với mọi / tồn tại
- Cartesian product | tích Descartes
- map, mapping | ánh xạ
- image / preimage | ảnh / nghịch ảnh
- injection / surjection / bijection | đơn ánh / toàn ánh / song ánh
- inverse map | ánh xạ ngược
:::

## Summary

- $P\Rightarrow Q$ is false only when $P$ is true and $Q$ is false; the contrapositive $\overline{Q}\Rightarrow\overline{P}$ always has the same truth value.
- To negate a quantified statement: swap $\forall\leftrightarrow\exists$ from left to right, keep the ranges, negate the final condition.
- Changing the order of quantifiers changes the meaning.
- Injective, surjective, bijective: the equation $f(x)=y$ has at most one, at least one, exactly one solution.
- Find an inverse map by solving $f(x)=y$ for $x$.

## Practice

Give each problem an honest try before opening the solution; a few rough lines of your own make the worked answer much easier to remember.

:::exercise
Write down the negation of the statement "$\forall x\in\mathbb{R},\ x^2-2x+2>0$" and decide which of the two is true.

::hint
**What you need:** the negation of $\forall x,\ P(x)$ is $\exists x,\ \overline{P(x)}$.

**Steps:**
1. Swap the quantifier and negate the inequality.
2. Write $x^2-2x+2$ as a square plus a constant.

::solution
The negation is "$\exists x\in\mathbb{R},\ x^2-2x+2\le0$".

For every $x\in\mathbb{R}$ we have
$$x^2-2x+2=(x-1)^2+1\ge1>0.$$

So the original statement is true and its negation is false.

Hence the statement "$\forall x\in\mathbb{R},\ x^2-2x+2>0$" is true.

**Answer.** Negation: $\exists x\in\mathbb{R},\ x^2-2x+2\le0$; the original statement is true.
:::

:::exercise
Consider the statement "If the sum of the digits of a natural number is divisible by $9$, then the number is divisible by $3$." State its converse and contrapositive, and decide whether each of the three statements is true.

::hint
**What you need:** the divisibility tests for $9$ and $3$; the contrapositive has the same truth value as the original.

**Steps:**
1. A digit sum divisible by $9$ means the number is divisible by $9$.
2. Find a counterexample to the converse.

::solution
The original statement is true: if the digit sum is divisible by $9$, the number is divisible by $9$, and since $9$ is divisible by $3$, the number is divisible by $3$.

Converse: "If a natural number is divisible by $3$, then the sum of its digits is divisible by $9$." This is false: $12$ is divisible by $3$, but its digit sum is $3$, which is not divisible by $9$.

Contrapositive: "If a natural number is not divisible by $3$, then the sum of its digits is not divisible by $9$." This is true, because it has the same truth value as the original.

So the original statement and its contrapositive are true, and the converse is false.

**Answer.** Original true, converse false (counterexample $12$), contrapositive true.
:::

:::exercise
Let $A=\{x\in\mathbb{R}\mid x^2-5x+4\le0\}$ and $B=\{x\in\mathbb{R}\mid |x-3|<2\}$. Find $A\cap B$, $A\cup B$, $A\setminus B$ and $B\setminus A$.

::hint
**What you need:** solving a quadratic inequality and an inequality with an absolute value.

**Steps:**
1. $x^2-5x+4=(x-1)(x-4)$.
2. $|x-3|<2\iff -2<x-3<2$.

::solution
We have $x^2-5x+4=(x-1)(x-4)\le0\iff1\le x\le4$, so $A=[1, 4]$.

We have $|x-3|<2\iff-2<x-3<2\iff1<x<5$, so $B=(1, 5)$.

Drawing both on a number line, we get
$$A\cap B=(1, 4],\quad A\cup B=[1, 5),\quad A\setminus B=\{1\},\quad B\setminus A=(4, 5).$$

So $A\cap B=(1, 4]$, $A\cup B=[1, 5)$, $A\setminus B=\{1\}$ and $B\setminus A=(4, 5)$.

**Answer.** $(1, 4]$, $[1, 5)$, $\{1\}$, $(4, 5)$.
:::

:::exercise
Let $A=\{1, 2, 3\}$ and $B=\{a, b\}$.

a) How many elements does $A\times B$ have?

b) How many maps are there from $A$ to $B$? How many of them are surjections, and how many are injections?

::hint
**What you need:** each element of $A$ has $2$ choices of image; an injection from $A$ to $B$ needs $A$ to have no more elements than $B$.

**Steps:**
1. Count the maps with the multiplication principle.
2. Remove the maps that are not surjective (all elements sent to the same image).

::solution
a) By the multiplication principle, $A\times B$ has $3\cdot2=6$ elements.

b) Each of $1$, $2$, $3$ has $2$ choices of image in $B$, so there are $2^3=8$ maps from $A$ to $B$.

A map fails to be surjective when its image has only one element, that is, when every element goes to $a$, or every element goes to $b$. There are $2$ such maps, so the number of surjections is $8-2=6$.

Since $A$ has $3$ elements and $B$ only $2$, by the pigeonhole principle two elements of $A$ always share an image. So there are no injections.

Hence $A\times B$ has $6$ elements; there are $8$ maps, of which $6$ are surjections and $0$ are injections.

**Answer.** a) $6$; b) $8$ maps, $6$ surjections, $0$ injections.
:::

:::exercise
Let $f:\mathbb{R}\to\mathbb{R}$, $f(x)=3x-5$. Prove that $f$ is a bijection, find $f^{-1}$ and compute $f\circ f$.

::hint
**What you need:** solve $f(x)=y$ for $x$; $(f\circ f)(x)=f\big(f(x)\big)$.

**Steps:**
1. Solve $3x-5=y$.
2. Substitute $f(x)$ for $x$ in the formula for $f$.

::solution
For each $y\in\mathbb{R}$, the equation $3x-5=y$ has exactly one solution $x=\dfrac{y+5}{3}$. So $f$ is a bijection and
$$f^{-1}(y)=\frac{y+5}{3}.$$

We have
$$(f\circ f)(x)=f\big(f(x)\big)=3(3x-5)-5=9x-20.$$

Hence $f$ is a bijection, $f^{-1}(x)=\dfrac{x+5}{3}$ and $(f\circ f)(x)=9x-20$.

**Answer.** $f^{-1}(x)=\dfrac{x+5}{3}$; $(f\circ f)(x)=9x-20$.
:::

:::exercise
Let $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2-4x$. Find the image $f([0, 3])$ and the preimage $f^{-1}(\{-3\})$. Is $f$ injective?

::hint
**What you need:** $f(x)=(x-2)^2-4$; the preimage of $\{-3\}$ is the solution set of $f(x)=-3$.

**Steps:**
1. Find the least and greatest values of $f$ on $[0, 3]$.
2. Solve $x^2-4x=-3$.

::solution
We have $f(x)=(x-2)^2-4$. On $[0, 3]$, as $x$ goes from $0$ to $2$, $f$ decreases from $0$ to $-4$, and as $x$ goes from $2$ to $3$, $f$ increases from $-4$ to $-3$. Since $f$ is continuous,
$$f([0, 3])=[-4, 0].$$

The preimage $f^{-1}(\{-3\})$ is the solution set of $x^2-4x=-3$, that is $x^2-4x+3=0$, or $(x-1)(x-3)=0$. So
$$f^{-1}(\{-3\})=\{1, 3\}.$$

Since $f(1)=f(3)=-3$ but $1\neq3$, $f$ is not injective.

Hence $f([0, 3])=[-4, 0]$, $f^{-1}(\{-3\})=\{1, 3\}$ and $f$ is not injective.

**Answer.** $[-4, 0]$; $\{1, 3\}$; not injective.
:::

:::exercise
A function $f$ is continuous at $0$ if $\forall\varepsilon>0,\ \exists\delta>0,\ \forall x:\ |x|<\delta\Rightarrow|f(x)-f(0)|<\varepsilon$. Write the negation, that is, the condition for $f$ not to be continuous at $0$.

::hint
**What you need:** the negation of $\forall$ is $\exists$ and vice versa; the negation of "$P\Rightarrow Q$" is "$P$ and not $Q$".

**Steps:**
1. Swap the three quantifiers in turn.
2. Negate the implication at the end.

::solution
Change $\forall\varepsilon$ to $\exists\varepsilon$, $\exists\delta$ to $\forall\delta$, $\forall x$ to $\exists x$, and "$|x|<\delta\Rightarrow|f(x)-f(0)|<\varepsilon$" to "$|x|<\delta$ and $|f(x)-f(0)|\geq\varepsilon$". In words: there is an error threshold $\varepsilon$ such that, however small an interval $\delta$ you choose, some point $x$ in it makes $f(x)$ differ from $f(0)$ by at least $\varepsilon$.

**Answer.** $\exists\varepsilon>0,\ \forall\delta>0,\ \exists x:\ |x|<\delta$ and $|f(x)-f(0)|\geq\varepsilon$.
:::

:::exercise
Let $f:\mathbb R\to\mathbb R$, $f(x)=x^2-2x$. Find the preimage $f^{-1}([0,1])$.

::hint
**What you need:** $f^{-1}(B)=\{x: f(x)\in B\}$; here that means solving two inequalities.

**Steps:**
1. Solve $x^2-2x\geq0$.
2. Solve $x^2-2x\leq1$, then intersect.

::solution
$x^2-2x\geq0$ when $x\leq0$ or $x\geq2$. $x^2-2x-1\leq0$ when $1-\sqrt2\leq x\leq1+\sqrt2$. Intersecting the two conditions gives two intervals.

**Answer.** $f^{-1}([0,1])=\left[1-\sqrt2,0\right]\cup\left[2,1+\sqrt2\right]$.
:::

:::exercise Applied
A university has $5000$ first-year students. The registry wants to give each student a code made of $1$ capital letter (out of $26$) followed by $2$ digits, so that different students get different codes. Can this be done? If not, suggest a code format that works.

::hint
**What you need:** giving everyone a different code is an injection from the set of students into the set of codes; between finite sets an injection exists only if the domain has no more elements than the codomain.

**Steps:**
1. Count the possible codes.
2. Compare with $5000$.

::solution
Assigning codes is a map $f$ from the set $S$ of $5000$ students into the set $M$ of codes. Requiring different students to have different codes means $f$ must be an injection.

By the multiplication principle, the number of codes with $1$ letter and $2$ digits is $26\cdot10\cdot10=2600$.

If $f$ were an injection, the $5000$ students would have $5000$ different codes, so $M$ would need at least $5000$ elements. But $M$ has only $2600$ elements, so there is no injection from $S$ into $M$.

With $2$ letters and $2$ digits there are $26^2\cdot10^2=67600$ codes, more than $5000$, so every student can get their own code.

So the format "1 letter + 2 digits" is not enough; "2 letters + 2 digits" ($67600$ codes) is enough.

**Answer.** Not possible ($2600<5000$); use $2$ letters and $2$ digits.
:::

:::exercise Challenge
Let $f: X\to Y$ and $g: Y\to Z$.

a) Prove that if $g\circ f$ is injective, then $f$ is injective.

b) Give an example in which $g\circ f$ is injective but $g$ is not.

::hint
**What you need:** the definition of injective: $f(x_1)=f(x_2)\Rightarrow x_1=x_2$.

**Steps:**
1. Assume $f(x_1)=f(x_2)$ and apply $g$ to both sides.
2. Try $f(x)=e^x$ and $g(x)=x^2$ on $\mathbb{R}$.

::solution
a) Suppose $x_1, x_2\in X$ satisfy $f(x_1)=f(x_2)$. Applying $g$ to both sides gives
$$(g\circ f)(x_1)=g\big(f(x_1)\big)=g\big(f(x_2)\big)=(g\circ f)(x_2).$$

Since $g\circ f$ is injective, $x_1=x_2$. Hence $f$ is injective.

b) Take $f:\mathbb{R}\to\mathbb{R}$, $f(x)=e^x$ and $g:\mathbb{R}\to\mathbb{R}$, $g(y)=y^2$. Then $(g\circ f)(x)=e^{2x}$. The function $e^{2x}$ is increasing on $\mathbb{R}$, so $g\circ f$ is injective.

However $g(1)=g(-1)=1$, so $g$ is not injective. The reason is that $g$ only ever "meets" the positive values of $f$, so the point $-1$ is never used.

So the statement in part a) holds, and the example in part b) shows that nothing can be concluded about whether $g$ is injective.

**Answer.** a) Proved; b) $f(x)=e^x$, $g(y)=y^2$.
:::

## Mini test

:::quiz
::mc NB
The negation of the statement "$\exists x\in\mathbb{R},\ x^2<0$" is
A. $\exists x\in\mathbb{R},\ x^2\ge0$.
B. $\forall x\in\mathbb{R},\ x^2\ge0$.
C. $\forall x\in\mathbb{R},\ x^2<0$.
D. $\exists x\in\mathbb{R},\ x^2>0$.
::key B
Swap $\exists$ for $\forall$ and negate $x^2<0$ to $x^2\ge0$. Option A negates the condition but forgets to swap the quantifier.

::mc NB
The contrapositive of the implication $P\Rightarrow Q$ is
A. $Q\Rightarrow P$.
B. $\overline{P}\Rightarrow\overline{Q}$.
C. $P\Rightarrow\overline{Q}$.
D. $\overline{Q}\Rightarrow\overline{P}$.
::key D
The contrapositive is $\overline{Q}\Rightarrow\overline{P}$, and it has the same truth value as $P\Rightarrow Q$. Option A is the converse; option B negates both sides without swapping them.

::mc TH
Let $A=(-2, 3]$ and $B=[0, 5)$. The set $A\setminus B$ is
A. $(-2, 0]$.
B. $[3, 5)$.
C. $(-2, 0)$.
D. $(-2, 5)$.
::key C
Remove from $A$ every number from $0$ upwards; $0$ belongs to $B$, so it is removed too, giving $A\setminus B=(-2, 0)$.

::mc VD
Which of the following is a bijection from $\mathbb{R}$ onto $\mathbb{R}$?
A. $f(x)=x^3+1$.
B. $f(x)=x^2$.
C. $f(x)=e^x$.
D. $f(x)=\sin x$.
::key A
The equation $x^3+1=y$ always has exactly one solution $x=\sqrt[3]{y-1}$. The functions $x^2$ and $\sin x$ are not injective; $e^x$ never takes negative values, so it is not surjective.

::tf TH TH TH VD
Let $f:\mathbb{R}\to\mathbb{R}$, $f(x)=x^2+1$. Decide whether each statement is true or false.
a) $f$ is injective.
b) $f(\mathbb{R})=[1, +\infty)$.
c) $f^{-1}(\{5\})=\{2\}$.
d) The map $g:[0, +\infty)\to[1, +\infty)$, $g(x)=x^2+1$ is a bijection.
::key F T F T
a) False: $f(1)=f(-1)=2$. b) True: $x^2+1\ge1$, and every $y\ge1$ equals $f\big(\sqrt{y-1}\big)$. c) False: $x^2+1=5$ has two solutions, so $f^{-1}(\{5\})=\{-2, 2\}$. d) True: for each $y\ge1$ there is exactly one $x=\sqrt{y-1}\ge0$.

::sa VD
How many injections are there from the set $\{1, 2, 3\}$ into the set $\{a, b, c, d\}$?
::key 24
Element $1$ has $4$ choices of image, element $2$ then has $3$, and element $3$ has $2$, so there are $4\cdot3\cdot2=24$ injections.

::sa VD
A class has $30$ students, and each signs up for exactly one of $4$ academic clubs. At least how many students must the most popular club have, whatever the choices?
::key 8
If every club had at most $7$ students, the class would have at most $4\cdot7=28<30$ students, which is impossible. The split $8,8,7,7$ adds up to $30$, so the guaranteed number is $8$.
:::
