#!/usr/bin/env node
/**
 * Adds a short `coachTip` field to every lesson — the message KoalaBot
 * delivers in the speech bubble above the code editor. Tip rule:
 * ≤ 5 short lines, friendly tone, 1 key takeaway from the lesson.
 *
 * Lesson slugs mirror across the three courses, so most tips are language-
 * agnostic. Where a concept's name differs (e.g. lists/arrays), language-
 * specific overrides kick in.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEEDS = join(__dirname, '..', 'applity', 'seeds', 'courses');

// Generic per-slug tips — natural flowing sentences, no forced line breaks.
// Length varies by topic; aim is one or two short paragraphs at most.
const GENERIC = {
  'output-and-expressions':
    "This lesson is all about showing things on the screen 🖨️. Words go in quotes, numbers don't — and the computer does maths too. Try `2 + 3` and see!",
  'variables-and-assignment':
    "A variable is a labelled box 📦. Remember: `=` means *put this in the box*, NOT *is equal to*. Pick names that explain what they hold (`score`, not `x`).",
  'strings-and-fstrings':
    "Strings are just text in quotes 🧵. You can glue them together, repeat them, or drop variables straight inside with template strings.",
  'if-else':
    "Time to teach your code to choose 🛤️. `if` runs only when the question is true; `else` covers the rest. Watch out — `=` assigns, `==`/`===` compares.",
  'booleans-and-comparisons':
    "Booleans have just two values: `true` and `false` ✅. Every comparison gives you one, and `!` flips it. Keep them lowercase!",
  'for-and-range':
    "Stop copy-pasting 🔁. A `for` loop repeats your code as many times as you want. Counting usually starts at 0 — that's totally normal in code.",
  'accumulators':
    "The accumulator pattern 🛒: start a `total` at 0, then add to it inside a loop. Start at 1 instead if you're multiplying. It's everywhere in coding.",
  'types-and-conversion':
    "Every value has a type 🏷️. `5` is a number; `\"5\"` is text — totally different! Use the converter functions when you need to switch between them.",
  'operators-in-depth':
    "Order of operations matters 📐: brackets first, then powers, then `* / %`, then `+ -`. When in doubt, add brackets — clarity beats cleverness.",
  'elif-and-nesting':
    "More than two roads? Stack `else if` (or `elif`) like a ladder 🪜. Check the strictest condition first — the first true branch wins, the rest are skipped.",
  'boolean-logic':
    "Glue conditions together 🔗 with `and`/`&&` (both true) and `or`/`||` (at least one). `not`/`!` flips a boolean. Brackets help when you mix them.",
  'while-loops':
    "`while` repeats until a condition becomes false 🔄. Every loop needs **start → check → change** — forget the change and you'll get an infinite loop! 💥",
  'break-continue-flags':
    "`break` jumps out of a loop entirely 🛑; `continue` skips to the next round. Use a boolean *flag* to remember if you found what you were looking for.",
  'nested-loops':
    "A loop inside a loop = grids 🪆. Outer picks rows, inner picks columns. Use different counter names (`i` outer, `j` inner) to avoid silly bugs.",
  'defining-and-calling':
    "Build your own commands with `function` 🧰. Parameters are inputs; `return` sends a value back. A good function does ONE thing well.",
  'scope-defaults-composition':
    "Variables inside a function stay there 🏠 — use `return` to ship them out. Small functions calling smaller functions = clean, Lego-style code.",
  'indexing-and-slicing':
    "Letters in a string have positions called *indexes* 🔢 — and counting starts at **0**. Slicing grabs a chunk: start, up to (but not including) end.",
  'string-methods':
    "Strings come with built-in tricks 🪄: change case, trim spaces, replace, split, join. They return *new* strings — remember to save the result!",
  'looping-over-strings':
    "A string is a sequence — loop through it letter by letter 🔁. Great for counting vowels, building new strings, or filtering characters.",
  'lists':
    "One variable, many values = a list 📋. Indexes start at 0, you can add and remove items, and you can loop through them all.",
  'tuples-and-dictionaries':
    "Two organising tools 🗂️: small fixed pairs (unpack with destructuring) and *dictionaries* with labelled keys. Real-world data lives here.",
  'sets-and-nested-data':
    "Sets remove duplicates automatically and check *is this in?* really fast 🟢. Nested data is just lists of dicts, dicts of lists — read it left to right.",
  'tracing-and-debugging':
    "Bugs are normal — every coder gets them 🔍. Trace by hand, print *everything*, watch for `=` vs `==`/`===` and off-by-one. Finding bugs fast IS real coding skill.",
  'recursion':
    "A function that calls itself = recursion 🪆. Two questions: what's the **base case**, and what's the smaller problem? No base case → infinite loop. 💥",
  'linear-search':
    "Look at every item until you find it — that's *linear search* 🔎. Return the index, or `-1` if missing. Fine for small lists; we'll do better soon.",
  'sorting-algorithms':
    "Sorting puts things in order 🔢. Bubble, selection, insertion — all simple, all slow on big lists. Real coders use the built-in; you're learning *why*.",
  'binary-search-big-o':
    "Binary search halves the list each step 🪜 — 20 steps for a million items! It needs *sorted* data. Meet **Big-O**: how speed grows as data gets bigger.",
  'stacks':
    "Stacks = pancakes 🥞. **L**ast **I**n, **F**irst **O**ut. Push on top, pop from top. Great for undo, browser back, and the function call stack.",
  'queues':
    "Queues = lining up at the shop 🚂. **F**irst **I**n, **F**irst **O**ut. Enqueue at the back, dequeue from the front. Last lesson — you made it! 🏆",
};

// Language-specific overrides where naming differs.
const OVERRIDES = {
  'js-zero-to-algorithms.json': {
    'lists':
      "Arrays are one variable holding many values 📋. Indexes start at 0; `.push` adds to the end, `.pop` removes. Loop with `for (const x of arr)`.",
    'tuples-and-dictionaries':
      "Two tools 🗂️: small fixed pairs (destructure with `[a, b] = pair`) and *objects* `{ name: \"Sam\" }`. Use `??` for a default when a key is missing.",
    'elif-and-nesting':
      "More than two roads? Stack `else if` 🪜. Check the strictest condition first — the first true branch wins, the rest are skipped.",
  },
  'php-zero-to-algorithms.json': {
    'lists':
      "Arrays are one variable holding many values 📋. `$arr[] = $x;` adds, `array_pop` removes, `foreach` loops, `count($arr)` measures.",
    'tuples-and-dictionaries':
      "Two tools 🗂️: small indexed arrays (destructure with `[$a, $b] = $pair`) and *associative arrays* with `=>` keys. Use `??` for a default.",
    'sets-and-nested-data':
      "PHP has no Set type — use `array_unique` or an associative array (keys are unique) 🟢. Nested data is arrays of arrays; read it left to right.",
  },
  'python-adventures-kids.json': {
    // generics already match Python; nothing to override
  },
};

const FILES = [
  'python-adventures-kids.json',
  'js-zero-to-algorithms.json',
  'php-zero-to-algorithms.json',
];

for (const filename of FILES) {
  const path = join(SEEDS, filename);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  let updated = 0;
  let missing = 0;
  for (const mod of data.modules) {
    for (const lesson of mod.lessons) {
      const override = OVERRIDES[filename]?.[lesson.slug];
      const tip = override ?? GENERIC[lesson.slug];
      if (tip) {
        lesson.coachTip = tip;
        updated++;
      } else {
        console.warn(`  ⚠️  no coachTip for ${filename} / ${lesson.slug}`);
        missing++;
      }
    }
  }
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
  console.log(`✏️  ${filename}: ${updated} lessons updated${missing ? `, ${missing} missing` : ''}`);
}
