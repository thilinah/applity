#!/usr/bin/env python3
"""
Generate seeds/courses/php-common-functions.json — PHP "Common Functions".
Every step is a standalone TASK: the learner gets a scaffold (`starterCode`) with a
TODO comment and writes the code. A hidden full solution is run exactly like the in-app
runner (CodeRunner.tsx runPhp: wrap as <?php\\n + code, raw echo) to compute
`expectedOutput`. A `codeCheck.include` requires the taught function.

Structure: 6 modules × 3 lessons × 8 task-steps = 144 tasks. No "Your turn" steps.

Run:  python3 wp/scripts/build-common-functions-php.py
"""
import json, subprocess, os, tempfile

LINE_COMMENT = '//'

def run(code: str) -> str:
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
        disp = toks[0].strip().rstrip('(')
        code_check = {'include': toks, 'message': message or f'Make sure your code actually uses `{disp}` — don\'t just print the answer.'}
    instr = instructions + f'\n\n**Expected output:**\n```\n{expected}\n```'
    return {'title': title, 'instructions': instr, 'starterCode': scaffold,
            'expectedOutput': expected, 'hint': hint, 'codeCheck': code_check, 'xp': xp}

# ---------------------------------------------------------------------------
MODULES = [
 # ========================= MODULE 1: STRINGS =========================
 ('strings', 'Module 1: Strings',
  'Text is everywhere — names, messages, file paths. Master the everyday PHP string functions.',
  '''# 🔤 Strings — Quick Reference

```php
strlen($s), "$name is $age", "a" . "b", str_repeat("ab", 3)
$s[0], $s[-1], substr($s, 2, 3)
strtolower($s), strtoupper($s), ucwords($s), trim($s)
str_replace(a, b, $s), str_contains($s, x), strpos($s, x)
explode(",", $s), implode("-", $arr)
str_starts_with($s, p), str_ends_with($s, q)
```''',
  [
   ('building-strings', 'Building and measuring strings',
    '# Strings\n\nBuild strings, measure them, and pull pieces out by position.',
    'Variables expand inside double quotes (`"$name"`), not single quotes.',
    [
     task('Length', 'Print the number of characters in `$name`.',
          'Print strlen($name)', 'echo strlen($name);\n',
          setup='$name = "Ada Lovelace";\n', include='strlen(', hint='strlen($name)'),
     task('Interpolation', 'Print `sam scored 42 points` using interpolation inside double quotes.',
          'Print "$user scored $score points"', 'echo "$user scored $score points";\n',
          setup='$user = "sam";\n$score = 42;\n', include='"$', hint='echo "$user scored $score points";'),
     task('Concatenate', 'Join `$first` and `$last` with a space using `.` and print it.',
          'Print $first . " " . $last', 'echo $first . " " . $last;\n',
          setup='$first = "Grace";\n$last = "Hopper";\n', include=' . ', hint='PHP joins strings with a dot.'),
     task('Repeat', 'Print `"ab"` repeated 5 times with `str_repeat`.',
          'Print str_repeat("ab", 5)', 'echo str_repeat("ab", 5);\n',
          include='str_repeat(', hint='str_repeat("ab", 5)'),
     task('First character', 'Print the first character of `$word`.',
          'Print $word[0]', 'echo $word[0];\n',
          setup='$word = "PHP rocks";\n', include='$word[', hint='$word[0]'),
     task('Last character', 'Print the last character of `$word` using `$word[-1]`.',
          'Print $word[-1]', 'echo $word[-1];\n',
          setup='$word = "PHP rocks";\n', include='[-1]', hint='$word[-1]'),
     task('Substring', 'Print the first 4 characters of `$code` using `substr`.',
          'Print substr($code, 0, 4)', 'echo substr($code, 0, 4);\n',
          setup='$code = "2026-05-31";\n', include='substr(', hint='substr($code, 0, 4)'),
     task('Pad a number', 'Use `str_pad` to print `"5"` padded to width 3 with leading zeros (`005`).',
          'Print str_pad("5", 3, "0", STR_PAD_LEFT)', 'echo str_pad("5", 3, "0", STR_PAD_LEFT);\n',
          include='str_pad(', hint='str_pad("5", 3, "0", STR_PAD_LEFT)'),
    ]),
   ('transforming-strings', 'Transforming strings',
    '# Cleaning and changing text\n\nThese functions return a **new** string.',
    'Booleans are printed with `json_encode` since `echo false` shows nothing.',
    [
     task('Lowercase', 'Print `$text` in all lowercase.',
          'Print strtolower($text)', 'echo strtolower($text);\n',
          setup='$text = "HELLO World";\n', include='strtolower(', hint='strtolower($text)'),
     task('Uppercase', 'Print `$text` in all uppercase.',
          'Print strtoupper($text)', 'echo strtoupper($text);\n',
          setup='$text = "hello world";\n', include='strtoupper(', hint='strtoupper($text)'),
     task('Title case', 'Print `$text` with each word capitalised using `ucwords`.',
          'Print ucwords($text)', 'echo ucwords($text);\n',
          setup='$text = "ada lovelace";\n', include='ucwords(', hint='ucwords($text)'),
     task('Trim', 'Print `$raw` with surrounding whitespace removed.',
          'Print trim($raw)', 'echo trim($raw);\n',
          setup='$raw = "   hello@example.com  ";\n', include='trim(', hint='trim($raw)'),
     task('Replace', 'Replace every `/` in `$path` with `.` and print it.',
          'Print str_replace("/", ".", $path)', 'echo str_replace("/", ".", $path);\n',
          setup='$path = "a/b/c/d";\n', include='str_replace(', hint='str_replace("/", ".", $path)'),
     task('Count occurrences', 'Print how many times `"a"` appears in `$word` using `substr_count`.',
          'Print substr_count($word, "a")', 'echo substr_count($word, "a");\n',
          setup='$word = "banana";\n', include='substr_count(', hint='substr_count($word, "a")'),
     task('Contains?', 'Print whether `$sentence` contains `"cat"` (use `json_encode` for the bool).',
          'Print json_encode(str_contains($sentence, "cat"))', 'echo json_encode(str_contains($sentence, "cat"));\n',
          setup='$sentence = "the cat sat";\n', include='str_contains(', hint='str_contains($sentence, "cat")'),
     task('Find a position', 'Print the index where `"sat"` starts in `$sentence` using `strpos`.',
          'Print strpos($sentence, "sat")', 'echo strpos($sentence, "sat");\n',
          setup='$sentence = "the cat sat";\n', include='strpos(', hint='strpos($sentence, "sat")'),
    ]),
   ('splitting-strings', 'Splitting, joining and formatting',
    '# From strings to arrays\n\n`explode` breaks text apart; `implode` puts it back together.',
    '`implode(sep, arr)` is the inverse of `explode(sep, text)`.',
    [
     task('Split on comma', 'Split `$csv` on commas and print the array with `json_encode`.',
          'Print json_encode(explode(",", $csv))', 'echo json_encode(explode(",", $csv));\n',
          setup='$csv = "red,green,blue";\n', include='explode(', hint='explode(",", $csv)'),
     task('Split on space', 'Split `$sentence` on spaces and print the array as JSON.',
          'Print json_encode(explode(" ", $sentence))', 'echo json_encode(explode(" ", $sentence));\n',
          setup='$sentence = "learn php fast";\n', include='explode(', hint='explode(" ", $sentence)'),
     task('Join an array', 'Join `$words` with `-` using `implode` and print it.',
          'Print implode("-", $words)', 'echo implode("-", $words);\n',
          setup='$words = ["learn", "php", "fast"];\n', include='implode(', hint='implode("-", $words)'),
     task('Starts with?', 'Print whether `$url` starts with `"https"` (json_encode the bool).',
          'Print json_encode(str_starts_with($url, "https"))', 'echo json_encode(str_starts_with($url, "https"));\n',
          setup='$url = "https://example.com";\n', include='str_starts_with(', hint='str_starts_with($url, "https")'),
     task('Ends with?', 'Print whether `$filename` ends with `".pdf"` (json_encode the bool).',
          'Print json_encode(str_ends_with($filename, ".pdf"))', 'echo json_encode(str_ends_with($filename, ".pdf"));\n',
          setup='$filename = "report.pdf";\n', include='str_ends_with(', hint='str_ends_with($filename, ".pdf")'),
     task('Substring from the end', 'Print the last 3 characters of `$code` using `substr($code, -3)`.',
          'Print substr($code, -3)', 'echo substr($code, -3);\n',
          setup='$code = "INV-2026";\n', include='substr(', hint='substr($code, -3)'),
     task('Reverse a string', 'Print `$word` reversed using `strrev`.',
          'Print strrev($word)', 'echo strrev($word);\n',
          setup='$word = "stressed";\n', include='strrev(', hint='strrev($word)'),
     task('Format to 2 decimals', 'Print `$price` to exactly 2 decimals using `number_format`.',
          'Print number_format($price, 2)', 'echo number_format($price, 2);\n',
          setup='$price = 3.5;\n', include='number_format(', hint='number_format($price, 2) -> "3.50"'),
    ]),
  ]),

 # ========================= MODULE 2: ARRAYS =========================
 ('arrays', 'Module 2: Arrays',
  'In PHP the array is a single, flexible type — ordered lists here, key-value maps next.',
  '''# 📋 Arrays (lists) — Quick Reference

```php
count($a), $a[0], array_slice($a, 1, 2)
$a[] = $x, array_unshift($a, $x), array_pop($a), array_shift($a)
array_splice($a, $i, 0, [$x]), array_splice($a, $i, 1)
sort($a), rsort($a), array_reverse($a)
in_array($x, $a), array_search($x, $a), array_merge($a, $b)
```''',
  [
   ('creating-arrays', 'Creating and accessing',
    '# Arrays as lists\n\nAn ordered, mutable list, indexed from 0. Use `json_encode` to print arrays.',
    'Append with `$arr[] = $value;`.',
    [
     task('Count items', 'Print how many items are in `$colors`.',
          'Print count($colors)', 'echo count($colors);\n',
          setup='$colors = ["red", "green", "blue"];\n', include='count(', hint='count($colors)'),
     task('Read by index', 'Print the second item (index 1) of `$colors`.',
          'Print $colors[1]', 'echo $colors[1];\n',
          setup='$colors = ["red", "green", "blue"];\n', include='$colors[', hint='$colors[1]'),
     task('Last item', 'Print the last item of `$queue` using its count.',
          'Print $queue[count($queue) - 1]', 'echo $queue[count($queue) - 1];\n',
          setup='$queue = ["first", "second", "third"];\n', include='count(', hint='$queue[count($queue) - 1]'),
     task('Slice', 'Print `array_slice($letters, 1, 2)` as JSON.',
          'Print json_encode(array_slice($letters, 1, 2))', 'echo json_encode(array_slice($letters, 1, 2));\n',
          setup='$letters = ["a", "b", "c", "d", "e"];\n', include='array_slice(', hint='array_slice($letters, 1, 2)'),
     task('Push', 'Append `4` to `$nums` with `$nums[]`, then print it as JSON.',
          '$nums[] = 4; print json_encode($nums)', '$nums[] = 4;\necho json_encode($nums);\n',
          setup='$nums = [1, 2, 3];\n', include='$nums[]', hint='$nums[] = 4;'),
     task('Membership', 'Print whether `"green"` is in `$colors` (json_encode the bool).',
          'Print json_encode(in_array("green", $colors))', 'echo json_encode(in_array("green", $colors));\n',
          setup='$colors = ["red", "green", "blue"];\n', include='in_array(', hint='in_array("green", $colors)'),
     task('Find a position', 'Print the index of `"b"` in `$votes` using `array_search`.',
          'Print array_search("b", $votes)', 'echo array_search("b", $votes);\n',
          setup='$votes = ["a", "b", "a"];\n', include='array_search(', hint='array_search("b", $votes)'),
     task('Combine', 'Print `array_merge($a, $b)` as JSON.',
          'Print json_encode(array_merge($a, $b))', 'echo json_encode(array_merge($a, $b));\n',
          setup='$a = [1, 2];\n$b = [3, 4];\n', include='array_merge(', hint='array_merge($a, $b)'),
    ]),
   ('modifying-arrays', 'Modifying arrays',
    '# Changing an array\n\n`array_splice` inserts and removes at a position; other functions work on the ends.',
    '`sort` mutates the array and returns true, not the sorted array.',
    [
     task('Insert with splice', 'Insert `"coffee"` at index 1 of `$plan`, then print it as JSON.',
          'array_splice($plan, 1, 0, ["coffee"]); print JSON', 'array_splice($plan, 1, 0, ["coffee"]);\necho json_encode($plan);\n',
          setup='$plan = ["wake", "work", "sleep"];\n', include='array_splice(', hint='array_splice($plan, 1, 0, ["coffee"])'),
     task('Remove with splice', 'Remove 1 item at index 1 of `$nums`, then print it as JSON.',
          'array_splice($nums, 1, 1); print JSON', 'array_splice($nums, 1, 1);\necho json_encode($nums);\n',
          setup='$nums = [10, 20, 30];\n', include='array_splice(', hint='array_splice($nums, 1, 1)'),
     task('Pop the last', 'Pop the last item off `$stack` with `array_pop` and print it.',
          'Print array_pop($stack)', 'echo array_pop($stack);\n',
          setup='$stack = [1, 2, 3];\n', include='array_pop(', hint='array_pop($stack)'),
     task('Add to the front', 'Unshift `0` onto `$nums` with `array_unshift`, then print it as JSON.',
          'array_unshift($nums, 0); print JSON', 'array_unshift($nums, 0);\necho json_encode($nums);\n',
          setup='$nums = [1, 2, 3];\n', include='array_unshift(', hint='array_unshift($nums, 0)'),
     task('Remove from the front', 'Shift the first item off `$nums` with `array_shift` and print it.',
          'Print array_shift($nums)', 'echo array_shift($nums);\n',
          setup='$nums = [1, 2, 3];\n', include='array_shift(', hint='array_shift($nums)'),
     task('Sort ascending', 'Sort `$data` with `sort`, then print it as JSON.',
          'sort($data); print json_encode($data)', 'sort($data);\necho json_encode($data);\n',
          setup='$data = [3, 1, 2];\n', include='sort(', hint='sort($data) reorders in place.'),
     task('Sort descending', 'Sort `$data` from high to low with `rsort`, then print it as JSON.',
          'rsort($data); print json_encode($data)', 'rsort($data);\necho json_encode($data);\n',
          setup='$data = [3, 1, 2];\n', include='rsort(', hint='rsort($data)'),
     task('Reverse', 'Print `array_reverse($steps)` as JSON.',
          'Print json_encode(array_reverse($steps))', 'echo json_encode(array_reverse($steps));\n',
          setup='$steps = [1, 2, 3];\n', include='array_reverse(', hint='array_reverse($steps)'),
    ]),
   ('iterating-arrays', 'Iterating arrays',
    '# Looping over arrays\n\n`foreach` is the everyday loop; `array_map`/`array_filter` transform.',
    '`foreach ($a as $i => $v)` gives the index and value.',
    [
     task('Loop and print', 'Loop over `$items` and print each one followed by a newline.',
          'foreach items: echo $x . "\\n"', 'foreach ($items as $x) {\n  echo $x . "\\n";\n}\n',
          setup='$items = ["a", "b", "c"];\n', include='foreach', hint='foreach ($items as $x)'),
     task('Loop with index', 'Loop `$people` and print `$i $name` per line.',
          'foreach ($people as $i => $name): echo "$i $name\\n"', 'foreach ($people as $i => $name) {\n  echo "$i $name\\n";\n}\n',
          setup='$people = ["Mo", "Jo"];\n', include='$i => $name', hint='foreach ($people as $i => $name)'),
     task('Map', 'Print each number in `$nums` squared with `array_map`, as JSON.',
          'Print json_encode(array_map(fn($n) => $n * $n, $nums))', 'echo json_encode(array_map(fn($n) => $n * $n, $nums));\n',
          setup='$nums = [1, 2, 3, 4];\n', include='array_map(', hint='array_map(fn($n) => $n * $n, $nums)'),
     task('Filter', 'Print only the even numbers in `$nums` (use `array_values`), as JSON.',
          'Print json_encode(array_values(array_filter($nums, fn($n) => $n % 2 === 0)))', 'echo json_encode(array_values(array_filter($nums, fn($n) => $n % 2 === 0)));\n',
          setup='$nums = [1, 2, 3, 4, 5, 6];\n', include='array_filter(', hint='array_filter keeps items where the function is true.'),
     task('Sum', 'Print the total of `$nums` with `array_sum`.',
          'Print array_sum($nums)', 'echo array_sum($nums);\n',
          setup='$nums = [10, 20, 30];\n', include='array_sum(', hint='array_sum($nums)'),
     task('Reduce', 'Print the product of `$nums` using `array_reduce`.',
          'Print array_reduce($nums, fn($c, $n) => $c * $n, 1)', 'echo array_reduce($nums, fn($c, $n) => $c * $n, 1);\n',
          setup='$nums = [1, 2, 3, 4];\n', include='array_reduce(', hint='array_reduce($nums, fn($c, $n) => $c * $n, 1)'),
     task('Largest', 'Print the largest value in `$nums` with `max`.',
          'Print max($nums)', 'echo max($nums);\n',
          setup='$nums = [4, 9, 1, 7];\n', include='max(', hint='max($nums)'),
     task('Join', 'Print `$words` joined by spaces with `implode`.',
          'Print implode(" ", $words)', 'echo implode(" ", $words);\n',
          setup='$words = ["php", "is", "fun"];\n', include='implode(', hint='implode(" ", $words)'),
    ]),
  ]),

 # ========================= MODULE 3: ASSOCIATIVE ARRAYS =========================
 ('assoc-arrays', 'Module 3: Associative arrays',
  'The same array type with string keys — PHP\'s dictionary.',
  '''# 🗂️ Associative Arrays — Quick Reference

```php
$u["name"], $u["age"] ?? "def", array_key_exists("name", $u)
$u["city"] = v, array_merge($a, $b), unset($u["age"])
array_keys($u), array_values($u), array_sum($u)
foreach ($u as $k => $v) { ... }
array_combine($keys, $vals), array_flip($a)
```''',
  [
   ('creating-assoc', 'Creating and accessing',
    '# Associative arrays\n\nKeys map to values with `=>`. Use `json_encode` to print.',
    'Use `??` to supply a fallback for a missing key.',
    [
     task('Read by key', 'Print the `"name"` value of `$user`.',
          'Print $user["name"]', 'echo $user["name"];\n',
          setup='$user = ["name" => "Ada", "age" => 36];\n', include='$user[', hint='$user["name"]'),
     task('Fallback with ??', 'Print `$user["age"] ?? "unknown"`.',
          'Print $user["age"] ?? "unknown"', 'echo $user["age"] ?? "unknown";\n',
          setup='$user = ["name" => "Ada"];\n', include='??', hint='?? supplies a default for a missing key.'),
     task('Key exists?', 'Print whether `"debug"` is a key in `$config` (json_encode the bool).',
          'Print json_encode(array_key_exists("debug", $config))', 'echo json_encode(array_key_exists("debug", $config));\n',
          setup='$config = ["debug" => true];\n', include='array_key_exists(', hint='array_key_exists("debug", $config)'),
     task('Number of keys', 'Print how many keys `$prices` has.',
          'Print count($prices)', 'echo count($prices);\n',
          setup='$prices = ["tea" => 2, "coffee" => 3];\n', include='count(', hint='count($prices)'),
     task('All keys', 'Print `array_keys($inv)` as JSON.',
          'Print json_encode(array_keys($inv))', 'echo json_encode(array_keys($inv));\n',
          setup='$inv = ["apple" => 3, "pear" => 5];\n', include='array_keys(', hint='array_keys($inv)'),
     task('All values', 'Print `array_values($inv)` as JSON.',
          'Print json_encode(array_values($inv))', 'echo json_encode(array_values($inv));\n',
          setup='$inv = ["apple" => 3, "pear" => 5];\n', include='array_values(', hint='array_values($inv)'),
     task('Nested access', 'Print `$data["a"]["b"]`.',
          'Print $data["a"]["b"]', 'echo $data["a"]["b"];\n',
          setup='$data = ["a" => ["b" => 9]];\n', include='["b"]', hint='$data["a"]["b"]'),
     task('Use a value in a calc', 'Print `$item["price"]` times `$item["qty"]`.',
          'Print $item["price"] * $item["qty"]', 'echo $item["price"] * $item["qty"];\n',
          setup='$item = ["price" => 4, "qty" => 3];\n', include='$item[', hint='$item["price"] * $item["qty"]'),
    ]),
   ('modifying-assoc', 'Modifying associative arrays',
    '# Updating a map\n\nAssign to add or overwrite, merge to combine, `unset` to remove.',
    'A new key inserts; an existing key overwrites.',
    [
     task('Add a key', 'Set `$scores["jo"] = 5`, then print `$scores` as JSON.',
          '$scores["jo"] = 5; print JSON', '$scores["jo"] = 5;\necho json_encode($scores);\n',
          setup='$scores = ["sam" => 1];\n', include='$scores[', hint='$scores["jo"] = 5'),
     task('Overwrite a key', 'Set `$scores["sam"] = 2`, then print `$scores` as JSON.',
          '$scores["sam"] = 2; print JSON', '$scores["sam"] = 2;\necho json_encode($scores);\n',
          setup='$scores = ["sam" => 1];\n', include='$scores[', hint='$scores["sam"] = 2'),
     task('Merge', 'Merge `["b" => 2]` into `$base` with `array_merge`, then print it as JSON.',
          '$base = array_merge($base, ["b" => 2]); print JSON', '$base = array_merge($base, ["b" => 2]);\necho json_encode($base);\n',
          setup='$base = ["a" => 1];\n', include='array_merge(', hint='array_merge($base, ["b" => 2])'),
     task('Remove a key', 'Remove the `"y"` key from `$d` with `unset`, then print it as JSON.',
          'unset($d["y"]); print JSON', 'unset($d["y"]);\necho json_encode($d);\n',
          setup='$d = ["x" => 1, "y" => 2];\n', include='unset(', hint='unset($d["y"])'),
     task('Tally with ??', 'Increment `$counts["a"]` twice using `($counts["a"] ?? 0) + 1`, then print as JSON.',
          '$counts["a"] = ($counts["a"] ?? 0) + 1; (twice); print JSON', '$counts["a"] = ($counts["a"] ?? 0) + 1;\n$counts["a"] = ($counts["a"] ?? 0) + 1;\necho json_encode($counts);\n',
          setup='$counts = [];\n', include='?? 0', hint='($counts["a"] ?? 0) + 1'),
     task('Build in a loop', 'Map each name in `$names` to its length, then print as JSON.',
          'foreach: $lengths[$n] = strlen($n); print JSON', '$lengths = [];\nforeach ($names as $n) {\n  $lengths[$n] = strlen($n);\n}\necho json_encode($lengths);\n',
          setup='$names = ["Mo", "Ada"];\n', include='strlen(', hint='$lengths[$n] = strlen($n)'),
     task('Combine keys and values', 'Build a map from `$keys` and `$vals` with `array_combine`, then print as JSON.',
          'Print json_encode(array_combine($keys, $vals))', 'echo json_encode(array_combine($keys, $vals));\n',
          setup='$keys = ["a", "b"];\n$vals = [1, 2];\n', include='array_combine(', hint='array_combine($keys, $vals)'),
     task('Flip keys and values', 'Print `array_flip($m)` as JSON.',
          'Print json_encode(array_flip($m))', 'echo json_encode(array_flip($m));\n',
          setup='$m = ["a" => 1, "b" => 2];\n', include='array_flip(', hint='array_flip swaps keys and values.'),
    ]),
   ('iterating-assoc', 'Iterating associative arrays',
    '# Looping over a map\n\n`array_keys`, `array_values`, and `foreach as $k => $v` cover the jobs.',
    'Looping `as $k => $v` gives the key and value at once.',
    [
     task('Loop keys', 'Loop `$prices` and print each key on its own line (loop `as $k => $v`).',
          'foreach ($prices as $k => $v): echo $k . "\\n"', 'foreach ($prices as $k => $v) {\n  echo $k . "\\n";\n}\n',
          setup='$prices = ["tea" => 2, "coffee" => 3];\n', include='=> $v', hint='foreach ($prices as $k => $v)'),
     task('Loop entries', 'Loop `$prices` and print `name cost` per line.',
          'foreach ($prices as $name => $cost): echo "$name $cost\\n"', 'foreach ($prices as $name => $cost) {\n  echo "$name $cost\\n";\n}\n',
          setup='$prices = ["tea" => 2, "coffee" => 3];\n', include='=> $cost', hint='foreach ($prices as $name => $cost)'),
     task('Sum the values', 'Print the total of `$cart`\'s values with `array_sum`.',
          'Print array_sum($cart)', 'echo array_sum($cart);\n',
          setup='$cart = ["a" => 10, "b" => 25];\n', include='array_sum(', hint='array_sum($cart)'),
     task('Largest value', 'Print the largest value in `$scores` with `max`.',
          'Print max($scores)', 'echo max($scores);\n',
          setup='$scores = ["a" => 4, "b" => 9, "c" => 1];\n', include='max(', hint='max($scores) works on the values.'),
     task('Sort by key', 'Sort `$inv` by key with `ksort`, then print it as JSON.',
          'ksort($inv); print json_encode($inv)', 'ksort($inv);\necho json_encode($inv);\n',
          setup='$inv = ["pear" => 5, "apple" => 3];\n', include='ksort(', hint='ksort sorts by key in place.'),
     task('Find the key for a value', 'Print the key in `$ages` whose value is `30`, using `array_search`.',
          'Print array_search(30, $ages)', 'echo array_search(30, $ages);\n',
          setup='$ages = ["mo" => 30, "jo" => 25];\n', include='array_search(', hint='array_search(30, $ages)'),
     task('Values to a list', 'Print `array_values($inv)` as JSON.',
          'Print json_encode(array_values($inv))', 'echo json_encode(array_values($inv));\n',
          setup='$inv = ["apple" => 3, "pear" => 5];\n', include='array_values(', hint='array_values($inv)'),
     task('Tally values', 'Count each letter in `$letters` with `array_count_values`, then print as JSON.',
          'Print json_encode(array_count_values($letters))', 'echo json_encode(array_count_values($letters));\n',
          setup='$letters = ["a", "b", "a", "a"];\n', include='array_count_values(', hint='array_count_values tallies occurrences.'),
    ]),
  ]),

 # ========================= MODULE 4: NUMBERS & MATH =========================
 ('numbers', 'Module 4: Numbers and math',
  'Arithmetic operators and PHP\'s built-in math functions.',
  '''# 🔢 Numbers & Math — Quick Reference

```php
+ - * /  intdiv(a, b)  %  **
intval($s), floatval($s), round($x, 2), abs($x)
min($a), max($a), array_sum($a), pow(a, b)
sqrt($x), floor($x), ceil($x), M_PI
```''',
  [
   ('arithmetic', 'Arithmetic operators',
    '# Numbers\n\nThe everyday operators. `intdiv` does integer division.',
    'Write the calculation as code; don\'t print the answer directly.',
    [
     task('Add', 'Print `45 + 27`.', 'Print 45 + 27', 'echo 45 + 27;\n', include='+', hint='echo 45 + 27;'),
     task('Subtract', 'Print `100 - 37`.', 'Print 100 - 37', 'echo 100 - 37;\n', include='-', hint='echo 100 - 37;'),
     task('Multiply', 'Print `12 * 8`.', 'Print 12 * 8', 'echo 12 * 8;\n', include='*', hint='echo 12 * 8;'),
     task('Divide', 'Print `9 / 4`.', 'Print 9 / 4', 'echo 9 / 4;\n', include=' / ', hint='echo 9 / 4;'),
     task('Integer divide', 'Print `intdiv(17, 5)`.', 'Print intdiv(17, 5)', 'echo intdiv(17, 5);\n', include='intdiv(', hint='intdiv(17, 5) -> 3'),
     task('Remainder', 'Print `17 % 5`.', 'Print 17 % 5', 'echo 17 % 5;\n', include='%', hint='% is the remainder.'),
     task('Power', 'Print `2 ** 10`.', 'Print 2 ** 10', 'echo 2 ** 10;\n', include='**', hint='** raises to a power.'),
     task('Order of operations', 'Print `(2 + 3) * 4` using parentheses.', 'Print (2 + 3) * 4', 'echo (2 + 3) * 4;\n', include='(2 + 3)', hint='Parentheses force the + first.'),
    ]),
   ('converting-numbers', 'Converting and rounding',
    '# Converting numbers\n\nParse strings into numbers and round results.',
    '`round($x, $n)` rounds to n decimal places.',
    [
     task('Text to int', 'Use `intval("42")` and print it doubled.',
          'Print intval("42") * 2', 'echo intval("42") * 2;\n', include='intval(', hint='intval("42") is 42.'),
     task('Text to float', 'Print `floatval("3.14")`.',
          'Print floatval("3.14")', 'echo floatval("3.14");\n', include='floatval(', hint='floatval("3.14")'),
     task('Round to whole', 'Print `round(3.7)`.',
          'Print round(3.7)', 'echo round(3.7);\n', include='round(', hint='round(3.7) -> 4'),
     task('Round to 2 decimals', 'Print `round(3.14159, 2)`.',
          'Print round(3.14159, 2)', 'echo round(3.14159, 2);\n', include='round(', hint='round(3.14159, 2)'),
     task('Absolute value', 'Print `abs(-8)`.',
          'Print abs(-8)', 'echo abs(-8);\n', include='abs(', hint='abs(-8) -> 8'),
     task('Truncate via cast', 'Print `(int) 5.9` — casting to int chops the decimals.',
          'Print (int) 5.9', 'echo (int) 5.9;\n', include='(int)', hint='(int) 5.9 -> 5'),
     task('Number to string', 'Print `"Score: " . strval($score)`.',
          'Print "Score: " . strval($score)', 'echo "Score: " . strval($score);\n',
          setup='$score = 99;\n', include='strval(', hint='strval($score) makes the number a string.'),
     task('Float remainder', 'Print `fmod(17.5, 5)`.',
          'Print fmod(17.5, 5)', 'echo fmod(17.5, 5);\n', include='fmod(', hint='fmod is % for floats.'),
    ]),
   ('math-functions', 'Built-in math functions',
    '# Math functions\n\nThese ship with PHP — no import needed.',
    '`min`/`max` accept an array or several arguments.',
    [
     task('Smallest', 'Print the smallest number in `$temps` with `min`.',
          'Print min($temps)', 'echo min($temps);\n',
          setup='$temps = [14, 9, 21, 17];\n', include='min(', hint='min($temps)'),
     task('Largest', 'Print the largest number in `$temps` with `max`.',
          'Print max($temps)', 'echo max($temps);\n',
          setup='$temps = [14, 9, 21, 17];\n', include='max(', hint='max($temps)'),
     task('Total', 'Print the sum of `$nums` with `array_sum`.',
          'Print array_sum($nums)', 'echo array_sum($nums);\n',
          setup='$nums = [10, 20, 30];\n', include='array_sum(', hint='array_sum($nums)'),
     task('Power with pow', 'Print `pow(2, 8)`.',
          'Print pow(2, 8)', 'echo pow(2, 8);\n', include='pow(', hint='pow(2, 8)'),
     task('Square root', 'Print `sqrt(144)`.',
          'Print sqrt(144)', 'echo sqrt(144);\n', include='sqrt(', hint='sqrt(144)'),
     task('Round down', 'Print `floor(4.7)`.',
          'Print floor(4.7)', 'echo floor(4.7);\n', include='floor(', hint='floor always rounds down.'),
     task('Round up', 'Print `ceil(4.1)`.',
          'Print ceil(4.1)', 'echo ceil(4.1);\n', include='ceil(', hint='ceil always rounds up.'),
     task('Circle area', 'Print the area of a circle with radius `$r`, to 2 decimals, using `M_PI`.',
          'Print round(M_PI * $r ** 2, 2)', 'echo round(M_PI * $r ** 2, 2);\n',
          setup='$r = 2;\n', include='M_PI', hint='M_PI * $r ** 2'),
    ]),
  ]),

 # ========================= MODULE 5: SET OPS & DESTRUCTURING =========================
 ('sets-and-destructuring', 'Module 5: Set operations and destructuring',
  'PHP has no Set type — arrays do the job with array_unique, array_intersect, array_diff. Plus list destructuring.',
  '''# 🎯 Sets & Destructuring — Quick Reference

```php
array_unique($a), in_array($x, $a), array_count_values($a)
array_intersect($a, $b), array_diff($a, $b)
array_values(array_unique(array_merge($a, $b)))  // union
[$x, $y] = [10, 20], [$a, $b] = [$b, $a]
function f() { return [1, 2]; }
```''',
  [
   ('unique-values', 'Unique values and membership',
    '# Unique values\n\n`array_unique` removes duplicates — PHP\'s stand-in for a set.',
    '`array_unique` keeps original keys, so wrap it in `array_values` to reindex.',
    [
     task('Dedup', 'Print the unique values of `$tags` (reindexed) as JSON.',
          'Print json_encode(array_values(array_unique($tags)))', 'echo json_encode(array_values(array_unique($tags)));\n',
          setup='$tags = ["a", "b", "a", "c", "b"];\n', include='array_unique(', hint='array_values(array_unique($tags))'),
     task('Membership', 'Print whether `"admin"` is in `$allowed` (json_encode the bool).',
          'Print json_encode(in_array("admin", $allowed))', 'echo json_encode(in_array("admin", $allowed));\n',
          setup='$allowed = ["admin", "editor"];\n', include='in_array(', hint='in_array("admin", $allowed)'),
     task('Count unique', 'Print how many unique values are in `$nums`.',
          'Print count(array_unique($nums))', 'echo count(array_unique($nums));\n',
          setup='$nums = [1, 2, 2, 3, 3, 3];\n', include='array_unique(', hint='count(array_unique($nums))'),
     task('Tally values', 'Print `array_count_values($votes)` as JSON.',
          'Print json_encode(array_count_values($votes))', 'echo json_encode(array_count_values($votes));\n',
          setup='$votes = ["a", "b", "a", "a"];\n', include='array_count_values(', hint='array_count_values tallies occurrences.'),
     task('Unique characters', 'Print the unique characters of `$word` (reindexed) as JSON.',
          'Print json_encode(array_values(array_unique(str_split($word))))', 'echo json_encode(array_values(array_unique(str_split($word))));\n',
          setup='$word = "mississippi";\n', include='str_split(', hint='str_split($word) makes an array of characters.'),
     task('Find the position', 'Print the index of `"kim"` in `$users` using `array_search`.',
          'Print array_search("kim", $users)', 'echo array_search("kim", $users);\n',
          setup='$users = ["sam", "jo", "kim"];\n', include='array_search(', hint='array_search("kim", $users)'),
     task('Sort the unique values', 'Dedup `$s`, sort it, then print as JSON.',
          '$u = array_unique($s); sort($u); print JSON', '$u = array_unique($s);\nsort($u);\necho json_encode($u);\n',
          setup='$s = [3, 1, 2, 2, 1];\n', include='array_unique(', hint='array_unique then sort'),
     task('Fast lookup with flip', 'Use `array_flip($ids)` then `isset` to print whether `42` is present (json_encode the bool).',
          'Print json_encode(isset(array_flip($ids)[42]))', '$lookup = array_flip($ids);\necho json_encode(isset($lookup[42]));\n',
          setup='$ids = [7, 42, 99];\n', include='array_flip(', hint='array_flip turns values into keys for fast isset lookups.'),
    ]),
   ('set-operations', 'Set operations',
    '# Comparing arrays\n\n`array_intersect`, `array_diff`, and `array_merge` answer shared/different/combined.',
    'These keep original keys — wrap in `array_values` for clean JSON.',
    [
     task('Intersection', 'Print the shared items of `$a` and `$b` (reindexed) as JSON.',
          'Print json_encode(array_values(array_intersect($a, $b)))', 'echo json_encode(array_values(array_intersect($a, $b)));\n',
          setup='$a = [1, 2, 3];\n$b = [2, 3, 4];\n', include='array_intersect(', hint='array_intersect($a, $b)'),
     task('Difference', 'Print items in `$a` but not `$b` (reindexed) as JSON.',
          'Print json_encode(array_values(array_diff($a, $b)))', 'echo json_encode(array_values(array_diff($a, $b)));\n',
          setup='$a = [1, 2, 3];\n$b = [3];\n', include='array_diff(', hint='array_diff($a, $b)'),
     task('Union', 'Print the union of `$a` and `$b` (merge, unique, sort, reindex) as JSON.',
          'Build union, print JSON', '$u = array_values(array_unique(array_merge($a, $b)));\nsort($u);\necho json_encode($u);\n',
          setup='$a = [1, 2, 3];\n$b = [3, 4];\n', include='array_merge(', hint='array_unique(array_merge($a, $b))'),
     task('Symmetric difference', 'Print items in exactly one of `$a`/`$b` (reindexed) as JSON.',
          'Build symmetric difference, print JSON', '$sym = array_merge(array_diff($a, $b), array_diff($b, $a));\necho json_encode(array_values($sym));\n',
          setup='$a = [1, 2];\n$b = [2, 3];\n', include='array_diff(', hint='merge of both one-way diffs'),
     task('Subset check', 'Print whether every item of `$a` is in `$b` using `array_diff` and `empty` (json_encode the bool).',
          'Print json_encode(empty(array_diff($a, $b)))', 'echo json_encode(empty(array_diff($a, $b)));\n',
          setup='$a = [1, 2];\n$b = [1, 2, 3];\n', include='array_diff(', hint='If array_diff($a, $b) is empty, a is a subset of b.'),
     task('Common to two lists', 'Print how many values `$x` and `$y` share, using `array_intersect`.',
          'Print count(array_intersect($x, $y))', 'echo count(array_intersect($x, $y));\n',
          setup='$x = [1, 2, 3];\n$y = [2, 3, 4];\n', include='array_intersect(', hint='count(array_intersect($x, $y))'),
     task('Only in the first', 'Print how many values are in `$x` but not `$y`, using `array_diff`.',
          'Print count(array_diff($x, $y))', 'echo count(array_diff($x, $y));\n',
          setup='$x = [1, 2, 3];\n$y = [2, 3, 4];\n', include='array_diff(', hint='count(array_diff($x, $y))'),
     task('Intersect and reindex', 'Print the shared items of `$a` and `$b`, reindexed, as JSON.',
          'Print json_encode(array_values(array_intersect($a, $b)))', 'echo json_encode(array_values(array_intersect($a, $b)));\n',
          setup='$a = ["x", "y", "z"];\n$b = ["y", "z", "w"];\n', include='array_values(', hint='array_values(array_intersect($a, $b))'),
    ]),
   ('destructuring', 'Destructuring and multiple returns',
    '# List destructuring\n\nPull values out of arrays into variables — and return several at once.',
    'A function can return an array, and the caller destructures it with `[$a, $b] = ...`.',
    [
     task('List destructuring', 'Destructure `[10, 20]` into `$x` and `$y`, then print `$x` then `$y` on separate lines.',
          '[$x, $y] = [10, 20]; print each', '[$x, $y] = [10, 20];\necho $x . "\\n";\necho $y;\n',
          include='[$x, $y]', hint='[$x, $y] = [10, 20];'),
     task('Destructure by key', 'Destructure the `"name"` key of the array into `$name`, then print it.',
          '["name" => $name] = $rec; print $name', '["name" => $name] = $rec;\necho $name;\n',
          setup='$rec = ["name" => "Ada", "age" => 36];\n', include='"name" => $name', hint='["name" => $name] = $rec;'),
     task('Swap two variables', 'Swap `$a` and `$b` using list assignment, then print `"$a $b"`.',
          '[$a, $b] = [$b, $a]; print "$a $b"', '[$a, $b] = [$b, $a];\necho "$a $b";\n',
          setup='$a = 1;\n$b = 2;\n', include='[$a, $b] = [$b, $a]', hint='[$a, $b] = [$b, $a];'),
     task('Skip an element', 'From `[1, 2, 3]`, capture only the middle value into `$mid` and print it.',
          '[, $mid, ] = [1, 2, 3]; print $mid', '[, $mid, ] = [1, 2, 3];\necho $mid;\n',
          include='[, $mid', hint='Leave the slot empty to skip it: [, $mid, ].'),
     task('Length of an array', 'Print how many items are in `$t`.',
          'Print count($t)', 'echo count($t);\n',
          setup='$t = [1, 2, 3, 4];\n', include='count(', hint='count($t)'),
     task('Return multiple values', 'Define `minMax($xs)` returning `[min($xs), max($xs)]`; call on `$data`, destructure, print `$lo` then `$hi`.',
          'Define minMax, destructure [$lo, $hi], print each', 'function minMax($xs) {\n  return [min($xs), max($xs)];\n}\n[$lo, $hi] = minMax($data);\necho $lo . "\\n";\necho $hi;\n',
          setup='$data = [4, 9, 1];\n', include='return [min($xs), max($xs)]', hint='return [min($xs), max($xs)];'),
     task('Destructure in a loop', 'Loop over `$pairs` (list of `[name, age]`) destructuring each, and print `name age` per line.',
          'foreach ($pairs as [$name, $age]): echo "$name $age\\n"', 'foreach ($pairs as [$name, $age]) {\n  echo "$name $age\\n";\n}\n',
          setup='$pairs = [["Mo", 30], ["Jo", 25]];\n', include='[$name, $age]', hint='foreach ($pairs as [$name, $age])'),
     task('Swap items in an array', 'Print `[$pair[1], $pair[0]]` as JSON — the pair swapped.',
          'Print json_encode([$pair[1], $pair[0]])', 'echo json_encode([$pair[1], $pair[0]]);\n',
          setup='$pair = ["a", "b"];\n', include='$pair[', hint='[$pair[1], $pair[0]]'),
    ]),
  ]),

 # ========================= MODULE 6: ARRAY FUNCTIONS =========================
 ('array-functions', 'Module 6: Powerful array functions',
  'PHP\'s array_* functions are a deep toolbox — map, filter, reduce and friends.',
  '''# 🛠️ Array Functions — Quick Reference

```php
array_map(fn, $a), array_filter($a, fn), array_column($rows, "k")
array_combine($keys, $vals), array_search($x, $a)
array_reduce($a, fn, init), usort($a, fn), range(1, 5)
array_reverse($a), array_sum($a), in_array(true, $a, true)
```''',
  [
   ('transform-select', 'Transform and select',
    '# array_map and array_filter\n\nReturn new arrays without touching the original. Arrow functions keep them short.',
    '`array_filter` keeps original keys — wrap in `array_values` to reindex.',
    [
     task('Map', 'Print each number in `$nums` squared with `array_map`, as JSON.',
          'Print json_encode(array_map(fn($n) => $n * $n, $nums))', 'echo json_encode(array_map(fn($n) => $n * $n, $nums));\n',
          setup='$nums = [1, 2, 3];\n', include='array_map(', hint='array_map(fn($n) => $n * $n, $nums)'),
     task('Map to strings', 'Print `array_map("strval", $nums)` as JSON.',
          'Print json_encode(array_map("strval", $nums))', 'echo json_encode(array_map("strval", $nums));\n',
          setup='$nums = [1, 2, 3];\n', include='array_map(', hint='array_map("strval", $nums)'),
     task('Filter', 'Print only the even numbers in `$nums` (reindexed) as JSON.',
          'Print json_encode(array_values(array_filter($nums, fn($n) => $n % 2 === 0)))', 'echo json_encode(array_values(array_filter($nums, fn($n) => $n % 2 === 0)));\n',
          setup='$nums = [1, 2, 3, 4, 5, 6];\n', include='array_filter(', hint='array_filter($nums, fn($n) => $n % 2 === 0)'),
     task('Pluck a column', 'Print the `"n"` field of every row in `$users` with `array_column`, as JSON.',
          'Print json_encode(array_column($users, "n"))', 'echo json_encode(array_column($users, "n"));\n',
          setup='$users = [["n" => "a", "age" => 30], ["n" => "b", "age" => 17]];\n', include='array_column(', hint='array_column($users, "n")'),
     task('Combine into a map', 'Build a map from `$keys` and `$vals` with `array_combine`, print as JSON.',
          'Print json_encode(array_combine($keys, $vals))', 'echo json_encode(array_combine($keys, $vals));\n',
          setup='$keys = ["a", "b"];\n$vals = [1, 2];\n', include='array_combine(', hint='array_combine($keys, $vals)'),
     task('Keys matching a value', 'Print the keys of `$a` whose value is `1`, with `array_keys($a, 1)`, as JSON.',
          'Print json_encode(array_keys($a, 1))', 'echo json_encode(array_keys($a, 1));\n',
          setup='$a = ["x" => 1, "y" => 2, "z" => 1];\n', include='array_keys(', hint='array_keys($a, 1) finds keys with that value.'),
     task('Filter truthy', 'Print only the non-empty strings in `$parts` (reindexed) as JSON.',
          'Print json_encode(array_values(array_filter($parts)))', 'echo json_encode(array_values(array_filter($parts)));\n',
          setup='$parts = ["a", "", "b", "", "c"];\n', include='array_filter(', hint='array_filter with no callback drops falsy values.'),
     task('Sum of mapped values', 'Print the sum of each number in `$nums` squared, using `array_map` and `array_sum`.',
          'Print array_sum(array_map(fn($n) => $n * $n, $nums))', 'echo array_sum(array_map(fn($n) => $n * $n, $nums));\n',
          setup='$nums = [1, 2, 3, 4];\n', include='array_map(', hint='array_sum(array_map(...))'),
    ]),
   ('reduce-sort', 'Reduce and sort',
    '# array_reduce and usort\n\nFold an array to one value, or reorder it with a custom comparison.',
    '`array_reduce` is the general tool behind sum, product, and custom folds.',
    [
     task('Reduce to a sum', 'Print the sum of `$nums` with `array_reduce`.',
          'Print array_reduce($nums, fn($c, $n) => $c + $n, 0)', 'echo array_reduce($nums, fn($c, $n) => $c + $n, 0);\n',
          setup='$nums = [4, 8, 2, 6];\n', include='array_reduce(', hint='array_reduce($nums, fn($c, $n) => $c + $n, 0)'),
     task('Reduce to a product', 'Print the product of `$nums` with `array_reduce`.',
          'Print array_reduce($nums, fn($c, $n) => $c * $n, 1)', 'echo array_reduce($nums, fn($c, $n) => $c * $n, 1);\n',
          setup='$nums = [1, 2, 3, 4];\n', include='array_reduce(', hint='start at 1 for a product'),
     task('Sort by a key', 'Sort `$words` by length with `usort`, then print as JSON.',
          'usort($words, fn($a, $b) => strlen($a) - strlen($b)); print JSON', 'usort($words, fn($a, $b) => strlen($a) - strlen($b));\necho json_encode($words);\n',
          setup='$words = ["pear", "fig", "apple"];\n', include='usort(', hint='usort with a comparator'),
     task('Sort descending', 'Sort `$nums` high-to-low with `usort`, then print as JSON.',
          'usort($nums, fn($a, $b) => $b - $a); print JSON', 'usort($nums, fn($a, $b) => $b - $a);\necho json_encode($nums);\n',
          setup='$nums = [3, 10, 2];\n', include='usort(', hint='fn($a, $b) => $b - $a'),
     task('Smallest', 'Print the smallest of `$nums` with `min`.',
          'Print min($nums)', 'echo min($nums);\n',
          setup='$nums = [4, 8, 2, 6];\n', include='min(', hint='min($nums)'),
     task('Largest', 'Print the largest of `$nums` with `max`.',
          'Print max($nums)', 'echo max($nums);\n',
          setup='$nums = [4, 8, 2, 6];\n', include='max(', hint='max($nums)'),
     task('Reverse', 'Print `array_reverse($nums)` as JSON.',
          'Print json_encode(array_reverse($nums))', 'echo json_encode(array_reverse($nums));\n',
          setup='$nums = [1, 2, 3];\n', include='array_reverse(', hint='array_reverse($nums)'),
     task('Join', 'Print `$words` joined by `-` with `implode`.',
          'Print implode("-", $words)', 'echo implode("-", $words);\n',
          setup='$words = ["learn", "php", "fast"];\n', include='implode(', hint='implode("-", $words)'),
    ]),
   ('test-build', 'Testing and building',
    '# Any, all, and building up\n\nAnswer yes/no questions over an array, and build new structures.',
    'For "all truthy", compare the filtered count to the original count.',
    [
     task('Any true?', 'Print whether any item in `$flags` is true, with `in_array(true, $flags, true)` (json_encode the bool).',
          'Print json_encode(in_array(true, $flags, true))', 'echo json_encode(in_array(true, $flags, true));\n',
          setup='$flags = [false, false, true];\n', include='in_array(', hint='in_array(true, $flags, true)'),
     task('All truthy?', 'Print whether every item in `$checks` is truthy, comparing counts (json_encode the bool).',
          'Print json_encode(count(array_filter($checks)) === count($checks))', 'echo json_encode(count(array_filter($checks)) === count($checks));\n',
          setup='$checks = [true, true, false];\n', include='array_filter(', hint='count(array_filter($checks)) === count($checks)'),
     task('Range of numbers', 'Print `range(1, 5)` as JSON.',
          'Print json_encode(range(1, 5))', 'echo json_encode(range(1, 5));\n',
          include='range(', hint='range(1, 5) is [1, 2, 3, 4, 5]'),
     task('Count matches', 'Print how many numbers in `$nums` are even, using `array_filter` and `count`.',
          'Print count(array_filter($nums, fn($n) => $n % 2 === 0))', 'echo count(array_filter($nums, fn($n) => $n % 2 === 0));\n',
          setup='$nums = [1, 2, 3, 4, 5, 6];\n', include='array_filter(', hint='count(array_filter(...))'),
     task('Build a count map', 'Tally `$votes` into a map with `array_reduce`, then print as JSON.',
          'array_reduce votes into counts, print JSON', '$counts = array_reduce($votes, function ($acc, $v) {\n  $acc[$v] = ($acc[$v] ?? 0) + 1;\n  return $acc;\n}, []);\necho json_encode($counts);\n',
          setup='$votes = ["a", "b", "a", "a"];\n', include='array_reduce(', hint='$acc[$v] = ($acc[$v] ?? 0) + 1'),
     task('Sort rows by a field', 'Sort `$people` by `age` ascending with `usort`, then print as JSON.',
          'usort($people, fn($a, $b) => $a["age"] - $b["age"]); print JSON', 'usort($people, fn($a, $b) => $a["age"] - $b["age"]);\necho json_encode($people);\n',
          setup='$people = [["n" => "a", "age" => 30], ["n" => "b", "age" => 18]];\n', include='usort(', hint='usort with $a["age"] - $b["age"]'),
     task('Filter then map', 'Print the squares of only the even numbers in `$nums` (reindexed) as JSON.',
          'Filter evens, map squares, reindex, print JSON', '$evens = array_filter($nums, fn($n) => $n % 2 === 0);\necho json_encode(array_values(array_map(fn($n) => $n * $n, $evens)));\n',
          setup='$nums = [1, 2, 3, 4, 5, 6];\n', include='array_filter(', hint='filter then array_map'),
     task('Position-wise sums', 'Given `$a` and `$b`, print their position-wise sums as JSON using `array_map`.',
          'Print json_encode(array_map(fn($x, $y) => $x + $y, $a, $b))', 'echo json_encode(array_map(fn($x, $y) => $x + $y, $a, $b));\n',
          setup='$a = [1, 2, 3];\n$b = [10, 20, 30];\n', include='array_map(', hint='array_map with two arrays pairs them up.'),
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
        'slug': 'php-common-functions',
        'title': 'PHP: Common Functions',
        'description': ('A practical tour of the PHP functions you use every day — for '
                        'strings, arrays, associative arrays, numbers, set operations, and '
                        'the powerful array_* toolbox. Every step is a hands-on task: read '
                        'the goal, write the code, run it.'),
        'language': 'php', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 25, 'minAge': 14, 'difficulty': 'BEGINNER', 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'php-common-functions.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_check = sum(1 for m in course['modules'] for l in m['lessons'] for s in l['steps'] if s['codeCheck'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} task-steps ({n_check} with codeCheck).")
