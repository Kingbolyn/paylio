import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  initials: string
  size?: AvatarSize
  colorSeed?: string
}

const sizes: Record<AvatarSize, { container: string; text: string }> = {
  xs: { container: 'w-8 h-8', text: 'text-xs' },
  sm: { container: 'w-9 h-9', text: 'text-xs' },
  md: { container: 'w-10 h-10', text: 'text-sm' },
  lg: { container: 'w-12 h-12', text: 'text-base' },
  xl: { container: 'w-16 h-16', text: 'text-xl' },
}

const palette = [
  { bg: '#d9eeea', text: '#075f57' },
  { bg: '#e6e1f8', text: '#4a37a8' },
]

function pickColor(seed: string) {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash)
  }
  return palette[Math.abs(hash) % palette.length]!
}

export default function Avatar({
  initials,
  size = 'md',
  colorSeed,
  className,
  style,
  ...props
}: AvatarProps) {
  const color = pickColor(colorSeed ?? initials)
  const dim = sizes[size]

  return (
    <div
      className={cn(
        'flex flex-shrink-0 items-center justify-center rounded-full font-semibold',
        dim.container,
        dim.text,
        className
      )}
      style={{ backgroundColor: color.bg, color: color.text, ...style }}
      {...props}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  )
}
