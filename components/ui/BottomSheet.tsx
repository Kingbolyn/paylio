'use client'

import { ReactNode, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  snapHeight?: 'auto' | 'half' | 'full'
  className?: string
}

export default function BottomSheet({
  open,
  onClose,
  children,
  title,
  snapHeight = 'auto',
  className,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const heightClass =
    snapHeight === 'full'
      ? 'max-h-[92dvh]'
      : snapHeight === 'half'
        ? 'max-h-[55dvh]'
        : 'max-h-[90dvh]'

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in bg-navy-deep/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className={cn(
          'relative w-full max-w-mobile lg:rounded-[28px]',
          'border-t border-white/[0.08] bg-navy-mid',
          'rounded-t-[28px]',
          'flex flex-col overflow-hidden',
          'animate-slide-up',
          heightClass,
          className
        )}
      >
        {/* Handle */}
        <div className="flex flex-shrink-0 justify-center pb-1 pt-3">
          <div className="h-1 w-10 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        {title && (
          <div className="flex flex-shrink-0 items-center justify-between border-b border-white/[0.06] px-5 py-3">
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08] text-white/60 transition-all hover:bg-white/[0.12] hover:text-white"
            >
              <CloseIcon />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  )
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path
        d="M1 1l12 12M13 1L1 13"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}
