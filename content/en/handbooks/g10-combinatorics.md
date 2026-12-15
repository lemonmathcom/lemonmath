---
title: Counting and combinatorics
slug: combinatorics-grade-10
grade: 10
chapter: combinatorics
description: Grade 10 counting rules, permutations, arrangements, combinations and the binomial theorem: eight problem types, worked examples and practice.
minutes: 140
---

:::goals
- Use the addition rule, the multiplication rule and tree diagrams to count the ways of doing a task.
- Tell permutations, arrangements and combinations apart, and compute $n!$, $P(n, k)$ and $\binom{n}{k}$ correctly.
- Count the numbers that can be formed from given digits, including when $0$ is allowed and when the number must be even or divisible by something.
- Count seatings in a row (standing together, not next to each other) and count group choices with "at least" conditions using the complement.
- Expand $(a+b)^n$ for $n\le5$, find a coefficient, a term and the sum of the coefficients, and use an expansion to approximate.
:::

Every morning you choose a shirt, a route to school, a dish in the canteen; your phone is locked with a four-digit code; the organisers of the school football tournament have to know in advance how many matches there will be. All of these come down to one question: how many ways? When there are only a few dozen, we can list them; when there are thousands, we need rules that count without listing. This chapter gives you exactly those rules, and they are also the foundation of the probability chapter that comes next.

Read the Key facts first, slowly, and for each formula ask yourself why it is true. Then go through the problem types one by one: read the method, follow the worked examples and notice how the solutions are laid out. Do the practice exercises on paper first; open the hint only when you are really stuck, and open the solution only once you have an answer of your own. A very good self-check is to try the same question with small numbers and list the cases to see whether they match.

## Key facts

### 1. The addition rule, the multiplication rule and tree diagrams

:::definition Addition rule
A task can be done by **one of two options**. The first option can be carried out in $m$ ways, the second in $n$ ways, and no way belongs to both. Then the task can be done in $m+n$ ways.
:::

:::definition Multiplication rule
A task is done in **two successive stages**. The first stage can be carried out in $m$ ways, and for each of those, the second stage can be carried out in $n$ ways. Then the task can be done in $m\cdot n$ ways.
:::

Both rules extend to more options or more stages. To tell them apart, ask: once one small step is done, is the whole task **finished**? If it is (choose this **or** that), add; if there is more to do (choose this **and then** that), multiply.

A **tree diagram** draws each stage as one level of branches: from the root grow the ways of the first stage, and from each branch grow the ways of the next stage. The number of ways to do the task is the number of branches at the last level (the "leaves"). Tree diagrams are most useful when the number of choices at a later step **depends** on an earlier step.

### 2. Permutations and arrangements

:::definition Factorial and permutations
For $n\ge1$, $n!=n\cdot(n-1)\cdots2\cdot1$; by convention $0!=1$.

Each way of putting $n$ different objects in order is called a **permutation** of those $n$ objects. The number of permutations of $n$ objects is
$$n!.$$
:::

:::definition Arrangements
Take a set of $n$ objects and an integer $k$ with $1\le k\le n$. Each way of choosing $k$ objects from the set and putting them in order is called an **arrangement of $k$ objects from $n$**. The number of such arrangements is
$$P(n, k)=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}.$$
:::

Why this product? The first place has $n$ choices, the second has $n-1$ left, ..., the $k$-th has $n-k+1$ left; by the multiplication rule we multiply these $k$ factors. When $k=n$, an arrangement is just a permutation: $P(n, n)=n!$.

### 3. Combinations

:::definition Combinations
Take a set of $n$ objects and an integer $k$ with $0\le k\le n$. Each subset of $k$ objects is called a **combination of $k$ objects from $n$**. The number of such combinations is
$$\binom{n}{k}=\frac{n!}{k!\,(n-k)!}=\frac{P(n, k)}{k!}\qquad\left(\text{by convention } \binom{n}{0}=1\right).$$
:::

Why divide by $k!$? Each group of $k$ objects, once put in order, gives exactly $k!$ different arrangements. So there are $k!$ times as many arrangements as groups: $P(n, k)=\binom{n}{k}\cdot k!$.

:::theorem Properties of the numbers $\binom{n}{k}$
For integers $n$, $k$ for which the symbols make sense:
$$\binom{n}{k}=\binom{n}{n-k}\quad(0\le k\le n),\qquad \binom{n-1}{k-1}+\binom{n-1}{k}=\binom{n}{k}\quad(1\le k<n).$$
:::

The first property has an everyday reason: choosing $k$ people to go to a competition is the same as choosing the $n-k$ who stay at home. The second is the rule behind Pascal's triangle in section 4.

The table helps you choose a formula. Read the problem carefully, then answer the two questions in the table:

