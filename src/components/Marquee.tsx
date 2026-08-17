import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { cn } from '../lib/cn'

interface MarqueeProps {
  items: string[]
  className?: string
  duration?: number
}

export function Marquee({ items, className, duration = 26 }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.to(el, { xPercent: -50, repeat: -1, duration, ease: 'none' })
    }, ref)
    return () => ctx.revert()
  }, [duration])

  return (
    <div className={cn('select-none overflow-hidden', className)}>
      <div ref={ref} className="flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-6 px-6 font-display text-lg font-extrabold uppercase tracking-widest"
              >
                {item}
                <span aria-hidden="true" className="opacity-60">
                  •
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}