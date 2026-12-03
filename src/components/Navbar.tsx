import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { COMPANY, NAV_LINKS } from '@/data/siteData'
import { lockScroll, scrollToId, scrollToY, unlockScroll } from '@/lib/lenis'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) lockScroll()
    else unlockScroll()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const close = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    // wait for scroll lock release before scrolling
    setTimeout(() => scrollToId(id), 60)
  }

  const light = scrolled || open
  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ease-out-expo ${
        light
          ? 'h-[68px] border-b border-line bg-alabaster/90 text-ink backdrop-blur-xl'
          : 'h-20 text-white'
      }`}
    >
      <div className="mx-auto grid h-full max-w-[1480px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-14">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); setOpen(false); scrollToY(0) }}
          className="flex w-max items-center gap-2.5 font-heading text-[11px] font-bold leading-tight tracking-[0.08em]"
          aria-label={`${COMPANY.name} home`}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent font-serif text-xl italic text-white">I</span>
          <span>ICON MEDIA <b className="block text-accent">SOLUTIONS</b></span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className="group relative text-[13px] font-medium">
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          <button
            onClick={() => go('contact')}
            className={`hidden items-center gap-2 rounded-full px-5 py-3 text-[13px] font-semibold transition hover:-translate-y-0.5 sm:inline-flex ${
              light ? 'bg-ink text-white hover:bg-accent' : 'border border-white/30 bg-white/10 backdrop-blur hover:bg-white/20'
            }`}
          >
            Book an Event <ArrowUpRight size={16} />
          </button>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 top-[68px] z-[-1] bg-obsidian/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              aria-label="Mobile"
              className="absolute right-0 top-[68px] flex h-[calc(100dvh-68px)] w-full max-w-md flex-col justify-between bg-alabaster p-6 text-ink shadow-2xl sm:p-8 lg:hidden"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul>
                {NAV_LINKS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}
                    className="border-b border-line"
                  >
                    <button onClick={() => go(l.id)} className="flex w-full items-baseline gap-4 py-5 text-left font-heading text-3xl font-semibold tracking-tight">
                      <span className="font-body text-xs font-medium text-accent">0{i + 1}</span>
                      {l.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="space-y-4">
                <button onClick={() => go('contact')} className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white">
                  Book an Event <ArrowUpRight size={16} />
                </button>
                <div className="text-center text-xs text-muted">
                  <a href={COMPANY.phoneHref} className="block">{COMPANY.phoneDisplay}</a>
                  <a href={`mailto:${COMPANY.email}`} className="block break-all">{COMPANY.email}</a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
