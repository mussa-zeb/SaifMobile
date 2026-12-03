/**
 * Small, dependency-free security helpers.
 *  - securityHeaders: baseline hardening headers for a JSON API
 *  - createRateLimiter: fixed-window limiter keyed by client IP
 *
 * NOTE: the limiter is in-memory. On serverless hosts (Vercel) every warm
 * instance keeps its own counters, so it slows brute force but does not make
 * a hard global guarantee. Pair it with a long random ADMIN_PASSWORD.
 */
export function securityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=15552000; includeSubDomains')
  }
  next()
}

export function createRateLimiter({ windowMs, max, message }) {
  const hits = new Map()
  const timer = setInterval(() => {
    const now = Date.now()
    for (const [key, v] of hits) if (v.reset <= now) hits.delete(key)
  }, windowMs)
  timer.unref?.()

  return function rateLimit(req, res, next) {
    const key = req.ip || req.socket?.remoteAddress || 'unknown'
    const now = Date.now()
    let entry = hits.get(key)
    if (!entry || entry.reset <= now) {
      entry = { count: 0, reset: now + windowMs }
      hits.set(key, entry)
    }
    entry.count += 1
    if (entry.count > max) {
      res.setHeader('Retry-After', Math.ceil((entry.reset - now) / 1000))
      return res.status(429).json({ message })
    }
    next()
  }
}
