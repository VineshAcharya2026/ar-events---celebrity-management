import { User } from 'firebase/auth';
import { db, doc, getDoc } from '@/src/services/firebase';
import {
  getSeedAdminByEmail,
  isProvisionedAdminEmail,
  isSuperAdminEmail,
} from '@/src/lib/adminConfig';
import type { AdminRole } from '@/src/pages/admin/types';

export { isSuperAdminEmail, isProvisionedAdminEmail, getSeedAdminByEmail };

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user) return false;
  if (isProvisionedAdminEmail(user.email)) return true;
  const adminDoc = await getDoc(doc(db, 'admins', user.uid));
  return adminDoc.exists();
}

export async function resolveAdminRole(user: User): Promise<{
  role: AdminRole;
  name: string;
}> {
  const email = user.email || '';
  const docSnap = await getDoc(doc(db, 'admins', user.uid));

  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      role: (data.role as AdminRole) || 'Super Admin',
      name: data.name || email.split('@')[0].toUpperCase(),
    };
  }

  const seed = getSeedAdminByEmail(email);
  if (seed) {
    return { role: seed.role, name: seed.name };
  }

  if (isSuperAdminEmail(email)) {
    return { role: 'Super Admin', name: 'VIDESH VJ (PRINCIPAL)' };
  }

  return { role: 'Read-Only User', name: email.split('@')[0].toUpperCase() };
}

export function mapAuthError(code: string): string {
  switch (code) {
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for login. Add it in Firebase Console → Authentication → Authorized domains.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid username or password.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed. Try again or use redirect sign-in.';
    case 'auth/popup-blocked':
      return 'Popup was blocked by the browser. Redirecting to Google sign-in…';
    case 'permission-denied':
      return 'Firestore access denied. Ensure security rules are published on the named database.';
    default:
      return 'Authentication failed. Please try again.';
  }
}
