import type { IconType } from 'react-icons'
import { cn } from '../lib/cn'

interface ProductImageProps {
  icon: IconType
  gradient: string
  image?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function ProductImage({
  icon: Icon,
  gradient,
  image,
  alt,
  size = 'md',
  className,
}: ProductImageProps) {
  const frame =
    size === 'sm'
      ? 'aspect-square rounded-2xl'
      : size === 'md'
        ? 'aspect-square rounded-3xl'
        : 'aspect-square rounded-[2rem] sm:rounded-[2.5rem]'

  if (image) {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
          gradient,
          frame,
          className,
        )}
      >
        <img src={image} alt={alt ?? ''} className="h-full w-full object-cover" />
      </div>
    )
  }

  const iconSize = {
    sm: 'text-3xl',
    md: 'text-5xl sm:text-6xl',
    lg: 'text-7xl sm:text-8xl',
  }[size]

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
        gradient,
        frame,
        className,
      )}
    >
      <span
        className="pointer-events-none absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/30 blur-2xl"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-8 -right-6 h-24 w-24 rounded-full bg-white/40 blur-xl"
        aria-hidden="true"
      />
      <Icon
        className={cn(
          'relative text-cocoa drop-shadow-[0_12px_16px_rgba(61,46,36,0.25)]',
          iconSize,
          'animate-float',
        )}
        aria-label="Product image"
      />
    </div>
  )
}