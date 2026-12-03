import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa6'
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../config'

export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-[55] grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_-8px_rgba(37,211,102,.65)]">
      <FaWhatsapp className="h-7 w-7" />
    </motion.a>
  )
}
