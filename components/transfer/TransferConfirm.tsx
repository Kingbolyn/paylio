import { Recipient } from '@/types'
import { Avatar, Button, Card } from '@/components/ui'
import { roundMoney, transferFee } from '@/lib/bank'
import { useDemoStore } from '@/lib/demo-store'

interface TransferConfirmProps {
  recipient: Recipient
  /** In naira */
  amount: number
  note: string
  onConfirm: () => void
  onBack: () => void
}

export default function TransferConfirm({
  recipient,
  amount,
  note,
  onConfirm,
  onBack,
}: TransferConfirmProps) {
  const { formatMoney, balance } = useDemoStore()
  const fee = transferFee(amount, recipient.bankName)
  const total = roundMoney(amount + fee)

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-xl flex-col bg-white">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pb-5 pt-4">
        <button
          onClick={onBack}
          aria-label="Back"
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-mist text-navy transition-all hover:bg-line hover:text-navy"
        >
          <BackIcon />
        </button>
        <h1 className="text-lg font-semibold text-navy">Confirm Transfer</h1>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-5">
        {/* Amount */}
        <Card variant="teal" padding="lg" className="flex flex-col items-center gap-1 text-center">
          <p className="mb-1 text-xs font-semibold text-soft">You are sending</p>
          <span
            className="max-w-full break-words text-[36px] font-medium leading-none text-teal"
            style={{
              fontVariantNumeric: 'tabular-nums',
              fontFeatureSettings: '"tnum" 1',
              letterSpacing: '-0.04em',
            }}
          >
            {formatMoney(amount)}
          </span>
        </Card>

        {/* Recipient */}
        <Card padding="md">
          <p className="mb-3 text-xs font-semibold text-soft">To</p>
          <div className="flex items-center gap-3">
            <Avatar initials={recipient.avatarInitials} colorSeed={recipient.name} size="lg" />
            <div>
              <p className="text-base font-semibold leading-tight text-navy">{recipient.name}</p>
              <p className="mt-0.5 text-sm text-soft">
                {recipient.bankName}&nbsp;·&nbsp;
                {recipient.accountNumber}
              </p>
            </div>
          </div>
        </Card>

        {/* Cost */}
        <Card padding="md">
          <dl className="flex flex-col gap-2.5 text-sm">
            {[
              ['Fee', fee > 0 ? formatMoney(fee) : 'Free'],
              ['Total', formatMoney(total)],
              ['Balance after', formatMoney(roundMoney(balance - total))],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <dt className="text-soft">{label}</dt>
                <dd className="font-semibold tabular-nums text-navy">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        {/* Note */}
        {note && (
          <Card padding="md">
            <p className="mb-2 text-xs font-semibold text-soft">Note</p>
            <p className="text-sm text-navy">{note}</p>
          </Card>
        )}

        {/* Security notice */}
        <div className="flex items-start gap-2.5 px-1">
          <ShieldIcon />
          <p className="text-xs leading-relaxed text-soft">
            Check the name and account number. Once sent, a transfer cannot be reversed.
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3 px-5 pb-24 pt-4 lg:pb-8">
        <Button fullWidth size="lg" onClick={onConfirm}>
          Continue to PIN
        </Button>
        <Button fullWidth size="lg" variant="ghost" onClick={onBack}>
          Edit
        </Button>
      </div>
    </div>
  )
}

function BackIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#56647b"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 flex-shrink-0"
    >
      <path d="M12 3L4 7v5c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V7l-8-4Z" />
    </svg>
  )
}
