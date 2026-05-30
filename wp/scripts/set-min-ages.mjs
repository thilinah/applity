#!/usr/bin/env node
/**
 * Sets a "minAge" (minimum recommended age, in years) on every course seed
 * JSON. Ages were chosen based on the actual content of each course:
 *
 *   - Adventures for Kids       → 7  (very gentle: print, variables, simple loops)
 *   - Maths Through Code (Y3-5) → 8  (matches the AC curriculum Y3 = age 8)
 *   - JS Zero-to-Algorithms     → 10 (full programming syntax, branching, lists)
 *   - PHP Zero-to-Algorithms    → 10 (same scope, different language)
 *   - Sorting Algorithms        → 11 (recursion, swaps, comparisons)
 *   - Data Structures           → 11 (stacks/queues/linked lists/trees concepts)
 *   - Object Oriented Programming → 12 (classes, abstraction, inheritance)
 *
 * Tweak the table below or edit JSON / wp-admin if you disagree.
 *
 * Run:  node wp/scripts/set-min-ages.mjs
 * Then: npm run import-courses
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIR = join(__dirname, '..', 'applity', 'seeds', 'courses');

const AGES = {
  'python-adventures-kids':     7,
  'python-maths-y3-5':          8,
  'js-zero-to-algorithms':     10,
  'php-zero-to-algorithms':    10,
  'python-sorting-algorithms': 11,
  'python-data-structures':    11,
  'python-object-oriented':    12,
};

const files = readdirSync(DIR).filter((f) => f.endsWith('.json'));
let updated = 0;
let skipped = 0;
for (const file of files) {
  const path = join(DIR, file);
  const course = JSON.parse(readFileSync(path, 'utf8'));
  const age = AGES[course.slug];
  if (age === undefined) {
    console.warn(`  ⚠️  no minAge configured for slug "${course.slug}" — skipping`);
    skipped++;
    continue;
  }
  course.minAge = age;
  writeFileSync(path, JSON.stringify(course, null, 2) + '\n');
  console.log(`  · ${course.slug} → ${age}+`);
  updated++;
}
console.log(`\n✏️  Updated ${updated} course(s); skipped ${skipped}.`);
