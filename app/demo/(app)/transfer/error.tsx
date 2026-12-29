'use client'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function TransferError({ reset }: Props) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="mb-6 select-none text-7xl font-medium leading-none text-soft">!</p>
      <h2 className="mb-2 text-lg font-semibold text-navy">Transfer unavailable</h2>
      <p className="mb-8 max-w-xs text-sm leading-relaxed text-soft">
        The transfer screen ran into a problem. No money has moved. Try again.
      </p>
      <button
        onClick={reset}
        className="h-11 rounded-[14px] bg-navy px-7 text-sm font-semibold text-white transition-all hover:bg-navy-soft active:scale-[0.97]"
      >
        Try again
      </button>
    </div>
  )
}
