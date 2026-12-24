'use client'

import { useState } from 'react'
import { Card as CardType } from '@/types'
import { cn } from '@/lib/utils'

interface PaymentCardProps {
  card: CardType
  isActive: boolean
  onSelect: (id: string) => void
}

export default function PaymentCard({ card, isActive, onSelect }: PaymentCardProps) {
  const [revealed, setRevealed] = useState(false)
  const isFrozen = card.status === 'frozen'
  const theme = card.theme ?? 'apex-navy'
  // Safe DOM-id prefix: strip non-alphanumeric chars
  const uid = card.id.replace(/[^a-z0-9]/gi, '')

  function handleReveal(e: React.MouseEvent) {
    e.stopPropagation()
    setRevealed((v) => !v)
  }

  return (
    <button
      onClick={() => onSelect(card.id)}
      className={cn(
        'relative w-full overflow-hidden rounded-3xl p-5 text-left transition-all duration-200',
        'border',
        isActive
          ? 'scale-[1.01] border-white/20'
          : 'border-white/[0.07] opacity-70 hover:border-white/[0.12] hover:opacity-90',
        isFrozen && 'grayscale'
      )}
      style={cardBackground(theme)}
    >
      {/* Decorative artwork */}
      <CardArtwork theme={theme} uid={uid} />

      <div className="relative z-10">
        {/* Top row */}
        <div className="mb-6 flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
              {card.label}
            </p>
            <div className="flex items-center gap-1.5">
              {card.currency && card.currency !== 'NGN' && (
                <span
                  className="rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                  style={currencyBadgeStyle(theme)}
                >
                  {card.currency}
                </span>
              )}
              {isFrozen && (
                <span className="rounded-full bg-amber-400/10 px-2 py-0.5 text-[9px] font-semibold text-amber-400">
                  Frozen
                </span>
              )}
              {card.isVirtual && !isFrozen && theme !== 'apex-travel' && (
                <span className="rounded-full bg-white/[0.07] px-2 py-0.5 text-[9px] font-semibold text-white/40">
                  Virtual
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {card.fullNumber && (
              <button
                onClick={handleReveal}
                aria-label={revealed ? 'Hide card details' : 'Show card details'}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.10] text-white/50 transition-all hover:bg-white/[0.18] hover:text-white"
              >
                {revealed ? <EyeClosedIcon /> : <EyeOpenIcon />}
              </button>
            )}
            <NetworkLogo network={card.network} theme={theme} />
          </div>
        </div>

        {/* Card number */}
        <p
          className="mb-4 font-bold tracking-[0.18em] text-white transition-all duration-200"
          style={{
            fontVariantNumeric: 'tabular-nums',
            fontSize: revealed && card.fullNumber ? '14px' : '17px',
          }}
        >
          {revealed && card.fullNumber ? card.fullNumber : `•••• •••• •••• ${card.last4}`}
        </p>

        {/* Bottom row */}
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/30">
              Expires
            </p>
            <p className="text-sm font-semibold text-white/70">{card.expiry}</p>
          </div>

          {revealed && card.cvv ? (
            <div className="text-right">
              <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/30">
                CVV
              </p>
              <p
                className="text-sm font-semibold text-white/70"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {card.cvv}
              </p>
            </div>
          ) : card.spendingLimit ? (
            <div className="text-right">
              <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/30">
                Spent
              </p>
              <p
                className="text-sm font-semibold text-white/70"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {currencySign(card.currency ?? 'NGN')}
                {((card.spendingUsed ?? 0) / 1000).toFixed(0)}K
                <span className="text-white/30">
                  {' '}
                  / {currencySign(card.currency ?? 'NGN')}
                  {(card.spendingLimit / 1000).toFixed(0)}K
                </span>
              </p>
            </div>
          ) : (
            <ApexCodeMark theme={theme} />
          )}
        </div>

        {/* Spending bar */}
        {card.spendingLimit && card.spendingUsed !== undefined && (
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.10]">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(100, (card.spendingUsed / card.spendingLimit) * 100)}%`,
                background: accentColor(theme),
              }}
            />
          </div>
        )}
      </div>
    </button>
  )
}

// ── Theme helpers ──────────────────────────────────────────────

