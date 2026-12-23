interface OutputPanelProps {
  output: string;
  error: string;
  isRunning: boolean;
}

export default function OutputPanel({ output, error, isRunning }: OutputPanelProps) {
  return (
    <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm min-h-[120px] max-h-[300px] overflow-auto">
      <div className="text-xs text-gray-500 mb-2">Output</div>
      {isRunning ? (
        <div className="text-yellow-400 animate-pulse">Running...</div>
      ) : error ? (
        <pre className="text-red-400 whitespace-pre-wrap">{error}</pre>
      ) : output ? (
        <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
      ) : (
        <div className="text-gray-600">Click "Run" to see output</div>
      )}
    </div>
  );
}
