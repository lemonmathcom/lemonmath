---
title: Standard form and scientific notation (extension)
description: Write very large and very small numbers as a × 10^n with 1 ≤ a < 10; compare, estimate, calculate, choose units and read calculator output.
minutes: 30
---

:::goals
- Understand powers of $10$ with negative exponents: $10^{-n}=\dfrac1{10^n}$.
- Write a number in standard form $a\times10^n$ ($1\leq a<10$, $n$ an integer) and convert it back to an ordinary number.
- Compare two numbers in standard form and estimate how many times larger one is than the other.
- Multiply, divide, add and subtract numbers in standard form; choose sensible units and read calculator output such as `3.2E-5`.
:::

The Sun is about $149\,600\,000$ km from the Earth, while a single red blood cell in your body is only about $0.000\,007$ m across. When you copy numbers like these into your notebook, one missing or extra zero makes the answer ten times too big or too small. So how do scientists write them neatly, without miscounting, and in a way that shows at a glance which number is bigger?

The answer is a compact way of writing numbers that this lesson will help you get comfortable with. This is an extension lesson: the idea is taught in many countries' curricula, including the US, the UK and Singapore, and it is a useful extra step before you meet physics, chemistry or science news.

## Powers of 10 with integer exponents

Before the new notation, let's look again at the powers of $10$ you already know from [powers of a rational number](lesson:powers-of-rational-numbers). Read the list from left to right and notice what happens to the value each time the exponent goes down by $1$:

$$10^3=1\,000,\qquad 10^2=100,\qquad 10^1=10,\qquad 10^0=1.$$

Each time the exponent drops by $1$, the value is divided by $10$. If we keep that pattern going below $0$, we get $10^{-1}=1\div10=0.1$, then $10^{-2}=0.01$, then $10^{-3}=0.001$. This gives negative exponents a very natural meaning.

:::definition Powers of 10 with negative exponents
For a positive integer $n$, we define
$$10^0=1,\qquad 10^{-n}=\dfrac1{10^n}.$$
:::

For example, $10^{-4}=\dfrac1{10\,000}=0.0001$: the exponent $-4$ tells you that the digit $1$ sits in the fourth place after the decimal point. Another way to remember it: multiplying by $10^{-n}$ is the same as dividing by $10^n$, so the decimal point moves $n$ places to the left.

## Standard form of a number

Any number, however large or small, can be split into two parts: a "handy" number from $1$ up to (but not including) $10$, and a power of $10$ that shows its size. For example, $149\,600\,000=1.496\times100\,000\,000=1.496\times10^8$.

:::definition Standard form (scientific notation)
A positive number is written in **standard form** (also called **scientific notation**) when it has the form
$$a\times10^n,\qquad\text{where } 1\leq a<10 \text{ and } n \text{ is an integer}.$$
:::

**Why the condition $1\leq a<10$?** The same number can be written in many ways, such as $52\,000=52\times10^3=0.52\times10^5=5.2\times10^4$. The condition picks out exactly one of them, so two people writing the same number in standard form get exactly the same result. Then the exponent $n$ alone tells you roughly how big the number is.

**A note on names and decimal marks.** In the UK and Singapore this is called *standard form*; in the US it is called *scientific notation*. Vietnamese grade 7 textbooks call it *kí hiệu khoa học* or *dạng chuẩn*, and usually introduce it with a positive exponent; this lesson goes one step further to negative exponents. Vietnamese also writes the decimal mark as a comma and the multiplication as a dot, as in 3,2 · 10⁵, while English uses a decimal point and a times sign, as in $3.2\times10^5$. Both mean the same number.

To change a number into standard form, put the decimal point straight after the first non-zero digit, then count how many places the point has moved. A large number ($10$ or more) gives a positive exponent; a number less than $1$ gives a negative exponent.

:::example Converting between ordinary numbers and standard form
a) Write $52\,000$ and $0.000\,304$ in standard form.

b) Write $6.02\times10^5$ and $4.5\times10^{-3}$ as ordinary numbers.

