#!/usr/bin/env python3
"""
Build one function-style challenge per module, for every course, and inject it into
the module's `challenges` array (replacing any existing challenge). Each challenge's
test-case `expected` values are computed by EXECUTING a reference solution in the
module's language (Python/Node/PHP), so they can never be wrong: a broken reference
solution fails the build.

Challenge format matches the current runner (FunctionRunner.ts / ChallengeWorkspace):
the learner implements `functionName`, which is called with each test case's `args`
and its return value is deep-compared to `expected`.

Run:  python3 wp/scripts/build-module-challenges.py
"""
import json, subprocess, sys, os, tempfile

COURSES_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity', 'seeds', 'courses'))

LANG_LABEL = {'python': 'Python', 'javascript': 'JavaScript', 'php': 'PHP'}

def lang_of(course_slug: str) -> str:
    if course_slug.startswith('python'): return 'python'
    if course_slug.startswith('js'): return 'javascript'
    return 'php'

# ─── Per-language "call the function and JSON-encode its return" runners ──────
def run_value(lang: str, solution: str, fn: str, args: list):
    args_json = json.dumps(args)
    if lang == 'python':
        src = (solution + "\nimport json, sys\n_a = json.loads(sys.stdin.read())\n"
               f"sys.stdout.write(json.dumps({fn}(*_a)))\n")
        cmd = [sys.executable, '-c', src]
        p = subprocess.run(cmd, input=args_json, capture_output=True, text=True)
    elif lang == 'javascript':
        src = (solution + "\nconst _a = JSON.parse(require('fs').readFileSync(0, 'utf8'));\n"
               f"process.stdout.write(JSON.stringify({fn}(..._a)));\n")
        fd, path = tempfile.mkstemp(suffix='.cjs')
        with os.fdopen(fd, 'w') as fh: fh.write(src)
        try:
            p = subprocess.run(['node', path], input=args_json, capture_output=True, text=True)
        finally:
            os.unlink(path)
    else:  # php
        src = ("<?php\n" + solution + "\n$_a = json_decode(file_get_contents('php://stdin'), true);\n"
               f"echo json_encode(call_user_func_array('{fn}', $_a));\n")
        fd, path = tempfile.mkstemp(suffix='.php')
        with os.fdopen(fd, 'w') as fh: fh.write(src)
        try:
            p = subprocess.run(['php', path], input=args_json, capture_output=True, text=True)
        finally:
            os.unlink(path)
    if p.returncode != 0 or (lang == 'php' and p.stderr.strip()):
        raise SystemExit(f'[{lang}] {fn} failed on args={args!r}:\n{p.stderr}')
    try:
        return json.loads(p.stdout)
    except json.JSONDecodeError:
        raise SystemExit(f'[{lang}] {fn} produced non-JSON output: {p.stdout!r}')

# ─── Challenge registry ──────────────────────────────────────────────────────
# Each entry:
#   targets: list of (course_slug, module_slug)
#   fn, slug, title, topic, difficulty, blurb, test_args
#   impl: { lang: {'starter':..., 'solution':...} }
CHALLENGES = []
def C(*, targets, fn, slug, title, topic, difficulty, blurb, test_args, impl):
    CHALLENGES.append(dict(targets=targets, fn=fn, slug=slug, title=title, topic=topic,
                           difficulty=difficulty, blurb=blurb, test_args=test_args, impl=impl))

def cf(mod_py, mod_js, mod_php):
    return [('python-common-functions', mod_py), ('js-common-functions', mod_js), ('php-common-functions', mod_php)]
def fam(courses, module):
    return [(c, module) for c in courses]
DS  = ['python-data-structures', 'js-data-structures', 'php-data-structures']
OOP = ['python-object-oriented', 'js-object-oriented', 'php-object-oriented']
SORT = ['python-sorting-algorithms', 'js-sorting-algorithms', 'php-sorting-algorithms']
Z2A = ['python-adventures-kids', 'js-zero-to-algorithms', 'php-zero-to-algorithms']

def impl(py_s, py_sol, js_s, js_sol, php_s, php_sol):
    return {'python': {'starter': py_s, 'solution': py_sol},
            'javascript': {'starter': js_s, 'solution': js_sol},
            'php': {'starter': php_s, 'solution': php_sol}}

# ===================== FAMILY: COMMON FUNCTIONS =====================
C(targets=cf('strings', 'strings', 'strings'), fn='acronym', slug='acronym', title='Make an Acronym',
  topic='strings', difficulty='EASY',
  blurb='Return the **acronym** of a phrase: the uppercase first letter of each word, joined together.',
  test_args=[["hyper text markup language"], ["portable document format"],
             ["self contained underwater breathing apparatus"], ["a b c d"], ["solo"]],
  impl=impl(
    'def acronym(s):\n    # Return the uppercase first letter of each word, joined.\n    return ""\n',
    'def acronym(s):\n    return "".join(w[0].upper() for w in s.split())\n',
    'function acronym(s) {\n  // Return the uppercase first letter of each word, joined.\n  return "";\n}\n',
    'function acronym(s) {\n  return s.trim().split(/\\s+/).map(w => w[0].toUpperCase()).join("");\n}\n',
    'function acronym($s) {\n  // Return the uppercase first letter of each word, joined.\n  return "";\n}\n',
    'function acronym($s) {\n  $words = preg_split("/\\s+/", trim($s));\n  return implode("", array_map(fn($w) => strtoupper($w[0]), $words));\n}\n'))

