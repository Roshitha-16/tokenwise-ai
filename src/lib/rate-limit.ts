
interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const requestStore = new Map<string, RateLimitEntry>();

export function checkRateLimit(
  key: string,
  limit: number = 10,
  windowMs: number = 60000
) {
  const now = Date.now();

  // Remove expired entries.
  for (const [storedKey, entry] of requestStore) {
    if (entry.resetAt <= now) {
      requestStore.delete(storedKey);
    }
  }

  const existing = requestStore.get(key);

  if (!existing) {
    if (requestStore.size >= 10000) {
      return {
        allowed: false,
        remaining: 0,
        retryAfter: 60,
      };
    }

    requestStore.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });

    return {
      allowed: true,
      remaining: limit - 1,
      retryAfter: 0,
    };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(
        1,
        Math.ceil((existing.resetAt - now) / 1000)
      ),
    };
  }

  existing.count += 1;

  return {
    allowed: true,
    remaining: limit - existing.count,
    retryAfter: 0,
  };
}
