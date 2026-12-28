---
title: Graphs, Euler paths, Hamilton cycles and trees
description: Degrees and the handshaking lemma, adjacency matrices, isomorphism, Euler and Hamilton circuits, trees, planar graphs and Euler's formula.
minutes: 60
---

:::goals
- Understand graphs, degrees, paths, cycles and connectivity, and use the handshaking lemma.
- Represent a graph by its adjacency matrix and decide whether two graphs are isomorphic.
- Use the degree condition to decide whether Euler circuits and paths exist, and find one.
- Know the properties of trees and planar graphs, and use Euler's formula $V-E+F=2$.
:::

In 1736 the people of Königsberg had a puzzle: could you walk across all seven bridges of the city, each exactly once, and return to where you started? Leonhard Euler answered "no", and to prove it he drew each piece of land as a point and each bridge as a line. That drawing was the first **graph** in the history of mathematics.

Today graphs are everywhere: social networks (people are vertices, friendships are edges), road maps, the Internet, circuit diagrams, links between web pages. When a map app finds the shortest route, or a social network suggests "people you may know", graph algorithms are working behind the scenes. This lesson lays the foundation for all of that.

:::note This lesson in the syllabus
Matches the graphs chapter of Discrete Mathematics at Hanoi University of Science and Technology; in ACM CS2023 graph theory is a core part of discrete mathematics.
:::

## Basic ideas

:::definition Graph
A (simple, undirected) **graph** $G=(V,E)$ consists of a set of **vertices** $V$ and a set of **edges** $E$, each edge being an unordered pair of distinct vertices. The **degree** $\deg(v)$ of a vertex $v$ is the number of edges containing $v$.
:::

:::theorem The handshaking lemma
In every graph, the sum of the degrees equals twice the number of edges:
$$\sum_{v\in V}\deg(v)=2\lvert E\rvert.$$
Consequence: the number of vertices of odd degree is always even.
:::

The reason: each edge adds $1$ to the degree of each of its two ends, so it adds $2$ to the total.

**Special graphs:** the **complete graph** $K_n$ has $n$ vertices with every pair joined, so it has $\binom n2$ edges; the **cycle** $C_n$; a **bipartite graph** has its vertices split into two groups with every edge joining the two groups, such as $K_{m,n}$.

A **path** is a sequence of consecutive adjacent vertices; a **cycle** is a path that returns to its start. A graph is **connected** if there is a path between any two vertices.

:::example The handshaking lemma
In a class of $7$ students, can each student shake hands with exactly $3$ others?

**Solution.** If so, the "handshake" graph has $7$ vertices each of degree $3$, so the degree sum is $21$, an odd number. But the degree sum must be twice the number of edges, an even number. So it is impossible.
:::

## Adjacency matrices and isomorphism

A graph with $n$ vertices $v_1,\dots,v_n$ is represented by its **adjacency matrix** $A=(a_{ij})$, with $a_{ij}=1$ if $v_i$ is adjacent to $v_j$ and $a_{ij}=0$ otherwise. This matrix is symmetric with zeros on the diagonal, and the sum of row $i$ is $\deg(v_i)$.

Two graphs are **isomorphic** if there is a bijection between their vertex sets preserving adjacency. Isomorphic graphs have the same numbers of vertices and edges, the same degree sequence, the same number of triangles, … A single such feature that differs is enough to conclude that two graphs are not isomorphic.

## Euler circuits and paths

:::definition Euler circuit and path
An **Euler path** is a path that uses every edge of the graph exactly once. If it ends where it started, it is an **Euler circuit**.
:::

:::theorem Euler's theorem
Let $G$ be a connected graph (ignoring isolated vertices).
- $G$ has an Euler circuit if and only if every vertex has even degree.
- $G$ has an Euler path but no Euler circuit if and only if $G$ has exactly two vertices of odd degree; the path then starts at one odd vertex and ends at the other.
:::

The idea: each time you pass through a vertex you use one edge in and one edge out, so vertices you "pass through" must have even degree. The seven bridges of Königsberg join four pieces of land with degrees $5,3,3,3$: all four are odd, so there is neither an Euler path nor an Euler circuit.

