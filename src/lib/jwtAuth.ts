import { ADMIN_EMAIL_DOMAIN } from '@/src/lib/adminConfig';
import { seedLocalDatabase } from '@/src/services/firebase';
import type { AdminSessionUser } from '@/src/types/auth';

const TOKEN_KEY = 'ar_jwt_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem('ar_local_session');
}

export function normalizeLoginEmail(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  if (trimmed.includes('@')) return trimmed.toLowerCase();
  return `${trimmed}@${ADMIN_EMAIL_DOMAIN}`.toLowerCase();
}

export async function loginWithJwt(
  emailInput: string,
  password: string
): Promise<AdminSessionUser> {
  const email = normalizeLoginEmail(emailInput);

  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || 'Authentication failed. Please try again.');
  }

  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem('ar_local_session', 'true');
  seedLocalDatabase();

  return data.user as AdminSessionUser;
}

export async function fetchSession(): Promise<AdminSessionUser | null> {
  const token = getStoredToken();
  if (!token) return null;

  const res = await fetch('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    clearSession();
    return null;
  }

  const data = await res.json();
  return data.user as AdminSessionUser;
}
