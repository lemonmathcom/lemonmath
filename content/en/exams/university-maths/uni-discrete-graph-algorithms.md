---
title: "Graph algorithms: traversal, shortest paths and minimum spanning trees"
description: Breadth-first and depth-first search, Dijkstra's shortest-path algorithm, spanning trees, and Kruskal's and Prim's algorithms.
minutes: 60
---

:::goals
- Traverse a graph breadth-first (BFS) and depth-first (DFS), and know what each is used for.
- Find shortest paths from one vertex with Dijkstra's algorithm, set out in a table.
- Understand spanning trees and find a minimum spanning tree with Kruskal's and Prim's algorithms.
- Recognise each algorithm's limits, for example that Dijkstra needs non-negative weights.
:::

When you open a map app and ask for the way from home to school, the computer must pick the shortest route out of countless possibilities. When a telecoms company lays fibre-optic cable between buildings, it wants every building connected with the least total cable. Both problems are solved by elegant, efficient algorithms that you will learn in this lesson.

What is striking is that these algorithms are all **greedy**: at each step they just take the best option in front of them, and yet the final result is optimal. Understanding why greed works here (and fails elsewhere) is one of the big lessons of computer science.

:::note This lesson in the syllabus
Matches the graph algorithms part of Discrete Mathematics at Hanoi University of Science and Technology; in ACM CS2023 it belongs to graphs and basic algorithms.
:::

## Graph traversal

**Breadth-first search** (BFS) starts from a vertex, visits all its neighbours, then their neighbours, and so on, spreading out like ripples. BFS uses a **queue**: whatever enters first is processed first. In an unweighted graph, BFS finds paths with the fewest edges.

**Depth-first search** (DFS) goes as deep as possible along one branch until it is stuck, then backtracks to the nearest vertex with an unvisited branch. DFS uses a **stack** (or recursion). It is useful for checking connectivity, finding cycles and topological sorting.

:::example BFS and DFS
A graph has edges $1-2$, $1-3$, $2-4$, $2-5$, $3-6$. List the order in which BFS and DFS from vertex $1$ visit the vertices (when there is a choice, take the smaller number first).

**Solution.** BFS: visit $1$; enqueue $2,3$; take $2$, enqueue $4,5$; take $3$, enqueue $6$; then $4,5,6$. Order: $1,2,3,4,5,6$.

DFS: visit $1$, go down to $2$, down to $4$ (dead end), back to $2$ and down to $5$, back to $1$ and down to $3$, then $6$. Order: $1,2,4,5,3,6$.

BFS goes "by levels" (distance from $1$), while DFS goes "by branches".
:::

## Shortest paths: Dijkstra's algorithm

In a **weighted graph**, each edge carries a non-negative number (a length, a time, a cost). The length of a path is the sum of the weights of its edges.

:::theorem Dijkstra's algorithm
To find shortest paths from a source $s$ to every vertex, when all weights are non-negative:
1. Set the labels $d(s)=0$ and $d(v)=\infty$ for every $v\neq s$.
2. Repeat: choose the **unfixed** vertex with the smallest label, call it $u$, and fix it. For each unfixed neighbour $v$ of $u$, update $d(v)\leftarrow\min\{d(v),\ d(u)+w(u,v)\}$.
3. Stop when every vertex is fixed. Then $d(v)$ is the length of a shortest path from $s$ to $v$.
:::

To recover the paths, each time you update $d(v)$, record $u$ as the "predecessor" of $v$.

:::example Dijkstra on a six-vertex graph
Find the shortest paths from $A$ to every vertex in the graph below.

**Solution.** Each row of the table is one step; the vertex fixed at that step is in bold, and each cell shows the label and the predecessor.

| Step | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ |
|---|---|---|---|---|---|---|
| Start | **$0$** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| Fix $A$ | | $4$, $A$ | **$2$, $A$** | $\infty$ | $\infty$ | $\infty$ |
| Fix $C$ | | **$3$, $C$** | | $10$, $C$ | $12$, $C$ | $\infty$ |
| Fix $B$ | | | | **$8$, $B$** | $12$, $C$ | $\infty$ |
| Fix $D$ | | | | | **$10$, $D$** | $14$, $D$ |
| Fix $E$ | | | | | | **$12$, $E$** |

Shortest distances: $B:3$, $C:2$, $D:8$, $E:10$, $F:12$. Tracing back from $F$: $F\leftarrow E\leftarrow D\leftarrow B\leftarrow C\leftarrow A$, so the shortest path to $F$ is $A\to C\to B\to D\to E\to F$.

Notice: the direct edge $A\to B$ has length $4$, but going round $A\to C\to B$ has length only $3$.
:::

