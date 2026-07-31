'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { siteConfig } from '../../config/site'
import Reveal from '../../components/site/Reveal'
import Lightbox from '../../components/site/Lightbox'

function GalleryPage() {
  const [lb, setLb] = useState(null)

  return (
    <div className="relative min-h-screen">
      <section className="relative overflow-hidden py-20 md:py-28 hero-gradient">
        <div className="blob absolute -top-20 left-10 h-72 w-72 rounded-full bg-accent/30" />
        <div className="blob absolute right-10 bottom-0 h-80 w-80 rounded-full bg-secondary/30" style={{ animationDelay: '3s' }} />
        <div className="container relative z-10 text-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary backdrop-blur">
              <Camera className="h-3.5 w-3.5 text-secondary" /> Moments
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-5xl font-bold leading-tight text-primary md:text-7xl">
              Our <span className="gold-text italic">Gallery</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">A visual journey through our plates, ambiance and everyday warmth.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [column-fill:_balance]">
            {siteConfig.gallery.map((src, idx) => (
              <motion.button
                key={src + idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (idx % 6) * 0.06, duration: 0.6 }}
                onClick={() => setLb(idx)}
                whileHover={{ scale: 1.02 }}
                className="group mb-4 block w-full overflow-hidden rounded-2xl shadow-luxe ring-1 ring-secondary/10 break-inside-avoid"
              >
                <div className="relative overflow-hidden">
                  <img src={src} alt="Gallery" className="w-full transition duration-700 group-hover:scale-110" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <Lightbox
          images={siteConfig.gallery}
          index={lb}
          onClose={() => setLb(null)}
          onPrev={() => setLb((v) => (v === 0 ? siteConfig.gallery.length - 1 : v - 1))}
          onNext={() => setLb((v) => (v === siteConfig.gallery.length - 1 ? 0 : v + 1))}
        />
      </section>
    </div>
  )
}

export default GalleryPage
