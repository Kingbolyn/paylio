import Link from 'next/link'
import type { Transaction } from '@/types'
import { Button } from '@/components/ui'
import Receipt from '@/components/transactions/Receipt'

interface TransferResultProps {
  transaction: Transaction
  onSendAnother: () => void
}

/** The end of a transfer, whether it went through or not. */
export default function TransferSuccess({ transaction, onSendAnother }: TransferResultProps) {
  const failed = transaction.status === 'failed'

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-navy px-5 pb-28 pt-10 text-center lg:pb-10">
      <div className="mb-5 animate-check-pulse">
        <div
          className={
            failed
              ? 'flex h-20 w-20 items-center justify-center rounded-full border-2 border-red-500/30 bg-red-500/[0.12]'
              : 'flex h-20 w-20 items-center justify-center rounded-full border-2 border-teal/30 bg-teal/[0.12] shadow-teal-strong'
          }
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke={failed ? '#F87171' : '#14B8A6'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {failed ? <path d="M18 6 6 18M6 6l12 12" /> : <polyline points="20 6 9 17 4 12" />}
          </svg>
        </div>
      </div>

      <h1 className="mb-1 text-[34px] font-extrabold leading-tight tracking-tight text-white">
        {failed ? 'Not sent.' : 'Sent. Done.'}
      </h1>
      <p className="mb-6 text-sm text-white/55">
        {failed ? 'No money left your account.' : `Your money is with ${transaction.merchant}.`}
      </p>

      <div className="mb-6 w-full max-w-sm">
        <Receipt transaction={transaction} />
      </div>

      <div className="flex w-full max-w-sm flex-col gap-3">
        <Button fullWidth size="lg" onClick={onSendAnother}>
          {failed ? 'Try again' : 'Send another'}
        </Button>
        <Link
          href="/demo/home"
          className="flex h-12 items-center justify-center rounded-full text-sm font-semibold text-white/60 transition-colors hover:text-white"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