:::diagram The weighted graph used in the Dijkstra and Kruskal examples
alt: Six vertices A, B, C, D, E, F. The weighted edges: AB 4, AC 2, BC 1, BD 5, CD 8, CE 10, DE 2, DF 6, EF 2
point A 0,1.5 left
point B 2,3 above
point C 2,0 below
point D 4.5,3 above
point E 4.5,0 below
point F 6.5,1.5 right
segment A B "4"
segment A C "2"
segment B C "1"
segment B D "5"
segment C D "8"
segment C E "10"
segment D E "2"
segment D F "6"
segment E F "2"
:::

## Minimum spanning trees

A **spanning tree** of a connected graph $G$ is a tree containing every vertex of $G$ and using only edges of $G$. If $G$ has $n$ vertices, a spanning tree has exactly $n-1$ edges. A **minimum spanning tree** is a spanning tree with the smallest total weight.

:::theorem Kruskal's and Prim's algorithms
- **Kruskal:** sort the edges by increasing weight; take them in turn, **skipping** any edge that would form a cycle with those already chosen; stop at $n-1$ edges.
- **Prim:** start from any vertex; at each step, choose the smallest edge joining a vertex **already** in the tree to a vertex **not yet** in it; stop when the tree contains every vertex.

Both algorithms produce a minimum spanning tree.
:::

:::example Kruskal
Find a minimum spanning tree of the six-vertex graph above.

**Solution.** The edges in increasing order: $BC\,1$, $AC\,2$, $DE\,2$, $EF\,2$, $AB\,4$, $BD\,5$, $DF\,6$, $CD\,8$, $CE\,10$.
- Take $BC$, $AC$, $DE$, $EF$: no cycle yet.
- $AB$: $A$ and $B$ are already joined through $C$, so taking it would form a cycle; skip.
- Take $BD$: it joins the group $\{A,B,C\}$ to the group $\{D,E,F\}$. That makes $5$ edges.

The minimum spanning tree is $BC,AC,DE,EF,BD$, with total weight $1+2+2+2+5=12$.
:::

## Common exam question types

An algorithms question almost always asks you to **show every step**, usually in a table. The marks are in the intermediate steps, so do not write only the answer.

| Type | How to recognise it | Method |
|---|---|---|
| BFS, DFS | "the order in which vertices are visited" | a queue for BFS, a stack or backtracking for DFS; follow the stated tie-break rule |
| Dijkstra | "shortest paths from…" | a table of labels; fix the smallest label each step and record predecessors |
| Kruskal | "minimum spanning tree", a list of edges | sort edges increasingly, skip edges that form cycles |
| Prim | "minimum spanning tree starting from vertex…" | each step add the smallest edge leaving the tree |
| Counting spanning trees | $K_n$ | Cayley's formula $n^{n-2}$ |

:::example Dijkstra on a five-vertex graph (exam)
A graph has edges $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Find the shortest path from $1$ to $5$.

**Solution.**

| Step | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| Start | **$0$** | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| Fix $1$ | | $7$, $1$ | **$3$, $1$** | $\infty$ | $\infty$ |
| Fix $3$ | | **$4$, $3$** | | $9$, $3$ | $11$, $3$ |
| Fix $2$ | | | | **$6$, $2$** | $11$, $3$ |
| Fix $4$ | | | | | **$10$, $4$** |

The shortest path is $1\to3\to2\to4\to5$, with length $10$.
:::

:::example Prim on the same graph (exam)
Find a minimum spanning tree of the graph above using Prim's algorithm from vertex $1$.

**Solution.** Tree $\{1\}$: the smallest edge leaving it is $1-3$ ($3$). Tree $\{1,3\}$: take $3-2$ ($1$). Tree $\{1,2,3\}$: take $2-4$ ($2$). Tree $\{1,2,3,4\}$: take $4-5$ ($4$). Total weight $3+1+2+4=10$.

Kruskal's algorithm gives the same total $10$ (choosing edges in the order $2-3$, $2-4$, $1-3$, $4-5$).
:::

## Key terms

:::terms
- breadth-first search (BFS) | duyệt theo chiều rộng
- depth-first search (DFS) | duyệt theo chiều sâu
- queue, stack | hàng đợi, ngăn xếp
- weighted graph | đồ thị có trọng số
- shortest path | đường đi ngắn nhất
- Dijkstra's algorithm | thuật toán Dijkstra
- spanning tree | cây khung
- minimum spanning tree | cây khung nhỏ nhất
- Kruskal's algorithm, Prim's algorithm | thuật toán Kruskal, thuật toán Prim
- greedy algorithm | thuật toán tham lam
:::

