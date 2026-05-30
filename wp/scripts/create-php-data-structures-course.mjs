#!/usr/bin/env node
/**
 * Generate the "PHP: Data Structures" course JSON.
 *
 * Mirrors the Python data-structures course step-for-step, translated to
 * idiomatic PHP. 6 modules × 3 lessons × 3-4 steps:
 *   - Arrays (still slug 'lists')   → Spotify playlists, photo galleries
 *   - Stacks                         → Ctrl+Z, browser Back button, pancakes
 *   - Queues                         → school canteen line, printer jobs, hot potato
 *   - Trees                          → file system folders, family tree
 *   - Binary trees/BST               → tournament brackets, the "20 questions" game
 *   - Graphs                         → Instagram followers, Google Maps roads
 *
 * Run:   node wp/scripts/create-php-data-structures-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'php-data-structures.json');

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
// Module 1 — Arrays (slug stays 'lists' for parallelism with Python)
// ════════════════════════════════════════════════════════════════════

const m1l1 = lesson(
  'why-data-structures',
  'Why data structures? Meet the array',
  `# 📦 Why data structures?

Every program ever written needs to **store and organise data**. But not all data is the same shape — a shopping list, a phone's photo album, a Snapchat friend network, and a Google Maps route are all "data," but they need totally different containers.

That's what **data structures** are: different ways to store data, each great at one kind of job.

| Real-world thing | Best data structure | We'll meet it in… |
|---|---|---|
| 🎵 Spotify playlist | Array | Module 1 (today!) |
| ⏪ Browser Back button | Stack | Module 2 |
| 🍦 Line at the ice-cream shop | Queue | Module 3 |
| 📂 Computer folders & files | Tree | Module 4 |
| 🏆 Tournament brackets | Binary tree | Module 5 |
| 👥 Instagram follower network | Graph | Module 6 |

The simplest and most-used data structure is the **array** (Python calls it a *list*). Let's start there.
`,
  "An array is the simplest container in PHP 📋. Think shopping list, playlist, photo album — anything ordered. We'll meet 5 other structures across the course.",
  [
    step(1, 4, 'Build a playlist',
      "Make an array of your favourite songs and print it as JSON so the brackets show up.",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// echo the playlist using json_encode\n`,
      `["Espresso","Cruel Summer","Flowers","As It Was"]`),
    step(2, 4, 'First and last song',
      "Print the first song (index 0) and the last (`end($playlist)`).",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// echo the first song with a newline\n// echo the last song\n`,
      `Espresso\nAs It Was`),
    step(3, 4, 'How many songs?',
      "Use `count()` to print the length of the playlist.",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// echo count($playlist)\n`,
      `4`),
    step(4, 4, 'Add a song',
      "Use `$playlist[] = ...` to add `\"Anti-Hero\"` to the end. Print the new playlist as JSON.",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// add "Anti-Hero", then echo json_encode($playlist)\n`,
      `["Espresso","Cruel Summer","Flowers","As It Was","Anti-Hero"]`),
  ]
);

const m1l2 = lesson(
  'working-with-lists',
  'Working with arrays',
  `# 🛠️ Arrays are flexible

Arrays give you a whole toolbox for managing ordered data:

| Operation | What it does |
|---|---|
| \`$arr[] = $x;\` | add to the end |
| \`array_unshift($arr, $x);\` | add to the front |
| \`array_splice($arr, $i, 1);\` | remove 1 item at position \`i\` |
| \`array_pop($arr);\` | remove and return the last item |
| \`array_slice($arr, $a, $b - $a);\` | a *slice* — gets items \`a\` through \`b-1\` |

Think of a Spotify playlist again: \`$arr[] = $x\` is "add to bottom," \`array_unshift\` is "make this the next song," \`array_splice\` is "delete from playlist."
`,
  "Arrays shine for ordered data 🎯. push, unshift, splice, slice — your everyday toolkit.",
  [
    step(1, 4, 'Insert at the top',
      "Use `array_unshift($playlist, \"New Song\")` to put it at position 0 (the new top track).",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers"];\n// array_unshift "New Song", then echo json_encode($playlist)\n`,
      `["New Song","Espresso","Cruel Summer","Flowers"]`),
    step(2, 4, 'Remove a song by name',
      "Find the index with `array_search(\"Flowers\", $playlist)` then `array_splice($playlist, $i, 1)`. Print the result as JSON.",
      `<?php\n$playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// remove "Flowers", then echo json_encode($playlist)\n`,
      `["Espresso","Cruel Summer","As It Was"]`),
    step(3, 4, 'Get a slice',
      "Print the middle three songs (indexes 1, 2, 3) using `array_slice($playlist, 1, 3)`.",
      `<?php\n$playlist = ["A", "B", "C", "D", "E"];\n// echo json_encode(array_slice($playlist, 1, 3))\n`,
      `["B","C","D"]`),
    step(4, 4, 'Reverse the playlist',
      "Use `array_reverse($playlist)` to flip the order, then print as JSON.",
      `<?php\n$playlist = ["A", "B", "C", "D", "E"];\n// reverse it, then echo as JSON\n`,
      `["E","D","C","B","A"]`),
  ]
);

const m1l3 = lesson(
  'when-lists-shine',
  "When arrays shine (and when they don't)",
  `# ⚖️ Fast at the back, slow at the front

Arrays in PHP (just like in most languages) are stored as a continuous block of data. That makes them:

- ✅ **Instant** for adding to the END (\`$arr[] = $x\`) or reading by index (\`$arr[100]\`)
- ❌ **Slow** for adding to the START (everything has to shift over)
- ❌ **Slow** for searching by value (you have to scan)

When you need fast front-add or fast lookup, you reach for **other structures** — which is exactly what the rest of this course is about!
`,
  "Arrays are fast at the END but slow at the FRONT 🐢. That's exactly why other data structures exist — they make different jobs fast.",
  [
    step(1, 4, 'Build a big array with push',
      "Build an array of 10 numbers using `$nums[] = $i` in a loop and print its length.",
      `<?php\n$nums = [];\nfor ($i = 0; $i < 10; $i++) {\n    $nums[] = $i;\n}\necho count($nums);\n`,
      `10`),
    step(2, 4, 'Inserting at the front is slower',
      "Build the same 10 numbers using `array_unshift` instead. Same result, much more work behind the scenes for big arrays!",
      `<?php\n$nums = [];\nfor ($i = 0; $i < 10; $i++) {\n    array_unshift($nums, $i);\n}\necho json_encode($nums);\n`,
      `[9,8,7,6,5,4,3,2,1,0]`),
    step(3, 4, "Search with 'in_array'",
      "Check whether a value is in the array with `in_array(9, $nums)`. Print true/false.",
      `<?php\n$nums = [3, 7, 9, 12, 5];\n// echo whether 9 is in $nums as "true" or "false"\n`,
      `true`),
    step(4, 4, 'Highest score',
      "Use `max($scores)` to print the highest score in an array.",
      `<?php\n$scores = [82, 95, 67, 88, 91];\n// echo max($scores)\n`,
      `95`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 2 — Stacks (LIFO)
// ════════════════════════════════════════════════════════════════════

const m2l1 = lesson(
  'stack-idea',
  'The stack idea (LIFO)',
  `# 🥞 Stacks — Last In, First Out

Imagine a stack of pancakes. You can only **add a pancake to the top**, and you can only **eat the top pancake**. You can't grab one from the middle without making a mess. 🥞

That's a **stack**. The nickname is **LIFO** — *Last In, First Out*. Whatever you pushed in last is the first thing to come out.

You use stacks every day without realising:

- ⏪ **Ctrl+Z** in your editor — every action you do gets pushed on a stack; Undo pops the top one off.
- 🌐 **Browser Back button** — every page you visit is pushed; Back pops you back one.
- ⚙️ **Function calls in code** — every time a function calls another, the call gets pushed on the "call stack."

In PHP we just use an array — \`$stack[] = $x\` is push, \`array_pop($stack)\` is pop.
`,
  "Stacks = pancakes 🥞. Last In, First Out. Used everywhere: Undo, browser Back, function calls. In PHP, an array does the job.",
  [
    step(1, 4, 'Push three pancakes',
      "Start with an empty array. Push `\"🥞\"`, `\"🥬\"`, `\"🧀\"`. Print the stack as JSON.",
      `<?php\n$stack = [];\n$stack[] = "🥞";\n$stack[] = "🥬";\n$stack[] = "🧀";\necho json_encode($stack);\n`,
      `["🥞","🥬","🧀"]`),
    step(2, 4, 'Peek the top',
      "The top is `end($stack)` — look but don't take.",
      `<?php\n$stack = ["🥞", "🥬", "🧀"];\n// echo the top of the stack without removing it\n`,
      `🧀`),
    step(3, 4, 'Pop the top',
      "Use `array_pop($stack)` to remove and return the top. Print what came off, then print the stack as JSON.",
      `<?php\n$stack = ["🥞", "🥬", "🧀"];\n$top = array_pop($stack);\necho $top . "\\n";\necho json_encode($stack);\n`,
      `🧀\n["🥞","🥬"]`),
    step(4, 4, 'Browser Back simulator',
      "Visit three pages by pushing. Then click Back twice (`array_pop` twice). Print which page you're on (the top).",
      `<?php\n$history = [];\n$history[] = "home";\n$history[] = "about";\n$history[] = "contact";\narray_pop($history);        // back\narray_pop($history);        // back\necho end($history);\n`,
      `home`),
  ]
);

const m2l2 = lesson(
  'building-stack-class',
  'Build a Stack class',
  `# 🏗️ Wrap it in a class

Using an array directly works, but real codebases wrap data structures in **classes** so the operations have proper names — \`push\`, \`pop\`, \`peek\`, \`isEmpty\`.

This way nobody using your Stack can accidentally do weird array things like \`$stack[5]\` or \`array_unshift($stack, $x)\` that break the LIFO rule.
`,
  "Wrap the array in a class 🏗️ so the API is clean: push, pop, peek, isEmpty. No funny business with random indexes.",
  [
    step(1, 4, 'Empty Stack class',
      "Make a class with an empty `items` array and a method `isEmpty()` that returns whether the stack is empty.",
      `<?php\nclass Stack {\n    private array $items = [];\n\n    public function isEmpty(): bool {\n        return count($this->items) === 0;\n    }\n}\n\n$s = new Stack();\necho $s->isEmpty() ? "true" : "false";\n`,
      `true`),
    step(2, 4, 'Add push() and peek()',
      "Add methods to push a value to the top and peek at the top without removing.",
      `<?php\nclass Stack {\n    private array $items = [];\n    public function isEmpty(): bool { return count($this->items) === 0; }\n    public function push($x): void { $this->items[] = $x; }\n    public function peek() { return end($this->items); }\n}\n\n$s = new Stack();\n$s->push("🥞"); $s->push("🧀");\necho $s->peek();\n`,
      `🧀`),
    step(3, 4, 'Add pop()',
      "Add a `pop()` method that removes and returns the top item.",
      `<?php\nclass Stack {\n    private array $items = [];\n    public function push($x): void { $this->items[] = $x; }\n    public function peek() { return end($this->items); }\n    public function pop() { return array_pop($this->items); }\n    public function isEmpty(): bool { return count($this->items) === 0; }\n}\n\n$s = new Stack();\n$s->push(1); $s->push(2); $s->push(3);\necho $s->pop() . "\\n";\necho $s->pop();\n`,
      `3\n2`),
    step(4, 4, 'Use it as an Undo stack',
      "Use the Stack to record edits, then \"undo\" twice.",
      `<?php\nclass Stack {\n    private array $items = [];\n    public function push($x): void { $this->items[] = $x; }\n    public function pop() { return array_pop($this->items); }\n}\n\n$undo = new Stack();\n$undo->push("typed 'hello'");\n$undo->push("typed ' world'");\n$undo->push("typed '!'");\necho "Undo: " . $undo->pop() . "\\n";\necho "Undo: " . $undo->pop();\n`,
      `Undo: typed '!'\nUndo: typed ' world'`),
  ]
);

const m2l3 = lesson(
  'stacks-in-action',
  'Stacks in action',
  `# 🎬 Stacks in action

Two famous things stacks are perfect for:

1. **Reverse a string** — push every letter, then pop them off (LIFO gives you the reverse).
2. **Check matched brackets** like \`((()))\` vs \`((())\` — push every \`(\`, pop on every \`)\`. If you ever try to pop empty, or end with stuff left, it's unbalanced.

The bracket checker is the classic stack interview question. You're going to write it!
`,
  "Famous stack tricks: reverse a string with push/pop 🔁 and check matching brackets 🧩. Once you see them you spot stacks everywhere.",
  [
    step(1, 3, 'Reverse a string with a stack',
      "Push every letter, then pop them off and join into the reversed string.",
      `<?php\n$stack = [];\n$text = "applity";\nfor ($i = 0; $i < strlen($text); $i++) {\n    $stack[] = $text[$i];\n}\n\n$reversed = "";\nwhile (count($stack) > 0) {\n    $reversed .= array_pop($stack);\n}\necho $reversed;\n`,
      `ytilppa`),
    step(2, 3, 'Are these brackets balanced?',
      "Push every `(`. On every `)`, pop one off. If you try to pop an empty stack or end with stuff left, unbalanced.",
      `<?php\nfunction balanced(string $s): bool {\n    $stack = [];\n    for ($i = 0; $i < strlen($s); $i++) {\n        $ch = $s[$i];\n        if ($ch === "(") {\n            $stack[] = $ch;\n        } elseif ($ch === ")") {\n            if (count($stack) === 0) return false;\n            array_pop($stack);\n        }\n    }\n    return count($stack) === 0;\n}\n\necho (balanced("((()))") ? "true" : "false") . "\\n";\necho balanced("(()))") ? "true" : "false";\n`,
      `true\nfalse`),
    step(3, 3, 'Try the bracket checker on tricky inputs',
      "Test it on a few cases.",
      `<?php\nfunction balanced(string $s): bool {\n    $stack = [];\n    for ($i = 0; $i < strlen($s); $i++) {\n        $ch = $s[$i];\n        if ($ch === "(") { $stack[] = $ch; }\n        elseif ($ch === ")") {\n            if (count($stack) === 0) return false;\n            array_pop($stack);\n        }\n    }\n    return count($stack) === 0;\n}\n\necho (balanced("()()()") ? "true" : "false") . "\\n";\necho (balanced(")(") ? "true" : "false") . "\\n";\necho balanced("") ? "true" : "false";\n`,
      `true\nfalse\ntrue`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 3 — Queues (FIFO)
// ════════════════════════════════════════════════════════════════════

const m3l1 = lesson(
  'queue-idea',
  'The queue idea (FIFO)',
  `# 🍦 Queues — First In, First Out

A queue is exactly what it sounds like: a **line at the shop**. The person who got there FIRST is served FIRST. Nobody likes queue-jumpers!

Nickname: **FIFO** — *First In, First Out*. The opposite of a stack.

Real-world examples:

- 🍦 **Line at the canteen** — first in line gets served first.
- 🖨️ **Print queue** — pages print in the order they were sent.
- 🎮 **Online matchmaking** — first player who clicked "Find Match" gets matched first.
- 🐦 **Notifications** — usually shown oldest-first (or newest, depending on the app!).
`,
  "Queues = line at the shop 🍦. First In, First Out. Used by printers, ticket systems, matchmaking — anywhere fairness matters.",
  [
    step(1, 4, 'Join the line',
      "Use an array. `$queue[] = $x` adds to the back of the line.",
      `<?php\n$queue = [];\n$queue[] = "Alex";\n$queue[] = "Sam";\n$queue[] = "Theo";\necho json_encode($queue);\n`,
      `["Alex","Sam","Theo"]`),
    step(2, 4, 'Who is next?',
      "The front of the line is `$queue[0]`. Print it.",
      `<?php\n$queue = ["Alex", "Sam", "Theo"];\n// echo the next person to be served\n`,
      `Alex`),
    step(3, 4, 'Serve the front',
      "Use `array_shift($queue)` to remove and return the front person. Print them and the remaining queue as JSON.",
      `<?php\n$queue = ["Alex", "Sam", "Theo"];\n$nextPerson = array_shift($queue);\necho "Now serving: " . $nextPerson . "\\n";\necho "Remaining: " . json_encode($queue);\n`,
      `Now serving: Alex\nRemaining: ["Sam","Theo"]`),
    step(4, 4, 'Why array_shift can be slow',
      "`array_shift` works but is slow on big queues — PHP has to reindex everyone. For real big-data queues you'd use `SplQueue`. Below: still using array_shift, but be aware!",
      `<?php\n$queue = ["Alex", "Sam", "Theo"];\n$queue[] = "Mia";              // join back of line\n$first = array_shift($queue);  // serve front\necho $first . "\\n";\necho json_encode($queue);\n`,
      `Alex\n["Sam","Theo","Mia"]`),
  ]
);

const m3l2 = lesson(
  'building-queue-class',
  'Build a Queue class',
  `# 🏗️ Wrap it in a class

Same idea as the Stack class: wrap the data + operations in a class with a clean API — \`enqueue\`, \`dequeue\`, \`peek\`, \`isEmpty\`.

We'll use a plain array inside so the code stays simple. (In real production you might use PHP's \`SplQueue\` for very big queues.)
`,
  "Wrap an array in a Queue class 🏗️: enqueue (join back), dequeue (serve front), peek, isEmpty.",
  [
    step(1, 4, 'Empty Queue class',
      "Class with an `items` array and an `isEmpty()` method.",
      `<?php\nclass Queue {\n    private array $items = [];\n\n    public function isEmpty(): bool {\n        return count($this->items) === 0;\n    }\n}\n\n$q = new Queue();\necho $q->isEmpty() ? "true" : "false";\n`,
      `true`),
    step(2, 4, 'enqueue and peek',
      "Add `enqueue($x)` to push to the back, and `peek()` to see the front.",
      `<?php\nclass Queue {\n    private array $items = [];\n    public function enqueue($x): void { $this->items[] = $x; }\n    public function peek() { return $this->items[0]; }\n    public function isEmpty(): bool { return count($this->items) === 0; }\n}\n\n$q = new Queue();\n$q->enqueue("Alex"); $q->enqueue("Sam");\necho $q->peek();\n`,
      `Alex`),
    step(3, 4, 'dequeue',
      "Add `dequeue()` to pop from the front using `array_shift`.",
      `<?php\nclass Queue {\n    private array $items = [];\n    public function enqueue($x): void { $this->items[] = $x; }\n    public function dequeue() { return array_shift($this->items); }\n    public function peek() { return $this->items[0]; }\n    public function isEmpty(): bool { return count($this->items) === 0; }\n}\n\n$q = new Queue();\n$q->enqueue(1); $q->enqueue(2); $q->enqueue(3);\necho $q->dequeue() . "\\n";\necho $q->dequeue();\n`,
      `1\n2`),
    step(4, 4, 'Run a tiny print queue',
      "Send 3 pages to the printer, then print them in order.",
      `<?php\nclass Queue {\n    private array $items = [];\n    public function enqueue($x): void { $this->items[] = $x; }\n    public function dequeue() { return array_shift($this->items); }\n    public function isEmpty(): bool { return count($this->items) === 0; }\n}\n\n$jobs = new Queue();\n$jobs->enqueue("invoice.pdf");\n$jobs->enqueue("photo.jpg");\n$jobs->enqueue("report.docx");\nwhile (!$jobs->isEmpty()) {\n    echo "Printing: " . $jobs->dequeue() . "\\n";\n}\n`,
      `Printing: invoice.pdf\nPrinting: photo.jpg\nPrinting: report.docx`),
  ]
);

const m3l3 = lesson(
  'queues-in-action',
  'Queues in action — Hot Potato',
  `# 🥔 Hot Potato!

Time for a classic queue puzzle. Kids stand in a circle and pass a hot potato. Every **N** passes, whoever is holding it is **out**. Last one standing wins!

In code: the kids are a queue. Each "pass" means take the front kid and put them at the back. After N passes, dequeue someone — they're out.
`,
  "Hot potato 🥔 — pass N times, eliminate the kid holding it, repeat. The queue is the circle of kids; passing is move-from-front-to-back!",
  [
    step(1, 3, 'Pass once',
      "Move the front person to the back of the queue (one \"pass\").",
      `<?php\n$kids = ["Alex", "Sam", "Theo", "Mia"];\n$kids[] = array_shift($kids);  // one pass\necho json_encode($kids);\n`,
      `["Sam","Theo","Mia","Alex"]`),
    step(2, 3, 'Pass N times, then eliminate',
      "After N passes, the kid at the front is OUT. Try N=3 on 4 kids.",
      `<?php\n$kids = ["Alex", "Sam", "Theo", "Mia"];\n$N = 3;\nfor ($i = 0; $i < $N; $i++) {\n    $kids[] = array_shift($kids);\n}\n$out = array_shift($kids);\necho "Out: " . $out . "\\n";\necho "Remaining: " . json_encode($kids);\n`,
      `Out: Alex\nRemaining: ["Sam","Theo","Mia"]`),
    step(3, 3, 'Play the whole game',
      "Keep going until only one kid is left.",
      `<?php\nfunction hotPotato(array $names, int $n): string {\n    $q = $names;\n    while (count($q) > 1) {\n        for ($i = 0; $i < $n; $i++) {\n            $q[] = array_shift($q);\n        }\n        array_shift($q);  // eliminate\n    }\n    return $q[0];\n}\n\necho "Winner: " . hotPotato(["Alex", "Sam", "Theo", "Mia"], 3);\n`,
      `Winner: Mia`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 4 — Trees (general)
// ════════════════════════════════════════════════════════════════════

const m4l1 = lesson(
  'tree-idea',
  'The tree idea',
  `# 🌳 Trees — branching data

So far our structures have been **linear** — one item after another. But lots of real data isn't linear:

- 📁 **Folders on your computer**: each folder can contain other folders, which contain other folders…
- 🧬 **A family tree**: each person can have multiple children.
- 🏢 **An organization chart**: each manager has people reporting to them.
- 🏆 **A tournament bracket**: each match has two earlier matches feeding into it.

That branching shape is called a **tree**. The terms:

- 🌱 **Root** — the top node (e.g. the top folder)
- 🪵 **Parent / child** — a node and the ones directly below it
- 🍂 **Leaf** — a node with no children

In PHP we can build a tree with nested **associative arrays**.
`,
  "Trees branch out 🌳 — folders, family trees, tournament brackets. Root at the top, leaves at the bottom. We'll build one!",
  [
    step(1, 4, 'A tiny tree as an associative array',
      "A folder with two files inside.",
      `<?php\n$folder = [\n    "name" => "Music",\n    "children" => ["song1.mp3", "song2.mp3"]\n];\necho $folder["name"] . "\\n";\necho json_encode($folder["children"]);\n`,
      `Music\n["song1.mp3","song2.mp3"]`),
    step(2, 4, 'A folder inside a folder',
      "Nest an associative array inside the `children` list — that's a sub-folder.",
      `<?php\n$pictures = [\n    "name" => "Pictures",\n    "children" => [\n        "selfie.jpg",\n        ["name" => "Holiday", "children" => ["beach.jpg", "sunset.jpg"]]\n    ]\n];\necho $pictures["children"][1]["name"];\n`,
      `Holiday`),
    step(3, 4, 'How many top-level items?',
      "Count the items directly inside the root folder.",
      `<?php\n$pictures = [\n    "name" => "Pictures",\n    "children" => ["selfie.jpg", ["name" => "Holiday", "children" => []], "cat.jpg"]\n];\n// echo the number of items in $pictures["children"]\n`,
      `3`),
    step(4, 4, 'Reach a deep file',
      "Print the path to the second beach photo.",
      `<?php\n$tree = [\n    "name" => "root",\n    "children" => [\n        ["name" => "Holiday", "children" => [\n            ["name" => "Beach", "children" => ["wave.jpg", "sunset.jpg"]]\n        ]]\n    ]\n];\necho $tree["children"][0]["children"][0]["children"][1];\n`,
      `sunset.jpg`),
  ]
);

const m4l2 = lesson(
  'tree-node-class',
  'Build a Tree node class',
  `# 🏗️ A proper Tree node

Nested arrays work but get ugly fast. A **Node** class is cleaner: each node has a name (or value) and an array of child nodes. You can add children with a method.

Once you have nodes, building a tree is just: make a root, add children, give each child its own children.
`,
  "A Tree is just nodes pointing at other nodes 🪢. Make a Node class with a name + children array, and you can build any tree.",
  [
    step(1, 4, 'Empty Node class',
      "Each Node has a name and an empty array of children.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) {\n        $this->name = $name;\n    }\n}\n\n$root = new Node("Music");\necho $root->name . " " . json_encode($root->children);\n`,
      `Music []`),
    step(2, 4, 'Add a child method',
      "Add an `addChild(Node $child)` method.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $child): void { $this->children[] = $child; }\n}\n\n$root = new Node("Music");\n$root->addChild(new Node("Pop"));\n$root->addChild(new Node("Rock"));\n$names = array_map(fn($c) => $c->name, $root->children);\necho json_encode($names);\n`,
      `["Pop","Rock"]`),
    step(3, 4, 'Build a 3-level tree',
      "Music → Pop → Espresso. Print the deep grandchild's name.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\n$root = new Node("Music");\n$pop = new Node("Pop");\n$root->addChild($pop);\n$pop->addChild(new Node("Espresso"));\necho $root->children[0]->children[0]->name;\n`,
      `Espresso`),
    step(4, 4, 'Count children',
      "How many direct children does the root have?",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\n$root = new Node("Folder");\nforeach (["A", "B", "C", "D"] as $n) {\n    $root->addChild(new Node($n));\n}\necho count($root->children);\n`,
      `4`),
  ]
);

const m4l3 = lesson(
  'walking-the-tree',
  'Walking the tree (recursion!)',
  `# 🚶 Walking a tree

To do anything useful with a tree — print everything, count everything, find a node — you need to **walk** it: visit every node from the root downwards.

A tree's shape is naturally recursive ("a tree is a node with children, which are themselves trees"). So our walk function is recursive too: visit the current node, then ask each child to do the same.
`,
  "Walking a tree = visit a node, then ask each child to do the same 🚶. Recursion 🌀 fits trees perfectly because trees ARE recursive.",
  [
    step(1, 4, 'Print every node',
      "Walk the tree, printing each name. Use recursion.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\nfunction printTree(Node $node): void {\n    echo $node->name . "\\n";\n    foreach ($node->children as $child) {\n        printTree($child);\n    }\n}\n\n$root = new Node("root");\nforeach (["A", "B"] as $n) {\n    $child = new Node($n);\n    $child->addChild(new Node($n . "1"));\n    $root->addChild($child);\n}\nprintTree($root);\n`,
      `root\nA\nA1\nB\nB1`),
    step(2, 4, 'Count every node',
      "Return 1 (for me) + count of every child's subtree.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\nfunction countNodes(Node $node): int {\n    $total = 1;\n    foreach ($node->children as $child) {\n        $total += countNodes($child);\n    }\n    return $total;\n}\n\n$root = new Node("root");\nforeach (["A", "B", "C"] as $n) {\n    $root->addChild(new Node($n));\n}\necho countNodes($root);\n`,
      `4`),
    step(3, 4, 'Count leaves only',
      "A leaf is a node with no children. Count them recursively.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\nfunction leaves(Node $node): int {\n    if (count($node->children) === 0) return 1;\n    $total = 0;\n    foreach ($node->children as $c) $total += leaves($c);\n    return $total;\n}\n\n$root = new Node("R");\nforeach (["A", "B"] as $n) {\n    $child = new Node($n);\n    $child->addChild(new Node($n . "1"));\n    $child->addChild(new Node($n . "2"));\n    $root->addChild($child);\n}\necho leaves($root);\n`,
      `4`),
    step(4, 4, 'Find a node by name',
      "Search the tree for a name, return true/false.",
      `<?php\nclass Node {\n    public string $name;\n    public array $children = [];\n    public function __construct(string $name) { $this->name = $name; }\n    public function addChild(Node $c): void { $this->children[] = $c; }\n}\n\nfunction contains(Node $node, string $target): bool {\n    if ($node->name === $target) return true;\n    foreach ($node->children as $c) {\n        if (contains($c, $target)) return true;\n    }\n    return false;\n}\n\n$root = new Node("Music");\n$pop = new Node("Pop");\n$pop->addChild(new Node("Espresso"));\n$root->addChild($pop);\necho (contains($root, "Espresso") ? "true" : "false") . "\\n";\necho contains($root, "Rap") ? "true" : "false";\n`,
      `true\nfalse`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 5 — Binary Trees & BST
// ════════════════════════════════════════════════════════════════════

const m5l1 = lesson(
  'binary-tree-idea',
  'The binary tree idea',
  `# 🏆 Binary trees — exactly two children

A **binary tree** is a tree where every node has at most **two** children, usually called \`left\` and \`right\`.

You see binary trees everywhere:

- 🏆 **Tournament brackets** — each match has 2 earlier matches feeding into it.
- 🤔 **"20 Questions"** — each yes/no answer takes you left or right.
- 📂 **Decision flowcharts** — every choice has two paths.

We'll build a tiny binary tree node first, then turn it into something *really* useful: a **Binary Search Tree** in the next lesson.
`,
  "A binary tree gives each node at most 2 children: left and right 🏆. Tournament brackets and 20-Questions are binary trees in disguise!",
  [
    step(1, 4, 'A BinaryNode class',
      "Each node has a value, a left, and a right (both start as `null`).",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($value) {\n        $this->value = $value;\n    }\n}\n\n$root = new BinaryNode(10);\necho $root->value . " ";\necho ($root->left === null ? "null" : "?") . " ";\necho $root->right === null ? "null" : "?";\n`,
      `10 null null`),
    step(2, 4, 'Add two children',
      "Set `$root->left` and `$root->right` to new nodes.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\n$root = new BinaryNode(10);\n$root->left = new BinaryNode(5);\n$root->right = new BinaryNode(15);\necho $root->left->value . " " . $root->right->value;\n`,
      `5 15`),
    step(3, 4, 'Three-level tree',
      "Build a small tree of 7 nodes and print the root's grandchildren values.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\n$root = new BinaryNode(1);\n$root->left = new BinaryNode(2); $root->right = new BinaryNode(3);\n$root->left->left = new BinaryNode(4); $root->left->right = new BinaryNode(5);\n$root->right->left = new BinaryNode(6); $root->right->right = new BinaryNode(7);\necho $root->left->left->value . " " . $root->right->right->value;\n`,
      `4 7`),
    step(4, 4, 'Count nodes recursively',
      "Same recursion pattern as last module — but with `left` and `right` instead of a list.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction countNodes(?BinaryNode $node): int {\n    if ($node === null) return 0;\n    return 1 + countNodes($node->left) + countNodes($node->right);\n}\n\n$root = new BinaryNode(1);\n$root->left = new BinaryNode(2); $root->right = new BinaryNode(3);\n$root->left->left = new BinaryNode(4);\necho countNodes($root);\n`,
      `4`),
  ]
);

const m5l2 = lesson(
  'binary-search-tree',
  'The Binary Search Tree',
  `# 🔎 Binary Search Tree (BST)

Now a special binary tree with a magic rule:

> For every node: everything in the **left** subtree is **smaller**, everything in the **right** subtree is **bigger**.

Sounds simple but it's hugely powerful. Searching is like the *"higher / lower"* number-guessing game — every comparison eliminates half the tree. That makes BST searches **really fast** even for huge trees.

We're going to build one by inserting values one at a time.
`,
  "BST rule: left subtree < node < right subtree 🔎. That ordering lets you search by playing higher/lower — half the tree dropped each step!",
  [
    step(1, 4, 'Insert one value',
      "Manually insert 10 (root), then 5 (smaller → goes left), then 15 (bigger → right).",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\n$root = new BinaryNode(10);\n$root->left = new BinaryNode(5);\n$root->right = new BinaryNode(15);\necho $root->left->value . " " . $root->value . " " . $root->right->value;\n`,
      `5 10 15`),
    step(2, 4, 'Write an insert function',
      "Recursive insert: if smaller, go left; if bigger, go right.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $value): void {\n    if ($value < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($value);\n        else insert($node->left, $value);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($value);\n        else insert($node->right, $value);\n    }\n}\n\n$root = new BinaryNode(10);\ninsert($root, 5);\ninsert($root, 15);\ninsert($root, 3);\necho $root->left->left->value;\n`,
      `3`),
    step(3, 4, 'Build a BST from an array',
      "Insert several values and print a couple of positions.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $value): void {\n    if ($value < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($value);\n        else insert($node->left, $value);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($value);\n        else insert($node->right, $value);\n    }\n}\n\n$values = [50, 30, 70, 20, 40, 60, 80];\n$root = new BinaryNode($values[0]);\nforeach (array_slice($values, 1) as $v) {\n    insert($root, $v);\n}\necho $root->left->value . " " . $root->right->value . "\\n";\necho $root->left->left->value . " " . $root->left->right->value;\n`,
      `30 70\n20 40`),
    step(4, 4, 'In-order walk gives sorted output!',
      "Walk left, push self, walk right. That's BST magic — output is sorted.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $value): void {\n    if ($value < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($value);\n        else insert($node->left, $value);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($value);\n        else insert($node->right, $value);\n    }\n}\n\nfunction inOrder(?BinaryNode $node, array &$out): void {\n    if ($node === null) return;\n    inOrder($node->left, $out);\n    $out[] = $node->value;\n    inOrder($node->right, $out);\n}\n\n$values = [50, 30, 70, 20, 40, 60, 80];\n$root = new BinaryNode($values[0]);\nforeach (array_slice($values, 1) as $v) insert($root, $v);\n$result = [];\ninOrder($root, $result);\necho json_encode($result);\n`,
      `[20,30,40,50,60,70,80]`),
  ]
);

const m5l3 = lesson(
  'searching-a-bst',
  'Searching a BST',
  `# ⚡ Searching a BST (the fun part)

Here's why BSTs are amazing. To check whether a value is in the tree:

1. Start at the root.
2. If it matches — found!
3. If your value is smaller — go LEFT (the right side has only bigger things).
4. If your value is bigger — go RIGHT.

Every step **throws away half the remaining tree**. A tree with a million items can be searched in only ~20 steps. Compare to a flat array (max 1,000,000 steps)!
`,
  "BST search is like the higher/lower game ⚡. One million items in 20 steps. The shape of the tree IS the algorithm.",
  [
    step(1, 3, 'Search by going left or right',
      "Recursive search returning true/false.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $v): void {\n    if ($v < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($v);\n        else insert($node->left, $v);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($v);\n        else insert($node->right, $v);\n    }\n}\n\nfunction contains(?BinaryNode $node, $target): bool {\n    if ($node === null) return false;\n    if ($node->value === $target) return true;\n    if ($target < $node->value) return contains($node->left, $target);\n    return contains($node->right, $target);\n}\n\n$root = new BinaryNode(50);\nforeach ([30, 70, 20, 40, 60, 80] as $v) insert($root, $v);\necho (contains($root, 40) ? "true" : "false") . "\\n";\necho contains($root, 99) ? "true" : "false";\n`,
      `true\nfalse`),
    step(2, 3, 'Count the steps',
      "Add a step counter to see how few visits a BST search needs.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $v): void {\n    if ($v < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($v);\n        else insert($node->left, $v);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($v);\n        else insert($node->right, $v);\n    }\n}\n\nfunction containsWithSteps(?BinaryNode $node, $target, int $steps): array {\n    if ($node === null) return [false, $steps];\n    $steps += 1;\n    if ($node->value === $target) return [true, $steps];\n    if ($target < $node->value) return containsWithSteps($node->left, $target, $steps);\n    return containsWithSteps($node->right, $target, $steps);\n}\n\n$root = new BinaryNode(50);\nforeach ([30, 70, 20, 40, 60, 80, 10, 25, 35, 45] as $v) insert($root, $v);\n[$found, $steps] = containsWithSteps($root, 45, 0);\necho ($found ? "true" : "false") . " in " . $steps . " steps";\n`,
      `true in 4 steps`),
    step(3, 3, 'Find the smallest in a BST',
      "The smallest is always the leftmost node. Walk left until you can't.",
      `<?php\nclass BinaryNode {\n    public $value;\n    public ?BinaryNode $left = null;\n    public ?BinaryNode $right = null;\n    public function __construct($v) { $this->value = $v; }\n}\n\nfunction insert(BinaryNode $node, $v): void {\n    if ($v < $node->value) {\n        if ($node->left === null) $node->left = new BinaryNode($v);\n        else insert($node->left, $v);\n    } else {\n        if ($node->right === null) $node->right = new BinaryNode($v);\n        else insert($node->right, $v);\n    }\n}\n\nfunction smallest(BinaryNode $node) {\n    while ($node->left !== null) {\n        $node = $node->left;\n    }\n    return $node->value;\n}\n\n$root = new BinaryNode(50);\nforeach ([30, 70, 20, 40, 60, 80, 10] as $v) insert($root, $v);\necho smallest($root);\n`,
      `10`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Module 6 — Graphs
// ════════════════════════════════════════════════════════════════════

const m6l1 = lesson(
  'graph-idea',
  'The graph idea',
  `# 🌐 Graphs — connections everywhere

A graph is the most general data structure of all. It's just **nodes connected by edges** — no root, no parent/child rules, any node can connect to any other.

Real-world graphs are *everywhere*:

- 📱 **Instagram/TikTok followers** — each person is a node; "follows" is an edge.
- 🗺️ **Google Maps** — each junction is a node; each road is an edge.
- 🌐 **The web** — each page is a node; each link is an edge.
- 👫 **Friendships** — you and your friends form a graph.

The simplest way to store a graph in PHP is an **associative array of arrays**: each key is a person, each value is the array of their friends.
`,
  "Graphs are nodes connected by edges 🌐. Instagram, Google Maps, the web — all graphs! Simplest PHP form: assoc array of arrays.",
  [
    step(1, 4, 'Build a friend graph',
      "An associative array where each name maps to a list of friends.",
      `<?php\n$friends = [\n    "Alex" => ["Sam", "Mia"],\n    "Sam" => ["Alex", "Theo"],\n    "Mia" => ["Alex"],\n    "Theo" => ["Sam"]\n];\necho json_encode($friends["Alex"]);\n`,
      `["Sam","Mia"]`),
    step(2, 4, 'How many friends?',
      "Print how many friends Sam has.",
      `<?php\n$friends = ["Alex" => ["Sam", "Mia"], "Sam" => ["Alex", "Theo"], "Mia" => ["Alex"], "Theo" => ["Sam"]];\n// echo the number of Sam's friends\n`,
      `2`),
    step(3, 4, 'Is X a friend of Y?',
      "Check whether Mia is in Alex's friends array.",
      `<?php\n$friends = ["Alex" => ["Sam", "Mia"], "Sam" => ["Alex", "Theo"], "Mia" => ["Alex"], "Theo" => ["Sam"]];\n// echo whether "Mia" is in $friends["Alex"] as "true" or "false"\n`,
      `true`),
    step(4, 4, 'Add a new friend (both directions!)',
      "Friendship is mutual — add Mia and Theo to each other's arrays.",
      `<?php\n$friends = ["Alex" => ["Sam", "Mia"], "Sam" => ["Alex", "Theo"], "Mia" => ["Alex"], "Theo" => ["Sam"]];\n$friends["Mia"][] = "Theo";\n$friends["Theo"][] = "Mia";\necho json_encode($friends["Mia"]) . "\\n";\necho json_encode($friends["Theo"]);\n`,
      `["Alex","Theo"]\n["Sam","Mia"]`),
  ]
);

const m6l2 = lesson(
  'graph-class',
  'Build a Graph class',
  `# 🏗️ A clean Graph API

Same idea as before: wrap the array in a class so the moves have names — \`addPerson\`, \`addFriendship\`, \`friendsOf\`.

Bonus: \`addFriendship\` should add the edge in **both directions** automatically so we don't forget. (For follower graphs you'd skip that — those are *directed* graphs where A→B doesn't mean B→A.)
`,
  "Wrap the array in a Graph class 🏗️ so `addFriendship` handles both directions automatically. No more one-sided friendships!",
  [
    step(1, 4, 'Empty Graph class',
      "Class with an internal `people` array mapping name → array of friends.",
      `<?php\nclass Graph {\n    public array $people = [];\n\n    public function addPerson(string $name): void {\n        if (!array_key_exists($name, $this->people)) {\n            $this->people[$name] = [];\n        }\n    }\n}\n\n$g = new Graph();\n$g->addPerson("Alex");\necho json_encode($g->people);\n`,
      `{"Alex":[]}`),
    step(2, 4, 'addFriendship works both ways',
      "Add an edge from a → b AND b → a.",
      `<?php\nclass Graph {\n    public array $people = [];\n    public function addPerson(string $name): void {\n        if (!array_key_exists($name, $this->people)) $this->people[$name] = [];\n    }\n    public function addFriendship(string $a, string $b): void {\n        $this->addPerson($a);\n        $this->addPerson($b);\n        if (!in_array($b, $this->people[$a], true)) $this->people[$a][] = $b;\n        if (!in_array($a, $this->people[$b], true)) $this->people[$b][] = $a;\n    }\n}\n\n$g = new Graph();\n$g->addFriendship("Alex", "Sam");\necho json_encode($g->people["Alex"]) . "\\n";\necho json_encode($g->people["Sam"]);\n`,
      `["Sam"]\n["Alex"]`),
    step(3, 4, 'friendsOf helper',
      "Method to get someone's friend array.",
      `<?php\nclass Graph {\n    public array $people = [];\n    public function addPerson(string $n): void {\n        if (!array_key_exists($n, $this->people)) $this->people[$n] = [];\n    }\n    public function addFriendship(string $a, string $b): void {\n        $this->addPerson($a); $this->addPerson($b);\n        if (!in_array($b, $this->people[$a], true)) $this->people[$a][] = $b;\n        if (!in_array($a, $this->people[$b], true)) $this->people[$b][] = $a;\n    }\n    public function friendsOf(string $name): array {\n        return $this->people[$name] ?? [];\n    }\n}\n\n$g = new Graph();\n$g->addFriendship("Alex", "Sam");\n$g->addFriendship("Alex", "Mia");\n$g->addFriendship("Sam", "Theo");\necho json_encode($g->friendsOf("Alex")) . "\\n";\necho json_encode($g->friendsOf("Sam"));\n`,
      `["Sam","Mia"]\n["Alex","Theo"]`),
    step(4, 4, 'Count of mutual friends',
      "How many people are friends with BOTH Alex and Sam?",
      `<?php\nclass Graph {\n    public array $people = [];\n    public function addPerson(string $n): void {\n        if (!array_key_exists($n, $this->people)) $this->people[$n] = [];\n    }\n    public function addFriendship(string $a, string $b): void {\n        $this->addPerson($a); $this->addPerson($b);\n        if (!in_array($b, $this->people[$a], true)) $this->people[$a][] = $b;\n        if (!in_array($a, $this->people[$b], true)) $this->people[$b][] = $a;\n    }\n    public function friendsOf(string $n): array { return $this->people[$n] ?? []; }\n}\n\n$g = new Graph();\n$g->addFriendship("Alex", "Mia");\n$g->addFriendship("Alex", "Theo");\n$g->addFriendship("Sam", "Mia");\n$g->addFriendship("Sam", "Lila");\n$mutual = array_values(array_intersect($g->friendsOf("Alex"), $g->friendsOf("Sam")));\nsort($mutual);\necho json_encode($mutual);\n`,
      `["Mia"]`),
  ]
);

const m6l3 = lesson(
  'walking-the-graph',
  'Walking the graph (BFS)',
  `# 🚶 BFS — How many hops away?

The most famous graph operation: **how many people away** is someone in your network? Your direct friends are 1 hop, friends-of-friends are 2 hops, etc.

The algorithm is **BFS (Breadth-First Search)**:

1. Start at YOU, distance 0.
2. Visit all your direct friends, distance 1.
3. Visit all their friends (that we haven't seen), distance 2.
4. Keep going until you find the target.

A **queue** keeps track of "who to visit next" — yes, the queue from Module 3! Data structures team up. 🤝
`,
  "BFS walks a graph by 'rings' 🚶 — friends first, then friends-of-friends, then 3 hops, and so on. Uses a QUEUE — they team up!",
  [
    step(1, 3, 'Set up the BFS',
      "Build a small friend graph and try a BFS from Alex.",
      `<?php\n$friends = [\n    "Alex" => ["Sam", "Mia"],\n    "Sam"  => ["Alex", "Theo"],\n    "Mia"  => ["Alex", "Lila"],\n    "Theo" => ["Sam"],\n    "Lila" => ["Mia"]\n];\n\n$seen = ["Alex" => true];\n$q = ["Alex"];\nwhile (count($q) > 0) {\n    $person = array_shift($q);\n    echo $person . "\\n";\n    foreach ($friends[$person] as $friend) {\n        if (!isset($seen[$friend])) {\n            $seen[$friend] = true;\n            $q[] = $friend;\n        }\n    }\n}\n`,
      `Alex\nSam\nMia\nTheo\nLila`),
    step(2, 3, 'How many hops to a target?',
      "Track distance for each person while we BFS. Print the distance to Lila.",
      `<?php\n$friends = [\n    "Alex" => ["Sam", "Mia"], "Sam" => ["Alex", "Theo"],\n    "Mia" => ["Alex", "Lila"], "Theo" => ["Sam"], "Lila" => ["Mia"]\n];\n\nfunction hops(array $friends, string $start, string $target): int {\n    $seen = [$start => true];\n    $q = [[$start, 0]];\n    while (count($q) > 0) {\n        [$person, $dist] = array_shift($q);\n        if ($person === $target) return $dist;\n        foreach (($friends[$person] ?? []) as $friend) {\n            if (!isset($seen[$friend])) {\n                $seen[$friend] = true;\n                $q[] = [$friend, $dist + 1];\n            }\n        }\n    }\n    return -1;\n}\n\necho hops($friends, "Alex", "Lila");\n`,
      `2`),
    step(3, 3, 'Friend-of-a-friend list',
      "All the people exactly 2 hops away from Alex.",
      `<?php\n$friends = [\n    "Alex" => ["Sam", "Mia"], "Sam" => ["Alex", "Theo"],\n    "Mia" => ["Alex", "Lila"], "Theo" => ["Sam"], "Lila" => ["Mia"]\n];\n\n$start = "Alex";\n$seen = [$start => true];\n$q = [[$start, 0]];\n$atDistance2 = [];\nwhile (count($q) > 0) {\n    [$person, $dist] = array_shift($q);\n    if ($dist === 2) $atDistance2[] = $person;\n    foreach (($friends[$person] ?? []) as $friend) {\n        if (!isset($seen[$friend])) {\n            $seen[$friend] = true;\n            $q[] = [$friend, $dist + 1];\n        }\n    }\n}\nsort($atDistance2);\necho json_encode($atDistance2);\n`,
      `["Lila","Theo"]`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'php-data-structures',
  title: 'PHP: Data Structures',
  description:
    "Meet the classic data structures: arrays, stacks, queues, trees, binary search trees, and graphs. Each one is tied to something you already use every day — Spotify playlists, Ctrl+Z, lining up at the canteen, file folders, tournament brackets, Instagram followers. Build them from scratch in PHP.",
  language: 'php',
  lockLessons: false,
  isPublished: true,
  sortOrder: 31,
  minAge: 11,
  modules: [
    module_('lists', 'Module 1: Arrays',
      '📋 The most-used container. Spotify playlist style — ordered, indexable, flexible. Fast at the back, slower at the front.',
      [m1l1, m1l2, m1l3]),
    module_('stacks', 'Module 2: Stacks',
      "🥞 Last In, First Out. The structure behind Undo, the browser Back button, and the function call stack.",
      [m2l1, m2l2, m2l3]),
    module_('queues', 'Module 3: Queues',
      '🍦 First In, First Out. The structure behind printer queues, ticket systems, and matchmaking. Built from arrays with push/array_shift.',
      [m3l1, m3l2, m3l3]),
    module_('trees', 'Module 4: Trees',
      "🌳 Branching data — folders, family trees, org charts. Roots, parents, children, leaves. And recursion clicks here!",
      [m4l1, m4l2, m4l3]),
    module_('binary-trees', 'Module 5: Binary Trees & BSTs',
      "🏆 Every node has at most 2 children. The Binary Search Tree (BST) lets you find any value in ~20 steps among a million.",
      [m5l1, m5l2, m5l3]),
    module_('graphs', 'Module 6: Graphs',
      '🌐 The most general structure — Instagram followers, Google Maps roads, the web. Walk one with BFS to find how many hops away someone is.',
      [m6l1, m6l2, m6l3]),
  ].map((m, i) => ({ ...m, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(course, null, 2) + '\n');
const lessonCount = course.modules.reduce((s, m) => s + m.lessons.length, 0);
const stepCount   = course.modules.reduce((s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0);
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${course.modules.length} modules · ${lessonCount} lessons · ${stepCount} steps`);
