---
title: "Number: fractions, powers, surds and standard form"
description: "GCSE Maths Higher: fractions without a calculator, recurring decimals, negative and fractional indices, surds, standard form, bounds and error intervals."
minutes: 45
---

:::goals
- Calculate with fractions, mixed numbers and decimals without a calculator, and change recurring decimals into fractions.
- Use the laws of indices, including negative and fractional indices, and calculate in standard form.
- Simplify surds and rationalise denominators.
- Write error intervals and use upper and lower bounds in calculations.
:::

Here is a question that looks like a trick: is $0.2\dot7$ a fraction? It goes on for ever, $0.27777\ldots$, so it seems it cannot be. Yet in a few lines of algebra it turns into $\dfrac{5}{18}$ exactly. Number questions on GCSE papers are full of moments like this, where a calm method beats guessing. And on the non-calculator paper, those methods are all you have.

Number carries $15\%$ of the marks on the Higher tier and $25\%$ on Foundation (Ofqual's weightings, checked on 21 December 2026 against [Ofqual's GCSE Mathematics conditions](https://assets.publishing.service.gov.uk/media/5a80549de5274a2e8ab4f874/GCSE_Subject_Level_Conditions_for_Mathematics_Feb_17.pdf)). Its skills also run through every other topic: you will meet surds in Pythagoras questions, indices in growth problems and bounds in measurement. You learned most of this in grades 6 to 9 in Vietnam, in [fractions](lesson:g6-multiply-divide-fractions), [recurring decimals](lesson:recurring-decimals) and [square roots](lesson:simplifying-root-expressions). What GCSE adds is exam style: exact answers, "show that" questions, and neat working.

## Fractions, decimals and recurring decimals

The rules are the ones you know: a common denominator to add or subtract, tops times tops and bottoms times bottoms to multiply, and multiply by the reciprocal to divide. The one habit that saves the most marks is to **change mixed numbers into improper fractions first**. Why? Because $2\dfrac23\times1\dfrac12$ is not $2\times1$ plus $\dfrac23\times\dfrac12$; a mixed number is a sum, and multiplication does not split a sum that way.

:::example Mixed numbers without a calculator
Work out $2\dfrac23\div1\dfrac19-\dfrac35$. Give your answer as a mixed number in its simplest form. [3 marks]

**Solution.** We change the mixed numbers into improper fractions: $2\dfrac23=\dfrac83$ and $1\dfrac19=\dfrac{10}{9}$.

Dividing by $\dfrac{10}{9}$ means multiplying by $\dfrac{9}{10}$:
$$\frac83\div\frac{10}{9}=\frac83\times\frac{9}{10}=\frac{72}{30}=\frac{12}{5}.$$

Then we subtract:
$$\frac{12}{5}-\frac35=\frac95=1\frac45.$$

So the answer is $1\dfrac45$.
:::

A **recurring decimal** has a block of digits that repeats for ever. To turn it into a fraction, we write two equations whose recurring tails are identical, and subtract so the tails cancel. If the repeating block does not start straight after the decimal point, we first multiply to move it there.

:::example A recurring decimal that starts late
Show that $0.2\dot7=\dfrac{5}{18}$. [2 marks]

**Solution.** Let $x=0.2777\ldots$ Only the $7$ repeats, and it starts in the second decimal place.

Multiplying by $10$ and by $100$, we get two numbers with the same tail:
$$10x=2.777\ldots,\qquad 100x=27.777\ldots$$

Subtracting the first from the second, the tails cancel:
$$100x-10x=27.777\ldots-2.777\ldots,\quad\text{so}\quad 90x=25.$$

Hence $x=\dfrac{25}{90}=\dfrac{5}{18}$, as required.
:::

Remark. Multiplying by $10$ and $100$ rather than $1$ and $10$ is the whole trick: it lines up the tails exactly. A quick check: $5\div18$ on a calculator gives $0.27777\ldots$

## Indices and standard form

:::theorem The laws of indices
For $a\ne0$:
$$a^m\times a^n=a^{m+n},\quad a^m\div a^n=a^{m-n},\quad \left(a^m\right)^n=a^{mn},\quad a^0=1,$$
$$a^{-n}=\frac{1}{a^n},\qquad a^{\frac1n}=\sqrt[n]{a},\qquad a^{\frac mn}=\left(\sqrt[n]{a}\right)^m.$$
:::

Why must $a^{-1}$ mean $\dfrac1a$? Look at the pattern $2^3=8$, $2^2=4$, $2^1=2$, $2^0=1$: each step down the index divides by $2$. One more step gives $2^{-1}=\dfrac12$. In the same way $a^{\frac12}\times a^{\frac12}=a^1$, so $a^{\frac12}$ has to be $\sqrt a$. The rules are not invented; they are forced on us by keeping the pattern.

With a fractional index, take the root first and the power second: the numbers stay small. With a fraction as the base and a negative index, flip the fraction first.

:::example A negative fractional index
Find the value of $\left(\dfrac{27}{8}\right)^{-\frac23}$.
A. $\dfrac49$
B. $-\dfrac94$
C. $\dfrac94$
D. $-\dfrac49$

**Solution.** The minus sign in the index means the reciprocal, so we flip the fraction:
$$\left(\frac{27}{8}\right)^{-\frac23}=\left(\frac{8}{27}\right)^{\frac23}.$$

The denominator $3$ means a cube root, and the numerator $2$ means a square:
$$\left(\frac{8}{27}\right)^{\frac23}=\left(\sqrt[3]{\frac{8}{27}}\right)^2=\left(\frac23\right)^2=\frac49.$$

So the value is $\dfrac49$, answer **A**. Option C comes from forgetting the reciprocal, and the negative options from thinking that a negative index makes the number negative.
:::

**Standard form** writes a number as $A\times10^n$ with $1\le A<10$ and $n$ an integer. To multiply or divide, deal with the $A$ parts and the powers of $10$ separately, then adjust so that $A$ is between $1$ and $10$.

:::example Files on a server
A data centre stores $3.6\times10^{15}$ bytes of video. Each video file is $4.5\times10^{6}$ bytes. Without a calculator, work out how many files are stored. Give your answer in standard form. [2 marks]

**Solution.** The number of files is the total divided by the size of one file:
$$\frac{3.6\times10^{15}}{4.5\times10^{6}}=\frac{3.6}{4.5}\times10^{15-6}=0.8\times10^{9}.$$

Since $0.8$ is less than $1$, we adjust: $0.8\times10^9=8\times10^{-1}\times10^9=8\times10^8$.

So the centre stores $8\times10^8$ files.
:::

## Surds

A **surd** is a root that is not a whole number, such as $\sqrt2$ or $\sqrt{12}$. We keep surds in exact answers instead of rounding. Two rules do almost everything:
$$\sqrt{ab}=\sqrt a\sqrt b,\qquad (\sqrt a)^2=a.$$
To **simplify**, take out the largest square factor: $\sqrt{75}=\sqrt{25\times3}=5\sqrt3$. To **rationalise a denominator**, make the bottom a whole number. For $\dfrac{k}{\sqrt a}$ multiply top and bottom by $\sqrt a$. For $\dfrac{k}{b-\sqrt a}$ multiply by $b+\sqrt a$: the difference of two squares $(b-\sqrt a)(b+\sqrt a)=b^2-a$ has no surd left.

:::example Simplifying and rationalising
a) Simplify $\sqrt{75}+\sqrt{12}$.
b) Rationalise the denominator of $\dfrac{10}{3-\sqrt5}$. Give your answer in the form $\dfrac{a+b\sqrt5}{c}$, where $a$, $b$ and $c$ are integers. [3 marks]

