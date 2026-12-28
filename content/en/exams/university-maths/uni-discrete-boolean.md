---
title: Boolean algebra, Boolean functions and Karnaugh maps
description: Laws of Boolean algebra, truth tables, disjunctive and conjunctive normal forms, logic gates and Karnaugh maps for three and four variables.
minutes: 55
---

:::goals
- Use the laws of Boolean algebra to transform and simplify expressions.
- Build truth tables and write Boolean functions in disjunctive and conjunctive normal form.
- Draw the logic circuit of AND, OR and NOT gates for an expression.
- Simplify Boolean functions of three and four variables with Karnaugh maps.
:::

Inside every phone are billions of tiny switches, each with only two states: on or off, $1$ or $0$. Every calculation, from adding two numbers to showing a photo, comes down in the end to operations on those values $0$ and $1$. The mathematical language of this two-state world is **Boolean algebra**, built by George Boole in the nineteenth century, almost a hundred years before computers existed.

This lesson has a very practical goal: given a requirement (say, "the light turns on when at least two of three people press their buttons"), design a circuit with the **fewest logic gates**. The Karnaugh map is a visual tool that lets you do this by eye, without long algebra.

:::note This lesson in the syllabus
Matches the Boolean functions chapter of Discrete Mathematics at Hanoi University of Science and Technology; in ACM CS2023 it belongs to logic and underpins Computer Architecture.
:::

## Boolean algebra

On the set $\{0, 1\}$ we have three operations: the **Boolean sum** $x+y$ (OR, equal to $1$ when at least one is $1$), the **Boolean product** $xy$ (AND, equal to $1$ when both are $1$) and the **complement** $\bar x$ (NOT, swapping $0$ and $1$).

:::theorem Laws of Boolean algebra
| Law | Sum form | Product form |
|---|---|---|
| Identity | $x+0=x$ | $x\cdot1=x$ |
| Domination | $x+1=1$ | $x\cdot0=0$ |
| Idempotent | $x+x=x$ | $xx=x$ |
| Complement | $x+\bar x=1$ | $x\bar x=0$ |
| Distributive | $x+yz=(x+y)(x+z)$ | $x(y+z)=xy+xz$ |
| De Morgan | $\overline{x+y}=\bar x\,\bar y$ | $\overline{xy}=\bar x+\bar y$ |
| Absorption | $x+xy=x$ | $x(x+y)=x$ |
:::

Note the distributive law $x+yz=(x+y)(x+z)$: it is **not** true for real numbers, but it holds in Boolean algebra. Every law has a "dual", obtained by swapping $+$ with $\cdot$ and $0$ with $1$.

:::example Simplifying with the laws
Prove that $x+\bar xy=x+y$.

**Solution.** By the sum form of the distributive law: $x+\bar xy=(x+\bar x)(x+y)=1\cdot(x+y)=x+y$.

In words: "it is raining, or it is not raining but windy" is the same as "it is raining or windy".
:::

## Boolean functions and normal forms

A **Boolean function** of $n$ variables assigns to each $(x_1,\dots,x_n)\in\{0, 1\}^n$ a value $0$ or $1$. It is fully described by a **truth table** with $2^n$ rows.

:::definition Minterms, maxterms and normal forms
- A **minterm** is a product of all $n$ variables, each appearing exactly once as $x_i$ or $\bar x_i$; it equals $1$ in exactly one row of the truth table.
- The **disjunctive normal form** (sum of products) of $f$ is the sum of the minterms for the rows where $f=1$.
- The **conjunctive normal form** (product of sums) of $f$ is the product of the **maxterms** for the rows where $f=0$; the maxterm of row $(a_1,\dots,a_n)$ is the sum of the variables, taking $x_i$ if $a_i=0$ and $\bar x_i$ if $a_i=1$.
:::

:::example The majority function
The function $f(x,y,z)$ equals $1$ when at least two of the three variables are $1$. Write its disjunctive and conjunctive normal forms.

**Solution.** $f=1$ in rows $011$, $101$, $110$, $111$. Disjunctive normal form:
$$f=\bar xyz+x\bar yz+xy\bar z+xyz.$$
$f=0$ in rows $000$, $001$, $010$, $100$. Conjunctive normal form:
$$f=(x+y+z)(x+y+\bar z)(x+\bar y+z)(\bar x+y+z).$$
Both forms are correct but long. Below, a Karnaugh map will shrink $f$ to $xy+yz+xz$.
:::

