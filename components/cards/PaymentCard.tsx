'use client'

import { useState } from 'react'
import { Card as CardType } from '@/types'
import { cn, formatCurrency } from '@/lib/utils'

interface PaymentCardProps {
  card: CardType
  isActive: boolean
  onSelect: (id: string) => void
}

const NETWORKS = { visa: 'Visa', mastercard: 'Mastercard', verve: 'Verve' } as const

// One base colour and one light, always from the lower right
const COLOURS: Record<string, [string, string]> = {
  'apex-navy': ['#0b1e3d', '#1f8781'],
  'apex-midnight': ['#4a37a8', '#8674d6'],
  'apex-slate': ['#4a5a70', '#71849b'],
  'apex-dollar': ['#0d5b4c', '#2f8a6f'],
  'apex-sterling': ['#7a3f6d', '#a8628f'],
  'apex-euro': ['#38549c', '#5d7fc4'],
  'apex-travel': ['#96552b', '#b5743f'],
}

export default function PaymentCard({ card, isActive, onSelect }: PaymentCardProps) {
  const [revealed, setRevealed] = useState(false)
  const isFrozen = card.status === 'frozen'
  const [base, glow] = COLOURS[card.theme ?? 'apex-navy'] ?? COLOURS['apex-navy']!
  const showDetails = revealed && isActive

  return (
    <div
      className={cn(
        'relative h-[206px] w-full overflow-hidden rounded-[20px] px-[18px] py-4 text-[15px]',
        'shadow-[0_-1px_0_#ffffff8c,0_-8px_18px_-10px_#0b1e3d73]',
        isFrozen ? 'text-navy' : 'text-white'
      )}
      style={{
        background: isFrozen
          ? 'linear-gradient(160deg, #dfe8ec, #f5f8f9 60%, #cfdde2)'
          : `radial-gradient(90% 90% at 85% 110%, ${glow}, transparent), ${base}`,
      }}
    >
      <button
        onClick={() => onSelect(card.id)}
        aria-pressed={isActive}
        aria-label={`${card.label}, ending ${card.last4}`}
        className="absolute inset-0 rounded-[20px]"
      />

      <div className="pointer-events-none relative flex h-full flex-col justify-between">
        <div className="flex justify-between gap-3 font-medium">
          <span>{card.label}</span>
          <span>
            {[isFrozen ? 'Frozen' : card.isVirtual && 'Virtual', card.currency]
              .filter(Boolean)
              .join(', ')}
          </span>
        </div>

        {isActive && (
          <div className="flex flex-col gap-3">
            {card.fullNumber && (
              <button
                onClick={() => setRevealed((v) => !v)}
                className="pointer-events-auto h-9 self-start rounded-xl bg-white/20 px-3 text-sm font-medium hover:bg-white/30"
              >
                {revealed ? 'Hide details' : 'Show details'}
              </button>
            )}
            {card.spendingLimit ? (
              <span className="text-sm tabular-nums">
                {formatCurrency(card.spendingUsed ?? 0, card.currency ?? 'NGN', true)} spent of{' '}
                {formatCurrency(card.spendingLimit, card.currency ?? 'NGN', true)}
              </span>
            ) : null}
            <div className="flex justify-between gap-3 tabular-nums">
              <span>{showDetails ? card.fullNumber : `•••• ${card.last4}`}</span>
              <span>{card.expiry}</span>
              <span>{showDetails && card.cvv ? `CVV ${card.cvv}` : NETWORKS[card.network]}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
