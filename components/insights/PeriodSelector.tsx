import { cn } from '@/lib/utils'

type Period = 'week' | 'month' | 'year'

interface PeriodSelectorProps {
  active: Period
  onChange: (p: Period) => void
}

const periods: { label: string; value: Period }[] = [
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year' },
]

export default function PeriodSelector({ active, onChange }: PeriodSelectorProps) {
  return (
    <div className="flex items-center gap-1 rounded-[14px] bg-mist p-1">
      {periods.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            'h-10 flex-1 rounded-[11px] px-4 text-sm font-semibold transition-all duration-200',
            active === value ? 'bg-white text-navy shadow-sm' : 'text-soft hover:text-navy'
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
