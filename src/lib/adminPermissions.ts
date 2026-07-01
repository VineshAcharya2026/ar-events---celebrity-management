import type { AdminRole } from '@/src/pages/admin/types';

export type AdminTab =
  | 'Overview'
  | 'Leads'
  | 'Clients'
  | 'Events'
  | 'Vendors'
  | 'Financials'
  | 'Media'
  | 'Reports';

const ROLE_TABS: Record<AdminRole, AdminTab[]> = {
  'Super Admin': ['Overview', 'Leads', 'Clients', 'Events', 'Vendors', 'Financials', 'Media', 'Reports'],
  'Event Manager': ['Overview', 'Events', 'Vendors', 'Clients', 'Media', 'Reports'],
  'Sales Team': ['Overview', 'Leads', 'Clients', 'Reports'],
  'Accounts Team': ['Overview', 'Financials', 'Clients', 'Reports'],
  'Read-Only User': ['Overview', 'Leads', 'Clients', 'Events', 'Vendors', 'Financials', 'Media', 'Reports'],
};

export function getTabsForRole(role: AdminRole): AdminTab[] {
  return ROLE_TABS[role] ?? ROLE_TABS['Read-Only User'];
}

export function canAccessTab(role: AdminRole, tab: AdminTab): boolean {
  return getTabsForRole(role).includes(tab);
}

export function isReadOnlyRole(role: AdminRole): boolean {
  return role === 'Read-Only User';
}
