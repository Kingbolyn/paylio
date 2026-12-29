'use client'

import { useState } from 'react'
import { Card as CardType } from '@/types'
import { useDemoStore } from '@/lib/demo-store'
import { cn, getCurrencySymbol } from '@/lib/utils'

interface CardActionsProps {
  card: CardType
}

export default function CardActions({ card }: CardActionsProps) {
  const { setCardLimit, displayCurrency } = useDemoStore()
  const isFrozen = card.status === 'frozen'
  const [showLimit, setShowLimit] = useState(false)
  const [limitInput, setLimitInput] = useState(card.spendingLimit ? String(card.spendingLimit) : '')
  const [saved, setSaved] = useState(false)

  const sym = getCurrencySymbol(displayCurrency)

  function handleSaveLimit() {
    const val = parseFloat(limitInput.replace(/,/g, ''))
    if (!isNaN(val) && val > 0) {
      setCardLimit(card.id, val)
      setSaved(true)
      setTimeout(() => {
        setSaved(false)
        setShowLimit(false)
      }, 1200)
    }
  }

  function handleRemoveLimit() {
    setCardLimit(card.id, 0)
    setLimitInput('')
    setShowLimit(false)
  }

  const actions = [
    {
      label: isFrozen ? 'Unfreeze' : 'Freeze',
      icon: isFrozen ? <UnfreezeIcon /> : <FreezeIcon />,
      danger: !isFrozen,
      onClick: () => {},
    },
    {
      label: 'View Details',
      icon: <EyeIcon />,
      danger: false,
      onClick: () => {},
    },
    {
      label: 'Set Limit',
      icon: <LimitIcon />,
      danger: false,
      disabled: card.isVirtual,
      onClick: () => {
        setLimitInput(card.spendingLimit ? String(card.spendingLimit) : '')
        setSaved(false)
        setShowLimit(true)
      },
    },
    {
      label: 'Block Card',
      icon: <BlockIcon />,
      danger: true,
      onClick: () => {},
    },
  ]

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            disabled={'disabled' in action && action.disabled}
            onClick={action.onClick}
            className={cn(
              'flex flex-col items-center gap-2 rounded-2xl py-3.5',
              'border transition-all duration-150 active:opacity-80',
              'disabled:pointer-events-none disabled:opacity-30',
              action.danger
                ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-50'
                : 'border-line bg-mist text-navy hover:bg-line hover:text-navy'
            )}
          >
            <span className="flex h-5 w-5 items-center justify-center">{action.icon}</span>
            <span className="text-center text-xs font-semibold leading-tight">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Set Limit sheet */}
      {showLimit && (
        <>
          <div
            className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm"
            onClick={() => setShowLimit(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl border-t border-line bg-white px-5 pb-10 pt-5 lg:left-auto lg:right-auto lg:mx-auto lg:max-w-md">
            <div className="mb-1 flex items-center justify-between">
              <p className="text-base font-semibold text-navy">Spending Limit</p>
              <button
                onClick={() => setShowLimit(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-mist text-soft hover:text-navy"
              >
                <CloseIcon />
              </button>
            </div>
            <p className="mb-5 text-xs text-soft">
              {card.label} &middot; ending {card.last4}
            </p>

            <label className="mb-1.5 block text-xs font-semibold text-soft">
              Monthly limit ({displayCurrency})
            </label>
            <div className="relative mb-4">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-soft">
                {sym}
              </span>
              <input
                autoFocus
                className="w-full rounded-2xl border border-line bg-mist py-3.5 pl-8 pr-4 text-base text-navy placeholder:text-soft focus:border-teal/25 focus:outline-none focus:ring-1 focus:ring-teal/20"
                placeholder="e.g. 200,000"
                value={limitInput}
                inputMode="numeric"
                onChange={(e) => setLimitInput(e.target.value.replace(/[^0-9.]/g, ''))}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveLimit()}
              />
            </div>

            <button
              onClick={handleSaveLimit}
              disabled={!limitInput || saved}
              className={cn(
                'mb-2 flex h-12 w-full items-center justify-center rounded-2xl text-sm font-semibold transition-all active:opacity-80 disabled:opacity-35',
                saved ? 'bg-wash text-teal' : 'bg-navy text-white'
              )}
            >
              {saved ? 'Limit saved!' : 'Save Limit'}
            </button>

            {card.spendingLimit ? (
              <button
                onClick={handleRemoveLimit}
                className="flex h-10 w-full items-center justify-center text-xs font-semibold text-red-700 transition-colors hover:text-red-700"
              >
                Remove limit
              </button>
            ) : null}
          </div>
        </>
      )}
    </>
  )
}

function FreezeIcon() {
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
      <line x1="12" y1="2" x2="12" y2="22" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}
function UnfreezeIcon() {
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
      <polyline points="17 1 21 5 17 9" />
      <path d="M3 11V9a4 4 0 0 1 4-4h14" />
      <polyline points="7 23 3 19 7 15" />
      <path d="M21 13v2a4 4 0 0 1-4 4H3" />
    </svg>
  )
}
function EyeIcon() {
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
function LimitIcon() {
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
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}
function BlockIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