function cardBackground(theme: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    'apex-navy': { background: 'linear-gradient(135deg, #0d1e3c 0%, #0f2f5a 55%, #0c2347 100%)' },
    'apex-midnight': {
      background: 'linear-gradient(135deg, #120d24 0%, #1e1040 55%, #160c2c 100%)',
    },
    'apex-slate': { background: 'linear-gradient(135deg, #101820 0%, #152535 55%, #0e1e2a 100%)' },
    'apex-dollar': { background: 'linear-gradient(135deg, #061a0f 0%, #0e3020 55%, #071a10 100%)' },
    'apex-sterling': {
      background: 'linear-gradient(135deg, #18082e 0%, #280d4a 55%, #1a082e 100%)',
    },
    'apex-euro': { background: 'linear-gradient(135deg, #05101f 0%, #0a1f3c 55%, #061220 100%)' },
    'apex-travel': { background: 'linear-gradient(135deg, #090909 0%, #111111 55%, #0a0a0a 100%)' },
  }
  return map[theme] ?? map['apex-navy']!
}

function accentColor(theme: string): string {
  const map: Record<string, string> = {
    'apex-navy': '#60a5fa',
    'apex-midnight': '#a78bfa',
    'apex-slate': '#34d399',
    'apex-dollar': '#4ade80',
    'apex-sterling': '#e879f9',
    'apex-euro': '#22d3ee',
    'apex-travel': '#818cf8',
  }
  return map[theme] ?? '#60a5fa'
}

function currencyBadgeStyle(theme: string): React.CSSProperties {
  const color = accentColor(theme)
  return {
    backgroundColor: `${color}18`,
    color,
    border: `1px solid ${color}35`,
  }
}

function currencySign(currency: string): string {
  const map: Record<string, string> = { NGN: '₦', USD: '$', GBP: '£', EUR: '€' }
  return map[currency] ?? ''
}

// ── Per-theme SVG artwork (uid makes every gradient ID unique) ─

function CardArtwork({ theme, uid }: { theme: string; uid: string }) {
  if (theme === 'apex-navy') return <NavyArtwork uid={uid} />
  if (theme === 'apex-midnight') return <MidnightArtwork uid={uid} />
  if (theme === 'apex-slate') return <SlateArtwork uid={uid} />
  if (theme === 'apex-dollar') return <DollarArtwork uid={uid} />
  if (theme === 'apex-sterling') return <SterlingArtwork uid={uid} />
  if (theme === 'apex-euro') return <EuroArtwork uid={uid} />
  if (theme === 'apex-travel') return <TravelArtwork uid={uid} />
  return null
}

