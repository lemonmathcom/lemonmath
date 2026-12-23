---
title: Natural numbers, powers and order of operations
slug: natural-numbers-powers-grade-6
grade: 6
chapter: g6-natural-numbers
description: "Describe sets, calculate with natural numbers and use powers, brackets and the order of operations. Includes 6 worked examples and 10 practice questions with hints and solutions."
---

You buy three packs of four pencils and two loose pencils. Do you add first or multiply first? A quick sketch of the packs will help you see why the order of operations matters.

**Try this.** Compare $3+4\times2$ with $(3+4)\times2$. Circle the operation you do first in each expression. Can you draw a picture to explain why the answers differ?

## Key ideas

### 1. Sets

:::definition Sets and elements
- A **set** is a collection of objects that share a property; each object is an **element**. Sets are named with capital letters: $A$, $B$, $M$, …
- "$x$ belongs to $A$" is written $x\in A$; "$y$ does not belong to $A$" is written $y\notin A$.
- Two ways to describe a set: **list** the elements inside $\{\ \}$, for example $A=\{0, 1, 2, 3\}$; or **state the defining property**, for example $A=\{x\in\mathbb N\mid x<4\}$.
:::

The set of natural numbers is $\mathbb N=\{0, 1, 2, 3, \dots\}$, and the set of non-zero natural numbers is $\mathbb N^*=\{1, 2, 3, \dots\}$.

### 2. Writing natural numbers and their order

- The decimal system uses the ten digits $0,1,\dots,9$; $10$ units in one place make $1$ unit in the next place to the left. For example $\overline{abc}=100a+10b+c$ (with $a\neq0$).
- Roman numerals use $\mathrm{I}=1$, $\mathrm{V}=5$, $\mathrm{X}=10$; for example $\mathrm{IV}=4$, $\mathrm{IX}=9$, $\mathrm{XIV}=14$, $\mathrm{XXVIII}=28$.
- Of two different natural numbers, one is always smaller. If $a<b$ and $b<c$ then $a<c$. Every natural number has exactly one next number; $0$ is the smallest natural number.

### 3. The four operations and their properties

:::theorem Properties of addition and multiplication
For all natural numbers $a$, $b$, $c$:
- Commutative: $a+b=b+a$; $\ a\cdot b=b\cdot a$.
- Associative: $(a+b)+c=a+(b+c)$; $\ (a\cdot b)\cdot c=a\cdot(b\cdot c)$.
- Distributive over addition (and subtraction): $a(b+c)=ab+ac$; $\ a(b-c)=ab-ac$ (when $b\ge c$).
- Adding $0$, multiplying by $1$: $a+0=a$; $\ a\cdot1=a$.
:::

- The subtraction $a-b$ can only be done in $\mathbb N$ when $a\ge b$.
- Division with remainder: for $a,b\in\mathbb N$, $b\neq0$, there is exactly one pair $q$, $r$ with $a=b\cdot q+r$ and $0\le r<b$. When $r=0$ the division is exact.

### 4. Powers with natural exponents

:::definition Powers
$a^n=\underbrace{a\cdot a\cdots a}_{n\ \text{factors}}$ for $n\in\mathbb N^*$. We read $a^n$ as "$a$ to the power $n$"; $a$ is the **base** and $n$ is the **exponent**. By convention $a^1=a$ and $a^0=1$ (for $a\neq0$).
:::

:::theorem Multiplying and dividing powers with the same base
$$a^m\cdot a^n=a^{m+n};\qquad a^m\div a^n=a^{m-n}\ \ (a\neq0,\ m\ge n).$$
:::

Worth knowing by heart: $2^{10}=1{,}024$; the squares from $1$ to $20$; the cubes from $1$ to $10$; $10^n$ is $1$ followed by $n$ zeros.

### 5. Order of operations

:::theorem Order of operations
1. With no brackets: **powers** first, then **multiplication and division** (left to right), then **addition and subtraction** (left to right).
2. With brackets: round brackets $(\ )$ first, then square brackets $[\ ]$, then curly brackets $\{\ \}$.
:::

## Worked examples

### Type 1. Writing sets, using $\in$ and $\notin$

**How to start** Read the condition on the elements carefully ($\mathbb N$ or $\mathbb N^*$, $<$ or $\le$), then list the elements, writing each one only once.

:::example Describing the same set in two ways
Let $B=\{x\in\mathbb N^*\mid x\le5\}$.

a) Write $B$ by listing its elements.

