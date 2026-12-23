# Lemonmath lesson writing spec

Read this whole file before writing. It is the contract between the lesson files and the website builder.
(Tiếng Việt: file này là "hợp đồng" giữa bài học và công cụ dựng website. Đọc hết trước khi viết.)

## 1. What you are writing

One lesson = **two files with the same lesson id**: an English file and a Vietnamese file.

```
content/en/g<N>/<lesson-id>.md
content/vi/g<N>/<lesson-id>.md
(<N> is the grade number: g10, g11 or g12)
```

Audience: Vietnamese students in grade <N> (age 15–18; grade 10 = 15–16, grade 11 = 16–17, grade 12 = 17–18), and English-speaking learners following the same course.
Curriculum: Vietnam's 2018 general education programme, Mathematics <N> (grade 10, 11 or 12), topics and order as in the *Kết nối tri thức* textbook.
Lesson ids, titles and chapters are fixed by `data/curriculum.json`. Do not rename them.

**The text must be original.** Do not copy sentences, problems or figures from any textbook or website. Teach the same topics in your own words, with your own examples and numbers.

### Teaching style
- Friendly, clear, step by step. Short paragraphs. Talk to the student ("you").
- Order inside a lesson: a picture or a small real-life example → the idea in plain words → the formal definition/rule → worked examples (easy → harder) → common mistakes → practice.
- Every worked example shows **every step** of the solution with a short reason for each step (see section 2b for the exact layout).
- Length: see section 2b (depends on the grade), **at least 3 worked examples** (4–6 preferred), **8 to 10 exercises** in `:::exercise` boxes, each with hints and a full solution.
- Use real contexts when natural (phone plans, football scores, school canteen), but keep the maths primary.

## 2. File format

```
---
title: Short lesson title in this file's language
description: One sentence, at most 155 characters, saying what the student learns.
minutes: 15
---
```
`minutes` = estimated reading + working time. The title must be the lesson title from `data/curriculum.json` for that language (you may improve the wording slightly but keep the meaning).

Then Markdown. **Do not write `# Title`** (the page adds it). Use `##` for main sections (4–7 of them) and `###` for sub-sections. Standard Markdown: **bold**, *italic*, lists, tables. Never use raw HTML.

### Required skeleton (same in both languages)

```
:::goals
- Goal 1 ...
- Goal 2 ...
- Goal 3 ...
:::

Opening paragraph(s): a hook, why this matters.

## First idea
...
:::definition Name of the definition
...
:::

:::example Title of the example
Problem statement.

**Solution.**
Step 1 ...
:::

:::warning Common mistake
...
:::

## Key terms
:::terms
- statement | mệnh đề
:::

## Summary
- bullet recap (3–6 bullets)

## Practice
Each exercise comes with what you need and hints; open the solution after trying.

:::exercise
Easy problem.

::hint
**What you need:** ...

**Steps:**
1. ...

::solution
Short worked solution ...

**Answer.** ...
:::

(... one :::exercise box per exercise, 8–10 in total ...)

:::exercise Challenge
...
:::
```

Rules for the skeleton:
- `:::goals` first. `:::terms` once per lesson, near the end, **6–12 pairs**. `## Practice` last. `## Summary` just before it.
- In the Vietnamese file use the headings `## Tóm tắt`, `## Luyện tập`, `## Thuật ngữ`. In English: `## Summary`, `## Practice`, `## Key terms`.
- Practice: one `:::exercise` box per exercise, each with `::hint` and `::solution` parts (see section 2b). The old `:::practice` + `:::solution` lists still build but are no longer used for new lessons.
- Box types you may use: `goals`, `definition`, `theorem`, `example`, `note`, `tip`, `warning`, `practice`, `solution`, `exercise`, `terms`, `graph`, `diagram`.
- A box title goes after the type on the opening line: `:::definition Negation of a statement`.
- **Boxes cannot be nested.** Never put a `:::` box inside another box. Close each box with a line that is just `:::`.
- Worked solutions of examples are written **inside** the `:::example` box (visible), after a bold "**Solution.**" / "**Lời giải.**".
- Inside boxes you can use lists, bold and maths normally. Leave a blank line before and after every `:::` line.

### `:::terms`
One pair per line, `first-language term | other-language term`:
- In the English file: `English term | Vietnamese term`
- In the Vietnamese file: `Vietnamese term | English term`
Same terms, same order in both files.

## 2b. Writing standard (decided November 2026, applies to every grade)

Full discussion: the Lemonmath document "Tiêu chuẩn nội dung và cách viết lời giải". The model lesson is `content/*/g10/sign-of-quadratic.md` (its practice section is in the final format).

**Voice.** Explanations use "ta" (we); speak to the reader as "bạn" (you). Grades 1–5 speak to the child as "em". English files use British spelling (factorise, metres). Short sentences, one idea each, at most 3 sentences per paragraph. Never write "dễ thấy", "hiển nhiên", "ta suy ra ngay" / "clearly", "obviously": give the reason instead. No emoji.

