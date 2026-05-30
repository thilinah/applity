#!/usr/bin/env node
/**
 * Generate the "Python: Data Structures" course JSON.
 *
 * 6 modules × 3 lessons (3–4 steps each) = ~72 hands-on Python steps that
 * teach the classic CS data structures by tying each to something a 15-year-
 * old already uses every day:
 *   - Lists       → Spotify playlists, photo galleries
 *   - Stacks      → Ctrl+Z, browser Back button, pancakes
 *   - Queues      → school canteen line, printer jobs, hot potato
 *   - Trees       → file system folders, family tree
 *   - Binary trees/BST → tournament brackets, the "20 questions" game
 *   - Graphs      → Instagram followers, Google Maps roads
 *
 * Run:   node wp/scripts/create-data-structures-course.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'applity', 'seeds', 'courses', 'python-data-structures.json');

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
// Module 1 — Lists / Arrays
// ════════════════════════════════════════════════════════════════════

const m1l1 = lesson(
  'why-data-structures',
  'Why data structures? Meet the list',
  `# 📦 Why data structures?

Every program ever written needs to **store and organise data**. But not all data is the same shape — a shopping list, a phone's photo album, a Snapchat friend network, and a Google Maps route are all "data," but they need totally different containers.

That's what **data structures** are: different ways to store data, each great at one kind of job.

| Real-world thing | Best data structure | We'll meet it in… |
|---|---|---|
| 🎵 Spotify playlist | List (array) | Module 1 (today!) |
| ⏪ Browser Back button | Stack | Module 2 |
| 🍦 Line at the ice-cream shop | Queue | Module 3 |
| 📂 Computer folders & files | Tree | Module 4 |
| 🏆 Tournament brackets | Binary tree | Module 5 |
| 👥 Instagram follower network | Graph | Module 6 |

The simplest and most-used data structure is the **list** (other languages call it an *array*). Let's start there.
`,
  "A list is the simplest container in Python 📋. Think shopping list, playlist, photo album — anything ordered. We'll meet 5 other structures across the course.",
  [
    step(1, 4, 'Build a playlist',
      "Make a list of your favourite songs and print it.",
      `playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"]\n# print the playlist\n`,
      `['Espresso', 'Cruel Summer', 'Flowers', 'As It Was']`),
    step(2, 4, 'First and last song',
      "Print the first song (index 0) and the last (`playlist[-1]`).",
      `playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"]\n# print the first song\n# print the last song\n`,
      `Espresso\nAs It Was`),
    step(3, 4, 'How many songs?',
      "Use `len()` to print the length of the playlist.",
      `playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"]\n# print len(playlist)\n`,
      `4`),
    step(4, 4, 'Add a song',
      "Use `.append()` to add `\"Anti-Hero\"` to the end. Print the new playlist.",
      `playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"]\n# append "Anti-Hero", then print\n`,
      `['Espresso', 'Cruel Summer', 'Flowers', 'As It Was', 'Anti-Hero']`),
  ]
);

const m1l2 = lesson(
  'working-with-lists',
  'Working with lists',
  `# 🛠️ Lists are flexible

Lists give you a whole toolbox for managing ordered data:

| Operation | What it does |
|---|---|
| \`.append(x)\` | add to the end |
| \`.insert(i, x)\` | put at position \`i\` |
| \`.remove(x)\` | take out the first match of \`x\` |
| \`.pop()\` | remove and return the last item |
| \`[a:b]\` | a *slice* — gets items \`a\` through \`b-1\` |

Think of a Spotify playlist again: appending is "add to bottom," inserting at 0 is "make this the next song," removing is "delete from playlist."
`,
  "Lists shine for ordered data 🎯. append, insert, remove, slice — your everyday toolkit.",
  [
    step(1, 4, 'Insert at the top',
      "Use `.insert(0, ...)` to put `\"New Song\"` at position 0 (the new top track).",
      `playlist = ["Espresso", "Cruel Summer", "Flowers"]\n# insert "New Song" at position 0, then print\n`,
      `['New Song', 'Espresso', 'Cruel Summer', 'Flowers']`),
    step(2, 4, 'Remove a song by name',
      "Use `.remove(\"Flowers\")` to delete it. Print the result.",
      `playlist = ["Espresso", "Cruel Summer", "Flowers", "As It Was"]\n# remove "Flowers", then print\n`,
      `['Espresso', 'Cruel Summer', 'As It Was']`),
    step(3, 4, 'Get a slice',
      "Print the middle three songs (indexes 1, 2, 3) using slicing.",
      `playlist = ["A", "B", "C", "D", "E"]\n# print playlist[1:4]\n`,
      `['B', 'C', 'D']`),
    step(4, 4, 'Reverse the playlist',
      "Call `.reverse()` to flip the order in place, then print.",
      `playlist = ["A", "B", "C", "D", "E"]\n# reverse it, then print\n`,
      `['E', 'D', 'C', 'B', 'A']`),
  ]
);

const m1l3 = lesson(
  'when-lists-shine',
  'When lists shine (and when they don\'t)',
  `# ⚖️ Fast at the back, slow at the front

Lists in Python (and arrays in most languages) are stored in a continuous block of memory. That makes them:

- ✅ **Instant** for adding to the END (\`.append\`) or reading by index (\`my_list[100]\`)
- ❌ **Slow** for adding to the START (everything has to shift over)
- ❌ **Slow** for searching by value (you have to scan)

When you need fast front-add or fast lookup, you reach for **other structures** — which is exactly what the rest of this course is about!
`,
  "Lists are fast at the END but slow at the FRONT 🐢. That's exactly why other data structures exist — they make different jobs fast.",
  [
    step(1, 4, 'Build a big list with append',
      "Build a list of 10 numbers using `.append` in a loop and print its length.",
      `nums = []\nfor i in range(10):\n    nums.append(i)\nprint(len(nums))\n`,
      `10`),
    step(2, 4, "Insert at the front is slower",
      "Build the same 10 numbers by `.insert(0, i)` instead. Same result, much more work behind the scenes for big lists!",
      `nums = []\nfor i in range(10):\n    nums.insert(0, i)\nprint(nums)\n`,
      `[9, 8, 7, 6, 5, 4, 3, 2, 1, 0]`),
    step(3, 4, "Search with 'in'",
      "Check whether a value is in the list with the `in` keyword. Print True/False.",
      `nums = [3, 7, 9, 12, 5]\n# print whether 9 is in nums\n`,
      `True`),
    step(4, 4, 'Highest score',
      "Use `max()` to print the highest score in a list.",
      `scores = [82, 95, 67, 88, 91]\n# print the max\n`,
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

In Python we just use a list — \`.append\` is push, \`.pop\` is pop.
`,
  "Stacks = pancakes 🥞. Last In, First Out. Used everywhere: Undo, browser Back, function calls. In Python, a list does the job.",
  [
    step(1, 4, 'Push three pancakes',
      "Start with an empty list. Append `\"🥞\"`, `\"🥬\"`, `\"🧀\"`. Print the stack.",
      `stack = []\nstack.append("🥞")\nstack.append("🥬")\nstack.append("🧀")\nprint(stack)\n`,
      `['🥞', '🥬', '🧀']`),
    step(2, 4, 'Peek the top',
      "The top is `stack[-1]` — look but don't take.",
      `stack = ["🥞", "🥬", "🧀"]\n# print the top of the stack without removing it\n`,
      `🧀`),
    step(3, 4, 'Pop the top',
      "Use `.pop()` to remove and return the top. Print what came off, then print the stack.",
      `stack = ["🥞", "🥬", "🧀"]\ntop = stack.pop()\nprint(top)\nprint(stack)\n`,
      `🧀\n['🥞', '🥬']`),
    step(4, 4, 'Browser Back simulator',
      "Visit three pages by pushing. Then click Back twice (`.pop()` twice). Print which page you're on (the top).",
      `history = []\nhistory.append("home")\nhistory.append("about")\nhistory.append("contact")\nhistory.pop()        # back\nhistory.pop()        # back\nprint(history[-1])\n`,
      `home`),
  ]
);

const m2l2 = lesson(
  'building-stack-class',
  'Build a Stack class',
  `# 🏗️ Wrap it in a class

Using a list directly works, but real codebases wrap data structures in **classes** so the operations have proper names — \`push\`, \`pop\`, \`peek\`, \`is_empty\`.

This way nobody using your Stack can accidentally do weird list things like \`stack[5]\` or \`stack.insert(0, x)\` that break the LIFO rule.
`,
  "Wrap the list in a class 🏗️ so the API is clean: push, pop, peek, is_empty. No funny business with random indexes.",
  [
    step(1, 4, 'Empty Stack class',
      "Make a class with an empty `items` list and a method `is_empty()` that returns whether the stack is empty.",
      `class Stack:\n    def __init__(self):\n        self.items = []\n\n    def is_empty(self):\n        return len(self.items) == 0\n\ns = Stack()\nprint(s.is_empty())\n`,
      `True`),
    step(2, 4, 'Add push() and peek()',
      "Add methods to push a value to the top and peek at the top without removing.",
      `class Stack:\n    def __init__(self):\n        self.items = []\n\n    def is_empty(self):\n        return len(self.items) == 0\n\n    def push(self, x):\n        self.items.append(x)\n\n    def peek(self):\n        return self.items[-1]\n\ns = Stack()\ns.push("🥞"); s.push("🧀")\nprint(s.peek())\n`,
      `🧀`),
    step(3, 4, 'Add pop()',
      "Add a `pop()` method that removes and returns the top item.",
      `class Stack:\n    def __init__(self): self.items = []\n    def push(self, x): self.items.append(x)\n    def peek(self): return self.items[-1]\n    def pop(self): return self.items.pop()\n    def is_empty(self): return len(self.items) == 0\n\ns = Stack()\ns.push(1); s.push(2); s.push(3)\nprint(s.pop())\nprint(s.pop())\n`,
      `3\n2`),
    step(4, 4, 'Use it as an Undo stack',
      "Use the Stack to record edits, then \"undo\" twice.",
      `class Stack:\n    def __init__(self): self.items = []\n    def push(self, x): self.items.append(x)\n    def pop(self): return self.items.pop()\n\nundo = Stack()\nundo.push("typed 'hello'")\nundo.push("typed ' world'")\nundo.push("typed '!'")\nprint("Undo:", undo.pop())\nprint("Undo:", undo.pop())\n`,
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
      `stack = []\nfor ch in "applity":\n    stack.append(ch)\n\nreversed_text = ""\nwhile stack:\n    reversed_text += stack.pop()\nprint(reversed_text)\n`,
      `ytilppa`),
    step(2, 3, 'Are these brackets balanced?',
      "Push every `(`. On every `)`, pop one off. If you try to pop an empty stack or end with stuff left, unbalanced.",
      `def balanced(s):\n    stack = []\n    for ch in s:\n        if ch == "(":\n            stack.append(ch)\n        elif ch == ")":\n            if not stack:\n                return False\n            stack.pop()\n    return len(stack) == 0\n\nprint(balanced("((()))"))\nprint(balanced("(()))"))\n`,
      `True\nFalse`),
    step(3, 3, 'Try the bracket checker on tricky inputs',
      "Test it on a few cases.",
      `def balanced(s):\n    stack = []\n    for ch in s:\n        if ch == "(":\n            stack.append(ch)\n        elif ch == ")":\n            if not stack: return False\n            stack.pop()\n    return len(stack) == 0\n\nprint(balanced("()()()"))\nprint(balanced(")("))\nprint(balanced(""))\n`,
      `True\nFalse\nTrue`),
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
      "Use a list. `.append` adds to the back of the line.",
      `queue = []\nqueue.append("Alex")\nqueue.append("Sam")\nqueue.append("Theo")\nprint(queue)\n`,
      `['Alex', 'Sam', 'Theo']`),
    step(2, 4, 'Who is next?',
      "The front of the line is `queue[0]`. Print it.",
      `queue = ["Alex", "Sam", "Theo"]\n# print the next person to be served\n`,
      `Alex`),
    step(3, 4, 'Serve the front',
      "Use `.pop(0)` to remove and return the front person. Print them and the remaining queue.",
      `queue = ["Alex", "Sam", "Theo"]\nnext_person = queue.pop(0)\nprint("Now serving:", next_person)\nprint("Remaining:", queue)\n`,
      `Now serving: Alex\nRemaining: ['Sam', 'Theo']`),
    step(4, 4, "Why we'll use deque",
      "`pop(0)` works but is slow on big queues — Python has to shift everyone. The `deque` from `collections` is built for fast both-ends access.",
      `from collections import deque\nqueue = deque(["Alex", "Sam", "Theo"])\nqueue.append("Mia")          # join back of line\nfirst = queue.popleft()      # serve front — FAST\nprint(first)\nprint(list(queue))\n`,
      `Alex\n['Sam', 'Theo', 'Mia']`),
  ]
);

const m3l2 = lesson(
  'building-queue-class',
  'Build a Queue class',
  `# 🏗️ Wrap it in a class

Same idea as the Stack class: wrap the data + operations in a class with a clean API — \`enqueue\`, \`dequeue\`, \`peek\`, \`is_empty\`.

We'll use \`collections.deque\` inside so both ends are fast.
`,
  "Wrap a deque in a Queue class 🏗️: enqueue (join back), dequeue (serve front), peek, is_empty.",
  [
    step(1, 4, 'Empty Queue class',
      "Class with a `deque` and an `is_empty()` method.",
      `from collections import deque\n\nclass Queue:\n    def __init__(self):\n        self.items = deque()\n\n    def is_empty(self):\n        return len(self.items) == 0\n\nq = Queue()\nprint(q.is_empty())\n`,
      `True`),
    step(2, 4, 'enqueue and peek',
      "Add `enqueue(x)` to push to the back, and `peek()` to see the front.",
      `from collections import deque\n\nclass Queue:\n    def __init__(self): self.items = deque()\n    def enqueue(self, x): self.items.append(x)\n    def peek(self): return self.items[0]\n    def is_empty(self): return len(self.items) == 0\n\nq = Queue()\nq.enqueue("Alex"); q.enqueue("Sam")\nprint(q.peek())\n`,
      `Alex`),
    step(3, 4, 'dequeue',
      "Add `dequeue()` to pop from the front using `popleft()`.",
      `from collections import deque\n\nclass Queue:\n    def __init__(self): self.items = deque()\n    def enqueue(self, x): self.items.append(x)\n    def dequeue(self): return self.items.popleft()\n    def peek(self): return self.items[0]\n    def is_empty(self): return len(self.items) == 0\n\nq = Queue()\nq.enqueue(1); q.enqueue(2); q.enqueue(3)\nprint(q.dequeue())\nprint(q.dequeue())\n`,
      `1\n2`),
    step(4, 4, 'Run a tiny print queue',
      "Send 3 pages to the printer, then print them in order.",
      `from collections import deque\n\nclass Queue:\n    def __init__(self): self.items = deque()\n    def enqueue(self, x): self.items.append(x)\n    def dequeue(self): return self.items.popleft()\n    def is_empty(self): return len(self.items) == 0\n\njobs = Queue()\njobs.enqueue("invoice.pdf")\njobs.enqueue("photo.jpg")\njobs.enqueue("report.docx")\nwhile not jobs.is_empty():\n    print("Printing:", jobs.dequeue())\n`,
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
      `from collections import deque\nkids = deque(["Alex", "Sam", "Theo", "Mia"])\nkids.append(kids.popleft())   # one pass\nprint(list(kids))\n`,
      `['Sam', 'Theo', 'Mia', 'Alex']`),
    step(2, 3, 'Pass N times, then eliminate',
      "After N passes, the kid at the front is OUT. Try N=3 on 4 kids.",
      `from collections import deque\nkids = deque(["Alex", "Sam", "Theo", "Mia"])\nN = 3\nfor _ in range(N):\n    kids.append(kids.popleft())\nout = kids.popleft()\nprint("Out:", out)\nprint("Remaining:", list(kids))\n`,
      `Out: Alex\nRemaining: ['Sam', 'Theo', 'Mia']`),
    step(3, 3, 'Play the whole game',
      "Keep going until only one kid is left.",
      `from collections import deque\n\ndef hot_potato(names, n):\n    q = deque(names)\n    while len(q) > 1:\n        for _ in range(n):\n            q.append(q.popleft())\n        q.popleft()  # eliminate\n    return q[0]\n\nprint("Winner:", hot_potato(["Alex", "Sam", "Theo", "Mia"], 3))\n`,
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

In Python we can build a tree with nested **dicts and lists**.
`,
  "Trees branch out 🌳 — folders, family trees, tournament brackets. Root at the top, leaves at the bottom. We'll build one!",
  [
    step(1, 4, 'A tiny tree as a dict',
      "A folder with two files inside.",
      `folder = {\n    "name": "Music",\n    "children": ["song1.mp3", "song2.mp3"]\n}\nprint(folder["name"])\nprint(folder["children"])\n`,
      `Music\n['song1.mp3', 'song2.mp3']`),
    step(2, 4, 'A folder inside a folder',
      "Nest a dict inside the `children` list — that's a sub-folder.",
      `pictures = {\n    "name": "Pictures",\n    "children": [\n        "selfie.jpg",\n        {"name": "Holiday", "children": ["beach.jpg", "sunset.jpg"]}\n    ]\n}\nprint(pictures["children"][1]["name"])\n`,
      `Holiday`),
    step(3, 4, 'How many top-level items?',
      "Count the items directly inside the root folder.",
      `pictures = {\n    "name": "Pictures",\n    "children": ["selfie.jpg", {"name": "Holiday", "children": []}, "cat.jpg"]\n}\n# print the number of items in pictures["children"]\n`,
      `3`),
    step(4, 4, 'Reach a deep file',
      "Print the path to the second beach photo.",
      `tree = {\n    "name": "root",\n    "children": [\n        {"name": "Holiday", "children": [\n            {"name": "Beach", "children": ["wave.jpg", "sunset.jpg"]}\n        ]}\n    ]\n}\nprint(tree["children"][0]["children"][0]["children"][1])\n`,
      `sunset.jpg`),
  ]
);

const m4l2 = lesson(
  'tree-node-class',
  'Build a Tree node class',
  `# 🏗️ A proper Tree node

Nested dicts work but get ugly fast. A **Node** class is cleaner: each node has a name (or value) and a list of child nodes. You can add children with a method.

Once you have nodes, building a tree is just: make a root, add children, give each child its own children.
`,
  "A Tree is just nodes pointing at other nodes 🪢. Make a Node class with a name + children list, and you can build any tree.",
  [
    step(1, 4, 'Empty Node class',
      "Each Node has a name and an empty list of children.",
      `class Node:\n    def __init__(self, name):\n        self.name = name\n        self.children = []\n\nroot = Node("Music")\nprint(root.name, root.children)\n`,
      `Music []`),
    step(2, 4, 'Add a child method',
      "Add an `add_child(node)` method.",
      `class Node:\n    def __init__(self, name):\n        self.name = name\n        self.children = []\n    def add_child(self, child):\n        self.children.append(child)\n\nroot = Node("Music")\nroot.add_child(Node("Pop"))\nroot.add_child(Node("Rock"))\nprint([c.name for c in root.children])\n`,
      `['Pop', 'Rock']`),
    step(3, 4, 'Build a 3-level tree',
      "Music → Pop → Espresso. Print the deep grandchild's name.",
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\nroot = Node("Music")\npop = Node("Pop")\nroot.add_child(pop)\npop.add_child(Node("Espresso"))\nprint(root.children[0].children[0].name)\n`,
      `Espresso`),
    step(4, 4, 'Count children',
      "How many direct children does the root have?",
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\nroot = Node("Folder")\nfor n in ["A", "B", "C", "D"]:\n    root.add_child(Node(n))\nprint(len(root.children))\n`,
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
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\ndef print_tree(node):\n    print(node.name)\n    for child in node.children:\n        print_tree(child)\n\nroot = Node("root")\nfor n in ["A", "B"]:\n    child = Node(n)\n    child.add_child(Node(n + "1"))\n    root.add_child(child)\nprint_tree(root)\n`,
      `root\nA\nA1\nB\nB1`),
    step(2, 4, 'Count every node',
      "Return 1 (for me) + count of every child's subtree.",
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\ndef count(node):\n    total = 1\n    for child in node.children:\n        total += count(child)\n    return total\n\nroot = Node("root")\nfor n in ["A", "B", "C"]:\n    root.add_child(Node(n))\nprint(count(root))\n`,
      `4`),
    step(3, 4, 'Count leaves only',
      "A leaf is a node with no children. Count them recursively.",
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\ndef leaves(node):\n    if not node.children:\n        return 1\n    return sum(leaves(c) for c in node.children)\n\nroot = Node("R")\nfor n in ["A", "B"]:\n    child = Node(n); child.add_child(Node(n + "1")); child.add_child(Node(n + "2"))\n    root.add_child(child)\nprint(leaves(root))\n`,
      `4`),
    step(4, 4, 'Find a node by name',
      "Search the tree for a name, return True/False.",
      `class Node:\n    def __init__(self, name): self.name = name; self.children = []\n    def add_child(self, c): self.children.append(c)\n\ndef contains(node, target):\n    if node.name == target:\n        return True\n    for c in node.children:\n        if contains(c, target):\n            return True\n    return False\n\nroot = Node("Music")\npop = Node("Pop"); pop.add_child(Node("Espresso"))\nroot.add_child(pop)\nprint(contains(root, "Espresso"))\nprint(contains(root, "Rap"))\n`,
      `True\nFalse`),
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
      "Each node has a value, a left, and a right (both start as `None`).",
      `class BinaryNode:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\nroot = BinaryNode(10)\nprint(root.value, root.left, root.right)\n`,
      `10 None None`),
    step(2, 4, 'Add two children',
      "Set `root.left` and `root.right` to new nodes.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\nroot = BinaryNode(10)\nroot.left = BinaryNode(5)\nroot.right = BinaryNode(15)\nprint(root.left.value, root.right.value)\n`,
      `5 15`),
    step(3, 4, 'Three-level tree',
      "Build a small tree of 7 nodes and print the root's grandchildren values.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\nroot = BinaryNode(1)\nroot.left = BinaryNode(2); root.right = BinaryNode(3)\nroot.left.left = BinaryNode(4); root.left.right = BinaryNode(5)\nroot.right.left = BinaryNode(6); root.right.right = BinaryNode(7)\nprint(root.left.left.value, root.right.right.value)\n`,
      `4 7`),
    step(4, 4, 'Count nodes recursively',
      "Same recursion pattern as last module — but with `left` and `right` instead of a list.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef count(node):\n    if node is None:\n        return 0\n    return 1 + count(node.left) + count(node.right)\n\nroot = BinaryNode(1)\nroot.left = BinaryNode(2); root.right = BinaryNode(3)\nroot.left.left = BinaryNode(4)\nprint(count(root))\n`,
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
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\nroot = BinaryNode(10)\nroot.left = BinaryNode(5)\nroot.right = BinaryNode(15)\nprint(root.left.value, root.value, root.right.value)\n`,
      `5 10 15`),
    step(2, 4, 'Write an insert function',
      "Recursive insert: if smaller, go left; if bigger, go right.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, value):\n    if value < node.value:\n        if node.left is None: node.left = BinaryNode(value)\n        else: insert(node.left, value)\n    else:\n        if node.right is None: node.right = BinaryNode(value)\n        else: insert(node.right, value)\n\nroot = BinaryNode(10)\ninsert(root, 5)\ninsert(root, 15)\ninsert(root, 3)\nprint(root.left.left.value)\n`,
      `3`),
    step(3, 4, 'Build a BST from a list',
      "Insert several values and print a couple of positions.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, value):\n    if value < node.value:\n        if node.left is None: node.left = BinaryNode(value)\n        else: insert(node.left, value)\n    else:\n        if node.right is None: node.right = BinaryNode(value)\n        else: insert(node.right, value)\n\nvalues = [50, 30, 70, 20, 40, 60, 80]\nroot = BinaryNode(values[0])\nfor v in values[1:]:\n    insert(root, v)\nprint(root.left.value, root.right.value)\nprint(root.left.left.value, root.left.right.value)\n`,
      `30 70\n20 40`),
    step(4, 4, 'In-order walk gives sorted output!',
      "Walk left, print self, walk right. That's BST magic — output is sorted.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, value):\n    if value < node.value:\n        if node.left is None: node.left = BinaryNode(value)\n        else: insert(node.left, value)\n    else:\n        if node.right is None: node.right = BinaryNode(value)\n        else: insert(node.right, value)\n\ndef in_order(node, out):\n    if node is None: return\n    in_order(node.left, out)\n    out.append(node.value)\n    in_order(node.right, out)\n\nvalues = [50, 30, 70, 20, 40, 60, 80]\nroot = BinaryNode(values[0])\nfor v in values[1:]:\n    insert(root, v)\nresult = []\nin_order(root, result)\nprint(result)\n`,
      `[20, 30, 40, 50, 60, 70, 80]`),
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

Every step **throws away half the remaining tree**. A tree with a million items can be searched in only ~20 steps. Compare to a flat list (max 1,000,000 steps)!
`,
  "BST search is like the higher/lower game ⚡. One million items in 20 steps. The shape of the tree IS the algorithm.",
  [
    step(1, 3, 'Search by going left or right',
      "Recursive search returning True/False.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, v):\n    if v < node.value:\n        if node.left is None: node.left = BinaryNode(v)\n        else: insert(node.left, v)\n    else:\n        if node.right is None: node.right = BinaryNode(v)\n        else: insert(node.right, v)\n\ndef contains(node, target):\n    if node is None: return False\n    if node.value == target: return True\n    if target < node.value: return contains(node.left, target)\n    return contains(node.right, target)\n\nroot = BinaryNode(50)\nfor v in [30, 70, 20, 40, 60, 80]:\n    insert(root, v)\nprint(contains(root, 40))\nprint(contains(root, 99))\n`,
      `True\nFalse`),
    step(2, 3, 'Count the steps',
      "Add a step counter to see how few visits a BST search needs.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, v):\n    if v < node.value:\n        if node.left is None: node.left = BinaryNode(v)\n        else: insert(node.left, v)\n    else:\n        if node.right is None: node.right = BinaryNode(v)\n        else: insert(node.right, v)\n\ndef contains_with_steps(node, target, steps):\n    if node is None: return False, steps\n    steps += 1\n    if node.value == target: return True, steps\n    if target < node.value: return contains_with_steps(node.left, target, steps)\n    return contains_with_steps(node.right, target, steps)\n\nroot = BinaryNode(50)\nfor v in [30, 70, 20, 40, 60, 80, 10, 25, 35, 45]:\n    insert(root, v)\nfound, steps = contains_with_steps(root, 45, 0)\nprint(found, "in", steps, "steps")\n`,
      `True in 4 steps`),
    step(3, 3, "Find the smallest in a BST",
      "The smallest is always the leftmost node. Walk left until you can't.",
      `class BinaryNode:\n    def __init__(self, v): self.value = v; self.left = None; self.right = None\n\ndef insert(node, v):\n    if v < node.value:\n        if node.left is None: node.left = BinaryNode(v)\n        else: insert(node.left, v)\n    else:\n        if node.right is None: node.right = BinaryNode(v)\n        else: insert(node.right, v)\n\ndef smallest(node):\n    while node.left is not None:\n        node = node.left\n    return node.value\n\nroot = BinaryNode(50)\nfor v in [30, 70, 20, 40, 60, 80, 10]:\n    insert(root, v)\nprint(smallest(root))\n`,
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

The simplest way to store a graph in Python is a **dict of lists**: each key is a person, each value is the list of their friends.
`,
  "Graphs are nodes connected by edges 🌐. Instagram, Google Maps, the web — all graphs! Simplest Python form: dict of lists.",
  [
    step(1, 4, 'Build a friend graph',
      "A dict where each name maps to a list of friends.",
      `friends = {\n    "Alex": ["Sam", "Mia"],\n    "Sam": ["Alex", "Theo"],\n    "Mia": ["Alex"],\n    "Theo": ["Sam"]\n}\nprint(friends["Alex"])\n`,
      `['Sam', 'Mia']`),
    step(2, 4, 'How many friends?',
      "Print how many friends Sam has.",
      `friends = {"Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"]}\n# print the number of Sam's friends\n`,
      `2`),
    step(3, 4, 'Is X a friend of Y?',
      "Check whether Mia is in Alex's friends list.",
      `friends = {"Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"]}\n# print whether "Mia" is in friends["Alex"]\n`,
      `True`),
    step(4, 4, 'Add a new friend (both directions!)',
      "Friendship is mutual — add Mia and Theo to each other's lists.",
      `friends = {"Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"], "Mia": ["Alex"], "Theo": ["Sam"]}\nfriends["Mia"].append("Theo")\nfriends["Theo"].append("Mia")\nprint(friends["Mia"])\nprint(friends["Theo"])\n`,
      `['Alex', 'Theo']\n['Sam', 'Mia']`),
  ]
);

const m6l2 = lesson(
  'graph-class',
  'Build a Graph class',
  `# 🏗️ A clean Graph API

Same idea as before: wrap the dict in a class so the moves have names — \`add_person\`, \`add_friendship\`, \`friends_of\`.

Bonus: \`add_friendship\` should add the edge in **both directions** automatically so we don't forget. (For follower graphs you'd skip that — those are *directed* graphs where A→B doesn't mean B→A.)
`,
  "Wrap the dict in a Graph class 🏗️ so `add_friendship` handles both directions automatically. No more one-sided friendships!",
  [
    step(1, 4, 'Empty Graph class',
      "Class with an internal `people` dict mapping name → list of friends.",
      `class Graph:\n    def __init__(self):\n        self.people = {}\n\n    def add_person(self, name):\n        if name not in self.people:\n            self.people[name] = []\n\ng = Graph()\ng.add_person("Alex")\nprint(g.people)\n`,
      `{'Alex': []}`),
    step(2, 4, 'add_friendship works both ways',
      "Add an edge from a → b AND b → a.",
      `class Graph:\n    def __init__(self): self.people = {}\n    def add_person(self, name):\n        if name not in self.people: self.people[name] = []\n    def add_friendship(self, a, b):\n        self.add_person(a)\n        self.add_person(b)\n        if b not in self.people[a]: self.people[a].append(b)\n        if a not in self.people[b]: self.people[b].append(a)\n\ng = Graph()\ng.add_friendship("Alex", "Sam")\nprint(g.people["Alex"])\nprint(g.people["Sam"])\n`,
      `['Sam']\n['Alex']`),
    step(3, 4, 'friends_of helper',
      "Method to get someone's friend list.",
      `class Graph:\n    def __init__(self): self.people = {}\n    def add_person(self, n):\n        if n not in self.people: self.people[n] = []\n    def add_friendship(self, a, b):\n        self.add_person(a); self.add_person(b)\n        if b not in self.people[a]: self.people[a].append(b)\n        if a not in self.people[b]: self.people[b].append(a)\n    def friends_of(self, name):\n        return self.people.get(name, [])\n\ng = Graph()\ng.add_friendship("Alex", "Sam")\ng.add_friendship("Alex", "Mia")\ng.add_friendship("Sam", "Theo")\nprint(g.friends_of("Alex"))\nprint(g.friends_of("Sam"))\n`,
      `['Sam', 'Mia']\n['Alex', 'Theo']`),
    step(4, 4, 'Count of mutual friends',
      "How many people are friends with BOTH Alex and Sam?",
      `class Graph:\n    def __init__(self): self.people = {}\n    def add_person(self, n):\n        if n not in self.people: self.people[n] = []\n    def add_friendship(self, a, b):\n        self.add_person(a); self.add_person(b)\n        if b not in self.people[a]: self.people[a].append(b)\n        if a not in self.people[b]: self.people[b].append(a)\n    def friends_of(self, n): return self.people.get(n, [])\n\ng = Graph()\ng.add_friendship("Alex", "Mia")\ng.add_friendship("Alex", "Theo")\ng.add_friendship("Sam", "Mia")\ng.add_friendship("Sam", "Lila")\nmutual = set(g.friends_of("Alex")) & set(g.friends_of("Sam"))\nprint(sorted(mutual))\n`,
      `['Mia']`),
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
      `from collections import deque\n\nfriends = {\n    "Alex": ["Sam", "Mia"],\n    "Sam":  ["Alex", "Theo"],\n    "Mia":  ["Alex", "Lila"],\n    "Theo": ["Sam"],\n    "Lila": ["Mia"]\n}\n\nseen = {"Alex"}\nq = deque(["Alex"])\nwhile q:\n    person = q.popleft()\n    print(person)\n    for friend in friends[person]:\n        if friend not in seen:\n            seen.add(friend)\n            q.append(friend)\n`,
      `Alex\nSam\nMia\nTheo\nLila`),
    step(2, 3, 'How many hops to a target?',
      "Track distance for each person while we BFS. Print the distance to Lila.",
      `from collections import deque\n\nfriends = {\n    "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"],\n    "Mia": ["Alex", "Lila"], "Theo": ["Sam"], "Lila": ["Mia"]\n}\n\ndef hops(start, target):\n    seen = {start}\n    q = deque([(start, 0)])\n    while q:\n        person, dist = q.popleft()\n        if person == target:\n            return dist\n        for friend in friends.get(person, []):\n            if friend not in seen:\n                seen.add(friend)\n                q.append((friend, dist + 1))\n    return -1\n\nprint(hops("Alex", "Lila"))\n`,
      `2`),
    step(3, 3, 'Friend-of-a-friend list',
      "All the people exactly 2 hops away from Alex.",
      `from collections import deque\n\nfriends = {\n    "Alex": ["Sam", "Mia"], "Sam": ["Alex", "Theo"],\n    "Mia": ["Alex", "Lila"], "Theo": ["Sam"], "Lila": ["Mia"]\n}\n\nstart = "Alex"\nseen = {start}\nq = deque([(start, 0)])\nat_distance_2 = []\nwhile q:\n    person, dist = q.popleft()\n    if dist == 2:\n        at_distance_2.append(person)\n    for friend in friends.get(person, []):\n        if friend not in seen:\n            seen.add(friend)\n            q.append((friend, dist + 1))\nprint(sorted(at_distance_2))\n`,
      `['Lila', 'Theo']`),
  ]
);

// ════════════════════════════════════════════════════════════════════
// Assemble the course
// ════════════════════════════════════════════════════════════════════

const course = {
  slug: 'python-data-structures',
  title: 'Python: Data Structures',
  description:
    "Meet the classic data structures: lists, stacks, queues, trees, binary search trees, and graphs. Each one is tied to something you already use every day — Spotify playlists, Ctrl+Z, lining up at the canteen, file folders, tournament brackets, Instagram followers. Build them from scratch in Python.",
  language: 'python',
  lockLessons: false,
  isPublished: true,
  sortOrder: 11,
  modules: [
    module_('lists', 'Module 1: Lists (Arrays)',
      '📋 The most-used container. Spotify playlist style — ordered, indexable, flexible. Fast at the back, slower at the front.',
      [m1l1, m1l2, m1l3]),
    module_('stacks', 'Module 2: Stacks',
      "🥞 Last In, First Out. The structure behind Undo, the browser Back button, and the function call stack.",
      [m2l1, m2l2, m2l3]),
    module_('queues', 'Module 3: Queues',
      '🍦 First In, First Out. The structure behind printer queues, ticket systems, and matchmaking. Built from `collections.deque`.',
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
