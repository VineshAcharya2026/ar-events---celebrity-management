import type { AdminRole } from '@/src/pages/admin/types';

export const SUPER_ADMIN_EMAIL = 'videshvj@gmail.com';
export const ADMIN_EMAIL_DOMAIN = 'arevents.vip';

export interface SeedAdminProfile {
  email: string;
  role: AdminRole;
  name: string;
}

/** Pre-provisioned dashboard accounts (Auth users created via scripts/seed-admin-users.mjs) */
export const SEED_ADMIN_USERS: SeedAdminProfile[] = [
  {
    email: 'admin@arevents.vip',
    role: 'Super Admin',
    name: 'AR Super Admin',
  },
  {
    email: 'sales@arevents.vip',
    role: 'Sales Team',
    name: 'AR Sales Lead',
  },
];

export function getSeedAdminByEmail(email: string | null | undefined): SeedAdminProfile | undefined {
  if (!email) return undefined;
  const normalized = email.toLowerCase();
  return SEED_ADMIN_USERS.find((u) => u.email.toLowerCase() === normalized);
}

export function isProvisionedAdminEmail(email: string | null | undefined): boolean {
  return isSuperAdminEmail(email) || !!getSeedAdminByEmail(email);
}

export function isSuperAdminEmail(email: string | null | undefined): boolean {
  return email?.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase();
}
