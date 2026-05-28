import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { courseApi, type Course, type Challenge } from '../api/courses';
import { progressApi } from '../api/progress';
import CodeRunner, { type RunnerLanguage } from '../components/Editor/CodeRunner';

export default function ChallengePage() {
  const [searchParams] = useSearchParams();
  const challengeIdParam = searchParams.get('id');
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [selectedLang, setSelectedLang] = useState<RunnerLanguage>('python');
  const [result, setResult] = useState<{ passed: boolean; message: string } | null>(null);

  // Which language runtime a given challenge belongs to (from its course).
  const langForChallenge = (id: string): RunnerLanguage => {
    for (const c of courses) {
      for (const m of c.modules) {
        if (m.challenges?.some((ch) => ch.id === id)) return c.language ?? 'python';
      }
    }
    return 'python';
  };

  useEffect(() => {
    courseApi.list().then(({ data }) => {
      setCourses(data);
      if (challengeIdParam) {
        for (const course of data) {
          for (const mod of course.modules) {
            const found = mod.challenges?.find((c) => c.id === challengeIdParam);
            if (found) { setSelectedChallenge(found); setSelectedLang(course.language ?? 'python'); return; }
          }
        }
      }
    });
  }, [challengeIdParam]);

  const handleRun = async (code: string, output: string) => {
    if (!selectedChallenge) return;
    const expected = selectedChallenge.testCases[0]?.expectedOutput?.trim();
    const passed = output.trim() === expected;
    const score = passed ? selectedChallenge.maxScore : 0;

    setResult({
      passed,
      message: passed ? 'All tests passed! Great job!' : `Expected output:\n${expected}\n\nYour output:\n${output.trim()}`,
    });

    await progressApi.submitChallenge(selectedChallenge.id, {
      code,
      score,
      passed,
      results: { expected, actual: output.trim() },
    }).catch(() => {});
  };

  const allChallenges = courses.flatMap((c) => c.modules.flatMap((m) => m.challenges || []));

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Challenges</h1>

      {!selectedChallenge ? (
        <div className="grid md:grid-cols-2 gap-4">
          {allChallenges.map((challenge) => (
            <button
              key={challenge.id}
              onClick={() => { setSelectedChallenge(challenge); setSelectedLang(langForChallenge(challenge.id)); setResult(null); }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 text-left hover:ring-2 hover:ring-indigo-500 transition"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">{challenge.title}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  challenge.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
                  challenge.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>{challenge.difficulty}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{challenge.description}</p>
              <div className="text-xs text-gray-500 mt-2">{challenge.maxScore} points</div>
            </button>
          ))}
          {allChallenges.length === 0 && (
            <p className="text-gray-500 col-span-2">No challenges available yet.</p>
          )}
        </div>
      ) : (
        <div>
          <button onClick={() => { setSelectedChallenge(null); setResult(null); }} className="text-indigo-600 hover:underline text-sm mb-4">
            &larr; Back to challenges
          </button>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{selectedChallenge.title}</h2>
          <span className={`text-xs px-2 py-1 rounded-full ${
            selectedChallenge.difficulty === 'EASY' ? 'bg-green-100 text-green-700' :
            selectedChallenge.difficulty === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>{selectedChallenge.difficulty}</span>
          <p className="text-gray-600 dark:text-gray-400 my-4 whitespace-pre-wrap">{selectedChallenge.description}</p>

          <CodeRunner language={selectedLang} initialCode={selectedChallenge.starterCode} onRun={handleRun} />

          {result && (
            <div className={`mt-4 p-4 rounded-lg ${result.passed ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'}`}>
              <div className={`font-semibold mb-1 ${result.passed ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                {result.passed ? 'Passed!' : 'Not quite right'}
              </div>
              <pre className="text-sm whitespace-pre-wrap text-gray-700 dark:text-gray-300">{result.message}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
