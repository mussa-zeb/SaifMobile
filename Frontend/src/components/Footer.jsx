import { Link } from 'react-router-dom'
import { MessageCircle, ArrowUpRight } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../config'

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-400 pt-16 pb-8 border-t border-dark-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Col (Full width on mobile/tablet, 2 columns wide on desktop) */}
          <div className="col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="" className="h-10 w-auto object-contain  p-1" onError={(e) => (e.target.style.display = 'none')} />
              <span className="text-xl font-black tracking-tight text-white">SAIF MOBILE</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-md">
              Premium smartphones, exclusive perfumes, and high-end audio. Hand-picked. Verified. Delivered across Pakistan.
            </p>
            {WHATSAPP_NUMBER && (
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-white transition-colors">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {/* Links Section: Side-by-side on mobile using grid-cols-2 */}
          <div className="col-span-1 lg:col-span-2 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Explore Links */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Explore</h4>
              <ul className="space-y-3">
                {[['/shop', 'Shop All'], ['/about', 'About Us'], ['/contact', 'Contact Support']].map(([to, label]) => (
                  <li key={to}><Link to={to} className="text-sm hover:text-brand transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Customer Care Links */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">Customer Care</h4>
              <ul className="space-y-3">
                <li><Link to="/faq" className="text-sm hover:text-brand transition-colors">FAQs</Link></li>
                <li><Link to="/terms" className="text-sm hover:text-brand transition-colors">Terms of Service</Link></li>
                <li><Link to="/privacy" className="text-sm hover:text-brand transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}