**Scope.** Follow the GDPT 2018 programme only. Do not include problem types that left the programme, in particular **problems with a parameter m** ("tìm m để…"). A parametric equation of a line is fine (it is in the programme).

**Lesson order.** goals → opening situation with real numbers ending in a question → a small worked exploration (numbers or a picture) BEFORE the definition box → definition/theorem → "why is it true" in a few lines for the main theorem → 4–6 worked examples, easy to hard, with a one-sentence bridge between them → common mistakes (wrong working, why it is wrong, the right way) → summary written like a notebook page → key terms → practice.

**Worked examples (compact style).**
```
:::example Title
Problem statement.

**Lời giải.** One sentence giving the idea: which tool and why ("Hệ số của x² dương nên tam thức không âm với mọi x khi và chỉ khi Δ ≤ 0:").

$$ the computation, one transformation per line (use aligned for chains) $$

Vậy … (full-sentence conclusion with symbols; units for real-life problems).
:::
```
- Each step that is not routine gets a short lead-in sentence BEFORE the formula, ending with a colon ("Chuyển 15 sang vế trái rồi chia cho −5 (đổi chiều):").
- A rule that is easy to get wrong is explained where it is used (with a small numeric example the first time it appears).
- Add a one-line **Kiểm tra.** / **Check.** only when it teaches something (a boundary value, a sign check, units).
- Only for hard or many-data examples use the four labelled steps *Hiểu đề / Tìm cách giải / Giải / Nhìn lại* (EN *Understand / Plan / Solve / Look back*), 1–2 sentences each.

**Practice: one `:::exercise` box per exercise** (replaces the old `:::practice` + `:::solution` pair). The website numbers them, shows the knowledge and hints, and hides the solution behind a "Xem lời giải" button; the printable sheet takes statements and hints from the same boxes.
```
:::exercise
Giải $x^2-4x+3>0$.

::hint
**Kiến thức:** the fact, formula or rule needed (one or two lines).

**Gợi ý các bước:**
1. first move
2. second move

::solution
Full worked solution, written out as in the textbook: see section 2e (NOT a compressed one-liner).

**Đáp số.** $S=(-\infty; 1)\cup(3; +\infty)$.
:::
```
- English labels: `**What you need:**`, `**Steps:**`, `**Answer.**`.
- Write `:::exercise Thử thách` / `:::exercise Challenge` for the hardest ones.
- 8–10 exercises: about 4 basic, 3–4 applied (at least one real-life), 1–2 challenge, and 1–2 that revisit an earlier lesson.
- Grades 10–12: include at least one exercise in each exam style of the graduation exam, written by us: a **true/false** item (a statement followed by four claims a) b) c) d), each judged Đúng/Sai with a reason in the solution) and a **short-answer** item (the answer is a single number, rounded as asked).
- Grade 9: at least one exercise in the style of the grade-10 entrance exam (several linked parts a, b, c).

**Mini test at the end of every lesson (required).** After the practice section, add `## Kiểm tra mini` / `## Mini test` with ONE `:::quiz` box in the format of the current graduation exam (smaller): **4 multiple-choice** questions (`::mc`, options `A.`–`D.` each on its own line), **1 true/false** question (`::tf`, a stem then claims `a)`–`d)`), **2 short-answer** questions (`::sa`, the answer is ONE number that fits in 4 boxes: at most 4 characters including the minus sign and the decimal comma, e.g. `12`, `-3`, `0,25`, `2,5`; say how to round). Each question ends with `::key` and the key on the same line (`::key B`, `::key Đ S Đ S` (EN `::key T F T F`), `::key 2,5` (EN `::key 2.5`)), followed by a 1–2 sentence explanation. Distractors must be the answers of real mistakes (wrong sign, forgot to exclude a value, wrong formula), never random. The LAST question of the mini test (and of `:::quiz kids`) is a light, fun real-life `::sa` that needs the idea of the lesson, and at least one worked example is a real-life one (23 Dec 2026). The website marks it like the exam (0.25 / 0.1–1 / 0.5) and the printed sheet gets answer boxes. Grades 1–5 use the same three parts with easy wording. Example:
```
## Kiểm tra mini

:::quiz
::mc
Tập nghiệm của bất phương trình $x^2+2x+3\le 0$ là
A. $\mathbb{R}$.
B. $\varnothing$.
C. $\{-1\}$.
D. $[-3; 1]$.
::key B
$\Delta'=1-3=-2<0$ và $a=1>0$, nên tam thức luôn dương.

::tf
Cho tam thức $f(x)=-x^2+2x+3$.
a) ...
b) ...
c) ...
d) ...
::key Đ Đ S Đ
a) Đúng: ... b) ... c) ... d) ...

::sa
Có bao nhiêu số nguyên $x$ thoả mãn $x^2-5x-6<0$?
::key 6
Hai nghiệm là $-1$ và $6$ ...
:::
```

