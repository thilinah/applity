#!/usr/bin/env python3
"""
Generate seeds/courses/python-for-joeys.json — "Python for Joeys", a gentle, playful
Python course for 6-7 year olds (🦘 kangaroo theme).

Every step is a tiny hands-on TASK: a `# Write your code here` scaffold, with
`expectedOutput` computed by EXECUTING a reference solution (so it can't be wrong),
and a friendly `codeCheck` so the learner can't submit nothing. No "Your turn" steps.
Each module ends with one small function-style challenge (test cases verified by
running a reference solution).

Run:  python3 wp/scripts/build-python-for-joeys.py
"""
import json, subprocess, sys, os

def run_stdout(code: str) -> str:
    p = subprocess.run([sys.executable, '-c', code], capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'Step snippet failed:\n{code}\n--- stderr ---\n{p.stderr}')
    return p.stdout.rstrip('\n')

def run_value(solution: str, fn: str, args: list):
    src = (solution + "\nimport json, sys\n_a = json.loads(sys.stdin.read())\n"
           f"sys.stdout.write(json.dumps({fn}(*_a)))\n")
    p = subprocess.run([sys.executable, '-c', src], input=json.dumps(args), capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f'Challenge {fn} failed on {args!r}:\n{p.stderr}')
    return json.loads(p.stdout)

def task(title, instructions, answer, setup='', include=None, hint=None, xp=2):
    """One tiny task. `answer` is the hidden solution (run to get expectedOutput);
    `setup` lines (if any) are shown to the learner and run as part of the solution."""
    scaffold = setup + '# Write your code here\n'
    solution = setup + answer
    expected = run_stdout(solution)
    code_check = None
    if include:
        toks = [include] if isinstance(include, str) else list(include)
        for t in toks:
            if t not in solution:
                raise SystemExit(f'codeCheck token {t!r} not in solution of {title!r}')
        disp = toks[0].strip().strip('.').rstrip('(')
        code_check = {'include': toks, 'message': f'Use `{disp}` in your code! 🦘'}
    instr = instructions + f'\n\n**Python should show:**\n```\n{expected}\n```'
    return {'title': title, 'instructions': instr, 'starterCode': scaffold,
            'expectedOutput': expected, 'hint': hint, 'codeCheck': code_check, 'xp': xp}

# ─── Module challenge (function-style, verified) ─────────────────────────────
def challenge(slug, title, fn, blurb, test_args, starter, solution, topic):
    cases = []
    for args in test_args:
        cases.append({'args': args, 'expected': run_value(solution, fn, args),
                      'label': f'example {len(cases) + 1}'})
    examples = '\n'.join('- `' + fn + '(' + ', '.join(json.dumps(a) for a in c['args']) + ')` → `'
                         + json.dumps(c['expected']) + '`' for c in cases[:3])
    desc = (f"# 🏆 Joey's Challenge: {title}\n\n{blurb}\n\n**Examples:**\n{examples}\n\n"
            f"_Fill in the function `{fn}` and **return** the answer (don't print it)._")
    return {'slug': slug, 'title': title, 'description': desc, 'difficulty': 'EASY',
            'starterCode': starter, 'testCases': cases, 'maxScore': 100, 'language': 'python',
            'functionName': fn, 'visibleTestCount': 3, 'topic': topic, 'sortOrder': 1}

