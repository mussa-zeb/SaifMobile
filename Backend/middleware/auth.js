import crypto from 'node:crypto'

/**
 * Constant-time string comparison. Hashing first makes both buffers the same
 * length, so timingSafeEqual never throws and length is not leaked.
 */
export function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a ?? '')).digest()
  const hb = crypto.createHash('sha256').update(String(b ?? '')).digest()
  return crypto.timingSafeEqual(ha, hb)
}

/** True when the request carries a valid admin token. Never throws. */
export function isAdminRequest(req) {
  const token = process.env.ADMIN_TOKEN
  const provided = req.headers['x-admin-token']
  if (!token || !provided || Array.isArray(provided)) return false
  return safeEqual(provided, token)
}

// Same contract as before: 500 if unconfigured, 401 if the token is wrong.
export function requireAdmin(req, res, next) {
  if (!process.env.ADMIN_TOKEN) {
    return res.status(500).json({ message: 'ADMIN_TOKEN not configured on server' })
  }
  if (!isAdminRequest(req)) {
    return res.status(401).json({ message: 'Unauthorized. Please login as admin.' })
  }
  next()
}