**English terminology.** Use the standard British terms in `_templates/GLOSSARY.md` (e.g. "quadratic expression", "the cosine rule", "gradient", "scalar product", "table of variations", "turning point"). Never translate word by word.

**Lengths per language.** Grades 1–5: 600–1,200 words, very short sentences, pictures, few symbols; hints follow "Đề cho biết gì? Hỏi gì? Làm thế nào? Thử lại." Grades 6–9: 1,400–2,200 words. Grades 10–12: 1,800–3,000 words.

**Originality.** Every problem, number, situation and figure is our own. Reference books and exam collections may be read to learn which problem types and difficulty levels matter, never copied or closely paraphrased.

## 2c. Văn phong SGK Kết nối tri thức và văn phong đề thi (decided by the teacher, November 2026, overrides anything above that conflicts)

**Lời giải (examples, exercise solutions, quiz explanations) follow the KNTT textbook voice.**
- Label: `**Lời giải.**` (EN `**Solution.**`). No "Ý tưởng:" label; the first sentence simply says what we do, as KNTT does: "Ta có …", "Theo định lí Pythagore, ta có …", "Áp dụng hệ thức … cho tam giác vuông ABC, ta được …", "Điều kiện xác định: …".
- Linking words as in KNTT: "Ta có", "Do đó", "Suy ra", "Từ (1) và (2) suy ra", "Thay … vào …, ta được", "Ta thấy", "Vì … nên …". One step per line; a reason is given with "vì" / "(do …)", not with a separate paragraph.
- Geometry: "Xét tam giác ABC vuông tại A, ta có …"; state the reason of each statement in brackets ("(hai góc so le trong)", "(tính chất tiếp tuyến)").
- Equations/systems: "Vậy phương trình có hai nghiệm $x=1$, $x=3$." / "Vậy hệ phương trình có nghiệm duy nhất $(x; y) = (2; -1)$." / "Vậy tập nghiệm của bất phương trình là …". Word problems: "Gọi … là … ($x>0$, đơn vị: …). … Vậy …", with "Theo đề bài ta có phương trình …" and a check against the condition ("thoả mãn điều kiện").
- End with "Vậy …" and the answer; no extra commentary after it. Exercise solutions (`::solution`) then add the one-line answer `**Đáp số.** …` / `**Answer.** …` so students can check quickly.
- English mirrors the same structure with standard British phrasing ("We have …", "Hence …", "So …", "Substituting … into …, we get …", "Let $x$ be … ($x>0$)").

- TF answer patterns: vary them across lessons. Claim a) must not always be true: in about a third of TF items make a) false (state a common misconception as the claim); use all-true or all-false patterns occasionally; never let one pattern (e.g. Đ Đ S Đ) dominate a grade.
- MC answer letters: the website does not shuffle options, so spread the correct letters over A–D (in a 4-item mini test no letter more than twice; in a 12-item paper no letter more than 5 times). check.js enforces this.

**Problem statements follow KNTT and the exam wording.**
- Exercises use the textbook verbs: "Tính …", "Giải phương trình …", "Giải hệ phương trình sau:", "Rút gọn biểu thức …", "Chứng minh rằng …", "Tìm … ", "Cho tam giác ABC vuông tại A, có …. Tính …". Real-life exercises: a short situation in plain sentences, then the question; KNTT-style headings "Luyện tập" / "Vận dụng" may appear in example titles.
- Grades 10–12 quiz items and practice papers copy the style of the Ministry's graduation exam (đề minh hoạ / đề chính thức from 2025):
  - MC: "Cho hàm số $y=f(x)$ có bảng biến thiên như sau: … Hàm số đã cho đồng biến trên khoảng nào dưới đây?", "Trong không gian $Oxyz$, cho mặt phẳng $(P): …$. Vectơ nào dưới đây là một vectơ pháp tuyến của $(P)$?", "Nguyên hàm của hàm số $f(x)=…$ là", "Tập nghiệm của bất phương trình … là".
  - TF: a stem "Cho hàm số …" / a real-life situation, then "Xét tính đúng sai của các mệnh đề sau:" (the website adds the a)–d) claims), each claim a complete statement ("a) Hàm số đã cho đồng biến trên khoảng $(1; +\infty)$.").
  - SA: a context then a precise question ending with the rounding instruction: "(làm tròn kết quả đến hàng phần mười)", "(kết quả làm tròn đến hàng phần trăm)".
  - EN translations keep the same structure in natural exam English ("Which of the following intervals …?", "Decide whether each statement is true or false.", "(give your answer to 1 decimal place)").