| How many objects are taken? | Does the order matter? | Use | Number of ways |
|---|---|---|---|
| All $n$ objects | Yes (lining up, seating) | Permutation | $n!$ |
| $k$ of the $n$ objects | Yes (different roles, first/second/third prize, digits of a number) | Arrangement | $P(n, k)=\dfrac{n!}{(n-k)!}$ |
| $k$ of the $n$ objects | No (choosing a group, a team, a subset) | Combination | $\dbinom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$ |

### 4. The binomial theorem for $n\le5$

:::theorem Binomial theorem
$$\begin{aligned}(a+b)^4&=\binom{4}{0}a^4+\binom{4}{1}a^3b+\binom{4}{2}a^2b^2+\binom{4}{3}ab^3+\binom{4}{4}b^4\\&=a^4+4a^3b+6a^2b^2+4ab^3+b^4,\\[4pt](a+b)^5&=\binom{5}{0}a^5+\binom{5}{1}a^4b+\binom{5}{2}a^3b^2+\binom{5}{3}a^2b^3+\binom{5}{4}ab^4+\binom{5}{5}b^5\\&=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5.\end{aligned}$$
:::

Remember the general pattern, so you do not have to learn each line by heart:

- The expansion of $(a+b)^n$ has $n+1$ terms. The power of $a$ goes down from $n$ to $0$, the power of $b$ goes up from $0$ to $n$, and the two powers always add up to $n$.
- The term containing $b^k$ is $\binom{n}{k}a^{n-k}b^k$ (for $k=0, 1, \ldots, n$). The reason: when we multiply out $n$ brackets $(a+b)$, the term $a^{n-k}b^k$ appears each time we choose $k$ of the brackets to take $b$ from, and there are $\binom{n}{k}$ such choices.
- For $(a-b)^n$ the signs alternate $+, -, +, -, \ldots$ because $(-b)^k$ is negative when $k$ is odd.
- Putting $a=b=1$ gives $\binom{n}{0}+\binom{n}{1}+\cdots+\binom{n}{n}=2^n$. The sum of the coefficients of a polynomial $f(x)$ is $f(1)$.

The coefficients form **Pascal's triangle**; each inner number is the sum of the two numbers just above it:
$$\begin{array}{c}1\quad1\\1\quad2\quad1\\1\quad3\quad3\quad1\\1\quad4\quad6\quad4\quad1\\1\quad5\quad10\quad10\quad5\quad1\end{array}$$

## Common problem types

### Type 1. The addition rule, the multiplication rule, tree diagrams

**Method.**
1. Read carefully whether the task is done by one of several **options** (finishing any one option finishes the task) or in several **stages** (all of them must be done in turn).
2. Count the ways for each option or each stage.
3. Add for options, multiply for stages. When the number of ways at a later step depends on an earlier step, draw a tree diagram and count the final branches.

:::example Choosing a canteen meal
The school canteen offers $3$ rice dishes, $4$ noodle dishes (all different) and $5$ kinds of drink. Answer the following:

a) In how many ways can Minh choose one main dish (rice or noodles)?

b) In how many ways can Minh choose a lunch made of one main dish and one drink?

**Solution.**
a) Minh chooses a main dish by one of two options with nothing in common: a rice dish ($3$ ways) or a noodle dish ($4$ ways). By the addition rule there are $3+4=7$ ways.

b) Choosing lunch has two stages: choose the main dish ($7$ ways), then the drink ($5$ ways for each main dish). By the multiplication rule there are $7\cdot5=35$ ways.

So Minh has $7$ ways to choose a main dish and $35$ ways to choose a lunch.
:::

:::example A best-of-three badminton match
An and Binh play a best-of-three badminton match: whoever first wins $2$ games wins the match, and the match stops at once. Every game has a winner (no draws). Use a tree diagram to count the possible courses of the match, and the number of courses in which An wins the match.

**Solution.**
Write $A$ for a game won by An and $B$ for a game won by Binh. The number of games depends on the results of earlier games, so we draw a tree diagram with one level per game:

- Game 1 is $A$:
    - Game 2 is $A$: An has won $2$ games, the match stops. Course $AA$.
    - Game 2 is $B$: each has won $1$ game, game 3 is played, giving two courses $ABA$ and $ABB$.
- Game 1 is $B$:
    - Game 2 is $B$: Binh wins, the match stops. Course $BB$.
    - Game 2 is $A$: game 3 is played, giving two courses $BAA$ and $BAB$.

Each final branch is one course, so there are $1+2+1+2=6$ courses. An wins the match in the $3$ courses with two letters $A$: $AA$, $ABA$, $BAA$.

So the match has $6$ possible courses, and An wins in $3$ of them.
:::

:::warning Do not multiply when the steps depend on each other
Many students argue "a match has at most $3$ games, each with $2$ results, so there are $2^3=8$ courses". That is wrong: once someone has won the first $2$ games, the third game is never played. The multiplication rule only works when the number of ways at each step is **the same**, whatever was chosen in earlier steps.
:::

