#!/usr/bin/env python3
"""
Generate seeds/courses/php-common-functions.json — the PHP "Common Functions"
course, mirroring python-common-functions.

expectedOutput is computed by running each snippet exactly the way the in-app runner
does (CodeRunner.tsx runPhp): the code is wrapped as `<?php\\n` + code and the raw
echo output is captured (PHP does NOT add newlines automatically). Booleans/arrays are
printed with json_encode in the content so output is unambiguous.

Run:  python3 wp/scripts/build-common-functions-php.py
"""
import json, subprocess, os, tempfile

SUFFIX = ('\n\n**Your turn!** Write the code yourself this time. If you get stuck, '
          'scroll back to the previous step for the worked example.')
PROMPT = '// 🎯 Write the code yourself! Look back at the previous step if you get stuck.\n'

def run(code: str) -> str:
    # Mirror the runner: wrap as <?php\n + code (unless the snippet already opens a tag).
    src = code if '<?php' in code else '<?php\n' + code
    fd, path = tempfile.mkstemp(suffix='.php')
    try:
        with os.fdopen(fd, 'w') as fh:
            fh.write(src)
        p = subprocess.run(['php', path], capture_output=True, text=True)
        if p.returncode != 0 or p.stderr.strip():
            raise SystemExit(f'PHP snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
        return p.stdout.rstrip('\n')
    finally:
        os.unlink(path)

def step(title, instructions, code, hint=None, xp=2):
    return {'title': title, 'instructions': instructions, 'starterCode': code,
            'hint': hint, '_xp': xp}

# ---------------------------------------------------------------------------
MODULES = [
 # ===================== MODULE 1: STRINGS =====================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, file paths, JSON. These are the PHP string functions you reach for daily.',
  '''# 🔤 Strings — Quick Reference

```php
strlen($s)             // number of characters
"$name is $age"        // interpolation in double quotes
"ab" . "cd"            // concatenate with .
str_repeat("ab", 3)    // -> "ababab"
$s[0], $s[-1]          // first / last char
substr($s, 2, 3)       // substring (start, length)

strtolower($s) / strtoupper($s)
trim($s)               // trim whitespace
str_replace("a","b",$s)    // swap all
str_contains($s, "x")  // contains? -> bool
strpos($s, "x")        // first index, or false

explode(",", $s)       // "a,b" -> ["a","b"]
implode(",", $arr)     // ["a","b"] -> "a,b"
str_starts_with($s,"http"), str_ends_with($s,".pdf")
```''',
  [
   ('building-strings', 'Building and inspecting strings',
    '# Strings\n\nA string is a sequence of characters. You build them, measure them, and pull pieces out by position.',
    'Variables expand inside double quotes (`"$name"`) but not single quotes.',
    [
      step('strlen(): how long is it?',
           '`strlen($s)` counts the characters, spaces included.',
           '$name = "Ada Lovelace";\necho strlen($name);\n'),
      step('Interpolation: embed values',
           'Inside double quotes, `$variables` are replaced with their value.',
           '$user = "sam";\n$score = 42;\necho "$user scored $score points";\n'),
      step('Concatenate and repeat',
           '`.` joins strings; `str_repeat` repeats one. Use `"\\n"` for a line break.',
           'echo str_repeat("ha", 3) . "\\n";\necho "foo" . "bar";\n',
           'PHP uses a dot (.) to join strings, not +.'),
      step('Indexing with []',
           '`$s[0]` is the first character; `$s[-1]` reads from the end.',
           '$word = "PHP rocks";\necho $word[0] . "\\n";\necho $word[-1];\n'),
    ]),
   ('searching-strings', 'Searching and transforming',
    '# Cleaning and searching text\n\nReal-world text is messy. These functions return a **new** string — the original is unchanged.',
    'Booleans are printed with `json_encode` here, because `echo true` shows "1" and `echo false` shows nothing.',
    [
      step('strtolower() and strtoupper()',
           'Normalise case before comparing user input.',
           'echo strtolower("HELLO") . "\\n";\necho strtoupper("hello");\n'),
      step('trim(): remove surrounding whitespace',
           'Essential for cleaning up form input.',
           '$raw = "   alice@example.com  ";\necho trim($raw);\n'),
      step('str_replace(): swap substrings',
           '`str_replace(old, new, subject)` swaps every occurrence.',
           'echo str_replace("/", ".", "a/b/c");\n'),
      step('str_contains() and strpos()',
           '`str_contains` gives a boolean; `strpos` gives the position.',
           '$msg = "error: disk full";\necho json_encode(str_contains($msg, "error")) . "\\n";\necho strpos($msg, "disk");\n',
           'strpos returns the index; str_contains is the cleaner yes/no check.'),
    ]),
   ('split-join', 'Splitting and joining',
    '# Between strings and arrays\n\n`explode` turns text into an array; `implode` turns an array back into text. With `substr`, that covers most parsing.',
    '`implode(sep, arr)` is the inverse of `explode(sep, text)`.',
    [
      step('explode(): text into an array',
           '`explode(sep, text)` breaks a string into an array.',
           'echo json_encode(explode(",", "red,green,blue"));\n',
           'We json_encode the array so it prints as ["red","green","blue"].'),
      step('implode(): array into text',
           '`implode(sep, arr)` glues an array into a string.',
           '$words = ["learn", "php", "fast"];\necho implode("-", $words);\n'),
      step('substr(): substring by length',
           '`substr($s, start, length)` returns part of a string.',
           '$s = "2026-05-31";\necho substr($s, 0, 4) . "\\n";\necho substr($s, 5, 2);\n'),
      step('str_starts_with() and str_ends_with()',
           'Quick prefix/suffix checks returning a boolean.',
           '$f = "report.pdf";\necho json_encode(str_ends_with($f, ".pdf")) . "\\n";\necho json_encode(str_starts_with($f, "report"));\n'),
    ]),
  ]),

 # ===================== MODULE 2: ARRAYS =====================
 ('arrays', 'Module 2: Arrays',
  'In PHP the array is a single, flexible type — it covers ordered lists here, and key-value maps in the next module.',
  '''# 📋 Arrays (lists) — Quick Reference

```php
count($arr)            // how many items
$arr[0], $arr[count($arr)-1]   // first / last
array_slice($arr, 1, 2)        // sub-range

$arr[] = $x;           // push to end
array_splice($arr, $i, 0, [$x])    // insert
array_splice($arr, $i, 1)          // remove 1
array_pop($arr)                    // remove & return last

sort($arr)             // sort in place (numeric/string)
array_reverse($arr)    // reversed copy
in_array($x, $arr)     // contains? -> bool
array_search($x, $arr) // first index, or false

foreach ($arr as $v) { ... }
foreach ($arr as $i => $v) { ... }
array_merge($a, $b)    // concatenate
```''',
  [
   ('creating-arrays', 'Creating and accessing',
    '# Arrays as lists\n\nAn ordered, mutable list of values, indexed from 0.',
    'Append with `$arr[] = $value;` — PHP picks the next index for you.',
    [
      step('count() and indexing',
           '`count($arr)` counts items; `$arr[$i]` reads one.',
           '$colors = ["red", "green", "blue"];\necho count($colors) . "\\n";\necho $colors[1];\n'),
      step('$arr[] : push to the end',
           'Assigning to `$arr[]` appends a new item.',
           '$nums = [1, 2, 3];\n$nums[] = 4;\necho json_encode($nums);\n',
           'json_encode prints the array as [1,2,3,4].'),
      step('array_slice(): copy a sub-range',
           '`array_slice($arr, start, length)` returns a new array.',
           '$letters = ["a", "b", "c", "d", "e"];\necho json_encode(array_slice($letters, 1, 2));\n'),
      step('The last item',
           'Use `$arr[count($arr) - 1]` for the last element.',
           '$queue = ["first", "second", "third"];\necho $queue[count($queue) - 1];\n'),
    ]),
   ('modifying-arrays', 'Modifying arrays',
    '# Changing an array\n\n`array_splice` is the swiss-army knife for inserting and removing at a position.',
    '`array_splice($arr, index, deleteCount, [items])` removes and inserts in one call.',
    [
      step('array_splice(): insert at a position',
           '`array_splice($arr, $i, 0, [$value])` inserts without deleting.',
           '$plan = ["wake", "work", "sleep"];\narray_splice($plan, 1, 0, ["coffee"]);\necho json_encode($plan);\n'),
      step('array_splice() and array_pop()',
           '`array_splice($arr, $i, 1)` deletes by index; `array_pop` removes the last item.',
           '$nums = [10, 20, 30];\narray_splice($nums, 1, 1);\n$last = array_pop($nums);\necho json_encode($nums) . "\\n";\necho $last;\n'),
      step('sort(): order in place',
           '`sort($arr)` reorders the array in place (and reindexes it).',
           '$data = [3, 1, 2];\nsort($data);\necho json_encode($data);\n',
           'sort mutates the array directly and returns true, not the sorted array.'),
      step('array_reverse(): flip the order',
           '`array_reverse` returns a reversed copy.',
           '$steps = [1, 2, 3];\necho json_encode(array_reverse($steps));\n'),
    ]),
   ('iterating-arrays', 'Iterating arrays',
    '# Looping over arrays\n\n`foreach` is the everyday loop; `in_array` and `array_search` answer membership questions.',
    '`foreach ($arr as $i => $v)` gives you the index and the value together.',
    [
      step('foreach and in_array()',
           'Loop values directly; `in_array` tests membership.',
           'foreach (["a", "b", "c"] as $c) {\n  echo $c . "\\n";\n}\necho json_encode(in_array("b", ["a", "b", "c"]));\n'),
      step('foreach with an index',
           '`foreach ($arr as $i => $v)` gives position and value.',
           'foreach (["Mo", "Jo"] as $i => $name) {\n  echo "$i $name\\n";\n}\n'),
      step('array_search(): find a position',
           '`array_search(value, arr)` returns the first matching index, or false.',
           '$votes = ["a", "b", "a", "a"];\necho array_search("b", $votes);\n'),
      step('array_merge(): combine arrays',
           '`array_merge($a, $b)` joins two arrays into one.',
           '$a = [1, 2];\n$b = [3, 4];\necho json_encode(array_merge($a, $b));\n'),
    ]),
  ]),

 # ===================== MODULE 3: ASSOCIATIVE ARRAYS =====================
 ('assoc-arrays', 'Module 3: Associative arrays',
  'The same array type, now with string keys — PHP\'s dictionary. Model anything with named fields.',
  '''# 🗂️ Associative Arrays — Quick Reference

```php
$u = ["name" => "Ada", "age" => 36];
$u["name"]             // read by key
$u["age"] ?? "default" // fallback if missing
array_key_exists("name", $u)   // key exists? -> bool

$u["city"] = "London"; // add or overwrite
array_merge($a, $b)    // merge (later wins)
unset($u["age"]);      // remove a key

array_keys($u)         // ["name", "age"]
array_values($u)       // ["Ada", 36]
foreach ($u as $k => $v) { ... }
array_sum($u)          // total the values
```''',
  [
   ('creating-assoc', 'Creating and accessing',
    '# Associative arrays\n\nKeys map to values with `=>`. You look up values by key instead of by position.',
    'Use `??` to supply a fallback when a key might be missing.',
    [
      step('Create and read by key',
           'Build with `["key" => value]` and read with `$arr["key"]`.',
           '$user = ["name" => "Ada", "age" => 36];\necho $user["name"];\n'),
      step('?? : fallback for missing keys',
           'The null coalescing operator `??` returns the right side when the key is absent.',
           '$user = ["name" => "Ada"];\necho $user["age"] ?? "unknown";\n'),
      step('array_key_exists(): does the key exist?',
           'Returns a boolean for whether a key is present.',
           '$config = ["debug" => true];\necho json_encode(array_key_exists("debug", $config)) . "\\n";\necho json_encode(array_key_exists("verbose", $config));\n'),
      step('count() and nested access',
           '`count` counts keys; chain `[]` to reach into nested arrays.',
           '$data = ["a" => ["b" => 9]];\necho count($data) . "\\n";\necho $data["a"]["b"];\n'),
    ]),
   ('modifying-assoc', 'Modifying associative arrays',
    '# Updating a map\n\nAssign to add or overwrite, merge to combine, `unset` to remove.',
    'Assigning a new key adds it; assigning an existing key overwrites it.',
    [
      step('Add or overwrite a key',
           'Assign to a key to set it.',
           '$scores = ["sam" => 1];\n$scores["jo"] = 5;\n$scores["sam"] = 2;\necho json_encode($scores);\n'),
      step('array_merge(): merge maps',
           '`array_merge` combines maps; later keys win on a clash.',
           '$base = ["a" => 1];\n$base = array_merge($base, ["b" => 2, "a" => 9]);\necho json_encode($base);\n'),
      step('unset(): remove a key',
           '`unset($arr["key"])` removes an entry.',
           '$d = ["x" => 1, "y" => 2];\nunset($d["y"]);\necho json_encode($d);\n'),
      step('Build a tally with ??',
           'Default a missing count to 0, then increment — the classic counter pattern.',
           '$counts = [];\n$counts["a"] = ($counts["a"] ?? 0) + 1;\n$counts["a"] = ($counts["a"] ?? 0) + 1;\necho json_encode($counts);\n',
           '($counts["a"] ?? 0) is 0 the first time, so the count starts cleanly.'),
    ]),
   ('iterating-assoc', 'Iterating associative arrays',
    '# Looping over a map\n\n`array_keys`, `array_values`, and `foreach ... as $k => $v` cover the iteration jobs.',
    'Looping `as $k => $v` gives the key and value at once.',
    [
      step('array_keys() and array_values()',
           'Get arrays of just the keys or just the values.',
           '$inv = ["apple" => 3, "pear" => 5];\necho json_encode(array_keys($inv)) . "\\n";\necho json_encode(array_values($inv));\n'),
      step('foreach as key => value',
           'Loop both the key and the value together.',
           '$prices = ["tea" => 2, "coffee" => 3];\nforeach ($prices as $name => $cost) {\n  echo "$name $cost\\n";\n}\n'),
      step('array_sum(): total the values',
           '`array_sum` adds up all the values.',
           '$cart = ["a" => 10, "b" => 25];\necho array_sum($cart);\n'),
      step('Build a map in a loop',
           'Assign computed keys to grow a map.',
           '$squares = [];\nforeach ([1, 2, 3] as $n) {\n  $squares[$n] = $n * $n;\n}\necho json_encode($squares);\n'),
    ]),
  ]),

 # ===================== MODULE 4: NUMBERS & MATH =====================
 ('numbers', 'Module 4: Numbers and math',
  'Arithmetic operators and PHP\'s built-in math functions — everything for calculations.',
  '''# 🔢 Numbers & Math — Quick Reference

```php
7 + 3, 7 - 3, 7 * 3, 8 / 2   // arithmetic
intdiv(17, 5)                // integer division -> 3
17 % 5                       // remainder -> 2
2 ** 10                      // power -> 1024

intval("42"), floatval("3.1")
round(3.14159, 2)            // -> 3.14
abs(-8)                      // -> 8
min($arr), max($arr)
array_sum($arr)              // total
pow(2, 8), sqrt(144)
floor(4.7), ceil(4.1), M_PI
```''',
  [
   ('arithmetic', 'Arithmetic and conversion',
    '# Numbers\n\nPHP has `int` and `float` types. These operators and converters cover everyday maths.',
    '`intdiv($a, $b)` does integer division; `/` may give a float.',
    [
      step('The core operators',
           'Add, subtract, multiply, divide.',
           'echo (7 + 3) . "\\n";\necho (7 - 3) . "\\n";\necho (7 * 3) . "\\n";\necho (8 / 2);\n'),
      step('intdiv() and %: whole groups and remainder',
           '`intdiv` is integer division; `%` gives the remainder.',
           'echo intdiv(17, 5) . "\\n";\necho 17 % 5;\n',
           'intdiv(17, 5) is 3 whole groups; 17 % 5 is 2 left over.'),
      step('** : powers',
           '`$a ** $b` raises a to the power b.',
           'echo (2 ** 10) . "\\n";\necho (9 ** 0.5);\n'),
      step('intval(), floatval(), round()',
           'Convert text to numbers, and round to a number of decimals.',
           'echo intval("42") . "\\n";\necho floatval("3.14") . "\\n";\necho round(3.14159, 2);\n'),
    ]),
   ('math-functions', 'Built-in math functions',
    '# Math functions\n\nPHP ships these globally — no import needed.',
    '`min` and `max` accept either several arguments or a single array.',
    [
      step('abs(): distance from zero',
           '`abs` strips the sign.',
           'echo abs(-8) . "\\n";\necho abs(8);\n'),
      step('min() and max()',
           'Smallest and largest of an array.',
           '$temps = [14, 9, 21, 17];\necho min($temps) . "\\n";\necho max($temps);\n'),
      step('array_sum() and range()',
           '`array_sum` totals an array; `range(a, b)` builds a list of numbers.',
           'echo array_sum([10, 20, 30]) . "\\n";\necho array_sum(range(1, 4));\n',
           'range(1, 4) is [1, 2, 3, 4], which sums to 10.'),
      step('pow() and sqrt()',
           'Powers and square roots.',
           'echo pow(2, 8) . "\\n";\necho sqrt(144);\n'),
    ]),
   ('more-math', 'Rounding and constants',
    '# Rounding and constants\n\nControl rounding direction, use π, and format big numbers.',
    'PHP exposes π as the constant `M_PI`.',
    [
      step('floor() and ceil()',
           'Round down (`floor`) or always up (`ceil`).',
           'echo floor(4.7) . "\\n";\necho ceil(4.1);\n'),
      step('M_PI: circle area',
           'Use the constant `M_PI` for accurate geometry.',
           '$r = 2;\necho round(M_PI * $r ** 2, 2);\n'),
      step('fmod(): floating-point remainder',
           '`fmod` is `%` for floats.',
           'echo fmod(17.5, 5);\n'),
      step('number_format(): thousands separators',
           'Format a number with grouped thousands.',
           'echo number_format(1234567);\n'),
    ]),
  ]),

 # ===================== MODULE 5: SET OPERATIONS & DESTRUCTURING =====================
 ('sets-and-destructuring', 'Module 5: Set operations and destructuring',
  'PHP has no Set type — arrays do the job with array_unique, array_intersect, and array_diff. Plus list destructuring.',
  '''# 🎯 Sets & Destructuring — Quick Reference

```php
array_unique($arr)                 // drop duplicates
in_array($x, $arr)                 // membership -> bool

// set operations on arrays
array_unique(array_merge($a, $b))  // union
array_intersect($a, $b)            // intersection
array_diff($a, $b)                 // difference

[$x, $y] = [10, 20];               // list destructuring
["name" => $name] = $user;        // by key
[$a, $b] = [$b, $a];               // swap
function f() { return [1, 2]; }    // return multiple
```''',
  [
   ('unique-arrays', 'Unique values',
    '# Unique values\n\n`array_unique` removes duplicates — PHP\'s stand-in for a set.',
    '`array_unique` keeps original keys, so wrap it in `array_values` to reindex.',
    [
      step('array_unique(): drop duplicates',
           '`array_unique` removes repeated values. `array_values` reindexes the result.',
           '$tags = ["a", "b", "a", "c", "b"];\necho json_encode(array_values(array_unique($tags)));\n'),
      step('in_array(): membership',
           '`in_array(value, arr)` tests whether a value is present.',
           '$allowed = ["admin", "editor"];\necho json_encode(in_array("admin", $allowed)) . "\\n";\necho json_encode(in_array("guest", $allowed));\n'),
      step('Count unique values',
           'Wrap `array_unique` in `count` to count distinct items.',
           '$s = [1, 2, 2, 3, 3, 3];\necho count(array_unique($s));\n'),
      step('Sort the unique values',
           'Combine `array_unique` and `sort` to get a clean, ordered set.',
           '$s = [3, 1, 2, 2, 1];\n$u = array_unique($s);\nsort($u);\necho json_encode($u);\n'),
    ]),
   ('set-operations', 'Set operations',
    '# Comparing arrays\n\n`array_merge`, `array_intersect`, and `array_diff` answer "combined, shared, different".',
    'These functions keep original keys — `array_values` reindexes for clean JSON.',
    [
      step('Union: array_merge + array_unique',
           'Merge both, then drop duplicates.',
           '$a = [1, 2, 3];\n$b = [3, 4];\n$u = array_values(array_unique(array_merge($a, $b)));\nsort($u);\necho json_encode($u);\n'),
      step('array_intersect(): shared items',
           '`array_intersect` keeps only items present in both.',
           '$a = [1, 2, 3];\n$b = [2, 3, 4];\necho json_encode(array_values(array_intersect($a, $b)));\n'),
      step('array_diff(): in a but not b',
           '`array_diff($a, $b)` keeps items of a that are not in b.',
           '$all = ["sam", "jo", "kim"];\n$paid = ["jo"];\necho json_encode(array_values(array_diff($all, $paid)));\n'),
      step('Symmetric difference',
           'Items in exactly one array: combine both one-way diffs.',
           '$a = [1, 2];\n$b = [1, 2, 3];\n$sym = array_merge(array_diff($a, $b), array_diff($b, $a));\necho json_encode(array_values($sym));\n'),
    ]),
   ('destructuring', 'Destructuring and multiple returns',
    '# List destructuring\n\nPull values straight out of arrays into variables — and return several values at once.',
    'A function can return an array, and the caller destructures it with `[$a, $b] = ...`.',
    [
      step('List destructuring',
           'Assign several variables from an array in one line.',
           '[$x, $y] = [10, 20];\necho $x . "\\n";\necho $y;\n'),
      step('Destructure by key',
           'Pull named entries out of an associative array.',
           '["name" => $name] = ["name" => "Ada", "age" => 36];\necho $name;\n'),
      step('Swap two variables',
           'Destructuring swaps in one clean line — no temp variable.',
           '$a = 1;\n$b = 2;\n[$a, $b] = [$b, $a];\necho "$a $b";\n'),
      step('Return multiple values',
           'Return an array and destructure it at the call site.',
           'function minMax($xs) {\n  return [min($xs), max($xs)];\n}\n[$lo, $hi] = minMax([4, 9, 1]);\necho "$lo $hi";\n'),
    ]),
  ]),

 # ===================== MODULE 6: ARRAY FUNCTIONS =====================
 ('array-functions', 'Module 6: Powerful array functions',
  'PHP\'s array_* functions are a deep toolbox — map, filter, reduce and friends make data transforms clean.',
  '''# 🛠️ Array Functions — Quick Reference

```php
array_map(fn($x) => $x * 2, $arr)        // transform each
array_filter($arr, fn($x) => $x > 0)     // keep matching
array_column($rows, "name")              // pluck a column
array_combine($keys, $vals)              // zip into a map

array_reduce($arr, fn($c, $x) => $c + $x, 0)   // fold
usort($arr, fn($a, $b) => $a - $b)       // sort by compare
array_reverse($arr)                      // reversed copy

in_array(true, $arr, true)               // any true?
count(array_filter($arr)) === count($arr) // all truthy?
range(1, 5)                              // [1,2,3,4,5]
```''',
  [
   ('transform-select', 'Transform and select',
    '# array_map and array_filter\n\nThese return new arrays without touching the original — the heart of functional PHP. Arrow functions (`fn($x) => ...`) keep them short.',
    '`array_filter` keeps original keys — wrap in `array_values` to reindex.',
    [
      step('array_map(): transform every item',
           '`array_map(fn, arr)` applies a function to each item.',
           '$nums = [1, 2, 3];\necho json_encode(array_map(fn($n) => $n * $n, $nums));\n'),
      step('array_filter(): keep matching items',
           '`array_filter(arr, fn)` keeps items where `fn` returns true.',
           '$nums = [1, 2, 3, 4, 5, 6];\necho json_encode(array_values(array_filter($nums, fn($n) => $n % 2 === 0)));\n'),
      step('array_column(): pluck a field',
           '`array_column(rows, key)` pulls one field out of each row.',
           '$users = [["n" => "a", "age" => 30], ["n" => "b", "age" => 17]];\necho json_encode(array_column($users, "n"));\n'),
      step('array_combine(): keys + values into a map',
           '`array_combine(keys, values)` zips two arrays into an associative array.',
           'echo json_encode(array_combine(["a", "b"], [1, 2]));\n'),
    ]),
   ('aggregating', 'Aggregating sequences',
    '# Reduce and sort\n\nFold a whole array to one answer, or reorder it with a custom comparison.',
    '`array_reduce` is the general tool behind sum, product, and custom folds.',
    [
      step('array_reduce(): fold to one value',
           '`array_reduce(arr, fn, start)` combines items into a single result.',
           'echo array_reduce([4, 8, 2, 6], fn($c, $n) => $c + $n, 0);\n'),
      step('array_sum(), min(), max()',
           'Three one-call summaries over an array.',
           '$xs = [4, 8, 2, 6];\necho array_sum($xs) . "\\n";\necho min($xs) . "\\n";\necho max($xs);\n'),
      step('usort(): sort by a key',
           'Pass a compare function — here, sort by string length.',
           '$words = ["pear", "apple", "fig"];\nusort($words, fn($a, $b) => strlen($a) - strlen($b));\necho json_encode($words);\n',
           'usort sorts in place; strlen($a) - strlen($b) sorts shortest-first.'),
      step('array_reverse(): reversed copy',
           '`array_reverse` returns the array back-to-front.',
           'echo json_encode(array_reverse([1, 2, 3]));\n'),
    ]),
   ('test-build', 'Test and build',
    '# Any, all, and building up\n\nAnswer yes/no questions over a whole array, and build new structures with reduce.',
    'For "all truthy", compare the filtered count to the original count.',
    [
      step('Any true? in_array',
           '`in_array(true, $arr, true)` checks whether any item is true.',
           '$flags = [false, false, true];\necho json_encode(in_array(true, $flags, true));\n'),
      step('All truthy? array_filter + count',
           '`array_filter` drops falsy items; if the count is unchanged, all were truthy.',
           '$checks = [true, true, false];\necho json_encode(count(array_filter($checks)) === count($checks)) . "\\n";\n$ok = [true, true];\necho json_encode(count(array_filter($ok)) === count($ok));\n'),
      step('range(): a sequence of numbers',
           '`range(start, stop)` builds an inclusive list of numbers.',
           'echo json_encode(range(1, 5));\n'),
      step('Build a count map with array_reduce()',
           'Tally occurrences into an associative array.',
           '$votes = ["a", "b", "a", "a"];\n$counts = array_reduce($votes, function ($acc, $v) {\n  $acc[$v] = ($acc[$v] ?? 0) + 1;\n  return $acc;\n}, []);\necho json_encode($counts);\n'),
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
        'slug': 'php-common-functions',
        'title': 'PHP: Common Functions',
        'description': ('A practical tour of the PHP functions you actually use every '
                        'day — for strings, arrays, associative arrays, numbers, set '
                        'operations, and the powerful array_* toolbox. Learn each one '
                        'through a tiny task, then write it yourself.'),
        'language': 'php', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 25, 'minAge': 14, 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'php-common-functions.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_yt = sum('Your turn' in s['title'] for m in course['modules'] for l in m['lessons'] for s in l['steps'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} steps ({n_yt} your-turn).")
