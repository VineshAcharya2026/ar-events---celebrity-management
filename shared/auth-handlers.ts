import { findAdminByCredentials } from './auth-config';
import { extractBearerToken, signAdminToken, verifyAdminToken } from './jwt';

export async function handleLoginRequest(
  body: { email?: string; password?: string },
  jwtSecret?: string
) {
  const email = body.email?.trim();
  const password = body.password;

  if (!email || !password) {
    return { status: 400, body: { error: 'Email and password are required.' } };
  }

  const account = findAdminByCredentials(email, password);
  if (!account) {
    return { status: 401, body: { error: 'Invalid username or password.' } };
  }

  const token = await signAdminToken(
    {
      sub: account.id,
      email: account.email,
      name: account.name,
      role: account.role,
    },
    jwtSecret
  );

  return {
    status: 200,
    body: {
      token,
      user: {
        id: account.id,
        email: account.email,
        name: account.name,
        role: account.role,
      },
    },
  };
}

export async function handleMeRequest(
  authHeader: string | null,
  jwtSecret?: string
) {
  const token = extractBearerToken(authHeader);
  if (!token) {
    return { status: 401, body: { error: 'Missing or invalid authorization token.' } };
  }

  const user = await verifyAdminToken(token, jwtSecret);
  if (!user) {
    return { status: 401, body: { error: 'Session expired or invalid. Please sign in again.' } };
  }

  return { status: 200, body: { user } };
}