**Solution.** a) For $52\,000$, we put the point after the digit $5$ and get $5.2$; the point has moved $4$ places to the left, so
$$52\,000=5.2\times10^4.$$

For $0.000\,304$, we put the point after the digit $3$ and get $3.04$; the point has moved $4$ places to the right, and the number is less than $1$, so the exponent is negative:
$$0.000\,304=3.04\times10^{-4}.$$

b) Multiplying by $10^5$ moves the point $5$ places to the right (adding zeros where needed):
$$6.02\times10^5=602\,000.$$

Multiplying by $10^{-3}$ moves the point $3$ places to the left:
$$4.5\times10^{-3}=0.0045.$$

So $52\,000=5.2\times10^4$; $0.000\,304=3.04\times10^{-4}$; $6.02\times10^5=602\,000$; $4.5\times10^{-3}=0.0045$.
:::

## Comparing and estimating

When two positive numbers are already in standard form, you don't need to write out long strings of zeros to compare them. The exponent shows the "size" of each number, so we look at the exponents first.

:::theorem Comparing two numbers in standard form
For two positive numbers $a\times10^m$ and $b\times10^n$ in standard form:
- If $m>n$, then $a\times10^m>b\times10^n$.
- If $m=n$, the number with the larger front part is the larger number.
:::

**Why?** If $m>n$, the first number is at least $1\times10^m$, while the second is less than $10\times10^n=10^{n+1}\leq10^m$. A number that has already reached $10^m$ cannot be smaller than one that has not yet got there.

:::example Putting numbers in increasing order
Write these numbers in increasing order: $3.1\times10^5$; $9.8\times10^4$; $2.05\times10^5$; $7\times10^{-2}$.

**Solution.** All the numbers are in standard form, so we compare the exponents first.

The smallest exponent is $-2$, so $7\times10^{-2}$ is the smallest number. Next comes $9.8\times10^4$, with exponent $4$.

The other two both have exponent $5$; since $2.05<3.1$, we have $2.05\times10^5<3.1\times10^5$.

So the increasing order is $7\times10^{-2}$; $9.8\times10^4$; $2.05\times10^5$; $3.1\times10^5$.
:::

Notice that $9.8\times10^4$ has the largest front part, yet it is still smaller than $2.05\times10^5$. The exponent matters more than the front part, just as $98\,000$ dollars is less than $205\,000$ dollars.

Standard form also makes **quick estimates** easy: round the front part to one digit, then divide the powers of $10$. A question like "how many times larger?" then needs only a little mental arithmetic.

:::example How many times larger is the world's population than Vietnam's?
According to the United Nations, the world's population in mid-2024 was nearly $8.2$ billion. According to Vietnam's General Statistics Office, Vietnam's population at 0:00 on 1 April 2024 was $101\,112\,656$. Estimate how many times larger the world's population is than Vietnam's.

**Solution.**

*Understand.* We need an approximate ratio, not an exact count of people.

*Plan.* Write both numbers in standard form, round the front parts to one digit, then divide.

*Solve.* We have $8.2$ billion $=8\,200\,000\,000=8.2\times10^9\approx8\times10^9$ and $101\,112\,656\approx1.01\times10^8\approx1\times10^8$. Hence
$$\frac{8\times10^9}{1\times10^8}=8\times10^{9-8}=8\times10=80.$$

*Look back.* Keeping more digits, a calculator gives $\dfrac{8.2\times10^9}{1.01\times10^8}\approx81$, very close to $80$. A one-digit estimate is good enough to answer "about how many times".

So the world's population is about $80$ times Vietnam's population.
:::

## Multiplying, dividing, adding and subtracting

To multiply or divide, we deal with the front parts and the powers of $10$ separately, using the laws of indices you already know: $10^m\times10^n=10^{m+n}$ and $10^m\div10^n=10^{m-n}$. These laws still hold when the exponents are negative integers.