C(targets=cf('lists', 'arrays', 'arrays'), fn='evens', slug='keep-the-evens', title='Keep the Evens',
  topic='lists', difficulty='EASY',
  blurb='Return a new list containing only the **even** numbers from `nums`, in their original order.',
  test_args=[[[1, 2, 3, 4, 5, 6]], [[1, 3, 5]], [[-2, 0, 2, 4]], [[10, 11, 12]], [[8]]],
  impl=impl(
    'def evens(nums):\n    # Return only the even numbers.\n    return []\n',
    'def evens(nums):\n    return [n for n in nums if n % 2 == 0]\n',
    'function evens(nums) {\n  // Return only the even numbers.\n  return [];\n}\n',
    'function evens(nums) {\n  return nums.filter(n => n % 2 === 0);\n}\n',
    'function evens($nums) {\n  // Return only the even numbers.\n  return [];\n}\n',
    'function evens($nums) {\n  return array_values(array_filter($nums, fn($n) => $n % 2 === 0));\n}\n'))

C(targets=cf('dicts', 'objects', 'assoc-arrays'), fn='tally', slug='tally-the-words', title='Tally the Words',
  topic='dictionaries', difficulty='EASY',
  blurb='Count how many times each word appears in `words`. Return a map of word → count.',
  test_args=[[["a", "b", "a"]], [["x"]], [["red", "blue", "red", "red"]], [["one", "two", "two"]], [["go", "go", "stop", "go"]]],
  impl=impl(
    'def tally(words):\n    # Return {word: count}.\n    return {}\n',
    'def tally(words):\n    counts = {}\n    for w in words:\n        counts[w] = counts.get(w, 0) + 1\n    return counts\n',
    'function tally(words) {\n  // Return { word: count }.\n  return {};\n}\n',
    'function tally(words) {\n  const counts = {};\n  for (const w of words) counts[w] = (counts[w] || 0) + 1;\n  return counts;\n}\n',
    'function tally($words) {\n  // Return ["word" => count].\n  return [];\n}\n',
    'function tally($words) {\n  $counts = [];\n  foreach ($words as $w) { $counts[$w] = ($counts[$w] ?? 0) + 1; }\n  return $counts;\n}\n'))

C(targets=cf('numbers', 'numbers', 'numbers'), fn='digitSum', slug='digit-sum', title='Digit Sum',
  topic='numbers', difficulty='EASY',
  blurb='Return the sum of the digits of a non-negative number `n`.',
  test_args=[[123], [49], [1000], [7], [99999]],
  impl=impl(
    'def digitSum(n):\n    # Add up the digits of n.\n    return 0\n',
    'def digitSum(n):\n    return sum(int(c) for c in str(n))\n',
    'function digitSum(n) {\n  // Add up the digits of n.\n  return 0;\n}\n',
    'function digitSum(n) {\n  return String(n).split("").reduce((s, c) => s + Number(c), 0);\n}\n',
    'function digitSum($n) {\n  // Add up the digits of n.\n  return 0;\n}\n',
    'function digitSum($n) {\n  $sum = 0;\n  foreach (str_split((string) $n) as $c) { $sum += (int) $c; }\n  return $sum;\n}\n'))

C(targets=cf('sets-and-tuples', 'sets-and-destructuring', 'sets-and-destructuring'),
  fn='common', slug='common-values', title='Common Values', topic='sets', difficulty='EASY',
  blurb='Return the **sorted** list of values that appear in **both** lists `a` and `b` (no duplicates).',
  test_args=[[[1, 2, 3], [2, 3, 4]], [[1, 2, 3], [4, 5, 6]], [[5, 5, 6], [6, 6, 7]], [[1, 2, 3, 4], [2, 4]], [[10], [10]]],
  impl=impl(
    'def common(a, b):\n    # Return the sorted values found in both lists.\n    return []\n',
    'def common(a, b):\n    return sorted(set(a) & set(b))\n',
    'function common(a, b) {\n  // Return the sorted values found in both arrays.\n  return [];\n}\n',
    'function common(a, b) {\n  const sb = new Set(b);\n  return [...new Set(a)].filter(x => sb.has(x)).sort((x, y) => x - y);\n}\n',
    'function common($a, $b) {\n  // Return the sorted values found in both arrays.\n  return [];\n}\n',
    'function common($a, $b) {\n  $r = array_values(array_unique(array_intersect($a, $b)));\n  sort($r);\n  return $r;\n}\n'))

C(targets=cf('builtins', 'array-methods', 'array-functions'),
  fn='longestWord', slug='longest-word', title='Longest Word', topic='builtins', difficulty='EASY',
  blurb='Return the **longest** word in the list. If several tie, return the first of them.',
  test_args=[[["pear", "fig", "apple"]], [["a", "bb", "ccc"]], [["one", "three", "to"]], [["hello"]], [["cat", "dog", "bird"]]],
  impl=impl(
    'def longestWord(words):\n    # Return the longest word.\n    return ""\n',
    'def longestWord(words):\n    return max(words, key=len)\n',
    'function longestWord(words) {\n  // Return the longest word.\n  return "";\n}\n',
    'function longestWord(words) {\n  return words.reduce((a, b) => (b.length > a.length ? b : a));\n}\n',
    'function longestWord($words) {\n  // Return the longest word.\n  return "";\n}\n',
    'function longestWord($words) {\n  $best = $words[0];\n  foreach ($words as $w) { if (strlen($w) > strlen($best)) $best = $w; }\n  return $best;\n}\n'))

# ===================== FAMILY: SORTING ALGORITHMS =====================
_SORT_TESTS = [[[5, 2, 9, 1, 5, 6]], [[3, 3, 3]], [[42]], [[9, 8, 7, 6, 5, 4, 3, 2, 1]], [[-3, 10, -1, 0, 4]]]
def _sort_impl(asc=True):
    if asc:
        return impl(
          'def {FN}(nums):\n    # Return nums sorted from smallest to largest.\n    return []\n',
          'def {FN}(nums):\n    return sorted(nums)\n',
          'function {FN}(nums) {\n  // Return nums sorted from smallest to largest.\n  return [];\n}\n',
          'function {FN}(nums) {\n  return [...nums].sort((a, b) => a - b);\n}\n',
          'function {FN}($nums) {\n  // Return nums sorted from smallest to largest.\n  return [];\n}\n',
          'function {FN}($nums) {\n  sort($nums);\n  return $nums;\n}\n')
    return impl(
      'def {FN}(nums):\n    # Return nums sorted from largest to smallest.\n    return []\n',
      'def {FN}(nums):\n    return sorted(nums, reverse=True)\n',
      'function {FN}(nums) {\n  // Return nums sorted from largest to smallest.\n  return [];\n}\n',
      'function {FN}(nums) {\n  return [...nums].sort((a, b) => b - a);\n}\n',
      'function {FN}($nums) {\n  // Return nums sorted from largest to smallest.\n  return [];\n}\n',
      'function {FN}($nums) {\n  rsort($nums);\n  return $nums;\n}\n')