### Type 2. Recognising permutations, arrangements and combinations

**Method.**
1. Ask: are all the objects used? If all of them are put in order, it is a permutation.
2. If only $k$ objects are taken, ask: does swapping two of the chosen objects give a different result? If yes, use arrangements; if no, use combinations.
3. Compute with $n!$, $P(n, k)=\dfrac{n!}{(n-k)!}$, $\dbinom{n}{k}=\dfrac{P(n, k)}{k!}$, and check on a calculator (keys $\text{nPr}$, $\text{nCr}$).

:::example Two questions about class 10A
Class 10A has $35$ students. Find the number of ways to do each of the following:

a) Elect a class monitor, a deputy for studies and a deputy for arts and sports, each student holding at most one post.

b) Send $3$ students to the school's Youth Union congress.

**Solution.**
a) The three posts are different, so swapping the posts of two students gives a different result: the order matters. Each election is an arrangement of $3$ students from $35$. The number of ways is
$$P(35, 3)=35\cdot34\cdot33=39\,270.$$

b) The three students sent to the congress all have the same role: the order does not matter. Each choice is a combination of $3$ students from $35$. The number of ways is
$$\binom{35}{3}=\frac{35\cdot34\cdot33}{3!}=\frac{39\,270}{6}=6\,545.$$

So there are $39\,270$ ways to hold the election in a) and $6\,545$ ways to choose the delegates in b). Notice that $39\,270=6\,545\cdot3!$: choosing a group of $3$ and then giving the $3$ posts to that group is exactly an arrangement.
:::

### Type 3. Counting numbers formed from given digits

**Method.**
1. Write the number as $\overline{abcd}$ and state the conditions: the first digit is not $0$ ($012$ is not a three-digit number), and whether the digits must be different.
2. Fill the places with conditions first: an even last digit (even numbers), a last digit $0$ or $5$ (divisible by $5$).
3. When $0$ may go last but not first, split into two cases (last digit $0$ / not $0$) and add.
4. Fill the remaining places from the unused digits, usually an arrangement.

:::example Even four-digit numbers with different digits
Using the digits $0, 1, 2, 3, 4, 5$, how many natural numbers can be formed that are:

a) four-digit numbers with all digits different?

b) even four-digit numbers with all digits different?

**Solution.**
Write the number as $\overline{abcd}$, where $a, b, c, d$ are different digits taken from $\{0, 1, 2, 3, 4, 5\}$ and $a\neq0$.

a) The digit $a$ has $5$ choices (not $0$). The digits $b, c, d$ are chosen and ordered from the $5$ remaining digits in $P(5, 3)=60$ ways. By the multiplication rule there are $5\cdot60=300$ numbers.

b) The number is even when $d\in\{0, 2, 4\}$. We look at two cases.

Case $d=0$: the digits $a, b, c$ are chosen and ordered from the $5$ remaining digits (none of them $0$), giving $P(5, 3)=60$ numbers.

Case $d\in\{2, 4\}$: $d$ has $2$ choices; $a$ is neither $0$ nor $d$, so it has $4$ choices; $b, c$ are chosen and ordered from the $4$ remaining digits in $P(4, 2)=12$ ways. That gives $2\cdot4\cdot12=96$ numbers.

By the addition rule, the number of even numbers is $60+96=156$.

So $300$ four-digit numbers with different digits can be formed, and $156$ of them are even.
:::

### Type 4. Seating in a row: together, not next to each other

**Method.**
1. *A group must stand together:* tie the group into one "block", arrange the block with the other objects, then multiply by the number of orders inside the block.
2. *No two members of a group may stand next to each other:* arrange the other objects first; the spaces between them and at the two ends form "gaps"; choose a gap for each member of the group (an arrangement).
3. *Two particular people must not stand next to each other:* take all arrangements and subtract those in which they are next to each other (the complement).

:::example Four boys and three girls
$4$ boys and $3$ girls line up in a single file. In how many ways can they line up so that:

a) the three girls stand together;

b) no two girls stand next to each other?

**Solution.**
a) Treat the three girls as one block. Arranging this block together with the $4$ boys means arranging $5$ "objects", which can be done in $5!=120$ ways. Inside the block, the three girls can be ordered in $3!=6$ ways.

By the multiplication rule, the number of line-ups is $120\cdot6=720$.

b) Line up the $4$ boys first, in $4!=24$ ways. The four boys create $5$ gaps: one at the front, three between them and one at the back.

For no two girls to be next to each other, each gap holds at most one girl. Choosing $3$ different gaps for the $3$ girls (in order, because the girls are different) can be done in $P(5, 3)=60$ ways.

By the multiplication rule, the number of line-ups is $24\cdot60=1\,440$.

So there are $720$ line-ups in a) and $1\,440$ line-ups in b).
:::

