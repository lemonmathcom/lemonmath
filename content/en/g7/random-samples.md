---
title: Random samples and estimating a population (extension)
description: Tell a population from a sample, choose random samples, spot biased ones, estimate with sample proportions and means, and see how estimates vary.
minutes: 30
---

:::goals
- Tell apart the population, the sample and the sample size in a survey.
- Explain why a random sample tends to represent the population, and recognise a biased sample.
- Use a sample proportion or a sample mean to estimate a value for the whole population.
- Understand that different random samples give slightly different estimates, and that larger samples usually give steadier ones.
:::

When someone cooks a big pot of soup, they don't eat the whole pot to find out whether it needs more salt. They stir it well and taste one small spoonful. But if they forget to stir, a spoonful from the top may taste much blander than the salty part that has settled at the bottom. What can one small spoonful tell you about the whole pot, and how should you take it so that you can trust it?

Statistics works in just the same way: instead of asking everyone, we ask a carefully chosen small group and draw conclusions about the whole. This is an extension lesson: the topic is taught in many countries' curricula, including the US, the UK and Singapore, and it follows naturally from [collecting and classifying data](lesson:g7-collecting-classifying-data), which you have already studied.

## Population and sample

Suppose the canteen of a school with $1\,200$ pupils wants to know how many of them will choose a new dish on next week's menu. Asking all $1\,200$ pupils would take a long time. The canteen could ask $60$ pupils instead, and use their answers to estimate for the whole school.

:::definition Population, sample, sample size
- The **population** is the whole group of people or objects we want to find out about.
- A **sample** is a part of the population chosen to collect data from.
- The **sample size** is the number of people or objects in the sample.
:::

In the canteen example, the population is the $1\,200$ pupils of the school, the sample is the $60$ pupils asked, and the sample size is $60$. We use samples for several reasons: the population is too large, asking everyone is too costly, or testing an object destroys it.

:::example Identifying the population, sample and sample size
In each situation, state the population, the sample and the sample size:

a) A farm team wants to know the mean mass of the $5\,000$ mangoes in an orchard, so it picks $40$ mangoes to weigh.

b) A factory wants to know how long the $20\,000$ batteries in a batch last, so it takes $50$ batteries and runs each one until it is flat.

**Solution.** a) The population is the $5\,000$ mangoes in the orchard. The sample is the $40$ mangoes weighed, so the sample size is $40$.

b) The population is the $20\,000$ batteries in the batch. The sample is the $50$ batteries tested, so the sample size is $50$.

In part b), the factory cannot test the whole batch, because every battery that is tested ends up flat and can no longer be sold.

So a) population: $5\,000$ mangoes, sample size $40$; b) population: $20\,000$ batteries, sample size $50$.
:::

## Random samples and biased samples

A sample is only useful if it resembles the population in the feature we care about, just as a spoonful of soup is only trustworthy once the pot has been stirred. The simplest way to "stir" is to let chance decide who is chosen.

:::definition Random, representative and biased samples
- A sample chosen so that **every member of the population has the same chance of being picked** is a **random sample**.
- A sample that reflects the features of the population is a **representative sample**.
- A sample that leans towards one group, so that its results differ from the population, is a **biased sample**.
:::

**Why does a random sample tend to be representative?** When every pupil has the same chance of being chosen, no group is favoured over another. Cyclists, walkers, grade 6 pupils and grade 9 pupils all appear in the sample roughly in proportion to their numbers in the school. A random sample is not guaranteed to match the population exactly, but its results are usually close. That is why we can trust it.

To choose a random sample, we can number every member of the population, then draw lots or let a computer pick numbers at random. This is closely linked to the random experiments you meet in [introduction to probability](lesson:intro-to-probability).

:::example Which method gives a random sample?
A school with $1\,200$ pupils wants to estimate the proportion of pupils who cycle to school. Here are four ways to choose $60$ pupils to ask:

a) Ask the first $60$ pupils to arrive at the bicycle shed.

