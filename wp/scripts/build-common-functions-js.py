#!/usr/bin/env python3
"""
Generate seeds/courses/js-common-functions.json — the JavaScript "Common Functions"
course, mirroring python-common-functions.

expectedOutput is computed by running each snippet through a Node harness that
REPLICATES the in-app runner (CodeRunner.tsx runJavaScript): the code is wrapped in
`new Function('console', '"use strict";\\n' + code)`, console.log args are mapped with
`String()` and joined by a space, and each call is one line joined by '\\n'. This
guarantees the stored expectedOutput is exactly what a learner will see in the app.

Run:  python3 wp/scripts/build-common-functions-js.py
"""
import json, subprocess, os, tempfile

SUFFIX = ('\n\n**Your turn!** Write the code yourself this time. If you get stuck, '
          'scroll back to the previous step for the worked example.')
PROMPT = '// 🎯 Write the code yourself! Look back at the previous step if you get stuck.\n'

# Node harness that mirrors CodeRunner.tsx::runJavaScript exactly.
HARNESS = r'''
let code = '';
process.stdin.on('data', d => code += d);
process.stdin.on('end', () => {
  const logs = [];
  const push = (...args) => logs.push(args.map(a => (typeof a === 'string' ? a : String(a))).join(' '));
  const fakeConsole = { log: push, info: push, warn: push, error: push };
  const fn = new Function('console', '"use strict";\n' + code);
  fn(fakeConsole);
  process.stdout.write(logs.join('\n'));
});
'''
_HARNESS_FILE = None

def harness_path():
    global _HARNESS_FILE
    if _HARNESS_FILE is None:
        fd, path = tempfile.mkstemp(suffix='.cjs')
        with os.fdopen(fd, 'w') as fh:
            fh.write(HARNESS)
        _HARNESS_FILE = path
    return _HARNESS_FILE