:::example An and Binh in a row of six
$6$ people, including An and Binh, sit in a row. In how many ways can they sit so that An and Binh are not next to each other?

**Solution.**
There are $6!=720$ seatings in total. We count the seatings in which An and Binh are next to each other: treat the two of them as one block; arranging the block with the other $4$ people gives $5!=120$ ways, and the block itself has $2$ orders, so there are $120\cdot2=240$ such seatings.

The number of seatings in which An and Binh are not next to each other is $720-240=480$.

So there are $480$ seatings in which An and Binh are not next to each other.
:::

### Type 5. Choosing a group with conditions

**Method.**
1. *"Exactly $k$ of this kind":* choose each kind separately using combinations, then multiply.
2. *"At least one", "both kinds":* use the complement: take all choices and subtract the ones that do **not** satisfy the condition (there are fewer of them).
3. *Choosing people and giving them posts:* use arrangements for the different posts, combinations for the people with equal roles, then multiply.

:::example Choosing four students from a group
A group has $7$ boys and $5$ girls. $4$ students are to be chosen for library duty. In how many ways can they be chosen so that:

a) there are exactly $2$ girls;

b) there is at least $1$ girl;

c) there are both boys and girls?

**Solution.**
The four students on duty have the same role, so each choice is a combination. The group has $12$ students, and the number of ways to choose any $4$ of them is $\binom{12}{4}=495$.

a) Choosing $2$ of the $5$ girls can be done in $\binom{5}{2}=10$ ways, and $2$ of the $7$ boys in $\binom{7}{2}=21$ ways. By the multiplication rule there are $10\cdot21=210$ ways.

b) The complement of "at least $1$ girl" is "no girls", that is, all $4$ are boys: $\binom{7}{4}=35$ ways. The number of choices with at least $1$ girl is $495-35=460$.

c) The choices that do not contain both boys and girls are: all $4$ boys ($\binom{7}{4}=35$ ways) or all $4$ girls ($\binom{5}{4}=5$ ways). The number of choices with both boys and girls is $495-35-5=455$.

So there are $210$ ways in a), $460$ ways in b) and $455$ ways in c).
:::

:::example An organising committee with posts
From the $8$ members of a club, a chair, a vice-chair and $2$ ordinary members are to be chosen (the two ordinary members have the same role; nobody holds more than one place). In how many ways can the committee be chosen?

**Solution.**
The task has two stages.

Stage 1: choose the chair and the vice-chair. The two posts are different, so there are $P(8, 2)=8\cdot7=56$ ways.

Stage 2: choose $2$ ordinary members from the $6$ people left. They have the same role, so there are $\binom{6}{2}=15$ ways.

By the multiplication rule, the number of ways is $56\cdot15=840$.

So the committee can be chosen in $840$ ways.
:::

:::warning "Choose one girl first, then any three"
For part b) of the first example, many students compute $\binom{5}{1}\cdot\binom{11}{3}=825$. This is even bigger than $460$, because every group with two or more girls is counted several times, once for each girl treated as "the one chosen first". When you see "at least", think of the complement first.
:::

### Type 6. Counting problems in geometry and in real life

**Method.**
1. Unordered objects (segments, triangles, handshakes, single round-robin matches) call for combinations; ordered ones (home-and-away matches, codes) call for arrangements or the multiplication rule.
2. For figures: choose $2$ or $3$ points, then subtract the cases that do not give the figure you want (three collinear points, a segment that is a side rather than a diagonal).
3. For codes: each character is one stage; if repeats are allowed, every place has all the choices; if not, it is an arrangement.

:::example Diagonals and triangles of a decagon
Consider a convex polygon with $10$ vertices (a convex decagon).

a) How many diagonals does the polygon have?

b) How many triangles have their three vertices among the vertices of the polygon?

**Solution.**
a) Each segment joining two vertices corresponds to a choice of $2$ of the $10$ vertices, so there are $\binom{10}{2}=45$ segments. Taking away the $10$ sides, the number of diagonals is $45-10=35$.

b) Since the polygon is convex, no three vertices are collinear. Each choice of $3$ of the $10$ vertices gives exactly one triangle, so the number of triangles is
$$\binom{10}{3}=\frac{10\cdot9\cdot8}{3!}=120.$$

So the convex decagon has $35$ diagonals and $120$ such triangles.
:::

:::example The school football tournament
$8$ teams take part in the school football tournament.

a) Before the tournament, each captain shakes hands with every other captain exactly once. How many handshakes are there?

b) In the league stage, any two teams meet twice, once at each team's home ground (home and away). How many matches are there in the league stage?

**Solution.**
a) Each handshake corresponds to a group of $2$ captains, with no order. The number of handshakes is $\binom{8}{2}=28$.

