import { useState, useCallback, useRef, useEffect } from 'react';
import CodeEditor from './CodeEditor';
import OutputPanel from './OutputPanel';
import api from '../../api/client';
import { configApi } from '../../api/config';

export type RunnerLanguage = 'python' | 'php' | 'javascript' | 'rust';

interface CodeRunnerProps {
  initialCode?: string;
  onRun?: (code: string, output: string) => void;
  /** Fires every time the editor contents change — used by the lesson page
   *  to persist per-step code so it survives navigating between steps. */
  onChange?: (code: string) => void;
  /** Language of the content this runner is attached to. */
  language?: RunnerLanguage;
  /** Show a language selector (used on the free Playground). */
  allowLanguageSwitch?: boolean;
  /** Extra controls rendered after the Run / Reset buttons (e.g. Next Step). */
  extraButtons?: React.ReactNode;
}

// Pinned runtimes, loaded from CDN on first use (like the original Pyodide loader).
const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const PHP_WASM_URL = 'https://cdn.jsdelivr.net/npm/php-wasm@0.1.0/PhpWeb.mjs';

const LANG_LABELS: Record<RunnerLanguage, string> = {
  python: 'Python',
  php: 'PHP 8.0',
  javascript: 'JavaScript',
  rust: 'Rust',
};

// php-wasm serializes its operations with the Web Locks API (navigator.locks),
// which only exists in secure contexts (HTTPS or localhost). When the app is
// served over plain HTTP on a LAN IP, navigator.locks is undefined and php-wasm
// throws "Cannot read properties of undefined (reading 'request')". This is a
// minimal name-keyed mutex that matches the bits of the API php-wasm uses.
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

