import { motion } from 'framer-motion'
import { fadeUp } from '../lib/animations'
import type { ReactNode } from 'react'

interface StaggerProps {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  amount?: number
}

export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0.12,
  amount = 0.12,
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  )
}