b) Each match corresponds to an ordered pair (home team, away team); swapping the two teams gives the return match, which is a different match. Each match is an arrangement of $2$ teams from $8$, so there are $P(8, 2)=8\cdot7=56$ matches.

So there are $28$ handshakes and $56$ matches in the league stage.
:::

### Type 7. Expanding with the binomial theorem

**Method.**
1. Identify $a$, $b$ and $n$; keep the coefficient and the sign with each term, for example $(2x-1)^4=(2x+(-1))^4$.
2. Take the row of Pascal's triangle for $n$.
3. Write each term $\binom{n}{k}a^{n-k}b^k$, raising **both the coefficient and the variable** to the power, then simplify.

:::example Two expansions
Expand the following:

a) $(2x-1)^4$;

b) $\left(x+\dfrac1x\right)^5$ (for $x\neq0$).

**Solution.**
a) Use the formula with $a=2x$, $b=-1$, $n=4$ and the coefficients $1$, $4$, $6$, $4$, $1$:
$$\begin{aligned}(2x-1)^4&=(2x)^4+4(2x)^3(-1)+6(2x)^2(-1)^2+4(2x)(-1)^3+(-1)^4\\&=16x^4-32x^3+24x^2-8x+1.\end{aligned}$$

b) Use the formula with $a=x$, $b=\dfrac1x$, $n=5$ and the coefficients $1$, $5$, $10$, $10$, $5$, $1$:
$$\begin{aligned}\left(x+\frac1x\right)^5&=x^5+5x^4\cdot\frac1x+10x^3\cdot\frac1{x^2}+10x^2\cdot\frac1{x^3}+5x\cdot\frac1{x^4}+\frac1{x^5}\\&=x^5+5x^3+10x+\frac{10}{x}+\frac{5}{x^3}+\frac{1}{x^5}.\end{aligned}$$

So $(2x-1)^4=16x^4-32x^3+24x^2-8x+1$ and $\left(x+\dfrac1x\right)^5=x^5+5x^3+10x+\dfrac{10}{x}+\dfrac{5}{x^3}+\dfrac{1}{x^5}$.
:::

:::warning Forgetting to raise the coefficient
Writing $(2x)^3=2x^3$ is a very common slip; the correct value is $(2x)^3=8x^3$. Do not lose the signs either: $(-1)^3=-1$. A quick check is to put $x=1$ on both sides: in a) this gives $1=16-32+24-8+1$, which is true.
:::

### Type 8. Finding a coefficient, a term, the sum of coefficients; approximation

**Method.**
1. Write the general term $\binom{n}{k}a^{n-k}b^k$ and simplify the variable part to $x^{m}$, where $m$ depends on $k$.
2. Set $m$ equal to the required power ($m=0$ for the term independent of $x$), find an integer $k$ with $0\le k\le n$, and substitute.
3. The sum of the coefficients of $f(x)$ is $f(1)$.
4. To approximate $(1+t)^n$ for small $t$: keep the first few terms of the expansion, because the terms containing $t^2$, $t^3$, ... are very small.

:::example A coefficient and the term independent of $x$
a) Find the coefficient of $x^3$ in the expansion of $(3x-2)^5$.

b) Find the term independent of $x$ in the expansion of $\left(x-\dfrac2x\right)^4$ (for $x\neq0$).

**Solution.**
a) The general term of the expansion of $(3x-2)^5$ is
$$\binom{5}{k}(3x)^{5-k}(-2)^k=\binom{5}{k}3^{5-k}(-2)^k\,x^{5-k}\qquad(k=0, 1, \ldots, 5).$$

The term in $x^3$ comes from $5-k=3$, that is, $k=2$. Its coefficient is
$$\binom{5}{2}\cdot3^3\cdot(-2)^2=10\cdot27\cdot4=1\,080.$$

b) The general term of the expansion is
$$\binom{4}{k} x^{4-k}\left(-\frac2x\right)^k=\binom{4}{k}(-2)^k\,x^{4-2k}\qquad(k=0, 1, \ldots, 4).$$

The term independent of $x$ comes from $4-2k=0$, that is, $k=2$. This term is $\binom{4}{2}(-2)^2=6\cdot4=24$.

So the coefficient of $x^3$ in a) is $1\,080$ and the term independent of $x$ in b) is $24$.
:::

:::example The sum of the coefficients and a town's population
a) Find the sum of the coefficients in the expansion of $(3x-1)^5$.

b) A town has $50\,000$ people now, and its population grows by $2\%$ each year compared with the year before. After $5$ years the population is then $50\,000\cdot(1+0.02)^5$. Using the first three terms of the expansion of $(1+0.02)^5$, estimate the population of the town after $5$ years.

**Solution.**
a) Let $f(x)=(3x-1)^5$. When it is expanded as $f(x)=c_5x^5+c_4x^4+\cdots+c_1x+c_0$, putting $x=1$ gives the sum of the coefficients:
$$c_5+c_4+\cdots+c_0=f(1)=(3-1)^5=2^5=32.$$

