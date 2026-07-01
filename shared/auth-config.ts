export const ADMIN_EMAIL_DOMAIN = 'arevents.vip';
export const JWT_ISSUER = 'ar-events-admin';
export const JWT_EXPIRY = '7d';

export type AdminRole =
  | 'Super Admin'
  | 'Event Manager'
  | 'Sales Team'
  | 'Accounts Team'
  | 'Read-Only User';

export interface AdminAccount {
  id: string;
  email: string;
  password: string;
  name: string;
  role: AdminRole;
}

/** Server-side only — never import in client bundles */
export const ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    id: 'admin-1',
    email: 'admin@arevents.vip',
    password: 'AREvents@Admin1',
    name: 'AR Super Admin',
    role: 'Super Admin',
  },
  {
    id: 'sales-1',
    email: 'sales@arevents.vip',
    password: 'AREvents@Sales1',
    name: 'AR Sales Lead',
    role: 'Sales Team',
  },
];

export interface JwtAdminPayload {
  sub: string;
  email: string;
  name: string;
  role: AdminRole;
}

export function normalizeLoginEmail(input: string): string {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return trimmed;
  if (trimmed.includes('@')) return trimmed;
  return `${trimmed}@${ADMIN_EMAIL_DOMAIN}`;
}

export function findAdminByCredentials(
  emailInput: string,
  password: string
): AdminAccount | null {
  const email = normalizeLoginEmail(emailInput);
  const account = ADMIN_ACCOUNTS.find((a) => a.email.toLowerCase() === email);
  if (!account || account.password !== password) return null;
  return account;
}

export function getJwtSecret(envSecret?: string): string {
  if (envSecret) return envSecret;
  if (typeof process !== 'undefined' && process.env?.JWT_SECRET) {
    return process.env.JWT_SECRET;
  }
  return 'ar-events-jwt-dev-secret-change-in-production';
}