def _subst(d, fn):
    return {l: {'starter': v['starter'].replace('{FN}', fn), 'solution': v['solution'].replace('{FN}', fn)} for l, v in d.items()}

for module, fn, title, asc, blurb in [
    ('why-sort', 'sortDescending', 'Sort Descending', False, 'Return `nums` sorted from **largest to smallest**. (You may use your language\'s built-in sort here.)'),
    ('bubble-sort', 'bubbleSort', 'Bubble Sort', True, 'Implement **bubble sort**: return `nums` sorted from smallest to largest by repeatedly swapping adjacent out-of-order items.'),
    ('selection-sort', 'selectionSort', 'Selection Sort', True, 'Implement **selection sort**: repeatedly find the smallest remaining item and place it next. Return the sorted list.'),
    ('insertion-sort', 'insertionSort', 'Insertion Sort', True, 'Implement **insertion sort**: build the sorted list one item at a time, inserting each into place. Return the sorted list.'),
    ('merge-sort', 'mergeSort', 'Merge Sort', True, 'Implement **merge sort**: split, sort each half, and merge. Return the sorted list.'),
    ('quick-sort', 'quickSort', 'Quick Sort', True, 'Implement **quick sort**: pick a pivot, partition, and recurse. Return the sorted list.'),
]:
    C(targets=fam(SORT, module), fn=fn, slug=module, title=title, topic='sorting', difficulty='MEDIUM',
      blurb=blurb, test_args=_SORT_TESTS, impl=_subst(_sort_impl(asc), fn))

# ===================== FAMILY: DATA STRUCTURES =====================
C(targets=fam(DS, 'lists'), fn='secondLargest', slug='second-largest', title='Second Largest', topic='lists', difficulty='MEDIUM',
  blurb='Return the **second largest distinct** value in `nums` (every test list has at least two different values).',
  test_args=[[[3, 1, 4, 1, 5]], [[10, 20]], [[1, 2, 3, 4]], [[9, 9, 8, 7]], [[100, 50, 50, 25]]],
  impl=impl(
    'def secondLargest(nums):\n    # Return the 2nd largest distinct value, or None.\n    return None\n',
    'def secondLargest(nums):\n    u = sorted(set(nums))\n    return u[-2] if len(u) >= 2 else None\n',
    'function secondLargest(nums) {\n  // Return the 2nd largest distinct value, or null.\n  return null;\n}\n',
    'function secondLargest(nums) {\n  const u = [...new Set(nums)].sort((a, b) => a - b);\n  return u.length >= 2 ? u[u.length - 2] : null;\n}\n',
    'function secondLargest($nums) {\n  // Return the 2nd largest distinct value, or null.\n  return null;\n}\n',
    'function secondLargest($nums) {\n  $u = array_values(array_unique($nums));\n  sort($u);\n  return count($u) >= 2 ? $u[count($u) - 2] : null;\n}\n'))

C(targets=fam(DS, 'stacks'), fn='isBalanced', slug='balanced-brackets', title='Balanced Brackets', topic='stacks', difficulty='MEDIUM',
  blurb='Use a **stack** to decide whether the brackets in `s` are balanced. Handles `()`, `[]`, `{}`. Return `true`/`false`.',
  test_args=[["()[]{}"], ["([{}])"], ["(]"], ["(("], [""]],
  impl=impl(
    'def isBalanced(s):\n    # Return True if brackets are balanced.\n    return False\n',
    'def isBalanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    st = []\n    for c in s:\n        if c in "([{":\n            st.append(c)\n        elif c in ")]}":\n            if not st or st.pop() != pairs[c]:\n                return False\n    return not st\n',
    'function isBalanced(s) {\n  // Return true if brackets are balanced.\n  return false;\n}\n',
    'function isBalanced(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const st = [];\n  for (const c of s) {\n    if (c === "(" || c === "[" || c === "{") st.push(c);\n    else if (c === ")" || c === "]" || c === "}") {\n      if (st.pop() !== pairs[c]) return false;\n    }\n  }\n  return st.length === 0;\n}\n',
    'function isBalanced($s) {\n  // Return true if brackets are balanced.\n  return false;\n}\n',
    'function isBalanced($s) {\n  $pairs = [")" => "(", "]" => "[", "}" => "{"];\n  $st = [];\n  foreach (str_split($s) as $c) {\n    if ($c === "(" || $c === "[" || $c === "{") { $st[] = $c; }\n    elseif ($c === ")" || $c === "]" || $c === "}") {\n      if (array_pop($st) !== $pairs[$c]) return false;\n    }\n  }\n  return count($st) === 0;\n}\n'))

