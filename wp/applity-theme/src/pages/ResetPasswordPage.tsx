import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../api/auth';
import { Rocket } from '../components/Kids/KidArt';

export default function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const key   = params.get('key') ?? '';
  const login = params.get('login') ?? '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const missingToken = !key || !login;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (password !== confirm) { setError('Passwords don’t match.'); return; }
    setLoading(true);
    try {
      await authApi.resetPassword({ login, key, password });
      setDone(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-pink-50 to-indigo-50 dark:from-amber-900/20 dark:via-pink-900/20 dark:to-indigo-900/20 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border-4 border-amber-200 dark:border-amber-700 relative">
        <Rocket className="absolute -top-16 left-1/2 -translate-x-1/2 w-24 h-auto kid-bounce" />
        <h1 className="text-2xl font-extrabold text-center mb-2 mt-2 text-gray-900 dark:text-white">Set a new password</h1>

        {missingToken ? (
          <p className="text-center text-sm text-red-600 dark:text-red-400 mt-3">
            This link is missing the reset token. Open the link in your email exactly as it was sent.
          </p>
        ) : done ? (
          <p className="text-center text-sm text-green-700 dark:text-green-400 mt-3">
            Password updated! Sending you to the sign-in page…
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-3">
            {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">{error}</div>}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">New password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm password</label>
              <input
                type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={6}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium disabled:opacity-50"
            >
              {loading ? 'Saving…' : 'Set new password'}
            </button>
          </form>
        )}

        <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          <Link to="/login" className="text-indigo-600 hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
