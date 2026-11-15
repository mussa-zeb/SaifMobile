import { motion } from 'framer-motion'
import { MessageCircle, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'
import { WHATSAPP_NUMBER } from '../config'

export default function Contact() {
  return (
    <div className="bg-base min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-border py-16 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight">Get in Touch</h1>
          <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
            Have a question about a product or need help? We're just a message or a visit away.
          </p>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            
            {/* Contact Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              {WHATSAPP_NUMBER && (
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="group block bg-white p-6 rounded-2xl border border-border shadow-sm hover:shadow-md hover:border-brand/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <MessageCircle className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-bold text-text-primary text-xl">WhatsApp</h3>
                      <p className="text-sm text-text-secondary mt-1">Fastest way to reach us.</p>
                    </div>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-brand opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              )}

              <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Phone className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-xl">Call Us</h3>
                    <p className="text-sm text-text-secondary mt-1">+92 311 870 4231</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <Clock className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-xl">Store Hours</h3>
                    <p className="text-sm text-text-secondary mt-1">Mon – Sat: 8:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <MapPin className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary text-xl">Location</h3>
                    <p className="text-sm text-text-secondary mt-1">Main Bazar, Bannu, KPK</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3 bg-white p-2 rounded-2xl border border-border shadow-sm overflow-hidden h-[400px] lg:h-auto relative"
            >
              <iframe 
                src="https://maps.google.com/maps?q=Saif%20Mobiles%20Bannu&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Saif Mobile Location"
                className="absolute inset-0 rounded-xl"
              ></iframe>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  )
}