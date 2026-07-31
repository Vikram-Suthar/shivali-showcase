'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Star, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { siteConfig } from '../../config/site'

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-primary text-primary-foreground">
      {/* Decorative gold arc */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-secondary/20 to-transparent blur-2xl" />

      <div className="container relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full gold-gradient shadow-gold">
                <span className="font-serif text-2xl font-bold text-primary">S</span>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold">{siteConfig.name}</div>
                <div className="text-xs uppercase tracking-[0.3em] text-secondary">{siteConfig.tagline}</div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm text-primary-foreground/75 leading-relaxed">{siteConfig.description}</p>

            <div className="mt-6 flex items-center gap-1.5 text-secondary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-secondary" />
              ))}
              <span className="ml-2 text-sm text-primary-foreground/80">
                {siteConfig.stats.rating} · {siteConfig.stats.reviews}+ Google reviews
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-secondary">Visit Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-secondary mt-0.5" /> <span>{siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city}, {siteConfig.address.state}</span></li>
              <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-secondary mt-0.5" /> <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a></li>
              <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-secondary mt-0.5" /> <span>{siteConfig.hoursShort}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-secondary">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li><Link className="hover:text-secondary" href="/">Home</Link></li>
              <li><Link className="hover:text-secondary" href="/menu">Menu</Link></li>
              <li><Link className="hover:text-secondary" href="/gallery">Gallery</Link></li>
              <li><Link className="hover:text-secondary" href="/contact">Contact</Link></li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <motion.a whileHover={{ y: -3 }} href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/30 text-secondary hover:bg-secondary hover:text-primary"><Instagram className="h-4 w-4" /></motion.a>
              <motion.a whileHover={{ y: -3 }} href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/30 text-secondary hover:bg-secondary hover:text-primary"><Facebook className="h-4 w-4" /></motion.a>
              <motion.a whileHover={{ y: -3 }} href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/30 text-secondary hover:bg-secondary hover:text-primary"><MessageCircle className="h-4 w-4" /></motion.a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-secondary/15 pt-6 text-xs text-primary-foreground/60 md:flex-row">
          <div>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
          <div>Crafted with ♥ in Udaipur</div>
        </div>
      </div>
    </footer>
  )
}
