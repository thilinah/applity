import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

// The drifting code-symbol background. Keeps the home page feeling "alive"
// without burning CPU — pure CSS keyframes, 18 elements total.
const FLOAT_CHARS = ['{', '}', '<', '>', '/', ';', '(', ')', '$', '#', '*', '|', '~', '=', '&'];

export default function HomePage() {
  const { user } = useAuthStore();
  // Logged-in users continue into the course list; guests are sent to signup.
  const ctaTo = user ? '/curriculum' : '/signup';

  return (
    <div className="min-h-screen">
      {/* ───────────────────── Hero ───────────────────── */}
      <section className="relative overflow-hidden">
        {/* Animated floating code-symbol background */}
        <div className="code-rain" aria-hidden>
          {FLOAT_CHARS.concat(FLOAT_CHARS.slice(0, 3)).map((ch, i) => {
            // Spread the symbols across the width and stagger their motion.
            const left = (i * 6.7) % 100;
            const dur = 14 + (i % 6) * 3;
            const delay = -((i * 1.3) % 12);
            const size = 0.85 + ((i * 0.13) % 0.9);
            return (
              <span
                key={i}
                className="float-char"
                style={{
                  left: `${left}%`,
                  animationDuration: `${dur}s`,
                  animationDelay: `${delay}s`,
                  fontSize: `${size}rem`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-8 text-center">
          {/* Brand logo (retro CRT) is the wordmark on the home hero. The
              h1 wraps it so screen readers still get the "Applity" name. */}
          <h1 className="mx-auto">
            <img
              src="/applity-logo.svg"
              alt="Applity"
              className="mx-auto w-full max-w-md md:max-w-lg h-auto drop-shadow-[0_10px_30px_rgba(99,102,241,0.25)] applity-logo-float"
              width={592}
              height={260}
            />
          </h1>
          <p className="mt-2 text-lg md:text-2xl text-gray-700 dark:text-gray-300 font-mono">
            Learn to code the way the legends did. Not by dragging and dropping code blocks like in Scratch.
          </p>

          {/* Primary CTA (was "Continue Learning") at the TOP of the page. */}
          <div className="mt-8 flex gap-3 justify-center flex-wrap">
            <Link to={ctaTo} className="learn-cta" aria-label="Learn to Code">
              <span>Learn to Code</span>
              <span className="caret">▮</span>
            </Link>
            {!user && (
              <Link
                to="/login"
                className="px-6 py-3 rounded-lg text-base font-medium border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Animated terminal block — typewriter shell lines. */}
          <div className="mt-10 mx-auto max-w-2xl terminal-window" aria-hidden>
            <div className="terminal-titlebar">
              <span className="terminal-dot dot-r" />
              <span className="terminal-dot dot-y" />
              <span className="terminal-dot dot-g" />
              <span className="terminal-title">~/applity</span>
            </div>
            <pre className="terminal-body">
              <span className="term-line delay-0">
                <span className="terminal-prompt">$</span> ./hello
              </span>
              {'\n'}
              <span className="term-line delay-1">
                <span className="terminal-prompt-out typed typed-welcome">Welcome to Applity.</span>
              </span>
              {'\n'}
              <span className="term-line delay-2">
                <span className="terminal-prompt-out typed typed-tagline">Pick a language. Run code. Learn.</span>
              </span>
              {'\n'}
              <span className="term-line delay-3">
                <span className="terminal-prompt">$</span>{' '}
                <span className="typed typed-ready">cd lessons/ &amp;&amp; make me a legend</span>
                <span className="caret">▮</span>
              </span>
            </pre>
          </div>
        </div>
      </section>

      {/* ───────────────────── Features (language-independent) ───────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
        <FeatureCard
          icon="💻"
          title="Code in your browser"
          body="Run multiple languages instantly — no installs, no setup, no friction."
        />
        <FeatureCard
          icon="🎮"
          title="Learn by doing"
          body="Bite-size lessons with hands-on challenges. Earn XP and badges as you go."
        />
        <FeatureCard
          icon="📊"
          title="Track your progress"
          body="See your streak, grades, and progress. Teachers can monitor their students."
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{body}</p>
    </div>
  );
}
