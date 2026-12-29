'use client'

import Link from 'next/link'
import { PageShell } from '@/components/layout'
import { BalanceCard, QuickActions, TransactionList } from '@/components/home'
import { useDemoStore } from '@/lib/demo-store'

export default function HomePage() {
  const { groupedTransactions } = useDemoStore()
  const recent = groupedTransactions.slice(0, 5)

  return (
    <PageShell hero={<BalanceCard />}>
      <div className="flex flex-col gap-6 px-5 pb-4">
        <QuickActions />
        <div className="-mb-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-navy">Recent transactions</span>
          <Link
            href="/demo/history"
            className="text-sm font-semibold text-teal transition-colors hover:text-teal"
          >
            See all
          </Link>
        </div>
      </div>
      <div>
        <TransactionList grouped={recent} />
      </div>
    </PageShell>
  )
}
