import api from './client';

export interface User {
  id: string;
  email: string;
  /** WordPress user_login — the stable handle the robot avatar is seeded from. */
  username?: string;
  name: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN';
  xp?: number;
  streakDays?: number;
  avatarUrl?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  /** Fresh wp_rest nonce bound to the now-logged-in user. */
  nonce?: string;
}

export const authApi = {
  signup: (data: { username: string; email?: string; password: string; name: string; role?: string }) =>
    api.post<AuthResponse>('/auth/signup', data),
  login: (data: { identifier: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  me: () => api.get<User>('/auth/me'),
  forgotPassword: (data: { email: string }) =>
    api.post<{ ok: true }>('/auth/forgot-password', data),
  resetPassword: (data: { login: string; key: string; password: string }) =>
    api.post<{ ok: true }>('/auth/reset-password', data),
};