export default function CodeRunner({
  extraButtons,
  onChange,
  initialCode = '',
  onRun,
  language = 'python',
  allowLanguageSwitch = false,
}: CodeRunnerProps) {
  const [lang, setLang] = useState<RunnerLanguage>(language);
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [pyReady, setPyReady] = useState(false);
  const [phpReady, setPhpReady] = useState(false);
  // Which languages the Playground selector may offer (null = not loaded yet).
  const [enabledLangs, setEnabledLangs] = useState<RunnerLanguage[] | null>(null);
  const pyodideRef = useRef<any>(null);
  const phpRef = useRef<any>(null);

  // The Playground lets you switch languages, so it must respect the
  // server's language feature flags. Lesson/challenge runners are fixed to
  // their course's language (and disabled courses aren't reachable anyway).
  useEffect(() => {
    if (!allowLanguageSwitch) return;
    let cancelled = false;
    configApi.languages().then(({ data }) => {
      if (cancelled) return;
      const ids = (data?.languages || []).filter((l) => l.enabled).map((l) => l.id) as RunnerLanguage[];
      setEnabledLangs(ids);
      setLang((cur) => (ids.length === 0 || ids.includes(cur) ? cur : ids[0]));
    }).catch(() => { /* if config can't load, leave all options available */ });
    return () => { cancelled = true; };
  }, [allowLanguageSwitch]);

  const loadPyodide = useCallback(async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (!(window as any).loadPyodide) {
      const script = document.createElement('script');
      script.src = `${PYODIDE_INDEX}pyodide.js`;
      document.head.appendChild(script);
      await new Promise<void>((resolve) => { script.onload = () => resolve(); });
    }
    const pyodide = await (window as any).loadPyodide({ indexURL: PYODIDE_INDEX });
    pyodideRef.current = pyodide;
    setPyReady(true);
    return pyodide;
  }, []);

  const loadPhp = useCallback(async () => {
    if (phpRef.current) return phpRef.current;
    ensureWebLocks(); // php-wasm needs navigator.locks (absent on non-HTTPS LAN origins)
    const mod: any = await import(/* @vite-ignore */ PHP_WASM_URL);
    const php = new mod.PhpWeb({ version: '8.0', autoTransaction: false });
    await php.binary;
    phpRef.current = php;
    setPhpReady(true);
    return php;
  }, []);

  const runPython = async () => {
    const pyodide = await loadPyodide();
    pyodide.runPython('import sys\nfrom io import StringIO\nsys.stdout = StringIO()\nsys.stderr = StringIO()');
    await pyodide.runPythonAsync(code);
    const stdout = pyodide.runPython('sys.stdout.getvalue()');
    const stderr = pyodide.runPython('sys.stderr.getvalue()');
    pyodide.runPython('sys.stdout = sys.__stdout__\nsys.stderr = sys.__stderr__');
    if (stderr) setError(stderr);
    setOutput(stdout);
    onRun?.(code, stdout);
  };

  const runPhp = async () => {
    const php = await loadPhp();
    try { await php.refresh(); } catch { /* ignore if unsupported */ }
    let out = '';
    let err = '';
    const onOut = (e: any) => { out += (e.detail || []).join(''); };
    const onErr = (e: any) => { err += (e.detail || []).join(''); };
    php.addEventListener('output', onOut);
    php.addEventListener('error', onErr);
    try {
      const full = code.includes('<?php') ? code : `<?php\n${code}`;
      await php.run(full);
    } finally {
      php.removeEventListener('output', onOut);
      php.removeEventListener('error', onErr);
    }
    if (err) setError(err);
    setOutput(out);
    onRun?.(code, out);
  };

  // JavaScript runs in the browser. We capture console.log into a buffer; each
  // call is one line, args joined by a space (matching Node for our content).
  const runJavaScript = async () => {
    const logs: string[] = [];
    const push = (...args: any[]) => logs.push(args.map((a) => (typeof a === 'string' ? a : String(a))).join(' '));
    const fakeConsole = { log: push, info: push, warn: push, error: push };
    // eslint-disable-next-line no-new-func
    const fn = new Function('console', `"use strict";\n${code}`);
    fn(fakeConsole);
    const out = logs.join('\n');
    setOutput(out);
    onRun?.(code, out);
  };

  // Rust can't run in the browser, so it compiles+runs on the server. Beginners
  // write plain statements; we wrap them in fn main() (like PHP's <?php).
  const runRust = async () => {
    const full = code.includes('fn main') ? code : `fn main() {\n${code}\n}`;
    const { data } = await api.post('/execute', { language: 'rust', code: full });
    const out: string = data?.stdout ?? '';
    if (data?.stderr) setError(data.stderr);
    setOutput(out);
    onRun?.(code, out);
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    setError('');
    try {
      if (lang === 'php') await runPhp();
      else if (lang === 'javascript') await runJavaScript();
      else if (lang === 'rust') await runRust();
      else await runPython();
    } catch (err: any) {
      setError(err?.message || 'An error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput('');
    setError('');
  };

  // Only the WASM runtimes have a one-time load; JS and Rust are ready immediately.
  const ready = lang === 'python' ? pyReady : lang === 'php' ? phpReady : true;

  return (
    <div className="space-y-3">
      {allowLanguageSwitch && (
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 dark:text-gray-400">Language:</label>
          <select
            value={lang}
            onChange={(e) => { setLang(e.target.value as RunnerLanguage); setOutput(''); setError(''); }}
            className="text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 text-gray-800 dark:text-gray-100"
          >
            {(['python', 'php', 'javascript', 'rust'] as RunnerLanguage[])
              .filter((l) => !enabledLangs || enabledLangs.includes(l))
              .map((l) => (
                <option key={l} value={l}>{LANG_LABELS[l]}</option>
              ))}
          </select>
        </div>
      )}
      <CodeEditor
        value={code}
        onChange={(c) => { setCode(c); onChange?.(c); }}
      />
      <div className="flex gap-2">
        <button
          onClick={runCode}
          disabled={isRunning}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 flex items-center gap-2"
        >
          {isRunning ? (
            'Running...'
          ) : (
            <>
              {/* Inline SVG triangle — the unicode `▶` glyph gets upgraded to
                  Apple Color Emoji on macOS/iOS (rendered with a blue
                  background), so we draw our own to match the green button. */}
              <svg viewBox="0 0 10 12" aria-hidden className="w-2.5 h-3 fill-current">
                <path d="M0 0L10 6L0 12Z" />
              </svg>
              Run
            </>
          )}
        </button>
        <button
          onClick={resetCode}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg text-sm"
        >
          Reset
        </button>
        {extraButtons}
        {!ready && (
          <span className="text-xs text-gray-500 self-center">{LANG_LABELS[lang]} engine will load on first run</span>
        )}
        {lang === 'rust' && (
          <span className="text-xs text-gray-500 self-center">Rust compiles on the server (first run is slower)</span>
        )}
      </div>
      <OutputPanel output={output} error={error} isRunning={isRunning} />
    </div>
  );
}
