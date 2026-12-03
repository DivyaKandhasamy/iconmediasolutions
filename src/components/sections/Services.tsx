import { motion } from 'framer-motion'
import { Building2, Check, Heart, Megaphone, Printer, Speaker, type LucideIcon } from 'lucide-react'
import { SERVICES, type ServiceIcon } from '@/data/siteData'
import { Eyebrow, Reveal } from '../ui/Reveal'

const ICONS: Record<ServiceIcon, LucideIcon> = {
  heart: Heart,
  building: Building2,
  speaker: Speaker,
  printer: Printer,
  megaphone: Megaphone,
}

export function Services() {
  return (
    <section id="services" className="section-pad bg-sandstone/50">
      <div className="container-x">
        <Eyebrow>WHAT WE DO</Eyebrow>
        <Reveal>
          <h2 className="font-heading text-[clamp(32px,4.8vw,68px)] font-semibold leading-[1.04]">
            <span className="block">End-to-end event execution—</span>
            <span className="block text-muted">from blueprint to strike.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon]
            const span = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            const tabletSpan = i === SERVICES.length - 1 ? 'md:col-span-2' : ''
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-line bg-alabaster transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_24px_50px_-22px_rgba(24,23,21,0.3)] ${span} ${tabletSpan}`}
              >
                <div className="relative h-48 overflow-hidden bg-line sm:h-52">
                  <img src={s.image} alt={s.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-alabaster/92 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide backdrop-blur">
                    <Icon size={14} className="text-accent" /> {s.badge}
                  </span>
                  <span className="absolute bottom-3 left-5 font-heading text-5xl font-bold text-white/90 sm:left-auto sm:right-5">{s.number}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-heading text-[22px] font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.description}</p>
                  <h4 className="mb-3 mt-6 text-[11px] font-semibold tracking-[0.18em] text-accent">DELIVERABLES</h4>
                  <ul className="grid gap-2.5 border-t border-line pt-4">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-[14px]">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent"><Check size={12} strokeWidth={3} /></span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
