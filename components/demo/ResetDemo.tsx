'use client'

import { useState } from 'react'
import { useDemoSession } from '@/lib/demo-store'

/** Clears the saved demo account, after a second tap to confirm. */
export default function ResetDemo({ label = 'Reset demo' }: { label?: string }) {
  const { reset } = useDemoSession()
  const [asking, setAsking] = useState(false)

  if (!asking)
    return (
      <button
        onClick={() => setAsking(true)}
        className="text-xs font-semibold text-red-400 transition-colors hover:text-red-300"
      >
        {label}
      </button>
    )

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-xs leading-relaxed text-white/60">
        This clears your account, balance and history from this browser.
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => setAsking(false)}
          className="rounded-full bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white/70 transition-colors hover:text-white"
        >
          Keep it
        </button>
        <button
          onClick={reset}
          className="rounded-full bg-red-500/15 px-4 py-2 text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/25"
        >
          Yes, reset
        </button>
      </div>
    </div>
  )
}
