---
title: "Logic and reasoning: truth-tellers, working backwards, invariants"
description: "Competition logic: knights and knaves puzzles, working backwards from the result, invariants, parity and the pigeonhole principle."
minutes: 45
---

:::goals
- Solve "who is telling the truth" puzzles by trying each case and looking for a contradiction.
- Work backwards from the final result to find the starting number.
- Find a quantity that never changes (an invariant), especially parity, to prove that something is impossible.
- Use the pigeonhole principle to find the smallest number that "guarantees" something happens.
:::

Every UKMT or AMC paper has a few questions that need no formula at all: a puzzle about truth-tellers and liars, a game of rubbing out numbers on a board, or a question like "how many socks must you take out". These often leave students stuck, because it is not clear where to start. The good news is that they use only a handful of ways of thinking, again and again. Once you know them, these become the most enjoyable questions on the paper.

## Who is telling the truth?

On an island there are two kinds of people: **knights** always tell the truth, and **knaves** always lie. The method is nearly always the same: **suppose** someone is one kind, follow the consequences, and see whether you reach a **contradiction**. The case with no contradiction is the answer.

:::example One statement about two people
An says: "Binh and I are both knaves." What kind is each of them?

**Solution.** If An were a knight, the statement would be true, so An would be a knave: a contradiction. So An is a knave.

Then An's statement is false, which means they are not both knaves.

An is already a knave, so Binh must be a knight.
:::

When the question says "exactly one person is telling the truth", look for **two statements that contradict each other**. Exactly one of those two is true, so every other statement is false.

:::example Who broke the vase?
One of four friends, An, Binh, Chi and Dung, broke a vase. An says: "Binh did it." Binh says: "Dung did it." Chi says: "I didn't do it." Dung says: "Binh is lying." Exactly one of them is telling the truth. Who broke the vase?

**Solution.** Binh's statement and Dung's statement contradict each other, so exactly one of them is true.

Since only one person tells the truth, An's statement and Chi's statement are both false.

Chi's statement being false means Chi broke the vase. Check: then An is wrong, Binh is wrong, Chi is wrong and Dung is right. Exactly one person tells the truth, as the question says.
:::

## Working backwards

When a question gives the final result of a chain of steps, **work backwards** from the end to the start. Each step turns into its opposite: adding becomes subtracting, multiplying becomes dividing, and "spending half" becomes "doubling".

:::example Two shops
Mai visits two shops. In each shop she spends half of the money she has, and then £$2$ more. At the end she has £$3$ left. How much money did Mai have at the start?

**Solution.** Undo the second shop: before spending the extra £$2$ she had $3+2=5$ pounds, and that was half of what she had on entering the shop. So before the second shop she had £$10$.

Undo the first shop: $10+2=12$, then double it to get £$24$.

Check: from £$24$, she spends $12+2=14$ and has $10$ left; she spends $5+2=7$ and has $3$ left.
:::

## Invariants and parity

An **invariant** is a quantity that does not change at any step. When a question asks "is it possible to ...?", look for an invariant: if the starting position and the target have different values of the invariant, the answer is **no**. The most common invariant is the **parity** (odd or even) of a total.

:::example Rubbing out numbers
The numbers $1, 2, 3, \ldots, 10$ are written on a board. At each step you rub out any two numbers $a$ and $b$ and write the number $|a-b|$. After $9$ steps only one number is left. Can that number be $0$?

**Solution.** Look at the total of the numbers on the board. Replacing $a$ and $b$ by $|a-b|$ lowers the total by $a+b-|a-b|$, which is twice the smaller number, so it is even.

So the parity of the total never changes. At the start the total is $1+2+\cdots+10=55$, which is odd.

So the final number is always odd, and it cannot be $0$.
:::

Colouring is another way to make an invariant: on a chessboard, a domino always covers exactly one white square and one black square, wherever you place it.

## The pigeonhole principle

:::theorem The pigeonhole principle
If $n+1$ objects are put into $n$ boxes, then at least one box contains $2$ or more objects. More generally, if $kn+1$ objects are put into $n$ boxes, then some box contains at least $k+1$ objects.
:::

A question like "what is the **smallest** number you must take to be **sure** of ..." is always solved by thinking about the **worst case**: you take as many as you can without succeeding, and then add one.

:::example Socks in the dark
A drawer holds $10$ red socks and $10$ blue socks. It is dark, so you cannot see the colours. What is the smallest number of socks you must take to be sure of $2$ socks of the same colour? And to be sure of $2$ red socks?

**Solution.** There are $2$ colours, like $2$ boxes. With $2$ socks you might have one red and one blue, but with $3$ socks two of them must match.

For the second question, the worst case is that you take all $10$ blue socks first. Then you need $2$ more, which must both be red.

