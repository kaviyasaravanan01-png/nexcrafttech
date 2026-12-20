/** Best-effort in-memory limiter (per server instance). Adds friction against abuse; not a hard guarantee. */
const buckets = new Map();

export function tooMany(key, { max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  const recent = (buckets.get(key) || []).filter((t) => now - t < windowMs);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) buckets.clear();
  return recent.length > max;
}
