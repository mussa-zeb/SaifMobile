import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Box, ShoppingCart, Receipt, TrendingUp, Store, LogOut, Menu, X } from 'lucide-react'
import { clearToken } from '../api'
import { SHOP_NAME } from '../config'
import { useConfirm } from './ui/Feedback'

const navItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { name: 'Inventory (Stock)', path: '/admin/inventory', icon: Box },
  { name: 'I Buy', path: '/admin/products', icon: ShoppingCart },
  { name: 'I Sell', path: '/admin/sold', icon: Receipt },
  { name: 'Profits & Losses', path: '/admin/profits', icon: TrendingUp },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()
  const confirm = useConfirm()

  useEffect(() => {
    if (!sidebarOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setSidebarOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sidebarOpen])

  // Previously this only navigated away and never cleared the token, so the login
  // page immediately redirected back into the admin area. Now it really signs out.
  const handleLogout = async () => {
    const ok = await confirm({ title: 'Sign out?', message: 'You will need to sign in again to manage the store.', confirmLabel: 'Sign out' })
    if (!ok) return
    clearToken()
    setSidebarOpen(false)
    navigate('/admin/login', { replace: true })
  }

  const linkCls = ({ isActive }) =>
    `admin-link ${isActive ? 'is-active' : ''}`

  return (
    <div className="flex h-screen bg-base overflow-hidden">
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setSidebarOpen(false)} aria-hidden="true" />}

      <aside aria-label="Admin sidebar navigation" className={`admin-side fixed inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0 md:shrink-0`}>
        <div className="flex h-16 items-center justify-between px-5">
          <Link to="/admin" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-glow text-dark"><Store className="h-4 w-4" /></span>
            <span className="flex flex-col gap-0.5"><span className="font-display text-base font-bold leading-none tracking-tight text-white">{SHOP_NAME}</span><span className="text-[10px] font-semibold uppercase leading-none tracking-[0.16em] text-text-light-muted">Admin</span></span>
          </Link>
          <button type="button" aria-label="Close sidebar" className="md:hidden text-text-light-muted hover:text-white" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(({ name, path, icon: Icon, end }) => (
            <NavLink key={path} to={path} end={end} onClick={() => setSidebarOpen(false)} className={linkCls}>
              <Icon className="h-[1.1rem] w-[1.1rem] shrink-0" />{name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-dark-border p-3 space-y-1">
          <Link to="/" onClick={() => setSidebarOpen(false)} className="admin-link"><Store className="h-[1.1rem] w-[1.1rem] shrink-0" />View store</Link>
          <button type="button" onClick={handleLogout} className="admin-link admin-link--danger w-full"><LogOut className="h-[1.1rem] w-[1.1rem] shrink-0" />Logout</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="flex h-14 items-center gap-3 border-b border-border bg-surface px-4 md:hidden">
          <button type="button" aria-label="Open sidebar" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg text-text-secondary hover:bg-black/5"><Menu className="h-6 w-6" /></button>
          <span className="font-display font-bold text-text-primary">{SHOP_NAME} Admin</span>
        </header>
        <main className="flex-1 overflow-y-auto" data-lenis-prevent>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
