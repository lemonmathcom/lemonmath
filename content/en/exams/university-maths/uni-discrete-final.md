---
title: Discrete Mathematics end-of-term practice paper
description: A 120-minute written paper with 12 questions on counting, recurrences, congruences, relations, Karnaugh maps, Euler paths, Dijkstra and spanning trees.
minutes: 120
type: exam
---

This paper simulates an end-of-term Discrete Mathematics exam at engineering and computing universities: all written answers, $12$ questions, $120$ minutes, no materials allowed. The questions follow the order of the course: counting, discrete structures (recurrences, congruences, relations, Boolean functions), then graphs and algorithms. Time yourself, do the whole paper on paper as in a real exam, and only then open the hints and solutions to mark it.

In Discrete Mathematics, many marks are for **reasoning** and **intermediate steps**: why a combination and not an arrangement, why an edge is skipped in Kruskal's algorithm. Write those reasons down rather than just the answers. For any question you get wrong, follow the "Review" link at the end of the solution to go back to the right lesson.

## Part 1. Counting

:::exercise
How many $4$-digit numbers with all digits different are greater than $5000$?

::hint
**What you need:** the product rule, handling the restricted digit first.

**Steps:**
1. The thousands digit is in $\{5, 6, 7, 8, 9\}$.
2. The other three digits are different from each other and from the first.

::solution
The first digit has $5$ choices; the next three have $9\cdot8\cdot7=504$. Total $5\cdot504=2520$. The number $5000$ has repeated digits, so it needs no separate exclusion.

**Answer.** $2520$. Review: [Counting principles and the pigeonhole principle](lesson:uni-discrete-counting).
:::

:::exercise
A group has $7$ maths students and $5$ computing students. How many ways are there to choose $6$ people with at least $2$ from each subject?

::hint
**What you need:** count the complement.

**Steps:**
1. All choices: $\binom{12}6$.
2. Subtract the cases with $0$ or $1$ computing student, and with $0$ or $1$ maths student.

::solution
$\binom{12}6=924$. No computing students: $\binom76=7$. Exactly $1$: $5\binom75=105$. No maths students: impossible (only $5$ computing students). Exactly $1$ maths student: $7\binom55=7$. Answer $924-7-105-7=805$.

**Answer.** $805$. Review: [Counting principles and the pigeonhole principle](lesson:uni-discrete-counting).
:::

:::exercise
Among $1,2,\dots,500$, how many numbers are divisible by none of $2$, $3$, $7$?

::hint
**What you need:** inclusion–exclusion.

**Steps:**
1. Count the numbers divisible by at least one of the three.
2. Subtract from $500$.

::solution
$\lfloor500/2\rfloor+\lfloor500/3\rfloor+\lfloor500/7\rfloor-\lfloor500/6\rfloor-\lfloor500/14\rfloor-\lfloor500/21\rfloor+\lfloor500/42\rfloor=250+166+71-83-35-23+11=357$. So there are $500-357=143$ numbers.

**Answer.** $143$. Review: [Inclusion–exclusion, the binomial theorem and combinatorial identities](lesson:uni-discrete-inclusion-exclusion).
:::

:::exercise
Find the coefficient of $x^4$ in the expansion of $\left(x^2-\dfrac2x\right)^8$.

::hint
**What you need:** the general term of the binomial theorem.

**Steps:**
1. $\binom8k\left(x^2\right)^{8-k}\left(-\frac2x\right)^k=\binom8k(-2)^kx^{16-3k}$.
2. Solve $16-3k=4$.

::solution
$k=4$, coefficient $\binom84(-2)^4=70\cdot16=1120$.

**Answer.** $1120$. Review: [Inclusion–exclusion, the binomial theorem and combinatorial identities](lesson:uni-discrete-inclusion-exclusion).
:::

## Part 2. Discrete structures

:::exercise
Solve the recurrence $a_n=5a_{n-1}-6a_{n-2}+2$, $a_0=3$, $a_1=6$.