**Solution.** a) We take out the square factors: $\sqrt{75}=\sqrt{25}\sqrt3=5\sqrt3$ and $\sqrt{12}=\sqrt4\sqrt3=2\sqrt3$.

So $\sqrt{75}+\sqrt{12}=5\sqrt3+2\sqrt3=7\sqrt3$.

b) We multiply the top and the bottom by $3+\sqrt5$:
$$\frac{10}{3-\sqrt5}=\frac{10(3+\sqrt5)}{(3-\sqrt5)(3+\sqrt5)}=\frac{30+10\sqrt5}{9-5}=\frac{30+10\sqrt5}{4}.$$

Dividing the top and the bottom by $2$, we get $\dfrac{15+5\sqrt5}{2}$.

So a) $7\sqrt3$; b) $\dfrac{15+5\sqrt5}{2}$.
:::

## Bounds and error intervals

A measurement given to some accuracy could really be anywhere within **half a unit** of that accuracy, either side. A length $w=7.5$ cm to the nearest $0.5$ cm lies in the **error interval**
$$7.25\le w<7.75.$$
The lower bound is included and the upper bound is not, because $7.75$ itself would round up to $8$. If a number has been **truncated** instead of rounded, the error interval runs a whole unit upwards: $3.7$ truncated to $1$ decimal place means $3.7\le y<3.8$.

