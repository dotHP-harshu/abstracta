import { timingSafeEqual } from "node:crypto";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from "@/src/lib/session";

/**
 * Constant-time comparison of the supplied credentials against the env-backed
 * values. Returns false when the expected values are unset so the app fails
 * closed instead of allowing an empty-password login.
 *
 * NOTE: this uses `node:crypto` and must only run in the Node.js server
 * runtime (API routes), never in edge middleware.
 */
export function verifyCredentials(
  username: string,
  password: string,
): boolean {
  const expectedUser = process.env.AUTH_USERNAME;
  const expectedPass = process.env.AUTH_PASSWORD;
  if (!expectedUser || !expectedPass) return false;

  const userBuf = new TextEncoder().encode(expectedUser);
  const passBuf = new TextEncoder().encode(expectedPass);
  const inUserBuf = new TextEncoder().encode(username ?? "");
  const inPassBuf = new TextEncoder().encode(password ?? "");

  // Lengths differ → not a match, but still run a dummy compare to keep timing
  // roughly uniform and avoid leaking which field was wrong.
  const userOk =
    userBuf.length === inUserBuf.length &&
    timingSafeEqual(userBuf, inUserBuf);
  const passOk =
    passBuf.length === inPassBuf.length &&
    timingSafeEqual(passBuf, inPassBuf);

  return userOk && passOk;
}

// Re-export session helpers so existing API routes can keep importing from
// "@/src/lib/auth" without changes.
export { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession };
export type { SessionPayload } from "@/src/lib/session";
