import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, Lock, Store, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { api, getToken, setToken } from '../../api'
import { SHOP_NAME } from '../../config'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  if (getToken()) return <Navigate to="/admin" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const data = await api.login(email, password)
      setToken(data.token)
      navigate('/admin')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login__art" aria-hidden="true">
        <div className="static-phone"><div className="static-phone__body"><div className="static-phone__screen"><span>9:41</span></div></div></div>
        <p className="absolute bottom-8 left-8 right-8 font-display text-2xl font-bold tracking-tight text-text-light">Run the whole store<br />from one place.</p>
      </div>

      <div className="admin-login__panel">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-brand"><ArrowLeft className="h-4 w-4" /> Back to store</Link>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-dark text-glow"><Store className="h-6 w-6" /></span>
          <h1 className="mt-5 text-3xl font-bold text-text-primary">Admin sign in</h1>
          <p className="mt-1 text-sm text-text-secondary">Manage stock, sales and profits for {SHOP_NAME}.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
            <div>
              <label htmlFor="admin-email" className="input-label">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourstore.com" required className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="input-label">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input id="admin-password" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="input-field pl-11 pr-11" />
                <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-text-muted hover:bg-black/5">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && <p role="alert" className="rounded-xl bg-danger/10 px-3 py-2.5 text-sm font-semibold text-danger">{error}</p>}
            <button type="submit" disabled={loading || !email || !password} className="btn-primary w-full !py-3.5">{loading ? 'Signing in…' : 'Sign in'}</button>
          </form>
        </div>
      </div>
    </div>
  )
}
