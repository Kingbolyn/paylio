import { SpendingInsight } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface InsightsSummaryProps {
  insight: SpendingInsight
  currency?: string
}

export default function InsightsSummary({ insight, currency = 'NGN' }: InsightsSummaryProps) {
  return (
    <div className="flex items-stretch gap-3">
      {/* Received */}
      <div className="flex flex-1 flex-col gap-1.5 rounded-3xl border border-white/[0.08] bg-white/[0.05] p-4">
        <div className="flex items-center gap-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-teal/[0.15]">
            <ArrowDown className="text-teal" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Received
          </span>
        </div>
        <span
          className="text-xl font-extrabold leading-tight text-white"
          style={{
            fontVariantNumeric: 'tabular-nums',
            fontFeatureSettings: '"tnum" 1',
            letterSpacing: '-0.03em',
          }}
        >
          {formatCurrency(insight.totalReceived, currency, true)}
        </span>
      </div>

      {/* Spent */}
      <div className="flex flex-1 flex-col gap-1.5 rounded-3xl border border-white/[0.08] bg-white/[0.05] p-4">
        <div className="flex items-center gap-1.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/[0.15]">
            <ArrowUp className="text-red-400" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
            Spent
          </span>
        </div>
        <span
          className="text-xl font-extrabold leading-tight text-white"
          style={{
            fontVariantNumeric: 'tabular-nums',
            fontFeatureSettings: '"tnum" 1',
            letterSpacing: '-0.03em',
          }}
        >
          {formatCurrency(insight.totalSpent, currency, true)}
        </span>
      </div>
    </div>
  )
}

function ArrowDown({ className }: { className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  )
}

function ArrowUp({ className }: { className?: string }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  )
}
