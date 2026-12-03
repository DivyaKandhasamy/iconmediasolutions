import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone, Plus, Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { COMPANY, INQUIRY_TYPES, whatsappUrl } from '@/data/siteData'
import { validateInquiry, type InquiryErrors, type InquiryValues } from '@/lib/inquiry'
import { WhatsappIcon } from '../ui/Icons'
import { Eyebrow, FadeUp, Reveal } from '../ui/Reveal'

const empty: InquiryValues = { types: [], name: '', phone: '', email: '', date: '', city: '', brief: '' }

export function Contact() {
  const [values, setValues] = useState<InquiryValues>(empty)
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [status, setStatus] = useState<'idle' | 'done'>('idle')

  const set = <K extends keyof InquiryValues>(k: K, v: InquiryValues[K]) => {
    setValues((s) => ({ ...s, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const toggle = (t: string) => set('types', values.types.includes(t) ? values.types.filter((x) => x !== t) : [...values.types, t])

  const waMessage = [
    '*New Event Inquiry — Icon Media Solutions*',
    '',
    `*Name:* ${values.name}`,
    `*Phone:* ${values.phone}`,
    values.email ? `*Email:* ${values.email}` : null,
    values.types.length > 0 ? `*Services:* ${values.types.join(', ')}` : null,
    values.date ? `*Event Date:* ${values.date}` : null,
    values.city ? `*City / Venue:* ${values.city}` : null,
    values.brief ? `*Details:* ${values.brief}` : null,
  ].filter((line): line is string => line !== null).join('\n')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validateInquiry(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }

    window.open(whatsappUrl(waMessage), '_blank', 'noopener,noreferrer')
    setStatus('done')
  }

  const reset = () => { setValues(empty); setErrors({}); setStatus('idle') }

  return (
    <section id="contact" className="section-pad">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>PLAN WITH OUR TEAM</Eyebrow>
          <Reveal>
            <h2 className="font-heading text-[clamp(34px,5vw,70px)] font-semibold leading-[1.02]">
              <span className="block">Tell us about</span>
              <span className="block">your event.</span>
            </h2>
          </Reveal>
          <FadeUp delay={0.1}>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
              Share your date, venue or city, and what you're envisioning—we'll help map out the concept, timeline, and estimate.
            </p>
            <ul className="mt-10 grid gap-6">
              <Info icon={MapPin} label="VISIT THE STUDIO"><p>{COMPANY.address[0]}<br />{COMPANY.address[1]}</p></Info>
              <Info icon={Phone} label="CALL"><a href={COMPANY.phoneHref} className="hover:text-accent">{COMPANY.phoneDisplay}</a></Info>
              <Info icon={Mail} label="WRITE"><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-accent">{COMPANY.email}</a></Info>
              <Info icon={Clock} label="WORKING HOURS"><p>{COMPANY.hours}</p></Info>
            </ul>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-whatsapp px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(37,211,102,0.4)]"
            >
              <WhatsappIcon className="h-5 w-5" /> Direct WhatsApp Inquiry
            </a>
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          <div className="rounded-3xl border border-line bg-sandstone p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex min-h-[460px] flex-col items-center justify-center text-center" role="status">
                  <CheckCircle2 size={56} className="text-accent" strokeWidth={1.5} />
                  <p className="mt-5 text-[11px] font-semibold tracking-[0.2em] text-accent">WHATSAPP MESSAGE READY</p>
                  <h3 className="mt-2 font-heading text-3xl font-semibold">Thank you{values.name ? `, ${values.name.split(' ')[0]}` : ''}!</h3>
                  <p className="mt-3 max-w-sm text-muted">Your inquiry is ready in WhatsApp. Send the message there to complete your request. If WhatsApp didn’t open, use the button below.</p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a href={whatsappUrl(waMessage)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white">
                      <WhatsappIcon className="h-4 w-4" /> Continue on WhatsApp
                    </a>
                    <button onClick={reset} className="rounded-full border border-line bg-alabaster px-6 py-3 text-sm font-semibold hover:border-accent">Send another request</button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.18em]">
                    <span className="text-accent">PROJECT REQUEST</span><span className="text-muted">FREE ESTIMATE</span>
                  </div>

                  <fieldset>
                    <legend className="mb-3 text-[13px] font-medium">What do you need? <span className="text-muted">(select all that apply)</span></legend>
                    <div className="flex flex-wrap gap-2" role="group">
                      {INQUIRY_TYPES.map((t) => {
                        const on = values.types.includes(t)
                        return (
                          <button type="button" key={t} aria-pressed={on} onClick={() => toggle(t)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all ${on ? 'border-accent bg-accent text-white' : 'border-line bg-alabaster hover:border-accent'}`}>
                            {on ? <Check size={14} /> : <Plus size={14} />}{t}
                          </button>
                        )
                      })}
                    </div>
                    {errors.types && <p className="mt-2 text-xs text-red-700" role="alert">{errors.types}</p>}
                  </fieldset>

                  <Field label="Your name" error={errors.name}>
                    <input value={values.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" placeholder="Your name" {...aria(errors.name)} className={inputCls(errors.name)} />
                  </Field>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Phone / WhatsApp" error={errors.phone}>
                      <input value={values.phone} onChange={(e) => set('phone', e.target.value)} type="tel" autoComplete="tel" placeholder="+91 99408 08382" {...aria(errors.phone)} className={inputCls(errors.phone)} />
                    </Field>
                    <Field label="Email (optional)" error={errors.email}>
                      <input value={values.email} onChange={(e) => set('email', e.target.value)} type="email" autoComplete="email" placeholder="you@company.com" {...aria(errors.email)} className={inputCls(errors.email)} />
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Event date" error={errors.date}>
                      <input value={values.date} onChange={(e) => set('date', e.target.value)} type="date" min={new Date().toISOString().slice(0, 10)} {...aria(errors.date)} className={inputCls(errors.date)} />
                    </Field>
                    <Field label="City / Venue" error={errors.city}>
                      <input value={values.city} onChange={(e) => set('city', e.target.value)} placeholder="Where is it happening?" {...aria(errors.city)} className={inputCls(errors.city)} />
                    </Field>
                  </div>
                  <Field label="Project brief" error={errors.brief}>
                    <textarea value={values.brief} onChange={(e) => set('brief', e.target.value)} rows={4} placeholder="Tell us about the occasion, expected guests and the experience you have in mind…" {...aria(errors.brief)} className={inputCls(errors.brief)} />
                  </Field>

                  <button type="submit" className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-dark">
                    Send Event Inquiry <ArrowUpRight size={17} />
                  </button>
                  <small className="text-center text-xs text-muted">By submitting, you agree to be contacted about your enquiry.</small>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

const aria = (err?: string) => ({ 'aria-invalid': err ? (true as const) : undefined })
const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-alabaster px-4 py-3.5 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15 ${err ? 'border-red-600' : 'border-line'}`

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-[13px] font-medium">
      {label}
      {children}
      {error && <span role="alert" className="text-xs font-normal text-red-700">{error}</span>}
    </label>
  )
}

function Info({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sandstone text-accent"><Icon size={18} /></span>
      <div>
        <h3 className="mb-1 font-body text-[11px] font-semibold tracking-[0.18em] text-muted">{label}</h3>
        <div className="text-[15px] leading-relaxed">{children}</div>
      </div>
    </li>
  )
}
