import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initSmoothScroll(): () => void {
  ScrollTrigger.refresh()
  return () => {}
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export { gsap, ScrollTrigger }
