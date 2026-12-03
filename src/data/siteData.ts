/**
 * Central content + config for Icon Media Solutions.
 * Swap placeholder images, copy and contact details here — no component edits needed.
 */
import aisleImage from '@/assets/hero-aisle.webp'
import stageImage from '@/assets/hero-stage.webp'
import corporateImage from '@/assets/work-corporate.webp'
import exhibitionImage from '@/assets/work-exhibition.webp'
import serviceImage3 from '@/assets/event-3.jpg'
import serviceImage4 from '@/assets/event-4.jpg'
import serviceImage5 from '@/assets/event-5.jpg'

/* ───────────── Contact constants ───────────── */
/** Country code + number, digits only. REPLACE with the real WhatsApp number. */
export const WHATSAPP_NUMBER = '919940808382'
export const WHATSAPP_DEFAULT_MESSAGE =
  'Hi Icon Media Solutions, I want to plan an event. Could you help me with a quote?'

export const whatsappUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const COMPANY = {
  name: 'Icon Media Solutions',
  tagline: 'Ideas made visible. Experiences made real.',
  address: ['No. 42, Studio Complex, Anna Nagar Main Road,', 'Salem, Tamil Nadu, India'],
  phoneDisplay: '+91 99408 08382',
  phoneHref: 'tel:+919940808382',
  email: 'eventsaticonmediasolutions@gmail.com',
  hours: 'Mon – Sat, 9:30 AM – 7:30 PM IST',
  year: new Date().getFullYear(),
}

/* ───────────── Navigation ───────────── */
export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Services', id: 'services' },
  { label: 'Contact', id: 'contact' },
] as const

/* ───────────── Images (placeholders marked) ───────────── */
export const IMAGES = {
  heroAisle: aisleImage,
  heroStage: stageImage,
  workCorporate: corporateImage,
  workExhibition: exhibitionImage,
}

/* ---------- Hero ----------
 * 3 full-screen images shown in this order while scrolling.
 * Responsive images use <name>-1280.webp, -1920, -2560, -3840 in public/images/hero/.
 */
const HERO_WIDTHS = [1280, 1920, 2560, 3840]
export const HERO_FRAMES = [
  { label: 'Wedding', alt: 'Illuminated wedding mandapam', source: { base: '/images/hero/wedding', widths: HERO_WIDTHS } },
  { label: 'Corporate', alt: 'Corporate launch stage with lighting', source: { base: '/images/hero/corporate', widths: HERO_WIDTHS } },
  { label: 'Product Promotions', alt: 'Laptop product promotion display at an event', source: { src: '/images/hero/hero-3.jpg' } },
]

export const HERO_STAGES = HERO_FRAMES.map((f, i) => ({ number: `0${i + 1}`, label: f.label }))

/* ───────────── Metrics ───────────── */
export const METRICS = [
  { value: 240, suffix: '+', label: 'Brands & families served' },
  { value: 520, suffix: '+', label: 'Weddings, launches & live events' },
  { value: 1400, suffix: '+', label: 'Productions & campaigns delivered' },
  { value: 15, suffix: '', label: 'Years of on-ground execution' },
]

/* ───────────── About (company) ───────────── */
export const ABOUT = {
  eyebrow: 'WHO WE ARE',
  headline: 'Built so you never have to chase five vendors.',
  overview:
    'Icon Media Solutions is an event production house based in Salem, working across India. We design, build and run weddings, mandapams, corporate launches and brand events — with decorators, fabricators, sound and lighting crews, printers and web developers all inside one accountable team.',
  badge: '15 years on the ground',
  badgeSub: 'Salem · Pan-India',
  /** Local images used in the collage — swap with real event photos. */
  collage: [IMAGES.heroStage, IMAGES.workCorporate, IMAGES.heroAisle],
  pillars: [
    { icon: 'build', title: 'Design & Build', text: 'Mandapams, stages, arches and set pieces fabricated in our own workshop.' },
    { icon: 'speaker', title: 'Stage, Sound & Light', text: 'In-house AV, LED and lighting crews who stay on site from rehearsal to strike.' },
    { icon: 'printer', title: 'Branding & Print', text: 'Signage, invites, passes and backdrops printed and installed by us.' },
    { icon: 'globe', title: 'Event Tech', text: 'Websites, RSVP, QR check-in and campaign promotion for every event.' },
  ] as { icon: 'build' | 'speaker' | 'printer' | 'globe'; title: string; text: string }[],
  processHeading: 'How we work',
  process: [
    { step: '01', title: 'Concept', text: 'We listen, visit the venue and turn your idea into a clear plan, layout and estimate.' },
    { step: '02', title: 'Build', text: 'Everything is fabricated, printed and tested in-house before it travels.' },
    { step: '03', title: 'Run on-site', text: 'One crew and one schedule on the day — installation, show control and strike.' },
  ],
}

/* ───────────── Work (gallery) ───────────── */
export const WORK_CATEGORIES = [
  'All',
  'Weddings & Mandapams',
  'Corporate & Launches',
  'Brand & Print',
  'Event Tech',
] as const
export type WorkCategory = Exclude<(typeof WORK_CATEGORIES)[number], 'All'>

export interface GalleryItem {
  id: string
  category: WorkCategory
  title: string
  image: string
}

