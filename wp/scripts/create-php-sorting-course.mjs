#!/usr/bin/env node
/**
 * Generate the "PHP: Sorting Algorithms" course JSON.
 *
 * Mirrors the Python sorting course: 6 modules × 3 lessons (3–4 steps each)
 * = hands-on PHP steps that walk a kid from "why sort at all?" to writing each
 * classic algorithm and appreciating *why* the fast ones are fast.
 *
 * Run:   node wp/scripts/create-php-sorting-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'php-sorting-algorithms.json');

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

In this lesson we'll just *look* at sorted vs unsorted data and meet PHP's quickest sort tool: \`sort()\`.
`,
  "Sorting puts things in order so you can find stuff fast 🔎. We're warming up — soon you'll write the algorithms yourself!",
  [
    step(1, 4, 'A messy shopping list',
      "Run this — see how scattered the items look. Use `implode` to print them nicely.",
      `$items = ["milk", "apples", "bread", "cheese", "biscuits"];\necho implode(", ", $items);\n`,
      `milk, apples, bread, cheese, biscuits`),
    step(2, 4, 'Sort the list alphabetically',
      "Call `sort($items)` to put them in alphabetical order (it mutates in place), then `echo implode(\", \", $items);`.",
      `$items = ["milk", "apples", "bread", "cheese", "biscuits"];\n// call sort($items) then echo implode(", ", $items)\n`,
      `apples, biscuits, bread, cheese, milk`),
    step(3, 4, 'Sort numbers',
      "Numbers sort smallest → biggest by default. Sort and print.",
      `$nums = [5, 2, 8, 1, 9, 3];\n// sort then echo implode(", ", $nums)\n`,
      `1, 2, 3, 5, 8, 9`),
    step(4, 4, 'Biggest first',
      "Use `rsort($nums)` to sort in reverse (biggest first).",
      `$nums = [5, 2, 8, 1, 9, 3];\n// rsort, then echo implode(", ", $nums)\n`,
      `9, 8, 5, 3, 2, 1`),
  ]
);

const m1l2 = lesson(
  'python-sort-tools',
  "PHP's sort tools",
  `# 🪄 PHP's sort tools

PHP gives you a whole family of sort functions, plus tricks to sort by anything you like.

| Tool | What it does |
|---|---|
| \`sort($arr)\` | sorts in place (changes the original), returns bool |
| \`rsort($arr)\` | sort in reverse (biggest → smallest) |
| \`usort($arr, $cmp)\` | sort with a custom compare function |

\`sort()\` mutates the array directly. To keep both copies, copy first: \`$copy = $nums; sort($copy);\`.

⚠️ All of PHP's sort functions return \`true\`/\`false\`, **not** the sorted array! The sort happens "in place".
`,
  "PHP sorts in place 🧊 — `sort()` changes the array directly. Copy first to keep both, and use `usort` to sort by anything you like.",
  [
    step(1, 4, 'Copy first to keep the original',
      "Copy the array, sort the copy. Print the original first, then the sorted copy.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$sortedNums = $nums;\nsort($sortedNums);\n// echo the original on one line, sortedNums on the next, joined by commas\n`,
      `5, 2, 8, 1, 9, 3\n1, 2, 3, 5, 8, 9`),
    step(2, 4, 'Sort by length',
      "Use `usort` with a compare function that returns `strlen($a) - strlen($b)` to sort by length.",
      `$words = ["sun", "octopus", "cat", "tomato"];\n// usort by length, then echo implode(", ", $words)\n`,
      `sun, cat, tomato, octopus`),
    step(3, 4, 'Sort pairs by the second item',
      "Each item is a `[name, age]` array. Sort by age (the index-1 item).",
      `$people = [["Sam", 12], ["Lila", 9], ["Theo", 15]];\n// usort by $p[1], then print each pair as "name:age" joined by commas\n// Tip: usort($people, fn($a, $b) => $a[1] - $b[1]);\n$out = [];\nforeach ($people as $p) { $out[] = $p[0] . ":" . $p[1]; }\necho implode(", ", $out);\n`,
      `Lila:9, Sam:12, Theo:15`),
    step(4, 4, 'Reverse-sort the same pairs',
      "Flip the compare to `$b[1] - $a[1]` for oldest first.",
      `$people = [["Sam", 12], ["Lila", 9], ["Theo", 15]];\n// usort by age, oldest first\n$out = [];\nforeach ($people as $p) { $out[] = $p[0] . ":" . $p[1]; }\necho implode(", ", $out);\n`,
      `Theo:15, Sam:12, Lila:9`),
  ]
);

const m1l3 = lesson(
  'why-learn-algorithms',
  'Why learn the algorithms?',
  `# 🧠 Why learn the algorithms?

PHP already sorts perfectly. So why bother building the algorithms ourselves?

- 🏗️ **They teach you how to think.** Algorithm = recipe. Coding is just writing recipes.
- 🪜 **They show how computers really work.** Every fast app uses these ideas.
- 🏆 **They're a coder rite of passage.** Job interviews still ask about them.

In the next 5 modules you'll write **bubble**, **selection**, **insertion**, **merge** and **quick** sort with your own hands. By the end you'll *get* why "fast" really matters when there are a million items to sort.
`,
  "PHP sorts for us 🪄 — but soon YOU'LL write each algorithm yourself. It's a coder rite of passage!",
  [
    step(1, 3, 'A 100-number sort',
      "Run this. PHP sorts 100 numbers in a blink — even though we have no idea HOW.",
      `$nums = range(100, 1);   // 100 down to 1\nsort($nums);\necho "[" . implode(", ", array_slice($nums, 0, 5)) . "] ... [" . implode(", ", array_slice($nums, -5)) . "]";\n`,
      `[1, 2, 3, 4, 5] ... [96, 97, 98, 99, 100]`),
    step(2, 3, 'A 1000-number sort',
      "Same trick with 1000 numbers. Still instant.",
      `$nums = range(1000, 1);\nsort($nums);\necho count($nums) . " sorted; first: " . $nums[0] . " last: " . $nums[count($nums) - 1];\n`,
      `1000 sorted; first: 1 last: 1000`),
    step(3, 3, 'Preview: how many comparisons?',
      "Bubble sort on n items uses roughly n×n comparisons. For 1000 items that's a million! Quick sort uses only ~10,000. Print the difference.",
      `$n = 1000;\n$bubble = $n * $n;\n$quick = $n * 10;             // rough O(n log n) ≈ n × log2(n)\necho $bubble . " vs " . $quick;\n`,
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
      "Print whether `$a > $b`. Use a ternary or `var_export` so you get `true`/`false`.",
      `$a = 5;\n$b = 2;\n// echo whether $a > $b as "true" or "false"\n`,
      `true`),
    step(2, 4, 'Swap with a temp variable',
      "To swap two values the classic way you need a temporary holder. Use `$tmp = $a;`, then `$a = $b;`, then `$b = $tmp;`.",
      `$a = 5;\n$b = 2;\n// swap $a and $b using a temp variable, then echo "$a $b"\n`,
      `2 5`),
    step(3, 4, "PHP's magic swap",
      "PHP 7.1+ has a beautiful one-liner using array destructuring: `[$a, $b] = [$b, $a];`. Try it.",
      `$a = 5;\n$b = 2;\n// do the one-line swap, then echo "$a $b"\n`,
      `2 5`),
    step(4, 4, 'Swap two array items',
      "Same trick works on array positions: `[$nums[0], $nums[1]] = [$nums[1], $nums[0]];`.",
      `$nums = [9, 4, 7];\n// swap the first two items, then echo implode(", ", $nums)\n`,
      `4, 9, 7`),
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
      "Compare `$nums[0]` and `$nums[1]`. If out of order, swap. Print the array.",
      `$nums = [3, 1, 4, 2];\nif ($nums[0] > $nums[1]) {\n    [$nums[0], $nums[1]] = [$nums[1], $nums[0]];\n}\necho implode(", ", $nums);\n`,
      `1, 3, 4, 2`),
    step(2, 4, 'Walk every pair',
      "Loop `$i` from 0 up to (but not including) `count($nums) - 1` and swap each out-of-order pair. The biggest should land at the end.",
      `$nums = [3, 1, 4, 2];\nfor ($i = 0; $i < count($nums) - 1; $i++) {\n    if ($nums[$i] > $nums[$i + 1]) {\n        [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n    }\n}\necho implode(", ", $nums);\n`,
      `1, 3, 2, 4`),
    step(3, 4, 'Is the list sorted yet?',
      "Look at the previous output: `1, 3, 2, 4`. The biggest (4) is in place, but the 3 and 2 are still in the wrong order. One pass isn't enough!",
      `$arr = [1, 3, 2, 4];\n$copy = $arr;\nsort($copy);\necho "After one pass: " . implode(", ", $arr) . "\\n";\necho "Sorted? " . ($arr === $copy ? "true" : "false");\n`,
      `After one pass: 1, 3, 2, 4\nSorted? false`),
    step(4, 4, 'Two passes',
      "Run two passes back-to-back. Print after each pass.",
      `$nums = [3, 1, 4, 2];\nfor ($pass = 0; $pass < 2; $pass++) {           // two passes\n    for ($i = 0; $i < count($nums) - 1; $i++) {\n        if ($nums[$i] > $nums[$i + 1]) {\n            [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n        }\n    }\n    echo implode(", ", $nums) . "\\n";\n}\n`,
      `1, 3, 2, 4\n1, 2, 3, 4\n`),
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
      "Wrap the inner loop in an outer loop that runs `count($nums)` times.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$n = count($nums);\nfor ($pass = 0; $pass < $n; $pass++) {\n    for ($i = 0; $i < $n - 1; $i++) {\n        if ($nums[$i] > $nums[$i + 1]) {\n            [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n        }\n    }\n}\necho implode(", ", $nums);\n`,
      `1, 2, 3, 5, 8, 9`),
    step(2, 4, 'Wrap it in a function',
      "Move the algorithm into `bubble_sort($nums)` and return the sorted array. Then call it.",
      `function bubble_sort($nums) {\n    $n = count($nums);\n    for ($pass = 0; $pass < $n; $pass++) {\n        for ($i = 0; $i < $n - 1; $i++) {\n            if ($nums[$i] > $nums[$i + 1]) {\n                [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n            }\n        }\n    }\n    return $nums;\n}\n\necho implode(", ", bubble_sort([7, 3, 1, 5, 2]));\n`,
      `1, 2, 3, 5, 7`),
    step(3, 4, 'Try it on another list',
      "Reuse the function with a different array.",
      `function bubble_sort($nums) {\n    $n = count($nums);\n    for ($pass = 0; $pass < $n; $pass++) {\n        for ($i = 0; $i < $n - 1; $i++) {\n            if ($nums[$i] > $nums[$i + 1]) {\n                [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n            }\n        }\n    }\n    return $nums;\n}\n\necho implode(", ", bubble_sort([4, 1, 9, 6, 2, 8, 5, 3, 7]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
    step(4, 4, 'Smart bubble sort with early exit',
      "Add a `$swapped` flag. If a pass made no swaps, the list is already sorted — `break` out early.",
      `function bubble_sort($nums) {\n    $n = count($nums);\n    for ($pass = 0; $pass < $n; $pass++) {\n        $swapped = false;\n        for ($i = 0; $i < $n - 1; $i++) {\n            if ($nums[$i] > $nums[$i + 1]) {\n                [$nums[$i], $nums[$i + 1]] = [$nums[$i + 1], $nums[$i]];\n                $swapped = true;\n            }\n        }\n        if (!$swapped) break;\n    }\n    return $nums;\n}\n\necho implode(", ", bubble_sort([1, 2, 3, 4, 5]));   // already sorted — only one pass!\n`,
      `1, 2, 3, 4, 5`),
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

PHP has \`min()\` built in. But the algorithm needs to do it manually, because that's how real algorithms work under the hood — and because once we know the **position** of the smallest, we can swap it.
`,
  "Selection sort starts with finding the smallest 🎯. PHP has `min()`, but we'll also do it by hand because the algorithm needs the INDEX, not just the value.",
  [
    step(1, 4, 'Use min()',
      "Print the smallest number in the array using PHP's `min()`.",
      `$nums = [5, 2, 8, 1, 9, 3];\n// echo the smallest\n`,
      `1`),
    step(2, 4, 'Find its position',
      "Use `array_search` to print *where* the smallest is.",
      `$nums = [5, 2, 8, 1, 9, 3];\n// echo the index of the smallest (array_search + min)\n`,
      `3`),
    step(3, 4, 'Find smallest by hand',
      "Real algorithms don't use built-ins. Loop and track the smallest position yourself.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$smallestPos = 0;\nfor ($i = 1; $i < count($nums); $i++) {\n    if ($nums[$i] < $nums[$smallestPos]) {\n        $smallestPos = $i;\n    }\n}\necho $smallestPos;\n`,
      `3`),
    step(4, 4, 'Find smallest in a section',
      "Start at index 2 instead of 0 — find the smallest of what's left from there.",
      `$nums = [1, 2, 8, 5, 9, 3];\n$start = 2;\n$smallestPos = $start;\nfor ($i = $start + 1; $i < count($nums); $i++) {\n    if ($nums[$i] < $nums[$smallestPos]) {\n        $smallestPos = $i;\n    }\n}\necho $smallestPos;\n`,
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
      `$nums = [5, 2, 8, 1, 9, 3];\n$smallestPos = 0;\nfor ($i = 1; $i < count($nums); $i++) {\n    if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n}\n[$nums[0], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[0]];\necho implode(", ", $nums);\n`,
      `1, 2, 8, 5, 9, 3`),
    step(2, 4, 'Round 2: smallest of rest to position 1',
      "After round 1 the list is `1, 2, 8, 5, 9, 3`. Find smallest from index 1 onwards, swap with index 1.",
      `$nums = [1, 2, 8, 5, 9, 3];\n$start = 1;\n$smallestPos = $start;\nfor ($i = $start + 1; $i < count($nums); $i++) {\n    if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n}\n[$nums[$start], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[$start]];\necho implode(", ", $nums);\n`,
      `1, 2, 8, 5, 9, 3`),
    step(3, 4, 'Round 3 — see the pattern',
      "Now from index 2. Notice the same code with `$start = 2`.",
      `$nums = [1, 2, 8, 5, 9, 3];\n$start = 2;\n$smallestPos = $start;\nfor ($i = $start + 1; $i < count($nums); $i++) {\n    if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n}\n[$nums[$start], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[$start]];\necho implode(", ", $nums);\n`,
      `1, 2, 3, 5, 9, 8`),
    step(4, 4, 'Wrap rounds in a loop',
      "The `$start` value goes 0, 1, 2, ... — a `for` loop! Run the whole thing.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$n = count($nums);\nfor ($start = 0; $start < $n; $start++) {\n    $smallestPos = $start;\n    for ($i = $start + 1; $i < $n; $i++) {\n        if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n    }\n    [$nums[$start], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[$start]];\n}\necho implode(", ", $nums);\n`,
      `1, 2, 3, 5, 8, 9`),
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
      "Bundle the algorithm into a function and return the sorted array.",
      `function selection_sort($nums) {\n    $n = count($nums);\n    for ($start = 0; $start < $n; $start++) {\n        $smallestPos = $start;\n        for ($i = $start + 1; $i < $n; $i++) {\n            if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n        }\n        [$nums[$start], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[$start]];\n    }\n    return $nums;\n}\n\necho implode(", ", selection_sort([7, 3, 1, 5, 2]));\n`,
      `1, 2, 3, 5, 7`),
    step(2, 3, 'Test on a longer list',
      "Same function, longer array.",
      `function selection_sort($nums) {\n    $n = count($nums);\n    for ($start = 0; $start < $n; $start++) {\n        $smallestPos = $start;\n        for ($i = $start + 1; $i < $n; $i++) {\n            if ($nums[$i] < $nums[$smallestPos]) $smallestPos = $i;\n        }\n        [$nums[$start], $nums[$smallestPos]] = [$nums[$smallestPos], $nums[$start]];\n    }\n    return $nums;\n}\n\necho implode(", ", selection_sort([6, 1, 8, 3, 9, 2, 7, 4, 5]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
    step(3, 3, 'Sort descending',
      "Flip the comparison from `<` to `>` to pick the LARGEST each round.",
      `function selection_sort_desc($nums) {\n    $n = count($nums);\n    for ($start = 0; $start < $n; $start++) {\n        $largestPos = $start;\n        for ($i = $start + 1; $i < $n; $i++) {\n            if ($nums[$i] > $nums[$largestPos]) $largestPos = $i;\n        }\n        [$nums[$start], $nums[$largestPos]] = [$nums[$largestPos], $nums[$start]];\n    }\n    return $nums;\n}\n\necho implode(", ", selection_sort_desc([7, 3, 1, 5, 2]));\n`,
      `7, 5, 3, 2, 1`),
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
      `$hand = [5];\n$newCard = 2;\n// insert $newCard so $hand stays sorted, then echo implode(", ", $hand)\n`,
      `2, 5`),
    step(2, 3, 'Insert into a 3-card hand',
      "Sorted hand `[1, 4, 7]`, new `5`. Use `array_splice($hand, $index, 0, [$newCard])` to place it.",
      `$hand = [1, 4, 7];\n$newCard = 5;\n// Tip: find the right index, then array_splice($hand, $index, 0, [$newCard])\necho implode(", ", $hand);\n`,
      `1, 4, 5, 7`),
    step(3, 3, 'Where does it go?',
      "Print the index where `5` should land in `[1, 4, 7, 9]`. (Hint: count how many items are < 5.)",
      `$hand = [1, 4, 7, 9];\n$newCard = 5;\n// echo the index where $newCard belongs\n`,
      `2`),
  ]
);

const m4l2 = lesson(
  'shift-right-pattern',
  'The shift-right pattern',
  `# ➡️ The shift-right pattern

PHP's \`array_splice()\` is doing a lot of work for us behind the scenes. To understand the real algorithm we'll do it by hand: **shift the bigger numbers right** to make room, then drop the new value into the gap.

This is the engine room of insertion sort. Once you've done it for one card, you do it for every card.
`,
  "To insert without `array_splice()` we shift the big numbers right one slot ➡️, then drop the new value into the gap.",
  [
    step(1, 4, 'Shift one item right',
      "Position 4 is empty (`0`). Copy `$nums[3]` into `$nums[4]` to shift it right. Print.",
      `$nums = [1, 4, 7, 9, 0];   // last slot is a placeholder\n$nums[4] = $nums[3];\necho implode(", ", $nums);\n`,
      `1, 4, 7, 9, 9`),
    step(2, 4, 'Shift only the bigger ones',
      "Walk left from the end. While the item is bigger than 5, shift it right.",
      `$nums = [1, 4, 7, 9, 0];   // placeholder at end\n$newValue = 5;\n$i = 3;\nwhile ($i >= 0 && $nums[$i] > $newValue) {\n    $nums[$i + 1] = $nums[$i];\n    $i -= 1;\n}\necho implode(", ", $nums);\n`,
      `1, 4, 7, 7, 9`),
    step(3, 4, 'Drop the new value in',
      "After the loop, `$i + 1` is the gap. Put `$newValue` there.",
      `$nums = [1, 4, 7, 9, 0];\n$newValue = 5;\n$i = 3;\nwhile ($i >= 0 && $nums[$i] > $newValue) {\n    $nums[$i + 1] = $nums[$i];\n    $i -= 1;\n}\n$nums[$i + 1] = $newValue;\necho implode(", ", $nums);\n`,
      `1, 4, 5, 7, 9`),
    step(4, 4, 'Do the same on a tiny list',
      "Treat `$nums[0]` as already sorted. Insert `$nums[1]` into the right spot.",
      `$nums = [3, 1];\n$current = $nums[1];\n$i = 0;\nwhile ($i >= 0 && $nums[$i] > $current) {\n    $nums[$i + 1] = $nums[$i];\n    $i -= 1;\n}\n$nums[$i + 1] = $current;\necho implode(", ", $nums);\n`,
      `1, 3`),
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
      "Walk `$pos` from 1 to the end. For each, insert `$nums[$pos]` into the sorted left.",
      `$nums = [5, 2, 8, 1, 9, 3];\nfor ($pos = 1; $pos < count($nums); $pos++) {\n    $current = $nums[$pos];\n    $i = $pos - 1;\n    while ($i >= 0 && $nums[$i] > $current) {\n        $nums[$i + 1] = $nums[$i];\n        $i -= 1;\n    }\n    $nums[$i + 1] = $current;\n}\necho implode(", ", $nums);\n`,
      `1, 2, 3, 5, 8, 9`),
    step(2, 4, 'Wrap it in a function',
      "Move it into `insertion_sort($nums)` and return the sorted array.",
      `function insertion_sort($nums) {\n    for ($pos = 1; $pos < count($nums); $pos++) {\n        $current = $nums[$pos];\n        $i = $pos - 1;\n        while ($i >= 0 && $nums[$i] > $current) {\n            $nums[$i + 1] = $nums[$i];\n            $i -= 1;\n        }\n        $nums[$i + 1] = $current;\n    }\n    return $nums;\n}\n\necho implode(", ", insertion_sort([4, 1, 3, 2, 5]));\n`,
      `1, 2, 3, 4, 5`),
    step(3, 4, 'Try a longer list',
      "Same function, more items.",
      `function insertion_sort($nums) {\n    for ($pos = 1; $pos < count($nums); $pos++) {\n        $current = $nums[$pos];\n        $i = $pos - 1;\n        while ($i >= 0 && $nums[$i] > $current) {\n            $nums[$i + 1] = $nums[$i];\n            $i -= 1;\n        }\n        $nums[$i + 1] = $current;\n    }\n    return $nums;\n}\n\necho implode(", ", insertion_sort([9, 4, 7, 1, 8, 3, 2, 6, 5]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
    step(4, 4, 'Watch it FLY on a sorted list',
      "On `[1, 2, 3, 4, 5]`, the inner `while` never runs — each step exits immediately. That's why insertion sort is fast on near-sorted data.",
      `function insertion_sort($nums) {\n    $work = 0;\n    for ($pos = 1; $pos < count($nums); $pos++) {\n        $current = $nums[$pos];\n        $i = $pos - 1;\n        while ($i >= 0 && $nums[$i] > $current) {\n            $nums[$i + 1] = $nums[$i];\n            $i -= 1;\n            $work += 1;\n        }\n        $nums[$i + 1] = $current;\n    }\n    return [$nums, $work];\n}\n\n[$result, $work] = insertion_sort([1, 2, 3, 4, 5]);\necho implode(", ", $result) . " — shifts: " . $work;\n`,
      `1, 2, 3, 4, 5 — shifts: 0`),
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
      "Use `intdiv` and `array_slice` to find the midpoint. Print left then right on separate lines.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$mid = intdiv(count($nums), 2);\n$left = array_slice($nums, 0, $mid);\n$right = array_slice($nums, $mid);\necho implode(", ", $left) . "\\n";\necho implode(", ", $right);\n`,
      `5, 2, 8\n1, 9, 3`),
    step(2, 4, 'Split an odd-length list',
      "What happens with 7 items? `intdiv` rounds down, so right is one bigger.",
      `$nums = [5, 2, 8, 1, 9, 3, 7];\n$mid = intdiv(count($nums), 2);\necho implode(", ", array_slice($nums, 0, $mid)) . "\\n";\necho implode(", ", array_slice($nums, $mid));\n`,
      `5, 2, 8\n1, 9, 3, 7`),
    step(3, 4, 'Split again — and again',
      "Split each half in half. After 2 levels we have 4 tiny pieces.",
      `$nums = [5, 2, 8, 1];\n$mid = intdiv(count($nums), 2);\n$left = array_slice($nums, 0, $mid);\n$right = array_slice($nums, $mid);\necho implode(", ", array_slice($left, 0, 1)) . " " . implode(", ", array_slice($left, 1)) . " " . implode(", ", array_slice($right, 0, 1)) . " " . implode(", ", array_slice($right, 1));\n`,
      `5 2 8 1`),
    step(4, 4, 'When can we stop splitting?',
      "An array of length 1 is *already sorted*! That's where the splitting stops. Print which arrays in `[[5], [2], [8], [1]]` are already sorted.",
      `$pieces = [[5], [2], [8], [1]];\nforeach ($pieces as $p) {\n    echo "[" . implode(", ", $p) . "] sorted? " . (count($p) <= 1 ? "true" : "false") . "\\n";\n}\n`,
      `[5] sorted? true\n[2] sorted? true\n[8] sorted? true\n[1] sorted? true\n`),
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
    step(1, 4, 'Trying with array_merge',
      "Could we just glue the two halves together with `array_merge`? Let's see — it doesn't actually sort them!",
      `$left = [1, 4, 7];\n$right = [2, 3, 8];\necho implode(", ", array_merge($left, $right));\n`,
      `1, 4, 7, 2, 3, 8`),
    step(2, 4, 'Two-pointer merge',
      "Walk pointers `$i` on left and `$j` on right. Take the smaller, advance that pointer.",
      `$left = [1, 4, 7];\n$right = [2, 3, 8];\n$merged = [];\n$i = 0; $j = 0;\nwhile ($i < count($left) && $j < count($right)) {\n    if ($left[$i] <= $right[$j]) {\n        $merged[] = $left[$i];\n        $i += 1;\n    } else {\n        $merged[] = $right[$j];\n        $j += 1;\n    }\n}\necho implode(", ", $merged);\n`,
      `1, 2, 3, 4, 7`),
    step(3, 4, 'Add the leftovers',
      "One array runs out before the other. Add whatever's left.",
      `$left = [1, 4, 7];\n$right = [2, 3, 8];\n$merged = [];\n$i = 0; $j = 0;\nwhile ($i < count($left) && $j < count($right)) {\n    if ($left[$i] <= $right[$j]) { $merged[] = $left[$i]; $i += 1; }\n    else { $merged[] = $right[$j]; $j += 1; }\n}\nwhile ($i < count($left)) { $merged[] = $left[$i]; $i += 1; }\nwhile ($j < count($right)) { $merged[] = $right[$j]; $j += 1; }\necho implode(", ", $merged);\n`,
      `1, 2, 3, 4, 7, 8`),
    step(4, 4, 'Wrap it in merge()',
      "Move it into a function `merge($left, $right)` and test.",
      `function merge($left, $right) {\n    $merged = [];\n    $i = 0; $j = 0;\n    while ($i < count($left) && $j < count($right)) {\n        if ($left[$i] <= $right[$j]) { $merged[] = $left[$i]; $i += 1; }\n        else { $merged[] = $right[$j]; $j += 1; }\n    }\n    while ($i < count($left)) { $merged[] = $left[$i]; $i += 1; }\n    while ($j < count($right)) { $merged[] = $right[$j]; $j += 1; }\n    return $merged;\n}\n\necho implode(", ", merge([1, 5, 9], [2, 4, 6]));\n`,
      `1, 2, 4, 5, 6, 9`),
  ]
);

const m5l3 = lesson(
  'merge-sort-full',
  'The recursive merge sort',
  `# 🪞 The recursive merge sort

Time to combine **split** + **merge** into one elegant function.

The trick is **recursion**: \`merge_sort\` calls itself on each half. Each half is smaller, so each recursive call is a smaller problem — until we reach arrays of size 1 (the base case), which are sorted by definition.

This is your first real algorithm that calls itself. It looks magical when it works! 🪄
`,
  "Recursion! `merge_sort` calls itself on each half 🪞. Base case: an array of 1 is already sorted. Then merge the halves back.",
  [
    step(1, 4, 'Base case: size 1',
      "If the array has 0 or 1 items, return it unchanged (it's already sorted).",
      `function merge_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    return $nums;  // we'll fix this for bigger lists next\n}\n\necho "[" . implode(", ", merge_sort([7])) . "]\\n";\necho "[" . implode(", ", merge_sort([])) . "]";\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive split',
      "For bigger arrays: split, sort each half by *calling merge_sort on it*, then merge.",
      `function merge($left, $right) {\n    $out = []; $i = 0; $j = 0;\n    while ($i < count($left) && $j < count($right)) {\n        if ($left[$i] <= $right[$j]) { $out[] = $left[$i]; $i += 1; }\n        else { $out[] = $right[$j]; $j += 1; }\n    }\n    while ($i < count($left)) { $out[] = $left[$i]; $i += 1; }\n    while ($j < count($right)) { $out[] = $right[$j]; $j += 1; }\n    return $out;\n}\n\nfunction merge_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $mid = intdiv(count($nums), 2);\n    $left = merge_sort(array_slice($nums, 0, $mid));\n    $right = merge_sort(array_slice($nums, $mid));\n    return merge($left, $right);\n}\n\necho implode(", ", merge_sort([5, 2, 8, 1]));\n`,
      `1, 2, 5, 8`),
    step(3, 4, 'Test on a longer list',
      "9 items, fully mixed.",
      `function merge($left, $right) {\n    $out = []; $i = 0; $j = 0;\n    while ($i < count($left) && $j < count($right)) {\n        if ($left[$i] <= $right[$j]) { $out[] = $left[$i]; $i += 1; }\n        else { $out[] = $right[$j]; $j += 1; }\n    }\n    while ($i < count($left)) { $out[] = $left[$i]; $i += 1; }\n    while ($j < count($right)) { $out[] = $right[$j]; $j += 1; }\n    return $out;\n}\n\nfunction merge_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $mid = intdiv(count($nums), 2);\n    return merge(merge_sort(array_slice($nums, 0, $mid)), merge_sort(array_slice($nums, $mid)));\n}\n\necho implode(", ", merge_sort([9, 4, 7, 1, 8, 3, 2, 6, 5]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
    step(4, 4, 'Sort strings too',
      "Same algorithm works on anything that supports `<=`. Try sorting names.",
      `function merge($left, $right) {\n    $out = []; $i = 0; $j = 0;\n    while ($i < count($left) && $j < count($right)) {\n        if ($left[$i] <= $right[$j]) { $out[] = $left[$i]; $i += 1; }\n        else { $out[] = $right[$j]; $j += 1; }\n    }\n    while ($i < count($left)) { $out[] = $left[$i]; $i += 1; }\n    while ($j < count($right)) { $out[] = $right[$j]; $j += 1; }\n    return $out;\n}\n\nfunction merge_sort($items) {\n    if (count($items) <= 1) return $items;\n    $mid = intdiv(count($items), 2);\n    return merge(merge_sort(array_slice($items, 0, $mid)), merge_sort(array_slice($items, $mid)));\n}\n\necho implode(", ", merge_sort(["Theo", "Sam", "Lila", "Mia"]));\n`,
      `Lila, Mia, Sam, Theo`),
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
      `$nums = [5, 2, 8, 1, 9, 3];\n$pivot = $nums[0];\necho $pivot;\n`,
      `5`),
    step(2, 4, 'Group by pivot',
      "Walk the rest of the array. Put each item in `smaller` or `bigger`.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$pivot = $nums[0];\n$rest = array_slice($nums, 1);\n$smaller = [];\n$bigger = [];\nforeach ($rest as $x) {\n    if ($x < $pivot) $smaller[] = $x;\n    else $bigger[] = $x;\n}\necho implode(", ", $smaller) . "\\n";\necho implode(", ", $bigger);\n`,
      `2, 1, 3\n8, 9`),
    step(3, 4, 'PHP one-liner version',
      "PHP's `array_filter` filters in one line. ⚠️ It keeps the original keys, so wrap with `array_values` to re-index!",
      `$nums = [5, 2, 8, 1, 9, 3];\n$pivot = $nums[0];\n$rest = array_slice($nums, 1);\n$smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n$bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\necho implode(", ", $smaller) . "\\n";\necho implode(", ", $bigger);\n`,
      `2, 1, 3\n8, 9`),
    step(4, 4, 'Glue it back',
      "Combine `smaller`, `[pivot]`, and `bigger` with `array_merge`. The pivot is now between two unsorted groups.",
      `$nums = [5, 2, 8, 1, 9, 3];\n$pivot = $nums[0];\n$rest = array_slice($nums, 1);\n$smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n$bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\necho implode(", ", array_merge($smaller, [$pivot], $bigger));\n`,
      `2, 1, 3, 5, 8, 9`),
  ]
);

const m6l2 = lesson(
  'quick-sort-recursive',
  'The recursive sort',
  `# 🪞 The recursive sort

The two groups (\`smaller\` and \`bigger\`) aren't sorted yet — but we have a tool for sorting any array: **\`quick_sort\` itself!** Just call it on each group.

Base case (the part that stops the recursion): an empty array or an array with one item is already sorted. Done!
`,
  "The smaller and bigger groups need sorting — just call quick_sort on each 🪞. Base case: empty/single-item arrays are already sorted.",
  [
    step(1, 4, 'Add the base case',
      "If the array has 0 or 1 items, return it.",
      `function quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    return $nums;  // we'll add the recursion next\n}\n\necho "[" . implode(", ", quick_sort([7])) . "]\\n";\necho "[" . implode(", ", quick_sort([])) . "]";\n`,
      `[7]\n[]`),
    step(2, 4, 'Recursive call on both halves',
      "Glue: `array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger))`.",
      `function quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $pivot = $nums[0];\n    $rest = array_slice($nums, 1);\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort([5, 2, 8, 1, 9, 3]));\n`,
      `1, 2, 3, 5, 8, 9`),
    step(3, 4, 'Tricky list with duplicates and a negative',
      "Quick sort handles duplicates fine because of the `>=` split.",
      `function quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $pivot = $nums[0];\n    $rest = array_slice($nums, 1);\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort([3, -1, 4, 1, 5, 9, 2, 6, 5, 3, 5]));\n`,
      `-1, 1, 2, 3, 3, 4, 5, 5, 5, 6, 9`),
    step(4, 4, 'Sort words too',
      "Strings compare alphabetically with `<` and `>=`, so quick_sort works on words straight away.",
      `function quick_sort($items) {\n    if (count($items) <= 1) return $items;\n    $pivot = $items[0];\n    $rest = array_slice($items, 1);\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort(["banana", "apple", "cherry", "date"]));\n`,
      `apple, banana, cherry, date`),
  ]
);

const m6l3 = lesson(
  'pivot-choice-matters',
  'Pivot choice matters',
  `# 🤔 Pivot choice matters

We always picked **the first element** as the pivot. That's the simplest choice, but it has a problem: if the array is already sorted, the pivot is always the smallest, and quick sort runs slower than bubble sort! 😱

In real code, pros pick the **middle** element, or a **random** one, to avoid this worst case. Let's try a couple of variations.
`,
  "Picking the wrong pivot is slow 🐢 — especially on sorted data! Real-world quick sort picks the middle or a random item to stay fast.",
  [
    step(1, 3, 'First-pivot on sorted input',
      "Quick sort runs, but it does a lot more work behind the scenes. The output is still correct.",
      `function quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $pivot = $nums[0];\n    $rest = array_slice($nums, 1);\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort([1, 2, 3, 4, 5]));\n`,
      `1, 2, 3, 4, 5`),
    step(2, 3, 'Middle pivot — better balance',
      "Picking the middle item splits the array more evenly. Same algorithm, just a different pivot.",
      `function quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $mid = intdiv(count($nums), 2);\n    $pivot = $nums[$mid];\n    $rest = array_merge(array_slice($nums, 0, $mid), array_slice($nums, $mid + 1));\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort([5, 2, 8, 1, 9, 3, 7, 4, 6]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
    step(3, 3, 'Random pivot — always fast on average',
      "Pick a random pivot so an attacker can't feed you the worst-case input. PHP's `mt_srand` makes the random sequence reproducible.",
      `mt_srand(0);   // makes the example reproducible\n\nfunction quick_sort($nums) {\n    if (count($nums) <= 1) return $nums;\n    $p = mt_rand(0, count($nums) - 1);\n    $pivot = $nums[$p];\n    $rest = array_merge(array_slice($nums, 0, $p), array_slice($nums, $p + 1));\n    $smaller = array_values(array_filter($rest, fn($x) => $x < $pivot));\n    $bigger  = array_values(array_filter($rest, fn($x) => $x >= $pivot));\n    return array_merge(quick_sort($smaller), [$pivot], quick_sort($bigger));\n}\n\necho implode(", ", quick_sort([5, 2, 8, 1, 9, 3, 7, 4, 6]));\n`,
      `1, 2, 3, 4, 5, 6, 7, 8, 9`),
  ]
);

// ────────────────────────────────────────────────────────────────────
// Assemble the course
// ────────────────────────────────────────────────────────────────────

const course = {
  slug: 'php-sorting-algorithms',
  title: 'PHP: Sorting Algorithms',
  description:
    "Learn how computers put things in order with PHP. From bubble sort to quick sort, you'll build each classic algorithm step by step — and find out why 'fast' really means something when there are a million items to sort.",
  language: 'php',
  lockLessons: false,
  isPublished: true,
  sortOrder: 30,
  minAge: 11,
  modules: [
    module_('why-sort', 'Module 1: Why Sort?',
      "🌟 Why sorting matters, plus a tour of PHP's built-in sort tools. Warm-up before we build the algorithms ourselves.",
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
      "⚡ Pick a pivot, split smaller/bigger, recurse. The fastest of the classic sorts on average.",
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
