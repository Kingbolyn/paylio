import { SpendingCategory } from '@/types'
import { formatCurrency } from '@/lib/utils'

interface CategoryBreakdownProps {
  categories: SpendingCategory[]
  currency?: string
}

export default function CategoryBreakdown({
  categories,
  currency = 'NGN',
}: CategoryBreakdownProps) {
  const sorted = [...categories].sort((a, b) => b.amount - a.amount)

  return (
    <div className="flex flex-col gap-1">
      {sorted.map((cat, i) => (
        <CategoryRow key={cat.category} category={cat} index={i} currency={currency} />
      ))}
    </div>
  )
}

function CategoryRow({
  category,
  index,
  currency = 'NGN',
}: {
  category: SpendingCategory
  index: number
  currency?: string
}) {
  return (
    <div
      className="flex flex-col gap-2 rounded-2xl px-5 py-3.5 transition-colors hover:bg-white/[0.03]"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Color dot */}
          <span
            className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
            style={{ backgroundColor: category.color }}
          />
          <span className="text-sm font-semibold text-white/80">{category.label}</span>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="text-sm font-semibold text-white"
            style={{
              fontVariantNumeric: 'tabular-nums',
              fontFeatureSettings: '"tnum" 1',
            }}
          >
            {formatCurrency(category.amount, currency, true)}
          </span>
          <span className="w-8 text-right text-xs font-semibold" style={{ color: category.color }}>
            {category.percentage}%
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${category.percentage}%`,
            backgroundColor: category.color,
            opacity: 0.75,
          }}
        />
      </div>
    </div>
  )
}