For a calculation, ask which bound of each input makes the answer as large, or as small, as possible.

| Calculation | Upper bound | Lower bound |
|---|---|---|
| $a+b$ or $a\times b$ | upper with upper | lower with lower |
| $a-b$ | upper $-$ lower | lower $-$ upper |
| $a\div b$ | upper $\div$ lower | lower $\div$ upper |

:::example Tiles and bounds
A rectangular tile is $12$ cm long, to the nearest centimetre, and $7.5$ cm wide, to the nearest $0.5$ cm.
a) Write down the error interval for the width $w$. [1 mark]
b) Work out the lower bound of the area of the tile. [2 marks]

**Solution.** *Understand.* Two measurements, each rounded in a different way; we want the smallest area the tile could really have.

*Plan.* Find the lower bound of each length, then multiply, because a product is smallest when both factors are smallest.

*Solve.* a) Half of $0.5$ cm is $0.25$ cm, so $7.25\le w<7.75$.

b) The length lies in $11.5\le l<12.5$, so its lower bound is $11.5$ cm. The lower bound of the area is
$$11.5\times7.25=83.375\ \text{cm}^2.$$

*Look back.* The area found from the rounded values is $12\times7.5=90$ cm$^2$, and our bound is a little smaller, as it should be. What would change for the upper bound? We would use $12.5$ and $7.75$ and get $96.875$ cm$^2$.

So the error interval is $7.25\le w<7.75$ and the lower bound of the area is $83.375$ cm$^2$.
:::

:::warning Common traps
- **Negative indices.** $4^{-\frac12}=\dfrac12$, not $-2$: a negative index means a reciprocal, never a negative number.
- **Adding surds.** $\sqrt9+\sqrt{16}=3+4=7$, but $\sqrt{25}=5$. Roots do not add: $\sqrt a+\sqrt b\ne\sqrt{a+b}$.
- **Standard form.** $12\times10^3$ is not in standard form; write $1.2\times10^4$.
- **Bounds of a difference.** The upper bound of $a-b$ is upper $a$ minus **lower** $b$.
- **Error intervals.** Use $\le$ at the lower end and $<$ at the upper end.
- **Recurring decimals.** If the recurring block starts late, multiply by two different powers of $10$, not by $1$ and $10$.

These slips catch almost everyone at least once. Knowing why each rule holds is the best protection.
:::

:::tip Checks that cost ten seconds
- On the calculator paper, after a fraction or recurring decimal question, type the fraction and compare the decimal.
- In a "show that" surd question, square your answer or multiply back to check it.
- For bounds, estimate first with the rounded values: the upper bound must be above it and the lower bound below it.
- In standard form, count the digits: $8\times10^8$ is $800$ million, a sensible number of files for a huge data centre.
:::

:::terms
- mixed number / improper fraction | hỗn số / phân số có tử lớn hơn mẫu
- reciprocal | số nghịch đảo
- recurring decimal | số thập phân vô hạn tuần hoàn
- index, laws of indices | số mũ, các quy tắc về luỹ thừa
- standard form | dạng chuẩn (dạng a × 10ⁿ)
- surd | căn thức
- rationalise the denominator | trục căn thức ở mẫu
- error interval | khoảng sai số
- upper bound / lower bound | cận trên / cận dưới
- truncate | cắt bớt chữ số (không làm tròn)
:::

