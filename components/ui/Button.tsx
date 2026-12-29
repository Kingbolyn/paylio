'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  loading?: boolean
}

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white font-semibold hover:bg-navy-soft active:scale-[0.97]',
  secondary: 'bg-mist text-navy font-medium border border-line hover:bg-line active:scale-[0.97]',
  ghost: 'bg-transparent text-teal font-medium hover:bg-wash active:scale-[0.97]',
  danger:
    'bg-red-50 text-red-700 font-medium border border-red-200 hover:bg-red-50 active:scale-[0.97]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm rounded-[14px]',
  md: 'h-12 px-6 text-base rounded-[14px]',
  lg: 'h-14 px-8 text-base rounded-[14px]',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'transition-all duration-150',
          'cursor-pointer select-none',
          'disabled:pointer-events-none disabled:opacity-40',
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {loading ? (
          <>
            <Spinner size={size} />
            {children}
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button

function Spinner({ size }: { size: Size }) {
  const dim = size === 'sm' ? 14 : 16
  return (
    <svg width={dim} height={dim} viewBox="0 0 16 16" fill="none" className="animate-spin">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
