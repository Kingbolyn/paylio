import { Recipient } from '@/types'
import { Avatar } from '@/components/ui'
import { maskAccountNumber } from '@/lib/utils'

interface RecipientCardProps {
  recipient: Recipient
  onSelect: (r: Recipient) => void
  compact?: boolean
}

export default function RecipientCard({
  recipient,
  onSelect,
  compact = false,
}: RecipientCardProps) {
  if (compact) {
    return (
      <button
        onClick={() => onSelect(recipient)}
        className="group flex flex-shrink-0 flex-col items-center gap-2"
      >
        <Avatar
          initials={recipient.avatarInitials}
          colorSeed={recipient.name}
          size="lg"
          className="transition-transform duration-150 group-active:opacity-80"
        />
        <span className="max-w-[56px] truncate text-center text-xs font-semibold leading-tight text-navy transition-colors group-hover:text-navy">
          {recipient.name.split(' ')[0]}
        </span>
      </button>
    )
  }

  return (
    <button
      onClick={() => onSelect(recipient)}
      className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left transition-colors duration-100 hover:bg-mist active:bg-mist"
    >
      <Avatar initials={recipient.avatarInitials} colorSeed={recipient.name} size="md" />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-tight text-navy">{recipient.name}</p>
        <p className="mt-0.5 truncate text-xs text-soft">
          {recipient.bankName}&nbsp;·&nbsp;
          {maskAccountNumber(recipient.accountNumber)}
        </p>
      </div>

      <ChevronRight />
    </button>
  )
}

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#56647b"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}