- Grade 9: exercises and the entrance-exam items use the style of the provincial grade-10 entrance exams ("Bài 1. (1,5 điểm) a) Giải phương trình … b) Giải hệ phương trình …", "Cho biểu thức $P = …$ với $x\geq 0$, $x\neq 1$. a) Rút gọn $P$. b) Tính giá trị của $P$ khi $x=…$").
- Grades 1–5: the wording of KNTT primary books ("Số?", "Tính nhẩm", "Đặt tính rồi tính", "Bài giải … Đáp số: …"), with "Bài giải" and "Đáp số" in primary word problems.

## 2d. Tinh thần của toàn bộ nội dung (decided by the teacher, November 2026; applies to every lesson, overrides earlier "keep it short" advice where they conflict)

Write as a devoted, deeply knowledgeable teacher who cares about each student's growth in mathematical competence.

**Purpose of every lesson: develop thinking.** Each lesson must visibly train
- *tư duy và lập luận toán học* (reasoning): ask "vì sao?", give the reason behind each rule, show how a result follows from what the student already knows;
- *giải quyết vấn đề* (problem solving): at least one example walks through Hiểu đề → Tìm cách giải → Giải → Nhìn lại, and the "Nhìn lại" step asks a real question (Có cách khác không? Kết quả có hợp lí không? Nếu thay đổi dữ kiện thì sao?);
- *tư duy hệ thống* (systems thinking): show where the idea sits in the bigger picture: what it builds on, what it prepares for, how it links to other topics (a short "Kết nối" paragraph or a small concept map in words), and in real-life problems how several quantities depend on each other.

**Lời dẫn (opening) and explanations of concepts: warm, enthusiastic, insightful.** The opening tells a meaningful story or situation and makes the student *want* to find the answer; concept explanations go beyond the definition: where the idea came from, why it is natural, what it means intuitively (a picture, a concrete case), what it is NOT (a contrasting example). Allowed to be longer than before (a rich opening of 1–2 short paragraphs; a "Vì sao?" / "Hiểu sâu hơn" paragraph after the main definition), but every sentence must teach something: no empty praise, no clichés, no exclamation-mark enthusiasm. Solutions themselves stay in the KNTT voice of 2c (clear, step by step), followed where useful by one sentence of insight ("Nhận xét." / "Remark.") that generalises or connects.

**Real-life mathematics with real meaning.** Each lesson has at least 2 real-life problems (examples or exercises) and grades 10–12 at least 3, drawn from contexts that matter to Vietnamese students and their families: personal finance (savings, interest, instalments, electricity and water bills with tiered prices), health and sport, transport and traffic safety, construction and measurement, agriculture and fisheries, environment and climate (rainfall, sea level, waste, energy), science and technology, data in the news. The mathematics must be the natural tool for a decision or an explanation, not decoration, and the numbers must be realistic.

**Reliability of facts and evidence.** Any real-world fact, statistic, historical note or formula from science (e.g. electricity price tiers, speed limits, population, a physics law, who discovered a theorem and when) must be correct and verifiable in an authoritative source: Vietnamese government or ministry sites (.gov.vn, Tổng cục Thống kê/GSO, EVN tariffs, Bộ GD&ĐT), KNTT textbooks, UN/WHO/World Bank, encyclopaedias (Britannica), MacTutor History of Mathematics (St Andrews) for history of mathematics, peer-reviewed research. If you cannot verify a figure, do not state it as fact: present it as a made-up but realistic scenario ("Giả sử …", "Một cửa hàng …"). Never invent statistics, quotes or historical claims. When a real figure is used, add the source briefly in the text or a note (e.g. "(theo Tổng cục Thống kê, 2024)").

## 2e. Trình bày đề bài và lời giải chi tiết như sách giáo khoa (decided by the teacher, 11 November 2026; overrides "compact solution, 2–5 lines" above)

Every worked example AND every exercise solution is written out the way a Vietnamese textbook (and a full-mark exam script) presents it. A student must be able to copy the layout into their notebook. The model lesson is `content/*/g10/events-classical-probability.md`.

**Problem statements (examples and exercises).**
- One situation, then the task with a textbook verb ("Tính …", "Giải phương trình …", "Chứng minh rằng …", "Tìm …").
- Several parts: each part on its own line as `a) …`, `b) …` (never "(a) …; (b) …" inside a sentence). End the lead-in with a colon: "Tính xác suất của mỗi biến cố sau:".
- Name the objects the solution will use (events $A$, $B$; points; functions) already in the statement, as the textbook does: `a) $A$: "Tổng số chấm bằng $8$";`.
- True/false items: "Xét tính đúng sai của các mệnh đề sau:" (EN "Decide whether each statement is true or false.").
- The website numbers examples (Ví dụ 1, Ví dụ 2, …) and exercises (Bài 1, …) by itself: do not type the numbers.

