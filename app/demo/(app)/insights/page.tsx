'use client'

import { useState } from 'react'
import { PageShell, PageTitle } from '@/components/layout'
import { PeriodSelector, InsightsSummary, CategoryBreakdown } from '@/components/insights'
import { useDemoStore, computeInsights, CURRENCY_RATES } from '@/lib/demo-store'
import { formatCurrency } from '@/lib/utils'

type Period = 'week' | 'month' | 'year'

export default function InsightsPage() {
  const { transactions, displayCurrency } = useDemoStore()
  const [period, setPeriod] = useState<Period>('month')

  const raw = computeInsights(transactions, period)

  const rate: number = CURRENCY_RATES[displayCurrency] ?? 1
  const insight = {
    ...raw,
    totalSpent: raw.totalSpent / rate,
    totalReceived: raw.totalReceived / rate,
    categories: raw.categories.map((c) => ({ ...c, amount: c.amount / rate })),
  }

  const top = [...insight.categories].sort((a, b) => b.amount - a.amount)[0]

  return (
    <PageShell
      hero={
        <PageTitle
          title={top ? `${top.label} took ${top.percentage}%` : 'Nothing spent yet'}
          subtitle={`of the ${formatCurrency(insight.totalSpent, displayCurrency, true)} spent this ${period}`}
        />
      }
    >
      <div className="flex flex-col gap-7 px-5 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <PeriodSelector active={period} onChange={setPeriod} />
          <InsightsSummary insight={insight} currency={displayCurrency} />
        </div>
        <CategoryBreakdown categories={insight.categories} currency={displayCurrency} />
      </div>
    </PageShell>
  )
}
