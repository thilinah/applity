#!/usr/bin/env python3
"""
Generate seeds/courses/python-common-functions.json — the "Common Python Functions"
course. Teaching steps carry complete, runnable starterCode; this script EXECUTES
each snippet and uses its real stdout as expectedOutput (so the expected output can
never drift from the code). After every teaching step it auto-generates a
"🎯 Your turn:" clone (same expectedOutput, blanked starterCode), mirroring the
python-object-oriented course.

Run:  python3 wp/scripts/build-common-python-functions.py
"""
import json, subprocess, sys, os

SUFFIX = ('\n\n**Your turn!** Write the code yourself this time. If you get stuck, '
          'scroll back to the previous step for the worked example.')
PROMPT = '# 🎯 Write the code yourself! Look back at the previous step if you get stuck.\n'

def run(code: str) -> str:
    """Execute a snippet and return its stdout with the trailing newline stripped,
    matching the repo's expectedOutput convention (internal newlines preserved)."""
    p = subprocess.run([sys.executable, '-c', code], capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'Snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
    return p.stdout.rstrip('\n')

def step(title, instructions, code, hint=None, xp=2):
    return {'title': title, 'instructions': instructions, 'starterCode': code,
            'hint': hint, '_xp': xp}

# ---------------------------------------------------------------------------
# Curriculum. Each lesson: (slug, title, content_md, coachTip, [steps])
# Each module: (slug, title, description, [lessons])
# ---------------------------------------------------------------------------

MODULES = [
 # ===================== MODULE 1: STRINGS =====================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, file paths, JSON. These are the string tools you reach for daily.',
  [
   ('building-strings', 'Building and inspecting strings',
    '# Strings\n\nA string is a sequence of characters. You build them, measure them, and pull pieces out by position. Master these four and most text work becomes mechanical.',
    'f-strings (`f"..."`) are the modern way to build text — embed any expression in `{}`.',
    [
      step('len(): how long is it?',
           'Call `len(s)` to count the characters in a string, including spaces.',
           'name = "Ada Lovelace"\nprint(len(name))\n',
           'len counts every character, spaces included.'),
      step('f-strings: embed values',
           'Prefix a string with `f` and drop any expression inside `{}`. It replaces clumsy concatenation.',
           'user = "sam"\nscore = 42\nprint(f"{user} scored {score} points")\n'),
      step('Concatenate and repeat: + and *',
           '`+` glues strings together; `*` repeats one. Both return a new string.',
           'print("ha" * 3)\nprint("foo" + "bar")\n'),
      step('Indexing: grab one character',
           'Strings are zero-indexed. `s[0]` is the first character; `s[-1]` is the last.',
           'word = "Python"\nprint(word[0])\nprint(word[-1])\n',
           'Negative indexes count from the end: -1 is the last character.'),
    ]),
   ('searching-strings', 'Searching and transforming',
    '# Cleaning and searching text\n\nReal-world text is messy: stray whitespace, inconsistent case, substrings to find or swap. These methods all return a **new** string — the original never changes.',
    'String methods never mutate — `s.upper()` returns a new string, `s` is untouched.',
    [
      step('lower() and upper()',
           'Normalise case before comparing user input. Returns a new string.',
           'print("HELLO".lower())\nprint("hello".upper())\n'),
      step('strip(): trim whitespace',
           '`strip()` removes leading/trailing whitespace — essential for cleaning form input.',
           'raw = "   alice@example.com  "\nprint(raw.strip())\n'),
      step('replace(): swap substrings',
           '`replace(old, new)` returns a copy with every occurrence swapped.',
           'path = "a/b/c"\nprint(path.replace("/", "."))\n'),
      step('in and find(): does it contain?',
           '`in` gives a True/False; `find()` returns the index (or -1 if absent).',
           'msg = "error: disk full"\nprint("error" in msg)\nprint(msg.find("disk"))\n',
           'Use `in` for a yes/no, `find` when you need the position.'),
    ]),
   ('split-join', 'Splitting and joining',
    '# Between strings and lists\n\n`split` turns text into a list; `join` turns a list back into text. Together with slicing, they cover most parsing and formatting jobs.',
    '`"x".join(items)` is the inverse of `text.split("x")`.',
    [
      step('split(): text into a list',
           '`split(sep)` breaks a string into a list of pieces. With no argument it splits on whitespace.',
           'csv = "red,green,blue"\nprint(csv.split(","))\n'),
      step('join(): list into text',
           'Call `join` on the separator: `sep.join(list_of_strings)`.',
           'words = ["learn", "python", "fast"]\nprint("-".join(words))\n',
           'The separator goes before .join, the list goes inside.'),
      step('Slicing: substrings by range',
           '`s[start:stop]` returns characters from start up to (not including) stop.',
           's = "2026-05-31"\nprint(s[0:4])\nprint(s[5:7])\n'),
      step('startswith() and endswith()',
           'Quick prefix/suffix checks that return a boolean.',
           'f = "report.pdf"\nprint(f.endswith(".pdf"))\nprint(f.startswith("report"))\n'),
    ]),
  ]),

 # ===================== MODULE 2: LISTS =====================
 ('lists', 'Module 2: Lists',
  'The list is Python\'s workhorse container — ordered, indexable, growable. If you only master one collection, make it this.',
  [
   ('creating-lists', 'Creating and accessing',
    '# Lists\n\nAn ordered, mutable sequence. You access items by index and add to them as you go.',
    'Indexes start at 0; `lst[-1]` is always the last item.',
    [
      step('len() and indexing',
           'A list holds items in order. `len` counts them; `lst[i]` reads one.',
           'colors = ["red", "green", "blue"]\nprint(len(colors))\nprint(colors[1])\n'),
      step('append(): add to the end',
           '`append` mutates the list in place, growing it by one.',
           'nums = [1, 2, 3]\nnums.append(4)\nprint(nums)\n',
           'append changes the list itself and returns None — don\'t assign its result.'),
      step('Slicing a list',
           '`lst[start:stop]` returns a new list with a sub-range.',
           'letters = ["a", "b", "c", "d", "e"]\nprint(letters[1:3])\nprint(letters[:2])\n'),
      step('Negative index: the last item',
           '`lst[-1]` is the last element, `lst[-2]` the second-to-last.',
           'queue = ["first", "second", "third"]\nprint(queue[-1])\n'),
    ]),
   ('modifying-lists', 'Modifying lists',
    '# Changing a list\n\nLists are mutable — you insert, remove, and reorder in place. Know the difference between methods that mutate and functions that return a copy.',
    '`sort()` mutates in place and returns None; `sorted()` returns a new list.',
    [
      step('insert(): add at a position',
           '`insert(index, value)` shifts everything after it to the right.',
           'plan = ["wake", "work", "sleep"]\nplan.insert(1, "coffee")\nprint(plan)\n'),
      step('remove() and pop()',
           '`remove(value)` deletes by value; `pop(i)` deletes by index and returns it.',
           'nums = [10, 20, 30]\nnums.remove(20)\nlast = nums.pop()\nprint(nums)\nprint(last)\n',
           'remove takes a value, pop takes an index (or none = last).'),
      step('sort() vs sorted()',
           '`sort()` reorders in place; `sorted()` leaves the original and returns a new list.',
           'data = [3, 1, 2]\nprint(sorted(data))\nprint(data)\ndata.sort()\nprint(data)\n'),
      step('reverse(): flip the order',
           '`reverse()` mutates the list to run back-to-front.',
           'steps = [1, 2, 3]\nsteps.reverse()\nprint(steps)\n'),
    ]),
   ('iterating-lists', 'Iterating and building',
    '# Looping over lists\n\nIterating is where lists earn their keep. Comprehensions let you build a new list from an old one in a single readable line.',
    'A list comprehension `[expr for x in xs]` replaces a build-up loop.',
    [
      step('for loop and in',
           'Loop directly over items — no index needed. `in` tests membership.',
           'for c in ["a", "b", "c"]:\n    print(c)\nprint("b" in ["a", "b", "c"])\n'),
      step('enumerate(): index + value',
           '`enumerate` gives you the position and the item together.',
           'for i, name in enumerate(["Mo", "Jo"]):\n    print(i, name)\n',
           'enumerate yields (index, value) pairs you can unpack.'),
      step('List comprehension',
           'Build a new list in one line: `[expr for item in iterable]`.',
           'squares = [n * n for n in range(1, 5)]\nprint(squares)\n'),
      step('count() and index()',
           '`count(v)` tallies occurrences; `index(v)` finds the first position.',
           'votes = ["a", "b", "a", "a"]\nprint(votes.count("a"))\nprint(votes.index("b"))\n'),
    ]),
  ]),

 # ===================== MODULE 3: DICTIONARIES =====================
 ('dicts', 'Module 3: Dictionaries',
  'Key-value lookups in (effectively) constant time. Dicts model anything with named fields — a user, a config, a tally.',
  [
   ('creating-dicts', 'Creating and accessing',
    '# Dictionaries\n\nA mapping from keys to values. You look up values by key instead of by position.',
    'Use `get(key, default)` to avoid a KeyError when a key might be missing.',
    [
      step('Create and index by key',
           'Build with `{key: value}` and read with `d[key]`.',
           'user = {"name": "Ada", "age": 36}\nprint(user["name"])\n'),
      step('get(): safe lookup with default',
           '`get(key, default)` returns the default instead of crashing when the key is absent.',
           'user = {"name": "Ada"}\nprint(user.get("age", "unknown"))\n',
           'Plain d[key] raises KeyError if missing; get() returns the default.'),
      step('in: does the key exist?',
           '`key in d` checks for a key (not a value) and returns a boolean.',
           'config = {"debug": True}\nprint("debug" in config)\nprint("verbose" in config)\n'),
      step('len() and nested access',
           '`len` counts keys; chain `[]` to reach into nested dicts.',
           'data = {"a": {"b": 9}}\nprint(len(data))\nprint(data["a"]["b"])\n'),
    ]),
   ('modifying-dicts', 'Modifying dictionaries',
    '# Updating a dict\n\nDicts are mutable: assign to add or overwrite, and a handful of methods cover the rest.',
    'Assigning to a new key adds it; assigning to an existing key overwrites it.',
    [
      step('Add or overwrite a key',
           'Assign to a key to set it. New key = insert; existing key = replace.',
           'scores = {"sam": 1}\nscores["jo"] = 5\nscores["sam"] = 2\nprint(scores)\n'),
      step('update(): merge another dict',
           '`update` copies all key-values from another dict in, overwriting clashes.',
           'base = {"a": 1}\nbase.update({"b": 2, "a": 9})\nprint(base)\n'),
      step('pop() and del',
           '`pop(key)` removes and returns a value; `del d[key]` just removes.',
           'd = {"x": 1, "y": 2}\nval = d.pop("x")\ndel d["y"]\nprint(val)\nprint(d)\n'),
      step('setdefault(): get-or-insert',
           '`setdefault(key, default)` returns the value, inserting the default first if the key is new.',
           'counts = {}\ncounts.setdefault("a", 0)\ncounts["a"] += 1\nprint(counts)\n',
           'Great for building tallies without checking "if key in dict" first.'),
    ]),
   ('iterating-dicts', 'Iterating dictionaries',
    '# Looping over a dict\n\nIterate keys, values, or both. A dict comprehension builds a mapping in one line.',
    'Looping a dict directly gives keys; use `.items()` for key+value pairs.',
    [
      step('keys() and values()',
           '`keys()` and `values()` give views you can loop or list.',
           'inv = {"apple": 3, "pear": 5}\nprint(list(inv.keys()))\nprint(list(inv.values()))\n'),
      step('items(): key and value together',
           'Loop `for k, v in d.items()` to get both at once.',
           'prices = {"tea": 2, "coffee": 3}\nfor name, cost in prices.items():\n    print(name, cost)\n'),
      step('Summing values',
           'Pass `d.values()` to `sum` to total them.',
           'cart = {"a": 10, "b": 25}\nprint(sum(cart.values()))\n'),
      step('Dict comprehension',
           'Build a dict in one line: `{k: expr for ...}`.',
           'squares = {n: n * n for n in range(1, 4)}\nprint(squares)\n'),
    ]),
  ]),

 # ===================== MODULE 4: NUMBERS & MATH =====================
 ('numbers', 'Module 4: Numbers and math',
  'Arithmetic operators, the number-crunching built-ins, and the math module — everything for calculations.',
  [
   ('arithmetic', 'Arithmetic and conversion',
    '# Numbers\n\nPython has two everyday number types: `int` and `float`. The operators and converters here cover almost all day-to-day maths.',
    '`/` always gives a float; `//` floor-divides and keeps the type.',
    [
      step('The core operators',
           'Add, subtract, multiply, divide. Note `/` always returns a float.',
           'print(7 + 3)\nprint(7 - 3)\nprint(7 * 3)\nprint(8 / 2)\n'),
      step('// and %: floor-divide and remainder',
           '`//` drops the fractional part; `%` gives the remainder (great for "every Nth").',
           'print(17 // 5)\nprint(17 % 5)\n',
           '17 // 5 is 3 (whole groups), 17 % 5 is 2 (left over).'),
      step('** : powers',
           '`a ** b` raises a to the power b.',
           'print(2 ** 10)\nprint(9 ** 0.5)\n'),
      step('int(), float(), round()',
           'Convert between types and round to a given number of decimals.',
           'print(int("42"))\nprint(float("3.14"))\nprint(round(3.14159, 2))\n'),
    ]),
   ('number-builtins', 'Built-in number functions',
    '# Number built-ins\n\nThese come with Python — no import needed — and turn up constantly when working with collections of numbers.',
    '`sum`, `min`, and `max` all take an iterable like a list.',
    [
      step('abs(): distance from zero',
           '`abs` strips the sign.',
           'print(abs(-8))\nprint(abs(8))\n'),
      step('min() and max()',
           'Smallest and largest of several values or of a list.',
           'temps = [14, 9, 21, 17]\nprint(min(temps))\nprint(max(temps))\n'),
      step('sum(): total a list',
           'Add up every number in an iterable.',
           'print(sum([10, 20, 30]))\nprint(sum(range(1, 5)))\n'),
      step('pow() and divmod()',
           '`pow(a, b)` equals `a ** b`; `divmod(a, b)` returns `(quotient, remainder)`.',
           'print(pow(2, 8))\nprint(divmod(17, 5))\n',
           'divmod gives you // and % in one call, as a tuple.'),
    ]),
   ('math-module', 'The math module',
    '# import math\n\nFor anything beyond basic arithmetic — roots, rounding direction, constants — reach for the standard `math` module.',
    'You must `import math` once before using `math.sqrt`, `math.pi`, etc.',
    [
      step('math.sqrt(): square root',
           'Import the module, then call `math.sqrt`.',
           'import math\nprint(math.sqrt(144))\n',
           'Remember the import math line at the top.'),
      step('floor() and ceil()',
           'Round down (`floor`) or always up (`ceil`).',
           'import math\nprint(math.floor(4.7))\nprint(math.ceil(4.1))\n'),
      step('math.pi and constants',
           'Use `math.pi` for accurate geometry.',
           'import math\nr = 2\nprint(round(math.pi * r ** 2, 2))\n'),
      step('gcd() and factorial()',
           'Handy number-theory helpers built right in.',
           'import math\nprint(math.gcd(12, 18))\nprint(math.factorial(5))\n'),
    ]),
  ]),

 # ===================== MODULE 5: SETS & TUPLES =====================
 ('sets-and-tuples', 'Module 5: Sets and tuples',
  'Two specialised collections: sets for uniqueness and fast membership, tuples for fixed, unchangeable records.',
  [
   ('sets-basics', 'Sets: unique collections',
    '# Sets\n\nAn unordered collection of **unique** items. Duplicates vanish automatically and membership tests are very fast.',
    'A set drops duplicates instantly — `set(my_list)` is the idiomatic dedup.',
    [
      step('Create a set and add to it',
           'Build with `{...}` or `set()`, then `add` items. Duplicates are ignored.',
           's = {1, 2}\ns.add(3)\ns.add(2)\nprint(sorted(s))\n',
           'We sort before printing because sets have no fixed order.'),
      step('Dedup a list',
           'Wrap a list in `set()` to remove duplicates.',
           'tags = ["a", "b", "a", "c", "b"]\nprint(sorted(set(tags)))\n'),
      step('Fast membership with in',
           '`in` on a set is much faster than on a list for big collections.',
           'allowed = {"admin", "editor"}\nprint("admin" in allowed)\nprint("guest" in allowed)\n'),
      step('len() and discard()',
           '`len` counts unique items; `discard` removes one without erroring if absent.',
           's = {1, 2, 3}\ns.discard(2)\ns.discard(99)\nprint(len(s))\nprint(sorted(s))\n'),
    ]),
   ('set-operations', 'Set operations',
    '# Comparing sets\n\nSets shine when you ask "what\'s shared, what\'s combined, what\'s different" between two collections.',
    '`|` union, `&` intersection, `-` difference, `^` symmetric difference.',
    [
      step('Union: | ',
           '`a | b` is everything in either set.',
           'a = {1, 2, 3}\nb = {3, 4}\nprint(sorted(a | b))\n'),
      step('Intersection: &',
           '`a & b` is only the items in both.',
           'a = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a & b))\n'),
      step('Difference: -',
           '`a - b` is items in a but not b.',
           'all_users = {"sam", "jo", "kim"}\npaid = {"jo"}\nprint(sorted(all_users - paid))\n'),
      step('Subset and symmetric difference',
           '`<=` tests subset; `^` gives items in exactly one set.',
           'a = {1, 2}\nb = {1, 2, 3}\nprint(a <= b)\nprint(sorted(a ^ b))\n'),
    ]),
   ('tuples', 'Tuples: fixed records',
    '# Tuples\n\nLike a list, but **immutable** — once created it can\'t change. Perfect for fixed records and for returning several values at once.',
    'Tuples are immutable; they\'re ideal for grouping values that belong together.',
    [
      step('Create and index a tuple',
           'Use parentheses (or just commas). Index like a list.',
           'point = (3, 4)\nprint(point[0])\nprint(point[1])\n'),
      step('Tuple unpacking',
           'Assign several variables at once from a tuple.',
           'x, y = (10, 20)\nprint(x)\nprint(y)\n',
           'The number of variables must match the tuple length.'),
      step('Swap with tuples',
           'Unpacking lets you swap two variables in one clean line.',
           'a, b = 1, 2\na, b = b, a\nprint(a, b)\n'),
      step('Return multiple values',
           'A function can return a tuple — callers unpack it.',
           'def min_max(xs):\n    return min(xs), max(xs)\nlo, hi = min_max([4, 9, 1])\nprint(lo, hi)\n'),
    ]),
  ]),

 # ===================== MODULE 6: BUILT-IN FUNCTIONS =====================
 ('builtins', 'Module 6: Essential built-in functions',
  'The always-available functions that make loops shorter and data transforms cleaner — the glue of idiomatic Python.',
  [
   ('looping-helpers', 'Looping helpers',
    '# Built-ins for loops\n\n`range`, `enumerate`, and `zip` remove the manual index-bookkeeping that clutters loops in other languages.',
    '`zip` pairs up two sequences position-by-position.',
    [
      step('len(): size of anything',
           '`len` works on strings, lists, dicts, sets, tuples — any sized collection.',
           'print(len("hello"))\nprint(len([1, 2, 3]))\n'),
      step('range(): a sequence of numbers',
           '`range(start, stop)` counts up to (not including) stop.',
           'for n in range(1, 4):\n    print(n)\n',
           'range(1, 4) yields 1, 2, 3 — stop is excluded.'),
      step('enumerate(): index + value',
           'Loop with a running index without managing a counter yourself.',
           'for i, c in enumerate(["x", "y"]):\n    print(i, c)\n'),
      step('zip(): walk two lists together',
           '`zip` pairs items by position; loop them in lockstep.',
           'names = ["Mo", "Jo"]\nages = [30, 25]\nfor name, age in zip(names, ages):\n    print(name, age)\n'),
    ]),
   ('aggregating', 'Aggregating sequences',
    '# Summarising data\n\nReduce a whole collection to a single answer, or reorder it, with one call.',
    '`sorted(xs, key=...)` sorts by a computed value without changing the items.',
    [
      step('sum(), min(), max()',
           'Three one-call summaries over an iterable.',
           'nums = [4, 8, 2, 6]\nprint(sum(nums))\nprint(min(nums))\nprint(max(nums))\n'),
      step('sorted(): ordered copy',
           '`sorted` returns a new ordered list; the original is untouched.',
           'words = ["pear", "apple", "fig"]\nprint(sorted(words))\n'),
      step('sorted() with a key',
           'Pass `key=` to sort by a derived value — here, by length.',
           'words = ["pear", "apple", "fig"]\nprint(sorted(words, key=len))\n',
           'key takes a function applied to each item before comparing.'),
      step('reversed(): iterate backwards',
           '`reversed` gives a backwards iterator — wrap in list() to materialise.',
           'print(list(reversed([1, 2, 3])))\n'),
    ]),
   ('transform-test', 'Transform and test',
    '# Functional helpers\n\n`map` and `filter` transform and select; `any` and `all` answer yes/no questions over a whole collection.',
    '`any` is True if at least one item is truthy; `all` needs every item truthy.',
    [
      step('map(): transform every item',
           '`map(fn, xs)` applies a function to each item. Wrap in list() to see it.',
           'nums = [1, 2, 3]\nprint(list(map(str, nums)))\n'),
      step('filter(): keep matching items',
           '`filter(fn, xs)` keeps items where fn returns True.',
           'nums = [1, 2, 3, 4, 5, 6]\nevens = filter(lambda n: n % 2 == 0, nums)\nprint(list(evens))\n',
           'lambda n: n % 2 == 0 is a tiny inline function returning True for evens.'),
      step('any(): is at least one true?',
           '`any` short-circuits to True on the first truthy item.',
           'flags = [False, False, True]\nprint(any(flags))\n'),
      step('all(): are they all true?',
           '`all` is True only when every item is truthy.',
           'checks = [True, True, False]\nprint(all(checks))\nprint(all([True, True]))\n'),
    ]),
  ]),
]

