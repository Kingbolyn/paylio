'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import AddMoneySheet from '@/components/demo/AddMoneySheet'

const action =
  'flex h-[50px] items-center justify-center rounded-[14px] text-[15px] font-medium transition-colors active:scale-[0.98]'
const quiet = 'bg-mist text-navy hover:bg-line hover:text-navy'

export default function QuickActions() {
  const [showAdd, setShowAdd] = useState(false)

  return (
    <>
      <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-2 lg:max-w-xl">
        <Link
          href="/demo/transfer"
          className={cn(action, 'bg-navy text-white hover:bg-navy-soft hover:text-white')}
        >
          Send
        </Link>
        <button onClick={() => setShowAdd(true)} className={cn(action, quiet)}>
          Add
        </button>
        <Link href="/demo/transfer" className={cn(action, quiet)}>
          Top up
        </Link>
        <Link href="/demo/history" className={cn(action, quiet)}>
          History
        </Link>
      </div>

      {showAdd && <AddMoneySheet onClose={() => setShowAdd(false)} />}
    </>
  )
}
