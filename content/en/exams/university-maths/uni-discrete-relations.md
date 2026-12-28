---
title: Relations, equivalence relations and partial orders
description: Properties of relations, matrices, equivalence relations and partitions, partial orders, Hasse diagrams and transitive closure.
minutes: 55
---

:::goals
- Check the four properties of a relation: reflexive, symmetric, antisymmetric, transitive.
- Represent a relation by a matrix and a directed graph.
- Find equivalence classes and understand the link between equivalence relations and partitions.
- Draw the Hasse diagram of a partial order, find greatest, least, maximal and minimal elements, and sort topologically.
:::

"Divides", "is at most", "is in the same class as", "is a prerequisite of": every day we talk about relationships between objects. Discrete mathematics wraps all of them into one idea, a **relation**, and asks general questions: is this relation symmetric, is it transitive? Once you can answer those, you know at once what kind of relation it is and what you can do with it.

The two most important kinds are **equivalence relations**, which group "alike" things together, and **orders**, which arrange things. Databases, compilers and operating-system schedulers all rest on these two ideas.

:::note This lesson in the syllabus
Matches the relations chapter of Discrete Mathematics at many engineering universities; in ACM CS2023 it belongs to sets, relations and functions in discrete mathematics.
:::

## Relations and the four properties

:::definition Binary relation
A **relation** $R$ on a set $A$ is a subset of $A\times A$. We write $aRb$ when $(a,b)\in R$.
:::

:::definition Properties of relations
A relation $R$ on $A$ is:
- **reflexive** if $aRa$ for every $a\in A$;
- **symmetric** if $aRb$ implies $bRa$;
- **antisymmetric** if $aRb$ and $bRa$ imply $a=b$;
- **transitive** if $aRb$ and $bRc$ imply $aRc$.
:::

For finite $A$, represent $R$ by a **matrix** $M=(m_{ij})$ with $m_{ij}=1$ when $a_iRa_j$ and $m_{ij}=0$ otherwise. Reflexive means the diagonal is all $1$s; symmetric means $M$ is symmetric; antisymmetric means no pair $m_{ij}=m_{ji}=1$ with $i\neq j$.

:::example Checking properties
Consider these relations on $\mathbb Z$: a) $aRb\iff a\leq b$; b) $aRb\iff\lvert a-b\rvert\leq1$.

**Solution.** a) Reflexive ($a\leq a$), antisymmetric ($a\leq b$ and $b\leq a$ give $a=b$), transitive. Not symmetric: $1\leq2$ but $2\not\leq1$.

b) Reflexive ($\lvert a-a\rvert=0$) and symmetric. Not transitive: $0R1$ and $1R2$ but $\lvert0-2\rvert=2>1$. Not antisymmetric: $0R1$ and $1R0$ although $0\neq1$.
:::

## Equivalence relations

:::definition Equivalence relation and equivalence class
An **equivalence relation** is reflexive, symmetric and transitive. The **equivalence class** of $a$ is $[a]=\{x\in A: xRa\}$.
:::

:::theorem Equivalence relations and partitions
The equivalence classes of an equivalence relation on $A$ form a **partition** of $A$: they are non-empty, pairwise disjoint and their union is $A$. Conversely, every partition of $A$ determines exactly one equivalence relation: "lies in the same part".
:::

:::example Congruence modulo $3$
On $\mathbb Z$, let $aRb\iff3\mid(a-b)$. Show that $R$ is an equivalence relation and find its classes.

**Solution.** Reflexive: $3\mid0$. Symmetric: if $3\mid(a-b)$ then $3\mid(b-a)$. Transitive: if $3\mid(a-b)$ and $3\mid(b-c)$ then $3\mid(a-c)$, because $a-c=(a-b)+(b-c)$.

There are three classes: $[0]=\{\dots,-3,0,3,6,\dots\}$, $[1]=\{\dots,-2,1,4,7,\dots\}$, $[2]=\{\dots,-1,2,5,8,\dots\}$. They cover $\mathbb Z$ and do not overlap.
:::

## Partial orders and Hasse diagrams

:::definition Partial order
A **partial order** is reflexive, antisymmetric and transitive. Two elements $a,b$ are **comparable** if $aRb$ or $bRa$. If every pair is comparable, the order is a **total order**.
:::

To draw a finite partial order we use a **Hasse diagram**: put $b$ higher than $a$ when $a\preceq b$, and join $a$ to $b$ only when $b$ is "immediately above" $a$ (nothing lies between). Reflexive loops and edges implied by transitivity are left out.

