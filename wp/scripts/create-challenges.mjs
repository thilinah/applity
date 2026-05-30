#!/usr/bin/env node
/**
 * Generate the standalone challenge pack JSON consumed by the WP importer.
 *
 * Output: wp/applity/seeds/challenges/standalone.json
 *
 * Layout of the JSON:
 *   { "challenges": [ { slug, title, description, language, minAge,
 *                       functionName, starterCode, testCases, ... }, ... ] }
 *
 * Each test case is { args: [...], expected: <value>, label?: string }.
 * The first 3 cases (configurable via visibleTestCount) are shown to the user
 * before submission; the rest stay hidden in the UI until they click Submit.
 *
 * Counts (per the product brief):
 *   - 20 challenges  minAge 7
 *   - 20 challenges  minAge 9
 *   - 30 challenges  minAge 11
 *   - 20 challenges  minAge 12
 *   - 10 challenges  minAge 15
 *
 * Run:   node wp/scripts/create-challenges.mjs
 * Then:  npm run import-courses
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'applity', 'seeds', 'challenges');
const OUT = join(OUT_DIR, 'standalone.json');

mkdirSync(OUT_DIR, { recursive: true });

// ─── Helpers ───────────────────────────────────────────────────────────

/** Shorthand to build a challenge record. Defaults keep the JSON terse. */
function challenge({
  slug, title, language, minAge, functionName, starterCode, testCases,
  description, difficulty = 'EASY', maxScore, topic = '', visibleTestCount = 3,
}) {
  // Default max score scales with difficulty + age tier — kids see "real"
  // points so harder challenges feel meaningfully more rewarding.
  const defaultMax = difficulty === 'EASY' ? 20 + minAge * 2
                  :  difficulty === 'MEDIUM' ? 40 + minAge * 3
                  :  60 + minAge * 4;
  return {
    slug, title, language, minAge, functionName, starterCode, testCases,
    description, difficulty,
    maxScore: maxScore ?? defaultMax,
    topic, visibleTestCount,
  };
}

// Build the description block. Body is markdown; we append a generic note
// about the test contract so every page reads consistently.
function describe(language, functionName, intent, examples = []) {
  const exBlock = examples.length
    ? '\n\n**Examples:**\n' + examples.map((e) => `- \`${e}\``).join('\n')
    : '';
  return `${intent}${exBlock}\n\n_Implement the function \`${functionName}\` in **${language}**. Return the right value — don't print._`;
}

// ────────────────────────────────────────────────────────────────────────
// AGE 7  — 20 challenges (Python only, very simple)
// ────────────────────────────────────────────────────────────────────────

const age7 = [
  // 1
  challenge({
    slug: 'a7-add-two',
    title: 'Add two numbers',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'add',
    description: describe('Python', 'add', 'Return the sum of `a` and `b`.', ['add(2, 3) → 5', 'add(10, 4) → 14']),
    starterCode: 'def add(a, b):\n    # return the sum\n    return 0\n',
    testCases: [
      { args: [2, 3], expected: 5, label: 'small numbers' },
      { args: [10, 4], expected: 14, label: 'larger' },
      { args: [0, 0], expected: 0, label: 'zeros' },
      { args: [-1, 1], expected: 0, label: 'negative + positive' },
      { args: [100, 250], expected: 350, label: 'hundreds' },
    ],
  }),
  // 2
  challenge({
    slug: 'a7-double',
    title: 'Double it',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'double',
    description: describe('Python', 'double', 'Return `n` times 2.', ['double(4) → 8']),
    starterCode: 'def double(n):\n    return 0\n',
    testCases: [
      { args: [4], expected: 8 },
      { args: [0], expected: 0 },
      { args: [7], expected: 14 },
      { args: [-3], expected: -6 },
      { args: [50], expected: 100 },
    ],
  }),
  // 3
  challenge({
    slug: 'a7-square',
    title: 'Square it',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'square',
    description: describe('Python', 'square', 'Return `n` multiplied by itself.', ['square(3) → 9']),
    starterCode: 'def square(n):\n    return 0\n',
    testCases: [
      { args: [3], expected: 9 },
      { args: [0], expected: 0 },
      { args: [1], expected: 1 },
      { args: [5], expected: 25 },
      { args: [10], expected: 100 },
    ],
  }),
  // 4
  challenge({
    slug: 'a7-bigger',
    title: 'Which is bigger?',
    language: 'python', minAge: 7, topic: 'conditionals',
    functionName: 'bigger',
    description: describe('Python', 'bigger', 'Return the larger of `a` and `b`. If they are equal, return either.', ['bigger(3, 7) → 7']),
    starterCode: 'def bigger(a, b):\n    return a\n',
    testCases: [
      { args: [3, 7], expected: 7 },
      { args: [10, 2], expected: 10 },
      { args: [5, 5], expected: 5 },
      { args: [-1, -5], expected: -1 },
      { args: [0, 9], expected: 9 },
    ],
  }),
  // 5
  challenge({
    slug: 'a7-is-even',
    title: 'Is it even?',
    language: 'python', minAge: 7, topic: 'conditionals',
    functionName: 'is_even',
    description: describe('Python', 'is_even', 'Return `True` if `n` is even, otherwise `False`.', ['is_even(4) → True', 'is_even(7) → False']),
    starterCode: 'def is_even(n):\n    return False\n',
    testCases: [
      { args: [4], expected: true },
      { args: [7], expected: false },
      { args: [0], expected: true },
      { args: [-2], expected: true },
      { args: [99], expected: false },
    ],
  }),
  // 6
  challenge({
    slug: 'a7-say-hello',
    title: 'Say hello',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'greet',
    description: describe('Python', 'greet', 'Return a greeting like "Hello, NAME!" (with the exclamation).', ['greet("Sam") → "Hello, Sam!"']),
    starterCode: 'def greet(name):\n    return ""\n',
    testCases: [
      { args: ['Sam'], expected: 'Hello, Sam!' },
      { args: ['Lila'], expected: 'Hello, Lila!' },
      { args: ['Theo'], expected: 'Hello, Theo!' },
      { args: ['Rex'], expected: 'Hello, Rex!' },
      { args: ['Applity'], expected: 'Hello, Applity!' },
    ],
  }),
  // 7
  challenge({
    slug: 'a7-count-letters',
    title: 'Count the letters',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'letter_count',
    description: describe('Python', 'letter_count', 'Return the number of characters in `word`.', ['letter_count("cat") → 3']),
    starterCode: 'def letter_count(word):\n    return 0\n',
    testCases: [
      { args: ['cat'], expected: 3 },
      { args: ['dog'], expected: 3 },
      { args: ['hello'], expected: 5 },
      { args: [''], expected: 0 },
      { args: ['Applity'], expected: 7 },
    ],
  }),
  // 8
  challenge({
    slug: 'a7-half',
    title: 'Cut in half',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'half',
    description: describe('Python', 'half', 'Return `n` divided by 2. Use regular division — the answer might be a decimal.', ['half(10) → 5.0', 'half(7) → 3.5']),
    starterCode: 'def half(n):\n    return 0\n',
    testCases: [
      { args: [10], expected: 5 },
      { args: [7], expected: 3.5 },
      { args: [0], expected: 0 },
      { args: [-4], expected: -2 },
      { args: [100], expected: 50 },
    ],
  }),
  // 9
  challenge({
    slug: 'a7-three-times',
    title: 'Three times',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'triple',
    description: describe('Python', 'triple', 'Return `n` multiplied by 3.', ['triple(4) → 12']),
    starterCode: 'def triple(n):\n    return 0\n',
    testCases: [
      { args: [4], expected: 12 },
      { args: [0], expected: 0 },
      { args: [1], expected: 3 },
      { args: [-2], expected: -6 },
      { args: [10], expected: 30 },
    ],
  }),
  // 10
  challenge({
    slug: 'a7-is-positive',
    title: 'Is it positive?',
    language: 'python', minAge: 7, topic: 'conditionals',
    functionName: 'is_positive',
    description: describe('Python', 'is_positive', 'Return `True` if `n` is greater than 0.', ['is_positive(5) → True']),
    starterCode: 'def is_positive(n):\n    return False\n',
    testCases: [
      { args: [5], expected: true },
      { args: [0], expected: false },
      { args: [-1], expected: false },
      { args: [100], expected: true },
      { args: [-99], expected: false },
    ],
  }),
  // 11
  challenge({
    slug: 'a7-shout',
    title: 'SHOUT',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'shout',
    description: describe('Python', 'shout', 'Return the word in UPPER CASE.', ['shout("hi") → "HI"']),
    starterCode: 'def shout(word):\n    return ""\n',
    testCases: [
      { args: ['hi'], expected: 'HI' },
      { args: ['hello'], expected: 'HELLO' },
      { args: ['CaT'], expected: 'CAT' },
      { args: [''], expected: '' },
      { args: ['applity'], expected: 'APPLITY' },
    ],
  }),
  // 12
  challenge({
    slug: 'a7-whisper',
    title: 'whisper',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'whisper',
    description: describe('Python', 'whisper', 'Return the word in lower case.', ['whisper("HI") → "hi"']),
    starterCode: 'def whisper(word):\n    return ""\n',
    testCases: [
      { args: ['HI'], expected: 'hi' },
      { args: ['Hello'], expected: 'hello' },
      { args: ['cAT'], expected: 'cat' },
      { args: [''], expected: '' },
      { args: ['APPLITY'], expected: 'applity' },
    ],
  }),
  // 13
  challenge({
    slug: 'a7-sum-three',
    title: 'Sum of three',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'sum3',
    description: describe('Python', 'sum3', 'Add three numbers and return the total.', ['sum3(1, 2, 3) → 6']),
    starterCode: 'def sum3(a, b, c):\n    return 0\n',
    testCases: [
      { args: [1, 2, 3], expected: 6 },
      { args: [0, 0, 0], expected: 0 },
      { args: [10, 20, 30], expected: 60 },
      { args: [-1, 1, 5], expected: 5 },
      { args: [100, 200, 300], expected: 600 },
    ],
  }),
  // 14
  challenge({
    slug: 'a7-first-letter',
    title: 'First letter',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'first_letter',
    description: describe('Python', 'first_letter', 'Return the first character of `word`. The word will always have at least 1 character.', ['first_letter("dog") → "d"']),
    starterCode: 'def first_letter(word):\n    return ""\n',
    testCases: [
      { args: ['dog'], expected: 'd' },
      { args: ['Apple'], expected: 'A' },
      { args: ['z'], expected: 'z' },
      { args: ['hello'], expected: 'h' },
      { args: ['Applity'], expected: 'A' },
    ],
  }),
  // 15
  challenge({
    slug: 'a7-last-letter',
    title: 'Last letter',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'last_letter',
    description: describe('Python', 'last_letter', 'Return the last character of `word`. The word will always have at least 1 character.', ['last_letter("dog") → "g"']),
    starterCode: 'def last_letter(word):\n    return ""\n',
    testCases: [
      { args: ['dog'], expected: 'g' },
      { args: ['Apple'], expected: 'e' },
      { args: ['z'], expected: 'z' },
      { args: ['hello'], expected: 'o' },
      { args: ['Applity'], expected: 'y' },
    ],
  }),
  // 16
  challenge({
    slug: 'a7-abs-value',
    title: 'Make it positive',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'positive',
    description: describe('Python', 'positive', 'Return the positive version of `n`. If it is already positive, return it unchanged.', ['positive(-5) → 5', 'positive(3) → 3']),
    starterCode: 'def positive(n):\n    return 0\n',
    testCases: [
      { args: [-5], expected: 5 },
      { args: [3], expected: 3 },
      { args: [0], expected: 0 },
      { args: [-100], expected: 100 },
      { args: [42], expected: 42 },
    ],
  }),
  // 17
  challenge({
    slug: 'a7-subtract',
    title: 'Subtract',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'subtract',
    description: describe('Python', 'subtract', 'Return `a` minus `b`.', ['subtract(10, 4) → 6']),
    starterCode: 'def subtract(a, b):\n    return 0\n',
    testCases: [
      { args: [10, 4], expected: 6 },
      { args: [5, 5], expected: 0 },
      { args: [0, 7], expected: -7 },
      { args: [-3, -8], expected: 5 },
      { args: [100, 25], expected: 75 },
    ],
  }),
  // 18
  challenge({
    slug: 'a7-multiply',
    title: 'Multiply',
    language: 'python', minAge: 7, topic: 'numbers',
    functionName: 'multiply',
    description: describe('Python', 'multiply', 'Return `a` multiplied by `b`.', ['multiply(3, 4) → 12']),
    starterCode: 'def multiply(a, b):\n    return 0\n',
    testCases: [
      { args: [3, 4], expected: 12 },
      { args: [0, 99], expected: 0 },
      { args: [1, 7], expected: 7 },
      { args: [-2, 5], expected: -10 },
      { args: [10, 10], expected: 100 },
    ],
  }),
  // 19
  challenge({
    slug: 'a7-is-zero',
    title: 'Is it zero?',
    language: 'python', minAge: 7, topic: 'conditionals',
    functionName: 'is_zero',
    description: describe('Python', 'is_zero', 'Return `True` if `n` equals 0.', ['is_zero(0) → True', 'is_zero(7) → False']),
    starterCode: 'def is_zero(n):\n    return False\n',
    testCases: [
      { args: [0], expected: true },
      { args: [7], expected: false },
      { args: [-1], expected: false },
      { args: [100], expected: false },
      { args: [0.0], expected: true },
    ],
  }),
  // 20
  challenge({
    slug: 'a7-repeat-word',
    title: 'Say it three times',
    language: 'python', minAge: 7, topic: 'strings',
    functionName: 'three_times',
    description: describe('Python', 'three_times', 'Return the word stuck together 3 times.', ['three_times("ha") → "hahaha"']),
    starterCode: 'def three_times(word):\n    return ""\n',
    testCases: [
      { args: ['ha'], expected: 'hahaha' },
      { args: ['x'], expected: 'xxx' },
      { args: ['ab'], expected: 'ababab' },
      { args: [''], expected: '' },
      { args: ['cat'], expected: 'catcatcat' },
    ],
  }),
];

