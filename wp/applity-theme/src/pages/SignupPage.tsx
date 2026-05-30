import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/auth';
import { refreshNonceFromServer } from '../api/client';
import { useAuthStore } from '../store/authStore';
import { RobotPal, Sparkle } from '../components/Kids/KidArt';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [noEmail, setNoEmail] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // RobotPal mood + a "version" key. We bump the version each time the kid
  // toggles "I don't have an email" so the eye-roll animation re-fires on
  // every flip — not just the first one. The mood reverts to 'idle' after
  // the roll plays out (~2.8s for two passes of the keyframe).
  const [mascotMood, setMascotMood] = useState<'idle' | 'wrong' | 'right'>('idle');
  const [mascotVersion, setMascotVersion] = useState(0);

  useEffect(() => {
    if (mascotMood !== 'wrong') return;
    const t = setTimeout(() => setMascotMood('idle'), 3000);
    return () => clearTimeout(t);
  }, [mascotMood, mascotVersion]);

  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleNoEmailToggle = (checked: boolean) => {
    setNoEmail(checked);
    setMascotMood('wrong');
    setMascotVersion((v) => v + 1);
    if (checked) setEmail('');  // wipe the email field when hiding it
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await authApi.signup({
        username,
        email: noEmail ? undefined : email,
        password,
        name,
        role: 'STUDENT',
      });
      await refreshNonceFromServer();
      setAuth(data.user, data.token);
      navigate('/curriculum');
    } catch (err: any) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-pink-50 to-indigo-50 dark:from-amber-900/20 dark:via-pink-900/20 dark:to-indigo-900/20 px-4 py-12">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 border-4 border-amber-200 dark:border-amber-700 relative">
        <RobotPal
          key={mascotVersion}
          mood={mascotMood}
          className={`absolute -top-16 left-1/2 -translate-x-1/2 w-24 h-auto ${mascotMood === 'idle' ? 'kid-bounce' : ''}`}
        />
        <Sparkle className="absolute -top-2 left-4 w-5 h-5 text-pink-400 kid-sparkle" />
        <Sparkle className="absolute -top-2 right-4 w-5 h-5 text-cyan-400 kid-sparkle" style={{ animationDelay: '0.7s' }} />
        <h1 className="text-2xl font-extrabold text-center mb-2 mt-2 text-gray-900 dark:text-white">Start coding today!</h1>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-5">Pick a username, you’ll be writing real code in a minute. 🎉</p>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Your name</label>
            <input
              type="text" value={name} onChange={(e) => setName(e.target.value)} required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Username <span className="text-xs text-gray-500">(you'll use this to sign in)</span>
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, '').toLowerCase())}
              required minLength={3} maxLength={32}
              placeholder="e.g. sam_codes"
              autoComplete="username"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
            />
            <p className="mt-1 text-xs text-gray-500">Letters, digits, underscores. Picked one is yours forever — choose wisely. ✨</p>
          </div>

          {!noEmail && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          )}

          <div>
            <label className="flex items-start gap-2 cursor-pointer text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={noEmail}
                onChange={(e) => handleNoEmailToggle(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>I don't have an email</span>
            </label>
            {noEmail && (
              <div className="mt-2 bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-sm rounded-lg p-3">
                ⚠️ <strong>Heads up:</strong> without an email you <strong>won't be able to reset your password</strong> if you forget it. So pick a password you'll remember!
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
              autoComplete="new-password"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
          Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
