#!/usr/bin/env node
/**
 * Adds a kid-friendly short `description` to every module of every course.
 *
 * Module slugs are identical across the three courses (the curriculum mirrors),
 * so a single map covers all 12 × 3 modules. Language-specific naming (Lists vs
 * Arrays vs Arrays) is handled per course in a small override map.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEEDS = join(__dirname, '..', 'applity', 'seeds', 'courses');

// Generic descriptions keyed by module slug (works for all three courses).
const GENERIC = {
  'foundations':
    "🌱 Your very first steps as a coder. Talk to the computer with print, put values into boxes called variables, and bend words to your will.",
  'conditionals-1':
    "🛤️ Teach your code to choose. Yes/no questions, two roads, and the magic of if / else that turns one program into many.",
  'loops-1':
    "🔁 Stop copy-pasting forever. Loops let you do the same job 5 or 50,000 times without typing it twice.",
  'data-types-operators':
    "🏷️ What's really inside your variables? Numbers, words, true/false — plus how to safely turn one type into another.",
  'conditionals-2':
    "🪜 More than two roads. Stack else-if ladders, nest decisions inside decisions, and combine questions with and / or / not.",
  'loops-2':
    "🔄 Loops that stop when you say so. while, break, continue, and loops inside loops to draw grids and patterns.",
  'functions':
    "🧰 Build your own commands. Functions bundle work into a name you can reuse — your first taste of real coding power.",
  'strings-in-depth':
    "🧵 Words are sequences. Slice them, search them, transform them — string superpowers for handling real-world text.",
  'collections':
    "📋 One variable, many things. The boxes that hold everything else in computing — lists, key/value lookups, and unique sets.",
  'reading-code-recursion':
    "🔍 Be a code detective. Trace bugs line by line, then meet recursion — functions that call themselves like Russian dolls.",
  'searching-and-sorting':
    "🏆 The classic algorithms every coder learns. Recipes for finding things and putting them in order, plus how fast each one is.",
  'data-structures':
    "🥞 Data structures with rules. Stacks (last in, first out) and queues (first in, first out) — the building blocks of bigger systems.",
};

// Per-language tweaks where naming differs ("Lists" vs "Arrays" etc.).
const OVERRIDES = {
  'python-adventures-kids.json': {
    'collections':
      "📋 One variable, many things. Lists, tuples, dictionaries, sets — the boxes that hold everything else in computing.",
  },
  'js-zero-to-algorithms.json': {
    'collections':
      "📋 One variable, many things. Arrays, objects, and Sets — the boxes that hold everything else in computing.",
  },
  'php-zero-to-algorithms.json': {
    'collections':
      "📋 One variable, many things. Arrays, associative arrays, and unique-value tricks — the boxes that hold everything else in computing.",
  },
};

const FILES = [
  'python-adventures-kids.json',
  'js-zero-to-algorithms.json',
  'php-zero-to-algorithms.json',
];

for (const filename of FILES) {
  const path = join(SEEDS, filename);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  let updated = 0;
  let missing = 0;
  for (const mod of data.modules) {
    const override = OVERRIDES[filename]?.[mod.slug];
    const desc = override ?? GENERIC[mod.slug];
    if (desc) {
      mod.description = desc;
      updated++;
    } else {
      console.warn(`  ⚠️  no description for ${filename} / ${mod.slug}`);
      missing++;
    }
  }
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
  console.log(`✏️  ${filename}: ${updated} modules updated${missing ? `, ${missing} missing` : ''}`);
}