def run(code: str) -> str:
    p = subprocess.run(['node', harness_path()], input=code, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'JS snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
    return p.stdout.rstrip('\n')

def step(title, instructions, code, hint=None, xp=2):
    return {'title': title, 'instructions': instructions, 'starterCode': code,
            'hint': hint, '_xp': xp}

# ---------------------------------------------------------------------------
MODULES = [
 # ===================== MODULE 1: STRINGS =====================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, URLs, JSON. These are the string tools you reach for daily.',
  '''# 🔤 Strings — Quick Reference

```javascript
s.length               // number of characters
`${name} is ${age}`    // template literal
"ab" + "cd"            // concatenate
"ab".repeat(3)         // -> "ababab"
s[0], s.at(-1)         // first / last char
s.slice(2, 5)          // substring (start, end-exclusive)

s.toLowerCase() / s.toUpperCase()
s.trim()               // trim whitespace
s.replaceAll("a","b")  // swap all
s.includes("x")        // contains? -> bool
s.indexOf("x")         // first index, or -1

s.split(",")           // "a,b" -> ["a","b"]
["a","b"].join(",")    // -> "a,b"
s.startsWith("http"), s.endsWith(".pdf")
```''',
  [
   ('building-strings', 'Building and inspecting strings',
    '# Strings\n\nA string is a sequence of characters. You build them, measure them, and pull pieces out by position.',
    'Template literals (backticks) let you embed any `${expression}` directly in text.',
    [
      step('.length: how long is it?',
           'Read `s.length` to count characters, spaces included. Note: it is a property, not a method — no `()`.',
           'const name = "Ada Lovelace";\nconsole.log(name.length);\n',
           'No parentheses: it is .length, not .length().'),
      step('Template literals: embed values',
           'Use backticks and `${...}` to drop expressions straight into a string.',
           'const user = "sam";\nconst score = 42;\nconsole.log(`${user} scored ${score} points`);\n'),
      step('Concatenate and repeat',
           '`+` joins strings; `.repeat(n)` repeats one.',
           'console.log("ha".repeat(3));\nconsole.log("foo" + "bar");\n'),
      step('Indexing with [] and .at()',
           '`s[0]` is the first character; `s.at(-1)` reads from the end.',
           'const word = "JavaScript";\nconsole.log(word[0]);\nconsole.log(word.at(-1));\n',
           '.at(-1) is the clean way to get the last character.'),
    ]),
   ('searching-strings', 'Searching and transforming',
    '# Cleaning and searching text\n\nReal-world text is messy. These methods all return a **new** string — strings are immutable in JS.',
    'String methods never change the original — they return a new string.',
    [
      step('toLowerCase() and toUpperCase()',
           'Normalise case before comparing user input.',
           'console.log("HELLO".toLowerCase());\nconsole.log("hello".toUpperCase());\n'),
      step('trim(): remove surrounding whitespace',
           'Essential for cleaning up form input.',
           'const raw = "   alice@example.com  ";\nconsole.log(raw.trim());\n'),
      step('replaceAll(): swap every match',
           '`replaceAll(old, new)` returns a copy with all occurrences swapped.',
           'const path = "a/b/c";\nconsole.log(path.replaceAll("/", "."));\n'),
      step('includes() and indexOf()',
           '`includes` gives a boolean; `indexOf` gives the position (or -1).',
           'const msg = "error: disk full";\nconsole.log(msg.includes("error"));\nconsole.log(msg.indexOf("disk"));\n',
           'Use includes for yes/no, indexOf when you need the position.'),
    ]),
   ('split-join', 'Splitting and joining',
    '# Between strings and arrays\n\n`split` turns text into an array; `join` turns an array back into text. With `slice`, that covers most parsing and formatting.',
    '`arr.join("x")` is the inverse of `text.split("x")`.',
    [
      step('split(): text into an array',
           '`split(sep)` breaks a string into an array of pieces.',
           'const csv = "red,green,blue";\nconsole.log(JSON.stringify(csv.split(",")));\n',
           'We JSON.stringify the array so it prints clearly as ["red","green","blue"].'),
      step('join(): array into text',
           'Call `join` on the array, passing the separator.',
           'const words = ["learn", "js", "fast"];\nconsole.log(words.join("-"));\n'),
      step('slice(): substring by range',
           '`s.slice(start, end)` returns characters from start up to (not including) end.',
           'const s = "2026-05-31";\nconsole.log(s.slice(0, 4));\nconsole.log(s.slice(5, 7));\n'),
      step('startsWith() and endsWith()',
           'Quick prefix/suffix checks returning a boolean.',
           'const f = "report.pdf";\nconsole.log(f.endsWith(".pdf"));\nconsole.log(f.startsWith("report"));\n'),
    ]),
  ]),

 # ===================== MODULE 2: ARRAYS =====================
 ('arrays', 'Module 2: Arrays',
  'The array is JavaScript\'s workhorse collection — ordered, indexable, growable.',
  '''# 📋 Arrays — Quick Reference

```javascript
arr.length             // how many items
arr[0], arr.at(-1)     // first / last
arr.slice(1, 3)        // copy a sub-range

arr.push(x)            // add to end (mutates)
arr.splice(i, 0, x)    // insert at i
arr.splice(i, 1)       // remove 1 at i
arr.pop()              // remove & return last

[...arr].sort((a,b)=>a-b)   // sorted copy (numeric)
arr.reverse()              // reverse in place
arr.includes(x)            // contains? -> bool
arr.indexOf(x)             // first position, or -1

for (const v of arr) { ... }
arr.forEach((v, i) => { ... })
[...a, ...b]               // concatenate via spread
```''',
  [
   ('creating-arrays', 'Creating and accessing',
    '# Arrays\n\nAn ordered, mutable list. You access items by index and grow them as you go.',
    'Indexes start at 0; `arr.at(-1)` is always the last item.',
    [
      step('.length and indexing',
           '`arr.length` counts items; `arr[i]` reads one.',
           'const colors = ["red", "green", "blue"];\nconsole.log(colors.length);\nconsole.log(colors[1]);\n'),
      step('push(): add to the end',
           '`push` mutates the array, growing it by one.',
           'const nums = [1, 2, 3];\nnums.push(4);\nconsole.log(JSON.stringify(nums));\n',
           'JSON.stringify prints the array as [1,2,3,4].'),
      step('slice(): copy a sub-range',
           '`arr.slice(start, end)` returns a new array; the original is untouched.',
           'const letters = ["a", "b", "c", "d", "e"];\nconsole.log(JSON.stringify(letters.slice(1, 3)));\n'),
      step('at(-1): the last item',
           '`arr.at(-1)` is the last element, `arr.at(-2)` the second-to-last.',
           'const queue = ["first", "second", "third"];\nconsole.log(queue.at(-1));\n'),
    ]),
   ('modifying-arrays', 'Modifying arrays',
    '# Changing an array\n\nArrays are mutable. `splice` is the swiss-army knife for inserting and removing at a position.',
    '`splice(index, deleteCount, ...items)` both removes and inserts.',
    [
      step('splice(): insert at a position',
           '`splice(i, 0, value)` inserts without deleting anything.',
           'const plan = ["wake", "work", "sleep"];\nplan.splice(1, 0, "coffee");\nconsole.log(JSON.stringify(plan));\n'),
      step('splice() and pop() to remove',
           '`splice(i, 1)` deletes by index; `pop()` removes and returns the last item.',
           'const nums = [10, 20, 30];\nnums.splice(1, 1);\nconst last = nums.pop();\nconsole.log(JSON.stringify(nums));\nconsole.log(last);\n'),
      step('sort(): order a copy',
           'JS sorts as text by default, so pass a compare function for numbers. `[...arr]` makes a copy first.',
           'const data = [3, 1, 2];\nconsole.log(JSON.stringify([...data].sort((a, b) => a - b)));\nconsole.log(JSON.stringify(data));\n',
           '(a, b) => a - b sorts ascending numerically; without it, 10 sorts before 2.'),
      step('reverse(): flip the order',
           '`reverse()` mutates the array to run back-to-front.',
           'const steps = [1, 2, 3];\nsteps.reverse();\nconsole.log(JSON.stringify(steps));\n'),
    ]),
   ('iterating-arrays', 'Iterating arrays',
    '# Looping over arrays\n\n`for...of` and `forEach` walk the items; spread (`...`) combines arrays cleanly.',
    '`for...of` gives values directly — no index bookkeeping.',
    [
      step('for...of and includes()',
           'Loop values directly; `includes` tests membership.',
           'for (const c of ["a", "b", "c"]) {\n  console.log(c);\n}\nconsole.log(["a", "b", "c"].includes("b"));\n'),
      step('forEach() with an index',
           '`forEach((value, index) => ...)` gives you both.',
           '["Mo", "Jo"].forEach((name, i) => {\n  console.log(i, name);\n});\n',
           'The second callback argument is the index.'),
      step('indexOf(): find a position',
           '`indexOf(value)` returns the first matching index, or -1.',
           'const votes = ["a", "b", "a", "a"];\nconsole.log(votes.indexOf("b"));\n'),
      step('Spread: combine arrays',
           '`[...a, ...b]` builds a new array from two.',
           'const a = [1, 2];\nconst b = [3, 4];\nconsole.log(JSON.stringify([...a, ...b]));\n'),
    ]),
  ]),

 # ===================== MODULE 3: OBJECTS =====================
 ('objects', 'Module 3: Objects',
  'Objects map keys to values — the JS way to model anything with named fields: a user, a config, a tally.',
  '''# 🗂️ Objects — Quick Reference

```javascript
const o = { name: "Ada", age: 36 };
o.name, o["age"]       // read by key
o.age ?? "default"     // fallback if null/undefined
"name" in o            // key exists? -> bool

o.city = "London";     // add or overwrite
const m = { ...a, b: 2 };   // merge via spread
delete o.age;          // remove a key

Object.keys(o)         // ["name", "age"]
Object.values(o)       // ["Ada", 36]
Object.entries(o)      // [["name","Ada"], ...]
for (const [k, v] of Object.entries(o)) { ... }
```''',
  [
   ('creating-objects', 'Creating and accessing',
    '# Objects\n\nA collection of key → value pairs. You look up values by key instead of by position.',
    'Use `??` to supply a fallback when a key might be missing.',
    [
      step('Create and read by key',
           'Build with `{ key: value }`. Read with `.key` or `["key"]`.',
           'const user = { name: "Ada", age: 36 };\nconsole.log(user.name);\nconsole.log(user["age"]);\n'),
      step('?? : fallback for missing keys',
           'The nullish operator `??` returns the right side when the left is null/undefined.',
           'const user = { name: "Ada" };\nconsole.log(user.age ?? "unknown");\n',
           'Reading a missing key gives undefined; ?? swaps in your default.'),
      step('in: does the key exist?',
           '`"key" in obj` checks for a key and returns a boolean.',
           'const config = { debug: true };\nconsole.log("debug" in config);\nconsole.log("verbose" in config);\n'),
      step('Object.keys() and nested access',
           '`Object.keys(o).length` counts keys; chain access reaches into nested objects.',
           'const data = { a: { b: 9 } };\nconsole.log(Object.keys(data).length);\nconsole.log(data.a.b);\n'),
    ]),
   ('modifying-objects', 'Modifying objects',
    '# Updating an object\n\nAssign to add or overwrite; spread to merge; `delete` to remove.',
    'Assigning a new key adds it; assigning an existing key overwrites it.',
    [
      step('Add or overwrite a key',
           'Assign to a key to set it.',
           'const scores = { sam: 1 };\nscores.jo = 5;\nscores.sam = 2;\nconsole.log(JSON.stringify(scores));\n'),
      step('Spread to merge objects',
           '`{ ...base, ...extra }` merges; later keys win on a clash.',
           'const base = { a: 1 };\nconst merged = { ...base, b: 2, a: 9 };\nconsole.log(JSON.stringify(merged));\n'),
      step('delete: remove a key',
           '`delete obj.key` removes a property in place.',
           'const d = { x: 1, y: 2 };\ndelete d.y;\nconsole.log(JSON.stringify(d));\n'),
      step('Build a tally with ||',
           'Default a missing count to 0, then increment — the classic counter pattern.',
           'const counts = {};\ncounts["a"] = (counts["a"] || 0) + 1;\ncounts["a"] = (counts["a"] || 0) + 1;\nconsole.log(JSON.stringify(counts));\n',
           '(counts["a"] || 0) is 0 the first time, so the count starts cleanly.'),
    ]),
   ('iterating-objects', 'Iterating objects',
    '# Looping over an object\n\n`Object.keys`, `.values`, and `.entries` turn an object into something you can loop.',
    '`Object.entries(o)` yields `[key, value]` pairs you can destructure.',
    [
      step('Object.keys() and Object.values()',
           'Get arrays of the keys or the values.',
           'const inv = { apple: 3, pear: 5 };\nconsole.log(JSON.stringify(Object.keys(inv)));\nconsole.log(JSON.stringify(Object.values(inv)));\n'),
      step('Object.entries(): key and value',
           'Loop `for (const [k, v] of Object.entries(o))` to get both.',
           'const prices = { tea: 2, coffee: 3 };\nfor (const [name, cost] of Object.entries(prices)) {\n  console.log(name, cost);\n}\n'),
      step('Summing the values',
           'Total the values with `reduce`.',
           'const cart = { a: 10, b: 25 };\nconsole.log(Object.values(cart).reduce((s, v) => s + v, 0));\n'),
      step('Build an object in a loop',
           'Assign computed keys to grow an object.',
           'const squares = {};\nfor (const n of [1, 2, 3]) {\n  squares[n] = n * n;\n}\nconsole.log(JSON.stringify(squares));\n'),
    ]),
  ]),

 # ===================== MODULE 4: NUMBERS & MATH =====================
 ('numbers', 'Module 4: Numbers and Math',
  'Arithmetic operators and the global `Math` object — everything for calculations.',
  '''# 🔢 Numbers & Math — Quick Reference

```javascript
7 + 3, 7 - 3, 7 * 3, 8 / 2   // arithmetic
Math.floor(17 / 5)           // floor division -> 3
17 % 5                       // remainder -> 2
2 ** 10                      // power -> 1024

Number("42"), parseFloat("3.1")
(3.14159).toFixed(2)         // -> "3.14"
Math.abs(-8)                 // -> 8
Math.min(...xs), Math.max(...xs)
xs.reduce((s, n) => s + n, 0)   // sum
Math.pow(2, 8), Math.sqrt(144)
Math.PI, Math.hypot(3, 4)    // 5
```''',
  [
   ('arithmetic', 'Arithmetic and conversion',
    '# Numbers\n\nJavaScript has a single number type. These operators and converters cover everyday maths.',
    'There is no integer division operator — use `Math.floor(a / b)`.',
    [
      step('The core operators',
           'Add, subtract, multiply, divide.',
           'console.log(7 + 3);\nconsole.log(7 - 3);\nconsole.log(7 * 3);\nconsole.log(8 / 2);\n'),
      step('Math.floor() and %: whole groups and remainder',
           '`Math.floor(a / b)` is integer division; `%` gives the remainder.',
           'console.log(Math.floor(17 / 5));\nconsole.log(17 % 5);\n',
           'Math.floor(17/5) is 3 whole groups; 17 % 5 is 2 left over.'),
      step('** : powers',
           '`a ** b` raises a to the power b.',
           'console.log(2 ** 10);\nconsole.log(9 ** 0.5);\n'),
      step('Number(), parseFloat(), toFixed()',
           'Convert text to numbers, and round to fixed decimals (returns a string).',
           'console.log(Number("42"));\nconsole.log(parseFloat("3.14"));\nconsole.log((3.14159).toFixed(2));\n'),
    ]),
   ('math-methods', 'The Math object',
    '# Math\n\nThe global `Math` object holds the number-crunching helpers — no import needed.',
    'Use the spread `...` to pass an array to `Math.min` / `Math.max`.',
    [
      step('Math.abs(): distance from zero',
           '`Math.abs` strips the sign.',
           'console.log(Math.abs(-8));\nconsole.log(Math.abs(8));\n'),
      step('Math.min() and Math.max()',
           'Pass values, or spread an array with `...`.',
           'const temps = [14, 9, 21, 17];\nconsole.log(Math.min(...temps));\nconsole.log(Math.max(...temps));\n',
           'Math.min(temps) (without ...) returns NaN — it needs separate arguments.'),
      step('Math.round(), Math.ceil(), Math.floor()',
           'Round to nearest, always up, or always down.',
           'console.log(Math.round(4.5));\nconsole.log(Math.ceil(4.1));\nconsole.log(Math.floor(4.7));\n'),
      step('Math.sqrt() and Math.pow()',
           'Square roots and powers.',
           'console.log(Math.sqrt(144));\nconsole.log(Math.pow(2, 8));\n'),
    ]),
   ('numbers-toolkit', 'Number patterns',
    '# Common number jobs\n\nTotalling a list, using constants, and combining values come up constantly.',
    'There is no built-in sum — `reduce` is the idiomatic way to total an array.',
    [
      step('Sum a list with reduce()',
           '`reduce((acc, n) => acc + n, 0)` adds up every number.',
           'console.log([10, 20, 30].reduce((s, n) => s + n, 0));\nconsole.log([1, 2, 3, 4].reduce((s, n) => s + n, 0));\n'),
      step('Math.PI: circle area',
           'Use `Math.PI` for accurate geometry.',
           'const r = 2;\nconsole.log((Math.PI * r ** 2).toFixed(2));\n'),
      step('Math.hypot(): distance',
           '`Math.hypot(a, b)` is the straight-line length — sqrt(a² + b²).',
           'console.log(Math.hypot(3, 4));\n'),
      step('Number.isInteger() and Math.trunc()',
           'Test for whole numbers and chop off the fractional part.',
           'console.log(Number.isInteger(5));\nconsole.log(Number.isInteger(5.2));\nconsole.log(Math.trunc(5.9));\n'),
    ]),
  ]),

 # ===================== MODULE 5: SETS & DESTRUCTURING =====================
 ('sets-and-destructuring', 'Module 5: Sets and destructuring',
  'Sets for uniqueness and fast membership, and destructuring for pulling values out of arrays and objects.',
  '''# 🎯 Sets & Destructuring — Quick Reference

```javascript
const s = new Set([1, 2, 2]);  // -> {1, 2}
s.add(3); s.delete(2);
s.has(1)               // membership -> bool
s.size                 // unique count
[...new Set(arr)]      // dedup an array

// set ops via spread / filter
[...new Set([...a, ...b])]          // union
[...a].filter(x => b.has(x))        // intersection
[...a].filter(x => !b.has(x))       // difference

const [x, y] = [10, 20];            // array destructuring
const { name } = user;             // object destructuring
[a, b] = [b, a];                   // swap
```''',
  [
   ('sets-basics', 'Sets: unique collections',
    '# Sets\n\nA `Set` holds **unique** values. Duplicates are dropped automatically and membership tests are fast.',
    '`[...new Set(arr)]` is the idiomatic one-liner to dedup an array.',
    [
      step('Create a Set and add to it',
           'Build with `new Set()`, then `add`. Duplicates are ignored.',
           'const s = new Set([1, 2]);\ns.add(3);\ns.add(2);\nconsole.log(JSON.stringify([...s]));\n',
           'Spreading a Set with [...s] turns it back into an array to print.'),
      step('Dedup an array',
           'Wrap an array in `new Set()` then spread it back out.',
           'const tags = ["a", "b", "a", "c", "b"];\nconsole.log(JSON.stringify([...new Set(tags)]));\n'),
      step('has(): fast membership',
           '`has` is much faster than `includes` on a large array.',
           'const allowed = new Set(["admin", "editor"]);\nconsole.log(allowed.has("admin"));\nconsole.log(allowed.has("guest"));\n'),
      step('size and delete()',
           '`size` counts unique items; `delete` removes one.',
           'const s = new Set([1, 2, 3]);\ns.delete(2);\nconsole.log(s.size);\nconsole.log(JSON.stringify([...s]));\n'),
    ]),
   ('set-operations', 'Set operations',
    '# Combining sets\n\nUnion, intersection, and difference are built from spread and `filter`.',
    'Sets have no built-in union/intersection — compose them with spread and filter.',
    [
      step('Union: everything in either',
           'Merge both with spread, then dedup.',
           'const a = new Set([1, 2, 3]);\nconst b = new Set([3, 4]);\nconsole.log(JSON.stringify([...new Set([...a, ...b])]));\n'),
      step('Intersection: in both',
           'Keep items of one set that the other also has.',
           'const a = new Set([1, 2, 3]);\nconst b = new Set([2, 3, 4]);\nconsole.log(JSON.stringify([...a].filter(x => b.has(x))));\n'),
      step('Difference: in a but not b',
           'Keep items the other set does not have.',
           'const all = new Set(["sam", "jo", "kim"]);\nconst paid = new Set(["jo"]);\nconsole.log(JSON.stringify([...all].filter(x => !paid.has(x))));\n'),
      step('Subset check with every()',
           '`every` confirms all of one set is in another.',
           'const a = new Set([1, 2]);\nconst b = new Set([1, 2, 3]);\nconsole.log([...a].every(x => b.has(x)));\n'),
    ]),
   ('destructuring', 'Destructuring and multiple returns',
    '# Destructuring\n\nPull values straight out of arrays and objects into variables — and return several values at once.',
    'A function can return an array, and the caller destructures it into named variables.',
    [
      step('Array destructuring',
           'Assign several variables from an array in one line.',
           'const [x, y] = [10, 20];\nconsole.log(x);\nconsole.log(y);\n'),
      step('Object destructuring',
           'Pull named properties out of an object.',
           'const { name, age } = { name: "Ada", age: 36 };\nconsole.log(name);\nconsole.log(age);\n'),
      step('Swap two variables',
           'Destructuring swaps in one clean line — no temp variable.',
           'let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);\n'),
      step('Return multiple values',
           'Return an array and destructure it at the call site.',
           'function minMax(xs) {\n  return [Math.min(...xs), Math.max(...xs)];\n}\nconst [lo, hi] = minMax([4, 9, 1]);\nconsole.log(lo, hi);\n'),
    ]),
  ]),

 # ===================== MODULE 6: ARRAY METHODS =====================
 ('array-methods', 'Module 6: Essential array methods',
  'The functional toolkit — map, filter, reduce, and friends — that makes data transforms clean and readable.',
  '''# 🛠️ Array Methods — Quick Reference

```javascript
arr.map(x => x * 2)        // transform every item
arr.filter(x => x > 0)     // keep matching items
arr.find(x => x > 0)       // first match (or undefined)
arr.findIndex(x => x > 0)  // index of first match

arr.reduce((acc, x) => acc + x, 0)   // fold to one value
Math.min(...arr), Math.max(...arr)
[...arr].sort((a, b) => a - b)       // sorted copy

arr.some(fn)               // at least one match?
arr.every(fn)              // all match?
arr.includes(x)            // contains a value?
```''',
  [
   ('transform-select', 'Transform and select',
    '# map, filter, find\n\nThese return new arrays (or a single item) without touching the original — the heart of functional JS.',
    '`map` transforms every item; `filter` keeps a subset; `find` returns one.',
    [
      step('map(): transform every item',
           '`map(fn)` returns a new array with `fn` applied to each item.',
           'const nums = [1, 2, 3];\nconsole.log(JSON.stringify(nums.map(n => n * n)));\n'),
      step('filter(): keep matching items',
           '`filter(fn)` keeps items where `fn` returns true.',
           'const nums = [1, 2, 3, 4, 5, 6];\nconsole.log(JSON.stringify(nums.filter(n => n % 2 === 0)));\n'),
      step('find(): first matching item',
           '`find(fn)` returns the first item that matches, or undefined.',
           'const users = [{ name: "a", age: 30 }, { name: "b", age: 17 }];\nconsole.log(JSON.stringify(users.find(u => u.age < 18)));\n'),
      step('findIndex(): position of first match',
           '`findIndex(fn)` returns the index, or -1.',
           'console.log([5, 8, 2].findIndex(n => n > 6));\n'),
    ]),
   ('aggregating', 'Aggregating sequences',
    '# Reduce and sort\n\nFold a whole array to a single answer, or reorder a copy of it.',
    '`reduce` is the general tool behind sum, product, counts, and more.',
    [
      step('reduce(): fold to one value',
           '`reduce((acc, n) => ..., start)` combines items into a single result.',
           'console.log([4, 8, 2, 6].reduce((s, n) => s + n, 0));\n'),
      step('Math.min / Math.max over an array',
           'Spread the array into `Math.min` / `Math.max`.',
           'const xs = [4, 8, 2, 6];\nconsole.log(Math.min(...xs));\nconsole.log(Math.max(...xs));\n'),
      step('sort() with a key',
           'Pass a compare function — here, sort by string length.',
           'const words = ["pear", "apple", "fig"];\nconsole.log(JSON.stringify([...words].sort((a, b) => a.length - b.length)));\n',
           'a.length - b.length sorts shortest-first.'),
      step('join(): array to string',
           'Glue items into one string with a separator.',
           'console.log(["learn", "js", "fast"].join("-"));\n'),
    ]),
   ('test-build', 'Test and build',
    '# some, every, and building up\n\n`some` and `every` answer yes/no over a whole array; `reduce` can build objects too.',
    '`some` is true if any item matches; `every` needs all to match.',
    [
      step('some(): does any match?',
           '`some(fn)` short-circuits to true on the first match.',
           'console.log([false, false, true].some(Boolean));\nconsole.log([1, 2, 3].some(n => n > 5));\n'),
      step('every(): do all match?',
           '`every(fn)` is true only when every item matches.',
           'console.log([true, true, false].every(Boolean));\nconsole.log([2, 4, 6].every(n => n % 2 === 0));\n'),
      step('includes(): contains a value?',
           '`includes` checks for an exact value.',
           'console.log([1, 2, 3].includes(2));\nconsole.log(["a", "b"].includes("z"));\n'),
      step('Build a count object with reduce()',
           'Tally occurrences into an object.',
           'const votes = ["a", "b", "a", "a"];\nconst counts = votes.reduce((acc, v) => {\n  acc[v] = (acc[v] || 0) + 1;\n  return acc;\n}, {});\nconsole.log(JSON.stringify(counts));\n'),
    ]),
  ]),
]

