'use client'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function HomeError({ reset }: Props) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="mb-6 select-none text-7xl font-medium leading-none text-soft">!</p>
      <h2 className="mb-2 text-lg font-semibold text-navy">Something went wrong</h2>
      <p className="mb-8 max-w-xs text-sm leading-relaxed text-soft">
        This screen ran into a problem. Your account and balance are safe. Try reloading.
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
