---
title: "Regular triangular and square pyramids"
slug: regular-triangular-and-square-pyramids-grade-8
grade: 8
chapter: g8-pyramids
description: "Explore regular triangular and square pyramids with four worked examples and ten practice questions. Each question includes a hint and a full solution for Grade 8."
---

## Getting started

A pyramid has a square base 6 cm across and a vertical height of 4 cm. If you wanted to cover it in paper, which length would you use for the height of each triangular face?

Choosing the right height is the heart of every pyramid problem. This guide helps you recognise regular pyramids and work out their surface area and volume.

## Key ideas

:::definition Regular triangular pyramid
A pyramid whose base is an equilateral triangle and whose lateral faces are equal isosceles triangles is a **regular triangular pyramid**. The foot of its height is the **centre of the base**, the point where the three medians of the base meet.
:::

:::theorem Area and volume of a regular pyramid
A regular pyramid has base perimeter $2p$, slant height $d$, base area $S_{\text{base}}$ and height $h$. Then
- lateral surface area: $S_{\text{lat}}=p\cdot d$;
- total surface area: $S_{\text{total}}=S_{\text{lat}}+S_{\text{base}}$;
- volume: $V=\dfrac13S_{\text{base}}\cdot h$.
:::

:::definition Regular square-based pyramid
A pyramid whose base is a square and whose lateral faces are equal isosceles triangles is a **regular square-based pyramid**. The foot of its height is the **centre of the base**, the point where the two diagonals of the square meet.
:::

## Worked examples

### Example 1. Finding the height and volume of a triangular pyramid

Use this when a triangular pyramid's height and volume are needed from its measurements.

:::example
The regular triangular pyramid $S.ABC$ has base side $6$ cm and slant height $2$ cm. Find the lateral surface area, the height and the volume (round the volume to 1 decimal place).

**Solution**

Half the perimeter of the base is $p=\dfrac{3\cdot6}2=9$ cm. The lateral surface area is
$$S_{\text{lat}}=p\cdot d=9\cdot2=18\ (\text{cm}^2).$$

Let $M$ be the midpoint of $BC$ and $O$ the centre of the base. We have $AM=\sqrt{6^2-3^2}=3\sqrt3$ and $OM=\dfrac13AM=\sqrt3$. In triangle $SOM$, right-angled at $O$, we have
$$h=SO=\sqrt{SM^2-OM^2}=\sqrt{4-3}=1\ (\text{cm}).$$

The base area is $S_{\text{base}}=\dfrac12\cdot6\cdot3\sqrt3=9\sqrt3$ cm². The volume is
$$V=\frac13\cdot9\sqrt3\cdot1=3\sqrt3\approx5.2\ (\text{cm}^3).$$

So $S_{\text{lat}}=18$ cm², the height is $1$ cm and $V\approx5.2$ cm³.
:::

### Example 2. From a sloping edge to the height of a face

Starting from a sloping edge, Pythagoras' theorem usually leads to the height of a face.

:::example
The regular square-based pyramid $S.ABCD$ has base side $10$ cm and lateral edge $13$ cm. Find the lateral surface area and the total surface area.

**Solution**

Let $M$ be the midpoint of $BC$. Triangle $SBC$ is isosceles with apex $S$, so $SM\perp BC$. In triangle $SBM$, right-angled at $M$, with $BM=5$ and $SB=13$, we have
$$d=SM=\sqrt{13^2-5^2}=12\ (\text{cm}).$$

Half the perimeter of the base is $p=\dfrac{4\cdot10}2=20$ cm, so $S_{\text{lat}}=20\cdot12=240$ cm². The base area is $10^2=100$ cm², so $S_{\text{total}}=240+100=340$ cm².

So $S_{\text{lat}}=240$ cm² and $S_{\text{total}}=340$ cm².

**Remark.** The height can be found too: $h=\sqrt{12^2-5^2}=\sqrt{119}\approx10.9$ cm.
:::

### Example 3. Which height gives the surface area?

Surface area needs the slant height, not the vertical height, which is a very common mix-up.

:::example
A regular square-based pyramid has base side $6$ cm and vertical height $4$ cm. Find its total surface area.

Use a right-angled triangle with legs equal to the height and half the base side.

**Solution**

The slant height is $\sqrt{4^2+3^2}=5$ cm. The four lateral faces have area $4\cdot6\cdot5/2=60$ cm². Adding the base gives $60+36=96$ cm².
:::

### Example 4. Finding the area of the triangular faces

The triangular faces are identical in a regular pyramid, so find one area and multiply.