:::theorem Multiplying and dividing
$$(a\times10^m)\times(b\times10^n)=(a\times b)\times10^{m+n},\qquad (a\times10^m)\div(b\times10^n)=(a\div b)\times10^{m-n}.$$
If $a\times b$ or $a\div b$ is not between $1$ and $10$ (with $10$ excluded), we adjust it back into standard form.
:::

:::example Multiplying and dividing
Work out each of these and give the answer in standard form:

a) $(4\times10^5)\times(3\times10^{-2})$.

b) $(6\times10^8)\div(1.5\times10^3)$.

c) $(2\times10^{-3})\div(8\times10^4)$.

**Solution.** a) We have
$$(4\times10^5)\times(3\times10^{-2})=(4\times3)\times10^{5+(-2)}=12\times10^3.$$
Since $12$ is not less than $10$, we write $12=1.2\times10$, so $12\times10^3=1.2\times10^4$.

b) We have
$$(6\times10^8)\div(1.5\times10^3)=(6\div1.5)\times10^{8-3}=4\times10^5.$$

c) We have
$$(2\times10^{-3})\div(8\times10^4)=(2\div8)\times10^{-3-4}=0.25\times10^{-7}.$$
Since $0.25<1$, we write $0.25=2.5\times10^{-1}$, so $0.25\times10^{-7}=2.5\times10^{-8}$.

So a) $1.2\times10^4$; b) $4\times10^5$; c) $2.5\times10^{-8}$.
:::

Dividing one huge number by another often answers a lovely real question. Make a guess before you read the solution: how long does sunlight take to reach your eyes?

:::example How long does sunlight take to reach us?
The average distance from the Earth to the Sun is about $1.5\times10^{11}$ m (the astronomical unit is defined as exactly $149\,597\,870\,700$ m, according to NASA). The speed of light is about $3\times10^8$ m/s. About how many seconds, and how many minutes, does light take to travel from the Sun to the Earth?

**Solution.**

*Understand.* We know the distance and the speed, and we want the time.

*Plan.* Time equals distance divided by speed; both numbers are in standard form, so we divide the front parts and divide the powers of $10$.

*Solve.* We have
$$t=\frac{1.5\times10^{11}}{3\times10^8}=(1.5\div3)\times10^{11-8}=0.5\times10^3=5\times10^2=500\ \text{(seconds)}.$$
Since $500=8\times60+20$, $500$ seconds is $8$ minutes $20$ seconds.

*Look back.* With more precise values ($149\,597\,870\,700$ m and $299\,792\,458$ m/s), a calculator gives about $499$ seconds, almost the same. It also means that the Sun you see is the Sun of just over $8$ minutes ago.

So light takes about $500$ seconds, that is about $8$ minutes $20$ seconds, to travel from the Sun to the Earth.
:::

Adding and subtracting need a little more care, because we can only add parts measured in the same unit. Just as $3$ hundreds plus $5$ tens does not make $8$ hundreds, two numbers can only have their front parts added directly when they have **the same exponent**.

:::tip Adding and subtracting in standard form
1. Rewrite the numbers so that they have the same power of $10$ (usually the larger one).
2. Add or subtract the front parts, keeping the power of $10$.
3. Adjust the result back into standard form if needed.
:::

:::example Adding and subtracting, including mixed forms
Work out each of these and give the answer in standard form:

a) $5.2\times10^6+3.7\times10^5$.

b) $4.1\times10^{-3}-2.6\times10^{-4}$.

c) $2.5\times10^4+3\,600$.

**Solution.** a) We write $3.7\times10^5=0.37\times10^6$ so that both numbers have $10^6$. Then
$$5.2\times10^6+0.37\times10^6=(5.2+0.37)\times10^6=5.57\times10^6.$$

b) We write $2.6\times10^{-4}=0.26\times10^{-3}$. Then
$$4.1\times10^{-3}-0.26\times10^{-3}=(4.1-0.26)\times10^{-3}=3.84\times10^{-3}.$$

