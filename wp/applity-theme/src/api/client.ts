import axios from 'axios';

interface ApplityConfig {
  restUrl: string;
  nonce: string;
  currentUser: null | {
    id: string;
    email: string;
    name: string;
    role: 'STUDENT' | 'TEACHER' | 'ADMIN';
    xp?: number;
    streakDays?: number;
  };
  siteUrl: string;
  themeUrl: string;
}

declare global {
  interface Window {
    applityConfig?: ApplityConfig;
  }
}

const config: ApplityConfig = window.applityConfig ?? {
  restUrl: '/wp-json/applity/v1/',
  nonce: '',
  currentUser: null,
  siteUrl: '/',
  themeUrl: '/',
};

const api = axios.create({
  // baseURL has no trailing slash so callers can keep using leading-slash paths.
  baseURL: config.restUrl.replace(/\/$/, ''),
  withCredentials: true,
});

api.interceptors.request.use((req) => {
  if (config.nonce) {
    req.headers['X-WP-Nonce'] = config.nonce;
  }
  return req;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !window.location.pathname.startsWith('/login')) {
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export { config as applityConfig };
export default api;
