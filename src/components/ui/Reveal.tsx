import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Masked text reveal: content slides up (translateY) + fades in from behind a clip. */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  // The OUTER (unclipped) element is observed; the inner one is driven via variants.
  return (
    <motion.div
      className={`overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      <motion.div
        variants={{
          hidden: { y: '110%', opacity: 0 },
          show: { y: '0%', opacity: 1, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Fade + lift for blocks (cards, paragraphs). */
export function FadeUp({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <Reveal className="mb-5">
      <p className={`flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] ${light ? 'text-white' : 'text-accent'}`}>
        <span className="h-px w-7 bg-accent" />
        {children}
      </p>
    </Reveal>
  )
}
