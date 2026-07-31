'use client'

import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 30, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ eyebrow, title, subtitle, center = true }) {
  return (
    <Reveal className={center ? 'text-center' : ''}>
      {eyebrow && (
        <div className="mb-3 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.35em] text-secondary">
          <span className="h-px w-8 bg-secondary/50" />
          {eyebrow}
          <span className="h-px w-8 bg-secondary/50" />
        </div>
      )}
      <h2 className="font-serif text-4xl font-bold leading-tight text-primary md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">{subtitle}</p>
      )}
    </Reveal>
  )
}