c) The number $3\,600$ is an ordinary number; we write $3\,600=0.36\times10^4$. Then
$$2.5\times10^4+0.36\times10^4=2.86\times10^4.$$

So a) $5.57\times10^6$; b) $3.84\times10^{-3}$; c) $2.86\times10^4$.
:::

**Check.** In part c), $2.5\times10^4=25\,000$ and $25\,000+3\,600=28\,600=2.86\times10^4$, which matches.

## Choosing sensible units and reading calculator output

When a result is very large or very small, calculators and spreadsheets usually show it in standard form, abbreviated with the letter E. For example, a display of `3.2E-5` means $3.2\times10^{-5}$, and `7E8` means $7\times10^8$. Here E means "times $10$ to the power", not a subtraction and not a power of $3.2$. (If you are copying into a Vietnamese notebook, remember to change the decimal point to a comma.)

Units are built on powers of $10$ too. According to the SI prefix table of the International Bureau of Weights and Measures (BIPM), milli is $10^{-3}$, micro is $10^{-6}$, nano is $10^{-9}$, while kilo is $10^3$, mega is $10^6$, giga is $10^9$ and tera is $10^{12}$. So $7\times10^{-6}$ m is exactly $7$ micrometres ($7\ \mu\text{m}$), and $1$ terabyte (TB) is $10^{12}$ bytes. Choosing a unit of the right size makes a number much easier to read.

:::example Lining up red blood cells
A red blood cell is about $7\ \mu\text{m}$ across (according to the University of Leeds histology guide). Lan types $7\div1\,000\,000$ into a calculator to convert this into metres and sees `7E-6` on the screen.

a) Write the width of one red blood cell in metres, in standard form.

b) If $1\,000$ red blood cells were placed side by side in a straight line, how long would the line be in metres? Which unit makes this length easy to picture?

**Solution.** a) The display `7E-6` means $7\times10^{-6}$. So one red blood cell is about $7\times10^{-6}$ m wide.

b) We have $1\,000=10^3$, so the length of the line is
$$10^3\times7\times10^{-6}=7\times10^{3+(-6)}=7\times10^{-3}\ \text{(m)}.$$
Since $10^{-3}$ m $=1$ mm, $7\times10^{-3}$ m $=7$ mm. Millimetres give a neat number that is easier to picture than $0.007$ m.

So the line of $1\,000$ red blood cells is about $7\times10^{-3}$ m long, that is about $7$ mm.
:::

:::warning Common mistakes
- **Leaving the front part outside $1\leq a<10$.** **Incorrect** $12\times10^3$ or $0.5\times10^{-2}$ is in standard form. **Why?** Standard form needs $1\leq a<10$. **Correction** $12\times10^3=1.2\times10^4$ and $0.5\times10^{-2}=5\times10^{-3}$.
- **Getting the sign of the exponent wrong for small numbers.** **Incorrect** $0.000\,45=4.5\times10^4$. **Why?** A number less than $1$ needs a negative exponent; $4.5\times10^4$ is $45\,000$. **Correction** $0.000\,45=4.5\times10^{-4}$.
- **Adding exponents when adding numbers.** **Incorrect** $2\times10^3+3\times10^4=5\times10^7$. **Why?** We add exponents only when multiplying. **Correction** $2\times10^3+3\times10^4=0.2\times10^4+3\times10^4=3.2\times10^4$.
- **Misreading a calculator.** **Incorrect** `3.2E-5` means $3.2-5$. **Why?** E means "times $10$ to the power". **Correction** `3.2E-5` is $3.2\times10^{-5}=0.000\,032$.
:::

**Connections.** Standard form rests on the laws of indices from grade 7 and on the rounding you have already practised. In later years you will meet it again in physics (masses, distances, electric charge), chemistry (numbers of particles in an amount of substance) and computing (memory sizes).

## Key terms

