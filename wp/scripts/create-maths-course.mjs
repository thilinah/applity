#!/usr/bin/env node
/**
 * Generate the "Python: Maths Through Code (Y3–5)" course JSON.
 *
 * Covers Australian Curriculum (v9) Maths topics for Years 3–5 (ages 8–10):
 *   - Number & place value (//, %, max, min)
 *   - Number patterns
 *   - Operations & order of operations
 *   - Times tables
 *   - Math drills / quiz
 *   - Fractions (simplify with math.gcd, compare, decimal form)
 *   - Decimals & rounding
 *   - Money / shopping cart / discounts
 *   - Drawing shapes with ASCII (loops + nested loops)
 *   - Patterns & symmetry
 *   - Angles in regular polygons (360 / sides)
 *   - Perimeter & area
 *   - Time arithmetic (12h ↔ 24h, durations)
 *   - Length & weight conversions
 *   - Lists of numbers (max, min, mean, range)
 *   - ASCII bar charts
 *   - Probability (favourable / total, expected values)
 *
 * 6 modules × 3 lessons × ~4 steps = 72 steps. Every step's expectedOutput
 * matches what real Python prints — no `random`-dependent expectations.
 *
 * Run:   node wp/scripts/create-maths-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-maths-y3-5.json');

const xpFor = (sortOrder, total) => {
  const pos = sortOrder / total;
  if (pos <= 0.25) return 2;
  if (pos <= 0.5)  return 4;
  if (pos <= 0.75) return 6;
  if (pos < 1)     return 8;
  return 10;
};

const step = (sortOrder, total, title, instructions, starterCode, expectedOutput) => ({
  title, instructions, starterCode, expectedOutput,
  hint: null, codeCheck: null,
  xp: xpFor(sortOrder, total),
  sortOrder,
});

const lesson = (slug, title, content, coachTip, steps) => ({
  slug, title, content, starterCode: null, sortOrder: 0,
  coachTip, steps,
});

const module_ = (slug, title, description, lessons) => ({
  slug, title, description, sortOrder: 0,
  lessons: lessons.map((l, i) => ({ ...l, sortOrder: i + 1 })),
  challenges: [],
});

// ════════════════════════════════════════════════════════════════════
// Module 1 — Numbers, place value & patterns
// ════════════════════════════════════════════════════════════════════

const m1l1 = lesson(
  'big-and-small',
  'Big and small numbers',
  `# 🔢 Big and small numbers

Maths is about numbers — small, big, huge, tiny. Coding is great for working with lots of numbers at once.

Today you'll learn three super-handy Python helpers:

- \`print()\` — show a number on the screen
- \`max(...)\` — find the **biggest** of a few numbers
- \`min(...)\` — find the **smallest**

We'll also compare numbers with \`>\` (greater than) and \`<\` (less than). The answer is \`True\` or \`False\` — like saying *yes* or *no*.
`,
  "Hi! 👋 We'll print numbers, compare them with `>`, and find biggest with `max()` and smallest with `min()`. Easy peasy!",
  [
    step(1, 4, 'Print a number',
      "Use `print` to show the number 127 on the screen.",
      `# print 127\n`,
      `127`),
    step(2, 4, 'Bigger or smaller?',
      "Print whether 15 is greater than 9. The answer is `True` or `False`.",
      `# print 15 > 9\n`,
      `True`),
    step(3, 4, 'Find the biggest',
      "`max(a, b, c, ...)` returns the largest. Print the biggest of 7, 12 and 4.",
      `# print max(7, 12, 4)\n`,
      `12`),
    step(4, 4, 'Find the smallest',
      "`min(...)` returns the smallest. Print the smallest of 7, 12 and 4.",
      `# print min(7, 12, 4)\n`,
      `4`),
  ]
);

const m1l2 = lesson(
  'place-value',
  'Place value — hundreds, tens, ones',
  `# 🏷️ Place value with \`//\` and \`%\`

Every number is made of **digits**. In \`345\`:

- \`3\` is in the **hundreds** place → 300
- \`4\` is in the **tens** place → 40
- \`5\` is in the **ones** place → 5

Python has two amazing operators that *split numbers apart*:

- \`//\` — **whole-number divide** (no decimals). \`345 // 100 = 3\`
- \`%\` — **leftover** (modulo). \`345 % 10 = 5\` (the last digit!)

Together they let you peel digits off any number.
`,
  "Place value with code! 🏷️ `345 // 100` = 3 (hundreds), `345 % 10` = 5 (ones). Two tiny operators do all the work.",
  [
    step(1, 4, 'Print our number',
      "Print 345 — our example number for this lesson.",
      `n = 345\n# print n\n`,
      `345`),
    step(2, 4, 'How many hundreds?',
      "Use `//` (whole-number divide) to find the hundreds digit: `345 // 100`.",
      `n = 345\n# print n // 100\n`,
      `3`),
    step(3, 4, 'What is the ones digit?',
      "Use `%` (leftover) to find the ones digit: `345 % 10`.",
      `n = 345\n# print n % 10\n`,
      `5`),
    step(4, 4, 'All three digits at once',
      "Print all three on one line: hundreds, tens, ones. Tip: tens = `(n // 10) % 10`.",
      `n = 345\n# print n // 100, (n // 10) % 10, n % 10\n`,
      `3 4 5`),
  ]
);

const m1l3 = lesson(
  'number-patterns',
  'Number patterns',
  `# 🔁 Number patterns

A **\`for\` loop** lets you do something many times without copying and pasting. Watch:

\`\`\`python
for i in range(1, 6):
    print(i)
\`\`\`

This prints 1, 2, 3, 4, 5 — each on its own line. The numbers go up by 1 each time.

\`range\` is flexible:

- \`range(1, 6)\` → 1, 2, 3, 4, 5 (stops *before* 6)
- \`range(2, 11, 2)\` → 2, 4, 6, 8, 10 (the **3rd number is the step**)
- \`range(5, 0, -1)\` → 5, 4, 3, 2, 1 (counting down — step is negative)

Let's print some patterns!
`,
  "Patterns with loops! 🔁 `range(start, stop, step)` does the counting for you. Try +2, +5, even backwards!",
  [
    step(1, 4, 'Count by 2 to 10',
      "Print 2, 4, 6, 8, 10 using `range(2, 11, 2)`.",
      `# for i in range(2, 11, 2): print(i)\n`,
      `2\n4\n6\n8\n10`),
    step(2, 4, 'Count by 5 to 25',
      "Print 5, 10, 15, 20, 25.",
      `# for i in range(5, 26, 5): print(i)\n`,
      `5\n10\n15\n20\n25`),
    step(3, 4, 'Countdown from 5',
      "Count DOWN: 5, 4, 3, 2, 1. Use `range(5, 0, -1)`.",
      `# for i in range(5, 0, -1): print(i)\n`,
      `5\n4\n3\n2\n1`),
    step(4, 4, 'First 5 multiples of 7',
      "Print 7, 14, 21, 28, 35 — the first 5 multiples of 7.",
      `# for i in range(7, 36, 7): print(i)\n`,
      `7\n14\n21\n28\n35`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 2 — Operations & times tables
// ════════════════════════════════════════════════════════════════════

const m2l1 = lesson(
  'maths-in-python',
  'Maths in Python',
  `# ➕ Maths in Python

Python is a giant calculator. The symbols are mostly what you already know:

| What you say | Python |
|---|---|
| plus | \`+\` |
| minus | \`-\` |
| times | \`*\` |
| divide | \`/\` |

And **brackets** \`( )\` work just like in maths — they go FIRST.

\`\`\`python
print(2 + 3 * 4)        # 14 (× first, then +)
print((2 + 3) * 4)      # 20 (brackets first!)
\`\`\`

That's called **order of operations**. Brackets → ×/÷ → +/−.
`,
  "Python is a calculator 🧮! Same `+ - * /` and brackets force order. Try it!",
  [
    step(1, 4, 'Add two numbers',
      "Print the result of 7 + 5.",
      `# print 7 + 5\n`,
      `12`),
    step(2, 4, 'Subtract',
      "Print 20 - 8.",
      `# print 20 - 8\n`,
      `12`),
    step(3, 4, 'Multiply',
      "Print 6 × 7. In Python that's `6 * 7`.",
      `# print 6 * 7\n`,
      `42`),
    step(4, 4, 'Brackets first!',
      "Print `(2 + 3) * 4`. Without brackets the answer is 14 — with brackets, 20.",
      `# print (2 + 3) * 4\n`,
      `20`),
  ]
);

const m2l2 = lesson(
  'times-tables',
  'Times tables',
  `# ✖️ Times tables

Knowing your times tables is a maths superpower. Python can print any one for you in two seconds with a \`for\` loop.

The trick is to **multiply the loop variable**:

\`\`\`python
for i in range(1, 6):
    print(3, "x", i, "=", 3 * i)
\`\`\`

That prints the 3-times table up to 3 × 5. Change the \`3\` to any number you like — it's a "times table machine"!
`,
  "Times tables in 3 lines of code 🚀. Change one number to print any table you want!",
  [
    step(1, 4, '3 times 4',
      "Just multiply once. Print `3 * 4`.",
      `# print 3 * 4\n`,
      `12`),
    step(2, 4, 'Print the 3-times table',
      "Print 3 × 1 through 3 × 5, each on its own line, in the format `3 x 1 = 3`.",
      `# for i in range(1, 6):\n#     print(3, "x", i, "=", 3 * i)\n`,
      `3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15`),
    step(3, 4, 'Try the 7-times table',
      "Same loop, just change 3 to 7. Up to 7 × 5.",
      `# for i in range(1, 6):\n#     print(7, "x", i, "=", 7 * i)\n`,
      `7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35`),
    step(4, 4, 'A times-table machine',
      "Set `n = 8` then print the 8-times table up to 8 × 5.",
      `n = 8\n# for i in range(1, 6):\n#     print(n, "x", i, "=", n * i)\n`,
      `8 x 1 = 8\n8 x 2 = 16\n8 x 3 = 24\n8 x 4 = 32\n8 x 5 = 40`),
  ]
);

const m2l3 = lesson(
  'maths-quiz',
  'Build a maths quiz',
  `# 🧠 Build a maths quiz

A computer can mark your answers instantly. Here's the idea:

1. Write down the question and the **correct** answer.
2. Write down YOUR answer.
3. Use \`==\` to compare. Get \`True\` if you're right, \`False\` if you're not.

\`\`\`python
correct = 7
my_answer = 7
print(correct == my_answer)     # True
\`\`\`

Then for a real quiz, we keep a **score** that goes up by 1 every time we're right.
`,
  "Build a self-marking maths quiz! 🧠 The computer checks your answer in one line: `correct == my_answer`.",
  [
    step(1, 4, 'Check one answer',
      "Question: 4 + 3 = ? Correct = 7, my answer = 7. Print whether they match.",
      `correct = 7\nmy_answer = 7\n# print correct == my_answer\n`,
      `True`),
    step(2, 4, 'A wrong answer',
      "Question: 5 × 5 = ? Correct = 25, my answer = 20. Print the comparison.",
      `correct = 25\nmy_answer = 20\n# print correct == my_answer\n`,
      `False`),
    step(3, 4, 'Mark three questions',
      "Loop through 3 questions and print each result.",
      `questions = [("3+4", 7), ("9-5", 4), ("6*2", 12)]\nmy_answers = [7, 4, 11]\n# for i in range(len(questions)):\n#     q, correct = questions[i]\n#     print(q, "=", my_answers[i], "→", correct == my_answers[i])\n`,
      `3+4 = 7 → True\n9-5 = 4 → True\n6*2 = 11 → False`),
    step(4, 4, 'Count the correct ones',
      "Same questions, count how many you got right. Print `Score: 2 / 3`.",
      `questions = [("3+4", 7), ("9-5", 4), ("6*2", 12)]\nmy_answers = [7, 4, 11]\nscore = 0\n# for i in range(len(questions)):\n#     q, correct = questions[i]\n#     if correct == my_answers[i]:\n#         score += 1\n# print("Score:", score, "/", len(questions))\n`,
      `Score: 2 / 3`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 3 — Fractions, decimals & money
// ════════════════════════════════════════════════════════════════════

const m3l1 = lesson(
  'fractions',
  'Fractions in code',
  `# 🍰 Fractions

A fraction is just two numbers — a **top** (numerator) and a **bottom** (denominator). Like \`3/4\` (three quarters).

In code, we store them as two variables:

\`\`\`python
num = 3
den = 4
print(num, "/", den)    # 3 / 4
\`\`\`

Two cool tricks coming up:

- **Simplify** a fraction with \`math.gcd\` (greatest common divisor). \`6/8\` simplifies to \`3/4\`.
- **Compare** fractions by dividing — the bigger decimal is the bigger fraction.
`,
  "Fractions = top and bottom 🍰. We'll show, simplify, and compare them. `math.gcd` is a magic shrinker!",
  [
    step(1, 4, 'Show a fraction',
      "Show `1/4` on the screen as `1 / 4`.",
      `num = 1\nden = 4\n# print num, "/", den\n`,
      `1 / 4`),
    step(2, 4, 'As a decimal',
      "Print `1 / 4` as a decimal — just divide.",
      `# print 1 / 4\n`,
      `0.25`),
    step(3, 4, 'Simplify 6/8',
      "Use `math.gcd` to find the biggest number that divides both 6 and 8. Divide top and bottom by it.",
      `import math\nnum = 6\nden = 8\ng = math.gcd(num, den)\n# print num // g, "/", den // g\n`,
      `3 / 4`),
    step(4, 4, 'Which is bigger?',
      "Compare 1/2 and 2/5 by dividing. Print which is bigger as a `True`/`False`.",
      `# print 1/2 > 2/5\n`,
      `True`),
  ]
);

const m3l2 = lesson(
  'decimals-and-rounding',
  'Decimals & rounding',
  `# 🔬 Decimals & rounding

A **decimal** is a number with a point — like \`3.5\` or \`0.25\`. They appear whenever a division doesn't go evenly.

\`\`\`python
print(7 / 2)        # 3.5  — half left over
print(1 / 3)        # 0.3333333333333333 — never ends!
\`\`\`

When a decimal goes on forever (or for money) we **round** it to a couple of decimal places with \`round\`:

\`\`\`python
print(round(1/3, 2))    # 0.33
print(round(9.876, 1))  # 9.9
\`\`\`

The second number says **how many decimal places** to keep.
`,
  "Decimals appear when divisions don't go evenly 🔬. `round(x, 2)` keeps just 2 decimal places — perfect for money.",
  [
    step(1, 4, 'A simple division',
      "Print 7 ÷ 2.",
      `# print 7 / 2\n`,
      `3.5`),
    step(2, 4, 'A neverending decimal',
      "Print 1 ÷ 3. The 3s keep going!",
      `# print 1 / 3\n`,
      `0.3333333333333333`),
    step(3, 4, 'Round to 2 decimal places',
      "Use `round(x, 2)` to round 1/3 nicely.",
      `# print round(1 / 3, 2)\n`,
      `0.33`),
    step(4, 4, 'Round to 1 decimal place',
      "Round 9.876 to 1 decimal place.",
      `# print round(9.876, 1)\n`,
      `9.9`),
  ]
);

const m3l3 = lesson(
  'shopping-cart',
  'Shopping cart & money',
  `# 🛒 Money & shopping

Time to use everything you've learned for a real-world job: a **shopping cart**.

We'll add up prices, calculate **change**, and apply a **discount**. Use \`sum()\` to add a whole list at once.

\`\`\`python
prices = [5.50, 3.20, 2.75]
total = sum(prices)         # 11.45
\`\`\`

For discounts, multiply by a decimal: \`total * 0.10\` is "ten percent of the total."
`,
  "Money + code = shopping cart 🛒. `sum(prices)` totals a whole list. `total * 0.10` is 10% off!",
  [
    step(1, 4, 'Add three prices',
      "Add 5.50 + 3.20 + 2.75 and print the total.",
      `# total = 5.50 + 3.20 + 2.75\n# print total\n`,
      `11.45`),
    step(2, 4, 'Total a list with sum()',
      "Same prices but in a list. Use `sum(prices)` to add them all in one go.",
      `prices = [5.50, 3.20, 2.75]\n# print sum(prices)\n`,
      `11.45`),
    step(3, 4, 'Calculate change',
      "Paid $20, total was $11.45. Print the change.",
      `paid = 20\ntotal = 11.45\n# print paid - total\n`,
      `8.55`),
    step(4, 4, '10% discount',
      "Prices: $10, $5, $5. Take 10% off. Round to 2 decimals.",
      `prices = [10, 5, 5]\ntotal = sum(prices)\n# discount = total * 0.10\n# final = total - discount\n# print round(final, 2)\n`,
      `18.0`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 4 — Shapes, patterns & angles
// ════════════════════════════════════════════════════════════════════

const m4l1 = lesson(
  'drawing-with-print',
  'Drawing with print',
  `# 🎨 Drawing with print

You can draw shapes using just \`print\` and the \`*\` character. A line of stars is just \`*\` repeated!

\`\`\`python
print("*" * 5)        # *****
\`\`\`

A square is **many lines** of stars — that's a **\`for\` loop**:

\`\`\`python
for i in range(4):
    print("*" * 4)
\`\`\`

Now you're drawing!
`,
  "Draw with code! 🎨 `\"*\" * 5` makes a line; a loop makes many lines. Squares, rectangles, triangles — all yours.",
  [
    step(1, 4, 'A line of 5 stars',
      "Print 5 stars in a row.",
      `# print "*" * 5\n`,
      `*****`),
    step(2, 4, 'A 4 by 4 square',
      "Loop 4 times, each time printing a line of 4 stars.",
      `# for i in range(4):\n#     print("*" * 4)\n`,
      `****\n****\n****\n****`),
    step(3, 4, 'A growing triangle',
      "Each line has one more star than the last: 1, 2, 3, 4, 5.",
      `# for i in range(1, 6):\n#     print("*" * i)\n`,
      `*\n**\n***\n****\n*****`),
    step(4, 4, 'A rectangle (6 wide, 3 tall)',
      "Set width and height, then loop.",
      `w = 6\nh = 3\n# for i in range(h):\n#     print("*" * w)\n`,
      `******\n******\n******`),
  ]
);

const m4l2 = lesson(
  'shape-patterns',
  'Shape patterns',
  `# 🔷 Shape patterns

You can make really cool shapes by combining loops and a bit of cleverness.

- **Hollow square**: stars on the edges, spaces inside.
- **Number triangle**: each row counts 1, 2, 3…
- **Pyramid**: stars in the middle, spaces on the sides.

The trick is figuring out **how many stars** and **how many spaces** each line needs.
`,
  "Get clever with loops 🔷. Mix stars and spaces, count rows, build pyramids — pure pattern joy.",
  [
    step(1, 4, 'A hollow square',
      "Top and bottom are full lines (`*****`). Middle lines are a star, 3 spaces, a star.",
      `# for i in range(5):\n#     if i == 0 or i == 4:\n#         print("*" * 5)\n#     else:\n#         print("*" + " " * 3 + "*")\n`,
      `*****\n*   *\n*   *\n*   *\n*****`),
    step(2, 4, 'A number triangle',
      "Row 1 prints 1, row 2 prints 1 2, row 3 prints 1 2 3, etc. Use `\" \".join` to space them out.",
      `# for i in range(1, 6):\n#     print(" ".join(str(j) for j in range(1, i + 1)))\n`,
      `1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5`),
    step(3, 4, 'A pyramid',
      "Stars in the middle, spaces on the sides. Row i has `2*i-1` stars and `rows-i` spaces in front.",
      `rows = 5\n# for i in range(1, rows + 1):\n#     spaces = " " * (rows - i)\n#     stars = "*" * (2 * i - 1)\n#     print(spaces + stars)\n`,
      `    *\n   ***\n  *****\n *******\n*********`),
    step(4, 4, 'Upside-down triangle',
      "Start with 5 stars, then 4, then 3, then 2, then 1.",
      `# for i in range(5, 0, -1):\n#     print("*" * i)\n`,
      `*****\n****\n***\n**\n*`),
  ]
);

const m4l3 = lesson(
  'angles-and-turns',
  'Angles & turns',
  `# 📐 Angles & turns

When you turn, you turn by an **angle**.

- A **right angle** is 90° (a quarter turn).
- A **half turn** is 180°.
- A **full turn** is 360°.

Cool maths fact: walking around the edge of a regular shape, every turn at a corner is **the same**. For a regular shape with \`n\` sides, each turn is:

\`\`\`
360 ÷ n
\`\`\`

A square has 4 sides → 360 / 4 = **90°** per turn (right angle, makes sense!).
A pentagon has 5 sides → 360 / 5 = **72°** per turn.
`,
  "Angles in code 📐! A full turn = 360°. Walk a regular shape with n sides — each turn is 360/n. Try a few!",
  [
    step(1, 4, 'Right angle, half turn, full turn',
      "Print 90 180 360 on one line.",
      `right_angle = 90\nhalf_turn = 180\nfull_turn = 360\n# print right_angle, half_turn, full_turn\n`,
      `90 180 360`),
    step(2, 4, 'How many right angles in a full turn?',
      "Divide 360 by 90 with `//`.",
      `# print 360 // 90\n`,
      `4`),
    step(3, 4, 'Turn angle for a pentagon',
      "A pentagon has 5 sides. Print the exterior angle (360 / 5).",
      `sides = 5\n# print 360 // sides\n`,
      `72`),
    step(4, 4, 'Turn angles for shapes with 3 to 8 sides',
      "Loop through 3, 4, 5, 6, 7, 8 sides and print each one's turn angle.",
      `# for sides in range(3, 9):\n#     print(sides, "sides:", 360 // sides, "degrees turn")\n`,
      `3 sides: 120 degrees turn\n4 sides: 90 degrees turn\n5 sides: 72 degrees turn\n6 sides: 60 degrees turn\n7 sides: 51 degrees turn\n8 sides: 45 degrees turn`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 5 — Measurement
// ════════════════════════════════════════════════════════════════════

const m5l1 = lesson(
  'perimeter-and-area',
  'Perimeter & area',
  `# 📏 Perimeter & area

- **Perimeter** = the *distance around the edge* of a shape. For a rectangle: \`2 × (width + height)\`.
- **Area** = the *space inside* a shape. For a rectangle: \`width × height\`.

For a triangle, area is half of (base × height):

\`\`\`
area = 0.5 × base × height
\`\`\`

These are the formulas your maths teacher gives you. We'll turn each into a tiny Python program — once you've done that, you'll **remember them forever**.
`,
  "Perimeter = distance around 📏. Area = space inside. Type a formula once and you can use it forever!",
  [
    step(1, 4, 'Perimeter of a rectangle',
      "Width = 5, height = 3. Perimeter = 2 × (5 + 3) = 16.",
      `w = 5\nh = 3\n# print 2 * (w + h)\n`,
      `16`),
    step(2, 4, 'Area of a rectangle',
      "Same rectangle. Area = 5 × 3.",
      `w = 5\nh = 3\n# print w * h\n`,
      `15`),
    step(3, 4, 'Area of a triangle',
      "Base = 6, height = 4. Area = 0.5 × 6 × 4.",
      `base = 6\nheight = 4\n# print 0.5 * base * height\n`,
      `12.0`),
    step(4, 4, 'Bigger or smaller?',
      "A 5×4 rectangle vs a triangle with base 6 and height 8. Print both areas, then which is bigger.",
      `rect_area = 5 * 4\ntri_area = 0.5 * 6 * 8\n# print rect_area, tri_area\n# print "Triangle is bigger?", tri_area > rect_area\n`,
      `20 24.0\nTriangle is bigger? True`),
  ]
);

const m5l2 = lesson(
  'time-arithmetic',
  'Time arithmetic',
  `# ⏰ Time

Time has two common formats:

- **12-hour** (3:00 PM) — the way you usually say it
- **24-hour** (15:00) — the way clocks and timetables show it

To go from 12h PM to 24h, **add 12**. To go from 24h back to 12h, subtract 12 (when bigger than 12).

For finding how long between two times, the trick is to **turn each time into total minutes** first, then subtract:

\`\`\`
9:15  →  9 × 60 + 15 = 555 minutes since midnight
10:30 → 10 × 60 + 30 = 630 minutes since midnight
diff = 630 - 555 = 75 minutes
\`\`\`
`,
  "Time problems are easy with `//` and `%` ⏰. Convert everything to minutes first, then subtract.",
  [
    step(1, 4, '3 PM in 24-hour time',
      "3 PM = 3 + 12 = 15:00. Print 15.",
      `hour_12 = 3\nis_pm = True\n# hour_24 = hour_12 + 12 if is_pm else hour_12\n# print hour_24\n`,
      `15`),
    step(2, 4, '15:00 back to 12-hour',
      "If the 24-hour time is bigger than 12, subtract 12 and add PM.",
      `hour_24 = 15\n# if hour_24 > 12:\n#     print(hour_24 - 12, "PM")\n`,
      `3 PM`),
    step(3, 4, 'Minutes between 9:15 and 10:30',
      "Convert each time to total minutes since midnight, then subtract.",
      `start = 9 * 60 + 15\nend = 10 * 60 + 30\n# print end - start, "minutes"\n`,
      `75 minutes`),
    step(4, 4, '145 minutes is how many hours and minutes?',
      "Use `//` for whole hours and `%` for the leftover minutes.",
      `total_minutes = 145\nhours = total_minutes // 60\nminutes = total_minutes % 60\n# print hours, "hours and", minutes, "minutes"\n`,
      `2 hours and 25 minutes`),
  ]
);

const m5l3 = lesson(
  'length-and-weight',
  'Length & weight conversions',
  `# 📐 Length & weight

The metric system is built on **tens**: 10s, 100s, 1000s. So conversions are *just division or multiplication* by 10, 100, or 1000.

| From | To | Divide by |
|---|---|---|
| cm | m | 100 |
| m | km | 1000 |
| g | kg | 1000 |
| mL | L | 1000 |

Going the other way? **Multiply** instead.
`,
  "Metric is built on tens 📐! cm → m divide by 100, m → km divide by 1000. Going backwards? Multiply!",
  [
    step(1, 4, 'cm to m',
      "250 cm in metres. Divide by 100.",
      `cm = 250\nm = cm / 100\n# print m, "m"\n`,
      `2.5 m`),
    step(2, 4, 'm to km',
      "1500 m in km. Divide by 1000.",
      `m = 1500\nkm = m / 1000\n# print km, "km"\n`,
      `1.5 km`),
    step(3, 4, 'g to kg',
      "2750 g in kg. Divide by 1000.",
      `g = 2750\nkg = g / 1000\n# print kg, "kg"\n`,
      `2.75 kg`),
    step(4, 4, 'Total weight of a backpack',
      "Items in grams: 450, 200, 1200, 750. Print total in grams AND in kg.",
      `weights_g = [450, 200, 1200, 750]\ntotal_g = sum(weights_g)\ntotal_kg = total_g / 1000\n# print total_g, "g =", total_kg, "kg"\n`,
      `2600 g = 2.6 kg`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 6 — Data & chance
// ════════════════════════════════════════════════════════════════════

const m6l1 = lesson(
  'lists-of-numbers',
  'Lists of numbers',
  `# 📊 Lists of numbers

When you have a bunch of numbers (test scores, temperatures, ages of your friends), Python's **list** is perfect.

Three super-useful built-ins on a list:

- \`max(list)\` — biggest
- \`min(list)\` — smallest
- \`sum(list)\` — adds them all

And the **mean** (average) is just **sum ÷ count**:

\`\`\`python
scores = [82, 95, 67, 88, 91]
mean = sum(scores) / len(scores)
\`\`\`
`,
  "Lists are great for groups of numbers 📊. `max`, `min`, `sum` and `len` do the work — average = sum÷len.",
  [
    step(1, 4, 'Highest score',
      "Print the maximum of the scores list.",
      `scores = [82, 95, 67, 88, 91]\n# print max(scores)\n`,
      `95`),
    step(2, 4, 'Lowest score',
      "Print the minimum.",
      `scores = [82, 95, 67, 88, 91]\n# print min(scores)\n`,
      `67`),
    step(3, 4, 'Average (mean)',
      "Sum the scores, divide by how many there are.",
      `scores = [82, 95, 67, 88, 91]\n# mean = sum(scores) / len(scores)\n# print mean\n`,
      `84.6`),
    step(4, 4, 'Range = max − min',
      "The range tells you how spread out the scores are.",
      `scores = [82, 95, 67, 88, 91]\n# print max(scores) - min(scores)\n`,
      `28`),
  ]
);

const m6l2 = lesson(
  'ascii-bar-chart',
  'Make a bar chart',
  `# 📈 ASCII bar chart

You don't need fancy graphing tools to make a bar chart — Python can draw one with just \`*\` characters!

A bar that represents the value **7** is just 7 stars in a row:

\`\`\`python
print("*" * 7)     # *******
\`\`\`

Loop through a list of values and print one bar per value. Add labels and you've got a real chart your maths teacher would put on the fridge.
`,
  "Bar charts with just stars! 📈 One * per unit, loop through your data, done. Real graphing in 3 lines of code.",
  [
    step(1, 4, 'One bar',
      "Print a bar of 7 stars.",
      `count = 7\n# print "*" * count\n`,
      `*******`),
    step(2, 4, 'Multiple bars',
      "Loop through a list of counts, print one bar each.",
      `counts = [3, 7, 5, 2]\n# for c in counts:\n#     print("*" * c)\n`,
      `***\n*******\n*****\n**`),
    step(3, 4, 'Bars with day labels',
      "Print each weekday with its bar and the number.",
      `labels = ["Mon", "Tue", "Wed", "Thu", "Fri"]\ncounts = [3, 7, 5, 2, 8]\n# for i in range(len(labels)):\n#     print(labels[i], "|", "*" * counts[i], counts[i])\n`,
      `Mon | *** 3\nTue | ******* 7\nWed | ***** 5\nThu | ** 2\nFri | ******** 8`),
    step(4, 4, 'Which day was biggest?',
      "Use `max` to find the highest count and `.index()` to find which day.",
      `labels = ["Mon", "Tue", "Wed", "Thu", "Fri"]\ncounts = [3, 7, 5, 2, 8]\nbiggest = max(counts)\nbest_day = labels[counts.index(biggest)]\n# print "Best day:", best_day, "with", biggest\n`,
      `Best day: Fri with 8`),
  ]
);

const m6l3 = lesson(
  'chance-and-probability',
  'Chance — what is likely?',
  `# 🎲 Chance & probability

When you roll a normal dice, the answer could be any of \`[1, 2, 3, 4, 5, 6]\` — six **outcomes**.

The chance of any one outcome is:

\`\`\`
chance = favourable_outcomes / total_outcomes
\`\`\`

Rolling a 6? Favourable = 1 (only one "6" on a dice). Total = 6. Chance = 1/6.
Rolling an even number? Favourable = 3 (2, 4, 6). Chance = 3/6 = 1/2.

If you roll a dice **many times**, you'd expect roughly that proportion to come up:

\`\`\`
expected = total_rolls × chance
\`\`\`
`,
  "Probability = favourable / total 🎲. Roll a 6? 1/6. Even? 3/6 = 1/2. Run 60 rolls — expect about 10 sixes!",
  [
    step(1, 4, 'All the outcomes of a dice',
      "Print the dice outcomes list and how many there are.",
      `dice = [1, 2, 3, 4, 5, 6]\n# print dice\n# print "Total outcomes:", len(dice)\n`,
      `[1, 2, 3, 4, 5, 6]\nTotal outcomes: 6`),
    step(2, 4, 'Chance of rolling a 6',
      "Only one favourable outcome (the 6). Total outcomes = 6. Print the chance.",
      `favourable = 1\ntotal = 6\n# print favourable / total\n`,
      `0.16666666666666666`),
    step(3, 4, 'Chance of rolling an even number',
      "Even numbers on a dice are 2, 4, 6 — that's 3 outcomes out of 6.",
      `even = [2, 4, 6]\ntotal = 6\n# print len(even) / total\n`,
      `0.5`),
    step(4, 4, 'How many sixes in 60 rolls?',
      "If you rolled 60 times, you'd EXPECT about 60 × (1/6) sixes.",
      `rolls = 60\nchance_of_6 = 1 / 6\nexpected = rolls * chance_of_6\n# print expected, "sixes expected"\n`,
      `10.0 sixes expected`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'python-maths-y3-5',
  title: 'Python: Maths Through Code (Y3–5)',
  description:
    "Learn Year 3–5 maths by writing tiny Python programs. Place value, times tables, fractions, decimals, money, shapes and angles, perimeter and area, time arithmetic, data and chance — every topic backed by code you type yourself. Aligned with the Australian Curriculum (v9).",
  language: 'python',
  lockLessons: false,
  // Hidden by default — flip this to true (or tick the "Published" checkbox
  // in wp-admin → Courses → Python: Maths Through Code) when ready to launch.
  isPublished: false,
  sortOrder: 13,
  modules: [
    module_('numbers-place-value-patterns', 'Module 1: Numbers, place value & patterns',
      "🔢 Big and small numbers, splitting numbers into hundreds/tens/ones with `//` and `%`, and printing number patterns with loops.",
      [m1l1, m1l2, m1l3]),
    module_('operations-times-tables', 'Module 2: Operations & times tables',
      '➕ The four operations, order of operations, multiplication tables in a loop, and a self-marking maths quiz.',
      [m2l1, m2l2, m2l3]),
    module_('fractions-decimals-money', 'Module 3: Fractions, decimals & money',
      "🍰 Fractions (show, simplify, compare), decimals and rounding, and a working shopping cart with discounts.",
      [m3l1, m3l2, m3l3]),
    module_('shapes-patterns-angles', 'Module 4: Shapes, patterns & angles',
      '🎨 Draw shapes with `print` and `*`, build patterns with nested loops, and explore angles in regular polygons (360 ÷ sides).',
      [m4l1, m4l2, m4l3]),
    module_('measurement-time', 'Module 5: Measurement & time',
      '📏 Perimeter and area formulas as Python functions, time arithmetic (12h ↔ 24h, durations), and metric unit conversions.',
      [m5l1, m5l2, m5l3]),
    module_('data-and-chance', 'Module 6: Data & chance',
      '📊 Max, min, mean and range on lists of numbers, ASCII bar charts, and the maths of probability (favourable ÷ total).',
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