b) Ask $60$ pupils in one grade 7 class.

c) Number all the pupils from $1$ to $1\,200$, let a computer pick $60$ numbers at random, and ask the pupils with those numbers.

d) Post a survey on the school website and use the first $60$ replies.

Which method gives a random sample? How are the others biased?

**Solution.** For each method, we check whether every pupil has the same chance of being chosen.

a) Only pupils who come to the bicycle shed can be chosen, so almost all $60$ will be cyclists. The sample is strongly biased towards "cycles to school".

b) Only pupils from one class can be chosen. Younger pupils who live nearby or older pupils who live further away may travel differently, so the sample may be biased.

c) Every pupil has a number and the computer picks numbers by chance, so every pupil has the same chance of being chosen. This is a random sample.

d) Only pupils who visit the website and want to reply are included. This is a voluntary sample and may be biased.

So only method c) gives a random sample; methods a), b) and d) may give biased samples.
:::

## Using a sample to estimate for the population

Once we have a random sample, we treat it as a "miniature version" of the population. If $35\%$ of the sample choose the new dish, we estimate that about $35\%$ of the whole school will too.

:::theorem Estimating from a random sample
- **Proportion:** proportion in the population $\approx$ proportion in the sample. Hence
$$\text{number with the feature in the population}\approx\text{sample proportion}\times\text{population size}.$$
- **Mean:** population mean $\approx$ sample mean.
:::

The $\approx$ sign matters here. The result is only an **estimate**, not an exact figure; the last part of this lesson will show you how far off it can be.

:::example How many portions should the canteen prepare?
The canteen of a school with $1\,200$ pupils asks a random sample of $60$ pupils. $21$ of them say they will choose the new dish. Estimate the number of pupils in the whole school who will choose the new dish.

**Solution.** The proportion of the sample choosing the new dish is
$$\frac{21}{60}=0.35=35\%.$$

Since the sample is random, we estimate that the proportion in the whole school is also about $35\%$. Hence the number of pupils choosing the new dish is about
$$0.35\times1\,200=420\ \text{(pupils)}.$$

So about $420$ pupils will choose the new dish; the canteen should prepare about $420$ portions plus a few extra.
:::

When the data are measurements (times, masses, heights), we use the sample mean instead of a proportion.

:::example Daily reading time
To learn about the reading habits of the $1\,200$ pupils in a school, a group of pupils chooses $10$ pupils at random and asks how long each read on one day (in minutes). The results are (made-up data):
$$15,\ 30,\ 0,\ 45,\ 20,\ 25,\ 10,\ 35,\ 20,\ 30.$$

a) Find the mean reading time of the sample.

b) Estimate the mean daily reading time of all the pupils in the school, and the total reading time of the whole school in one day.

**Solution.** a) The total reading time of the $10$ pupils is
$$15+30+0+45+20+25+10+35+20+30=230\ \text{(minutes)}.$$
Hence the sample mean is $230\div10=23$ (minutes).

b) Since the sample is random, we estimate the mean reading time for the whole school to be about $23$ minutes a day. Then the total reading time of the whole school in one day is about
$$23\times1\,200=27\,600\ \text{(minutes)}.$$

So each pupil reads for about $23$ minutes a day on average, and the whole school reads for about $27\,600$ minutes a day.
:::

The idea that "a sample is a miniature population" even lets us count things that seem impossible to count, such as the fish in a pond.

:::example Estimating the number of fish in a pond
A fish farmer wants to know roughly how many fish are in a pond. The farmer catches $50$ fish, marks each one and puts them back. A few days later, once the fish have mixed well, the farmer catches $80$ fish at random and finds that $8$ of them are marked. Estimate the number of fish in the pond.

**Solution.**

*Understand.* There are $50$ marked fish in the pond, but the total number of fish is unknown. The second catch is a random sample of $80$ fish.

*Plan.* The proportion of marked fish in the sample is approximately the proportion of marked fish in the whole pond.