/**
 * DUMMY GALLERY. To use real photos, either:
 *  1) overwrite the files in src/assets/gallery/ keeping the same names
 *     (wedding-1.webp … tech-6.webp — any aspect ratio works), or
 *  2) edit the `images` / `titles` below, or add more entries.
 */
const galleryFiles = import.meta.glob('@/assets/gallery/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
const file = (key: string) => galleryFiles[`/src/assets/gallery/${key}.jpg`] || galleryFiles[`/src/assets/gallery/${key}.webp`] || ''

const GALLERY_SOURCES: Record<WorkCategory, { prefix: string; titles: string[] }> = {
  'Weddings & Mandapams': {
    prefix: 'wedding',
    titles: ['Floral marriage mandapam', 'Entrance arch at dusk', 'Candle-lit reception aisle', 'Reception stage', 'Haldi & mehendi setup', 'Welcome gate'],
  },
  'Corporate & Launches': {
    prefix: 'corporate',
    titles: ['Product reveal stage', 'LED backdrop & truss', 'Dealer meet hall', 'Awards night', 'Conference registration', 'Roadshow arena'],
  },
  'Brand & Print': {
    prefix: 'print',
    titles: ['Exhibition stall', 'Directional signage', 'Invitation suite', 'Delegate kits & passes', 'Backdrop printing', 'Welcome hampers'],
  },
  'Event Tech': {
    prefix: 'tech',
    titles: ['Event microsite', 'RSVP portal', 'QR check-in desk', 'Live schedule screen', 'Digital passes', 'Attendance dashboard'],
  },
}

export const GALLERY: GalleryItem[] = (Object.keys(GALLERY_SOURCES) as WorkCategory[]).flatMap((category) => {
  const { prefix, titles } = GALLERY_SOURCES[category]
  return titles.map((title, i) => ({ id: `${prefix}-${i + 1}`, category, title, image: file(`${prefix}-${i + 1}`) }))
})

/** "All" tab shows this many photos per category, interleaved. */
export const ALL_TAB_PER_CATEGORY = 3

/* ───────────── Services ───────────── */
export type ServiceIcon = 'heart' | 'building' | 'speaker' | 'printer' | 'megaphone'

export const SERVICES: {
  number: string
  title: string
  badge: string
  icon: ServiceIcon
  image: string
  imageAlt: string
  description: string
  deliverables: string[]
}[] = [
  {
    number: '01',
    title: 'Weddings & Mandapams',
    badge: 'Ceremony Architecture',
    icon: 'heart',
    image: IMAGES.heroStage,
    imageAlt: 'Illuminated floral wedding mandapam and reception stage',
    description:
      'Ceremony spaces that feel personal, photograph beautifully and work smoothly for hundreds of guests — designed, fabricated and installed by one crew.',
    deliverables: ['Custom mandapam concepts', 'Reception stages', 'Entrance arches', 'Lighting mood design', 'Guest flow planning'],
  },
  {
    number: '02',
    title: 'Corporate Events & Launches',
    badge: 'Run-of-Show Control',
    icon: 'building',
    image: IMAGES.workCorporate,
    imageAlt: 'Corporate launch event stage with LED screens and lighting',
    description:
      'High-stakes business events planned around a clear message and a tightly managed run-of-show, from first rehearsal to last strike.',
    deliverables: ['Product launches', 'Dealer meets', 'Annual summits', 'Roadshows', 'Exhibition stalls'],
  },
  {
    number: '03',
    title: 'Stage, Sound & Visuals',
    badge: 'Stage, Sound & Lighting',
    icon: 'speaker',
    image: serviceImage3,
    imageAlt: 'Live event stage with colorful lighting and performance screens',
    description:
      'Reliable Stage, Sound & Lighting that makes every speech, reveal and performance land — with backup gear and an on-site crew.',
    deliverables: ['Stage structures & truss', 'LED screens', 'Theatrical lighting', 'Architectural lighting', 'Line-array audio'],
  },
  {
    number: '04',
    title: 'Branding & Print Production',
    badge: 'In-House Printing',
    icon: 'printer',
    image: serviceImage4,
    imageAlt: 'Large-format event signage displayed on illuminated screens',
    description:
      'One coherent event identity, produced accurately across large-format and hand-held touchpoints, so nothing arrives off-brand.',
    deliverables: ['Event identity', 'Venue signage', 'LED & print backdrops', 'Passes, invites & brochures', 'Gifting & packaging'],
  },
  {
    number: '05',
    title: 'Advertising & Event Tech',
    badge: 'Reach & Digital Tools',
    icon: 'megaphone',
    image: serviceImage5,
    imageAlt: 'Digital promotional graphics for event campaigns and technology services',
    description:
      'Campaign reach before the event and useful digital tools that keep every guest informed on the day.',
    deliverables: ['Campaign promotions', 'Outdoor & digital ads', 'All websites', 'RSVP & registration tools', 'QR check-in', 'Mobile apps', 'Wedding invite videos'],
  },
]

/* ───────────── Inquiry form ───────────── */
export const INQUIRY_TYPES = [
  'Wedding / Mandapam',
  'Corporate / Launch',
  'Stage & AV',
  'Branding & Print',
  'All websites',
  'Mobile apps',
  'Wedding invite videos',
  'Advertising',
] as const