**Solutions: the fixed skeleton.** Each of these is its own short paragraph (a blank line between them):
1. *Set-up*: what is given / what we call things: "Điều kiện xác định: …", "Gọi $x$ (m) là … ($x>0$).", "Gọi $A$ là biến cố "…".", "Không gian mẫu là …, nên $n(\Omega)=…$", "Xét tam giác $ABC$ vuông tại $A$, ta có …".
2. *Steps*, one per line, each introduced by a linking phrase and carrying its reason: "Ta có …", "Theo định lí …, ta có …", "Thay … vào …, ta được …", "Suy ra …", "Do đó …", "Vì … nên …", "(thoả mãn điều kiện)". Long computations go in display maths `$$…$$`, one transformation per line (use `aligned`).
3. *Parts*: `a)`, `b)` … each start a new paragraph and each reach their own result.
4. *Conclusion*: a full sentence starting with "Vậy …" that answers the question in words with units ("Vậy phương trình có nghiệm $x=8$.", "Vậy xác suất để … là $\dfrac13$.").
5. In `::solution` only: the last line `**Đáp số.** …` / `**Answer.** …`.

Never: a bare chain of formulas with no words; several parts run together in one paragraph; "dễ thấy"; skipping the condition check of an equation with a denominator or a square root; skipping the definition of the unknown in a word problem.

Minimum: basic exercises 3–5 lines, applied ones 5–8 lines, challenge ones as long as needed. Grades 1–5 use the primary layout: "Bài giải" → a sentence stating what is computed → the calculation → "Đáp số: …".

Before (too brief) → after (required):
```
::solution
$3(x+2)=5(x-2)\iff 2x=16\iff x=8$ (thoả mãn điều kiện).
```
```
::solution
Điều kiện xác định: $x\neq2$ và $x\neq-2$.

Quy đồng mẫu hai vế rồi khử mẫu, ta được
$$3(x+2)=5(x-2).$$

Suy ra $3x+6=5x-10$, hay $2x=16$, tức là $x=8$.

Ta thấy $x=8$ thoả mãn điều kiện xác định.

Vậy phương trình đã cho có nghiệm $x=8$.

**Đáp số.** $x=8$.
```

Check: `python3 tools/qa/style-audit.py --list` shows, per lesson, how many exercise solutions are still too brief or lack the "Vậy" conclusion.

## 2f. Giọng văn Lemonmath: một người thầy tâm huyết nói chuyện với học trò (decided by the teacher, 12 November 2026)

Applies to everything that is not maths: lesson openings, explanations, transitions between sections, the text inside tip/mistake/summary boxes, chapter and grade blurbs, and the site pages. Exercise solutions keep the textbook layout of 2e; worked examples keep their steps but may get a warmer lead-in line.

**Who is speaking.** A devoted, experienced teacher sitting next to one student. Plain, warm, unhurried; never a brochure, never a robot. Vietnamese: "em" for grades 1–5, "bạn" from grade 6; "ta"/"chúng ta" when doing maths together. English: "you" and "we", plain British English.

**What it sounds like.**
1. *Start from something real and a question.* Open with a small scene the student has lived (a queue, a bill, a shadow, a game), then ask the question the lesson will answer. One short paragraph.
2. *Say why it matters, in one honest sentence.* Not "Bài này giúp em…" but what the idea lets you do that you could not do before.
3. *Explain the reason before the rule.* Let the pattern appear from a small example, name it, then state the rule. When a step is not obvious, say why it works ("Vì sao lại chia cho 2? Vì mỗi cặp đã được đếm hai lần.").
4. *Short sentences, everyday words.* One idea per sentence. Introduce a technical word after the idea is understood, and say it once in plain words.
5. *Name the hard spot kindly.* "Chỗ này nhiều bạn hay nhầm…", "Đừng lo nếu lần đầu thấy lạ…". Encourage effort and method, briefly and sincerely.
6. *Close the loop.* The ending recalls the opening question and leaves one thing to remember, plus a gentle nudge to practise.

**Avoid (these make text sound machine-written).**
- Stock openers and transitions: "Trong bài học này, chúng ta sẽ…", "Hãy cùng khám phá…", "Bài này giúp em…", "Tiếp theo, …", "Như vậy, có thể thấy rằng…"; EN "In this lesson we will…", "Let's dive in", "It is important to note that…".
- Empty praise and hype: "tuyệt vời", "siêu dễ", "bí kíp", exclamation marks in a row, emoji.
- Lists where a sentence would do; bold on every other phrase; three adjectives in a row; rhetorical triplets.
- Lecturing or talking down: "Rõ ràng là…", "Dễ thấy…", "Ai cũng biết…".
- First-person anecdotes that are not true ("Hồi nhỏ thầy…"): the warmth comes from how we explain, not from invented stories.

**Never change** while rewriting the voice: formulas, numbers, data, problem statements, answers, the order and kind of boxes (:::goals, :::example, :::exercise, ::hint, ::solution, :::quiz…), links (lesson:…, grade:…), figure markup, the key-terms table. The English and Vietnamese versions say the same things.

