import type { Variants } from 'framer-motion'

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE },
  },
}

export const lineReveal: Variants = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.85, ease: EASE } },
}

export const staggerContainer = (stagger = 0.08, delayChildren = 0.12): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})