import Link from 'next/link'
import type { Transaction } from '@/types'
import { Button, Daylight } from '@/components/ui'
import Receipt from '@/components/transactions/Receipt'

interface TransferResultProps {
  transaction: Transaction
  onSendAnother: () => void
}

/** The end of a transfer, whether it went through or not. */
export default function TransferSuccess({ transaction, onSendAnother }: TransferResultProps) {
  const failed = transaction.status === 'failed'

  return (
    <div className="flex min-h-svh flex-col items-center bg-white pb-28 text-center lg:pb-10">
      <Daylight horizon swell={!failed} className="mb-2 w-full px-5 pb-20 pt-14">
        <h1 className="mb-2 text-[40px] leading-tight">{failed ? 'Not sent' : 'Sent'}</h1>
        <p className="text-lg">
          {failed ? 'No money left your account.' : `Your money is with ${transaction.merchant}.`}
        </p>
      </Daylight>

      <div className="mb-6 w-full max-w-sm px-5">
        <Receipt transaction={transaction} />
      </div>

      <div className="flex w-full max-w-sm flex-col gap-3 px-5">
        <Button fullWidth size="lg" onClick={onSendAnother}>
          {failed ? 'Try again' : 'Send another'}
        </Button>
        <Link
          href="/demo/home"
          className="flex h-12 items-center justify-center rounded-[14px] text-sm font-semibold text-navy transition-colors hover:text-navy"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
