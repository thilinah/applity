#!/usr/bin/env node
/**
 * Generate the "Python: Sorting Algorithms" course JSON.
 *
 * 6 modules × 3 lessons (3–4 steps each) = ~72 hands-on Python steps that
 * walk a kid from "why sort at all?" to writing each classic algorithm and
 * appreciating *why* the fast ones are fast.
 *
 * Run:   node wp/scripts/create-sorting-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-sorting-algorithms.json');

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

In this lesson we'll just *look* at sorted vs unsorted data and meet Python's quickest sort tool: \`.sort()\`.
`,
  "Sorting puts things in order so you can find stuff fast 🔎. We're warming up — soon you'll write the algorithms yourself!",
  [
    step(1, 4, 'A messy shopping list',
      "Run this — see how scattered the items look.",
      `items = ["milk", "apples", "bread", "cheese", "biscuits"]\nprint(items)\n`,
      `['milk', 'apples', 'bread', 'cheese', 'biscuits']`),
    step(2, 4, 'Sort the list alphabetically',
      "Call `items.sort()` to put them in alphabetical order, then `print(items)`.",
      `items = ["milk", "apples", "bread", "cheese", "biscuits"]\n# call items.sort() then print(items)\n`,
      `['apples', 'biscuits', 'bread', 'cheese', 'milk']`),
    step(3, 4, 'Sort numbers',
      "Numbers sort smallest → biggest by default. Sort and print.",
      `nums = [5, 2, 8, 1, 9, 3]\n# sort then print\n`,
      `[1, 2, 3, 5, 8, 9]`),
    step(4, 4, 'Biggest first',
      "Pass `reverse=True` to flip the order.",
      `nums = [5, 2, 8, 1, 9, 3]\n# sort biggest-first, then print\n`,
      `[9, 8, 5, 3, 2, 1]`),
  ]
);

const m1l2 = lesson(
  'python-sort-tools',
  "Python's sort tools",
  `# 🪄 Python's sort tools

Python gives you **two** ways to sort, plus tricks to sort by anything you like.

| Tool | What it does |
|---|---|
| \`list.sort()\` | sorts in place (changes the original) |
| \`sorted(list)\` | returns a NEW sorted list (original untouched) |
| \`sort(key=...)\` | sort by anything — length, second letter, etc |

Use \`.sort()\` when you're done with the original. Use \`sorted()\` when you want to keep both.
`,
  "Two flavours of sort 🧊: `.sort()` changes the list, `sorted()` gives you a copy. Add a `key=` to sort by *anything* you like.",
  [
    step(1, 4, 'sorted() keeps the original',
      "Print the original first, then the sorted copy. Notice the original doesn't change.",
      `nums = [5, 2, 8, 1, 9, 3]\nsorted_nums = sorted(nums)\n# print nums on one line, sorted_nums on the next\n`,
      `[5, 2, 8, 1, 9, 3]\n[1, 2, 3, 5, 8, 9]`),
    step(2, 4, 'Sort by length',
      "Pass `key=len` to sort the words by length instead of alphabetically.",
      `words = ["sun", "octopus", "cat", "tomato"]\n# sort by length, then print\n`,
      `['sun', 'cat', 'tomato', 'octopus']`),
    step(3, 4, 'Sort pairs by the second item',
      "Each item is a `(name, age)` tuple. Sort by age (the index-1 item).",
      `people = [("Sam", 12), ("Lila", 9), ("Theo", 15)]\n# sort by the second item in each tuple, then print\n# Tip: key=lambda p: p[1]\n`,
      `[('Lila', 9), ('Sam', 12), ('Theo', 15)]`),
    step(4, 4, 'Reverse-sort the same pairs',
      "Same `key=` trick plus `reverse=True` to get oldest first.",
      `people = [("Sam", 12), ("Lila", 9), ("Theo", 15)]\n# sort by age, oldest first, then print\n`,
      `[('Theo', 15), ('Sam', 12), ('Lila', 9)]`),
  ]
);

const m1l3 = lesson(
  'why-learn-algorithms',
  'Why learn the algorithms?',
  `# 🧠 Why learn the algorithms?

Python already sorts perfectly. So why bother building the algorithms ourselves?

- 🏗️ **They teach you how to think.** Algorithm = recipe. Coding is just writing recipes.
- 🪜 **They show how computers really work.** Every fast app uses these ideas.
- 🏆 **They're a coder rite of passage.** Job interviews still ask about them.

In the next 5 modules you'll write **bubble**, **selection**, **insertion**, **merge** and **quick** sort with your own hands. By the end you'll *get* why "fast" really matters when there are a million items to sort.
`,
  "Python sorts for us 🪄 — but soon YOU'LL write each algorithm yourself. It's a coder rite of passage!",
  [
    step(1, 3, 'A 100-number sort',
      "Run this. Python sorts 100 numbers in a blink — even though we have no idea HOW.",
      `nums = list(range(100, 0, -1))   # 100 down to 1\nnums.sort()\nprint(nums[:5], "...", nums[-5:])\n`,
      `[1, 2, 3, 4, 5] ... [96, 97, 98, 99, 100]`),
    step(2, 3, 'A 1000-number sort',
      "Same trick with 1000 numbers. Still instant.",
      `nums = list(range(1000, 0, -1))\nnums.sort()\nprint(len(nums), "sorted; first:", nums[0], "last:", nums[-1])\n`,
      `1000 sorted; first: 1 last: 1000`),
    step(3, 3, 'Preview: how many comparisons?',
      "Bubble sort on n items uses roughly n×n comparisons. For 1000 items that's a million! Quick sort uses only ~10,000. Print the difference.",
      `n = 1000\nbubble = n * n\nquick = n * 10                # rough O(n log n) ≈ n × log2(n)\nprint(bubble, "vs", quick)\n`,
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
      `a = 5\nb = 2\n# print whether a > b\n`,
      `True`),
    step(2, 4, 'Swap with a temp variable',
      "To swap two values the classic way you need a temporary holder. Use `temp = a`, then `a = b`, then `b = temp`.",
      `a = 5\nb = 2\n# swap a and b using a temp variable, then print(a, b)\n`,
      `2 5`),
    step(3, 4, "Python's magic swap",
      "Python has a beautiful one-liner: `a, b = b, a`. Try it.",
      `a = 5\nb = 2\n# do the one-line swap, then print(a, b)\n`,
      `2 5`),
    step(4, 4, 'Swap two list items',
      "Same trick works on list positions: `nums[0], nums[1] = nums[1], nums[0]`.",
      `nums = [9, 4, 7]\n# swap the first two items, then print(nums)\n`,
      `[4, 9, 7]`),
  ]
);

const m2l2 = lesson(
  'one-pass-bubble',
  'One pass through the list',
  `# 🚶 One pass through the list

Time to walk through the list. We'll compare every neighbour pair and swap the out-of-order ones.

After **one full pass** something cool happens: the **biggest number ends up at the very end**, like a big bubble rising to the top. After another pass, the second-biggest settles. And so on.

This lesson does one pass and then notices what one pass *doesn't* do.
`,
  "One pass through the list bubbles the biggest number to the end 🎈. But it takes more than one pass to sort everything — let's see why.",
  [
    step(1, 4, 'Just the first pair',
      "Compare `nums[0]` and `nums[1]`. If out of order, swap. Print the list.",
      `nums = [3, 1, 4, 2]\nif nums[0] > nums[1]:\n    nums[0], nums[1] = nums[1], nums[0]\nprint(nums)\n`,
      `[1, 3, 4, 2]`),
    step(2, 4, 'Walk every pair',
      "Loop `i` from 0 up to (but not including) `len(nums) - 1` and swap each out-of-order pair. The biggest should land at the end.",
      `nums = [3, 1, 4, 2]\nfor i in range(len(nums) - 1):\n    if nums[i] > nums[i + 1]:\n        nums[i], nums[i + 1] = nums[i + 1], nums[i]\nprint(nums)\n`,
      `[1, 3, 2, 4]`),
    step(3, 4, 'Is the list sorted yet?',
      "Look at the previous output: `[1, 3, 2, 4]`. The biggest (4) is in place, but the 3 and 2 are still in the wrong order. One pass isn't enough!",
      `print("After one pass:", [1, 3, 2, 4])\nprint("Sorted?", [1, 3, 2, 4] == sorted([1, 3, 2, 4]))\n`,
      `After one pass: [1, 3, 2, 4]\nSorted? False`),
    step(4, 4, 'Two passes',
      "Run two passes back-to-back. Print after each pass.",
      `nums = [3, 1, 4, 2]\nfor _ in range(2):                       # two passes\n    for i in range(len(nums) - 1):\n        if nums[i] > nums[i + 1]:\n            nums[i], nums[i + 1] = nums[i + 1], nums[i]\n    print(nums)\n`,
      `[1, 3, 2, 4]\n[1, 2, 3, 4]`),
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
      "Wrap the inner loop in an outer loop that runs `len(nums)` times.",
      `nums = [5, 2, 8, 1, 9, 3]\nn = len(nums)\nfor _ in range(n):\n    for i in range(n - 1):\n        if nums[i] > nums[i + 1]:\n            nums[i], nums[i + 1] = nums[i + 1], nums[i]\nprint(nums)\n`,
      `[1, 2, 3, 5, 8, 9]`),
    step(2, 4, 'Wrap it in a function',
      "Move the algorithm into `bubble_sort(nums)` and return the sorted list. Then call it.",
      `def bubble_sort(nums):\n    n = len(nums)\n    for _ in range(n):\n        for i in range(n - 1):\n            if nums[i] > nums[i + 1]:\n                nums[i], nums[i + 1] = nums[i + 1], nums[i]\n    return nums\n\nprint(bubble_sort([7, 3, 1, 5, 2]))\n`,
      `[1, 2, 3, 5, 7]`),
    step(3, 4, 'Try it on another list',
      "Reuse the function with a different list.",
      `def bubble_sort(nums):\n    n = len(nums)\n    for _ in range(n):\n        for i in range(n - 1):\n            if nums[i] > nums[i + 1]:\n                nums[i], nums[i + 1] = nums[i + 1], nums[i]\n    return nums\n\nprint(bubble_sort([4, 1, 9, 6, 2, 8, 5, 3, 7]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
    step(4, 4, 'Smart bubble sort with early exit',
      "Add a `swapped` flag. If a pass made no swaps, the list is already sorted — `break` out early.",
      `def bubble_sort(nums):\n    n = len(nums)\n    for _ in range(n):\n        swapped = False\n        for i in range(n - 1):\n            if nums[i] > nums[i + 1]:\n                nums[i], nums[i + 1] = nums[i + 1], nums[i]\n                swapped = True\n        if not swapped:\n            break\n    return nums\n\nprint(bubble_sort([1, 2, 3, 4, 5]))   # already sorted — only one pass!\n`,
      `[1, 2, 3, 4, 5]`),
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

Python has \`min()\` built in. But the algorithm needs to do it manually, because that's how real algorithms work under the hood — and because once we know the **position** of the smallest, we can swap it.
`,
  "Selection sort starts with finding the smallest 🎯. Python has `min()`, but we'll also do it by hand because the algorithm needs the POSITION, not just the value.",
  [
    step(1, 4, 'Use min()',
      "Print the smallest number in the list using Python's `min()`.",
      `nums = [5, 2, 8, 1, 9, 3]\n# print the smallest\n`,
      `1`),
    step(2, 4, 'Find its position',
      "Use `.index()` to print *where* the smallest is.",
      `nums = [5, 2, 8, 1, 9, 3]\n# print the index of the smallest\n`,
      `3`),
    step(3, 4, 'Find smallest by hand',
      "Real algorithms don't use built-ins. Loop and track the smallest position yourself.",
      `nums = [5, 2, 8, 1, 9, 3]\nsmallest_pos = 0\nfor i in range(1, len(nums)):\n    if nums[i] < nums[smallest_pos]:\n        smallest_pos = i\nprint(smallest_pos)\n`,
      `3`),
    step(4, 4, 'Find smallest in a section',
      "Start at index 2 instead of 0 — find the smallest of what's left from there.",
      `nums = [1, 2, 8, 5, 9, 3]\nstart = 2\nsmallest_pos = start\nfor i in range(start + 1, len(nums)):\n    if nums[i] < nums[smallest_pos]:\n        smallest_pos = i\nprint(smallest_pos)\n`,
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
      `nums = [5, 2, 8, 1, 9, 3]\nsmallest_pos = 0\nfor i in range(1, len(nums)):\n    if nums[i] < nums[smallest_pos]:\n        smallest_pos = i\nnums[0], nums[smallest_pos] = nums[smallest_pos], nums[0]\nprint(nums)\n`,
      `[1, 2, 8, 5, 9, 3]`),
    step(2, 4, 'Round 2: smallest of rest to position 1',
      "After round 1 the list is `[1, 2, 8, 5, 9, 3]`. Find smallest from index 1 onwards, swap with index 1.",
      `nums = [1, 2, 8, 5, 9, 3]\nstart = 1\nsmallest_pos = start\nfor i in range(start + 1, len(nums)):\n    if nums[i] < nums[smallest_pos]:\n        smallest_pos = i\nnums[start], nums[smallest_pos] = nums[smallest_pos], nums[start]\nprint(nums)\n`,
      `[1, 2, 8, 5, 9, 3]`),
    step(3, 4, 'Round 3 — see the pattern',
      "Now from index 2. Notice the same code with `start = 2`.",
      `nums = [1, 2, 8, 5, 9, 3]\nstart = 2\nsmallest_pos = start\nfor i in range(start + 1, len(nums)):\n    if nums[i] < nums[smallest_pos]:\n        smallest_pos = i\nnums[start], nums[smallest_pos] = nums[smallest_pos], nums[start]\nprint(nums)\n`,
      `[1, 2, 3, 5, 9, 8]`),
    step(4, 4, 'Wrap rounds in a loop',
      "The `start` value goes 0, 1, 2, ... — a `for` loop! Run the whole thing.",
      `nums = [5, 2, 8, 1, 9, 3]\nn = len(nums)\nfor start in range(n):\n    smallest_pos = start\n    for i in range(start + 1, n):\n        if nums[i] < nums[smallest_pos]:\n            smallest_pos = i\n    nums[start], nums[smallest_pos] = nums[smallest_pos], nums[start]\nprint(nums)\n`,
      `[1, 2, 3, 5, 8, 9]`),
  ]
);

const m3l3 = lesson(
  'selection-sort-full',
  'The full selection sort',
  `# 🏆 Build the full selection sort

You already have all the pieces! Now we wrap them in a function. Bonus: a tiny tweak lets you sort **descending** by flipping the comparison from \`<\` to \`>\`.
`,
  "All the pieces are ready — wrap them in `selection_sort()` 📦. Flip `<` to `>` and you've got descending sort for free.",
  [
    step(1, 3, 'Write selection_sort()',
      "Bundle the algorithm into a function and return the sorted list.",
      `def selection_sort(nums):\n    n = len(nums)\n    for start in range(n):\n        smallest_pos = start\n        for i in range(start + 1, n):\n            if nums[i] < nums[smallest_pos]:\n                smallest_pos = i\n        nums[start], nums[smallest_pos] = nums[smallest_pos], nums[start]\n    return nums\n\nprint(selection_sort([7, 3, 1, 5, 2]))\n`,
      `[1, 2, 3, 5, 7]`),
    step(2, 3, 'Test on a longer list',
      "Same function, longer list.",
      `def selection_sort(nums):\n    n = len(nums)\n    for start in range(n):\n        smallest_pos = start\n        for i in range(start + 1, n):\n            if nums[i] < nums[smallest_pos]:\n                smallest_pos = i\n        nums[start], nums[smallest_pos] = nums[smallest_pos], nums[start]\n    return nums\n\nprint(selection_sort([6, 1, 8, 3, 9, 2, 7, 4, 5]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
    step(3, 3, 'Sort descending',
      "Flip the comparison from `<` to `>` to pick the LARGEST each round.",
      `def selection_sort_desc(nums):\n    n = len(nums)\n    for start in range(n):\n        largest_pos = start\n        for i in range(start + 1, n):\n            if nums[i] > nums[largest_pos]:\n                largest_pos = i\n        nums[start], nums[largest_pos] = nums[largest_pos], nums[start]\n    return nums\n\nprint(selection_sort_desc([7, 3, 1, 5, 2]))\n`,
      `[7, 5, 3, 2, 1]`),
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

That's **insertion sort**. We treat the start of the list as our "sorted hand" and slot the rest in, one at a time.

This lesson practises *inserting into an already-sorted list* — the core trick.
`,
  "Insertion sort = sorting cards in your hand ✋. Slide each new card into the right place among the sorted ones.",
  [
    step(1, 3, 'Insert a card into a 1-card hand',
      "Your hand has just `[5]`. A `2` arrives. Insert so it stays sorted.",
      `hand = [5]\nnew_card = 2\n# insert new_card so hand stays sorted, then print(hand)\n`,
      `[2, 5]`),
    step(2, 3, 'Insert into a 3-card hand',
      "Sorted hand `[1, 4, 7]`, new `5`. Use Python's `.insert(index, value)` to place it.",
      `hand = [1, 4, 7]\nnew_card = 5\n# Tip: find the right index, then hand.insert(index, new_card)\nprint(hand)\n`,
      `[1, 4, 5, 7]`),
    step(3, 3, 'Where does it go?',
      "Print the index where `5` should land in `[1, 4, 7, 9]`. (Hint: count how many items are < 5.)",
      `hand = [1, 4, 7, 9]\nnew_card = 5\n# print the index where new_card belongs\n`,
      `2`),
  ]
);

const m4l2 = lesson(
  'shift-right-pattern',
  'The shift-right pattern',
  `# ➡️ The shift-right pattern

Python's \`.insert()\` is doing a lot of work for us behind the scenes. To understand the real algorithm we'll do it by hand: **shift the bigger numbers right** to make room, then drop the new value into the gap.

This is the engine room of insertion sort. Once you've done it for one card, you do it for every card.
`,
  "To insert without `.insert()` we shift the big numbers right one slot ➡️, then drop the new value into the gap.",
  [
    step(1, 4, 'Shift one item right',
      "Position 4 is empty (`0`). Copy `nums[3]` into `nums[4]` to shift it right. Print.",
      `nums = [1, 4, 7, 9, 0]   # last slot is a placeholder\nnums[4] = nums[3]\nprint(nums)\n`,
      `[1, 4, 7, 9, 9]`),
    step(2, 4, 'Shift only the bigger ones',
      "Walk left from the end. While the item is bigger than 5, shift it right.",
      `nums = [1, 4, 7, 9, 0]   # placeholder at end\nnew_value = 5\ni = 3\nwhile i >= 0 and nums[i] > new_value:\n    nums[i + 1] = nums[i]\n    i -= 1\nprint(nums)\n`,
      `[1, 4, 7, 7, 9]`),
    step(3, 4, 'Drop the new value in',
      "After the loop, `i + 1` is the gap. Put `new_value` there.",
      `nums = [1, 4, 7, 9, 0]\nnew_value = 5\ni = 3\nwhile i >= 0 and nums[i] > new_value:\n    nums[i + 1] = nums[i]\n    i -= 1\nnums[i + 1] = new_value\nprint(nums)\n`,
      `[1, 4, 5, 7, 9]`),
    step(4, 4, 'Do the same on a tiny list',
      "Treat `nums[0]` as already sorted. Insert `nums[1]` into the right spot.",
      `nums = [3, 1]\ncurrent = nums[1]\ni = 0\nwhile i >= 0 and nums[i] > current:\n    nums[i + 1] = nums[i]\n    i -= 1\nnums[i + 1] = current\nprint(nums)\n`,
      `[1, 3]`),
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
      `nums = [5, 2, 8, 1, 9, 3]\nfor pos in range(1, len(nums)):\n    current = nums[pos]\n    i = pos - 1\n    while i >= 0 and nums[i] > current:\n        nums[i + 1] = nums[i]\n        i -= 1\n    nums[i + 1] = current\nprint(nums)\n`,
      `[1, 2, 3, 5, 8, 9]`),
    step(2, 4, 'Wrap it in a function',
      "Move it into `insertion_sort(nums)` and return the sorted list.",
      `def insertion_sort(nums):\n    for pos in range(1, len(nums)):\n        current = nums[pos]\n        i = pos - 1\n        while i >= 0 and nums[i] > current:\n            nums[i + 1] = nums[i]\n            i -= 1\n        nums[i + 1] = current\n    return nums\n\nprint(insertion_sort([4, 1, 3, 2, 5]))\n`,
      `[1, 2, 3, 4, 5]`),
    step(3, 4, 'Try a longer list',
      "Same function, more items.",
      `def insertion_sort(nums):\n    for pos in range(1, len(nums)):\n        current = nums[pos]\n        i = pos - 1\n        while i >= 0 and nums[i] > current:\n            nums[i + 1] = nums[i]\n            i -= 1\n        nums[i + 1] = current\n    return nums\n\nprint(insertion_sort([9, 4, 7, 1, 8, 3, 2, 6, 5]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
    step(4, 4, 'Watch it FLY on a sorted list',
      "On `[1, 2, 3, 4, 5]`, the inner `while` never runs — each step exits immediately. That's why insertion sort is fast on near-sorted data.",
      `def insertion_sort(nums):\n    work = 0\n    for pos in range(1, len(nums)):\n        current = nums[pos]\n        i = pos - 1\n        while i >= 0 and nums[i] > current:\n            nums[i + 1] = nums[i]\n            i -= 1\n            work += 1\n        nums[i + 1] = current\n    return nums, work\n\nresult, work = insertion_sort([1, 2, 3, 4, 5])\nprint(result, "— shifts:", work)\n`,
      `[1, 2, 3, 4, 5] — shifts: 0`),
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
      "Use slicing and `//` to find the midpoint. Print left then right on separate lines.",
      `nums = [5, 2, 8, 1, 9, 3]\nmid = len(nums) // 2\nleft = nums[:mid]\nright = nums[mid:]\nprint(left)\nprint(right)\n`,
      `[5, 2, 8]\n[1, 9, 3]`),
    step(2, 4, 'Split an odd-length list',
      "What happens with 7 items? `//` rounds down, so right is one bigger.",
      `nums = [5, 2, 8, 1, 9, 3, 7]\nmid = len(nums) // 2\nprint(nums[:mid])\nprint(nums[mid:])\n`,
      `[5, 2, 8]\n[1, 9, 3, 7]`),
    step(3, 4, 'Split again — and again',
      "Split each half in half. After 2 levels we have 4 tiny pieces.",
      `nums = [5, 2, 8, 1]\nmid = len(nums) // 2\nleft, right = nums[:mid], nums[mid:]\nprint(left[:1], left[1:], right[:1], right[1:])\n`,
      `[5] [2] [8] [1]`),
    step(4, 4, 'When can we stop splitting?',
      "A list of length 1 is *already sorted*! That's where the splitting stops. Print which lists in `[[5], [2], [8], [1]]` are already sorted.",
      `pieces = [[5], [2], [8], [1]]\nfor p in pieces:\n    print(p, "sorted?", len(p) <= 1)\n`,
      `[5] sorted? True\n[2] sorted? True\n[8] sorted? True\n[1] sorted? True`),
  ]
);

const m5l2 = lesson(
  'the-merge-step',
  'The merge step',
  `# 🔗 The merge step

Splitting was easy. The clever part is **merging** two already-sorted lists back into one sorted list.

The trick: use **two pointers**, one on each list. Compare the items they point at, pick the smaller, advance that pointer. Repeat until one list runs out — then add the leftovers from the other.
`,
  "Merge takes two already-sorted lists and weaves them into one sorted list 🔗. Use two pointers and compare the front of each.",
  [
    step(1, 4, 'Trying with +',
      "Could we just glue the two halves together with `+`? Let's see — it doesn't actually sort them!",
      `left = [1, 4, 7]\nright = [2, 3, 8]\nprint(left + right)\n`,
      `[1, 4, 7, 2, 3, 8]`),
    step(2, 4, 'Two-pointer merge',
      "Walk pointers `i` on left and `j` on right. Take the smaller, advance that pointer.",
      `left = [1, 4, 7]\nright = [2, 3, 8]\nmerged = []\ni = j = 0\nwhile i < len(left) and j < len(right):\n    if left[i] <= right[j]:\n        merged.append(left[i])\n        i += 1\n    else:\n        merged.append(right[j])\n        j += 1\nprint(merged)\n`,
      `[1, 2, 3, 4, 7]`),
    step(3, 4, 'Add the leftovers',
      "One list runs out before the other. Add whatever's left.",
      `left = [1, 4, 7]\nright = [2, 3, 8]\nmerged = []\ni = j = 0\nwhile i < len(left) and j < len(right):\n    if left[i] <= right[j]:\n        merged.append(left[i]); i += 1\n    else:\n        merged.append(right[j]); j += 1\nmerged.extend(left[i:])\nmerged.extend(right[j:])\nprint(merged)\n`,
      `[1, 2, 3, 4, 7, 8]`),
    step(4, 4, 'Wrap it in merge()',
      "Move it into a function `merge(left, right)` and test.",
      `def merge(left, right):\n    merged = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i]); i += 1\n        else:\n            merged.append(right[j]); j += 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged\n\nprint(merge([1, 5, 9], [2, 4, 6]))\n`,
      `[1, 2, 4, 5, 6, 9]`),
  ]
);

const m5l3 = lesson(
  'merge-sort-full',
  'The recursive merge sort',
  `# 🪞 The recursive merge sort

Time to combine **split** + **merge** into one elegant function.

The trick is **recursion**: \`merge_sort\` calls itself on each half. Each half is smaller, so each recursive call is a smaller problem — until we reach lists of size 1 (the base case), which are sorted by definition.

This is your first real algorithm that calls itself. It looks magical when it works! 🪄
`,
  "Recursion! `merge_sort` calls itself on each half 🪞. Base case: a list of 1 is already sorted. Then merge the halves back.",
  [
    step(1, 4, 'Base case: size 1',
      "If the list has 0 or 1 items, return it unchanged (it's already sorted).",
      `def merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    return nums  # we'll fix this for bigger lists next\n\nprint(merge_sort([7]))\nprint(merge_sort([]))\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive split',
      "For bigger lists: split, sort each half by *calling merge_sort on it*, then merge.",
      `def merge(left, right):\n    merged = []; i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]: merged.append(left[i]); i += 1\n        else: merged.append(right[j]); j += 1\n    merged.extend(left[i:]); merged.extend(right[j:])\n    return merged\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    left = merge_sort(nums[:mid])\n    right = merge_sort(nums[mid:])\n    return merge(left, right)\n\nprint(merge_sort([5, 2, 8, 1]))\n`,
      `[1, 2, 5, 8]`),
    step(3, 4, 'Test on a longer list',
      "9 items, fully mixed.",
      `def merge(left, right):\n    merged = []; i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]: merged.append(left[i]); i += 1\n        else: merged.append(right[j]); j += 1\n    merged.extend(left[i:]); merged.extend(right[j:])\n    return merged\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))\n\nprint(merge_sort([9, 4, 7, 1, 8, 3, 2, 6, 5]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
    step(4, 4, 'Sort strings too',
      "Same algorithm works on anything that supports `<=`. Try sorting names.",
      `def merge(left, right):\n    merged = []; i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]: merged.append(left[i]); i += 1\n        else: merged.append(right[j]); j += 1\n    merged.extend(left[i:]); merged.extend(right[j:])\n    return merged\n\ndef merge_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))\n\nprint(merge_sort(["Theo", "Sam", "Lila", "Mia"]))\n`,
      `['Lila', 'Mia', 'Sam', 'Theo']`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Module 6 — Quick Sort
// ────────────────────────────────────────────────────────────────────

const m6l1 = lesson(
  'pivot-and-partition',
  'Pivot and partition',
  `# 🎯 Pivot and partition

Quick sort starts with one move: **pick a pivot** (any item from the list) and **partition** the rest into two groups — *smaller than pivot* and *bigger or equal*.

After one partition, the pivot is in roughly the right neighbourhood. The two groups still need sorting — that's where recursion comes in (next lesson).
`,
  "Quick sort picks a pivot 🎯 and splits everything into 'smaller' and 'bigger' groups. Let's nail the partition step first.",
  [
    step(1, 4, 'Pick the pivot',
      "Use the first element of the list as our pivot.",
      `nums = [5, 2, 8, 1, 9, 3]\npivot = nums[0]\nprint(pivot)\n`,
      `5`),
    step(2, 4, 'Group by pivot',
      "Walk the rest of the list. Put each item in `smaller` or `bigger`.",
      `nums = [5, 2, 8, 1, 9, 3]\npivot = nums[0]\nrest = nums[1:]\nsmaller, bigger = [], []\nfor x in rest:\n    if x < pivot:\n        smaller.append(x)\n    else:\n        bigger.append(x)\nprint(smaller)\nprint(bigger)\n`,
      `[2, 1, 3]\n[8, 9]`),
    step(3, 4, 'Pythonic version',
      "Python's *list comprehension* does the filter in one line.",
      `nums = [5, 2, 8, 1, 9, 3]\npivot = nums[0]\nrest = nums[1:]\nsmaller = [x for x in rest if x < pivot]\nbigger  = [x for x in rest if x >= pivot]\nprint(smaller)\nprint(bigger)\n`,
      `[2, 1, 3]\n[8, 9]`),
    step(4, 4, 'Glue it back',
      "Combine `smaller + [pivot] + bigger`. The pivot is now between two unsorted groups.",
      `nums = [5, 2, 8, 1, 9, 3]\npivot = nums[0]\nrest = nums[1:]\nsmaller = [x for x in rest if x < pivot]\nbigger  = [x for x in rest if x >= pivot]\nprint(smaller + [pivot] + bigger)\n`,
      `[2, 1, 3, 5, 8, 9]`),
  ]
);

const m6l2 = lesson(
  'quick-sort-recursive',
  'The recursive sort',
  `# 🪞 The recursive sort

The two groups (\`smaller\` and \`bigger\`) aren't sorted yet — but we have a tool for sorting any list: **\`quick_sort\` itself!** Just call it on each group.

Base case (the part that stops the recursion): an empty list or a list with one item is already sorted. Done!
`,
  "The smaller and bigger groups need sorting — just call quick_sort on each 🪞. Base case: empty/single-item lists are already sorted.",
  [
    step(1, 4, 'Add the base case',
      "If the list has 0 or 1 items, return it.",
      `def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    return nums  # we'll add the recursion next\n\nprint(quick_sort([7]))\nprint(quick_sort([]))\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive call on both halves',
      "Glue: `quick_sort(smaller) + [pivot] + quick_sort(bigger)`.",
      `def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    pivot = nums[0]\n    rest = nums[1:]\n    smaller = [x for x in rest if x < pivot]\n    bigger  = [x for x in rest if x >= pivot]\n    return quick_sort(smaller) + [pivot] + quick_sort(bigger)\n\nprint(quick_sort([5, 2, 8, 1, 9, 3]))\n`,
      `[1, 2, 3, 5, 8, 9]`),
    step(3, 4, 'Tricky list with duplicates and a negative',
      "Quick sort handles duplicates fine because of the `>=` split.",
      `def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    pivot = nums[0]\n    rest = nums[1:]\n    return quick_sort([x for x in rest if x < pivot]) + [pivot] + quick_sort([x for x in rest if x >= pivot])\n\nprint(quick_sort([3, -1, 4, 1, 5, 9, 2, 6, 5, 3, 5]))\n`,
      `[-1, 1, 2, 3, 3, 4, 5, 5, 5, 6, 9]`),
    step(4, 4, 'Sort words too',
      "Strings compare alphabetically with `<` and `>=`, so quick_sort works on words straight away.",
      `def quick_sort(items):\n    if len(items) <= 1:\n        return items\n    pivot = items[0]\n    rest = items[1:]\n    return quick_sort([x for x in rest if x < pivot]) + [pivot] + quick_sort([x for x in rest if x >= pivot])\n\nprint(quick_sort(["banana", "apple", "cherry", "date"]))\n`,
      `['apple', 'banana', 'cherry', 'date']`),
  ]
);

const m6l3 = lesson(
  'pivot-choice-matters',
  'Pivot choice matters',
  `# 🤔 Pivot choice matters

We always picked **the first element** as the pivot. That's the simplest choice, but it has a problem: if the list is already sorted, the pivot is always the smallest, and quick sort runs slower than bubble sort! 😱

In real code, pros pick the **middle** element, or a **random** one, to avoid this worst case. Let's try a couple of variations.
`,
  "Picking the wrong pivot is slow 🐢 — especially on sorted data! Real-world quick sort picks the middle or a random item to stay fast.",
  [
    step(1, 3, 'First-pivot on sorted input',
      "Quick sort runs, but it does a lot more work behind the scenes. The output is still correct.",
      `def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    pivot = nums[0]\n    rest = nums[1:]\n    return quick_sort([x for x in rest if x < pivot]) + [pivot] + quick_sort([x for x in rest if x >= pivot])\n\nprint(quick_sort([1, 2, 3, 4, 5]))\n`,
      `[1, 2, 3, 4, 5]`),
    step(2, 3, 'Middle pivot — better balance',
      "Picking the middle item splits the list more evenly. Same algorithm, just a different pivot.",
      `def quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    pivot = nums[mid]\n    rest = nums[:mid] + nums[mid + 1:]\n    return quick_sort([x for x in rest if x < pivot]) + [pivot] + quick_sort([x for x in rest if x >= pivot])\n\nprint(quick_sort([5, 2, 8, 1, 9, 3, 7, 4, 6]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
    step(3, 3, 'Random pivot — always fast on average',
      "Pick a random pivot so an attacker can't feed you the worst-case input. Used in real-world quick sorts.",
      `import random\nrandom.seed(0)   # makes the example reproducible\n\ndef quick_sort(nums):\n    if len(nums) <= 1:\n        return nums\n    p = random.randrange(len(nums))\n    pivot = nums[p]\n    rest = nums[:p] + nums[p + 1:]\n    return quick_sort([x for x in rest if x < pivot]) + [pivot] + quick_sort([x for x in rest if x >= pivot])\n\nprint(quick_sort([5, 2, 8, 1, 9, 3, 7, 4, 6]))\n`,
      `[1, 2, 3, 4, 5, 6, 7, 8, 9]`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Assemble the course
// ────────────────────────────────────────────────────────────────────

const course = {
  slug: 'python-sorting-algorithms',
  title: 'Python: Sorting Algorithms',
  description:
    "Learn how computers put things in order. From bubble sort to quick sort, you'll build each classic algorithm step by step — and find out why 'fast' really means something when there are a million items to sort.",
  language: 'python',
  lockLessons: false,
  isPublished: true,
  sortOrder: 10,
  modules: [
    module_('why-sort', 'Module 1: Why Sort?',
      "🌟 Why sorting matters, plus a tour of Python's built-in sort tools. Warm-up before we build the algorithms ourselves.",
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
      '🪓 Divide and conquer. Split the list in half, sort each half, then merge them. Much faster than bubble sort on big lists!',
      [m5l1, m5l2, m5l3]),
    module_('quick-sort', 'Module 6: Quick Sort',
      "⚡ Pick a pivot, split smaller/bigger, recurse. The fastest of the classic sorts on average — and what Python uses internally (with tweaks).",
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