// ────────────────────────────────────────────────────────────────────────
// AGE 9  — 20 challenges (Python + a few JavaScript)
// ────────────────────────────────────────────────────────────────────────

const age9 = [
  // 1
  challenge({
    slug: 'a9-sum-list',
    title: 'Sum a list',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'sum_list',
    description: describe('Python', 'sum_list', 'Return the sum of every number in `numbers`. If the list is empty, return 0.', ['sum_list([1,2,3]) → 6']),
    starterCode: 'def sum_list(numbers):\n    return 0\n',
    testCases: [
      { args: [[1, 2, 3]], expected: 6 },
      { args: [[]], expected: 0 },
      { args: [[10]], expected: 10 },
      { args: [[5, -5, 10]], expected: 10 },
      { args: [[1, 1, 1, 1, 1]], expected: 5 },
    ],
  }),
  // 2
  challenge({
    slug: 'a9-max-list',
    title: 'Biggest in the list',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'biggest',
    description: describe('Python', 'biggest', 'Return the largest number in `numbers`. The list is never empty.', ['biggest([3, 7, 1, 9]) → 9']),
    starterCode: 'def biggest(numbers):\n    return 0\n',
    testCases: [
      { args: [[3, 7, 1, 9]], expected: 9 },
      { args: [[1]], expected: 1 },
      { args: [[-1, -5, -3]], expected: -1 },
      { args: [[10, 10, 10]], expected: 10 },
      { args: [[100, 50, 200, 25]], expected: 200 },
    ],
  }),
  // 3
  challenge({
    slug: 'a9-count-evens',
    title: 'Count even numbers',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'count_evens',
    description: describe('Python', 'count_evens', 'Return how many numbers in `numbers` are even.', ['count_evens([1,2,3,4]) → 2']),
    starterCode: 'def count_evens(numbers):\n    return 0\n',
    testCases: [
      { args: [[1, 2, 3, 4]], expected: 2 },
      { args: [[]], expected: 0 },
      { args: [[2, 4, 6]], expected: 3 },
      { args: [[1, 3, 5]], expected: 0 },
      { args: [[0, 1, 2, 3, 4, 5]], expected: 3 },
    ],
  }),
  // 4
  challenge({
    slug: 'a9-reverse-string',
    title: 'Reverse a string',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'reverse',
    description: describe('Python', 'reverse', 'Return the characters of `s` in the opposite order.', ['reverse("cat") → "tac"']),
    starterCode: 'def reverse(s):\n    return ""\n',
    testCases: [
      { args: ['cat'], expected: 'tac' },
      { args: ['hello'], expected: 'olleh' },
      { args: [''], expected: '' },
      { args: ['a'], expected: 'a' },
      { args: ['Applity'], expected: 'ytilppA' },
    ],
  }),
  // 5
  challenge({
    slug: 'a9-count-vowels',
    title: 'Count vowels',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'count_vowels',
    description: describe('Python', 'count_vowels', 'Return how many vowels (a, e, i, o, u — lower or upper case) are in `s`.', ['count_vowels("Hello") → 2']),
    starterCode: 'def count_vowels(s):\n    return 0\n',
    testCases: [
      { args: ['Hello'], expected: 2 },
      { args: ['xyz'], expected: 0 },
      { args: ['AEIOU'], expected: 5 },
      { args: [''], expected: 0 },
      { args: ['programming'], expected: 3 },
    ],
  }),
  // 6
  challenge({
    slug: 'a9-multiply-list',
    title: 'Multiply each',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'multiply_each',
    description: describe('Python', 'multiply_each', 'Return a NEW list where each number from `numbers` has been multiplied by `factor`.', ['multiply_each([1,2,3], 10) → [10, 20, 30]']),
    starterCode: 'def multiply_each(numbers, factor):\n    return []\n',
    testCases: [
      { args: [[1, 2, 3], 10], expected: [10, 20, 30] },
      { args: [[], 5], expected: [] },
      { args: [[4], 0], expected: [0] },
      { args: [[1, 2, 3], 1], expected: [1, 2, 3] },
      { args: [[-1, -2, -3], -1], expected: [1, 2, 3] },
    ],
  }),
  // 7
  challenge({
    slug: 'a9-average',
    title: 'Average',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'average',
    description: describe('Python', 'average', 'Return the average (mean) of the numbers in `nums`. The list will never be empty.', ['average([2,4,6]) → 4.0']),
    starterCode: 'def average(nums):\n    return 0\n',
    testCases: [
      { args: [[2, 4, 6]], expected: 4 },
      { args: [[10]], expected: 10 },
      { args: [[1, 2, 3, 4, 5]], expected: 3 },
      { args: [[0, 0, 0]], expected: 0 },
      { args: [[10, 20]], expected: 15 },
    ],
  }),
  // 8
  challenge({
    slug: 'a9-is-palindrome',
    title: 'Is it a palindrome?',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'is_palindrome',
    description: describe('Python', 'is_palindrome', 'Return `True` if `s` reads the same backwards as forwards.', ['is_palindrome("noon") → True']),
    starterCode: 'def is_palindrome(s):\n    return False\n',
    testCases: [
      { args: ['noon'], expected: true },
      { args: ['racecar'], expected: true },
      { args: ['hello'], expected: false },
      { args: [''], expected: true },
      { args: ['a'], expected: true },
    ],
  }),
  // 9
  challenge({
    slug: 'a9-count-down',
    title: 'Count down',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'countdown',
    description: describe('Python', 'countdown', 'Return a list counting down from `n` to 1.', ['countdown(3) → [3, 2, 1]']),
    starterCode: 'def countdown(n):\n    return []\n',
    testCases: [
      { args: [3], expected: [3, 2, 1] },
      { args: [1], expected: [1] },
      { args: [5], expected: [5, 4, 3, 2, 1] },
      { args: [0], expected: [] },
      { args: [10], expected: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1] },
    ],
  }),
  // 10
  challenge({
    slug: 'a9-count-up',
    title: 'Count up',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'count_up',
    description: describe('Python', 'count_up', 'Return a list counting from 1 up to and including `n`.', ['count_up(4) → [1, 2, 3, 4]']),
    starterCode: 'def count_up(n):\n    return []\n',
    testCases: [
      { args: [4], expected: [1, 2, 3, 4] },
      { args: [1], expected: [1] },
      { args: [0], expected: [] },
      { args: [7], expected: [1, 2, 3, 4, 5, 6, 7] },
      { args: [10], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    ],
  }),
  // 11
  challenge({
    slug: 'a9-js-add',
    title: 'Add (JS)',
    language: 'javascript', minAge: 9, topic: 'numbers',
    functionName: 'add',
    description: describe('JavaScript', 'add', 'Return the sum of `a` and `b`.', ['add(2, 3) → 5']),
    starterCode: 'function add(a, b) {\n  return 0;\n}\n',
    testCases: [
      { args: [2, 3], expected: 5 },
      { args: [10, 4], expected: 14 },
      { args: [0, 0], expected: 0 },
      { args: [-1, 1], expected: 0 },
      { args: [100, 250], expected: 350 },
    ],
  }),
  // 12
  challenge({
    slug: 'a9-js-is-even',
    title: 'Is it even? (JS)',
    language: 'javascript', minAge: 9, topic: 'conditionals',
    functionName: 'isEven',
    description: describe('JavaScript', 'isEven', 'Return `true` if `n` is even.', ['isEven(4) → true']),
    starterCode: 'function isEven(n) {\n  return false;\n}\n',
    testCases: [
      { args: [4], expected: true },
      { args: [7], expected: false },
      { args: [0], expected: true },
      { args: [-2], expected: true },
      { args: [99], expected: false },
    ],
  }),
  // 13
  challenge({
    slug: 'a9-js-greet',
    title: 'Greet (JS)',
    language: 'javascript', minAge: 9, topic: 'strings',
    functionName: 'greet',
    description: describe('JavaScript', 'greet', 'Return "Hello, NAME!" for the given name.', ['greet("Sam") → "Hello, Sam!"']),
    starterCode: 'function greet(name) {\n  return "";\n}\n',
    testCases: [
      { args: ['Sam'], expected: 'Hello, Sam!' },
      { args: ['Lila'], expected: 'Hello, Lila!' },
      { args: ['Theo'], expected: 'Hello, Theo!' },
      { args: ['Rex'], expected: 'Hello, Rex!' },
      { args: ['Applity'], expected: 'Hello, Applity!' },
    ],
  }),
  // 14
  challenge({
    slug: 'a9-min-list',
    title: 'Smallest in the list',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'smallest',
    description: describe('Python', 'smallest', 'Return the smallest number in `numbers`. The list is never empty.', ['smallest([3, 7, 1, 9]) → 1']),
    starterCode: 'def smallest(numbers):\n    return 0\n',
    testCases: [
      { args: [[3, 7, 1, 9]], expected: 1 },
      { args: [[1]], expected: 1 },
      { args: [[-1, -5, -3]], expected: -5 },
      { args: [[10, 10, 10]], expected: 10 },
      { args: [[100, 50, 200, 25]], expected: 25 },
    ],
  }),
  // 15
  challenge({
    slug: 'a9-count-word',
    title: 'Count word in sentence',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'count_word',
    description: describe('Python', 'count_word', 'Return how many times `word` appears as a whole word (split by spaces) in `sentence`.', ['count_word("cat dog cat", "cat") → 2']),
    starterCode: 'def count_word(sentence, word):\n    return 0\n',
    testCases: [
      { args: ['cat dog cat', 'cat'], expected: 2 },
      { args: ['hello world', 'hi'], expected: 0 },
      { args: ['a a a a a', 'a'], expected: 5 },
      { args: ['', 'cat'], expected: 0 },
      { args: ['the quick brown fox', 'the'], expected: 1 },
    ],
  }),
  // 16
  challenge({
    slug: 'a9-product-list',
    title: 'Multiply them all',
    language: 'python', minAge: 9, topic: 'lists',
    functionName: 'product',
    description: describe('Python', 'product', 'Return the product of every number in `nums`. Empty list → return 1.', ['product([2, 3, 4]) → 24']),
    starterCode: 'def product(nums):\n    return 1\n',
    testCases: [
      { args: [[2, 3, 4]], expected: 24 },
      { args: [[]], expected: 1 },
      { args: [[5]], expected: 5 },
      { args: [[1, 1, 1]], expected: 1 },
      { args: [[2, 0, 99]], expected: 0 },
    ],
  }),
  // 17
  challenge({
    slug: 'a9-repeat-string',
    title: 'Repeat a string',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'repeat',
    description: describe('Python', 'repeat', 'Return `s` repeated `n` times.', ['repeat("ab", 3) → "ababab"']),
    starterCode: 'def repeat(s, n):\n    return ""\n',
    testCases: [
      { args: ['ab', 3], expected: 'ababab' },
      { args: ['x', 5], expected: 'xxxxx' },
      { args: ['cat', 0], expected: '' },
      { args: ['', 10], expected: '' },
      { args: ['ha', 1], expected: 'ha' },
    ],
  }),
  // 18
  challenge({
    slug: 'a9-grade',
    title: 'Letter grade',
    language: 'python', minAge: 9, topic: 'conditionals',
    functionName: 'grade',
    description: describe('Python', 'grade', 'Convert a percentage score (0–100) to a letter grade. Bands: 90+ = "A", 80+ = "B", 70+ = "C", 60+ = "D", otherwise "F".', ['grade(82) → "B"']),
    starterCode: 'def grade(score):\n    return ""\n',
    testCases: [
      { args: [82], expected: 'B' },
      { args: [95], expected: 'A' },
      { args: [70], expected: 'C' },
      { args: [59], expected: 'F' },
      { args: [60], expected: 'D' },
    ],
  }),
  // 19
  challenge({
    slug: 'a9-celsius-to-f',
    title: 'Celsius to Fahrenheit',
    language: 'python', minAge: 9, topic: 'math',
    functionName: 'to_fahrenheit',
    description: describe('Python', 'to_fahrenheit', 'Convert `c` °C to °F using the formula `F = C * 9/5 + 32`. Tests use whole-number inputs that produce whole-number outputs.', ['to_fahrenheit(0) → 32', 'to_fahrenheit(100) → 212']),
    starterCode: 'def to_fahrenheit(c):\n    return 0\n',
    testCases: [
      { args: [0], expected: 32 },
      { args: [100], expected: 212 },
      { args: [5], expected: 41 },
      { args: [-40], expected: -40 },
      { args: [25], expected: 77 },
    ],
  }),
  // 20
  challenge({
    slug: 'a9-contains-letter',
    title: 'Has a letter?',
    language: 'python', minAge: 9, topic: 'strings',
    functionName: 'contains',
    description: describe('Python', 'contains', 'Return `True` if `s` contains the character `c`.', ['contains("apple", "p") → True']),
    starterCode: 'def contains(s, c):\n    return False\n',
    testCases: [
      { args: ['apple', 'p'], expected: true },
      { args: ['apple', 'z'], expected: false },
      { args: ['', 'a'], expected: false },
      { args: ['banana', 'a'], expected: true },
      { args: ['hello', 'l'], expected: true },
    ],
  }),
];

