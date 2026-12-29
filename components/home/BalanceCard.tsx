'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { cn, formatCurrency } from '@/lib/utils'
import { balanceEffect, toLocalDate } from '@/lib/bank'
import { useDemoStore } from '@/lib/demo-store'
import { CURRENCY_RATES, CURRENCY_LABELS, type SupportedCurrency } from '@/lib/demo-store'

const CURRENCIES: SupportedCurrency[] = ['NGN', 'USD', 'GBP', 'EUR']

function convertBalance(balanceNGN: number, currency: SupportedCurrency): number {
  if (currency === 'NGN') return balanceNGN
  return balanceNGN / CURRENCY_RATES[currency]
}

// The figure last seen on screen, so coming back from a transfer counts from there
let lastShown: number | null = null

function useCountTo(target: number): number {
  const [value, setValue] = useState(() => lastShown ?? target)

  useEffect(() => {
    const from = lastShown ?? target
    if (from === target) {
      lastShown = target
      return
    }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = calm ? 1 : 1100
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const p = Math.min(1, Math.max(0, (now - start) / duration))
      setValue(p < 1 ? Math.round(from + (target - from) * (1 - (1 - p) ** 3)) : target)
      if (p < 1) frame = requestAnimationFrame(step)
      else lastShown = target
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}

export default function BalanceCard() {
  const { balance, accountNumber, transactions, displayCurrency, setCurrency } = useDemoStore()
  const [visible, setVisible] = useState(true)
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false)
  const shownBalance = useCountTo(balance)
  const balanceSpanRef = useRef<HTMLSpanElement>(null)
  const balanceContainerRef = useRef<HTMLDivElement>(null)

  const fitBalanceText = useCallback(() => {
    const span = balanceSpanRef.current
    const container = balanceContainerRef.current
    if (!span || !container) return
    let size = window.innerWidth >= 1024 ? 76 : 47
    span.style.fontSize = `${size}px`
    while (span.scrollWidth > container.clientWidth && size > 14) {
      size -= 1
      span.style.fontSize = `${size}px`
    }
  }, [])

  const isNegative = balance < 0
  const displayBalance = convertBalance(shownBalance, displayCurrency)

  useEffect(() => {
    if (visible) fitBalanceText()
  }, [displayBalance, displayCurrency, visible, fitBalanceText])

  const month = toLocalDate(new Date()).slice(0, 7)
  const effects = transactions.filter((t) => t.date.startsWith(month)).map(balanceEffect)
  const totalReceived = effects.filter((n) => n > 0).reduce((s, n) => s + n, 0)
  const totalSpent = effects.filter((n) => n < 0).reduce((s, n) => s - n, 0)

  const inHeader =
    'flex h-9 items-center justify-center gap-1 rounded-xl in-light-quiet px-3 text-sm font-medium transition-colors'

  return (
    <section className="px-5 pt-5 lg:pt-8" aria-label="Balance">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[15px]">{isNegative ? 'Overdrawn' : 'Available balance'}</p>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setShowCurrencyPicker((v) => !v)}
              aria-expanded={showCurrencyPicker}
              aria-label={`Currency, ${displayCurrency}`}
              className={inHeader}
            >
              {displayCurrency}
              <ChevronDown />
            </button>
            {showCurrencyPicker && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowCurrencyPicker(false)} />
                <div className="absolute right-0 top-11 z-20 min-w-[190px] rounded-2xl bg-white p-1 text-navy shadow-lift">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c)
                        setShowCurrencyPicker(false)
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm hover:bg-mist',
                        c === displayCurrency && 'bg-mist font-semibold'
                      )}
                    >
                      {c}
                      <span className="text-xs font-normal text-soft">{CURRENCY_LABELS[c]}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <button
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide balance' : 'Show balance'}
            className={cn(inHeader, 'w-9 px-0')}
          >
            {visible ? <EyeOpen /> : <EyeClosed />}
          </button>
        </div>
      </div>

      <div
        ref={balanceContainerRef}
        className="flex min-h-[60px] w-full items-center overflow-hidden lg:min-h-[96px]"
      >
        {/* The settled figure is announced once, not every step of the count */}
        <span className="sr-only" aria-live="polite">
          {visible
            ? formatCurrency(convertBalance(balance, displayCurrency), displayCurrency)
            : 'Balance hidden'}
        </span>
        <span
          ref={balanceSpanRef}
          aria-hidden="true"
          className="whitespace-nowrap font-medium leading-none"
          style={{ fontSize: 47, letterSpacing: '-0.045em', fontVariantNumeric: 'tabular-nums' }}
        >
          {visible ? formatCurrency(displayBalance, displayCurrency) : '••••••'}
        </span>
      </div>

      <p className="text-[15px]">
        Main account {accountNumber}
        {displayCurrency !== 'NGN' &&
          `, ₦${CURRENCY_RATES[displayCurrency].toLocaleString()} to 1 ${displayCurrency}`}
      </p>

      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
        {[
          ['In', totalReceived],
          ['Out', totalSpent],
        ].map(([label, value]) => (
          <span key={label}>
            {label}{' '}
            <strong className="font-semibold tabular-nums">
              {visible
                ? formatCurrency(
                    convertBalance(Number(value), displayCurrency),
                    displayCurrency,
                    true
                  )
                : '••••'}
            </strong>
          </span>
        ))}
        <span>this month</span>
      </p>
    </section>
  )
}

function ChevronDown() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function EyeOpen() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EyeClosed() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  )
}
