import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { allow, clientIp, isBlocked } from "@/lib/rateLimit";

// Checks `Authorization: Bearer <NEWSLETTER_ADMIN_TOKEN>` for the private newsletter
// endpoints. With no token (or a short one) configured, they stay switched off.
export function isAdmin(request) {
  const secret = process.env.NEWSLETTER_ADMIN_TOKEN;
  if (!secret || secret.length < 32) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

// After this many wrong tokens from one IP, that IP is locked out (even with the
// right token) until the oldest wrong try is this old.
const MAX_WRONG_TRIES = 5;
const LOCKOUT_MS = 15 * 60 * 1000;

// Use at the top of a private route: `const denied = adminGuard(request); if (denied) return denied;`
// Returns null when the caller may continue, otherwise the response to send.
// Wrong or missing tokens get the same 404 as a page that doesn't exist.
export function adminGuard(request) {
  const key = `admin-fail:${clientIp(request)}`;
  if (isBlocked(key, MAX_WRONG_TRIES, LOCKOUT_MS)) {
    return NextResponse.json({ error: "Too many wrong tries. Wait 15 minutes." }, { status: 429 });
  }
  if (isAdmin(request)) return null;
  allow(key, MAX_WRONG_TRIES, LOCKOUT_MS);
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