// ────────────────────────────────────────────────────────────────────────
// AGE 11 — 30 challenges (Python + JavaScript + PHP)
// ────────────────────────────────────────────────────────────────────────

const age11 = [
  // 1 — FizzBuzz
  challenge({
    slug: 'a11-fizzbuzz',
    title: 'FizzBuzz',
    language: 'python', minAge: 11, topic: 'control flow', difficulty: 'MEDIUM',
    functionName: 'fizzbuzz',
    description: describe('Python', 'fizzbuzz', 'For each i from 1 to `n`, return "Fizz" if divisible by 3, "Buzz" if by 5, "FizzBuzz" if both, else the number as a STRING. Return a list of those strings.', ['fizzbuzz(5) → ["1","2","Fizz","4","Buzz"]']),
    starterCode: 'def fizzbuzz(n):\n    return []\n',
    testCases: [
      { args: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
      { args: [15], expected: ['1','2','Fizz','4','Buzz','Fizz','7','8','Fizz','Buzz','11','Fizz','13','14','FizzBuzz'] },
      { args: [3], expected: ['1', '2', 'Fizz'] },
      { args: [1], expected: ['1'] },
      { args: [0], expected: [] },
    ],
  }),
  // 2 — Sort ascending
  challenge({
    slug: 'a11-sort-asc',
    title: 'Sort ascending',
    language: 'python', minAge: 11, topic: 'sorting',
    functionName: 'sort_asc',
    description: describe('Python', 'sort_asc', 'Return a new list with the numbers from `nums` in ascending order.', ['sort_asc([3,1,2]) → [1,2,3]']),
    starterCode: 'def sort_asc(nums):\n    return []\n',
    testCases: [
      { args: [[3, 1, 2]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[5]], expected: [5] },
      { args: [[3, 3, 1]], expected: [1, 3, 3] },
      { args: [[10, -1, 5, -3, 2]], expected: [-3, -1, 2, 5, 10] },
    ],
  }),
  // 3 — Anagram
  challenge({
    slug: 'a11-anagram',
    title: 'Are they anagrams?',
    language: 'python', minAge: 11, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'is_anagram',
    description: describe('Python', 'is_anagram', 'Return `True` if `a` and `b` use the exact same letters (case-sensitive, ignoring order).', ['is_anagram("listen","silent") → True']),
    starterCode: 'def is_anagram(a, b):\n    return False\n',
    testCases: [
      { args: ['listen', 'silent'], expected: true },
      { args: ['hello', 'world'], expected: false },
      { args: ['', ''], expected: true },
      { args: ['abc', 'cab'], expected: true },
      { args: ['abc', 'abcd'], expected: false },
    ],
  }),
  // 4 — Fibonacci
  challenge({
    slug: 'a11-fibonacci',
    title: 'Nth Fibonacci',
    language: 'python', minAge: 11, topic: 'recursion', difficulty: 'MEDIUM',
    functionName: 'fib',
    description: describe('Python', 'fib', 'Return the `n`th Fibonacci number where fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, ...', ['fib(6) → 8']),
    starterCode: 'def fib(n):\n    return 0\n',
    testCases: [
      { args: [0], expected: 0 },
      { args: [1], expected: 1 },
      { args: [6], expected: 8 },
      { args: [10], expected: 55 },
      { args: [15], expected: 610 },
    ],
  }),
  // 5 — Factorial
  challenge({
    slug: 'a11-factorial',
    title: 'Factorial',
    language: 'python', minAge: 11, topic: 'math',
    functionName: 'factorial',
    description: describe('Python', 'factorial', 'Return n! = n * (n-1) * (n-2) * ... * 1. Note: 0! = 1.', ['factorial(5) → 120']),
    starterCode: 'def factorial(n):\n    return 1\n',
    testCases: [
      { args: [0], expected: 1 },
      { args: [1], expected: 1 },
      { args: [5], expected: 120 },
      { args: [7], expected: 5040 },
      { args: [10], expected: 3628800 },
    ],
  }),
  // 6 — Is prime
  challenge({
    slug: 'a11-is-prime',
    title: 'Is it prime?',
    language: 'python', minAge: 11, topic: 'math', difficulty: 'MEDIUM',
    functionName: 'is_prime',
    description: describe('Python', 'is_prime', 'Return `True` if `n` is a prime number (greater than 1 and only divisible by 1 and itself). 0 and 1 are NOT prime.', ['is_prime(7) → True', 'is_prime(9) → False']),
    starterCode: 'def is_prime(n):\n    return False\n',
    testCases: [
      { args: [7], expected: true },
      { args: [9], expected: false },
      { args: [2], expected: true },
      { args: [1], expected: false },
      { args: [0], expected: false },
      { args: [97], expected: true },
      { args: [100], expected: false },
    ],
  }),
  // 7 — GCD
  challenge({
    slug: 'a11-gcd',
    title: 'Greatest common divisor',
    language: 'python', minAge: 11, topic: 'math', difficulty: 'MEDIUM',
    functionName: 'gcd',
    description: describe('Python', 'gcd', 'Return the greatest common divisor of `a` and `b` (both positive integers).', ['gcd(12, 18) → 6']),
    starterCode: 'def gcd(a, b):\n    return 1\n',
    testCases: [
      { args: [12, 18], expected: 6 },
      { args: [7, 5], expected: 1 },
      { args: [100, 75], expected: 25 },
      { args: [1, 1], expected: 1 },
      { args: [48, 36], expected: 12 },
    ],
  }),
  // 8 — Capitalize words
  challenge({
    slug: 'a11-title-case',
    title: 'Title-case a sentence',
    language: 'python', minAge: 11, topic: 'strings',
    functionName: 'title_case',
    description: describe('Python', 'title_case', 'Return the sentence with the first letter of every word in upper case and the rest lower. Words are split by single spaces.', ['title_case("the quick fox") → "The Quick Fox"']),
    starterCode: 'def title_case(s):\n    return ""\n',
    testCases: [
      { args: ['the quick fox'], expected: 'The Quick Fox' },
      { args: ['hello'], expected: 'Hello' },
      { args: [''], expected: '' },
      { args: ['ALREADY UPPER'], expected: 'Already Upper' },
      { args: ['mixed CASE words'], expected: 'Mixed Case Words' },
    ],
  }),
  // 9 — Remove duplicates
  challenge({
    slug: 'a11-uniq',
    title: 'Remove duplicates',
    language: 'python', minAge: 11, topic: 'lists',
    functionName: 'uniq',
    description: describe('Python', 'uniq', 'Return a list with duplicate items removed, keeping the FIRST occurrence and preserving order.', ['uniq([1,2,1,3,2]) → [1,2,3]']),
    starterCode: 'def uniq(items):\n    return []\n',
    testCases: [
      { args: [[1, 2, 1, 3, 2]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[1, 1, 1]], expected: [1] },
      { args: [['a', 'b', 'a', 'c']], expected: ['a', 'b', 'c'] },
      { args: [[5, 4, 3, 2, 1]], expected: [5, 4, 3, 2, 1] },
    ],
  }),
  // 10 — Sum of digits
  challenge({
    slug: 'a11-sum-digits',
    title: 'Sum of digits',
    language: 'python', minAge: 11, topic: 'math',
    functionName: 'sum_digits',
    description: describe('Python', 'sum_digits', 'Return the sum of the decimal digits of the non-negative integer `n`.', ['sum_digits(123) → 6']),
    starterCode: 'def sum_digits(n):\n    return 0\n',
    testCases: [
      { args: [123], expected: 6 },
      { args: [0], expected: 0 },
      { args: [9], expected: 9 },
      { args: [99999], expected: 45 },
      { args: [1024], expected: 7 },
    ],
  }),
  // 11 — JavaScript: sort
  challenge({
    slug: 'a11-js-sort',
    title: 'Sort ascending (JS)',
    language: 'javascript', minAge: 11, topic: 'sorting',
    functionName: 'sortAsc',
    description: describe('JavaScript', 'sortAsc', 'Return a new array with the numbers from `nums` sorted ascending (smallest first).', ['sortAsc([3,1,2]) → [1,2,3]']),
    starterCode: 'function sortAsc(nums) {\n  return [];\n}\n',
    testCases: [
      { args: [[3, 1, 2]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[5]], expected: [5] },
      { args: [[3, 3, 1]], expected: [1, 3, 3] },
      { args: [[10, -1, 5, -3, 2]], expected: [-3, -1, 2, 5, 10] },
    ],
  }),
  // 12 — JavaScript: reverseString
  challenge({
    slug: 'a11-js-reverse',
    title: 'Reverse a string (JS)',
    language: 'javascript', minAge: 11, topic: 'strings',
    functionName: 'reverse',
    description: describe('JavaScript', 'reverse', 'Return the characters of `s` in reverse order.', ['reverse("cat") → "tac"']),
    starterCode: 'function reverse(s) {\n  return "";\n}\n',
    testCases: [
      { args: ['cat'], expected: 'tac' },
      { args: ['hello'], expected: 'olleh' },
      { args: [''], expected: '' },
      { args: ['a'], expected: 'a' },
      { args: ['Applity'], expected: 'ytilppA' },
    ],
  }),
  // 13 — JavaScript: countVowels
  challenge({
    slug: 'a11-js-count-vowels',
    title: 'Count vowels (JS)',
    language: 'javascript', minAge: 11, topic: 'strings',
    functionName: 'countVowels',
    description: describe('JavaScript', 'countVowels', 'Return the number of vowels (a,e,i,o,u — any case) in `s`.', ['countVowels("Hello") → 2']),
    starterCode: 'function countVowels(s) {\n  return 0;\n}\n',
    testCases: [
      { args: ['Hello'], expected: 2 },
      { args: ['xyz'], expected: 0 },
      { args: ['AEIOU'], expected: 5 },
      { args: [''], expected: 0 },
      { args: ['programming'], expected: 3 },
    ],
  }),
  // 14 — PHP: sum_list
  challenge({
    slug: 'a11-php-sum',
    title: 'Sum a list (PHP)',
    language: 'php', minAge: 11, topic: 'lists',
    functionName: 'sumList',
    description: describe('PHP', 'sumList', 'Return the sum of every number in the array `$numbers`. Empty array → 0.', ['sumList([1,2,3]) → 6']),
    starterCode: 'function sumList(array $numbers): int|float {\n    return 0;\n}\n',
    testCases: [
      { args: [[1, 2, 3]], expected: 6 },
      { args: [[]], expected: 0 },
      { args: [[10]], expected: 10 },
      { args: [[5, -5, 10]], expected: 10 },
      { args: [[1, 1, 1, 1, 1]], expected: 5 },
    ],
  }),
  // 15 — PHP: isPalindrome
  challenge({
    slug: 'a11-php-palindrome',
    title: 'Palindrome (PHP)',
    language: 'php', minAge: 11, topic: 'strings',
    functionName: 'isPalindrome',
    description: describe('PHP', 'isPalindrome', 'Return `true` if `$s` reads the same forwards as backwards.', ['isPalindrome("noon") → true']),
    starterCode: 'function isPalindrome(string $s): bool {\n    return false;\n}\n',
    testCases: [
      { args: ['noon'], expected: true },
      { args: ['racecar'], expected: true },
      { args: ['hello'], expected: false },
      { args: [''], expected: true },
      { args: ['a'], expected: true },
    ],
  }),
  // 16 — Min and Max
  challenge({
    slug: 'a11-minmax',
    title: 'Min and max',
    language: 'python', minAge: 11, topic: 'lists',
    functionName: 'min_max',
    description: describe('Python', 'min_max', 'Return a list `[smallest, largest]` from `nums`. The list is never empty.', ['min_max([3,1,5,2]) → [1, 5]']),
    starterCode: 'def min_max(nums):\n    return [0, 0]\n',
    testCases: [
      { args: [[3, 1, 5, 2]], expected: [1, 5] },
      { args: [[7]], expected: [7, 7] },
      { args: [[-1, -5, -2]], expected: [-5, -1] },
      { args: [[1, 1, 1]], expected: [1, 1] },
      { args: [[100, 50, 200]], expected: [50, 200] },
    ],
  }),
  // 17 — Count occurrences
  challenge({
    slug: 'a11-count-occurrences',
    title: 'Count occurrences',
    language: 'python', minAge: 11, topic: 'lists',
    functionName: 'count_occurrences',
    description: describe('Python', 'count_occurrences', 'Return how many times `target` appears in the list `items`.', ['count_occurrences([1,2,1,3,1], 1) → 3']),
    starterCode: 'def count_occurrences(items, target):\n    return 0\n',
    testCases: [
      { args: [[1, 2, 1, 3, 1], 1], expected: 3 },
      { args: [[], 5], expected: 0 },
      { args: [['a','b','a','a'], 'a'], expected: 3 },
      { args: [[1, 2, 3], 5], expected: 0 },
      { args: [[7, 7, 7, 7], 7], expected: 4 },
    ],
  }),
  // 18 — Caesar cipher
  challenge({
    slug: 'a11-caesar',
    title: 'Caesar cipher (+3)',
    language: 'python', minAge: 11, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'caesar',
    description: describe('Python', 'caesar', 'Shift each LOWERCASE letter in `s` by `shift` positions forward (wrap z→a). Leave non-lowercase characters unchanged.', ['caesar("abc", 3) → "def"', 'caesar("xyz", 1) → "yza"']),
    starterCode: 'def caesar(s, shift):\n    return ""\n',
    testCases: [
      { args: ['abc', 3], expected: 'def' },
      { args: ['xyz', 1], expected: 'yza' },
      { args: ['hello', 0], expected: 'hello' },
      { args: ['', 5], expected: '' },
      { args: ['hello, world!', 1], expected: 'ifmmp, xpsme!' },
    ],
  }),
  // 19 — Largest sum window of size 2
  challenge({
    slug: 'a11-window-sum',
    title: 'Largest sum of two neighbours',
    language: 'python', minAge: 11, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'best_pair_sum',
    description: describe('Python', 'best_pair_sum', 'Return the largest sum of two consecutive numbers in `nums`. `nums` has at least 2 items.', ['best_pair_sum([1,4,2,8,3]) → 10']),
    starterCode: 'def best_pair_sum(nums):\n    return 0\n',
    testCases: [
      { args: [[1, 4, 2, 8, 3]], expected: 10 },
      { args: [[1, 2]], expected: 3 },
      { args: [[5, 5, 5, 5]], expected: 10 },
      { args: [[-1, -2, -3, -4]], expected: -3 },
      { args: [[10, 1, 1, 1, 10]], expected: 11 },
    ],
  }),
  // 20 — Flatten one level
  challenge({
    slug: 'a11-flatten',
    title: 'Flatten one level',
    language: 'python', minAge: 11, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'flatten',
    description: describe('Python', 'flatten', 'Given a list of lists, return a single flat list with the items in order.', ['flatten([[1,2],[3]]) → [1,2,3]']),
    starterCode: 'def flatten(lists):\n    return []\n',
    testCases: [
      { args: [[[1, 2], [3]]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[[], []]], expected: [] },
      { args: [[[1], [2], [3], [4]]], expected: [1, 2, 3, 4] },
      { args: [[['a', 'b'], ['c']]], expected: ['a', 'b', 'c'] },
    ],
  }),
  // 21 — JS: factorial
  challenge({
    slug: 'a11-js-factorial',
    title: 'Factorial (JS)',
    language: 'javascript', minAge: 11, topic: 'math',
    functionName: 'factorial',
    description: describe('JavaScript', 'factorial', 'Return n! = n * (n-1) * ... * 1, with 0! = 1.', ['factorial(5) → 120']),
    starterCode: 'function factorial(n) {\n  return 1;\n}\n',
    testCases: [
      { args: [0], expected: 1 },
      { args: [1], expected: 1 },
      { args: [5], expected: 120 },
      { args: [7], expected: 5040 },
      { args: [10], expected: 3628800 },
    ],
  }),
  // 22 — JS: fizzbuzz
  challenge({
    slug: 'a11-js-fizzbuzz',
    title: 'FizzBuzz (JS)',
    language: 'javascript', minAge: 11, topic: 'control flow', difficulty: 'MEDIUM',
    functionName: 'fizzbuzz',
    description: describe('JavaScript', 'fizzbuzz', 'Return an array of strings for i from 1 to `n` with FizzBuzz rules (3 → Fizz, 5 → Buzz, both → FizzBuzz, else the number as a STRING).', ['fizzbuzz(5) → ["1","2","Fizz","4","Buzz"]']),
    starterCode: 'function fizzbuzz(n) {\n  return [];\n}\n',
    testCases: [
      { args: [5], expected: ['1', '2', 'Fizz', '4', 'Buzz'] },
      { args: [3], expected: ['1', '2', 'Fizz'] },
      { args: [1], expected: ['1'] },
      { args: [0], expected: [] },
      { args: [15], expected: ['1','2','Fizz','4','Buzz','Fizz','7','8','Fizz','Buzz','11','Fizz','13','14','FizzBuzz'] },
    ],
  }),
  // 23 — JS: isPrime
  challenge({
    slug: 'a11-js-is-prime',
    title: 'Is it prime? (JS)',
    language: 'javascript', minAge: 11, topic: 'math', difficulty: 'MEDIUM',
    functionName: 'isPrime',
    description: describe('JavaScript', 'isPrime', 'Return `true` if `n` is prime.', ['isPrime(7) → true']),
    starterCode: 'function isPrime(n) {\n  return false;\n}\n',
    testCases: [
      { args: [7], expected: true },
      { args: [9], expected: false },
      { args: [2], expected: true },
      { args: [1], expected: false },
      { args: [97], expected: true },
    ],
  }),
  // 24 — Word count
  challenge({
    slug: 'a11-word-count',
    title: 'Word count',
    language: 'python', minAge: 11, topic: 'strings',
    functionName: 'word_count',
    description: describe('Python', 'word_count', 'Return how many words are in `s`. Words are runs of non-whitespace. Empty/whitespace-only string → 0.', ['word_count("the quick fox") → 3']),
    starterCode: 'def word_count(s):\n    return 0\n',
    testCases: [
      { args: ['the quick fox'], expected: 3 },
      { args: ['hello'], expected: 1 },
      { args: [''], expected: 0 },
      { args: ['   '], expected: 0 },
      { args: ['a  b\tc\nd'], expected: 4 },
    ],
  }),
  // 25 — Range sum
  challenge({
    slug: 'a11-range-sum',
    title: 'Sum a range',
    language: 'python', minAge: 11, topic: 'math',
    functionName: 'range_sum',
    description: describe('Python', 'range_sum', 'Return the sum of every integer from `start` to `end` (inclusive). If start > end, return 0.', ['range_sum(1, 5) → 15']),
    starterCode: 'def range_sum(start, end):\n    return 0\n',
    testCases: [
      { args: [1, 5], expected: 15 },
      { args: [1, 1], expected: 1 },
      { args: [5, 1], expected: 0 },
      { args: [1, 100], expected: 5050 },
      { args: [-3, 3], expected: 0 },
    ],
  }),
  // 26 — PHP: factorial
  challenge({
    slug: 'a11-php-factorial',
    title: 'Factorial (PHP)',
    language: 'php', minAge: 11, topic: 'math', difficulty: 'MEDIUM',
    functionName: 'factorial',
    description: describe('PHP', 'factorial', 'Return n! (with 0! = 1).', ['factorial(5) → 120']),
    starterCode: 'function factorial(int $n): int {\n    return 1;\n}\n',
    testCases: [
      { args: [0], expected: 1 },
      { args: [1], expected: 1 },
      { args: [5], expected: 120 },
      { args: [7], expected: 5040 },
      { args: [10], expected: 3628800 },
    ],
  }),
  // 27 — Even or odd label
  challenge({
    slug: 'a11-even-odd-label',
    title: 'Even or odd',
    language: 'python', minAge: 11, topic: 'conditionals',
    functionName: 'parity',
    description: describe('Python', 'parity', 'Return "even" if `n` is even, otherwise "odd".', ['parity(4) → "even"']),
    starterCode: 'def parity(n):\n    return ""\n',
    testCases: [
      { args: [4], expected: 'even' },
      { args: [7], expected: 'odd' },
      { args: [0], expected: 'even' },
      { args: [-3], expected: 'odd' },
      { args: [100], expected: 'even' },
    ],
  }),
  // 28 — Power
  challenge({
    slug: 'a11-power',
    title: 'Power',
    language: 'python', minAge: 11, topic: 'math',
    functionName: 'power',
    description: describe('Python', 'power', 'Return `base` raised to `exp` (non-negative integer `exp`). power(2,10) → 1024.', ['power(3, 4) → 81']),
    starterCode: 'def power(base, exp):\n    return 1\n',
    testCases: [
      { args: [3, 4], expected: 81 },
      { args: [2, 10], expected: 1024 },
      { args: [5, 0], expected: 1 },
      { args: [10, 3], expected: 1000 },
      { args: [1, 99], expected: 1 },
    ],
  }),
  // 29 — Common items
  challenge({
    slug: 'a11-intersection',
    title: 'Common items',
    language: 'python', minAge: 11, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'common',
    description: describe('Python', 'common', 'Return a SORTED list of items that appear in BOTH lists (no duplicates).', ['common([1,2,3], [2,3,4]) → [2, 3]']),
    starterCode: 'def common(a, b):\n    return []\n',
    testCases: [
      { args: [[1, 2, 3], [2, 3, 4]], expected: [2, 3] },
      { args: [[], [1, 2]], expected: [] },
      { args: [[1, 1, 2, 2], [2, 3]], expected: [2] },
      { args: [[1, 2, 3], [4, 5, 6]], expected: [] },
      { args: [[5, 4, 3], [3, 4, 5]], expected: [3, 4, 5] },
    ],
  }),
  // 30 — Find first index
  challenge({
    slug: 'a11-first-index',
    title: 'Find first index',
    language: 'python', minAge: 11, topic: 'lists',
    functionName: 'find_index',
    description: describe('Python', 'find_index', 'Return the index of the first occurrence of `target` in `items`. If not found, return -1.', ['find_index([10,20,30], 20) → 1']),
    starterCode: 'def find_index(items, target):\n    return -1\n',
    testCases: [
      { args: [[10, 20, 30], 20], expected: 1 },
      { args: [[1, 2, 3], 99], expected: -1 },
      { args: [[], 1], expected: -1 },
      { args: [[5, 5, 5], 5], expected: 0 },
      { args: [['a', 'b', 'c'], 'c'], expected: 2 },
    ],
  }),
];

// ────────────────────────────────────────────────────────────────────────
// AGE 12 — 20 challenges (mix Python / JS / PHP, slightly harder)
// ────────────────────────────────────────────────────────────────────────

const age12 = [
  // 1 — OOP-style: BankAccount via function (return list of balances after a series of ops)
  challenge({
    slug: 'a12-account-ops',
    title: 'Bank account ledger',
    language: 'python', minAge: 12, topic: 'OOP', difficulty: 'MEDIUM',
    functionName: 'process_ops',
    description: describe('Python', 'process_ops', 'Process a list of ops on a starting balance of 0. Each op is `["deposit", amount]` or `["withdraw", amount]`. Withdrawals that exceed the balance are IGNORED. Return the final balance.', ['process_ops([["deposit",100],["withdraw",30]]) → 70']),
    starterCode: 'def process_ops(ops):\n    return 0\n',
    testCases: [
      { args: [[['deposit', 100], ['withdraw', 30]]], expected: 70 },
      { args: [[]], expected: 0 },
      { args: [[['withdraw', 50]]], expected: 0 },
      { args: [[['deposit', 50], ['deposit', 50], ['withdraw', 200]]], expected: 100 },
      { args: [[['deposit', 200], ['withdraw', 50], ['withdraw', 50], ['withdraw', 50]]], expected: 50 },
    ],
  }),
  // 2 — Linear search
  challenge({
    slug: 'a12-linear-search',
    title: 'Linear search',
    language: 'python', minAge: 12, topic: 'algorithms',
    functionName: 'linear_search',
    description: describe('Python', 'linear_search', 'Return the index of `target` in `items`, or -1 if not present. Use a linear scan.', ['linear_search([3,1,4,1,5], 4) → 2']),
    starterCode: 'def linear_search(items, target):\n    return -1\n',
    testCases: [
      { args: [[3, 1, 4, 1, 5], 4], expected: 2 },
      { args: [[], 7], expected: -1 },
      { args: [[1, 2, 3], 1], expected: 0 },
      { args: [[1, 2, 3], 99], expected: -1 },
      { args: [['a', 'b', 'c'], 'c'], expected: 2 },
    ],
  }),
  // 3 — Binary search (sorted)
  challenge({
    slug: 'a12-binary-search',
    title: 'Binary search',
    language: 'python', minAge: 12, topic: 'algorithms', difficulty: 'MEDIUM',
    functionName: 'binary_search',
    description: describe('Python', 'binary_search', 'Given a SORTED list `items` and a `target`, return the index where target is found, or -1.', ['binary_search([1,3,5,7,9], 7) → 3']),
    starterCode: 'def binary_search(items, target):\n    return -1\n',
    testCases: [
      { args: [[1, 3, 5, 7, 9], 7], expected: 3 },
      { args: [[1, 3, 5, 7, 9], 1], expected: 0 },
      { args: [[1, 3, 5, 7, 9], 9], expected: 4 },
      { args: [[1, 3, 5, 7, 9], 4], expected: -1 },
      { args: [[], 5], expected: -1 },
    ],
  }),
  // 4 — Bubble sort
  challenge({
    slug: 'a12-bubble-sort',
    title: 'Bubble sort',
    language: 'python', minAge: 12, topic: 'algorithms', difficulty: 'MEDIUM',
    functionName: 'bubble_sort',
    description: describe('Python', 'bubble_sort', 'Implement bubble sort: return a NEW list with the numbers from `nums` in ascending order. (Don\'t use `sorted()` or `.sort()` — write the loop yourself.)', ['bubble_sort([5,2,4,1,3]) → [1,2,3,4,5]']),
    starterCode: 'def bubble_sort(nums):\n    return list(nums)\n',
    testCases: [
      { args: [[5, 2, 4, 1, 3]], expected: [1, 2, 3, 4, 5] },
      { args: [[]], expected: [] },
      { args: [[1]], expected: [1] },
      { args: [[3, 3, 3]], expected: [3, 3, 3] },
      { args: [[10, -1, 5, 0, 7]], expected: [-1, 0, 5, 7, 10] },
    ],
  }),
  // 5 — JS: linked-list length via class — use plain object array instead.
  challenge({
    slug: 'a12-js-flatten',
    title: 'Flatten one level (JS)',
    language: 'javascript', minAge: 12, topic: 'arrays',
    functionName: 'flatten',
    description: describe('JavaScript', 'flatten', 'Given an array of arrays, return one flat array of the items in order.', ['flatten([[1,2],[3]]) → [1,2,3]']),
    starterCode: 'function flatten(lists) {\n  return [];\n}\n',
    testCases: [
      { args: [[[1, 2], [3]]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[[], []]], expected: [] },
      { args: [[[1], [2], [3], [4]]], expected: [1, 2, 3, 4] },
      { args: [[['a', 'b'], ['c']]], expected: ['a', 'b', 'c'] },
    ],
  }),
  // 6 — JS: chunk
  challenge({
    slug: 'a12-js-chunk',
    title: 'Chunk an array (JS)',
    language: 'javascript', minAge: 12, topic: 'arrays', difficulty: 'MEDIUM',
    functionName: 'chunk',
    description: describe('JavaScript', 'chunk', 'Split `items` into sub-arrays of size `size` (the last chunk may be smaller).', ['chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]']),
    starterCode: 'function chunk(items, size) {\n  return [];\n}\n',
    testCases: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]] },
      { args: [[], 3], expected: [] },
      { args: [[1, 2, 3], 1], expected: [[1], [2], [3]] },
      { args: [[1, 2, 3], 5], expected: [[1, 2, 3]] },
      { args: [[1, 2, 3, 4], 2], expected: [[1, 2], [3, 4]] },
    ],
  }),
  // 7 — JS: zip
  challenge({
    slug: 'a12-js-zip',
    title: 'Zip two arrays (JS)',
    language: 'javascript', minAge: 12, topic: 'arrays', difficulty: 'MEDIUM',
    functionName: 'zip',
    description: describe('JavaScript', 'zip', 'Return an array of `[a[i], b[i]]` pairs for as long as BOTH arrays have an item.', ['zip([1,2,3],["a","b","c"]) → [[1,"a"],[2,"b"],[3,"c"]]']),
    starterCode: 'function zip(a, b) {\n  return [];\n}\n',
    testCases: [
      { args: [[1, 2, 3], ['a', 'b', 'c']], expected: [[1, 'a'], [2, 'b'], [3, 'c']] },
      { args: [[], []], expected: [] },
      { args: [[1, 2, 3, 4], ['a', 'b']], expected: [[1, 'a'], [2, 'b']] },
      { args: [['x'], [1, 2, 3]], expected: [['x', 1]] },
      { args: [[true, false], [1, 0]], expected: [[true, 1], [false, 0]] },
    ],
  }),
  // 8 — PHP: bubbleSort
  challenge({
    slug: 'a12-php-bubble',
    title: 'Bubble sort (PHP)',
    language: 'php', minAge: 12, topic: 'algorithms', difficulty: 'MEDIUM',
    functionName: 'bubbleSort',
    description: describe('PHP', 'bubbleSort', 'Implement bubble sort yourself — don\'t use the built-in sort. Return the sorted array ascending.', ['bubbleSort([5,2,4,1,3]) → [1,2,3,4,5]']),
    starterCode: 'function bubbleSort(array $nums): array {\n    return $nums;\n}\n',
    testCases: [
      { args: [[5, 2, 4, 1, 3]], expected: [1, 2, 3, 4, 5] },
      { args: [[]], expected: [] },
      { args: [[1]], expected: [1] },
      { args: [[3, 3, 3]], expected: [3, 3, 3] },
      { args: [[10, -1, 5, 0, 7]], expected: [-1, 0, 5, 7, 10] },
    ],
  }),
  // 9 — Recursion: power
  challenge({
    slug: 'a12-recursive-power',
    title: 'Recursive power',
    language: 'python', minAge: 12, topic: 'recursion', difficulty: 'MEDIUM',
    functionName: 'power',
    description: describe('Python', 'power', 'Compute `base` to the power `exp` using RECURSION (no loops, no **).', ['power(2, 5) → 32']),
    starterCode: 'def power(base, exp):\n    return 1\n',
    testCases: [
      { args: [2, 5], expected: 32 },
      { args: [3, 0], expected: 1 },
      { args: [10, 3], expected: 1000 },
      { args: [5, 1], expected: 5 },
      { args: [2, 10], expected: 1024 },
    ],
  }),
  // 10 — Recursion: sum of list
  challenge({
    slug: 'a12-recursive-sum',
    title: 'Recursive sum',
    language: 'python', minAge: 12, topic: 'recursion',
    functionName: 'rsum',
    description: describe('Python', 'rsum', 'Sum a list using recursion (no `sum()`, no loops).', ['rsum([1,2,3,4]) → 10']),
    starterCode: 'def rsum(nums):\n    return 0\n',
    testCases: [
      { args: [[1, 2, 3, 4]], expected: 10 },
      { args: [[]], expected: 0 },
      { args: [[5]], expected: 5 },
      { args: [[-1, -2, -3]], expected: -6 },
      { args: [[10, 20, 30, 40, 50]], expected: 150 },
    ],
  }),
  // 11 — Roman numerals
  challenge({
    slug: 'a12-roman-to-int',
    title: 'Roman to integer',
    language: 'python', minAge: 12, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'roman_to_int',
    description: describe('Python', 'roman_to_int', 'Convert a Roman numeral string to an integer. Letters: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. A smaller numeral before a larger one is SUBTRACTED (IV = 4, IX = 9).', ['roman_to_int("IX") → 9', 'roman_to_int("MCMXCIV") → 1994']),
    starterCode: 'def roman_to_int(s):\n    return 0\n',
    testCases: [
      { args: ['IX'], expected: 9 },
      { args: ['MCMXCIV'], expected: 1994 },
      { args: ['III'], expected: 3 },
      { args: ['LVIII'], expected: 58 },
      { args: ['MMXXVI'], expected: 2026 },
    ],
  }),
  // 12 — Find duplicates
  challenge({
    slug: 'a12-find-dups',
    title: 'Find duplicates',
    language: 'python', minAge: 12, topic: 'lists',
    functionName: 'duplicates',
    description: describe('Python', 'duplicates', 'Return a SORTED list of unique values that appear more than once in `nums`.', ['duplicates([1,2,3,2,4,3]) → [2, 3]']),
    starterCode: 'def duplicates(nums):\n    return []\n',
    testCases: [
      { args: [[1, 2, 3, 2, 4, 3]], expected: [2, 3] },
      { args: [[1, 2, 3]], expected: [] },
      { args: [[]], expected: [] },
      { args: [[5, 5, 5, 5]], expected: [5] },
      { args: [[3, 1, 2, 3, 1, 4]], expected: [1, 3] },
    ],
  }),
  // 13 — Matrix transpose
  challenge({
    slug: 'a12-transpose',
    title: 'Transpose a matrix',
    language: 'python', minAge: 12, topic: 'matrices', difficulty: 'MEDIUM',
    functionName: 'transpose',
    description: describe('Python', 'transpose', 'Given a rectangular matrix as a list of lists (R rows × C cols), return the transposed C × R matrix.', ['transpose([[1,2,3],[4,5,6]]) → [[1,4],[2,5],[3,6]]']),
    starterCode: 'def transpose(m):\n    return []\n',
    testCases: [
      { args: [[[1, 2, 3], [4, 5, 6]]], expected: [[1, 4], [2, 5], [3, 6]] },
      { args: [[[1]]], expected: [[1]] },
      { args: [[[1, 2], [3, 4], [5, 6]]], expected: [[1, 3, 5], [2, 4, 6]] },
      { args: [[]], expected: [] },
      { args: [[[1, 2, 3, 4]]], expected: [[1], [2], [3], [4]] },
    ],
  }),
  // 14 — Two-sum
  challenge({
    slug: 'a12-two-sum',
    title: 'Two sum',
    language: 'python', minAge: 12, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'two_sum',
    description: describe('Python', 'two_sum', 'Return the indices `[i, j]` (i < j) of the two numbers in `nums` that add up to `target`. Exactly one such pair exists.', ['two_sum([2,7,11,15], 9) → [0, 1]']),
    starterCode: 'def two_sum(nums, target):\n    return [0, 0]\n',
    testCases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
      { args: [[1, 4, 9, 7], 8], expected: [0, 3] },
      { args: [[-1, 0, 1], 0], expected: [0, 2] },
    ],
  }),
  // 15 — Most common
  challenge({
    slug: 'a12-mode',
    title: 'Most common',
    language: 'python', minAge: 12, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'mode',
    description: describe('Python', 'mode', 'Return the most frequent item in `items`. If multiple items tie, return the one that appears FIRST.', ['mode([1,2,2,3,3,3]) → 3']),
    starterCode: 'def mode(items):\n    return items[0]\n',
    testCases: [
      { args: [[1, 2, 2, 3, 3, 3]], expected: 3 },
      { args: [[1]], expected: 1 },
      { args: [[1, 1, 2, 2]], expected: 1 },
      { args: [['a', 'b', 'a', 'c', 'b', 'a']], expected: 'a' },
      { args: [[7, 7, 7, 7]], expected: 7 },
    ],
  }),
  // 16 — JS: object value sum (no real objects passed — test args use plain numbers)
  challenge({
    slug: 'a12-js-counter',
    title: 'Count occurrences (JS)',
    language: 'javascript', minAge: 12, topic: 'objects',
    functionName: 'countOccurrences',
    description: describe('JavaScript', 'countOccurrences', 'Return how many times `target` appears in `items`.', ['countOccurrences([1,2,1,1], 1) → 3']),
    starterCode: 'function countOccurrences(items, target) {\n  return 0;\n}\n',
    testCases: [
      { args: [[1, 2, 1, 1], 1], expected: 3 },
      { args: [[], 5], expected: 0 },
      { args: [['a', 'b', 'a'], 'a'], expected: 2 },
      { args: [[true, false, true], true], expected: 2 },
      { args: [[1, 2, 3], 4], expected: 0 },
    ],
  }),
  // 17 — Move zeros to end
  challenge({
    slug: 'a12-move-zeros',
    title: 'Move zeros to the end',
    language: 'python', minAge: 12, topic: 'lists', difficulty: 'MEDIUM',
    functionName: 'move_zeros',
    description: describe('Python', 'move_zeros', 'Return a list with the same items as `nums` but all zeros moved to the end. Non-zero items keep their relative order.', ['move_zeros([0,1,0,3,12]) → [1,3,12,0,0]']),
    starterCode: 'def move_zeros(nums):\n    return list(nums)\n',
    testCases: [
      { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { args: [[0, 0, 0]], expected: [0, 0, 0] },
      { args: [[1, 2, 3]], expected: [1, 2, 3] },
      { args: [[]], expected: [] },
      { args: [[1, 0, 2, 0, 3, 0]], expected: [1, 2, 3, 0, 0, 0] },
    ],
  }),
  // 18 — Spiral first row+col only (simpler than full spiral): rotate 90deg
  challenge({
    slug: 'a12-rotate-90',
    title: 'Rotate a matrix 90°',
    language: 'python', minAge: 12, topic: 'matrices', difficulty: 'HARD',
    functionName: 'rotate90',
    description: describe('Python', 'rotate90', 'Rotate a square N×N matrix 90 degrees CLOCKWISE and return the result. The input is not modified.', ['rotate90([[1,2],[3,4]]) → [[3,1],[4,2]]']),
    starterCode: 'def rotate90(m):\n    return m\n',
    testCases: [
      { args: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]] },
      { args: [[[1]]], expected: [[1]] },
      { args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
      { args: [[[1, 2], [3, 4]]], expected: [[3, 1], [4, 2]] },
      { args: [[[1, 0], [0, 1]]], expected: [[0, 1], [1, 0]] },
    ],
  }),
  // 19 — Balanced brackets
  challenge({
    slug: 'a12-balanced',
    title: 'Balanced brackets',
    language: 'python', minAge: 12, topic: 'stacks', difficulty: 'MEDIUM',
    functionName: 'is_balanced',
    description: describe('Python', 'is_balanced', 'Return `True` if every `(`, `[`, `{` in `s` is matched by the right closing bracket in the right order. Other characters are ignored.', ['is_balanced("([])") → True', 'is_balanced("(]") → False']),
    starterCode: 'def is_balanced(s):\n    return False\n',
    testCases: [
      { args: ['([])'], expected: true },
      { args: ['(]'], expected: false },
      { args: [''], expected: true },
      { args: ['({[()]})'], expected: true },
      { args: ['('], expected: false },
      { args: ['hello (world [yo])'], expected: true },
    ],
  }),
  // 20 — Run-length encoding
  challenge({
    slug: 'a12-rle',
    title: 'Run-length encode',
    language: 'python', minAge: 12, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'rle',
    description: describe('Python', 'rle', 'Encode `s` as runs: "aaabbc" → "a3b2c1". Empty string returns "".', ['rle("aaabbc") → "a3b2c1"']),
    starterCode: 'def rle(s):\n    return ""\n',
    testCases: [
      { args: ['aaabbc'], expected: 'a3b2c1' },
      { args: [''], expected: '' },
      { args: ['a'], expected: 'a1' },
      { args: ['abc'], expected: 'a1b1c1' },
      { args: ['xxxxxxx'], expected: 'x7' },
    ],
  }),
];