*Solve.* Let $N$ be the number of fish in the pond ($N>0$). The proportion of marked fish in the sample is $\dfrac8{80}=\dfrac1{10}$, and in the whole pond it is $\dfrac{50}N$. We have
$$\frac{50}N\approx\frac1{10},\qquad\text{so}\qquad N\approx50\times10=500.$$

*Look back.* This method only makes sense if the marked fish have mixed evenly with the others and the number of fish hardly changes over those few days. If the second catch had contained only $5$ marked fish out of $80$, the estimate would become $50\times16=800$: a small change in the sample can change the estimate quite a lot.

So there are about $500$ fish in the pond.
:::

## Different samples, slightly different results

If another person also chose $60$ pupils at random, would they get exactly $21$ answers of "new dish"? Almost certainly not. Every random choice produces a new sample, so the estimate changes a little too.

To watch this happen, we used a computer to create an imaginary school of $1\,200$ pupils in which exactly $420$ choose the new dish (these are data made up by Lemonmath, not real data). The computer then drew $5$ random samples of size $60$ and $5$ random samples of size $200$. The table shows how many pupils in each sample chose the new dish, and the estimate for the whole school.

| Sample | Size $60$: number choosing | Estimate for school | Size $200$: number choosing | Estimate for school |
|---|---|---|---|---|
| 1 | $13$ | $260$ | $68$ | $408$ |
| 2 | $16$ | $320$ | $65$ | $390$ |
| 3 | $24$ | $480$ | $72$ | $432$ |
| 4 | $21$ | $420$ | $66$ | $396$ |
| 5 | $21$ | $420$ | $68$ | $408$ |

For samples of size $60$, estimate $=\dfrac{\text{number choosing}}{60}\times1\,200=\text{number choosing}\times20$. For samples of size $200$, estimate $=\text{number choosing}\times6$.

:::example Reading the results of several samples
Use the table above to answer:

a) For samples of size $60$, what is the biggest difference between two estimates? What about samples of size $200$?

b) Which sample size gives steadier estimates? How far from the true value $420$ is the furthest estimate from a sample of size $200$?

**Solution.** a) For size $60$, the largest estimate is $480$ and the smallest is $260$, so the biggest difference is
$$480-260=220\ \text{(pupils)}.$$
For size $200$, the largest estimate is $432$ and the smallest is $390$, so the biggest difference is
$$432-390=42\ \text{(pupils)}.$$

b) Since $42<220$, samples of size $200$ give much steadier estimates. We have $|432-420|=12$, $|390-420|=30$, $|396-420|=24$ and $|408-420|=12$, so the estimates from samples of size $200$ are at most $30$ pupils away from $420$.

So a) the biggest difference is $220$ pupils (size $60$) and $42$ pupils (size $200$); b) size $200$ is steadier, at most $30$ pupils away from $420$.
:::

**Remark.** All of these random samples were chosen "properly", yet they still give slightly different results; that is natural, not a mistake. The larger the sample, the more closely the estimates gather around the true value. So whenever you read a survey result, it is worth asking two questions: was the sample random, and was it large enough?

:::warning Common mistakes
- **Choosing whoever is easiest to ask.** **Incorrect** Asking $60$ pupils at the bicycle shed to estimate the proportion who cycle. **Why?** The sample leans heavily towards one group. **Correction** Choose at random from a list of the whole school.
- **Thinking a big sample cannot be biased.** **Incorrect** Asking $500$ pupils at the bicycle shed must be reliable. **Why?** A biased sample stays biased, however large it is. **Correction** First make the sample random, then make it large enough.
- **Treating an estimate as an exact figure.** **Incorrect** "Exactly $420$ pupils will choose the new dish." **Why?** Another sample might give $390$ or $432$. **Correction** "About $420$ pupils will choose the new dish."
- **Multiplying the proportion by the wrong number.** **Incorrect** $\dfrac{21}{60}\times60=21$ pupils in the whole school. **Why?** We must multiply by the population size. **Correction** $\dfrac{21}{60}\times1\,200=420$.
:::

