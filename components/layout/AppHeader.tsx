'use client'

import { useDemoStore } from '@/lib/demo-store'
import Link from 'next/link'
import PayloLogo from '@/components/marketing/PayloLogo'

function getGreeting(): string {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'Good morning'
  if (h >= 12 && h < 17) return 'Good afternoon'
  if (h >= 17 && h < 22) return 'Good evening'
  return 'Hey'
}

export default function AppHeader() {
  const { userName } = useDemoStore()
  const firstName = userName.split(/\s+/)[0] ?? userName

  return (
    <header className="pt-safe-top flex items-center justify-between px-5 pb-1 pt-3">
      <p className="text-[15px] font-medium">
        {getGreeting()}, {firstName}
      </p>
      <div className="-mr-2 flex items-center gap-1">
        {/* Back to the site, mobile only. The sidebar covers it on desktop. */}
        <Link href="/" aria-label="Back to Paylio" className="p-2 text-current lg:hidden">
          <PayloLogo size={24} wordmark={false} />
        </Link>
        <NotificationButton />
      </div>
    </header>
  )
}

function NotificationButton() {
  return (
    <button
      aria-label="Notifications"
      className="relative flex h-11 w-11 items-center justify-center rounded-full transition-transform active:opacity-80"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
      <span className="absolute right-[13px] top-[11px] h-[7px] w-[7px] rounded-full bg-current" />
    </button>
  )
}
