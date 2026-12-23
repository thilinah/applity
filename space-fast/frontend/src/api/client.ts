/**
 * Calls the app's server operations (sp/api/*.ts). Each is served at
 * /wp-json/spacepress/v1/actions/<export name> and answers { data }.
 *
 * The session is the site's sign-in cookie. WordPress accepts a cookie on its
 * REST API only together with a nonce, which a signed-in browser gets from
 * WordPress's own rest-nonce endpoint.
 */
const ACTIONS = '/wp-json/spacepress/v1/actions';
const NONCE_URL = '/wp-admin/admin-ajax.php?action=rest-nonce';

/** A refused request. `response` mirrors what the pages read off a failed call. */
export class ApiError extends Error {
  status: number;
  code: string;
  response: { status: number; data: { message: string; code: string } };
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
    this.response = { status, data: { message, code } };
  }
}

let nonce: Promise<string> | null = null;

/** The signed-in visitor's REST nonce, or '' when signed out. Fetched once, then reused. */
function getNonce(fresh = false): Promise<string> {
  if (!nonce || fresh) {
    nonce = fetch(NONCE_URL, { credentials: 'same-origin', cache: 'no-store' })
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => (/^[a-f0-9]{10}$/.test(text.trim()) ? text.trim() : ''))
      .catch(() => '');
  }
  return nonce;
}

/** Whether this browser holds a sign-in session, without calling the API. */
export async function isSignedIn(): Promise<boolean> {
  return (await getNonce()) !== '';
}

async function post(name: string, input: unknown, token: string): Promise<Response> {
  return fetch(`${ACTIONS}/${name}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', ...(token ? { 'x-wp-nonce': token } : {}) },
    body: JSON.stringify(input ?? {}),
  });
}

/** Where signing in happens. Local development has no Spacefast, so it uses the local account form. */
export function signInUrl(returnTo = '/curriculum'): string {
  const local = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  return local
    ? `/wp-login.php?redirect_to=${encodeURIComponent(returnTo)}`
    : `/__spacefast/sign-in?return=${encodeURIComponent(returnTo)}`;
}

export const signOutUrl = '/wp-login.php?action=logout';

/**
 * Run one server operation by its export name. Resolves to `{ data }`, the
 * shape the pages already read. A 401 sends the visitor to /login unless
 * `quiet` is set (the start-up check of who is signed in).
 */
export async function run<T>(
  name: string,
  input?: Record<string, unknown>,
  options: { quiet?: boolean } = {},
): Promise<{ data: T }> {
  let res = await post(name, input, await getNonce());
  // A nonce expires while a tab stays open: get a new one and send the request again, once.
  if (res.status === 403 && res.headers.get('spacepress-reason') === 'rest_cookie_invalid_nonce') {
    res = await post(name, input, await getNonce(true));
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const problem = body?.error ?? body ?? {};
    if (res.status === 401 && !options.quiet && !window.location.pathname.startsWith('/login')) {
      window.location.href = '/login';
    }
    throw new ApiError(res.status, problem.code ?? 'error', problem.detail ?? problem.message ?? 'Something went wrong.');
  }
  return { data: body.data as T };
}

/** A file from frontend/public, which the build copies next to the bundle. */
export function themeAsset(pathInPublic: string): string {
  return `/app/${pathInPublic.replace(/^\//, '')}`;
}