Before → after (Vietnamese, grade 10):
> Robot chỉ cần một **điểm xuất phát** và một **hướng đi** là vạch ra cả một đường thẳng. Bài này biến ý tưởng đó thành phương trình.

> Thử nghĩ xem: chỉ cần biết robot xuất phát ở đâu và mỗi giây nó đi về hướng nào, ta đã đoán được nó sẽ đi qua những chỗ nào trên sàn. Một điểm và một hướng là đủ để vẽ nên cả một đường thẳng. Phần tiếp theo, ta sẽ viết điều đó thành phương trình, để không cần vẽ mà vẫn trả lời được câu hỏi về robot.

Before → after (English, grade 3):
> You could add $8+8+8$, but with many spiders adding is slow. This lesson helps you work it out quickly with the 8 times table.

> You could add $8+8+8$, and that works. But what if there were ten spiders, or twenty? Adding would take a long time. The 8 times table is a shortcut: once you know it, the answer comes straight away.

Progress of the rewrite is tracked in `giao-viec/GIONG-VAN.md`.

## 3. Mathematics (KaTeX)

- Inline: `$x^2+1$`. Display: `$$ ... $$` on its own lines. Only KaTeX-supported LaTeX (`\dfrac`, `\sqrt`, `\vec{u}`, `\overrightarrow{AB}`, `\widehat{ABC}`, `\begin{cases}`, `\begin{aligned}`, `\mathbb{R}`, `\in`, `\subset`, `\cup`, `\cap`, `\Rightarrow`, `\Leftrightarrow`, `\forall`, `\exists`, `\neq`, `\leq`, `\geq`, `\approx`, `\pm`, `^\circ` ...).
- Words inside formulas go in `\text{...}`.
- Do not use `$` for money. Write the currency in words ("50 000 đồng", "5 dollars").
- In a table cell, avoid the `|` character in maths (use `\mid`).
- **Every number, equation, answer and figure must be mathematically correct.** Verify with Python (`sympy`, `fractions`, `numpy`) before you write it down: run the computation for each worked example and each exercise. If a problem has a unique answer, state it. Avoid ambiguous problems.
- The English and Vietnamese files must contain **exactly the same problems with the same numbers and the same answers**, in the same order. Only the language (and the notation conventions below) differs.

### Notation: follow the convention of each language

| Idea | English file | Vietnamese file |
|---|---|---|
| decimal numbers | `2.5` | `2{,}5` inside maths, `2,5` in prose |
| intervals / segments | `(a, b)`, `[a, b]` | `(a; b)`, `[a; b]` |
| coordinates | `A(1, 2)` | `A(1; 2)` |
| vectors | `\overrightarrow{AB}`, `\vec{u}` | `\overrightarrow{AB}`, `\vec{u}` |
| angle | `\angle ABC` | `\widehat{ABC}` |
| arrangements / combinations | `P(n,k)` and `\binom{n}{k}` | `A_n^k` and `C_n^k` |
| permutations | `n!` | `P_n = n!` |
| solution set | `S = \{...\}` | `S = \{...\}` |
| "such that" in sets | `\{x \mid x>2\}` | `\{x \mid x>2\}` |
| mean, median, mode | `\bar{x}`, `M`, mode | `\bar{x}`, `M_e`, `M_o` |
| variance, st. deviation | `s^2`, `s` | `s^2`, `s` (and `\sigma` only if the textbook concept does) |
| open/closed interval word | open interval | khoảng, đoạn, nửa khoảng |
| angle of triangle | A, B, C; sides a, b, c | A, B, C; sides a, b, c |

### Extra notation for grades 11 and 12

| Idea | English file | Vietnamese file |
|---|---|---|
| angle units | `60^\circ`, `\dfrac{\pi}{3}` (radians) | the same |
| trigonometric functions | `\sin, \cos, \tan, \cot` | the same (`\tan`, `\cot`; Vietnamese books write cot, not ctg) |
| general solutions | `x=\alpha+k2\pi,\ k\in\mathbb{Z}` | the same |
| sequence, term | `(u_n)`, `u_n` | `(u_n)`, `u_n` |
| arithmetic / geometric progression | common difference `d`, common ratio `q` | công sai `d`, công bội `q` |
| limits and infinity | `\lim_{x\to a}`, `+\infty` | the same |
| derivative | `f'(x)`, `y'`, second derivative `f''(x)` | the same |
| logarithms | `\log_a x`, `\log x` (base 10), `\ln x` | `\log_a x`, `\lg x` (base 10), `\ln x` |
| integrals | `\int_a^b f(x)\,dx`, `\Big[F(x)\Big]_a^b` | the same |
| vector / point in space | `A(1, 2, 3)`, `\vec{a}=(1, 2, 3)` | `A(1; 2; 3)`, `\vec{a}=(1; 2; 3)` |
| grouped data class | `[a, b)` | `[a; b)` |
| median, mode (grouped) | `M_e`, `M_o` as in grade 10 | `M_e`, `M_o` |
| conditional probability | `P(A\mid B)` | `P(A\mid B)` |
| dihedral angle / angle between planes | `\angle`-style words, no special symbol | `\widehat{(\alpha, \beta)}` or words as in the textbook |