## Logic gates

Each Boolean operation corresponds to a **logic gate**: an AND gate, an OR gate and a NOT gate (inverter). A Boolean expression is the blueprint of a circuit: each operation is a gate, and the fewer operations, the cheaper and faster the circuit. For example, a **half adder** adds two bits $x,y$, giving the sum bit $s=x\oplus y=\bar xy+x\bar y$ and the carry bit $c=xy$.

## Karnaugh maps

A Karnaugh map arranges the rows of the truth table in a grid so that two **adjacent** cells differ in exactly one variable. With three variables, the rows correspond to $x$ and the columns to $yz$ in **Gray code order** $00,01,11,10$ (the first and last columns also count as adjacent).

The simplification rule: circle the cells containing $1$ in rectangular groups of $1,2,4$ or $8$ cells, making each group as large as possible, using as few groups as possible, and covering every $1$. Each group gives a product of the variables that **do not change** within the group.

:::example Simplifying the majority function
Simplify the majority function $f=\bar xyz+x\bar yz+xy\bar z+xyz$.

**Solution.** The Karnaugh map:

| $x\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $0$ | $0$ | $0$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $1$ | $1$ |

Three groups of two cells, all sharing the cell $xyz$: the column $11$ group ($yz$), the group $x=1$, $yz\in\{01, 11\}$ ($xz$), and the group $x=1$, $yz\in\{11, 10\}$ ($xy$). So
$$f=xy+yz+xz.$$
From $4$ products of three variables down to $3$ products of two.
:::

:::example A four-variable Karnaugh map
Simplify the function $f(w,x,y,z)$ equal to $1$ on minterms $0,2,5,7,8,10,13,15$ (numbered by the bits $wxyz$).

**Solution.** With four variables, rows correspond to $wx$ and columns to $yz$, both in Gray order:

| $wx\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $00$ | $1$ | $0$ | $0$ | $1$ |
| $01$ | $0$ | $1$ | $1$ | $0$ |
| $11$ | $0$ | $1$ | $1$ | $0$ |
| $10$ | $1$ | $0$ | $0$ | $1$ |

The four corner cells are adjacent (the map "wraps around" in both directions), giving a group with $x=0$, $z=0$: $\bar x\bar z$. The four centre cells give $x=1$, $z=1$: $xz$. So
$$f=xz+\bar x\bar z,$$
that is, $f=1$ exactly when $x=z$. A function that looked messy with eight minterms turns out to be just a comparison of two bits.
:::

## Common exam question types

A Boolean functions question usually gives a function by truth table, a list of minterms or an expression, and asks for its normal forms and a Karnaugh-map simplification. The most common slip is forgetting that opposite edges of the map are adjacent.

| Type | How to recognise it | Method |
|---|---|---|
| Proving an identity | "prove", "simplify" an expression | use the laws, or compare truth tables |
| Disjunctive normal form | "sum of products", minterms | take the rows where $f=1$ |
| Conjunctive normal form | "product of sums", maxterms | take the rows where $f=0$, complementing variables |
| Karnaugh map | "minimal sum of products" | largest groups, fewest groups, mind the wrap-around |
| Circuit design | a description in words | build the truth table, simplify, draw the gates |

:::example A three-variable map with several answers (exam)
Simplify $f(x,y,z)$ equal to $1$ on minterms $1,3,4,5,6$.

**Solution.** The rows with $f=1$: $001,011,100,101,110$.

| $x\backslash yz$ | $00$ | $01$ | $11$ | $10$ |
|---|---|---|---|---|
| $0$ | $0$ | $1$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $0$ | $1$ |

The group $\{001, 011\}$ gives $\bar xz$. The cell $110$ can only pair with $100$ (column $10$ is adjacent to column $00$ in row $x=1$), giving $x\bar z$. The remaining cell $101$ pairs with $001$ or $100$, giving $\bar yz$ or $x\bar y$. One minimal answer:
$$f=\bar xz+x\bar z+\bar yz.$$
The answer $\bar xz+x\bar z+x\bar y$ is equally minimal: a function can have several minimal forms.
:::

:::example Four variables where one disappears (exam)
Simplify $f(w,x,y,z)$ equal to $1$ on minterms $0,1,2,3,8,9,10,11,14,15$.