:::terms
- standard form | dạng chuẩn
- scientific notation | kí hiệu khoa học
- power of 10 | luỹ thừa của 10
- negative integer exponent | số mũ nguyên âm
- estimate | ước lượng
- ordinary number | số thông thường
- unit prefix | tiền tố đơn vị
- order of magnitude | cấp độ lớn
:::

## Summary

- $10^0=1$ and $10^{-n}=\dfrac1{10^n}$; multiplying by $10^{-n}$ moves the decimal point $n$ places to the left.
- Standard form: $a\times10^n$ with $1\leq a<10$ and $n$ an integer; numbers of $10$ or more have $n\geq1$, positive numbers less than $1$ have $n<0$.
- Comparing: look at the exponents first; with equal exponents, compare the front parts.
- Multiplying and dividing: work on the front parts and add or subtract the exponents; adding and subtracting: first rewrite with the same power of $10$.
- A calculator display `3.2E-5` means $3.2\times10^{-5}$.

Back to the opening question: the Sun is about $1.496\times10^8$ km away, while a red blood cell is about $7\times10^{-6}$ m across. Just by looking at the exponents $8$ and $-6$, you can feel how far apart those two worlds are.

## Practice

Give each problem an honest try on scrap paper before you open the solution; even a rough first attempt makes the worked answer much easier to remember.

:::exercise
Write these numbers in standard form:

a) $7\,300\,000$.

b) $0.000\,61$.

c) $405\,000\,000$.

d) $0.08$.

::hint
**What you need:** standard form $a\times10^n$ with $1\leq a<10$; numbers less than $1$ have a negative exponent.

**Steps:**
1. Put the decimal point straight after the first non-zero digit.
2. Count how many places the point has moved to find $n$.

::solution
a) Putting the point after the $7$ gives $7.3$; the point moves $6$ places to the left. So $7\,300\,000=7.3\times10^6$.

b) Putting the point after the $6$ gives $6.1$; the point moves $4$ places to the right. So $0.000\,61=6.1\times10^{-4}$.

c) Putting the point after the $4$ gives $4.05$; the point moves $8$ places to the left. So $405\,000\,000=4.05\times10^8$.

d) Putting the point after the $8$ gives $8$; the point moves $2$ places to the right. So $0.08=8\times10^{-2}$.

So the numbers are $7.3\times10^6$; $6.1\times10^{-4}$; $4.05\times10^8$; $8\times10^{-2}$.

**Answer.** a) $7.3\times10^6$; b) $6.1\times10^{-4}$; c) $4.05\times10^8$; d) $8\times10^{-2}$.
:::

:::exercise
Write these as ordinary numbers:

a) $2.7\times10^6$.

b) $9.1\times10^{-4}$.

c) $1.005\times10^3$.

d) $6\times10^{-1}$.

::hint
**What you need:** multiplying by $10^n$ ($n>0$) moves the point $n$ places to the right; multiplying by $10^{-n}$ moves it $n$ places to the left.

**Steps:**
1. Check whether the exponent is positive or negative to know which way the point moves.
2. Fill empty places with zeros.

::solution
a) The exponent $6$ is positive, so the point moves $6$ places to the right: $2.7\times10^6=2\,700\,000$.

b) The exponent $-4$ is negative, so the point moves $4$ places to the left: $9.1\times10^{-4}=0.000\,91$.

c) The point moves $3$ places to the right: $1.005\times10^3=1\,005$.

d) The point moves $1$ place to the left: $6\times10^{-1}=0.6$.

So the numbers are $2\,700\,000$; $0.000\,91$; $1\,005$; $0.6$.

**Answer.** a) $2\,700\,000$; b) $0.000\,91$; c) $1\,005$; d) $0.6$.
:::

:::exercise
Work out:

a) $10^{-2}$.

b) $5\times10^{-3}$.

c) Write $\dfrac1{100\,000}$ as a power of $10$.

d) $10^4\times10^{-6}$ (as a power of $10$, then as a decimal).

::hint
**What you need:** $10^{-n}=\dfrac1{10^n}$; $10^m\times10^n=10^{m+n}$ (the law from [powers of a rational number](lesson:powers-of-rational-numbers), which still holds for integer exponents).

