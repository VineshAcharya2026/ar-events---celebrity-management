import { SignJWT, jwtVerify } from 'jose';
import {
  getJwtSecret,
  JWT_EXPIRY,
  JWT_ISSUER,
  type AdminRole,
  type JwtAdminPayload,
} from './auth-config';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}

function secretKey(secret: string) {
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(
  payload: JwtAdminPayload,
  envSecret?: string
): Promise<string> {
  const secret = getJwtSecret(envSecret);
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuer(JWT_ISSUER)
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRY)
    .sign(secretKey(secret));
}

export async function verifyAdminToken(
  token: string,
  envSecret?: string
): Promise<SessionUser | null> {
  try {
    const secret = getJwtSecret(envSecret);
    const { payload } = await jwtVerify(token, secretKey(secret), {
      issuer: JWT_ISSUER,
    });

    const sub = payload.sub;
    const email = payload.email as string | undefined;
    const name = payload.name as string | undefined;
    const role = payload.role as AdminRole | undefined;

    if (!sub || !email || !name || !role) return null;

    return { id: sub, email, name, role };
  } catch {
    return null;
  }
}

export function extractBearerToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}
