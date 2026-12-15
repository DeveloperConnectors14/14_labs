import crypto from "node:crypto";

// Checks `Authorization: Bearer <NEWSLETTER_ADMIN_TOKEN>` for the private newsletter
// endpoints. With no token (or a short one) configured, they stay switched off.
export function isAdmin(request) {
  const secret = process.env.NEWSLETTER_ADMIN_TOKEN;
  if (!secret || secret.length < 32) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
