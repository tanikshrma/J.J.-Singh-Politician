interface BucketEntry {
  timestamps: number[];
}

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_KEYS = 2000;

const buckets = new Map<string, BucketEntry>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * Sliding-window IP rate limiter for the Citizen Concern API endpoint.
 * Note: For horizontally scaled multi-instance deployments, back this with
 * a shared store such as Upstash Redis.
 */
export function checkRateLimit(clientKey: string): RateLimitResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Bounded memory cleanup to prevent unbounded Map growth
  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [key, entry] of buckets.entries()) {
      const fresh = entry.timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        buckets.delete(key);
      } else {
        entry.timestamps = fresh;
      }
    }
  }

  const existing = buckets.get(clientKey);
  const recent = existing
    ? existing.timestamps.filter((t) => t > windowStart)
    : [];

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    buckets.set(clientKey, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  buckets.set(clientKey, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - recent.length),
    retryAfterSeconds: 0,
  };
}