**Solution.** The rows $wx=00$ and $wx=10$ are all $1$s; they are adjacent (wrapping round), forming a group of $8$ cells with $x=0$: $\bar x$. The remaining cells $14$ and $15$ ($wxy=111$) group with cells $10$ and $11$ into a group of $4$ with $w=1$, $y=1$: $wy$. So
$$f=\bar x+wy.$$
:::

## Key terms

:::terms
- Boolean algebra | đại số Boole
- Boolean function | hàm Boole
- truth table | bảng chân trị
- minterm, maxterm | tiểu hạng, đại hạng
- disjunctive normal form, sum of products | dạng chuẩn tắc tuyển
- conjunctive normal form, product of sums | dạng chuẩn tắc hội
- logic gate | cổng logic
- Karnaugh map | bìa Karnaugh
- Gray code | mã Gray
- half adder | bộ cộng nửa
:::

## Summary

- Key laws: De Morgan, absorption, $x+\bar xy=x+y$, $x+yz=(x+y)(x+z)$.
- Disjunctive normal form: sum of minterms for rows with $f=1$; conjunctive normal form: product of maxterms for rows with $f=0$.
- Karnaugh maps: Gray order $00,01,11,10$; opposite edges are adjacent.
- Circle groups of $1,2,4,8$ cells, as large and as few as possible; each group keeps the variables that do not change.
- There are $2^{2^n}$ Boolean functions of $n$ variables.

## Practice

After simplifying, check two or three rows of the truth table, especially a row with $f=0$. A wrong simplification usually gives $1$ in a row that should be $0$.

:::exercise
Simplify $(x+y)(x+\bar y)$.

::hint
**What you need:** the sum form of the distributive law.

**Steps:**
1. $(x+y)(x+\bar y)=x+y\bar y$.
2. $y\bar y=0$.

::solution
$(x+y)(x+\bar y)=x+y\bar y=x+0=x$.

**Answer.** $x$.
:::

:::exercise
Prove that $\overline{x+\bar yz}=\bar xy+\bar x\bar z$.

::hint
**What you need:** De Morgan twice.

**Steps:**
1. $\overline{x+\bar yz}=\bar x\cdot\overline{\bar yz}$.
2. $\overline{\bar yz}=y+\bar z$.

::solution
$\overline{x+\bar yz}=\bar x\left(y+\bar z\right)=\bar xy+\bar x\bar z$.

**Answer.** Proved.
:::

:::exercise
In how many rows of its truth table does $f(x,y,z)=\bar xy+xz$ equal $1$?

::hint
**What you need:** count rows for each product, watching for overlap.

**Steps:**
1. $\bar xy=1$ when $x=0,y=1$: $2$ rows.
2. $xz=1$ when $x=1,z=1$: $2$ rows.

::solution
The two products can never both be $1$ (one needs $x=0$, the other $x=1$), so there are $2+2=4$ rows.

**Answer.** $4$.
:::

:::exercise
Write the disjunctive and conjunctive normal forms of $f(x,y)=x\oplus y$.

::hint
**What you need:** $x\oplus y=1$ when $x\neq y$.

**Steps:**
1. Rows with $f=1$: $01$, $10$.
2. Rows with $f=0$: $00$, $11$.

::solution
Disjunctive: $\bar xy+x\bar y$. Conjunctive: $(x+y)(\bar x+\bar y)$.

**Answer.** $\bar xy+x\bar y$ and $(x+y)(\bar x+\bar y)$.
:::

:::exercise
Simplify $f(x,y,z)$ equal to $1$ on minterms $0,2,4,6$.

::hint
**What you need:** a three-variable Karnaugh map.

**Steps:**
1. Rows $000,010,100,110$: all have $z=0$.
2. The four cells in columns $00$ and $10$ are adjacent.

::solution
One group of $4$ cells with $z=0$ fixed: $f=\bar z$.

**Answer.** $\bar z$.
:::

:::exercise
Simplify $f(x,y,z)$ equal to $1$ on minterms $0,1,2,5,6,7$.

::hint
**What you need:** a Karnaugh map can have several minimal answers.

**Steps:**
1. Row $x=0$: $00,01,10$; row $x=1$: $01,11,10$.
2. At least three groups of two are needed.