Fractions, indices and standard form appear on both calculator and non-calculator papers. Practise working by hand until you are confident, so you do not depend on a calculator.

## Similar exercises

:::exercise
Work out $3\dfrac12\times1\dfrac37-2\dfrac14$. Give your answer as a mixed number.

::hint
**What you need:** change mixed numbers into improper fractions before multiplying.

**Steps:**
1. Write $3\dfrac12=\dfrac72$, $1\dfrac37=\dfrac{10}{7}$ and $2\dfrac14=\dfrac94$.
2. Multiply, simplify, then subtract over a common denominator.

::solution
We change the mixed numbers into improper fractions: $3\dfrac12=\dfrac72$, $1\dfrac37=\dfrac{10}{7}$ and $2\dfrac14=\dfrac94$.

Multiplying first, we have
$$\frac72\times\frac{10}{7}=\frac{70}{14}=5.$$

Then we subtract:
$$5-\frac94=\frac{20}{4}-\frac94=\frac{11}{4}=2\frac34.$$

So $3\dfrac12\times1\dfrac37-2\dfrac14=2\dfrac34$.

**Answer.** $2\dfrac34$.
:::

:::exercise
Show that $0.3\dot8=\dfrac{7}{18}$.

::hint
**What you need:** only the $8$ repeats, and it starts in the second decimal place.

**Steps:**
1. Let $x=0.3888\ldots$ and write $10x$ and $100x$.
2. Subtract so that the tails cancel, then simplify.

::solution
Let $x=0.3888\ldots$ Multiplying by $10$ and by $100$, we get
$$10x=3.888\ldots,\qquad 100x=38.888\ldots$$

Subtracting, the recurring tails cancel:
$$100x-10x=35,\quad\text{so}\quad 90x=35.$$

Hence $x=\dfrac{35}{90}=\dfrac{7}{18}$, as required.

**Answer.** $0.3\dot8=\dfrac{7}{18}$.
:::

:::exercise
Find the exact value of $\left(\dfrac{16}{81}\right)^{-\frac34}$.

::hint
**What you need:** $a^{-n}=\dfrac{1}{a^n}$, and $a^{\frac34}=\left(\sqrt[4]{a}\right)^3$.

**Steps:**
1. Flip the fraction to remove the minus sign.
2. Take the fourth root, then cube.

::solution
The negative index means the reciprocal, so
$$\left(\frac{16}{81}\right)^{-\frac34}=\left(\frac{81}{16}\right)^{\frac34}.$$

Since $3^4=81$ and $2^4=16$, the fourth root of $\dfrac{81}{16}$ is $\dfrac32$. Cubing it, we get
$$\left(\frac32\right)^3=\frac{27}{8}.$$

So $\left(\dfrac{16}{81}\right)^{-\frac34}=\dfrac{27}{8}$.

**Answer.** $\dfrac{27}{8}$.
:::

:::exercise
Rationalise the denominator of $\dfrac{6}{\sqrt7+2}$. Give your answer in the form $a\sqrt7+b$, where $a$ and $b$ are integers.

::hint
**What you need:** $(\sqrt7+2)(\sqrt7-2)=7-4=3$.

**Steps:**
1. Multiply the top and the bottom by $\sqrt7-2$.
2. Simplify the fraction.

::solution
We multiply the top and the bottom by $\sqrt7-2$:
$$\frac{6}{\sqrt7+2}=\frac{6(\sqrt7-2)}{(\sqrt7+2)(\sqrt7-2)}=\frac{6(\sqrt7-2)}{7-4}=\frac{6(\sqrt7-2)}{3}.$$

Dividing by $3$, we get $2(\sqrt7-2)=2\sqrt7-4$.

So $\dfrac{6}{\sqrt7+2}=2\sqrt7-4$.

**Answer.** $2\sqrt7-4$.
:::

:::exercise
A rectangular mat is $15$ cm long, to the nearest centimetre, and $4.5$ cm wide, to the nearest $0.5$ cm. Work out the upper bound of its area.