Vietnamese terms for grades 11–12 (use these): góc lượng giác, radian, đường tròn lượng giác, hàm số tuần hoàn, phương trình lượng giác cơ bản, dãy số, cấp số cộng, cấp số nhân, công sai, công bội, mẫu số liệu ghép nhóm, nhóm số liệu, tần số, tần số tích luỹ, giá trị đại diện, giới hạn, hàm số liên tục, tiệm cận đứng / ngang / xiên, luỹ thừa, căn bậc n, lôgarit, hàm số mũ, đạo hàm, tiếp tuyến, đạo hàm cấp hai, cực trị, cực đại, cực tiểu, đồng biến, nghịch biến, giá trị lớn nhất, giá trị nhỏ nhất, khảo sát hàm số, đường thẳng chéo nhau, mặt phẳng, hình chóp, hình lăng trụ, hình hộp, phép chiếu song song, phép chiếu vuông góc, góc nhị diện, khoảng cách, thể tích, biến cố hợp, biến cố giao, biến cố độc lập, nguyên hàm, tích phân, vectơ trong không gian, hệ trục toạ độ Oxyz, mặt cầu, xác suất có điều kiện, công thức xác suất toàn phần, công thức Bayes.

Vietnamese terminology must be that of the Vietnamese school textbooks (e.g. mệnh đề, mệnh đề phủ định, mệnh đề kéo theo, mệnh đề tương đương, điều kiện cần/đủ, tập hợp con, giao, hợp, hiệu, phần bù, bất phương trình, miền nghiệm, định lí côsin, định lí sin, vectơ, tích vô hướng, số trung bình cộng, trung vị, tứ phân vị, phương sai, độ lệch chuẩn, tam thức bậc hai, hoán vị, chỉnh hợp, tổ hợp, nhị thức Newton, biến cố, không gian mẫu). The Vietnamese must read naturally, as written by a good Vietnamese maths teacher, not as a translation. The English must read naturally too.

## 4. Figures