b) Fill in the right symbol: $0\ \dots\ B$; $\ 5\ \dots\ B$.

**Solution**

a) $x\in\mathbb N^*$ so $x\ge1$; $x\le5$ so $x$ can be $1,2,3,4,5$. So $B=\{1, 2, 3, 4, 5\}$.

b) $0\notin B$ (because $0\notin\mathbb N^*$); $5\in B$ (the condition is $x\le5$, which includes $5$).
:::

### Type 2. Place value and Roman numerals

**How to start** Write a number by its places: $\overline{abcd}=1000a+100b+10c+d$. For Roman numerals, read from left to right; a smaller symbol written **before** a larger one is **subtracted** from it ($\mathrm{IV}=5-1$).

:::example Building three-digit numbers
Write all the three-digit natural numbers with different digits made from the digits $0$, $3$, $5$. Which is the largest? Can it be written in Roman numerals at Grade 6 level?

**Solution**

The hundreds digit cannot be $0$, so it is $3$ or $5$.
- Hundreds digit $3$: $305$; $350$.
- Hundreds digit $5$: $503$; $530$.

There are $4$ numbers: $305$, $350$, $503$, $530$. The largest is $530$.

At Grade 6 we only use Roman numerals from $1$ to $30$ (the symbols $\mathrm{I}$, $\mathrm{V}$, $\mathrm{X}$), so $530$ is not written in Roman numerals. A smaller example: $\mathrm{XXIX}=10+10+9=29$.
:::

### Type 3. Quick calculation using the properties

**How to start** Look for numbers that add up to whole tens or hundreds (commutative, associative); look for a common factor to take outside a bracket (distributive); split a number into a sum or difference that is easy to multiply.

:::example Making a calculation easier
a) $47+125+53+75$.

b) $25\cdot37\cdot4$.

c) $36\cdot57+36\cdot43$.

d) $99\cdot28$.

**Solution**

a) $47+125+53+75=(47+53)+(125+75)=100+200=300$.

b) $25\cdot37\cdot4=(25\cdot4)\cdot37=100\cdot37=3{,}700$.

c) $36\cdot57+36\cdot43=36\cdot(57+43)=36\cdot100=3{,}600$.

d) $99\cdot28=(100-1)\cdot28=2{,}800-28=2{,}772$.
:::

### Type 4. Division with remainder

**How to start** Use $a=b\cdot q+r$ with $0\le r<b$. Questions with "left over", "at most" or "at least how many" are usually division with remainder; check whether you must round up.

:::example How many coaches do we need?
There are $247$ Grade 6 students on a school trip. Each coach carries at most $45$ students. What is the smallest number of coaches they need?

**Solution**

$247=45\cdot5+22$. Five coaches carry $225$ students, which leaves $22$ students without a seat, so one more coach is needed.

So at least $6$ coaches are needed.
:::

### Type 5. Working out and comparing powers

**How to start** Use the definition to find the value; use $a^m\cdot a^n=a^{m+n}$ and $a^m\div a^n=a^{m-n}$ to simplify. To compare two powers, rewrite them with the **same base** (compare the exponents) or the **same exponent** (compare the bases).

:::example Working with powers
a) Write as a single power: $3^4\cdot3^5$; $\ 7^9\div7^3$; $\ 2^3\cdot4$.

b) Compare $2^{30}$ and $8^{9}$.

**Solution**

a) $3^4\cdot3^5=3^{4+5}=3^9$; $\ 7^9\div7^3=7^{9-3}=7^6$; $\ 2^3\cdot4=2^3\cdot2^2=2^5$.

b) $8=2^3$, so $8^9=\underbrace{2^3\cdot2^3\cdots2^3}_{9\ \text{factors}}=2^{27}$. Since $30>27$, $2^{30}>2^{27}$, that is $2^{30}>8^9$.
:::

### Type 6. Evaluating expressions and finding $x$

**How to start** Follow the order: brackets, powers, multiplication and division, addition and subtraction. To find $x$, treat the whole part containing $x$ as one unknown number and undo the steps one by one: unknown term $=$ sum $-$ known term; unknown factor $=$ product $\div$ known factor; and so on.

:::example Choosing the order of operations to find an unknown
a) Work out $80-\left[130-(12-4)^2\right]\div2$.

b) Find the natural number $x$ such that $3\cdot(x+2)-5=31$.

**Solution**

a) Round brackets first: $12-4=8$, $8^2=64$. Square brackets: $130-64=66$. Then divide: $66\div2=33$. Finally: $80-33=47$.

