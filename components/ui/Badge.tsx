import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'positive' | 'negative' | 'warning' | 'neutral' | 'pending'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  dot?: boolean
}

const variants: Record<BadgeVariant, string> = {
  positive: 'bg-wash text-teal',
  negative: 'bg-red-50 text-red-700',
  warning: 'bg-amber-50 text-amber-800',
  neutral: 'bg-mist text-navy',
  pending: 'bg-amber-50 text-amber-800',
}

const dotColors: Record<BadgeVariant, string> = {
  positive: 'bg-navy',
  negative: 'bg-red-600',
  warning: 'bg-amber-500',
  neutral: 'bg-navy',
  pending: 'bg-amber-500',
}

export default function Badge({
  variant = 'neutral',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5',
        'rounded-full px-2.5 py-1',
        'text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && <span className={cn('h-1.5 w-1.5 flex-shrink-0 rounded-full', dotColors[variant])} />}
      {children}
    </span>
  )
}
