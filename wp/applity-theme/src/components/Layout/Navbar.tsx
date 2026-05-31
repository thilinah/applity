import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useSettingsStore } from '../../store/settingsStore';
import { SunnyIcon, MoonyIcon, RobotPal } from '../Kids/KidArt';
import XpBadge from '../XpBadge';
import RobotAvatar from '../Avatar/RobotAvatar';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useSettingsStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Hamburger menu state (mobile only). Close when the route changes or when
  // the user clicks outside the dropdown.
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuOpen]);

  // ── Logo eye-roll ──
  // Reuse RobotPal's existing 'wrong' mood (the .pupil-roll animation) as a
  // playful hover effect on the brand mark. Bumping `rollKey` remounts the SVG
  // so the roll re-triggers on every hover; we drop back to 'idle' once the two
  // rolls (~2.8s) finish.
  const [rollKey, setRollKey] = useState(0);
  const [rolling, setRolling] = useState(false);
  const rollTimer = useRef<number | null>(null);
  const triggerEyeRoll = () => {
    setRollKey((k) => k + 1);
    setRolling(true);
    if (rollTimer.current) window.clearTimeout(rollTimer.current);
    rollTimer.current = window.setTimeout(() => setRolling(false), 2800);
  };
  useEffect(() => () => { if (rollTimer.current) window.clearTimeout(rollTimer.current); }, []);

  const linkClass =
    'text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400';
  const mobileLinkClass =
    'block px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-gray-700 font-medium';

  return (
    <nav className="bg-white dark:bg-gray-800 border-b-4 border-amber-300/70 dark:border-amber-500/40 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <Link
          to="/"
          aria-label="Applity home"
          className="flex items-center gap-3 flex-shrink-0"
          onMouseEnter={triggerEyeRoll}
          onFocus={triggerEyeRoll}
        >
          {/* Brand mark is RobotPal (the lesson-coach robot). Hovering or
              focusing the logo re-triggers its built-in eye-roll. */}
          <RobotPal key={rollKey} mood={rolling ? 'wrong' : 'idle'} className="h-10 w-auto" />
          {/* Sticker is decorative — hidden on phones to save space. */}
          <span className="kids-sticker hidden md:inline-flex" aria-hidden>$ ./code</span>
        </Link>

        {/* ─── Desktop nav (md+): all links inline as before ─── */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {user ? (
            <>
              <Link to="/curriculum" className={linkClass}>Courses</Link>
              <Link to="/challenges" className={linkClass}>Challenges</Link>
              <Link to="/trainings" className={linkClass}>Trainings</Link>
              <Link to="/profile" className={`${linkClass} flex items-center gap-2`}>
                <RobotAvatar
                  username={user.username ?? user.name}
                  size={28}
                  title={`${user.name}'s robot`}
                  className="rounded-lg ring-1 ring-black/5"
                />
                Profile
              </Link>
              <XpBadge xp={user.xp ?? 0} />
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkClass}>Login</Link>
              <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm">
                Sign Up
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition kid-bounce"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <SunnyIcon className="w-7 h-7" /> : <MoonyIcon className="w-7 h-7" />}
          </button>
        </div>

        {/* ─── Mobile nav (< md): XP, theme toggle, hamburger ───
            Only the essentials stay in the bar — the link list lives in a
            dropdown so 4+ nav items don't overflow a phone-width navbar. */}
        <div className="flex md:hidden items-center gap-2" ref={menuRef}>
          {user && <XpBadge xp={user.xp ?? 0} />}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label="Toggle theme"
          >
            {darkMode ? <SunnyIcon className="w-7 h-7" /> : <MoonyIcon className="w-7 h-7" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="p-2 rounded-xl border-2 border-indigo-300 dark:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-gray-700"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            {/* hamburger / close icon (SVG so it stays the right colour) */}
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-indigo-600 dark:stroke-indigo-300" strokeWidth="2.4" strokeLinecap="round">
              {menuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>

          {menuOpen && (
            <div
              className="absolute right-3 top-16 z-50 w-52 bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-indigo-700 rounded-xl shadow-xl p-1.5"
              role="menu"
            >
              {user ? (
                <>
                  <Link to="/curriculum" className={mobileLinkClass}>📚 Courses</Link>
                  <Link to="/challenges" className={mobileLinkClass}>🧩 Challenges</Link>
                  <Link to="/trainings" className={mobileLinkClass}>🎓 Trainings</Link>
                  <Link to="/profile" className={mobileLinkClass}>👤 Profile</Link>
                  <hr className="my-1 border-gray-200 dark:border-gray-700" />
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium"
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className={mobileLinkClass}>Login</Link>
                  <Link to="/signup" className={mobileLinkClass}>Sign Up</Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
