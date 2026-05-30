/**
 * Run a function-style challenge: the student defines a function and we
 * invoke it with a series of test cases, comparing return values to expected
 * values. Supports Python (pyodide), PHP (php-wasm), and JavaScript (in-page).
 *
 * Per-case result:
 *   - passed: deep-equal to expected
 *   - actual: the return value the function produced (stringified)
 *   - error: any runtime error
 *
 * Inputs:
 *   - language: 'python' | 'php' | 'javascript'
 *   - code: the user's function source (must define `functionName`)
 *   - functionName: the name to invoke (e.g. "is_even")
 *   - cases: each is { args: any[], expected: any, label?: string }
 *
 * The runner is intentionally NOT a class — these are short-lived calls per
 * "Run" or "Submit" click, and we don't keep state between calls.
 */

const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const PHP_WASM_URL = 'https://cdn.jsdelivr.net/npm/php-wasm@0.1.0/PhpWeb.mjs';

export interface FunctionTestCase {
  args?: any[];
  expected?: any;
  /** Legacy stdout-style cases: function isn't called, we run code as-is and
   *  compare stdout. Used by the older module-attached challenge format. */
  input?: string;
  expectedOutput?: string;
  label?: string;
}

export interface CaseResult {
  passed: boolean;
  actual?: any;
  /** Pretty version of `actual` for showing in the UI. */
  actualString?: string;
  expectedString?: string;
  error?: string;
  label?: string;
}

export type FunctionLanguage = 'python' | 'php' | 'javascript';

// ─── Shared runtime cache so we don't reload the WASM/Pyodide each call ──

let pyodidePromise: Promise<any> | null = null;
let phpPromise: Promise<any> | null = null;

function loadPyodide(): Promise<any> {
  if (pyodidePromise) return pyodidePromise;
  pyodidePromise = (async () => {
    if (!(window as any).loadPyodide) {
      const script = document.createElement('script');
      script.src = `${PYODIDE_INDEX}pyodide.js`;
      document.head.appendChild(script);
      await new Promise<void>((resolve) => { script.onload = () => resolve(); });
    }
    return await (window as any).loadPyodide({ indexURL: PYODIDE_INDEX });
  })();
  return pyodidePromise;
}

function ensureWebLocks() {
  const nav = navigator as any;
  if (nav.locks && typeof nav.locks.request === 'function') return;
  const chains = new Map<string, Promise<unknown>>();
  const locks = {
    request(name: string, optsOrCb: any, maybeCb?: any) {
      const cb = typeof optsOrCb === 'function' ? optsOrCb : maybeCb;
      const prev = chains.get(name) || Promise.resolve();
      let release!: () => void;
      const held = new Promise<void>((r) => { release = r; });
      chains.set(name, prev.then(() => held));
      return prev.catch(() => {}).then(async () => {
        try { return await cb({ name, mode: 'exclusive' }); }
        finally { release(); }
      });
    },
  };
  try { Object.defineProperty(nav, 'locks', { value: locks, configurable: true }); }
  catch { nav.locks = locks; }
}

function loadPhp(): Promise<any> {
  if (phpPromise) return phpPromise;
  phpPromise = (async () => {
    ensureWebLocks();
    const mod: any = await import(/* @vite-ignore */ PHP_WASM_URL);
    const php = new mod.PhpWeb({ version: '8.0', autoTransaction: false });
    await php.binary;
    return php;
  })();
  return phpPromise;
}

// ─── Equality + pretty-print ────────────────────────────────────────────

/**
 * JSON-style deep equality: handles arrays, plain objects, primitives. We
 * intentionally normalize through JSON.stringify so that {a:1,b:2} ===
 * {b:2,a:1}? — no, JSON.stringify preserves insertion order. To be safe, we
 * do a structural compare instead.
 */