C(targets=fam(DS, 'queues'), fn='hotPotato', slug='hot-potato', title='Hot Potato', topic='queues', difficulty='MEDIUM',
  blurb='Simulate Hot Potato with a **queue**: pass the potato `k` times (move the front person to the back `k` times), then the front person is out. Repeat until one remains. Return the winner.',
  test_args=[[["a", "b", "c", "d", "e"], 3], [["x", "y"], 1], [["jo"], 5], [["a", "b", "c"], 0], [["p", "q", "r", "s"], 2]],
  impl=impl(
    'def hotPotato(names, k):\n    # Return the last person remaining.\n    return ""\n',
    'def hotPotato(names, k):\n    q = list(names)\n    while len(q) > 1:\n        for _ in range(k):\n            q.append(q.pop(0))\n        q.pop(0)\n    return q[0]\n',
    'function hotPotato(names, k) {\n  // Return the last person remaining.\n  return "";\n}\n',
    'function hotPotato(names, k) {\n  const q = [...names];\n  while (q.length > 1) {\n    for (let i = 0; i < k; i++) q.push(q.shift());\n    q.shift();\n  }\n  return q[0];\n}\n',
    'function hotPotato($names, $k) {\n  // Return the last person remaining.\n  return "";\n}\n',
    'function hotPotato($names, $k) {\n  $q = array_values($names);\n  while (count($q) > 1) {\n    for ($i = 0; $i < $k; $i++) { $q[] = array_shift($q); }\n    array_shift($q);\n  }\n  return $q[0];\n}\n'))

C(targets=fam(DS, 'trees'), fn='countNodes', slug='count-tree-nodes', title='Count Tree Nodes', topic='trees', difficulty='MEDIUM',
  blurb='A tree is an object `{ "value": v, "children": [ ...subtrees ] }`. Use **recursion** to return the total number of nodes.',
  test_args=[
    [{"value": 1, "children": [{"value": 2, "children": []}, {"value": 3, "children": [{"value": 4, "children": []}]}]}],
    [{"value": 9, "children": []}],
    [{"value": 1, "children": [{"value": 2, "children": []}, {"value": 3, "children": []}, {"value": 4, "children": []}]}],
    [{"value": 1, "children": [{"value": 2, "children": [{"value": 3, "children": [{"value": 4, "children": []}]}]}]}],
  ],
  impl=impl(
    'def countNodes(tree):\n    # Return the total number of nodes (recursion!).\n    return 0\n',
    'def countNodes(tree):\n    return 1 + sum(countNodes(c) for c in tree.get("children", []))\n',
    'function countNodes(tree) {\n  // Return the total number of nodes (recursion!).\n  return 0;\n}\n',
    'function countNodes(tree) {\n  return 1 + (tree.children || []).reduce((s, c) => s + countNodes(c), 0);\n}\n',
    'function countNodes($tree) {\n  // Return the total number of nodes (recursion!).\n  return 0;\n}\n',
    'function countNodes($tree) {\n  $n = 1;\n  foreach (($tree["children"] ?? []) as $c) { $n += countNodes($c); }\n  return $n;\n}\n'))

C(targets=fam(DS, 'binary-trees'), fn='bstContains', slug='bst-contains', title='Search a BST', topic='binary-trees', difficulty='MEDIUM',
  blurb='An in-order BST traversal yields a **sorted** list. Given that sorted list `values` and a `target`, use **binary search** to return `true` if the target is present, else `false`.',
  test_args=[[[1, 3, 5, 7, 9], 7], [[1, 3, 5, 7, 9], 4], [[], 5], [[2], 2], [[1, 2, 3, 4, 5, 6], 6]],
  impl=impl(
    'def bstContains(values, target):\n    # Binary search; return True/False.\n    return False\n',
    'def bstContains(values, target):\n    lo, hi = 0, len(values) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if values[mid] == target:\n            return True\n        if values[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return False\n',
    'function bstContains(values, target) {\n  // Binary search; return true/false.\n  return false;\n}\n',
    'function bstContains(values, target) {\n  let lo = 0, hi = values.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (values[mid] === target) return true;\n    if (values[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return false;\n}\n',
    'function bstContains($values, $target) {\n  // Binary search; return true/false.\n  return false;\n}\n',
    'function bstContains($values, $target) {\n  $lo = 0; $hi = count($values) - 1;\n  while ($lo <= $hi) {\n    $mid = intdiv($lo + $hi, 2);\n    if ($values[$mid] === $target) return true;\n    if ($values[$mid] < $target) $lo = $mid + 1; else $hi = $mid - 1;\n  }\n  return false;\n}\n'))

C(targets=fam(DS, 'graphs'), fn='reachableCount', slug='reachable-count', title='Reachable Nodes', topic='graphs', difficulty='MEDIUM',
  blurb='A graph is an object mapping each node to a list of neighbours. Use **BFS** from `start` and return how many nodes are reachable (including `start`).',
  test_args=[
    [{"a": ["b", "c"], "b": ["d"], "c": [], "d": []}, "a"],
    [{"a": ["b"], "b": ["a"]}, "a"],
    [{"x": []}, "x"],
    [{"a": ["b"], "b": ["c"], "c": ["a"], "d": []}, "a"],
  ],
  impl=impl(
    'def reachableCount(adj, start):\n    # BFS; return how many nodes are reachable.\n    return 0\n',
    'def reachableCount(adj, start):\n    seen = {start}\n    q = [start]\n    while q:\n        n = q.pop(0)\n        for nb in adj.get(n, []):\n            if nb not in seen:\n                seen.add(nb)\n                q.append(nb)\n    return len(seen)\n',
    'function reachableCount(adj, start) {\n  // BFS; return how many nodes are reachable.\n  return 0;\n}\n',
    'function reachableCount(adj, start) {\n  const seen = new Set([start]);\n  const q = [start];\n  while (q.length) {\n    const n = q.shift();\n    for (const nb of (adj[n] || [])) {\n      if (!seen.has(nb)) { seen.add(nb); q.push(nb); }\n    }\n  }\n  return seen.size;\n}\n',
    'function reachableCount($adj, $start) {\n  // BFS; return how many nodes are reachable.\n  return 0;\n}\n',
    'function reachableCount($adj, $start) {\n  $seen = [$start => true];\n  $q = [$start];\n  while ($q) {\n    $n = array_shift($q);\n    foreach (($adj[$n] ?? []) as $nb) {\n      if (!isset($seen[$nb])) { $seen[$nb] = true; $q[] = $nb; }\n    }\n  }\n  return count($seen);\n}\n'))

