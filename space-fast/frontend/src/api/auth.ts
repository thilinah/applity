import { run } from './client';

export interface User {
  id: string;
  email: string;
  /** The account's login name: the stable handle the robot avatar is seeded from. */
  username?: string;
  name: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN';
  xp?: number;
  streakDays?: number;
  avatarUrl?: string;
}

export const authApi = {
  /** The signed-in user, or a 401. Also counts the visit towards their streak. */
  me: () => run<User>('me', undefined, { quiet: true }),
  updateProfile: (data: { name: string }) => run<User>('updateProfile', data),
};