So you need $3$ socks for the first question and $10+2=12$ socks for the second.
:::

:::warning Common traps
- **Trying only one case.** In a truth puzzle, finding one case that works is not enough: check that the other cases lead to contradictions.
- **Forgetting that "lying" means the opposite.** The opposite of "we are both knaves" is "at least one of us is a knight", not "we are both knights".
- **Working backwards in the wrong order.** When you go backwards, reverse both the operations and the order of the steps.
- **Using the lucky case instead of the worst case.** "Be sure" means it must work even when you are as unlucky as possible.
These traps catch everyone. Think back to the vase: find the contradiction first, and everything else falls into place.
:::

:::tip Draw a table
For a puzzle with several people and several statements, draw a small table: one row for each case, one column for each statement, and mark T or F. The only row that fits the question is the answer.
:::

:::terms
- knight | hiệp sĩ (người luôn nói thật)
- knave | kẻ nói dối
- contradiction | mâu thuẫn
- working backwards | suy ngược
- invariant | bất biến
- parity | tính chẵn lẻ
- pigeonhole principle | nguyên lí Dirichlet (nguyên lí ngăn kéo)
- worst case | trường hợp xấu nhất
:::

Logic puzzles need no formulae, just careful step-by-step reasoning. Try assuming something and see where it leads; a contradiction is a valuable clue.

## Similar exercises

:::exercise Two islanders
An says: "Binh is a knight." Binh says: "An and I are different kinds." What kind is each of them?

::hint
**What you need:** suppose, then look for a contradiction.

**Steps:**
1. Suppose An is a knight, and check whether Binh's statement is true.
2. Then try An as a knave.

::solution
If An is a knight, then Binh is a knight, so Binh's statement is true: they are different kinds. That is a contradiction, because both are knights.

So An is a knave, which makes Binh a knave. Binh's statement must be false: they are the same kind. This is true.

**Answer.** Both are knaves.
:::

:::exercise Guess the number
You think of a number, add $5$, multiply by $4$, then subtract $6$, and get $50$. What was your number?

::hint
**What you need:** working backwards.

**Steps:**
1. Start from $50$ and add $6$.
2. Divide by $4$, then subtract $5$.

::solution
Backwards: $50+6=56$, then $56\div4=14$, then $14-5=9$.

Check: $(9+5)\times4-6=56-6=50$.

**Answer.** $9$.
:::

:::exercise The same birth month
What is the smallest number of students that guarantees $3$ of them were born in the same month?

::hint
**What you need:** the pigeonhole principle with the $12$ months as boxes.

**Steps:**
1. Worst case: every month has exactly $2$ students.
2. Add one more student.

::solution
With $2\times12=24$ students, each month could have exactly $2$ students, and no month has $3$.

One more student must fall into a month that already has $2$.

**Answer.** $25$ students.
:::

:::exercise Seven odd numbers
Can you choose $7$ odd numbers whose sum is $100$?

::hint
**What you need:** the sum of an odd number of odd numbers.

**Steps:**
1. Two odd numbers add up to an even number.
2. Pair up the $7$ numbers; one is left over.

::solution
Pair $6$ of the numbers into $3$ pairs, each with an even sum. Adding the last odd number makes the total odd.

But $100$ is even.

**Answer.** It is impossible.
:::

:::exercise Socks in three colours
A drawer holds $5$ white socks, $7$ black socks and $4$ grey socks. What is the smallest number you must take out (without looking) to be sure of $2$ black socks?

::hint
**What you need:** the worst case.

**Steps:**
1. The unluckiest start is all the white and grey socks.
2. How many black socks do you need after that?

::solution
Worst case: you take all $5$ white and all $4$ grey socks, which is $9$ socks with no black one.

Then you take $2$ more, which must both be black.

**Answer.** $11$ socks.
:::

## Application exercises

:::exercise Three wrongly labelled boxes
Three boxes are labelled "Apples", "Oranges" and "Apples and oranges". Every label is wrong. You may take out one fruit from one box, without looking inside. Which box should you choose so that you can relabel all three correctly?

::hint
**What you need:** pick the box where one fruit tells you everything about that box.

**Steps:**
1. The box labelled "Apples and oranges" really holds only one kind of fruit.
2. Once you know that box, the two other wrong labels tell you the rest.

::solution
Take a fruit from the box labelled "Apples and oranges". Its label is wrong, so it holds only one kind. Suppose you get an apple: this is the Apples box.

The box labelled "Oranges" does not hold oranges (wrong label) and is not the Apples box, so it is the Apples and oranges box. The last box, labelled "Apples", is the Oranges box.

If you get an orange, the same reasoning works.

**Answer.** The box labelled "Apples and oranges".
:::