**Steps:**
1. a), b) Turn $10^{-n}$ into a fraction with denominator $10^n$, then write it as a decimal.
2. d) Add the two exponents.

::solution
a) We have $10^{-2}=\dfrac1{10^2}=\dfrac1{100}=0.01$.

b) We have $5\times10^{-3}=5\times\dfrac1{1\,000}=0.005$.

c) Since $100\,000=10^5$, we get $\dfrac1{100\,000}=\dfrac1{10^5}=10^{-5}$.

d) We have $10^4\times10^{-6}=10^{4+(-6)}=10^{-2}=0.01$.

So a) $0.01$; b) $0.005$; c) $10^{-5}$; d) $10^{-2}=0.01$.

**Answer.** a) $0.01$; b) $0.005$; c) $10^{-5}$; d) $0.01$.
:::

:::exercise
Write these numbers in increasing order: $4.2\times10^{-3}$; $3.9\times10^{-2}$; $5\times10^{-4}$; $1.1\times10^{-3}$.

::hint
**What you need:** in standard form, the larger exponent gives the larger number; with equal exponents, compare the front parts.

**Steps:**
1. Remember that $-4<-3<-2$.
2. Two numbers share the exponent $-3$: compare $1.1$ and $4.2$.

::solution
All the numbers are in standard form, so we compare the exponents first. Since $-4<-3<-2$, $5\times10^{-4}$ is the smallest and $3.9\times10^{-2}$ is the largest.

The numbers $1.1\times10^{-3}$ and $4.2\times10^{-3}$ share the exponent $-3$; since $1.1<4.2$, we have $1.1\times10^{-3}<4.2\times10^{-3}$.

So the increasing order is $5\times10^{-4}$; $1.1\times10^{-3}$; $4.2\times10^{-3}$; $3.9\times10^{-2}$.

**Answer.** $5\times10^{-4}<1.1\times10^{-3}<4.2\times10^{-3}<3.9\times10^{-2}$.
:::

:::exercise
Work out each of these and give the answer in standard form:

a) $(2.5\times10^4)\times(4\times10^3)$.

b) $(9\times10^{-2})\div(3\times10^{-5})$.

c) $(1.2\times10^5)^2$.

::hint
**What you need:** to multiply, multiply the front parts and add the exponents; to divide, divide the front parts and subtract the exponents; $(10^5)^2=10^{10}$.

**Steps:**
1. Work on the front parts and the powers of $10$ separately.
2. Adjust if the front part is not between $1$ and $10$.

::solution
a) We have
$$(2.5\times10^4)\times(4\times10^3)=(2.5\times4)\times10^{4+3}=10\times10^7.$$
Since $10=1\times10^1$, we get $10\times10^7=1\times10^8$.

b) We have
$$(9\times10^{-2})\div(3\times10^{-5})=(9\div3)\times10^{-2-(-5)}=3\times10^3.$$

c) We have
$$(1.2\times10^5)^2=1.2^2\times(10^5)^2=1.44\times10^{10}.$$

So a) $1\times10^8$; b) $3\times10^3$; c) $1.44\times10^{10}$.

**Answer.** a) $1\times10^8$; b) $3\times10^3$; c) $1.44\times10^{10}$.
:::

:::exercise
Work out each of these and give the answer in standard form:

a) $6.4\times10^5+8.1\times10^4$.

b) $3\times10^{-2}-4.5\times10^{-3}$.

::hint
**What you need:** to add or subtract, first rewrite both numbers with the same power of $10$.

**Steps:**
1. a) Write $8.1\times10^4=0.81\times10^5$.
2. b) Write $4.5\times10^{-3}=0.45\times10^{-2}$.

::solution
a) We write $8.1\times10^4=0.81\times10^5$. Then
$$6.4\times10^5+0.81\times10^5=(6.4+0.81)\times10^5=7.21\times10^5.$$

