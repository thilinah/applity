import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth';
import { refreshNonceFromServer } from '../api/client';
import { useAuthStore } from '../store/authStore';
import { RobotMascot } from '../components/Kids/KidArt';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await authApi.login({ identifier, password });
      // The page-load nonce is bound to the logged-out user; swap it for one
      // bound to the just-set auth cookie before any other REST call fires.
      // Without this, /courses comes back 401 until a hard reload regenerates
      // the nonce server-side.
      await refreshNonceFromServer();
      setAuth(data.user, data.token);
      navigate('/curriculum');
    } catch (err: any) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-pink-50 to-amber-50 dark:from-indigo-900/20 dark:via-pink-900/20 dark:to-amber-900/20 px-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border-4 border-indigo-200 dark:border-indigo-700 relative">
        <RobotMascot className="absolute -top-16 left-1/2 -translate-x-1/2 w-24 h-auto kid-bounce" />
        <h1 className="text-2xl font-extrabold text-center mb-2 mt-2 text-gray-900 dark:text-white">Welcome Back!</h1>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-5">Time to keep building things. 🚀</p>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Username or email</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              autoComplete="username"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <button
            type="submit" disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center mt-3 text-sm">
          <Link to="/forgot-password" className="text-indigo-600 hover:underline">Forgot password?</Link>
        </p>
        <p className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">
          Don't have an account? <Link to="/signup" className="text-indigo-600 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