:::example Divisors of $12$ under divisibility
Draw the Hasse diagram of $\{1,2,3,4,6,12\}$ under divisibility and find the special elements.

**Solution.** $1$ divides everything, so it is at the bottom; $12$ is divisible by everything, so it is at the top. The edges: $1-2$, $1-3$, $2-4$, $2-6$, $3-6$, $4-12$, $6-12$. There is no edge $1-4$ because $2$ lies between $1$ and $4$.

The least element is $1$ and the greatest is $12$. The numbers $4$ and $3$ are not comparable: $4\nmid3$ and $3\nmid4$, so this is not a total order.
:::

:::diagram Hasse diagram of the divisors of $12$ under divisibility
alt: Six points in four levels: 1 at the bottom; 2 and 3 on the second level; 4 and 6 on the third; 12 at the top. Segments join 1 to 2, 1 to 3, 2 to 4, 2 to 6, 3 to 6, 4 to 12, 6 to 12
point n1 0,0 below "1"
point n2 -1.2,1.4 left "2"
point n3 1.2,1.4 right "3"
point n4 -1.2,2.8 left "4"
point n6 1.2,2.8 right "6"
point n12 0,4.2 above "12"
segment n1 n2
segment n1 n3
segment n2 n4
segment n2 n6
segment n3 n6
segment n4 n12
segment n6 n12
:::

A **maximal element** has nothing strictly above it; a **greatest element** is above or equal to every element. A greatest element (if it exists) is unique and maximal, but a set can have several maximal elements and no greatest one. For example, in $\{2,3,4,6\}$ under divisibility, $4$ and $6$ are both maximal.

A **topological sort** lists the elements of a finite partial order so that $a$ comes before $b$ whenever $a\preceq b$. The method: repeatedly remove a minimal element.

## Transitive closure

The **transitive closure** of $R$ is the smallest transitive relation containing $R$: add $(a,c)$ whenever there is a path $a\to\dots\to c$ in the graph of $R$. For example, if $R=\{(1,2),(2,3),(3,4)\}$, the transitive closure adds $(1,3),(2,4),(1,4)$. For large sets we use Warshall's algorithm on the matrix.

## Common exam question types

A question on relations usually includes: checking the properties of a relation given by a formula or a matrix, proving a relation is an equivalence and describing its classes, and drawing a Hasse diagram. To conclude that a property **fails**, one concrete counterexample is enough.

| Type | How to recognise it | Method |
|---|---|---|
| Checking properties | $R$ given by a formula or a matrix | go through the four properties; give a counterexample for each one that fails |
| Proving equivalence | "show that $R$ is an equivalence relation" | reflexive, symmetric, transitive; then describe $[a]$ |
| Orders and Hasse diagrams | divisibility, inclusion | draw from the bottom up, joining only "immediately above" pairs |
| Special elements | greatest, maximal, upper bound | read from the Hasse diagram |
| Counting relations | "how many reflexive, symmetric… relations" | count the free entries of the matrix |

:::example A relation given by a matrix (exam)
The relation $R$ on $\{1,2,3\}$ has matrix $M=\begin{pmatrix}1&1&0\\1&1&0\\0&0&1\end{pmatrix}$. Which properties does $R$ have?

**Solution.** The diagonal is all $1$s: reflexive. $M$ is symmetric: $R$ is symmetric. Not antisymmetric, since $m_{12}=m_{21}=1$. Transitive: the pairs are $(1,1),(1,2),(2,1),(2,2),(3,3)$, and every chain of two pairs gives a pair in $R$. So $R$ is an equivalence relation with classes $\{1,2\}$ and $\{3\}$.
:::

:::example Counting relations (exam)
How many relations are there on an $n$-element set? How many reflexive ones? How many symmetric ones?

**Solution.** The matrix has $n^2$ entries, each $0$ or $1$: $2^{n^2}$ relations. Reflexive: the $n$ diagonal entries must be $1$, leaving $n^2-n$ free entries: $2^{n^2-n}$. Symmetric: choose only the diagonal and the upper half, $n+\frac{n(n-1)}2=\frac{n(n+1)}2$ entries: $2^{n(n+1)/2}$.
:::

## Key terms

:::terms
- binary relation | quan hệ hai ngôi
- reflexive, symmetric | phản xạ, đối xứng
- antisymmetric, transitive | phản xứng, bắc cầu
- equivalence relation | quan hệ tương đương
- equivalence class | lớp tương đương
- partition | phân hoạch
- partial order, total order | thứ tự bộ phận, thứ tự toàn phần
- Hasse diagram | biểu đồ Hasse
- maximal element, greatest element | phần tử tối đại, phần tử lớn nhất
- transitive closure | bao đóng bắc cầu
- topological sort | sắp xếp tô pô
:::

