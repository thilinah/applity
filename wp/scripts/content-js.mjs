#!/usr/bin/env node
/**
 * Content migration for the JavaScript "Zero to Algorithms" course.
 * Mirrors the Python + PHP rewrites — same kid-friendly tone, story hooks,
 * and math metaphors — but with JS syntax.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'applity', 'seeds', 'courses', 'js-zero-to-algorithms.json');

const CONTENT = {

'output-and-expressions': `# 🎯 Output & Expressions — Tell the computer what to show

## 🌟 Welcome, future coder!

Pretend you have a tiny robot friend who lives inside your computer. 🤖 You can ask that robot to do *anything* — print messages, do math, build games, even run websites. But only if you speak its language.

That language is called **JavaScript** — the language of the web. Today you'll learn its very first magic word:

> **console.log**

Say it out loud: *"console dot log."* That's how you tell the robot, *"Hey — show this on the screen!"*

---

## 🖨️ \`console.log()\` — your robot's voice

\`\`\`javascript
console.log("Hello, world!");
console.log(2 + 3);
\`\`\`

Before you run that, take a guess. **What will the screen show?**

It shows **two lines**:
\`\`\`
Hello, world!
5
\`\`\`

The robot reads from top to bottom, one line at a time, just like you read a book. 📖 First it shouted *Hello, world!*, then it figured out that *2 + 3 = 5* and shouted **5**.

> 🍰 **Recipe rule:** Code runs top to bottom, never skipping. Imagine a cake recipe that said *"Step 3: stir. Step 1: crack the eggs."* — total chaos. JS won't get those out of order.

Every JavaScript statement ends with a **semicolon** \`;\` — that's the language's period. JS often forgives you for forgetting one, but writing them is a good habit.

---

## 🧮 JavaScript is a calculator — with super-powers

You already know \`+\`, \`-\`, \`*\`, \`/\`. JS has all of them, plus three super-powers.

| Math word | JS | Example | Answer |
|---|---|---|---|
| plus      | \`+\` | \`3 + 4\` | \`7\` |
| minus     | \`-\` | \`10 - 6\` | \`4\` |
| times     | \`*\` | \`5 * 6\` | \`30\` |
| divide    | \`/\` | \`20 / 4\` | \`5\` |
| power     | \`**\` | \`2 ** 10\` | \`1024\` |
| leftover  | \`%\` | \`17 % 5\` | \`2\` |

---

## 🦸 Super-power #1 — \`%\` The leftover (modulo)

Picture **17 cookies** 🍪 shared between **5 friends**. Each gets 3 (that's 15 cookies), and **2 are left**.

\`\`\`javascript
console.log(17 % 5);    // 2
\`\`\`

\`%\` (called *modulo*, but you can just call it "the leftover") tells you what's left after dividing.

| You write | Means | Answer |
|---|---|---|
| \`17 % 5\` | leftover after 17 split into 5 | \`2\` |
| \`12 % 4\` | 12 splits perfectly | \`0\` |
| \`11 % 3\` | 11 = 3×3 + 2 | \`2\` |

> 🤯 **Secret odd/even detector!**
> - Any even number \`% 2\` is \`0\`.
> - Any odd number \`% 2\` is \`1\`.
>
> Try these in your head:
> - \`8 % 2\` → \`0\`
> - \`9 % 2\` → \`1\`
> - \`100 % 2\` → \`0\`

---

## 💥 Super-power #2 — \`**\` Powers

You probably know \`2 × 2 = 4\`. And \`2 × 2 × 2 = 8\`. Writing those out gets boring. **\`**\`** is the shortcut.

\`\`\`javascript
console.log(2 ** 10);    // 1024
\`\`\`

That says *"two, times itself, ten times"* and gives **1024** — a number you'll see *everywhere* in computers.

| You write | Means | Answer |
|---|---|---|
| \`3 ** 2\` | 3 × 3 | \`9\` |
| \`5 ** 3\` | 5 × 5 × 5 | \`125\` |
| \`2 ** 8\` | 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 | \`256\` |
| \`10 ** 6\` | 10 × 10 × 10 × 10 × 10 × 10 | \`1000000\` 😲 |

> 🧠 **Did you know?** A chessboard has 64 squares. Put 1 grain of rice on the first, 2 on the second, 4 on the third (doubling each step), and the last square needs \`2 ** 63\` grains — more than all the rice in the world. Powers grow *fast.*

---

## ➗ Whole-number division — \`Math.floor\`

JS's \`/\` always gives a decimal answer when the division isn't even:

\`\`\`javascript
console.log(20 / 4);    // 5
console.log(17 / 5);    // 3.4
\`\`\`

For **just the whole-number part**, use \`Math.floor\`:

\`\`\`javascript
console.log(Math.floor(17 / 5));    // 3
console.log(Math.floor(20 / 4));    // 5
\`\`\`

\`Math.floor\` rounds **down** (towards 0 for positive numbers). It's like saying, *"give me only the whole bit."*

---

## 📋 What you'll do in this lesson

You'll work through **20 little steps**:

1. ▶️ Read a tiny program and guess what it prints.
2. 🏃 Run it.
3. ✍️ Tweak it to print something different.
4. 🚀 The last few steps ask you to write a program from scratch. Finishing it unlocks the next lesson!

---

## 💡 Three things to remember

- 🖨️ \`console.log(...)\` shows whatever you give it.
- 🧮 \`+\` \`-\` \`*\` \`/\` are like a calculator. \`%\` is the leftover. \`**\` is power.
- ⚠️ End statements with a **semicolon** \`;\` (good habit).

It's totally fine to forget some of this. That's exactly what the next 20 steps are for. Let's go! 💪
`,

'variables-and-assignment': `# 📦 Variables & Assignment — Boxes that remember stuff

## 🎒 The "lunchbox" idea

A **variable** is a labelled box. You write \`let\` to make one, the name is the label, and \`=\` puts something inside.

\`\`\`javascript
let score = 10;
console.log(score);    // 10
score = 25;
console.log(score);    // 25
\`\`\`

Read out loud: *"let score equal 10. Show score. Score equals 25. Show score."*

> ⚠️ **\`=\` is NOT "is equal to" in code!** In maths it is. In JS, \`=\` means *"take what's on the right and put it into the box on the left."* That's why \`score = score + 1;\` works — it means *"open the box, add 1, put it back."*

---

## 🔒 \`let\` vs \`const\` — change vs lock

JS gives you **two** ways to declare variables:

| Keyword | Behaviour | Use when… |
|---|---|---|
| \`let\` | can be changed later | the value will update (score, count) |
| \`const\` | locked — can never be reassigned | the value never changes (PI, NAMES) |

\`\`\`javascript
let score = 10;
score = 20;                  // ✅ allowed

const PI = 3.14159;
PI = 4;                      // 💥 TypeError: Assignment to constant variable
\`\`\`

> 🎯 **Pro habit:** start with \`const\`. Only switch to \`let\` when you actually need to change the value. It makes your code easier to trust.

---

## 🪄 Updating a variable using itself

\`\`\`javascript
let score = 10;
score = score + 5;
console.log(score);    // 15
\`\`\`

Step-by-step:

1. \`score\` starts at **10**.
2. \`score = score + 5\` computes \`10 + 5 = 15\` and puts it back.

Shorter forms (everywhere in real JS):

| Long way | Short way |
|---|---|
| \`score = score + 1;\` | \`score += 1;\` or \`score++;\` |
| \`score = score - 2;\` | \`score -= 2;\` |
| \`score = score * 3;\` | \`score *= 3;\` |
| \`score = score / 2;\` | \`score /= 2;\` |

\`score++\` (just +1) is one of the most-typed lines in all of JavaScript.

---

## 🎯 Naming rules

- ✅ Start with a letter, \`_\`, or \`$\`.
- ✅ Then letters, digits, underscores.
- ❌ No spaces (\`my score\` invalid).
- ❌ Can't start with a digit.
- ⚠️ **Case matters!** \`score\` and \`Score\` are different.

Pick names that explain themselves:

| Mystery 🤔 | Helpful 🎉 |
|---|---|
| \`let x = 10;\` | \`let age = 10;\` |
| \`let a = "Sam";\` | \`let name = "Sam";\` |

---

## 📸 Snapshot, not a link (for simple values)

Copying a number or string into another variable copies the value:

\`\`\`javascript
let a = 7;
let b = a;
a = 100;
console.log(a);   // 100
console.log(b);   // 7
\`\`\`

When \`b = a;\` ran, \`a\` was 7, so \`b\` got 7. After that, \`b\` doesn't care what \`a\` does.

(For arrays and objects, things work differently — we'll see that later.)

---

## 📋 What you'll do in this lesson

- 🧮 Make a variable, change it, print it.
- 🎮 Track a score that goes up and down.
- 🔒 Practise using \`const\` for values that shouldn't change.
- 🚀 Final step: combine these ideas. Finishing it unlocks the next lesson!

> 💡 Mixing up \`=\` (assign) and \`===\` (compare — next module) is the **#1 mistake every coder makes**. Just check, fix, run again.
`,

'strings-and-fstrings': `# 🧵 Strings & Templates — Working with words

## ✏️ A "string" is just text

Anything in quotes is a **string** — letters threaded together like beads. 🧵 JS gives you **three** types of quotes:

| Quotes | Use |
|---|---|
| \`"..."\` | normal text |
| \`'...'\` | also normal text |
| \`\\\`...\\\`\` | **template literal** — magic! |

\`\`\`javascript
let name = "Sam";
console.log("Hi " + name + "!");
console.log('Single quotes work too');
\`\`\`

---

## 🔗 Concatenation — \`+\` glues strings together

In JS, **\`+\`** sticks strings together:

\`\`\`javascript
console.log("ha" + "ha" + "!");    // haha!
console.log("=" + "=" + "=");      // ===
\`\`\`

You can use \`+=\` to keep building:

\`\`\`javascript
let greeting = "Hello";
greeting += ", world!";
console.log(greeting);    // Hello, world!
\`\`\`

> ⚠️ **\`+\` does math OR concatenation depending on types.**
> - \`5 + 3\` → \`8\` (math)
> - \`"5" + 3\` → \`"53"\` (concat — the number 3 became "3")
> - \`5 + "3"\` → \`"53"\` (same — the string wins)
>
> When in doubt, convert first with \`Number(x)\` or \`String(x)\`.

---

## 🪄 Template literals — the cool way

The backtick \`\\\`...\\\`\` quote lets you drop **values straight into text** using \`\${...}\`:

\`\`\`javascript
let name = "Sam";
let coins = 5;
console.log(\`Hi \${name}, you have \${coins} coins.\`);
// → Hi Sam, you have 5 coins.
\`\`\`

Anything between \`\${ }\` is computed and dropped in. Including math:

\`\`\`javascript
let score = 7;
console.log(\`Double the score is \${score * 2}.\`);
// → Double the score is 14.
\`\`\`

> 🪅 **Template literals are your new best friend.** Once you try them, you won't go back to \`+\`. Pros use them all day.

You can even break across multiple lines:

\`\`\`javascript
let msg = \`Hi there,
Welcome to Applity!\`;
\`\`\`

---

## 🔢 Counting characters — \`.length\`

\`\`\`javascript
console.log("hello".length);     // 5
console.log("applity".length);   // 7
\`\`\`

Note: \`.length\` has **no brackets** — it's a property, not a function.

---

## 🔁 Repeat a string — \`.repeat\`

\`\`\`javascript
console.log("-".repeat(20));     // --------------------
console.log("hi".repeat(3));     // hihihi
\`\`\`

---

## 🔠 Quick case helpers

\`\`\`javascript
console.log("hello".toUpperCase());   // HELLO
console.log("HELLO".toLowerCase());   // hello
\`\`\`

We'll see lots more in Module 8.

---

## 📋 What you'll do in this lesson

- ✏️ Make strings with all three quote types.
- 🔗 Glue strings with \`+\`.
- 🪄 Use **template literals** to drop variables into text.
- 🚀 Final step: print a small "scoreboard." Finishing it unlocks the next lesson!

> 💡 If you see "SyntaxError: Unexpected token", you probably forgot a closing quote or backtick. Look at the line and add the missing one.
`,

'if-else': `# 🛤️ if / else — Letting your program choose

## 🛣️ Picture two roads

Until now every line ran no matter what. \`if\` lets your program **make a choice**:

- If it's raining → take an umbrella ☔
- Otherwise → wear sunglasses 🕶️

\`\`\`javascript
let n = 7;
if (n % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}
\`\`\`

Output: \`odd\` — because 7 leaves a leftover of 1.

Read it as English: *"If n's remainder when divided by 2 is 0, print 'even'. Otherwise, print 'odd'."*

JS groups lines with **curly braces** \`{ }\`. The condition goes inside **round brackets** \`( )\`.

---

## ⚖️ \`=\` vs \`==\` vs \`===\`

JS has **three** equals operators. (Yes, three.)

| Symbol | Means | Example |
|---|---|---|
| \`=\` | assign — put value into box | \`let score = 10;\` |
| \`==\` | "loosely equal" (sneaky!) | \`5 == "5"\` is \`true\` |
| \`===\` | "exactly equal" — same value AND type | \`5 === "5"\` is \`false\` |

> 🎯 **Always use \`===\`.** It's stricter and avoids weird surprises. Pros call \`==\` "the evil twin" because of how strange its rules are.

The classic bug: writing \`if (score = 10)\` instead of \`if (score === 10)\`. The first assigns 10 to score, and the condition is "truthy" so it always runs. Be careful.

---

## 🔎 Comparison operators

| Symbol | Means | Example | Answer |
|---|---|---|---|
| \`===\` | strict equal | \`5 === 5\` | \`true\` |
| \`!==\` | strictly not equal | \`5 !== 3\` | \`true\` |
| \`<\`   | less than | \`3 < 5\` | \`true\` |
| \`>\`   | greater than | \`5 > 3\` | \`true\` |
| \`<=\`  | less than or equal | \`5 <= 5\` | \`true\` |
| \`>=\`  | greater than or equal | \`5 >= 6\` | \`false\` |

---

## 🌳 \`else\` — the "otherwise" branch

\`else\` runs only when the \`if\` condition is **false**:

\`\`\`javascript
let age = 12;
if (age >= 13) {
    console.log("teen");
} else {
    console.log("kid");
}
\`\`\`

Since 12 isn't ≥ 13, it prints \`kid\`.

---

## ✂️ Many lines inside an \`if\`

\`\`\`javascript
let score = 85;
if (score >= 60) {
    console.log("Passed! 🎉");
    console.log(\`Score: \${score}\`);
    console.log("Great work!");
}
console.log("Done");
\`\`\`

All three lines inside \`{ }\` run together. The last \`console.log\` runs no matter what.

---

## 📋 What you'll do in this lesson

- 🔍 Use \`===\` to check exact equality.
- ☀️ Use \`<\`, \`>\`, \`<=\`, \`>=\` to compare numbers.
- 🛤️ Pick between two messages with \`if\` / \`else\`.
- 🚀 Final step: write a program that decides if a number is positive, negative, or zero. Solving it unlocks the next lesson!
`,

'booleans-and-comparisons': `# ✅ Booleans & Comparisons — Yes / No values

## 🔘 Meet \`true\` and \`false\`

JS has a tiny type with exactly two values:

- \`true\` — yes / on / correct ✅
- \`false\` — no / off / wrong ❌

\`\`\`javascript
let isRaining = true;
let isSunny = false;
console.log(isRaining);    // true
console.log(isSunny);      // false
\`\`\`

> 🅻 Lowercase only: \`true\`, \`false\`. \`True\` (capital T) is a SyntaxError — JS thinks it's a variable name you haven't defined.

---

## 🤔 Where do booleans come from?

Every comparison gives a boolean:

\`\`\`javascript
console.log(5 > 3);          // true
console.log(10 === 9);       // false
console.log("a" === "A");    // false  (capitals count!)
\`\`\`

| You write | Question | Answer |
|---|---|---|
| \`7 < 9\` | "is 7 less than 9?" | \`true\` |
| \`7 < 7\` | "is 7 less than 7?" | \`false\` |
| \`7 <= 7\` | "is 7 ≤ 7?" | \`true\` |
| \`"cat" === "dog"\` | "same word?" | \`false\` |

---

## 📦 Storing the answer

Because booleans are values, you can put them in a variable:

\`\`\`javascript
let score = 85;
let passed = score >= 60;
console.log(passed);    // true
\`\`\`

Then use it in an \`if\`:

\`\`\`javascript
if (passed) {
    console.log("Nice work! 🎉");
} else {
    console.log("Try again 💪");
}
\`\`\`

\`if (passed)\` is enough — no need for \`if (passed === true)\`. The variable already IS a boolean.

---

## 🪞 Flipping with \`!\`

The exclamation mark **\`!\`** flips a boolean — read it as "not":

| You write | Answer |
|---|---|
| \`!true\` | \`false\` |
| \`!false\` | \`true\` |
| \`!(5 === 5)\` | \`false\` |

\`\`\`javascript
let isRaining = false;
if (!isRaining) {
    console.log("Go outside 🌳");
}
\`\`\`

Reads as: *"if NOT raining."*

---

## 🧠 "Truthy" and "falsy" — a tiny preview

JS quietly treats some non-boolean values as if they were true or false:

- \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\` are **falsy**.
- Everything else (including \`"0"\`, \`[]\`, \`{}\`) is **truthy**.

So \`if (0)\` skips. \`if (5)\` runs. \`if ("")\` skips. \`if ("hi")\` runs.

Useful for "is this thing set and not empty?" — but it's where a lot of bugs hide. Don't worry about all the rules now.

---

## 📋 What you'll do in this lesson

- 🟢 Print \`true\` and \`false\` directly.
- ❓ Make comparisons and store the answer.
- 🪞 Flip booleans with \`!\`.
- 🚀 Final step: write a small "is this number even?" checker. Solving it unlocks the next lesson!
`,

'for-and-range': `# 🔁 for loops — Doing things many times

## 🎯 The problem with copy-paste

Printing "Hello" five times by copy-pasting five \`console.log\` lines is boring. 😴 And what about 1000 times? A **\`for\` loop** does the repeating:

\`\`\`javascript
for (let i = 0; i < 5; i++) {
    console.log("Hello");
}
\`\`\`

Output:
\`\`\`
Hello
Hello
Hello
Hello
Hello
\`\`\`

JS's \`for\` has three parts inside the brackets, separated by semicolons:

\`\`\`
for ( start ;  keep going while this is true ;  do at end of each round ) {
\`\`\`

Reading our example:

| Part | What | Does |
|---|---|---|
| \`let i = 0\` | start | begin with i = 0 |
| \`i < 5\` | keep going while | run while i is less than 5 |
| \`i++\` | end of round | add 1 to i |

So \`i\` is 0, 1, 2, 3, 4. That's 5 rounds. When \`i\` becomes 5, the condition \`5 < 5\` is false → stop.

> 🪪 \`i\` stands for "index" or "iteration" — coder tradition.

---

## 🔢 Using the counter

\`\`\`javascript
for (let i = 1; i <= 5; i++) {
    console.log(i * 2);
}
\`\`\`

Prints the 2-times table: 2, 4, 6, 8, 10.

| Loop round | i | Prints |
|---|---|---|
| start | 1 | 2 |
| next | 2 | 4 |
| next | 3 | 6 |
| next | 4 | 8 |
| next | 5 | 10 |
| 6 ≤ 5? no | stop | — |

---

## ↩️ Count down

\`\`\`javascript
for (let i = 10; i > 0; i--) {
    console.log(i);
}
console.log("Lift off! 🚀");
\`\`\`

\`i--\` is the opposite of \`i++\` — subtract 1. Counts 10, 9, 8, …, 1, then prints "Lift off! 🚀".

---

## 🪜 "Step by 2"

\`\`\`javascript
for (let i = 0; i <= 20; i += 2) {
    console.log(i);
}
\`\`\`

Any change you can write in the third part works — \`i += 5\`, \`i *= 2\`, anything.

---

## 🚪 What's inside vs outside

\`\`\`javascript
for (let i = 0; i < 3; i++) {
    console.log("inside");     // runs 3 times
}
console.log("outside");        // runs once at the end
\`\`\`

Output:
\`\`\`
inside
inside
inside
outside
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔁 Print things multiple times.
- 🔢 Use the counter for math and patterns.
- ↩️ Count down for a launch.
- 🚀 Final step: print a multiplication table. Solving it unlocks the next lesson!

> 💡 If your loop runs forever, check the **third part** — you probably forgot to update \`i\`.
`,

'accumulators': `# ➕ Accumulators — Adding stuff up in a loop

## 🛒 The shopping-cart pattern

5 items at the store: £3, £4, £2, £6, £1. Total? In your head: 0 → 3 → 7 → 9 → 15 → 16. **£16.** 💷

That running-total variable is called an **accumulator** — it *accumulates* (gathers up) the answer.

\`\`\`javascript
let total = 0;
for (const price of [3, 4, 2, 6, 1]) {
    total = total + price;
}
console.log(total);    // 16
\`\`\`

That \`for ... of\` loop is JS's "for each item in the list" loop. It hands you one item at a time as \`price\`.

Walk through:

| Loop step | \`price\` | \`total\` before | \`total\` after |
|---|---|---|---|
| 1 | 3 | 0 | 3 |
| 2 | 4 | 3 | 7 |
| 3 | 2 | 7 | 9 |
| 4 | 6 | 9 | 15 |
| 5 | 1 | 15 | 16 |

---

## ⚡ The \`+=\` shortcut

\`total = total + price;\` has a shorter form: \`total += price;\` — same thing, less typing.

\`\`\`javascript
let total = 0;
for (const price of [3, 4, 2, 6, 1]) {
    total += price;
}
console.log(total);    // 16
\`\`\`

You'll use \`+=\` *all the time* with accumulators.

---

## 🔢 Counting — same pattern, +1 each time

Counting how many items match a rule? Add **1** each match.

\`\`\`javascript
let evens = 0;
for (const n of [3, 4, 7, 10, 2, 5, 6]) {
    if (n % 2 === 0) {
        evens++;
    }
}
console.log(evens);    // 4
\`\`\`

The numbers 4, 10, 2, 6 are even, so the counter ends at **4**.

> 🪙 **Think of the counter as a piggy bank.** Each time the rule is true, drop in a coin.

---

## 🧮 Sum 1 to 100 — the classic

\`\`\`javascript
let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);    // 5050
\`\`\`

Young Carl Gauss did this in his head as a kid. You did it in 5 lines.

---

## ✖️ Multiplying — start at 1, not 0!

\`\`\`javascript
let product = 1;
for (const n of [2, 3, 5]) {
    product *= n;
}
console.log(product);    // 30
\`\`\`

| Pattern | Starting box | Operation |
|---|---|---|
| Sum     | 0 | \`+=\` |
| Product | 1 | \`*=\` |
| Count   | 0 | \`++\` |

---

## ✨ The \`reduce\` shortcut — a peek ahead

JavaScript has a built-in for the accumulator pattern called \`.reduce\`:

\`\`\`javascript
const total = [3, 4, 2, 6, 1].reduce((sum, p) => sum + p, 0);
console.log(total);    // 16
\`\`\`

It's the same thing — \`0\` is the starting box, \`sum + p\` is the operation. Don't worry if it looks weird now; we'll meet it properly later.

---

## 📋 What you'll do in this lesson

- 🛒 Add up a list of numbers.
- 🔢 Count how many items match a condition.
- ✖️ Multiply numbers together.
- 🚀 Final step: compute the average of a list. Solving it unlocks the next lesson!

> 💡 If your total is wrong, the #1 thing to check is: did you start your accumulator at 0 (for sums) or 1 (for products)?
`,

'types-and-conversion': `# 🏷️ Types & Conversion — Telling apples from oranges

## 🍎🍊 Every value has a type

\`5\` and \`"5"\` look the same on paper, but to JS they're completely different:

- \`5\` is a **number** — you can do math.
- \`"5"\` is a **string** — text, not a number.

You can ask JS what type something is:

\`\`\`javascript
console.log(typeof 5);         // "number"
console.log(typeof 5.5);       // "number"  (JS has just one numeric type!)
console.log(typeof "5");       // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"  (a famous JS quirk!)
\`\`\`

The types you'll meet most:

| Type | What it is | Examples |
|---|---|---|
| \`number\` | any number — int or decimal | \`5\`, \`3.14\`, \`-42\` |
| \`string\` | text | \`"hi"\`, \`"123"\` |
| \`boolean\` | yes/no | \`true\`, \`false\` |
| \`undefined\` | "no value yet" | \`let x;\` |
| \`null\` | "deliberately nothing" | \`let x = null;\` |

> 🌟 **JS uses ONE number type** for everything (unlike Python's int vs float). \`5\` and \`5.0\` are the same thing in JS.

---

## 🔀 Type matters in operations

| Expression | Result | Why |
|---|---|---|
| \`5 + 3\` | \`8\` | math |
| \`"5" + "3"\` | \`"53"\` | concatenation (string + string) |
| \`5 + "3"\` | \`"53"\` 😲 | string wins — JS converts 5 to "5" |
| \`"5" - 3\` | \`2\` 😲 | only \`+\` overlaps; \`-\` always means math |

> ⚠️ \`+\` is the **only** sneaky operator. \`-\`, \`*\`, \`/\` always mean math and convert strings to numbers automatically.

---

## 🪄 Conversion functions — the translators

When you want to convert on purpose:

| Function | Turns into | Example |
|---|---|---|
| \`Number(x)\` | number | \`Number("42")\` → \`42\` |
| \`String(x)\` | string | \`String(7)\` → \`"7"\` |
| \`Boolean(x)\` | boolean | \`Boolean(0)\` → \`false\` |
| \`parseInt(x)\` | whole number | \`parseInt("3.9")\` → \`3\` |
| \`parseFloat(x)\` | decimal | \`parseFloat("3.14")\` → \`3.14\` |

\`\`\`javascript
console.log(Number("42"));     // 42
console.log(String(7));        // "7"
console.log(parseInt("3.9"));  // 3  (chops the decimal!)
\`\`\`

---

## 🪤 The \`NaN\` trap

If you try \`Number("hello")\`, you don't get a crash — you get a special value:

\`\`\`javascript
console.log(Number("hello"));    // NaN
\`\`\`

\`NaN\` means "Not a Number." It's contagious — any math with \`NaN\` is still \`NaN\`:

\`\`\`javascript
console.log(NaN + 5);            // NaN
console.log(Number("hi") * 2);   // NaN
\`\`\`

You can check for it with \`Number.isNaN(x)\`.

---

## 🧪 Quick predictions

| You write | Result |
|---|---|
| \`parseInt("3.9")\` | \`3\` |
| \`Math.round(3.9)\` | \`4\` |
| \`Number("12") + 3\` | \`15\` |
| \`String(true)\` | \`"true"\` |
| \`Boolean("")\` | \`false\` |

---

## 📋 What you'll do in this lesson

- 🏷️ Use \`typeof\` to see what type values are.
- 🔀 Convert between number, string, boolean.
- ⚠️ Practise \`===\` to avoid type surprises.
- 🚀 Final step: build a tiny calculator. Solving it unlocks the next lesson!
`,

'operators-in-depth': `# 🧮 Operators in Depth — The order of operations

## 📐 You already know this from maths

In maths you learned "brackets first, then multiply, then add." JS follows the same rules.

\`\`\`javascript
console.log(2 + 3 * 4);       // 14, not 20
console.log((2 + 3) * 4);     // 20
\`\`\`

Without brackets, JS does \`3 * 4 = 12\` first, then adds 2 → **14**.

---

## 🏆 The order (most-eager → least)

| Step | Operators | What |
|---|---|---|
| 1 | \`()\` | brackets first, always |
| 2 | \`**\` | powers (right-to-left!) |
| 3 | \`*\`, \`/\`, \`%\` | multiply, divide, leftover |
| 4 | \`+\`, \`-\` | add, subtract |
| 5 | \`<\`, \`>\`, \`===\`, etc. | comparisons |
| 6 | \`!\`, \`&&\`, \`||\` | boolean glue |

Same-step operators go **left to right** (except \`**\`). So \`10 - 4 - 3\` is \`(10 - 4) - 3 = 3\`.

> 🎯 **Pro habit:** when unsure, add brackets. \`(2 + 3) * 4\` is always clear.

---

## 🪜 Powers are special — right to left

\`**\` is the only operator that goes **right to left**:

\`\`\`javascript
console.log(2 ** 3 ** 2);    // 512
\`\`\`

Why 512? JS evaluates it as \`2 ** (3 ** 2) = 2 ** 9 = 512\`, not \`(2 ** 3) ** 2 = 64\`.

You'll rarely write nested powers in real code. Good to know.

---

## 🪞 The unary minus

\`-5\` and \`-x\` use a minus sign that doesn't subtract — it flips the sign. That's the **unary minus**.

| You write | Means |
|---|---|
| \`-5\` | negative five |
| \`-x\` | the opposite of x |
| \`5 - 3\` | 5 take away 3 |

---

## 🧠 Quick quiz

| You write | Answer | Why |
|---|---|---|
| \`10 - 2 * 3\`   | \`4\`  | \`2*3=6\`, then \`10-6\` |
| \`(10 - 2) * 3\` | \`24\` | brackets force subtract first |
| \`2 ** 3 + 1\`   | \`9\`  | \`**\` before \`+\` |
| \`20 % 7 % 3\`   | \`0\`  | left-to-right: \`20%7=6\`, \`6%3=0\` |
| \`8 / 2 * 2\`    | \`8\`  | same level, left-to-right |

That last one is famously misread by adults!

---

## ✍️ "Tax + tip" example

\`\`\`javascript
const price = 12;
const tax = price * 0.08;
const tip = price * 0.15;
const total = price + tax + tip;
console.log(total);    // 13.76
\`\`\`

Small expressions feed into bigger ones. That's how every real program is built.

---

## 🔗 \`+\` warning — the type trap

\`\`\`javascript
console.log(1 + 2 + "3");    // "33" 😲  (1+2=3, then "3"+"3"="33")
console.log("1" + 2 + 3);    // "123" (string wins from the start)
\`\`\`

When mixing strings and numbers with \`+\`, **order matters**. Convert with \`Number(x)\` if unsure.

---

## 📋 What you'll do in this lesson

- 📐 Predict expression results using order of operations.
- 🪞 Use brackets to force the order you want.
- ✍️ Build small calculators.
- 🚀 Final step: convert temperatures or compute a bill. Solving it unlocks the next lesson!
`,

'elif-and-nesting': `# 🪜 else if & Nesting — More than two roads

## 🛣️ \`if\` / \`else\` had 2 roads. We need more.

Grading a test:

- 90+ → A 🏆
- 80–89 → B 🥈
- 70–79 → C 🥉
- below 70 → try again 💪

\`if\` / \`else\` alone isn't enough. You need **\`else if\`** (two words in JS) to stack conditions:

\`\`\`javascript
let score = 82;
if (score >= 90) {
    console.log("A 🏆");
} else if (score >= 80) {
    console.log("B 🥈");
} else if (score >= 70) {
    console.log("C 🥉");
} else {
    console.log("Try again 💪");
}
\`\`\`

JS reads top to bottom, **stops at the first true**, runs that block, and skips the rest. Score 82 → prints \`B 🥈\`.

---

## 🔁 Why order matters

\`\`\`javascript
// 🚫 BUG: every score ≥ 70 will print "C"
if (score >= 70) {
    console.log("C");
} else if (score >= 80) {
    console.log("B");
} else if (score >= 90) {
    console.log("A");
}
\`\`\`

A score of 95 is ≥ 70, so JS prints "C" and stops. **Rule:** check from the strictest condition first (highest grade) and work down.

> 🪜 **Mental picture:** else-if is a staircase. Put the tallest step at the top.

---

## 🪆 Nesting — \`if\` inside \`if\`

Sometimes a second question only makes sense after the first:

\`\`\`javascript
let age = 14;
let hasTicket = true;

if (age >= 13) {
    if (hasTicket) {
        console.log("Enjoy the movie 🍿");
    } else {
        console.log("Sorry, you need a ticket 🎟️");
    }
} else {
    console.log("Too young for this film 🚫");
}
\`\`\`

The inner \`if\` only runs when the outer one is true. Indent deeper so the structure is visible.

---

## ⚖️ When to use \`else if\` vs nesting

| Situation | Use |
|---|---|
| Many parallel options, only one runs | \`else if\` ladder |
| One question depends on another | nested \`if\` |

For grades → \`else if\`. For "ticket only if old enough" → nested.

---

## 🧪 Read-and-predict

\`\`\`javascript
let n = 0;
if (n > 0) {
    console.log("positive");
} else if (n < 0) {
    console.log("negative");
} else {
    console.log("zero");
}
\`\`\`

Answer: \`zero\`. First two are false, so \`else\` runs.

---

## 📋 What you'll do in this lesson

- 🪜 Use \`else if\` for more than two options.
- 🪆 Nest \`if\`s to ask follow-up questions.
- 🎯 Build a grade-band program.
- 🚀 Final step: a "did this player win?" check. Solving it unlocks the next lesson!
`,

'boolean-logic': `# 🔗 Boolean Logic — \`&&\`, \`||\`, \`!\`

## 🚪 Two doors at once

JS glues booleans with three little operators:

| Symbol | Word | Means |
|---|---|---|
| \`&&\` | and | both sides must be true |
| \`||\` | or  | at least one side must be true |
| \`!\`  | not | flip true ↔ false |

---

## 🤝 \`&&\` — both must be true

\`\`\`javascript
let sunny = true;
let homeworkDone = false;
if (sunny && homeworkDone) {
    console.log("Pool time! 🏊");
} else {
    console.log("Maybe later.");
}
\`\`\`

Output: \`Maybe later.\` — \`homeworkDone\` is false.

| Left | Right | \`&&\` |
|---|---|---|
| true | true | true |
| true | false | false |
| false | true | false |
| false | false | false |

---

## 🤷 \`||\` — at least one must be true

\`\`\`javascript
let cold = false;
let raining = true;
if (cold || raining) {
    console.log("Grab a jacket 🧥");
}
\`\`\`

Output: \`Grab a jacket 🧥\`. \`||\` is *inclusive* — if both are true, result is still true.

| Left | Right | \`||\` |
|---|---|---|
| true | true | true |
| true | false | true |
| false | true | true |
| false | false | false |

---

## 🪞 \`!\` — flip it

\`\`\`javascript
console.log(!true);          // false
console.log(!false);         // true
console.log(!(5 === 5));     // false
\`\`\`

Use \`!\` to write conditions naturally:

\`\`\`javascript
if (!raining) {
    console.log("Go outside 🌞");
}
\`\`\`

Reads as: *"if NOT raining."*

---

## 🧠 Number ranges

\`\`\`javascript
let n = 7;
if (n >= 1 && n <= 10) {
    console.log("in range ✅");
} else {
    console.log("out of range ❌");
}
\`\`\`

Unlike Python, JS doesn't allow \`1 <= n <= 10\`. Write it out with \`&&\`.

---

## 📐 Operator order

When mixing \`!\`, \`&&\`, \`||\`:

1. \`!\` runs first
2. then \`&&\`
3. then \`||\`

So \`true || false && false\` is \`true || (false && false)\` = \`true\`. When unsure, **add brackets**.

---

## 🪄 Short-circuit — a peek ahead

\`&&\` and \`||\` are **lazy**. They stop checking as soon as they know the answer:

\`\`\`javascript
console.log(false && wouldCrash());     // false (skips wouldCrash())
console.log(true || wouldCrash());      // true  (skips wouldCrash())
\`\`\`

This lets you write safe checks like \`user && user.name\` — JS only looks up \`.name\` if \`user\` exists.

---

## 📋 What you'll do in this lesson

- 🔗 Combine conditions with \`&&\` and \`||\`.
- 🪞 Flip with \`!\`.
- 📐 Check if a number is in a range.
- 🚀 Final step: a "can this person ride the rollercoaster?" check. Solving it unlocks the next lesson!
`,

'while-loops': `# 🔄 while Loops — Loop until something changes

## 🎯 The "keep going until done" idea

\`for\` is great when you know **how many** times to repeat. **\`while\`** is for when you don't know — you just know the *condition* to stop.

\`\`\`javascript
let count = 0;
while (count < 5) {
    console.log("hi");
    count++;
}
\`\`\`

Read as English: *"While count is less than 5, do this."* Each round, JS re-checks the condition. The moment it's false, the loop ends.

Output:
\`\`\`
hi
hi
hi
hi
hi
\`\`\`

---

## 🪜 The 3-step pattern

1. **Start** — set up a variable before the loop.
2. **Check** — \`while (condition)\` is the question each round.
3. **Change** — inside the loop, do something that moves toward the end.

Forget step 3 → **infinite loop** 💥. The browser/tab hangs until you stop it.

\`\`\`javascript
// 🚫 Don't run this — infinite loop!
let count = 0;
while (count < 5) {
    console.log("hi");
    // forgot: count++;
}
\`\`\`

If your loop runs forever, press Stop. No harm done.

---

## 🔻 Counting down

\`\`\`javascript
let n = 5;
while (n > 0) {
    console.log(n);
    n--;
}
console.log("Lift off! 🚀");
\`\`\`

Trace: \`n\` starts at 5. \`5 > 0\` true → print 5, n=4. … When n=0, \`0 > 0\` false → loop ends.

---

## 🔁 \`for\` vs \`while\`

| Use \`for\` when… | Use \`while\` when… |
|---|---|
| You know how many times | You don't — depends on something |
| Walking through a range | Waiting for a condition |
| Infinite-loop risk: very low | Risk is real — plan the "change" step |

Quick rule:

- *"Count to 10"* → \`for\`
- *"Until I win"* → \`while\`

---

## 🪝 The "doubling until" pattern

How many times can you double 1 before passing 1000?

\`\`\`javascript
let n = 1;
let steps = 0;
while (n < 1000) {
    n *= 2;
    steps++;
}
console.log(steps);    // 10
\`\`\`

1 → 2 → 4 → 8 → 16 → 32 → 64 → 128 → 256 → 512 → 1024. **10 doublings.**

---

## 📋 What you'll do in this lesson

- 🔄 Write count-up and count-down loops.
- 🚫 Practise avoiding infinite loops.
- 🔢 Use \`while\` to find when a number hits a target.
- 🚀 Final step: simulate a guessing game. Solving it unlocks the next lesson!

> 💡 **Debug tip:** if your \`while\` won't end, **\`console.log\` the changing variable inside the loop**. You'll see what's wrong fast.
`,

'break-continue-flags': `# ⛔ break, continue & flags — Steering inside a loop

## 🛑 \`break\` — jump out right now

If you find what you need inside a loop, **\`break\`** exits immediately:

\`\`\`javascript
for (const n of [3, 7, 4, 9, 2, 6]) {
    if (n === 9) {
        console.log("Found it! 🎯");
        break;
    }
    console.log(\`Checking \${n}\`);
}
\`\`\`

Output:
\`\`\`
Checking 3
Checking 7
Checking 4
Found it! 🎯
\`\`\`

The loop stops at 9 — never sees 2 or 6.

---

## ⏭️ \`continue\` — skip to next round

\`continue\` doesn't end the loop. It says, *"skip the rest of this round, start the next one."*

\`\`\`javascript
for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        continue;
    }
    console.log(n);
}
\`\`\`

Prints only odds: 1, 3, 5, 7, 9.

| Word | What it does |
|---|---|
| \`break\` | "I'm done with this loop." 🛑 |
| \`continue\` | "Skip this round, start the next." ⏭️ |

---

## 🚩 Flags — a yes/no memory

A **flag** is a boolean you use to remember whether something happened.

\`\`\`javascript
let found = false;
for (const n of [3, 7, 4, 9, 2, 6]) {
    if (n === 9) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Yes, 9 is in the list ✅");
} else {
    console.log("9 isn't in the list ❌");
}
\`\`\`

Pattern:

1. Start with \`let found = false;\`.
2. Inside the loop, flip to \`true\` if you find it.
3. After the loop, check the flag.

> 🚩 **Why a flag?** Without one, you'd be stuck inside the loop trying to log the result. The flag lets you make ONE decision after the loop.

---

## 🧩 "Find the first even"

\`\`\`javascript
const numbers = [3, 7, 5, 8, 11, 2];
let firstEven = null;        // null means "no value yet"
for (const n of numbers) {
    if (n % 2 === 0) {
        firstEven = n;
        break;
    }
}
console.log(firstEven);    // 8
\`\`\`

One of the most common patterns in coding.

---

## 🚫 Don't overuse \`break\`

If a loop has 5 \`break\`s in it, it's hard to read. Prefer a clear condition in the \`while\` line when possible.

---

## 📋 What you'll do in this lesson

- 🛑 \`break\` out of a loop early.
- ⏭️ \`continue\` to skip values.
- 🚩 Use a flag to remember an event.
- 🚀 Final step: search a list and report yes/no. Solving it unlocks the next lesson!
`,

'nested-loops': `# 🪆 Nested Loops — A loop inside a loop

## 🗓️ The grid pattern

A nested loop is exactly that: a loop inside another. Perfect for grids — chessboards, calendars, multiplication tables.

\`\`\`javascript
for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 3; col++) {
        console.log(\`\${row} \${col}\`);
    }
}
\`\`\`

Output:
\`\`\`
1 1
1 2
1 3
2 1
2 2
2 3
3 1
3 2
3 3
\`\`\`

3 rows × 3 cols = **9 lines**.

---

## 🧮 Multiplication table

\`\`\`javascript
for (let a = 1; a <= 5; a++) {
    let row = "";
    for (let b = 1; b <= 5; b++) {
        row += String(a * b).padEnd(4);
    }
    console.log(row);
}
\`\`\`

That prints a tidy 5×5 multiplication table. \`.padEnd(4)\` adds spaces so columns line up.

---

## 🏗️ A triangle

\`\`\`javascript
for (let i = 1; i <= 5; i++) {
    let line = "";
    for (let j = 0; j < i; j++) {
        line += "*";
    }
    console.log(line);
}
\`\`\`

Output:
\`\`\`
*
**
***
****
*****
\`\`\`

The inner loop's range depends on the outer's counter — that's where nested loops shine.

---

## ⚠️ Watch the cost — they multiply

Outer 100 × inner 100 = **10,000 rounds**. Outer 1,000,000 × inner 1,000,000 = a **trillion**. 😬

**Rule of thumb:** nested loops are fine for small grids. Be careful with huge data.

---

## 🐛 Classic bug — reusing variable names

\`\`\`javascript
// 🚫 Bug: outer and inner both called i
for (let i = 0; i < 3; i++) {
    for (let i = 0; i < 2; i++) {     // a different "i" inside!
        console.log(i);
    }
    console.log("outer i =", i);
}
\`\`\`

With \`let\`, the inner \`i\` is actually a *different* variable than the outer, scoped to the inner block. So this works in JS — but it's still confusing. **Fix:** use \`i\` outer and \`j\` inner.

---

## 📋 What you'll do in this lesson

- 🪆 Build small grids.
- ✖️ Make a multiplication table.
- 🔺 Draw shapes with stars.
- 🚀 Final step: count pairs that satisfy a rule. Solving it unlocks the next lesson!
`,

'defining-and-calling': `# 🧰 Defining & Calling — Build your own commands

## 🎁 Why functions exist

So far you've used built-in helpers like \`console.log\`. They're called **functions**. The brilliant thing: you can **make your own**.

When you find yourself writing the same lines again and again, bundle them into a function and **give it a name**. Then call the name whenever you need it.

\`\`\`javascript
function greet(name) {
    console.log(\`Hi, \${name}! 👋\`);
}

greet("Sam");
greet("Lila");
greet("Robo-pal");
\`\`\`

Output:
\`\`\`
Hi, Sam! 👋
Hi, Lila! 👋
Hi, Robo-pal! 👋
\`\`\`

Three lines of work, written **once**.

---

## 🛠️ The recipe

\`\`\`
function   name (   parameters   ) {
    body
}
\`\`\`

| Piece | What it is | Example |
|---|---|---|
| \`function\` | tells JS, "I'm making one" | \`function\` |
| name | what to call it | \`greet\` |
| \`( ... )\` | inputs | \`(name)\` |
| \`{ ... }\` | the body | \`console.log(\\\`Hi, \${name}!\\\`);\` |

**Calling** is just typing the name + brackets: \`greet("Sam");\`.

> 🧠 **Defining ≠ Calling.** Writing \`function greet(...)\` builds the tool. \`greet("Sam");\` uses it. A function never called does nothing.

---

## 📨 Inputs (parameters) and outputs (return)

Functions can take **inputs** and give back an **output** with \`return\`:

\`\`\`javascript
function double(n) {
    return n * 2;
}

const answer = double(7);
console.log(answer);          // 14
console.log(double(5) + 1);   // 11
\`\`\`

\`return\` says, *"this is the value I hand back."* You can store it, do math with it, anything.

| With console.log | With return |
|---|---|
| \`console.log(double(7));\` | works |
| \`const x = double(7);\` | only works with \`return\` |
| math: \`double(7) + 1\` | only works with \`return\` |

If a function only logs and doesn't return, you can't combine the result.

---

## 🏹 Arrow functions — the modern shortcut

JS has a shorter way to write functions called **arrow functions**:

\`\`\`javascript
const double = (n) => n * 2;
const greet = (name) => console.log(\`Hi, \${name}!\`);

console.log(double(7));    // 14
greet("Sam");              // Hi, Sam!
\`\`\`

The \`=>\` (the "arrow") replaces the word \`function\` and the curly braces (if there's just one expression).

| Long way | Arrow way |
|---|---|
| \`function add(a, b) { return a + b; }\` | \`const add = (a, b) => a + b;\` |
| \`function shout(s) { return s.toUpperCase(); }\` | \`const shout = (s) => s.toUpperCase();\` |

Arrow functions are used **everywhere** in modern JS. We'll meet them again.

---

## 🧪 A "real" function — isEven

\`\`\`javascript
function isEven(n) {
    return n % 2 === 0;
}

console.log(isEven(8));    // true
console.log(isEven(7));    // false
\`\`\`

\`isEven\` returns a **boolean**, so it fits straight into an \`if\`:

\`\`\`javascript
if (isEven(10)) {
    console.log("10 is even");
}
\`\`\`

---

## 📋 What you'll do in this lesson

- 🧰 Define functions with \`function\` and with arrow syntax.
- 📨 Use parameters to pass inputs.
- ↩️ Use \`return\` to send a value back.
- 🚀 Final step: write a function that solves a small puzzle, use it twice. Solving it unlocks the next lesson!

> 💡 **A function should do ONE thing well.** If yours is doing three different jobs, split it into three.
`,

'scope-defaults-composition': `# 🧱 Scope, Defaults & Composition — Functions, level 2

## 🏠 Scope — "where can I see this variable?"

Variables created **inside** a function live there only. The outside world doesn't see them.

\`\`\`javascript
function doubler(n) {
    const result = n * 2;
    return result;
}

console.log(doubler(5));     // 10
console.log(result);         // 💥 ReferenceError: result is not defined
\`\`\`

\`result\` was born inside the function and dies when the function ends. Use \`return\` to ship it out.

> 🚪 **Mental picture:** each function is a separate room. What's inside the room isn't visible from outside.

---

## 🪟 Reading from outside

A function **can** read outside variables, but it usually shouldn't — it makes the function depend on its surroundings.

\`\`\`javascript
const greeting = "Hello";

function shout(name) {
    console.log(\`\${greeting}, \${name}!\`);
}

shout("Sam");    // Hello, Sam!
\`\`\`

That works, but \`shout\` secretly depends on \`greeting\`. Better: pass it in.

\`\`\`javascript
function shout(greeting, name) {
    console.log(\`\${greeting}, \${name}!\`);
}
shout("Hello", "Sam");
\`\`\`

Now \`shout\` works no matter where it's called.

---

## 🎁 Default values

If a parameter has a value you usually want, give it a **default**:

\`\`\`javascript
function greet(name, greeting = "Hi") {
    console.log(\`\${greeting}, \${name}!\`);
}

greet("Sam");                // Hi, Sam!
greet("Sam", "Hello");       // Hello, Sam!
greet("Sam", "Howdy");       // Howdy, Sam!
\`\`\`

Skip it → default kicks in. Provide it → overrides.

> 🛡️ **Rule:** defaults must come at the **end** of the parameter list. \`function f(a, b = 10)\` works; \`function f(a = 10, b)\` is allowed but every caller would have to write \`f(undefined, 5)\` which is gross. Keep defaults last.

---

## 🪢 Composition — functions calling functions

\`\`\`javascript
function square(n) {
    return n * n;
}

function sumOfSquares(a, b) {
    return square(a) + square(b);
}

console.log(sumOfSquares(3, 4));    // 25  (9 + 16)
\`\`\`

\`sumOfSquares\` doesn't repeat the squaring — it asks \`square\` for help. If you later improve \`square\`, \`sumOfSquares\` improves too.

> 🧱 **Lego rule:** small blocks → bigger blocks → whole castles. Programs grow the same way.

---

## 🔄 Pure vs side-effect functions

A **pure** function:

- Takes inputs, returns an output.
- Doesn't \`console.log\`, doesn't change globals.
- Same inputs → same output every time.

A **side-effect** function:

- Might log, change a global, write to the DOM…
- Useful but harder to test.

| Pure ✨ | Side-effect 💥 |
|---|---|
| \`function add(a, b) { return a + b; }\` | \`function addAndLog(a, b) { console.log(a + b); }\` |

Aim for **pure** when you can.

---

## 📋 What you'll do in this lesson

- 🏠 See how variables stay inside functions.
- 🎁 Add defaults for flexibility.
- 🪢 Build new functions by composing old ones.
- 🚀 Final step: build a small "stats helper" with three little functions that call each other. Solving it unlocks the next lesson!
`,

'indexing-and-slicing': `# 🔢 Indexing & Slicing — Picking letters from a word

## 🪪 Each letter has a number

A string is a sequence of characters, each with a **position number** called an **index**. Surprise:

🚨 **Counting starts at 0, not 1.** 🚨

In the word \`"applity"\`:

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Letter | a | p | p | l | i | t | y |

To grab one letter, use **square brackets**:

\`\`\`javascript
const word = "applity";
console.log(word[0]);    // a
console.log(word[4]);    // i
console.log(word[6]);    // y
\`\`\`

> 🤯 **Why start at 0?** It's how computers store data in memory. Feels weird at first; becomes natural fast.

---

## ↩️ "Last letter" the JS way

JS strings don't support negative indexes like \`word[-1]\`. To get the last letter, use \`word.length - 1\`:

\`\`\`javascript
const word = "applity";
console.log(word[word.length - 1]);    // y
console.log(word[word.length - 2]);    // t
\`\`\`

Or use the modern \`.at()\` method, which DOES allow negatives:

\`\`\`javascript
console.log(word.at(-1));    // y
console.log(word.at(-2));    // t
\`\`\`

\`.at()\` is the friendlier modern way.

---

## ✂️ Slicing — \`.slice(start, end)\`

A **slice** grabs a chunk. \`word.slice(start, end)\` goes from \`start\` *up to but not including* \`end\`.

\`\`\`javascript
const word = "applity";
console.log(word.slice(0, 3));    // app
console.log(word.slice(3, 7));    // lity
console.log(word.slice(2, 5));    // pli
\`\`\`

Why "up to but not including"? Math: \`slice(0, 3)\` gives exactly 3 letters. \`slice(2, 5)\` gives 3 letters too (5 - 2 = 3).

### Shortcuts

| You write | Meaning | Result |
|---|---|---|
| \`word.slice(0, 3)\` | from 0 to 3 | \`"app"\` |
| \`word.slice(3)\` | from 3 to end | \`"lity"\` |
| \`word.slice(-3)\` | last 3 letters | \`"ity"\` |
| \`word.slice()\` | whole string | \`"applity"\` |

\`.slice\` accepts negative numbers too — counted from the end.

---

## 📏 \`.length\` — how many characters?

\`\`\`javascript
console.log("applity".length);    // 7
\`\`\`

\`.length\` is a **property**, not a function — no brackets.

---

## 🔁 Reversing — a one-liner

JS strings don't have a built-in reverse, but you can do it with arrays:

\`\`\`javascript
const reversed = "applity".split("").reverse().join("");
console.log(reversed);    // ytilppa
\`\`\`

Read it as: *"split into letters, reverse the array, join back into a string."*

---

## ⚠️ Out of range

If you ask for a letter that doesn't exist:

\`\`\`javascript
console.log("hi"[5]);    // undefined  (no crash)
\`\`\`

\`.slice\` is even kinder — gives back what it can:

\`\`\`javascript
console.log("hi".slice(0, 100));    // "hi"
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔢 Grab letters by index (and with \`.at(-1)\` for the last).
- ✂️ Cut chunks with \`.slice\`.
- 🔁 Reverse a string in one line.
- 🚀 Final step: build initials from a person's name. Solving it unlocks the next lesson!
`,

'string-methods': `# 🪄 String Methods — Tricks attached to strings

## 📞 The dot \`.\` — "do this thing to me"

A **method** is a function attached to a value. Call it with a dot:

\`\`\`javascript
console.log("hello".toUpperCase());     // HELLO
console.log("HELLO".toLowerCase());     // hello
\`\`\`

Read as: *"take the string and ask it to .toUpperCase itself."*

| Method | What it does | Example | Result |
|---|---|---|---|
| \`.toUpperCase()\` | SHOUT | \`"hi".toUpperCase()\` | \`"HI"\` |
| \`.toLowerCase()\` | whisper | \`"HI".toLowerCase()\` | \`"hi"\` |
| \`.trim()\` | trim spaces from ends | \`"  hi  ".trim()\` | \`"hi"\` |
| \`.replace(a, b)\` | swap text | \`"cat".replace("c", "b")\` | \`"bat"\` |
| \`.replaceAll(a, b)\` | swap **every** match | \`"aaa".replaceAll("a","b")\` | \`"bbb"\` |
| \`.includes(x)\` | does it contain \`x\`? | \`"hello".includes("ell")\` | \`true\` |
| \`.startsWith(x)\` | begins with \`x\`? | \`"hello".startsWith("he")\` | \`true\` |
| \`.endsWith(x)\` | ends with \`x\`? | \`"hello".endsWith("lo")\` | \`true\` |
| \`.indexOf(x)\` | position of first \`x\` (or -1) | \`"hello".indexOf("l")\` | \`2\` |

---

## 🧹 Cleaning user input

Real text from people is messy. \`.trim()\` and \`.toLowerCase()\` together are the cleaner combo:

\`\`\`javascript
const raw = "   YES   ";
const clean = raw.trim().toLowerCase();
console.log(clean);    // "yes"
\`\`\`

The dots **chain**. Read left to right: trim the spaces, then lowercase the result.

> 🧼 **Pro tip:** before comparing user input, almost always \`.trim().toLowerCase()\`. Catches the *"why didn't 'YES ' match?!"* bugs.

---

## 🪓 \`.split\` — break a string into pieces

\`.split()\` chops a string at every match of the separator and returns an **array** of pieces:

\`\`\`javascript
const sentence = "the quick brown fox";
const words = sentence.split(" ");
console.log(words);            // ['the', 'quick', 'brown', 'fox']
console.log(words.length);     // 4
\`\`\`

Different separator:

\`\`\`javascript
const date = "2026-05-29";
const parts = date.split("-");
console.log(parts);    // ['2026', '05', '29']
\`\`\`

---

## 🔗 \`.join\` — stick pieces back together

The reverse of \`.split\`. Call \`.join(glue)\` on an array:

\`\`\`javascript
const parts = ["2026", "05", "29"];
console.log(parts.join("-"));               // "2026-05-29"
console.log(["hi", "there"].join(" "));     // "hi there"
\`\`\`

| Glue | Pieces | Result |
|---|---|---|
| \`"-"\` | \`["a", "b", "c"]\` | \`"a-b-c"\` |
| \`""\`  | \`["x", "y", "z"]\` | \`"xyz"\` |

---

## ⚠️ Methods don't change the original

Strings are **immutable** in JS. Methods give you a *new* string — they don't modify the old one.

\`\`\`javascript
let name = "sam";
name.toUpperCase();    // returns "SAM" — but we threw it away!
console.log(name);     // still "sam"
\`\`\`

You have to save the result:

\`\`\`javascript
name = name.toUpperCase();
console.log(name);     // "SAM"
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔠 Use \`.toUpperCase\`, \`.toLowerCase\`.
- 🧹 Clean dirty input with \`.trim\`.
- 🔄 Use \`.replace\` and \`.replaceAll\`.
- 🪓 \`.split\` and \`.join\` to chop and rebuild.
- 🚀 Final step: take a messy name like \`"   alice JONES  "\` and tidy it to \`"Alice Jones"\`. Solving it unlocks the next lesson!
`,

'looping-over-strings': `# 🔁 Looping over Strings — Letter by letter

## 🧵 A string is iterable

You can loop through a string one character at a time using \`for...of\`:

\`\`\`javascript
for (const letter of "hello") {
    console.log(letter);
}
\`\`\`

Output:
\`\`\`
h
e
l
l
o
\`\`\`

Read it: *"for each letter in the string \`"hello"\`, print it."*

---

## 🔢 Counting things

The accumulator pattern works perfectly here. Count vowels:

\`\`\`javascript
const text = "apply the magic";
let count = 0;
for (const ch of text) {
    if ("aeiou".includes(ch)) {
        count++;
    }
}
console.log(count);    // 5
\`\`\`

\`"aeiou".includes(ch)\` asks, *"is \`ch\` one of these letters?"* — returns true/false.

---

## 🔠 Build a new string

You can build up a new string character by character:

\`\`\`javascript
const text = "applity";
let upper = "";
for (const ch of text) {
    upper += ch.toUpperCase();
}
console.log(upper);    // APPLITY
\`\`\`

\`text.toUpperCase()\` is easier — but this pattern is useful when you want to skip or transform some characters:

\`\`\`javascript
const text = "Applity Rocks!";
let lettersOnly = "";
for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) {     // is it a letter?
        lettersOnly += ch;
    }
}
console.log(lettersOnly);    // ApplityRocks
\`\`\`

(\`/[a-zA-Z]/.test(ch)\` uses a "regular expression" — a tiny pattern matcher. \`[a-zA-Z]\` means "any letter A through Z, lower or upper.")

---

## 🧪 Useful character checks

| You write | Asks |
|---|---|
| \`/[a-zA-Z]/.test(ch)\` | letter? |
| \`/[0-9]/.test(ch)\` | digit? |
| \`ch === ch.toUpperCase()\` | UPPERCASE? |
| \`ch === ch.toLowerCase()\` | lowercase? |
| \`ch === " " || ch === "\\t" || ch === "\\n"\` | whitespace? |

---

## 🪜 Index loop — when you need the position

Sometimes you need both the character **and** its position:

\`\`\`javascript
const text = "hello";
for (let i = 0; i < text.length; i++) {
    console.log(i, text[i]);
}
\`\`\`

Output:
\`\`\`
0 h
1 e
2 l
3 l
4 o
\`\`\`

You can also use \`.entries()\` for index + value in \`for...of\`:

\`\`\`javascript
for (const [i, ch] of [..."hello"].entries()) {
    console.log(i, ch);
}
\`\`\`

---

## ⏪ Reverse loop

\`\`\`javascript
const text = "applity";
for (let i = text.length - 1; i >= 0; i--) {
    process.stdout.write(text[i]);
}
console.log();
\`\`\`

Or use the one-liner from the indexing lesson:

\`\`\`javascript
console.log("applity".split("").reverse().join(""));    // ytilppa
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔁 Loop through every letter with \`for...of\`.
- 🧮 Count vowels, digits, capital letters.
- 🪞 Build new strings character by character.
- 🚀 Final step: write a small "rate this username" program. Solving it unlocks the next lesson!
`,

'lists': `# 📋 Arrays — A box that holds many things

## 🎒 A backpack of values

In JavaScript, a list of things is called an **array**. One variable, many values, in order:

\`\`\`javascript
const fruits = ["apple", "banana", "cherry"];
console.log(fruits);          // ['apple', 'banana', 'cherry']
console.log(fruits[0]);       // apple
console.log(fruits[1]);       // banana
console.log(fruits.length);   // 3
\`\`\`

Arrays use **square brackets** and commas. Items can be any type:

\`\`\`javascript
const mixed = ["Sam", 12, true, 3.14];
\`\`\`

---

## 🔢 Index, slice — same as strings

| You write | Result |
|---|---|
| \`fruits[0]\`  | \`"apple"\` |
| \`fruits.at(-1)\` | \`"cherry"\` |
| \`fruits.slice(0, 2)\` | \`["apple", "banana"]\` |

---

## ✍️ Changing items — arrays are mutable

\`\`\`javascript
const fruits = ["apple", "banana", "cherry"];
fruits[1] = "kiwi";
console.log(fruits);    // ['apple', 'kiwi', 'cherry']
\`\`\`

> 🤔 **Notice we used \`const\` but still changed items.** \`const\` locks the *variable* (can't reassign \`fruits\` to a different array). It does NOT lock what's *inside* the array. The contents are still mutable.

---

## ➕ Add and remove

| Method | What it does | Example |
|---|---|---|
| \`.push(x)\` | add to end | \`fruits.push("plum")\` |
| \`.pop()\` | remove and return last | \`const last = fruits.pop()\` |
| \`.unshift(x)\` | add to start | \`fruits.unshift("fig")\` |
| \`.shift()\` | remove and return first | \`const first = fruits.shift()\` |
| \`.splice(i, 1)\` | remove 1 at index i | \`fruits.splice(2, 1)\` |

\`\`\`javascript
const shopping = [];
shopping.push("bread");
shopping.push("milk");
shopping.push("eggs");
console.log(shopping);     // ['bread', 'milk', 'eggs']
shopping.pop();
console.log(shopping);     // ['bread', 'milk']
\`\`\`

---

## 🔁 Looping — \`for...of\`

\`\`\`javascript
const fruits = ["apple", "banana", "cherry"];
for (const f of fruits) {
    console.log(\`\${f} is yummy 🍓\`);
}
\`\`\`

Output:
\`\`\`
apple is yummy 🍓
banana is yummy 🍓
cherry is yummy 🍓
\`\`\`

Combine with accumulator:

\`\`\`javascript
const prices = [3, 4, 2, 6, 1];
let total = 0;
for (const p of prices) {
    total += p;
}
console.log(total);    // 16
\`\`\`

---

## 🧮 Built-in helpers

| What | How | Example |
|---|---|---|
| length | \`.length\` | \`prices.length\` → 5 |
| biggest | \`Math.max(...arr)\` | \`Math.max(...prices)\` → 6 |
| smallest | \`Math.min(...arr)\` | \`Math.min(...prices)\` → 1 |
| sum (with reduce) | \`.reduce((s, x) => s + x, 0)\` | → 16 |
| sort copy | \`[...arr].sort()\` | sorted copy |
| includes | \`.includes(x)\` | \`prices.includes(3)\` → true |

> ⚠️ \`arr.sort()\` sorts numbers as **strings** by default (so \`[10, 2, 1]\` becomes \`[1, 10, 2]\`). For numeric sort, do \`arr.sort((a, b) => a - b)\`.

---

## ⚠️ Arrays are shared — watch out!

When you assign an array, you don't get a copy; you get a **second name for the same array**:

\`\`\`javascript
const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a);    // [1, 2, 3, 4]  😲
console.log(b);    // [1, 2, 3, 4]
\`\`\`

To get a real copy, use \`[...a]\` or \`a.slice()\`:

\`\`\`javascript
const c = [...a];      // copy
c.push(5);
console.log(a);        // [1, 2, 3, 4]   (unchanged)
console.log(c);        // [1, 2, 3, 4, 5]
\`\`\`

---

## 📋 What you'll do in this lesson

- 🎒 Make an array, read items.
- ➕ Add and remove with \`.push\`/\`.pop\`.
- 🔁 Loop and accumulate.
- 🏆 Find highest, lowest, average.
- 🚀 Final step: process a list of scores. Solving it unlocks the next lesson!
`,

'tuples-and-dictionaries': `# 🗂️ Pairs & Objects — Organising data

## 🔒 "Tuples" in JS

JS doesn't have true *tuples* — but you can use small fixed-size **arrays** the same way. The classic example: a coordinate pair.

\`\`\`javascript
const point = [3, 4];
console.log(point[0]);    // 3
console.log(point[1]);    // 4
\`\`\`

You can **destructure** (unpack) an array into separate variables:

\`\`\`javascript
const [x, y] = [3, 4];
console.log(x);    // 3
console.log(y);    // 4
\`\`\`

That's perfect for returning multiple values from a function:

\`\`\`javascript
function minMax(a, b) {
    return [Math.min(a, b), Math.max(a, b)];
}
const [small, big] = minMax(7, 3);
console.log(small);    // 3
console.log(big);      // 7
\`\`\`

---

## 🗺️ Objects — labelled boxes

JS's equivalent of Python's "dict" is an **object** — values stored under **labels** (called **keys**) you pick:

\`\`\`javascript
const person = {
    name: "Sam",
    age: 12,
    favouriteColour: "purple",
};

console.log(person.name);              // Sam
console.log(person.age);               // 12
console.log(person.favouriteColour);   // purple
\`\`\`

Objects use **curly braces** \`{ }\` with \`key: value\` pairs. You read values with a **dot** \`.\` (or with \`["..."]\` if the key has spaces or is dynamic):

\`\`\`javascript
console.log(person["name"]);    // same as person.name
\`\`\`

> 📓 **Think of an object like a phonebook.** Look up by **name** (the key), get the **phone number** (the value).

---

## ✏️ Adding and changing

\`\`\`javascript
const person = { name: "Sam", age: 12 };
person.age = 13;             // change a value
person.pet = "cat 🐱";       // add a new key
console.log(person);
// { name: 'Sam', age: 13, pet: 'cat 🐱' }
\`\`\`

> 🤔 We used \`const\` and still changed it — same rule as arrays. \`const\` locks the *variable*, not the contents.

Delete a key:

\`\`\`javascript
delete person.pet;
\`\`\`

---

## 🚫 Missing keys

Asking for a missing key gives \`undefined\` (not a crash):

\`\`\`javascript
console.log(person.hobby);    // undefined
\`\`\`

Use \`??\` (nullish coalescing) for a default:

\`\`\`javascript
const hobby = person.hobby ?? "none yet";
console.log(hobby);    // none yet
\`\`\`

---

## 🔁 Looping over an object

To loop the keys:

\`\`\`javascript
for (const key in person) {
    console.log(\`\${key} → \${person[key]}\`);
}
\`\`\`

Or use \`Object.entries\` for both at once:

\`\`\`javascript
for (const [key, value] of Object.entries(person)) {
    console.log(\`\${key} → \${value}\`);
}
\`\`\`

Output:
\`\`\`
name → Sam
age → 13
\`\`\`

---

## 🧪 When to pick what

| You have… | Use |
|---|---|
| A list of similar things | array |
| A fixed pair/triple | array (treat as fixed) |
| Labelled fields ("name", "age", …) | object |

---

## 📋 What you'll do in this lesson

- 🔒 Destructure arrays to unpack values.
- 🗺️ Build an object with several keys.
- ✏️ Add, change, safely read with \`??\`.
- 🔁 Loop with \`Object.entries\`.
- 🚀 Final step: build a "student card" and print its fields. Solving it unlocks the next lesson!
`,

'sets-and-nested-data': `# 🎯 Sets & Nested Data — Removing duplicates, building castles

## 🟢 \`Set\` — a list with no duplicates

JS has a built-in **\`Set\`** type that **automatically removes duplicates**:

\`\`\`javascript
const numbers = [1, 2, 2, 3, 3, 3, 4];
const unique = new Set(numbers);
console.log(unique);                       // Set(4) { 1, 2, 3, 4 }
console.log([...unique]);                  // [1, 2, 3, 4]   (back to array)
\`\`\`

You build a Set with \`new Set(...)\`. To turn it back into an array, use \`[...mySet]\` (the spread).

\`\`\`javascript
const fruits = new Set(["apple", "banana", "cherry"]);
console.log(fruits.has("apple"));    // true
console.log(fruits.has("kiwi"));     // false
\`\`\`

The \`.has\` check on a Set is **lightning fast** — way faster than \`.includes\` on a big array. That's the main reason coders use sets.

| Operation | Array | Set |
|---|---|---|
| Keep duplicates? | yes | no |
| Keep order? | yes | yes (insertion order) |
| Fast "is in?" check? | slow for big arrays | super fast 🚀 |

---

## 🛠️ Sets: add, delete, math

\`\`\`javascript
const s = new Set([1, 2, 3]);
s.add(4);             // {1, 2, 3, 4}
s.delete(2);          // {1, 3, 4}
console.log(s.size);  // 3
\`\`\`

Set math — JS 2024+ has built-in methods:

\`\`\`javascript
const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

console.log([...a.union(b)]);            // [1, 2, 3, 4, 5]
console.log([...a.intersection(b)]);     // [3]
console.log([...a.difference(b)]);       // [1, 2]
\`\`\`

(If your environment doesn't support those yet, you can write them yourself with loops.)

---

## 🏰 Nested data — building bigger structures

The real power: arrays and objects **inside each other**.

### Array of objects (the most common!)

\`\`\`javascript
const students = [
    { name: "Sam",  score: 85 },
    { name: "Lila", score: 92 },
    { name: "Theo", score: 71 },
];
\`\`\`

Each item is an object. Loop and pluck values:

\`\`\`javascript
for (const s of students) {
    console.log(\`\${s.name} got \${s.score}\`);
}
\`\`\`

Output:
\`\`\`
Sam got 85
Lila got 92
Theo got 71
\`\`\`

> 🪆 **Read it as English:** "for each student in the students list, print their name and score."

### Object of arrays

\`\`\`javascript
const classes = {
    math:    ["Sam", "Lila"],
    science: ["Theo", "Sam"],
};
console.log(classes.math);          // ['Sam', 'Lila']
console.log(classes.math[0]);       // 'Sam'
\`\`\`

### Object of objects

\`\`\`javascript
const scores = {
    Sam:  { math: 85, science: 90 },
    Lila: { math: 92, science: 88 },
};
console.log(scores.Sam.math);    // 85
\`\`\`

---

## 🧠 Reading nested data — the key skill

Read **left to right** and ask, *"what do I have now?"*

For \`scores.Sam.math\`:

1. \`scores\` → an object
2. \`scores.Sam\` → \`{ math: 85, science: 90 }\`
3. \`scores.Sam.math\` → \`85\`

Pause at each step. Identify. Then take the next.

> 🛡️ For deep access where parts might be missing, use **optional chaining** \`?.\`:
> \`scores.Lila?.history?.score\` — returns \`undefined\` instead of crashing if any step is missing.

---

## 📋 What you'll do in this lesson

- 🟢 Make Sets, add, delete, check membership.
- ➕ Combine Sets with math methods.
- 🏰 Build arrays of objects and read values out of them.
- 🚀 Final step: build a list of student records and report the top scorer. Solving it unlocks the next lesson!
`,

'tracing-and-debugging': `# 🔍 Tracing & Debugging — Reading code like a detective

## 🕵️ Programs go wrong. That's normal.

Every coder writes broken code. **Most of programming is finding out why your code is broken, not writing new lines.** The skill is called **debugging**, and its secret weapon is **tracing** — walking through code one line at a time, in your head or on paper, writing down what every variable holds.

---

## 🪞 A trace example

\`\`\`javascript
let x = 5;
let y = 10;
x = x + y;
y = x - y;
x = x - y;
console.log(x, y);
\`\`\`

Don't run it. Trace it.

| Line | x | y | Notes |
|---|---|---|---|
| \`let x = 5\` | 5 | — | |
| \`let y = 10\` | 5 | 10 | |
| \`x = x + y\` | 15 | 10 | (5 + 10) |
| \`y = x - y\` | 15 | 5  | (15 - 10) |
| \`x = x - y\` | 10 | 5  | (15 - 5) |

Prints \`10 5\`. \`x\` and \`y\` **swapped** without a temp variable!

> 🧠 Write variables across the top. Walk down lines. Update one box at a time.

---

## 🪤 Common JS bugs

### 1. Off-by-one

\`\`\`javascript
for (let i = 1; i < 10; i++) {
    console.log(i);
}
\`\`\`

How many lines? **9**, not 10. \`< 10\` means *up to but not including* 10. If you wanted 10, use \`<= 10\`.

### 2. \`=\` vs \`===\`

\`\`\`javascript
if (score === 100) { ... }    // ✅
if (score = 100) { ... }      // 💥 BUG: assigns 100 to score, condition always true
\`\`\`

### 3. \`==\` vs \`===\`

\`\`\`javascript
console.log(0 == "");         // true 😲
console.log(0 === "");        // false (different types)
\`\`\`

Use \`===\` to avoid these.

### 4. Missing \`const\` / \`let\`

\`\`\`javascript
function f() {
    x = 10;     // creates a GLOBAL x — silent bug!
}
\`\`\`

Always use \`let\` or \`const\` when introducing a variable.

### 5. Type confusion

\`\`\`javascript
const age = "12";
console.log(age + 1);    // "121" (concatenation, not addition!)
\`\`\`

Convert first: \`Number(age) + 1\` → \`13\`.

### 6. Forgetting \`return\`

\`\`\`javascript
function double(n) {
    n * 2;    // forgot return!
}
console.log(double(5));    // undefined
\`\`\`

---

## 🖨️ The "console.log debugger"

When you're stuck, **add console.logs**. Lots of them.

\`\`\`javascript
function doubleEach(numbers) {
    const result = [];
    for (const n of numbers) {
        console.log("processing", n);          // 👀 debug
        result.push(n * 2);
    }
    console.log("result:", result);            // 👀 debug
    return result;
}
\`\`\`

Run it. Look at what actually happens versus what you *thought* would happen. The gap between those two is the bug.

Use \`console.log\` to print labels with the value:

\`\`\`javascript
console.log("count =", count);
console.log("at top of loop, i =", i);
\`\`\`

Once it works, delete the debug logs.

> 🪛 **Print debugging isn't fancy, but it works.** Most pros use it for 80% of bug-hunting. Don't feel bad about it.

---

## 📋 What you'll do in this lesson

- 🪞 Trace short programs by hand.
- 🔍 Find bugs in code that's *almost* right.
- 🖨️ Add \`console.log\`s to figure out where things go wrong.
- 🚀 Final step: spot and fix a bug. Solving it unlocks the next lesson!

> 💡 The best programmers aren't the ones who never make mistakes. They're the ones who find their mistakes fastest.
`,

'recursion': `# 🪞 Recursion — A function that calls itself

## 🪆 The Russian-doll idea

A Russian nesting doll. 🪆 Open the big one, find a smaller one inside. Open *that* — another. Eventually, the tiniest doll with nothing inside.

**Recursion** is just that. A function calls *itself* with a smaller input, until it hits a **base case** that doesn't recurse.

---

## 🪜 Counting down

\`\`\`javascript
function countdown(n) {
    if (n === 0) {                        // base case
        console.log("Lift off! 🚀");
        return;
    }
    console.log(n);
    countdown(n - 1);                     // recursive call — smaller!
}

countdown(3);
\`\`\`

Trace:

1. \`countdown(3)\` → prints 3, calls \`countdown(2)\`
2. \`countdown(2)\` → prints 2, calls \`countdown(1)\`
3. \`countdown(1)\` → prints 1, calls \`countdown(0)\`
4. \`countdown(0)\` → base case, prints "Lift off! 🚀"

Output:
\`\`\`
3
2
1
Lift off! 🚀
\`\`\`

> 🛑 **Without the base case, the function calls itself forever** and JS throws *RangeError: Maximum call stack size exceeded*. Always ask: *"how does this stop?"*

---

## 🎯 The 2-question test

Every recursive function answers:

1. **Base case** — the smallest input where you know the answer directly.
2. **Smaller problem** — what version of the same problem with a smaller input do I solve, and how do I combine its result with the current step?

---

## ➗ Factorial — the classic

\`5! = 5 × 4 × 3 × 2 × 1 = 120\`.

- **Base:** \`0! = 1\`
- **Smaller:** \`n! = n × (n - 1)!\`

\`\`\`javascript
function factorial(n) {
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

console.log(factorial(5));    // 120
\`\`\`

Trace \`factorial(3)\`:

| Call | Returns |
|---|---|
| \`factorial(3)\` | \`3 * factorial(2)\` |
| \`factorial(2)\` | \`2 * factorial(1)\` |
| \`factorial(1)\` | \`1 * factorial(0)\` |
| \`factorial(0)\` | \`1\` (base) |

Then unwinds: 1 → 1 → 2 → 6. So \`factorial(3) = 6\`. ✅

---

## 🔍 When to use recursion

| Problem | Smaller version |
|---|---|
| Sum of \`[1,2,3,4]\` | \`1 + sumOf([2,3,4])\` |
| Reverse of \`"abc"\` | \`reverseOf("bc") + "a"\` |
| Folder + sub-folders | "files here + files in each sub-folder" |
| Maze paths | "paths = paths going each way" |

For simple counting or summing, loops are easier. Recursion shines for **tree-shaped** problems.

---

## ⚠️ Common pitfalls

- 🛑 Forgetting the base case → infinite recursion → \`RangeError\`.
- 📏 Going too deep → JS caps at roughly 10,000–20,000 nested calls.
- 🐢 Recursing where a loop would do → slower and harder to read.

---

## 📋 What you'll do in this lesson

- 🪆 Read recursive functions and trace them on paper.
- 🛑 Find the base case in unfamiliar problems.
- ✍️ Write recursive sum, factorial, and "reverse a string."
- 🚀 Final step: write a recursive function that solves a small puzzle. Solving it unlocks the next lesson!
`,

'linear-search': `# 🔎 Linear Search — Looking through, one by one

## 📚 The "page-by-page" idea

To find your friend's name in a list of 100 students with no clever tricks, you look at each one until you find it. That's **linear search**.

\`\`\`javascript
function find(target, items) {
    for (const item of items) {
        if (item === target) {
            return true;
        }
    }
    return false;
}

console.log(find("Lila", ["Sam", "Theo", "Lila", "Mia"]));    // true
console.log(find("Max",  ["Sam", "Theo", "Lila", "Mia"]));    // false
\`\`\`

For each item, check if it matches. If yes, return true right away. If we hit the end, return false.

---

## 🎯 Returning the index, not just yes/no

\`\`\`javascript
function indexOf(target, items) {
    for (let i = 0; i < items.length; i++) {
        if (items[i] === target) {
            return i;
        }
    }
    return -1;       // not found
}

console.log(indexOf("Lila", ["Sam", "Theo", "Lila"]));    // 2
console.log(indexOf("Max",  ["Sam", "Theo", "Lila"]));    // -1
\`\`\`

> 🧠 Returning \`-1\` for "not found" is a tradition. The caller checks \`if (result === -1)\` to know.

---

## 🚪 JS's built-ins — \`.includes\`, \`.indexOf\`, \`.find\`

You usually don't write linear search from scratch:

\`\`\`javascript
const names = ["Sam", "Theo", "Lila"];

console.log(names.includes("Lila"));       // true
console.log(names.indexOf("Lila"));        // 2
console.log(names.indexOf("Max"));         // -1
console.log(names.find(n => n === "Lila")); // 'Lila'
\`\`\`

\`.find\` is powerful — it accepts a **function** that checks each item. Useful for finding the first item that matches a rule:

\`\`\`javascript
const ages = [10, 12, 15, 18];
const firstAdult = ages.find(a => a >= 18);
console.log(firstAdult);    // 18
\`\`\`

---

## ⏱️ How fast (or slow)?

Linear search is **O(n)**: on a list of \`n\` items, you might check up to \`n\`.

| List size | Worst-case checks |
|---|---|
| 10        | 10 |
| 100       | 100 |
| 1,000     | 1,000 |
| 1,000,000 | 1,000,000 |

For small lists, instant. For huge ones, too slow — that's why we'll meet **binary search** later.

---

## 🧪 Common tweaks

### Case-insensitive

\`\`\`javascript
function findCI(target, items) {
    const t = target.toLowerCase();
    return items.some(item => item.toLowerCase() === t);
}
\`\`\`

\`.some\` returns true if at least one item passes the test. Now "lila", "LILA", "Lila" all match.

### Find ALL matches

\`\`\`javascript
function findAll(target, items) {
    const result = [];
    for (let i = 0; i < items.length; i++) {
        if (items[i] === target) {
            result.push(i);
        }
    }
    return result;
}
\`\`\`

Or use \`.filter\` for the values (not indexes):

\`\`\`javascript
const passers = scores.filter(s => s >= 60);
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔎 Write a basic linear search.
- 🪜 Return the index instead of a boolean.
- 🔄 Make it case-insensitive.
- 📊 Use \`.filter\` to find every match.
- 🚀 Final step: count how many students passed a test. Solving it unlocks the next lesson!
`,

'sorting-algorithms': `# 🔢 Sorting Algorithms — Putting things in order

## 🎴 Why we sort

Sorting orders names, ranks scores, lines up dates. Lots of recipes. We'll meet three classics.

But first, the easy way:

\`\`\`javascript
const nums = [4, 1, 3, 2, 5];
nums.sort((a, b) => a - b);
console.log(nums);    // [1, 2, 3, 4, 5]
\`\`\`

> ⚠️ **\`sort()\` alone sorts as strings!** \`[10, 2, 1].sort()\` gives \`[1, 10, 2]\` 😬 because it compares "10" vs "2" as text. Always pass a compare function for numbers: \`(a, b) => a - b\`.

To get a sorted **copy** without changing the original:

\`\`\`javascript
const nums = [4, 1, 3, 2, 5];
const sorted = [...nums].sort((a, b) => a - b);
\`\`\`

So why learn the algorithms? Because they teach you to *think* about ordering, and they're a coding rite of passage. 🏆

---

## 🫧 Bubble Sort — the "swap-the-pair" recipe

**Idea:** walk the list. If two neighbours are in the wrong order, swap. Repeat until no swaps. Big numbers bubble right.

\`\`\`javascript
function bubbleSort(items) {
    const arr = [...items];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

console.log(bubbleSort([5, 2, 4, 1, 3]));    // [1, 2, 3, 4, 5]
\`\`\`

The line \`[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]\` is a **destructuring swap** — JS's elegant one-liner.

> 🫧 **Easy to understand, slow on big lists.** Bubble sort is everyone's first sort algorithm.

---

## 🎯 Selection Sort — find smallest, move it

**Idea:** find the smallest, swap to position 0. Then smallest of the rest, swap to position 1. Repeat.

\`\`\`javascript
function selectionSort(items) {
    const arr = [...items];
    const n = arr.length;
    for (let i = 0; i < n; i++) {
        let smallest = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[smallest]) {
                smallest = j;
            }
        }
        [arr[i], arr[smallest]] = [arr[smallest], arr[i]];
    }
    return arr;
}
\`\`\`

---

## ✋ Insertion Sort — the "card-player" recipe

How you sort cards in your hand. Take a card and slide it into the correct spot among the already-sorted cards on the left.

\`\`\`javascript
function insertionSort(items) {
    const arr = [...items];
    for (let i = 1; i < arr.length; i++) {
        const current = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = current;
    }
    return arr;
}
\`\`\`

Insertion sort is **fast for almost-sorted lists.**

---

## ⏱️ How they compare

| Sort | Speed (rough) | Easy to read? |
|---|---|---|
| Bubble | slow (n²) | very easy |
| Selection | slow (n²) | easy |
| Insertion | fast for nearly-sorted (n² worst) | medium |
| JS's built-in | fast (n log n) | uses a clever combo |

For 1,000 items, bubble does **a million** comparisons; JS's built-in does **~10,000**. Pros use the built-in.

---

## 📋 What you'll do in this lesson

- 🫧 Implement bubble sort.
- 🎯 Implement selection sort.
- ✋ Implement insertion sort.
- ⚖️ Compare them on small lists.
- 🚀 Final step: pick the right algorithm for a "nearly-sorted" list. Solving it unlocks the next lesson!
`,

'binary-search-big-o': `# 🪜 Binary Search & Big-O — How fast is your code?

## 📖 The dictionary trick

In a paper dictionary, you open near the middle, decide if your word is before or after, and **throw away half the dictionary**. Then again. And again.

That's **binary search**. Each step halves the remaining work. Wildly fast — but it only works on **sorted** data.

\`\`\`javascript
function binarySearch(target, items) {
    let low = 0;
    let high = items.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (items[mid] === target) {
            return mid;
        } else if (items[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

console.log(binarySearch(7, [1, 3, 5, 7, 9, 11, 13]));    // 3
console.log(binarySearch(4, [1, 3, 5, 7, 9, 11, 13]));    // -1
\`\`\`

---

## 🪞 Trace it

Finding \`7\` in \`[1, 3, 5, 7, 9, 11, 13]\`:

| Step | low | high | mid | value | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 7 | found! return 3 |

One step. ⚡

Finding \`11\`:

| Step | low | high | mid | value | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 7  | 7 < 11 → low = 4 |
| 2 | 4 | 6 | 5 | 11 | found! return 5 |

Two steps for 7 items.

---

## 🚀 Why so much faster than linear

| n         | Linear (worst) | Binary (worst) |
|---|---|---|
| 10        | 10  | 4  |
| 100       | 100 | 7  |
| 1,000     | 1,000 | 10 |
| 1,000,000 | 1,000,000 | **20** 😲 |

A million items in **20 steps**! Each step halves the remaining list. That growth rate is called **logarithmic** — written **O(log n)**.

---

## 📏 Big-O — the speed labels

**Big-O** describes how an algorithm's work grows as data gets bigger. You measure operations, not seconds (seconds depend on the computer).

| Big-O | Name | Example | Fast on big data? |
|---|---|---|---|
| O(1) | constant | object key lookup, array index | ✅ best |
| O(log n) | logarithmic | binary search | ✅ great |
| O(n) | linear | linear search, sum a list | 🙂 ok |
| O(n²) | quadratic | bubble/selection/insertion sort | 😬 slow |
| O(2ⁿ) | exponential | try every combo | 💀 terrible |

Coders love O(1) and O(log n). They tolerate O(n). They avoid O(n²) on big data.

---

## 🌸 Why this matters

A phone app searches your contacts:

- Linear on 1,000 contacts: ~1,000 checks. Instant ✅
- Linear on 1,000,000 contacts: 1,000,000 checks. Sluggish.
- Binary on 1,000,000 sorted contacts: 20 checks. Instant ✨

That's why real apps (Spotify, Google) keep data sorted in clever ways.

---

## ⚠️ The catch

Binary search **needs sorted data**. If your list is unsorted:

1. Sort it first (O(n log n) work), or
2. Fall back to linear search.

For data you search **many times** but **change rarely**, the up-front sort is worth it.

---

## 📋 What you'll do in this lesson

- 🪜 Trace binary search on small sorted lists.
- ✍️ Implement binary search yourself.
- 📏 Label algorithms with the right Big-O.
- 🤔 Decide when linear vs binary is right.
- 🚀 Final step: write a search that picks at runtime whether to scan or binary-search. Solving it unlocks the next lesson!
`,

'stacks': `# 🥞 Stacks (LIFO) — Pancake-stack data

## 🥞 The pancake-stack idea

A stack of pancakes. 🥞 You can only:

- **Push** a new pancake on top.
- **Pop** the top pancake off.

You **can't** grab from the middle. Only the top is reachable.

That's a **stack** — nickname **LIFO**: *Last In, First Out*. Whatever you pushed in **last** comes out **first**.

---

## 📦 In JS — an array does the job

\`\`\`javascript
const stack = [];

stack.push("🥞");      // push
stack.push("🥬");
stack.push("🧀");

console.log(stack);            // [🥞, 🥬, 🧀]
console.log(stack.at(-1));     // 🧀  (peek)

const top = stack.pop();
console.log(top);              // 🧀
console.log(stack);            // [🥞, 🥬]
\`\`\`

| Operation | Stack term | JS method |
|---|---|---|
| Push | put on top | \`.push(x)\` |
| Pop | take off top | \`.pop()\` |
| Peek | look but don't take | \`stack.at(-1)\` |
| Is empty? | nothing left? | \`stack.length === 0\` |

LIFO in action: cheese last in, cheese first out.

---

## 🪞 Real-life stacks

- ⏪ **Undo** in your editor — every action pushed; Ctrl+Z pops.
- 🌐 The **Back button** in your browser — pages pushed; Back pops.
- ⚙️ The **call stack** — every function call pushed, every \`return\` pops.

---

## 🧩 Solving a puzzle — balanced brackets

Are the brackets balanced?

- \`"(())"\`   ✅
- \`"((())"\`  ❌
- \`"()(())"\` ✅
- \`")("\`     ❌

**Algorithm:** push every \`(\`. Every \`)\` pops one. If you try to pop when empty, unbalanced. If at the end the stack still has stuff, unbalanced.

\`\`\`javascript
function balanced(s) {
    const stack = [];
    for (const ch of s) {
        if (ch === "(") {
            stack.push(ch);
        } else if (ch === ")") {
            if (stack.length === 0) return false;
            stack.pop();
        }
    }
    return stack.length === 0;
}

console.log(balanced("(())"));      // true
console.log(balanced("((())"));     // false
console.log(balanced(")("));        // false
\`\`\`

> 🪄 **Why a stack solves this:** the **last** unmatched \`(\` is always the one a new \`)\` should match. That's literally what a stack remembers.

---

## ⚠️ Pop from empty

\`.pop()\` on an empty array returns \`undefined\` (no crash). Always check \`stack.length\` if you're unsure.

---

## ⏱️ Speed

\`.push\` and \`.pop\` are both **O(1)** — instant. Arrays are excellent stacks.

---

## 📋 What you'll do in this lesson

- 🥞 Build a stack from a JS array.
- ⏯️ Push, pop, peek.
- 🧩 Use a stack to check balanced brackets.
- ↩️ Implement a simple "undo" simulator.
- 🚀 Final step: reverse a string using only stack operations. Solving it unlocks the next lesson!
`,

'queues': `# 🚂 Queues (FIFO) — Lining up in order

## 🚏 The "first in line" idea

At a shop, the person at the **front** gets served first. New people go to the **back**.

A **queue** works the same. Nickname **FIFO** — *First In, First Out*. First thing in is the first out.

---

## 🔄 Stack vs Queue

| | Stack (LIFO) 🥞 | Queue (FIFO) 🚂 |
|---|---|---|
| Add to | top | back |
| Take from | top | front |
| Real-life example | undo history | print jobs |
| Newest item is… | first out | last out |

---

## 🐌 An array as a queue (slow)

\`\`\`javascript
const queue = [];
queue.push("A");           // enqueue (add to back)
queue.push("B");
queue.push("C");
const front = queue.shift();    // dequeue (remove from front)
console.log(front);        // A
console.log(queue);        // ['B', 'C']
\`\`\`

It works. **But \`.shift()\` is slow** — JS has to renumber every other index. For a small queue, fine. For a huge one, problematic.

---

## 🐇 A proper queue — class with two pointers

For real queue work, write a small class that tracks "front" and "back" so neither end is slow. The simplest version uses an object as a sparse array:

\`\`\`javascript
class Queue {
    constructor() {
        this.items = {};
        this.front = 0;
        this.back = 0;
    }
    enqueue(x) {
        this.items[this.back] = x;
        this.back++;
    }
    dequeue() {
        if (this.front === this.back) return undefined;
        const x = this.items[this.front];
        delete this.items[this.front];
        this.front++;
        return x;
    }
    get size() {
        return this.back - this.front;
    }
}

const q = new Queue();
q.enqueue("A"); q.enqueue("B"); q.enqueue("C");
console.log(q.dequeue());    // A
console.log(q.size);         // 2
\`\`\`

| Operation | Array | Custom Queue |
|---|---|---|
| add to back | fast | fast |
| remove from front | **slow** 🐢 | **fast** 🐇 |

---

## 🪞 Real-life queues

- 🖨️ **Print queue** — pages oldest-first.
- 🎫 **Customer tickets** — first in, first answered.
- 🎮 **Animation frames** — drawn in order.
- 🧮 **BFS in algorithms** — explore a maze level-by-level using a queue.

---

## 🧠 The "hot potato" puzzle

Kids stand in a circle, pass a potato. Every \`n\` passes, the kid holding it is out. Last one standing wins.

\`\`\`javascript
function hotPotato(names, n) {
    const queue = [...names];
    while (queue.length > 1) {
        for (let i = 0; i < n; i++) {
            queue.push(queue.shift());   // pass the potato
        }
        const out = queue.shift();
        console.log(\`\${out} is out 🥔\`);
    }
    return queue[0];
}

const winner = hotPotato(["Sam", "Lila", "Theo", "Mia"], 3);
console.log("Winner:", winner);
\`\`\`

Each "pass" takes the front kid and moves them to the back. After \`n\` passes, the new front kid is out.

---

## 🪂 Quick checklist

| Need… | Use |
|---|---|
| "newest matters most" | stack |
| "oldest matters most" | queue |
| fair-order processing | queue |
| undo / back button | stack |

---

## 📋 What you'll do in this lesson

- 🚏 Build a simple queue.
- ⏯️ Enqueue and dequeue.
- 🪞 Simulate a print queue or a checkout line.
- 🥔 Solve the "hot potato" puzzle.
- 🚀 Final step: build a "ticket processor" that handles items in order. Finishing it completes Module 12 — congratulations, you've reached the end of the JavaScript journey! 🏆
`,

};

const data = JSON.parse(readFileSync(FILE, 'utf8'));
let updated = 0;
let unchanged = 0;
for (const mod of data.modules) {
  for (const lesson of mod.lessons) {
    if (CONTENT[lesson.slug] !== undefined) {
      const oldLen = lesson.content.length;
      lesson.content = CONTENT[lesson.slug];
      console.log(`✏️  ${lesson.slug}: ${oldLen} → ${lesson.content.length} chars`);
      updated++;
    } else {
      unchanged++;
    }
  }
}
writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
console.log(`\nUpdated ${updated} lesson(s), ${unchanged} unchanged.`);
