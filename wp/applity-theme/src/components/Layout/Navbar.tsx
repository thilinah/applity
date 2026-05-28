import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useSettingsStore } from '../../store/settingsStore';
import { themeAsset } from '../../api/client';
import XpBadge from '../XpBadge';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useSettingsStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-800 border-b-4 border-amber-300/70 dark:border-amber-500/40 px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" aria-label="Applity home" className="flex items-center gap-3">
          <img
            src={themeAsset('applity-logo.svg')}
            alt="Applity"
            className="h-9 w-auto"
            /* Native dimensions help the browser reserve space before the SVG loads. */
            width={592}
            height={260}
          />
          <span className="kids-sticker hidden sm:inline-flex" aria-hidden>KIDS</span>
        </Link>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link to="/curriculum" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
                Courses
              </Link>
              <Link to="/playground" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
                Sandbox
              </Link>
              <Link to="/profile" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
                Profile
              </Link>
              {/* Live total XP — animates a +N float and a coin pulse on award. */}
              <XpBadge xp={user.xp ?? 0} />
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-500 text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600">Login</Link>
              <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm">
                Sign Up
              </Link>
            </>
          )}
          <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700" title="Toggle theme">
            {darkMode ? '\u2600\uFE0F' : '\uD83C\uDF19'}
          </button>
        </div>
      </div>
    </nav>
  );
}