# ===================== FAMILY: OBJECT-ORIENTED =====================
C(targets=fam(OOP, 'classes-and-objects'), fn='rectangle', slug='rectangle-class', title='Rectangle', topic='classes', difficulty='MEDIUM',
  blurb='Model a rectangle (a class is a great way to do this). Return `[area, perimeter]` for width `w` and height `h`.',
  test_args=[[3, 4], [5, 5], [2, 10], [1, 1], [6, 3]],
  impl=impl(
    'def rectangle(w, h):\n    # Return [area, perimeter].\n    return [0, 0]\n',
    'def rectangle(w, h):\n    return [w * h, 2 * (w + h)]\n',
    'function rectangle(w, h) {\n  // Return [area, perimeter].\n  return [0, 0];\n}\n',
    'function rectangle(w, h) {\n  return [w * h, 2 * (w + h)];\n}\n',
    'function rectangle($w, $h) {\n  // Return [area, perimeter].\n  return [0, 0];\n}\n',
    'function rectangle($w, $h) {\n  return [$w * $h, 2 * ($w + $h)];\n}\n'))

C(targets=fam(OOP, 'attributes-and-methods'), fn='accountBalance', slug='bank-account', title='Bank Account', topic='methods', difficulty='MEDIUM',
  blurb='Model a bank account starting at 0. Apply each operation `["deposit", n]` or `["withdraw", n]` in order. A withdrawal that would overdraw is **ignored**. Return the final balance.',
  test_args=[[[["deposit", 100], ["withdraw", 30]]], [[["deposit", 50], ["withdraw", 80]]],
             [[["deposit", 20], ["deposit", 5]]], [[]], [[["withdraw", 10], ["deposit", 40], ["withdraw", 15]]]],
  impl=impl(
    'def accountBalance(ops):\n    # Apply deposits/withdrawals; ignore overdrawing withdrawals.\n    return 0\n',
    'def accountBalance(ops):\n    bal = 0\n    for action, amt in ops:\n        if action == "deposit":\n            bal += amt\n        elif action == "withdraw" and amt <= bal:\n            bal -= amt\n    return bal\n',
    'function accountBalance(ops) {\n  // Apply deposits/withdrawals; ignore overdrawing withdrawals.\n  return 0;\n}\n',
    'function accountBalance(ops) {\n  let bal = 0;\n  for (const [action, amt] of ops) {\n    if (action === "deposit") bal += amt;\n    else if (action === "withdraw" && amt <= bal) bal -= amt;\n  }\n  return bal;\n}\n',
    'function accountBalance($ops) {\n  // Apply deposits/withdrawals; ignore overdrawing withdrawals.\n  return 0;\n}\n',
    'function accountBalance($ops) {\n  $bal = 0;\n  foreach ($ops as [$action, $amt]) {\n    if ($action === "deposit") $bal += $amt;\n    elseif ($action === "withdraw" && $amt <= $bal) $bal -= $amt;\n  }\n  return $bal;\n}\n'))

C(targets=fam(OOP, 'encapsulation'), fn='clamp', slug='clamp-values', title='Clamp Values', topic='encapsulation', difficulty='MEDIUM',
  blurb='Encapsulation often means a setter that keeps a value in range. Return a new list where each value in `values` is clamped to the range `[low, high]`.',
  test_args=[[[5, -3, 12, 7], 0, 10], [[1, 2, 3], 0, 10], [[100, -100], 0, 50], [[5], 5, 5], [[8, 8, 8], 0, 7]],
  impl=impl(
    'def clamp(values, low, high):\n    # Clamp each value into [low, high].\n    return []\n',
    'def clamp(values, low, high):\n    return [low if v < low else high if v > high else v for v in values]\n',
    'function clamp(values, low, high) {\n  // Clamp each value into [low, high].\n  return [];\n}\n',
    'function clamp(values, low, high) {\n  return values.map(v => Math.max(low, Math.min(high, v)));\n}\n',
    'function clamp($values, $low, $high) {\n  // Clamp each value into [low, high].\n  return [];\n}\n',
    'function clamp($values, $low, $high) {\n  return array_map(fn($v) => max($low, min($high, $v)), $values);\n}\n'))

C(targets=fam(OOP, 'inheritance'), fn='salaries', slug='employee-salaries', title='Employee Salaries', topic='inheritance', difficulty='MEDIUM',
  blurb='A `Manager` is an `Employee` whose pay is their base **plus a 50% bonus** (use integer division: base + base/2). Each entry is `["base", n]` or `["manager", n]`. Return the list of pays.',
  test_args=[[[["base", 1000], ["manager", 1000]]], [[["manager", 200]]], [[["base", 50], ["base", 60]]], [[]], [[["manager", 1000], ["base", 800], ["manager", 400]]]],
  impl=impl(
    'def salaries(emps):\n    # Manager pay = base + base // 2; others = base.\n    return []\n',
    'def salaries(emps):\n    return [b + b // 2 if k == "manager" else b for k, b in emps]\n',
    'function salaries(emps) {\n  // Manager pay = base + floor(base/2); others = base.\n  return [];\n}\n',
    'function salaries(emps) {\n  return emps.map(([k, b]) => (k === "manager" ? b + Math.floor(b / 2) : b));\n}\n',
    'function salaries($emps) {\n  // Manager pay = base + intdiv(base, 2); others = base.\n  return [];\n}\n',
    'function salaries($emps) {\n  return array_map(fn($e) => $e[0] === "manager" ? $e[1] + intdiv($e[1], 2) : $e[1], $emps);\n}\n'))