::hint
**What you need:** a measurement lies within half a unit of its rounded value; a product is largest when both factors are largest.

**Steps:**
1. Write the upper bounds of the length and the width.
2. Multiply them.

::solution
The length lies in $14.5\le l<15.5$, so its upper bound is $15.5$ cm.

The width lies in $4.25\le w<4.75$, so its upper bound is $4.75$ cm.

The area is largest when both lengths are largest:
$$15.5\times4.75=73.625\ \text{cm}^2.$$

So the upper bound of the area is $73.625$ cm$^2$.

**Answer.** $73.625$ cm$^2$.
:::

## Application exercises

:::exercise
Light travels at about $3\times10^8$ metres per second. The distance from the Sun to the Earth is about $1.5\times10^{11}$ metres. Without a calculator, work out how long sunlight takes to reach the Earth. Give your answer in minutes and seconds.

::hint
**What you need:** time $=\dfrac{\text{distance}}{\text{speed}}$; divide the number parts and subtract the powers of $10$.

**Steps:**
1. Work out $\dfrac{1.5\times10^{11}}{3\times10^8}$.
2. Change the seconds into minutes and seconds.

::solution
Time is distance divided by speed:
$$\frac{1.5\times10^{11}}{3\times10^8}=0.5\times10^{3}=500\ \text{s}.$$

Since $500=8\times60+20$, the time is $8$ minutes $20$ seconds.

So sunlight takes about $8$ minutes $20$ seconds to reach the Earth.

**Answer.** About $500$ s, that is $8$ minutes $20$ seconds.
:::

:::exercise
A lift has a safety limit of $615$ kg. Nine boxes are loaded into it. Each box has a mass of $68$ kg, correct to the nearest kilogram. Can the warehouse manager be sure that the load is within the safety limit? Give a reason.

::hint
**What you need:** to be sure, even the largest possible total must be within the limit.

**Steps:**
1. Find the upper bound of the mass of one box.
2. Multiply by $9$ and compare with $615$ kg.

::solution
Each mass lies in $67.5\le m<68.5$ kg, so the upper bound of one box is $68.5$ kg.

The upper bound of the total load is
$$9\times68.5=616.5\ \text{kg}.$$

Since $616.5>615$, the real total could be above the limit. (The lower bound, $9\times67.5=607.5$ kg, is below it, so the load might be safe, but we cannot be sure.)

So the manager cannot be sure: the load could be as much as $616.5$ kg, which is more than $615$ kg.

**Answer.** No; the upper bound of the load is $616.5$ kg $>615$ kg.
:::

:::exercise
A right-angled triangle has shorter sides $(2+\sqrt3)$ cm and $(2-\sqrt3)$ cm.
a) Show that its area is $\dfrac12$ cm$^2$.
b) Find the exact length of the hypotenuse.

::hint
**What you need:** $(a+b)(a-b)=a^2-b^2$; $(a\pm b)^2=a^2\pm2ab+b^2$; Pythagoras' theorem.

**Steps:**
1. Area $=\dfrac12\times$ product of the shorter sides.
2. Square each side, add, then take the square root.

::solution
a) The area of a right-angled triangle is half the product of the two shorter sides:
$$\frac12(2+\sqrt3)(2-\sqrt3)=\frac12(4-3)=\frac12\ \text{cm}^2.$$

b) By Pythagoras' theorem, the hypotenuse $h$ satisfies $h^2=(2+\sqrt3)^2+(2-\sqrt3)^2$. Expanding, we get
$$h^2=(7+4\sqrt3)+(7-4\sqrt3)=14.$$

So the area is $\dfrac12$ cm$^2$ and the hypotenuse is $\sqrt{14}$ cm.

**Answer.** a) $\dfrac12$ cm$^2$; b) $\sqrt{14}$ cm.
:::

:::exercise
a) Solve $9^{x+1}=27^{x}$.
b) Given that $\dfrac{1}{\sqrt8}=2^n$, find the value of $n$.

::hint
**What you need:** write every number as a power of the same prime; equal powers of the same base have equal indices.