# ---------------------------------------------------------------------------
def build():
    modules = []
    for m_idx, (m_slug, m_title, m_desc, quickref, lessons) in enumerate(MODULES):
        out_lessons = []
        for l_idx, (l_slug, l_title, l_content, coach, steps) in enumerate(lessons):
            out_steps = []
            order = 0
            for s in steps:
                expected = run(s['starterCode'])
                order += 1
                out_steps.append({'title': s['title'], 'instructions': s['instructions'],
                                  'starterCode': s['starterCode'], 'expectedOutput': expected,
                                  'hint': s['hint'], 'codeCheck': None, 'xp': s['_xp'],
                                  'sortOrder': order})
                order += 1
                out_steps.append({'title': '🎯 Your turn: ' + s['title'],
                                  'instructions': s['instructions'] + SUFFIX,
                                  'starterCode': PROMPT, 'expectedOutput': expected,
                                  'hint': s['hint'], 'codeCheck': None, 'xp': s['_xp'],
                                  'sortOrder': order})
            out_lessons.append({'slug': l_slug, 'title': l_title, 'content': l_content,
                               'starterCode': None, 'sortOrder': l_idx + 1,
                               'coachTip': coach, 'steps': out_steps})
        modules.append({'slug': m_slug, 'title': m_title, 'description': m_desc,
                       'sortOrder': m_idx + 1, 'quickReference': quickref,
                       'challenges': [], 'lessons': out_lessons})
    return {
        'slug': 'js-common-functions',
        'title': 'JavaScript: Common Functions',
        'description': ('A practical tour of the JavaScript methods and functions you '
                        'actually use every day — for strings, arrays, objects, numbers, '
                        'sets, and the essential array methods. Learn each one through a '
                        'tiny task, then write it yourself.'),
        'language': 'javascript', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 15, 'minAge': 14, 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'js-common-functions.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_yt = sum('Your turn' in s['title'] for m in course['modules'] for l in m['lessons'] for s in l['steps'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} steps ({n_yt} your-turn).")