function NavyArtwork({ uid }: { uid: string }) {
  const bar = `${uid}-navy-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <circle
        cx="280"
        cy="-20"
        r="100"
        fill="none"
        stroke="rgba(96,165,250,0.12)"
        strokeWidth="1"
      />
      <circle cx="280" cy="-20" r="75" fill="none" stroke="rgba(96,165,250,0.08)" strokeWidth="1" />
      <circle cx="280" cy="-20" r="50" fill="rgba(96,165,250,0.06)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={i * 80}
          y1="0"
          x2={i * 80}
          y2="180"
          stroke="rgba(96,165,250,0.04)"
          strokeWidth="1"
        />
      ))}
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1="0"
          y1={i * 90}
          x2="320"
          y2={i * 90}
          stroke="rgba(96,165,250,0.04)"
          strokeWidth="1"
        />
      ))}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(96,165,250,0)" />
          <stop offset="40%" stopColor="rgba(96,165,250,0.5)" />
          <stop offset="100%" stopColor="rgba(96,165,250,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function MidnightArtwork({ uid }: { uid: string }) {
  const bar = `${uid}-mid-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <ellipse cx="240" cy="30" rx="120" ry="70" fill="rgba(167,139,250,0.07)" />
      <ellipse cx="260" cy="20" rx="80" ry="50" fill="rgba(167,139,250,0.05)" />
      {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={i}
          x1={i * 60 - 60}
          y1="0"
          x2={i * 60 + 120}
          y2="180"
          stroke="rgba(167,139,250,0.05)"
          strokeWidth="1"
        />
      ))}
      {(
        [
          [40, 50],
          [90, 80],
          [160, 30],
          [220, 120],
          [280, 60],
          [310, 140],
        ] as [number, number][]
      ).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="rgba(167,139,250,0.25)" />
      ))}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(167,139,250,0)" />
          <stop offset="45%" stopColor="rgba(167,139,250,0.5)" />
          <stop offset="100%" stopColor="rgba(167,139,250,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function SlateArtwork({ uid }: { uid: string }) {
  const bar = `${uid}-slate-bar`
  const hexPoints = (cx: number, cy: number) => {
    const r = 14
    return Array.from({ length: 6 })
      .map((_, i) => {
        const a = (Math.PI / 180) * (60 * i - 30)
        return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
      })
      .join(' ')
  }
  const centers: [number, number][] = [
    [30, 30],
    [90, 30],
    [150, 30],
    [210, 30],
    [270, 30],
    [330, 30],
    [60, 75],
    [120, 75],
    [180, 75],
    [240, 75],
    [300, 75],
    [30, 120],
    [90, 120],
    [150, 120],
    [210, 120],
    [270, 120],
  ]
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      {centers.map(([x, y], i) => (
        <polygon
          key={i}
          points={hexPoints(x, y)}
          fill="none"
          stroke="rgba(52,211,153,0.07)"
          strokeWidth="1"
        />
      ))}
      <ellipse cx="290" cy="20" rx="70" ry="40" fill="rgba(52,211,153,0.04)" />
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(52,211,153,0)" />
          <stop offset="40%" stopColor="rgba(52,211,153,0.4)" />
          <stop offset="100%" stopColor="rgba(52,211,153,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function DollarArtwork({ uid }: { uid: string }) {
  const bar = `${uid}-dollar-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <text
        x="230"
        y="130"
        fontSize="120"
        fontWeight="900"
        fontFamily="serif"
        fill="rgba(74,222,128,0.04)"
        textAnchor="middle"
      >
        $
      </text>
      <path
        d="M 320 0 A 80 80 0 0 0 240 80"
        fill="none"
        stroke="rgba(74,222,128,0.09)"
        strokeWidth="1.5"
      />
      <path
        d="M 320 0 A 120 120 0 0 0 200 120"
        fill="none"
        stroke="rgba(74,222,128,0.06)"
        strokeWidth="1"
      />
      <path
        d="M 320 0 A 160 160 0 0 0 160 160"
        fill="none"
        stroke="rgba(74,222,128,0.04)"
        strokeWidth="1"
      />
      {[40, 80, 120, 160].map((y, i) => (
        <line
          key={i}
          x1="0"
          y1={y}
          x2="180"
          y2={y}
          stroke="rgba(74,222,128,0.04)"
          strokeWidth="1"
        />
      ))}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(74,222,128,0)" />
          <stop offset="40%" stopColor="rgba(74,222,128,0.5)" />
          <stop offset="100%" stopColor="rgba(74,222,128,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function SterlingArtwork({ uid }: { uid: string }) {
  const band = `${uid}-sterling-band`
  const bar = `${uid}-sterling-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <text
        x="240"
        y="130"
        fontSize="110"
        fontWeight="900"
        fontFamily="serif"
        fill="rgba(232,121,249,0.05)"
        textAnchor="middle"
      >
        £
      </text>
      <rect x="0" y="60" width="320" height="30" fill={`url(#${band})`} />
      {[0, 15, 30, 45, 60, 75, 90].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <line
            key={i}
            x1="0"
            y1="180"
            x2={Math.cos(rad) * 300}
            y2={180 - Math.sin(rad) * 300}
            stroke="rgba(232,121,249,0.04)"
            strokeWidth="1"
          />
        )
      })}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={band} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(232,121,249,0)" />
          <stop offset="30%" stopColor="rgba(232,121,249,0.04)" />
          <stop offset="60%" stopColor="rgba(244,167,255,0.07)" />
          <stop offset="100%" stopColor="rgba(232,121,249,0)" />
        </linearGradient>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(232,121,249,0)" />
          <stop offset="45%" stopColor="rgba(232,121,249,0.55)" />
          <stop offset="100%" stopColor="rgba(232,121,249,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function EuroArtwork({ uid }: { uid: string }) {
  const bar = `${uid}-euro-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <text
        x="240"
        y="130"
        fontSize="115"
        fontWeight="900"
        fontFamily="serif"
        fill="rgba(34,211,238,0.04)"
        textAnchor="middle"
      >
        €
      </text>
      {Array.from({ length: 12 }).map((_, i) => {
        const rad = (i * 30 * Math.PI) / 180
        return (
          <circle
            key={i}
            cx={270 + Math.cos(rad) * 35}
            cy={50 + Math.sin(rad) * 35}
            r="2"
            fill="rgba(34,211,238,0.14)"
          />
        )
      })}
      {[0, 40, 80, 120, 160, 200].map((x, i) => (
        <line
          key={i}
          x1={x}
          y1="0"
          x2={x}
          y2="180"
          stroke="rgba(34,211,238,0.035)"
          strokeWidth="1"
        />
      ))}
      {[0, 60, 120, 180].map((y, i) => (
        <line
          key={i}
          x1="0"
          y1={y}
          x2="320"
          y2={y}
          stroke="rgba(34,211,238,0.035)"
          strokeWidth="1"
        />
      ))}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(34,211,238,0)" />
          <stop offset="40%" stopColor="rgba(34,211,238,0.5)" />
          <stop offset="100%" stopColor="rgba(34,211,238,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function TravelArtwork({ uid }: { uid: string }) {
  const stripe = `${uid}-rev-stripe`
  const bar = `${uid}-rev-bar`
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x="0" y="72" width="320" height="36" fill={`url(#${stripe})`} />
      {Array.from({ length: 18 }).map((_, i) => (
        <line
          key={i}
          x1="0"
          y1={i * 10}
          x2="320"
          y2={i * 10}
          stroke="rgba(255,255,255,0.015)"
          strokeWidth="1"
        />
      ))}
      <rect x="0" y="172" width="320" height="2" fill={`url(#${bar})`} />
      <defs>
        <linearGradient id={stripe} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(99,102,241,0)" />
          <stop offset="15%" stopColor="rgba(99,102,241,0.15)" />
          <stop offset="35%" stopColor="rgba(139,92,246,0.18)" />
          <stop offset="55%" stopColor="rgba(236,72,153,0.15)" />
          <stop offset="75%" stopColor="rgba(248,113,113,0.12)" />
          <stop offset="100%" stopColor="rgba(248,113,113,0)" />
        </linearGradient>
        <linearGradient id={bar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(99,102,241,0)" />
          <stop offset="25%" stopColor="rgba(139,92,246,0.6)" />
          <stop offset="55%" stopColor="rgba(236,72,153,0.6)" />
          <stop offset="100%" stopColor="rgba(236,72,153,0)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// ── Apex Code mark ─────────────────────────────────────────────

function ApexCodeMark({ theme }: { theme: string }) {
  const color = accentColor(theme)
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ opacity: 0.22 }}>
      <polygon
        points="14,2 26,24 2,24"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="7" y1="18" x2="21" y2="18" stroke={color} strokeWidth="1.5" />
      <circle cx="14" cy="14" r="2.5" fill={color} />
    </svg>
  )
}

// ── Network logo ───────────────────────────────────────────────

function NetworkLogo({ network, theme }: { network: string; theme: string }) {
  const accent = accentColor(theme)
  if (network === 'mastercard') {
    return (
      <div className="flex items-center -space-x-2">
        <div
          className="h-6 w-6 rounded-full"
          style={{
            background: theme === 'apex-travel' ? 'rgba(255,60,60,0.75)' : 'rgba(220,50,50,0.75)',
          }}
        />
        <div className="h-6 w-6 rounded-full" style={{ background: 'rgba(255,165,0,0.75)' }} />
      </div>
    )
  }
  if (network === 'visa') {
    return (
      <span
        className="text-sm font-extrabold italic tracking-wider"
        style={{ color: `${accent}cc` }}
      >
        VISA
      </span>
    )
  }
  return <span className="text-xs font-extrabold tracking-widest text-white/50">VERVE</span>
}

// ── Icons ──────────────────────────────────────────────────────

function EyeOpenIcon() {
  return (
    <svg
      width="14"
      height="14"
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

function EyeClosedIcon() {
  return (
    <svg
      width="14"
      height="14"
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