## Summary

- Four properties: reflexive, symmetric, antisymmetric, transitive; show one fails with a counterexample.
- Equivalence = reflexive + symmetric + transitive; the classes form a partition.
- Partial order = reflexive + antisymmetric + transitive; draw it as a Hasse diagram.
- A greatest element is unique; there can be many maximal elements.
- Relations on an $n$-set: $2^{n^2}$; reflexive $2^{n^2-n}$; symmetric $2^{n(n+1)/2}$.

## Practice

For every property you believe fails, write down a specific numerical counterexample. It is the surest way not to slip, and it is what the marker wants to see.

:::exercise
Consider $R=\{(1,1),(1,2),(2,1),(2,2),(3,3),(3,1)\}$ on $\{1,2,3\}$. Which of the four properties does $R$ have?

::hint
**What you need:** the four properties.

**Steps:**
1. Check the diagonal.
2. $(3,1)$ is there, but is $(1,3)$?

::solution
Reflexive: $(1,1),(2,2),(3,3)$ are there. Not symmetric: $(3,1)\in R$ but $(1,3)\notin R$. Not antisymmetric: $(1,2),(2,1)\in R$. Not transitive: $(3,1),(1,2)\in R$ but $(3,2)\notin R$.

**Answer.** Only reflexive.
:::

:::exercise
On the positive integers, is "$a\mid b$" a partial order? Is it a total order?

::hint
**What you need:** the definition of a partial order.

**Steps:**
1. Check reflexive, antisymmetric, transitive.
2. Find two numbers that are not comparable.

::solution
$a\mid a$; if $a\mid b$ and $b\mid a$ with $a,b>0$ then $a=b$; if $a\mid b$ and $b\mid c$ then $a\mid c$. So it is a partial order. It is not total: $2\nmid3$ and $3\nmid2$.

On $\mathbb Z$ (with negatives) the relation is not antisymmetric: $2\mid-2$ and $-2\mid2$.

**Answer.** A partial order, not total.
:::

:::exercise
How many symmetric relations are there on a $3$-element set?

::hint
**What you need:** count the free matrix entries.

**Steps:**
1. Diagonal: $3$ entries.
2. Upper half: $3$ entries.

::solution
$2^{3+3}=2^6=64$.

**Answer.** $64$.
:::

:::exercise
On $\mathbb Z$, let $aRb\iff4\mid(a-b)$. Describe the equivalence classes. Are $17$ and $-3$ in the same class?

::hint
**What you need:** congruence modulo $4$.

**Steps:**
1. The classes correspond to remainders $0,1,2,3$.
2. Compute $17-(-3)$.

::solution
There are $4$ classes: $[0],[1],[2],[3]$, where $[r]$ contains the numbers leaving remainder $r$ on division by $4$. Since $17-(-3)=20$ is divisible by $4$, both numbers are in class $[1]$.

**Answer.** $4$ classes; yes, both in $[1]$.
:::

:::exercise
Draw the Hasse diagram of the divisors of $18$ under divisibility. Find the pairs that are not comparable.

::hint
**What you need:** the divisors of $18$: $1,2,3,6,9,18$.

**Steps:**
1. Bottom level: $1$; then $2,3$; then $6,9$; top: $18$.
2. Join only "immediately above" pairs.

::solution
The edges: $1-2$, $1-3$, $2-6$, $3-6$, $3-9$, $6-18$, $9-18$. The incomparable pairs: $\{2,3\}$, $\{2,9\}$, $\{6,9\}$.

**Answer.** Three pairs $\{2,3\},\{2,9\},\{6,9\}$.
:::

:::exercise
Find the transitive closure of $R=\{(1,2),(2,3),(3,1)\}$ on $\{1,2,3\}$.

::hint
**What you need:** add $(a,c)$ whenever there is a path from $a$ to $c$.

**Steps:**
1. $1\to2\to3\to1$ is a cycle.
2. From each vertex every vertex can be reached.

::solution
Every element reaches every element (including itself, around the cycle), so the transitive closure is all of $A\times A$, with $9$ pairs.

**Answer.** $A\times A$.
:::

:::exercise
How many equivalence relations are there on $\{1,2,3\}$?

::hint
**What you need:** equivalence relations correspond one to one with partitions.

