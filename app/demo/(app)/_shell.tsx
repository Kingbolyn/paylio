'use client'

import { type ReactNode } from 'react'
import { DemoProvider, useDemoSession } from '@/lib/demo-store'
import AccountOpening from '@/components/demo/AccountOpening'
import LoginGate from '@/components/demo/LoginGate'
import SidebarNav from '@/components/layout/SidebarNav'
import { BottomNav } from '@/components/layout'

function Inner({ children }: { children: ReactNode }) {
  const { ready, account, unlocked } = useDemoSession()

  // Hold a quiet screen until the saved account is read, so nobody sees the
  // opening steps flash past on a return visit
  if (!ready) return <div className="min-h-dvh bg-[#08091A]" aria-busy="true" />
  if (!account) return <AccountOpening />
  if (!unlocked) return <LoginGate />

  return (
    <div className="flex min-h-dvh overflow-x-hidden bg-[#060714]">
      {/* Desktop sidebar — hidden on mobile */}
      <SidebarNav />

      {/* Content area */}
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col overflow-x-hidden">
        <div id="app-shell" className="relative flex min-h-dvh w-full flex-col bg-navy">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy focus:shadow-teal"
          >
            Skip to main content
          </a>
          <p className="flex h-7 items-center justify-center bg-violet/20 px-4 text-center text-[11px] font-medium text-white/75">
            Demo account. All money here is pretend.
          </p>
          {/* Full-height screens give back the 28px the demo label takes */}
          <div className="flex w-full flex-1 flex-col lg:mx-auto lg:max-w-4xl [&_.min-h-dvh]:min-h-[calc(100dvh-28px)]">
            {children}
          </div>
          {/* Bottom nav hidden on desktop — sidebar handles it */}
          <div className="lg:hidden">
            <BottomNav />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DemoShell({ children }: { children: ReactNode }) {
  return (
    <DemoProvider>
      <Inner>{children}</Inner>
    </DemoProvider>
  )
}