# ─── Course content ──────────────────────────────────────────────────────────
# Each module: (slug, title, description, quickReference, [lessons], challenge)
# Each lesson: (slug, title, content_md, coachTip, [tasks])
MODULES = [
 # ===================== MODULE 1: SAY HELLO =====================
 ('say-hello', "Module 1: G'day! Say Hello 🦘",
  "Meet Python! Learn to make the computer say things with print.",
  "# 🦘 Quick Reference\n\n```python\nprint(\"Hi!\")      # show words (keep the quotes!)\nprint(\"🦘\")       # show an emoji\nprint(\"a\")\nprint(\"b\")        # two prints = two lines\n```",
  [
   ('make-python-talk', 'Make Python talk 🗣️',
    "# 🦘 Make Python talk!\n\nPython has a magic word: **print**. Whatever you put inside the brackets and quotes, Python shows on the screen!\n\n```python\nprint(\"Hello!\")\n```\n\nYour turn — try it below! 👇",
    "Words go inside quotes and round brackets: print(\"like this\"). 🦘",
    [
     task('Say Hi', 'Make Python show the word **Hi**.', 'print("Hi")\n', include='print', hint='print("Hi")'),
     task('Say Hello!', 'Make Python show **Hello!**', 'print("Hello!")\n', include='print', hint='print("Hello!")'),
     task('Joey hops', 'Make Python show **HOP**.', 'print("HOP")\n', include='print', hint='print("HOP")'),
     task('Show a kangaroo', 'Make Python show the kangaroo emoji **🦘**.', 'print("🦘")\n', include='print', hint='print("🦘")'),
     task('Two lines', 'Show **Hi** on the first line and **Joey** on the next line. (Use print twice!)',
          'print("Hi")\nprint("Joey")\n', include='print', hint='print("Hi") then print("Joey") on the next line.'),
    ]),
   ('joey-says', 'Joey says... 💬',
    "# 💬 Joey can say anything!\n\nYou can print any words you like. Let's make Joey chatty! 🦘",
    "You can print sentences too — just keep all the words inside the quotes. 🦘",
    [
     task('I am Joey', 'Make Python show **I am Joey**.', 'print("I am Joey")\n', include='print', hint='print("I am Joey")'),
     task('I can code', 'Make Python show **I can code!**', 'print("I can code!")\n', include='print', hint='print("I can code!")'),
     task('Big smile', 'Make Python show a smiley face **😀**.', 'print("😀")\n', include='print', hint='print("😀")'),
     task('Jump jump jump', 'Make Python show **Jump Jump Jump**.', 'print("Jump Jump Jump")\n', include='print', hint='print("Jump Jump Jump")'),
     task('A little song', 'Show three lines: **La**, then **La**, then **La**. (Use print three times!)',
          'print("La")\nprint("La")\nprint("La")\n', include='print', hint='print("La") three times, each on its own line.'),
    ]),
  ],
  challenge('say-hello/say-hi', 'Say Hi to a Friend', 'greet',
            "Joey wants to say hi! Return the words **Hi, NAME!** for whatever `name` you get.",
            [["Joey"], ["Sam"], ["Ada"]],
            'def greet(name):\n    # Return "Hi, " then the name then "!"\n    return ""\n',
            'def greet(name):\n    return "Hi, " + name + "!"\n', 'strings')),

 # ===================== MODULE 2: COUNTING HOPS =====================
 ('counting-hops', 'Module 2: Counting Hops 🔢',
  'Python is great at numbers! Add, take away, and count.',
  "# 🔢 Quick Reference\n\n```python\nprint(7)        # numbers have NO quotes\nprint(2 + 3)    # add  -> 5\nprint(5 - 2)    # take away -> 3\nprint(3 * 2)    # times -> 6\n```",
  [
   ('numbers', 'Numbers 🔢',
    "# 🔢 Numbers!\n\nNumbers don't need quotes. And Python can do maths for you! Try **+** to add. 🦘",
    "Numbers go WITHOUT quotes. print(2 + 3) shows 5! 🦘",
    [
     task('Show a number', 'Make Python show the number **7** (numbers have no quotes!).', 'print(7)\n', include='print', hint='print(7)'),
     task('Add them up', 'Make Python add **2 + 3** and show the answer.', 'print(2 + 3)\n', include='+', hint='print(2 + 3)'),
     task('Big add', 'Make Python add **10 + 10**.', 'print(10 + 10)\n', include='+', hint='print(10 + 10)'),
     task('Take away', 'Make Python work out **5 - 2** (take away).', 'print(5 - 2)\n', include='-', hint='print(5 - 2)'),
     task('Add three', 'Make Python add **3 + 4 + 5**.', 'print(3 + 4 + 5)\n', include='+', hint='print(3 + 4 + 5)'),
    ]),
   ('how-many-hops', 'How many hops? 🦘',
    "# 🦘 Counting hops\n\nUse **\\*** for *times* (like 3 lots of 2). Let's count Joey's hops!",
    "The star * means 'times'. 3 * 2 is 6! 🦘",
    [
     task('Two and two', 'Make Python add **2 + 2**.', 'print(2 + 2)\n', include='+', hint='print(2 + 2)'),
     task('Three times two', 'Make Python work out **3 \\* 2** (3 times 2).', 'print(3 * 2)\n', include='*', hint='print(3 * 2)'),
     task('Four times five', 'Make Python work out **4 \\* 5**.', 'print(4 * 5)\n', include='*', hint='print(4 * 5)'),
     task('Almost a hundred', 'Make Python work out **100 - 1**.', 'print(100 - 1)\n', include='-', hint='print(100 - 1)'),
     task('Lots of hops', 'Make Python work out **5 \\* 5**.', 'print(5 * 5)\n', include='*', hint='print(5 * 5)'),
    ]),
  ],
  challenge('counting-hops/add-up', 'Add Them Up', 'addUp',
            "Joey counts two piles of hops. Return the total of `a` and `b` added together.",
            [[2, 3], [10, 4], [0, 0], [7, 8]],
            'def addUp(a, b):\n    # Return a plus b\n    return 0\n',
            'def addUp(a, b):\n    return a + b\n', 'numbers')),

 # ===================== MODULE 3: JOEY'S WORDS =====================
 ('joeys-words', "Module 3: Joey's Words 📦",
  'Save words in boxes (variables) and stick words together.',
  "# 📦 Quick Reference\n\n```python\nname = \"Joey\"     # a box that holds a word\nprint(name)        # show what's in the box -> Joey\nprint(\"Hi \" + name)   # stick words with +\nprint(\"🦘\" * 3)        # repeat with *\n```",
  [
   ('magic-boxes', 'Magic boxes 📦',
    "# 📦 Magic boxes (variables)\n\nA **variable** is a box with a name. You put something in it, then use it later!\n\n```python\nname = \"Joey\"\nprint(name)\n```",
    "Make a box with =, then print the box's name to see inside it. 📦",
    [
     task('Joey in a box', 'Make a box called `name` holding **Joey**, then print it.\n\n```python\nname = "Joey"\nprint(name)\n```',
          'name = "Joey"\nprint(name)\n', include='name', hint='name = "Joey"  then  print(name)'),
     task('How old?', 'Make a box called `age` holding the number **6**, then print it.',
          'age = 6\nprint(age)\n', include='age', hint='age = 6  then  print(age)'),
     task('A greeting box', 'Make a box called `word` holding **Hi**, then print it.',
          'word = "Hi"\nprint(word)\n', include='word', hint='word = "Hi"  then  print(word)'),
     task('Two boxes', 'Make a box `a` holding **Joey** and a box `b` holding **hops**. Print `a`, then print `b`.',
          'a = "Joey"\nb = "hops"\nprint(a)\nprint(b)\n', include='print', hint='Make both boxes, then print(a) and print(b).'),
    ]),
   ('sticking-words', 'Sticking words together 🔗',
    "# 🔗 Stick words together\n\nUse **+** to glue words, and **\\*** to repeat them! 🦘",
    "+ glues words. * repeats them. Try \"🦘\" * 3! 🦘",
    [
     task('Joey hops', 'Stick the words together to show **Joey hops**.\n\n```python\nprint("Joey" + " " + "hops")\n```',
          'print("Joey" + " " + "hops")\n', include='+', hint='print("Joey" + " " + "hops")'),
     task('Three kangaroos', 'Show **three kangaroos** in a row using `*`.\n\n```python\nprint("🦘" * 3)\n```',
          'print("🦘" * 3)\n', include='*', hint='print("🦘" * 3)'),
     task('Say hi with a box', 'Put **Joey** in a box called `name`, then print **Hi Joey** using an f-string.\n\n```python\nname = "Joey"\nprint(f"Hi {name}")\n```',
          'name = "Joey"\nprint(f"Hi {name}")\n', include='f"', hint='print(f"Hi {name}")'),
     task('Five stars', 'Show **five stars** in a row using `*`.', 'print("⭐" * 5)\n', include='*', hint='print("⭐" * 5)'),
    ]),
  ],
  challenge('joeys-words/stick', 'Stick Words', 'stick',
            "Glue two words together with a space in the middle. Return `a` then a space then `b`.",
            [["Joey", "hops"], ["I", "code"], ["good", "day"]],
            'def stick(a, b):\n    # Return a, a space, then b\n    return ""\n',
            'def stick(a, b):\n    return a + " " + b\n', 'strings')),

 # ===================== MODULE 4: AGAIN AND AGAIN =====================
 ('again-and-again', 'Module 4: Again and Again 🔁',
  'Make Python repeat things with a loop — no copy-paste needed!',
  "# 🔁 Quick Reference\n\n```python\nfor i in range(3):\n    print(\"HOP\")     # prints HOP 3 times\n\nfor i in range(1, 4):\n    print(i)          # prints 1, 2, 3\n```",
  [
   ('repeat-loop', 'Repeat with a loop 🔁',
    "# 🔁 Loops repeat for you!\n\nInstead of writing print lots of times, a **loop** does it again and again.\n\n```python\nfor i in range(3):\n    print(\"HOP\")\n```\n\n(The spaces at the start of the print line are important! 🦘)",
    "for i in range(3): repeats 3 times. Don't forget the spaces before print! 🦘",
    [
     task('Hop three times', 'Use a loop to print **HOP** three times.\n\n```python\nfor i in range(3):\n    print("HOP")\n```',
          'for i in range(3):\n    print("HOP")\n', include='for', hint='for i in range(3):  then an indented  print("HOP")'),
     task('Five stars', 'Use a loop to print **⭐** five times.',
          'for i in range(5):\n    print("⭐")\n', include='range', hint='for i in range(5):  then  print("⭐")'),
     task('Two kangaroos', 'Use a loop to print **🦘** two times.',
          'for i in range(2):\n    print("🦘")\n', include='for', hint='for i in range(2):  then  print("🦘")'),
     task('Cheer four times', 'Use a loop to print **Yay!** four times.',
          'for i in range(4):\n    print("Yay!")\n', include='for', hint='for i in range(4):  then  print("Yay!")'),
    ]),
   ('counting-loops', 'Counting with loops 🔢',
    "# 🔢 Loops can count!\n\n`range(1, 6)` counts **1, 2, 3, 4, 5**. Print `i` to see each number!",
    "range(1, 6) gives 1, 2, 3, 4, 5. Print i to show each one. 🦘",
    [
     task('Count to five', 'Use a loop to print the numbers **1 2 3 4 5** (each on its own line).\n\n```python\nfor i in range(1, 6):\n    print(i)\n```',
          'for i in range(1, 6):\n    print(i)\n', include='range', hint='for i in range(1, 6):  then  print(i)'),
     task('Count to three', 'Use a loop to print **1 2 3** (each on its own line).',
          'for i in range(1, 4):\n    print(i)\n', include='range', hint='for i in range(1, 4):  then  print(i)'),
     task('Count to ten', 'Use a loop to print the numbers **1 to 10** (each on its own line).',
          'for i in range(1, 11):\n    print(i)\n', include='range', hint='for i in range(1, 11):  then  print(i)'),
     task('Numbered hops', 'Use a loop to print **Hop 1**, **Hop 2**, **Hop 3** (each on its own line).\n\n```python\nfor i in range(1, 4):\n    print(f"Hop {i}")\n```',
          'for i in range(1, 4):\n    print(f"Hop {i}")\n', include='for', hint='for i in range(1, 4):  then  print(f"Hop {i}")'),
    ]),
  ],
  challenge('again-and-again/count-up', 'Count Up', 'countTo',
            "Joey hops up the steps! Return a **list** of the numbers from 1 up to `n`. For `n = 3` that is `[1, 2, 3]`.",
            [[3], [5], [1], [10]],
            'def countTo(n):\n    # Return the list [1, 2, ..., n]\n    return []\n',
            'def countTo(n):\n    return list(range(1, n + 1))\n', 'loops')),

 # ===================== MODULE 5: PICTURE FUN =====================
 ('picture-fun', 'Module 5: Picture Fun 🎨',
  'Use print and loops to draw pictures with letters and emojis!',
  "# 🎨 Quick Reference\n\n```python\nprint(\"*****\")        # a row of stars\nprint(\"*\" * 5)         # the same row, with *\nfor i in range(1, 4):\n    print(\"*\" * i)      # a growing triangle\n```",
  [
   ('draw-letters', 'Draw with letters ✏️',
    "# ✏️ Draw pictures!\n\nYou can make pictures out of letters and stars. A row of stars looks like a line! 🎨",
    "\"*\" * 5 makes \"*****\". Stack rows to draw shapes! 🎨",
    [
     task('A line of stars', 'Show a row of **5 stars** like `*****`.', 'print("*****")\n', include='print', hint='print("*****")'),
     task('Stars with a star', 'Show **5 stars** using `*` to repeat.\n\n```python\nprint("*" * 5)\n```',
          'print("*" * 5)\n', include='*', hint='print("*" * 5)'),
     task('A growing triangle', 'Use a loop to print a triangle that grows: `*`, then `**`, then `***`.\n\n```python\nfor i in range(1, 4):\n    print("*" * i)\n```',
          'for i in range(1, 4):\n    print("*" * i)\n', include='for', hint='for i in range(1, 4):  then  print("*" * i)'),
     task('A box of hearts', 'Show a row of **4 hearts** ❤️ using `*` to repeat.',
          'print("❤️" * 4)\n', include='*', hint='print("❤️" * 4)'),
    ]),
   ('joeys-parade', "Joey's parade 🦘",
    "# 🦘 Joey's parade!\n\nLet's make a parade of kangaroos using loops and repeats. Then take a bow! 🎉",
    "Mix loops and * to make fun patterns. You're a real coder now! 🎉",
    [
     task('A row of joeys', 'Show **5 kangaroos** in a row using `*`.', 'print("🦘" * 5)\n', include='*', hint='print("🦘" * 5)'),
     task('Three rows of joeys', 'Use a loop to print a row of **3 kangaroos** — three times.\n\n```python\nfor i in range(3):\n    print("🦘🦘🦘")\n```',
          'for i in range(3):\n    print("🦘🦘🦘")\n', include='for', hint='for i in range(3):  then  print("🦘🦘🦘")'),
     task('A growing line of joeys', 'Use a loop to print 🦘, then 🦘🦘, then 🦘🦘🦘.',
          'for i in range(1, 4):\n    print("🦘" * i)\n', include='for', hint='for i in range(1, 4):  then  print("🦘" * i)'),
     task('Take a bow', 'Show the message **I can code!** 🎉', 'print("I can code!")\n', include='print', hint='print("I can code!")'),
    ]),
  ],
  challenge('picture-fun/stars', 'Make Stars', 'stars',
            "Draw a line of stars! Return a string of `n` stars. For `n = 4` that is `\"****\"`.",
            [[4], [1], [7], [3]],
            'def stars(n):\n    # Return n stars in a row, like "***"\n    return ""\n',
            'def stars(n):\n    return "*" * n\n', 'strings')),
]

