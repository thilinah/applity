import { Navigate } from 'react-router-dom';
import { signInUrl } from '../api/client';
import { useAuthStore } from '../store/authStore';
import { RobotMascot } from '../components/Kids/KidArt';

/** Accounts are Spacefast's: this page hands over to its sign-in, which also creates new accounts. */
export default function LoginPage() {
  const { user } = useAuthStore();
  if (user) return <Navigate to="/curriculum" />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-pink-50 to-amber-50 dark:from-indigo-900/20 dark:via-pink-900/20 dark:to-amber-900/20 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border-4 border-indigo-200 dark:border-indigo-700 relative">
        <RobotMascot className="absolute -top-16 left-1/2 -translate-x-1/2 w-24 h-auto kid-bounce" />
        <h1 className="text-2xl font-extrabold text-center mb-2 mt-2 text-gray-900 dark:text-white">Welcome!</h1>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-5">Time to keep building things. 🚀</p>
        <a
          href={signInUrl()}
          className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium"
        >
          Sign in to start coding
        </a>
        <p className="text-center mt-3 text-sm text-gray-600 dark:text-gray-400">
          New here? The same button creates your account.
        </p>
      </div>
    </div>
  );
}
