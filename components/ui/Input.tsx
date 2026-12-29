'use client'

import { InputHTMLAttributes, ReactNode, forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  onClear?: () => void
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightIcon, onClear, className, value, ...props }, ref) => {
    const [focused, setFocused] = useState(false)
    const hasValue = value !== undefined && value !== ''

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && <label className="px-1 text-sm font-medium text-navy">{label}</label>}

        <div
          className={cn(
            'relative flex items-center',
            'h-14 rounded-2xl',
            'border bg-mist',
            'transition-all duration-150',
            error
              ? 'border-red-200 shadow-[0_0_0_3px_rgba(239,68,68,0.10)]'
              : focused
                ? 'border-teal shadow-[0_0_0_3px_#c4ddd8]'
                : 'border-line hover:border-line'
          )}
        >
          {leftIcon && (
            <span className="absolute left-4 flex items-center text-soft">{leftIcon}</span>
          )}

          <input
            ref={ref}
            value={value}
            onFocus={(e) => {
              setFocused(true)
              props.onFocus?.(e)
            }}
            onBlur={(e) => {
              setFocused(false)
              props.onBlur?.(e)
            }}
            className={cn(
              'h-full w-full bg-transparent',
              'text-base text-navy placeholder:text-soft',
              'outline-none',
              leftIcon ? 'pl-11' : 'pl-4',
              rightIcon || (onClear && hasValue) ? 'pr-11' : 'pr-4',
              className
            )}
            {...props}
          />

          {onClear && hasValue ? (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-4 text-soft transition-colors hover:text-navy"
            >
              <ClearIcon />
            </button>
          ) : rightIcon ? (
            <span className="absolute right-4 flex items-center text-soft">{rightIcon}</span>
          ) : null}
        </div>

        {error && <p className="animate-fade-in px-1 text-xs text-red-700">{error}</p>}
        {hint && !error && <p className="px-1 text-xs text-soft">{hint}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input

function ClearIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="currentColor" fillOpacity="0.2" />
      <path
        d="M5.5 5.5l5 5M10.5 5.5l-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