## Summary

- BFS uses a queue and goes by levels; DFS uses a stack and goes by branches.
- Dijkstra: each step fix the vertex with the smallest label and update $d(v)=\min\{d(v),d(u)+w(u,v)\}$; it needs non-negative weights.
- A spanning tree of an $n$-vertex graph has $n-1$ edges.
- Kruskal: edges in increasing order, skip those that form cycles. Prim: grow the tree by the smallest edge leaving it.
- $K_n$ has $n^{n-2}$ spanning trees (Cayley).

## Practice

For Dijkstra and Prim, draw the table at the start and record every step. A tidy table stops you missing vertices and is exactly the presentation markers want to see.

:::exercise
A graph has edges $1-2$, $1-3$, $2-4$, $3-4$, $4-5$. List the BFS and DFS orders from vertex $1$ (smaller numbers first).

::hint
**What you need:** a queue for BFS, backtracking for DFS.

**Steps:**
1. BFS: level $0$: $1$; level $1$: $2,3$; …
2. DFS: $1\to2\to4\to\dots$

::solution
BFS: $1,2,3,4,5$. DFS: $1\to2\to4\to3$ (vertex $3$ is adjacent to $4$ and unvisited), back to $4$, then $5$: order $1,2,4,3,5$.

**Answer.** BFS $1,2,3,4,5$; DFS $1,2,4,3,5$.
:::

:::exercise
A graph has edges $AB:3$, $AC:5$, $BC:4$, $BD:6$, $CD:2$, $CE:7$, $DE:3$. Find the shortest distance from $A$ to every vertex.

::hint
**What you need:** Dijkstra's algorithm.

**Steps:**
1. Fix $A$; update $B=3$, $C=5$.
2. Fix $B$, then $C$, …

::solution
Fix $A(0)$: $B=3$, $C=5$. Fix $B(3)$: $C=\min(5,7)=5$, $D=9$. Fix $C(5)$: $D=\min(9,7)=7$, $E=12$. Fix $D(7)$: $E=\min(12,10)=10$. Fix $E(10)$.

**Answer.** $B:3$, $C:5$, $D:7$, $E:10$.
:::

:::exercise
Find a minimum spanning tree of the graph in the previous exercise using Kruskal's algorithm.

::hint
**What you need:** sort the edges increasingly.

**Steps:**
1. $CD\,2$, $AB\,3$, $DE\,3$, $BC\,4$, $AC\,5$, …
2. Take edges until there are $4$.

::solution
Take $CD$, $AB$, $DE$, $BC$ (no cycles). That makes $4$ edges. Total $2+3+3+4=12$.

**Answer.** $\{CD,AB,DE,BC\}$, total $12$.
:::

:::exercise
A connected graph has $20$ vertices and $35$ edges. How many edges does a spanning tree have? How many edges must be removed to get one?

::hint
**What you need:** a tree with $n$ vertices has $n-1$ edges.

**Steps:**
1. $20-1$.
2. $35-19$.

::solution
A spanning tree has $19$ edges, so $35-19=16$ edges must be removed.

**Answer.** $19$ edges; remove $16$.
:::

:::exercise
How many spanning trees does the complete graph $K_4$ have?

::hint
**What you need:** Cayley's formula $n^{n-2}$.

**Steps:**
1. $n=4$.
2. $4^2$.

::solution
$4^{4-2}=16$.

**Answer.** $16$.
:::

:::exercise
Give an example of a graph with a negative edge weight on which Dijkstra's algorithm gives a wrong answer.

::hint
**What you need:** Dijkstra fixes a vertex and never revisits it.

**Steps:**
1. Three vertices $s,a,b$ with $s-a:2$, $s-b:3$ and a directed edge $b\to a:-2$.
2. Run Dijkstra and compare with the true answer.

::solution
Dijkstra fixes $a$ with label $2$ before looking at $b$. But the path $s\to b\to a$ has length $3+(-2)=1<2$. Since $a$ is already fixed, the algorithm never corrects it and wrongly gives $d(a)=2$. With negative weights, the Bellman–Ford algorithm is used instead.

**Answer.** For example $s\to a:2$, $s\to b:3$, $b\to a:-2$.
:::

:::exercise
Run Prim's algorithm on the six-vertex graph of this lesson, starting from $F$. Compare the total weight with Kruskal's result.

::hint
**What you need:** Prim's algorithm.

**Steps:**
1. From $F$: the smallest edge is $EF\,2$.
2. Keep growing the tree.