# ─── Assemble ────────────────────────────────────────────────────────────────
def build():
    modules = []
    for m_idx, (m_slug, m_title, m_desc, quickref, lessons, mod_challenge) in enumerate(MODULES):
        out_lessons = []
        for l_idx, (l_slug, l_title, l_content, coach, steps) in enumerate(lessons):
            out_steps = []
            for s_idx, s in enumerate(steps):
                s = dict(s); s['sortOrder'] = s_idx + 1
                out_steps.append(s)
            out_lessons.append({'slug': l_slug, 'title': l_title, 'content': l_content,
                               'starterCode': None, 'sortOrder': l_idx + 1,
                               'coachTip': coach, 'steps': out_steps})
        mod_challenge = dict(mod_challenge); mod_challenge['minAge'] = 6
        modules.append({'slug': m_slug, 'title': m_title, 'description': m_desc,
                       'sortOrder': m_idx + 1, 'quickReference': quickref,
                       'challenges': [mod_challenge], 'lessons': out_lessons})
    return {
        'slug': 'python-for-joeys',
        'title': 'Python for Joeys 🦘',
        'description': ('A super-gentle first taste of Python for little coders (ages 6-7). '
                        'Hop along with Joey the kangaroo: make the computer talk, count, '
                        'play with words, and draw pictures — one tiny step at a time.'),
        'language': 'python', 'lockLessons': False, 'isPublished': True,
        'sortOrder': 1, 'minAge': 6, 'difficulty': 'BEGINNER', 'modules': modules,
    }

if __name__ == '__main__':
    course = build()
    out = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'applity',
                          'seeds', 'courses', 'python-for-joeys.json'))
    with open(out, 'w') as fh:
        json.dump(course, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    n_steps = sum(len(l['steps']) for m in course['modules'] for l in m['lessons'])
    n_ch = sum(len(m['challenges']) for m in course['modules'])
    print(f'Wrote {out}')
    print(f"{len(course['modules'])} modules, "
          f"{sum(len(m['lessons']) for m in course['modules'])} lessons, "
          f"{n_steps} task-steps, {n_ch} module challenges.")
