#!/usr/bin/env node
/**
 * Rename the three course titles from "X Programming: From Zero to Algorithms"
 * to "X Programming Basics". Slugs are NOT touched, so user progress / XP
 * stays intact — the importer matches by slug.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEEDS = join(__dirname, '..', 'applity', 'seeds', 'courses');

const RENAMES = {
  'python-adventures-kids.json': 'Python Programming Basics',
  'js-zero-to-algorithms.json':  'JavaScript Programming Basics',
  'php-zero-to-algorithms.json': 'PHP Programming Basics',
};

for (const [filename, newTitle] of Object.entries(RENAMES)) {
  const path = join(SEEDS, filename);
  const data = JSON.parse(readFileSync(path, 'utf8'));
  const old = data.title;
  data.title = newTitle;
  writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
  console.log(`✏️  ${filename}\n     ${old}\n     → ${newTitle}\n`);
}