Figures are written as text and drawn by the site. Every figure **needs an `alt:` line** (a sentence describing the picture, in that file's language). A title after the box type becomes the caption (maths allowed). Use figures where a picture really helps: graphs of functions, shaded regions, triangles, vectors, circles, conics (use `graph` with `plot`), for Venn diagrams and number-line intervals see the recipes below. The `graph`/`diagram` lines (numbers, coordinates) must be **identical in both languages**; only `alt:`, captions and quoted labels may differ.

### `:::graph Optional caption`
Lines (one per line, any order):
```
alt: Description of the picture                      (required)
x: -4..6                                             (required: visible x range)
y: -3..8                                             (required: visible y range)
plot: x^2 - 2x - 3                                   function of x; add "; dashed" to dash it
plot: sqrt(x) ; 0..9                                 optional domain after a semicolon
point: (1, -4) "V" below                             filled point, optional label, optional position
open: (3, 0) "B" above                               hollow point
vline: 1 ; dashed          hline: 3                  vertical / horizontal line
segment: (0, 0) (3, 4)                               line segment
shape: free                                          axes in different units (data plots): fixed height instead of equal scales
region: x + y <= 3                                   shade a half-plane; boundary line drawn (dashed if < or >)
region: y >= 0                                       several region lines shade their INTERSECTION (a system)
label: (2, 1) "text"                                 free text
```
Expressions: `+ - * / ^`, parentheses, `x`, `y`, numbers, `pi`, `e`, `sqrt() abs() sin() cos() tan() ln() log()`; `2x` means 2*x. Label positions: above, below, left, right, above-left, above-right, below-left, below-right. Labels in quotes are plain text (use `A_1` for a subscript). Use graphs to draw lines too (`plot: 2x + 1`) and circles/conics are drawn with `plot` using two branches, e.g. `plot: sqrt(9 - x^2)` and `plot: -sqrt(9 - x^2)`; for a circle also add `x: -4..4` and `y: -4..4` so the aspect ratio is square. An ellipse `x^2/25 + y^2/9 = 1` is `plot: 3*sqrt(1 - x^2/25)` and `plot: -3*sqrt(1 - x^2/25)`; a hyperbola branch is `plot: 3*sqrt(x^2/16 - 1) ; 4..8` (and the three other branches likewise); a parabola `y^2 = 4x` is `plot: 2*sqrt(x)` and `plot: -2*sqrt(x)`.
Keep x/y ranges proportional to what you want to see (the picture keeps its true aspect ratio up to a maximum height).

### `:::diagram Optional caption`
```
alt: Description of the picture                      (required)
point A 0,0                                          declare points first: name, x,y (math units, y up)
point B 4,0 below                                    optional label position
point C 1,3 above-left "C'"                          optional quoted label text (default: the name)
segment A B            segment A B dashed            line segment
arrow A B "u"          arrow A B                     vector (arrow head at B), optional label
polygon A B C                                        draws and lightly fills the polygon
circle O 2                                           circle with centre = a declared point, radius in math units
angle A B C "α"                                      angle arc at vertex B between BA and BC, optional label
right A B C                                          right-angle mark at B
mark A B 1                                           1, 2 or 3 tick marks on segment AB (equal lengths)
label 2,1 "text"                                     free text at math coordinates
axes                                                 draw x and y axes through the origin
grid                                                 light unit grid
```
Point names may contain letters, digits, and `'` (e.g. `A'`). Points that must not show a dot/label can get an empty quoted label: `point M 2,2 "" `.
Scale is automatic and equal on both axes; choose coordinates so the picture looks right (a triangle with sides 3-4-5 as (0,0),(4,0),(4,3), etc.).

### Shading the area under a curve (`fill`)
In `:::graph` you can shade the region between two curves with
```
fill: x^2 ; 0 ; 0..2        top curve ; bottom curve (0 = the x-axis) ; x-range
```
Typical use: the area under $y=f(x)$ for an integral, or between two curves. Draw the curve itself with a separate `plot:` line and mark the bounds with `vline: 2 ; dashed`.

### Figures in space (grades 11–12)
The site draws only flat pictures, so a solid is drawn in the usual **oblique style** with `:::diagram`: choose 2D coordinates for each vertex (front face as a square or rectangle, back face shifted up and to the right), draw visible edges with `segment`, hidden edges with `segment A B dashed`, and label the vertices. Example of a cube $ABCD.A'B'C'D'$:
```
:::diagram Cube ABCD.A'B'C'D'
alt: A cube drawn in oblique projection with the hidden edges dashed
point A 0,0 below-left
point B 3,0 below-right
point C 4.2,1.4 right
point D 1.2,1.4 above-left
point A' 0,3 left
point B' 3,3 above
point C' 4.2,4.4 above-right
point D' 1.2,4.4 above
segment A B
segment B C
segment C D dashed
segment D A dashed
segment A' B'
segment B' C'
segment C' D'
segment D' A'
segment A A'
segment B B'
segment C C'
segment D D' dashed
:::
```
(Only edges hidden behind the front face are dashed.) Keep every figure simple: one solid and only the lines needed for the argument.

For graphs of trigonometric functions use `plot: sin(x)` and a range such as `x: -7..7`; mark special points such as $\left(\frac{\pi}{2}, 1\right)$ with `point:` and the label text "π/2". Exponential and logarithmic graphs: `plot: 2^x`, and for $\log_2 x$ use `plot: ln(x)/ln(2) ; 0.05..8`.

### Recipes
**Venn diagram** (two or three sets): a `diagram` with unlabeled centre points and overlapping circles, plus free labels, e.g.
```
:::diagram Two overlapping sets
alt: Two overlapping circles labelled A and B
point P 0,0 ""
point Q 1.5,0 ""
circle P 1.2
circle Q 1.2
label -0.6,0 "A"
label 2.1,0 "B"
label 0.75,0 "A∩B"
:::
```
Use `label` for the elements too (e.g. `label -0.6,0.4 "1, 2"`). Use `point` + `circle` for a universal-set rectangle only if needed (`polygon` of four points works as the rectangle).

**Number line / interval**: a `graph` with a flat y range, the segment, and filled (closed end) or open (open end) points:
```
:::graph The interval $[-1; 3)$
alt: Number line with a segment from -1 to 3, closed at -1 and open at 3
x: -3..5
y: -1..1
segment: (-1, 0) (3, 0)
point: (-1, 0) "-1" below
open: (3, 0) "3" below
:::
```

## 5. Links
Link to another lesson: `[Law of cosines](lesson:triangle-relations)`. Use ids from `data/curriculum.json`. Do not link outside the site. No images (use figures).

## 6. Check your work (mandatory)

From the project folder run:

```
node tools/check.js <lesson-id>
```

It builds both files, checks every formula and figure, and compares English with Vietnamese (sections, examples, exercises, figures, number of formulas). Fix everything it reports. It must end with "Tất cả đều ổn." (all fine).
Also re-read your Vietnamese and English text once, as a student would.


## Multiple-choice layout (national exam style)
Write a multiple-choice question as the stem, then exactly four consecutive lines `A. …`, `B. …`, `C. …`, `D. …` (no blank lines between them). This works inside `:::example`, `:::exercise` and `:::quiz`. The builder lays the options out like the Vietnamese national exam paper: all four on one row when they are short, two per row when medium, one per line when long; a final full stop after an option is dropped, and narrow screens get fewer columns automatically.