:::exercise Lily pads on a pond
The area of lily pads on a pond doubles every day. On day $30$ the pond is completely covered. On which day was the pond half covered?

::hint
**What you need:** working backwards.

**Steps:**
1. Going back one day from day $30$, what happens to the area?

::solution
The area doubles every day, so one day earlier it was half as big.

The pond is fully covered on day $30$, so it was half covered on day $29$.

**Answer.** Day $29$.
:::

:::exercise A chessboard with two corners removed
Two opposite corner squares are cut off an $8\times8$ chessboard. Can the remaining $62$ squares be covered by $31$ dominoes, each covering two neighbouring squares?

::hint
**What you need:** every domino covers one white square and one black square.

**Steps:**
1. Do opposite corners have the same colour?
2. Count the white and black squares that are left.

::solution
Opposite corners have the same colour, say white. The board has $32$ white and $32$ black squares, so after cutting there are $30$ white and $32$ black squares.

$31$ dominoes always cover exactly $31$ white and $31$ black squares. The two colours are not equal in number, so it cannot be done.

**Answer.** It is impossible.
:::

:::exercise Pairs that add up to 11
From the numbers $1, 2, \ldots, 10$, what is the smallest number of numbers you must choose to be sure that two of them add up to $11$?

::hint
**What you need:** split the numbers into "boxes" made of pairs that add up to $11$.

**Steps:**
1. List the pairs that add up to $11$.
2. Each pair is a box; use the pigeonhole principle.

::solution
There are $5$ pairs that add up to $11$: $(1, 10)$, $(2, 9)$, $(3, 8)$, $(4, 7)$, $(5, 6)$.

If you choose $5$ numbers, one from each pair (for example $1, 2, 3, 4, 5$), no two add up to $11$. With $6$ numbers, two of them must come from the same pair.

**Answer.** $6$ numbers.
:::

:::exercise Challenge: five islanders talk about themselves
Five islanders say in turn: "Exactly $1$ of us is a knave", "... exactly $2$ of us are knaves", "... exactly $3$", "... exactly $4$", "... exactly $5$ of us are knaves". How many knights are there?

::hint
**What you need:** no two of these five statements can be true together.

**Steps:**
1. At most how many statements are true?
2. Consider the case where none is true.

::solution
The five statements give five different numbers, so at most one of them is true.

If none were true, all five would be knaves, and then the statement "exactly $5$ of us are knaves" would be true: a contradiction.

So exactly one statement is true, meaning exactly $4$ are knaves, and the person who said "exactly $4$" is the only knight.

**Answer.** $1$ knight.
:::

:::quiz
::mc NB
Knights always tell the truth. Which of these can a knight **not** say?
A. "I am a knight."
B. "I am a knave."
C. "$2+2=4$."
D. "Today it is raining or it is not raining."
::key B
If a knight said "I am a knave", the statement would be false, and a knight never says anything false.

::mc TH
You think of a number, multiply by $2$, add $6$, then divide by $4$, and get $5$. What was your number?
A. $7$
B. $13$
C. $4$
D. $8$
::key A
Backwards: $5\times4=20$, $20-6=14$, $14\div2=7$.

::mc TH
A class has $30$ students. At least how many of them must share a birth month?
A. $2$
B. $4$
C. $3$
D. $5$
::key C
$30=2\times12+6$, so some month has at least $2+1=3$ students.

::mc VD
The numbers $1, 2, 3, 4, 5, 6$ are on a board. At each step you rub out two numbers and write their difference (larger minus smaller). When one number is left, it could be
A. $0$
B. $2$
C. $4$
D. $1$
::key D
The total $1+2+\cdots+6=21$ is odd and its parity never changes, so the last number is odd. Only $1$ is odd.

::tf NB TH TH VD
An says: "Binh is a knave." Binh says: "An and I are the same kind."
a) An is a knight.
b) Binh is a knight.
c) Binh's statement is false.
d) Exactly one of them tells the truth.
::key T F T T
If An were a knave, Binh would be a knight, so Binh's statement would be true and An would be a knight too: a contradiction. So An is a knight, Binh is a knave, and Binh's statement is false.

::sa TH
A drawer holds $6$ red, $6$ blue and $6$ white socks. What is the smallest number you must take to be sure of $2$ socks of the same colour?
::key 4
There are $3$ colours; $3$ socks could all be different, but $4$ socks must include two of the same colour.

::sa VD
From the numbers $1, 2, \ldots, 8$, what is the smallest number of numbers you must choose to be sure that two of them add up to $9$?
::key 5
There are $4$ pairs that add up to $9$: $(1, 8)$, $(2, 7)$, $(3, 6)$, $(4, 5)$. With $5$ numbers, two must come from the same pair.
:::