::hint
**What you need:** a non-homogeneous recurrence with a constant particular solution.

**Steps:**
1. Particular solution $p=5p-6p+2$.
2. Homogeneous part: $r=2$, $r=3$.

::solution
$p=1$. General solution $a_n=A2^n+B3^n+1$. From $A+B=2$, $2A+3B=5$ we get $A=B=1$. Check: $a_2=5\cdot6-6\cdot3+2=14=4+9+1$.

**Answer.** $a_n=2^n+3^n+1$. Review: [Recurrence relations and strong induction](lesson:uni-discrete-recurrences).
:::

:::exercise
Solve the congruence $17x\equiv5\pmod{43}$.

::hint
**What you need:** the modular inverse via the Euclidean algorithm.

**Steps:**
1. $43=2\cdot17+9$, $17=9+8$, $9=8+1$.
2. Substitute back to write $1=43a+17b$.

::solution
$1=9-8=9-(17-9)=2\cdot9-17=2(43-2\cdot17)-17=2\cdot43-5\cdot17$. The inverse of $17$ is $-5\equiv38$. So $x\equiv38\cdot5=190\equiv18\pmod{43}$. Check: $17\cdot18=306=7\cdot43+5$.

**Answer.** $x\equiv18\pmod{43}$. Review: [Modular arithmetic and its applications](lesson:uni-discrete-number-theory).
:::

:::exercise
On $\mathbb Z$, let $aRb\iff a^2\equiv b^2\pmod5$. Prove that $R$ is an equivalence relation and find the number of equivalence classes.

::hint
**What you need:** "having the same value under a function" is always an equivalence relation.

**Steps:**
1. Check reflexive, symmetric, transitive.
2. The values of $a^2\bmod5$ for $a\equiv0,1,2,3,4$.

::solution
Reflexivity, symmetry and transitivity are inherited from equality of the remainders $a^2\bmod5$. We have $0^2\equiv0$, $1^2\equiv4^2\equiv1$, $2^2\equiv3^2\equiv4\pmod5$. So there are $3$ classes: the multiples of $5$; the numbers congruent to $\pm1$; and the numbers congruent to $\pm2$ modulo $5$.

**Answer.** $3$ equivalence classes. Review: [Relations, equivalence relations and partial orders](lesson:uni-discrete-relations).
:::

:::exercise
Use a Karnaugh map to simplify $f(w,x,y,z)$, equal to $1$ on minterms $1,3,5,7,9,11,12,13,14,15$.

::hint
**What you need:** a four-variable Karnaugh map.

**Steps:**
1. The odd minterms all have $z=1$: the two columns $yz=01$ and $yz=11$.
2. Minterms $12$ to $15$ form the whole row $wx=11$.

::solution
The two columns $yz\in\{01, 11\}$ are all $1$s, a group of $8$ cells with $z=1$: $z$. The row $wx=11$ is all $1$s, a group of $4$ cells: $wx$. Every $1$ is now covered.

**Answer.** $f=z+wx$. Review: [Boolean algebra, Boolean functions and Karnaugh maps](lesson:uni-discrete-boolean).
:::

## Part 3. Graphs and algorithms

:::exercise
A graph $G$ has $6$ vertices and edges $1-2$, $1-3$, $2-3$, $2-4$, $2-5$, $3-5$, $4-5$, $4-6$, $5-6$. Does $G$ have an Euler circuit? An Euler path? If so, find one.

::hint
**What you need:** Euler's theorem.

**Steps:**
1. Compute the degrees.
2. Count the odd vertices.

::solution
Degrees: $\deg1=2$, $\deg2=4$, $\deg3=3$, $\deg4=3$, $\deg5=4$, $\deg6=2$. There are exactly two odd vertices, $3$ and $4$, so there is no Euler circuit but there is an Euler path from $3$ to $4$, for example
$$3\to1\to2\to3\to5\to2\to4\to5\to6\to4,$$
which uses all $9$ edges, each once.

