import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ALL_TAB_PER_CATEGORY, GALLERY, WORK_CATEGORIES, type GalleryItem } from '@/data/siteData'
import { lockScroll, unlockScroll } from '@/lib/lenis'
import { Eyebrow, FadeUp, Reveal } from '../ui/Reveal'

function itemsFor(filter: (typeof WORK_CATEGORIES)[number]): GalleryItem[] {
  if (filter !== 'All') return GALLERY.filter((g) => g.category === filter)
  // interleave categories so the "All" tab feels mixed
  const groups = WORK_CATEGORIES.slice(1).map((c) => GALLERY.filter((g) => g.category === c).slice(0, ALL_TAB_PER_CATEGORY))
  return Array.from({ length: ALL_TAB_PER_CATEGORY }, (_, i) => groups.map((g) => g[i]).filter(Boolean)).flat()
}

export function Work() {
  const [filter, setFilter] = useState<(typeof WORK_CATEGORIES)[number]>('All')
  const [lightbox, setLightbox] = useState<number | null>(null)
  const items = useMemo(() => itemsFor(filter), [filter])

  return (
    <section id="work" className="section-pad bg-alabaster">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <Eyebrow>OUR GALLERY</Eyebrow>
            <Reveal>
              <h2 className="font-heading text-[clamp(34px,5vw,72px)] font-semibold leading-[1.02]">
                <span className="block">Real stages,</span>
                <span className="block">real scale.</span>
              </h2>
            </Reveal>
          </div>
          <FadeUp delay={0.1}>
            <p className="max-w-md text-[16px] leading-relaxed text-muted">
              A look at recent work across weddings, launches, print and event tech. Tap any photo to view it full size.
            </p>
          </FadeUp>
        </div>

        <div role="tablist" aria-label="Filter gallery" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none]">
          {WORK_CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => setFilter(c)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${filter === c ? 'text-white' : 'text-muted hover:text-ink'}`}
            >
              {filter === c && <motion.span layoutId="work-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        {/* Masonry gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5"
          >
            {items.map((g, i) => (
              <motion.button
                key={g.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightbox(i)}
                aria-label={`View ${g.title}`}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-sandstone text-left transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent hover:shadow-[0_24px_50px_-22px_rgba(24,23,21,0.35)] lg:mb-5"
              >
                <img src={g.image} alt={g.title} loading="lazy" className="block h-auto w-full transition-transform duration-[900ms] ease-out-expo group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 opacity-0 translate-y-2 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="text-white">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-white/75">{g.category.toUpperCase()}</p>
                    <p className="font-heading text-[15px] font-semibold">{g.title}</p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white"><Expand size={16} /></span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <Lightbox items={items} index={lightbox} setIndex={setLightbox} />
    </section>
  )
}

function Lightbox({ items, index, setIndex }: { items: GalleryItem[]; index: number | null; setIndex: (i: number | null) => void }) {
  const open = index !== null
  const prev = useCallback(() => setIndex(index === null ? null : (index - 1 + items.length) % items.length), [index, items.length, setIndex])
  const next = useCallback(() => setIndex(index === null ? null : (index + 1) % items.length), [index, items.length, setIndex])

  useEffect(() => {
    if (!open) return
    lockScroll()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); unlockScroll() }
  }, [open, prev, next, setIndex])

  const item = index !== null ? items[index] : null
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[80] flex flex-col bg-obsidian/95 backdrop-blur-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setIndex(null)}
        >
          <div className="flex items-center justify-between p-4 text-white sm:p-6" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-accent">{item.category.toUpperCase()}</p>
              <p className="font-heading text-lg font-semibold">{item.title}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-white/60">{(index ?? 0) + 1} / {items.length}</span>
              <button autoFocus onClick={() => setIndex(null)} aria-label="Close" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent"><X size={20} /></button>
            </div>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="wait">
              <motion.img
                key={item.id}
                src={item.image}
                alt={item.title}
                loading="lazy"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </AnimatePresence>
            <button onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous photo" className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent sm:left-6"><ChevronLeft size={22} /></button>
            <button onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next photo" className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent sm:right-6"><ChevronRight size={22} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
