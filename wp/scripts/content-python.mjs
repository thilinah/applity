#!/usr/bin/env node
/**
 * Content migration for the Python "Adventures" course.
 *
 * Replaces the `content` field of each lesson (matched by slug) with a
 * kid-friendly (ages 8–15) rewrite: storytelling, math metaphors the reader
 * already knows, emoji as pacing markers, tables instead of periods between
 * code/math expressions.
 *
 * Run:   node wp/scripts/content-python.mjs
 * Then:  npm run import-courses
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FILE = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-adventures-kids.json');

const CONTENT = {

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

'variables-and-assignment': `# 📦 Variables & Assignment — Boxes that remember stuff

## 🎒 The "lunchbox" idea

Pretend you've got a lunchbox with a label on it that says **score**. Inside the lunchbox you can put a number — let's say **10**. Later, you can open the lunchbox, throw the 10 out, and put a **25** in instead.

In Python that lunchbox is called a **variable**. The label is the variable's *name*. The thing inside is the *value*. And the magic word that puts something into the box is the **\`=\`** sign.

\`\`\`python
score = 10
print(score)     # 10
score = 25
print(score)     # 25
\`\`\`

Read that out loud: *"score gets 10. Show score. Score gets 25. Show score."* The robot follows along, and the printed lines will be:

\`\`\`
10
25
\`\`\`

> ⚠️ **\`=\` doesn't mean "is equal to" in code!** In maths, \`=\` means both sides are the same. In Python, \`=\` means *"take what's on the right and put it into the box on the left."* That's why \`score = score + 1\` is allowed — it means *"open the score box, add 1, put it back."*

---

## 🪄 Updating a variable using itself

This is a power move you'll use *every single program*:

\`\`\`python
score = 10
score = score + 5
print(score)    # 15
\`\`\`

Step-by-step:
1. \`score\` starts at **10**.
2. The line \`score = score + 5\` says: *"compute \`score + 5\`, which is 10 + 5 = 15, then put that into the score box."*
3. Now \`score\` is **15**.

Python gives you shorter ways to do the same thing:

| Long way | Short way | What it does |
|---|---|---|
| \`score = score + 1\` | \`score += 1\` | add 1 |
| \`score = score - 2\` | \`score -= 2\` | take away 2 |
| \`score = score * 3\` | \`score *= 3\` | triple it |
| \`score = score / 2\` | \`score /= 2\` | halve it |

Read \`+=\` as *"add and keep"*. It does the same thing as the long version — just less typing.

---

## 🎯 Naming rules — be kind to future-you

You can name a variable almost anything you like, as long as you follow three rules:

- ✅ Start with a letter or underscore (\`score\`, \`_temp\`).
- ✅ Use letters, digits, and underscores after that (\`level_2\`, \`hp1\`).
- ❌ No spaces, no dashes, no symbols (\`my score\` and \`my-score\` both crash).
- ❌ Can't start with a digit (\`2nd_player\` crashes; \`player_2\` is fine).

And one extra rule that's not about Python but about being a good coder: **give variables names that explain what they hold.** \`x\` is a mystery. \`score\` is obvious.

| Mystery 🤔 | Helpful 🎉 |
|---|---|
| \`x = 10\` | \`age = 10\` |
| \`a = "Sam"\` | \`name = "Sam"\` |
| \`q = 50\` | \`coins = 50\` |

---

## 📸 Snapshot, not a link

Here's a sneaky thing about variables. When you copy one variable into another, you copy the *value at that moment* — a snapshot. Changing the original later does **not** change the copy.

\`\`\`python
a = 7
b = a
a = 100
print(a)    # 100
print(b)    # 7
\`\`\`

Why? When \`b = a\` ran, \`a\` was 7, so \`b\` got the snapshot 7. After that, \`b\` doesn't care what happens to \`a\` — it's its own lunchbox now.

---

## 📋 What you'll do in this lesson

You'll write programs that:

- 🧮 Make a variable, change it, print it.
- 🎮 Track a score that goes up and down.
- 🛒 Calculate a total from a few numbers.
- 🚀 The last few steps ask you to combine these ideas. Finishing the final one unlocks the next lesson!

> 💡 If you ever mix up \`=\` (assign) and \`==\` (compare — we'll meet it next module), don't panic. It's the **#1 mistake every coder makes**, including pros. Just check, fix, and run again.
`,

'strings-and-fstrings': `# 🧵 Strings & f-strings — Working with words

## ✏️ A "string" is just text

In coding, anything in quotes is called a **string**. The word "string" makes sense if you imagine the letters threaded together like beads on a piece of string. 🧵

\`\`\`python
name = "Sam"
greeting = "Hello"
print(greeting)
print(name)
\`\`\`

Two strings, two lines on the screen:

\`\`\`
Hello
Sam
\`\`\`

Single quotes work too: \`'Sam'\` is the same as \`"Sam"\`. Just pick one and stay with it.

---

## 🧮 Strings can do math (kind of)

Strings have their own little operators that *look* like math but do something different:

| You write | What it does | Answer |
|---|---|---|
| \`"ha" + "ha"\` | sticks two strings together | \`"haha"\` |
| \`"hi" * 3\` | repeats a string | \`"hihihi"\` |
| \`"applity"\` length: \`len("applity")\` | counts letters | \`7\` |

\`\`\`python
print("ha" + "ha" + "!")    # haha!
print("=" * 20)             # ====================
print(len("hello"))         # 5
\`\`\`

> ⚠️ **Numbers and strings don't mix without a translator.**
> \`"5" + "3"\` is \`"53"\` (sticks together — they're text, not numbers).
> \`5 + 3\` is \`8\` (numbers actually add).
> If you try \`"5" + 3\` Python complains. We'll learn how to translate between them in a later lesson.

---

## 🪄 f-strings — squeeze a value into text

Imagine you want to print *"Hi Sam, you have 5 coins."* You could try gluing strings together with \`+\`:

\`\`\`python
name = "Sam"
coins = 5
print("Hi " + name + ", you have " + str(coins) + " coins.")
\`\`\`

It works, but yuck — too many \`+\` signs and you had to convert the number with \`str(...)\` first. There's a much nicer way called an **f-string**:

\`\`\`python
name = "Sam"
coins = 5
print(f"Hi {name}, you have {coins} coins.")
\`\`\`

The little \`f\` before the quote says, *"this is an f-string — anything inside curly braces \`{ }\` is a value to drop in."* The result is the same:

\`\`\`
Hi Sam, you have 5 coins.
\`\`\`

You can put **any expression** inside the \`{ }\`, including math:

\`\`\`python
score = 7
print(f"Double the score is {score * 2}.")    # Double the score is 14.
\`\`\`

> 🪅 **f-strings are your new best friend.** Once you try them, you won't go back to \`+\`. Pros use f-strings all day.

---

## 🔠 Letter case + repeats

A few tiny tricks you'll see in the steps:

| You write | What it does | Answer |
|---|---|---|
| \`"hello".upper()\` | shouts the string | \`"HELLO"\` |
| \`"HELLO".lower()\` | whispers it | \`"hello"\` |
| \`"applity".title()\` | Title-case the words | \`"Applity"\` |
| \`"-=" * 10\` | repeat a pattern | \`"-=-=-=-=-=-=-=-=-=-="\` |

Dots \`.\` after a string mean *"do this thing to me."* We'll see lots more in Module 8.

---

## 📋 What you'll do in this lesson

- ➕ Glue strings together with \`+\`.
- 🔁 Repeat a string with \`*\` to draw a border.
- 🪄 Use **f-strings** to mix values into a sentence.
- 🚀 The final step asks you to print a small "scoreboard" — finishing it unlocks the next lesson!

> 💡 If you get *SyntaxError: unterminated string literal*, you forgot a closing quote. Look at your line and add the missing \`"\` or \`'\`. Happens to everyone.
`,

'if-else': `# 🛤️ if / else — Letting your program choose

## 🛣️ Picture two roads

So far every program you wrote ran every line, top to bottom. But what if you want the robot to make a choice? Like:

- If it's raining → take an umbrella ☔
- Otherwise → wear sunglasses 🕶️

That's exactly what **\`if\` / \`else\`** does. Python looks at a condition, decides which road to take, and only runs the lines on that road.

\`\`\`python
n = 7
if n % 2 == 0:
    print("even")
else:
    print("odd")
\`\`\`

Read it like English: *"If \`n\` divided by 2 leaves no leftover, print 'even'. Otherwise, print 'odd'."* Because 7 leaves 1 left over, the program prints:

\`\`\`
odd
\`\`\`

---

## ⚖️ \`=\` vs \`==\` — the most-mixed-up symbols

Look at the line \`n % 2 == 0\`. That double-equals \`==\` is **the comparison operator**. It asks a question: *"are these two things the same?"* The answer is either \`True\` or \`False\`.

| You write | Meaning | Answer |
|---|---|---|
| \`5 == 5\` | "is 5 the same as 5?" | \`True\` |
| \`5 == 4\` | "is 5 the same as 4?" | \`False\` |
| \`"hi" == "hi"\` | "is 'hi' the same as 'hi'?" | \`True\` |

Don't mix it up with single \`=\`, which **puts a value into a variable**:

| Symbol | What it does | Example |
|---|---|---|
| \`=\`  | put value into box | \`score = 10\` |
| \`==\` | ask "are these equal?" | \`score == 10\` |

> 🐛 **The classic bug:** writing \`if score = 10:\` instead of \`if score == 10:\`. Python will yell at you. If you see a SyntaxError on an \`if\` line, count the equals signs first!

---

## 🔎 More comparison operators

You'll use these constantly:

| Symbol | Means | Example | Answer |
|---|---|---|---|
| \`==\` | equal to | \`5 == 5\` | \`True\` |
| \`!=\` | NOT equal to | \`5 != 3\` | \`True\` |
| \`<\`  | less than | \`3 < 5\` | \`True\` |
| \`>\`  | greater than | \`5 > 3\` | \`True\` |
| \`<=\` | less than or equal | \`5 <= 5\` | \`True\` |
| \`>=\` | greater than or equal | \`5 >= 6\` | \`False\` |

---

## 🪜 The indent — the most important "whitespace"

Look closely:

\`\`\`python
if n > 0:
    print("positive")
    print("yay!")
print("done")
\`\`\`

See how the two middle lines start with four spaces? That **indent** tells Python, *"these lines belong inside the if."* The last line \`print("done")\` is NOT indented, so it runs no matter what.

If \`n\` is positive, you'll see:
\`\`\`
positive
yay!
done
\`\`\`

If \`n\` is zero or negative, only this prints:
\`\`\`
done
\`\`\`

> 🪜 **Indentation matters in Python.** Other languages use \`{ }\` to group lines; Python uses spaces. Use **4 spaces** (or one Tab) at the same level. Don't mix them — it'll confuse Python.

---

## 🌳 \`else\` — the "otherwise" branch

\`else\` runs only when the \`if\` condition is **False**. There's never an \`else\` without an \`if\` first.

\`\`\`python
age = 12
if age >= 13:
    print("teen")
else:
    print("kid")
\`\`\`

Since 12 is not ≥ 13, the program prints \`kid\`. Notice the \`else:\` has no condition — it just means *"in every other case."*

---

## 📋 What you'll do in this lesson

- 🔍 Use \`==\` to check if two things are the same.
- ☀️ Use \`<\`, \`>\`, \`<=\`, \`>=\` to compare numbers.
- 🛤️ Pick between two messages using \`if\` / \`else\`.
- 🚀 Final step: write a program that decides if a number is positive, negative, or zero. Solving it unlocks the next lesson!
`,

'booleans-and-comparisons': `# ✅ Booleans & Comparisons — Yes / No values

## 🔘 Meet \`True\` and \`False\`

In Python (and most languages), there's a special little value type called a **boolean**. It has exactly **two** possible values:

- \`True\` — yes / on / correct ✅
- \`False\` — no / off / wrong ❌

That's it. There's no "maybe." Just yes or no.

\`\`\`python
is_raining = True
is_sunny = False
print(is_raining)    # True
print(is_sunny)      # False
\`\`\`

> 🅻 **Capital T and F!** Python is picky: write \`True\` and \`False\`, not \`true\` or \`TRUE\`. Lowercase \`true\` is just an unknown variable name to Python — it'll throw an error.

---

## 🤔 Where do booleans come from?

Every time you use a comparison operator (\`==\`, \`<\`, \`>\`, etc.), the answer is a boolean:

\`\`\`python
print(5 > 3)      # True
print(10 == 9)    # False
print("a" == "A") # False  (capital letters count!)
\`\`\`

Run those in your head before you check:

| You write | Question | Answer |
|---|---|---|
| \`7 < 9\` | "is 7 less than 9?" | \`True\` |
| \`7 < 7\` | "is 7 less than 7?" | \`False\` |
| \`7 <= 7\` | "is 7 ≤ 7?" | \`True\` |
| \`"cat" == "dog"\` | "same word?" | \`False\` |

---

## 📦 Storing the answer for later

Because booleans are values, you can put them in a variable just like numbers or strings:

\`\`\`python
score = 85
passed = score >= 60
print(passed)        # True
\`\`\`

The line \`passed = score >= 60\` reads: *"compute the question \`score >= 60\`, and put the answer (True or False) into the box called \`passed\`."*

Then you can use that variable in an \`if\`:

\`\`\`python
if passed:
    print("Nice work! 🎉")
else:
    print("Try again 💪")
\`\`\`

Notice \`if passed:\` has no \`==\`. Because \`passed\` is *already* a boolean, you don't need to compare it to anything. Saying \`if passed == True:\` works but is clunky — coders just write \`if passed:\`.

---

## 🪞 Flipping a boolean with \`not\`

The word **\`not\`** flips a boolean:

| You write | Answer |
|---|---|
| \`not True\` | \`False\` |
| \`not False\` | \`True\` |
| \`not (5 == 5)\` | \`False\` |

It's like saying "the opposite of." Useful for asking *"if it's NOT raining…"*:

\`\`\`python
is_raining = False
if not is_raining:
    print("Go outside! 🌳")
\`\`\`

That prints \`Go outside! 🌳\` because \`not False\` is \`True\`.

---

## 🧠 "Truthy" and "falsy" — a tiny preview

Python has a sneaky habit: it will treat **some non-boolean values** as if they were True or False when you put them in an \`if\`.

- \`0\` is treated as \`False\`. Every other number is \`True\`.
- \`""\` (an empty string) is \`False\`. Any non-empty string is \`True\`.

So \`if 0:\` skips. \`if 5:\` runs. \`if "":\` skips. \`if "hi":\` runs. You'll see this used to check, *"is the box empty?"*

Don't worry about memorising this now — you'll meet it again later.

---

## 📋 What you'll do in this lesson

- 🟢 Print \`True\` and \`False\` directly.
- ❓ Make comparisons and store the answer in a variable.
- 🪞 Flip booleans with \`not\`.
- 🚀 Final step: write a small "is this number even?" checker. Solving it unlocks the next lesson!
`,

'for-and-range': `# 🔁 for loops & range — Doing things many times

## 🎯 The problem with copy-paste

Suppose you want to print "Hello" five times. You *could* write:

\`\`\`python
print("Hello")
print("Hello")
print("Hello")
print("Hello")
print("Hello")
\`\`\`

Boring. 😴 And what if you needed it 1000 times? You'd never finish. There's a much better way: a **\`for\` loop**.

\`\`\`python
for i in range(5):
    print("Hello")
\`\`\`

Five lines turned into two. The robot reads this and goes, *"I'll repeat what's indented below me 5 times."* So you get:

\`\`\`
Hello
Hello
Hello
Hello
Hello
\`\`\`

---

## 🔢 \`range\` — the counter machine

\`range(5)\` makes a little machine that hands out the numbers \`0, 1, 2, 3, 4\` — five numbers, **but starting at 0 and stopping *before* 5**.

That feels weird at first. Why start at 0? Because that's how computers count — and once you get used to it, it actually makes the math easier.

| You write | Numbers it hands out |
|---|---|
| \`range(3)\` | 0, 1, 2 |
| \`range(5)\` | 0, 1, 2, 3, 4 |
| \`range(1, 6)\` | 1, 2, 3, 4, 5 |
| \`range(2, 11, 2)\` | 2, 4, 6, 8, 10 |

That third one (\`range(2, 11, 2)\`) has **three** numbers inside. Read it as: *"start at 2, stop before 11, step by 2."* So you get the even numbers up to 10.

---

## 🪪 The loop variable \`i\`

Look at the loop again:

\`\`\`python
for i in range(5):
    print(i)
\`\`\`

Each time the loop repeats, the variable \`i\` holds the next number from \`range\`. So this prints:

\`\`\`
0
1
2
3
4
\`\`\`

You can name \`i\` anything (\`count\`, \`step\`, \`n\`), but \`i\` is a tradition — it stands for "index" or "iteration."

> 🧠 **Read it as English:** \`for i in range(5):\` says, *"for each number i in the range 0 to 5, do this."*

---

## 🧮 Using the loop variable for math

The real magic is that you can use \`i\` inside the loop:

\`\`\`python
for i in range(1, 6):
    print(i * 2)
\`\`\`

That prints the 2-times table:

\`\`\`
2
4
6
8
10
\`\`\`

Or count down? Use a negative step:

\`\`\`python
for i in range(10, 0, -1):
    print(i)
print("Lift off! 🚀")
\`\`\`

That counts \`10, 9, 8, 7, 6, 5, 4, 3, 2, 1\` then prints \`Lift off! 🚀\`.

---

## 🪜 Indentation again

Just like \`if\`, what's inside the loop is **indented** by 4 spaces. What's not indented runs once, after the loop is done.

\`\`\`python
for i in range(3):
    print("inside")     # runs 3 times
print("outside")        # runs once at the end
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

- 🔁 Print things multiple times with \`for\` and \`range\`.
- 🔢 Use the loop variable \`i\` for counting and math.
- ↩️ Make a countdown with a negative step.
- 🚀 Final step: build a multiplication table. Solving it unlocks the next lesson!

> 💡 If your loop runs *forever*, you might be using a \`while\` (we'll meet those soon) — but with \`for\` and \`range\`, that almost never happens. Loops are safer than they look.
`,

'accumulators': `# ➕ Accumulators — Adding stuff up in a loop

## 🛒 The shopping-cart pattern

Imagine you're at the store with 5 things in your cart: prices £3, £4, £2, £6, £1. You want the **total**.

In your head, you'd start with **0**, then add each price one by one: 0 → 3 → 7 → 9 → 15 → 16. Total: **£16**. 💷

This is exactly how computers add things up. The variable that holds the running total is called an **accumulator** — it *accumulates* (gathers up) the answer as the loop runs.

\`\`\`python
total = 0
for price in [3, 4, 2, 6, 1]:
    total = total + price
print(total)    # 16
\`\`\`

Walk through it in your head:

| Loop step | \`price\` | \`total\` before | \`total\` after |
|---|---|---|---|
| 1 | 3 | 0 | 3 |
| 2 | 4 | 3 | 7 |
| 3 | 2 | 7 | 9 |
| 4 | 6 | 9 | 15 |
| 5 | 1 | 15 | 16 |

After the loop, \`print(total)\` shows **16**.

---

## ⚡ The \`+=\` shortcut

Remember from the variables lesson? \`total = total + price\` has a shorter form: \`total += price\`. Same thing, less typing.

\`\`\`python
total = 0
for price in [3, 4, 2, 6, 1]:
    total += price
print(total)    # 16
\`\`\`

Coders use \`+=\` *constantly* with accumulators. You'll see it everywhere.

---

## 🔢 Counting — another use of the same pattern

Sometimes you don't want to add the values themselves; you want to **count how many** match a rule. That uses the same accumulator trick, but you add **1** each time.

\`\`\`python
evens = 0
for n in [3, 4, 7, 10, 2, 5, 6]:
    if n % 2 == 0:
        evens += 1
print(evens)    # 4
\`\`\`

The numbers \`4, 10, 2, 6\` are even, so the counter ends at **4**.

> 🪙 **Think of the counter as a piggy bank.** Each time the rule is true, you drop in a coin. At the end, count the coins.

---

## 🧮 Sum of 1 to 100 — the classic puzzle

There's a famous story: a maths teacher told the class to add up every number from 1 to 100, hoping it would keep them quiet. Young Carl Gauss did it **in a minute**.

You can do it in **2 lines** with an accumulator:

\`\`\`python
total = 0
for i in range(1, 101):
    total += i
print(total)    # 5050
\`\`\`

(The right-hand side of \`range(1, 101)\` is *one past* the last number you want — that's why we wrote 101.)

---

## ✨ Multiplying instead of adding

Same pattern works for multiplication, but you have to start the box at **1** (not 0!) — because multiplying anything by 0 gives 0, which would ruin the answer.

\`\`\`python
product = 1
for n in [2, 3, 5]:
    product *= n
print(product)    # 30
\`\`\`

| Starting box | Operation | Why |
|---|---|---|
| \`total = 0\` | \`total += n\` | adding to 0 doesn't change first number |
| \`product = 1\` | \`product *= n\` | multiplying by 1 doesn't change first number |

---

## 📋 What you'll do in this lesson

- 🛒 Add up a list of numbers with a running total.
- 🔢 Count how many items match a condition.
- ✖️ Multiply numbers together (factorials are coming!).
- 🚀 Final step: compute the average of a list. Solving it unlocks the next lesson!

> 💡 If your total is wrong, the #1 thing to check is: did you start your accumulator at 0 (for sums) or 1 (for products)? That tiny detail breaks more programs than anything else.
`,

'types-and-conversion': `# 🏷️ Types & Conversion — Telling apples from oranges

## 🍎🍊 Every value has a *type*

When you write \`5\` and \`"5"\`, those *look* the same on paper, but to Python they're completely different kinds of values:

- \`5\` is an **int** (integer = whole number) — you can do math on it.
- \`"5"\` is a **str** (string = text) — it's just the *character* "5".

You can ask Python what type something is:

\`\`\`python
print(type(5))         # <class 'int'>
print(type(5.0))       # <class 'float'>
print(type("5"))       # <class 'str'>
print(type(True))      # <class 'bool'>
\`\`\`

The four types you'll meet the most:

| Type | What it is | Examples |
|---|---|---|
| \`int\`  | whole number | \`5\`, \`0\`, \`-42\`, \`1000\` |
| \`float\`| decimal number | \`3.14\`, \`0.5\`, \`-2.0\` |
| \`str\`  | text | \`"hi"\`, \`"123"\`, \`""\` |
| \`bool\` | yes/no | \`True\`, \`False\` |

> 🤔 Remember the \`5.0\` surprise from Lesson 1? The decimal point made it a \`float\` instead of an \`int\`.

---

## 🔀 Type matters when you do operations

Same operator can mean different things depending on the types:

| Expression | Types | Result | Why |
|---|---|---|---|
| \`5 + 3\`        | int + int | \`8\`     | normal math |
| \`"5" + "3"\`    | str + str | \`"53"\`  | sticks text together |
| \`"hi" * 3\`     | str * int | \`"hihihi"\` | repeat the text |
| \`5 + "3"\`      | int + str | 💥 error | can't mix without a translator |

That last one is where new coders get stuck. The fix is to **convert** the type.

---

## 🪄 Conversion functions — the translators

Python gives you three friendly translator functions. Each one says, *"turn this into a ___."*

| Function | Turns it into | Example | Result |
|---|---|---|---|
| \`int(...)\`   | a whole number | \`int("42")\` | \`42\` |
| \`float(...)\` | a decimal | \`float("3.14")\` | \`3.14\` |
| \`str(...)\`   | text | \`str(7)\` | \`"7"\` |

So the broken example becomes:

\`\`\`python
print(5 + int("3"))      # 8   (translated "3" to int)
print(str(5) + "3")      # "53" (translated 5 to string)
\`\`\`

Pick which side to translate based on what answer you actually want.

---

## ⚠️ When conversion fails

If you ask Python to translate something it can't, it crashes:

\`\`\`python
int("hello")    # 💥 ValueError: invalid literal for int()
\`\`\`

That's because \`"hello"\` isn't a number. \`int("42")\` works because \`"42"\` *looks* like a number. So always check what's inside before converting.

---

## 🧪 Quick predictions

What do these print?

| You write | Prediction |
|---|---|
| \`print(int(3.9))\` | \`3\` (chops off the decimal — does NOT round!) |
| \`print(float(5))\` | \`5.0\` |
| \`print(str(True))\` | \`"True"\` |
| \`print(int("12") + 3)\` | \`15\` |

That \`int(3.9) == 3\` is sneaky — \`int()\` **does not round**, it just throws away the decimal part. If you want rounding, use \`round(3.9)\` → \`4\`.

---

## 📋 What you'll do in this lesson

- 🏷️ Use \`type()\` to ask what kind of value you have.
- 🔀 Convert between \`int\`, \`float\`, \`str\` with the translator functions.
- ⚠️ Spot which expressions would crash and fix them.
- 🚀 Final step: build a tiny "calculator" that reads two text inputs and adds them as numbers. Solving it unlocks the next lesson!
`,

'operators-in-depth': `# 🧮 Operators in Depth — The order of operations (BIDMAS for code)

## 📐 You already know this from maths

In a maths class your teacher probably said something like, *"do brackets first, then multiplying, then adding."* That same rule applies in Python.

\`\`\`python
print(2 + 3 * 4)         # 14, not 20
print((2 + 3) * 4)       # 20
\`\`\`

In the first line, Python does \`3 * 4 = 12\` first, then adds 2 → **14**. In the second, the brackets force \`2 + 3 = 5\` first, then \`5 * 4 = 20\`.

---

## 🏆 The full order (from most-eager to least-eager)

| Step | Operators | What |
|---|---|---|
| 1 | \`()\`         | brackets first, always |
| 2 | \`**\`         | powers |
| 3 | \`*\`, \`/\`, \`//\`, \`%\` | multiply, divide, floor-div, leftover |
| 4 | \`+\`, \`-\`    | add, subtract |
| 5 | \`<\`, \`>\`, \`==\`, etc. | comparisons (give True/False) |
| 6 | \`not\`, \`and\`, \`or\` | boolean glue (next module) |

If two operators are on the same step, Python goes **left to right**. So \`10 - 4 - 3\` is \`(10 - 4) - 3 = 3\`, not \`10 - (4 - 3) = 9\`.

> 🎯 **Pro habit:** when you're not sure, add brackets. \`(2 + 3) * 4\` is always clear. Coders prefer "obvious" over "clever."

---

## 🪞 The unary minus

\`-5\` and \`-x\` use a minus sign that doesn't subtract anything — it just flips the sign. That's called the **unary minus**.

| You write | What it means |
|---|---|
| \`-5\`    | the number negative five |
| \`-x\`    | the opposite of \`x\` |
| \`5 - 3\` | 5 take away 3 |

Python figures out which one you mean from context.

---

## 🪜 Powers run right-to-left

A weird detail: \`**\` is the only operator that goes **right to left**.

\`\`\`python
print(2 ** 3 ** 2)       # 512
\`\`\`

Why 512? Because Python evaluates it as \`2 ** (3 ** 2) = 2 ** 9 = 512\`, not \`(2 ** 3) ** 2 = 64\`.

You'll almost never write nested powers in real code, but it's good to know.

---

## 🧠 Quick quiz

What does each line print? Try it in your head first.

| You write | Prediction | Why |
|---|---|---|
| \`print(10 - 2 * 3)\`     | \`4\` | \`*\` first: \`2*3=6\`, then \`10-6=4\` |
| \`print((10 - 2) * 3)\`   | \`24\` | brackets force the subtract first |
| \`print(2 ** 3 + 1)\`     | \`9\` | \`**\` before \`+\`: \`2**3=8\`, then \`+1\` |
| \`print(20 % 7 % 3)\`     | \`0\` | left-to-right: \`20%7=6\`, then \`6%3=0\` |
| \`print(8 / 2 * 2)\`      | \`8.0\` | \`/\` and \`*\` same level, left-to-right |

That last one is famous! Many adults get it wrong because they assume the \`*\` after the \`/\` should go first. It doesn't — same-level operators go left-to-right.

---

## ✍️ Combining — the "tax + tip" example

\`\`\`python
price = 12
tax = price * 0.08
tip = price * 0.15
total = price + tax + tip
print(total)    # 13.76
\`\`\`

Notice how each step uses the previous results. That's how *every* real program works — small pieces, then combine.

---

## 📋 What you'll do in this lesson

- 📐 Predict expression results using the order of operations.
- 🪞 Use brackets to force the order you want.
- ✍️ Build small calculators (totals, percentages, averages).
- 🚀 Final step: convert temperatures or compute a shopping bill. Solving it unlocks the next lesson!
`,

'elif-and-nesting': `# 🪜 elif & Nesting — More than two roads

## 🛣️ \`if\` / \`else\` had only 2 roads. We need more.

Last module, your programs chose between **two** outcomes: even or odd, kid or teen. But what if there are three or more? Like grading a test:

- 90+ → A 🏆
- 80–89 → B 🥈
- 70–79 → C 🥉
- below 70 → try again 💪

\`if\` / \`else\` alone isn't enough. You need **\`elif\`** ("else if"), which lets you stack more conditions in a ladder.

\`\`\`python
score = 82
if score >= 90:
    print("A 🏆")
elif score >= 80:
    print("B 🥈")
elif score >= 70:
    print("C 🥉")
else:
    print("Try again 💪")
\`\`\`

Python reads top-to-bottom, **stops at the first True**, runs that block, and skips the rest. Since 82 isn't ≥ 90 but IS ≥ 80, it prints \`B 🥈\` and ignores the lower branches.

---

## 🔁 Why order matters

Watch what happens if you put the conditions in the wrong order:

\`\`\`python
# 🚫 BUG: every score ≥ 70 will print "C"
if score >= 70:
    print("C")
elif score >= 80:
    print("B")
elif score >= 90:
    print("A")
\`\`\`

A score of 95 is ≥ 70, so Python prints "C" and stops. Oops. **General rule:** check from the strictest condition first (highest grade) and work down.

> 🪜 **Think of an elif ladder as a staircase:** the tallest steps go at the top. You climb up looking for the first one that's true.

---

## 🪆 Nesting — \`if\` inside \`if\`

Sometimes you need to ask a second question only after the first is answered. That's called **nesting**.

\`\`\`python
age = 14
has_ticket = True

if age >= 13:
    if has_ticket:
        print("Enjoy the movie 🍿")
    else:
        print("Sorry, you need a ticket 🎟️")
else:
    print("Too young for this film 🚫")
\`\`\`

The second \`if\` is **indented deeper** (8 spaces, two levels). That tells Python, *"only ask this if the first if was true."*

Output for our values: \`Enjoy the movie 🍿\`.

---

## ⚖️ When to use \`elif\` vs nesting

| Situation | Use |
|---|---|
| Many *parallel* options, only one runs | \`elif\` ladder |
| One question depends on another | nested \`if\` |

For the grade example, parallel options → \`elif\`. For the cinema example, "do you have a ticket" only matters if you're old enough → nested.

---

## 🧪 Read-and-predict

What does this print? Try it before peeking:

\`\`\`python
n = 0
if n > 0:
    print("positive")
elif n < 0:
    print("negative")
else:
    print("zero")
\`\`\`

…

Answer: \`zero\`. The first two checks are False, so the \`else\` runs.

---

## 📋 What you'll do in this lesson

- 🪜 Use \`elif\` to choose between more than two options.
- 🪆 Nest \`if\` statements to ask follow-up questions.
- 🎯 Build a small grade-band program and a "what should I wear?" decision tree.
- 🚀 Final step: a tic-tac-toe-style "did this player win?" check. Solving it unlocks the next lesson!

> 💡 If your code keeps printing the wrong branch, the bug is almost always the **order** of your conditions. Move the strictest one to the top and re-run.
`,

'boolean-logic': `# 🔗 Boolean Logic — \`and\`, \`or\`, \`not\`

## 🚪 Two doors at once

Sometimes a decision depends on **two things** being true. Like:

- "I can go to the pool **if** it's sunny **AND** I've finished my homework."
- "I should grab a jacket **if** it's cold **OR** it's raining."

Python has three little words that glue booleans together:

| Word | Truth-table summary |
|---|---|
| \`and\` | True only when **both** sides are True |
| \`or\`  | True when **at least one** side is True |
| \`not\` | flips True to False, and False to True |

---

## 🤝 \`and\` — both must be true

\`\`\`python
sunny = True
homework_done = False
if sunny and homework_done:
    print("Pool time! 🏊")
else:
    print("Maybe later.")
\`\`\`

Output: \`Maybe later.\` — because \`homework_done\` is False, so \`sunny and homework_done\` is False overall.

The full truth table for \`and\`:

| Left  | Right | \`Left and Right\` |
|---|---|---|
| True  | True  | True  |
| True  | False | False |
| False | True  | False |
| False | False | False |

---

## 🤷 \`or\` — at least one must be true

\`\`\`python
cold = False
raining = True
if cold or raining:
    print("Grab a jacket 🧥")
\`\`\`

Output: \`Grab a jacket 🧥\` — because \`raining\` is True, the whole \`or\` is True.

| Left  | Right | \`Left or Right\` |
|---|---|---|
| True  | True  | True  |
| True  | False | True  |
| False | True  | True  |
| False | False | False |

> 🤓 **Tip:** \`or\` is *inclusive*. If both sides are True, the answer is still True. Coders don't mean "either-or, but not both" — they mean "at least one."

---

## 🪞 \`not\` — flip it

\`\`\`python
print(not True)        # False
print(not False)       # True
print(not (5 == 5))    # False
\`\`\`

\`not\` is useful for writing conditions in plain English:

\`\`\`python
if not raining:
    print("Go outside 🌞")
\`\`\`

That reads way more naturally than \`if raining == False:\`.

---

## 🧠 Combining — number ranges

A classic use: *"is this number between 1 and 10?"*

\`\`\`python
n = 7
if n >= 1 and n <= 10:
    print("in range ✅")
else:
    print("out of range ❌")
\`\`\`

Python actually lets you write that even nicer:

\`\`\`python
if 1 <= n <= 10:
    print("in range ✅")
\`\`\`

Yes — Python supports the natural maths "between" form. Cool!

---

## 📐 Operator order — \`not\` is most eager

When you combine \`and\`, \`or\`, \`not\`, the order is:

1. \`not\` runs first
2. then \`and\`
3. then \`or\`

So \`True or False and False\` is \`True or (False and False)\` = \`True or False\` = \`True\`.

When unsure, **use brackets**. \`(True or False) and False\` makes your intention obvious.

---

## 📋 What you'll do in this lesson

- 🔗 Glue conditions together with \`and\` and \`or\`.
- 🪞 Flip with \`not\`.
- 📐 Check if a number is in a range.
- 🚀 Final step: a "can this person ride the rollercoaster?" check using two conditions. Solving it unlocks the next lesson!
`,

'while-loops': `# 🔄 while Loops — Loop until something changes

## 🍪 The "keep going until done" idea

A \`for\` loop is great when you know *how many times* to repeat. But what if you don't?

Example: *"Keep asking for a password until the user types the right one."* You have no idea how many tries that will take. The right tool is a **\`while\` loop**.

\`\`\`python
count = 0
while count < 5:
    print("hi")
    count += 1
\`\`\`

Read it as English: *"While count is less than 5, do this."* Each time the loop runs, Python re-checks the condition. The moment it's False, the loop ends.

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

Almost every \`while\` loop follows this rhythm:

1. **Start** — set up a variable before the loop.
2. **Check** — \`while condition:\` is the question Python asks each round.
3. **Change** — inside the loop, do something that gets you closer to the end.

If you forget step 3 (the change), the loop never ends — a bug called an **infinite loop**. 💥

\`\`\`python
# 🚫 Don't run this! It'll loop forever.
count = 0
while count < 5:
    print("hi")
    # forgot: count += 1
\`\`\`

If you accidentally run an infinite loop, press the Stop button. No harm done.

---

## 🔻 Counting down

\`while\` is perfect for countdowns:

\`\`\`python
n = 5
while n > 0:
    print(n)
    n -= 1
print("Lift off! 🚀")
\`\`\`

Output:
\`\`\`
5
4
3
2
1
Lift off! 🚀
\`\`\`

Walk through it: \`n\` starts at 5. The condition \`5 > 0\` is True → print 5, then \`n\` becomes 4. \`4 > 0\` True → print 4, n=3. … When \`n\` hits 0, \`0 > 0\` is False, loop ends.

---

## 🔁 \`for\` vs \`while\` — when to use which

| Use \`for\` when… | Use \`while\` when… |
|---|---|
| you know how many times | you don't — it depends on something |
| you're going through a list, a range, a string | you're waiting for something to change |
| risk of infinite loop is **near zero** | risk is real — always plan the "change" step |

A handy mental rule:

- *"Count to 10"* → \`for\`
- *"Until I win"* → \`while\`

---

## 🪝 The "doubling until" pattern

A classic \`while\` example: how many times can you double 1 before it passes 1000?

\`\`\`python
n = 1
steps = 0
while n < 1000:
    n *= 2
    steps += 1
print(steps)    # 10
\`\`\`

Walk through (\`n\` doubles each step): 1 → 2 → 4 → 8 → 16 → 32 → 64 → 128 → 256 → 512 → 1024. That's **10 doublings** to exceed 1000. (1024 is 2¹⁰, remember?)

---

## 📋 What you'll do in this lesson

- 🔄 Write a basic count-up and count-down loop.
- 🚫 Practise avoiding infinite loops.
- 🔢 Use \`while\` to find when a number reaches a target.
- 🚀 Final step: simulate a guessing game that loops until you win. Solving it unlocks the next lesson!

> 💡 **Debug tip:** if your \`while\` won't end, **print the changing variable inside the loop**. You'll see exactly what's happening and spot the missing step.
`,

'break-continue-flags': `# ⛔ break, continue & flags — Steering inside a loop

## 🛑 \`break\` — jump out of the loop right now

Sometimes you're inside a loop and you find what you were looking for. There's no point continuing. **\`break\`** stops the loop immediately.

\`\`\`python
for n in [3, 7, 4, 9, 2, 6]:
    if n == 9:
        print("Found it! 🎯")
        break
    print("Checking", n)
\`\`\`

Output:
\`\`\`
Checking 3
Checking 7
Checking 4
Found it! 🎯
\`\`\`

Notice the loop **stops** at 9 — it never even looks at 2 or 6.

> 🚪 **Mental picture:** \`break\` is an emergency exit door. You hit it and you're out, no questions asked.

---

## ⏭️ \`continue\` — skip to the next round

\`continue\` doesn't end the loop. It just says, *"skip the rest of this round and start the next one."* Useful for filtering.

\`\`\`python
for n in range(1, 11):
    if n % 2 == 0:
        continue
    print(n)
\`\`\`

Output: every odd number from 1 to 9.

\`\`\`
1
3
5
7
9
\`\`\`

Walk through it: when \`n\` is 2, \`n % 2 == 0\` is True → \`continue\` → skip the print → go to next round. Same for 4, 6, 8, 10. The odd numbers print normally.

| Word | What it does |
|---|---|
| \`break\` | "I'm done with this loop entirely." 🛑 |
| \`continue\` | "Skip the rest of this round, start the next one." ⏭️ |

---

## 🚩 Flags — a yes/no memory

A **flag** is just a boolean variable you use to remember if something happened. It's the cleanest way to ask, "did the loop find anything?"

\`\`\`python
found = False
for n in [3, 7, 4, 9, 2, 6]:
    if n == 9:
        found = True
        break

if found:
    print("Yes, 9 is in the list ✅")
else:
    print("9 isn't in the list ❌")
\`\`\`

The flag pattern:

1. Start with \`found = False\`.
2. Inside the loop, flip it to True if you find what you want.
3. After the loop, check the flag.

> 🚩 **Why a flag?** Without one, you'd be stuck inside the loop trying to print the result — but then you'd print it every time something matched. The flag lets you make ONE decision after the loop is done.

---

## 🧩 Combining: "find the first even"

\`\`\`python
numbers = [3, 7, 5, 8, 11, 2]
first_even = None       # None means "no value yet"
for n in numbers:
    if n % 2 == 0:
        first_even = n
        break
print(first_even)       # 8
\`\`\`

This is one of the most common patterns in coding: *"find the first thing that matches, then stop."*

---

## 🚫 Watch out — overusing \`break\`

\`break\` is powerful but easy to misuse. If your loop has 5 \`break\`s in it, it's hard to read. Coders prefer to use a clear condition in the \`while\` line itself when possible.

| Easy to read 🎉 | Hard to read 😵 |
|---|---|
| \`while x < 100 and not done:\` | \`while True:\` with 4 \`break\`s inside |

---

## 📋 What you'll do in this lesson

- 🛑 Use \`break\` to stop a loop the moment you find something.
- ⏭️ Use \`continue\` to skip values you don't care about.
- 🚩 Use a flag to remember whether something happened.
- 🚀 Final step: search a list for a specific value and report yes/no. Solving it unlocks the next lesson!
`,

'nested-loops': `# 🪆 Nested Loops — A loop inside a loop

## 🗓️ The grid pattern

A nested loop is exactly what it sounds like: a loop **inside** another loop. They're how you walk through grids: a chessboard, a calendar, a multiplication table, the seats in a cinema.

\`\`\`python
for row in range(1, 4):
    for col in range(1, 4):
        print(row, col)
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

The **outer loop** picks the row. For each row, the **inner loop** runs all the way through the columns. So 3 rows × 3 columns = **9 lines** total.

---

## 🧮 Multiplication table

The most famous nested-loop example:

\`\`\`python
for a in range(1, 6):
    for b in range(1, 6):
        print(a * b, end="\\t")
    print()
\`\`\`

That prints a 5×5 multiplication table:

\`\`\`
1   2   3   4   5
2   4   6   8   10
3   6   9   12  15
4   8   12  16  20
5   10  15  20  25
\`\`\`

A couple of things to notice:

- \`end="\\t"\` makes \`print\` use a **tab** instead of a newline, so the numbers line up.
- The lonely \`print()\` after the inner loop adds a newline at the end of each row.

---

## 🏗️ Picture-style nested loops

Want to draw a triangle? Use the outer loop for rows and \`*\` count = row number.

\`\`\`python
for i in range(1, 6):
    for j in range(i):
        print("*", end="")
    print()
\`\`\`

Output:
\`\`\`
*
**
***
****
*****
\`\`\`

The inner loop's range depends on the outer loop's variable \`i\`. That's where nested loops shine — the inner depends on the outer.

---

## ⚠️ Watch the cost — they multiply!

If the outer loop runs 100 times and the inner runs 100 times, the inside runs **100 × 100 = 10,000 times**. That's still fast on a computer, but if both are a million, that's a *trillion* operations. 😬

**Rule of thumb:** nested loops are fine for small things (grids, tables, the squares of a chessboard). Be careful with huge data.

---

## 🐛 The classic bug — reusing variable names

\`\`\`python
# 🚫 Bug: outer and inner both called \`i\`
for i in range(3):
    for i in range(2):
        print(i)
    print("outer i =", i)
\`\`\`

The inner loop **overwrites** the outer \`i\`. By the time you reach \`print("outer i =", i)\`, \`i\` is 1 (from the inner loop), not what you expected.

**Fix:** use different names. \`i\` for outer, \`j\` for inner is a tradition.

---

## 📋 What you'll do in this lesson

- 🪆 Build a small grid with two for loops.
- ✖️ Make a multiplication table.
- 🔺 Draw simple shapes with stars or hashes.
- 🚀 Final step: count pairs that satisfy a rule. Solving it unlocks the next lesson!
`,

'defining-and-calling': `# 🧰 Defining & Calling — Build your own commands

## 🎁 Why functions exist

So far you've used built-in helpers like \`print\` and \`len\`. They're called **functions** — little tools that do a job. The brilliant thing about Python is: you can **build your own** functions.

Why bother? Because when you find yourself writing the same thing again and again, you can bundle it up once and **give it a name**. Then anywhere you need it, just call the name.

\`\`\`python
def greet(name):
    print(f"Hi, {name}! 👋")

greet("Sam")
greet("Lila")
greet("Robo-pal")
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

A function definition has these parts:

\`\`\`
def    name (   parameters   ):
   body
   body
   …
\`\`\`

| Piece | What it is | In our example |
|---|---|---|
| \`def\` | tells Python, "I'm making a function" | \`def\` |
| name | what to call your function | \`greet\` |
| \`( ... )\` | the inputs the function expects | \`(name)\` |
| \`:\` | end of the definition line | \`:\` |
| body | the indented lines that do the work | \`print(f"Hi, {name}! 👋")\` |

**Calling** a function (using it) is just typing its name + brackets: \`greet("Sam")\`.

> 🧠 **Defining ≠ Calling.** Writing \`def greet(name):\` builds the tool. Writing \`greet("Sam")\` actually uses it. A function you define but never call does nothing.

---

## 📨 Inputs (parameters) and outputs (return)

Functions can take **inputs** (called *parameters*) and give back an **output** (using \`return\`).

\`\`\`python
def double(n):
    return n * 2

answer = double(7)
print(answer)         # 14
print(double(5) + 1)  # 11
\`\`\`

\`return\` says, *"this is the value I hand back."* You can use the result in another expression, store it in a variable, anything.

| With print | With return |
|---|---|
| \`print(double(7))\` | works fine |
| \`x = double(7)\` | only works with \`return\` |
| math: \`double(7) + 1\` | only works with \`return\` |

If a function only prints and doesn't return, the result vanishes — you can't combine it with anything.

---

## 🧪 A "real" function

Let's write a function that says whether a number is even:

\`\`\`python
def is_even(n):
    return n % 2 == 0

print(is_even(8))     # True
print(is_even(7))     # False
\`\`\`

Notice the return value isn't text — it's a **boolean**. That makes it usable in an \`if\`:

\`\`\`python
if is_even(10):
    print("10 is even")
\`\`\`

---

## 🧱 Multiple parameters

Just separate them with commas:

\`\`\`python
def add(a, b):
    return a + b

print(add(3, 4))     # 7
print(add(100, 22))  # 122
\`\`\`

The order matters — \`add(3, 4)\` is "a=3, b=4", not the other way.

---

## 📋 What you'll do in this lesson

- 🧰 Define functions with \`def\`.
- 📨 Use parameters to pass inputs.
- ↩️ Use \`return\` to send a value back.
- 🚀 Final step: write a function that solves a small puzzle and use it twice. Solving it unlocks the next lesson!

> 💡 **A function should do ONE thing well.** If yours is doing three different jobs, split it into three.
`,

'scope-defaults-composition': `# 🧱 Scope, Defaults & Composition — Functions, level 2

## 🏠 Scope — "where can I see this variable?"

Variables created **inside** a function live there only. The outside world can't see them. That's called **scope**.

\`\`\`python
def doubler(n):
    result = n * 2
    return result

print(doubler(5))     # 10
print(result)         # 💥 NameError: result is not defined
\`\`\`

Why? \`result\` was born inside the function, so it dies when the function ends. The outside doesn't know about it. Use \`return\` to ship the value out.

> 🚪 **Mental picture:** each function is a separate room. Variables inside the room aren't visible from outside.

---

## 🪟 Reading from outside

A function **can read** outside variables, but it usually shouldn't — it makes the function less independent.

\`\`\`python
greeting = "Hello"

def shout(name):
    print(greeting + ", " + name + "!")

shout("Sam")      # Hello, Sam!
\`\`\`

That works, but \`shout\` now secretly depends on \`greeting\`. If someone deletes \`greeting\`, \`shout\` breaks. Better to pass it in:

\`\`\`python
def shout(greeting, name):
    print(greeting + ", " + name + "!")
\`\`\`

Now \`shout\` works no matter where it's called.

---

## 🎁 Default values

What if a parameter has a value you usually want? Give it a **default**.

\`\`\`python
def greet(name, greeting="Hi"):
    print(f"{greeting}, {name}!")

greet("Sam")              # Hi, Sam!
greet("Sam", "Hello")     # Hello, Sam!
greet("Sam", "Howdy")     # Howdy, Sam!
\`\`\`

If you skip the argument, the default kicks in. If you provide one, it overrides the default.

> 🛡️ **Rule:** put defaults at the **end** of the parameter list. \`def f(a, b=10):\` works. \`def f(a=10, b):\` is a SyntaxError.

---

## 🪢 Composition — functions calling functions

The real power: one function can use another. You build big tools out of small ones.

\`\`\`python
def square(n):
    return n * n

def sum_of_squares(a, b):
    return square(a) + square(b)

print(sum_of_squares(3, 4))    # 25  (9 + 16)
\`\`\`

\`sum_of_squares\` doesn't repeat the squaring logic — it asks \`square\` for help. If you later improve \`square\` (maybe to handle decimals), \`sum_of_squares\` improves automatically too.

> 🪜 **Lego rule:** small blocks → bigger blocks → whole castles. Programs grow the same way.

---

## 🔄 Pure vs side-effect functions

A **pure** function:

- Takes inputs, returns an output.
- Doesn't change anything outside itself.
- Same inputs → same output, every time.

A function with **side effects**:

- Might \`print\`, modify a global, change a file…
- Useful but harder to test and trust.

| Pure ✨ | Side-effect 💥 |
|---|---|
| \`def add(a, b): return a + b\` | \`def add_and_log(a, b): print(a+b)\` |
| Same answer always | "Prints to screen" is a side effect |

Aim for **pure** functions when you can — they're easier to reason about.

---

## 📋 What you'll do in this lesson

- 🏠 See how variables stay inside a function.
- 🎁 Add default values to make functions more flexible.
- 🪢 Build new functions by composing old ones.
- 🚀 Final step: build a small "stats helper" with two or three small functions that call each other. Solving it unlocks the next lesson!
`,

'indexing-and-slicing': `# 🔢 Indexing & Slicing — Picking letters from a word

## 🪪 Each letter has a number

Strings aren't just blobs of text — they're sequences. Each character has a **position number** called an **index**. And here's the surprise:

🚨 **Counting starts at 0, not 1.** 🚨

So in the word \`"applity"\`:

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Letter | a | p | p | l | i | t | y |

To grab one letter, use **square brackets**:

\`\`\`python
word = "applity"
print(word[0])    # a
print(word[4])    # i
print(word[6])    # y
\`\`\`

> 🤯 **Why start at 0?** It comes from how computers store things in memory. After a while, it'll feel natural — and the math actually works out better. Promise.

---

## ↩️ Negative indexes — counting from the end

This is a Python superpower. \`-1\` is the **last** letter, \`-2\` the second-to-last, and so on.

| Negative | -7 | -6 | -5 | -4 | -3 | -2 | -1 |
|---|---|---|---|---|---|---|---|
| Letter | a | p | p | l | i | t | y |

\`\`\`python
word = "applity"
print(word[-1])    # y
print(word[-2])    # t
\`\`\`

> 🪞 Negative indexes are amazing for *"the last thing"* without having to compute the length.

---

## ✂️ Slicing — grab a range of letters

A **slice** takes a chunk of a string. The syntax is \`word[start:stop]\` — from \`start\` *up to but not including* \`stop\`.

\`\`\`python
word = "applity"
print(word[0:3])    # app
print(word[3:7])    # lity
print(word[2:5])    # pli
\`\`\`

Why "up to but not including"? Because it makes math easy: \`word[0:3]\` gives you exactly 3 letters. \`word[2:5]\` gives you 3 letters too (5 - 2 = 3).

### Shortcuts

You can leave parts blank:

| You write | Meaning | Result on \`"applity"\` |
|---|---|---|
| \`word[:3]\`  | from start to index 3 | \`"app"\` |
| \`word[3:]\`  | from index 3 to end | \`"lity"\` |
| \`word[:]\`   | the whole string | \`"applity"\` |
| \`word[-3:]\` | last 3 letters | \`"ity"\` |

### Step — every Nth letter

A third number in the slice is the **step**:

\`\`\`python
word = "applity"
print(word[::2])     # apiy   (every 2nd letter)
print(word[::-1])    # ytilppa  (reversed!)
\`\`\`

That \`[::-1]\` trick is famous — coders use it to reverse a string in one short line.

---

## 📏 \`len()\` — how many characters?

\`\`\`python
print(len("applity"))    # 7
\`\`\`

Useful because the **last** index of a string of length \`n\` is \`n - 1\` (because we start counting at 0).

\`\`\`python
word = "applity"
last = word[len(word) - 1]
print(last)              # y
\`\`\`

Or, easier with negative indexing:

\`\`\`python
print(word[-1])          # y
\`\`\`

---

## ⚠️ Out of range

If you ask for a letter that doesn't exist, Python crashes:

\`\`\`python
word = "hi"
print(word[5])    # 💥 IndexError: string index out of range
\`\`\`

Slices are kinder — they just give you what they can:

\`\`\`python
print(word[0:100])    # "hi"  (no crash)
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔢 Grab letters by index (including negative).
- ✂️ Cut chunks out with slicing.
- 🔁 Reverse a string in one line.
- 🚀 Final step: build initials from a person's first and last name. Solving it unlocks the next lesson!
`,

'string-methods': `# 🪄 String Methods — Tricks attached to strings

## 📞 The dot \`.\` — "do this thing to me"

A **method** is a function attached to a value. You call it with a dot:

\`\`\`python
print("hello".upper())     # HELLO
print("HELLO".lower())     # hello
\`\`\`

Read that as: *"take the string \`"hello"\` and ask it to .upper itself."* The string knows how to do it.

Strings come with dozens of methods built in. Here are the ones you'll use *constantly*:

| Method | What it does | Example | Result |
|---|---|---|---|
| \`.upper()\`  | SHOUT | \`"hi".upper()\` | \`"HI"\` |
| \`.lower()\`  | whisper | \`"HI".lower()\` | \`"hi"\` |
| \`.strip()\`  | trim spaces from ends | \`"  hi  ".strip()\` | \`"hi"\` |
| \`.title()\`  | Capitalise Each Word | \`"applity rocks".title()\` | \`"Applity Rocks"\` |
| \`.replace(old, new)\` | swap text | \`"cat".replace("c", "b")\` | \`"bat"\` |
| \`.count(x)\` | how many times \`x\` appears | \`"banana".count("a")\` | \`3\` |
| \`.startswith(x)\` | does it begin with \`x\`? | \`"hello".startswith("he")\` | \`True\` |
| \`.endswith(x)\` | does it end with \`x\`? | \`"hello".endswith("lo")\` | \`True\` |

---

## 🧹 Cleaning user input

Real text from people is messy. \`.strip()\` and \`.lower()\` together are the cleaner combo:

\`\`\`python
raw = "   YES   "
clean = raw.strip().lower()
print(clean)         # "yes"
\`\`\`

The dots **chain**. Read left to right: take \`raw\`, strip the spaces, then lower the result.

> 🧼 **Pro tip:** before comparing user input, almost always do \`.strip().lower()\`. It catches the *"why didn't 'YES ' match?!"* bugs.

---

## 🪓 \`.split()\` — break a string into pieces

\`.split()\` chops a string at every space (by default) and gives you a **list** of pieces.

\`\`\`python
sentence = "the quick brown fox"
words = sentence.split()
print(words)         # ['the', 'quick', 'brown', 'fox']
print(len(words))    # 4
\`\`\`

You can split on a different separator:

\`\`\`python
date = "2026-05-29"
parts = date.split("-")
print(parts)         # ['2026', '05', '29']
\`\`\`

---

## 🔗 \`.join()\` — stick pieces back together

The reverse of \`.split()\`. You write the **glue string** first, then \`.join(list)\`:

\`\`\`python
parts = ["2026", "05", "29"]
print("-".join(parts))     # "2026-05-29"
print(" ".join(["hi", "there"]))    # "hi there"
\`\`\`

| Glue | Pieces | Result |
|---|---|---|
| \`"-"\` | \`["a", "b", "c"]\` | \`"a-b-c"\` |
| \`" "\` | \`["hi", "there"]\` | \`"hi there"\` |
| \`""\`  | \`["x", "y", "z"]\` | \`"xyz"\` |

---

## ⚠️ Methods don't change the original

A crucial point: strings are **immutable**. Methods give you a *new* string, they don't modify the old one.

\`\`\`python
name = "sam"
name.upper()         # returns "SAM" — but we threw it away!
print(name)          # still "sam"
\`\`\`

You have to save the result:

\`\`\`python
name = name.upper()
print(name)          # "SAM"
\`\`\`

---

## 📋 What you'll do in this lesson

- 🔠 Use \`.upper\`, \`.lower\`, \`.title\` to change case.
- 🧹 Clean dirty input with \`.strip\`.
- 🔄 Use \`.replace\` to swap text.
- 🪓 \`.split\` and \`.join\` to chop and rebuild.
- 🚀 Final step: take a messy name like \`"   alice JONES  "\` and tidy it to \`"Alice Jones"\`. Solving it unlocks the next lesson!
`,

'looping-over-strings': `# 🔁 Looping Over Strings — Letter by letter

## 🧵 A string is a sequence

A string is a sequence of characters. That means you can **loop over it**, one letter at a time, just like you'd loop over numbers from \`range\`.

\`\`\`python
for letter in "hello":
    print(letter)
\`\`\`

Output:
\`\`\`
h
e
l
l
o
\`\`\`

Read it as: *"for each letter in the string \`"hello"\`, print it."* The loop variable \`letter\` holds each character in turn.

---

## 🔢 Counting things

The accumulator pattern from Module 3 works perfectly here. Want to count vowels?

\`\`\`python
text = "apply the magic"
count = 0
for ch in text:
    if ch in "aeiou":
        count += 1
print(count)     # 5
\`\`\`

The trick is \`ch in "aeiou"\` — that's True if \`ch\` is any of the letters in the string \`"aeiou"\`.

> 🧠 The word **\`in\`** here is a built-in checker: *"is this thing inside that thing?"* Returns True or False.

---

## 🔠 Build a new string

You can build up a new string character by character:

\`\`\`python
text = "applity"
upper = ""
for ch in text:
    upper += ch.upper()
print(upper)     # APPLITY
\`\`\`

Of course \`text.upper()\` is easier — but this pattern is useful when you want to skip or transform some characters along the way:

\`\`\`python
text = "Applity Rocks!"
letters_only = ""
for ch in text:
    if ch.isalpha():       # is it A–Z or a–z?
        letters_only += ch
print(letters_only)        # ApplityRocks
\`\`\`

\`.isalpha()\` is a tiny method that asks, *"are you a letter?"*

---

## 🧪 Useful "is-this-a-…?" methods

| Method | Asks | True for |
|---|---|---|
| \`.isalpha()\` | letter? | \`"a"\`, \`"Z"\` |
| \`.isdigit()\` | digit? | \`"3"\`, \`"9"\` |
| \`.isspace()\` | whitespace? | \`" "\`, \`"\\t"\`, \`"\\n"\` |
| \`.isupper()\` | UPPERCASE? | \`"H"\`, \`"HELLO"\` |
| \`.islower()\` | lowercase? | \`"h"\`, \`"hello"\` |

Each returns \`True\` or \`False\` — so they fit naturally in \`if\`.

---

## 🪜 Index loop — when you need the position

Sometimes you need both the character **and** its position. Use \`range(len(text))\`:

\`\`\`python
text = "hello"
for i in range(len(text)):
    print(i, text[i])
\`\`\`

Output:
\`\`\`
0 h
1 e
2 l
3 l
4 o
\`\`\`

(Later you'll see \`enumerate\`, which is cleaner — but this pattern works perfectly fine.)

---

## ⏪ Reverse loop

Quick way to print a string backwards:

\`\`\`python
for ch in "applity"[::-1]:
    print(ch, end="")
print()
\`\`\`

Or use \`range\` going down:

\`\`\`python
text = "applity"
for i in range(len(text) - 1, -1, -1):
    print(text[i], end="")
print()
\`\`\`

(\`range(6, -1, -1)\` gives \`6, 5, 4, 3, 2, 1, 0\`.)

---

## 📋 What you'll do in this lesson

- 🔁 Loop through every letter of a string.
- 🧮 Count vowels, digits, capital letters.
- 🪞 Build new strings character by character.
- 🚀 Final step: write a small "rate this username" program (counts allowed and forbidden characters). Solving it unlocks the next lesson!
`,

'lists': `# 📋 Lists — A box that holds many things

## 🎒 A backpack of values

So far each variable held **one** value. A **list** is a single variable that holds **many** values in order.

\`\`\`python
fruits = ["apple", "banana", "cherry"]
print(fruits)         # ['apple', 'banana', 'cherry']
print(fruits[0])      # apple
print(fruits[1])      # banana
print(len(fruits))    # 3
\`\`\`

Lists use **square brackets** and the items are separated by commas. The items can be any type — strings, numbers, even other lists.

\`\`\`python
mixed = ["Sam", 12, True, 3.14]
\`\`\`

---

## 🔢 Index, slice, same as strings

Everything you learned about indexing strings works for lists too:

| You write | Result |
|---|---|
| \`fruits[0]\`  | \`"apple"\` |
| \`fruits[-1]\` | \`"cherry"\` |
| \`fruits[0:2]\` | \`["apple", "banana"]\` |
| \`fruits[::-1]\` | reversed list |

---

## ✍️ Changing items — lists are **mutable**

Unlike strings, you *can* change a list item in place:

\`\`\`python
fruits = ["apple", "banana", "cherry"]
fruits[1] = "kiwi"
print(fruits)    # ['apple', 'kiwi', 'cherry']
\`\`\`

> 🪄 *Mutable* means "changeable." Strings are immutable; lists are mutable. Big difference.

---

## ➕ Add and remove

| Method | What it does | Example |
|---|---|---|
| \`.append(x)\` | add to the end | \`fruits.append("plum")\` |
| \`.insert(i, x)\` | insert at position \`i\` | \`fruits.insert(0, "fig")\` |
| \`.remove(x)\` | remove first matching \`x\` | \`fruits.remove("kiwi")\` |
| \`.pop()\` | remove and return the last item | \`last = fruits.pop()\` |

\`\`\`python
shopping = []                  # empty list
shopping.append("bread")
shopping.append("milk")
shopping.append("eggs")
print(shopping)                # ['bread', 'milk', 'eggs']
shopping.remove("milk")
print(shopping)                # ['bread', 'eggs']
\`\`\`

---

## 🔁 Looping over a list

Same pattern as strings — no \`range\` needed:

\`\`\`python
fruits = ["apple", "banana", "cherry"]
for f in fruits:
    print(f, "is yummy 🍓")
\`\`\`

Output:
\`\`\`
apple is yummy 🍓
banana is yummy 🍓
cherry is yummy 🍓
\`\`\`

Combine with the accumulator pattern to do real work:

\`\`\`python
prices = [3, 4, 2, 6, 1]
total = 0
for p in prices:
    total += p
print(total)    # 16
\`\`\`

---

## 🧮 Built-in helpers

Python comes with a few functions that work on any list:

| Function | What it does | Example |
|---|---|---|
| \`len(list)\` | count items | \`len(prices)\` → 5 |
| \`sum(list)\` | sum numbers | \`sum(prices)\` → 16 |
| \`max(list)\` | biggest | \`max(prices)\` → 6 |
| \`min(list)\` | smallest | \`min(prices)\` → 1 |
| \`sorted(list)\` | sorted copy | \`sorted(prices)\` → \`[1,2,3,4,6]\` |

> 🛟 **\`sum\` saves you the accumulator pattern** for the simple case. \`sum([3,4,2,6,1])\` is the same as the loop above.

---

## ⚠️ Lists are shared — watch out

When you assign a list, you don't get a copy; you get a **second name for the same list**.

\`\`\`python
a = [1, 2, 3]
b = a
b.append(4)
print(a)    # [1, 2, 3, 4]  😲
print(b)    # [1, 2, 3, 4]
\`\`\`

To get a real copy, use \`a.copy()\` or \`a[:]\`.

---

## 📋 What you'll do in this lesson

- 🎒 Make a list and read items by index.
- ➕ Add and remove items.
- 🔁 Loop through to count / sum / find the biggest.
- 🚀 Final step: process a list of scores and report the highest, lowest, and average. Solving it unlocks the next lesson!
`,

'tuples-and-dictionaries': `# 🗂️ Tuples & Dictionaries — More ways to organise data

## 🔒 Tuples — like a list, but locked

A **tuple** is just like a list, except you **can't change** it once it's made. Tuples use **round brackets** instead of square ones:

\`\`\`python
point = (3, 4)
print(point)         # (3, 4)
print(point[0])      # 3
print(point[1])      # 4
\`\`\`

Try to change a tuple and Python complains:

\`\`\`python
point[0] = 5     # 💥 TypeError: 'tuple' object does not support item assignment
\`\`\`

Why use a tuple at all? Because *immutable* values are **safer**. If you have a thing that shouldn't change (a coordinate pair, RGB colour, a date), use a tuple. The fact that it can't be edited is a feature.

| List \`[...]\` | Tuple \`(...)\` |
|---|---|
| changeable | locked |
| add/remove items | size never changes |
| use when "this grows over time" | use when "this is a fixed snapshot" |

### Tuple unpacking — the cool trick

\`\`\`python
point = (3, 4)
x, y = point
print(x)    # 3
print(y)    # 4
\`\`\`

That \`x, y = point\` line splits the tuple's items into separate variables. Coders use this *all the time*.

---

## 🗺️ Dictionaries — labelled boxes

A **dictionary** (or just *dict*) stores values under labels you choose. Like a real dictionary: word → definition.

\`\`\`python
person = {
    "name": "Sam",
    "age": 12,
    "favourite_colour": "purple"
}

print(person["name"])             # Sam
print(person["age"])              # 12
print(person["favourite_colour"]) # purple
\`\`\`

The labels are called **keys** and the things they point to are **values**. You look up a value using square brackets and the key: \`person["name"]\`.

> 📓 **Think of a dict like a phonebook.** You don't search by position — you search by name (the key) and get the phone number (the value).

---

## ✏️ Adding and changing

Dicts are mutable like lists:

\`\`\`python
person = {"name": "Sam", "age": 12}
person["age"] = 13              # change a value
person["pet"] = "cat 🐱"        # add a new key
print(person)
# {'name': 'Sam', 'age': 13, 'pet': 'cat 🐱'}
\`\`\`

Want to delete a key? Use \`del\`:

\`\`\`python
del person["pet"]
\`\`\`

---

## 🚫 Missing keys — careful!

If you ask for a key that doesn't exist, Python crashes:

\`\`\`python
print(person["hobby"])    # 💥 KeyError
\`\`\`

The safe way is \`.get(key, default)\`:

\`\`\`python
print(person.get("hobby", "none yet"))    # none yet
\`\`\`

It gives the default if the key is missing — no crash.

---

## 🔁 Looping over a dict

By default, looping gives you the **keys**:

\`\`\`python
for key in person:
    print(key, "→", person[key])
\`\`\`

Or use \`.items()\` to get both at once:

\`\`\`python
for key, value in person.items():
    print(key, "→", value)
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
| A list of similar things | list |
| A fixed pair/triple that shouldn't change | tuple |
| Labelled fields ("name", "age", …) | dict |

---

## 📋 What you'll do in this lesson

- 🔒 Make and unpack tuples.
- 🗺️ Build a dictionary with several keys.
- ✏️ Add, change, and read values safely with \`.get\`.
- 🔁 Loop with \`.items()\`.
- 🚀 Final step: build a tiny "student card" and print its fields nicely. Solving it unlocks the next lesson!
`,

'sets-and-nested-data': `# 🎯 Sets & Nested Data — Removing duplicates, building castles

## 🟢 Sets — a list with no duplicates

A **set** is like a list, but it **automatically removes duplicates** and doesn't keep order.

\`\`\`python
numbers = [1, 2, 2, 3, 3, 3, 4]
unique = set(numbers)
print(unique)        # {1, 2, 3, 4}   (curly braces, no duplicates!)
\`\`\`

Sets use **curly braces** \`{ }\` — same shape as dicts, but with single values inside, not key:value pairs.

\`\`\`python
fruits = {"apple", "banana", "cherry"}
print("apple" in fruits)    # True
print("kiwi" in fruits)     # False
\`\`\`

The \`in\` check on a set is **lightning fast** — way faster than checking a list. That's the main reason coders use sets.

| Operation | List | Set |
|---|---|---|
| Keep duplicates? | yes | no |
| Keep order? | yes | no |
| Fast \`in\` check? | slow for big lists | super fast 🚀 |

---

## 🛠️ Sets: add, remove, math

\`\`\`python
s = {1, 2, 3}
s.add(4)              # {1, 2, 3, 4}
s.remove(2)           # {1, 3, 4}
\`\`\`

Sets also do **set math** — union, intersection, difference:

\`\`\`python
a = {1, 2, 3}
b = {3, 4, 5}
print(a | b)    # union — everything in either: {1, 2, 3, 4, 5}
print(a & b)    # intersection — in both: {3}
print(a - b)    # difference — in a but not b: {1, 2}
\`\`\`

Coding-class example: find the names that show up in *both* a list of "did homework" and "did the bonus."

---

## 🏰 Nested data — building bigger structures

The real power comes when you put lists, dicts, and sets **inside each other**.

### List of dicts (the most common!)

\`\`\`python
students = [
    {"name": "Sam",  "score": 85},
    {"name": "Lila", "score": 92},
    {"name": "Theo", "score": 71}
]
\`\`\`

Each item in the list is a dict. You loop and pluck values:

\`\`\`python
for s in students:
    print(s["name"], "got", s["score"])
\`\`\`

Output:
\`\`\`
Sam got 85
Lila got 92
Theo got 71
\`\`\`

> 🪆 **Read it as English:** "for each student in the students list, print their name and score." Nested data is just nouns and verbs.

### Dict of lists

\`\`\`python
classes = {
    "math":    ["Sam", "Lila"],
    "science": ["Theo", "Sam"]
}
print(classes["math"])      # ['Sam', 'Lila']
print(classes["math"][0])   # 'Sam'
\`\`\`

The double brackets read as: *"get the math list, then the first item in it."*

### Dict of dicts

\`\`\`python
scores = {
    "Sam":  {"math": 85, "science": 90},
    "Lila": {"math": 92, "science": 88},
}
print(scores["Sam"]["math"])    # 85
\`\`\`

---

## 🧠 Reading nested data — the key skill

The trick is to **read the brackets left to right** and ask yourself, *"after this step, what kind of thing am I holding?"*

For \`scores["Sam"]["math"]\`:

1. \`scores\` → a dict
2. \`scores["Sam"]\` → the dict \`{"math": 85, "science": 90}\`
3. \`scores["Sam"]["math"]\` → 85

Pause at each step. Identify what you have. Then take the next.

---

## 📋 What you'll do in this lesson

- 🟢 Make sets, add, remove, check membership.
- ➕ Use set math to combine and compare sets.
- 🏰 Build lists of dicts and read values out of them.
- 🚀 Final step: build a list of student records and report the top scorer. Solving it unlocks the next lesson!
`,

'tracing-and-debugging': `# 🔍 Tracing & Debugging — Reading code like a detective

## 🕵️ Programs go wrong. That's normal.

Every coder, from beginner to pro, writes code that doesn't work. **Most of programming is finding why your code is broken, not writing new code.** That skill is called **debugging**, and it has a secret weapon: **tracing**.

**Tracing** = walking through code one line at a time, in your head or on paper, and writing down what every variable holds at each step.

---

## 🪞 A trace example

\`\`\`python
x = 5
y = 10
x = x + y
y = x - y
x = x - y
print(x, y)
\`\`\`

What does this print? Don't run it — trace it.

| Line | x | y | Notes |
|---|---|---|---|
| \`x = 5\` | 5 | — | |
| \`y = 10\` | 5 | 10 | |
| \`x = x + y\` | 15 | 10 | (5 + 10) |
| \`y = x - y\` | 15 | 5  | (15 - 10) |
| \`x = x - y\` | 10 | 5  | (15 - 5) |

So it prints \`10 5\`. Look closely: \`x\` and \`y\` **swapped**! That's the classic "swap without a temporary variable" trick.

> 🧠 **Tracing rule:** write the variables across the top, walk down the lines, update one box at a time. It's slow at first, fast forever after.

---

## 🪤 Common bugs you'll meet

### 1. Off-by-one

\`\`\`python
for i in range(1, 10):
    print(i)
\`\`\`

How many lines? **9**, not 10. Because \`range(1, 10)\` stops *before* 10. This catches everyone. Trace the first and last value:

- First: \`i = 1\`
- Last: \`i = 9\`

So nine numbers print. If you wanted 10, use \`range(1, 11)\`.

### 2. \`=\` vs \`==\`

\`\`\`python
if score == 100:       # ✅ comparison
if score = 100:        # 💥 SyntaxError (assignment in an if)
\`\`\`

### 3. Indentation

\`\`\`python
if score > 50:
    print("Good")
print("done")    # always prints — outside the if
\`\`\`

If you wanted \`"done"\` to be inside the if, indent it. Wrong indentation changes meaning silently.

### 4. Forgetting to update the loop variable

\`\`\`python
i = 0
while i < 5:
    print("hi")
    # forgot: i += 1
\`\`\`

Infinite loop. Press Stop. Add the missing line.

### 5. Type confusion

\`\`\`python
age = "12"
print(age + 1)     # 💥 can't add int to str
\`\`\`

Convert first: \`int(age) + 1\`.

---

## 🖨️ The "print debugger"

When you're stuck, **add prints**. Lots of them.

\`\`\`python
def double_each(numbers):
    result = []
    for n in numbers:
        print("processing", n)        # 👀 debug print
        result.append(n * 2)
    print("result so far:", result)   # 👀 debug print
    return result
\`\`\`

Run it. Look at what actually happens versus what you *thought* would happen. The gap between those two is the bug.

Once it works, delete the debug prints.

> 🪛 **Print debugging isn't fancy, but it works.** Most pros use it for 80% of bug-hunting. Don't feel bad about it.

---

## 📋 What you'll do in this lesson

- 🪞 Trace short programs by hand and predict their output.
- 🔍 Find bugs in code that's *almost* right.
- 🖨️ Add print statements to figure out where things go wrong.
- 🚀 Final step: spot and fix a bug in a small function. Solving it unlocks the next lesson!

> 💡 The best programmers aren't the ones who never make mistakes. They're the ones who find their mistakes the fastest.
`,

'recursion': `# 🪞 Recursion — A function that calls itself

## 🪆 The Russian-doll idea

Imagine a Russian nesting doll. 🪆 You open the big one and find a smaller one inside. Open that — another smaller one. Keep going. Eventually you find the tiniest one, and there's no doll inside it.

**Recursion** is exactly like that. A function calls *itself* with a smaller input, and again with an even smaller one, until it reaches a **base case** — a simple version with no further calling.

---

## 🪜 Counting down — the easiest example

\`\`\`python
def countdown(n):
    if n == 0:                # base case
        print("Lift off! 🚀")
        return
    print(n)
    countdown(n - 1)          # recursive call — smaller!

countdown(3)
\`\`\`

Trace it:

1. \`countdown(3)\` → prints \`3\`, calls \`countdown(2)\`
2. \`countdown(2)\` → prints \`2\`, calls \`countdown(1)\`
3. \`countdown(1)\` → prints \`1\`, calls \`countdown(0)\`
4. \`countdown(0)\` → base case! Prints \`Lift off! 🚀\`, stops.

Output:
\`\`\`
3
2
1
Lift off! 🚀
\`\`\`

> 🛑 **The base case is everything.** Without it, the function calls itself forever and Python crashes with *RecursionError*. Always ask: *"how does this stop?"*

---

## 🎯 The 2-question test

Every recursive function should answer:

1. **What's the base case?** — the smallest, simplest input where I know the answer directly.
2. **How do I make the problem smaller?** — what version of the same problem with a smaller input do I solve, and how do I combine it with the current step?

---

## ➗ Factorial — the classic

The factorial of n (written \`n!\`) is \`n × (n-1) × (n-2) × ... × 1\`. So \`5! = 5 × 4 × 3 × 2 × 1 = 120\`.

**Base case:** \`0! = 1\` (by definition).
**Smaller problem:** \`n! = n × (n - 1)!\`.

\`\`\`python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(5))    # 120
\`\`\`

Trace \`factorial(3)\`:

| Call | Returns |
|---|---|
| \`factorial(3)\` | \`3 * factorial(2)\` |
| \`factorial(2)\` | \`2 * factorial(1)\` |
| \`factorial(1)\` | \`1 * factorial(0)\` |
| \`factorial(0)\` | \`1\` (base) |

Then it unwinds: \`1\` → \`1*1=1\` → \`2*1=2\` → \`3*2=6\`. So \`factorial(3) = 6\`. ✅

---

## 🔍 When to use recursion

Recursion is great when a problem **naturally splits** into a smaller version of itself.

| Problem | Smaller version |
|---|---|
| Sum of \`[1,2,3,4]\` | \`1 + sum_of([2,3,4])\` |
| Reverse of \`"abc"\` | \`reverse_of("bc") + "a"\` |
| Maze paths | "paths from here = paths after step left + paths after step right" |
| File folders | "files in this folder + files in each sub-folder" |

For simple counting or summing, loops are usually easier. Recursion shines when the problem has a *tree-shaped* structure.

---

## ⚠️ Common pitfalls

- 🛑 Forgetting the base case → infinite recursion → \`RecursionError\`.
- 📏 Going too deep → Python caps recursion at about 1000 levels by default.
- 🐢 Recursing where a loop would do → slower and harder to read.

---

## 📋 What you'll do in this lesson

- 🪆 Read recursive functions and trace them on paper.
- 🛑 Find the base case in unfamiliar problems.
- ✍️ Write recursive sum, factorial, and "reverse a string" functions.
- 🚀 Final step: write a recursive function that solves a small puzzle. Solving it unlocks the next lesson!
`,

'linear-search': `# 🔎 Linear Search — Looking through, one by one

## 📚 The "page-by-page" idea

You want to find your friend's name in a list of 100 students. With no clever tricks, the only way is to **look at each name in turn until you find it**. That's a **linear search** — also called *sequential search*.

\`\`\`python
def find(target, items):
    for item in items:
        if item == target:
            return True
    return False

print(find("Lila", ["Sam", "Theo", "Lila", "Mia"]))   # True
print(find("Max",  ["Sam", "Theo", "Lila", "Mia"]))   # False
\`\`\`

Read it: *"for each item, check if it matches. If yes, return True right away. If we get to the end with no match, return False."*

---

## 🎯 Returning the index, not just True/False

Often you want **where** the item is, not just whether it exists.

\`\`\`python
def index_of(target, items):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1                # not found
\`\`\`

\`\`\`python
print(index_of("Lila", ["Sam", "Theo", "Lila"]))    # 2
print(index_of("Max",  ["Sam", "Theo", "Lila"]))    # -1
\`\`\`

> 🧠 Returning \`-1\` for "not found" is a common convention. The user of your function checks \`if result == -1\` to know whether to handle the "not found" case.

---

## 🚪 \`in\` — Python's tiny linear search

You don't actually have to write linear search from scratch most of the time. Python's \`in\` keyword does it for you:

\`\`\`python
names = ["Sam", "Theo", "Lila"]
if "Lila" in names:
    print("Found Lila!")
\`\`\`

Behind the scenes, \`in\` is doing the same one-by-one check you wrote above.

---

## ⏱️ How fast (or slow) is it?

Linear search has a name for its speed: **O(n)** ("oh of n"). That means: if the list has \`n\` items, you might check up to \`n\` items.

| List size | Worst-case checks |
|---|---|
| 10        | 10 |
| 100       | 100 |
| 1,000     | 1,000 |
| 1,000,000 | 1,000,000 |

If the item is **at the end** (or missing), you check everything. If it's near the start, you finish early. **Average** case: about half the list.

For small lists this is instant. For huge ones (a million users in a database), it's too slow — and that's exactly why we'll meet **binary search** in a later lesson, which is dramatically faster.

---

## 🧪 Tweaks you'll often need

### Case-insensitive search

\`\`\`python
def find_ci(target, items):
    t = target.lower()
    for item in items:
        if item.lower() == t:
            return True
    return False
\`\`\`

So \`"lila"\`, \`"LILA"\`, and \`"Lila"\` all match.

### Find all matches

\`\`\`python
def find_all(target, items):
    result = []
    for i in range(len(items)):
        if items[i] == target:
            result.append(i)
    return result
\`\`\`

That returns a list of *every* position where \`target\` appears. Useful for counting.

---

## 📋 What you'll do in this lesson

- 🔎 Write a basic linear search.
- 🪜 Return the index instead of a boolean.
- 🔄 Make it case-insensitive.
- 📊 Find every match, not just the first.
- 🚀 Final step: count how many students passed a test. Solving it unlocks the next lesson!

> 💡 **When in doubt, use \`in\`.** Reserve writing your own search for when you need the *position* or a *custom rule*.
`,

'sorting-algorithms': `# 🔢 Sorting Algorithms — Putting things in order

## 🎴 Why we sort

Sorting is one of the most useful things computers do: order names alphabetically, rank scores from highest to lowest, line up dates from earliest to latest. There are **lots** of algorithms (recipes) to sort a list. We'll meet three of the classic ones.

But first: the **easy way** in Python.

\`\`\`python
nums = [4, 1, 3, 2, 5]
nums.sort()
print(nums)            # [1, 2, 3, 4, 5]
\`\`\`

Or to get a sorted **copy** without changing the original:

\`\`\`python
nums = [4, 1, 3, 2, 5]
print(sorted(nums))    # [1, 2, 3, 4, 5]
print(nums)            # [4, 1, 3, 2, 5]  (unchanged)
\`\`\`

So why learn the algorithms? Because:
1. They teach you how to *think* about ordering.
2. They build the foundation for understanding speed (Big-O).
3. They're a coder rite of passage. 🏆

---

## 🫧 Bubble Sort — the "swap-the-pair" recipe

**Idea:** walk through the list. If two next-door numbers are in the wrong order, swap them. Repeat until no swaps happen. Big numbers "bubble" to the right.

\`\`\`python
def bubble_sort(items):
    n = len(items)
    for i in range(n):
        for j in range(n - 1):
            if items[j] > items[j + 1]:
                items[j], items[j + 1] = items[j + 1], items[j]
    return items

print(bubble_sort([5, 2, 4, 1, 3]))    # [1, 2, 3, 4, 5]
\`\`\`

Trace one pass on \`[5, 2, 4, 1, 3]\`:

- Compare 5 & 2 → swap → \`[2, 5, 4, 1, 3]\`
- Compare 5 & 4 → swap → \`[2, 4, 5, 1, 3]\`
- Compare 5 & 1 → swap → \`[2, 4, 1, 5, 3]\`
- Compare 5 & 3 → swap → \`[2, 4, 1, 3, 5]\`

After one pass, the **biggest** has bubbled to the end. Repeat n times.

> 🫧 **Easy to understand, slow on big lists.** Bubble sort is everyone's first sort algorithm because it's the simplest.

---

## 🎯 Selection Sort — find the smallest, move it

**Idea:** find the smallest item, swap it to position 0. Then find the smallest *of the rest*, swap it to position 1. Repeat.

\`\`\`python
def selection_sort(items):
    n = len(items)
    for i in range(n):
        smallest = i
        for j in range(i + 1, n):
            if items[j] < items[smallest]:
                smallest = j
        items[i], items[smallest] = items[smallest], items[i]
    return items
\`\`\`

Trace on \`[5, 2, 4, 1, 3]\`:

| After round | List |
|---|---|
| 1 (smallest 1 → pos 0) | \`[1, 2, 4, 5, 3]\` |
| 2 (smallest 2 → pos 1) | \`[1, 2, 4, 5, 3]\` |
| 3 (smallest 3 → pos 2) | \`[1, 2, 3, 5, 4]\` |
| 4 (smallest 4 → pos 3) | \`[1, 2, 3, 4, 5]\` |

---

## ✋ Insertion Sort — the "card-player" recipe

**Idea:** how you sort cards in your hand. Take one card at a time and insert it into the correct spot among the already-sorted cards on the left.

\`\`\`python
def insertion_sort(items):
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = current
    return items
\`\`\`

Insertion sort is the **fastest** of the three for almost-sorted lists.

---

## ⏱️ How they compare

| Sort | Speed (rough) | Easy to read? |
|---|---|---|
| Bubble | slow (n²) | very easy |
| Selection | slow (n²) | easy |
| Insertion | sometimes fast (n² worst, near-n best) | medium |
| Python's \`.sort()\` | fast (n log n) | not for kids — uses *Timsort* |

For a list of 1,000 numbers, bubble sort does **a million** comparisons. Python's built-in does about **10,000**. That's why pros use the built-in.

---

## 📋 What you'll do in this lesson

- 🫧 Run a bubble sort and watch it work.
- 🎯 Implement selection sort.
- ✋ Implement insertion sort.
- ⚖️ Compare them on small lists you make yourself.
- 🚀 Final step: pick the right algorithm for a "nearly-sorted" list. Solving it unlocks the next lesson!
`,

'binary-search-big-o': `# 🪜 Binary Search & Big-O — How fast is your code?

## 📖 The dictionary trick

When you look up a word in a paper dictionary, you don't read every page. You **open near the middle**, decide if your word is before or after, and **throw away half the dictionary**. Then you do it again. And again.

That's **binary search**. Each step throws away half. It's *staggeringly* fast — but it only works on **already-sorted** data.

\`\`\`python
def binary_search(target, items):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
\`\`\`

\`\`\`python
print(binary_search(7, [1, 3, 5, 7, 9, 11, 13]))    # 3
print(binary_search(4, [1, 3, 5, 7, 9, 11, 13]))    # -1
\`\`\`

---

## 🪞 Trace it

Finding \`7\` in \`[1, 3, 5, 7, 9, 11, 13]\`:

| Step | low | high | mid | items[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 7 | found! return 3 |

One step. ⚡

Finding \`11\`:

| Step | low | high | mid | items[mid] | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 3 | 7  | 7 < 11 → low = 4 |
| 2 | 4 | 6 | 5 | 11 | found! return 5 |

Two steps for a list of 7.

---

## 🚀 Why it's so much faster

How many steps for a list of size \`n\`?

| n         | Linear search (worst) | Binary search (worst) |
|---|---|---|
| 10        | 10  | 4  |
| 100       | 100 | 7  |
| 1,000     | 1,000 | 10 |
| 1,000,000 | 1,000,000 | **20** 😲 |

A million items in 20 steps! Each step **halves** the remaining list. That growth rate is called **logarithmic** — written **O(log n)**.

---

## 📏 Big-O — the speed labels

**Big-O** is a way coders describe how an algorithm's speed grows when the data gets bigger. You don't measure seconds (those depend on the computer). You measure **how many operations**.

| Big-O | Name | Example | Fast on big data? |
|---|---|---|---|
| O(1) | constant | dict lookup, list index | ✅ best |
| O(log n) | logarithmic | binary search | ✅ great |
| O(n) | linear | linear search, sum a list | 🙂 ok |
| O(n²) | quadratic | bubble/selection/insertion sort | 😬 slow |
| O(2ⁿ) | exponential | tries every combo | 💀 terrible |

The lower in the table, the slower it gets as \`n\` grows. Coders love O(1) and O(log n). They tolerate O(n). They avoid O(n²) on big data. They never write O(2ⁿ) unless they have to.

---

## 🌸 Why this matters

Imagine a phone app that searches through your contacts.

- Linear search on 1,000 contacts: ~1,000 checks. Feels instant. ✅
- Linear search on 1,000,000 contacts: 1,000,000 checks. Sluggish.
- Binary search on 1,000,000 sorted contacts: 20 checks. Instant. ✨

That's why apps like Spotify, Google, and your phone keep data sorted in clever ways — so they can binary-search instead of scanning.

---

## ⚠️ The catch

Binary search **needs sorted data**. If your list is unsorted, you have to:

1. Sort it first (which itself takes O(n log n) time).
2. OR fall back to a linear scan.

For data you search **many times** but **change rarely**, the up-front sort is totally worth it.

---

## 📋 What you'll do in this lesson

- 🪜 Trace binary search on small sorted lists.
- ✍️ Implement binary search yourself.
- 📏 Label algorithms with the right Big-O.
- 🤔 Decide when linear vs binary is the right tool.
- 🚀 Final step: write a search that figures out at runtime whether to scan or binary-search. Solving it unlocks the next lesson!
`,

'stacks': `# 🥞 Stacks (LIFO) — Pancake-stack data

## 🥞 The pancake-stack idea

Picture a stack of pancakes. 🥞 You can only do two things:

- **Push** a new pancake on top.
- **Pop** the top pancake off.

You **can't** grab one from the middle. The only one you can touch is the top.

That's a **stack** — and it has a fancy nickname: **LIFO**, *Last In, First Out*. Whatever you pushed in **last** is the **first** thing to come out.

---

## 📦 In Python — a list does the job

Python doesn't have a special "stack" type because a list is already perfect for it:

| Operation | Stack term | Python list method |
|---|---|---|
| Push | put on top | \`.append(x)\` |
| Pop | take off top | \`.pop()\` |
| Peek | look but don't take | \`stack[-1]\` |
| Is empty? | nothing left? | \`len(stack) == 0\` |

\`\`\`python
stack = []

stack.append("🥞")     # push
stack.append("🥬")
stack.append("🧀")

print(stack)           # ['🥞', '🥬', '🧀']
print(stack[-1])       # '🧀'   (peek)

top = stack.pop()      # pop
print(top)             # '🧀'
print(stack)           # ['🥞', '🥬']
\`\`\`

LIFO in action: the cheese (added last) came off first.

---

## 🪞 Real-life stacks

Stacks are *everywhere* in computing:

- ⏪ **Undo** in your text editor. Every action gets pushed. Hit Ctrl+Z and the top one pops.
- 🌐 The **Back button** in your browser. Each page push'd; Back pops.
- ⚙️ The **call stack** — every function call you make is a push, every \`return\` is a pop. That's how Python remembers where to go after a function ends.

---

## 🧩 Solving a real puzzle — balanced brackets

A classic stack problem: are the brackets in this string balanced?

- \`"(())"\` ✅
- \`"((())"\` ❌
- \`"()(())"\` ✅
- \`")("\` ❌

**Algorithm:** push every \`(\`. Every time you see \`)\`, pop a \`(\`. If you try to pop when the stack is empty, you have unbalanced brackets. If at the end the stack still has stuff, also unbalanced.

\`\`\`python
def balanced(s):
    stack = []
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif ch == ")":
            if len(stack) == 0:
                return False
            stack.pop()
    return len(stack) == 0

print(balanced("(())"))      # True
print(balanced("((())"))     # False
print(balanced(")("))        # False
\`\`\`

> 🪄 **Why a stack solves this:** the **last** unmatched \`(\` is always the one a new \`)\` should match. That's literally what a stack remembers.

---

## ⚠️ Pop from empty = crash

If you call \`.pop()\` on an empty list, Python raises \`IndexError\`. Always check \`len(stack) > 0\` first when you're not sure.

---

## ⏱️ Speed

Push and pop on a Python list are both **O(1)** — instant, regardless of stack size. That's why lists are excellent stacks.

---

## 📋 What you'll do in this lesson

- 🥞 Build a stack from a Python list.
- ⏯️ Push, pop, peek.
- 🧩 Use a stack to check balanced brackets.
- ↩️ Implement a simple "undo" simulator.
- 🚀 Final step: reverse a string using only stack operations. Solving it unlocks the next lesson!
`,

'queues': `# 🚂 Queues (FIFO) — Lining up in order

## 🚏 The "first in line" idea

When you queue at a shop, the person at the **front** gets served first. New people go to the **back**. You don't push to the front (that'd be rude!).

A **queue** in code works the same way. Its nickname is **FIFO** — *First In, First Out*. The first thing you put in is the first thing to come out.

---

## 🔄 Stack vs Queue side-by-side

| | Stack (LIFO) 🥞 | Queue (FIFO) 🚂 |
|---|---|---|
| Add to | top | back |
| Take from | top | front |
| Real-life example | undo history | print jobs |
| The newest is… | first out | last out |

---

## 🐢 A list as a queue (slow)

You could use a Python list:

\`\`\`python
queue = []
queue.append("A")        # enqueue (add to back)
queue.append("B")
queue.append("C")
front = queue.pop(0)     # dequeue (remove from front)
print(front)             # A
print(queue)             # ['B', 'C']
\`\`\`

It works, but \`.pop(0)\` is **slow** — Python has to shift every other item left by one. On a big queue, that's bad.

---

## 🐇 \`deque\` — the proper queue

Python ships with a built-in tool for this in the \`collections\` module called \`deque\` (pronounced "deck"). It's a queue that's **fast** on both ends.

\`\`\`python
from collections import deque

queue = deque()
queue.append("A")            # enqueue (add to back)
queue.append("B")
queue.append("C")

front = queue.popleft()      # dequeue (remove from front) — fast!
print(front)                 # A
print(queue)                 # deque(['B', 'C'])
\`\`\`

| Operation | List speed | deque speed |
|---|---|---|
| add to back | fast | fast |
| remove from front | **slow** 🐢 | **fast** 🐇 |

If you're doing real queue work, use \`deque\`.

---

## 🪞 Real-life queues

Queues show up everywhere:

- 🖨️ **Print queue** — pages waiting to print, oldest first.
- 🎫 **Customer support** — first ticket in, first answered.
- 🎮 **Game animation** — frames drawn in the order they arrive.
- 🧮 **Algorithms** — searching a maze level-by-level uses a queue.

---

## 🧠 The "hot potato" puzzle

A famous queue puzzle: kids stand in a circle and pass a potato. Every \`n\` passes, the kid holding it is **out**. Last one standing wins.

You can simulate this with a queue:

\`\`\`python
from collections import deque

def hot_potato(names, n):
    queue = deque(names)
    while len(queue) > 1:
        for _ in range(n):
            queue.append(queue.popleft())   # pass the potato
        out = queue.popleft()
        print(out, "is out 🥔")
    return queue[0]

winner = hot_potato(["Sam", "Lila", "Theo", "Mia"], 3)
print("Winner:", winner)
\`\`\`

Each "pass" takes the front kid and moves them to the back. After \`n\` passes, the new front kid is eliminated.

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

- 🚏 Build a queue with \`deque\`.
- ⏯️ Enqueue (add to back) and dequeue (take from front).
- 🪞 Simulate a print queue or a checkout line.
- 🥔 Solve the "hot potato" puzzle.
- 🚀 Final step: build a small "ticket processor" that handles items in order. Finishing it completes Module 12 — congratulations, you've reached the end of the Python adventures! 🏆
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
console.log(`\nUpdated ${updated} lesson(s), ${unchanged} unchanged. Re-run \`npm run import-courses\` to push to WP.`);