**Connections.** This lesson follows on from checking whether data are representative in the data-collection lesson, and uses percentages and means again. Choosing at random is closely tied to the probability you are learning; in later years you will learn how to measure how far an estimate might be off.

## Key terms

:::terms
- population | tổng thể
- sample | mẫu
- sample size | cỡ mẫu
- random sample | mẫu ngẫu nhiên
- representative sample | mẫu đại diện
- biased sample | mẫu bị lệch
- estimate | ước lượng
- sample proportion | tỉ lệ trong mẫu
- sample mean | số trung bình của mẫu
:::

## Summary

- The population is the whole group we want to study; a sample is the part chosen; the sample size is the number of members in the sample.
- Random sample: every member has the same chance of being chosen, so the sample tends to represent the population; samples chosen for convenience or by volunteering are easily biased.
- Number with the feature in the population $\approx$ sample proportion $\times$ population size; population mean $\approx$ sample mean.
- Different random samples give slightly different estimates; larger samples usually give steadier estimates.

Back to the pot of soup: stirring well is choosing at random, and a full spoonful tells you more than a single drop. Next time you read a number "according to a survey", you will know what to ask before you believe it.

## Practice

Work through each problem on your own scratch paper first; even a rough attempt makes the walkthrough below click much faster.

:::exercise
To learn about water use in the $2\,500$ households of a ward, ward officials draw lots to choose $100$ households and record how much water each uses in a month. State the population, the sample and the sample size. Why doesn't the ward ask every household?

::hint
**What you need:** the population is the whole group we want to study; the sample is the part chosen; the sample size is the number in the sample.

**Steps:**
1. Identify the group the ward wants information about.
2. Identify the group actually asked and count it.

::solution
The population is the $2\,500$ households in the ward.

The sample is the $100$ households chosen by drawing lots, so the sample size is $100$.

Asking all $2\,500$ households would take a lot of time and effort, while a random sample of $100$ households already gives a fairly good estimate.

So the population is $2\,500$ households, the sample is the $100$ households chosen, and the sample size is $100$.

**Answer.** Population: $2\,500$ households; sample: the $100$ households drawn; sample size: $100$.
:::

:::exercise
A school wants to find out its pupils' favourite sport. Which of these methods gives a random sample? Explain why the others may be biased.

a) Ask $40$ pupils who are playing on the football pitch.

b) Draw $40$ names from a list of the whole school.

c) Ask $40$ pupils in your own class.

d) Pin a survey on the noticeboard and use the first $40$ forms handed in.

::hint
**What you need:** in a random sample, every pupil has the same chance of being chosen.

**Steps:**
1. For each method, ask yourself: which pupils can never be chosen?
2. Does the chosen group lean towards a particular interest?

::solution
a) Only pupils on the football pitch can be chosen, and they are likely to enjoy football. The sample is biased towards football.

b) Every pupil's name is on the list and has the same chance of being drawn. This is a random sample.

c) Only pupils from one class are chosen, and the other classes are left out. The sample may be biased.

d) Only pupils who notice the board and want to reply hand in forms. This voluntary sample may be biased.

So only method b) gives a random sample.

**Answer.** Method b).
:::

:::exercise
A TV channel wants to know what proportion of a city's residents usually travel by bus. A reporter interviews $200$ people waiting at bus stops. Why is this sample biased? Suggest a better way to choose the sample.

::hint
**What you need:** a biased sample leans towards one group, so its results differ from the population.

**Steps:**
1. What do the people waiting at bus stops have in common?
2. How could every resident have the same chance of being chosen?

::solution
People waiting at bus stops are almost all bus users, so the proportion of bus users in the sample will be far higher than in the whole city. The sample is biased.

A better way is to take a list of the households in the city, let a computer choose $200$ households at random, and ask one person in each.

So the sample is biased because it contains only people who are using the bus; choose at random from a list covering the whole city instead.

**Answer.** The sample leans towards bus users; choose at random from a list of the city's households.
:::

