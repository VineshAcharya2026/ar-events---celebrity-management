/**
 * Creates Firebase Auth accounts for seeded admin users.
 * Run: node scripts/seed-admin-users.mjs
 */
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const config = JSON.parse(
  readFileSync(join(__dirname, '..', 'firebase-applet-config.json'), 'utf8')
);

const API_KEY = config.apiKey;

const USERS = [
  {
    email: 'admin@arevents.vip',
    password: 'AREvents@Admin1',
    role: 'Super Admin',
    name: 'AR Super Admin',
  },
  {
    email: 'sales@arevents.vip',
    password: 'AREvents@Sales1',
    role: 'Sales Team',
    name: 'AR Sales Lead',
  },
];

async function createAuthUser(email, password) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const data = await res.json();
  if (!res.ok) {
    if (data.error?.message === 'EMAIL_EXISTS') {
      return { email, status: 'exists', localId: null };
    }
    throw new Error(`${email}: ${data.error?.message || res.statusText}`);
  }
  return { email, status: 'created', localId: data.localId };
}

async function main() {
  console.log('Creating admin Auth users for project:', config.projectId);
  console.log('---');

  for (const user of USERS) {
    try {
      const result = await createAuthUser(user.email, user.password);
      console.log(`[${result.status.toUpperCase()}] ${user.email} (${user.role})`);
      if (result.localId) {
        console.log(`  uid: ${result.localId}`);
      }
    } catch (err) {
      console.error(`[FAILED] ${user.email}:`, err.message);
    }
  }

  console.log('\n--- Login credentials ---');
  console.log('URL: https://ar-events-celebrity-management.pages.dev/admin/login\n');
  for (const user of USERS) {
    console.log(`${user.role}`);
    console.log(`  Email:    ${user.email}`);
    console.log(`  Password: ${user.password}`);
    console.log(`  Login:    username "${user.email.split('@')[0]}" also works\n`);
  }
  console.log('First login auto-creates the admins/{uid} Firestore profile.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
