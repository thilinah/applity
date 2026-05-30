#!/usr/bin/env python3
"""
Generate seeds/courses/js-common-functions.json — JavaScript "Common Functions".
Every step is a standalone TASK: the learner gets a scaffold (`starterCode`) with a
TODO comment and writes the code. A hidden full solution is executed through a Node
harness that MIRRORS the in-app runner (CodeRunner.tsx runJavaScript: new Function +
String()/space-join) to compute `expectedOutput`. A `codeCheck.include` requires the
taught method so answers can't be hard-coded.

Structure: 6 modules × 3 lessons × 8 task-steps = 144 tasks. No "Your turn" steps.

Run:  python3 wp/scripts/build-common-functions-js.py
"""
import json, subprocess, os, tempfile

LINE_COMMENT = '//'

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
_HARNESS = None
def harness_path():
    global _HARNESS
    if _HARNESS is None:
        fd, p = tempfile.mkstemp(suffix='.cjs')
        with os.fdopen(fd, 'w') as fh:
            fh.write(HARNESS)
        _HARNESS = p
    return _HARNESS

def run(code: str) -> str:
    p = subprocess.run(['node', harness_path()], input=code, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'JS snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
    return p.stdout.rstrip('\n')

def task(title, instructions, todo, answer, setup='', include=None, hint=None, xp=2, message=None):
    # Generic prompt only — the task lives in `instructions`. Never echo the answer
    # or the codeCheck token into the scaffold. `todo` is kept for documentation.
    scaffold = setup + f'{LINE_COMMENT} Write your code here\n'
    solution = setup + answer
    expected = run(solution)
    code_check = None
    if include:
        toks = [include] if isinstance(include, str) else list(include)
        for t in toks:
            if t not in solution:
                raise SystemExit(f'codeCheck token {t!r} not in solution of {title!r}')
        disp = toks[0].strip().lstrip('.').rstrip('(')
        code_check = {'include': toks, 'message': message or f'Make sure your code actually uses `{disp}` — don\'t just print the answer.'}
    instr = instructions + f'\n\n**Expected output:**\n```\n{expected}\n```'
    return {'title': title, 'instructions': instr, 'starterCode': scaffold,
            'expectedOutput': expected, 'hint': hint, 'codeCheck': code_check, 'xp': xp}

# ---------------------------------------------------------------------------
MODULES = [
 # ========================= MODULE 1: STRINGS =========================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, URLs. Master the everyday string tools.',
  '''# 🔤 Strings — Quick Reference

```javascript
s.length, `${a}${b}`, "a" + "b", "ab".repeat(3)
s[0], s.at(-1), s.slice(1, 4)
s.toLowerCase(), s.toUpperCase(), s.trim()
s.replaceAll(a, b), s.includes(x), s.indexOf(x)
s.split(","), arr.join("-")
s.startsWith(p), s.endsWith(q)
```''',
  [
   ('building-strings', 'Building and measuring strings',
    '# Strings\n\nBuild strings, measure them, pull pieces out by position.',
    '`.length` is a property (no parentheses); `s.at(-1)` is the last character.',
    [
     task('Length', 'Print the number of characters in `name`.',
          'Print name.length', 'console.log(name.length);\n',
          setup='const name = "Ada Lovelace";\n', include='.length', hint='name.length'),
     task('Template literal', 'Use a template literal to print `sam scored 42 points`.',
          'Print `${user} scored ${score} points`', 'console.log(`${user} scored ${score} points`);\n',
          setup='const user = "sam";\nconst score = 42;\n', include='`', hint='`${user} scored ${score} points`'),
     task('Concatenate', 'Join `first` and `last` with a space and print it.',
          'Print first + " " + last', 'console.log(first + " " + last);\n',
          setup='const first = "Grace";\nconst last = "Hopper";\n', include='+', hint='first + " " + last'),
     task('Repeat', 'Print `"ab"` repeated 5 times.',
          'Print "ab".repeat(5)', 'console.log("ab".repeat(5));\n',
          include='.repeat(', hint='"ab".repeat(5)'),
     task('First character', 'Print the first character of `word`.',
          'Print word[0]', 'console.log(word[0]);\n',
          setup='const word = "JavaScript";\n', include='word[', hint='word[0]'),
     task('Last character', 'Print the last character of `word` using `.at(-1)`.',
          'Print word.at(-1)', 'console.log(word.at(-1));\n',
          setup='const word = "JavaScript";\n', include='.at(-1)', hint='word.at(-1)'),
     task('Slice a substring', 'Print characters 0 up to (not including) 4 of `code`.',
          'Print code.slice(0, 4)', 'console.log(code.slice(0, 4));\n',
          setup='const code = "2026-05-31";\n', include='.slice(', hint='code.slice(0, 4)'),
     task('Number to string', 'Print `"Level " + String(n)`.',
          'Print "Level " + String(n)', 'console.log("Level " + String(n));\n',
          setup='const n = 7;\n', include='String(', hint='String(n) converts the number to text.'),
    ]),
   ('transforming-strings', 'Transforming strings',
    '# Cleaning and changing text\n\nThese methods return a **new** string — strings are immutable.',
    'Methods never mutate; they return a new string.',
    [
     task('Lowercase', 'Print `text` in all lowercase.',
          'Print text.toLowerCase()', 'console.log(text.toLowerCase());\n',
          setup='const text = "HELLO World";\n', include='.toLowerCase(', hint='text.toLowerCase()'),
     task('Uppercase', 'Print `text` in all uppercase.',
          'Print text.toUpperCase()', 'console.log(text.toUpperCase());\n',
          setup='const text = "hello world";\n', include='.toUpperCase(', hint='text.toUpperCase()'),
     task('Trim', 'Print `raw` with surrounding whitespace removed.',
          'Print raw.trim()', 'console.log(raw.trim());\n',
          setup='const raw = "   hello@example.com  ";\n', include='.trim(', hint='raw.trim()'),
     task('Replace all', 'Replace every `/` in `path` with `.` and print it.',
          'Print path.replaceAll("/", ".")', 'console.log(path.replaceAll("/", "."));\n',
          setup='const path = "a/b/c/d";\n', include='.replaceAll(', hint='path.replaceAll("/", ".")'),
     task('Contains?', 'Print whether `sentence` includes `"cat"`.',
          'Print sentence.includes("cat")', 'console.log(sentence.includes("cat"));\n',
          setup='const sentence = "the cat sat";\n', include='.includes(', hint='sentence.includes("cat")'),
     task('Index of', 'Print the index where `"sat"` starts in `sentence`.',
          'Print sentence.indexOf("sat")', 'console.log(sentence.indexOf("sat"));\n',
          setup='const sentence = "the cat sat";\n', include='.indexOf(', hint='sentence.indexOf("sat")'),
     task('Last index of', 'Print the last index of `"a"` in `word`.',
          'Print word.lastIndexOf("a")', 'console.log(word.lastIndexOf("a"));\n',
          setup='const word = "banana";\n', include='.lastIndexOf(', hint='word.lastIndexOf("a")'),
     task('Remove with replaceAll', 'Remove every space from `phone` and print it.',
          'Print phone.replaceAll(" ", "")', 'console.log(phone.replaceAll(" ", ""));\n',
          setup='const phone = "07 123 456";\n', include='.replaceAll(', hint='replaceAll(" ", "")'),
    ]),
   ('splitting-strings', 'Splitting, joining and formatting',
    '# From strings to arrays\n\n`split` breaks text apart; `join` puts an array back together.',
    '`arr.join("x")` is the inverse of `text.split("x")`.',
    [
     task('Split on comma', 'Split `csv` on commas and print `JSON.stringify` of the array.',
          'Print JSON.stringify(csv.split(","))', 'console.log(JSON.stringify(csv.split(",")));\n',
          setup='const csv = "red,green,blue";\n', include='.split(', hint='csv.split(",")'),
     task('Split on space', 'Split `sentence` on spaces and print `JSON.stringify` of the array.',
          'Print JSON.stringify(sentence.split(" "))', 'console.log(JSON.stringify(sentence.split(" ")));\n',
          setup='const sentence = "learn js fast";\n', include='.split(', hint='sentence.split(" ")'),
     task('Join an array', 'Join `words` with `-` and print the result.',
          'Print words.join("-")', 'console.log(words.join("-"));\n',
          setup='const words = ["learn", "js", "fast"];\n', include='.join(', hint='words.join("-")'),
     task('Starts with?', 'Print whether `url` starts with `"https"`.',
          'Print url.startsWith("https")', 'console.log(url.startsWith("https"));\n',
          setup='const url = "https://example.com";\n', include='.startsWith(', hint='url.startsWith("https")'),
     task('Ends with?', 'Print whether `filename` ends with `".pdf"`.',
          'Print filename.endsWith(".pdf")', 'console.log(filename.endsWith(".pdf"));\n',
          setup='const filename = "report.pdf";\n', include='.endsWith(', hint='filename.endsWith(".pdf")'),
     task('Slice from the end', 'Print the last 3 characters of `code` using `slice(-3)`.',
          'Print code.slice(-3)', 'console.log(code.slice(-3));\n',
          setup='const code = "INV-2026";\n', include='.slice(-3)', hint='code.slice(-3)'),
     task('Reverse a string', 'Reverse `word` by spreading to an array, reversing, and joining; print it.',
          'Print [...word].reverse().join("")', 'console.log([...word].reverse().join(""));\n',
          setup='const word = "stressed";\n', include='.reverse(', hint='[...word].reverse().join("")'),
     task('Format to 2 decimals', 'Print `price` to exactly 2 decimals with `toFixed(2)`.',
          'Print price.toFixed(2)', 'console.log(price.toFixed(2));\n',
          setup='const price = 3.5;\n', include='.toFixed(', hint='price.toFixed(2) -> "3.50"'),
    ]),
  ]),

 # ========================= MODULE 2: ARRAYS =========================
 ('arrays', 'Module 2: Arrays',
  'The array is JavaScript\'s workhorse collection — ordered, indexable, growable.',
  '''# 📋 Arrays — Quick Reference

```javascript
arr.length, arr[0], arr.at(-1), arr.slice(1, 3)
arr.push(x), arr.unshift(x), arr.pop(), arr.shift()
arr.splice(i, 0, x), arr.splice(i, 1)
[...arr].sort((a,b)=>a-b), arr.reverse()
arr.includes(x), arr.indexOf(x), [...a, ...b]
```''',
  [
   ('creating-arrays', 'Creating and accessing',
    '# Arrays\n\nAn ordered, mutable list accessed by index. Use `JSON.stringify` to print arrays cleanly.',
    'Indexes start at 0; `arr.at(-1)` is the last item.',
    [
     task('Count items', 'Print how many items are in `colors`.',
          'Print colors.length', 'console.log(colors.length);\n',
          setup='const colors = ["red", "green", "blue"];\n', include='.length', hint='colors.length'),
     task('Read by index', 'Print the second item (index 1) of `colors`.',
          'Print colors[1]', 'console.log(colors[1]);\n',
          setup='const colors = ["red", "green", "blue"];\n', include='colors[', hint='colors[1]'),
     task('Last item', 'Print the last item of `queue` with `.at(-1)`.',
          'Print queue.at(-1)', 'console.log(queue.at(-1));\n',
          setup='const queue = ["first", "second", "third"];\n', include='.at(-1)', hint='queue.at(-1)'),
     task('Slice', 'Print `JSON.stringify(letters.slice(1, 3))`.',
          'Print JSON.stringify(letters.slice(1, 3))', 'console.log(JSON.stringify(letters.slice(1, 3)));\n',
          setup='const letters = ["a", "b", "c", "d", "e"];\n', include='.slice(', hint='letters.slice(1, 3)'),
     task('Push', 'Push `4` to `nums`, then print `JSON.stringify(nums)`.',
          'nums.push(4); print JSON.stringify(nums)', 'nums.push(4);\nconsole.log(JSON.stringify(nums));\n',
          setup='const nums = [1, 2, 3];\n', include='.push(', hint='nums.push(4)'),
     task('Includes', 'Print whether `colors` includes `"green"`.',
          'Print colors.includes("green")', 'console.log(colors.includes("green"));\n',
          setup='const colors = ["red", "green", "blue"];\n', include='.includes(', hint='colors.includes("green")'),
     task('Index of', 'Print the index of `"b"` in `votes`.',
          'Print votes.indexOf("b")', 'console.log(votes.indexOf("b"));\n',
          setup='const votes = ["a", "b", "a"];\n', include='.indexOf(', hint='votes.indexOf("b")'),
     task('Combine with spread', 'Print `JSON.stringify([...a, ...b])`.',
          'Print JSON.stringify([...a, ...b])', 'console.log(JSON.stringify([...a, ...b]));\n',
          setup='const a = [1, 2];\nconst b = [3, 4];\n', include='...a', hint='[...a, ...b]'),
    ]),
   ('modifying-arrays', 'Modifying arrays',
    '# Changing an array\n\n`splice` inserts and removes at a position; other methods work on the ends.',
    '`unshift`/`shift` work the front; `push`/`pop` work the back.',
    [
     task('Insert with splice', 'Insert `"coffee"` at index 1 of `plan`, then print `JSON.stringify(plan)`.',
          'plan.splice(1, 0, "coffee"); print JSON.stringify(plan)', 'plan.splice(1, 0, "coffee");\nconsole.log(JSON.stringify(plan));\n',
          setup='const plan = ["wake", "work", "sleep"];\n', include='.splice(', hint='plan.splice(1, 0, "coffee")'),
     task('Remove with splice', 'Remove 1 item at index 1 of `nums`, then print `JSON.stringify(nums)`.',
          'nums.splice(1, 1); print JSON.stringify(nums)', 'nums.splice(1, 1);\nconsole.log(JSON.stringify(nums));\n',
          setup='const nums = [10, 20, 30];\n', include='.splice(', hint='nums.splice(1, 1)'),
     task('Pop the last', 'Pop the last item off `stack` and print it.',
          'Print stack.pop()', 'console.log(stack.pop());\n',
          setup='const stack = [1, 2, 3];\n', include='.pop(', hint='stack.pop()'),
     task('Add to the front', 'Unshift `0` onto `nums`, then print `JSON.stringify(nums)`.',
          'nums.unshift(0); print JSON.stringify(nums)', 'nums.unshift(0);\nconsole.log(JSON.stringify(nums));\n',
          setup='const nums = [1, 2, 3];\n', include='.unshift(', hint='nums.unshift(0)'),
     task('Remove from the front', 'Shift the first item off `nums` and print it.',
          'Print nums.shift()', 'console.log(nums.shift());\n',
          setup='const nums = [1, 2, 3];\n', include='.shift(', hint='nums.shift()'),
     task('Sort numerically', 'Print a sorted copy of `data` (ascending) using `[...data].sort((a,b)=>a-b)`.',
          'Print JSON.stringify([...data].sort((a, b) => a - b))', 'console.log(JSON.stringify([...data].sort((a, b) => a - b)));\n',
          setup='const data = [3, 10, 2];\n', include='.sort(', hint='Default sort is alphabetical; pass (a,b)=>a-b.'),
     task('Reverse', 'Reverse `steps` and print `JSON.stringify(steps)`.',
          'steps.reverse(); print JSON.stringify(steps)', 'steps.reverse();\nconsole.log(JSON.stringify(steps));\n',
          setup='const steps = [1, 2, 3];\n', include='.reverse(', hint='steps.reverse()'),
     task('Sort strings', 'Print a sorted copy of `words` using `[...words].sort()`.',
          'Print JSON.stringify([...words].sort())', 'console.log(JSON.stringify([...words].sort()));\n',
          setup='const words = ["pear", "apple", "fig"];\n', include='.sort(', hint='[...words].sort()'),
    ]),
   ('iterating-arrays', 'Iterating arrays',
    '# Looping over arrays\n\n`for...of`, `forEach`, and the functional methods walk the items.',
    '`map`/`filter`/`reduce` return new values without changing the original.',
    [
     task('Loop and print', 'Loop `for...of` over `items` and print each one.',
          'For each c of items: print c', 'for (const c of items) {\n  console.log(c);\n}\n',
          setup='const items = ["a", "b", "c"];\n', include='of ', hint='for (const c of items)'),
     task('forEach with index', 'Use `forEach((name, i) => ...)` to print `i name`.',
          'people.forEach((name, i) => print(i, name))', 'people.forEach((name, i) => {\n  console.log(i, name);\n});\n',
          setup='const people = ["Mo", "Jo"];\n', include='.forEach(', hint='The second arg is the index.'),
     task('Map', 'Print `JSON.stringify(nums.map(n => n * n))`.',
          'Print JSON.stringify(nums.map(n => n * n))', 'console.log(JSON.stringify(nums.map(n => n * n)));\n',
          setup='const nums = [1, 2, 3, 4];\n', include='.map(', hint='nums.map(n => n * n)'),
     task('Filter', 'Print only the even numbers in `nums` as JSON.',
          'Print JSON.stringify(nums.filter(n => n % 2 === 0))', 'console.log(JSON.stringify(nums.filter(n => n % 2 === 0)));\n',
          setup='const nums = [1, 2, 3, 4, 5, 6];\n', include='.filter(', hint='nums.filter(n => n % 2 === 0)'),
     task('Reduce to a sum', 'Print the sum of `nums` using `reduce`.',
          'Print nums.reduce((s, n) => s + n, 0)', 'console.log(nums.reduce((s, n) => s + n, 0));\n',
          setup='const nums = [4, 8, 2, 6];\n', include='.reduce(', hint='reduce((s, n) => s + n, 0)'),
     task('Find', 'Print the first number in `nums` greater than 5 using `find`.',
          'Print nums.find(n => n > 5)', 'console.log(nums.find(n => n > 5));\n',
          setup='const nums = [2, 4, 8, 1];\n', include='.find(', hint='nums.find(n => n > 5)'),
     task('Some', 'Print whether any number in `nums` is greater than 100.',
          'Print nums.some(n => n > 100)', 'console.log(nums.some(n => n > 100));\n',
          setup='const nums = [4, 9, 150, 7];\n', include='.some(', hint='nums.some(n => n > 100)'),
     task('Join', 'Print `words` joined by spaces.',
          'Print words.join(" ")', 'console.log(words.join(" "));\n',
          setup='const words = ["js", "is", "fun"];\n', include='.join(', hint='words.join(" ")'),
    ]),
  ]),

 # ========================= MODULE 3: OBJECTS =========================
 ('objects', 'Module 3: Objects',
  'Objects map keys to values — the JS way to model named fields.',
  '''# 🗂️ Objects — Quick Reference

```javascript
o.key, o["key"], o.key ?? def, "key" in o
o.k = v, { ...a, b }, delete o.k
Object.keys(o), Object.values(o), Object.entries(o)
Object.fromEntries(pairs)
for (const [k, v] of Object.entries(o)) { ... }
```''',
  [
   ('creating-objects', 'Creating and accessing',
    '# Objects\n\nKey → value pairs. Use `JSON.stringify` to print objects cleanly.',
    'Use `??` to supply a fallback for a missing key.',
    [
     task('Dot access', 'Print `user.name`.',
          'Print user.name', 'console.log(user.name);\n',
          setup='const user = { name: "Ada", age: 36 };\n', include='user.name', hint='user.name'),
     task('Bracket access', 'Print `user["age"]`.',
          'Print user["age"]', 'console.log(user["age"]);\n',
          setup='const user = { name: "Ada", age: 36 };\n', include='user[', hint='user["age"]'),
     task('Fallback with ??', 'Print `user.age ?? "unknown"`.',
          'Print user.age ?? "unknown"', 'console.log(user.age ?? "unknown");\n',
          setup='const user = { name: "Ada" };\n', include='??', hint='?? supplies a default for null/undefined.'),
     task('Key exists?', 'Print whether `"debug"` is a key in `config`.',
          'Print "debug" in config', 'console.log("debug" in config);\n',
          setup='const config = { debug: true };\n', include=' in ', hint='"debug" in config'),
     task('Number of keys', 'Print how many keys `prices` has using `Object.keys`.',
          'Print Object.keys(prices).length', 'console.log(Object.keys(prices).length);\n',
          setup='const prices = { tea: 2, coffee: 3 };\n', include='Object.keys(', hint='Object.keys(prices).length'),
     task('All keys', 'Print `JSON.stringify(Object.keys(inv))`.',
          'Print JSON.stringify(Object.keys(inv))', 'console.log(JSON.stringify(Object.keys(inv)));\n',
          setup='const inv = { apple: 3, pear: 5 };\n', include='Object.keys(', hint='Object.keys(inv)'),
     task('All values', 'Print `JSON.stringify(Object.values(inv))`.',
          'Print JSON.stringify(Object.values(inv))', 'console.log(JSON.stringify(Object.values(inv)));\n',
          setup='const inv = { apple: 3, pear: 5 };\n', include='Object.values(', hint='Object.values(inv)'),
     task('Nested access', 'Print `data.a.b`.',
          'Print data.a.b', 'console.log(data.a.b);\n',
          setup='const data = { a: { b: 9 } };\n', include='data.a.b', hint='data.a.b'),
    ]),
   ('modifying-objects', 'Modifying objects',
    '# Updating an object\n\nAssign to add or overwrite; spread to merge; `delete` to remove.',
    'A new key inserts; an existing key overwrites.',
    [
     task('Add a key', 'Set `scores.jo = 5`, then print `JSON.stringify(scores)`.',
          'scores.jo = 5; print JSON.stringify(scores)', 'scores.jo = 5;\nconsole.log(JSON.stringify(scores));\n',
          setup='const scores = { sam: 1 };\n', include='scores.jo', hint='scores.jo = 5'),
     task('Overwrite a key', 'Set `scores.sam = 2`, then print `JSON.stringify(scores)`.',
          'scores.sam = 2; print JSON.stringify(scores)', 'scores.sam = 2;\nconsole.log(JSON.stringify(scores));\n',
          setup='const scores = { sam: 1 };\n', include='scores.sam', hint='scores.sam = 2'),
     task('Merge with spread', 'Print `JSON.stringify({ ...base, b: 2 })`.',
          'Print JSON.stringify({ ...base, b: 2 })', 'console.log(JSON.stringify({ ...base, b: 2 }));\n',
          setup='const base = { a: 1 };\n', include='...base', hint='{ ...base, b: 2 }'),
     task('Delete a key', 'Delete `d.y`, then print `JSON.stringify(d)`.',
          'delete d.y; print JSON.stringify(d)', 'delete d.y;\nconsole.log(JSON.stringify(d));\n',
          setup='const d = { x: 1, y: 2 };\n', include='delete ', hint='delete d.y'),
     task('Object.assign', 'Use `Object.assign(base, { b: 2 })`, then print `JSON.stringify(base)`.',
          'Object.assign(base, { b: 2 }); print JSON.stringify(base)', 'Object.assign(base, { b: 2 });\nconsole.log(JSON.stringify(base));\n',
          setup='const base = { a: 1 };\n', include='Object.assign(', hint='Object.assign(base, { b: 2 })'),
     task('Dynamic key', 'Set `obj[key]` to `99`, then print `JSON.stringify(obj)`.',
          'obj[key] = 99; print JSON.stringify(obj)', 'obj[key] = 99;\nconsole.log(JSON.stringify(obj));\n',
          setup='const obj = {};\nconst key = "score";\n', include='obj[key]', hint='obj[key] uses the variable as the key.'),
     task('Tally with ||', 'Increment `counts["a"]` twice using `(counts["a"] || 0) + 1`, then print it as JSON.',
          'counts["a"] = (counts["a"] || 0) + 1; (twice); print JSON', 'counts["a"] = (counts["a"] || 0) + 1;\ncounts["a"] = (counts["a"] || 0) + 1;\nconsole.log(JSON.stringify(counts));\n',
          setup='const counts = {};\n', include='|| 0', hint='(counts["a"] || 0) + 1'),
     task('Count entries', 'Print how many key-value pairs `o` has using `Object.entries`.',
          'Print Object.entries(o).length', 'console.log(Object.entries(o).length);\n',
          setup='const o = { a: 1, b: 2, c: 3 };\n', include='Object.entries(', hint='Object.entries(o).length'),
    ]),
   ('iterating-objects', 'Iterating objects',
    '# Looping over an object\n\n`Object.keys/values/entries` turn an object into something you can loop.',
    '`Object.entries(o)` yields `[key, value]` pairs.',
    [
     task('Loop keys', 'Loop `for (const k in prices)` and print each key.',
          'For const k in prices: print k', 'for (const k in prices) {\n  console.log(k);\n}\n',
          setup='const prices = { tea: 2, coffee: 3 };\n', include=' in ', hint='for (const k in prices)'),
     task('Loop entries', 'Loop `Object.entries(prices)` and print `name cost`.',
          'For [name, cost] of Object.entries(prices): print name, cost', 'for (const [name, cost] of Object.entries(prices)) {\n  console.log(name, cost);\n}\n',
          setup='const prices = { tea: 2, coffee: 3 };\n', include='Object.entries(', hint='for (const [name, cost] of Object.entries(prices))'),
     task('Sum values', 'Print the total of `cart`\'s values using `Object.values` and `reduce`.',
          'Print Object.values(cart).reduce((s, v) => s + v, 0)', 'console.log(Object.values(cart).reduce((s, v) => s + v, 0));\n',
          setup='const cart = { a: 10, b: 25 };\n', include='Object.values(', hint='Object.values(cart).reduce(...)'),
     task('Keys to mapped list', 'Print `JSON.stringify(Object.keys(inv).map(k => k.toUpperCase()))`.',
          'Print uppercase keys as JSON', 'console.log(JSON.stringify(Object.keys(inv).map(k => k.toUpperCase())));\n',
          setup='const inv = { apple: 3, pear: 5 };\n', include='Object.keys(', hint='Object.keys(inv).map(...)'),
     task('Build an object', 'Loop `[1,2,3]` and set `squares[n] = n*n`, then print `JSON.stringify(squares)`.',
          'Build squares[n] = n*n, then print JSON', 'const squares = {};\nfor (const n of [1, 2, 3]) {\n  squares[n] = n * n;\n}\nconsole.log(JSON.stringify(squares));\n',
          include='squares[', hint='squares[n] = n * n'),
     task('From entries', 'Build an object from `pairs` with `Object.fromEntries` and print it as JSON.',
          'Print JSON.stringify(Object.fromEntries(pairs))', 'console.log(JSON.stringify(Object.fromEntries(pairs)));\n',
          setup='const pairs = [["a", 1], ["b", 2]];\n', include='Object.fromEntries(', hint='Object.fromEntries(pairs)'),
     task('Max value', 'Print the largest value in `scores` using `Math.max(...Object.values(scores))`.',
          'Print Math.max(...Object.values(scores))', 'console.log(Math.max(...Object.values(scores)));\n',
          setup='const scores = { a: 4, b: 9, c: 1 };\n', include='Object.values(', hint='Math.max(...Object.values(scores))'),
     task('Entries to JSON', 'Print `JSON.stringify(Object.entries(o))`.',
          'Print JSON.stringify(Object.entries(o))', 'console.log(JSON.stringify(Object.entries(o)));\n',
          setup='const o = { x: 1, y: 2 };\n', include='Object.entries(', hint='Object.entries(o)'),
    ]),
  ]),

 # ========================= MODULE 4: NUMBERS & MATH =========================
 ('numbers', 'Module 4: Numbers and Math',
  'Arithmetic operators and the global `Math` object.',
  '''# 🔢 Numbers & Math — Quick Reference

```javascript
+ - * /  Math.floor(a/b)  %  **
Number(x), parseInt(x), parseFloat(x), (x).toFixed(2)
Math.abs, Math.round, Math.ceil, Math.floor, Math.trunc
Math.min(...xs), Math.max(...xs), Math.sqrt, Math.pow, Math.PI
```''',
  [
   ('arithmetic', 'Arithmetic operators',
    '# Numbers\n\nThe everyday operators. There is no integer-division operator — use `Math.floor`.',
    'Write the calculation as code; don\'t print the answer directly.',
    [
     task('Add', 'Print `45 + 27`.', 'Print 45 + 27', 'console.log(45 + 27);\n', include='+', hint='console.log(45 + 27)'),
     task('Subtract', 'Print `100 - 37`.', 'Print 100 - 37', 'console.log(100 - 37);\n', include='-', hint='console.log(100 - 37)'),
     task('Multiply', 'Print `12 * 8`.', 'Print 12 * 8', 'console.log(12 * 8);\n', include='*', hint='console.log(12 * 8)'),
     task('Divide', 'Print `9 / 4`.', 'Print 9 / 4', 'console.log(9 / 4);\n', include=' / ', hint='console.log(9 / 4)'),
     task('Floor divide', 'Print `Math.floor(17 / 5)`.', 'Print Math.floor(17 / 5)', 'console.log(Math.floor(17 / 5));\n', include='Math.floor(', hint='Math.floor(17 / 5)'),
     task('Remainder', 'Print `17 % 5`.', 'Print 17 % 5', 'console.log(17 % 5);\n', include='%', hint='% is the remainder.'),
     task('Power', 'Print `2 ** 10`.', 'Print 2 ** 10', 'console.log(2 ** 10);\n', include='**', hint='** raises to a power.'),
     task('Order of operations', 'Print `(2 + 3) * 4` using parentheses.', 'Print (2 + 3) * 4', 'console.log((2 + 3) * 4);\n', include='(2 + 3)', hint='Parentheses force the + first.'),
    ]),
   ('converting-numbers', 'Converting and rounding',
    '# Converting numbers\n\nParse text into numbers and round results.',
    '`(x).toFixed(n)` returns a string with n decimals.',
    [
     task('Text to number', 'Use `Number("42")` and print it doubled.',
          'Print Number("42") * 2', 'console.log(Number("42") * 2);\n', include='Number(', hint='Number("42") is 42.'),
     task('Parse int', 'Print `parseInt("42px")` — it reads the leading number.',
          'Print parseInt("42px")', 'console.log(parseInt("42px"));\n', include='parseInt(', hint='parseInt stops at the first non-digit.'),
     task('Parse float', 'Print `parseFloat("3.14")`.',
          'Print parseFloat("3.14")', 'console.log(parseFloat("3.14"));\n', include='parseFloat(', hint='parseFloat("3.14")'),
     task('Round', 'Print `Math.round(3.7)`.',
          'Print Math.round(3.7)', 'console.log(Math.round(3.7));\n', include='Math.round(', hint='Math.round(3.7) -> 4'),
     task('Fixed decimals', 'Print `(3.14159).toFixed(2)`.',
          'Print (3.14159).toFixed(2)', 'console.log((3.14159).toFixed(2));\n', include='.toFixed(', hint='(3.14159).toFixed(2)'),
     task('Absolute value', 'Print `Math.abs(-8)`.',
          'Print Math.abs(-8)', 'console.log(Math.abs(-8));\n', include='Math.abs(', hint='Math.abs(-8) -> 8'),
     task('Truncate', 'Print `Math.trunc(5.9)` — chop the decimals.',
          'Print Math.trunc(5.9)', 'console.log(Math.trunc(5.9));\n', include='Math.trunc(', hint='Math.trunc(5.9) -> 5'),
     task('Number to string', 'Print `"Score: " + String(score)`.',
          'Print "Score: " + String(score)', 'console.log("Score: " + String(score));\n',
          setup='const score = 99;\n', include='String(', hint='String(score)'),
    ]),
   ('math-object', 'The Math object',
    '# Math\n\nThe global `Math` object holds the number-crunching helpers.',
    'Spread an array into `Math.min` / `Math.max` with `...`.',
    [
     task('Smallest', 'Print the smallest value in `temps` using `Math.min(...temps)`.',
          'Print Math.min(...temps)', 'console.log(Math.min(...temps));\n',
          setup='const temps = [14, 9, 21, 17];\n', include='Math.min(', hint='Math.min(...temps)'),
     task('Largest', 'Print the largest value in `temps` using `Math.max(...temps)`.',
          'Print Math.max(...temps)', 'console.log(Math.max(...temps));\n',
          setup='const temps = [14, 9, 21, 17];\n', include='Math.max(', hint='Math.max(...temps)'),
     task('Total', 'Print the sum of `nums` using `reduce`.',
          'Print nums.reduce((s, n) => s + n, 0)', 'console.log(nums.reduce((s, n) => s + n, 0));\n',
          setup='const nums = [10, 20, 30];\n', include='.reduce(', hint='reduce((s, n) => s + n, 0)'),
     task('Square root', 'Print `Math.sqrt(144)`.',
          'Print Math.sqrt(144)', 'console.log(Math.sqrt(144));\n', include='Math.sqrt(', hint='Math.sqrt(144)'),
     task('Power', 'Print `Math.pow(2, 8)`.',
          'Print Math.pow(2, 8)', 'console.log(Math.pow(2, 8));\n', include='Math.pow(', hint='Math.pow(2, 8)'),
     task('Round up', 'Print `Math.ceil(4.1)`.',
          'Print Math.ceil(4.1)', 'console.log(Math.ceil(4.1));\n', include='Math.ceil(', hint='Math.ceil always rounds up.'),
     task('Round down', 'Print `Math.floor(4.7)`.',
          'Print Math.floor(4.7)', 'console.log(Math.floor(4.7));\n', include='Math.floor(', hint='Math.floor always rounds down.'),
     task('Circle area', 'Print the area of a circle with radius `r`, to 2 decimals, using `Math.PI`.',
          'Print (Math.PI * r ** 2).toFixed(2)', 'console.log((Math.PI * r ** 2).toFixed(2));\n',
          setup='const r = 2;\n', include='Math.PI', hint='Math.PI * r ** 2'),
    ]),
  ]),

 # ========================= MODULE 5: SETS & DESTRUCTURING =========================
 ('sets-and-destructuring', 'Module 5: Sets and destructuring',
  'Sets for uniqueness and fast membership; destructuring for pulling values out cleanly.',
  '''# 🎯 Sets & Destructuring — Quick Reference

```javascript
new Set(arr), s.add(x), s.has(x), s.size, s.delete(x)
[...new Set(arr)]                          // dedup
[...new Set([...a, ...b])]                 // union
[...a].filter(x => b.has(x))               // intersection
const [x, y] = arr, const { name } = obj
[a, b] = [b, a], function f(){ return [1, 2]; }
```''',
  [
   ('sets-basics', 'Sets: unique values',
    '# Sets\n\nA `Set` holds **unique** values; membership tests are fast.',
    '`[...new Set(arr)]` dedups an array.',
    [
     task('Dedup', 'Print `JSON.stringify([...new Set(tags)])`.',
          'Print JSON.stringify([...new Set(tags)])', 'console.log(JSON.stringify([...new Set(tags)]));\n',
          setup='const tags = ["a", "b", "a", "c", "b"];\n', include='new Set(', hint='[...new Set(tags)]'),
     task('Add', 'Add `3` to `s`, then print `JSON.stringify([...s])`.',
          's.add(3); print JSON.stringify([...s])', 's.add(3);\nconsole.log(JSON.stringify([...s]));\n',
          setup='const s = new Set([1, 2]);\n', include='.add(', hint='s.add(3)'),
     task('Has', 'Print whether `allowed` has `"admin"`.',
          'Print allowed.has("admin")', 'console.log(allowed.has("admin"));\n',
          setup='const allowed = new Set(["admin", "editor"]);\n', include='.has(', hint='allowed.has("admin")'),
     task('Size', 'Print the number of unique items in `s`.',
          'Print s.size', 'console.log(s.size);\n',
          setup='const s = new Set([1, 2, 2, 3]);\n', include='.size', hint='s.size'),
     task('Delete', 'Delete `2` from `s`, then print `JSON.stringify([...s])`.',
          's.delete(2); print JSON.stringify([...s])', 's.delete(2);\nconsole.log(JSON.stringify([...s]));\n',
          setup='const s = new Set([1, 2, 3]);\n', include='.delete(', hint='s.delete(2)'),
     task('Count unique', 'Print how many unique values are in `nums` using a Set.',
          'Print new Set(nums).size', 'console.log(new Set(nums).size);\n',
          setup='const nums = [1, 2, 2, 3, 3, 3];\n', include='new Set(', hint='new Set(nums).size'),
     task('Union', 'Print the union of `a` and `b` as a JSON array.',
          'Print JSON.stringify([...new Set([...a, ...b])])', 'console.log(JSON.stringify([...new Set([...a, ...b])]));\n',
          setup='const a = [1, 2, 3];\nconst b = [3, 4];\n', include='new Set(', hint='[...new Set([...a, ...b])]'),
     task('Intersection', 'Print items of `a` that the set `b` also has, as JSON.',
          'Print JSON.stringify(a.filter(x => b.has(x)))', 'console.log(JSON.stringify(a.filter(x => b.has(x))));\n',
          setup='const a = [1, 2, 3];\nconst b = new Set([2, 3, 4]);\n', include='.has(', hint='a.filter(x => b.has(x))'),
    ]),
   ('set-operations', 'More set operations',
    '# Combining sets\n\nDifference, subset, and per-string uniqueness, built from spread and filter.',
    'Convert arrays to Sets for fast `.has` lookups.',
    [
     task('Difference', 'Print items in `a` not in the set `b`, as JSON.',
          'Print JSON.stringify(a.filter(x => !b.has(x)))', 'console.log(JSON.stringify(a.filter(x => !b.has(x))));\n',
          setup='const a = ["sam", "jo", "kim"];\nconst b = new Set(["jo"]);\n', include='!', hint='a.filter(x => !b.has(x))'),
     task('Subset', 'Print whether every item of `a` is in the set `b` using `every`.',
          'Print a.every(x => b.has(x))', 'console.log(a.every(x => b.has(x)));\n',
          setup='const a = [1, 2];\nconst b = new Set([1, 2, 3]);\n', include='.every(', hint='a.every(x => b.has(x))'),
     task('Unique characters', 'Print the unique characters of `word` as a JSON array.',
          'Print JSON.stringify([...new Set(word)])', 'console.log(JSON.stringify([...new Set(word)]));\n',
          setup='const word = "mississippi";\n', include='new Set(', hint='[...new Set(word)]'),
     task('Common to both lists', 'Print values present in both `x` and `y` (use a Set), as JSON.',
          'Print JSON.stringify(x.filter(v => new Set(y).has(v)))', 'const ys = new Set(y);\nconsole.log(JSON.stringify(x.filter(v => ys.has(v))));\n',
          setup='const x = [1, 2, 3];\nconst y = [2, 3, 4];\n', include='new Set(', hint='Build a Set of y, then filter x.'),
     task('Only in the first', 'Print values in `x` but not in `y` (use a Set), as JSON.',
          'Print values in x not in y', 'const ys = new Set(y);\nconsole.log(JSON.stringify(x.filter(v => !ys.has(v))));\n',
          setup='const x = [1, 2, 3];\nconst y = [2, 3, 4];\n', include='!', hint='x.filter(v => !ys.has(v))'),
     task('Add many', 'Spread `extra` into a set built from `base`, then print the sorted size... print `[...s]` as JSON.',
          'Build set from base + extra, print JSON', 'const s = new Set([...base, ...extra]);\nconsole.log(JSON.stringify([...s]));\n',
          setup='const base = [1, 2];\nconst extra = [2, 3, 4];\n', include='new Set(', hint='new Set([...base, ...extra])'),
     task('Set to array', 'Print `JSON.stringify([...s])` for the set `s`.',
          'Print JSON.stringify([...s])', 'console.log(JSON.stringify([...s]));\n',
          setup='const s = new Set([5, 6, 7]);\n', include='...s', hint='[...s] spreads a Set into an array.'),
     task('Has a value?', 'Print whether the set `ids` has `42`.',
          'Print ids.has(42)', 'console.log(ids.has(42));\n',
          setup='const ids = new Set([7, 42, 99]);\n', include='.has(', hint='ids.has(42)'),
    ]),
   ('destructuring', 'Destructuring and multiple returns',
    '# Destructuring\n\nPull values out of arrays and objects, and return several at once.',
    'A function can return an array; the caller destructures it.',
    [
     task('Array destructuring', 'Destructure `[10, 20]` into `x` and `y`, then print `x` then `y`.',
          'const [x, y] = [10, 20]; print x; print y', 'const [x, y] = [10, 20];\nconsole.log(x);\nconsole.log(y);\n',
          include='[x, y]', hint='const [x, y] = [10, 20]'),
     task('Object destructuring', 'Destructure `name` and `age` from `user`, then print each.',
          'const { name, age } = user; print name; print age', 'const { name, age } = user;\nconsole.log(name);\nconsole.log(age);\n',
          setup='const user = { name: "Ada", age: 36 };\n', include='{ name, age }', hint='const { name, age } = user'),
     task('Swap', 'Swap `a` and `b` with `[a, b] = [b, a]`, then print `a, b`.',
          '[a, b] = [b, a]; print a, b', 'let a = 1, b = 2;\n[a, b] = [b, a];\nconsole.log(a, b);\n',
          include='[a, b] = [b, a]', hint='[a, b] = [b, a]'),
     task('Default in destructuring', 'Destructure `color` from `opts` with a default of `"blue"`, then print it.',
          'const { color = "blue" } = opts; print color', 'const { color = "blue" } = opts;\nconsole.log(color);\n',
          setup='const opts = {};\n', include='= "blue"', hint='const { color = "blue" } = opts'),
     task('Rest in destructuring', 'Destructure the first item as `head` and the rest as `tail`; print `JSON.stringify(tail)`.',
          'const [head, ...tail] = nums; print JSON.stringify(tail)', 'const [head, ...tail] = nums;\nconsole.log(JSON.stringify(tail));\n',
          setup='const nums = [1, 2, 3, 4];\n', include='...tail', hint='const [head, ...tail] = nums'),
     task('Return an array', 'Define `minMax(xs)` returning `[Math.min(...xs), Math.max(...xs)]`; call on `data`, destructure, print `lo` then `hi`.',
          'Define minMax, destructure [lo, hi], print each', 'function minMax(xs) {\n  return [Math.min(...xs), Math.max(...xs)];\n}\nconst [lo, hi] = minMax(data);\nconsole.log(lo);\nconsole.log(hi);\n',
          setup='const data = [4, 9, 1];\n', include='return [Math.min', hint='return [Math.min(...xs), Math.max(...xs)]'),
     task('Destructure in params', 'Define `area({ w, h })` returning `w * h`; call it on `box` and print the result.',
          'Define area({ w, h }); print area(box)', 'function area({ w, h }) {\n  return w * h;\n}\nconsole.log(area(box));\n',
          setup='const box = { w: 4, h: 3 };\n', include='{ w, h }', hint='function area({ w, h }) { return w * h; }'),
     task('Swap in an array', 'Given `pair`, print it with its two items swapped, as JSON.',
          'Print JSON.stringify([pair[1], pair[0]])', 'console.log(JSON.stringify([pair[1], pair[0]]));\n',
          setup='const pair = ["a", "b"];\n', include='pair[', hint='[pair[1], pair[0]]'),
    ]),
  ]),

 # ========================= MODULE 6: ARRAY METHODS =========================
 ('array-methods', 'Module 6: Essential array methods',
  'The functional toolkit — map, filter, reduce, and friends.',
  '''# 🛠️ Array Methods — Quick Reference

```javascript
arr.map(fn), arr.filter(fn), arr.find(fn), arr.findIndex(fn)
arr.some(fn), arr.every(fn), arr.includes(x)
arr.reduce((acc, x) => ..., init)
[...arr].sort((a,b)=>a-b), arr.flat(), arr.flatMap(fn)
```''',
  [
   ('transform-select', 'Transform and select',
    '# map, filter, find\n\nReturn new arrays (or one item) without touching the original.',
    '`map` transforms; `filter` keeps a subset; `find` returns one.',
    [
     task('Map', 'Print `JSON.stringify(nums.map(n => n * n))`.',
          'Print JSON.stringify(nums.map(n => n * n))', 'console.log(JSON.stringify(nums.map(n => n * n)));\n',
          setup='const nums = [1, 2, 3];\n', include='.map(', hint='nums.map(n => n * n)'),
     task('Map to strings', 'Print `JSON.stringify(nums.map(String))`.',
          'Print JSON.stringify(nums.map(String))', 'console.log(JSON.stringify(nums.map(String)));\n',
          setup='const nums = [1, 2, 3];\n', include='.map(', hint='nums.map(String)'),
     task('Filter', 'Print the even numbers in `nums` as JSON.',
          'Print JSON.stringify(nums.filter(n => n % 2 === 0))', 'console.log(JSON.stringify(nums.filter(n => n % 2 === 0)));\n',
          setup='const nums = [1, 2, 3, 4, 5, 6];\n', include='.filter(', hint='nums.filter(n => n % 2 === 0)'),
     task('Find', 'Print the first user in `users` under 18 (as JSON) using `find`.',
          'Print JSON.stringify(users.find(u => u.age < 18))', 'console.log(JSON.stringify(users.find(u => u.age < 18)));\n',
          setup='const users = [{ name: "a", age: 30 }, { name: "b", age: 17 }];\n', include='.find(', hint='users.find(u => u.age < 18)'),
     task('Find index', 'Print the index of the first number greater than 6 in `nums`.',
          'Print nums.findIndex(n => n > 6)', 'console.log(nums.findIndex(n => n > 6));\n',
          setup='const nums = [5, 8, 2];\n', include='.findIndex(', hint='nums.findIndex(n => n > 6)'),
     task('Some', 'Print whether any number in `nums` is greater than 5.',
          'Print nums.some(n => n > 5)', 'console.log(nums.some(n => n > 5));\n',
          setup='const nums = [1, 2, 8];\n', include='.some(', hint='nums.some(n => n > 5)'),
     task('Every', 'Print whether every number in `nums` is even.',
          'Print nums.every(n => n % 2 === 0)', 'console.log(nums.every(n => n % 2 === 0));\n',
          setup='const nums = [2, 4, 6];\n', include='.every(', hint='nums.every(n => n % 2 === 0)'),
     task('Includes', 'Print whether `nums` includes `2`.',
          'Print nums.includes(2)', 'console.log(nums.includes(2));\n',
          setup='const nums = [1, 2, 3];\n', include='.includes(', hint='nums.includes(2)'),
    ]),
   ('reduce-sort', 'Reduce and sort',
    '# Fold and reorder\n\nReduce a whole array to one value, or sort a copy with a comparator.',
    '`reduce` is the general tool behind sum, product, and counts.',
    [
     task('Sum', 'Print the sum of `nums` with `reduce`.',
          'Print nums.reduce((s, n) => s + n, 0)', 'console.log(nums.reduce((s, n) => s + n, 0));\n',
          setup='const nums = [4, 8, 2, 6];\n', include='.reduce(', hint='reduce((s, n) => s + n, 0)'),
     task('Product', 'Print the product of `nums` with `reduce`.',
          'Print nums.reduce((p, n) => p * n, 1)', 'console.log(nums.reduce((p, n) => p * n, 1));\n',
          setup='const nums = [1, 2, 3, 4];\n', include='.reduce(', hint='reduce((p, n) => p * n, 1)'),
     task('Sort ascending', 'Print a numeric-sorted copy of `data` as JSON.',
          'Print JSON.stringify([...data].sort((a, b) => a - b))', 'console.log(JSON.stringify([...data].sort((a, b) => a - b)));\n',
          setup='const data = [3, 10, 2];\n', include='.sort(', hint='[...data].sort((a, b) => a - b)'),
     task('Sort by length', 'Print `words` sorted by length as JSON.',
          'Print JSON.stringify([...words].sort((a, b) => a.length - b.length))', 'console.log(JSON.stringify([...words].sort((a, b) => a.length - b.length)));\n',
          setup='const words = ["pear", "fig", "apple"];\n', include='.length', hint='sort((a, b) => a.length - b.length)'),
     task('Min', 'Print the smallest of `nums` using `Math.min(...nums)`.',
          'Print Math.min(...nums)', 'console.log(Math.min(...nums));\n',
          setup='const nums = [4, 8, 2, 6];\n', include='Math.min(', hint='Math.min(...nums)'),
     task('Max', 'Print the largest of `nums` using `Math.max(...nums)`.',
          'Print Math.max(...nums)', 'console.log(Math.max(...nums));\n',
          setup='const nums = [4, 8, 2, 6];\n', include='Math.max(', hint='Math.max(...nums)'),
     task('Reverse copy', 'Print a reversed copy of `nums` as JSON (don\'t mutate it).',
          'Print JSON.stringify([...nums].reverse())', 'console.log(JSON.stringify([...nums].reverse()));\n',
          setup='const nums = [1, 2, 3];\n', include='.reverse(', hint='[...nums].reverse()'),
     task('Join', 'Print `words` joined by `-`.',
          'Print words.join("-")', 'console.log(words.join("-"));\n',
          setup='const words = ["learn", "js", "fast"];\n', include='.join(', hint='words.join("-")'),
    ]),
   ('advanced-methods', 'Combining methods',
    '# Chaining and building\n\nFlatten nested arrays, chain transforms, and build objects with reduce.',
    'Methods chain: `arr.filter(...).map(...)` reads left to right.',
    [
     task('Flatten', 'Print `JSON.stringify(nested.flat())`.',
          'Print JSON.stringify(nested.flat())', 'console.log(JSON.stringify(nested.flat()));\n',
          setup='const nested = [[1, 2], [3, 4]];\n', include='.flat(', hint='nested.flat()'),
     task('flatMap', 'Print `JSON.stringify(nums.flatMap(n => [n, n]))`.',
          'Print JSON.stringify(nums.flatMap(n => [n, n]))', 'console.log(JSON.stringify(nums.flatMap(n => [n, n])));\n',
          setup='const nums = [1, 2, 3];\n', include='.flatMap(', hint='nums.flatMap(n => [n, n])'),
     task('Filter then map', 'Print the squares of only the even numbers in `nums`, as JSON.',
          'Print JSON.stringify(nums.filter(n => n % 2 === 0).map(n => n * n))', 'console.log(JSON.stringify(nums.filter(n => n % 2 === 0).map(n => n * n)));\n',
          setup='const nums = [1, 2, 3, 4, 5, 6];\n', include='.filter(', hint='nums.filter(...).map(...)'),
     task('Build a count object', 'Tally `votes` into an object with `reduce`, then print it as JSON.',
          'Reduce votes into counts, print JSON', 'const counts = votes.reduce((acc, v) => {\n  acc[v] = (acc[v] || 0) + 1;\n  return acc;\n}, {});\nconsole.log(JSON.stringify(counts));\n',
          setup='const votes = ["a", "b", "a", "a"];\n', include='.reduce(', hint='acc[v] = (acc[v] || 0) + 1'),
     task('Sort objects by field', 'Print `people` sorted by `age` ascending, as JSON.',
          'Print JSON.stringify([...people].sort((a, b) => a.age - b.age))', 'console.log(JSON.stringify([...people].sort((a, b) => a.age - b.age)));\n',
          setup='const people = [{ n: "a", age: 30 }, { n: "b", age: 18 }];\n', include='.sort(', hint='sort((a, b) => a.age - b.age)'),
     task('Reduce to max', 'Print the largest number in `nums` using `reduce`.',
          'Print nums.reduce((m, n) => Math.max(m, n))', 'console.log(nums.reduce((m, n) => Math.max(m, n)));\n',
          setup='const nums = [4, 9, 1, 7];\n', include='.reduce(', hint='reduce((m, n) => Math.max(m, n))'),
     task('Count matches', 'Print how many numbers in `nums` are even using `filter` and `.length`.',
          'Print nums.filter(n => n % 2 === 0).length', 'console.log(nums.filter(n => n % 2 === 0).length);\n',
          setup='const nums = [1, 2, 3, 4, 5, 6];\n', include='.filter(', hint='nums.filter(...).length'),
     task('Sum with zip-like map', 'Given `a` and `b`, print position-wise sums as JSON using `map` with the index.',
          'Print JSON.stringify(a.map((x, i) => x + b[i]))', 'console.log(JSON.stringify(a.map((x, i) => x + b[i])));\n',
          setup='const a = [1, 2, 3];\nconst b = [10, 20, 30];\n', include='.map(', hint='a.map((x, i) => x + b[i])'),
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
            for s_idx, s in enumerate(steps):
                s = dict(s); s['sortOrder'] = s_idx + 1
                out_steps.append(s)
            out_lessons.append({'slug': l_slug, 'title': l_title, 'content': l_content,
                               'starterCode': None, 'sortOrder': l_idx + 1,
                               'coachTip': coach, 'steps': out_steps})
        modules.append({'slug': m_slug, 'title': m_title, 'description': m_desc,
                       'sortOrder': m_idx + 1, 'quickReference': quickref,
                       'challenges': [], 'lessons': out_lessons})
    return {
        'slug': 'js-common-functions',
        'title': 'JavaScript: Common Functions',
        'description': ('A practical tour of the JavaScript methods you use every day — for '
                        'strings, arrays, objects, numbers, sets, and the essential array '
                        'methods. Every step is a hands-on task: read the goal, write the '
                        'code, run it.'),
        'language': 'javascript', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 15, 'minAge': 14, 'difficulty': 'BEGINNER', 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'js-common-functions.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_check = sum(1 for m in course['modules'] for l in m['lessons'] for s in l['steps'] if s['codeCheck'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} task-steps ({n_check} with codeCheck).")
