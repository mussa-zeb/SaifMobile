import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Search, User, Heart, ShoppingCart } from 'lucide-react'
import { getFavorites } from '../utils/favorites'
import { motion } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [favCount, setFavCount] = useState(0)

  useEffect(() => {
    const updateCount = () => setFavCount(getFavorites().length)
    updateCount()
    window.addEventListener('favoritesUpdated', updateCount)
    return () => window.removeEventListener('favoritesUpdated', updateCount)
  }, [])

  return (
    <>

      {/* Main Navbar */}
      <header className="navbar py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          
{/* Logo */}
<Link to="/" className="flex items-center gap-3 group">
  <div className="relative h-14 w-14 sm:h-16 sm:w-16 flex items-center justify-center [perspective:1000px]">
    <motion.div
      className="relative w-full h-full"
      animate={{ rotateY: [0, 360] }}
      transition={{
        repeat: Infinity,
        duration: 4,
        ease: "linear",
      }}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Front Image */}
      <img 
        src="/logo.png" 
        alt="Logo Front" 
        className="absolute inset-0 w-full h-full object-contain" 
        style={{ backfaceVisibility: "hidden", transform: "rotateY(0deg)" }}
        onError={(e) => e.target.style.display = 'none'} 
      />

      {/* Back Image */}
      <img 
        src="/logo.png" 
        alt="Logo Back" 
        className="absolute inset-0 w-full h-full object-contain" 
        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        onError={(e) => e.target.style.display = 'none'} 
      />
    </motion.div>
  </div>

  <div className="flex flex-col">
    <span className="text-xl sm:text-2xl font-black tracking-tight text-white leading-none">SAIF MOBILE</span>
    <span className="text-[9px] font-bold tracking-[0.2em] text-brand uppercase mt-1">Premium Store</span>
  </div>
</Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Icons & CTA */}
          <div className="hidden md:flex items-center gap-5">
            <Link to="/admin/login" className="text-gray-300 hover:text-white transition"><User className="h-5 w-5" /></Link>
            
            <Link to="/favorites" className="relative text-gray-300 hover:text-white transition group">
              <Heart className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {favCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-brand text-[10px] font-bold text-white border border-dark">
                  {favCount}
                </span>
              )}
            </Link>

            <Link to="/shop" className="btn-primary !py-2.5 !px-6 !rounded-full text-xs">Shop Now</Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <Link to="/favorites" className="relative text-white">
              <Heart className="h-6 w-6" />
              {favCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-4 w-4 rounded-full bg-brand text-[10px] font-bold text-white border border-dark">
                  {favCount}
                </span>
              )}
            </Link>
            <button onClick={() => setOpen(!open)} className="text-white p-2">
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-full left-0 w-full z-50 border-t border-dark-border bg-dark md:hidden shadow-xl">
            <div className="flex flex-col gap-2 p-5">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'text-brand font-bold py-2' : 'text-gray-300 font-semibold py-2'}>
                  {l.label}
                </NavLink>
              ))}
              <Link to="/admin/login" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">Admin Login</Link>
            </div>
          </div>
        )}
      </header>
    </>
  )
}