:::exercise
Suppose a ward has $2\,500$ households. In a random sample of $100$ households, $36$ have rooftop solar panels. Estimate the number of households in the ward with rooftop solar panels.

::hint
**What you need:** number in the population $\approx$ sample proportion $\times$ population size.

**Steps:**
1. Work out the proportion $\dfrac{36}{100}$.
2. Multiply by $2\,500$.

::solution
The proportion of households in the sample with solar panels is
$$\frac{36}{100}=36\%.$$

Since the sample is random, the number of households in the ward with solar panels is about
$$36\%\times2\,500=\frac{36\times2\,500}{100}=900\ \text{(households)}.$$

So about $900$ households in the ward have rooftop solar panels.

**Answer.** About $900$ households.
:::

:::exercise
A warehouse holds $400$ sacks of rice. An inspector chooses $8$ sacks at random and weighs them (in kg):
$$9.8,\ 10.1,\ 9.9,\ 9.9,\ 10.2,\ 9.7,\ 10.0,\ 10.0.$$

a) Find the mean mass of a sack in the sample.

b) Estimate the total mass of rice in the warehouse.

::hint
**What you need:** population mean $\approx$ sample mean; total $\approx$ mean $\times$ number of items.

**Steps:**
1. Add the $8$ masses and divide by $8$.
2. Multiply the result by $400$.

::solution
a) The total mass of the $8$ sacks in the sample is
$$9.8+10.1+9.9+9.9+10.2+9.7+10.0+10.0=79.6\ \text{(kg)}.$$
Hence the mean mass of a sack is $79.6\div8=9.95$ (kg).

b) Since the sample is random, we estimate that the sacks in the warehouse have a mean mass of about $9.95$ kg. Then the total mass of rice in the warehouse is about
$$9.95\times400=3\,980\ \text{(kg)}.$$

So a) the mean mass is $9.95$ kg per sack; b) the warehouse holds about $3\,980$ kg of rice.

**Answer.** a) $9.95$ kg; b) about $3\,980$ kg.
:::

:::exercise
To estimate the number of fish in a lake, $120$ fish are caught, marked and released. A week later, $150$ fish are caught at random and $12$ of them are marked. Estimate the number of fish in the lake.

::hint
**What you need:** proportion of marked fish in the sample $\approx$ proportion of marked fish in the whole lake.

**Steps:**
1. Let $N$ be the number of fish in the lake and write $\dfrac{120}N\approx\dfrac{12}{150}$.
2. Simplify $\dfrac{12}{150}$, then find $N$.

::solution
Let $N$ be the number of fish in the lake ($N>0$). The proportion of marked fish in the sample is
$$\frac{12}{150}=\frac2{25}.$$

We have $\dfrac{120}N\approx\dfrac2{25}$, so
$$N\approx\frac{120\times25}2=1\,500.$$

So there are about $1\,500$ fish in the lake.

**Answer.** About $1\,500$ fish.
:::

:::exercise
A school of $600$ pupils is electing a club president from three candidates, A, B and C. Before the vote, the organisers ask $50$ pupils chosen at random: $22$ choose A, $18$ choose B and $10$ choose C.

a) Estimate the number of votes each candidate will receive.

b) Can we say for certain that A will win? Why?

::hint
**What you need:** number of votes $\approx$ sample proportion $\times 600$; different random samples give slightly different results.

**Steps:**
1. Each pupil in the sample "stands for" $600\div50=12$ pupils.
2. Compare the gap between A and B with how much results can vary between samples.

::solution
a) Each pupil in the sample corresponds to $600\div50=12$ pupils in the school. Hence the estimated votes are:

- A: $22\times12=264$ votes;
- B: $18\times12=216$ votes;
- C: $10\times12=120$ votes.

b) According to the sample, A is ahead, so A is likely to win. However, in the sample A is only $4$ votes ahead of B, and another random sample could differ by a few votes, so we cannot be certain.

