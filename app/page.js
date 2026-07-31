'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  Phone, MessageCircle, MapPin, Clock, Star, ChevronDown, Utensils,
  Leaf, UtensilsCrossed, Flame, Users, IndianRupee, Sprout, Timer,
  Award, ArrowRight, Quote,
} from 'lucide-react'
import { siteConfig } from '../config/site'
import Reveal, { SectionHeader } from '../components/site/Reveal'
import Lightbox from '../components/site/Lightbox'

const iconMap = { Leaf, UtensilsCrossed, Flame, Users, IndianRupee, Sprout, Timer, Star }

function Counter({ to, suffix = '', duration = 2 }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (t) => {
            const p = Math.min((t - start) / (duration * 1000), 1)
            const eased = 1 - Math.pow(1 - p, 3)
            setN(Math.floor(eased * to))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      })
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [to, duration])
  return <span ref={ref}>{n.toLocaleString('en-IN')}{suffix}</span>
}

function Hero() {
  const [i, setI] = useState(0)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % siteConfig.heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="relative -mt-20 flex min-h-[100svh] items-center overflow-hidden pt-20 hero-gradient">
      {/* Blobs */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="blob absolute -top-32 -left-24 h-96 w-96 rounded-full bg-secondary/40" />
        <div className="blob absolute top-1/3 right-0 h-[28rem] w-[28rem] rounded-full bg-accent/30" style={{ animationDelay: '3s' }} />
        <div className="blob absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-primary/20" style={{ animationDelay: '6s' }} />
      </div>

      {/* Floating spice illustrations */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div className="float-slow absolute left-[6%] top-[22%] text-6xl opacity-20">✨</div>
        <div className="float-med absolute right-[10%] top-[15%] text-5xl opacity-25">🌿</div>
        <div className="float-slow absolute left-[12%] bottom-[18%] text-5xl opacity-20">⭐</div>
      </div>

      <div className="container relative z-10 grid gap-10 py-16 md:grid-cols-2 md:gap-14 md:py-24">
        {/* Text */}
        <motion.div style={{ y, opacity }} className="flex flex-col justify-center">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-primary backdrop-blur">
              <Award className="h-3.5 w-3.5 text-secondary" /> Since 2010 · Udaipur
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-serif text-5xl font-bold leading-[1.02] text-primary sm:text-6xl md:text-7xl">
              <span className="block">A Royal Feast</span>
              <span className="block">of <span className="gold-text italic">Indian Flavours</span></span>
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {siteConfig.tagline}. Experience authentic Gujarati thali, wood-fired Dal Baati, silky North Indian curries, crisp South Indian and Indo-Chinese — all under one warm, elegant roof.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank" rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full gold-gradient px-6 py-3.5 text-sm font-semibold text-primary shadow-gold transition"
              >
                <Utensils className="h-4 w-4" /> Book a Table
                <ArrowRight className="h-4 w-4 transition -translate-x-0 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/70 px-6 py-3.5 text-sm font-semibold text-primary backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Call Now
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/70 px-6 py-3.5 text-sm font-semibold text-primary backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </motion.a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-secondary/20 pt-6 max-w-xl">
              <div>
                <div className="flex items-center gap-1 text-secondary">
                  {[...Array(5)].map((_, i) => (<Star key={i} className="h-4 w-4 fill-secondary" />))}
                </div>
                <div className="mt-1 text-2xl font-bold font-serif text-primary"><Counter to={siteConfig.stats.rating * 10} />/50</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Google Rating</div>
              </div>
              <div>
                <div className="mt-1 text-2xl font-bold font-serif text-primary"><Counter to={siteConfig.stats.reviews} suffix="+" /></div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Reviews</div>
              </div>
              <div>
                <div className="mt-1 text-2xl font-bold font-serif text-primary"><Counter to={siteConfig.stats.dishes} suffix="+" /></div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Dishes</div>
              </div>
            </div>
          </Reveal>
        </motion.div>

        {/* Image stack */}
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] w-full max-w-md"
          >
            {/* Ornate frame */}
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-secondary via-accent to-primary opacity-40 blur-xl" />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-secondary/30">
              <AnimatePresence mode="wait">
                <motion.img
                  key={i}
                  src={siteConfig.heroImages[i]}
                  alt="Signature dish"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 1 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="absolute -left-6 top-8 flex items-center gap-2 rounded-full glass px-4 py-2.5 shadow-luxe"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient">
                <Leaf className="h-4 w-4 text-primary" />
              </span>
              <div className="leading-tight">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">100%</div>
                <div className="text-sm font-semibold text-primary">Pure Veg</div>
              </div>
            </motion.div>

            {/* Floating price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
              className="absolute -right-4 bottom-10 rounded-2xl glass px-4 py-3 shadow-luxe"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">For Two</div>
              <div className="text-lg font-bold font-serif text-primary">{siteConfig.stats.priceRange}</div>
            </motion.div>

            {/* Rotating dots for image switch */}
            <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
              {siteConfig.heroImages.map((_, idx) => (
                <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 bg-primary' : 'w-1.5 bg-primary/30'}`} aria-label={`Slide ${idx + 1}`} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="flex flex-col items-center gap-1 text-primary/70">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function About() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container grid gap-12 md:grid-cols-2 md:items-center">
        <div className="relative order-2 md:order-1">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-secondary/20">
              <img src={siteConfig.aboutImages[0]} alt="Restaurant interior" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="absolute -bottom-8 -right-4 hidden aspect-square w-48 overflow-hidden rounded-[1.5rem] shadow-luxe ring-4 ring-background md:block">
              <img src={siteConfig.aboutImages[1]} alt="Dining hall" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-secondary/30 blur-2xl" />
        </div>

        <div className="order-1 md:order-2">
          <SectionHeader center={false} eyebrow="Our Story" title={<>A Family Tradition of <span className="gold-text italic">Warm Hospitality</span></>} />
          <Reveal delay={0.15}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Shivali Restaurant &amp; Dining Hall was born from a simple belief — that a great meal is not just food, but memory in the making. Nestled at Chetak Circle in Madhuban, Udaipur, we serve authentic Gujarati thalis, wood-fired Dal Baati Churma, silky North Indian curries, crisp South Indian classics and beloved Indo-Chinese favourites.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every plate is 100% pure vegetarian, prepared with hand-ground masalas, farm-fresh vegetables and generations of love. Come as guests, leave as family.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Gujarati', 'Rajasthani', 'North Indian', 'South Indian', 'Chinese', 'Jain'].map((c) => (
                <span key={c} className="rounded-full border border-secondary/40 bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Highlights() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="container">
        <SectionHeader eyebrow="What Makes Us Special" title={<>The Shivali <span className="gold-text italic">Difference</span></>} subtitle="Eight promises we honour with every plate we serve." />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {siteConfig.highlights.map((h, idx) => {
            const Icon = iconMap[h.icon] || Star
            return (
              <Reveal key={h.title} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="group h-full rounded-3xl bg-card p-6 shadow-luxe ring-1 ring-secondary/10 transition hover:ring-secondary/40"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl gold-gradient shadow-gold transition group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-primary">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function FeaturedMenu() {
  return (
    <section className="relative py-24 md:py-28">
      {/* Subtle bg */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="container">
        <SectionHeader eyebrow="Signature Dishes" title={<>Featured from our <span className="gold-text italic">Kitchen</span></>} subtitle="A handpicked taste of what awaits you." />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.featured.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl bg-card shadow-luxe ring-1 ring-secondary/10 transition hover:ring-secondary/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-primary">{item.category}</span>
                  <span className="absolute right-4 top-4 rounded-full gold-gradient px-3 py-1 text-xs font-bold text-primary shadow-gold">{item.price}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-semibold text-primary">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 flex justify-center">
            <Link href="/menu" className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/70 px-6 py-3 text-sm font-semibold text-primary backdrop-blur transition hover:bg-primary hover:text-primary-foreground">
              View Full Menu <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function GalleryPreview() {
  const [lbIndex, setLbIndex] = useState(null)
  const imgs = siteConfig.gallery.slice(0, 8)
  return (
    <section className="relative py-24 md:py-28">
      <div className="container">
        <SectionHeader eyebrow="Gallery" title={<>A Feast for <span className="gold-text italic">the Eyes</span></>} subtitle="Moments, plates and warmth from our dining hall." />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {imgs.map((src, idx) => (
            <Reveal key={src + idx} delay={idx * 0.05}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => setLbIndex(idx)}
                className={`group relative block overflow-hidden rounded-2xl shadow-luxe ring-1 ring-secondary/10 ${idx % 5 === 0 ? 'aspect-[3/4]' : idx % 3 === 0 ? 'aspect-square' : 'aspect-[4/3]'}`}
              >
                <motion.img src={src} alt="Gallery" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 transition group-hover:opacity-100" />
              </motion.button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 flex justify-center">
            <Link href="/gallery" className="group inline-flex items-center gap-2 rounded-full gold-gradient px-6 py-3 text-sm font-semibold text-primary shadow-gold">
              Explore Full Gallery <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>

      <Lightbox
        images={imgs}
        index={lbIndex}
        onClose={() => setLbIndex(null)}
        onPrev={() => setLbIndex((v) => (v === 0 ? imgs.length - 1 : v - 1))}
        onNext={() => setLbIndex((v) => (v === imgs.length - 1 ? 0 : v + 1))}
      />
    </section>
  )
}

function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div className="container">
        <SectionHeader eyebrow="Guest Reviews" title={<>Loved by <span className="gold-text italic">Thousands</span></>} subtitle={`Rated ${siteConfig.stats.rating}★ with ${siteConfig.stats.reviews}+ Google reviews.`} />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.testimonials.slice(0, 3).map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative h-full rounded-3xl bg-card p-6 shadow-luxe ring-1 ring-secondary/10"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-secondary/30" />
                <div className="flex items-center gap-1 text-secondary">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-secondary" />)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/85">“{t.text}”</p>
                <div className="mt-6 flex items-center gap-3 border-t border-secondary/15 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient font-serif text-sm font-bold text-primary">{t.initial}</div>
                  <div>
                    <div className="text-sm font-semibold text-primary">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.city}</div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function LocationPreview() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeader center={false} eyebrow="Find Us" title={<>Right at <span className="gold-text italic">Chetak Circle</span></>} />
            <Reveal delay={0.15}>
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full gold-gradient shadow-gold"><MapPin className="h-5 w-5 text-primary" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Address</div>
                    <div className="font-medium text-primary">{siteConfig.address.line1}, {siteConfig.address.line2}<br/>{siteConfig.address.city}, {siteConfig.address.state}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full gold-gradient shadow-gold"><Phone className="h-5 w-5 text-primary" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Phone</div>
                    <a href={`tel:${siteConfig.phone}`} className="font-medium text-primary">{siteConfig.phoneDisplay}</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full gold-gradient shadow-gold"><Clock className="h-5 w-5 text-primary" /></div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Hours</div>
                    <div className="font-medium text-primary">{siteConfig.hoursShort}</div>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={siteConfig.mapDirections} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full gold-gradient px-5 py-3 text-sm font-semibold text-primary shadow-gold">Get Directions <ArrowRight className="h-4 w-4" /></a>
                <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white/70 px-5 py-3 text-sm font-semibold text-primary"><Phone className="h-4 w-4" /> Call</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="relative overflow-hidden rounded-[2rem] shadow-luxe ring-1 ring-secondary/20">
              <iframe
                src={siteConfig.mapEmbed}
                title="Location map"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] maroon-gradient p-10 text-center shadow-luxe md:p-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[80%] -translate-x-1/2 rounded-[50%] bg-secondary/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-60 w-60 rounded-full bg-accent/30 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-secondary">
                <span className="h-px w-8 bg-secondary/50" /> Visit Today <span className="h-px w-8 bg-secondary/50" />
              </div>
              <h2 className="font-serif text-4xl font-bold text-primary-foreground md:text-6xl">
                Your Table is <span className="gold-text italic">Ready</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-primary-foreground/70">
                Whether it's a family dinner, a quick lunch or a celebration — we'd love to host you.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full gold-gradient px-6 py-3.5 text-sm font-semibold text-primary shadow-gold"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
                <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-primary-foreground ring-1 ring-white/20 backdrop-blur transition hover:bg-white/20"><Phone className="h-4 w-4" /> Call {siteConfig.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <Hero />
      <About />
      <Highlights />
      <FeaturedMenu />
      <GalleryPreview />
      <Testimonials />
      <LocationPreview />
      <CTA />
    </>
  )
}

export default App
