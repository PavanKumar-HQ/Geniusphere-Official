export interface AuthUser {
  id: string;
  email: string;
  name: string;
  picture?: string;
  provider: 'google';
}

const AUTH_USER_KEY = 'gs_auth_user';
const AUTH_TOKEN_KEY = 'gs_auth_token';

export function normalizeGoogleUser(payload: Record<string, any> | null | undefined): AuthUser | null {
  if (!payload || typeof payload.email !== 'string' || !payload.email.trim()) {
    return null;
  }
  const id = String(payload.sub || payload.id || payload.email);
  const name = typeof payload.name === 'string' && payload.name.trim()
    ? payload.name.trim()
    : payload.email.split('@')[0];

  return {
    id,
    email: payload.email.trim(),
    name,
    picture: typeof payload.picture === 'string' ? payload.picture : undefined,
    provider: 'google',
  };
}

export function getStoredAuthUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(user: AuthUser, token?: string): void {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
}

export function clearAuthSession(): void {
  localStorage.removeItem(AUTH_USER_KEY);
  localStorage.removeItem(AUTH_TOKEN_KEY);
}