:::example
A regular triangular pyramid has base side $8$ cm and slant height $3$ cm. Find the lateral surface area.

**Key idea.** $S_{\text{lat}}=p\cdot d$ where $p$ is half the perimeter of the base.

**How to start**
1. Find half the perimeter of the base.
2. Multiply by the slant height.

**Solution**

Let $S.ABC$ be the regular triangular pyramid with base side $8$ cm and slant height $d=3$ cm.

Apply the formula for the lateral surface area of a regular pyramid: $S_{\text{lat}}=p\cdot d$, where $p$ is half the perimeter of the base and $d$ is the slant height.

The base is an equilateral triangle of side $8$ cm, so half the perimeter of the base is
$$p=\frac{3\cdot8}{2}=12\ \text{(cm)}.$$

Substituting $p=12$ and $d=3$ into the formula, we get
$$S_{\text{lat}}=12\cdot3=36\ \text{(cm}^2\text{)}.$$

Check: each lateral face is an isosceles triangle with base $8$ cm and height $3$ cm (the slant height), so its area is $\dfrac12\cdot8\cdot3=12$ cm²; the three lateral faces have total area $3\cdot12=36$ cm².

So the lateral surface area of the pyramid is $36$ cm².
:::

## Common mistakes

These are the steps in this chapter that are easiest to rush. Read the "Why?" line of each slowly, because the reason is what makes the fix stick.

:::warning
**Using the height instead of the slant height.**

**Common slip.** For a regular square-based pyramid with base edge $a=4$ m and vertical height $h=1.5$ m, using the vertical height gives $S_{\text{lat}}=8\cdot1.5=12$ m².

**Why?** For the area of a triangular face, measure from the apex to the midpoint of a base edge. This slant height is $\sqrt{1.5^2+2^2}=2.5$ m.

**Try this instead.** $d=2.5$, so $S_{\text{lat}}=8\cdot2.5=20$ m².
:::

:::warning
**Forgetting the factor $\dfrac13$ in the volume.**

**Common slip.** $V=4^2\cdot1.5=24$ m³.

**Why?** That is the volume of a box with the same base and height.

**Try this instead.** $V=\dfrac13\cdot24=8$ m³.
:::

:::warning
**Thinking the lateral faces are equilateral.**

**Common slip.** a regular triangular pyramid has three equilateral lateral faces.

**Why?** The lateral faces are only isosceles; in the first example the lateral edge is $\sqrt{13}\approx3.6$ cm, not the base side $6$ cm.

**Try this instead.** The lateral faces are equal isosceles triangles.
:::

:::warning
**Mixing up the distance $OM$.**

**Common slip.** In a regular triangular pyramid with base side $a$, taking $OM=\dfrac a2$.

**Why?** $\dfrac a2$ is $BM$; $O$ is the centroid, so $OM=\dfrac13AM=\dfrac{a\sqrt3}6$.

**Try this instead.** Only for a square is $OM=\dfrac a2$.
:::

## Practice at four levels

The questions below build from recall to challenge. Before opening a solution, jot down the first few lines of your own attempt and see how far your idea carries you.

**Pause and check.** Sketch a cross-section through the apex, the centre of the base and the midpoint of a base edge. Label the vertical and slant heights separately.

### Recall

:::exercise Recall
Is each statement true or false?

a) A regular triangular pyramid has three equilateral lateral faces.

b) The foot of the height of a regular triangular pyramid is the centroid of the base triangle.

c) The lateral edges of a regular square-based pyramid are all equal.

d) A regular tetrahedron is a regular triangular pyramid.

::hint
**Key idea.** The definitions of a regular pyramid and a regular tetrahedron.

**How to start**
1. Recall what kind of triangles the lateral faces of a regular pyramid are.
2. For d), check the base and the foot of the height of a regular tetrahedron.

::solution
Recall: a regular triangular pyramid has an equilateral triangle as its base, equal lateral edges, and the foot of its height at the centre of the base; a regular square-based pyramid has a square base, equal lateral edges, and the foot of its height at the centre of the base.

a) **False.** A lateral face of a regular triangular pyramid is an isosceles triangle with its apex at the top (two equal lateral edges), but the base edge may differ from the lateral edge. For example, if the regular triangular pyramid $S.ABC$ has $AB=BC=CA=6$ and height $SO=1$, then $SA=SB=SC=\sqrt{13}$; the face $SAB$ has sides $\sqrt{13}$, $\sqrt{13}$, $6$, which are not all equal, so it is not equilateral.

