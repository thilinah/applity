#!/usr/bin/env node
/**
 * One-shot content migration for the "Output & Expressions" lesson (Python).
 * Used as the proof-of-concept for the broader 87-lesson rewrite — keeps the
 * JSON shape intact and edits exactly the `content` field of the matched
 * lesson slug.
 *
 * Run:
 *   node wp/scripts/rewrite-lesson.mjs
 * Then re-import with `npm run import-courses`.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-adventures-kids.json');

const NEW_CONTENT_BY_SLUG = {
  'output-and-expressions': `# 🎯 Output & Expressions — Tell the computer what to show

## 🌟 Welcome, future coder!

Pretend you have a tiny robot friend who lives inside your computer. 🤖 You can ask that robot to do *anything* — print messages, do math, even play games — but only if you speak its language.

That language is called **Python**, and today you'll learn its very first magic word:

> **print**

Say it out loud: *"print."* That single word is how you tell the robot, *"Hey — show this on the screen!"*

---

## 🖨️ \`print()\` — your robot's voice

Here's how you use it:

\`\`\`python
print("Hello, world!")
print(2 + 3)
\`\`\`

Before you run that, take a guess. **What will the screen show?**

…

It'll show **two lines**:
\`\`\`
Hello, world!
5
\`\`\`

The robot read your code from top to bottom, one line at a time, just like you read a book. 📖 First it shouted *Hello, world!*, then it figured out that *2 + 3 = 5* and shouted **5**.

> 🍰 **Recipe rule:** Code runs top to bottom, never skipping. Imagine a cake recipe that said *"Step 3: stir. Step 1: crack the eggs."* — total chaos. Python won't get confused like that. It reads in order, every time.

Whatever you put **inside the round brackets** \`( )\` is what the robot shows. If you put words in quotes \`"..."\`, the robot shows the words exactly. If you put math, the robot does the math first, then shows the answer.

---

## 🧮 Python is a calculator — but with super-powers

Grab a real calculator and look at the buttons. You'll see \`+\`, \`-\`, \`×\`, \`÷\`. Python has all of those, *plus* three super-powers that calculators usually don't show off.

Here are the four you already know:

| Math word | Python | Example | Answer |
|---|---|---|---|
| plus      | \`+\` | \`3 + 4\`   | \`7\` |
| minus     | \`-\` | \`10 - 6\`  | \`4\` |
| times     | \`*\` | \`5 * 6\`   | \`30\` |
| divide    | \`/\` | \`20 / 4\`  | \`5.0\` ⚠️ |

Did you spot the surprise in the last row? \`20 / 4\` is **\`5.0\`**, not just \`5\`. Hold that thought — we'll come back to it. First, meet the three super-powers.

---

## 🦸 Super-power #1 — \`//\` Whole-number division (the "cookie split")

Picture this: you've got **17 cookies** 🍪 and **5 friends** sharing them. How many *whole* cookies does each friend get?

You'd give out 3, 3, 3, 3, 3 — that's 15 cookies. Two are left on the plate. 🥲

Each friend gets **3 whole cookies**. That's what \`//\` does:

\`\`\`python
print(17 // 5)   # 3
\`\`\`

\`//\` says: *"Throw away the leftovers. Just tell me the whole-number answer."*

| You write | Means | Answer |
|---|---|---|
| \`17 // 5\` | 17 cookies split between 5 friends | \`3\` |
| \`20 // 4\` | 20 cookies, 4 friends, splits evenly | \`5\` |
| \`7 // 2\`  | 7 cookies, 2 friends | \`3\` |

---

## 🦸 Super-power #2 — \`%\` The remainder (the "leftovers")

Now what about the **2 cookies** that didn't get shared? Those are the **leftovers**. In Python, \`%\` (called *modulo*, but you can just call it "the leftovers") tells you exactly how many are left.

\`\`\`python
print(17 % 5)   # 2
\`\`\`

| You write | Means | Answer |
|---|---|---|
| \`17 % 5\` | leftover after splitting 17 between 5 | \`2\` |
| \`12 % 4\` | 12 splits perfectly into 4 (3 each) | \`0\` |
| \`11 % 3\` | 11 = 3 × 3 + 2 | \`2\` |

> 🤯 **Mini-trick:** \`%\` is a secret odd/even detector!
> - Every **even** number \`% 2\` is **\`0\`** (no leftover, because evens split in half perfectly).
> - Every **odd** number \`% 2\` is **\`1\`** (one always left over).
>
> Try these in your head:
> - \`8 % 2\` → \`0\`
> - \`9 % 2\` → \`1\`
> - \`100 % 2\` → \`0\`
>
> Easy!

---

## 🦸 Super-power #3 — \`**\` Powers (multiply by itself)

You probably know that \`2 × 2 = 4\`. And \`2 × 2 × 2 = 8\`. And \`2 × 2 × 2 × 2 = 16\`. Writing those by hand gets boring fast. 😴

So coders invented a shortcut: \`**\`, which means *"to the power of"*.

\`\`\`python
print(2 ** 10)   # 1024
\`\`\`

That line says, *"two, times itself, ten times."* The answer is **1024** — a number you'll see *everywhere* in computers (it's why your phone has memory in "GB" — gigabytes — which is built on powers of 2).

| You write | What it means | Answer |
|---|---|---|
| \`3 ** 2\` | 3 × 3 | \`9\` |
| \`5 ** 3\` | 5 × 5 × 5 | \`125\` |
| \`2 ** 8\` | 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 | \`256\` |
| \`10 ** 6\` | 10 × 10 × 10 × 10 × 10 × 10 | \`1000000\` 😲 |

> 🧠 **Did you know?** A chessboard has 64 squares. If you put 1 grain of rice on the first, 2 on the second, 4 on the third (doubling each time), the last square needs \`2 ** 63\` grains — more than all the rice in the world! Powers grow *fast.*

---

## 🎯 The "\`5.0\` surprise" — solved!

Back to the strange thing: \`20 / 4\` gave us \`5.0\`, not \`5\`. Why the dot zero?

Here's the deal: Python has **two** divide buttons.

- \`/\` is the **"give me an exact answer with decimals"** divider. It never throws away a leftover. So even when the answer is a whole number, it writes \`.0\` to remind you, *"yep, this is a decimal."*
- \`//\` is the **"whole number only, please"** divider. The one you used for the cookies.

| Operator | Type of answer | Example | Answer |
|---|---|---|---|
| \`/\`  | Always decimal | \`8 / 2\`    | \`4.0\` |
| \`//\` | Always whole   | \`8 // 2\`   | \`4\` |
| \`/\`  | Decimal again  | \`10 / 4\`   | \`2.5\` |
| \`//\` | Whole + leftover | \`10 // 4\` | \`2\` |

Quick check — what would each of these print?

| You write | Answer |
|---|---|
| \`print(9 / 3)\`   | \`3.0\` |
| \`print(9 // 3)\`  | \`3\` |
| \`print(10 / 3)\`  | \`3.333…\` |
| \`print(10 // 3)\` | \`3\` |

Notice the pattern: \`//\` always drops the decimal part.

---

## 📋 What you'll do in this lesson

You'll work through **20 little steps**, each one a tiny program. For each step you'll:

1. ▶️ **Read** a small program and try to guess what it prints.
2. 🏃 **Run** it to check — were you right?
3. ✍️ **Tweak it or write your own** to make a different answer appear.
4. 🚀 The **last few steps** ask you to write a program from scratch. Solving the final one unlocks the next lesson!

---

## 💡 Three things to remember

- 🖨️ \`print(...)\` shows whatever is inside the brackets.
- 🧮 \`+\` \`-\` \`*\` \`/\` are the same as on a calculator; \`//\`, \`%\`, and \`**\` are Python's bonus super-powers.
- 🤝 \`/\` always gives a decimal. \`//\` gives a whole number. \`%\` gives the leftover.

**It's totally fine to forget some of this!** Coders use \`/\` vs \`//\` wrong all the time. The trick is to *try it and see*. That's exactly what the next 20 steps are for. Let's go! 💪
`,
};

const data = JSON.parse(readFileSync(FILE, 'utf8'));
let updated = 0;
for (const mod of data.modules) {
  for (const lesson of mod.lessons) {
    if (NEW_CONTENT_BY_SLUG[lesson.slug]) {
      const oldLen = lesson.content.length;
      lesson.content = NEW_CONTENT_BY_SLUG[lesson.slug];
      console.log(`✏️  ${lesson.slug}: ${oldLen} → ${lesson.content.length} chars`);
      updated++;
    }
  }
}
writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
console.log(`\nUpdated ${updated} lesson(s). Re-run \`npm run import-courses\` to push to WP.`);
