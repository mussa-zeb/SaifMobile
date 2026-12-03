import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, User, Heart, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { getFavorites } from '../utils/favorites'
import { SHOP_NAME } from '../config'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
const iconBtn = 'relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-current/10'

export default function Navbar() {
  const [menuPath, setMenuPath] = useState(null)
  const [favCount, setFavCount] = useState(() => getFavorites().length)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('light')
  const location = useLocation()
  const menuBtn = useRef(null)
  // The menu is 'open' only for the route it was opened on, so navigating closes it without an effect.
  const open = menuPath === location.pathname
  const toggle = () => setMenuPath(open ? null : location.pathname)

  useEffect(() => {
    const update = () => setFavCount(getFavorites().length)
    window.addEventListener('favoritesUpdated', update)
    window.addEventListener('storage', update)
    return () => { window.removeEventListener('favoritesUpdated', update); window.removeEventListener('storage', update) }
  }, [])

  // Choose light/dark nav colours from the block under the bar. Blocks can be nested
  // (e.g. a dark title band inside a light page), so the LAST (innermost) match wins.
  useEffect(() => {
    let raf = 0
    const probe = () => {
      raf = 0
      setScrolled(window.scrollY > 24)
      const y = 36
      let t = 'light'
      for (const el of document.querySelectorAll('[data-theme]')) {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) t = el.dataset.theme
      }
      setTheme(t)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(probe) }
    raf = requestAnimationFrame(probe)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const settle = setTimeout(probe, 350)
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setMenuPath(null); menuBtn.current?.focus() } }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [open])

  const dark = open || theme === 'dark'
  const tone = dark
    ? `text-text-light ${scrolled && !open ? 'bg-dark/70 shadow-[0_1px_0_rgba(255,255,255,.08)] backdrop-blur-md' : ''}`
    : `text-text-primary ${scrolled ? 'bg-base/80 shadow-[0_1px_0_rgba(23,19,14,.08)] backdrop-blur-md' : ''}`

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[80] pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,color] duration-300 ${tone}`}>
        <div className="mx-auto flex max-w-[90rem] items-center gap-6 px-5 py-3 sm:px-8 lg:px-16">
          <Link to="/" className="mr-auto flex items-center gap-2.5" aria-label={`${SHOP_NAME} home`}>
            <img src="/logo.png" alt="" width="40" height="40" className="h-10 w-auto object-contain" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            <span className="font-display text-lg font-extrabold tracking-tight">{SHOP_NAME}</span>
          </Link>

          <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 gap-8 min-[900px]:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}
                className={({ isActive }) => `relative py-1 text-[0.92rem] font-medium transition-opacity after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:origin-left after:bg-current after:transition-transform after:duration-300 hover:opacity-100 hover:after:scale-x-100 ${isActive ? 'opacity-100 after:scale-x-100' : 'opacity-80 after:scale-x-0'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link to="/admin/login" className={iconBtn} aria-label="Admin login"><User className="h-[1.15rem] w-[1.15rem]" /></Link>
            <Link to="/favorites" className={iconBtn} aria-label={`Favorites${favCount ? `, ${favCount} saved` : ''}`}>
              <Heart className="h-[1.15rem] w-[1.15rem]" />
              {favCount > 0 && <span className="absolute right-0.5 top-0.5 grid h-[1.1rem] min-w-[1.1rem] place-items-center rounded-full bg-glow px-1 text-[0.65rem] font-bold text-[#17130e]">{favCount}</span>}
            </Link>
            <Link to="/shop" className="ml-2 hidden items-center gap-1 rounded-full bg-glow px-4 py-2.5 text-sm font-semibold text-[#17130e] transition hover:-translate-y-px hover:bg-glow-soft min-[900px]:inline-flex">
              Shop now <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button ref={menuBtn} type="button" onClick={toggle} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full min-[900px]:hidden">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Portaled to <body>: a blurred header would otherwise become the containing block of this fixed overlay. */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
              className="fixed inset-0 z-[70] flex flex-col justify-between bg-dark px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-28 sm:px-8"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-1/4 top-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,26,.28),transparent)]" />
              <nav aria-label="Mobile" className="relative flex flex-col">
                {[...links, { to: '/favorites', label: favCount ? `Favorites (${favCount})` : 'Favorites' }, { to: '/faq', label: 'FAQ' }].map((l, i) => (
                  <motion.div key={l.to} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}>
                    <NavLink to={l.to} end={l.end}
                      className={({ isActive }) => `block py-2 font-display text-[clamp(2rem,9vw,3rem)] font-bold tracking-tight transition-colors ${isActive ? 'text-glow-soft' : 'text-text-light/60 hover:text-text-light'}`}>
                      {l.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="relative flex items-center justify-between gap-4">
                <Link to="/shop" className="inline-flex items-center gap-1.5 rounded-full bg-glow px-7 py-4 text-base font-semibold text-[#17130e]">Shop now <ArrowUpRight className="h-4 w-4" /></Link>
                <Link to="/admin/login" className="text-sm text-text-light-muted underline underline-offset-4">Admin login</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
