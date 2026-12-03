import { Link } from 'react-router-dom'
import { MessageCircle, ArrowUpRight, MapPin, Clock, Phone } from 'lucide-react'
import { WHATSAPP_NUMBER, SHOP_NAME } from '../config'
import { STORE } from '../content/store'
import { PAD } from './ui/styles'

const h4 = 'mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-text-light'
const a = 'transition-colors hover:text-glow-soft'

export default function Footer() {
  return (
    <footer data-theme="dark" className={`relative z-[4] bg-dark pt-16 text-text-light-muted ${PAD}`}>
      <div className="mx-auto grid max-w-[82rem] gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" className="mb-4 inline-flex items-center gap-2.5 font-display text-xl font-extrabold text-text-light">
            <img src="/logo.png" alt="" width="40" height="40" className="h-10 w-auto" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            {SHOP_NAME}
          </Link>
          <p className="max-w-sm text-[0.92rem] leading-relaxed">Premium smartphones, exclusive perfumes, and high-end audio. Hand-picked. Verified. Delivered across Pakistan.</p>
          {WHATSAPP_NUMBER && (
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-glow-soft hover:text-white">
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
        <div>
          <h4 className={h4}>Explore</h4>
          <ul className="grid gap-3 text-[0.92rem]">
            <li><Link className={a} to="/shop">Shop all</Link></li>
            <li><Link className={a} to="/favorites">Favorites</Link></li>
            <li><Link className={a} to="/about">About us</Link></li>
            <li><Link className={a} to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className={h4}>Customer care</h4>
          <ul className="grid gap-3 text-[0.92rem]">
            <li><Link className={a} to="/faq">FAQs</Link></li>
            <li><Link className={a} to="/terms">Terms of service</Link></li>
            <li><Link className={a} to="/privacy">Privacy policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className={h4}>Visit</h4>
          <ul className="grid gap-3 text-[0.92rem] [&_svg]:mt-1 [&_svg]:flex-none [&_svg]:text-glow-soft [&_li]:flex [&_li]:items-start [&_li]:gap-2.5">
            <li><MapPin className="h-4 w-4" /> {STORE.address}</li>
            <li><Clock className="h-4 w-4" /> {STORE.hours}</li>
            <li><Phone className="h-4 w-4" /> <a className={a} href={STORE.phoneHref}>{STORE.phoneDisplay}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-[82rem] flex-wrap justify-between gap-x-8 gap-y-2 border-t border-dark-border py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-[0.8rem]">
        <span>© {new Date().getFullYear()} {SHOP_NAME}. All rights reserved.</span>
        <span>Bannu, Khyber Pakhtunkhwa</span>
      </div>
    </footer>
  )
}
