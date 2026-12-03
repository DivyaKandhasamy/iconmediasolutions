import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let instance: Lenis | null = null

/** Starts Lenis smooth scrolling and drives it from GSAP's ticker. */
export function initSmoothScroll() {
  if (instance) return instance
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  instance = lenis
  ;(lenis as unknown as { _tick: typeof tick })._tick = tick
  return lenis
}

export function destroySmoothScroll() {
  if (!instance) return
  gsap.ticker.remove((instance as unknown as { _tick: (t: number) => void })._tick)
  instance.destroy()
  instance = null
}

export const lockScroll = () => {
  instance?.stop()
  document.body.style.overflow = 'hidden'
}
export const unlockScroll = () => {
  instance?.start()
  document.body.style.overflow = ''
}

/** Smooth-scroll to a section id (falls back to native smooth scroll). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) instance.scrollTo(el, { offset: -72, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y, { duration: 1.4 })
  else window.scrollTo({ top: y, behavior: 'smooth' })
}
