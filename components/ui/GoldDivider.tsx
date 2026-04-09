import { cn } from '@/lib/utils'

interface GoldDividerProps {
  label?: string
  className?: string
  align?: 'left' | 'center' | 'right'
}

export default function GoldDivider({
  label,
  className,
  align = 'center',
}: GoldDividerProps) {
  if (!label) {
    return (
      <div
        className={cn(
          'h-px w-16 bg-gradient-to-r from-gold-dark via-gold to-gold-dark',
          align === 'center' && 'mx-auto',
          align === 'right' && 'ml-auto',
          className
        )}
        role="separator"
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      className={cn(
        'flex items-center gap-4',
        align === 'center' && 'justify-center',
        align === 'right' && 'justify-end',
        className
      )}
      role="separator"
      aria-label={label}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-dark-border to-dark-border" />
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold whitespace-nowrap">
        {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-dark-border to-dark-border" />
    </div>
  )
}
