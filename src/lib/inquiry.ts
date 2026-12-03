export interface InquiryValues {
  types: string[]
  name: string
  phone: string
  email: string
  date: string
  city: string
  brief: string
}
export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const e: InquiryErrors = {}
  if (!v.types.length) e.types = 'Pick at least one event or service type.'
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid phone / WhatsApp number.'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.date && v.date < new Date().toISOString().slice(0, 10)) e.date = 'Event date can’t be in the past.'
  if (v.brief.trim().length < 10) e.brief = 'Add a few details (at least 10 characters).'
  return e
}