export function deepEqual(a: any, b: any): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null) return a === b;
  if (typeof a !== 'object') return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const ka = Object.keys(a).sort();
  const kb = Object.keys(b).sort();
  if (ka.length !== kb.length) return false;
  for (let i = 0; i < ka.length; i++) {
    if (ka[i] !== kb[i]) return false;
    if (!deepEqual(a[ka[i]], b[ka[i]])) return false;
  }
  return true;
}

export function prettyValue(v: any): string {
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'string') return JSON.stringify(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  try { return JSON.stringify(v); } catch { return String(v); }
}

// ─── Per-language runners ───────────────────────────────────────────────

async function runJsCases(code: string, functionName: string, cases: FunctionTestCase[]): Promise<CaseResult[]> {
  // Wrap user code so we can pull out `functionName` even if it was declared
  // with `function name(){}` (which would be hoisted into the function scope).
  // `console` is passed in so the student can drop in console.log() while
  // debugging — we just discard everything they log (it'd flood the panel).
  const factory = new Function(
    'console',
    `${code}\n; return typeof ${functionName} === 'function' ? ${functionName} : null;`,
  );
  const fakeConsole = { log() {}, info() {}, warn() {}, error() {}, debug() {} };
  let fn: ((...args: any[]) => any) | null = null;
  let factoryError: string | null = null;
  try {
    fn = factory(fakeConsole);
  } catch (e: any) {
    factoryError = e?.message || String(e);
  }
  if (!fn && !factoryError) {
    factoryError = `Function \`${functionName}\` was not defined.`;
  }

  return cases.map((tc) => {
    if (factoryError || !fn) {
      return {
        passed: false,
        error: factoryError || 'Function not defined',
        expectedString: prettyValue(tc.expected),
        label: tc.label,
      };
    }
    try {
      const actual = fn(...(tc.args || []));
      const passed = deepEqual(actual, tc.expected);
      return {
        passed,
        actual,
        actualString: prettyValue(actual),
        expectedString: prettyValue(tc.expected),
        label: tc.label,
      };
    } catch (e: any) {
      return {
        passed: false,
        error: e?.message || String(e),
        expectedString: prettyValue(tc.expected),
        label: tc.label,
      };
    }
  });
}

async function runPythonCases(code: string, functionName: string, cases: FunctionTestCase[]): Promise<CaseResult[]> {
  const pyodide = await loadPyodide();

  // Define the user's code once; bail early if defining it throws.
  try {
    await pyodide.runPythonAsync(code);
  } catch (e: any) {
    const msg = e?.message || String(e);
    return cases.map((tc) => ({
      passed: false,
      error: msg,
      expectedString: prettyValue(tc.expected),
      label: tc.label,
    }));
  }

  // Pull the callable out of the Pyodide global scope.
  const fnHandle: any = pyodide.globals.get(functionName);
  if (!fnHandle || typeof fnHandle !== 'function') {
    if (fnHandle && typeof fnHandle.destroy === 'function') fnHandle.destroy();
    return cases.map((tc) => ({
      passed: false,
      error: `Function \`${functionName}\` was not defined.`,
      expectedString: prettyValue(tc.expected),
      label: tc.label,
    }));
  }

  const results: CaseResult[] = [];
  for (const tc of cases) {
    // Convert JS args (which may contain nested arrays / numbers / strings)
    // to Python via toPy; Pyodide then passes them as native Python objects.
    const pyArgs: any[] = [];
    try {
      for (const a of tc.args || []) pyArgs.push(pyodide.toPy(a));
      let pyResult: any;
      try {
        pyResult = fnHandle(...pyArgs);
      } finally {
        // Free PyProxy wrappers we created — they own a ref into Pyodide's heap.
        for (const p of pyArgs) p?.destroy?.();
      }
      let actual: any;
      if (pyResult && typeof pyResult.toJs === 'function') {
        actual = pyResult.toJs({ dict_converter: Object.fromEntries });
        if (typeof pyResult.destroy === 'function') pyResult.destroy();
      } else {
        actual = pyResult;
      }
      const passed = deepEqual(actual, tc.expected);
      results.push({
        passed,
        actual,
        actualString: prettyValue(actual),
        expectedString: prettyValue(tc.expected),
        label: tc.label,
      });
    } catch (e: any) {
      results.push({
        passed: false,
        error: e?.message || String(e),
        expectedString: prettyValue(tc.expected),
        label: tc.label,
      });
    }
  }
  fnHandle.destroy?.();
  return results;
}

