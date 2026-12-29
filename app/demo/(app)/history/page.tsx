'use client'

import { useState } from 'react'
import { PageShell, PageTitle } from '@/components/layout'
import { TransactionList } from '@/components/home'
import { Input } from '@/components/ui'
import { getTransactionsByDate } from '@/lib/data'
import { balanceEffect, toLocalDate } from '@/lib/bank'
import { useDemoStore } from '@/lib/demo-store'
import { cn } from '@/lib/utils'
import type { Transaction } from '@/types'

type Kind = 'all' | 'in' | 'out' | 'failed'
type Period = 'all' | '7' | '30'

const KINDS: { value: Kind; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in', label: 'Money in' },
  { value: 'out', label: 'Money out' },
  { value: 'failed', label: 'Not sent' },
]

const PERIODS: { value: Period; label: string }[] = [
  { value: 'all', label: 'Any time' },
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
]

function matches(t: Transaction, kind: Kind, from: string, query: string): boolean {
  if (kind === 'failed' && t.status !== 'failed') return false
  if (kind === 'in' && balanceEffect(t) <= 0) return false
  if (kind === 'out' && balanceEffect(t) >= 0) return false
  if (t.date < from) return false
  if (!query) return true
  return [
    t.merchant,
    t.note,
    t.reference,
    t.recipient?.bankName,
    t.recipient?.accountNumber,
    String(t.amount),
  ].some((field) => field?.toLowerCase().includes(query))
}

export default function HistoryPage() {
  const { transactions, formatMoney } = useDemoStore()
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<Kind>('all')
  const [period, setPeriod] = useState<Period>('all')

  const start = new Date()
  start.setDate(start.getDate() - Number(period === 'all' ? 0 : period))
  const from = period === 'all' ? '' : toLocalDate(start)
  // Commas are ignored so "50,000" finds 50000
  const wanted = query
    .trim()
    .toLowerCase()
    .replace(/(\d),(?=\d)/g, '$1')
  const shown = transactions.filter((t) => matches(t, kind, from, wanted))

  const effects = shown.map(balanceEffect)
  const moneyIn = effects.filter((n) => n > 0).reduce((s, n) => s + n, 0)
  const moneyOut = effects.filter((n) => n < 0).reduce((s, n) => s - n, 0)

  return (
    <PageShell hero={<PageTitle title="History" />}>
      <div className="flex flex-col gap-4 px-5 pb-3">
        <Input
          aria-label="Search your transactions"
          placeholder="Search name, amount or reference"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
        />

        <Chips label="Type" options={KINDS} value={kind} onChange={setKind} />
        <Chips label="Period" options={PERIODS} value={period} onChange={setPeriod} />

        <p className="text-xs text-soft" aria-live="polite">
          {shown.length} transaction{shown.length === 1 ? '' : 's'}
          {shown.length > 0 && (
            <>
              , {formatMoney(moneyIn)} in, {formatMoney(moneyOut)} out
            </>
          )}
        </p>
      </div>

      {/* Keeps its height while results narrow, so the field stays put under the thumb */}
      <div className="min-h-svh">
        {shown.length > 0 ? (
          <TransactionList grouped={getTransactionsByDate(shown)} />
        ) : (
          <div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
            <p className="text-sm text-soft">Nothing here matches.</p>
            <button
              onClick={() => {
                setQuery('')
                setKind('all')
                setPeriod('all')
              }}
              className="rounded-full bg-wash px-5 py-2.5 text-sm font-semibold text-teal transition-colors hover:bg-wash"
            >
              Show everything
            </button>
          </div>
        )}
      </div>
    </PageShell>
  )
}

function Chips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          aria-pressed={o.value === value}
          className={cn(
            'rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-150',
            o.value === value
              ? 'border-teal/25 bg-wash text-teal'
              : 'border-line bg-mist text-navy hover:text-navy'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
