#!/usr/bin/env node
/**
 * After-step practice doubler.
 *
 * For each step in the three newer Python courses (sorting algorithms,
 * data structures, OOP), insert a follow-up "🎯 Your turn" step that:
 *   - Keeps the same expected output (same task).
 *   - Strips the algorithm/body from the starter code, keeping only data
 *     setup (assignment lines + imports + comments at the top) so the kid
 *     has the inputs but writes the logic themselves.
 *   - Refers them back to the previous step if they get stuck.
 *
 * Re-runnable: detects existing "Your turn:" steps by title and skips them
 * so running it twice doesn't quadruple everything.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SEEDS = join(__dirname, '..', 'applity', 'seeds', 'courses');

const FILES = [
  'python-sorting-algorithms.json',
  'python-data-structures.json',
  'python-object-oriented.json',
];

const YOUR_TURN_PREFIX = '🎯 Your turn: ';

/**
 * Heuristic: keep the leading "setup" portion of the starter (imports,
 * comments, simple assignments) and replace the rest (the algorithm) with a
 * single placeholder comment. This gives the kid the inputs without
 * dumping the solution.
 */
function buildPracticeStarter(starter) {
  if (!starter) return '# Write the code yourself!\n';
  const lines = starter.split('\n');
  const kept = [];
  let droppedAny = false;
  for (const line of lines) {
    const t = line.trim();
    const isBlank = t === '';
    const isComment = t.startsWith('#');
    const isImport = t.startsWith('import ') || t.startsWith('from ');
    // A simple top-level assignment like `nums = [...]` or `x = 5`.
    // We deliberately exclude `def`, `class`, `for`, `while`, `if`, `print`,
    // and anything indented (i.e. function bodies).
    const isAssignment =
      !line.startsWith(' ') && !line.startsWith('\t') &&
      /^[A-Za-z_][\w]*\s*=\s*/.test(line) &&
      !line.includes('def ') && !line.includes('class ');

    if (isBlank || isComment || isImport || isAssignment) {
      kept.push(line);
    } else {
      droppedAny = true;
      break;
    }
  }
  // Trim trailing blank lines from kept block so the placeholder sits flush.
  while (kept.length > 0 && kept[kept.length - 1].trim() === '') kept.pop();

  let out = kept.join('\n');
  if (out) out += '\n';
  out += '# 🎯 Write the code yourself! Look back at the previous step if you get stuck.\n';
  // If we dropped nothing, the original was already all setup — still give
  // them an empty body to add their own print/use.
  if (!droppedAny && kept.length === lines.length) {
    out = (kept.join('\n').replace(/\n+$/, '') || '') + '\n# 🎯 Now write a tiny program that uses the values above to produce the expected output.\n';
  }
  return out;
}

function makePracticeStep(orig) {
  return {
    title: YOUR_TURN_PREFIX + orig.title,
    instructions:
      orig.instructions +
      '\n\n**Your turn!** Write the code yourself this time. If you get stuck, scroll back to the previous step for the worked example.',
    starterCode: buildPracticeStarter(orig.starterCode || ''),
    expectedOutput: orig.expectedOutput,
    hint: null,
    codeCheck: null,
    xp: orig.xp,
    sortOrder: 0, // re-assigned below
  };
}

let totalAdded = 0;

for (const filename of FILES) {
  const path = join(SEEDS, filename);
  const course = JSON.parse(readFileSync(path, 'utf8'));
  let addedHere = 0;

  for (const mod of course.modules) {
    for (const l of mod.lessons) {
      const expanded = [];
      for (const s of l.steps) {
        if (s.title && s.title.startsWith(YOUR_TURN_PREFIX)) {
          // already a "Your turn" — keep as-is, don't re-double
          expanded.push(s);
          continue;
        }
        expanded.push(s);
        expanded.push(makePracticeStep(s));
        addedHere++;
      }
      // Re-number sortOrder within the lesson.
      expanded.forEach((s, i) => { s.sortOrder = i + 1; });
      l.steps = expanded;
    }
  }

  writeFileSync(path, JSON.stringify(course, null, 2) + '\n');
  const total = course.modules.reduce(
    (s, m) => s + m.lessons.reduce((ss, l) => ss + l.steps.length, 0), 0
  );
  console.log(`✏️  ${filename}: +${addedHere} practice steps (now ${total} total)`);
  totalAdded += addedHere;
}

console.log(`\nAdded ${totalAdded} practice steps across ${FILES.length} courses.`);