C(targets=fam(OOP, 'polymorphism'), fn='makeSounds', slug='animal-sounds', title='Animal Sounds', topic='polymorphism', difficulty='MEDIUM',
  blurb='Same call, different behaviour. For each animal name, return its sound: dog→`Woof`, cat→`Meow`, cow→`Moo`, duck→`Quack`. Anything else→`...`. Return the list of sounds.',
  test_args=[[["dog", "cat", "cow"]], [["duck", "dog"]], [["fox"]], [["cow", "cow", "duck"]], [[]]],
  impl=impl(
    'def makeSounds(animals):\n    # Map each animal to its sound.\n    return []\n',
    'def makeSounds(animals):\n    sounds = {"dog": "Woof", "cat": "Meow", "cow": "Moo", "duck": "Quack"}\n    return [sounds.get(a, "...") for a in animals]\n',
    'function makeSounds(animals) {\n  // Map each animal to its sound.\n  return [];\n}\n',
    'function makeSounds(animals) {\n  const sounds = { dog: "Woof", cat: "Meow", cow: "Moo", duck: "Quack" };\n  return animals.map(a => sounds[a] || "...");\n}\n',
    'function makeSounds($animals) {\n  // Map each animal to its sound.\n  return [];\n}\n',
    'function makeSounds($animals) {\n  $sounds = ["dog" => "Woof", "cat" => "Meow", "cow" => "Moo", "duck" => "Quack"];\n  return array_map(fn($a) => $sounds[$a] ?? "...", $animals);\n}\n'))

C(targets=fam(OOP, 'composition'), fn='computerPrice', slug='computer-price', title='Computer Price', topic='composition', difficulty='MEDIUM',
  blurb='A computer **has** parts. Each part is `["name", price]`. Return the total price of all parts.',
  test_args=[[[["cpu", 200], ["gpu", 500]]], [[["ram", 80], ["ram", 80], ["ssd", 120]]], [[]], [[["case", 60]]], [[["cpu", 150], ["gpu", 0], ["psu", 90]]]],
  impl=impl(
    'def computerPrice(parts):\n    # Total the part prices.\n    return 0\n',
    'def computerPrice(parts):\n    return sum(price for _, price in parts)\n',
    'function computerPrice(parts) {\n  // Total the part prices.\n  return 0;\n}\n',
    'function computerPrice(parts) {\n  return parts.reduce((s, [, price]) => s + price, 0);\n}\n',
    'function computerPrice($parts) {\n  // Total the part prices.\n  return 0;\n}\n',
    'function computerPrice($parts) {\n  return array_sum(array_map(fn($p) => $p[1], $parts));\n}\n'))

# ===================== FAMILY: ZERO-TO-ALGORITHMS / ADVENTURES =====================
def z(module, fn, slug, title, topic, blurb, test_args, py_s, py_sol, js_s, js_sol, php_s, php_sol):
    C(targets=fam(Z2A, module), fn=fn, slug=slug, title=title, topic=topic, difficulty='EASY',
      blurb=blurb, test_args=test_args, impl=impl(py_s, py_sol, js_s, js_sol, php_s, php_sol))

z('foundations', 'greeting', 'greeting', 'Greeting', 'strings',
  'Return the string `Hello, NAME!` for the given `name`.',
  [["World"], ["Ada"], ["Sam"]],
  'def greeting(name):\n    return ""\n', 'def greeting(name):\n    return "Hello, " + name + "!"\n',
  'function greeting(name) {\n  return "";\n}\n', 'function greeting(name) {\n  return "Hello, " + name + "!";\n}\n',
  'function greeting($name) {\n  return "";\n}\n', 'function greeting($name) {\n  return "Hello, " . $name . "!";\n}\n')

z('conditionals-1', 'larger', 'larger', 'The Larger One', 'conditionals',
  'Return the larger of two numbers `a` and `b` (if equal, return either).',
  [[3, 7], [10, 2], [5, 5], [-1, -4]],
  'def larger(a, b):\n    return 0\n', 'def larger(a, b):\n    return a if a > b else b\n',
  'function larger(a, b) {\n  return 0;\n}\n', 'function larger(a, b) {\n  return a > b ? a : b;\n}\n',
  'function larger($a, $b) {\n  return 0;\n}\n', 'function larger($a, $b) {\n  return $a > $b ? $a : $b;\n}\n')

z('loops-1', 'sumTo', 'sum-to', 'Sum to N', 'loops',
  'Return the sum `1 + 2 + ... + n`. If `n` is 0 or less, return 0.',
  [[5], [1], [10], [0], [100]],
  'def sumTo(n):\n    return 0\n', 'def sumTo(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\n',
  'function sumTo(n) {\n  return 0;\n}\n', 'function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) total += i;\n  return total;\n}\n',
  'function sumTo($n) {\n  return 0;\n}\n', 'function sumTo($n) {\n  $total = 0;\n  for ($i = 1; $i <= $n; $i++) $total += $i;\n  return $total;\n}\n')

z('data-types-operators', 'isEven', 'is-even', 'Even or Odd', 'operators',
  'Return `true` if `n` is even, `false` if it is odd.',
  [[4], [7], [0], [-2], [99]],
  'def isEven(n):\n    return False\n', 'def isEven(n):\n    return n % 2 == 0\n',
  'function isEven(n) {\n  return false;\n}\n', 'function isEven(n) {\n  return n % 2 === 0;\n}\n',
  'function isEven($n) {\n  return false;\n}\n', 'function isEven($n) {\n  return $n % 2 === 0;\n}\n')

z('conditionals-2', 'grade', 'grade', 'Letter Grade', 'conditionals',
  'Return the letter grade for a `score`: 90+ → `A`, 80+ → `B`, 70+ → `C`, 60+ → `D`, else `F`.',
  [[95], [83], [71], [60], [40]],
  'def grade(score):\n    return ""\n', 'def grade(score):\n    if score >= 90: return "A"\n    if score >= 80: return "B"\n    if score >= 70: return "C"\n    if score >= 60: return "D"\n    return "F"\n',
  'function grade(score) {\n  return "";\n}\n', 'function grade(score) {\n  if (score >= 90) return "A";\n  if (score >= 80) return "B";\n  if (score >= 70) return "C";\n  if (score >= 60) return "D";\n  return "F";\n}\n',
  'function grade($score) {\n  return "";\n}\n', 'function grade($score) {\n  if ($score >= 90) return "A";\n  if ($score >= 80) return "B";\n  if ($score >= 70) return "C";\n  if ($score >= 60) return "D";\n  return "F";\n}\n')

