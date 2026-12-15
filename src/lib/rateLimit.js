// Small in-memory rate limiter (one server process, so memory is enough).
// Used to stop the signup form being used to send floods of confirmation emails.

const hits = new Map();

// True if `key` has made fewer than `limit` requests in the last `windowMs`.
export function allow(key, limit, windowMs) {
  const time = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => time - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(time);
  hits.set(key, recent);

  // Keep the map from growing forever.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => time - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}

// True if `key` has already used up its `limit` in the last `windowMs`. Records nothing.
export function isBlocked(key, limit, windowMs) {
  const time = Date.now();
  return (hits.get(key) ?? []).filter((t) => time - t < windowMs).length >= limit;
}

// The visitor's IP address. Cloudflare sends it in CF-Connecting-IP.
export function clientIp(request) {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}