b) We write $4.5\times10^{-3}=0.45\times10^{-2}$. Then
$$3\times10^{-2}-0.45\times10^{-2}=(3-0.45)\times10^{-2}=2.55\times10^{-2}.$$

So a) $7.21\times10^5$; b) $2.55\times10^{-2}$.

**Answer.** a) $7.21\times10^5$; b) $2.55\times10^{-2}$.
:::

:::exercise
Suppose each phone photo takes up about $3$ MB, that is $3\times10^6$ bytes. A phone has $128$ GB of free space, that is $1.28\times10^{11}$ bytes. What is the greatest number of such photos it can still store? Also give an approximate answer in standard form, with the front part rounded to 1 decimal place.

::hint
**What you need:** the number of photos is the free space divided by the size of one photo; divide two numbers in standard form.

**Steps:**
1. Work out $(1.28\times10^{11})\div(3\times10^6)$.
2. The number of photos must be a whole number, so take the whole-number part.

::solution
The greatest number of photos is the whole-number part of
$$\frac{1.28\times10^{11}}{3\times10^6}=\frac{1.28}{3}\times10^{11-6}\approx0.42667\times10^5=42\,666.7.$$

The number of photos is a whole number and must not exceed the free space, so the phone can store at most $42\,666$ photos.

We have $42\,666\approx4.27\times10^4$; rounding the front part to 1 decimal place gives about $4.3\times10^4$ photos.

So the phone can store at most $42\,666$ more photos, about $4.3\times10^4$.

**Answer.** $42\,666$ photos $\approx4.3\times10^4$.
:::

:::exercise
Suppose a bacterium is about $2\times10^{-6}$ m long and an ant is about $4\times10^{-3}$ m long. How many times longer is the ant than the bacterium? Which unit would you use to describe the length of each?

::hint
**What you need:** "how many times" means divide; $10^{-3}$ m $=1$ mm and $10^{-6}$ m $=1\ \mu\text{m}$.

**Steps:**
1. Work out $(4\times10^{-3})\div(2\times10^{-6})$.
2. Convert each length into a unit with a suitable prefix.

::solution
We have
$$\frac{4\times10^{-3}}{2\times10^{-6}}=(4\div2)\times10^{-3-(-6)}=2\times10^3=2\,000.$$

The ant is $4\times10^{-3}$ m $=4$ mm long, so millimetres suit it. The bacterium is $2\times10^{-6}$ m $=2\ \mu\text{m}$ long, so micrometres suit it.

So the ant is $2\,000$ times as long as the bacterium; use millimetres for the ant and micrometres for the bacterium.

**Answer.** $2\,000$ times; ant $4$ mm, bacterium $2\ \mu\text{m}$.
:::

:::exercise
While solving a problem, a calculator shows two results: `6.4E-7` and `2.5E11`.

a) Write each result in standard form.

b) Work out the product of the two results and write it as an ordinary number.

::hint
**What you need:** `aEn` on a calculator means $a\times10^n$.

**Steps:**
1. Read the parts before and after the E.
2. Multiply the front parts, add the exponents, then adjust.

::solution
a) The display `6.4E-7` means $6.4\times10^{-7}$, and `2.5E11` means $2.5\times10^{11}$.

b) We have
$$(6.4\times10^{-7})\times(2.5\times10^{11})=(6.4\times2.5)\times10^{-7+11}=16\times10^4.$$
Since $16=1.6\times10$, the product is $1.6\times10^5=160\,000$.

So a) $6.4\times10^{-7}$ and $2.5\times10^{11}$; b) the product is $160\,000$.

**Answer.** a) $6.4\times10^{-7}$; $2.5\times10^{11}$; b) $160\,000$.
:::

:::exercise Challenge
A light-year is the distance light travels in one year. The speed of light is about $3\times10^5$ km/s, and one year ($365$ days) has about $3.15\times10^7$ seconds. Estimate one light-year in kilometres, then compare it with the distance from the Earth to the Sun, about $1.5\times10^8$ km: roughly how many times that distance is one light-year?

