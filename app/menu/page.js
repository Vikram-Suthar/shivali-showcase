'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import { siteConfig } from '../../config/site'
import Reveal, { SectionHeader } from '../../components/site/Reveal'

function MenuPage() {
  const [active, setActive] = useState('all')

  const items = useMemo(() => {
    if (active === 'all') return siteConfig.menuCategories.flatMap(c => c.items.map(i => ({ ...i, cat: c.name })))
    const cat = siteConfig.menuCategories.find(c => c.id === active)
    return cat ? cat.items.map(i => ({ ...i, cat: cat.name })) : []
  }, [active])

  const tabs = [{ id: 'all', name: 'All' }, ...siteConfig.menuCategories.map(c => ({ id: c.id, name: c.name }))]

  return (
    <div className="relative min-h-screen">
      {/* header hero */}
      <section className="relative overflow-hidden py-20 md:py-28 hero-gradient">
        <div className="blob absolute -top-20 left-10 h-72 w-72 rounded-full bg-secondary/30" />
        <div className="blob absolute right-10 bottom-0 h-80 w-80 rounded-full bg-accent/20" style={{ animationDelay: '4s' }} />

        <div className="container relative z-10 text-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-white/50 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-primary backdrop-blur">
              <UtensilsCrossed className="h-3.5 w-3.5 text-secondary" /> Our Kitchen
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-5xl font-bold leading-tight text-primary md:text-7xl">
              The <span className="gold-text italic">Menu</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Authentic Indian flavours across {siteConfig.menuCategories.length} beloved categories — all 100% pure vegetarian.</p>
          </Reveal>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-16 z-30 border-y border-secondary/10 bg-background/85 backdrop-blur-lg">
        <div className="container">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {tabs.map(t => (
              <motion.button
                key={t.id}
                onClick={() => setActive(t.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${active === t.id ? 'text-primary-foreground' : 'text-foreground/70 hover:text-primary'}`}
              >
                {active === t.id && (
                  <motion.span layoutId="menu-pill" className="absolute inset-0 -z-10 rounded-full maroon-gradient shadow-luxe" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                {t.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Items */}
      <section className="py-16 md:py-24">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((item, idx) => (
                <motion.article
                  key={item.name + idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (idx % 9) * 0.06 }}
                  whileHover={{ y: -8 }}
                  className="group overflow-hidden rounded-3xl bg-card shadow-luxe ring-1 ring-secondary/10 transition hover:ring-secondary/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <motion.img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-primary">{item.cat}</span>
                    <span className="absolute right-4 top-4 rounded-full gold-gradient px-3 py-1 text-xs font-bold text-primary shadow-gold">{item.price}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-semibold text-primary">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}

export default MenuPage
