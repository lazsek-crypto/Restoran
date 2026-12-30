/**
 * A cap on how often one caller can make this site send an email.
 *
 * Both API routes deliver mail, neither had any limit, and the send path tries
 * up to six SMTP gateways with an eight-second connect timeout each. So a single
 * unthrottled POST loop was two separate problems at once: an inbox anyone can
 * flood, and up to forty-eight seconds of serverless execution per request that
 * the same caller can start as often as they like.
 *
 * What this is honest about: the counter lives in the instance's memory. Vercel
 * runs several instances and recycles them, so a determined attacker spreading
 * requests across cold starts gets more through than the numbers below suggest.
 * That is fine for what this defends against — bots and accidental double
 * submits, which is what actually reaches a small site's contact form. A real
 * distributed limit needs shared storage (Vercel KV, Upstash), and when there is
 * a reason to pay for that, only the body of `rateLimit` changes.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/** Stop the map growing without bound on a long-lived instance. */
function sweep(now: number): void {
  if (buckets.size < 500) return;
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

export type RateLimitResult = { ok: true } | { ok: false; retryAfterSeconds: number };

/**
 * Allows `limit` requests per `windowMs` for a key. The key should identify the
 * caller — see `clientKey` — and is scoped by `name` so the contact form and the
 * newsletter do not share one budget.
 */
export function rateLimit(
  name: string,
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const id = `${name}:${key}`;
  const bucket = buckets.get(id);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(id, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  if (bucket.count >= limit) {
    return { ok: false, retryAfterSeconds: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
  }

  bucket.count += 1;
  return { ok: true };
}

/**
 * Who is calling, as far as we can tell behind Vercel's proxy.
 *
 * `x-forwarded-for` is a client-supplied header everywhere else, but Vercel
 * rewrites it at the edge, so its first entry is the real peer. It falls back to
 * a constant rather than to something spoofable: one shared bucket for callers
 * we cannot identify is a weaker limit, not an open door.
 */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}
