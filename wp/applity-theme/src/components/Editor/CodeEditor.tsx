import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { useSettingsStore } from '../../store/settingsStore';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
}

export default function CodeEditor({ value, onChange, height = '300px' }: CodeEditorProps) {
  const { darkMode } = useSettingsStore();

  return (
    <div className="rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
      <CodeMirror
        value={value}
        height={height}
        extensions={[python()]}
        theme={darkMode ? oneDark : undefined}
        onChange={onChange}
        className="text-sm"
      />
    </div>
  );
}