b) **True.** Let $S.ABC$ be a regular triangular pyramid with height $SO$. The right-angled triangles $SOA$, $SOB$, $SOC$ share the side $SO$ and $SA=SB=SC$, so $OA=OB=OC$; that is, $O$ is the circumcentre of the base triangle. Since the base is an equilateral triangle, its circumcentre is also its centroid. Hence the foot of the height is the centroid of the base triangle.

c) **True.** Let $S.ABCD$ be a regular square-based pyramid. By definition the lateral faces are equal isosceles triangles with the common apex $S$, so $SA=SB=SC=SD$. This can also be seen as follows: $O$ is the centre of the square base, so $OA=OB=OC=OD$; the right-angled triangles $SOA$, $SOB$, $SOC$, $SOD$ share the side $SO$, so the four lateral edges are equal.

d) **True.** Let $ABCD$ be a regular tetrahedron (all six edges equal), with apex $D$ and base $ABC$. The base $ABC$ has three equal sides, so it is equilateral, and the lateral edges satisfy $DA=DB=DC$ (all equal to the edge of the tetrahedron). By the argument in part b), the foot of the height from $D$ is equidistant from $A$, $B$, $C$, so it is the centre of the base. Hence a regular tetrahedron is a regular triangular pyramid.

So statements b), c), d) are true; statement a) is false.

**Answer.** a) False; b) True; c) True; d) True.
:::

:::exercise Recall
A regular square-based pyramid has base side $8$ cm and slant height $5$ cm. Find the lateral surface area, the total surface area, the height and the volume.

::hint
**Key idea.** $S_{\text{lat}}=p\cdot d$; $d^2=h^2+\left(\dfrac a2\right)^2$; $V=\dfrac13a^2h$.

**How to start**
1. Find $S_{\text{lat}}$ and $S_{\text{total}}$.
2. Find $h$ from the right-angled triangle $SOM$ with $OM=4$, then find $V$.

::solution
Let $S.ABCD$ be the regular square-based pyramid with base side $8$ cm and slant height $5$ cm; let $O$ be the centre of the square base and $M$ the midpoint of one base edge, so $SM=5$ cm and $SO=h$ is the height.

Lateral surface area. Half the perimeter of the base is $p=\dfrac{4\cdot8}{2}=16$ cm. By the formula $S_{\text{lat}}=p\cdot d$, we have
$$S_{\text{lat}}=16\cdot5=80\ \text{(cm}^2\text{)}.$$

Total surface area. The base area is $8^2=64$ cm². Hence
$$S_{\text{total}}=S_{\text{lat}}+8^2=80+64=144\ \text{(cm}^2\text{)}.$$

Height. Since $SO\perp(ABCD)$, triangle $SOM$ is right-angled at $O$. Since $O$ is the centre of the square and $M$ is the midpoint of one edge, $OM=\dfrac82=4$ cm. By Pythagoras' theorem,
$$h=SO=\sqrt{SM^2-OM^2}=\sqrt{5^2-4^2}=\sqrt{9}=3\ \text{(cm)}.$$

Volume. The volume of a pyramid is $\dfrac13$ of the product of the base area and the height, so
$$V=\frac13\cdot64\cdot3=64\ \text{(cm}^3\text{)}.$$

So $S_{\text{lat}}=80$ cm²; $S_{\text{total}}=144$ cm²; the height is $h=3$ cm; the volume is $V=64$ cm³.
:::

### Understanding

:::exercise Understanding
A regular square-based pyramid has volume $96$ cm³ and base side $6$ cm. Find its vertical height.
::hint
Express the height using the volume and base area.
::solution
The base area is $6^2=36$ cm². From $96=36h/3$ we get $h=8$ cm. Check that $36\cdot8/3=96$ cm³.
:::

:::exercise Understanding
The regular triangular pyramid $S.ABC$ has base side $6$ cm and height $1$ cm. Find the length of the lateral edge $SA$ (round to 1 decimal place).

::hint
**Key idea.** $SA^2=h^2+OA^2$ with $OA=\dfrac{a\sqrt3}3$.

**How to start**
1. Find $OA$.
2. Look at triangle $SOA$, right-angled at $O$.

::solution
Let $O$ be the centre of the equilateral triangle $ABC$. Since $S.ABC$ is a regular triangular pyramid, $SO\perp(ABC)$ and $SO=1$ cm.

The height of an equilateral triangle of side $6$ cm is $\dfrac{6\sqrt3}{2}=3\sqrt3$ cm. The centre $O$ is also the centroid, so $OA$ equals $\dfrac23$ of this height, that is
$$OA=\frac23\cdot3\sqrt3=\frac{6\sqrt3}{3}=2\sqrt3\ \text{(cm)}.$$