async function runPhpCases(code: string, functionName: string, cases: FunctionTestCase[]): Promise<CaseResult[]> {
  const php = await loadPhp();
  try { await php.refresh(); } catch { /* not supported on every version */ }

  // We wrap the user's code into a single PHP run that JSON-encodes each
  // function-call result, separated by a sentinel so we can split them apart.
  // This is faster than booting PHP once per case.
  const sentinel = '__APPLITY_SEP__';
  const argsLiterals = cases.map((tc) => {
    // Pass args via PHP literal — JSON encode then decode into a PHP array.
    const json = JSON.stringify(tc.args || []);
    return `json_decode(${phpString(json)}, true)`;
  });
  const callLines = argsLiterals
    .map((a, i) => `try {\n  $__r = call_user_func_array('${functionName}', ${a});\n  echo json_encode(['ok'=>true,'v'=>$__r]);\n} catch (\\Throwable $e) {\n  echo json_encode(['ok'=>false,'e'=>$e->getMessage()]);\n}\nif (${i} < ${cases.length - 1}) echo ${phpString(sentinel)};`)
    .join('\n');

  const userSrc = code.includes('<?php') ? code : `<?php\n${code}`;
  // Append our test driver in the same PHP run.
  const fullSrc = `${userSrc}\n${'?>'}<?php\n${callLines}\n`;

  let stdout = '';
  let stderr = '';
  const onOut = (e: any) => { stdout += (e.detail || []).join(''); };
  const onErr = (e: any) => { stderr += (e.detail || []).join(''); };
  php.addEventListener('output', onOut);
  php.addEventListener('error', onErr);
  try {
    await php.run(fullSrc);
  } catch (e: any) {
    return cases.map((tc) => ({
      passed: false,
      error: e?.message || String(e),
      expectedString: prettyValue(tc.expected),
      label: tc.label,
    }));
  } finally {
    php.removeEventListener('output', onOut);
    php.removeEventListener('error', onErr);
  }

  const chunks = stdout.split(sentinel);
  if (chunks.length !== cases.length) {
    // Most likely: PHP couldn't parse the user's code, so nothing was emitted.
    const msg = stderr || `Expected ${cases.length} outputs, got ${chunks.length}.`;
    return cases.map((tc) => ({
      passed: false,
      error: msg,
      expectedString: prettyValue(tc.expected),
      label: tc.label,
    }));
  }

  return cases.map((tc, i) => {
    const raw = chunks[i].trim();
    let parsed: any;
    try { parsed = JSON.parse(raw); }
    catch { return { passed: false, error: `Bad JSON from PHP: ${raw.slice(0, 200)}`, expectedString: prettyValue(tc.expected), label: tc.label }; }
    if (!parsed?.ok) {
      return { passed: false, error: parsed?.e || 'PHP error', expectedString: prettyValue(tc.expected), label: tc.label };
    }
    const actual = parsed.v;
    const passed = deepEqual(actual, tc.expected);
    return {
      passed,
      actual,
      actualString: prettyValue(actual),
      expectedString: prettyValue(tc.expected),
      label: tc.label,
    };
  });
}

/** Escape a JS string for inclusion as a PHP single-quoted literal. */
function phpString(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

export async function runFunctionCases(
  language: FunctionLanguage,
  code: string,
  functionName: string,
  cases: FunctionTestCase[],
): Promise<CaseResult[]> {
  if (cases.length === 0) return [];
  if (language === 'javascript') return runJsCases(code, functionName, cases);
  if (language === 'python') return runPythonCases(code, functionName, cases);
  if (language === 'php') return runPhpCases(code, functionName, cases);
  throw new Error(`Unsupported challenge language: ${language}`);
}