z('loops-2', 'countVowels', 'count-vowels', 'Count the Vowels', 'loops',
  'Return how many vowels (`a e i o u`, any case) are in the string `s`.',
  [["hello"], ["RHYTHM"], ["AEIOU"], ["programming"], [""]],
  'def countVowels(s):\n    return 0\n', 'def countVowels(s):\n    return sum(1 for c in s.lower() if c in "aeiou")\n',
  'function countVowels(s) {\n  return 0;\n}\n', 'function countVowels(s) {\n  return [...s.toLowerCase()].filter(c => "aeiou".includes(c)).length;\n}\n',
  'function countVowels($s) {\n  return 0;\n}\n', 'function countVowels($s) {\n  $n = 0;\n  foreach (str_split(strtolower($s)) as $c) { if (strpos("aeiou", $c) !== false && $c !== "") $n++; }\n  return $n;\n}\n')

z('functions', 'power', 'power', 'Power', 'functions',
  'Return `base` raised to the power `exp` (with `exp` a non-negative whole number). Do it with a loop — don\'t use the built-in power operator.',
  [[2, 3], [5, 0], [3, 2], [10, 1], [2, 10]],
  'def power(base, exp):\n    return 0\n', 'def power(base, exp):\n    result = 1\n    for _ in range(exp):\n        result *= base\n    return result\n',
  'function power(base, exp) {\n  return 0;\n}\n', 'function power(base, exp) {\n  let result = 1;\n  for (let i = 0; i < exp; i++) result *= base;\n  return result;\n}\n',
  'function power($base, $exp) {\n  return 0;\n}\n', 'function power($base, $exp) {\n  $result = 1;\n  for ($i = 0; $i < $exp; $i++) $result *= $base;\n  return $result;\n}\n')

z('strings-in-depth', 'reverseString', 'reverse-string', 'Reverse a String', 'strings',
  'Return the string `s` reversed.',
  [["hello"], ["abc"], [""], ["racecar"], ["a"]],
  'def reverseString(s):\n    return ""\n', 'def reverseString(s):\n    return s[::-1]\n',
  'function reverseString(s) {\n  return "";\n}\n', 'function reverseString(s) {\n  return [...s].reverse().join("");\n}\n',
  'function reverseString($s) {\n  return "";\n}\n', 'function reverseString($s) {\n  return strrev($s);\n}\n')

z('collections', 'uniqueCount', 'unique-count', 'Count Unique', 'collections',
  'Return how many **distinct** values are in the list `items`.',
  [[[1, 2, 2, 3, 3, 3]], [["a", "b", "a"]], [[]], [[5]], [[7, 7, 7, 8]]],
  'def uniqueCount(items):\n    return 0\n', 'def uniqueCount(items):\n    return len(set(items))\n',
  'function uniqueCount(items) {\n  return 0;\n}\n', 'function uniqueCount(items) {\n  return new Set(items).size;\n}\n',
  'function uniqueCount($items) {\n  return 0;\n}\n', 'function uniqueCount($items) {\n  return count(array_unique($items));\n}\n')

z('reading-code-recursion', 'factorial', 'factorial', 'Factorial', 'recursion',
  'Return `n!` (n factorial) using **recursion**. `factorial(0)` is 1.',
  [[5], [0], [1], [6], [3]],
  'def factorial(n):\n    return 0\n', 'def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n',
  'function factorial(n) {\n  return 0;\n}\n', 'function factorial(n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}\n',
  'function factorial($n) {\n  return 0;\n}\n', 'function factorial($n) {\n  return $n <= 1 ? 1 : $n * factorial($n - 1);\n}\n')

z('searching-and-sorting', 'binarySearch', 'binary-search', 'Binary Search', 'searching',
  'Given a **sorted** list `arr` and a `target`, return the **index** of the target using binary search, or `-1` if it is not present.',
  [[[1, 3, 5, 7, 9], 5], [[1, 3, 5, 7, 9], 6], [[2, 4, 6], 2], [[1], 1], [[], 3]],
  'def binarySearch(arr, target):\n    return -1\n', 'def binarySearch(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target: return mid\n        if arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1\n',
  'function binarySearch(arr, target) {\n  return -1;\n}\n', 'function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}\n',
  'function binarySearch($arr, $target) {\n  return -1;\n}\n', 'function binarySearch($arr, $target) {\n  $lo = 0; $hi = count($arr) - 1;\n  while ($lo <= $hi) {\n    $mid = intdiv($lo + $hi, 2);\n    if ($arr[$mid] === $target) return $mid;\n    if ($arr[$mid] < $target) $lo = $mid + 1; else $hi = $mid - 1;\n  }\n  return -1;\n}\n')

z('data-structures', 'isBalanced', 'balanced-brackets', 'Balanced Brackets', 'stacks',
  'Use a **stack** to decide whether the brackets in `s` are balanced (`()`, `[]`, `{}`). Return `true`/`false`.',
  [["()[]{}"], ["([{}])"], ["(]"], ["(("], [""]],
  'def isBalanced(s):\n    return False\n', 'def isBalanced(s):\n    pairs = {")": "(", "]": "[", "}": "{"}\n    st = []\n    for c in s:\n        if c in "([{":\n            st.append(c)\n        elif c in ")]}":\n            if not st or st.pop() != pairs[c]:\n                return False\n    return not st\n',
  'function isBalanced(s) {\n  return false;\n}\n', 'function isBalanced(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const st = [];\n  for (const c of s) {\n    if (c === "(" || c === "[" || c === "{") st.push(c);\n    else if (c === ")" || c === "]" || c === "}") { if (st.pop() !== pairs[c]) return false; }\n  }\n  return st.length === 0;\n}\n',
  'function isBalanced($s) {\n  return false;\n}\n', 'function isBalanced($s) {\n  $pairs = [")" => "(", "]" => "[", "}" => "{"];\n  $st = [];\n  foreach (str_split($s) as $c) {\n    if ($c === "(" || $c === "[" || $c === "{") { $st[] = $c; }\n    elseif ($c === ")" || $c === "]" || $c === "}") { if (array_pop($st) !== $pairs[$c]) return false; }\n  }\n  return count($st) === 0;\n}\n')

