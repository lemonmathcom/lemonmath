---
title: Algebra 1, Unit 8: đa thức và phân tích nhân tử
description: "Algebra 1 kiểu Mỹ, Unit 8, đa thức và phân tích nhân tử: ý chính, ví dụ mẫu và 30 câu luyện chấm điểm ngay, có lời giải."
minutes: 60
type: pack
textlang: en
---

Kĩ năng phân tích đa thức thành nhân tử ở đây quyết định bạn làm unit sau nhanh hay chậm.

:::note Tài liệu bằng tiếng Anh
Đề bài và lời giải giữ nguyên tiếng Anh, như trong lớp Algebra 1 ở Mỹ. Gặp thuật ngữ lạ, bạn tra [Từ điển Toán Việt – Anh](https://lemonmath.com/vi/tu-dien-toan/) nhé.
:::

<div lang="en">

**What it covers.** Adding, subtracting and multiplying polynomials, special products, and factoring (GCF, trinomials, difference of squares, perfect square trinomials), ending with solving equations by the zero product property.

## Key ideas

- **Polynomial vocabulary.** A *monomial* is a number, a variable, or a product of them with whole-number exponents ($-4x^3$). A *polynomial* is a sum of monomials (its *terms*). **Standard form** lists terms from highest to lowest degree. The **degree** is the highest exponent; the **leading coefficient** is the coefficient of that term.
  Example: $3 + 8x^2 - x^5$ in standard form is $-x^5 + 8x^2 + 3$; degree 5, leading coefficient $-1$.
- **Adding and subtracting.** Combine like terms (same variable, same exponent). When subtracting, distribute the minus sign to *every* term of the second polynomial.
  Example: $(x^2 + 4x) - (3x^2 - 2x) = x^2 + 4x - 3x^2 + 2x = -2x^2 + 6x$.
- **Multiplying.** Multiply every term of one polynomial by every term of the other, then combine like terms. For two binomials, FOIL (First, Outer, Inner, Last) is a shortcut for this.
  Example: $(x + 3)(x - 5) = x^2 - 5x + 3x - 15 = x^2 - 2x - 15$.
- **Special products.**
  $(a + b)^2 = a^2 + 2ab + b^2$, $\quad (a - b)^2 = a^2 - 2ab + b^2$, $\quad (a + b)(a - b) = a^2 - b^2$.
  Example: $(x + 6)^2 = x^2 + 12x + 36$ (not $x^2 + 36$).
- **Greatest common factor (GCF).** Always factor out the GCF first: the largest number that divides every coefficient times the lowest power of each shared variable.
  Example: $8x^3 + 12x^2 = 4x^2(2x + 3)$.
- **Trinomials with $a = 1$.** $x^2 + bx + c = (x + m)(x + n)$ where $m \cdot n = c$ and $m + n = b$.
  Example: $x^2 + 7x + 10$: $2 \cdot 5 = 10$, $2 + 5 = 7$, so $(x + 2)(x + 5)$.
- **Trinomials with $a \ne 1$ (ac method).** For $ax^2 + bx + c$, find two numbers with product $ac$ and sum $b$, split the middle term, then factor by grouping.
- **Difference of squares.** $a^2 - b^2 = (a - b)(a + b)$. A *sum* of squares such as $x^2 + 9$ does not factor over the real numbers.
- **Perfect square trinomial.** $a^2 \pm 2ab + b^2 = (a \pm b)^2$. Check: first and last terms are perfect squares and the middle term is twice the product of their square roots.
- **Factoring completely.** Keep factoring until no factor (other than a monomial) can be factored again. Example: $2x^2 - 50 = 2(x^2 - 25) = 2(x - 5)(x + 5)$.
- **Zero product property.** If $AB = 0$, then $A = 0$ or $B = 0$. To solve a polynomial equation: move everything to one side so it equals 0, factor, then set each factor equal to 0.

## Worked examples

:::example
Multiply and write in standard form: $(2x - 3)(x^2 + 4x - 1)$.

**Solution.** Multiply each term of $2x - 3$ by each term of $x^2 + 4x - 1$.
$2x(x^2 + 4x - 1) = 2x^3 + 8x^2 - 2x$
$-3(x^2 + 4x - 1) = -3x^2 - 12x + 3$
Add and combine like terms:
$2x^3 + (8x^2 - 3x^2) + (-2x - 12x) + 3 = 2x^3 + 5x^2 - 14x + 3$.
:::

:::example
Factor $x^2 - 2x - 35$.

**Solution.** We need two numbers whose product is $-35$ and whose sum is $-2$.
Factor pairs of $-35$: $(1, -35)$, $(-1, 35)$, $(5, -7)$, $(-5, 7)$. Their sums are $-34$, $34$, $-2$, $2$.
The pair $5$ and $-7$ works, so $x^2 - 2x - 35 = (x + 5)(x - 7)$.
Check: $(x + 5)(x - 7) = x^2 - 7x + 5x - 35 = x^2 - 2x - 35$. ✓
:::

:::example
Factor $3x^2 + 10x - 8$.

**Solution.** Here $a = 3$, $b = 10$, $c = -8$, so $ac = -24$.
Find two numbers with product $-24$ and sum $10$: $12$ and $-2$.
Split the middle term: $3x^2 + 12x - 2x - 8$.
Group: $3x(x + 4) - 2(x + 4)$.
Factor out the common binomial: $(3x - 2)(x + 4)$.
Check: $(3x - 2)(x + 4) = 3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8$. ✓
:::

:::example
Solve $2x^3 + 2x^2 - 24x = 0$.

**Solution.** Factor out the GCF $2x$: $2x(x^2 + x - 12) = 0$.
Factor the trinomial: two numbers with product $-12$ and sum $1$ are $4$ and $-3$, so $2x(x + 4)(x - 3) = 0$.
Zero product property: $2x = 0$ or $x + 4 = 0$ or $x - 3 = 0$.
Solutions: $x = 0$, $x = -4$, $x = 3$.
Note: dividing both sides by $x$ at the start would have lost the solution $x = 0$.
:::

## Common mistakes

:::warning
- Squaring a binomial term by term: $(x + 5)^2 \ne x^2 + 25$. The middle term $2 \cdot x \cdot 5 = 10x$ is missing; the correct result is $x^2 + 10x + 25$.
- Subtracting only the first term: in $(4x^2 - x) - (x^2 + 3x)$, the $+3x$ must also change sign.
- Stopping too early: $3x^2 - 12 = 3(x^2 - 4)$ is not factored completely; continue to $3(x - 2)(x + 2)$.
- Using the zero product property before the equation equals 0: $(x - 1)(x + 2) = 4$ does **not** mean $x - 1 = 4$. Expand, move 4 to the left, and factor again.
:::

## Practice

Questions 1–20 are multiple choice. For questions 21–30, type a whole number, a decimal or a fraction such as 3/4.

:::quiz test
::mc NB
Which expression is equal to $(4x^2 - 3x + 7) + (2x^2 + 5x - 9)$?
A. $6x^4 + 2x^2 - 2$
B. $6x^2 + 2x - 2$
C. $2x^2 - 8x + 16$
D. $6x^2 + 2x + 16$
::key B
Combine like terms: $(4 + 2)x^2 + (-3 + 5)x + (7 - 9) = 6x^2 + 2x - 2$. Choice A adds exponents, which only happens when multiplying.

::mc TH
Which expression is equal to $(5y^2 + 2y - 1) - (3y^2 - 4y + 6)$?
A. $2y^2 - 2y + 5$
B. $2y^2 + 6y + 5$
C. $2y^2 + 6y - 7$
D. $8y^2 - 2y + 5$
::key C
Distribute the minus: $5y^2 + 2y - 1 - 3y^2 + 4y - 6 = 2y^2 + 6y - 7$. Choice A changes the sign of only the first term.

::mc NB
What are the degree and the leading coefficient of the polynomial $7 - 2x^3 + 5x^4 - x$?
A. Degree 4, leading coefficient 5
B. Degree 3, leading coefficient $-2$
C. Degree 4, leading coefficient 7
D. Degree 4, leading coefficient $-2$
::key A
In standard form, $5x^4 - 2x^3 - x + 7$. The highest exponent is 4 and its coefficient is 5. Choice B uses the first variable term written, not the highest power.

::mc TH
Which expression is equal to $3x(2x^2 - 5x + 4)$?
A. $6x^2 - 15x + 12$
B. $6x^3 - 5x + 4$
C. $5x^3 - 2x^2 + 7x$
D. $6x^3 - 15x^2 + 12x$
::key D
$3x \cdot 2x^2 = 6x^3$, $3x \cdot (-5x) = -15x^2$, $3x \cdot 4 = 12x$. Choice A forgets to raise each exponent by 1.

::mc TH
Which expression is equal to $(x + 6)(x - 2)$?
A. $x^2 - 12$
B. $x^2 + 4x - 12$
C. $x^2 + 8x - 12$
D. $x^2 - 4x - 12$
::key B
$x^2 - 2x + 6x - 12 = x^2 + 4x - 12$. Choice A multiplies only first and last terms.

::mc NB
What is the greatest common factor of $12a^3b^2$ and $18a^2b^5$?
A. $6a^3b^5$
B. $3a^2b^2$
C. $6a^2b^2$
D. $36a^3b^5$
::key C
$\gcd(12, 18) = 6$; the lowest powers are $a^2$ and $b^2$. So the GCF is $6a^2b^2$. Choice A uses the highest powers (that is the least common multiple's variable part).

::mc TH
Which is a factored form of $x^2 + 9x + 20$?
A. $(x + 4)(x + 5)$
B. $(x + 2)(x + 10)$
C. $(x - 4)(x - 5)$
D. $(x + 1)(x + 20)$
::key A
$4 \cdot 5 = 20$ and $4 + 5 = 9$. Choice B has product 20 but sum 12.

::mc TH
Which is a factored form of $m^2 - 49$?
A. $(m - 7)^2$
B. $(m + 7)^2$
C. $m(m - 49)$
D. $(m - 7)(m + 7)$
::key D
$m^2 - 49 = m^2 - 7^2 = (m - 7)(m + 7)$. Choice A expands to $m^2 - 14m + 49$.

::mc TH
Which expression is equal to $(3n - 4)^2$?
A. $9n^2 + 16$
B. $9n^2 - 12n + 16$
C. $9n^2 - 24n + 16$
D. $9n^2 - 16$
::key C
$(3n)^2 - 2(3n)(4) + 4^2 = 9n^2 - 24n + 16$. Choice B forgets to double the middle term; choice A leaves it out.

::mc TH
Which expression is equal to $(2x + 5)(2x - 5)$?
A. $4x^2 + 20x - 25$
B. $4x^2 - 25$
C. $4x^2 + 25$
D. $2x^2 - 25$
::key B
This is $(a + b)(a - b)$ with $a = 2x$, $b = 5$: $4x^2 - 25$. The middle terms $-10x$ and $+10x$ cancel.

::mc TH
Which is a factored form of $x^2 - 3x - 28$?
A. $(x + 7)(x - 4)$
B. $(x - 14)(x + 2)$
C. $(x - 7)(x - 4)$
D. $(x - 7)(x + 4)$
::key D
Need product $-28$ and sum $-3$: $-7$ and $4$. So $(x - 7)(x + 4)$. Choice A gives a middle term of $+3x$.

::mc VD
Which is a factored form of $2x^2 + 7x + 3$?
A. $(2x + 1)(x + 3)$
B. $(2x + 3)(x + 1)$
C. $(2x - 1)(x - 3)$
D. $(x + 1)(x + 6)$
::key A
$(2x + 1)(x + 3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$. Choice B expands to $2x^2 + 5x + 3$.

::mc VD
Which shows $5x^3 - 20x$ factored completely?
A. $5x^2(x - 4)$
B. $5(x - 2)(x + 2)$
C. $5x(x - 2)(x + 2)$
D. $5x(x - 2)^2$
::key C
GCF $5x$: $5x(x^2 - 4) = 5x(x - 2)(x + 2)$. Choice B drops the factor $x$; choice A expands to $5x^3 - 20x^2$.

::mc TH
Which of the following is a perfect square trinomial?
A. $x^2 + 10x - 25$
B. $x^2 - 14x + 49$
C. $x^2 + 8x + 64$
D. $4x^2 + 6x + 9$
::key B
$x^2 - 14x + 49 = (x - 7)^2$ because $2 \cdot x \cdot 7 = 14x$. Choice A has a negative last term; in C the middle term would need to be $16x$; in D it would need to be $12x$.

::mc TH
What are the solutions of $(x - 3)(2x + 5) = 0$?
A. $x = -3$ and $x = \tfrac{5}{2}$
B. $x = 3$ and $x = \tfrac{5}{2}$
C. $x = 3$ and $x = -5$
D. $x = 3$ and $x = -\tfrac{5}{2}$
::key D
$x - 3 = 0$ gives $x = 3$; $2x + 5 = 0$ gives $x = -\tfrac{5}{2}$. Choice B forgets the sign change when solving $2x + 5 = 0$.

::mc VD
Which expression is equal to $(x + 2)(x^2 - 3x + 4)$?
A. $x^3 - x^2 - 2x + 8$
B. $x^3 - 3x^2 + 4x + 8$
C. $x^3 - 5x^2 + 10x - 8$
D. $x^3 + x^2 - 2x + 8$
::key A
$x(x^2 - 3x + 4) + 2(x^2 - 3x + 4) = x^3 - 3x^2 + 4x + 2x^2 - 6x + 8 = x^3 - x^2 - 2x + 8$.

::mc VD
Which is a factored form of $6x^2 - 11x - 10$?
A. $(6x + 5)(x - 2)$
B. $(3x + 2)(2x - 5)$
C. $(3x - 2)(2x + 5)$
D. $(6x - 5)(x + 2)$
::key B
$ac = -60$; numbers with product $-60$ and sum $-11$ are $-15$ and $4$: $6x^2 - 15x + 4x - 10 = 3x(2x - 5) + 2(2x - 5) = (3x + 2)(2x - 5)$. Choice C has the signs switched (middle term $+11x$).

::mc VD
What are the solutions of $x^2 = 6x + 27$?
A. $x = -9$ and $x = 3$
B. $x = 9$ and $x = 3$
C. $x = 9$ and $x = -3$
D. $x = -9$ and $x = -3$
::key C
$x^2 - 6x - 27 = 0 \Rightarrow (x - 9)(x + 3) = 0 \Rightarrow x = 9$ or $x = -3$. Check: $81 = 54 + 27$ ✓ and $9 = -18 + 27$ ✓.

::mc VD
A rectangle has area $2x^2 + x - 15$ square units and width $x + 3$ units, where $x > 3$. Which expression gives the perimeter of the rectangle, in units?
A. $3x - 2$
B. $2x - 5$
C. $6x + 4$
D. $6x - 4$
::key D
$2x^2 + x - 15 = (x + 3)(2x - 5)$, so the length is $2x - 5$. Perimeter $= 2[(2x - 5) + (x + 3)] = 2(3x - 2) = 6x - 4$. Choice A is half the perimeter; choice B is just the length.

::mc VDC
Which shows $3x^4 - 48$ factored completely?
A. $3(x^2 + 4)(x + 2)(x - 2)$
B. $3(x^2 + 4)(x + 4)(x - 4)$
C. $3(x - 2)^2(x + 2)^2$
D. $3(x^2 + 4)(x - 2)^2$
::key A
$3x^4 - 48 = 3(x^4 - 16) = 3(x^2 + 4)(x^2 - 4) = 3(x^2 + 4)(x + 2)(x - 2)$. The factor $x^2 + 4$ is a sum of squares and does not factor further. Choice B factors $x^2 - 4$ as if it were $x^2 - 16$.

::sa TH
For all values of $x$, $(x + 4)(x - 9) = x^2 + bx + c$, where $b$ and $c$ are constants. What is the value of $b + c$?
::key -41
$(x + 4)(x - 9) = x^2 - 5x - 36$, so $b = -5$, $c = -36$, and $b + c = -41$.

::sa TH
The expression $x^2 + kx + 36$ is a perfect square trinomial, and $k > 0$. What is the value of $k$?
::key 12
$36 = 6^2$, so the trinomial is $(x + 6)^2 = x^2 + 12x + 36$. Thus $k = 2 \cdot 6 = 12$.

::sa TH
What is the positive solution of $x^2 + 2x - 35 = 0$?
::key 5
$(x + 7)(x - 5) = 0$, so $x = -7$ or $x = 5$. The positive solution is 5.

::sa TH
When $(3x - 2)(4x + 7)$ is written in the form $ax^2 + bx + c$, what is the value of $b$?
::key 13
Outer plus inner: $3x \cdot 7 + (-2) \cdot 4x = 21x - 8x = 13x$. So $b = 13$.

::sa TH
Use the identity $(a + b)(a - b) = a^2 - b^2$ to find the value of $103 \times 97$.
::key 9991
$103 \times 97 = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10000 - 9 = 9991$.

::sa TH
If $x - y = 5$ and $x + y = 11$, what is the value of $x^2 - y^2$?
::key 55
$x^2 - y^2 = (x - y)(x + y) = 5 \cdot 11 = 55$. (No need to find $x$ and $y$.)

::sa VD
What is the positive solution of $6x^2 = 5x + 6$?
::key 3/2 | 1.5
$6x^2 - 5x - 6 = 0$. $ac = -36$; use $-9$ and $4$: $6x^2 - 9x + 4x - 6 = 3x(2x - 3) + 2(2x - 3) = (3x + 2)(2x - 3)$. Solutions $x = -\tfrac{2}{3}$ and $x = \tfrac{3}{2}$; the positive one is $\tfrac{3}{2}$.

::sa VD
A rectangular garden is 4 meters longer than it is wide, and its area is 96 square meters. What is the width of the garden, in meters?
::key 8
Let the width be $w$. Then $w(w + 4) = 96$, so $w^2 + 4w - 96 = 0$ and $(w + 12)(w - 8) = 0$. A width cannot be negative, so $w = 8$. Check: $8 \times 12 = 96$ ✓.

::sa VD
The product of two consecutive positive even integers is 168. What is the sum of the two integers?
::key 26
Let the integers be $n$ and $n + 2$. Then $n(n + 2) = 168$, so $n^2 + 2n - 168 = 0$ and $(n + 14)(n - 12) = 0$. Since $n > 0$, $n = 12$; the integers are 12 and 14, and their sum is 26.

::sa VDC
What is the product of all the solutions of $x^3 + 2x^2 - 9x - 18 = 0$?
::key 18
Group: $x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9) = (x + 2)(x - 3)(x + 3)$. The solutions are $-2$, $3$ and $-3$, and their product is $(-2)(3)(-3) = 18$.
:::

## What each question tests

| Question | Skill |
|---|---|
| 1 | Adding polynomials |
| 2 | Subtracting polynomials |
| 3 | Degree and leading coefficient |
| 4 | Monomial times polynomial |
| 5 | Multiplying binomials |
| 6 | GCF of monomials |
| 7 | Factoring $x^2 + bx + c$ |
| 8 | Difference of squares |
| 9 | Square of a binomial |
| 10 | Product $(a+b)(a-b)$ |
| 11 | Factoring $x^2 + bx + c$ with $c < 0$ |
| 12 | Factoring $ax^2 + bx + c$ |
| 13 | Factoring completely (GCF + difference of squares) |
| 14 | Recognizing perfect square trinomials |
| 15 | Zero product property |
| 16 | Binomial times trinomial |
| 17 | Factoring $ax^2 + bx + c$ with $c < 0$ |
| 18 | Solving a quadratic by factoring |
| 19 | Factoring in a geometry context |
| 20 | Factoring completely (repeated difference of squares) |
| 21 | Multiplying binomials |
| 22 | Perfect square trinomials |
| 23 | Solving by factoring |
| 24 | Multiplying binomials |
| 25 | Difference of squares (mental math) |
| 26 | Difference of squares |
| 27 | Solving $ax^2 + bx + c = 0$ by factoring |
| 28 | Area word problem |
| 29 | Consecutive integer word problem |
| 30 | Factoring by grouping and solving |

</div>