::hint
**What you need:** distance equals speed times time; "how many times" means divide.

**Steps:**
1. Check that $365\times24\times60\times60=31\,536\,000\approx3.15\times10^7$.
2. Multiply $3\times10^5$ by $3.15\times10^7$.
3. Divide the result by $1.5\times10^8$.

::solution
One year has $365\times24\times60\times60=31\,536\,000\approx3.15\times10^7$ seconds.

The distance light travels in one year is
$$(3\times10^5)\times(3.15\times10^7)=(3\times3.15)\times10^{5+7}=9.45\times10^{12}\ \text{(km)}.$$

Comparing with the Earth–Sun distance, we have
$$\frac{9.45\times10^{12}}{1.5\times10^8}=(9.45\div1.5)\times10^{12-8}=6.3\times10^4=63\,000.$$

So one light-year is about $9.45\times10^{12}$ km, roughly $63\,000$ times the distance from the Earth to the Sun.

**Answer.** $\approx9.45\times10^{12}$ km; about $63\,000$ times.
:::

## Mini test

:::quiz
::mc NB
Which of these numbers is written in standard form?
A. $12\times10^3$.
B. $0.5\times10^{-2}$.
C. $3.07\times10^{-4}$.
D. $10\times10^5$.
::key C
Only C has a front part with $1\leq3.07<10$. In A and D the front part is not less than $10$, and in B it is $0.5<1$.

::mc TH
The number $0.000\,052$ in standard form is
A. $5.2\times10^{-5}$.
B. $5.2\times10^5$.
C. $52\times10^{-6}$.
D. $5.2\times10^{-6}$.
::key A
The point moves $5$ places to the right to give $5.2$, and the number is less than $1$, so the exponent is negative. B forgets the minus sign, C is not in standard form, and D counts one place too many.

::mc TH
The result of $(3\times10^4)\times(5\times10^{-7})$ in standard form is
A. $8\times10^{-3}$.
B. $1.5\times10^{-11}$.
C. $1.5\times10^{-28}$.
D. $1.5\times10^{-2}$.
::key D
$(3\times5)\times10^{4+(-7)}=15\times10^{-3}=1.5\times10^{-2}$. A adds the front parts instead of multiplying, B subtracts the exponents wrongly, and C multiplies the exponents.

::mc NB
A calculator shows `4.8E-3`. This number is
A. $4.8^{-3}$.
B. $0.0048$.
C. $4\,800$.
D. $1.8$.
::key B
`4.8E-3` means $4.8\times10^{-3}=0.0048$. A reads E as a power, C drops the minus sign, and D reads E as a subtraction.

::tf TH TH NB NB
Decide whether each statement is true or false.
a) $10^{-2}=-100$.
b) $6.1\times10^7>9.9\times10^6$.
c) $2\times10^3+3\times10^3=5\times10^6$.
d) $0.000\,71=7.1\times10^{-4}$.
::key F T F T
a) False: $10^{-2}=\dfrac1{100}=0.01$, a positive number. b) True: the exponent $7>6$. c) False: the exponents are equal, so we add only the front parts: $2\times10^3+3\times10^3=5\times10^3$. d) True: the point moves $4$ places to the right.

::sa TH
Given that $(8\times10^6)\div(2\times10^2)=4\times10^n$, find $n$.
::key 4
$(8\div2)\times10^{6-2}=4\times10^4$, so $n=4$.

::sa TH
Given that $0.000\,36=3.6\times10^n$, find $n$.
::key -4
The point moves $4$ places to the right to give $3.6$, and the number is less than $1$, so $n=-4$.

::sa VD
A film takes up about $4$ GB, that is $4\times10^9$ bytes. A $2$ TB hard drive holds $2\times10^{12}$ bytes. How many such films fit on the drive?
::key 500
$\dfrac{2\times10^{12}}{4\times10^9}=0.5\times10^3=500$. A drive the size of a notebook holds $500$ films.
:::