# ---------------------------------------------------------------------------
# Per-module quick-reference cheat sheets (optional `quickReference` field).
# ---------------------------------------------------------------------------

QUICKREF = {
 'strings': '''# 🔤 Strings — Quick Reference

Strings are immutable sequences of characters. Every method returns a **new** string.

```python
len(s)                 # number of characters
f"{name} is {age}"     # f-string: embed expressions
"ab" + "cd"            # concatenate -> "abcd"
"ab" * 3               # repeat      -> "ababab"
s[0], s[-1]            # first / last character
s[2:5]                 # slice (start:stop, stop excluded)

s.lower(), s.upper()   # change case
s.strip()              # trim surrounding whitespace
s.replace("a", "b")    # swap all occurrences
"x" in s               # contains?  -> bool
s.find("x")            # index of first "x", or -1

s.split(",")           # "a,b" -> ["a", "b"]
",".join(["a", "b"])   # ["a","b"] -> "a,b"
s.startswith("http")   # prefix check -> bool
s.endswith(".pdf")     # suffix check -> bool
```
''',
 'lists': '''# 📋 Lists — Quick Reference

Ordered, mutable sequences. The default container for "a bunch of things".

```python
len(lst)               # how many items
lst[0], lst[-1]        # first / last
lst[1:3]               # slice -> new list

lst.append(x)          # add to end (in place)
lst.insert(i, x)       # add at index i
lst.remove(x)          # delete first matching value
lst.pop()              # remove & return last (or pop(i))

sorted(lst)            # new sorted list (original kept)
lst.sort()             # sort in place
lst.reverse()          # reverse in place
lst.count(x)           # occurrences of x
lst.index(x)           # first position of x

for i, v in enumerate(lst):    # index + value
    ...
[expr for x in lst]            # list comprehension
```
''',
 'dicts': '''# 🗂️ Dictionaries — Quick Reference

Key → value mappings with fast lookup.

```python
d = {"name": "Ada", "age": 36}
d["name"]              # read by key (KeyError if missing)
d.get("age", 0)        # read with default if missing
"name" in d            # key exists? -> bool
len(d)                 # number of keys

d["city"] = "London"   # add or overwrite
d.update({"a": 1})     # merge another dict in
d.pop("age")           # remove & return a value
del d["name"]          # remove a key
d.setdefault("k", 0)   # get-or-insert

d.keys(), d.values()   # views of keys / values
for k, v in d.items(): # loop key + value
    ...
sum(d.values())        # total numeric values
{k: expr for ...}      # dict comprehension
```
''',
 'numbers': '''# 🔢 Numbers & Math — Quick Reference

```python
7 + 3, 7 - 3, 7 * 3    # arithmetic
8 / 2                  # true division -> 4.0 (always float)
17 // 5                # floor division -> 3
17 % 5                 # remainder      -> 2
2 ** 10                # power          -> 1024

int("42"), float("3.1")    # parse from text
round(3.14159, 2)          # -> 3.14
abs(-8)                    # -> 8
min(xs), max(xs), sum(xs)  # over a list
pow(2, 8)                  # same as 2 ** 8
divmod(17, 5)              # -> (3, 2)  (// and % together)

import math
math.sqrt(144)             # 12.0
math.floor(4.7), math.ceil(4.1)
math.pi                    # 3.14159...
math.gcd(12, 18), math.factorial(5)
```
''',
 'sets-and-tuples': '''# 🎯 Sets & Tuples — Quick Reference

**Sets** — unordered, unique items, fast membership.

```python
s = {1, 2, 3}
s.add(4)               # add (duplicates ignored)
s.discard(2)           # remove if present (no error)
set([1, 1, 2])         # dedup a list -> {1, 2}
x in s                 # fast membership test

a | b   # union          a & b   # intersection
a - b   # difference     a ^ b   # symmetric difference
a <= b  # subset?
```

**Tuples** — ordered, **immutable** records.

```python
point = (3, 4)
point[0]               # index like a list
x, y = point           # unpacking
a, b = b, a            # swap in one line

def min_max(xs):       # return several values
    return min(xs), max(xs)
lo, hi = min_max(data)
```
''',
 'builtins': '''# 🛠️ Essential Built-ins — Quick Reference

Always available — no import needed.

```python
len(x)                 # size of any collection
range(1, 5)            # 1, 2, 3, 4 (stop excluded)

for i, v in enumerate(xs):     # index + value
    ...
for a, b in zip(xs, ys):       # walk two lists together
    ...

sum(xs), min(xs), max(xs)      # aggregate
sorted(xs)                     # ordered copy
sorted(xs, key=len)            # sort by a computed value
list(reversed(xs))             # backwards

list(map(fn, xs))              # transform each item
list(filter(fn, xs))           # keep items where fn is True
any(xs)                        # at least one truthy?
all(xs)                        # every item truthy?
```
''',
}

