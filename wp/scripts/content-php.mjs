#!/usr/bin/env node
/**
 * Content migration for the PHP "Zero to Algorithms" course.
 * Mirrors the Python rewrite — same kid-friendly tone, story hooks, and math
 * metaphors — but with PHP syntax.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'applity', 'seeds', 'courses', 'php-zero-to-algorithms.json');

const CONTENT = {

'output-and-expressions': `# 🎯 Output & Expressions — Tell the computer what to show

## 🌟 Welcome, future coder!

Pretend you have a tiny robot friend who lives inside your computer. 🤖 You can ask that robot to do *anything* — print messages, do math, build websites. But only if you speak its language.

That language is called **PHP**, and today you'll learn its very first magic word:

> **echo**

Say it out loud: *"echo."* That single word is how you tell the robot, *"Hey — show this on the screen!"*

---

## 🖨️ \`echo\` — your robot's voice

\`\`\`php
<?php
echo "Hello, world!\\n";
echo 2 + 3;
\`\`\`

Before you run that, take a guess. **What will the screen show?**

It shows two pieces:

\`\`\`
Hello, world!
5
\`\`\`

The robot reads from top to bottom, one line at a time. The \`<?php\` at the top is how PHP says, *"start listening — this is PHP code now."* You'll see it at the top of every PHP file.

Every statement in PHP ends with a **semicolon** \`;\` — that's the period of the language. Forget one and PHP complains. 🙃

> 🍰 **Recipe rule:** Code runs top to bottom, never skipping. Like a cake recipe: crack the eggs, then add flour. PHP won't get those out of order — it reads in the order you wrote.

The \`\\n\` is a special code that means "newline." Without it, two echos run together on the same line.

---

## 🧮 PHP is a calculator — with super-powers

PHP has all the calculator buttons you know: \`+\`, \`-\`, \`*\`, \`/\`, plus a few extras.

| Math word | PHP | Example | Answer |
|---|---|---|---|
| plus      | \`+\` | \`3 + 4\` | \`7\` |
| minus     | \`-\` | \`10 - 6\` | \`4\` |
| times     | \`*\` | \`5 * 6\` | \`30\` |
| divide    | \`/\` | \`20 / 4\` | \`5\` |
| power     | \`**\` | \`2 ** 10\` | \`1024\` |
| leftover  | \`%\` | \`17 % 5\` | \`2\` |

---

## 🦸 The "leftover" operator — \`%\`

Picture **17 cookies** 🍪 shared between **5 friends**. Each gets 3 (that's 15 cookies), and **2 are left over**.

\`\`\`php
echo 17 % 5;    // 2
\`\`\`

That \`%\` (called *modulo*, but you can just call it "the leftovers") tells you what's left.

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

## 💥 The power operator — \`**\`

\`2 × 2 = 4\`. \`2 × 2 × 2 = 8\`. \`2 × 2 × 2 × 2 = 16\`. Writing those out gets boring. **\`**\` is the shortcut.

\`\`\`php
echo 2 ** 10;    // 1024
\`\`\`

| You write | Means | Answer |
|---|---|---|
| \`3 ** 2\` | 3 × 3 | \`9\` |
| \`5 ** 3\` | 5 × 5 × 5 | \`125\` |
| \`2 ** 8\` | 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 | \`256\` |

> 🧠 **Did you know?** A chessboard has 64 squares. Put 1 grain of rice on the first, 2 on the second, 4 on the third (doubling), and the last needs \`2 ** 63\` grains — more than all the rice in the world.

---

## ➗ Whole-number division — \`intdiv\`

PHP's \`/\` always gives a normal number, even if it could be whole. To get **just the whole-number** part of a division, use \`intdiv\`:

| You write | Result |
|---|---|
| \`20 / 4\`           | \`5\` |
| \`17 / 5\`           | \`3.4\` |
| \`intdiv(17, 5)\`    | \`3\` (throws away the .4) |
| \`intdiv(20, 4)\`    | \`5\` |

---

## 📋 What you'll do in this lesson

You'll work through **20 small steps**:

1. ▶️ Read a tiny program and guess what it prints.
2. 🏃 Run it.
3. ✍️ Modify it to print something different.
4. 🚀 The last steps ask you to write a program from scratch. Finishing the final one unlocks the next lesson!

## 💡 Three things to remember

- 🖨️ \`echo something;\` shows it on the screen.
- 🧮 \`+\` \`-\` \`*\` \`/\` work like a calculator. \`%\` is leftover, \`**\` is power.
- ⚠️ Every statement ends with a **semicolon** \`;\`.

It's totally fine to forget some of this — that's what the next 20 steps are for. Let's go! 💪
`,

'variables-and-assignment': `# 📦 Variables & Assignment — Boxes that remember stuff

## 🎒 The "lunchbox" idea

A **variable** is a labeled box. The label is the variable's name, what's inside is its value, and the **=** sign is how you put something in.

In PHP, every variable name starts with **\`$\`**. That dollar sign is how PHP knows, *"this thing is a variable, look up what's inside."*

\`\`\`php
<?php
$score = 10;
echo $score;       // 10
$score = 25;
echo $score;       // 25
\`\`\`

Read out loud: *"score gets 10. Show score. Score gets 25. Show score."*

> ⚠️ **\`=\` doesn't mean "is equal to" in code!** In maths it does. In PHP, \`=\` means *"take what's on the right and put it into the box on the left."* That's why \`$score = $score + 1;\` is allowed — it means *"open the box, add 1, put it back."*

> 💲 **The \`$\` is required.** \`score = 10\` is a SyntaxError. PHP needs the \`$\` to spot variables.

---

## 🪄 Updating a variable using itself

\`\`\`php
$score = 10;
$score = $score + 5;
echo $score;       // 15
\`\`\`

Step-by-step:

1. \`$score\` starts at **10**.
2. \`$score = $score + 5;\` computes \`10 + 5 = 15\` and puts it back in the box.

Shorter forms (these are everywhere in real PHP):

| Long way | Short way |
|---|---|
| \`$score = $score + 1;\` | \`$score += 1;\` |
| \`$score = $score - 2;\` | \`$score -= 2;\` |
| \`$score = $score * 3;\` | \`$score *= 3;\` |
| \`$score = $score / 2;\` | \`$score /= 2;\` |
| \`$score = $score + 1;\` (just +1) | \`$score++;\` |

That last one is **so** common: \`$count++;\` means "add 1 to count."

---

## 🎯 Naming rules

- ✅ Variables start with \`$\` and then a letter or underscore.
- ✅ Use letters, digits, and underscores after that.
- ❌ No spaces, no dashes (\`$my-score\` is invalid).
- ❌ Can't start with a digit (\`$2nd_player\` is invalid; \`$player_2\` is fine).
- ⚠️ **Case matters!** \`$score\` and \`$Score\` are different variables.

Pick names that explain themselves:

| Mystery 🤔 | Helpful 🎉 |
|---|---|
| \`$x = 10;\` | \`$age = 10;\` |
| \`$a = "Sam";\` | \`$name = "Sam";\` |
| \`$q = 50;\` | \`$coins = 50;\` |

---

## 📸 Snapshot, not a link

Copying a variable into another copies the **value at that moment** — not a link.

\`\`\`php
$a = 7;
$b = $a;
$a = 100;
echo $a;     // 100
echo $b;     // 7
\`\`\`

When \`$b = $a;\` ran, \`$a\` was 7, so \`$b\` got the snapshot 7. After that, \`$b\` doesn't care what happens to \`$a\`.

---

## 📋 What you'll do in this lesson

- 🧮 Make a variable, change it, echo it.
- 🎮 Track a score that goes up and down.
- 🛒 Calculate a total from a few numbers.
- 🚀 Final step: combine these ideas. Finishing it unlocks the next lesson!

> 💡 Mixing up \`=\` (assign) and \`==\` (compare — coming next module) is the **#1 mistake every coder makes**. Just check, fix, run again.
`,

'strings-and-fstrings': `# 🧵 Strings & Interpolation — Working with words

## ✏️ A "string" is just text

Anything in quotes is a **string** — the letters are like beads on a string. 🧵

PHP has two kinds of quotes, and the difference matters:

| Quote | Behaviour |
|---|---|
| Double \`"..."\` | Magic — variables inside are replaced with their values. |
| Single \`'...'\` | Literal — variables are NOT replaced. |

\`\`\`php
$name = "Sam";
echo "Hi $name!\\n";    // Hi Sam!
echo 'Hi $name!\\n';     // Hi $name!\\n   (literal)
\`\`\`

That's a huge difference. Use double quotes when you want PHP to look up variables; use single quotes when you literally mean the dollar sign.

---

## 🪄 String interpolation — drop a variable into text

PHP's superpower: just write \`$variable\` inside double quotes and it gets replaced.

\`\`\`php
$name = "Sam";
$coins = 5;
echo "Hi $name, you have $coins coins.\\n";
// → Hi Sam, you have 5 coins.
\`\`\`

For trickier expressions, wrap them in **curly braces**:

\`\`\`php
$score = 7;
echo "Double the score is {$score} times 2 = " . ($score * 2);
\`\`\`

Without the braces, PHP gets confused about where the variable name ends.

---

## 🔗 Concatenation — \`.\` glues strings together

In PHP, **\`.\`** sticks strings together (in most other languages it's \`+\`).

\`\`\`php
$first = "Hello";
$second = "World";
echo $first . ", " . $second . "!\\n";    // Hello, World!
\`\`\`

| You write | Result |
|---|---|
| \`"ab" . "cd"\` | \`"abcd"\` |
| \`"=" . "=" . "="\` | \`"==="\` |
| \`"5" . "3"\` | \`"53"\` (text, not 53) |
| \`5 + 3\` | \`8\` (numbers, math) |

The combined \`.=\` operator means "append to a string":

\`\`\`php
$greeting = "Hello";
$greeting .= ", world!";
echo $greeting;    // Hello, world!
\`\`\`

---

## 🔢 Counting characters — \`strlen\`

\`\`\`php
echo strlen("hello");     // 5
echo strlen("applity");   // 7
\`\`\`

---

## 🔁 Repeat a string — \`str_repeat\`

\`\`\`php
echo str_repeat("-", 20);    // --------------------
echo str_repeat("hi", 3);    // hihihi
\`\`\`

---

## 🔠 Quick case helpers

\`\`\`php
echo strtoupper("hello");     // HELLO
echo strtolower("HELLO");     // hello
echo ucfirst("hello world");  // Hello world
echo ucwords("hello world");  // Hello World
\`\`\`

We'll see lots more in Module 8.

---

## 📋 What you'll do in this lesson

- ✏️ Make strings with single and double quotes.
- 🔗 Use \`.\` to glue strings together.
- 🪄 Use interpolation to drop variables into text.
- 🚀 Final step: print a small "scoreboard." Finishing it unlocks the next lesson!

> 💡 If you see "Notice: Undefined variable", you used a variable in a string that doesn't exist yet. Check the spelling.
`,

'if-else': `# 🛤️ if / else — Letting your program choose

## 🛣️ Picture two roads

Until now every line ran no matter what. \`if\` lets your program **make a choice**:

- If it's raining → take an umbrella ☔
- Otherwise → wear sunglasses 🕶️

\`\`\`php
$n = 7;
if ($n % 2 == 0) {
    echo "even\\n";
} else {
    echo "odd\\n";
}
\`\`\`

The output is **odd**, because 7 leaves a leftover of 1 when divided by 2.

Read it as English: *"If n's remainder when divided by 2 is 0, print 'even'. Otherwise, print 'odd'."*

PHP groups lines with **curly braces** \`{ }\`. Everything inside the \`{ ... }\` belongs to that branch. Indenting is just to make it readable — the braces are what actually matters.

---

## ⚖️ \`=\` vs \`==\` vs \`===\`

PHP has **two** "equal" operators:

| Symbol | Means | Example |
|---|---|---|
| \`=\` | assign — put value into box | \`$score = 10;\` |
| \`==\` | "loosely equal" | \`$x == "5"\` (true even if \`$x\` is the number 5) |
| \`===\` | "exactly equal" — same value **and** same type | \`$x === 5\` (only true if \`$x\` is the number 5) |

> 🎯 **Use \`===\` whenever you can.** It avoids weird surprises like \`"0" == false\` being true. The strict version (\`===\`) is what most pro PHP coders use.

The classic bug: writing \`if ($score = 10)\` instead of \`if ($score == 10)\`. That assigns 10 to \`$score\` and the \`if\` always runs. PHP allows it, so you have to be careful.

---

## 🔎 Comparison operators

| Symbol | Means | Example | Answer |
|---|---|---|---|
| \`==\`  | loose equal | \`5 == "5"\` | \`true\` |
| \`===\` | strict equal | \`5 === "5"\` | \`false\` (different types) |
| \`!=\`  | not equal | \`5 != 3\` | \`true\` |
| \`!==\` | not strictly equal | \`5 !== "5"\` | \`true\` |
| \`<\`   | less than | \`3 < 5\` | \`true\` |
| \`>\`   | greater than | \`5 > 3\` | \`true\` |
| \`<=\`  | less than or equal | \`5 <= 5\` | \`true\` |
| \`>=\`  | greater than or equal | \`5 >= 6\` | \`false\` |

---

## 🌳 \`else\` — the "otherwise" branch

\`else\` runs only when the \`if\` condition is **false**:

\`\`\`php
$age = 12;
if ($age >= 13) {
    echo "teen\\n";
} else {
    echo "kid\\n";
}
\`\`\`

Since 12 isn't ≥ 13, it prints \`kid\`.

There's never an \`else\` without an \`if\` first.

---

## ✂️ Many lines inside an \`if\`

\`\`\`php
$score = 85;
if ($score >= 60) {
    echo "Passed! 🎉\\n";
    echo "Score: $score\\n";
    echo "Great work!\\n";
}
echo "Done\\n";
\`\`\`

All three echos inside the braces run together. The "Done" line runs no matter what.

---

## 📋 What you'll do in this lesson

- 🔍 Use \`===\` to check exact equality.
- ☀️ Use \`<\`, \`>\`, \`<=\`, \`>=\` to compare numbers.
- 🛤️ Pick between two messages with \`if\` / \`else\`.
- 🚀 Final step: write a program that decides if a number is positive, negative, or zero. Solving it unlocks the next lesson!
`,

'booleans-and-comparisons': `# ✅ Booleans & Comparisons — Yes / No values

## 🔘 Meet \`true\` and \`false\`

PHP has a special little type called a **boolean**. Exactly two values:

- \`true\` — yes / on / correct ✅
- \`false\` — no / off / wrong ❌

\`\`\`php
$is_raining = true;
$is_sunny = false;
var_dump($is_raining);    // bool(true)
var_dump($is_sunny);      // bool(false)
\`\`\`

In PHP, \`echo true\` prints \`1\` and \`echo false\` prints **nothing** (yes, really). That's why we use \`var_dump\` here — it shows the exact value and type.

> 🅻 \`true\` and \`false\` are lowercase in PHP (unlike Python, where they're capitalised). Stick to lowercase: \`true\`, not \`True\`.

---

## 🤔 Where do booleans come from?

Every comparison produces a boolean:

\`\`\`php
var_dump(5 > 3);       // bool(true)
var_dump(10 === 9);    // bool(false)
var_dump("a" === "A"); // bool(false)
\`\`\`

| You write | Question | Answer |
|---|---|---|
| \`7 < 9\` | "is 7 less than 9?" | \`true\` |
| \`7 < 7\` | "is 7 less than 7?" | \`false\` |
| \`7 <= 7\` | "is 7 ≤ 7?" | \`true\` |
| \`"cat" === "dog"\` | "same word?" | \`false\` |

---

## 📦 Storing the answer for later

Because booleans are values, you can put them in a variable:

\`\`\`php
$score = 85;
$passed = $score >= 60;
var_dump($passed);     // bool(true)
\`\`\`

Then use that variable in an \`if\`:

\`\`\`php
if ($passed) {
    echo "Nice work! 🎉\\n";
} else {
    echo "Try again 💪\\n";
}
\`\`\`

\`if ($passed)\` is enough — no need to write \`if ($passed === true)\`. The variable already IS a boolean.

---

## 🪞 Flipping with \`!\`

In PHP, **\`!\`** flips a boolean (a bit like saying "not"):

| You write | Answer |
|---|---|
| \`!true\` | \`false\` |
| \`!false\` | \`true\` |
| \`!(5 === 5)\` | \`false\` |

\`\`\`php
$is_raining = false;
if (!$is_raining) {
    echo "Go outside! 🌳\\n";
}
\`\`\`

Reads as: *"if NOT raining."*

---

## 🧠 "Truthy" and "falsy" — a tiny preview

PHP, like many languages, treats some **non-boolean** values as if they were true or false:

- \`0\` and \`"0"\` are falsy.
- \`""\` (empty string) is falsy.
- \`null\` is falsy.
- \`[]\` (empty array) is falsy.
- Everything else is truthy.

So \`if (0)\` skips. \`if (5)\` runs. \`if ("")\` skips. \`if ("hi")\` runs.

This is super useful for "is the variable set and not empty?" checks — but it can be confusing. Don't worry about all the rules now.

---

## 📋 What you'll do in this lesson

- 🟢 Print \`true\` and \`false\` with \`var_dump\`.
- ❓ Make comparisons and store the answer.
- 🪞 Flip booleans with \`!\`.
- 🚀 Final step: write a small "is this number even?" checker. Solving it unlocks the next lesson!
`,

'for-and-range': `# 🔁 for loops — Doing things many times

## 🎯 The problem with copy-paste

Suppose you want to print "Hello" five times. You *could* write five \`echo\` lines. Boring. 😴 And what about 1000 times?

A **\`for\` loop** does the repeating:

\`\`\`php
for ($i = 0; $i < 5; $i++) {
    echo "Hello\\n";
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

PHP's \`for\` has three parts inside the brackets, separated by semicolons:

\`\`\`
for ( start ;  keep going while this is true ;  do at end of each round ) {
\`\`\`

Let's read our example:

| Part | What | What it does |
|---|---|---|
| \`$i = 0\` | start | begin with i = 0 |
| \`$i < 5\` | keep going while | run while i is less than 5 |
| \`$i++\` | end of round | add 1 to i |

So \`$i\` will be 0, 1, 2, 3, 4. That's 5 rounds. When \`$i\` reaches 5, the condition \`5 < 5\` is false → stop.

> 🪪 \`$i\` stands for "index" or "iteration" — it's the loop counter. You can use any name (\`$count\`, \`$step\`, \`$n\`), but \`$i\` is tradition.

---

## 🔢 Using the counter

\`\`\`php
for ($i = 1; $i <= 5; $i++) {
    echo $i * 2;
    echo "\\n";
}
\`\`\`

That prints the 2-times table: 2, 4, 6, 8, 10.

| Loop says | i | Prints |
|---|---|---|
| start | 1 | 2 |
| next | 2 | 4 |
| next | 3 | 6 |
| next | 4 | 8 |
| next | 5 | 10 |
| 6 ≤ 5? no | stop | — |

---

## ↩️ Count down

\`\`\`php
for ($i = 10; $i > 0; $i--) {
    echo $i . "\\n";
}
echo "Lift off! 🚀\\n";
\`\`\`

\`$i--\` is the opposite of \`$i++\` — subtract 1. So this counts \`10, 9, 8, …, 1\` then prints "Lift off! 🚀".

---

## 🪜 The "step by 2" version

\`\`\`php
for ($i = 0; $i <= 20; $i += 2) {
    echo $i . " ";
}
// prints: 0 2 4 6 8 10 12 14 16 18 20
\`\`\`

Any change you can write in the third part works — \`$i += 5\`, \`$i *= 2\`, anything.

---

## 🚪 What's inside vs outside

\`\`\`php
for ($i = 0; $i < 3; $i++) {
    echo "inside\\n";     // runs 3 times
}
echo "outside\\n";        // runs once at the end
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

> 💡 If your loop runs forever, check the **third part** — you probably forgot to update \`$i\`.
`,

'accumulators': `# ➕ Accumulators — Adding stuff up in a loop

## 🛒 The shopping-cart pattern

5 items at the store: £3, £4, £2, £6, £1. Total? In your head you'd start at 0 and keep adding: 0 → 3 → 7 → 9 → 15 → 16. **£16.** 💷

That running-total variable is called an **accumulator** — it *accumulates* (gathers up) the answer.

\`\`\`php
$total = 0;
foreach ([3, 4, 2, 6, 1] as $price) {
    $total = $total + $price;
}
echo $total;    // 16
\`\`\`

\`foreach\` is PHP's "for each item in the list" loop. It hands you one item at a time as \`$price\`.

Walk through:

| Loop step | \`$price\` | \`$total\` before | \`$total\` after |
|---|---|---|---|
| 1 | 3 | 0 | 3 |
| 2 | 4 | 3 | 7 |
| 3 | 2 | 7 | 9 |
| 4 | 6 | 9 | 15 |
| 5 | 1 | 15 | 16 |

---

## ⚡ The \`+=\` shortcut

\`$total = $total + $price;\` has a shorter form: \`$total += $price;\` — same thing, less typing.

\`\`\`php
$total = 0;
foreach ([3, 4, 2, 6, 1] as $price) {
    $total += $price;
}
echo $total;    // 16
\`\`\`

You'll use \`+=\` *all the time*.

---

## 🔢 Counting — same pattern, count by 1

Want to count how many items match a rule? Add **1** each time.

\`\`\`php
$evens = 0;
foreach ([3, 4, 7, 10, 2, 5, 6] as $n) {
    if ($n % 2 === 0) {
        $evens++;
    }
}
echo $evens;    // 4
\`\`\`

The numbers 4, 10, 2, 6 are even, so the counter ends at **4**.

> 🪙 **Think of the counter as a piggy bank.** Each time the rule is true, drop in a coin.

---

## 🧮 Sum 1 to 100 — the classic

Young Gauss did this in his head as a kid. You can do it in 5 lines:

\`\`\`php
$total = 0;
for ($i = 1; $i <= 100; $i++) {
    $total += $i;
}
echo $total;    // 5050
\`\`\`

---

## ✖️ Multiplying — start at 1

For *multiplication*, the accumulator starts at **1** (not 0!). Multiplying by 0 wipes everything.

\`\`\`php
$product = 1;
foreach ([2, 3, 5] as $n) {
    $product *= $n;
}
echo $product;    // 30
\`\`\`

| Pattern | Starting box | Operation |
|---|---|---|
| Sum     | 0 | \`+=\` |
| Product | 1 | \`*=\` |
| Count   | 0 | \`++\` |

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

\`5\` and \`"5"\` look the same on paper, but to PHP they're completely different:

- \`5\` is an **int** (integer = whole number) — you can do math.
- \`"5"\` is a **string** — text, not a number.

You can ask PHP what type something is:

\`\`\`php
echo gettype(5);      // integer
echo gettype(5.0);    // double  (PHP's name for "float")
echo gettype("5");    // string
echo gettype(true);   // boolean
echo gettype(null);   // NULL
\`\`\`

The five types you'll meet most:

| Type | What it is | Examples |
|---|---|---|
| \`integer\` | whole number | \`5\`, \`0\`, \`-42\` |
| \`double\` | decimal | \`3.14\`, \`0.5\`, \`-2.0\` |
| \`string\` | text | \`"hi"\`, \`"123"\`, \`""\` |
| \`boolean\` | yes/no | \`true\`, \`false\` |
| \`NULL\` | nothing | \`null\` |

---

## 🔀 Type matters in operations

Same operator can mean different things. The big trap in PHP:

| Expression | Result | Why |
|---|---|---|
| \`5 + 3\` | \`8\` | math (int + int) |
| \`"5" + "3"\` | \`8\` 😲 | PHP secretly converts strings to numbers! |
| \`"5" + 3\` | \`8\` 😲 | same — PHP is lenient |
| \`"5" . "3"\` | \`"53"\` | concatenate (the \`.\` glues strings) |

> ⚠️ **PHP is "lenient" with types.** It often converts behind your back. That can be friendly OR sneaky — use strict comparison \`===\` to avoid surprises.

---

## 🪄 Conversion functions — the translators

When you want to convert on purpose:

| Function | Turns into | Example |
|---|---|---|
| \`(int)$x\` or \`intval($x)\`    | integer | \`(int) "42"\` → \`42\` |
| \`(float)$x\` or \`floatval($x)\` | float   | \`(float) "3.14"\` → \`3.14\` |
| \`(string)$x\` or \`strval($x)\`  | string  | \`(string) 7\` → \`"7"\` |
| \`(bool)$x\` or \`boolval($x)\`   | boolean | \`(bool) 0\` → \`false\` |

\`\`\`php
echo (int) "42";        // 42
echo (string) 7;        // "7"
echo (int) 3.9;         // 3   (chops off decimal — doesn't round!)
\`\`\`

To round properly, use \`round\`, \`floor\`, or \`ceil\`:

| You write | Answer |
|---|---|
| \`round(3.5)\` | \`4\` |
| \`floor(3.9)\` | \`3\` (always rounds down) |
| \`ceil(3.1)\`  | \`4\` (always rounds up) |

---

## ⚠️ When conversion fails

\`\`\`php
echo (int) "hello";    // 0  (silently!)
echo (int) "42abc";    // 42 (eats the numbers from the start)
\`\`\`

PHP doesn't crash here — it just gives you the best it could read. Useful, but means typos can hide. Be careful.

---

## 🧪 Quick predictions

| You write | Result |
|---|---|
| \`echo (int) 3.9;\` | \`3\` |
| \`echo round(3.9);\` | \`4\` |
| \`echo (float) 5;\` | \`5\` |
| \`echo (string) true;\` | \`"1"\` |
| \`var_dump((bool) 0);\` | \`bool(false)\` |

---

## 📋 What you'll do in this lesson

- 🏷️ Use \`gettype()\` and \`var_dump()\` to see what type values are.
- 🔀 Convert between int, float, string with casts.
- ⚠️ Practise \`===\` to avoid type surprises.
- 🚀 Final step: build a tiny calculator. Solving it unlocks the next lesson!
`,

'operators-in-depth': `# 🧮 Operators in Depth — The order of operations

## 📐 You already know this from maths

In maths you learned "brackets first, then multiply, then add." PHP follows the same rules.

\`\`\`php
echo 2 + 3 * 4;       // 14, not 20
echo (2 + 3) * 4;     // 20
\`\`\`

Without brackets, PHP does \`3 * 4 = 12\` first, then adds 2 → **14**.

---

## 🏆 The order (most-eager → least)

| Step | Operators | What |
|---|---|---|
| 1 | \`()\` | brackets first, always |
| 2 | \`**\` | powers |
| 3 | \`*\`, \`/\`, \`%\` | multiply, divide, leftover |
| 4 | \`+\`, \`-\`, \`.\` | add, subtract, concat |
| 5 | \`<\`, \`>\`, \`==\`, \`===\`, etc. | comparisons |
| 6 | \`!\`, \`&&\`, \`||\` | boolean glue (next module) |

Same-step operators go **left to right**. So \`10 - 4 - 3\` is \`(10 - 4) - 3 = 3\`.

> 🎯 **Pro habit:** when unsure, add brackets. \`(2 + 3) * 4\` is always clear.

---

## 🪞 The unary minus

\`-5\` and \`-$x\` use the minus sign to flip the sign of one number — that's called the **unary minus**.

| You write | Means |
|---|---|
| \`-5\` | negative five |
| \`-$x\` | the opposite of \`$x\` |
| \`5 - 3\` | 5 take away 3 |

PHP figures out which one you mean from context.

---

## 🧠 Quick quiz

What does each line print?

| You write | Answer | Why |
|---|---|---|
| \`echo 10 - 2 * 3;\`     | \`4\`  | \`2*3=6\`, then \`10-6\` |
| \`echo (10 - 2) * 3;\`   | \`24\` | brackets force subtract first |
| \`echo 2 ** 3 + 1;\`     | \`9\`  | \`**\` before \`+\` |
| \`echo 20 % 7 % 3;\`     | \`0\`  | left-to-right: \`20%7=6\`, then \`6%3=0\` |
| \`echo 8 / 2 * 2;\`      | \`8\`  | same level, left-to-right |

---

## ✍️ "Tax + tip" example

\`\`\`php
$price = 12;
$tax = $price * 0.08;
$tip = $price * 0.15;
$total = $price + $tax + $tip;
echo $total;    // 13.76
\`\`\`

That's how every real program works: small expressions feeding into bigger ones.

---

## 🔗 Watch \`.\` (concat) vs \`+\` (math)

In PHP, \`.\` glues strings; \`+\` does math. Don't mix them up:

| You write | Result |
|---|---|
| \`"5" + 3\` | \`8\` (math) |
| \`"5" . 3\` | \`"53"\` (text) |
| \`"hello" . " " . "world"\` | \`"hello world"\` |
| \`"hello" + " " + "world"\` | \`0\` 💥 (PHP tries math, fails) |

---

## 📋 What you'll do in this lesson

- 📐 Predict expression results using order of operations.
- 🪞 Use brackets to force the order you want.
- ✍️ Build small calculators (totals, percentages, averages).
- 🚀 Final step: convert temperatures or compute a bill. Solving it unlocks the next lesson!
`,

'elif-and-nesting': `# 🪜 elseif & Nesting — More than two roads

## 🛣️ \`if\` / \`else\` had 2 roads. We need more.

Grading a test:

- 90+ → A 🏆
- 80–89 → B 🥈
- 70–79 → C 🥉
- below 70 → try again 💪

\`if\` / \`else\` alone isn't enough. You need **\`elseif\`**, which stacks more conditions:

\`\`\`php
$score = 82;
if ($score >= 90) {
    echo "A 🏆\\n";
} elseif ($score >= 80) {
    echo "B 🥈\\n";
} elseif ($score >= 70) {
    echo "C 🥉\\n";
} else {
    echo "Try again 💪\\n";
}
\`\`\`

PHP reads top to bottom, **stops at the first true**, runs that block, and skips the rest. Score 82 → prints \`B 🥈\`.

> ✏️ **PHP accepts both \`elseif\` and \`else if\`** (with a space). Pick one and stay consistent.

---

## 🔁 Why order matters

\`\`\`php
// 🚫 BUG: every score ≥ 70 will print "C"
if ($score >= 70) {
    echo "C";
} elseif ($score >= 80) {
    echo "B";
} elseif ($score >= 90) {
    echo "A";
}
\`\`\`

A score of 95 is ≥ 70, so PHP prints "C" and stops. **Rule:** check from the strictest condition first (highest grade) and work down.

> 🪜 **Mental picture:** elseif is a staircase. Put the tallest step at the top.

---

## 🪆 Nesting — \`if\` inside \`if\`

Sometimes you need to ask a second question only after the first is answered:

\`\`\`php
$age = 14;
$has_ticket = true;

if ($age >= 13) {
    if ($has_ticket) {
        echo "Enjoy the movie 🍿\\n";
    } else {
        echo "Sorry, you need a ticket 🎟️\\n";
    }
} else {
    echo "Too young for this film 🚫\\n";
}
\`\`\`

The inner \`if\` only runs when the outer one is true. Indent it more so the structure is visible.

---

## ⚖️ When to use \`elseif\` vs nesting

| Situation | Use |
|---|---|
| Many parallel options, only one runs | \`elseif\` ladder |
| One question depends on another | nested \`if\` |

For grades → \`elseif\`. For "do you have a ticket only if you're old enough" → nested.

---

## 🧪 Read-and-predict

\`\`\`php
$n = 0;
if ($n > 0) {
    echo "positive";
} elseif ($n < 0) {
    echo "negative";
} else {
    echo "zero";
}
\`\`\`

Answer: \`zero\`. The first two checks are false, so \`else\` runs.

---

## 📋 What you'll do in this lesson

- 🪜 Use \`elseif\` for more than two options.
- 🪆 Nest \`if\`s to ask follow-up questions.
- 🎯 Build a grade-band program.
- 🚀 Final step: a "did this player win?" check. Solving it unlocks the next lesson!
`,

'boolean-logic': `# 🔗 Boolean Logic — \`&&\`, \`||\`, \`!\`

## 🚪 Two doors at once

PHP glues booleans with three little operators:

| Symbol | Word | Means |
|---|---|---|
| \`&&\` | and | both sides must be true |
| \`||\` | or  | at least one side must be true |
| \`!\`  | not | flip true ↔ false |

PHP also accepts the words \`and\`, \`or\`, \`not\`, but they have **slightly different priority** than the symbols. **Stick to \`&&\`, \`||\`, \`!\`** — pros do.

---

## 🤝 \`&&\` — both must be true

\`\`\`php
$sunny = true;
$homework_done = false;
if ($sunny && $homework_done) {
    echo "Pool time! 🏊\\n";
} else {
    echo "Maybe later.\\n";
}
\`\`\`

Output: \`Maybe later.\` — because \`$homework_done\` is false.

| Left  | Right | \`&&\` |
|---|---|---|
| true  | true  | true  |
| true  | false | false |
| false | true  | false |
| false | false | false |

---

## 🤷 \`||\` — at least one must be true

\`\`\`php
$cold = false;
$raining = true;
if ($cold || $raining) {
    echo "Grab a jacket 🧥\\n";
}
\`\`\`

Output: \`Grab a jacket 🧥\`. \`||\` is *inclusive* — if both are true, the result is still true.

| Left  | Right | \`||\` |
|---|---|---|
| true  | true  | true  |
| true  | false | true  |
| false | true  | true  |
| false | false | false |

---

## 🪞 \`!\` — flip it

\`\`\`php
var_dump(!true);            // bool(false)
var_dump(!false);           // bool(true)
var_dump(!(5 === 5));       // bool(false)
\`\`\`

Use \`!\` to write conditions naturally:

\`\`\`php
if (!$raining) {
    echo "Go outside 🌞\\n";
}
\`\`\`

Reads as: *"if NOT raining."*

---

## 🧠 Number ranges

\`\`\`php
$n = 7;
if ($n >= 1 && $n <= 10) {
    echo "in range ✅\\n";
} else {
    echo "out of range ❌\\n";
}
\`\`\`

Unlike Python, PHP doesn't allow \`1 <= $n <= 10\`. Write it out with \`&&\`.

---

## 📐 Operator order

When combining \`!\`, \`&&\`, \`||\`:

1. \`!\` runs first
2. then \`&&\`
3. then \`||\`

So \`true || false && false\` is \`true || (false && false)\` = \`true\`. When unsure, **add brackets**.

---

## 📋 What you'll do in this lesson

- 🔗 Combine conditions with \`&&\` and \`||\`.
- 🪞 Flip with \`!\`.
- 📐 Check if a number is in a range.
- 🚀 Final step: a "can this person ride the rollercoaster?" check. Solving it unlocks the next lesson!
`,

'while-loops': `# 🔄 while Loops — Loop until something changes

## 🎯 The "keep going until done" idea

\`for\` is great when you know how many times to repeat. **\`while\`** is for when you **don't** know — you just know the *condition* to stop.

\`\`\`php
$count = 0;
while ($count < 5) {
    echo "hi\\n";
    $count++;
}
\`\`\`

Read as English: *"While count is less than 5, do this."* Each round, PHP re-checks the condition. The moment it's false, the loop ends.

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

Forget step 3 → **infinite loop** 💥. The browser/server hangs until you stop it.

\`\`\`php
// 🚫 Don't run this — infinite loop!
$count = 0;
while ($count < 5) {
    echo "hi";
    // forgot: $count++;
}
\`\`\`

---

## 🔻 Counting down

\`\`\`php
$n = 5;
while ($n > 0) {
    echo $n . "\\n";
    $n--;
}
echo "Lift off! 🚀\\n";
\`\`\`

Trace: \`$n\` starts at 5. \`5 > 0\` true → print 5, n=4. … When n=0, \`0 > 0\` false → loop ends.

---

## 🔁 \`for\` vs \`while\`

| Use \`for\` when… | Use \`while\` when… |
|---|---|
| You know how many times | You don't — it depends on something |
| Walking through a list, a range | Waiting for a condition |
| Infinite-loop risk: very low | Risk is real — plan the "change" step |

Quick rule:

- *"Count to 10"* → \`for\`
- *"Until I win"* → \`while\`

---

## 🪝 The "doubling until" pattern

How many times can you double 1 before passing 1000?

\`\`\`php
$n = 1;
$steps = 0;
while ($n < 1000) {
    $n *= 2;
    $steps++;
}
echo $steps;    // 10
\`\`\`

1 → 2 → 4 → 8 → 16 → 32 → 64 → 128 → 256 → 512 → 1024. **10 doublings.**

---

## 📋 What you'll do in this lesson

- 🔄 Write count-up and count-down loops.
- 🚫 Practise avoiding infinite loops.
- 🔢 Use \`while\` to find when a number hits a target.
- 🚀 Final step: simulate a guessing game. Solving it unlocks the next lesson!

> 💡 **Debug tip:** if your \`while\` won't end, **echo the changing variable inside the loop**. You'll see what's wrong immediately.
`,

'break-continue-flags': `# ⛔ break, continue & flags — Steering inside a loop

## 🛑 \`break\` — jump out right now

If you find what you need inside a loop, **\`break\`** exits immediately:

\`\`\`php
foreach ([3, 7, 4, 9, 2, 6] as $n) {
    if ($n === 9) {
        echo "Found it! 🎯\\n";
        break;
    }
    echo "Checking $n\\n";
}
\`\`\`

Output:
\`\`\`
Checking 3
Checking 7
Checking 4
Found it! 🎯
\`\`\`

The loop stops at 9 — never even sees 2 or 6.

---

## ⏭️ \`continue\` — skip to next round

\`continue\` doesn't end the loop. It says, *"skip the rest of this round, start the next one."*

\`\`\`php
for ($n = 1; $n <= 10; $n++) {
    if ($n % 2 === 0) {
        continue;
    }
    echo "$n\\n";
}
\`\`\`

Prints only the odds: 1, 3, 5, 7, 9.

| Word | What it does |
|---|---|
| \`break\` | "I'm done with this loop." 🛑 |
| \`continue\` | "Skip this round, start the next." ⏭️ |

---

## 🚩 Flags — a yes/no memory

A **flag** is a boolean you use to remember whether something happened.

\`\`\`php
$found = false;
foreach ([3, 7, 4, 9, 2, 6] as $n) {
    if ($n === 9) {
        $found = true;
        break;
    }
}

if ($found) {
    echo "Yes, 9 is in the list ✅\\n";
} else {
    echo "9 isn't in the list ❌\\n";
}
\`\`\`

Pattern:

1. Start with \`$found = false;\`.
2. Inside the loop, flip to \`true\` if you find what you want.
3. After the loop, check the flag.

> 🚩 **Why a flag?** Without one, you'd be stuck inside the loop trying to print. The flag lets you make ONE decision after the loop.

---

## 🧩 "Find the first even"

\`\`\`php
$numbers = [3, 7, 5, 8, 11, 2];
$first_even = null;        // null means "no value yet"
foreach ($numbers as $n) {
    if ($n % 2 === 0) {
        $first_even = $n;
        break;
    }
}
echo $first_even;    // 8
\`\`\`

One of the most common patterns in coding.

---

## 🚫 Don't overuse \`break\`

If a loop has 5 \`break\`s in it, it's hard to read. Prefer a clear condition in the \`while\` line itself when possible.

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

\`\`\`php
for ($row = 1; $row <= 3; $row++) {
    for ($col = 1; $col <= 3; $col++) {
        echo "$row $col\\n";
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

\`\`\`php
for ($a = 1; $a <= 5; $a++) {
    for ($b = 1; $b <= 5; $b++) {
        echo str_pad($a * $b, 4);
    }
    echo "\\n";
}
\`\`\`

That prints a tidy 5×5 multiplication table. \`str_pad\` adds spaces so the columns line up. The lone \`echo "\\n";\` after the inner loop ends each row.

---

## 🏗️ A triangle

\`\`\`php
for ($i = 1; $i <= 5; $i++) {
    for ($j = 0; $j < $i; $j++) {
        echo "*";
    }
    echo "\\n";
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

The inner loop's range depends on the outer loop's counter — that's where nested loops shine.

---

## ⚠️ Watch the cost — they multiply

Outer 100 × inner 100 = **10,000 rounds**. Outer 1,000,000 × inner 1,000,000 = a **trillion** rounds. 😬

**Rule of thumb:** nested loops are fine for small grids. Be careful with huge data.

---

## 🐛 Classic bug — reusing variable names

\`\`\`php
// 🚫 Bug: outer and inner both called $i
for ($i = 0; $i < 3; $i++) {
    for ($i = 0; $i < 2; $i++) {     // overwrites outer $i!
        echo "$i\\n";
    }
    echo "outer i = $i\\n";
}
\`\`\`

The inner loop overwrites the outer \`$i\`. **Fix:** use \`$i\` outer and \`$j\` inner — that's a tradition.

---

## 📋 What you'll do in this lesson

- 🪆 Build small grids.
- ✖️ Make a multiplication table.
- 🔺 Draw shapes with stars.
- 🚀 Final step: count pairs that satisfy a rule. Solving it unlocks the next lesson!
`,

'defining-and-calling': `# 🧰 Defining & Calling — Build your own commands

## 🎁 Why functions exist

So far you've used built-in helpers like \`echo\` and \`strlen\`. They're called **functions**. The brilliant thing: you can **make your own**.

When you find yourself writing the same lines again and again, bundle them into a function and **give it a name**. Then call the name whenever you need it.

\`\`\`php
function greet($name) {
    echo "Hi, $name! 👋\\n";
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
| \`function\` | tells PHP, "I'm making one" | \`function\` |
| name | what to call it | \`greet\` |
| \`( ... )\` | inputs | \`($name)\` |
| \`{ ... }\` | the body | \`echo "Hi, $name!";\` |

**Calling** is just typing the name + brackets: \`greet("Sam");\`.

> 🧠 **Defining ≠ Calling.** Writing \`function greet(...)\` builds the tool. \`greet("Sam");\` uses it. A function you never call does nothing.

---

## 📨 Inputs (parameters) and outputs (return)

Functions can take **inputs** and give back an **output** with \`return\`:

\`\`\`php
function double($n) {
    return $n * 2;
}

$answer = double(7);
echo $answer;          // 14
echo double(5) + 1;    // 11
\`\`\`

\`return\` says, *"this is the value I hand back."* You can store it, do math with it, anything.

| With echo | With return |
|---|---|
| \`echo double(7);\` | works |
| \`$x = double(7);\` | only works with \`return\` |
| math: \`double(7) + 1\` | only works with \`return\` |

If a function only echoes and doesn't return, you can't combine the result with anything.

---

## 🧪 A "real" function — is_even

\`\`\`php
function is_even($n) {
    return $n % 2 === 0;
}

var_dump(is_even(8));    // bool(true)
var_dump(is_even(7));    // bool(false)
\`\`\`

\`is_even\` returns a **boolean**, so it fits straight into an \`if\`:

\`\`\`php
if (is_even(10)) {
    echo "10 is even";
}
\`\`\`

---

## 🧱 Multiple parameters

\`\`\`php
function add($a, $b) {
    return $a + $b;
}

echo add(3, 4);      // 7
echo add(100, 22);   // 122
\`\`\`

Order matters: \`add(3, 4)\` is "a=3, b=4."

---

## 📋 What you'll do in this lesson

- 🧰 Define functions with \`function\`.
- 📨 Use parameters to pass inputs.
- ↩️ Use \`return\` to send a value back.
- 🚀 Final step: write a function that solves a puzzle, use it twice. Solving it unlocks the next lesson!

> 💡 **A function should do ONE thing well.** If yours is doing three different jobs, split it into three.
`,

'scope-defaults-composition': `# 🧱 Scope, Defaults & Composition — Functions, level 2

## 🏠 Scope — "where can I see this variable?"

Variables created **inside** a function live there only. The outside world doesn't see them.

\`\`\`php
function doubler($n) {
    $result = $n * 2;
    return $result;
}

echo doubler(5);    // 10
echo $result;       // 💥 Notice: Undefined variable $result
\`\`\`

\`$result\` was born inside the function, so it dies when the function ends. Use \`return\` to ship it out.

> 🚪 **Mental picture:** each function is a separate room. What's inside the room isn't visible from outside.

---

## 🪟 Reading from outside — PHP is **stricter** than Python

Unlike Python, PHP functions **can't read** outer variables by default:

\`\`\`php
$greeting = "Hello";

function shout($name) {
    echo $greeting . ", " . $name;  // 💥 $greeting is undefined inside
}
shout("Sam");
\`\`\`

Better: **pass it in** as a parameter:

\`\`\`php
function shout($greeting, $name) {
    echo "$greeting, $name\\n";
}
shout("Hello", "Sam");    // Hello, Sam
\`\`\`

> 🛡️ **Always pass values in.** It makes functions independent and reusable. (PHP has a \`global\` keyword to reach outside variables — avoid it; it makes code fragile.)

---

## 🎁 Default values

If a parameter has a value you usually want, give it a **default**:

\`\`\`php
function greet($name, $greeting = "Hi") {
    echo "$greeting, $name!\\n";
}

greet("Sam");                // Hi, Sam!
greet("Sam", "Hello");       // Hello, Sam!
greet("Sam", "Howdy");       // Howdy, Sam!
\`\`\`

Skip it → default kicks in. Provide it → overrides the default.

> 🛡️ **Rule:** defaults must come at the **end** of the parameter list. \`function f($a, $b = 10)\` works; \`function f($a = 10, $b)\` is invalid.

---

## 🪢 Composition — functions calling functions

\`\`\`php
function square($n) {
    return $n * $n;
}

function sum_of_squares($a, $b) {
    return square($a) + square($b);
}

echo sum_of_squares(3, 4);    // 25  (9 + 16)
\`\`\`

\`sum_of_squares\` doesn't repeat the squaring — it asks \`square\` for help. If you later improve \`square\` (maybe for negatives), \`sum_of_squares\` improves too.

> 🧱 **Lego rule:** small blocks → bigger blocks → whole castles. Programs grow the same way.

---

## 🔄 Pure vs side-effect functions

A **pure** function:

- Takes inputs, returns an output.
- Doesn't print, doesn't change globals.
- Same inputs → same output, every time.

A **side-effect** function:

- Might echo, write to a file, change a global…
- Useful but harder to test.

| Pure ✨ | Side-effect 💥 |
|---|---|
| \`function add($a, $b) { return $a + $b; }\` | \`function add_and_log($a, $b) { echo $a + $b; }\` |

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

A string is a sequence of characters, and each character has a **position number** called an **index**. Surprise:

🚨 **Counting starts at 0, not 1.** 🚨

In the word \`"applity"\`:

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Letter | a | p | p | l | i | t | y |

To grab one letter, use **square brackets**:

\`\`\`php
$word = "applity";
echo $word[0];    // a
echo $word[4];    // i
echo $word[6];    // y
\`\`\`

> 🤯 **Why start at 0?** It's how computers store data in memory. Feels weird at first; becomes natural fast.

---

## ↩️ Negative indexes — counting from the end (PHP 7.1+)

PHP also supports negative indexes:

| Negative | -7 | -6 | -5 | -4 | -3 | -2 | -1 |
|---|---|---|---|---|---|---|---|
| Letter | a | p | p | l | i | t | y |

\`\`\`php
$word = "applity";
echo $word[-1];    // y
echo $word[-2];    // t
\`\`\`

---

## ✂️ Slicing — \`substr\`

PHP doesn't have Python's \`[a:b]\` slice syntax. Instead, use **\`substr\`**:

\`substr(string, start, length)\` — start at \`start\`, take \`length\` characters.

\`\`\`php
$word = "applity";
echo substr($word, 0, 3);    // app
echo substr($word, 3, 4);    // lity
echo substr($word, 2, 3);    // pli
\`\`\`

Leave \`length\` off → goes to the end:

\`\`\`php
echo substr("applity", 3);   // lity
\`\`\`

Negative start = from the end:

\`\`\`php
echo substr("applity", -3);     // ity   (last 3 letters)
echo substr("applity", -3, 2);  // it    (start 3 from end, take 2)
\`\`\`

---

## 📏 \`strlen\` — how many characters?

\`\`\`php
echo strlen("applity");    // 7
\`\`\`

The **last** index of a string of length \`n\` is \`n - 1\` (because indexing starts at 0). With negative indexing you can just do \`$word[-1]\`.

---

## 🔁 Reversing — \`strrev\`

\`\`\`php
echo strrev("applity");    // ytilppa
\`\`\`

---

## ⚠️ Out of range

PHP is lenient — out-of-range index returns an empty string (with a warning):

\`\`\`php
$word = "hi";
echo $word[5];    // ""  (and emits a warning)
\`\`\`

\`substr\` is kinder still:

\`\`\`php
echo substr("hi", 0, 100);    // "hi"
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔢 Grab letters by index (including negative).
- ✂️ Cut chunks with \`substr\`.
- 🔁 Reverse with \`strrev\`.
- 🚀 Final step: build initials from a person's name. Solving it unlocks the next lesson!
`,

'string-methods': `# 🪄 String Functions — Tricks for strings

## 📞 PHP uses standalone functions, not methods

Where Python writes \`"hello".upper()\`, PHP writes \`strtoupper("hello")\` — the string is the **argument**, not the owner of the function. Same idea, different shape.

\`\`\`php
echo strtoupper("hello");     // HELLO
echo strtolower("HELLO");     // hello
\`\`\`

The string functions you'll use most:

| Function | What it does | Example | Result |
|---|---|---|---|
| \`strtoupper(s)\` | SHOUT | \`strtoupper("hi")\` | \`"HI"\` |
| \`strtolower(s)\` | whisper | \`strtolower("HI")\` | \`"hi"\` |
| \`trim(s)\` | trim spaces from ends | \`trim("  hi  ")\` | \`"hi"\` |
| \`ucfirst(s)\` | Capitalise first letter | \`ucfirst("sam")\` | \`"Sam"\` |
| \`ucwords(s)\` | Capitalise Each Word | \`ucwords("applity rocks")\` | \`"Applity Rocks"\` |
| \`str_replace(a, b, s)\` | swap \`a\` with \`b\` | \`str_replace("c", "b", "cat")\` | \`"bat"\` |
| \`substr_count(s, x)\` | count \`x\` in \`s\` | \`substr_count("banana", "a")\` | \`3\` |
| \`str_starts_with(s, x)\` | begins with \`x\`? | \`str_starts_with("hello", "he")\` | \`true\` |
| \`str_ends_with(s, x)\` | ends with \`x\`? | \`str_ends_with("hello", "lo")\` | \`true\` |
| \`strlen(s)\` | length | \`strlen("hi")\` | \`2\` |

---

## 🧹 Cleaning user input

\`\`\`php
$raw = "   YES   ";
$clean = strtolower(trim($raw));
echo $clean;     // "yes"
\`\`\`

Read inside-out: \`trim($raw)\` first (gives \`"YES"\`), then \`strtolower\` (gives \`"yes"\`).

> 🧼 **Pro tip:** before comparing user input, almost always \`trim\` and \`strtolower\` it. Catches the *"why didn't 'YES ' match?!"* bugs.

---

## 🪓 \`explode\` — split a string into pieces

\`explode(separator, string)\` chops a string into an array of pieces:

\`\`\`php
$sentence = "the quick brown fox";
$words = explode(" ", $sentence);
print_r($words);
// Array ( [0] => the [1] => quick [2] => brown [3] => fox )
echo count($words);    // 4
\`\`\`

Different separator:

\`\`\`php
$date = "2026-05-29";
$parts = explode("-", $date);
print_r($parts);    // [2026, 05, 29]
\`\`\`

---

## 🔗 \`implode\` — stick pieces back together

The reverse of \`explode\`. Glue string first, then the array:

\`\`\`php
$parts = ["2026", "05", "29"];
echo implode("-", $parts);              // "2026-05-29"
echo implode(" ", ["hi", "there"]);     // "hi there"
\`\`\`

| Glue | Pieces | Result |
|---|---|---|
| \`"-"\` | \`["a", "b", "c"]\` | \`"a-b-c"\` |
| \`" "\` | \`["hi", "there"]\` | \`"hi there"\` |
| \`""\`  | \`["x", "y", "z"]\` | \`"xyz"\` |

---

## ⚠️ String functions don't change the original

PHP strings are immutable — functions return **a new string**.

\`\`\`php
$name = "sam";
strtoupper($name);     // returns "SAM" — thrown away!
echo $name;            // still "sam"
\`\`\`

Save the result:

\`\`\`php
$name = strtoupper($name);
echo $name;            // "SAM"
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔠 Change case with \`strtoupper\`, \`strtolower\`, \`ucwords\`.
- 🧹 Clean dirty input with \`trim\`.
- 🔄 Swap text with \`str_replace\`.
- 🪓 \`explode\` and \`implode\` to chop and rebuild.
- 🚀 Final step: tidy a messy name like \`"   alice JONES  "\` into \`"Alice Jones"\`. Solving it unlocks the next lesson!
`,

'looping-over-strings': `# 🔁 Looping over Strings — Letter by letter

## 🧵 A string is a sequence

You can loop through a string one character at a time using \`for\` and an index:

\`\`\`php
$text = "hello";
for ($i = 0; $i < strlen($text); $i++) {
    echo $text[$i] . "\\n";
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

Read it: *"start at 0; while we haven't reached the end; print the letter at position i."*

---

## 🔢 Counting things

The accumulator pattern works perfectly here. Count vowels:

\`\`\`php
$text = "apply the magic";
$count = 0;
for ($i = 0; $i < strlen($text); $i++) {
    $ch = $text[$i];
    if (in_array($ch, ["a", "e", "i", "o", "u"])) {
        $count++;
    }
}
echo $count;    // 5
\`\`\`

\`in_array($needle, $haystack)\` asks, *"is \`$needle\` inside the array \`$haystack\`?"* — returns true or false.

> 🧠 You can also use \`str_contains("aeiou", $ch)\` for a single-letter check — shorter and clear.

---

## 🔠 Build a new string

\`\`\`php
$text = "applity";
$upper = "";
for ($i = 0; $i < strlen($text); $i++) {
    $upper .= strtoupper($text[$i]);
}
echo $upper;    // APPLITY
\`\`\`

\`strtoupper($text)\` is shorter, of course. But the pattern is useful when you want to skip or transform some characters:

\`\`\`php
$text = "Applity Rocks!";
$letters_only = "";
for ($i = 0; $i < strlen($text); $i++) {
    $ch = $text[$i];
    if (ctype_alpha($ch)) {     // is it a letter?
        $letters_only .= $ch;
    }
}
echo $letters_only;    // ApplityRocks
\`\`\`

---

## 🧪 Useful "is-this-a-…?" functions

| Function | Asks |
|---|---|
| \`ctype_alpha($ch)\` | letter? |
| \`ctype_digit($ch)\` | digit? |
| \`ctype_space($ch)\` | whitespace? |
| \`ctype_upper($ch)\` | UPPERCASE letter? |
| \`ctype_lower($ch)\` | lowercase letter? |

Each returns \`true\` or \`false\` — fits naturally into \`if\`.

---

## ⏪ Reverse-print a string

\`\`\`php
$text = "applity";
for ($i = strlen($text) - 1; $i >= 0; $i--) {
    echo $text[$i];
}
echo "\\n";
\`\`\`

Or use \`strrev\`:

\`\`\`php
echo strrev("applity");    // ytilppa
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔁 Loop through every letter.
- 🧮 Count vowels, digits, capital letters.
- 🪞 Build new strings character by character.
- 🚀 Final step: write a small "rate this username" program. Solving it unlocks the next lesson!
`,

'lists': `# 📋 Arrays — A box that holds many things

## 🎒 A backpack of values

A **list** of things in PHP is called an **array**. One variable, many values, in order:

\`\`\`php
$fruits = ["apple", "banana", "cherry"];
print_r($fruits);
echo $fruits[0];         // apple
echo $fruits[1];         // banana
echo count($fruits);     // 3
\`\`\`

PHP arrays use **square brackets** and commas. Items can be any type:

\`\`\`php
$mixed = ["Sam", 12, true, 3.14];
\`\`\`

---

## 🔢 Index — same as strings

| You write | Result |
|---|---|
| \`$fruits[0]\`  | \`"apple"\` |
| \`$fruits[-1]\` | \`"cherry"\` (negative supported in PHP 7.1+) |
| \`count($fruits)\` | \`3\` |

---

## ✍️ Changing items — arrays are mutable

\`\`\`php
$fruits = ["apple", "banana", "cherry"];
$fruits[1] = "kiwi";
print_r($fruits);
// Array ( [0] => apple [1] => kiwi [2] => cherry )
\`\`\`

---

## ➕ Add and remove

| Operation | Function | Example |
|---|---|---|
| add to end | \`$arr[] = $x;\` | \`$fruits[] = "plum";\` |
| add to end (function) | \`array_push($arr, $x)\` | \`array_push($fruits, "plum")\` |
| add to start | \`array_unshift($arr, $x)\` | \`array_unshift($fruits, "fig")\` |
| remove from end | \`array_pop($arr)\` | \`$last = array_pop($fruits)\` |
| remove from start | \`array_shift($arr)\` | \`$first = array_shift($fruits)\` |
| remove a value | \`array_splice($arr, $i, 1)\` | takes one out at index \`$i\` |

\`\`\`php
$shopping = [];                 // empty array
$shopping[] = "bread";
$shopping[] = "milk";
$shopping[] = "eggs";
print_r($shopping);             // [bread, milk, eggs]
array_pop($shopping);
print_r($shopping);             // [bread, milk]
\`\`\`

---

## 🔁 Looping — \`foreach\`

\`\`\`php
$fruits = ["apple", "banana", "cherry"];
foreach ($fruits as $f) {
    echo "$f is yummy 🍓\\n";
}
\`\`\`

Output:
\`\`\`
apple is yummy 🍓
banana is yummy 🍓
cherry is yummy 🍓
\`\`\`

Combine with the accumulator pattern:

\`\`\`php
$prices = [3, 4, 2, 6, 1];
$total = 0;
foreach ($prices as $p) {
    $total += $p;
}
echo $total;    // 16
\`\`\`

---

## 🧮 Built-in helpers

| Function | What it does | Example |
|---|---|---|
| \`count($arr)\` | how many | \`count($prices)\` → 5 |
| \`array_sum($arr)\` | sum | \`array_sum($prices)\` → 16 |
| \`max($arr)\` | biggest | \`max($prices)\` → 6 |
| \`min($arr)\` | smallest | \`min($prices)\` → 1 |
| \`sort($arr)\` | sort in place | modifies \`$arr\` |
| \`rsort($arr)\` | reverse sort | descending |

> 🛟 \`array_sum\` saves the accumulator pattern for the simple case.

---

## ⚠️ Copying arrays in PHP makes a real copy

Unlike Python lists (which are references), PHP arrays are **copied by value**:

\`\`\`php
$a = [1, 2, 3];
$b = $a;
$b[] = 4;
print_r($a);    // [1, 2, 3]   (unchanged!)
print_r($b);    // [1, 2, 3, 4]
\`\`\`

That's actually nice — fewer surprises.

---

## 📋 What you'll do in this lesson

- 🎒 Make an array and read items.
- ➕ Add and remove items.
- 🔁 Loop with \`foreach\`.
- 🏆 Find the highest, lowest, average of a list.
- 🚀 Final step: process a list of scores. Solving it unlocks the next lesson!
`,

'tuples-and-dictionaries': `# 🗂️ Tuples & Associative Arrays — Organising data

## 🔒 "Tuples" in PHP

PHP doesn't have true *tuples* like Python — but it does have **list-like arrays you treat as fixed**. The classic example: a coordinate pair.

\`\`\`php
$point = [3, 4];
echo $point[0];    // 3
echo $point[1];    // 4

// You CAN edit it, but by convention, treat it as fixed:
\`\`\`

You can also **destructure** (unpack) an array into separate variables:

\`\`\`php
[$x, $y] = [3, 4];
echo $x;    // 3
echo $y;    // 4
\`\`\`

That's perfect for returning multiple values from a function:

\`\`\`php
function minmax($a, $b) {
    return [min($a, $b), max($a, $b)];
}
[$small, $big] = minmax(7, 3);
echo $small;    // 3
echo $big;      // 7
\`\`\`

---

## 🗺️ Associative arrays — labelled boxes

The PHP equivalent of a "dict" is an **associative array** — values stored under **string keys** you pick.

\`\`\`php
$person = [
    "name" => "Sam",
    "age" => 12,
    "favourite_colour" => "purple",
];

echo $person["name"];              // Sam
echo $person["age"];               // 12
echo $person["favourite_colour"];  // purple
\`\`\`

The arrow \`=>\` says, *"this key points to this value."* Keys are strings; values can be anything.

> 📓 **Think of an associative array like a phonebook.** Look up by **name** (the key), get the **phone number** (the value).

---

## ✏️ Adding and changing

\`\`\`php
$person = ["name" => "Sam", "age" => 12];
$person["age"] = 13;          // change a value
$person["pet"] = "cat 🐱";    // add a new key
print_r($person);
// Array ( [name] => Sam [age] => 13 [pet] => cat 🐱 )
\`\`\`

Delete a key:

\`\`\`php
unset($person["pet"]);
\`\`\`

---

## 🚫 Missing keys

Asking for a missing key gives a **warning** and \`null\`:

\`\`\`php
echo $person["hobby"];    // Notice: Undefined array key
\`\`\`

Safe ways:

\`\`\`php
$hobby = $person["hobby"] ?? "none yet";    // null coalescing
echo $hobby;     // none yet
\`\`\`

The \`??\` operator says: *"if the left is set and not null, use it; otherwise use the right."* Super useful.

---

## 🔁 Looping over an associative array

Default is values:

\`\`\`php
foreach ($person as $value) {
    echo "$value\\n";
}
\`\`\`

With keys too:

\`\`\`php
foreach ($person as $key => $value) {
    echo "$key → $value\\n";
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
| A list of similar things | indexed array |
| A fixed pair/triple | indexed array (treat as fixed) |
| Labelled fields ("name", "age", …) | associative array |

---

## 📋 What you'll do in this lesson

- 🔒 Use destructuring to unpack arrays.
- 🗺️ Build an associative array.
- ✏️ Add, change, safely read with \`??\`.
- 🔁 Loop with \`as $key => $value\`.
- 🚀 Final step: build a "student card" and print its fields. Solving it unlocks the next lesson!
`,

'sets-and-nested-data': `# 🎯 Unique values & Nested Data

## 🟢 PHP doesn't have a true "set", but…

PHP has no built-in *set* type. To get unique values from an array, use **\`array_unique\`**:

\`\`\`php
$numbers = [1, 2, 2, 3, 3, 3, 4];
$unique = array_unique($numbers);
print_r($unique);
// Array ( [0] => 1 [1] => 2 [3] => 3 [6] => 4 )
\`\`\`

Notice the keys are gappy. To re-number them, use \`array_values\`:

\`\`\`php
$clean = array_values(array_unique($numbers));
print_r($clean);
// Array ( [0] => 1 [1] => 2 [2] => 3 [3] => 4 )
\`\`\`

Or use an **associative array** as a fake set (keys are unique by definition):

\`\`\`php
$set = [];
foreach ([1, 2, 2, 3, 3] as $n) {
    $set[$n] = true;
}
print_r(array_keys($set));    // [1, 2, 3]
\`\`\`

Looking up a key is fast — useful when you check "is X in the set?" many times.

---

## ➕ Set math — \`array_intersect\`, \`array_diff\`, \`array_merge\`

\`\`\`php
$a = [1, 2, 3];
$b = [3, 4, 5];

print_r(array_intersect($a, $b));    // [3]  (in both)
print_r(array_diff($a, $b));         // [1, 2]  (in a, not b)
print_r(array_unique(array_merge($a, $b)));    // [1, 2, 3, 4, 5]  (union)
\`\`\`

Coding-class example: find names that show up in *both* a "did homework" and "did the bonus" list.

---

## 🏰 Nested data — building bigger structures

The real power: put arrays **inside** arrays.

### Array of associative arrays (most common!)

\`\`\`php
$students = [
    ["name" => "Sam",  "score" => 85],
    ["name" => "Lila", "score" => 92],
    ["name" => "Theo", "score" => 71],
];
\`\`\`

Each item is a student record. Loop and pull values:

\`\`\`php
foreach ($students as $s) {
    echo $s["name"] . " got " . $s["score"] . "\\n";
}
\`\`\`

Output:
\`\`\`
Sam got 85
Lila got 92
Theo got 71
\`\`\`

> 🪆 **Read it as English:** "for each student in the students list, print their name and score."

### Associative array of arrays

\`\`\`php
$classes = [
    "math"    => ["Sam", "Lila"],
    "science" => ["Theo", "Sam"],
];
print_r($classes["math"]);       // [Sam, Lila]
echo $classes["math"][0];        // Sam
\`\`\`

### Nested associative arrays

\`\`\`php
$scores = [
    "Sam"  => ["math" => 85, "science" => 90],
    "Lila" => ["math" => 92, "science" => 88],
];
echo $scores["Sam"]["math"];    // 85
\`\`\`

---

## 🧠 Reading nested data — the key skill

Read **left to right** and ask, *"what do I have now?"*

For \`$scores["Sam"]["math"]\`:

1. \`$scores\` → an associative array
2. \`$scores["Sam"]\` → \`["math" => 85, "science" => 90]\`
3. \`$scores["Sam"]["math"]\` → \`85\`

Pause at each step. Identify. Then take the next.

---

## 📋 What you'll do in this lesson

- 🟢 Use \`array_unique\` to remove duplicates.
- ➕ Use \`array_intersect\`, \`array_diff\`, \`array_merge\` for set math.
- 🏰 Build arrays of associative arrays and read values out of them.
- 🚀 Final step: build a list of student records and report the top scorer. Solving it unlocks the next lesson!
`,

'tracing-and-debugging': `# 🔍 Tracing & Debugging — Reading code like a detective

## 🕵️ Programs go wrong. That's normal.

Every coder writes broken code. **Most of programming is finding out why your code doesn't work, not writing new lines.** The skill is called **debugging**, and its secret weapon is **tracing** — walking through code by hand, line by line, writing down what every variable holds.

---

## 🪞 A trace example

\`\`\`php
$x = 5;
$y = 10;
$x = $x + $y;
$y = $x - $y;
$x = $x - $y;
echo "$x $y\\n";
\`\`\`

Don't run it. Trace it.

| Line | x | y | Notes |
|---|---|---|---|
| \`$x = 5\` | 5 | — | |
| \`$y = 10\` | 5 | 10 | |
| \`$x = $x + $y\` | 15 | 10 | (5 + 10) |
| \`$y = $x - $y\` | 15 | 5  | (15 - 10) |
| \`$x = $x - $y\` | 10 | 5  | (15 - 5) |

Prints \`10 5\`. \`$x\` and \`$y\` **swapped** without a temp variable! Cool trick.

> 🧠 Write variables across the top. Walk down lines. Update one box at a time.

---

## 🪤 Common PHP bugs

### 1. Off-by-one

\`\`\`php
for ($i = 1; $i < 10; $i++) {
    echo $i . " ";
}
\`\`\`

How many numbers? **9** (1 to 9), not 10. \`< 10\` means *up to but not including* 10. If you wanted 10, use \`<= 10\`.

### 2. \`=\` vs \`==\` vs \`===\`

\`\`\`php
if ($score === 100) { ... }       // ✅ strict compare
if ($score = 100) { ... }         // 💥 BUG: assigns 100 to $score, condition always true
\`\`\`

### 3. Missing semicolon

\`\`\`php
$x = 5     // 💥 syntax error — missing ;
echo $x;
\`\`\`

### 4. Type confusion (PHP is lenient!)

\`\`\`php
if ("0" == false) {  ... }     // true! (loose comparison)
if ("0" === false) { ... }     // false (strict — different types)
\`\`\`

Use \`===\` to avoid these surprises.

### 5. Forgetting \`$\` on variables

\`\`\`php
score = 10;        // 💥 PHP thinks "score" is a constant — error
$score = 10;       // ✅
\`\`\`

---

## 🖨️ The "print debugger"

\`echo\` and \`var_dump\` are your best friends:

\`\`\`php
function double_each($numbers) {
    $result = [];
    foreach ($numbers as $n) {
        echo "processing $n\\n";          // 👀 debug
        $result[] = $n * 2;
        var_dump($result);                // 👀 debug
    }
    return $result;
}
\`\`\`

\`var_dump\` is great for arrays and booleans because it shows types and structure.

> 🪛 **Print debugging isn't fancy, but it works.** Most pros use it for 80% of bug-hunting. Don't feel bad about it.

Once it works, delete the debug lines.

---

## 📋 What you'll do in this lesson

- 🪞 Trace short programs by hand.
- 🔍 Find bugs in code that's *almost* right.
- 🖨️ Add \`echo\` / \`var_dump\` to figure out what's happening.
- 🚀 Final step: spot and fix a bug. Solving it unlocks the next lesson!

> 💡 The best programmers aren't the ones who never make mistakes. They're the ones who find them the fastest.
`,

'recursion': `# 🪞 Recursion — A function that calls itself

## 🪆 The Russian-doll idea

A Russian nesting doll. 🪆 Open the big one and find a smaller one. Open *that* — another smaller. Eventually you reach the tiniest, with nothing inside.

**Recursion** is just that. A function calls *itself* with a smaller input, and again with an even smaller one, until it reaches a **base case** that doesn't recurse.

---

## 🪜 Counting down

\`\`\`php
function countdown($n) {
    if ($n === 0) {                        // base case
        echo "Lift off! 🚀\\n";
        return;
    }
    echo "$n\\n";
    countdown($n - 1);                     // recursive call — smaller!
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

> 🛑 **Without the base case, the function calls itself forever and PHP crashes.** Always ask: *"how does this stop?"*

---

## 🎯 The 2-question test

Every recursive function answers:

1. **Base case** — the smallest input where I know the answer directly.
2. **Smaller problem** — how do I make the input smaller and combine the result with the current step?

---

## ➗ Factorial — the classic

\`5! = 5 × 4 × 3 × 2 × 1 = 120\`.

- **Base:** \`0! = 1\`
- **Smaller:** \`n! = n × (n - 1)!\`

\`\`\`php
function factorial($n) {
    if ($n === 0) {
        return 1;
    }
    return $n * factorial($n - 1);
}

echo factorial(5);    // 120
\`\`\`

Trace \`factorial(3)\`:

| Call | Returns |
|---|---|
| \`factorial(3)\` | \`3 * factorial(2)\` |
| \`factorial(2)\` | \`2 * factorial(1)\` |
| \`factorial(1)\` | \`1 * factorial(0)\` |
| \`factorial(0)\` | \`1\` (base) |

Unwinds: 1 → 1 → 2 → 6. So \`factorial(3) = 6\`. ✅

---

## 🔍 When to use recursion

| Problem | Smaller version |
|---|---|
| Sum of \`[1,2,3,4]\` | \`1 + sum_of([2,3,4])\` |
| Reverse of \`"abc"\` | \`reverse_of("bc") . "a"\` |
| Folder + sub-folders | "files here + files in each sub-folder" |
| Maze paths | "paths from here = paths going each way" |

For simple counting or summing, loops are easier. Recursion shines for **tree-shaped** problems.

---

## ⚠️ Common pitfalls

- 🛑 Forgetting the base case → infinite recursion → PHP runs out of memory.
- 📏 Going too deep → PHP defaults to ~256 nested calls before complaining.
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

\`\`\`php
function find_value($target, $items) {
    foreach ($items as $item) {
        if ($item === $target) {
            return true;
        }
    }
    return false;
}

var_dump(find_value("Lila", ["Sam", "Theo", "Lila", "Mia"]));    // bool(true)
var_dump(find_value("Max",  ["Sam", "Theo", "Lila", "Mia"]));    // bool(false)
\`\`\`

For each item, check if it matches. If yes, return \`true\` right away. If we get to the end, return \`false\`.

---

## 🎯 Returning the index, not just yes/no

\`\`\`php
function index_of($target, $items) {
    for ($i = 0; $i < count($items); $i++) {
        if ($items[$i] === $target) {
            return $i;
        }
    }
    return -1;       // not found
}

echo index_of("Lila", ["Sam", "Theo", "Lila"]);    // 2
echo index_of("Max",  ["Sam", "Theo", "Lila"]);    // -1
\`\`\`

> 🧠 Returning \`-1\` for "not found" is a common convention.

---

## 🚪 PHP's built-in: \`in_array\` and \`array_search\`

You usually don't write linear search from scratch:

\`\`\`php
in_array("Lila", ["Sam", "Theo", "Lila"]);     // true
array_search("Lila", ["Sam", "Theo", "Lila"]); // 2  (or false if not found)
\`\`\`

Behind the scenes, they're doing the same one-by-one scan.

> ⚠️ \`array_search\` returns **\`false\`** for not-found. Use \`===\` to check: \`if (array_search(...) === false)\` — otherwise PHP might think index 0 means "not found" too.

---

## ⏱️ How fast (or slow)?

Linear search is **O(n)**: on a list of \`n\` items, you might check up to \`n\`.

| List size | Worst-case checks |
|---|---|
| 10        | 10 |
| 100       | 100 |
| 1,000     | 1,000 |
| 1,000,000 | 1,000,000 |

For small lists it's instant. For huge ones (a million users), it's too slow — that's why we'll meet **binary search** later.

---

## 🧪 Common tweaks

### Case-insensitive

\`\`\`php
function find_ci($target, $items) {
    $t = strtolower($target);
    foreach ($items as $item) {
        if (strtolower($item) === $t) {
            return true;
        }
    }
    return false;
}
\`\`\`

Now \`"lila"\`, \`"LILA"\`, \`"Lila"\` all match.

### Find ALL matches

\`\`\`php
function find_all($target, $items) {
    $result = [];
    for ($i = 0; $i < count($items); $i++) {
        if ($items[$i] === $target) {
            $result[] = $i;
        }
    }
    return $result;
}
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔎 Write a basic linear search.
- 🪜 Return the index instead of a boolean.
- 🔄 Make it case-insensitive.
- 📊 Find every match.
- 🚀 Final step: count how many students passed a test. Solving it unlocks the next lesson!
`,

'sorting-algorithms': `# 🔢 Sorting Algorithms — Putting things in order

## 🎴 Why we sort

Sorting orders names, ranks scores, lines up dates. There are **lots** of recipes. We'll meet three classics.

But first, the easy way:

\`\`\`php
$nums = [4, 1, 3, 2, 5];
sort($nums);
print_r($nums);    // [1, 2, 3, 4, 5]
\`\`\`

PHP sorts the array **in place** (modifies the original).

So why learn the algorithms? Because they teach you to *think* about ordering and they're a coding rite of passage. 🏆

---

## 🫧 Bubble Sort — the "swap-the-pair" recipe

**Idea:** walk the list. If two neighbours are in the wrong order, swap. Repeat until no swaps happen. Big numbers "bubble" right.

\`\`\`php
function bubble_sort($items) {
    $n = count($items);
    for ($i = 0; $i < $n; $i++) {
        for ($j = 0; $j < $n - 1; $j++) {
            if ($items[$j] > $items[$j + 1]) {
                $tmp = $items[$j];
                $items[$j] = $items[$j + 1];
                $items[$j + 1] = $tmp;
            }
        }
    }
    return $items;
}

print_r(bubble_sort([5, 2, 4, 1, 3]));    // [1, 2, 3, 4, 5]
\`\`\`

One pass on \`[5, 2, 4, 1, 3]\` bubbles the 5 to the end.

> 🫧 **Easy to understand, slow on big lists.** Bubble sort is everyone's first sort.

---

## 🎯 Selection Sort — find smallest, move it

**Idea:** find the smallest, swap it to position 0. Then smallest of the rest, swap to position 1. Repeat.

\`\`\`php
function selection_sort($items) {
    $n = count($items);
    for ($i = 0; $i < $n; $i++) {
        $smallest = $i;
        for ($j = $i + 1; $j < $n; $j++) {
            if ($items[$j] < $items[$smallest]) {
                $smallest = $j;
            }
        }
        $tmp = $items[$i];
        $items[$i] = $items[$smallest];
        $items[$smallest] = $tmp;
    }
    return $items;
}
\`\`\`

---

## ✋ Insertion Sort — the "card-player" recipe

How you sort cards in your hand. Take one card at a time and slide it into the right place among the cards already sorted on the left.

\`\`\`php
function insertion_sort($items) {
    for ($i = 1; $i < count($items); $i++) {
        $current = $items[$i];
        $j = $i - 1;
        while ($j >= 0 && $items[$j] > $current) {
            $items[$j + 1] = $items[$j];
            $j--;
        }
        $items[$j + 1] = $current;
    }
    return $items;
}
\`\`\`

Insertion sort is **fast for almost-sorted lists.**

---

## ⏱️ How they compare

| Sort | Speed (rough) | Easy to read? |
|---|---|---|
| Bubble | slow (n²) | very easy |
| Selection | slow (n²) | easy |
| Insertion | fast on nearly-sorted (n² worst) | medium |
| PHP's \`sort()\` | fast (n log n) | uses a clever combo internally |

For 1,000 items, bubble does **a million** comparisons; PHP's built-in does **~10,000**. Pros use the built-in.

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

In a paper dictionary, you open near the middle, decide if your word is before or after, and **throw away half the dictionary**. Again. And again.

That's **binary search**. Each step halves the remaining work. Wildly fast — but it only works on **sorted** data.

\`\`\`php
function binary_search($target, $items) {
    $low = 0;
    $high = count($items) - 1;
    while ($low <= $high) {
        $mid = intdiv($low + $high, 2);
        if ($items[$mid] === $target) {
            return $mid;
        } elseif ($items[$mid] < $target) {
            $low = $mid + 1;
        } else {
            $high = $mid - 1;
        }
    }
    return -1;
}

echo binary_search(7, [1, 3, 5, 7, 9, 11, 13]);    // 3
echo binary_search(4, [1, 3, 5, 7, 9, 11, 13]);    // -1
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

A million items in **20 steps**! Each step halves the remaining. That growth rate is called **logarithmic** — written **O(log n)**.

---

## 📏 Big-O — the speed labels

**Big-O** describes how an algorithm's work grows as the data gets bigger. You measure operations, not seconds (seconds depend on the computer).

| Big-O | Name | Example | Fast on big data? |
|---|---|---|---|
| O(1) | constant | array key lookup | ✅ best |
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

That's why real apps keep data sorted in clever ways.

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
- 🚀 Final step: choose at runtime whether to scan or binary-search. Solving it unlocks the next lesson!
`,

'stacks': `# 🥞 Stacks (LIFO) — Pancake-stack data

## 🥞 The pancake-stack idea

A stack of pancakes. 🥞 You can only:

- **Push** a new pancake on top.
- **Pop** the top pancake off.

You **can't** grab from the middle. Only the top is reachable.

That's a **stack** — also called **LIFO**: *Last In, First Out*. Whatever you pushed in **last** is the **first** out.

---

## 📦 In PHP — an array does the job

| Operation | Stack term | PHP function |
|---|---|---|
| Push | put on top | \`array_push($s, $x)\` or \`$s[] = $x;\` |
| Pop | take off top | \`array_pop($s)\` |
| Peek | look but don't take | \`end($s)\` |
| Is empty? | nothing left? | \`count($s) === 0\` |

\`\`\`php
$stack = [];

$stack[] = "🥞";
$stack[] = "🥬";
$stack[] = "🧀";

print_r($stack);       // [🥞, 🥬, 🧀]
echo end($stack);      // 🧀  (peek)

$top = array_pop($stack);
echo $top;             // 🧀
print_r($stack);       // [🥞, 🥬]
\`\`\`

LIFO in action: cheese in last, cheese out first.

---

## 🪞 Real-life stacks

- ⏪ **Undo** in your editor — every action pushed; Ctrl+Z pops the top.
- 🌐 The **Back button** in your browser — pages pushed; Back pops.
- ⚙️ The **call stack** — every function call is a push, every \`return\` is a pop.

---

## 🧩 Solving a puzzle — balanced brackets

Are the brackets in this string balanced?

- \`"(())"\`   ✅
- \`"((())"\`  ❌
- \`"()(())"\` ✅
- \`")("\`     ❌

**Algorithm:** push every \`(\`. Every \`)\` pops one. If you try to pop when empty, unbalanced. If at the end stuff is left, unbalanced.

\`\`\`php
function balanced($s) {
    $stack = [];
    for ($i = 0; $i < strlen($s); $i++) {
        $ch = $s[$i];
        if ($ch === "(") {
            $stack[] = $ch;
        } elseif ($ch === ")") {
            if (count($stack) === 0) {
                return false;
            }
            array_pop($stack);
        }
    }
    return count($stack) === 0;
}

var_dump(balanced("(())"));      // bool(true)
var_dump(balanced("((())"));     // bool(false)
var_dump(balanced(")("));        // bool(false)
\`\`\`

> 🪄 **Why a stack solves this:** the **last** unmatched \`(\` is always the one a new \`)\` should match. That's literally what a stack remembers.

---

## ⚠️ Pop from empty

\`array_pop\` on an empty array returns \`null\` (no crash, but you'll get nothing useful). Always check size first when in doubt.

---

## ⏱️ Speed

\`array_push\` and \`array_pop\` are both **O(1)** — instant, regardless of stack size. Arrays are excellent stacks.

---

## 📋 What you'll do in this lesson

- 🥞 Build a stack from a PHP array.
- ⏯️ Push, pop, peek.
- 🧩 Use a stack to check balanced brackets.
- ↩️ Implement a simple "undo" simulator.
- 🚀 Final step: reverse a string using only stack operations. Solving it unlocks the next lesson!
`,

'queues': `# 🚂 Queues (FIFO) — Lining up in order

## 🚏 The "first in line" idea

At a shop, the person at the **front** gets served first. New people go to the **back**.

A **queue** works the same. Nickname: **FIFO** — *First In, First Out*. The first thing in is the first out.

---

## 🔄 Stack vs Queue

| | Stack (LIFO) 🥞 | Queue (FIFO) 🚂 |
|---|---|---|
| Add to | top | back |
| Take from | top | front |
| Real-life example | undo history | print jobs |
| Newest item is… | first out | last out |

---

## 🐌 Array as a queue (slow)

\`\`\`php
$queue = [];
$queue[] = "A";              // enqueue
$queue[] = "B";
$queue[] = "C";
$front = array_shift($queue);   // dequeue
echo $front;                 // A
print_r($queue);             // [B, C]
\`\`\`

It works. **But \`array_shift\` is slow** — PHP has to renumber every key. For a small queue, fine. For a huge one, problematic.

---

## 🐇 SplQueue — the proper queue

PHP has a built-in fast queue class called \`SplQueue\`:

\`\`\`php
$queue = new SplQueue();
$queue->enqueue("A");
$queue->enqueue("B");
$queue->enqueue("C");

echo $queue->dequeue();      // A
echo $queue->count();        // 2
\`\`\`

| Operation | Array | SplQueue |
|---|---|---|
| add to back | fast | fast |
| remove from front | **slow** 🐢 | **fast** 🐇 |

For real queue work, \`SplQueue\` (or another deque-like structure) is the right pick.

---

## 🪞 Real-life queues

- 🖨️ **Print queue** — pages waiting, oldest first.
- 🎫 **Customer tickets** — first in, first answered.
- 🎮 **Animation frames** — drawn in the order they arrive.
- 🧮 **Search algorithms** — explore a maze level-by-level using a queue.

---

## 🧠 The "hot potato" puzzle

Kids stand in a circle, pass a potato. Every \`n\` passes, the kid holding it is out. Last one standing wins.

\`\`\`php
function hot_potato($names, $n) {
    $queue = new SplQueue();
    foreach ($names as $name) {
        $queue->enqueue($name);
    }
    while ($queue->count() > 1) {
        for ($i = 0; $i < $n; $i++) {
            $queue->enqueue($queue->dequeue());   // pass the potato
        }
        $out = $queue->dequeue();
        echo "$out is out 🥔\\n";
    }
    return $queue->dequeue();
}

$winner = hot_potato(["Sam", "Lila", "Theo", "Mia"], 3);
echo "Winner: $winner\\n";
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

- 🚏 Build a queue with \`SplQueue\`.
- ⏯️ Enqueue and dequeue.
- 🪞 Simulate a print queue or a checkout line.
- 🥔 Solve the "hot potato" puzzle.
- 🚀 Final step: build a "ticket processor" that handles items in order. Finishing it completes Module 12 — congratulations, you've reached the end of the PHP journey! 🏆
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