# ===================== FAMILY: PYTHON MATHS (Y3-5) — python only =====================
def m(module, fn, slug, title, topic, blurb, test_args, starter, solution):
    C(targets=[('python-maths-y3-5', module)], fn=fn, slug=slug, title=title, topic=topic,
      difficulty='EASY', blurb=blurb, test_args=test_args,
      impl={'python': {'starter': starter, 'solution': solution}})

m('numbers-place-value-patterns', 'tensDigit', 'tens-digit', 'The Tens Digit', 'place value',
  'Return the **tens digit** of a whole number `n` (for 347 that is 4).',
  [[347], [5], [80], [1234], [60]],
  'def tensDigit(n):\n    return 0\n', 'def tensDigit(n):\n    return (abs(n) // 10) % 10\n')

m('operations-times-tables', 'timesTable', 'times-table', 'Times Table', 'multiplication',
  'Return the times table of `n` from 1 to 12 as a list: `[n*1, n*2, ..., n*12]`.',
  [[3], [5], [10], [1], [7]],
  'def timesTable(n):\n    return []\n', 'def timesTable(n):\n    return [n * i for i in range(1, 13)]\n')

m('fractions-decimals-money', 'billTotal', 'bill-total', 'Shopping Total', 'money',
  'Add up a list of prices and return the total **rounded to 2 decimal places**.',
  [[[1.5, 2.25, 0.5]], [[10.0, 5.5]], [[0.99, 0.01]], [[3.33, 3.33, 3.34]], [[]]],
  'def billTotal(prices):\n    return 0\n', 'def billTotal(prices):\n    return round(sum(prices), 2)\n')

m('shapes-patterns-angles', 'rectanglePerimeter', 'rect-perimeter', 'Rectangle Perimeter', 'shapes',
  'Return the perimeter of a rectangle with width `w` and height `h` (the distance all the way around).',
  [[3, 4], [5, 5], [10, 2], [1, 1], [6, 9]],
  'def rectanglePerimeter(w, h):\n    return 0\n', 'def rectanglePerimeter(w, h):\n    return 2 * (w + h)\n')

m('measurement-time', 'minutesToHM', 'minutes-to-hm', 'Hours and Minutes', 'time',
  'Convert a total number of `minutes` into `[hours, minutes]`. For example 135 minutes is `[2, 15]`.',
  [[135], [60], [45], [125], [0]],
  'def minutesToHM(total):\n    return [0, 0]\n', 'def minutesToHM(total):\n    return [total // 60, total % 60]\n')

m('data-and-chance', 'average', 'average', 'Find the Average', 'data',
  'Return the **average (mean)** of a list of numbers, rounded to 2 decimal places.',
  [[[2, 4, 6]], [[1, 2, 3, 4]], [[10, 20, 30, 40]], [[5]], [[7, 8]]],
  'def average(nums):\n    return 0\n', 'def average(nums):\n    return round(sum(nums) / len(nums), 2)\n')

# ─── Assemble + inject ───────────────────────────────────────────────────────
def py_example(lang, fn, args, expected):
    a = ', '.join(json.dumps(x) for x in args)
    return f'`{fn}({a})` → `{json.dumps(expected)}`'

def build_challenge_for(course_slug, module_slug):
    """Return the assembled challenge dict for a (course, module), or None."""
    lang = lang_of(course_slug)
    for ch in CHALLENGES:
        if (course_slug, module_slug) not in ch['targets']:
            continue
        if lang not in ch['impl']:
            continue
        sol = ch['impl'][lang]['solution']
        cases = []
        for args in ch['test_args']:
            expected = run_value(lang, sol, ch['fn'], args)
            cases.append({'args': args, 'expected': expected, 'label': f'example {len(cases) + 1}'})
        examples = '\n'.join('- ' + py_example(lang, ch['fn'], c['args'], c['expected']) for c in cases[:3])
        desc = (f"# {ch['title']}\n\n{ch['blurb']}\n\n**Examples:**\n{examples}\n\n"
                f"_Implement the function `{ch['fn']}` in **{LANG_LABEL[lang]}**. "
                f"Return the right value — don't print it._")
        return {
            'slug': ch['slug'], 'title': ch['title'], 'description': desc,
            'difficulty': ch['difficulty'], 'starterCode': ch['impl'][lang]['starter'],
            'testCases': cases, 'maxScore': 100, 'language': lang,
            'functionName': ch['fn'], 'visibleTestCount': 3, 'topic': ch['topic'], 'sortOrder': 1,
        }
    return None

def main():
    import glob
    total = 0
    for path in sorted(glob.glob(os.path.join(COURSES_DIR, '*.json'))):
        d = json.load(open(path))
        course = d['slug']
        changed = 0
        for mod in d['modules']:
            ch = build_challenge_for(course, mod['slug'])
            if ch is not None:
                ch['minAge'] = int(d.get('minAge', 0) or 0)
                mod['challenges'] = [ch]
                changed += 1
        if changed:
            with open(path, 'w') as fh:
                json.dump(d, fh, ensure_ascii=False, indent=2)
                fh.write('\n')
            total += changed
            print(f'  {course}: {changed} module challenge(s)')
    print(f'\nTotal module challenges built: {total}')

if __name__ == '__main__':
    main()
