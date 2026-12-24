'use client'

import { useState, type ReactNode } from 'react'
import type { Transaction } from '@/types'
import { useDemoStore } from '@/lib/demo-store'
import { formatDate, formatTime, getCategoryLabel, cn } from '@/lib/utils'

const STATUS = {
  completed: { label: 'Completed', className: 'bg-teal/10 text-teal' },
  pending: { label: 'Pending', className: 'bg-amber-500/10 text-amber-400' },
  failed: { label: 'Not sent', className: 'bg-red-500/10 text-red-400' },
} as const

/** The full record of one transaction, used after a transfer and in history. */
export default function Receipt({ transaction: t }: { transaction: Transaction }) {
  const { formatMoney, userName, accountNumber } = useDemoStore()
  const [shared, setShared] = useState('')
  const status = STATUS[t.status]
  const failed = t.status === 'failed'
  const total = t.amount + (t.fee ?? 0)
  const when = `${formatDate(t.date)}, ${formatTime(t.time)}`

  async function share() {
    const text = [
      'PAYLIO DEMO RECEIPT',
      'Pretend money. This is not proof of payment.',
      '',
      `Status: ${status.label}`,
      `Amount: ${formatMoney(t.amount)}`,
      ...(t.fee ? [`Fee: ${formatMoney(t.fee)}`] : []),
      `${t.type === 'credit' ? 'From' : 'To'}: ${t.merchant}${t.recipient ? `, ${t.recipient.bankName}` : ''}`,
      `Date: ${t.date} ${t.time}`,
      `Reference: ${t.reference ?? t.id}`,
    ].join('\n')

    try {
      if (navigator.share) {
        await navigator.share({ title: 'Paylio demo receipt', text })
        return
      }
      await navigator.clipboard.writeText(text)
      setShared('Receipt copied')
    } catch (e) {
      // Closing the share menu is not a problem worth reporting
      if (e instanceof DOMException && e.name === 'AbortError') return
      setShared('Could not share it on this device')
    }
    setTimeout(() => setShared(''), 2500)
  }

  return (
    <div className="w-full">
      {t.failureReason && (
        <p className="mb-3 rounded-2xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-left text-sm leading-relaxed text-red-300">
          {t.failureReason}
        </p>
      )}

      <dl className="divide-y divide-white/[0.07] rounded-3xl border border-white/[0.08] bg-white/[0.05] px-5">
        <Row label="Amount">{formatMoney(t.amount)}</Row>
        {t.recipient && !failed && (
          <>
            <Row label="Fee">{t.fee ? formatMoney(t.fee) : 'Free'}</Row>
            <Row label="Total taken">{formatMoney(total)}</Row>
          </>
        )}
        {t.recipient ? (
          <>
            <Row label="To">
              {t.recipient.name}
              <span className="mt-0.5 block text-xs font-normal text-white/50">
                {t.recipient.bankName}, {t.recipient.accountNumber}
              </span>
            </Row>
            <Row label="From">
              {userName}
              <span className="mt-0.5 block text-xs font-normal text-white/50">
                Paylio, {accountNumber}
              </span>
            </Row>
          </>
        ) : (
          <Row label="Category">{getCategoryLabel(t.category)}</Row>
        )}
        <Row label="Status">
          <span className={cn('rounded-full px-2.5 py-1 text-xs', status.className)}>
            {status.label}
          </span>
        </Row>
        <Row label="Date">{when}</Row>
        {t.note && <Row label="Note">{t.note}</Row>}
        {t.reference && (
          <Row label="Reference">
            <span className="break-all text-xs">{t.reference}</span>
          </Row>
        )}
        {t.balanceAfter !== undefined && (
          <Row label="Balance after">{formatMoney(t.balanceAfter)}</Row>
        )}
      </dl>

      <p className="mt-3 text-center text-[11px] text-white/45">
        Demo receipt. Not proof of payment.
      </p>
      <button
        onClick={share}
        className="mt-3 h-11 w-full rounded-full border border-white/10 bg-white/[0.06] text-sm font-semibold text-white/75 transition-all hover:bg-white/[0.1] hover:text-white active:scale-[0.98]"
      >
        <span aria-live="polite">{shared || 'Share receipt'}</span>
      </button>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-5 py-3">
      <dt className="flex-shrink-0 pt-0.5 text-xs font-medium text-white/50">{label}</dt>
      <dd className="min-w-0 break-words text-right text-sm font-semibold tabular-nums text-white">
        {children}
      </dd>
    </div>
  )
}
