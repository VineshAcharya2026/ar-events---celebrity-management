import type { AdminRole } from '@/src/pages/admin/types';

export interface AdminSessionUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}