# ---------------------------------------------------------------------------
# Assemble the course, executing each snippet for its expectedOutput and
# generating a "Your turn" clone after every teaching step.
# ---------------------------------------------------------------------------

def build():
    modules = []
    for m_idx, (m_slug, m_title, m_desc, lessons) in enumerate(MODULES):
        out_lessons = []
        for l_idx, (l_slug, l_title, l_content, coach, steps) in enumerate(lessons):
            out_steps = []
            order = 0
            for s in steps:
                expected = run(s['starterCode'])
                order += 1
                out_steps.append({
                    'title': s['title'],
                    'instructions': s['instructions'],
                    'starterCode': s['starterCode'],
                    'expectedOutput': expected,
                    'hint': s['hint'],
                    'codeCheck': None,
                    'xp': s['_xp'],
                    'sortOrder': order,
                })
                order += 1
                out_steps.append({
                    'title': '🎯 Your turn: ' + s['title'],
                    'instructions': s['instructions'] + SUFFIX,
                    'starterCode': PROMPT,
                    'expectedOutput': expected,
                    'hint': s['hint'],
                    'codeCheck': None,
                    'xp': s['_xp'],
                    'sortOrder': order,
                })
            out_lessons.append({
                'slug': l_slug,
                'title': l_title,
                'content': l_content,
                'starterCode': None,
                'sortOrder': l_idx + 1,
                'coachTip': coach,
                'steps': out_steps,
            })
        modules.append({
            'slug': m_slug,
            'title': m_title,
            'description': m_desc,
            'sortOrder': m_idx + 1,
            'quickReference': QUICKREF[m_slug],
            'challenges': [],
            'lessons': out_lessons,
        })

    course = {
        'slug': 'python-common-functions',
        'title': 'Python: Common Functions',
        'description': ('A practical tour of the Python functions and methods you '
                        'actually use every day — for strings, lists, dictionaries, '
                        'numbers, sets, tuples, and the essential built-ins. Learn each '
                        'one through a tiny task, then write it yourself.'),
        'language': 'python',
        'lockLessons': False,
        'isPublished': True,
        'sortOrder': 5,
        'minAge': 14,
        'modules': modules,
    }
    return course

if __name__ == '__main__':
    course = build()
    out = os.path.join(os.path.dirname(__file__), '..', 'applity', 'seeds',
                       'courses', 'python-common-functions.json')
    out = os.path.abspath(out)
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_yt = sum('Your turn' in s['title'] for m in course['modules']
               for l in m['lessons'] for s in l['steps'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} steps ({n_yt} your-turn).")
