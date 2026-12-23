import CodeRunner from '../components/Editor/CodeRunner';

export default function PlaygroundPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 font-mono">
        <span className="text-cyan-500 dark:text-cyan-400">$</span> sandbox
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Write and run code freely. Pick a language from the selector above, then experiment and have fun!
      </p>
      <CodeRunner
        allowLanguageSwitch
        initialCode={'# Welcome to the Sandbox!\n# Choose a language above, then write code and click Run.\n\nprint("Hello, World!")\n'}
      />
    </div>
  );
}
