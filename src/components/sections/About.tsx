import { motion, useScroll, useTransform } from 'framer-motion'
import { Globe, Hammer, Printer, Speaker, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { ABOUT } from '@/data/siteData'
import { Eyebrow, FadeUp, Reveal } from '../ui/Reveal'

const ICONS: Record<'build' | 'speaker' | 'printer' | 'globe', LucideIcon> = {
  build: Hammer,
  speaker: Speaker,
  printer: Printer,
  globe: Globe,
}

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const ySmall = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])
  const [main, small, wide] = ABOUT.collage

  return (
    <section id="about" className="section-pad">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* Collage */}
        <div>
          <div ref={ref} className="relative mx-auto grid max-w-[560px] grid-cols-5 grid-rows-6 gap-3 sm:gap-4 lg:max-w-none">
            <div className="relative col-span-3 row-span-4 aspect-[4/5] overflow-hidden rounded-2xl bg-sandstone">
              <motion.img src={main} alt="Illuminated wedding mandapam by Icon Media Solutions" loading="lazy" style={{ y: yMain }} className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover will-change-transform" />
            </div>
            <div className="relative col-span-2 row-span-3 aspect-[4/5] overflow-hidden rounded-2xl bg-sandstone">
              <motion.img src={small} alt="Corporate launch stage" loading="lazy" style={{ y: ySmall }} className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover will-change-transform" />
            </div>
            <div className="relative col-span-2 row-span-3 aspect-[4/3] overflow-hidden rounded-2xl bg-sandstone">
              <img src={wide} alt="Decorated event aisle" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="col-span-3 row-span-2 flex items-center gap-4 rounded-2xl border-l-4 border-accent bg-sandstone p-5">
              <strong className="font-heading text-4xl font-semibold leading-none sm:text-5xl">15<span className="text-accent">+</span></strong>
              <p className="text-xs leading-snug text-muted sm:text-sm">
                <b className="block text-ink">{ABOUT.badge}</b>
                {ABOUT.badgeSub}
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div>
          <Eyebrow>{ABOUT.eyebrow}</Eyebrow>
          <Reveal>
            <h2 className="font-heading text-[clamp(32px,4.6vw,64px)] font-semibold leading-[1.04]">{ABOUT.headline}</h2>
          </Reveal>
          <FadeUp delay={0.1}>
            <p className="mt-7 max-w-[640px] text-[17px] leading-[1.75] text-muted">{ABOUT.overview}</p>
          </FadeUp>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {ABOUT.pillars.map((p, i) => {
              const Icon = ICONS[p.icon]
              return (
                <FadeUp key={p.title} delay={0.05 * i}>
                  <div className="h-full rounded-2xl border border-line bg-alabaster p-5 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-accent">
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/12 text-accent"><Icon size={19} /></span>
                    <h3 className="font-heading text-[17px] font-semibold">{p.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </FadeUp>
              )
            })}
          </div>

          <FadeUp delay={0.1}>
            <div className="mt-7 rounded-2xl border-l-4 border-accent bg-sandstone p-6 sm:p-8">
              <h3 className="mb-5 text-[11px] font-semibold tracking-[0.18em] text-accent">{ABOUT.processHeading.toUpperCase()}</h3>
              <ol className="grid gap-5 sm:grid-cols-3">
                {ABOUT.process.map((s) => (
                  <li key={s.step}>
                    <span className="font-heading text-2xl font-semibold text-accent">{s.step}</span>
                    <h4 className="mt-1 font-heading text-[16px] font-semibold">{s.title}</h4>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
