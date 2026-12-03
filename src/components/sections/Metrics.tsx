import { METRICS } from '@/data/siteData'
import { Counter } from '../ui/Counter'
import { FadeUp } from '../ui/Reveal'

export function Metrics() {
  return (
    <section className="section-pad !py-14 md:!py-20" aria-label="Company metrics">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {METRICS.map((m, i) => (
          <FadeUp key={m.label} delay={i * 0.08} className="border-l border-line pl-5 md:pl-7">
            <strong className="block font-heading text-[clamp(38px,5vw,68px)] font-semibold leading-none tracking-tight text-ink">
              <Counter target={m.value} suffix={m.suffix} />
            </strong>
            <span className="mt-3 block max-w-[220px] text-sm leading-snug text-muted">{m.label}</span>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
