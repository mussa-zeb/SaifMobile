import { motion } from 'framer-motion'
import { ShieldCheck, HeartHandshake, MapPin, Award, CheckCircle2 } from 'lucide-react'
import StoreInterior from "../assets/store-interior.jpeg"

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-dark py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              More Than Just a Shop.
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              We are a family-run business in the heart of Bannu, dedicated to bringing you the best in mobile technology and premium fragrances since day one.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img 
                src={StoreInterior} 
                alt="Inside Saif Mobile" 
                className="rounded-3xl shadow-2xl w-full object-cover h-[400px] lg:h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
                <Award className="h-10 w-10 text-brand" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-lg">
                Saif Mobile started with a simple idea: provide our community with genuine, high-quality products at fair prices, backed by honest service. What began as a small counter has grown into a trusted destination for thousands of customers.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                We carefully handpick every smartphone, verify every IMEI, and test every fragrance. We don't just sell products; we build relationships.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-brand shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">100% Authentic</h4>
                    <p className="text-sm text-gray-500 mt-1">Verified products only.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <HeartHandshake className="h-6 w-6 text-brand shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-900">Customer First</h4>
                    <p className="text-sm text-gray-500 mt-1">Honest advice, always.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-dark py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-dark-border">
            <div>
              <p className="text-3xl sm:text-5xl font-black text-brand">8+</p>
              <p className="text-xs sm:text-sm font-bold text-white mt-2 uppercase tracking-wider">Years of Trust</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-black text-brand">10k+</p>
              <p className="text-xs sm:text-sm font-bold text-white mt-2 uppercase tracking-wider">Happy Customers</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-black text-brand">100%</p>
              <p className="text-xs sm:text-sm font-bold text-white mt-2 uppercase tracking-wider">Original Stock</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-black text-brand">5.0</p>
              <p className="text-xs sm:text-sm font-bold text-white mt-2 uppercase tracking-wider">Google Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}