**Steps:**
1. List the partitions of $\{1,2,3\}$.
2. Count them.

::solution
The partitions: $\{1,2,3\}$; $\{1,2\},\{3\}$; $\{1,3\},\{2\}$; $\{2,3\},\{1\}$; $\{1\},\{2\},\{3\}$. There are $5$ partitions, so $5$ equivalence relations. This number is the Bell number $B_3$.

**Answer.** $5$.
:::

:::exercise
In $\{2,3,4,5,6,8\}$ under divisibility, find the minimal and maximal elements. Is there a least or a greatest element?

::hint
**What you need:** a minimal element has nothing strictly below it.

**Steps:**
1. Which numbers have no other divisor in the set?
2. Which numbers divide no other number in the set?

::solution
Minimal: $2,3,5$ (no other divisor in the set). Maximal: $5,6,8$. There is no least element (since $2\nmid3$) and no greatest element (since $6\nmid8$). The number $5$ is both minimal and maximal because it is comparable with nothing else.

**Answer.** Minimal $2,3,5$; maximal $5,6,8$; no least or greatest element.
:::

:::exercise Applied
A student plans $5$ courses with these prerequisites: Calculus 1 before Calculus 2 and before Probability and Statistics; Linear Algebra before Probability and Statistics and before Differential Equations; Calculus 2 before Differential Equations. Give a valid order in which to take them.

::hint
**What you need:** topological sorting.

**Steps:**
1. Courses with no prerequisites: Calculus 1, Linear Algebra.
2. Repeatedly take a course whose prerequisites have all been taken.

::solution
One valid order: Calculus 1, Linear Algebra, Calculus 2, Probability and Statistics, Differential Equations. Check: each course comes after all its prerequisites.

The order is not unique: for example, Calculus 1 and Linear Algebra can be swapped. Project-management tools do exactly this when they schedule tasks.

**Answer.** For example: Calculus 1, Linear Algebra, Calculus 2, Probability and Statistics, Differential Equations.
:::

:::exercise Challenge
Let $R$ be an equivalence relation on $A$. Prove that any two equivalence classes are either equal or disjoint.

::hint
**What you need:** suppose two classes share an element and show they are equal.

**Steps:**
1. Suppose $c\in[a]\cap[b]$, so $cRa$ and $cRb$.
2. Show $[a]\subseteq[b]$ and conversely.

::solution
Suppose $c\in[a]\cap[b]$, so $cRa$ and $cRb$. By symmetry, $aRc$. Take $x\in[a]$, so $xRa$. Transitivity: $xRa$ and $aRc$ give $xRc$; then $xRc$ and $cRb$ give $xRb$, so $x\in[b]$. Hence $[a]\subseteq[b]$. Swapping $a$ and $b$ gives $[b]\subseteq[a]$. Therefore $[a]=[b]$.

So if two classes are not disjoint, they are equal. Together with $a\in[a]$ (reflexivity), the classes form a partition.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
The relation "equals" on any set is
A. a total order but not an equivalence.
B. an equivalence relation.
C. not reflexive.
D. not transitive.
::key B
Reflexive, symmetric, transitive (it is also a partial order).

::mc TH
How many relations are there on a $2$-element set?
A. $16$.
B. $4$.
C. $8$.
D. $2$.
::key A
$2^{2^2}=16$.

::mc TH
The relation "$a\mid b$" on the positive integers is
A. an equivalence relation.
B. symmetric.
C. not reflexive.
D. a partial order.
::key D
Reflexive, antisymmetric, transitive.

::mc VD
How many equivalence classes does congruence modulo $6$ on $\mathbb Z$ have?
A. $3$.
B. $5$.
C. $6$.
D. infinitely many.
::key C
One for each remainder $0,1,\dots,5$.

::tf NB TH TH VD
Consider $aRb\iff3\mid(a-b)$ on $\mathbb Z$. Decide whether each statement is true or false:
a) $R$ is reflexive.
b) $R$ is symmetric.
c) $R$ is antisymmetric.
d) $[1]=[4]$.
::key T T F T
a), b) True. c) False: $1R4$ and $4R1$ but $1\neq4$. d) True, since $3\mid(4-1)$.

::sa TH
How many reflexive relations are there on a $3$-element set?
::key 64
$2^{9-3}=64$.

::sa VD
How many equivalence relations are there on a $4$-element set?
::key 15
The number of partitions of a $4$-element set: $1+7+6+1=15$ (by number of parts $1,2,3,4$).
:::
