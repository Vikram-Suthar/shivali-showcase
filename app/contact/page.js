'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, MessageCircle, Mail, Navigation, Instagram, Facebook, Star } from 'lucide-react'
import { siteConfig } from '../../config/site'
import Reveal from '../../components/site/Reveal'

function ContactPage() {
  return (
    <div className="relative min-h-screen">
      <section className="relative overflow-hidden py-20 md:py-28 hero-gradient">
        <div className="blob absolute -top-20 right-10 h-80 w-80 rounded-full bg-secondary/30" />
        <div className="blob absolute bottom-0 left-10 h-72 w-72 rounded-full bg-accent/20" style={{ animationDelay: '3s' }} />
        <div className="container relative z-10 text-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary backdrop-blur">
              <Phone className="h-3.5 w-3.5 text-secondary" /> Get in Touch
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-5xl font-bold leading-tight text-primary md:text-7xl">
              Visit <span className="gold-text italic">Shivali</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">We're always happy to hear from you — reservations, catering, or simply to say hello.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-5">
          {/* Details */}
          <div className="space-y-4 lg:col-span-2">
            {[
              { icon: MapPin, title: 'Address', lines: [`${siteConfig.address.line1}`, `${siteConfig.address.line2}`, `${siteConfig.address.city}, ${siteConfig.address.state}`], action: { href: siteConfig.mapDirections, label: 'Directions', icon: Navigation } },
              { icon: Phone, title: 'Phone', lines: [siteConfig.phoneDisplay], action: { href: `tel:${siteConfig.phone}`, label: 'Call Now', icon: Phone } },
              { icon: MessageCircle, title: 'WhatsApp', lines: [siteConfig.phoneDisplay], action: { href: `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`, label: 'Message Us', icon: MessageCircle } },
              { icon: Mail, title: 'Email', lines: [siteConfig.email], action: { href: `mailto:${siteConfig.email}`, label: 'Send Email', icon: Mail } },
            ].map((c, idx) => (
              <Reveal key={c.title} delay={idx * 0.08}>
                <motion.div whileHover={{ y: -4 }} className="flex items-start gap-4 rounded-3xl bg-card p-6 shadow-luxe ring-1 ring-secondary/10">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl gold-gradient shadow-gold"><c.icon className="h-5 w-5 text-primary" /></div>
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.title}</div>
                    <div className="mt-1 font-medium text-primary">
                      {c.lines.map((l, i) => <div key={i}>{l}</div>)}
                    </div>
                    <a href={c.action.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-primary">
                      <c.action.icon className="h-3.5 w-3.5" /> {c.action.label}
                    </a>
                  </div>
                </motion.div>
              </Reveal>
            ))}

            <Reveal delay={0.4}>
              <div className="rounded-3xl bg-card p-6 shadow-luxe ring-1 ring-secondary/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl gold-gradient shadow-gold"><Clock className="h-5 w-5 text-primary" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Opening Hours</div>
                    <div className="font-medium text-primary">Open Every Day</div>
                  </div>
                </div>
                <ul className="mt-4 divide-y divide-secondary/10 text-sm">
                  {siteConfig.hours.map(h => (
                    <li key={h.day} className="flex justify-between py-2">
                      <span className="text-muted-foreground">{h.day}</span>
                      <span className="font-medium text-primary">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="rounded-3xl maroon-gradient p-6 shadow-luxe">
                <div className="flex items-center gap-1 text-secondary">
                  {[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-secondary" />))}
                  <span className="ml-2 text-sm text-primary-foreground/80">{siteConfig.stats.rating} · {siteConfig.stats.reviews}+ reviews</span>
                </div>
                <div className="mt-3 font-serif text-xl font-semibold text-primary-foreground">Follow our journey</div>
                <div className="mt-4 flex items-center gap-3">
                  <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/40 text-secondary hover:bg-secondary hover:text-primary"><Instagram className="h-4 w-4" /></a>
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/40 text-secondary hover:bg-secondary hover:text-primary"><Facebook className="h-4 w-4" /></a>
                  <a href={siteConfig.googleReviewLink} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/40 text-secondary hover:bg-secondary hover:text-primary"><Star className="h-4 w-4" /></a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <div className="sticky top-24 overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-secondary/20">
              <iframe
                src={siteConfig.mapEmbed}
                title="Restaurant location map"
                width="100%"
                height="720"
                style={{ border: 0, minHeight: '600px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
