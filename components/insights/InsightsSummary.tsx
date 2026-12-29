import { SpendingInsight } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface InsightsSummaryProps {
  insight: SpendingInsight
  currency?: string
}

export default function InsightsSummary({ insight, currency = 'NGN' }: InsightsSummaryProps) {
  return (
    <p className="flex gap-6 text-[15px]">
      {[
        ['In', insight.totalReceived],
        ['Out', insight.totalSpent],
      ].map(([label, value]) => (
        <span key={label}>
          {label}{' '}
          <strong className="font-semibold tabular-nums text-navy">
            {formatCurrency(Number(value), currency, true)}
          </strong>
        </span>
      ))}
    </p>
  )
}
