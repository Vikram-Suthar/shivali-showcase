'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { cn } from '../../lib/utils'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.4 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left gold-gradient"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-500',
          scrolled ? 'py-2' : 'py-4'
        )}
      >
        <div className="container">
          <div
            className={cn(
              'flex items-center justify-between rounded-full px-4 py-2.5 md:px-6 md:py-3 transition-all duration-500',
              scrolled ? 'glass shadow-luxe' : 'bg-transparent'
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 260 }}
                className="relative flex h-10 w-10 items-center justify-center rounded-full gold-gradient shadow-gold"
              >
                <span className="font-serif text-xl font-bold text-primary">S</span>
                <span className="absolute inset-0 rounded-full ring-2 ring-secondary/40" />
              </motion.div>
              <div className="leading-tight">
                <div className="font-serif text-lg font-bold text-primary">{siteConfig.shortName}</div>
                <div className="hidden text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:block">Restaurant &amp; Dining</div>
              </div>
            </Link>

            {/* Desktop links */}
            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => {
                const active = pathname === l.href
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="relative rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition hover:text-primary"
                  >
                    <span className="relative z-10">{l.label}</span>
                    {active && (
                      <motion.span
                        layoutId="navbar-active"
                        className="absolute inset-0 -z-0 rounded-full bg-primary/8"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* CTAs */}
            <div className="hidden items-center gap-2 md:flex">
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/60 px-4 py-2 text-sm font-medium text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full gold-gradient px-4 py-2 text-sm font-semibold text-primary shadow-gold transition hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" /> Book Table
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-2 rounded-3xl glass p-3 md:hidden shadow-luxe"
              >
                <nav className="flex flex-col">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={cn(
                        'rounded-2xl px-4 py-3 text-sm font-medium transition',
                        pathname === l.href ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/8'
                      )}
                    >
                      {l.label}
                    </Link>
                  ))}
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-primary/20 px-4 py-3 text-sm font-medium text-primary">
                      <Phone className="h-4 w-4" /> Call
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl gold-gradient px-4 py-3 text-sm font-semibold text-primary shadow-gold"
                    >
                      <MessageCircle className="h-4 w-4" /> Book
                    </a>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Spacer */}
      <div className="h-20" />
    </>
  )
}