// ────────────────────────────────────────────────────────────────────────
// AGE 15 — 10 challenges (advanced — DP, graph-lite, encoding)
// ────────────────────────────────────────────────────────────────────────

const age15 = [
  // 1 — Coin change (min coins)
  challenge({
    slug: 'a15-coin-change',
    title: 'Coin change (min coins)',
    language: 'python', minAge: 15, topic: 'dp', difficulty: 'HARD',
    functionName: 'min_coins',
    description: describe('Python', 'min_coins', 'Return the minimum number of coins from `coins` that add up to `amount`. Return -1 if impossible. Each coin can be used any number of times.', ['min_coins([1,2,5], 11) → 3 (5+5+1)']),
    starterCode: 'def min_coins(coins, amount):\n    return -1\n',
    testCases: [
      { args: [[1, 2, 5], 11], expected: 3 },
      { args: [[2], 3], expected: -1 },
      { args: [[1], 0], expected: 0 },
      { args: [[1, 2, 5], 0], expected: 0 },
      { args: [[2, 5, 10], 27], expected: 4 },
    ],
  }),
  // 2 — LCS (longest common subsequence length)
  challenge({
    slug: 'a15-lcs',
    title: 'Longest common subsequence length',
    language: 'python', minAge: 15, topic: 'dp', difficulty: 'HARD',
    functionName: 'lcs',
    description: describe('Python', 'lcs', 'Return the LENGTH of the longest common subsequence of strings `a` and `b`.', ['lcs("abcde", "ace") → 3']),
    starterCode: 'def lcs(a, b):\n    return 0\n',
    testCases: [
      { args: ['abcde', 'ace'], expected: 3 },
      { args: ['abc', 'abc'], expected: 3 },
      { args: ['abc', 'def'], expected: 0 },
      { args: ['', 'abc'], expected: 0 },
      { args: ['AGGTAB', 'GXTXAYB'], expected: 4 },
    ],
  }),
  // 3 — Edit distance
  challenge({
    slug: 'a15-edit-distance',
    title: 'Edit distance',
    language: 'python', minAge: 15, topic: 'dp', difficulty: 'HARD',
    functionName: 'edit_distance',
    description: describe('Python', 'edit_distance', 'Return the minimum number of single-character insertions, deletions, or substitutions to turn `a` into `b` (Levenshtein distance).', ['edit_distance("kitten", "sitting") → 3']),
    starterCode: 'def edit_distance(a, b):\n    return 0\n',
    testCases: [
      { args: ['kitten', 'sitting'], expected: 3 },
      { args: ['', ''], expected: 0 },
      { args: ['', 'abc'], expected: 3 },
      { args: ['abc', ''], expected: 3 },
      { args: ['horse', 'ros'], expected: 3 },
    ],
  }),
  // 4 — Number of islands (grid)
  challenge({
    slug: 'a15-islands',
    title: 'Number of islands',
    language: 'python', minAge: 15, topic: 'graphs', difficulty: 'HARD',
    functionName: 'num_islands',
    description: describe('Python', 'num_islands', 'Given a 2-D grid of 1s (land) and 0s (water), return the number of connected groups of land (4-connectivity).', ['num_islands([[1,1,0],[0,1,0],[0,0,1]]) → 2']),
    starterCode: 'def num_islands(grid):\n    return 0\n',
    testCases: [
      { args: [[[1, 1, 0], [0, 1, 0], [0, 0, 1]]], expected: 2 },
      { args: [[[0]]], expected: 0 },
      { args: [[[1]]], expected: 1 },
      { args: [[[1, 0, 1], [0, 0, 0], [1, 0, 1]]], expected: 4 },
      { args: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]]], expected: 1 },
    ],
  }),
  // 5 — Validate IPv4
  challenge({
    slug: 'a15-valid-ipv4',
    title: 'Validate IPv4',
    language: 'python', minAge: 15, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'is_ipv4',
    description: describe('Python', 'is_ipv4', 'Return `True` if `s` is a valid dotted-quad IPv4 address. Each octet is a decimal integer 0–255 with no leading zeros (except "0" itself).', ['is_ipv4("192.168.0.1") → True', 'is_ipv4("256.0.0.0") → False']),
    starterCode: 'def is_ipv4(s):\n    return False\n',
    testCases: [
      { args: ['192.168.0.1'], expected: true },
      { args: ['256.0.0.0'], expected: false },
      { args: ['1.2.3.4'], expected: true },
      { args: ['01.1.1.1'], expected: false },
      { args: ['1.1.1'], expected: false },
      { args: ['0.0.0.0'], expected: true },
      { args: ['255.255.255.255'], expected: true },
    ],
  }),
  // 6 — Group anagrams
  challenge({
    slug: 'a15-group-anagrams',
    title: 'Group anagrams',
    language: 'python', minAge: 15, topic: 'strings', difficulty: 'HARD',
    functionName: 'group_anagrams',
    description: describe('Python', 'group_anagrams', 'Group words that are anagrams together. Return a list of groups (each group sorted alphabetically; outer list sorted by first word).', ['group_anagrams(["eat","tea","tan","ate","nat","bat"]) → [["ate","eat","tea"],["bat"],["nat","tan"]]']),
    starterCode: 'def group_anagrams(words):\n    return []\n',
    testCases: [
      { args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']] },
      { args: [[]], expected: [] },
      { args: [['']], expected: [['']] },
      { args: [['a']], expected: [['a']] },
      { args: [['abc', 'cba', 'xyz']], expected: [['abc', 'cba'], ['xyz']] },
    ],
  }),
  // 7 — Longest increasing subsequence length
  challenge({
    slug: 'a15-lis',
    title: 'Longest increasing subsequence',
    language: 'python', minAge: 15, topic: 'dp', difficulty: 'HARD',
    functionName: 'lis',
    description: describe('Python', 'lis', 'Return the LENGTH of the longest strictly increasing subsequence of `nums`.', ['lis([10,9,2,5,3,7,101,18]) → 4 (one such: 2,3,7,18 or 2,5,7,101)']),
    starterCode: 'def lis(nums):\n    return 0\n',
    testCases: [
      { args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { args: [[]], expected: 0 },
      { args: [[1]], expected: 1 },
      { args: [[5, 4, 3, 2, 1]], expected: 1 },
      { args: [[1, 2, 3, 4, 5]], expected: 5 },
    ],
  }),
  // 8 — Run-length DECODE
  challenge({
    slug: 'a15-rle-decode',
    title: 'Run-length decode',
    language: 'python', minAge: 15, topic: 'strings', difficulty: 'MEDIUM',
    functionName: 'rle_decode',
    description: describe('Python', 'rle_decode', 'Decode strings produced by the encode-format `a3b2c1` (a single character followed by its run length, which can be multiple digits). Return the expanded string.', ['rle_decode("a3b2c1") → "aaabbc"']),
    starterCode: 'def rle_decode(s):\n    return ""\n',
    testCases: [
      { args: ['a3b2c1'], expected: 'aaabbc' },
      { args: [''], expected: '' },
      { args: ['x7'], expected: 'xxxxxxx' },
      { args: ['a1b1c1'], expected: 'abc' },
      { args: ['a10'], expected: 'aaaaaaaaaa' },
    ],
  }),
  // 9 — Hex to int
  challenge({
    slug: 'a15-hex-to-int',
    title: 'Hex string to int',
    language: 'python', minAge: 15, topic: 'numbers',
    functionName: 'hex_to_int',
    description: describe('Python', 'hex_to_int', 'Parse a hexadecimal string (e.g. "1A", "ff", "deadBEEF") and return the integer value. No leading 0x/0X.', ['hex_to_int("1A") → 26']),
    starterCode: 'def hex_to_int(s):\n    return 0\n',
    testCases: [
      { args: ['1A'], expected: 26 },
      { args: ['ff'], expected: 255 },
      { args: ['0'], expected: 0 },
      { args: ['100'], expected: 256 },
      { args: ['deadbeef'], expected: 3735928559 },
    ],
  }),
  // 10 — Sudoku row validity
  challenge({
    slug: 'a15-sudoku-row',
    title: 'Sudoku row validity',
    language: 'python', minAge: 15, topic: 'arrays', difficulty: 'MEDIUM',
    functionName: 'valid_row',
    description: describe('Python', 'valid_row', 'Given a list of 9 entries (each either a digit 1–9 or 0 for empty), return `True` if the non-zero digits are all distinct.', ['valid_row([5,3,0,0,7,0,0,0,0]) → True', 'valid_row([5,5,0,0,7,0,0,0,0]) → False']),
    starterCode: 'def valid_row(row):\n    return False\n',
    testCases: [
      { args: [[5, 3, 0, 0, 7, 0, 0, 0, 0]], expected: true },
      { args: [[5, 5, 0, 0, 7, 0, 0, 0, 0]], expected: false },
      { args: [[0, 0, 0, 0, 0, 0, 0, 0, 0]], expected: true },
      { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9]], expected: true },
      { args: [[1, 2, 3, 4, 5, 6, 7, 8, 1]], expected: false },
    ],
  }),
];

