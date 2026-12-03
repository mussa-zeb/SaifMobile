import { Router } from 'express'
import { safeEqual } from '../middleware/auth.js'
import { createRateLimiter } from '../lib/security.js'

const router = Router()

// 10 attempts per 15 minutes per IP.
const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please wait a few minutes and try again.',
})

// Contract unchanged: POST { email, password } -> 200 { token, message }.
router.post('/login', loginLimiter, (req, res) => {
  const { email, password } = req.body || {}
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD
  const adminToken = process.env.ADMIN_TOKEN

  if (!adminEmail || !adminPassword || !adminToken) {
    console.error('Auth Error: Missing ADMIN_EMAIL, ADMIN_PASSWORD, or ADMIN_TOKEN in .env')
    return res.status(500).json({ message: 'Server auth is not configured. Please check backend environment variables.' })
  }

  // Both checks always run and failures share one message, so the response
  // does not reveal whether the email or the password was the wrong one.
  const emailOk = typeof email === 'string' && safeEqual(email.toLowerCase(), adminEmail.toLowerCase())
  const passOk = typeof password === 'string' && safeEqual(password, adminPassword)
  if (!emailOk || !passOk) {
    return res.status(401).json({ message: 'Invalid credentials. Please check your email and password.' })
  }

  res.json({ token: adminToken, message: 'Login successful!' })
})

export default router