b) $3\cdot(x+2)$ is the number we subtract from: $3\cdot(x+2)=31+5=36$. Then $x+2=36\div3=12$, so $x=12-2=10$.

Check: $3\cdot(10+2)-5=36-5=31$. So $x=10$.
:::

:::warning Common mistakes
- **Confusing $a^n$ with $a\cdot n$.** $2^3=2\cdot2\cdot2=8$, not $2\cdot3=6$.
- **Combining different bases.** $2^3\cdot3^2$ is **not** $6^5$. The rule $a^m\cdot a^n=a^{m+n}$ only works for the **same base**: $2^3\cdot3^2=8\cdot9=72$.
- **Working left to right regardless of the order.** $5+3\cdot2=5+6=11$, not $8\cdot2=16$.
- **Forgetting $a^0=1$.** $5^0=1$, not $0$.
- **Not rounding up** after division with remainder when the question asks "at least how many".
:::

## Practice

:::exercise
List the elements of these sets:

a) $A=\{x\in\mathbb N\mid 7\le x<12\}$.

b) $M$, the set of letters in the word "BANANA".

::hint
Use curly brackets for each set. If a letter appears several times in the word, how often should you write it?

**Work it through**
1. Look at $\le$ and $<$ at the two ends.
2. For a word with repeated letters, write each letter once.

::solution
a) $x$ is a natural number with $x\ge7$ and $x<12$, so $A=\{7, 8, 9, 10, 11\}$.

b) "BANANA" uses the letters B, A, N (A and N are repeated). Each element is written once, so $M=\{\mathrm{B}, \mathrm{A}, \mathrm{N}\}$.
:::

:::exercise
a) Read the Roman numerals: $\mathrm{XVII}$; $\mathrm{XXIV}$; $\mathrm{XIX}$.

b) Write $16$ and $28$ in Roman numerals.

::hint
Build each Roman numeral from $\mathrm{I}=1$, $\mathrm{V}=5$ and $\mathrm{X}=10$, using $\mathrm{IV}=4$ and $\mathrm{IX}=9$ where needed.

**Work it through**
1. Split the numeral into its tens and its units.
2. Add the values of the parts.

::solution
a) $\mathrm{XVII}=10+5+1+1=17$; $\ \mathrm{XXIV}=10+10+4=24$; $\ \mathrm{XIX}=10+9=19$.

b) $16=10+5+1$, so it is $\mathrm{XVI}$; $\ 28=10+10+5+1+1+1$, so it is $\mathrm{XXVIII}$.
:::

:::exercise
Calculate quickly:

a) $168+79+32+21$.

b) $4\cdot125\cdot25\cdot8$.

c) $57\cdot64+57\cdot36-700$.

::hint
Can you rearrange the numbers to make a round total or spot a common factor?

**Work it through**
1. Pair numbers whose sum or product is a whole ten, hundred or thousand.
2. In c, take $57$ outside as a common factor.

::solution
a) $168+79+32+21=(168+32)+(79+21)=200+100=300$.

b) $4\cdot125\cdot25\cdot8=(125\cdot8)\cdot(4\cdot25)=1{,}000\cdot100=100{,}000$.

c) $57\cdot64+57\cdot36-700=57\cdot(64+36)-700=5{,}700-700=5{,}000$.
:::

:::exercise
Calculate quickly: $a)\ 101\cdot45$; $\ b)\ 98\cdot15$.

::hint
Spot the common factor and pull it outside brackets using $a(b+c)=ab+ac$ and $a(b-c)=ab-ac$.

**Work it through**
1. Write $101=100+1$ and $98=100-2$.
2. Multiply out and calculate.

::solution
a) $101\cdot45=(100+1)\cdot45=4{,}500+45=4{,}545$.

b) $98\cdot15=(100-2)\cdot15=1{,}500-30=1{,}470$.
:::

:::exercise
A book has $250$ pages. Minh reads $18$ pages a day. After how many days does Minh finish the book? How many pages does he read on the last day?

::hint
Divide to find the quotient and remainder in $a=b\cdot q+r$, checking that $0\le r<b$.

**Work it through**
1. Divide $250$ by $18$ to find the number of full days and the pages left.
2. If pages are left, one more day is needed.

::solution
$250=18\cdot13+16$. After $13$ days Minh has read $18\cdot13=234$ pages, and $16$ pages are left. On day $14$ he reads the last $16$ pages.

