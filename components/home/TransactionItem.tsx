import { Transaction } from '@/types'
import { formatCurrency, formatTime } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { SupportedCurrency } from '@/lib/demo-store'

interface TransactionItemProps {
  transaction: Transaction
  displayCurrency?: SupportedCurrency
  rate?: number
  onSelect?: (transaction: Transaction) => void
}

export default function TransactionItem({
  transaction,
  displayCurrency = 'NGN',
  rate = 1,
  onSelect,
}: TransactionItemProps) {
  const isCredit = transaction.type === 'credit'
  const isPending = transaction.status === 'pending'
  const isFailed = transaction.status === 'failed'
  const displayAmount = transaction.amount / rate

  return (
    <button
      type="button"
      onClick={() => onSelect?.(transaction)}
      className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left transition-colors duration-100 hover:bg-mist active:bg-mist"
    >
      {/* Merchant + category */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-medium leading-tight text-navy">
          {transaction.merchant}
        </p>
        <div className="mt-0.5 flex items-center gap-1.5">
          <p className="truncate text-xs text-soft">{formatTime(transaction.time)}</p>
          {isPending && (
            <>
              <span className="text-xs text-soft">•</span>
              <span className="text-xs font-medium text-amber-800">Pending</span>
            </>
          )}
          {isFailed && <span className="text-xs font-medium text-red-700">Not sent</span>}
        </div>
      </div>

      {/* Amount */}
      <div className="flex flex-shrink-0 flex-col items-end">
        <span
          className={cn(
            'text-[15px] font-medium leading-tight',
            'tabular-nums',
            isFailed
              ? 'text-soft line-through'
              : isCredit
                ? 'text-teal'
                : isPending
                  ? 'text-soft'
                  : 'text-navy'
          )}
          style={{ fontVariantNumeric: 'tabular-nums', fontFeatureSettings: '"tnum" 1' }}
        >
          {isFailed ? '' : isCredit ? '+' : '-'}
          {formatCurrency(displayAmount, displayCurrency)}
        </span>
      </div>
    </button>
  )
}
