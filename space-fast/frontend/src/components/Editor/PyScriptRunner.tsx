import { useState, useCallback, useRef } from 'react';
import CodeEditor from './CodeEditor';
import OutputPanel from './OutputPanel';

interface PyScriptRunnerProps {
  initialCode?: string;
  onRun?: (code: string, output: string) => void;
}

export default function PyScriptRunner({ initialCode = '', onRun }: PyScriptRunnerProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const pyodideRef = useRef<any>(null);

  const loadPyodide = useCallback(async () => {
    if (pyodideRef.current) return pyodideRef.current;

    // Load pyodide from CDN
    if (!(window as any).loadPyodide) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';
      document.head.appendChild(script);
      await new Promise<void>((resolve) => { script.onload = () => resolve(); });
    }

    const pyodide = await (window as any).loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/',
    });
    pyodideRef.current = pyodide;
    setPyodideReady(true);
    return pyodide;
  }, []);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    setError('');

    try {
      const pyodide = await loadPyodide();

      // Capture stdout
      pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
      `);

      await pyodide.runPythonAsync(code);

      const stdout = pyodide.runPython('sys.stdout.getvalue()');
      const stderr = pyodide.runPython('sys.stderr.getvalue()');

      // Reset stdout/stderr
      pyodide.runPython(`
sys.stdout = sys.__stdout__
sys.stderr = sys.__stderr__
      `);

      if (stderr) {
        setError(stderr);
      }
      setOutput(stdout);
      onRun?.(code, stdout);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(initialCode);
    setOutput('');
    setError('');
  };

  return (
    <div className="space-y-3">
      <CodeEditor value={code} onChange={setCode} />
      <div className="flex gap-2">
        <button
          onClick={runCode}
          disabled={isRunning}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50 flex items-center gap-2"
        >
          {isRunning ? 'Running...' : '\u25B6 Run'}
        </button>
        <button
          onClick={resetCode}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg text-sm"
        >
          Reset
        </button>
        {!pyodideReady && (
          <span className="text-xs text-gray-500 self-center">Python engine will load on first run</span>
        )}
      </div>
      <OutputPanel output={output} error={error} isRunning={isRunning} />
    </div>
  );
}
