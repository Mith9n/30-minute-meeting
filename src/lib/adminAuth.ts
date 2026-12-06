import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Single-operator admin auth: one password from the environment, plus a
 * signed HttpOnly cookie that carries its own expiry.
 *
 * Required env vars:
 *   ADMIN_PASSWORD        — the admin password
 *   ADMIN_SESSION_SECRET  — 32+ random chars used to sign the cookie
 */

export const ADMIN_SESSION_COOKIE = "mithon_admin_session";

const SESSION_TTL_SECONDS = 60 * 60 * 8;
const SESSION_TTL_MS = SESSION_TTL_SECONDS * 1000;

function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? "";
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD) && sessionSecret().length >= 16;
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

/** Constant-time password check against the configured value. */
export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) return false;

  return timingSafeEqual(digest(input), digest(expected));
}

function sign(expiresAt: number) {
  return createHmac("sha256", sessionSecret())
    .update(String(expiresAt))
    .digest("base64url");
}

export function verifySessionToken(token?: string | null) {
  if (!token || !isAdminConfigured()) return false;

  const [expiresRaw, signature] = token.split(".");
  if (!expiresRaw || !signature) return false;

  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;

  const expected = Buffer.from(sign(expiresAt));
  const provided = Buffer.from(signature);

  if (expected.length !== provided.length) return false;

  return timingSafeEqual(expected, provided);
}

export async function hasAdminSession() {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_SESSION_COOKIE)?.value);
}

export async function startAdminSession() {
  const store = await cookies();
  const expiresAt = Date.now() + SESSION_TTL_MS;

  store.set({
    name: ADMIN_SESSION_COOKIE,
    value: `${expiresAt}.${sign(expiresAt)}`,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endAdminSession() {
  const store = await cookies();
  store.delete(ADMIN_SESSION_COOKIE);
}
