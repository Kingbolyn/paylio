'use client'

import { useCallback, useState } from 'react'
import { BottomSheet } from '@/components/ui'
import Receipt from '@/components/transactions/Receipt'
import { mockTransactions, getTransactionsByDate } from '@/lib/data'
import type { Transaction } from '@/types'
import { formatDate } from '@/lib/utils'
import { useDemoStore, CURRENCY_RATES } from '@/lib/demo-store'
import TransactionItem from './TransactionItem'

interface TransactionListProps {
  limit?: number
  grouped?: [string, Transaction[]][]
}

export default function TransactionList({ limit, grouped: groupedProp }: TransactionListProps) {
  const { displayCurrency } = useDemoStore()
  const rate = CURRENCY_RATES[displayCurrency] ?? 1
  const [selected, setSelected] = useState<Transaction | null>(null)
  const close = useCallback(() => setSelected(null), [])

  const all = limit ? mockTransactions.slice(0, limit) : mockTransactions
  const grouped = groupedProp ?? getTransactionsByDate(all)

  return (
    <div className="flex flex-col">
      {grouped.map(([date, transactions]) => (
        <div key={date}>
          <div className="flex items-center justify-between px-5 py-2.5">
            <span className="text-xs font-semibold uppercase tracking-[0.07em] text-white/35">
              {formatDate(date)}
            </span>
            <span className="text-xs text-white/25">
              {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-col">
            {transactions.map((txn) => (
              <TransactionItem
                key={txn.id}
                transaction={txn}
                displayCurrency={displayCurrency}
                rate={rate}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      ))}

      <BottomSheet open={selected !== null} onClose={close} title={selected?.merchant}>
        {selected && (
          <div className="px-5 pb-8 pt-4">
            <Receipt transaction={selected} />
          </div>
        )}
      </BottomSheet>
    </div>
  )
}
