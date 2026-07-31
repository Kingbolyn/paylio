import { Recipient } from '@/types'
import { Button } from '@/components/ui'
import { formatCurrency } from '@/lib/utils'
import { useDemoStore } from '@/lib/demo-store'
import Link from 'next/link'

interface TransferSuccessProps {
  recipient: Recipient
  amount: string
  onSendAnother: () => void
}

export default function TransferSuccess({
  recipient,
  amount,
  onSendAnother,
}: TransferSuccessProps) {
  const { displayCurrency } = useDemoStore()
  const numeric = parseFloat(amount) || 0
  const now = new Date()
  const timeStr = now.toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-navy px-5 text-center">
      {/* Checkmark */}
      <div className="mb-8 animate-check-pulse">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-teal/30 bg-teal/[0.12] shadow-teal-strong">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/[0.20]">
            <CheckIcon />
          </div>
        </div>
      </div>

      {/* Copy */}
      <h1 className="mb-1 text-[36px] font-extrabold leading-tight tracking-tight text-white">
        Sent. Done.
      </h1>
      <p className="mb-8 text-sm text-white/40">Today, {timeStr}</p>

      {/* Transfer summary card */}
      <div className="mb-10 w-full max-w-xs rounded-3xl border border-white/[0.08] bg-white/[0.05] p-5">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/40">Amount</span>
            <span
              className="text-base font-extrabold text-teal"
              style={{
                fontVariantNumeric: 'tabular-nums',
                fontFeatureSettings: '"tnum" 1',
              }}
            >
              {formatCurrency(numeric, displayCurrency)}
            </span>
          </div>

          <div className="h-px bg-white/[0.07]" />

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/40">To</span>
            <div className="text-right">
              <p className="text-sm font-semibold leading-tight text-white">{recipient.name}</p>
              <p className="mt-0.5 text-xs text-white/40">{recipient.bankName}</p>
            </div>
          </div>

          <div className="h-px bg-white/[0.07]" />

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-white/40">Status</span>
            <span className="rounded-full bg-teal/10 px-2.5 py-1 text-xs font-semibold text-teal">
              Completed
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex w-full max-w-xs flex-col gap-3">
        <Link href="/demo/home" className="w-full">
          <Button fullWidth size="lg">
            Back to Home
          </Button>
        </Link>
        <Button fullWidth size="lg" variant="secondary" onClick={onSendAnother}>
          Send Another
        </Button>
      </div>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#14B8A6"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