Consider triangle $SOA$, right-angled at $O$. By Pythagoras' theorem,
$$SA^2=SO^2+OA^2=1^2+\left(2\sqrt3\right)^2=1+12=13.$$

Hence $SA=\sqrt{13}\approx3.6$ (cm), rounded to 1 decimal place.

So the lateral edge $SA\approx3.6$ cm.
:::

:::exercise Understanding
Remember Pythagoras' theorem. A regular square-based pyramid has base side $10$ cm and height $12$ cm. Find the slant height, the lateral surface area and the volume.

::hint
**Key idea.** $d^2=h^2+OM^2$ with $OM=\dfrac a2$.

**How to start**
1. Find $d$ from the right-angled triangle $SOM$.
2. Use the formulas for $S_{\text{lat}}$ and $V$.

::solution
Let $S.ABCD$ be the regular square-based pyramid with base side $10$ cm and height $SO=12$ cm; $O$ is the centre of the base and $M$ is the midpoint of one base edge.

Slant height. Since $O$ is the centre of the square and $M$ is the midpoint of one edge, $OM=\dfrac{10}{2}=5$ cm. Triangle $SOM$ is right-angled at $O$, so by Pythagoras' theorem
$$d=SM=\sqrt{SO^2+OM^2}=\sqrt{12^2+5^2}=\sqrt{169}=13\ \text{(cm)}.$$

Lateral surface area. Half the perimeter of the base is $p=\dfrac{4\cdot10}{2}=20$ cm, so
$$S_{\text{lat}}=p\cdot d=20\cdot13=260\ \text{(cm}^2\text{)}.$$

Volume. The base area is $10^2=100$ cm², so
$$V=\frac13\cdot10^2\cdot12=400\ \text{(cm}^3\text{)}.$$

So the slant height is $d=13$ cm, the lateral surface area is $S_{\text{lat}}=260$ cm² and the volume is $V=400$ cm³.
:::

### Application

:::exercise Application
A glass block is a regular triangular pyramid with base side $12$ cm and height $5.5$ cm. Coloured paper is stuck on the three sloping faces. Find the area of paper needed and the volume of the block (round the volume to 1 decimal place).

::hint
**Key idea.** Find the slant height from $d^2=h^2+OM^2$ with $OM=\dfrac{a\sqrt3}6$.

**How to start**
1. Find $OM$, then $d$.
2. Find $S_{\text{lat}}$ and $V$.

::solution
Let $S.ABC$ be the glass block, $O$ the centre of the equilateral base $ABC$ of side $12$ cm, and $M$ the midpoint of $BC$; the height is $SO=5.5$ cm. The coloured paper covers the three triangular side faces, so the area of paper needed is the lateral surface area $S_{\text{lat}}$.

The height $AM$ of an equilateral triangle of side $12$ cm is $\dfrac{12\sqrt3}{2}=6\sqrt3$ cm. Since $O$ is the centroid,
$$OM=\frac13AM=2\sqrt3\ \text{(cm)}.$$

Triangle $SOM$ is right-angled at $O$, so by Pythagoras' theorem the slant height is
$$d=SM=\sqrt{SO^2+OM^2}=\sqrt{5.5^2+12}=\sqrt{42.25}=6.5\ \text{(cm)}.$$

Half the perimeter of the base is $p=\dfrac{3\cdot12}{2}=18$ cm, so the area of paper needed is
$$S_{\text{lat}}=p\cdot d=18\cdot6.5=117\ \text{(cm}^2\text{)}.$$

The base area is $\dfrac12\cdot12\cdot6\sqrt3=36\sqrt3$ cm². The volume of the block is
$$V=\frac13\cdot36\sqrt3\cdot5.5=66\sqrt3\approx114.3\ \text{(cm}^3\text{)}.$$

So the area of paper needed is $117$ cm² and the volume of the block is approximately $114.3$ cm³.

**Answer.** $117$ cm²; $\approx114.3$ cm³.
:::

:::exercise Application
The roof of a pavilion is a regular square-based pyramid with base side $6$ m and height $4$ m. Suppose tiling costs $180\,000$ đồng for each square metre of roof. Find the cost of tiling the four sloping faces.

::hint
**Key idea.** The area of the roof is the lateral surface area; find the slant height first.

**How to start**
1. Find $d$ from triangle $SOM$ with $OM=3$.
2. Find $S_{\text{lat}}$, then multiply by the price.

::solution
Let $S.ABCD$ be the regular square-based pyramid forming the roof, $O$ the centre of the square base and $M$ the midpoint of one base edge. Then $SO=4$ m, $OM=\dfrac62=3$ m and $SM=d$ is the slant height. The tiling cost for the four sloping faces is based on the lateral surface area $S_{\text{lat}}$ (m²).