::solution
One answer: $\bar x\bar y$ (cells $000,001$), $y\bar z$ (cells $010,110$), $xz$ (cells $101,111$): $f=\bar x\bar y+y\bar z+xz$. Another equally minimal answer: $\bar x\bar z+\bar yz+xy$.

**Answer.** $f=\bar x\bar y+y\bar z+xz$ (or $\bar x\bar z+\bar yz+xy$).
:::

:::exercise
Simplify $f(w,x,y,z)$ equal to $1$ on minterms $0,4,8,12$.

::hint
**What you need:** a four-variable map.

**Steps:**
1. These cells all lie in column $yz=00$.
2. The four rows of one column form a group.

::solution
A group of $4$ cells with $y=0$, $z=0$: $f=\bar y\bar z$.

**Answer.** $\bar y\bar z$.
:::

:::exercise
How many Boolean functions of $3$ variables are there?

::hint
**What you need:** the truth table has $2^3$ rows, each filled with $0$ or $1$.

**Steps:**
1. Number of rows: $8$.
2. Number of ways to fill them: $2^8$.

::solution
$2^{2^3}=256$.

**Answer.** $256$.
:::

:::exercise Applied
A committee of three votes with buttons $x,y,z$. A light turns on when a majority (at least two) vote yes. Design a minimal circuit and say how many two-input AND and OR gates it needs.

::hint
**What you need:** the majority function simplified in this lesson.

**Steps:**
1. $f=xy+yz+xz$.
2. Count the products and sums.

::solution
$f=xy+yz+xz$: three two-input AND gates make $xy$, $yz$, $xz$, then two two-input OR gates add them. That is $5$ gates in total. The original disjunctive normal form would need $4$ three-variable products, NOT gates and many more OR gates.

You can also write $f=x(y+z)+yz$, which needs only $2$ AND gates and $2$ OR gates: minimising the number of gates sometimes differs from minimising with a Karnaugh map.

**Answer.** $f=xy+yz+xz$, with $3$ AND and $2$ OR gates (or $4$ gates with $f=x(y+z)+yz$).
:::

:::exercise Challenge
The NAND operation is $x\uparrow y=\overline{xy}$. Prove that every Boolean function can be expressed using NAND alone.

::hint
**What you need:** every function has a disjunctive normal form, using only NOT, AND, OR.

**Steps:**
1. Express $\bar x$ with NAND.
2. Express $xy$ and $x+y$ with NAND.

::solution
$\bar x=\overline{xx}=x\uparrow x$. $xy=\overline{\overline{xy}}=(x\uparrow y)\uparrow(x\uparrow y)$. By De Morgan, $x+y=\overline{\bar x\,\bar y}=(x\uparrow x)\uparrow(y\uparrow y)$.

Since every Boolean function can be written in disjunctive normal form, using only NOT, AND and OR, and all three can be expressed with NAND, every Boolean function can be expressed with NAND alone. This is why chip makers can build a whole processor from a single kind of gate.

**Answer.** Proved.
:::

## Mini quiz

:::quiz
::mc NB
In Boolean algebra, $x+1$ equals
A. $x$.
B. $1$.
C. $\bar x$.
D. $0$.
::key B
The domination law.

::mc TH
By De Morgan's law, $\overline{xy}$ equals
A. $\bar x\,\bar y$.
B. $\bar x+\bar y$.
C. $x+y$.
D. $\overline{x+y}$.
::key B
The complement of a product is the sum of the complements.

::mc TH
How many rows does the truth table of a $4$-variable Boolean function have?
A. $8$.
B. $4$.
C. $16$.
D. $256$.
::key C
$2^4=16$.

::mc VD
The simplified form of $xy+x\bar y$ is
A. $x$.
B. $y$.
C. $1$.
D. $xy$.
::key A
$x(y+\bar y)=x$.

::tf NB TH TH VD
Let $f(x,y)=x\oplus y$. Decide whether each statement is true or false:
a) $f(1,1)=0$.
b) $f=\bar xy+x\bar y$.
c) $f=(x+y)(\bar x+\bar y)$.
d) $f$ equals $1$ exactly when $x=y$.
::key T T T F
a), b), c) True. d) False: $f=1$ when $x\neq y$.

::sa TH
How many Boolean functions of $2$ variables are there?
::key 16
$2^{2^2}=16$.

::sa VD
How many minterms are in the disjunctive normal form of the three-variable majority function?
::key 4
The rows $011,101,110,111$.
:::
