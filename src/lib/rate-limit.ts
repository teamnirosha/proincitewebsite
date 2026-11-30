/**
 * Small in-memory sliding-window rate limiter for public form endpoints.
 *
 * Counts live only in this server instance's memory and are never stored or
 * logged. On a multi-instance or serverless deployment each instance keeps its
 * own counts, so this is a first line of defence against bursts and simple
 * scripts, not a hard global cap; the database constraints and RLS policy are
 * the backstop.
 */
export interface RateRule {
  limit: number;
  windowMs: number;
}

export function createRateLimiter(rules: RateRule[], maxKeys = 5000) {
  const hits = new Map<string, number[]>();
  const longest = Math.max(...rules.map((r) => r.windowMs));

  const recentFor = (key: string, now: number) => (hits.get(key) ?? []).filter((t) => now - t < longest);

  const limited = (key: string, now: number): { allowed: boolean; retryAfterSec: number } => {
    const recent = recentFor(key, now);
    for (const rule of rules) {
      const inWindow = recent.filter((t) => now - t < rule.windowMs);
      if (inWindow.length >= rule.limit) {
        const retryAfterSec = Math.max(1, Math.ceil((inWindow[0] + rule.windowMs - now) / 1000));
        return { allowed: false, retryAfterSec };
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  };

  const record = (key: string, now: number) => {
    const recent = recentFor(key, now);
    recent.push(now);
    hits.delete(key); // re-insert so the Map stays in least-recently-used order
    hits.set(key, recent);
    while (hits.size > maxKeys) hits.delete(hits.keys().next().value as string);
  };

  return {
    /** Says whether `key` is under every limit, without counting this request. */
    peek(key: string, now = Date.now()) {
      return limited(key, now);
    },
    /** Counts one hit for `key`. */
    record(key: string, now = Date.now()) {
      record(key, now);
    },
    /** Counts a hit for `key` if allowed, and says whether it was. */
    check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
      const result = limited(key, now);
      if (result.allowed) record(key, now);
      return result;
    },
    reset() {
      hits.clear();
    },
  };
}

/** Best-effort client address from proxy headers; used only as an in-memory rate-limit key. */
export function clientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Saved enquiries: 5 per 10 minutes and 20 per day from one address (per server
 * instance). Only successful saves count, so a visitor retrying after a
 * validation error or server failure is never locked out by their own retries.
 */
export const enquiryLimiter = createRateLimiter([
  { limit: 5, windowMs: 10 * 60_000 },
  { limit: 20, windowMs: 24 * 60 * 60_000 },
]);

/** Every request to the endpoint, valid or not: a looser cap against scripted flooding. */
export const enquiryRequestLimiter = createRateLimiter([{ limit: 30, windowMs: 10 * 60_000 }]);
