---
title: Discrete Mathematics, formula sheet
description: The formulas and rules to know for Discrete Mathematics on one page: counting, recurrences, congruences, relations, Boolean algebra and graphs.
minutes: 15
type: pack
---

This page gathers the most important formulas and rules of the Discrete Mathematics course, in the order of the lessons. Discrete Mathematics has fewer formulas than Calculus, but each comes with a condition of use; mixing up the condition (ordered or not, repetition or not, negative weights or not) ruins the whole answer.

As you revise, read the "condition" and "sign" columns of the tables carefully: that is exactly what exams test.

## Counting

| | Ordered | Unordered |
|---|---|---|
| Without repetition | $P(n,k)=\frac{n!}{(n-k)!}$ | $\binom nk=\frac{n!}{k!(n-k)!}$ |
| With repetition | $n^k$ | $\binom{n+k-1}k$ |

- Permutations with repetition: $\frac{n!}{n_1!\cdots n_k!}$; circular permutations: $(n-1)!$.
- Non-negative integer solutions of $x_1+\dots+x_n=k$: $\binom{n+k-1}{n-1}$; positive solutions: $\binom{k-1}{n-1}$.
- "At least one": count the complement. Pigeonhole: $n$ objects in $k$ boxes means some box has $\geq\left\lceil\frac nk\right\rceil$.

## Inclusion–exclusion and the binomial theorem

- $\lvert A\cup B\cup C\rvert=\sum\lvert A\rvert-\sum\lvert A\cap B\rvert+\lvert A\cap B\cap C\rvert$.
- Derangements $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$: $D_3=2$, $D_4=9$, $D_5=44$.
- Surjections from an $n$-set onto an $m$-set: $\sum_{k=0}^m(-1)^k\binom mk(m-k)^n$.
- $(a+b)^n=\sum\binom nka^{n-k}b^k$; $\sum\binom nk=2^n$; $\sum(-1)^k\binom nk=0$; $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$.

## Recurrences

- $a_n=c_1a_{n-1}+c_2a_{n-2}$: solve $r^2-c_1r-c_2=0$; distinct roots give $Ar_1^n+Br_2^n$, a repeated root $(A+Bn)r^n$.
- Non-homogeneous: add a particular solution shaped like the right side, times $n^s$ when it matches a characteristic root.
- Familiar ones: Tower of Hanoi $H_n=2^n-1$; strings without two adjacent $1$s $b_n=F_{n+2}$.

## Modular arithmetic

- Euclid: $\gcd(a,b)=\gcd(b,a\bmod b)$; Bézout: $ax+by=\gcd(a,b)$.
- $a$ has an inverse modulo $m$ exactly when $\gcd(a,m)=1$; $ax\equiv b\pmod m$ is solvable when $\gcd(a,m)\mid b$.
- Fermat: $a^{p-1}\equiv1\pmod p$ ($p$ prime, $p\nmid a$).
- RSA: $n=pq$, $\varphi=(p-1)(q-1)$, $ed\equiv1\pmod\varphi$, $c=m^e$, $m=c^d\bmod n$.

## Relations

| Kind | Reflexive | Symmetric | Antisymmetric | Transitive |
|---|---|---|---|---|
| Equivalence | ✓ | ✓ | | ✓ |
| Partial order | ✓ | | ✓ | ✓ |

- Relations on an $n$-set: $2^{n^2}$; reflexive $2^{n^2-n}$; symmetric $2^{n(n+1)/2}$.

## Boolean algebra

- De Morgan $\overline{x+y}=\bar x\,\bar y$, $\overline{xy}=\bar x+\bar y$; absorption $x+xy=x$; $x+\bar xy=x+y$.
- Disjunctive normal form: sum of minterms at rows with $f=1$; conjunctive: product of maxterms at rows with $f=0$.
- Karnaugh maps: Gray order $00,01,11,10$, opposite edges adjacent, groups of $1,2,4,8$ cells.

## Graphs

- $\sum\deg v=2\lvert E\rvert$; $K_n$ has $\binom n2$ edges; a tree with $n$ vertices has $n-1$ edges; $K_n$ has $n^{n-2}$ spanning trees.
- Euler (connected): all degrees even gives a circuit; exactly two odd vertices give a path.
- Connected planar: $V-E+F=2$, $E\leq3V-6$.
- Dijkstra (non-negative weights): fix the smallest label, $d(v)=\min\{d(v),d(u)+w\}$.
- Kruskal: edges in increasing order, skip cycles; Prim: grow the tree by the smallest edge leaving it.

## Quick self-check

:::quiz
::mc NB
The number of ways to choose $3$ students (with no roles) from $10$ is
A. $720$.
B. $1000$.
C. $120$.
D. $30$.
::key C
$\binom{10}3=120$.

::mc TH
The inverse of $4$ modulo $9$ is
A. $2$.
B. $7$.
C. $5$.
D. $4$.
::key B
$4\cdot7=28=3\cdot9+1$.

::mc TH
A connected graph has degrees $2,2,3,3,4$. Which statement is true?
A. It has an Euler circuit.
B. It has neither an Euler path nor an Euler circuit.
C. It has exactly $6$ edges.
D. It has an Euler path but no Euler circuit.
::key D
Exactly two odd vertices; the number of edges is $\frac{14}2=7$.

::sa TH
How many positive integer solutions does $x+y+z=8$ have?
::key 21
$\binom72=21$.

::sa VD
Solve $a_n=4a_{n-1}-3a_{n-2}$, $a_0=2$, $a_1=4$, and find $a_3$.
::key 28
$a_n=1+3^n$, so $a_3=28$. Check with the recurrence: $a_2=16-6=10$, $a_3=40-12=28$.
:::
