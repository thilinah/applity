#!/usr/bin/env python3
"""
Generate seeds/courses/python-common-functions.json — the "Common Python Functions"
course. Every step is a standalone TASK (like the PHP/Python Basics courses):
the learner gets a scaffold (`starterCode`) with a TODO comment and must write the
code themselves. A hidden full solution is EXECUTED to compute `expectedOutput`, so
the target can never drift from the code. A `codeCheck.include` requires the taught
function/operator so the answer can't be hard-coded.

Structure: 6 modules × 3 lessons × 8 task-steps = 144 tasks. No "Your turn" steps.

Run:  python3 wp/scripts/build-common-python-functions.py
"""
import json, subprocess, sys, os

LINE_COMMENT = '#'

def run(code: str) -> str:
    p = subprocess.run([sys.executable, '-c', code], capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'Snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
    return p.stdout.rstrip('\n')

def task(title, instructions, todo, answer, setup='', include=None, hint=None, xp=2, message=None):
    """One task-step. `setup` lines are shown to the learner and run as part of the
    solution; `answer` lines are the part the learner writes (hidden). `include`
    tokens are required in the submitted code (validated against the solution)."""
    # Generic prompt only — the task lives in `instructions`. Never echo the answer
    # or the codeCheck token into the scaffold (it would give the answer away and
    # let the check pass on the leftover comment). `todo` is kept for documentation.
    scaffold = setup + f'{LINE_COMMENT} Write your code here\n'
    solution = setup + answer
    expected = run(solution)
    code_check = None
    if include:
        toks = [include] if isinstance(include, str) else list(include)
        for t in toks:
            if t not in solution:
                raise SystemExit(f'codeCheck token {t!r} not in solution of {title!r}')
        disp = toks[0].strip().strip('.').rstrip('(')
        code_check = {'include': toks, 'message': message or f'Make sure your code actually uses `{disp}` — don\'t just print the answer.'}
    instr = instructions + f'\n\n**Expected output:**\n```\n{expected}\n```'
    return {'title': title, 'instructions': instr, 'starterCode': scaffold,
            'expectedOutput': expected, 'hint': hint, 'codeCheck': code_check, 'xp': xp}

# ---------------------------------------------------------------------------
# 6 modules × 3 lessons × 8 task-steps.
# ---------------------------------------------------------------------------
MODULES = [
 # ========================= MODULE 1: STRINGS =========================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, file paths. Master the everyday string tools.',
  '''# 🔤 Strings — Quick Reference

```python
len(s)                 # length
f"{name} is {age}"     # f-string
"a" + "b", "ab" * 3    # concat / repeat
s[0], s[-1], s[1:4]    # index / slice
s.lower() / s.upper() / s.title()
s.strip(), s.replace(a, b), s.count(x)
x in s, s.find(x)
s.split(","), ",".join(parts)
s.startswith(p), s.endswith(q)
```''',
  [
   ('building-strings', 'Building and measuring strings',
    '# Strings\n\nBuild strings, measure them, and pull pieces out by position.',
    'Indexes start at 0; `s[-1]` is the last character.',
    [
     task('Length of a string', 'Print the number of characters in `name`.',
          'Print the length of name', 'print(len(name))\n',
          setup='name = "Ada Lovelace"\n', include='len', hint='len(name) counts every character, spaces included.'),
     task('Build a sentence with an f-string', 'Use an f-string to print `sam scored 42 points` using the variables.',
          'Print "<user> scored <score> points" with an f-string', 'print(f"{user} scored {score} points")\n',
          setup='user = "sam"\nscore = 42\n', include='f"', hint='f"{user} scored {score} points"'),
     task('Join strings with +', 'Concatenate `first` and `last` with a space between them.',
          'Print first + " " + last', 'print(first + " " + last)\n',
          setup='first = "Grace"\nlast = "Hopper"\n', include='+', hint='Use + to glue strings: first + " " + last.'),
     task('Repeat a string with *', 'Print `"ab"` repeated 5 times.',
          'Print "ab" repeated 5 times', 'print("ab" * 5)\n',
          include='*', hint='"ab" * 5'),
     task('First character', 'Print the first character of `word`.',
          'Print word[0]', 'print(word[0])\n',
          setup='word = "Python"\n', include='word[', hint='word[0] is the first character.'),
     task('Last character', 'Print the last character of `word` using a negative index.',
          'Print word[-1]', 'print(word[-1])\n',
          setup='word = "Python"\n', include='[-1]', hint='word[-1] reads from the end.'),
     task('Slice a substring', 'Print characters 0 up to (not including) 4 of `code` — the year.',
          'Print code[0:4]', 'print(code[0:4])\n',
          setup='code = "2026-05-31"\n', include='code[', hint='code[0:4] takes characters 0,1,2,3.'),
     task('Number into a string', 'Use `str()` to turn `n` into text and concatenate it after `"Level "`.',
          'Print "Level " + str(n)', 'print("Level " + str(n))\n',
          setup='n = 7\n', include='str(', hint='You cannot add a number to a string — convert with str(n) first.'),
    ]),
   ('transforming-strings', 'Transforming strings',
    '# Cleaning and changing text\n\nThese methods return a **new** string — the original is untouched.',
    'String methods never mutate; they return a new value.',
    [
     task('Lowercase', 'Print `text` in all lowercase.',
          'Print text.lower()', 'print(text.lower())\n',
          setup='text = "HELLO World"\n', include='.lower(', hint='text.lower()'),
     task('Uppercase', 'Print `text` in all uppercase.',
          'Print text.upper()', 'print(text.upper())\n',
          setup='text = "hello world"\n', include='.upper(', hint='text.upper()'),
     task('Title case', 'Print `text` with each word capitalised using `.title()`.',
          'Print text.title()', 'print(text.title())\n',
          setup='text = "ada lovelace"\n', include='.title(', hint='text.title() capitalises each word.'),
     task('Trim whitespace', 'Print `raw` with surrounding spaces removed.',
          'Print raw.strip()', 'print(raw.strip())\n',
          setup='raw = "   hello@example.com  "\n', include='.strip(', hint='raw.strip()'),
     task('Replace text', 'Replace every `/` in `path` with `.` and print it.',
          'Print path.replace("/", ".")', 'print(path.replace("/", "."))\n',
          setup='path = "a/b/c/d"\n', include='.replace(', hint='path.replace("/", ".")'),
     task('Count occurrences', 'Print how many times `"a"` appears in `word`.',
          'Print word.count("a")', 'print(word.count("a"))\n',
          setup='word = "banana"\n', include='.count(', hint='word.count("a")'),
     task('Does it contain?', 'Print whether `"cat"` is in `sentence` using `in`.',
          'Print "cat" in sentence', 'print("cat" in sentence)\n',
          setup='sentence = "the cat sat"\n', include=' in ', hint='"cat" in sentence gives True/False.'),
     task('Find a position', 'Print the index where `"sat"` starts in `sentence`.',
          'Print sentence.find("sat")', 'print(sentence.find("sat"))\n',
          setup='sentence = "the cat sat"\n', include='.find(', hint='sentence.find("sat")'),
    ]),
   ('splitting-strings', 'Splitting, joining and formatting',
    '# From strings to lists and back\n\n`split` breaks text apart; `join` puts it together.',
    '`sep.join(list)` is the inverse of `text.split(sep)`.',
    [
     task('Split on a comma', 'Split `csv` on commas and print the resulting list.',
          'Print csv.split(",")', 'print(csv.split(","))\n',
          setup='csv = "red,green,blue"\n', include='.split(', hint='csv.split(",")'),
     task('Split on spaces', 'Split `sentence` into words (no argument splits on whitespace) and print the list.',
          'Print sentence.split()', 'print(sentence.split())\n',
          setup='sentence = "learn python fast"\n', include='.split(', hint='sentence.split() with no argument.'),
     task('Join a list', 'Join `words` with `-` between each and print the result.',
          'Print "-".join(words)', 'print("-".join(words))\n',
          setup='words = ["learn", "python", "fast"]\n', include='.join(', hint='"-".join(words)'),
     task('Starts with?', 'Print whether `url` starts with `"https"`.',
          'Print url.startswith("https")', 'print(url.startswith("https"))\n',
          setup='url = "https://example.com"\n', include='.startswith(', hint='url.startswith("https")'),
     task('Ends with?', 'Print whether `filename` ends with `".pdf"`.',
          'Print filename.endswith(".pdf")', 'print(filename.endswith(".pdf"))\n',
          setup='filename = "report.pdf"\n', include='.endswith(', hint='filename.endswith(".pdf")'),
     task('Remove with replace', 'Remove every space from `phone` by replacing `" "` with `""`, then print it.',
          'Print phone.replace(" ", "")', 'print(phone.replace(" ", ""))\n',
          setup='phone = "07 123 456"\n', include='.replace(', hint='replace(" ", "") deletes the spaces.'),
     task('Format to 2 decimals', 'Print `price` formatted to exactly 2 decimal places using an f-string.',
          'Print f"{price:.2f}"', 'print(f"{price:.2f}")\n',
          setup='price = 3.5\n', include=':.2f', hint='f"{price:.2f}" -> 3.50'),
     task('Reverse a string', 'Print `word` reversed using a slice with step `-1`.',
          'Print word[::-1]', 'print(word[::-1])\n',
          setup='word = "stressed"\n', include='[::-1]', hint='word[::-1] walks the string backwards.'),
    ]),
  ]),

 # ========================= MODULE 2: LISTS =========================
 ('lists', 'Module 2: Lists',
  'The list is Python\'s workhorse container — ordered, indexable, growable.',
  '''# 📋 Lists — Quick Reference

```python
len(lst), lst[0], lst[-1], lst[1:3]
lst.append(x), lst.insert(i, x)
lst.remove(v), lst.pop(), lst.extend(xs)
sorted(lst), lst.sort(), lst.reverse()
x in lst, lst.count(x), lst.index(x)
sum(lst), min(lst), max(lst)
[expr for x in lst if cond]
```''',
  [
   ('creating-lists', 'Creating and accessing',
    '# Lists\n\nAn ordered, mutable sequence accessed by index.',
    'Indexes start at 0; `lst[-1]` is the last item.',
    [
     task('Count the items', 'Print how many items are in `colors`.',
          'Print len(colors)', 'print(len(colors))\n',
          setup='colors = ["red", "green", "blue"]\n', include='len', hint='len(colors)'),
     task('Read by index', 'Print the second item of `colors` (index 1).',
          'Print colors[1]', 'print(colors[1])\n',
          setup='colors = ["red", "green", "blue"]\n', include='colors[', hint='colors[1]'),
     task('Last item', 'Print the last item of `queue` using a negative index.',
          'Print queue[-1]', 'print(queue[-1])\n',
          setup='queue = ["first", "second", "third"]\n', include='[-1]', hint='queue[-1]'),
     task('Slice a range', 'Print items 1 up to (not including) 3 of `letters`.',
          'Print letters[1:3]', 'print(letters[1:3])\n',
          setup='letters = ["a", "b", "c", "d", "e"]\n', include='letters[', hint='letters[1:3]'),
     task('Append to the end', 'Append `4` to `nums`, then print the list.',
          'Append 4 to nums, then print nums', 'nums.append(4)\nprint(nums)\n',
          setup='nums = [1, 2, 3]\n', include='.append(', hint='nums.append(4) changes the list in place.'),
     task('Membership test', 'Print whether `"green"` is in `colors`.',
          'Print "green" in colors', 'print("green" in colors)\n',
          setup='colors = ["red", "green", "blue"]\n', include=' in ', hint='"green" in colors'),
     task('Count a value', 'Print how many times `"a"` appears in `votes`.',
          'Print votes.count("a")', 'print(votes.count("a"))\n',
          setup='votes = ["a", "b", "a", "a"]\n', include='.count(', hint='votes.count("a")'),
     task('Index of a value', 'Print the index of `"b"` in `votes`.',
          'Print votes.index("b")', 'print(votes.index("b"))\n',
          setup='votes = ["a", "b", "a", "a"]\n', include='.index(', hint='votes.index("b")'),
    ]),
   ('modifying-lists', 'Modifying lists',
    '# Changing a list\n\nLists are mutable — insert, remove, and reorder in place.',
    '`sort()` mutates and returns None; `sorted()` returns a new list.',
    [
     task('Insert at a position', 'Insert `"coffee"` at index 1 of `plan`, then print it.',
          'Insert "coffee" at index 1, then print plan', 'plan.insert(1, "coffee")\nprint(plan)\n',
          setup='plan = ["wake", "work", "sleep"]\n', include='.insert(', hint='plan.insert(1, "coffee")'),
     task('Remove by value', 'Remove `20` from `nums`, then print the list.',
          'Remove 20 from nums, then print nums', 'nums.remove(20)\nprint(nums)\n',
          setup='nums = [10, 20, 30]\n', include='.remove(', hint='nums.remove(20)'),
     task('Pop the last item', 'Pop the last item off `stack` and print what was popped.',
          'Print stack.pop()', 'print(stack.pop())\n',
          setup='stack = [1, 2, 3]\n', include='.pop(', hint='stack.pop() removes and returns the last item.'),
     task('Sort in place', 'Sort `data` in place, then print it.',
          'Sort data, then print data', 'data.sort()\nprint(data)\n',
          setup='data = [3, 1, 2]\n', include='.sort(', hint='data.sort() reorders the list itself.'),
     task('Sorted copy', 'Print a sorted copy of `data` (leave `data` unchanged) using `sorted()`.',
          'Print sorted(data)', 'print(sorted(data))\n',
          setup='data = [3, 1, 2]\n', include='sorted(', hint='sorted(data) returns a new list.'),
     task('Reverse in place', 'Reverse `steps` in place, then print it.',
          'Reverse steps, then print steps', 'steps.reverse()\nprint(steps)\n',
          setup='steps = [1, 2, 3]\n', include='.reverse(', hint='steps.reverse()'),
     task('Extend with another list', 'Extend `a` with the items of `b`, then print `a`.',
          'Extend a with b, then print a', 'a.extend(b)\nprint(a)\n',
          setup='a = [1, 2]\nb = [3, 4]\n', include='.extend(', hint='a.extend(b) appends each item of b.'),
     task('Sum a list', 'Print the total of `nums` with `sum()`.',
          'Print sum(nums)', 'print(sum(nums))\n',
          setup='nums = [10, 20, 30]\n', include='sum(', hint='sum(nums)'),
    ]),
   ('iterating-lists', 'Iterating and building',
    '# Looping over lists\n\nComprehensions build a new list from an old one in one line.',
    'A list comprehension `[expr for x in xs]` replaces a build-up loop.',
    [
     task('Loop and print', 'Loop over `items` and print each one on its own line.',
          'For each x in items: print(x)', 'for x in items:\n    print(x)\n',
          setup='items = ["a", "b", "c"]\n', include='for ', hint='for x in items:'),
     task('Enumerate', 'Loop with `enumerate` and print the index and value, e.g. `0 Mo`.',
          'For i, name in enumerate(people): print(i, name)', 'for i, name in enumerate(people):\n    print(i, name)\n',
          setup='people = ["Mo", "Jo"]\n', include='enumerate(', hint='enumerate gives (index, value).'),
     task('List comprehension', 'Build a list of each number in `nums` squared, and print it.',
          'Print [n * n for n in nums]', 'print([n * n for n in nums])\n',
          setup='nums = [1, 2, 3, 4]\n', include='for ', hint='[n * n for n in nums]'),
     task('Filter with a comprehension', 'Print a list of only the even numbers in `nums`.',
          'Print [n for n in nums if n % 2 == 0]', 'print([n for n in nums if n % 2 == 0])\n',
          setup='nums = [1, 2, 3, 4, 5, 6]\n', include='if ', hint='[n for n in nums if n % 2 == 0]'),
     task('Largest item', 'Print the largest value in `nums` with `max()`.',
          'Print max(nums)', 'print(max(nums))\n',
          setup='nums = [4, 9, 1, 7]\n', include='max(', hint='max(nums)'),
     task('Smallest item', 'Print the smallest value in `nums` with `min()`.',
          'Print min(nums)', 'print(min(nums))\n',
          setup='nums = [4, 9, 1, 7]\n', include='min(', hint='min(nums)'),
     task('Sort descending', 'Print `nums` sorted from largest to smallest using `reverse=True`.',
          'Print sorted(nums, reverse=True)', 'print(sorted(nums, reverse=True))\n',
          setup='nums = [4, 9, 1, 7]\n', include='reverse=True', hint='sorted(nums, reverse=True)'),
     task('Join a list of strings', 'Join `words` into one string separated by spaces and print it.',
          'Print " ".join(words)', 'print(" ".join(words))\n',
          setup='words = ["python", "is", "fun"]\n', include='.join(', hint='" ".join(words)'),
    ]),
  ]),

 # ========================= MODULE 3: DICTIONARIES =========================
 ('dicts', 'Module 3: Dictionaries',
  'Key-value lookups. Dicts model anything with named fields — a user, a config, a tally.',
  '''# 🗂️ Dictionaries — Quick Reference

```python
d[key], d.get(key, default), key in d
d[k] = v, d.update(other), d.pop(k), del d[k]
d.setdefault(k, 0)
d.keys(), d.values(), d.items()
sum(d.values()), {k: expr for ...}
```''',
  [
   ('creating-dicts', 'Creating and accessing',
    '# Dictionaries\n\nLook up values by key instead of by position.',
    'Use `get(key, default)` to avoid a KeyError.',
    [
     task('Read by key', 'Print the value of the `"name"` key in `user`.',
          'Print user["name"]', 'print(user["name"])\n',
          setup='user = {"name": "Ada", "age": 36}\n', include='user[', hint='user["name"]'),
     task('Safe lookup with get', 'Print `user.get("age", "unknown")` — the default is used if the key is missing.',
          'Print user.get("age", "unknown")', 'print(user.get("age", "unknown"))\n',
          setup='user = {"name": "Ada"}\n', include='.get(', hint='get returns the default when the key is absent.'),
     task('Key exists?', 'Print whether `"debug"` is a key in `config`.',
          'Print "debug" in config', 'print("debug" in config)\n',
          setup='config = {"debug": True}\n', include=' in ', hint='"debug" in config'),
     task('Number of keys', 'Print how many keys are in `prices`.',
          'Print len(prices)', 'print(len(prices))\n',
          setup='prices = {"tea": 2, "coffee": 3}\n', include='len', hint='len(prices)'),
     task('All keys', 'Print a list of the keys in `inv`.',
          'Print list(inv.keys())', 'print(list(inv.keys()))\n',
          setup='inv = {"apple": 3, "pear": 5}\n', include='.keys(', hint='list(inv.keys())'),
     task('All values', 'Print a list of the values in `inv`.',
          'Print list(inv.values())', 'print(list(inv.values()))\n',
          setup='inv = {"apple": 3, "pear": 5}\n', include='.values(', hint='list(inv.values())'),
     task('Nested access', 'Print the value at `data["a"]["b"]`.',
          'Print data["a"]["b"]', 'print(data["a"]["b"])\n',
          setup='data = {"a": {"b": 9}}\n', include='["b"]', hint='Chain the keys: data["a"]["b"].'),
     task('Use a value in a calc', 'Print `item["price"]` multiplied by `item["qty"]`.',
          'Print item["price"] * item["qty"]', 'print(item["price"] * item["qty"])\n',
          setup='item = {"price": 4, "qty": 3}\n', include='item[', hint='item["price"] * item["qty"]'),
    ]),
   ('modifying-dicts', 'Modifying dictionaries',
    '# Updating a dict\n\nAssign to add or overwrite; a few methods cover the rest.',
    'Assigning a new key inserts it; an existing key overwrites it.',
    [
     task('Add a key', 'Add the key `"jo"` with value `5` to `scores`, then print the dict.',
          'Set scores["jo"] = 5, then print scores', 'scores["jo"] = 5\nprint(scores)\n',
          setup='scores = {"sam": 1}\n', include='scores[', hint='scores["jo"] = 5'),
     task('Overwrite a key', 'Change `scores["sam"]` to `2`, then print the dict.',
          'Set scores["sam"] = 2, then print scores', 'scores["sam"] = 2\nprint(scores)\n',
          setup='scores = {"sam": 1}\n', include='scores[', hint='scores["sam"] = 2'),
     task('Merge with update', 'Merge `{"b": 2}` into `base` with `update`, then print it.',
          'base.update({"b": 2}), then print base', 'base.update({"b": 2})\nprint(base)\n',
          setup='base = {"a": 1}\n', include='.update(', hint='base.update({"b": 2})'),
     task('Remove with pop', 'Pop the `"age"` key from `user` and print the popped value.',
          'Print user.pop("age")', 'print(user.pop("age"))\n',
          setup='user = {"name": "Ada", "age": 36}\n', include='.pop(', hint='user.pop("age") removes and returns the value.'),
     task('Delete a key', 'Delete the `"y"` key from `d` with `del`, then print the dict.',
          'del d["y"], then print d', 'del d["y"]\nprint(d)\n',
          setup='d = {"x": 1, "y": 2}\n', include='del ', hint='del d["y"]'),
     task('Get-or-insert', 'Use `setdefault("a", 0)` then add 1 to `counts["a"]`, and print the dict.',
          'counts.setdefault("a", 0); counts["a"] += 1; print counts', 'counts.setdefault("a", 0)\ncounts["a"] += 1\nprint(counts)\n',
          setup='counts = {}\n', include='.setdefault(', hint='setdefault inserts the default only if the key is new.'),
     task('Build in a loop', 'Build a dict mapping each name in `names` to its length, and print it.',
          'For each name: lengths[name] = len(name); then print lengths', 'lengths = {}\nfor name in names:\n    lengths[name] = len(name)\nprint(lengths)\n',
          setup='names = ["Mo", "Ada"]\n', include='len(', hint='lengths[name] = len(name)'),
     task('Dict comprehension', 'Build `{n: n*n for n in nums}` and print it.',
          'Print {n: n * n for n in nums}', 'print({n: n * n for n in nums})\n',
          setup='nums = [1, 2, 3]\n', include='for ', hint='{n: n * n for n in nums}'),
    ]),
   ('iterating-dicts', 'Iterating dictionaries',
    '# Looping over a dict\n\nIterate keys, values, or both.',
    '`for k, v in d.items()` gives the key and value together.',
    [
     task('Loop keys', 'Loop over `prices` and print each key on its own line.',
          'For k in prices: print(k)', 'for k in prices:\n    print(k)\n',
          setup='prices = {"tea": 2, "coffee": 3}\n', include='for ', hint='Looping a dict directly gives its keys.'),
     task('Loop items', 'Loop `for name, cost in prices.items()` and print `name cost`.',
          'For name, cost in prices.items(): print(name, cost)', 'for name, cost in prices.items():\n    print(name, cost)\n',
          setup='prices = {"tea": 2, "coffee": 3}\n', include='.items(', hint='.items() yields (key, value) pairs.'),
     task('Sum the values', 'Print the total of all values in `cart`.',
          'Print sum(cart.values())', 'print(sum(cart.values()))\n',
          setup='cart = {"a": 10, "b": 25}\n', include='.values(', hint='sum(cart.values())'),
     task('Largest value', 'Print the maximum of `scores`\' values.',
          'Print max(scores.values())', 'print(max(scores.values()))\n',
          setup='scores = {"a": 4, "b": 9, "c": 1}\n', include='.values(', hint='max(scores.values())'),
     task('Key with the largest value', 'Print the key with the highest value using `max(scores, key=scores.get)`.',
          'Print max(scores, key=scores.get)', 'print(max(scores, key=scores.get))\n',
          setup='scores = {"a": 4, "b": 9, "c": 1}\n', include='key=scores.get', hint='max(scores, key=scores.get)'),
     task('Sorted items', 'Print `inv`\'s items sorted, as a list of pairs.',
          'Print sorted(inv.items())', 'print(sorted(inv.items()))\n',
          setup='inv = {"pear": 5, "apple": 3}\n', include='.items(', hint='sorted(inv.items())'),
     task('Values to a list', 'Print the values of `inv` as a list.',
          'Print list(inv.values())', 'print(list(inv.values()))\n',
          setup='inv = {"apple": 3, "pear": 5}\n', include='.values(', hint='list(inv.values())'),
     task('Tally with a dict', 'Count each letter in `letters` into a dict and print it.',
          'Tally each letter into counts, then print counts', 'counts = {}\nfor c in letters:\n    counts[c] = counts.get(c, 0) + 1\nprint(counts)\n',
          setup='letters = ["a", "b", "a", "a"]\n', include='.get(', hint='counts[c] = counts.get(c, 0) + 1'),
    ]),
  ]),

 # ========================= MODULE 4: NUMBERS & MATH =========================
 ('numbers', 'Module 4: Numbers and math',
  'Operators, the number-crunching built-ins, and the math module.',
  '''# 🔢 Numbers & Math — Quick Reference

```python
+ - * /  //  %  **
int(x), float(x), round(x, 2), abs(x)
min(xs), max(xs), sum(xs), pow(a, b), divmod(a, b)
import math
math.sqrt(x), math.floor(x), math.ceil(x), math.pi
```''',
  [
   ('arithmetic', 'Arithmetic operators',
    '# Numbers\n\nThe everyday operators. `/` gives a float; `//` floor-divides.',
    'Type the calculation as code — don\'t print the answer directly.',
    [
     task('Add', 'Print the result of `45 + 27`.',
          'Print 45 + 27', 'print(45 + 27)\n', include='+', hint='print(45 + 27)'),
     task('Subtract', 'Print the result of `100 - 37`.',
          'Print 100 - 37', 'print(100 - 37)\n', include='-', hint='print(100 - 37)'),
     task('Multiply', 'Print the result of `12 * 8`.',
          'Print 12 * 8', 'print(12 * 8)\n', include='*', hint='print(12 * 8)'),
     task('Divide', 'Print the result of `9 / 4` (a float).',
          'Print 9 / 4', 'print(9 / 4)\n', include='/', hint='print(9 / 4)'),
     task('Floor divide', 'Print `17 // 5` — whole groups only.',
          'Print 17 // 5', 'print(17 // 5)\n', include='//', hint='// drops the fractional part.'),
     task('Remainder', 'Print `17 % 5` — the remainder.',
          'Print 17 % 5', 'print(17 % 5)\n', include='%', hint='% gives what is left over.'),
     task('Power', 'Print `2 ** 10`.',
          'Print 2 ** 10', 'print(2 ** 10)\n', include='**', hint='** raises to a power.'),
     task('Order of operations', 'Print `(2 + 3) * 4` — use parentheses so the addition happens first.',
          'Print (2 + 3) * 4', 'print((2 + 3) * 4)\n', include='(2 + 3)', hint='Parentheses force the + before the *.'),
    ]),
   ('converting-numbers', 'Converting and rounding',
    '# Converting numbers\n\nParse text into numbers and round results.',
    '`round(x, n)` rounds to n decimal places.',
    [
     task('Text to int', 'Use `int()` to convert `"42"` and print double it.',
          'Print int("42") * 2', 'print(int("42") * 2)\n', include='int(', hint='int("42") is the number 42.'),
     task('Text to float', 'Use `float()` to convert `"3.14"` and print it.',
          'Print float("3.14")', 'print(float("3.14"))\n', include='float(', hint='float("3.14")'),
     task('Round to whole', 'Print `round(3.7)`.',
          'Print round(3.7)', 'print(round(3.7))\n', include='round(', hint='round(3.7) -> 4'),
     task('Round to 2 decimals', 'Print `round(3.14159, 2)`.',
          'Print round(3.14159, 2)', 'print(round(3.14159, 2))\n', include='round(', hint='round(3.14159, 2)'),
     task('Absolute value', 'Print the absolute value of `-8`.',
          'Print abs(-8)', 'print(abs(-8))\n', include='abs(', hint='abs(-8) -> 8'),
     task('Number to string', 'Use `str()` so you can print `"Score: " + str(score)`.',
          'Print "Score: " + str(score)', 'print("Score: " + str(score))\n',
          setup='score = 99\n', include='str(', hint='Concatenation needs a string: str(score).'),
     task('Truncate via int', 'Print `int(5.9)` — converting a float to int chops the decimals.',
          'Print int(5.9)', 'print(int(5.9))\n', include='int(', hint='int(5.9) -> 5'),
     task('Divide and remainder at once', 'Print `divmod(17, 5)` — the quotient and remainder as a pair.',
          'Print divmod(17, 5)', 'print(divmod(17, 5))\n', include='divmod(', hint='divmod(17, 5) -> (3, 2)'),
    ]),
   ('math-builtins', 'Built-ins and the math module',
    '# Number tools\n\nThese summarise collections of numbers or unlock advanced maths.',
    'You must `import math` before using `math.sqrt`, `math.pi`, etc.',
    [
     task('Smallest', 'Print the smallest number in `nums`.',
          'Print min(nums)', 'print(min(nums))\n',
          setup='nums = [14, 9, 21, 17]\n', include='min(', hint='min(nums)'),
     task('Largest', 'Print the largest number in `nums`.',
          'Print max(nums)', 'print(max(nums))\n',
          setup='nums = [14, 9, 21, 17]\n', include='max(', hint='max(nums)'),
     task('Total', 'Print the sum of `nums`.',
          'Print sum(nums)', 'print(sum(nums))\n',
          setup='nums = [14, 9, 21, 17]\n', include='sum(', hint='sum(nums)'),
     task('Power with pow', 'Print `pow(2, 8)`.',
          'Print pow(2, 8)', 'print(pow(2, 8))\n', include='pow(', hint='pow(2, 8) is 2 ** 8.'),
     task('Square root', 'Import math and print the square root of 144.',
          'Print math.sqrt(144)', 'import math\nprint(math.sqrt(144))\n', include='math.sqrt', hint='Remember import math at the top.'),
     task('Round down', 'Import math and print `math.floor(4.7)`.',
          'Print math.floor(4.7)', 'import math\nprint(math.floor(4.7))\n', include='math.floor', hint='floor always rounds down.'),
     task('Round up', 'Import math and print `math.ceil(4.1)`.',
          'Print math.ceil(4.1)', 'import math\nprint(math.ceil(4.1))\n', include='math.ceil', hint='ceil always rounds up.'),
     task('Circle area', 'Import math and print the area of a circle with radius `r`, rounded to 2 decimals.',
          'Print round(math.pi * r ** 2, 2)', 'import math\nprint(round(math.pi * r ** 2, 2))\n',
          setup='r = 2\n', include='math.pi', hint='area = math.pi * r ** 2'),
    ]),
  ]),

 # ========================= MODULE 5: SETS & TUPLES =========================
 ('sets-and-tuples', 'Module 5: Sets and tuples',
  'Sets for uniqueness and fast membership; tuples for fixed, unchangeable records.',
  '''# 🎯 Sets & Tuples — Quick Reference

```python
set(list), s.add(x), x in s, s.discard(x)
a | b, a & b, a - b, a ^ b, a <= b
(1, 2), t[0], x, y = t, a, b = b, a
def f(): return lo, hi
```''',
  [
   ('sets-basics', 'Sets: unique values',
    '# Sets\n\nAn unordered collection of **unique** items. We print sorted because sets have no fixed order.',
    '`set(my_list)` is the idiomatic way to drop duplicates.',
    [
     task('Dedup a list', 'Turn `tags` into a set to drop duplicates, then print it sorted.',
          'Print sorted(set(tags))', 'print(sorted(set(tags)))\n',
          setup='tags = ["a", "b", "a", "c", "b"]\n', include='set(', hint='sorted(set(tags))'),
     task('Add to a set', 'Add `3` to `s`, then print it sorted.',
          's.add(3), then print sorted(s)', 's.add(3)\nprint(sorted(s))\n',
          setup='s = {1, 2}\n', include='.add(', hint='s.add(3)'),
     task('Membership', 'Print whether `"admin"` is in the set `allowed`.',
          'Print "admin" in allowed', 'print("admin" in allowed)\n',
          setup='allowed = {"admin", "editor"}\n', include=' in ', hint='"admin" in allowed'),
     task('Count unique', 'Print how many unique values are in `nums` using a set.',
          'Print len(set(nums))', 'print(len(set(nums)))\n',
          setup='nums = [1, 2, 2, 3, 3, 3]\n', include='set(', hint='len(set(nums))'),
     task('Discard a value', 'Discard `2` from `s`, then print it sorted.',
          's.discard(2), then print sorted(s)', 's.discard(2)\nprint(sorted(s))\n',
          setup='s = {1, 2, 3}\n', include='.discard(', hint='discard removes without erroring if absent.'),
     task('Union', 'Print the sorted union of sets `a` and `b` using `|`.',
          'Print sorted(a | b)', 'print(sorted(a | b))\n',
          setup='a = {1, 2, 3}\nb = {3, 4}\n', include='|', hint='a | b is everything in either set.'),
     task('Intersection', 'Print the sorted intersection of `a` and `b` using `&`.',
          'Print sorted(a & b)', 'print(sorted(a & b))\n',
          setup='a = {1, 2, 3}\nb = {2, 3, 4}\n', include='&', hint='a & b is only the shared items.'),
     task('Difference', 'Print the sorted difference `a - b`.',
          'Print sorted(a - b)', 'print(sorted(a - b))\n',
          setup='a = {1, 2, 3}\nb = {3}\n', include='-', hint='a - b is items in a but not b.'),
    ]),
   ('set-operations', 'More set operations',
    '# Comparing sets\n\nSets answer "shared, combined, different, contained" questions cleanly.',
    '`^` is symmetric difference; `<=` tests subset.',
    [
     task('Symmetric difference', 'Print the sorted symmetric difference `a ^ b` (items in exactly one set).',
          'Print sorted(a ^ b)', 'print(sorted(a ^ b))\n',
          setup='a = {1, 2}\nb = {2, 3}\n', include='^', hint='a ^ b: in one set but not both.'),
     task('Subset test', 'Print whether `a` is a subset of `b` using `<=`.',
          'Print a <= b', 'print(a <= b)\n',
          setup='a = {1, 2}\nb = {1, 2, 3}\n', include='<=', hint='a <= b is True if every item of a is in b.'),
     task('Superset test', 'Print whether `b` is a superset of `a` using `>=`.',
          'Print b >= a', 'print(b >= a)\n',
          setup='a = {1, 2}\nb = {1, 2, 3}\n', include='>=', hint='b >= a'),
     task('Disjoint?', 'Print whether `a` and `b` share nothing using `isdisjoint`.',
          'Print a.isdisjoint(b)', 'print(a.isdisjoint(b))\n',
          setup='a = {1, 2}\nb = {3, 4}\n', include='.isdisjoint(', hint='isdisjoint is True when there is no overlap.'),
     task('Update with union', 'Update `a` in place with `b` using `|=`, then print it sorted.',
          'a |= b, then print sorted(a)', 'a |= b\nprint(sorted(a))\n',
          setup='a = {1, 2}\nb = {2, 3}\n', include='|=', hint='a |= b adds all of b into a.'),
     task('Set from a string', 'Print the sorted set of unique characters in `word`.',
          'Print sorted(set(word))', 'print(sorted(set(word)))\n',
          setup='word = "mississippi"\n', include='set(', hint='set(word) gives unique letters.'),
     task('Common to both lists', 'Print the sorted values present in both `x` and `y` using sets.',
          'Print sorted(set(x) & set(y))', 'print(sorted(set(x) & set(y)))\n',
          setup='x = [1, 2, 3]\ny = [2, 3, 4]\n', include='&', hint='set(x) & set(y)'),
     task('Only in the first list', 'Print the sorted values in `x` but not in `y` using sets.',
          'Print sorted(set(x) - set(y))', 'print(sorted(set(x) - set(y)))\n',
          setup='x = [1, 2, 3]\ny = [2, 3, 4]\n', include='-', hint='set(x) - set(y)'),
    ]),
   ('tuples', 'Tuples: fixed records',
    '# Tuples\n\nLike a list, but **immutable**. Great for fixed records and returning several values.',
    'Tuples can be unpacked into several variables at once.',
    [
     task('Create and index', 'Print the first item (index 0) of the tuple `point`.',
          'Print point[0]', 'print(point[0])\n',
          setup='point = (3, 4)\n', include='point[', hint='point[0]'),
     task('Last item', 'Print the last item of `rgb` using a negative index.',
          'Print rgb[-1]', 'print(rgb[-1])\n',
          setup='rgb = (255, 128, 0)\n', include='[-1]', hint='rgb[-1]'),
     task('Unpack a tuple', 'Unpack `pair` into `x` and `y`, then print `x` then `y`.',
          'x, y = pair; print(x); print(y)', 'x, y = pair\nprint(x)\nprint(y)\n',
          setup='pair = (10, 20)\n', include='x, y =', hint='x, y = pair'),
     task('Swap two variables', 'Swap `a` and `b` using tuple assignment, then print `a` and `b`.',
          'a, b = b, a; then print a, b', 'a, b = b, a\nprint(a, b)\n',
          setup='a = 1\nb = 2\n', include='a, b = b, a', hint='a, b = b, a'),
     task('Length of a tuple', 'Print how many items are in `t`.',
          'Print len(t)', 'print(len(t))\n',
          setup='t = (1, 2, 3, 4)\n', include='len(', hint='len(t)'),
     task('Return multiple values', 'Define `min_max(xs)` returning `min(xs), max(xs)`; call it on `data`, unpack, and print `lo` then `hi`.',
          'Define min_max, unpack lo, hi, print each', 'def min_max(xs):\n    return min(xs), max(xs)\nlo, hi = min_max(data)\nprint(lo)\nprint(hi)\n',
          setup='data = [4, 9, 1]\n', include='return min(xs), max(xs)', hint='return min(xs), max(xs)'),
     task('Count in a tuple', 'Print how many times `1` appears in the tuple `bits`.',
          'Print bits.count(1)', 'print(bits.count(1))\n',
          setup='bits = (1, 0, 1, 1, 0)\n', include='.count(', hint='bits.count(1)'),
     task('Loop tuple pairs', 'Loop over `pairs` (a list of tuples) and print each `name` and `age`.',
          'For name, age in pairs: print(name, age)', 'for name, age in pairs:\n    print(name, age)\n',
          setup='pairs = [("Mo", 30), ("Jo", 25)]\n', include='for ', hint='for name, age in pairs:'),
    ]),
  ]),

 # ========================= MODULE 6: BUILT-IN FUNCTIONS =========================
 ('builtins', 'Module 6: Essential built-in functions',
  'The always-available functions that make loops shorter and data transforms cleaner.',
  '''# 🛠️ Built-ins — Quick Reference

```python
len(x), range(a, b), enumerate(xs), zip(a, b)
sum, min, max, sorted(xs, key=...), reversed(xs)
map(fn, xs), filter(fn, xs), any(xs), all(xs)
```''',
  [
   ('looping-helpers', 'Looping helpers',
    '# Built-ins for loops\n\n`range`, `enumerate`, and `zip` remove manual index bookkeeping.',
    '`zip` pairs two sequences position-by-position.',
    [
     task('Range as a list', 'Print `list(range(1, 6))`.',
          'Print list(range(1, 6))', 'print(list(range(1, 6)))\n', include='range(', hint='range(1, 6) is 1..5.'),
     task('Sum a range', 'Print the sum of the numbers 1 to 10 using `range`.',
          'Print sum(range(1, 11))', 'print(sum(range(1, 11)))\n', include='range(', hint='sum(range(1, 11))'),
     task('Enumerate from 1', 'Loop `enumerate(items, start=1)` and print `index value`.',
          'For i, x in enumerate(items, start=1): print(i, x)', 'for i, x in enumerate(items, start=1):\n    print(i, x)\n',
          setup='items = ["a", "b", "c"]\n', include='start=1', hint='enumerate(items, start=1)'),
     task('Zip two lists', 'Loop `zip(names, ages)` and print each `name age`.',
          'For name, age in zip(names, ages): print(name, age)', 'for name, age in zip(names, ages):\n    print(name, age)\n',
          setup='names = ["Mo", "Jo"]\nages = [30, 25]\n', include='zip(', hint='zip pairs the lists by position.'),
     task('Zip into a dict', 'Build a dict from `keys` and `vals` with `dict(zip(...))` and print it.',
          'Print dict(zip(keys, vals))', 'print(dict(zip(keys, vals)))\n',
          setup='keys = ["a", "b"]\nvals = [1, 2]\n', include='zip(', hint='dict(zip(keys, vals))'),
     task('Reversed list', 'Print `list(reversed(nums))`.',
          'Print list(reversed(nums))', 'print(list(reversed(nums)))\n',
          setup='nums = [1, 2, 3]\n', include='reversed(', hint='reversed gives a backwards iterator.'),
     task('Sorted by key', 'Print `words` sorted by length using `key=len`.',
          'Print sorted(words, key=len)', 'print(sorted(words, key=len))\n',
          setup='words = ["pear", "fig", "apple"]\n', include='key=len', hint='sorted(words, key=len)'),
     task('Length again', 'Print the length of the range `range(0, 100, 5)`.',
          'Print len(range(0, 100, 5))', 'print(len(range(0, 100, 5)))\n', include='len(', hint='len works on a range too.'),
    ]),
   ('map-filter', 'Transforming with map and filter',
    '# map and filter\n\nApply a function to every item, or keep only matching items.',
    'Wrap `map`/`filter` in `list()` to see the result.',
    [
     task('Map to strings', 'Use `map(str, nums)` and print the result as a list.',
          'Print list(map(str, nums))', 'print(list(map(str, nums)))\n',
          setup='nums = [1, 2, 3]\n', include='map(', hint='list(map(str, nums))'),
     task('Map with a lambda', 'Print each number in `nums` doubled using `map` and a lambda.',
          'Print list(map(lambda n: n * 2, nums))', 'print(list(map(lambda n: n * 2, nums)))\n',
          setup='nums = [1, 2, 3]\n', include='map(', hint='map(lambda n: n * 2, nums)'),
     task('Filter evens', 'Print only the even numbers in `nums` using `filter`.',
          'Print list(filter(lambda n: n % 2 == 0, nums))', 'print(list(filter(lambda n: n % 2 == 0, nums)))\n',
          setup='nums = [1, 2, 3, 4, 5, 6]\n', include='filter(', hint='filter keeps items where the function is True.'),
     task('Filter truthy', 'Print only the non-empty strings in `parts` using `filter(None, ...)`.',
          'Print list(filter(None, parts))', 'print(list(filter(None, parts)))\n',
          setup='parts = ["a", "", "b", "", "c"]\n', include='filter(None', hint='filter(None, parts) drops falsy items.'),
     task('Sum of mapped values', 'Print the sum of each number in `nums` squared, using `map`.',
          'Print sum(map(lambda n: n * n, nums))', 'print(sum(map(lambda n: n * n, nums)))\n',
          setup='nums = [1, 2, 3, 4]\n', include='map(', hint='sum(map(lambda n: n * n, nums))'),
     task('Sorted with key=str', 'Print `nums` sorted as if they were strings, using `key=str`.',
          'Print sorted(nums, key=str)', 'print(sorted(nums, key=str))\n',
          setup='nums = [10, 2, 33, 4]\n', include='key=str', hint='key=str sorts lexicographically.'),
     task('Max by key', 'Print the longest word in `words` using `max(words, key=len)`.',
          'Print max(words, key=len)', 'print(max(words, key=len))\n',
          setup='words = ["pear", "fig", "apple"]\n', include='key=len', hint='max(words, key=len)'),
     task('Min by key', 'Print the shortest word in `words` using `min(words, key=len)`.',
          'Print min(words, key=len)', 'print(min(words, key=len))\n',
          setup='words = ["pear", "fig", "apple"]\n', include='key=len', hint='min(words, key=len)'),
    ]),
   ('testing-values', 'Testing and combining',
    '# any, all, and friends\n\nAnswer yes/no questions over a whole collection.',
    '`any` is True if at least one item is truthy; `all` needs every item truthy.',
    [
     task('any()', 'Print whether any value in `flags` is true.',
          'Print any(flags)', 'print(any(flags))\n',
          setup='flags = [False, False, True]\n', include='any(', hint='any(flags)'),
     task('all()', 'Print whether all values in `checks` are true.',
          'Print all(checks)', 'print(all(checks))\n',
          setup='checks = [True, True, False]\n', include='all(', hint='all(checks)'),
     task('any with a condition', 'Print whether any number in `nums` is greater than 100.',
          'Print any(n > 100 for n in nums)', 'print(any(n > 100 for n in nums))\n',
          setup='nums = [4, 9, 150, 7]\n', include='any(', hint='any(n > 100 for n in nums)'),
     task('all with a condition', 'Print whether every number in `nums` is even.',
          'Print all(n % 2 == 0 for n in nums)', 'print(all(n % 2 == 0 for n in nums))\n',
          setup='nums = [2, 4, 6, 8]\n', include='all(', hint='all(n % 2 == 0 for n in nums)'),
     task('Sum a comprehension', 'Print the sum of the squares of `nums` using a generator expression.',
          'Print sum(n * n for n in nums)', 'print(sum(n * n for n in nums))\n',
          setup='nums = [1, 2, 3, 4]\n', include='sum(', hint='sum(n * n for n in nums)'),
     task('Count matches', 'Print how many numbers in `nums` are even, using `sum` over a condition.',
          'Print sum(1 for n in nums if n % 2 == 0)', 'print(sum(1 for n in nums if n % 2 == 0))\n',
          setup='nums = [1, 2, 3, 4, 5, 6]\n', include='if ', hint='sum(1 for n in nums if n % 2 == 0)'),
     task('Sorted descending', 'Print `nums` sorted from high to low.',
          'Print sorted(nums, reverse=True)', 'print(sorted(nums, reverse=True))\n',
          setup='nums = [4, 9, 1, 7]\n', include='reverse=True', hint='sorted(nums, reverse=True)'),
     task('Combine with zip and sum', 'Given `a` and `b`, print a list of their position-wise sums using `zip`.',
          'Print [x + y for x, y in zip(a, b)]', 'print([x + y for x, y in zip(a, b)])\n',
          setup='a = [1, 2, 3]\nb = [10, 20, 30]\n', include='zip(', hint='[x + y for x, y in zip(a, b)]'),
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
                s = dict(s)
                s['sortOrder'] = s_idx + 1
                out_steps.append(s)
            out_lessons.append({'slug': l_slug, 'title': l_title, 'content': l_content,
                               'starterCode': None, 'sortOrder': l_idx + 1,
                               'coachTip': coach, 'steps': out_steps})
        modules.append({'slug': m_slug, 'title': m_title, 'description': m_desc,
                       'sortOrder': m_idx + 1, 'quickReference': quickref,
                       'challenges': [], 'lessons': out_lessons})
    return {
        'slug': 'python-common-functions',
        'title': 'Python: Common Functions',
        'description': ('A practical tour of the Python functions you use every day — for '
                        'strings, lists, dictionaries, numbers, sets, tuples, and the '
                        'essential built-ins. Every step is a hands-on task: read the goal, '
                        'write the code, run it.'),
        'language': 'python', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 5, 'minAge': 14, 'difficulty': 'BEGINNER', 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'python-common-functions.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_check = sum(1 for m in course['modules'] for l in m['lessons'] for s in l['steps'] if s['codeCheck'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} task-steps ({n_check} with codeCheck).")