**Answer.** No circuit; an Euler path exists, as above. Review: [Graphs, Euler paths, Hamilton cycles and trees](lesson:uni-discrete-graphs).
:::

:::exercise
A connected planar graph has $12$ vertices, and when drawn without crossings every face (including the outer face) is a triangle. How many edges and faces does it have?

::hint
**What you need:** each triangular face has $3$ edges, and each edge lies on exactly $2$ faces.

**Steps:**
1. $3F=2E$.
2. Combine with $V-E+F=2$.

::solution
$F=\frac{2E}3$; substituting into $12-E+\frac{2E}3=2$ gives $E=30$, $F=20$. This is the graph of the regular icosahedron, and $E=30=3V-6$ reaches the upper bound exactly.

**Answer.** $30$ edges, $20$ faces. Review: [Graphs, Euler paths, Hamilton cycles and trees](lesson:uni-discrete-graphs).
:::

:::exercise Applied
A weighted graph has edges $AB:7$, $AC:9$, $AF:14$, $BC:10$, $BD:15$, $CD:11$, $CF:2$, $DE:6$, $EF:9$. a) Use Dijkstra's algorithm to find the shortest path from $A$ to $E$. b) Use Kruskal's algorithm to find a minimum spanning tree.

::hint
**What you need:** Dijkstra and Kruskal.

**Steps:**
1. a) Build the table of labels, fixing $A,B,C,F,\dots$ in turn.
2. b) Sort the edges: $CF\,2$, $DE\,6$, $AB\,7$, …

::solution
a) Fix $A(0)$: $B=7$, $C=9$, $F=14$. Fix $B(7)$: $C=9$, $D=22$. Fix $C(9)$: $D=20$, $F=\min(14,11)=11$. Fix $F(11)$: $E=20$. Fix $D(20)$, then $E(20)$. Tracing back: $E\leftarrow F\leftarrow C\leftarrow A$. The shortest path is $A\to C\to F\to E$, length $20$.

b) Take $CF\,2$, $DE\,6$, $AB\,7$, $AC\,9$, $EF\,9$; that is $5$ edges for $6$ vertices with no cycle. Total weight $2+6+7+9+9=33$.

**Answer.** a) $A\to C\to F\to E$, length $20$. b) $\{CF,DE,AB,AC,EF\}$, total $33$. Review: [Graph algorithms: traversal, shortest paths and minimum spanning trees](lesson:uni-discrete-graph-algorithms).
:::

:::exercise Challenge
Prove that every tree with at least $2$ vertices has at least $2$ leaves (vertices of degree $1$).

::hint
**What you need:** a tree with $n$ vertices has $n-1$ edges; the handshaking lemma.

**Steps:**
1. The degree sum is $2(n-1)$.
2. Suppose there is at most one leaf and bound the degree sum.

::solution
A tree is connected and has at least $2$ vertices, so every vertex has degree at least $1$. The degree sum is $2(n-1)=2n-2$. If at most one vertex had degree $1$, then at least $n-1$ vertices would have degree $\geq2$, and the degree sum would be $\geq1+2(n-1)=2n-1>2n-2$, a contradiction. So there are at least $2$ leaves.

Another way: take a longest path in the tree; its two ends must be leaves, otherwise the path could be extended or a cycle would appear.

**Answer.** Proved. Review: [Graphs, Euler paths, Hamilton cycles and trees](lesson:uni-discrete-graphs).
:::

## After marking

When marking a Discrete Mathematics paper, look at the three places where mistakes happen most: confusing arrangements with combinations (ordered or not), forgetting special cases when counting (the digit $0$, overlaps in inclusion–exclusion), and skipping the intermediate steps when running an algorithm. For mistakes with formulas, re-read the [Discrete Mathematics formula sheet](lesson:uni-discrete-formula-sheet). After a few days, redo the questions you got wrong without looking at the solutions.
