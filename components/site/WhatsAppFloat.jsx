'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../../config/site'

export default function WhatsAppFloat() {
  const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 group flex items-center gap-3"
    >
      <span className="hidden md:inline-flex rounded-full glass px-4 py-2 text-sm font-medium text-primary shadow-luxe group-hover:translate-x-1 transition">
        Chat with us
      </span>
      <span className="relative">
        <span className="absolute inset-0 animate-ping rounded-full bg-green-500/40" />
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)]">
          <MessageCircle className="h-6 w-6" />
        </span>
      </span>
    </motion.a>
  )
}