Triangle $SOM$ is right-angled at $O$, so by Pythagoras' theorem
$$d=\sqrt{SO^2+OM^2}=\sqrt{4^2+3^2}=\sqrt{25}=5\ \text{(m)}.$$

Half the perimeter of the base is $p=\dfrac{4\cdot6}{2}=12$ m, so the area of the four faces of the roof is
$$S_{\text{lat}}=p\cdot d=12\cdot5=60\ \text{(m}^2\text{)}.$$

Let $T$ (đồng) be the cost of tiling. Each square metre costs $180\,000$ đồng, so
$$T=60\cdot180\,000=10\,800\,000\ \text{(đồng)}.$$

So the cost of tiling the four sloping faces is $10\,800\,000$ đồng.
:::

:::exercise Application
A funnel is a regular square-based pyramid with its apex pointing down. The top of the funnel is a square of side $30$ cm and the funnel is $40$ cm deep. How many litres of water can the funnel hold? ($1$ litre $=1000$ cm³.)

::hint
**Key idea.** $V=\dfrac13S_{\text{base}}\cdot h$; change cm³ to litres.

**How to start**
1. Find the area of the top of the funnel.
2. Find $V$, then change the unit.

::solution
The funnel is a regular square-based pyramid with its apex pointing down, and its top is a square of side $30$ cm. The depth of the funnel is the height of the pyramid, $40$ cm. The maximum amount of water the funnel can hold equals the volume $V$ (cm³) of the pyramid.

The area of the top of the funnel (the base area) is $30^2=900$ cm².

Applying the volume formula for a pyramid:
$$V=\frac13\cdot900\cdot40=12\,000\ \text{(cm}^3\text{)}.$$

Converting units: $1$ litre $=1000$ cm³, so $12\,000$ cm³ $=12\,000\div1000=12$ litres.

So the funnel can hold at most $12$ litres of water.
:::

### Challenge

:::exercise Challenge
The regular tetrahedron $ABCD$ has edge $6$. Find the height from the vertex $D$ to the plane $(ABC)$ and the volume of the tetrahedron (round to 1 decimal place).

::hint
**Key idea.** a regular tetrahedron is a regular triangular pyramid whose lateral edges equal the base edges; $DO^2=DA^2-OA^2$ with $OA=\dfrac{a\sqrt3}3$.

**How to start**
1. Find $OA$ for the base $ABC$ of side $6$.
2. Find $h=DO$, then $V$.

::solution
Since $ABCD$ is a regular tetrahedron of edge $6$, the face $ABC$ is an equilateral triangle of side $6$ and $DA=DB=DC=6$; hence $D.ABC$ is a regular triangular pyramid. Let $O$ be the centre of the equilateral triangle $ABC$; then $DO\perp(ABC)$ and $h=DO$ is the required height.

We have $OA=\dfrac{6\sqrt3}{3}=2\sqrt3$ (this equals $\dfrac23$ of the height $3\sqrt3$ of the equilateral triangle $ABC$).

Consider triangle $DOA$, right-angled at $O$. By Pythagoras' theorem,
$$h=DO=\sqrt{DA^2-OA^2}=\sqrt{6^2-12}=\sqrt{24}=2\sqrt6\approx4.9.$$

The base area is $\dfrac{\sqrt3}{4}\cdot6^2=9\sqrt3$. The volume of the tetrahedron is
$$V=\frac13\cdot9\sqrt3\cdot2\sqrt6=6\sqrt{18}=18\sqrt2\approx25.5.$$

So the height from $D$ is $h=2\sqrt6\approx4.9$ and the volume of the tetrahedron is $V=18\sqrt2\approx25.5$.
:::

:::exercise Challenge
A regular square-based pyramid has a base edge of 12 cm. Its four triangular faces have a combined area of 240 cm². What is its volume?

::hint
Use the area of one triangular face to find its slant height. How does that differ from the vertical height?

::solution
Each face has area $240/4=60$ cm², so its slant height is $2\cdot60/12=10$ cm. The distance from the centre of the base to the midpoint of an edge is 6 cm. The vertical height is therefore $\sqrt{10^2-6^2}=8$ cm, giving a volume of $\frac13\cdot12^2\cdot8=384$ cm³.
:::

## Keep learning

Revisit the examples and explanations in the lesson this guide is based on.

- [Regular triangular pyramids. Regular square-based pyramids](lesson:regular-triangular-pyramids)

Try the short test at the end of the lesson. For more practice, choose a level below.
