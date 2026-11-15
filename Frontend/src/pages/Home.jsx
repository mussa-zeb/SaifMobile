import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Lock, Smartphone, SprayCan, Headphones, Play, Star } from 'lucide-react'
import { api } from '../api'
import ProductCard from '../components/ProductCard'
import { WHATSAPP_NUMBER } from '../config'

// IMPORT YOUR NEW HERO IMAGE HERE
import HeroImage from '../assets/home-hero.png'
import StoreFront from '../assets/store-front.jpeg' // For the promo banner

const categories = [
  { key: 'mobile', label: 'Smartphones', Icon: Smartphone, desc: 'Latest & Verified Devices' },
  { key: 'headphone', label: 'Accessories', Icon: Headphones, desc: 'Audio & Essentials' },
  { key: 'perfume', label: 'Perfumes', Icon: SprayCan, desc: 'Premium Fragrances' },
]

export default function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    api.getProducts({ inStock: 'true' }).then((items) => {
      setProducts([...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8))
    }).catch(() => {})
  }, [])

  return (
    <div className="bg-base">
      
      {/* FULL WIDTH HERO SECTION */}
      <section className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[420px] flex items-center bg-dark overflow-hidden py-10 lg:py-0">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={HeroImage} 
            alt="Saif Mobile Hero" 
            className="w-full h-full object-cover object-center lg:object-[70%_center]" 
          />
          {/* Gradient Overlay: Dark on left to fade out on right so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 lg:via-black/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent lg:hidden"></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-[1.1] text-white tracking-tight font-display">
                Better Gear.<br/>
                <span className="text-brand">Bigger Possibilities.</span>
              </h1>
              
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm lg:text-base text-gray-300 leading-relaxed max-w-md">
                From cases to chargers, find everything you need to keep your phone safe, powered and stylish.
              </p>
              
              <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link to="/shop" className="btn-primary !py-2.5 !px-5 !text-xs sm:!text-sm !rounded-lg">
                  Shop Now <ArrowRight className="h-4 w-4" />
                </Link>
                <button className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gray-500/50 bg-white/5 backdrop-blur-sm px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:bg-white/10 hover:border-white">
                  <Play className="h-3.5 w-3.5 fill-white" /> Watch Video
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

{/* TRUST BADGES BAR */}
<section className="bg-dark border-y border-dark-border py-6 overflow-hidden">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    
    {/* Infinite Marquee for Mobile and Desktop */}
    <div className="flex overflow-hidden w-full relative">
      {/* Optional gradient fade masks on left and right edges for a cleaner look */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-dark to-transparent z-10 pointer-events-none lg:block hidden"></div>
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-dark to-transparent z-10 pointer-events-none lg:block hidden"></div>

      <motion.div
        className="flex gap-12 shrink-0 min-w-full items-center"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 25, // Adjust speed here (lower = faster, higher = slower)
        }}
      >
        {/* Render items twice to create a seamless infinite loop */}
        {[
          { icon: ShieldCheck, title: 'Premium Quality', sub: 'Top Brands & Best Materials' },
          { icon: Truck, title: 'Fast & Free Shipping', sub: 'All Over Pakistan' },
          { icon: RotateCcw, title: 'Easy Returns', sub: '30 Days Hassle-Free' },
          { icon: Lock, title: 'Secure Payments', sub: '100% Safe Checkout' },
          { icon: ShieldCheck, title: 'Premium Quality', sub: 'Top Brands & Best Materials' },
          { icon: Truck, title: 'Fast & Free Shipping', sub: 'All Over Pakistan' },
          { icon: RotateCcw, title: 'Easy Returns', sub: '30 Days Hassle-Free' },
          { icon: Lock, title: 'Secure Payments', sub: '100% Safe Checkout' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 shrink-0 pr-8">
            <div className="h-10 w-10 rounded-full bg-dark-surface flex items-center justify-center shrink-0 border border-dark-border">
              <item.icon className="h-5 w-5 text-brand" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold whitespace-nowrap">{item.title}</h4>
              <p className="text-gray-400 text-xs whitespace-nowrap">{item.sub}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>

  </div>
</section>

      {/* CATEGORIES SECTION */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-text-primary font-display">Shop by Category</h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-text-secondary">Find the perfect device or fragrance for your lifestyle.</p>
          </div>
          
          <div className="grid grid-cols-3 gap-3 sm:gap-6">
            {categories.map((c) => (
              <Link key={c.key} to={`/shop?category=${c.key}`} className="group bg-white p-3 sm:p-8 rounded-xl sm:rounded-2xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl hover:border-brand/30 transition-all duration-300 flex flex-col items-center text-center">
                <div className="h-12 w-12 sm:h-20 sm:w-20 rounded-xl sm:rounded-2xl bg-brand/5 text-brand flex items-center justify-center mb-3 sm:mb-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white transition-all duration-300">
                  <c.Icon className="h-6 w-6 sm:h-10 sm:w-10" />
                </div>
                <h3 className="text-xs sm:text-xl font-bold text-text-primary group-hover:text-brand transition-colors line-clamp-1">{c.label}</h3>
                <p className="text-[10px] sm:text-sm text-gray-500 mt-1 sm:mt-2 hidden sm:block">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROMO BANNER */}
      <section className="py-4 sm:py-8 bg-base">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-dark rounded-xl sm:rounded-3xl overflow-hidden relative p-5 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between border border-dark-border shadow-xl">
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-brand/20 blur-[60px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
            
            <div className="relative z-10 text-center md:text-left mb-4 md:mb-0">
              <span className="text-brand font-bold text-[10px] sm:text-sm tracking-widest uppercase mb-1 block">Limited Time Offer</span>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight font-display">
                Up to <span className="text-brand">40% Off</span> Top Accessories
              </h2>
              <div className="mt-3 sm:mt-6">
                <Link to="/shop" className="btn-primary !py-2 !px-5 !text-xs sm:!text-sm !rounded-lg inline-flex items-center gap-1.5">
                  Grab the Deal <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            
            <div className="relative z-10 hidden md:block">
               <img src={StoreFront} alt="Promo" className="h-40 w-56 object-cover rounded-xl border-4 border-dark-surface shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-text-primary font-display">Top Picks for You</h2>
              <p className="text-text-secondary mt-2">Handpicked items loved by our customers.</p>
            </div>
            <Link to="/shop" className="inline-flex items-center justify-center gap-1 rounded-full border border-gray-200 px-5 py-2 text-sm font-bold text-gray-700 hover:bg-brand hover:text-white hover:border-brand transition-colors">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

    </div>
  )
}