import { useAuthStore } from '../store/authStore';
import ProgressBar from '../components/Progress/ProgressBar';
import RobotAvatar from '../components/Avatar/RobotAvatar';

export default function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 mb-6">
        <div className="flex items-center gap-6">
          <RobotAvatar
            username={user.username ?? user.name}
            size={80}
            title={`${user.name}'s robot`}
            className="rounded-2xl shadow-sm ring-1 ring-black/5"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
            <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
            <span className="inline-block mt-1 text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-full">
              {user.role}
            </span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 text-center">
          <div className="text-3xl font-bold text-indigo-600">{user.xp || 0}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">XP Earned</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 text-center">
          <div className="text-3xl font-bold text-orange-500">{user.streakDays || 0}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Day Streak</div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 text-center">
          <div className="text-3xl font-bold text-green-600">-</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Challenges Passed</div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Level Progress</h2>
        <ProgressBar value={user.xp || 0} max={1000} label="Level 1" />
      </div>
    </div>
  );
}