So a) A about $264$, B about $216$, C about $120$ votes; b) A is likely to win, but it is not certain.

**Answer.** a) $264$; $216$; $120$; b) no, it is not certain.
:::

:::exercise
A shipment contains $2\,000$ light bulbs. Four pupils each choose $40$ bulbs at random to test (no bulb is chosen twice), and they find $2$, $3$, $1$ and $2$ faulty bulbs respectively.

a) From each pupil's sample, estimate the number of faulty bulbs in the whole shipment.

b) If the four samples are combined into one sample of size $160$, what is the estimate?

::hint
**What you need:** number of faulty bulbs $\approx$ faulty proportion in the sample $\times 2\,000$.

**Steps:**
1. In a sample of $40$, each faulty bulb stands for $2\,000\div40=50$ bulbs.
2. Combine the samples: count all the faulty bulbs and divide by $160$.

::solution
a) Each bulb in a sample of $40$ corresponds to $2\,000\div40=50$ bulbs in the shipment. Hence the estimates are
$$2\times50=100;\quad 3\times50=150;\quad 1\times50=50;\quad 2\times50=100.$$

b) Combining the four samples, there are $2+3+1+2=8$ faulty bulbs out of $160$. The faulty proportion is $\dfrac8{160}=5\%$, so the number of faulty bulbs in the shipment is about
$$5\%\times2\,000=100\ \text{(bulbs)}.$$

The estimates in part a) range from $50$ to $150$, while the larger combined sample gives a more reliable estimate.

So a) $100$; $150$; $50$; $100$ bulbs; b) about $100$ bulbs.

**Answer.** a) $100$; $150$; $50$; $100$; b) about $100$ bulbs.
:::

:::exercise
Using the sample from the club election ($22$ pupils chose A, $18$ chose B and $10$ chose C, out of $50$), find the percentage for each candidate and the angle at the centre of each sector of a pie chart (see [collecting and classifying data](lesson:g7-collecting-classifying-data) again).

::hint
**What you need:** angle at the centre $=$ percentage $\times360^\circ$.

**Steps:**
1. Write $\dfrac{22}{50}$, $\dfrac{18}{50}$ and $\dfrac{10}{50}$ as percentages.
2. Multiply each by $360^\circ$, then check that the angles add up to $360^\circ$.

::solution
The percentage for each candidate is
$$\frac{22}{50}=44\%,\qquad \frac{18}{50}=36\%,\qquad \frac{10}{50}=20\%.$$

The corresponding angles at the centre are
$$44\%\times360^\circ=158.4^\circ,\qquad 36\%\times360^\circ=129.6^\circ,\qquad 20\%\times360^\circ=72^\circ.$$

Check: $158.4^\circ+129.6^\circ+72^\circ=360^\circ$.

So A: $44\%$, angle $158.4^\circ$; B: $36\%$, angle $129.6^\circ$; C: $20\%$, angle $72^\circ$.

**Answer.** A: $44\%$, $158.4^\circ$; B: $36\%$, $129.6^\circ$; C: $20\%$, $72^\circ$.
:::

:::exercise Challenge
To estimate the number of letters in a $300$-page book with about $250$ words on each page, Minh chooses $20$ words at random and counts the letters in each (made-up data):
$$3,\ 5,\ 2,\ 7,\ 4,\ 6,\ 1,\ 4,\ 5,\ 3,\ 8,\ 4,\ 2,\ 6,\ 5,\ 3,\ 7,\ 4,\ 6,\ 5.$$

a) Find the mean number of letters per word in the sample.

b) Estimate the total number of letters in the book.

c) Hà also chooses $20$ other words at random and finds a mean of $4.8$ letters per word. By how many letters does Hà's estimate differ from Minh's? What could they do to get a more reliable estimate?

::hint
**What you need:** population mean $\approx$ sample mean; larger samples usually give steadier estimates.

**Steps:**
1. Add the $20$ numbers and divide by $20$.
2. The book has $300\times250$ words.
3. Multiply the number of words by each mean, then subtract the two results.

