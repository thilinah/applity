import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { themeAsset } from '../api/client';
import { RobotMascot, Rocket, Sparkle, Planet } from '../components/Kids/KidArt';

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

        {/* Decorative kid-friendly props floating around the hero. */}
        <Sparkle aria-hidden className="absolute top-10 left-6 w-6 h-6 text-amber-400 kid-sparkle hidden sm:block" />
        <Sparkle aria-hidden className="absolute top-24 right-10 w-8 h-8 text-pink-400 kid-sparkle hidden sm:block" style={{ animationDelay: '0.8s' }} />
        <Sparkle aria-hidden className="absolute top-1/2 left-3 w-5 h-5 text-cyan-400 kid-sparkle hidden md:block" style={{ animationDelay: '1.6s' }} />
        <Planet aria-hidden className="absolute bottom-6 right-4 w-24 h-auto opacity-80 kid-float-x hidden md:block" />

        <div className="relative max-w-5xl mx-auto px-6 pt-12 pb-8 text-center">
          {/* Small playful sticker above the wordmark — sets the audience expectation up front. */}
          <div className="mb-3 flex justify-center">
            <span className="kids-sticker">
              <span aria-hidden>🧑‍🚀</span> BUILT FOR KIDS · AGES 8–14
            </span>
          </div>

          {/* Brand logo (retro CRT) is the wordmark on the home hero. The
              h1 wraps it so screen readers still get the "Applity" name. */}
          <h1 className="mx-auto">
            <img
              src={themeAsset('applity-logo.svg')}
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

      {/* ───────────────────── Mascot welcome band ─────────────────────
          Colorful, low-effort "this site is for kids" section: friendly
          robot, three short reassurances, animated rocket. */}
      <section className="max-w-6xl mx-auto px-6 mt-6 mb-10">
        <div className="relative overflow-hidden rounded-3xl border-4 border-amber-300 bg-gradient-to-br from-amber-50 via-pink-50 to-violet-50 dark:from-amber-900/20 dark:via-pink-900/20 dark:to-violet-900/20 p-6 md:p-10">
          <div className="grid md:grid-cols-[auto_1fr_auto] items-center gap-6">
            <RobotMascot className="kid-mascot kid-bounce mx-auto md:mx-0" />

            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
                Hey coder! <span className="kid-rainbow">Real code. Real fun.</span>
              </h2>
              <p className="mt-2 text-gray-700 dark:text-gray-300 md:text-lg">
                You type real Python, JavaScript, or PHP — the same languages real engineers use to build games, apps, and websites. No drag-and-drop. No training wheels. Just you, the keyboard, and your first program in minutes.
              </p>
              <ul className="mt-4 grid sm:grid-cols-3 gap-2 text-sm font-semibold">
                <li className="rounded-full bg-white dark:bg-gray-800 border-2 border-emerald-300 px-3 py-1 text-emerald-700 dark:text-emerald-300"><span aria-hidden>✅</span> Bite-size steps</li>
                <li className="rounded-full bg-white dark:bg-gray-800 border-2 border-cyan-300 px-3 py-1 text-cyan-700 dark:text-cyan-300"><span aria-hidden>⚡</span> Runs in your browser</li>
                <li className="rounded-full bg-white dark:bg-gray-800 border-2 border-pink-300 px-3 py-1 text-pink-700 dark:text-pink-300"><span aria-hidden>🏆</span> Earn XP & badges</li>
              </ul>
            </div>

            <Rocket className="kid-mascot kid-wiggle mx-auto md:mx-0 hidden md:block" />
          </div>
        </div>
      </section>

      {/* "What you'll build" cards and the three Features cards are hidden for now.
          Restore by removing the `false &&` guard below. */}
      {false && (
        <>
          <section className="max-w-6xl mx-auto px-6 mt-10 mb-12">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
                <Sparkle className="inline-block w-5 h-5 text-amber-400 kid-sparkle mr-2 align-middle" />
                What you’ll build
                <Sparkle className="inline-block w-5 h-5 text-pink-400 kid-sparkle ml-2 align-middle" />
              </h2>
              <p className="mt-1 text-gray-600 dark:text-gray-400">Pick a language and start with tiny programs that get bigger every lesson.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <BuildCard icon="🐍" color="text-emerald-500" tilt="tilt-l" title="Number games" body="Guess the number, dice rollers, and word puzzles in Python." />
              <BuildCard icon="⚡" color="text-amber-500" tilt="tilt-r" title="Web mini-apps" body="Calculators, quizzes, and to-do lists in JavaScript." />
              <BuildCard icon="🐘" color="text-violet-500" tilt="tilt-l" title="Server scripts" body="Profile pages and tiny APIs in PHP." />
              <BuildCard icon="🤖" color="text-pink-500" tilt="tilt-r" title="Real algorithms" body="Sorting, searching, and the same ideas used by real coders." />
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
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
              body="See your streak, grades, and progress."
            />
          </section>
        </>
      )}

      {/* ───────────────────── Bottom CTA ───────────────────── */}
      <section className="max-w-3xl mx-auto px-6 pb-16 text-center">
        <div className="rounded-3xl border-4 border-indigo-300 bg-white dark:bg-gray-800 p-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Rocket className="w-10 h-10 kid-bounce" />
            <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white">Ready to launch?</h3>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-5">It’s free. You’ll write your first line of real code in under a minute.</p>
          <Link to={ctaTo} className="learn-cta inline-flex">
            <span>Start coding</span>
            <span className="caret">▮</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, body }: { icon: string; title: string; body: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
      <div className="text-3xl mb-4 kid-bounce inline-block">{icon}</div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{body}</p>
    </div>
  );
}

function BuildCard({ icon, color, tilt, title, body }: { icon: string; color: string; tilt: 'tilt-l' | 'tilt-r'; title: string; body: string }) {
  return (
    <div className={`kid-card ${tilt} ${color}`}>
      <span className="kid-card-icon kid-bounce inline-block" aria-hidden>{icon}</span>
      <h3 className="mt-2 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{body}</p>
    </div>
  );
}
