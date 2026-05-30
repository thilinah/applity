import axios from 'axios';

interface ApplityConfig {
  restUrl: string;
  nonce: string;
  currentUser: null | {
    id: string;
    email: string;
    username?: string;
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

/**
 * Replace the REST nonce — call with a fresh nonce after login/signup.
 * The original nonce embedded on initial page load is bound to the logged-out
 * session; subsequent authenticated requests would fail without this swap
 * (until a hard reload regenerates the nonce server-side).
 */
export function setNonce(nonce: string): void {
  if (!nonce) return;
  config.nonce = nonce;
}

/**
 * Fetch a fresh wp_rest nonce from /wp-admin/admin-ajax.php?action=rest-nonce.
 *
 * Why this exists: when the SPA logs the user in via REST, wp_set_auth_cookie()
 * sets the cookie in the *response* headers — but PHP's $_COOKIE for that same
 * request is still empty, so any nonce wp_create_nonce() produces inside the
 * login handler is hashed against an empty session token and won't validate on
 * the next request. The admin-ajax endpoint runs in a NEW request where the
 * browser has already echoed the auth cookie back, so the nonce it emits is
 * bound to the real session token.
 */
export async function refreshNonceFromServer(): Promise<void> {
  try {
    const base = config.siteUrl.replace(/\/$/, '');
    const res  = await fetch(`${base}/wp-admin/admin-ajax.php?action=rest-nonce`, {
      credentials: 'include',
      cache: 'no-store',
    });
    if (!res.ok) return;
    const fresh = (await res.text()).trim();
    // Valid REST nonces are 10 hex chars. "0" is admin-ajax's "not logged in".
    if (/^[a-f0-9]{10}$/.test(fresh)) {
      setNonce(fresh);
    }
  } catch {
    // best-effort — fall through to whatever nonce we already have
  }
}

/**
 * Resolve a path inside the theme's public/ folder to an absolute URL.
 * Use this for static assets (logo, favicon, icon sprite) so they load from
 * /wp-content/themes/applity-theme/public/<file> on both wp-env and
 * WordPress.com Atomic (nginx serves these natively; no PHP shim needed).
 */
export function themeAsset(pathInPublic: string): string {
  const base = config.themeUrl.replace(/\/$/, '');
  const rel  = pathInPublic.startsWith('/') ? pathInPublic : `/${pathInPublic}`;
  return `${base}/public${rel}`;
}

export { config as applityConfig };
export default api;