::solution
a) The $20$ words have $90$ letters in total, so the mean number of letters per word is $90\div20=4.5$.

b) The book has about $300\times250=75\,000$ words. Hence the total number of letters is about
$$4.5\times75\,000=337\,500\ \text{(letters)}.$$

c) From Hà's sample, the total is about $4.8\times75\,000=360\,000$ letters. The two estimates differ by
$$360\,000-337\,500=22\,500\ \text{(letters)}.$$
Two different random samples give slightly different estimates. To get a more reliable estimate, they could combine their samples into one sample of $40$ words, or choose even more words.

So a) $4.5$ letters; b) about $337\,500$ letters; c) the estimates differ by $22\,500$ letters, so they should combine their samples or use a larger sample.

**Answer.** a) $4.5$; b) about $337\,500$; c) $22\,500$ letters.
:::

## Mini test

:::quiz
::mc NB
A school has $1\,000$ pupils. A random sample of $80$ pupils is surveyed. The sample size is
A. $1\,000$.
B. $80$.
C. $920$.
D. $1\,080$.
::key B
The sample size is the number of members chosen to collect data from, that is $80$. A is the population size; C and D come from a subtraction and an addition that have no meaning here.

::mc TH
Which method gives a random sample of $50$ pupils from a school?
A. Ask the $50$ pupils who arrive at school earliest.
B. Ask $50$ members of the English club.
C. Use the first $50$ replies to an online survey.
D. Let a computer choose $50$ pupil numbers at random from a list of the whole school.
::key D
Only in D does every pupil have the same chance of being chosen. A leans towards pupils who live nearby or arrive early, B leans towards one club, and C is a voluntary sample.

::mc TH
In a random sample of $40$ of the $800$ pupils in a school, $10$ wear glasses. The estimated number of pupils in the school who wear glasses is
A. $200$.
B. $10$.
C. $25$.
D. $320$.
::key A
The sample proportion is $\dfrac{10}{40}=25\%$, so the school has about $25\%\times800=200$ such pupils. B is the number in the sample, C is the percentage rather than a number of pupils, and D wrongly uses $40\%\times800$.

::mc TH
Two pupils each choose $60$ pupils of a school at random; one finds that $35\%$ like swimming, the other finds $40\%$. Which statement is correct?
A. One of them must have made a mistake.
B. The sample proportion always equals the population proportion exactly.
C. Different random samples usually give slightly different estimates.
D. The larger percentage is the correct one.
::key C
Each random choice gives a different sample, so results vary a little; that does not mean anyone made a mistake. B and D treat an estimate as an exact figure.

::tf NB TH TH NB
From a batch of $2\,000$ apples, $50$ apples are chosen at random and $4$ of them are bruised. Decide whether each statement is true or false.
a) The population is the $50$ apples chosen.
b) The proportion of bruised apples in the sample is $8\%$.
c) We can estimate that the batch contains about $160$ bruised apples.
d) The batch certainly contains exactly $160$ bruised apples.
::key F T T F
a) False: the population is the whole batch of $2\,000$ apples; the $50$ apples are the sample. b) True: $\dfrac4{50}=8\%$. c) True: $8\%\times2\,000=160$. d) False: this is only an estimate, and another sample might give a different number.

::sa TH
A neighbourhood has $1\,500$ households. In a random sample of $25$ households, $6$ keep a cat. Estimate the number of households in the neighbourhood that keep a cat.
::key 360
The sample proportion is $\dfrac6{25}=24\%$, so about $24\%\times1\,500=360$ households keep a cat.

::sa VD
A jar holds $600$ beads of many colours. Mai shakes it well and draws $30$ beads at random, $7$ of which are red. Estimate the number of red beads in the jar.
::key 140
The proportion of red beads in the sample is $\dfrac7{30}$, so the jar has about $\dfrac7{30}\times600=140$ red beads. Shaking the jar is just like stirring the soup before tasting it.
:::
