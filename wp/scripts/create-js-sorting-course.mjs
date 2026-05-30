#!/usr/bin/env node
/**
 * Generate the "JavaScript: Sorting Algorithms" course JSON.
 *
 * Mirrors the Python sorting course: 6 modules × 3 lessons (3–4 steps each)
 * = hands-on JS steps that walk a kid from "why sort at all?" to writing each
 * classic algorithm and appreciating *why* the fast ones are fast.
 *
 * Run:   node wp/scripts/create-js-sorting-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'js-sorting-algorithms.json');

// XP curve — small "look and run" steps stay cheap; the write-the-algorithm
// steps near the end of every lesson are top-tier (8–10).
const xpFor = (sortOrder, total) => {
  const pos = sortOrder / total;
  if (pos <= 0.25) return 2;
  if (pos <= 0.5)  return 4;
  if (pos <= 0.75) return 6;
  if (pos < 1)     return 8;
  return 10;
};

const step = (sortOrder, total, title, instructions, starterCode, expectedOutput, hint = null) => ({
  title, instructions, starterCode, expectedOutput,
  hint, codeCheck: null,
  xp: xpFor(sortOrder, total),
  sortOrder,
});

const lesson = (slug, title, content, coachTip, steps) => ({
  slug, title, content, starterCode: null, sortOrder: 0, // sortOrder is set below
  coachTip,
  steps,
});

const module_ = (slug, title, description, lessons) => ({
  slug, title, description, sortOrder: 0,
  lessons: lessons.map((l, i) => ({ ...l, sortOrder: i + 1 })),
  challenges: [],
});

// ────────────────────────────────────────────────────────────────────
// Module 1 — Why Sort?
// ────────────────────────────────────────────────────────────────────

const m1l1 = lesson(
  'sorting-in-real-life',
  'Sorting in real life',
  `# 📦 Sorting in real life

## 🌟 Why bother?

Imagine your music app showed songs in a random order. Or your phone listed contacts not by name but by who-knows-what. You'd never find anything! 🤯

**Sorting** is just putting things in order — alphabetical, numerical, biggest first, smallest first. Once a list is in order, you can scan it, find things, count things, and **make sense** of it.

In this lesson we'll just *look* at sorted vs unsorted data and meet JavaScript's quickest sort tool: \`.sort()\`.
`,
  "Sorting puts things in order so you can find stuff fast 🔎. We're warming up — soon you'll write the algorithms yourself!",
  [
    step(1, 4, 'A messy shopping list',
      "Run this — see how scattered the items look.",
      `const items = ["milk", "apples", "bread", "cheese", "biscuits"];\nconsole.log(JSON.stringify(items));\n`,
      `["milk","apples","bread","cheese","biscuits"]`),
    step(2, 4, 'Sort the list alphabetically',
      "Call `items.sort()` to put them in alphabetical order, then print with `JSON.stringify`.",
      `const items = ["milk", "apples", "bread", "cheese", "biscuits"];\n// call items.sort() then console.log(JSON.stringify(items))\n`,
      `["apples","biscuits","bread","cheese","milk"]`),
    step(3, 4, 'Sort numbers',
      "⚠️ JS's default sort is *alphabetical*, even on numbers! Pass a compare function `(a, b) => a - b` to sort smallest → biggest.",
      `const nums = [5, 2, 8, 1, 9, 3];\n// nums.sort((a, b) => a - b);  then print as JSON.stringify\n`,
      `[1,2,3,5,8,9]`),
    step(4, 4, 'Biggest first',
      "Flip the compare to `(a, b) => b - a` for descending order.",
      `const nums = [5, 2, 8, 1, 9, 3];\n// sort biggest-first then print\n`,
      `[9,8,5,3,2,1]`),
  ]
);

const m1l2 = lesson(
  'python-sort-tools',
  "JavaScript's sort tools",
  `# 🪄 JavaScript's sort tools

JS gives you a few ways to sort, plus tricks to sort by anything you like.

| Tool | What it does |
|---|---|
| \`arr.sort(cmp)\` | sorts in place (changes the original) and returns it |
| \`[...arr].sort(cmp)\` | spread first to keep the original untouched |
| \`arr.sort((a, b) => f(a) - f(b))\` | sort by anything — length, age, etc |

Use \`.sort()\` when you're done with the original. Spread (\`[...arr]\`) when you want to keep both.

⚠️ Without a compare function, JS sorts as strings — \`[10, 2, 1].sort()\` gives \`[1, 10, 2]\`! Always pass \`(a, b) => a - b\` for numbers.
`,
  "Two flavours of sort 🧊: `.sort()` changes the array, `[...arr].sort()` gives you a copy. Pass a compare function to sort by *anything* you like.",
  [
    step(1, 4, 'Spread to keep the original',
      "Print the original first, then the sorted copy. Notice the original doesn't change.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst sortedNums = [...nums].sort((a, b) => a - b);\n// print nums on one line, sortedNums on the next (use JSON.stringify)\n`,
      `[5,2,8,1,9,3]\n[1,2,3,5,8,9]`),
    step(2, 4, 'Sort by length',
      "Pass `(a, b) => a.length - b.length` to sort the words by length instead of alphabetically.",
      `const words = ["sun", "octopus", "cat", "tomato"];\n// sort by length, then print as JSON.stringify\n`,
      `["sun","cat","tomato","octopus"]`),
    step(3, 4, 'Sort pairs by the second item',
      "Each item is a `[name, age]` pair. Sort by age (the index-1 item).",
      `const people = [["Sam", 12], ["Lila", 9], ["Theo", 15]];\n// sort by p[1], then print as JSON.stringify\n// Tip: (a, b) => a[1] - b[1]\n`,
      `[["Lila",9],["Sam",12],["Theo",15]]`),
    step(4, 4, 'Reverse-sort the same pairs',
      "Same compare trick, but flip it to `b[1] - a[1]` for oldest first.",
      `const people = [["Sam", 12], ["Lila", 9], ["Theo", 15]];\n// sort by age, oldest first, then print as JSON.stringify\n`,
      `[["Theo",15],["Sam",12],["Lila",9]]`),
  ]
);

const m1l3 = lesson(
  'why-learn-algorithms',
  'Why learn the algorithms?',
  `# 🧠 Why learn the algorithms?

JavaScript already sorts perfectly. So why bother building the algorithms ourselves?

- 🏗️ **They teach you how to think.** Algorithm = recipe. Coding is just writing recipes.
- 🪜 **They show how computers really work.** Every fast app uses these ideas.
- 🏆 **They're a coder rite of passage.** Job interviews still ask about them.

In the next 5 modules you'll write **bubble**, **selection**, **insertion**, **merge** and **quick** sort with your own hands. By the end you'll *get* why "fast" really matters when there are a million items to sort.
`,
  "JS sorts for us 🪄 — but soon YOU'LL write each algorithm yourself. It's a coder rite of passage!",
  [
    step(1, 3, 'A 100-number sort',
      "Run this. JS sorts 100 numbers in a blink — even though we have no idea HOW.",
      `const nums = [];\nfor (let i = 100; i >= 1; i--) nums.push(i);   // 100 down to 1\nnums.sort((a, b) => a - b);\nconsole.log(JSON.stringify(nums.slice(0, 5)), "...", JSON.stringify(nums.slice(-5)));\n`,
      `[1,2,3,4,5] ... [96,97,98,99,100]`),
    step(2, 3, 'A 1000-number sort',
      "Same trick with 1000 numbers. Still instant.",
      `const nums = [];\nfor (let i = 1000; i >= 1; i--) nums.push(i);\nnums.sort((a, b) => a - b);\nconsole.log(nums.length, "sorted; first:", nums[0], "last:", nums[nums.length - 1]);\n`,
      `1000 sorted; first: 1 last: 1000`),
    step(3, 3, 'Preview: how many comparisons?',
      "Bubble sort on n items uses roughly n×n comparisons. For 1000 items that's a million! Quick sort uses only ~10,000. Print the difference.",
      `const n = 1000;\nconst bubble = n * n;\nconst quick = n * 10;             // rough O(n log n) ≈ n × log2(n)\nconsole.log(bubble, "vs", quick);\n`,
      `1000000 vs 10000`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 2 — Bubble Sort
// ────────────────────────────────────────────────────────────────────

const m2l1 = lesson(
  'compare-and-swap',
  'Compare and swap',
  `# 🫧 Compare and swap

Bubble sort is built from **one tiny rule**: if two next-door numbers are in the wrong order, swap them.

So first we need two superpowers:
- ⚖️ Compare two values
- 🔄 Swap two values

We'll meet both in this lesson, then put them together in the next.
`,
  "Bubble sort is built from one rule: compare two neighbours, swap if they're out of order 🫧. First let's learn the compare and the swap.",
  [
    step(1, 4, 'Which is bigger?',
      "Print whether `a > b`. This is the question bubble sort asks at every step.",
      `let a = 5;\nlet b = 2;\n// console.log whether a > b\n`,
      `true`),
    step(2, 4, 'Swap with a temp variable',
      "To swap two values the classic way you need a temporary holder. Use `let temp = a;`, then `a = b;`, then `b = temp;`.",
      `let a = 5;\nlet b = 2;\n// swap a and b using a temp variable, then console.log(a, b)\n`,
      `2 5`),
    step(3, 4, "JavaScript's magic swap",
      "JS has a beautiful one-liner using array destructuring: `[a, b] = [b, a];`. Try it.",
      `let a = 5;\nlet b = 2;\n// do the one-line swap, then console.log(a, b)\n`,
      `2 5`),
    step(4, 4, 'Swap two array items',
      "Same trick works on array positions: `[nums[0], nums[1]] = [nums[1], nums[0]];`.",
      `const nums = [9, 4, 7];\n// swap the first two items, then console.log(JSON.stringify(nums))\n`,
      `[4,9,7]`),
  ]
);

const m2l2 = lesson(
  'one-pass-bubble',
  'One pass through the list',
  `# 🚶 One pass through the list

Time to walk through the array. We'll compare every neighbour pair and swap the out-of-order ones.

After **one full pass** something cool happens: the **biggest number ends up at the very end**, like a big bubble rising to the top. After another pass, the second-biggest settles. And so on.

This lesson does one pass and then notices what one pass *doesn't* do.
`,
  "One pass through the list bubbles the biggest number to the end 🎈. But it takes more than one pass to sort everything — let's see why.",
  [
    step(1, 4, 'Just the first pair',
      "Compare `nums[0]` and `nums[1]`. If out of order, swap. Print the array.",
      `const nums = [3, 1, 4, 2];\nif (nums[0] > nums[1]) {\n  [nums[0], nums[1]] = [nums[1], nums[0]];\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,3,4,2]`),
    step(2, 4, 'Walk every pair',
      "Loop `i` from 0 up to (but not including) `nums.length - 1` and swap each out-of-order pair. The biggest should land at the end.",
      `const nums = [3, 1, 4, 2];\nfor (let i = 0; i < nums.length - 1; i++) {\n  if (nums[i] > nums[i + 1]) {\n    [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n  }\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,3,2,4]`),
    step(3, 4, 'Is the list sorted yet?',
      "Look at the previous output: `[1,3,2,4]`. The biggest (4) is in place, but the 3 and 2 are still in the wrong order. One pass isn't enough!",
      `const arr = [1, 3, 2, 4];\nconst sorted = [...arr].sort((a, b) => a - b);\nconsole.log("After one pass:", JSON.stringify(arr));\nconsole.log("Sorted?", JSON.stringify(arr) === JSON.stringify(sorted));\n`,
      `After one pass: [1,3,2,4]\nSorted? false`),
    step(4, 4, 'Two passes',
      "Run two passes back-to-back. Print after each pass.",
      `const nums = [3, 1, 4, 2];\nfor (let pass = 0; pass < 2; pass++) {           // two passes\n  for (let i = 0; i < nums.length - 1; i++) {\n    if (nums[i] > nums[i + 1]) {\n      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n    }\n  }\n  console.log(JSON.stringify(nums));\n}\n`,
      `[1,3,2,4]\n[1,2,3,4]`),
  ]
);

const m2l3 = lesson(
  'bubble-sort-full',
  'The full bubble sort',
  `# 🏗️ Build the full bubble sort

Two passes weren't enough for a 4-item list. In general, **n items** can take up to **n passes** to fully settle. So the trick is: wrap the inner loop in an outer loop that runs that many times.

Then we bundle it into a function and call it a real algorithm. Finally we add a tiny optimisation: if no swaps happened in a pass, the list is already sorted — we can stop early. 🚀
`,
  "The full bubble sort = outer loop × inner loop ⚙️. Then wrap in a function. Bonus: an 'early-exit' flag lets it skip work when the list is already sorted!",
  [
    step(1, 4, 'Many passes — fully sorted',
      "Wrap the inner loop in an outer loop that runs `nums.length` times.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst n = nums.length;\nfor (let pass = 0; pass < n; pass++) {\n  for (let i = 0; i < n - 1; i++) {\n    if (nums[i] > nums[i + 1]) {\n      [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n    }\n  }\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,3,5,8,9]`),
    step(2, 4, 'Wrap it in a function',
      "Move the algorithm into `bubbleSort(nums)` and return the sorted array. Then call it.",
      `function bubbleSort(nums) {\n  const n = nums.length;\n  for (let pass = 0; pass < n; pass++) {\n    for (let i = 0; i < n - 1; i++) {\n      if (nums[i] > nums[i + 1]) {\n        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n      }\n    }\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(bubbleSort([7, 3, 1, 5, 2])));\n`,
      `[1,2,3,5,7]`),
    step(3, 4, 'Try it on another list',
      "Reuse the function with a different array.",
      `function bubbleSort(nums) {\n  const n = nums.length;\n  for (let pass = 0; pass < n; pass++) {\n    for (let i = 0; i < n - 1; i++) {\n      if (nums[i] > nums[i + 1]) {\n        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n      }\n    }\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(bubbleSort([4, 1, 9, 6, 2, 8, 5, 3, 7])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
    step(4, 4, 'Smart bubble sort with early exit',
      "Add a `swapped` flag. If a pass made no swaps, the list is already sorted — `break` out early.",
      `function bubbleSort(nums) {\n  const n = nums.length;\n  for (let pass = 0; pass < n; pass++) {\n    let swapped = false;\n    for (let i = 0; i < n - 1; i++) {\n      if (nums[i] > nums[i + 1]) {\n        [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(bubbleSort([1, 2, 3, 4, 5])));   // already sorted — only one pass!\n`,
      `[1,2,3,4,5]`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 3 — Selection Sort
// ────────────────────────────────────────────────────────────────────

const m3l1 = lesson(
  'find-the-smallest',
  'Find the smallest',
  `# 🎯 Find the smallest

Selection sort relies on one move: **find the smallest** and bring it to the front. So before we sort anything, let's learn how to *find* it.

JavaScript has \`Math.min(...arr)\` built in. But the algorithm needs to do it manually, because that's how real algorithms work under the hood — and because once we know the **position** of the smallest, we can swap it.
`,
  "Selection sort starts with finding the smallest 🎯. JS has `Math.min`, but we'll also do it by hand because the algorithm needs the INDEX, not just the value.",
  [
    step(1, 4, 'Use Math.min',
      "Print the smallest number in the array using `Math.min(...nums)`.",
      `const nums = [5, 2, 8, 1, 9, 3];\n// print the smallest\n`,
      `1`),
    step(2, 4, 'Find its position',
      "Use `nums.indexOf(...)` to print *where* the smallest is.",
      `const nums = [5, 2, 8, 1, 9, 3];\n// print the index of the smallest (use indexOf + Math.min)\n`,
      `3`),
    step(3, 4, 'Find smallest by hand',
      "Real algorithms don't use built-ins. Loop and track the smallest position yourself.",
      `const nums = [5, 2, 8, 1, 9, 3];\nlet smallestPos = 0;\nfor (let i = 1; i < nums.length; i++) {\n  if (nums[i] < nums[smallestPos]) {\n    smallestPos = i;\n  }\n}\nconsole.log(smallestPos);\n`,
      `3`),
    step(4, 4, 'Find smallest in a section',
      "Start at index 2 instead of 0 — find the smallest of what's left from there.",
      `const nums = [1, 2, 8, 5, 9, 3];\nconst start = 2;\nlet smallestPos = start;\nfor (let i = start + 1; i < nums.length; i++) {\n  if (nums[i] < nums[smallestPos]) {\n    smallestPos = i;\n  }\n}\nconsole.log(smallestPos);\n`,
      `5`),
  ]
);

const m3l2 = lesson(
  'move-and-repeat',
  'Move and repeat',
  `# 🔁 Move and repeat

Now we put it together. Round 1: find the smallest, swap it to position 0. Round 2: find the smallest of what's *left* (from position 1 onwards), swap it to position 1. Round 3: ... and so on.

After n rounds the list is sorted!
`,
  "Find the smallest, swap it to the front, then repeat for the rest 🔁. After n rounds, the list is sorted.",
  [
    step(1, 4, 'Round 1: smallest to position 0',
      "Find smallest, swap with index 0, print.",
      `const nums = [5, 2, 8, 1, 9, 3];\nlet smallestPos = 0;\nfor (let i = 1; i < nums.length; i++) {\n  if (nums[i] < nums[smallestPos]) smallestPos = i;\n}\n[nums[0], nums[smallestPos]] = [nums[smallestPos], nums[0]];\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,8,5,9,3]`),
    step(2, 4, 'Round 2: smallest of rest to position 1',
      "After round 1 the list is `[1,2,8,5,9,3]`. Find smallest from index 1 onwards, swap with index 1.",
      `const nums = [1, 2, 8, 5, 9, 3];\nconst start = 1;\nlet smallestPos = start;\nfor (let i = start + 1; i < nums.length; i++) {\n  if (nums[i] < nums[smallestPos]) smallestPos = i;\n}\n[nums[start], nums[smallestPos]] = [nums[smallestPos], nums[start]];\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,8,5,9,3]`),
    step(3, 4, 'Round 3 — see the pattern',
      "Now from index 2. Notice the same code with `start = 2`.",
      `const nums = [1, 2, 8, 5, 9, 3];\nconst start = 2;\nlet smallestPos = start;\nfor (let i = start + 1; i < nums.length; i++) {\n  if (nums[i] < nums[smallestPos]) smallestPos = i;\n}\n[nums[start], nums[smallestPos]] = [nums[smallestPos], nums[start]];\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,3,5,9,8]`),
    step(4, 4, 'Wrap rounds in a loop',
      "The `start` value goes 0, 1, 2, ... — a `for` loop! Run the whole thing.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst n = nums.length;\nfor (let start = 0; start < n; start++) {\n  let smallestPos = start;\n  for (let i = start + 1; i < n; i++) {\n    if (nums[i] < nums[smallestPos]) smallestPos = i;\n  }\n  [nums[start], nums[smallestPos]] = [nums[smallestPos], nums[start]];\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,3,5,8,9]`),
  ]
);

const m3l3 = lesson(
  'selection-sort-full',
  'The full selection sort',
  `# 🏆 Build the full selection sort

You already have all the pieces! Now we wrap them in a function. Bonus: a tiny tweak lets you sort **descending** by flipping the comparison from \`<\` to \`>\`.
`,
  "All the pieces are ready — wrap them in `selectionSort()` 📦. Flip `<` to `>` and you've got descending sort for free.",
  [
    step(1, 3, 'Write selectionSort()',
      "Bundle the algorithm into a function and return the sorted array.",
      `function selectionSort(nums) {\n  const n = nums.length;\n  for (let start = 0; start < n; start++) {\n    let smallestPos = start;\n    for (let i = start + 1; i < n; i++) {\n      if (nums[i] < nums[smallestPos]) smallestPos = i;\n    }\n    [nums[start], nums[smallestPos]] = [nums[smallestPos], nums[start]];\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(selectionSort([7, 3, 1, 5, 2])));\n`,
      `[1,2,3,5,7]`),
    step(2, 3, 'Test on a longer list',
      "Same function, longer array.",
      `function selectionSort(nums) {\n  const n = nums.length;\n  for (let start = 0; start < n; start++) {\n    let smallestPos = start;\n    for (let i = start + 1; i < n; i++) {\n      if (nums[i] < nums[smallestPos]) smallestPos = i;\n    }\n    [nums[start], nums[smallestPos]] = [nums[smallestPos], nums[start]];\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(selectionSort([6, 1, 8, 3, 9, 2, 7, 4, 5])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
    step(3, 3, 'Sort descending',
      "Flip the comparison from `<` to `>` to pick the LARGEST each round.",
      `function selectionSortDesc(nums) {\n  const n = nums.length;\n  for (let start = 0; start < n; start++) {\n    let largestPos = start;\n    for (let i = start + 1; i < n; i++) {\n      if (nums[i] > nums[largestPos]) largestPos = i;\n    }\n    [nums[start], nums[largestPos]] = [nums[largestPos], nums[start]];\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(selectionSortDesc([7, 3, 1, 5, 2])));\n`,
      `[7,5,3,2,1]`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 4 — Insertion Sort
// ────────────────────────────────────────────────────────────────────

const m4l1 = lesson(
  'card-player-idea',
  "The card player's idea",
  `# ✋ The card player's idea

Picture someone dealing you cards one at a time. As each card arrives, you slide it into the right place among the cards already in your hand. The "hand" stays sorted the whole time.

That's **insertion sort**. We treat the start of the array as our "sorted hand" and slot the rest in, one at a time.

This lesson practises *inserting into an already-sorted array* — the core trick.
`,
  "Insertion sort = sorting cards in your hand ✋. Slide each new card into the right place among the sorted ones.",
  [
    step(1, 3, 'Insert a card into a 1-card hand',
      "Your hand has just `[5]`. A `2` arrives. Insert so it stays sorted.",
      `const hand = [5];\nconst newCard = 2;\n// insert newCard so hand stays sorted, then console.log(JSON.stringify(hand))\n`,
      `[2,5]`),
    step(2, 3, 'Insert into a 3-card hand',
      "Sorted hand `[1, 4, 7]`, new `5`. Use `hand.splice(index, 0, value)` to place it.",
      `const hand = [1, 4, 7];\nconst newCard = 5;\n// Tip: find the right index, then hand.splice(index, 0, newCard)\nconsole.log(JSON.stringify(hand));\n`,
      `[1,4,5,7]`),
    step(3, 3, 'Where does it go?',
      "Print the index where `5` should land in `[1, 4, 7, 9]`. (Hint: count how many items are < 5.)",
      `const hand = [1, 4, 7, 9];\nconst newCard = 5;\n// print the index where newCard belongs\n`,
      `2`),
  ]
);

const m4l2 = lesson(
  'shift-right-pattern',
  'The shift-right pattern',
  `# ➡️ The shift-right pattern

JS's \`.splice()\` is doing a lot of work for us behind the scenes. To understand the real algorithm we'll do it by hand: **shift the bigger numbers right** to make room, then drop the new value into the gap.

This is the engine room of insertion sort. Once you've done it for one card, you do it for every card.
`,
  "To insert without `.splice()` we shift the big numbers right one slot ➡️, then drop the new value into the gap.",
  [
    step(1, 4, 'Shift one item right',
      "Position 4 is empty (`0`). Copy `nums[3]` into `nums[4]` to shift it right. Print.",
      `const nums = [1, 4, 7, 9, 0];   // last slot is a placeholder\nnums[4] = nums[3];\nconsole.log(JSON.stringify(nums));\n`,
      `[1,4,7,9,9]`),
    step(2, 4, 'Shift only the bigger ones',
      "Walk left from the end. While the item is bigger than 5, shift it right.",
      `const nums = [1, 4, 7, 9, 0];   // placeholder at end\nconst newValue = 5;\nlet i = 3;\nwhile (i >= 0 && nums[i] > newValue) {\n  nums[i + 1] = nums[i];\n  i -= 1;\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,4,7,7,9]`),
    step(3, 4, 'Drop the new value in',
      "After the loop, `i + 1` is the gap. Put `newValue` there.",
      `const nums = [1, 4, 7, 9, 0];\nconst newValue = 5;\nlet i = 3;\nwhile (i >= 0 && nums[i] > newValue) {\n  nums[i + 1] = nums[i];\n  i -= 1;\n}\nnums[i + 1] = newValue;\nconsole.log(JSON.stringify(nums));\n`,
      `[1,4,5,7,9]`),
    step(4, 4, 'Do the same on a tiny list',
      "Treat `nums[0]` as already sorted. Insert `nums[1]` into the right spot.",
      `const nums = [3, 1];\nconst current = nums[1];\nlet i = 0;\nwhile (i >= 0 && nums[i] > current) {\n  nums[i + 1] = nums[i];\n  i -= 1;\n}\nnums[i + 1] = current;\nconsole.log(JSON.stringify(nums));\n`,
      `[1,3]`),
  ]
);

const m4l3 = lesson(
  'insertion-sort-full',
  'The full insertion sort',
  `# 🏗️ Build the full insertion sort

You have the inner trick. Now apply it to every position from 1 onward. Position 0 is "already sorted" (a list of one is trivially sorted).

Insertion sort has a superpower: it's **really fast on nearly-sorted data**. That's why real-world sorting code often uses it for small or almost-sorted pieces inside fancier algorithms.
`,
  "Wrap the shift-and-drop in an outer loop and you've got insertion sort 🎯. Bonus: it's the fastest classic sort for *nearly-sorted* lists.",
  [
    step(1, 4, 'The outer loop',
      "Walk `pos` from 1 to the end. For each, insert `nums[pos]` into the sorted left.",
      `const nums = [5, 2, 8, 1, 9, 3];\nfor (let pos = 1; pos < nums.length; pos++) {\n  const current = nums[pos];\n  let i = pos - 1;\n  while (i >= 0 && nums[i] > current) {\n    nums[i + 1] = nums[i];\n    i -= 1;\n  }\n  nums[i + 1] = current;\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[1,2,3,5,8,9]`),
    step(2, 4, 'Wrap it in a function',
      "Move it into `insertionSort(nums)` and return the sorted array.",
      `function insertionSort(nums) {\n  for (let pos = 1; pos < nums.length; pos++) {\n    const current = nums[pos];\n    let i = pos - 1;\n    while (i >= 0 && nums[i] > current) {\n      nums[i + 1] = nums[i];\n      i -= 1;\n    }\n    nums[i + 1] = current;\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(insertionSort([4, 1, 3, 2, 5])));\n`,
      `[1,2,3,4,5]`),
    step(3, 4, 'Try a longer list',
      "Same function, more items.",
      `function insertionSort(nums) {\n  for (let pos = 1; pos < nums.length; pos++) {\n    const current = nums[pos];\n    let i = pos - 1;\n    while (i >= 0 && nums[i] > current) {\n      nums[i + 1] = nums[i];\n      i -= 1;\n    }\n    nums[i + 1] = current;\n  }\n  return nums;\n}\n\nconsole.log(JSON.stringify(insertionSort([9, 4, 7, 1, 8, 3, 2, 6, 5])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
    step(4, 4, 'Watch it FLY on a sorted list',
      "On `[1, 2, 3, 4, 5]`, the inner `while` never runs — each step exits immediately. That's why insertion sort is fast on near-sorted data.",
      `function insertionSort(nums) {\n  let work = 0;\n  for (let pos = 1; pos < nums.length; pos++) {\n    const current = nums[pos];\n    let i = pos - 1;\n    while (i >= 0 && nums[i] > current) {\n      nums[i + 1] = nums[i];\n      i -= 1;\n      work += 1;\n    }\n    nums[i + 1] = current;\n  }\n  return { sorted: nums, work };\n}\n\nconst { sorted, work } = insertionSort([1, 2, 3, 4, 5]);\nconsole.log(JSON.stringify(sorted), "— shifts:", work);\n`,
      `[1,2,3,4,5] — shifts: 0`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 5 — Merge Sort
// ────────────────────────────────────────────────────────────────────

const m5l1 = lesson(
  'divide-and-conquer',
  'Divide and conquer',
  `# ⚔️ Divide and conquer

Bubble, selection, insertion — they all compare next-door items. Merge sort uses a completely different idea: **break the problem in half, sort each half, then merge them back together.**

This trick is called **divide and conquer** and it's *much* faster on big lists. The first step is just splitting. Sounds easy — and it is!
`,
  "Merge sort splits the list in half, sorts each half, then merges them back ⚔️. Step 1: just split.",
  [
    step(1, 4, 'Split in half',
      "Use `Math.floor` and `slice` to find the midpoint. Print left then right on separate lines.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst mid = Math.floor(nums.length / 2);\nconst left = nums.slice(0, mid);\nconst right = nums.slice(mid);\nconsole.log(JSON.stringify(left));\nconsole.log(JSON.stringify(right));\n`,
      `[5,2,8]\n[1,9,3]`),
    step(2, 4, 'Split an odd-length list',
      "What happens with 7 items? `Math.floor` rounds down, so right is one bigger.",
      `const nums = [5, 2, 8, 1, 9, 3, 7];\nconst mid = Math.floor(nums.length / 2);\nconsole.log(JSON.stringify(nums.slice(0, mid)));\nconsole.log(JSON.stringify(nums.slice(mid)));\n`,
      `[5,2,8]\n[1,9,3,7]`),
    step(3, 4, 'Split again — and again',
      "Split each half in half. After 2 levels we have 4 tiny pieces.",
      `const nums = [5, 2, 8, 1];\nconst mid = Math.floor(nums.length / 2);\nconst left = nums.slice(0, mid);\nconst right = nums.slice(mid);\nconsole.log(JSON.stringify(left.slice(0, 1)), JSON.stringify(left.slice(1)), JSON.stringify(right.slice(0, 1)), JSON.stringify(right.slice(1)));\n`,
      `[5] [2] [8] [1]`),
    step(4, 4, 'When can we stop splitting?',
      "An array of length 1 is *already sorted*! That's where the splitting stops. Print which arrays in `[[5], [2], [8], [1]]` are already sorted.",
      `const pieces = [[5], [2], [8], [1]];\nfor (const p of pieces) {\n  console.log(JSON.stringify(p), "sorted?", p.length <= 1);\n}\n`,
      `[5] sorted? true\n[2] sorted? true\n[8] sorted? true\n[1] sorted? true`),
  ]
);

const m5l2 = lesson(
  'the-merge-step',
  'The merge step',
  `# 🔗 The merge step

Splitting was easy. The clever part is **merging** two already-sorted arrays back into one sorted array.

The trick: use **two pointers**, one on each array. Compare the items they point at, pick the smaller, advance that pointer. Repeat until one array runs out — then add the leftovers from the other.
`,
  "Merge takes two already-sorted arrays and weaves them into one sorted array 🔗. Use two pointers and compare the front of each.",
  [
    step(1, 4, 'Trying with concat',
      "Could we just glue the two halves together with `concat`? Let's see — it doesn't actually sort them!",
      `const left = [1, 4, 7];\nconst right = [2, 3, 8];\nconsole.log(JSON.stringify(left.concat(right)));\n`,
      `[1,4,7,2,3,8]`),
    step(2, 4, 'Two-pointer merge',
      "Walk pointers `i` on left and `j` on right. Take the smaller, advance that pointer.",
      `const left = [1, 4, 7];\nconst right = [2, 3, 8];\nconst merged = [];\nlet i = 0, j = 0;\nwhile (i < left.length && j < right.length) {\n  if (left[i] <= right[j]) {\n    merged.push(left[i]);\n    i += 1;\n  } else {\n    merged.push(right[j]);\n    j += 1;\n  }\n}\nconsole.log(JSON.stringify(merged));\n`,
      `[1,2,3,4,7]`),
    step(3, 4, 'Add the leftovers',
      "One array runs out before the other. Add whatever's left.",
      `const left = [1, 4, 7];\nconst right = [2, 3, 8];\nconst merged = [];\nlet i = 0, j = 0;\nwhile (i < left.length && j < right.length) {\n  if (left[i] <= right[j]) { merged.push(left[i]); i += 1; }\n  else { merged.push(right[j]); j += 1; }\n}\nwhile (i < left.length) { merged.push(left[i]); i += 1; }\nwhile (j < right.length) { merged.push(right[j]); j += 1; }\nconsole.log(JSON.stringify(merged));\n`,
      `[1,2,3,4,7,8]`),
    step(4, 4, 'Wrap it in merge()',
      "Move it into a function `merge(left, right)` and test.",
      `function merge(left, right) {\n  const merged = [];\n  let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    if (left[i] <= right[j]) { merged.push(left[i]); i += 1; }\n    else { merged.push(right[j]); j += 1; }\n  }\n  while (i < left.length) { merged.push(left[i]); i += 1; }\n  while (j < right.length) { merged.push(right[j]); j += 1; }\n  return merged;\n}\n\nconsole.log(JSON.stringify(merge([1, 5, 9], [2, 4, 6])));\n`,
      `[1,2,4,5,6,9]`),
  ]
);

const m5l3 = lesson(
  'merge-sort-full',
  'The recursive merge sort',
  `# 🪞 The recursive merge sort

Time to combine **split** + **merge** into one elegant function.

The trick is **recursion**: \`mergeSort\` calls itself on each half. Each half is smaller, so each recursive call is a smaller problem — until we reach arrays of size 1 (the base case), which are sorted by definition.

This is your first real algorithm that calls itself. It looks magical when it works! 🪄
`,
  "Recursion! `mergeSort` calls itself on each half 🪞. Base case: an array of 1 is already sorted. Then merge the halves back.",
  [
    step(1, 4, 'Base case: size 1',
      "If the array has 0 or 1 items, return it unchanged (it's already sorted).",
      `function mergeSort(nums) {\n  if (nums.length <= 1) return nums;\n  return nums;  // we'll fix this for bigger lists next\n}\n\nconsole.log(JSON.stringify(mergeSort([7])));\nconsole.log(JSON.stringify(mergeSort([])));\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive split',
      "For bigger arrays: split, sort each half by *calling mergeSort on it*, then merge.",
      `function merge(left, right) {\n  const out = []; let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    if (left[i] <= right[j]) { out.push(left[i]); i += 1; }\n    else { out.push(right[j]); j += 1; }\n  }\n  while (i < left.length) { out.push(left[i]); i += 1; }\n  while (j < right.length) { out.push(right[j]); j += 1; }\n  return out;\n}\n\nfunction mergeSort(nums) {\n  if (nums.length <= 1) return nums;\n  const mid = Math.floor(nums.length / 2);\n  const left = mergeSort(nums.slice(0, mid));\n  const right = mergeSort(nums.slice(mid));\n  return merge(left, right);\n}\n\nconsole.log(JSON.stringify(mergeSort([5, 2, 8, 1])));\n`,
      `[1,2,5,8]`),
    step(3, 4, 'Test on a longer list',
      "9 items, fully mixed.",
      `function merge(left, right) {\n  const out = []; let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    if (left[i] <= right[j]) { out.push(left[i]); i += 1; }\n    else { out.push(right[j]); j += 1; }\n  }\n  while (i < left.length) { out.push(left[i]); i += 1; }\n  while (j < right.length) { out.push(right[j]); j += 1; }\n  return out;\n}\n\nfunction mergeSort(nums) {\n  if (nums.length <= 1) return nums;\n  const mid = Math.floor(nums.length / 2);\n  return merge(mergeSort(nums.slice(0, mid)), mergeSort(nums.slice(mid)));\n}\n\nconsole.log(JSON.stringify(mergeSort([9, 4, 7, 1, 8, 3, 2, 6, 5])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
    step(4, 4, 'Sort strings too',
      "Same algorithm works on anything that supports `<=`. Try sorting names.",
      `function merge(left, right) {\n  const out = []; let i = 0, j = 0;\n  while (i < left.length && j < right.length) {\n    if (left[i] <= right[j]) { out.push(left[i]); i += 1; }\n    else { out.push(right[j]); j += 1; }\n  }\n  while (i < left.length) { out.push(left[i]); i += 1; }\n  while (j < right.length) { out.push(right[j]); j += 1; }\n  return out;\n}\n\nfunction mergeSort(items) {\n  if (items.length <= 1) return items;\n  const mid = Math.floor(items.length / 2);\n  return merge(mergeSort(items.slice(0, mid)), mergeSort(items.slice(mid)));\n}\n\nconsole.log(JSON.stringify(mergeSort(["Theo", "Sam", "Lila", "Mia"])));\n`,
      `["Lila","Mia","Sam","Theo"]`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 6 — Quick Sort
// ────────────────────────────────────────────────────────────────────

const m6l1 = lesson(
  'pivot-and-partition',
  'Pivot and partition',
  `# 🎯 Pivot and partition

Quick sort starts with one move: **pick a pivot** (any item from the array) and **partition** the rest into two groups — *smaller than pivot* and *bigger or equal*.

After one partition, the pivot is in roughly the right neighbourhood. The two groups still need sorting — that's where recursion comes in (next lesson).
`,
  "Quick sort picks a pivot 🎯 and splits everything into 'smaller' and 'bigger' groups. Let's nail the partition step first.",
  [
    step(1, 4, 'Pick the pivot',
      "Use the first element of the array as our pivot.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst pivot = nums[0];\nconsole.log(pivot);\n`,
      `5`),
    step(2, 4, 'Group by pivot',
      "Walk the rest of the array. Put each item in `smaller` or `bigger`.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst pivot = nums[0];\nconst rest = nums.slice(1);\nconst smaller = [];\nconst bigger = [];\nfor (const x of rest) {\n  if (x < pivot) smaller.push(x);\n  else bigger.push(x);\n}\nconsole.log(JSON.stringify(smaller));\nconsole.log(JSON.stringify(bigger));\n`,
      `[2,1,3]\n[8,9]`),
    step(3, 4, 'Filter-based version',
      "JS's `.filter()` does the partition in one line each.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst pivot = nums[0];\nconst rest = nums.slice(1);\nconst smaller = rest.filter(x => x < pivot);\nconst bigger  = rest.filter(x => x >= pivot);\nconsole.log(JSON.stringify(smaller));\nconsole.log(JSON.stringify(bigger));\n`,
      `[2,1,3]\n[8,9]`),
    step(4, 4, 'Glue it back',
      "Combine `smaller`, `[pivot]`, and `bigger` with the spread operator. The pivot is now between two unsorted groups.",
      `const nums = [5, 2, 8, 1, 9, 3];\nconst pivot = nums[0];\nconst rest = nums.slice(1);\nconst smaller = rest.filter(x => x < pivot);\nconst bigger  = rest.filter(x => x >= pivot);\nconsole.log(JSON.stringify([...smaller, pivot, ...bigger]));\n`,
      `[2,1,3,5,8,9]`),
  ]
);

const m6l2 = lesson(
  'quick-sort-recursive',
  'The recursive sort',
  `# 🪞 The recursive sort

The two groups (\`smaller\` and \`bigger\`) aren't sorted yet — but we have a tool for sorting any array: **\`quickSort\` itself!** Just call it on each group.

Base case (the part that stops the recursion): an empty array or an array with one item is already sorted. Done!
`,
  "The smaller and bigger groups need sorting — just call quickSort on each 🪞. Base case: empty/single-item arrays are already sorted.",
  [
    step(1, 4, 'Add the base case',
      "If the array has 0 or 1 items, return it.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  return nums;  // we'll add the recursion next\n}\n\nconsole.log(JSON.stringify(quickSort([7])));\nconsole.log(JSON.stringify(quickSort([])));\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive call on both halves',
      "Glue: `[...quickSort(smaller), pivot, ...quickSort(bigger)]`.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  const pivot = nums[0];\n  const rest = nums.slice(1);\n  const smaller = rest.filter(x => x < pivot);\n  const bigger  = rest.filter(x => x >= pivot);\n  return [...quickSort(smaller), pivot, ...quickSort(bigger)];\n}\n\nconsole.log(JSON.stringify(quickSort([5, 2, 8, 1, 9, 3])));\n`,
      `[1,2,3,5,8,9]`),
    step(3, 4, 'Tricky list with duplicates and a negative',
      "Quick sort handles duplicates fine because of the `>=` split.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  const pivot = nums[0];\n  const rest = nums.slice(1);\n  return [...quickSort(rest.filter(x => x < pivot)), pivot, ...quickSort(rest.filter(x => x >= pivot))];\n}\n\nconsole.log(JSON.stringify(quickSort([3, -1, 4, 1, 5, 9, 2, 6, 5, 3, 5])));\n`,
      `[-1,1,2,3,3,4,5,5,5,6,9]`),
    step(4, 4, 'Sort words too',
      "Strings compare alphabetically with `<` and `>=`, so quickSort works on words straight away.",
      `function quickSort(items) {\n  if (items.length <= 1) return items;\n  const pivot = items[0];\n  const rest = items.slice(1);\n  return [...quickSort(rest.filter(x => x < pivot)), pivot, ...quickSort(rest.filter(x => x >= pivot))];\n}\n\nconsole.log(JSON.stringify(quickSort(["banana", "apple", "cherry", "date"])));\n`,
      `["apple","banana","cherry","date"]`),
  ]
);

const m6l3 = lesson(
  'pivot-choice-matters',
  'Pivot choice matters',
  `# 🤔 Pivot choice matters

We always picked **the first element** as the pivot. That's the simplest choice, but it has a problem: if the array is already sorted, the pivot is always the smallest, and quick sort runs slower than bubble sort! 😱

In real code, pros pick the **middle** element to avoid this worst case. (A *random* pivot is even safer, but JS's \`Math.random()\` isn't seedable so we can't show a repeatable demo — middle-pivot it is.)
`,
  "Picking the wrong pivot is slow 🐢 — especially on sorted data! Real-world quick sort picks the middle item to stay fast.",
  [
    step(1, 3, 'First-pivot on sorted input',
      "Quick sort runs, but it does a lot more work behind the scenes. The output is still correct.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  const pivot = nums[0];\n  const rest = nums.slice(1);\n  return [...quickSort(rest.filter(x => x < pivot)), pivot, ...quickSort(rest.filter(x => x >= pivot))];\n}\n\nconsole.log(JSON.stringify(quickSort([1, 2, 3, 4, 5])));\n`,
      `[1,2,3,4,5]`),
    step(2, 3, 'Middle pivot — better balance',
      "Picking the middle item splits the array more evenly. Same algorithm, just a different pivot.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  const mid = Math.floor(nums.length / 2);\n  const pivot = nums[mid];\n  const rest = [...nums.slice(0, mid), ...nums.slice(mid + 1)];\n  return [...quickSort(rest.filter(x => x < pivot)), pivot, ...quickSort(rest.filter(x => x >= pivot))];\n}\n\nconsole.log(JSON.stringify(quickSort([5, 2, 8, 1, 9, 3, 7, 4, 6])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
    step(3, 3, 'Why not random in JS?',
      "In real-world quick sort the pros pick a *random* pivot so an attacker can't feed you the worst-case input. JS's `Math.random()` isn't seedable for repeatable demos, but the idea is the same — just swap the middle pivot for `nums[Math.floor(Math.random() * nums.length)]`.",
      `function quickSort(nums) {\n  if (nums.length <= 1) return nums;\n  // Use middle pivot for a safe, repeatable demo in JS\n  const p = Math.floor(nums.length / 2);\n  const pivot = nums[p];\n  const rest = [...nums.slice(0, p), ...nums.slice(p + 1)];\n  return [...quickSort(rest.filter(x => x < pivot)), pivot, ...quickSort(rest.filter(x => x >= pivot))];\n}\n\nconsole.log(JSON.stringify(quickSort([5, 2, 8, 1, 9, 3, 7, 4, 6])));\n`,
      `[1,2,3,4,5,6,7,8,9]`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Assemble the course
// ────────────────────────────────────────────────────────────────────

const course = {
  slug: 'js-sorting-algorithms',
  title: 'JavaScript: Sorting Algorithms',
  description:
    "Learn how computers put things in order with JavaScript. From bubble sort to quick sort, you'll build each classic algorithm step by step — and find out why 'fast' really means something when there are a million items to sort.",
  language: 'javascript',
  lockLessons: false,
  isPublished: true,
  sortOrder: 20,
  minAge: 11,
  modules: [
    module_('why-sort', 'Module 1: Why Sort?',
      "🌟 Why sorting matters, plus a tour of JavaScript's built-in sort tools. Warm-up before we build the algorithms ourselves.",
      [m1l1, m1l2, m1l3]),
    module_('bubble-sort', 'Module 2: Bubble Sort',
      '🫧 Compare neighbours and swap. The simplest sort — the biggest number "bubbles" to the end each pass.',
      [m2l1, m2l2, m2l3]),
    module_('selection-sort', 'Module 3: Selection Sort',
      '🎯 Find the smallest each round and slide it to the front. Slow on big lists but uses fewer swaps than bubble sort.',
      [m3l1, m3l2, m3l3]),
    module_('insertion-sort', 'Module 4: Insertion Sort',
      '✋ Grow a sorted part one item at a time. Like sorting cards in your hand — slide each new card into the right spot.',
      [m4l1, m4l2, m4l3]),
    module_('merge-sort', 'Module 5: Merge Sort',
      '🪓 Divide and conquer. Split the array in half, sort each half, then merge them. Much faster than bubble sort on big arrays!',
      [m5l1, m5l2, m5l3]),
    module_('quick-sort', 'Module 6: Quick Sort',
      "⚡ Pick a pivot, split smaller/bigger, recurse. The fastest of the classic sorts on average — used in real-world engines (with tweaks).",
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