::solution
$\{F\}$: take $EF\,2$. $\{E,F\}$: take $DE\,2$. $\{D,E,F\}$: take $BD\,5$. $\{B,D,E,F\}$: take $BC\,1$. $\{B,C,D,E,F\}$: take $AC\,2$. Total $2+2+5+1+2=12$, the same as Kruskal, and in fact the same tree.

**Answer.** Total $12$, the same tree as Kruskal.
:::

:::exercise
Explain why, in an unweighted graph, BFS from $s$ gives paths with the fewest edges to every vertex.

::hint
**What you need:** BFS visits vertices level by level.

**Steps:**
1. Level $k$ consists of vertices reached from level $k-1$.
2. Induct on $k$.

::solution
BFS visits every vertex exactly $1$ edge from $s$ first, then every vertex exactly $2$ edges away, and so on. By induction: if every vertex at distance $k-1$ is visited at level $k-1$, then a vertex at distance $k$ is adjacent to a level-$(k-1)$ vertex and has not been visited earlier, so it is visited at level $k$. This is Dijkstra with every weight equal to $1$.

**Answer.** Explained.
:::

:::exercise Applied
A school needs to network $5$ buildings $1,2,3,4,5$. The cabling costs (million dong) between pairs of buildings are $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Find the cheapest way to connect every building.

::hint
**What you need:** a minimum spanning tree.

**Steps:**
1. Use Kruskal: sort the costs increasingly.
2. Skip edges that form cycles.

::solution
Take $2-3\,(1)$, $2-4\,(2)$, $1-3\,(3)$, $4-5\,(4)$. Total cost $10$ million dong. Cabling every possible pair would cost $31$ million dong: the minimum spanning tree saves more than two thirds.

**Answer.** Cables $2-3$, $2-4$, $1-3$, $4-5$; cost $10$ million dong.
:::

:::exercise Challenge
A connected graph has pairwise distinct edge weights. Prove that the edge of smallest weight belongs to every minimum spanning tree.

::hint
**What you need:** an exchange argument.

**Steps:**
1. Suppose a minimum spanning tree $T$ does not contain the smallest edge $e$.
2. Adding $e$ to $T$ creates a cycle; remove another edge of that cycle.

::solution
Let $e$ be the smallest edge and suppose a minimum spanning tree $T$ does not contain $e$. Adding $e$ to $T$ creates exactly one cycle. That cycle has another edge $f\neq e$, and $w(f)>w(e)$ because the weights are distinct and $e$ is the smallest. Removing $f$ gives a spanning tree $T'=T+e-f$ (still connected, still $n-1$ edges) with smaller total weight than $T$. This contradicts the minimality of $T$. So $e$ belongs to every minimum spanning tree.

This exchange argument is also the key idea in proving that Kruskal's and Prim's algorithms are optimal.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
How many edges does a spanning tree of a connected $n$-vertex graph have?
A. $n$.
B. $n-1$.
C. $n+1$.
D. $\binom n2$.
::key B
Every tree with $n$ vertices has $n-1$ edges.

::mc TH
Which data structure does breadth-first search (BFS) use?
A. A queue.
B. A stack.
C. An adjacency matrix.
D. A binary tree.
::key A
Whatever enters first is processed first.

::mc TH
Dijkstra's algorithm is always correct when
A. the graph is a tree.
B. the graph has an Euler circuit.
C. the graph has fewer than $10$ vertices.
D. every weight is non-negative.
::key D
With negative weights, a fixed label can be wrong.

::mc VD
By Cayley's formula, how many spanning trees does $K_5$ have?
A. $25$.
B. $60$.
C. $125$.
D. $120$.
::key C
$5^{5-2}=125$.

::tf NB TH TH VD
Consider the graph with edges $1-2:7$, $1-3:3$, $2-3:1$, $2-4:2$, $3-4:6$, $3-5:8$, $4-5:4$. Decide whether each statement is true or false:
a) The shortest distance from $1$ to $3$ is $3$.
b) The shortest distance from $1$ to $2$ is $7$.
c) A minimum spanning tree has total weight $10$.
d) A minimum spanning tree contains the edge $3-5$.
::key T F T F
a) True. b) False: $1\to3\to2$ has length $4$. c) True. d) False: edge $3-5$ weighs $8$ and is replaced by $4-5$.

::sa TH
How many spanning trees does the complete graph $K_4$ have?
::key 16
$4^2=16$.

::sa VD
In this lesson's six-vertex graph ($AB:4$, $AC:2$, $BC:1$, $BD:5$, $CD:8$, $CE:10$, $DE:2$, $DF:6$, $EF:2$), what is the shortest distance from $A$ to $F$?
::key 12
$A\to C\to B\to D\to E\to F$: $2+1+5+2+2=12$.
:::
