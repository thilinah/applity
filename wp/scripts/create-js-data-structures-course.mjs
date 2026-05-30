#!/usr/bin/env node
/**
 * Generate the "JavaScript: Data Structures" course JSON.
 *
 * Mirrors the Python data-structures course step-for-step, translated to
 * idiomatic JavaScript. 6 modules × 3 lessons × 3-4 steps:
 *   - Arrays (still slug 'lists')   → Spotify playlists, photo galleries
 *   - Stacks                         → Ctrl+Z, browser Back button, pancakes
 *   - Queues                         → school canteen line, printer jobs, hot potato
 *   - Trees                          → file system folders, family tree
 *   - Binary trees/BST               → tournament brackets, the "20 questions" game
 *   - Graphs                         → Instagram followers, Google Maps roads
 *
 * Run:   node wp/scripts/create-js-data-structures-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'js-data-structures.json');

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
  "An array is the simplest container in JavaScript 📋. Think shopping list, playlist, photo album — anything ordered. We'll meet 5 other structures across the course.",
  [
    step(1, 4, 'Build a playlist',
      "Make an array of your favourite songs and print it as JSON so the brackets show up.",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// print the playlist using JSON.stringify\n`,
      `["Espresso","Cruel Summer","Flowers","As It Was"]`),
    step(2, 4, 'First and last song',
      "Print the first song (index 0) and the last (`playlist[playlist.length - 1]`).",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// print the first song\n// print the last song\n`,
      `Espresso\nAs It Was`),
    step(3, 4, 'How many songs?',
      "Use `.length` to print the length of the playlist.",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// print playlist.length\n`,
      `4`),
    step(4, 4, 'Add a song',
      "Use `.push()` to add `\"Anti-Hero\"` to the end. Print the new playlist as JSON.",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// push "Anti-Hero", then print with JSON.stringify\n`,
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
| \`.push(x)\` | add to the end |
| \`.unshift(x)\` | add to the front |
| \`.splice(i, 1)\` | remove 1 item at position \`i\` |
| \`.pop()\` | remove and return the last item |
| \`.slice(a, b)\` | a *slice* — gets items \`a\` through \`b-1\` |

Think of a Spotify playlist again: pushing is "add to bottom," unshifting is "make this the next song," splicing is "delete from playlist."
`,
  "Arrays shine for ordered data 🎯. push, unshift, splice, slice — your everyday toolkit.",
  [
    step(1, 4, 'Insert at the top',
      "Use `.unshift(...)` to put `\"New Song\"` at position 0 (the new top track).",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers"];\n// unshift "New Song", then print with JSON.stringify\n`,
      `["New Song","Espresso","Cruel Summer","Flowers"]`),
    step(2, 4, 'Remove a song by name',
      "Find the index of `\"Flowers\"` with `.indexOf` then use `.splice(idx, 1)`. Print the result.",
      `const playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"];\n// remove "Flowers", then print with JSON.stringify\n`,
      `["Espresso","Cruel Summer","As It Was"]`),
    step(3, 4, 'Get a slice',
      "Print the middle three songs (indexes 1, 2, 3) using `.slice(1, 4)`.",
      `const playlist = ["A", "B", "C", "D", "E"];\n// print playlist.slice(1, 4) with JSON.stringify\n`,
      `["B","C","D"]`),
    step(4, 4, 'Reverse the playlist',
      "Call `.reverse()` to flip the order in place, then print with JSON.stringify.",
      `const playlist = ["A", "B", "C", "D", "E"];\n// reverse it, then print with JSON.stringify\n`,
      `["E","D","C","B","A"]`),
  ]
);

const m1l3 = lesson(
  'when-lists-shine',
  "When arrays shine (and when they don't)",
  `# ⚖️ Fast at the back, slow at the front

Arrays in JavaScript (and in most languages) are stored in a continuous block of memory. That makes them:

- ✅ **Instant** for adding to the END (\`.push\`) or reading by index (\`myArr[100]\`)
- ❌ **Slow** for adding to the START (everything has to shift over)
- ❌ **Slow** for searching by value (you have to scan)

When you need fast front-add or fast lookup, you reach for **other structures** — which is exactly what the rest of this course is about!
`,
  "Arrays are fast at the END but slow at the FRONT 🐢. That's exactly why other data structures exist — they make different jobs fast.",
  [
    step(1, 4, 'Build a big array with push',
      "Build an array of 10 numbers using `.push` in a loop and print its length.",
      `const nums = [];\nfor (let i = 0; i < 10; i++) {\n  nums.push(i);\n}\nconsole.log(nums.length);\n`,
      `10`),
    step(2, 4, 'Inserting at the front is slower',
      "Build the same 10 numbers by `.unshift(i)` instead. Same result, much more work behind the scenes for big arrays!",
      `const nums = [];\nfor (let i = 0; i < 10; i++) {\n  nums.unshift(i);\n}\nconsole.log(JSON.stringify(nums));\n`,
      `[9,8,7,6,5,4,3,2,1,0]`),
    step(3, 4, "Search with 'includes'",
      "Check whether a value is in the array with `.includes()`. Print true/false.",
      `const nums = [3, 7, 9, 12, 5];\n// print whether 9 is in nums\n`,
      `true`),
    step(4, 4, 'Highest score',
      "Use `Math.max(...scores)` (spread the array into Math.max) to print the highest score.",
      `const scores = [82, 95, 67, 88, 91];\n// print the max\n`,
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

In JavaScript we just use an array — \`.push\` is push, \`.pop\` is pop.
`,
  "Stacks = pancakes 🥞. Last In, First Out. Used everywhere: Undo, browser Back, function calls. In JS, an array does the job.",
  [
    step(1, 4, 'Push three pancakes',
      "Start with an empty array. Push `\"🥞\"`, `\"🥬\"`, `\"🧀\"`. Print the stack as JSON.",
      `const stack = [];\nstack.push("🥞");\nstack.push("🥬");\nstack.push("🧀");\nconsole.log(JSON.stringify(stack));\n`,
      `["🥞","🥬","🧀"]`),
    step(2, 4, 'Peek the top',
      "The top is `stack[stack.length - 1]` — look but don't take.",
      `const stack = ["🥞", "🥬", "🧀"];\n// print the top of the stack without removing it\n`,
      `🧀`),
    step(3, 4, 'Pop the top',
      "Use `.pop()` to remove and return the top. Print what came off, then print the stack as JSON.",
      `const stack = ["🥞", "🥬", "🧀"];\nconst top = stack.pop();\nconsole.log(top);\nconsole.log(JSON.stringify(stack));\n`,
      `🧀\n["🥞","🥬"]`),
    step(4, 4, 'Browser Back simulator',
      "Visit three pages by pushing. Then click Back twice (`.pop()` twice). Print which page you're on (the top).",
      `const history = [];\nhistory.push("home");\nhistory.push("about");\nhistory.push("contact");\nhistory.pop();        // back\nhistory.pop();        // back\nconsole.log(history[history.length - 1]);\n`,
      `home`),
  ]
);

const m2l2 = lesson(
  'building-stack-class',
  'Build a Stack class',
  `# 🏗️ Wrap it in a class

Using an array directly works, but real codebases wrap data structures in **classes** so the operations have proper names — \`push\`, \`pop\`, \`peek\`, \`isEmpty\`.

This way nobody using your Stack can accidentally do weird array things like \`stack[5]\` or \`stack.unshift(x)\` that break the LIFO rule.
`,
  "Wrap the array in a class 🏗️ so the API is clean: push, pop, peek, isEmpty. No funny business with random indexes.",
  [
    step(1, 4, 'Empty Stack class',
      "Make a class with an empty `items` array and a method `isEmpty()` that returns whether the stack is empty.",
      `class Stack {\n  constructor() {\n    this.items = [];\n  }\n  isEmpty() {\n    return this.items.length === 0;\n  }\n}\n\nconst s = new Stack();\nconsole.log(s.isEmpty());\n`,
      `true`),
    step(2, 4, 'Add push() and peek()',
      "Add methods to push a value to the top and peek at the top without removing.",
      `class Stack {\n  constructor() {\n    this.items = [];\n  }\n  isEmpty() { return this.items.length === 0; }\n  push(x) { this.items.push(x); }\n  peek() { return this.items[this.items.length - 1]; }\n}\n\nconst s = new Stack();\ns.push("🥞"); s.push("🧀");\nconsole.log(s.peek());\n`,
      `🧀`),
    step(3, 4, 'Add pop()',
      "Add a `pop()` method that removes and returns the top item.",
      `class Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }\n  peek() { return this.items[this.items.length - 1]; }\n  pop() { return this.items.pop(); }\n  isEmpty() { return this.items.length === 0; }\n}\n\nconst s = new Stack();\ns.push(1); s.push(2); s.push(3);\nconsole.log(s.pop());\nconsole.log(s.pop());\n`,
      `3\n2`),
    step(4, 4, 'Use it as an Undo stack',
      "Use the Stack to record edits, then \"undo\" twice.",
      `class Stack {\n  constructor() { this.items = []; }\n  push(x) { this.items.push(x); }\n  pop() { return this.items.pop(); }\n}\n\nconst undo = new Stack();\nundo.push("typed 'hello'");\nundo.push("typed ' world'");\nundo.push("typed '!'");\nconsole.log("Undo:", undo.pop());\nconsole.log("Undo:", undo.pop());\n`,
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
      `const stack = [];\nfor (const ch of "applity") {\n  stack.push(ch);\n}\n\nlet reversed = "";\nwhile (stack.length > 0) {\n  reversed += stack.pop();\n}\nconsole.log(reversed);\n`,
      `ytilppa`),
    step(2, 3, 'Are these brackets balanced?',
      "Push every `(`. On every `)`, pop one off. If you try to pop an empty stack or end with stuff left, unbalanced.",
      `function balanced(s) {\n  const stack = [];\n  for (const ch of s) {\n    if (ch === "(") {\n      stack.push(ch);\n    } else if (ch === ")") {\n      if (stack.length === 0) return false;\n      stack.pop();\n    }\n  }\n  return stack.length === 0;\n}\n\nconsole.log(balanced("((()))"));\nconsole.log(balanced("(()))"));\n`,
      `true\nfalse`),
    step(3, 3, 'Try the bracket checker on tricky inputs',
      "Test it on a few cases.",
      `function balanced(s) {\n  const stack = [];\n  for (const ch of s) {\n    if (ch === "(") stack.push(ch);\n    else if (ch === ")") {\n      if (stack.length === 0) return false;\n      stack.pop();\n    }\n  }\n  return stack.length === 0;\n}\n\nconsole.log(balanced("()()()"));\nconsole.log(balanced(")("));\nconsole.log(balanced(""));\n`,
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
      "Use an array. `.push` adds to the back of the line.",
      `const queue = [];\nqueue.push("Alex");\nqueue.push("Sam");\nqueue.push("Theo");\nconsole.log(JSON.stringify(queue));\n`,
      `["Alex","Sam","Theo"]`),
    step(2, 4, 'Who is next?',
      "The front of the line is `queue[0]`. Print it.",
      `const queue = ["Alex", "Sam", "Theo"];\n// print the next person to be served\n`,
      `Alex`),
    step(3, 4, 'Serve the front',
      "Use `.shift()` to remove and return the front person. Print them and the remaining queue.",
      `const queue = ["Alex", "Sam", "Theo"];\nconst nextPerson = queue.shift();\nconsole.log("Now serving:", nextPerson);\nconsole.log("Remaining:", JSON.stringify(queue));\n`,
      `Now serving: Alex\nRemaining: ["Sam","Theo"]`),
    step(4, 4, 'Why shift can be slow',
      "`shift()` works but is slow on big queues — JS has to shift everyone forward. For real big-data queues you'd use a proper linked-list queue. Below: still using shift, but be aware!",
      `const queue = ["Alex", "Sam", "Theo"];\nqueue.push("Mia");           // join back of line\nconst first = queue.shift(); // serve front\nconsole.log(first);\nconsole.log(JSON.stringify(queue));\n`,
      `Alex\n["Sam","Theo","Mia"]`),
  ]
);

const m3l2 = lesson(
  'building-queue-class',
  'Build a Queue class',
  `# 🏗️ Wrap it in a class

Same idea as the Stack class: wrap the data + operations in a class with a clean API — \`enqueue\`, \`dequeue\`, \`peek\`, \`isEmpty\`.

We'll use a plain array inside so the code stays simple. (In real production you'd use a more efficient structure for very big queues.)
`,
  "Wrap an array in a Queue class 🏗️: enqueue (join back), dequeue (serve front), peek, isEmpty.",
  [
    step(1, 4, 'Empty Queue class',
      "Class with an `items` array and an `isEmpty()` method.",
      `class Queue {\n  constructor() {\n    this.items = [];\n  }\n  isEmpty() {\n    return this.items.length === 0;\n  }\n}\n\nconst q = new Queue();\nconsole.log(q.isEmpty());\n`,
      `true`),
    step(2, 4, 'enqueue and peek',
      "Add `enqueue(x)` to push to the back, and `peek()` to see the front.",
      `class Queue {\n  constructor() { this.items = []; }\n  enqueue(x) { this.items.push(x); }\n  peek() { return this.items[0]; }\n  isEmpty() { return this.items.length === 0; }\n}\n\nconst q = new Queue();\nq.enqueue("Alex"); q.enqueue("Sam");\nconsole.log(q.peek());\n`,
      `Alex`),
    step(3, 4, 'dequeue',
      "Add `dequeue()` to pop from the front using `.shift()`.",
      `class Queue {\n  constructor() { this.items = []; }\n  enqueue(x) { this.items.push(x); }\n  dequeue() { return this.items.shift(); }\n  peek() { return this.items[0]; }\n  isEmpty() { return this.items.length === 0; }\n}\n\nconst q = new Queue();\nq.enqueue(1); q.enqueue(2); q.enqueue(3);\nconsole.log(q.dequeue());\nconsole.log(q.dequeue());\n`,
      `1\n2`),
    step(4, 4, 'Run a tiny print queue',
      "Send 3 pages to the printer, then print them in order.",
      `class Queue {\n  constructor() { this.items = []; }\n  enqueue(x) { this.items.push(x); }\n  dequeue() { return this.items.shift(); }\n  isEmpty() { return this.items.length === 0; }\n}\n\nconst jobs = new Queue();\njobs.enqueue("invoice.pdf");\njobs.enqueue("photo.jpg");\njobs.enqueue("report.docx");\nwhile (!jobs.isEmpty()) {\n  console.log("Printing:", jobs.dequeue());\n}\n`,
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
      `const kids = ["Alex", "Sam", "Theo", "Mia"];\nkids.push(kids.shift());      // one pass\nconsole.log(JSON.stringify(kids));\n`,
      `["Sam","Theo","Mia","Alex"]`),
    step(2, 3, 'Pass N times, then eliminate',
      "After N passes, the kid at the front is OUT. Try N=3 on 4 kids.",
      `const kids = ["Alex", "Sam", "Theo", "Mia"];\nconst N = 3;\nfor (let i = 0; i < N; i++) {\n  kids.push(kids.shift());\n}\nconst out = kids.shift();\nconsole.log("Out:", out);\nconsole.log("Remaining:", JSON.stringify(kids));\n`,
      `Out: Alex\nRemaining: ["Sam","Theo","Mia"]`),
    step(3, 3, 'Play the whole game',
      "Keep going until only one kid is left.",
      `function hotPotato(names, n) {\n  const q = [...names];\n  while (q.length > 1) {\n    for (let i = 0; i < n; i++) {\n      q.push(q.shift());\n    }\n    q.shift();  // eliminate\n  }\n  return q[0];\n}\n\nconsole.log("Winner:", hotPotato(["Alex", "Sam", "Theo", "Mia"], 3));\n`,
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

In JavaScript we can build a tree with nested **objects and arrays**.
`,
  "Trees branch out 🌳 — folders, family trees, tournament brackets. Root at the top, leaves at the bottom. We'll build one!",
  [
    step(1, 4, 'A tiny tree as an object',
      "A folder with two files inside.",
      `const folder = {\n  name: "Music",\n  children: ["song1.mp3", "song2.mp3"]\n};\nconsole.log(folder.name);\nconsole.log(JSON.stringify(folder.children));\n`,
      `Music\n["song1.mp3","song2.mp3"]`),
    step(2, 4, 'A folder inside a folder',
      "Nest an object inside the `children` array — that's a sub-folder.",
      `const pictures = {\n  name: "Pictures",\n  children: [\n    "selfie.jpg",\n    { name: "Holiday", children: ["beach.jpg", "sunset.jpg"] }\n  ]\n};\nconsole.log(pictures.children[1].name);\n`,
      `Holiday`),
    step(3, 4, 'How many top-level items?',
      "Count the items directly inside the root folder.",
      `const pictures = {\n  name: "Pictures",\n  children: ["selfie.jpg", { name: "Holiday", children: [] }, "cat.jpg"]\n};\n// print the number of items in pictures.children\n`,
      `3`),
    step(4, 4, 'Reach a deep file',
      "Print the path to the second beach photo.",
      `const tree = {\n  name: "root",\n  children: [\n    { name: "Holiday", children: [\n      { name: "Beach", children: ["wave.jpg", "sunset.jpg"] }\n    ]}\n  ]\n};\nconsole.log(tree.children[0].children[0].children[1]);\n`,
      `sunset.jpg`),
  ]
);

const m4l2 = lesson(
  'tree-node-class',
  'Build a Tree node class',
  `# 🏗️ A proper Tree node

Nested objects work but get ugly fast. A **Node** class is cleaner: each node has a name (or value) and an array of child nodes. You can add children with a method.

Once you have nodes, building a tree is just: make a root, add children, give each child its own children.
`,
  "A Tree is just nodes pointing at other nodes 🪢. Make a Node class with a name + children array, and you can build any tree.",
  [
    step(1, 4, 'Empty Node class',
      "Each Node has a name and an empty array of children.",
      `class Node {\n  constructor(name) {\n    this.name = name;\n    this.children = [];\n  }\n}\n\nconst root = new Node("Music");\nconsole.log(root.name, JSON.stringify(root.children));\n`,
      `Music []`),
    step(2, 4, 'Add a child method',
      "Add an `addChild(node)` method.",
      `class Node {\n  constructor(name) {\n    this.name = name;\n    this.children = [];\n  }\n  addChild(child) { this.children.push(child); }\n}\n\nconst root = new Node("Music");\nroot.addChild(new Node("Pop"));\nroot.addChild(new Node("Rock"));\nconsole.log(JSON.stringify(root.children.map(c => c.name)));\n`,
      `["Pop","Rock"]`),
    step(3, 4, 'Build a 3-level tree',
      "Music → Pop → Espresso. Print the deep grandchild's name.",
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nconst root = new Node("Music");\nconst pop = new Node("Pop");\nroot.addChild(pop);\npop.addChild(new Node("Espresso"));\nconsole.log(root.children[0].children[0].name);\n`,
      `Espresso`),
    step(4, 4, 'Count children',
      "How many direct children does the root have?",
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nconst root = new Node("Folder");\nfor (const n of ["A", "B", "C", "D"]) {\n  root.addChild(new Node(n));\n}\nconsole.log(root.children.length);\n`,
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
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nfunction printTree(node) {\n  console.log(node.name);\n  for (const child of node.children) {\n    printTree(child);\n  }\n}\n\nconst root = new Node("root");\nfor (const n of ["A", "B"]) {\n  const child = new Node(n);\n  child.addChild(new Node(n + "1"));\n  root.addChild(child);\n}\nprintTree(root);\n`,
      `root\nA\nA1\nB\nB1`),
    step(2, 4, 'Count every node',
      "Return 1 (for me) + count of every child's subtree.",
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nfunction count(node) {\n  let total = 1;\n  for (const child of node.children) {\n    total += count(child);\n  }\n  return total;\n}\n\nconst root = new Node("root");\nfor (const n of ["A", "B", "C"]) {\n  root.addChild(new Node(n));\n}\nconsole.log(count(root));\n`,
      `4`),
    step(3, 4, 'Count leaves only',
      "A leaf is a node with no children. Count them recursively.",
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nfunction leaves(node) {\n  if (node.children.length === 0) return 1;\n  let total = 0;\n  for (const c of node.children) total += leaves(c);\n  return total;\n}\n\nconst root = new Node("R");\nfor (const n of ["A", "B"]) {\n  const child = new Node(n);\n  child.addChild(new Node(n + "1"));\n  child.addChild(new Node(n + "2"));\n  root.addChild(child);\n}\nconsole.log(leaves(root));\n`,
      `4`),
    step(4, 4, 'Find a node by name',
      "Search the tree for a name, return true/false.",
      `class Node {\n  constructor(name) { this.name = name; this.children = []; }\n  addChild(c) { this.children.push(c); }\n}\n\nfunction contains(node, target) {\n  if (node.name === target) return true;\n  for (const c of node.children) {\n    if (contains(c, target)) return true;\n  }\n  return false;\n}\n\nconst root = new Node("Music");\nconst pop = new Node("Pop");\npop.addChild(new Node("Espresso"));\nroot.addChild(pop);\nconsole.log(contains(root, "Espresso"));\nconsole.log(contains(root, "Rap"));\n`,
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
      `class BinaryNode {\n  constructor(value) {\n    this.value = value;\n    this.left = null;\n    this.right = null;\n  }\n}\n\nconst root = new BinaryNode(10);\nconsole.log(root.value, root.left, root.right);\n`,
      `10 null null`),
    step(2, 4, 'Add two children',
      "Set `root.left` and `root.right` to new nodes.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nconst root = new BinaryNode(10);\nroot.left = new BinaryNode(5);\nroot.right = new BinaryNode(15);\nconsole.log(root.left.value, root.right.value);\n`,
      `5 15`),
    step(3, 4, 'Three-level tree',
      "Build a small tree of 7 nodes and print the root's grandchildren values.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nconst root = new BinaryNode(1);\nroot.left = new BinaryNode(2); root.right = new BinaryNode(3);\nroot.left.left = new BinaryNode(4); root.left.right = new BinaryNode(5);\nroot.right.left = new BinaryNode(6); root.right.right = new BinaryNode(7);\nconsole.log(root.left.left.value, root.right.right.value);\n`,
      `4 7`),
    step(4, 4, 'Count nodes recursively',
      "Same recursion pattern as last module — but with `left` and `right` instead of an array.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction count(node) {\n  if (node === null) return 0;\n  return 1 + count(node.left) + count(node.right);\n}\n\nconst root = new BinaryNode(1);\nroot.left = new BinaryNode(2); root.right = new BinaryNode(3);\nroot.left.left = new BinaryNode(4);\nconsole.log(count(root));\n`,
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
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nconst root = new BinaryNode(10);\nroot.left = new BinaryNode(5);\nroot.right = new BinaryNode(15);\nconsole.log(root.left.value, root.value, root.right.value);\n`,
      `5 10 15`),
    step(2, 4, 'Write an insert function',
      "Recursive insert: if smaller, go left; if bigger, go right.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, value) {\n  if (value < node.value) {\n    if (node.left === null) node.left = new BinaryNode(value);\n    else insert(node.left, value);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(value);\n    else insert(node.right, value);\n  }\n}\n\nconst root = new BinaryNode(10);\ninsert(root, 5);\ninsert(root, 15);\ninsert(root, 3);\nconsole.log(root.left.left.value);\n`,
      `3`),
    step(3, 4, 'Build a BST from an array',
      "Insert several values and print a couple of positions.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, value) {\n  if (value < node.value) {\n    if (node.left === null) node.left = new BinaryNode(value);\n    else insert(node.left, value);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(value);\n    else insert(node.right, value);\n  }\n}\n\nconst values = [50, 30, 70, 20, 40, 60, 80];\nconst root = new BinaryNode(values[0]);\nfor (const v of values.slice(1)) {\n  insert(root, v);\n}\nconsole.log(root.left.value, root.right.value);\nconsole.log(root.left.left.value, root.left.right.value);\n`,
      `30 70\n20 40`),
    step(4, 4, 'In-order walk gives sorted output!',
      "Walk left, push self, walk right. That's BST magic — output is sorted.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, value) {\n  if (value < node.value) {\n    if (node.left === null) node.left = new BinaryNode(value);\n    else insert(node.left, value);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(value);\n    else insert(node.right, value);\n  }\n}\n\nfunction inOrder(node, out) {\n  if (node === null) return;\n  inOrder(node.left, out);\n  out.push(node.value);\n  inOrder(node.right, out);\n}\n\nconst values = [50, 30, 70, 20, 40, 60, 80];\nconst root = new BinaryNode(values[0]);\nfor (const v of values.slice(1)) insert(root, v);\nconst result = [];\ninOrder(root, result);\nconsole.log(JSON.stringify(result));\n`,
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
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, v) {\n  if (v < node.value) {\n    if (node.left === null) node.left = new BinaryNode(v);\n    else insert(node.left, v);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(v);\n    else insert(node.right, v);\n  }\n}\n\nfunction contains(node, target) {\n  if (node === null) return false;\n  if (node.value === target) return true;\n  if (target < node.value) return contains(node.left, target);\n  return contains(node.right, target);\n}\n\nconst root = new BinaryNode(50);\nfor (const v of [30, 70, 20, 40, 60, 80]) insert(root, v);\nconsole.log(contains(root, 40));\nconsole.log(contains(root, 99));\n`,
      `true\nfalse`),
    step(2, 3, 'Count the steps',
      "Add a step counter to see how few visits a BST search needs.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, v) {\n  if (v < node.value) {\n    if (node.left === null) node.left = new BinaryNode(v);\n    else insert(node.left, v);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(v);\n    else insert(node.right, v);\n  }\n}\n\nfunction containsWithSteps(node, target, steps) {\n  if (node === null) return [false, steps];\n  steps += 1;\n  if (node.value === target) return [true, steps];\n  if (target < node.value) return containsWithSteps(node.left, target, steps);\n  return containsWithSteps(node.right, target, steps);\n}\n\nconst root = new BinaryNode(50);\nfor (const v of [30, 70, 20, 40, 60, 80, 10, 25, 35, 45]) insert(root, v);\nconst [found, steps] = containsWithSteps(root, 45, 0);\nconsole.log(found, "in", steps, "steps");\n`,
      `true in 4 steps`),
    step(3, 3, 'Find the smallest in a BST',
      "The smallest is always the leftmost node. Walk left until you can't.",
      `class BinaryNode {\n  constructor(v) { this.value = v; this.left = null; this.right = null; }\n}\n\nfunction insert(node, v) {\n  if (v < node.value) {\n    if (node.left === null) node.left = new BinaryNode(v);\n    else insert(node.left, v);\n  } else {\n    if (node.right === null) node.right = new BinaryNode(v);\n    else insert(node.right, v);\n  }\n}\n\nfunction smallest(node) {\n  while (node.left !== null) {\n    node = node.left;\n  }\n  return node.value;\n}\n\nconst root = new BinaryNode(50);\nfor (const v of [30, 70, 20, 40, 60, 80, 10]) insert(root, v);\nconsole.log(smallest(root));\n`,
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

The simplest way to store a graph in JavaScript is an **object of arrays**: each key is a person, each value is the array of their friends.
`,
  "Graphs are nodes connected by edges 🌐. Instagram, Google Maps, the web — all graphs! Simplest JS form: object of arrays.",
  [
    step(1, 4, 'Build a friend graph',
      "An object where each name maps to an array of friends.",
      `const friends = {\n  "Alex": ["Sam", "Mia"],\n  "Sam": ["Alex", "Theo"],\n  "Mia": ["Alex"],\n  "Theo": ["Sam"]\n};\nconsole.log(JSON.stringify(friends["Alex"]));\n`,
      `["Sam","Mia"]`),
    step(2, 4, 'How many friends?',
      "Print how many friends Sam has.",
      `const friends = { "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"] };\n// print the number of Sam's friends\n`,
      `2`),
    step(3, 4, 'Is X a friend of Y?',
      "Check whether Mia is in Alex's friends array.",
      `const friends = { "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"] };\n// print whether "Mia" is in friends["Alex"]\n`,
      `true`),
    step(4, 4, 'Add a new friend (both directions!)',
      "Friendship is mutual — add Mia and Theo to each other's arrays.",
      `const friends = { "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"] };\nfriends["Mia"].push("Theo");\nfriends["Theo"].push("Mia");\nconsole.log(JSON.stringify(friends["Mia"]));\nconsole.log(JSON.stringify(friends["Theo"]));\n`,
      `["Alex","Theo"]\n["Sam","Mia"]`),
  ]
);

const m6l2 = lesson(
  'graph-class',
  'Build a Graph class',
  `# 🏗️ A clean Graph API

Same idea as before: wrap the object in a class so the moves have names — \`addPerson\`, \`addFriendship\`, \`friendsOf\`.

Bonus: \`addFriendship\` should add the edge in **both directions** automatically so we don't forget. (For follower graphs you'd skip that — those are *directed* graphs where A→B doesn't mean B→A.)
`,
  "Wrap the object in a Graph class 🏗️ so `addFriendship` handles both directions automatically. No more one-sided friendships!",
  [
    step(1, 4, 'Empty Graph class',
      "Class with an internal `people` object mapping name → array of friends.",
      `class Graph {\n  constructor() {\n    this.people = {};\n  }\n  addPerson(name) {\n    if (!(name in this.people)) {\n      this.people[name] = [];\n    }\n  }\n}\n\nconst g = new Graph();\ng.addPerson("Alex");\nconsole.log(JSON.stringify(g.people));\n`,
      `{"Alex":[]}`),
    step(2, 4, 'addFriendship works both ways',
      "Add an edge from a → b AND b → a.",
      `class Graph {\n  constructor() { this.people = {}; }\n  addPerson(name) {\n    if (!(name in this.people)) this.people[name] = [];\n  }\n  addFriendship(a, b) {\n    this.addPerson(a);\n    this.addPerson(b);\n    if (!this.people[a].includes(b)) this.people[a].push(b);\n    if (!this.people[b].includes(a)) this.people[b].push(a);\n  }\n}\n\nconst g = new Graph();\ng.addFriendship("Alex", "Sam");\nconsole.log(JSON.stringify(g.people["Alex"]));\nconsole.log(JSON.stringify(g.people["Sam"]));\n`,
      `["Sam"]\n["Alex"]`),
    step(3, 4, 'friendsOf helper',
      "Method to get someone's friend array.",
      `class Graph {\n  constructor() { this.people = {}; }\n  addPerson(n) {\n    if (!(n in this.people)) this.people[n] = [];\n  }\n  addFriendship(a, b) {\n    this.addPerson(a); this.addPerson(b);\n    if (!this.people[a].includes(b)) this.people[a].push(b);\n    if (!this.people[b].includes(a)) this.people[b].push(a);\n  }\n  friendsOf(name) {\n    return this.people[name] || [];\n  }\n}\n\nconst g = new Graph();\ng.addFriendship("Alex", "Sam");\ng.addFriendship("Alex", "Mia");\ng.addFriendship("Sam", "Theo");\nconsole.log(JSON.stringify(g.friendsOf("Alex")));\nconsole.log(JSON.stringify(g.friendsOf("Sam")));\n`,
      `["Sam","Mia"]\n["Alex","Theo"]`),
    step(4, 4, 'Count of mutual friends',
      "How many people are friends with BOTH Alex and Sam?",
      `class Graph {\n  constructor() { this.people = {}; }\n  addPerson(n) {\n    if (!(n in this.people)) this.people[n] = [];\n  }\n  addFriendship(a, b) {\n    this.addPerson(a); this.addPerson(b);\n    if (!this.people[a].includes(b)) this.people[a].push(b);\n    if (!this.people[b].includes(a)) this.people[b].push(a);\n  }\n  friendsOf(n) { return this.people[n] || []; }\n}\n\nconst g = new Graph();\ng.addFriendship("Alex", "Mia");\ng.addFriendship("Alex", "Theo");\ng.addFriendship("Sam", "Mia");\ng.addFriendship("Sam", "Lila");\nconst aSet = new Set(g.friendsOf("Alex"));\nconst mutual = g.friendsOf("Sam").filter(p => aSet.has(p));\nmutual.sort();\nconsole.log(JSON.stringify(mutual));\n`,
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
      `const friends = {\n  "Alex": ["Sam", "Mia"],\n  "Sam":  ["Alex", "Theo"],\n  "Mia":  ["Alex", "Lila"],\n  "Theo": ["Sam"],\n  "Lila": ["Mia"]\n};\n\nconst seen = new Set(["Alex"]);\nconst q = ["Alex"];\nwhile (q.length > 0) {\n  const person = q.shift();\n  console.log(person);\n  for (const friend of friends[person]) {\n    if (!seen.has(friend)) {\n      seen.add(friend);\n      q.push(friend);\n    }\n  }\n}\n`,
      `Alex\nSam\nMia\nTheo\nLila`),
    step(2, 3, 'How many hops to a target?',
      "Track distance for each person while we BFS. Print the distance to Lila.",
      `const friends = {\n  "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"],\n  "Mia": ["Alex", "Lila"], "Theo": ["Sam"], "Lila": ["Mia"]\n};\n\nfunction hops(start, target) {\n  const seen = new Set([start]);\n  const q = [[start, 0]];\n  while (q.length > 0) {\n    const [person, dist] = q.shift();\n    if (person === target) return dist;\n    for (const friend of (friends[person] || [])) {\n      if (!seen.has(friend)) {\n        seen.add(friend);\n        q.push([friend, dist + 1]);\n      }\n    }\n  }\n  return -1;\n}\n\nconsole.log(hops("Alex", "Lila"));\n`,
      `2`),
    step(3, 3, 'Friend-of-a-friend list',
      "All the people exactly 2 hops away from Alex.",
      `const friends = {\n  "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"],\n  "Mia": ["Alex", "Lila"], "Theo": ["Sam"], "Lila": ["Mia"]\n};\n\nconst start = "Alex";\nconst seen = new Set([start]);\nconst q = [[start, 0]];\nconst atDistance2 = [];\nwhile (q.length > 0) {\n  const [person, dist] = q.shift();\n  if (dist === 2) atDistance2.push(person);\n  for (const friend of (friends[person] || [])) {\n    if (!seen.has(friend)) {\n      seen.add(friend);\n      q.push([friend, dist + 1]);\n    }\n  }\n}\natDistance2.sort();\nconsole.log(JSON.stringify(atDistance2));\n`,
      `["Lila","Theo"]`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'js-data-structures',
  title: 'JavaScript: Data Structures',
  description:
    "Meet the classic data structures: arrays, stacks, queues, trees, binary search trees, and graphs. Each one is tied to something you already use every day — Spotify playlists, Ctrl+Z, lining up at the canteen, file folders, tournament brackets, Instagram followers. Build them from scratch in JavaScript.",
  language: 'javascript',
  lockLessons: false,
  isPublished: true,
  sortOrder: 21,
  minAge: 11,
  modules: [
    module_('lists', 'Module 1: Arrays',
      '📋 The most-used container. Spotify playlist style — ordered, indexable, flexible. Fast at the back, slower at the front.',
      [m1l1, m1l2, m1l3]),
    module_('stacks', 'Module 2: Stacks',
      "🥞 Last In, First Out. The structure behind Undo, the browser Back button, and the function call stack.",
      [m2l1, m2l2, m2l3]),
    module_('queues', 'Module 3: Queues',
      '🍦 First In, First Out. The structure behind printer queues, ticket systems, and matchmaking. Built from arrays with push/shift.',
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
