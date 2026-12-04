import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { HERO_FRAMES, HERO_STAGES } from '@/data/siteData'
import { scrollToId, scrollToY } from '@/lib/lenis'
import { ResponsiveImage } from '../ui/ResponsiveImage'

gsap.registerPlugin(ScrollTrigger)

/**
 * 300vh scroll container with a sticky 100vh viewport.
 * One scrubbed GSAP timeline (length 100 = 100% scroll):
 *   0–35 entrance · 35–70 aisle · 70–100 stage
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [stage, setStage] = useState(0)
  const lastStage = useRef(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      const build = (z1: number, z2: number, z3: number) => {
        const q = gsap.utils.selector(root)
        const [f1, f2, f3] = q('[data-frame]')
        const [c1, c2, c3] = q('[data-copy]')
        gsap.set([f2, f3], { opacity: 0 })
        gsap.set(f1, { opacity: 1 })
        gsap.set([c2, c3], { autoAlpha: 0, y: 40 })
        gsap.set(c1, { autoAlpha: 1, y: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress
              const s = p < 0.35 ? 0 : p < 0.7 ? 1 : 2
              if (s !== lastStage.current) {
                lastStage.current = s
                setStage(s)
              }
              gsap.set(q('[data-progress]'), { scaleY: p })
            },
          },
        })

        // Beat 1 — exterior entrance
        tl.fromTo(f1, { scale: 1 }, { scale: z1, duration: 38 }, 0)
        tl.to(c1, { autoAlpha: 0, y: -40, duration: 6, ease: 'power2.in' }, 28)
        // Beat 2 — crossfade into aisle
        tl.to(f2, { opacity: 1, duration: 8 }, 30)
        tl.fromTo(f2, { scale: 1 }, { scale: z2, duration: 43 }, 30)
        tl.set(f1, { opacity: 0 }, 38.5)
        tl.fromTo(c2, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 6, ease: 'power2.out' }, 38)
        tl.to(c2, { autoAlpha: 0, y: -40, duration: 5, ease: 'power2.in' }, 64)
        // Beat 3 — crossfade into mandapam / stage
        tl.to(f3, { opacity: 1, duration: 8 }, 65)
        tl.fromTo(f3, { scale: 1 }, { scale: z3, duration: 35 }, 65)
        tl.set(f2, { opacity: 0 }, 73.5)
        tl.fromTo(c3, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 10, ease: 'power2.out' }, 74)
        tl.to({}, { duration: 1 }, 99) // pad to exactly 100
      }
      // smaller zoom on phones so subjects stay framed
      mm.add('(min-width: 768px)', () => build(1.3, 1.3, 1.2))
      mm.add('(max-width: 767px)', () => build(1.14, 1.14, 1.1))
    }, root)
    return () => ctx.revert()
  }, [])

  const jumpTo = (i: number) => {
    const top = (root.current?.offsetTop ?? 0)
    const total = (root.current?.offsetHeight ?? 0) - window.innerHeight
    scrollToY(top + total * [0.02, 0.4, 0.78][i])
  }

  return (
    <section ref={root} className="relative h-[300vh]" aria-label="Introduction">
      <div className="sticky top-0 h-screen h-dvh overflow-hidden bg-obsidian text-white">
        {HERO_FRAMES.map((f, i) => (
          <ResponsiveImage
            key={f.label}
            data-frame
            source={f.source}
            alt={f.alt}
            priority={i === 0}
            className={`absolute inset-0 z-0 h-full w-full transform-gpu object-cover will-change-transform ${i === 0 ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-obsidian/60 via-obsidian/15 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-black/55" />

        {/* Copy */}
        <div className="pointer-events-none absolute inset-0 z-20 px-5 sm:px-8 lg:px-14">
          <div className="relative mx-auto h-full max-w-[1480px]">
            <div data-copy className="absolute left-0 top-1/2 w-full max-w-[980px] -translate-y-1/2 pr-12 md:pr-24 lg:pr-0">
              <Kicker>WHERE MOMENTS TAKE SHAPE</Kicker>
              <h1 className="font-heading text-[clamp(44px,7vw,100px)] font-medium leading-[0.98]">
                Step inside the celebration.
              </h1>
              <p className="mt-8 flex items-center gap-3 text-sm font-medium tracking-wide text-white/85">
                <span className="inline-block h-9 w-px animate-pulse bg-white/60" />
                Scroll to walk in <span aria-hidden="true">↓</span>
              </p>
            </div>

            <div data-copy className="absolute left-0 top-1/2 w-full max-w-[980px] -translate-y-1/2 pr-12 md:pr-24 lg:pr-0">
              <Kicker>PLANNED UNDER ONE ROOF</Kicker>
              <h2 className="font-heading text-[clamp(32px,5vw,72px)] font-medium leading-[1.05]">
                Every entrance, aisle, and spotlight—planned under one roof.
              </h2>
            </div>

            <div data-copy className="pointer-events-auto absolute left-0 top-1/2 w-full max-w-[980px] -translate-y-1/2 pr-12 md:pr-24 lg:pr-0">
              <Kicker>PRODUCT PROMOTIONS</Kicker>
              <h2 className="font-heading text-[clamp(34px,5vw,76px)] font-medium leading-[1]">
                Put your product in the spotlight.
              </h2>
              <p className="mt-6 max-w-[620px] text-[clamp(15px,1.4vw,19px)] leading-relaxed text-white/85">
                From launch displays to hands-on showcases, we create promotional experiences that draw visitors in and make your product memorable.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollToId('contact')}
                  className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-[0_12px_28px_rgba(130,63,29,0.35)]"
                >
                  Book an Event <ArrowUpRight size={17} />
                </button>
                <button
                  onClick={() => scrollToId('work')}
                  className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  Explore Our Work <ArrowUpRight size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical scroll-stage indicator */}
        <div className="absolute right-5 top-24 z-20 flex items-stretch gap-4 sm:right-8 md:top-1/2 md:-translate-y-1/2 lg:right-14">
          <div className="relative hidden w-px bg-white/25 md:block">
            <span data-progress className="absolute inset-0 origin-top scale-y-0 bg-accent" />
          </div>
          <ol className="flex flex-col gap-3 md:gap-6">
            {HERO_STAGES.map((s, i) => (
              <li key={s.number}>
                <button
                  onClick={() => jumpTo(i)}
                  aria-current={stage === i}
                  className={`flex items-center gap-3 text-right text-[11px] font-semibold tracking-[0.16em] transition-all duration-500 ${
                    stage === i ? 'text-white' : 'text-white/45 hover:text-white/80'
                  }`}
                >
                  <span className={`hidden transition-all duration-500 sm:inline ${stage === i ? 'opacity-100' : 'opacity-0 -translate-x-2'}`}>
                    {s.label.toUpperCase()}
                  </span>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-500 ${stage === i ? 'border-accent bg-accent text-white' : 'border-white/30'}`}>
                    {s.number}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Kicker({ children }: { children: string }) {
  return (
    <p className="relative mb-6 pl-11 text-[11px] font-semibold tracking-[0.2em]">
      <span className="absolute left-0 top-1/2 h-px w-7 bg-accent" />
      {children}
    </p>
  )
}