:::example Finding an Euler path
The graph below has $5$ vertices $A,B,C,D,E$ and edges $AB$, $AC$, $BC$, $BD$, $CD$, $CE$, $DE$. Does it have an Euler circuit? An Euler path? If so, find one.

**Solution.** The degrees: $\deg A=2$, $\deg B=3$, $\deg C=4$, $\deg D=3$, $\deg E=2$. There are exactly two odd vertices, $B$ and $D$, so there is no Euler circuit but there is an Euler path from $B$ to $D$. For example:
$$B\to A\to C\to B\to D\to C\to E\to D.$$
Check: the path uses all $7$ edges, each once.
:::

:::diagram A graph with $5$ vertices and $7$ edges; the two odd vertices are $B$ and $D$
alt: Five points A, B, C, D, E. A on the left; B at the top and C at the bottom forming triangle ABC; D on the right joined to B and C; E at the lower right joined to C and D
point A 0,1.5 left
point B 2,3 above
point C 2,0 below
point D 4.2,2.2 right
point E 4.6,0 right
segment A B
segment A C
segment B C
segment B D
segment C D
segment C E
segment D E
:::

A **Hamilton cycle** passes through every **vertex** exactly once and returns to the start. It sounds like an Euler circuit, but nobody has found a simple necessary and sufficient condition for it; the famous travelling salesman problem asks for the shortest Hamilton cycle. A commonly used sufficient condition (Dirac's theorem): a graph with $n\geq3$ vertices in which every vertex has degree at least $\frac n2$ has a Hamilton cycle.

## Trees

:::theorem Properties of trees
A **tree** is a connected graph with no cycles. For a graph $G$ with $n$ vertices, the following are equivalent:
1. $G$ is a tree.
2. $G$ is connected and has exactly $n-1$ edges.
3. $G$ has no cycles and exactly $n-1$ edges.
4. Between any two vertices of $G$ there is exactly one path.
:::

Trees are the structure of folder hierarchies on a computer, organisation charts and family trees, and the minimal "skeleton" that keeps a network connected.

## Planar graphs

A graph is **planar** if it can be drawn in the plane with no edges crossing (except at their ends). The plane is then divided into **faces** (including the unbounded outer face).

:::theorem Euler's formula for planar graphs
If $G$ is a connected planar graph with $V$ vertices, $E$ edges and $F$ faces, then
$$V-E+F=2.$$
Consequence: if $V\geq3$ then $E\leq3V-6$.
:::

By the consequence, $K_5$ is not planar: $V=5$, $E=10>3\cdot5-6=9$.

## Common exam question types

A graph question usually gives a drawing or an adjacency matrix, then asks about degrees, Euler circuits, Hamilton cycles, connectivity or planarity. The first step is always to write the degree of every vertex next to the drawing.

| Type | How to recognise it | Method |
|---|---|---|
| Does a graph with this degree sequence exist? | "is there a graph…" | the degree sum must be even; also check the constraints of simple graphs |
| Counting edges | $K_n$, trees, forests | $\binom n2$; a tree has $n-1$; a forest with $k$ components has $n-k$ |
| Euler | "every edge exactly once" | count odd vertices: $0$ means a circuit, $2$ means a path |
| Hamilton | "every vertex exactly once" | try to build one; use Dirac if degrees are large; rule it out with degree-$2$ arguments |
| Planar graphs | "drawn without crossings", number of faces | $V-E+F=2$, $E\leq3V-6$ |
| Isomorphism | two given graphs | compare degree sequences and cycles; if they match, look for a bijection |

:::example Can this degree sequence occur? (exam)
Is there a simple graph with degree sequence $3,3,3,1$?

**Solution.** The degree sum $10$ is even, so the handshaking condition holds. But the graph has only $4$ vertices, so a vertex of degree $3$ is adjacent to all three others. There are three vertices of degree $3$, so the remaining vertex is adjacent to all three of them and has degree $3$, not $1$. This is a contradiction, so no such graph exists.

This example shows that an even degree sum is necessary but not sufficient.
:::

:::example A planar graph (exam)
A connected planar graph has $6$ vertices and $9$ edges. How many faces does it divide the plane into?

**Solution.** By Euler's formula: $F=2-V+E=2-6+9=5$ faces. For instance, a triangular prism viewed from above gives such a graph: two triangles and three quadrilateral sides, one of which becomes the outer face.
:::

## Key terms

:::terms
- graph, vertex, edge | đồ thị, đỉnh, cạnh
- degree of a vertex | bậc của đỉnh
- handshaking lemma | định lí bắt tay
- complete graph, bipartite graph | đồ thị đầy đủ, đồ thị hai phía
- adjacency matrix | ma trận kề
- isomorphism | đẳng cấu
- connected | liên thông
- Euler circuit, Euler path | chu trình Euler, đường đi Euler
- Hamilton cycle | chu trình Hamilton
- tree, forest | cây, rừng
- planar graph | đồ thị phẳng
:::

## Summary

- Degree sum $=2\lvert E\rvert$; the number of odd vertices is even.
- $K_n$ has $\binom n2$ edges; a tree with $n$ vertices has $n-1$ edges.
- Euler (connected graphs): all degrees even means a circuit; exactly two odd vertices means a path between them.
- Hamilton: no simple test; Dirac: every degree $\geq\frac n2$ guarantees a Hamilton cycle.
- Connected planar graphs: $V-E+F=2$ and $E\leq3V-6$.

## Practice

Before each exercise, write the degree of every vertex on the drawing. Many questions about graphs are answered straight from that list.

:::exercise
A graph has vertices of degrees $4,3,3,2,2$. How many edges does it have?

::hint
**What you need:** the handshaking lemma.

**Steps:**
1. Degree sum: $4+3+3+2+2$.
2. Divide by $2$.

::solution
$\frac{14}2=7$ edges.

**Answer.** $7$.
:::

:::exercise
How many edges does the complete graph $K_8$ have?

::hint
**What you need:** $\binom n2$.

**Steps:**
1. Each pair of vertices gives an edge.
2. $\binom82$.

::solution
$\binom82=28$.

**Answer.** $28$.
:::

:::exercise
For which $n\geq3$ does $K_n$ have an Euler circuit?

::hint
**What you need:** every vertex of $K_n$ has degree $n-1$.

**Steps:**
1. We need $n-1$ even.
2. $K_n$ is connected.

::solution
Every vertex has degree $n-1$; we need $n-1$ even, so $n$ odd.

**Answer.** $n$ odd.
:::

:::exercise
How many edges does a tree with $15$ vertices have? How many does a forest of $3$ trees with $20$ vertices in total have?

::hint
**What you need:** a tree with $n$ vertices has $n-1$ edges.

**Steps:**
1. Tree: $15-1$.
2. Forest: add $n_i-1$ over the trees.

::solution
Tree: $14$ edges. Forest: $(n_1-1)+(n_2-1)+(n_3-1)=20-3=17$ edges.

**Answer.** $14$ and $17$.
:::

:::exercise
A connected planar graph has $8$ vertices and $12$ edges. How many faces does it have?

::hint
**What you need:** Euler's formula.

**Steps:**
1. $F=2-V+E$.
2. Substitute.

::solution
$F=2-8+12=6$. This is exactly the graph of a cube: $6$ faces.

**Answer.** $6$.
:::

:::exercise
Does $K_{3,3}$ have an Euler circuit? Is it bipartite?

::hint
**What you need:** each vertex of $K_{3,3}$ is joined to the $3$ vertices on the other side.

**Steps:**
1. Each vertex has degree $3$.
2. The definition of a bipartite graph.

::solution
Every vertex has degree $3$ (odd), so there is no Euler circuit, and with $6$ odd vertices there is no Euler path either. $K_{3,3}$ is bipartite by definition.

**Answer.** No Euler circuit; it is bipartite.
:::

:::exercise
What is the sum of all entries in the adjacency matrix of a graph with $9$ edges?

::hint
**What you need:** the sum of row $i$ equals the degree of $v_i$.

**Steps:**
1. Sum of all entries = sum of degrees.
2. The handshaking lemma.

::solution
The sum of the entries equals the degree sum, $2\cdot9=18$.

**Answer.** $18$.
:::

:::exercise
Prove that $K_{3,3}$ is not planar, given that in a connected planar bipartite graph with at least $3$ vertices every face is bounded by at least $4$ edges, so that $E\leq2V-4$.

::hint
**What you need:** apply the given inequality.

**Steps:**
1. $K_{3,3}$ has $V=6$, $E=9$.
2. Compare with $2V-4$.

::solution
$2V-4=8<9=E$, so $K_{3,3}$ cannot be planar. This is why the puzzle "connect three houses to electricity, water and gas without any lines crossing" has no solution.

**Answer.** Proved.
:::

:::exercise Applied
A rubbish collector must drive along every street of a neighbourhood exactly once. The neighbourhood is modelled by the graph in this lesson's example ($5$ junctions $A,B,C,D,E$ and $7$ streets). Where should the lorry start? Give a route different from the one in the example.

::hint
**What you need:** an Euler path starts at an odd vertex.

**Steps:**
1. Odd vertices: $B$ and $D$.
2. Try starting at $D$.

::solution
The lorry must start at $B$ or $D$ and finish at the other odd vertex. A route starting at $D$:
$$D\to E\to C\to D\to B\to C\to A\to B.$$
Check: it uses the edges $DE,EC,CD,DB,BC,CA,AB$, all $7$, each once.

To return to the start, the lorry would have to repeat at least one street; this is the Chinese postman problem, posed by the Chinese mathematician Guan Meigu in 1962.

**Answer.** Start at $B$ or $D$; for example $D\to E\to C\to D\to B\to C\to A\to B$.
:::

:::exercise Challenge
Prove that every simple graph with $n\geq2$ vertices has two vertices of the same degree.

::hint
**What you need:** the pigeonhole principle.

**Steps:**
1. Degrees can be $0,1,\dots,n-1$: $n$ values.
2. Degree $0$ and degree $n-1$ cannot both occur.

::solution
Every degree lies in $\{0,1,\dots,n-1\}$. If some vertex has degree $n-1$, it is adjacent to every other vertex, so no vertex has degree $0$. So the degrees actually lie in $\{0,\dots,n-2\}$ or in $\{1,\dots,n-1\}$, each with $n-1$ values. With $n$ vertices and only $n-1$ values, by pigeonhole two vertices share a degree.

In everyday terms: at any party, two people know the same number of other guests.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
In every graph, the sum of the degrees equals
A. the number of edges.
B. twice the number of edges.
C. the number of vertices.
D. twice the number of vertices.
::key B
The handshaking lemma.

::mc TH
How many edges does the complete graph $K_5$ have?
A. $10$.
B. $5$.
C. $20$.
D. $25$.
::key A
$\binom52=10$.

::mc TH
How many edges does a tree with $12$ vertices have?
A. $12$.
B. $13$.
C. $6$.
D. $11$.
::key D
$n-1=11$.

::mc VD
A connected graph has an Euler circuit if and only if
A. it has exactly two odd vertices.
B. every vertex has odd degree.
C. every vertex has even degree.
D. the number of edges is even.
::key C
Euler's theorem.

::tf NB TH TH VD
A graph has vertices $A,B,C,D,E$ with degrees $2,3,4,3,2$. Decide whether each statement is true or false:
a) The graph has $7$ edges.
b) If connected, it has an Euler circuit.
c) If connected, it has an Euler path.
d) An Euler path (if any) must start at $C$.
::key T F T F
a) True: $\frac{14}2=7$. b) False: there are two odd vertices. c) True. d) False: it must start at $B$ or $D$.

::sa TH
How many edges does the complete graph $K_6$ have?
::key 15
$\binom62=15$.

::sa VD
A connected planar graph has $6$ vertices and $9$ edges. How many faces does it have?
::key 5
$F=2-6+9=5$.
:::
