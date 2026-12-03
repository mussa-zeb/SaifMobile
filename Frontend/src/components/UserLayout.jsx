import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import WhatsAppButton from './WhatsAppButton'
import { startSmoothScroll, stopSmoothScroll, scrollToTop } from '../lib/scroll'

export default function UserLayout() {
  const { pathname } = useLocation()
  useEffect(() => { startSmoothScroll(); return () => stopSmoothScroll() }, [])
  useEffect(() => { scrollToTop() }, [pathname])

  return (
    <div className="flex min-h-svh flex-col bg-base">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-dark focus:px-4 focus:py-3 focus:text-white">Skip to content</a>
      <Navbar />
      <main id="main" className="relative flex-1"><Outlet /></main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
