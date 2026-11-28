import crypto from "crypto";
import { cookies } from "next/headers";
import { getAdminSetting, isDatabaseConfigured, setAdminSetting } from "./db";

export const ADMIN_COOKIE_NAME = "gp_admin_session";
const ADMIN_HASH_KEY = "admin_password_hash";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "green-power-dev-session-fallback"
  );
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "";
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyScryptHash(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hashHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export async function verifyAdminPassword(provided: string): Promise<{
  ok: boolean;
  configured: boolean;
}> {
  if (isDatabaseConfigured()) {
    try {
      const storedHash = await getAdminSetting(ADMIN_HASH_KEY);
      if (storedHash) {
        return {
          ok: verifyScryptHash(provided, storedHash),
          configured: true,
        };
      }
    } catch {
      // Fall back to env password if settings lookup fails
    }
  }

  const configuredPassword = getAdminPassword();
  if (!configuredPassword) {
    return { ok: false, configured: false };
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(configuredPassword);
  const matches = a.length === b.length && crypto.timingSafeEqual(a, b);
  return { ok: matches, configured: true };
}

export async function updateAdminPassword(newPassword: string): Promise<void> {
  if (!isDatabaseConfigured()) {
    throw new Error("Database must be configured to update admin password.");
  }
  const hashed = hashPassword(newPassword);
  await setAdminSetting(ADMIN_HASH_KEY, hashed);
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
}

export function createAdminSessionToken(): string {
  const issuedAt = Date.now().toString();
  const sig = signPayload(issuedAt);
  return `${issuedAt}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  if (!issuedAt || !sig) return false;

  const expected = signPayload(issuedAt);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  const ageMs = Date.now() - Number(issuedAt);
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  return Number.isFinite(ageMs) && ageMs >= 0 && ageMs <= sevenDaysMs;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