b) By the binomial theorem,
$$(1+0.02)^5=1+5\cdot0.02+10\cdot0.02^2+10\cdot0.02^3+5\cdot0.02^4+0.02^5.$$

The first three terms add up to $1+0.1+0.004=1.104$; the last three add up to less than $0.0001$. Hence
$$50\,000\cdot1.02^5\approx50\,000\cdot1.104=55\,200.$$

So the sum of the coefficients in a) is $32$, and after $5$ years the town has about $55\,200$ people (the exact value is $55\,204.04\ldots$, only about $4$ people more).
:::

## Practice

### Basic

:::exercise
A drinks stall sells $6$ kinds of bubble tea and $4$ kinds of juice. Each bubble tea comes in $3$ cup sizes (small, medium, large), while juice comes in one size only. Lan orders exactly one drink (choosing the kind and the size). In how many ways can Lan order a drink?

::hint
**What you need:** the addition rule for options, the multiplication rule for stages.

**Steps:**
1. Ordering bubble tea has two stages: choose the kind, choose the size.
2. Ordering juice only needs the kind.
3. Add the two options.

::solution
Lan orders a drink by one of two options.

Option 1: bubble tea. The kind can be chosen in $6$ ways, then the size in $3$ ways. By the multiplication rule there are $6\cdot3=18$ ways.

Option 2: juice. The kind can be chosen in $4$ ways.

The two options have nothing in common, so by the addition rule the number of ways is $18+4=22$.

So Lan can order a drink in $22$ ways.

**Answer.** $22$ ways.
:::

:::exercise
Using the digits $1, 2, 3, 4, 5, 6, 7$, how many odd three-digit numbers with all digits different can be formed?

::hint
**What you need:** the multiplication rule; fill the place with a condition first.

**Steps:**
1. Write the number as $\overline{abc}$; it is odd when $c\in\{1, 3, 5, 7\}$.
2. Choose $c$ first, then arrange $a$, $b$ from the remaining digits.

::solution
Write the number as $\overline{abc}$, where $a, b, c$ are different digits from $\{1, 2, \ldots, 7\}$ (there is no digit $0$, so $a$ has no extra condition).

The number is odd when $c\in\{1, 3, 5, 7\}$, so $c$ has $4$ choices.

The digits $a, b$ are chosen and ordered from the $6$ remaining digits in $P(6, 2)=6\cdot5=30$ ways.

By the multiplication rule, the number of such numbers is $4\cdot30=120$.

So $120$ odd three-digit numbers with different digits can be formed.

**Answer.** $120$ numbers.
:::

:::exercise
Expand $(x+3)^4$.

::hint
**What you need:** $(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4$.

**Steps:**
1. Put $a=x$, $b=3$.
2. Work out the powers of $3$ and multiply by the coefficients.

::solution
Use the binomial theorem with $a=x$, $b=3$, $n=4$:
$$\begin{aligned}(x+3)^4&=x^4+4x^3\cdot3+6x^2\cdot3^2+4x\cdot3^3+3^4\\&=x^4+12x^3+54x^2+108x+81.\end{aligned}$$

So $(x+3)^4=x^4+12x^3+54x^2+108x+81$.

**Answer.** $x^4+12x^3+54x^2+108x+81$.
:::

:::exercise
Ha's phone is unlocked with a PIN of $4$ digits, each digit from $0$ to $9$ (digits may repeat, and $0$ may come first).

a) How many such PINs are there?

b) How many PINs have at least two equal digits?

::hint
**What you need:** the multiplication rule; the number of strings of $4$ different digits is $P(10, 4)$; the complement.

**Steps:**
1. Part a): each place has $10$ choices.
2. Part b): the complement of "at least two equal digits" is "all four digits different".

::solution
a) Each of the $4$ places has $10$ choices of digit. By the multiplication rule there are $10^4=10\,000$ PINs.

b) We count the complement: PINs with four different digits. Each such PIN is an arrangement of $4$ digits from $10$, so there are $P(10, 4)=10\cdot9\cdot8\cdot7=5\,040$ of them.

The number of PINs with at least two equal digits is $10\,000-5\,040=4\,960$.

So there are $10\,000$ PINs, and $4\,960$ of them have at least two equal digits.

**Answer.** a) $10\,000$; b) $4\,960$.
:::

### Applying

:::exercise
Using the digits $0, 1, 2, 3, 4, 5, 6, 7$, how many four-digit numbers with all digits different and divisible by $5$ can be formed?

::hint
**What you need:** a number is divisible by $5$ when its last digit is $0$ or $5$; the first digit is not $0$.

**Steps:**
1. Write the number as $\overline{abcd}$ and look at the cases $d=0$ and $d=5$.
2. In the case $d=5$, remember $a\neq0$.
3. Add the two cases.