So Minh finishes after $14$ days, reading $16$ pages on the last day.
:::

:::exercise
Write each answer as a single power:

a) $5^3\cdot5^4\cdot5$.

b) $6^{10}\div6^4$.

c) $9\cdot3^5$.

d) $10^3\cdot1{,}000$.

::hint
With the same non-zero base, add the indices when multiplying and subtract them when dividing. Remember that $a=a^1$.

**Work it through**
1. Write every factor as a power of the same base ($9=3^2$, $1{,}000=10^3$, $5=5^1$).
2. Add or subtract the exponents.

::solution
a) $5^3\cdot5^4\cdot5=5^3\cdot5^4\cdot5^1=5^{3+4+1}=5^8$.

b) $6^{10}\div6^4=6^{10-4}=6^6$.

c) $9\cdot3^5=3^2\cdot3^5=3^7$.

d) $10^3\cdot1{,}000=10^3\cdot10^3=10^6$.
:::

:::exercise
Compare:

a) $3^{20}$ and $9^{9}$.

b) $2^{5}$ and $5^{2}$.

::hint
Express the numbers using a common base to compare indices, or simply evaluate small powers directly.

**Work it through**
1. In a, write $9=3^2$ and compare the exponents.
2. In b, work out each power.

::solution
a) $9^9=\underbrace{3^2\cdot3^2\cdots3^2}_{9\ \text{factors}}=3^{18}$. Since $20>18$, $3^{20}>3^{18}$, that is $3^{20}>9^9$.

b) $2^5=32$ and $5^2=25$. Since $32>25$, $2^5>5^2$.
:::

:::exercise
Work out:

a) $5\cdot2^3-36\div3^2$.

b) $150-\left[102-(14-6)^2\right]$.

c) $2{,}025^0+\left\{60\div\left[2\cdot(9-6)\right]\right\}$.

::hint
Start with the innermost brackets and work out powers before multiplying or dividing. For $a\ne0$, $a^0=1$.

**Work it through**
1. Work inside the brackets from the innermost outwards.
2. Powers first, then multiplication and division, then addition and subtraction.

::solution
a) $5\cdot2^3-36\div3^2=5\cdot8-36\div9=40-4=36$.

b) $150-\left[102-(14-6)^2\right]=150-\left[102-8^2\right]=150-(102-64)=150-38=112$.

c) $2{,}025^0+\left\{60\div\left[2\cdot(9-6)\right]\right\}=1+\left\{60\div(2\cdot3)\right\}=1+60\div6=1+10=11$.
:::

:::exercise
Find the natural number $x$:

a) $4x+15=63$.

b) $(x-7)\cdot5=45$.

c) $2^x=32$.

d) $3^{x+1}=81$.

::hint
Undo the operations in reverse order. For parts c) and d), write both sides as powers of the same base and compare the indices.

**Work it through**
1. In a and b, undo the operations one at a time.
2. In c and d, write the right-hand side as a power with the same base as the left.

::solution
a) $4x=63-15=48$, so $x=48\div4=12$.

b) $x-7=45\div5=9$, so $x=9+7=16$.

c) $32=2^5$, so $2^x=2^5$ and $x=5$.

d) $81=3^4$, so $3^{x+1}=3^4$, which gives $x+1=4$, that is $x=3$.
:::

:::exercise
A colony of bacteria doubles every hour. At 7 am there are $5$ bacteria. How many are there at noon on the same day? (Assume none die.)

::hint
Count the one-hour intervals from 7 am to noon. How many times do you need to double the starting number?

**Work it through**
1. Count the hours from 7 am to noon.
2. Each hour the number is multiplied by $2$, so after $n$ hours there are $5\cdot2^n$ bacteria.

::solution
There are $12-7=5$ hours from 7 am to noon. Start with $5$ and multiply by $2$ once for each hour.
$$5\cdot2\cdot2\cdot2\cdot2\cdot2=5\cdot2^5=5\cdot32=160.$$
So at noon there are $160$ bacteria.
:::

**One last check.** Pick a calculation you found tricky and explain each step aloud. If you used a power, write it out as repeated multiplication to check it.

**Related lessons**

- [sets](lesson:intro-to-sets)
- [writing natural numbers](lesson:writing-natural-numbers)
- [the operations](lesson:add-subtract-natural-numbers)
- [powers](lesson:powers-natural-exponents)
- [order of operations](lesson:order-of-operations)

Ready to test yourself? Try the [chapter review](review:g6-natural-numbers).