**Steps:**
1. a) Write $9=3^2$ and $27=3^3$.
2. b) Write $\sqrt8=2^{\frac32}$, then use the reciprocal.

::solution
a) Since $9=3^2$ and $27=3^3$, the equation becomes
$$3^{2(x+1)}=3^{3x},\quad\text{so}\quad 2x+2=3x.$$

Hence $x=2$. Check: $9^3=729=27^2$.

b) We have $\sqrt8=\left(2^3\right)^{\frac12}=2^{\frac32}$, so
$$\frac{1}{\sqrt8}=2^{-\frac32}.$$

So a) $x=2$; b) $n=-\dfrac32$.

**Answer.** a) $x=2$; b) $n=-\dfrac32$.
:::

:::exercise Challenge
Show that $\dfrac{\sqrt{18}+\sqrt8}{\sqrt2-1}$ can be written as $a+b\sqrt2$, where $a$ and $b$ are integers, and find $a$ and $b$.

::hint
**What you need:** simplify surds first; rationalise with $(\sqrt2-1)(\sqrt2+1)=1$.

**Steps:**
1. Simplify the numerator to a multiple of $\sqrt2$.
2. Multiply the top and the bottom by $\sqrt2+1$ and expand.

::solution
First we simplify the numerator: $\sqrt{18}=3\sqrt2$ and $\sqrt8=2\sqrt2$, so $\sqrt{18}+\sqrt8=5\sqrt2$.

Next we multiply the top and the bottom by $\sqrt2+1$:
$$\frac{5\sqrt2}{\sqrt2-1}=\frac{5\sqrt2(\sqrt2+1)}{(\sqrt2-1)(\sqrt2+1)}=\frac{5\cdot2+5\sqrt2}{2-1}=10+5\sqrt2.$$

So the expression equals $10+5\sqrt2$, with $a=10$ and $b=5$.

**Answer.** $a=10$, $b=5$.
:::

## Mini test

:::quiz
::mc NB
The value of $4^{-\frac12}$ is
A. $-2$
B. $\dfrac12$
C. $-\dfrac12$
D. $2$
::key B
$4^{\frac12}=2$, and the minus sign gives the reciprocal $\dfrac12$.

::mc TH
$0.000507$ written in standard form is
A. $5.07\times10^{4}$
B. $50.7\times10^{-5}$
C. $5.07\times10^{-3}$
D. $5.07\times10^{-4}$
::key D
The decimal point moves $4$ places to the right. Option B is not in standard form because $50.7>10$.

::mc TH
A number $n$ is $240$, rounded to the nearest $10$. The error interval for $n$ is
A. $230\le n<250$
B. $239.5\le n<240.5$
C. $235\le n<245$
D. $235<n\le245$
::key C
Half of $10$ is $5$, the lower bound is included and the upper bound is not.

::mc TH
$\dfrac{12}{\sqrt3}$ simplifies to
A. $4\sqrt3$
B. $4$
C. $6$
D. $36\sqrt3$
::key A
$\dfrac{12\sqrt3}{3}=4\sqrt3$.

::tf TH NB TH TH
Decide whether each statement is true or false.
a) $\sqrt8\times\sqrt2=4$.
b) $\sqrt9+\sqrt{16}=\sqrt{25}$.
c) $8^{\frac23}=4$.
d) $(\sqrt5-1)(\sqrt5+1)=4$.
::key T F T T
a) True: $\sqrt{16}=4$. b) False: the left side is $7$, the right side is $5$. c) True: $\sqrt[3]8=2$ and $2^2=4$. d) True: $5-1=4$.

::sa TH
$0.\dot3\dot6$ can be written as $\dfrac{a}{11}$. Find $a$.
::key 4
$100x-x=36$, so $x=\dfrac{36}{99}=\dfrac{4}{11}$.

::sa VD
$x=8.2$, correct to $1$ decimal place, and $y=3$, correct to the nearest integer. Work out the upper bound of $x-y$.
::key 5.75
Upper $x$ minus lower $y$: $8.25-2.5=5.75$.
:::