::solution
Write the number as $\overline{abcd}$, with different digits from $\{0, 1, \ldots, 7\}$ and $a\neq0$. The number is divisible by $5$ when $d=0$ or $d=5$.

Case $d=0$: the digits $a, b, c$ are chosen and ordered from the $7$ remaining digits (none of them $0$), giving $P(7, 3)=7\cdot6\cdot5=210$ numbers.

Case $d=5$: $a$ is neither $0$ nor $5$, so it has $6$ choices; $b, c$ are chosen and ordered from the $6$ remaining digits in $P(6, 2)=30$ ways. That gives $6\cdot30=180$ numbers.

By the addition rule, the number of such numbers is $210+180=390$.

So $390$ numbers satisfy the conditions.

**Answer.** $390$ numbers.
:::

:::exercise
$5$ boys and $3$ girls sit in a row. In how many ways can they sit so that:

a) the five boys sit together;

b) no two girls sit next to each other?

::hint
**What you need:** the "block" method and the "gap" method.

**Steps:**
1. Part a): treat the $5$ boys as one block; arrange the block with the $3$ girls, then arrange inside the block.
2. Part b): seat the $5$ boys first, count the gaps, then put the $3$ girls into $3$ different gaps.

::solution
a) Treat the $5$ boys as one block. Arranging this block with the $3$ girls means arranging $4$ "objects", which can be done in $4!=24$ ways. Inside the block, the $5$ boys can be ordered in $5!=120$ ways.

By the multiplication rule there are $24\cdot120=2\,880$ seatings.

b) Seat the $5$ boys first, in $5!=120$ ways. The five boys create $6$ gaps (the two ends and $4$ gaps between them).

Putting the $3$ girls into $3$ different gaps, at most one girl per gap, can be done in $P(6, 3)=6\cdot5\cdot4=120$ ways.

By the multiplication rule there are $120\cdot120=14\,400$ seatings.

So there are $2\,880$ seatings in a) and $14\,400$ seatings in b).

**Answer.** a) $2\,880$; b) $14\,400$.
:::

:::exercise
A performing-arts team has $6$ boys and $4$ girls. $5$ of them are to be chosen for a performance. In how many ways can they be chosen so that there are at least $2$ girls?

::hint
**What you need:** the complement: (ways that work) $=$ (all ways) $-$ (ways that do not work).

**Steps:**
1. Count the ways to choose any $5$ of the $10$ students.
2. The choices that do not work have no girls or exactly $1$ girl.
3. Subtract.

::solution
The five performers have the same role, so each choice is a combination. The number of ways to choose any $5$ of the $10$ students is $\binom{10}{5}=252$.

The choices that do not work fall into two cases.

No girls: choose $5$ of the $6$ boys, in $\binom{6}{5}=6$ ways.

Exactly $1$ girl: choose $1$ girl in $\binom{4}{1}=4$ ways and $4$ boys in $\binom{6}{4}=15$ ways, giving $4\cdot15=60$ ways.

The number of choices with at least $2$ girls is $252-6-60=186$.

So there are $186$ ways to choose the performers.

**Answer.** $186$ ways.
:::

:::exercise
Two parallel lines $d_1$ and $d_2$ are given. On $d_1$ we mark $4$ distinct points, and on $d_2$ we mark $6$ distinct points.

a) How many segments join a point on $d_1$ to a point on $d_2$?

b) How many triangles have their three vertices among the $10$ marked points?

::hint
**What you need:** three points on the same line do not form a triangle.

**Steps:**
1. Part a): choose one point on each line and use the multiplication rule.
2. Part b): a triangle must have $2$ vertices on one line and $1$ on the other; look at the two cases.

::solution
a) A point on $d_1$ can be chosen in $4$ ways and a point on $d_2$ in $6$ ways. By the multiplication rule there are $4\cdot6=24$ segments.

b) Three points all on $d_1$ (or all on $d_2$) are collinear. So every triangle has $2$ vertices on one line and $1$ vertex on the other. Conversely, three such points are not collinear (because $d_1\parallel d_2$), so they always form a triangle.

Case $2$ vertices on $d_1$ and $1$ on $d_2$: $\binom{4}{2}\cdot\binom{6}{1}=6\cdot6=36$ triangles.

Case $1$ vertex on $d_1$ and $2$ on $d_2$: $\binom{4}{1}\cdot\binom{6}{2}=4\cdot15=60$ triangles.

By the addition rule there are $36+60=96$ triangles.

So there are $24$ segments in a) and $96$ triangles in b).

**Answer.** a) $24$; b) $96$.
:::

:::exercise
a) Find the coefficient of $x^2$ in the expansion of $(2x-3)^5$.

b) Find the term independent of $x$ in the expansion of $\left(x^2-\dfrac{2}{x^3}\right)^5$ (for $x\neq0$).

