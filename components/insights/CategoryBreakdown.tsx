import { SpendingCategory } from '@/types'
import { cn, formatCurrency } from '@/lib/utils'

interface CategoryBreakdownProps {
  categories: SpendingCategory[]
  currency?: string
}

/** Largest first. The biggest one is drawn heavier, because it is the finding. */
export default function CategoryBreakdown({
  categories,
  currency = 'NGN',
}: CategoryBreakdownProps) {
  const sorted = [...categories].sort((a, b) => b.amount - a.amount)
  const largest = sorted[0]?.amount || 1

  if (sorted.length === 0) return <p className="py-10 text-center">Nothing spent in this period.</p>

  return (
    <ul className="flex flex-col gap-[18px]">
      {sorted.map((cat, i) => (
        <li key={cat.category}>
          <div className="flex gap-3 text-[15px] tabular-nums text-navy">
            <span className="flex-1">{cat.label}</span>
            <span>{formatCurrency(cat.amount, currency, true)}</span>
            <span className="w-9 text-right text-soft">{cat.percentage}%</span>
          </div>
          <div
            className={cn(
              'mt-2 min-w-1 transition-[width] duration-500 ease-out',
              i === 0 ? 'h-[22px] rounded-[7px] bg-teal' : 'h-2 rounded bg-[#b9d3cf]'
            )}
            style={{ width: `${(cat.amount / largest) * 100}%` }}
          />
        </li>
      ))}
    </ul>
  )
}
