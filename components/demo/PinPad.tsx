'use client'

import { useState, type ReactNode } from 'react'
import { useKeypad } from '@/lib/use-keypad'
import PayloLogo from '@/components/marketing/PayloLogo'

interface PinPadProps {
  title?: string
  subtitle?: string
  onComplete: (pin: string) => void
  onCancel?: () => void
  cancelLabel?: string
  footer?: ReactNode
  error?: string
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']

export default function PinPad({
  title = 'Enter PIN',
  subtitle,
  onComplete,
  onCancel,
  cancelLabel = 'Cancel',
  footer,
  error,
}: PinPadProps) {
  const [digits, setDigits] = useState<string[]>([])

  function press(key: string) {
    if (key === '⌫') {
      setDigits((d) => d.slice(0, -1))
      return
    }
    if (!/^\d$/.test(key) || digits.length >= 4) return

    const next = [...digits, key]
    setDigits(next)

    if (next.length === 4) {
      setTimeout(() => {
        onComplete(next.join(''))
        setDigits([])
      }, 120)
    }
  }

  useKeypad(press)

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-white px-6 pb-20 pt-6 lg:py-10">
      <span className="mb-4 text-navy">
        <PayloLogo size={40} wordmark={false} />
      </span>

      <h2 className="mb-1 text-xl font-semibold text-navy">{title}</h2>
      {subtitle && <p className="mb-6 max-w-xs text-center text-sm text-soft">{subtitle}</p>}
      {!subtitle && <div className="mb-8" />}

      {/* Dots */}
      <div
        className="mb-4 flex items-center gap-5"
        aria-label={`${digits.length} of 4 digits entered`}
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-4 w-4 rounded-full transition-all duration-150"
            style={{
              background: i < digits.length ? '#0b1e3d' : '#e2e7e8',
              transform: i < digits.length ? 'scale(1.2)' : 'scale(1)',
            }}
          />
        ))}
      </div>

      {/* Error */}
      <div className="mb-3 h-5">
        {error && (
          <p role="alert" className="text-center text-sm font-medium text-red-700">
            {error}
          </p>
        )}
      </div>

      {/* Keypad */}
      <div className="grid w-full max-w-[280px] grid-cols-3 gap-3">
        {KEYS.map((key, i) => (
          <button
            key={i}
            onClick={() => press(key)}
            disabled={key === ''}
            aria-label={key === '⌫' ? 'Delete' : key === '' ? undefined : key}
            className="flex h-[clamp(48px,8.4svh,68px)] w-full items-center justify-center rounded-2xl text-xl font-semibold transition-all duration-100 active:opacity-80 disabled:invisible"
            style={{
              background: key === '⌫' ? 'transparent' : '#f1f5f4',
              color: key === '⌫' ? '#56647b' : '#0b1e3d',
            }}
          >
            {key}
          </button>
        ))}
      </div>

      {onCancel && (
        <button
          onClick={onCancel}
          className="mt-4 py-2 text-sm text-soft transition-colors hover:text-navy"
        >
          {cancelLabel}
        </button>
      )}

      {footer && <div className="mt-4">{footer}</div>}
    </div>
  )
}