::hint
**What you need:** the general term of $(a+b)^n$ is $\binom{n}{k}a^{n-k}b^k$.

**Steps:**
1. Write the general term and simplify the part containing $x$.
2. Set the power of $x$ equal to $2$ (part a) or to $0$ (part b) and find $k$.
3. Substitute $k$ and work out the coefficient, taking care with the sign.

::solution
a) The general term of the expansion of $(2x-3)^5$ is
$$\binom{5}{k}(2x)^{5-k}(-3)^k=\binom{5}{k}2^{5-k}(-3)^k\,x^{5-k}\qquad(k=0, 1, \ldots, 5).$$

The term in $x^2$ comes from $5-k=2$, that is, $k=3$. Its coefficient is
$$\binom{5}{3}\cdot2^2\cdot(-3)^3=10\cdot4\cdot(-27)=-1\,080.$$

b) The general term of the expansion is
$$\binom{5}{k}\left(x^2\right)^{5-k}\left(-\frac{2}{x^3}\right)^k=\binom{5}{k}(-2)^k\,x^{10-2k-3k}=\binom{5}{k}(-2)^k\,x^{10-5k}.$$

The term independent of $x$ comes from $10-5k=0$, that is, $k=2$. This term is $\binom{5}{2}(-2)^2=10\cdot4=40$.

So the coefficient of $x^2$ in a) is $-1\,080$ and the term independent of $x$ in b) is $40$.

**Answer.** a) $-1\,080$; b) $40$.
:::

### Challenge

:::exercise
Using the digits $0, 1, 2, 3, 4, 5$, how many five-digit numbers with all digits different and divisible by $3$ can be formed?

::hint
**What you need:** a number is divisible by $3$ if and only if the sum of its digits is divisible by $3$.

**Steps:**
1. A five-digit number with different digits uses $5$ of the $6$ digits, that is, leaves out exactly one digit.
2. The six digits add up to $15$; find which digit can be left out so that the remaining sum is divisible by $3$.
3. For each set of five digits, count the orders with a first digit other than $0$.

::solution
The number uses exactly $5$ of the $6$ digits $0, 1, 2, 3, 4, 5$, so it leaves out one digit $m$. The six digits add up to $0+1+2+3+4+5=15$, so the five digits used add up to $15-m$.

The number is divisible by $3$ if and only if $15-m$ is divisible by $3$. Since $15$ is divisible by $3$, $m$ must be divisible by $3$, so $m=0$ or $m=3$.

Case $m=0$: the digits are $1, 2, 3, 4, 5$. Every order works, giving $5!=120$ numbers.

Case $m=3$: the digits are $0, 1, 2, 4, 5$. There are $5!=120$ orders, of which $4!=24$ have $0$ first. That gives $120-24=96$ numbers.

By the addition rule there are $120+96=216$ numbers.

So $216$ numbers satisfy the conditions.

**Answer.** $216$ numbers.
:::

:::exercise
Consider a convex polygon with $12$ vertices. How many triangles have their three vertices among the vertices of the polygon and none of their sides a side of the polygon?

::hint
**What you need:** the complement; combinations $\binom{n}{3}$.

**Steps:**
1. Count all the triangles, then subtract those with a side that is a side of the polygon.
2. Exactly $2$ such sides: three consecutive vertices.
3. Exactly $1$ such side: choose that side, then a third vertex not next to either end of it.

::solution
The polygon is convex, so no three vertices are collinear. The number of triangles with vertices among the vertices of the polygon is
$$\binom{12}{3}=\frac{12\cdot11\cdot10}{3!}=220.$$

Since the polygon has $12>3$ vertices, no triangle has all three of its sides as sides of the polygon.

A triangle with exactly $2$ sides of the polygon has three consecutive vertices. Each set of three consecutive vertices is fixed by its middle vertex, so there are $12$ such triangles.

A triangle with exactly $1$ side of the polygon: that side can be chosen in $12$ ways. The third vertex is not an end of that side and not next to either end (otherwise the triangle would have another side of the polygon), so it has $12-4=8$ choices. That gives $12\cdot8=96$ triangles.

The number of triangles with no side of the polygon is $220-12-96=112$.

So $112$ triangles satisfy the conditions.

**Answer.** $112$ triangles.
:::

## A last word

Back to the question we started with: how many ways? Almost every problem in this chapter is solved by three small questions: is the task made of options or of stages; do we take all the objects or only some; does the order matter. Add two habits: fill the places with conditions first, and think of the complement whenever you see "at least". When something still feels shaky, go back to the lessons [Counting rules](lesson:counting-rules), [Permutations, arrangements and combinations](lesson:permutations-combinations) and [The binomial theorem](lesson:binomial-theorem). Then make up a few small problems of your own, such as the number of matches in your class football tournament, and test the formulas with small numbers: after a few tries you will count faster and with much more confidence.
