import { COMPANY, NAV_LINKS, whatsappUrl } from '@/data/siteData'
import { scrollToId } from '@/lib/lenis'

export function Footer() {
  return (
    <footer className="bg-obsidian px-5 pb-8 pt-16 text-white sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-serif text-2xl italic">I</span>
              <h3 className="font-heading text-sm font-bold leading-tight tracking-[0.08em]">ICON MEDIA<br /><span className="text-accent">SOLUTIONS</span></h3>
            </div>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-white/60">Ideas made visible.<br />Experiences made real.</p>
          </div>
          <div>
            <h4 className="mb-5 font-body text-[11px] font-semibold tracking-[0.2em] text-white/45">EXPLORE</h4>
            <ul className="grid gap-3 text-[15px]">
              {NAV_LINKS.map((l) => (
                <li key={l.id}><button onClick={() => scrollToId(l.id)} className="text-white/80 transition hover:text-accent">{l.label}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-5 font-body text-[11px] font-semibold tracking-[0.2em] text-white/45">CONTACT</h4>
            <ul className="grid gap-3 text-[15px] text-white/80">
              <li><a href={COMPANY.phoneHref} className="hover:text-accent">{COMPANY.phoneDisplay}</a></li>
              <li><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-accent">{COMPANY.email}</a></li>
              <li><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hover:text-accent">WhatsApp</a></li>
              <li className="text-white/55">{COMPANY.address[1]}</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:flex-wrap sm:justify-between">
          <span>© {COMPANY.year} {COMPANY.name}. All rights reserved.</span>
          <span>Salem · Tamil Nadu · India</span>
          <span>
            Developed with <span className="text-red-500">❤️</span> by{' '}
            <a href="https://www.linkedin.com/in/divya-kandhasamy/" target="_blank" rel="noreferrer" className="underline underline-offset-2 transition hover:text-white">
              Divya Kandhasamy
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
