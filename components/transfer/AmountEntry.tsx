'use client'

import { useState } from 'react'
import { Recipient } from '@/types'
import { Avatar, Button, Daylight } from '@/components/ui'
import { cn, getCurrencySymbol } from '@/lib/utils'
import { MIN_TRANSFER, roundMoney, transferFee } from '@/lib/bank'
import { useDemoStore, CURRENCY_RATES } from '@/lib/demo-store'
import { useKeypad } from '@/lib/use-keypad'

interface AmountEntryProps {
  recipient: Recipient
  initialAmount: string
  initialNote: string
  onConfirm: (amount: string, note: string) => void
  onBack: () => void
}

const MAX_DIGITS = 9

function formatDisplay(raw: string, sym: string): string {
  if (!raw || raw === '0') return `${sym}0`
  const [intPart, decPart] = raw.split('.')
  const num = parseInt(intPart || '0', 10)
  const formatted = num.toLocaleString('en-NG')
  if (decPart !== undefined) return `${sym}${formatted}.${decPart}`
  return `${sym}${formatted}`
}

function getDisplaySize(raw: string): string {
  const len = raw.replace('.', '').length
  if (len <= 5) return 'text-[52px]'
  if (len <= 8) return 'text-[40px]'
  return 'text-[32px]'
}

export default function AmountEntry({
  recipient,
  initialAmount,
  initialNote,
  onConfirm,
  onBack,
}: AmountEntryProps) {
  const { displayCurrency, balance, remainingToday, formatMoney, checkTransfer } = useDemoStore()
  const sym = getCurrencySymbol(displayCurrency)
  const [raw, setRaw] = useState(initialAmount)
  const [note, setNote] = useState(initialNote)
  const [showNote, setShowNote] = useState(Boolean(initialNote))

  function press(key: string) {
    setRaw((prev) => {
      if (key === '⌫') {
        const next = prev.slice(0, -1)
        return next === '' ? '0' : next
      }
      if (key === '.') {
        if (prev.includes('.')) return prev
        return prev + '.'
      }
      if (prev === '0' && key !== '.') {
        return key
      }
      const digits = prev.replace('.', '').length
      if (digits >= MAX_DIGITS) return prev
      const [, dec] = prev.split('.')
      if (dec !== undefined && dec.length >= 2) return prev
      return prev + key
    })
  }

  useKeypad(press)

  const naira = roundMoney((parseFloat(raw) || 0) * CURRENCY_RATES[displayCurrency])
  const problem = naira > 0 ? checkTransfer(recipient, naira) : null
  const fee = transferFee(naira, recipient.bankName)

  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '.', '0', '⌫']

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <Daylight horizon className="flex flex-1 flex-col pb-9">
        {/* Header, with who it is going to */}
        <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-5 pb-2 pt-3">
          <button
            onClick={onBack}
            aria-label="Back"
            className="in-light-quiet flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full transition-colors"
          >
            <BackIcon />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-semibold leading-tight text-current">How much?</h1>
            <p className="truncate text-sm leading-tight">
              To {recipient.name}, {recipient.bankName}
            </p>
          </div>
          <Avatar initials={recipient.avatarInitials} colorSeed={recipient.name} size="sm" />
        </div>

        {/* Amount display */}
        <div className="flex flex-1 flex-col items-center justify-center px-5">
          <div
            className={cn(
              'flex h-[60px] items-center justify-center text-center font-medium text-current',
              getDisplaySize(raw)
            )}
            style={{
              fontVariantNumeric: 'tabular-nums',
              fontFeatureSettings: '"tnum" 1',
              letterSpacing: '-0.04em',
            }}
          >
            {formatDisplay(raw, sym)}
          </div>

          <div className="mx-auto mt-1 h-[2px] w-16 rounded-full bg-current opacity-40" />

          {/* Why it can't be sent, or what it will cost */}
          <div className="mt-3 flex h-10 w-full items-start justify-center" aria-live="polite">
            {problem ? (
              <p className="text-center text-sm font-semibold leading-snug">{problem}</p>
            ) : (
              <p className="text-center text-xs leading-5 text-current">
                Balance {formatMoney(balance)}
                {naira >= MIN_TRANSFER && (fee > 0 ? `, fee ${formatMoney(fee)}` : ', no fee')}
                <br />
                {formatMoney(remainingToday)} left to send today
              </p>
            )}
          </div>

          {/* Note row */}
          <div className="mt-1 flex h-9 w-full items-center">
            {showNote ? (
              <input
                className="w-full bg-transparent text-center text-base text-current outline-none placeholder:text-current"
                placeholder="Add a note (optional)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={80}
                autoFocus
              />
            ) : (
              <button
                onClick={() => setShowNote(true)}
                className="w-full text-center text-sm text-current transition-colors hover:text-current"
              >
                + Add a note
              </button>
            )}
          </div>
        </div>
      </Daylight>

      {/* Keypad */}
      <div className="mx-auto w-full max-w-xl px-5 pb-[76px] lg:pb-3">
        <div className="mb-3 grid grid-cols-3 gap-2">
          {keys.map((key) => (
            <button
              key={key}
              onClick={() => press(key)}
              aria-label={key === '⌫' ? 'Delete' : key === '.' ? 'Decimal point' : key}
              className={cn(
                'flex h-[clamp(44px,calc((100svh-456px)/4),64px)] items-center justify-center rounded-2xl',
                'text-lg font-semibold text-navy',
                'select-none transition-all duration-100 active:opacity-80',
                key === '⌫' ? 'bg-mist text-soft' : 'bg-mist hover:bg-line'
              )}
            >
              {key === '⌫' ? <BackspaceIcon /> : key}
            </button>
          ))}
        </div>

        <Button
          fullWidth
          size="lg"
          disabled={naira <= 0 || problem !== null}
          onClick={() => onConfirm(raw, note)}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}

function BackIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function BackspaceIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
      <line x1="18" y1="9" x2="12" y2="15" />
      <line x1="12" y1="9" x2="18" y2="15" />
    </svg>
  )
}
