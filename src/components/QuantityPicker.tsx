import { cn } from '../lib/cn'

interface QuantityPickerProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  size?: 'sm' | 'md'
  className?: string
}

export function QuantityPicker({
  value,
  onChange,
  min = 1,
  max = 99,
  size = 'md',
  className,
}: QuantityPickerProps) {
  const btnBase =
    'flex items-center justify-center rounded-xl bg-white text-roast-600 font-display font-bold transition hover:bg-roast-100 active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-roast-200'
  const btnSize = size === 'sm' ? 'h-8 w-8 text-base' : 'h-11 w-11 text-xl'

  return (
    <div
      className={cn(
        'inline-flex select-none items-center gap-1 rounded-2xl bg-roast-50 p-1',
        className,
      )}
    >
      <button
        type="button"
        className={cn(btnBase, btnSize)}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Diminuer la quantité"
      >
        −
      </button>
      <span
        className={cn(
          'min-w-10 text-center font-display font-bold text-cocoa tabular-nums',
          size === 'sm' ? 'text-base' : 'text-lg',
        )}
      >
        {value}
      </span>
      <button
        type="button"
        className={cn(btnBase, btnSize)}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Augmenter la quantité"
      >
        +
      </button>
    </div>
  )
}