// ────────────────────────────────────────────────────────────────────────
// Assemble + write
// ────────────────────────────────────────────────────────────────────────

const all = [...age7, ...age9, ...age11, ...age12, ...age15];

// Sanity check counts so we catch any accidental drift early.
const want = { 7: 20, 9: 20, 11: 30, 12: 20, 15: 10 };
const got = {};
for (const c of all) got[c.minAge] = (got[c.minAge] ?? 0) + 1;
const mismatch = Object.entries(want).find(([age, n]) => got[+age] !== n);
if (mismatch) {
  console.error(`❌ Count mismatch — want ${JSON.stringify(want)}, got ${JSON.stringify(got)}`);
  process.exit(1);
}

// Slugs must be unique — the importer upserts by slug under "standalone/<slug>".
const slugs = new Set();
for (const c of all) {
  if (slugs.has(c.slug)) {
    console.error(`❌ Duplicate slug: ${c.slug}`);
    process.exit(1);
  }
  slugs.add(c.slug);
}

const out = {
  // The importer recognizes a "challenges-only" pack by the absence of
  // `modules`. The top-level `slug` is informational.
  slug: 'standalone-challenges',
  challenges: all.map((c, i) => ({ ...c, sortOrder: i + 1 })),
};

writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`✏️  Wrote ${OUT}`);
console.log(`    ${all.length} challenges total · ${JSON.stringify(got)}`);
