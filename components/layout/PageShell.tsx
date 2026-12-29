import { ReactNode } from 'react'
import { Daylight } from '@/components/ui'
import AppHeader from './AppHeader'

interface PageShellProps {
  children: ReactNode
  /** Sits in the light, above the horizon */
  hero: ReactNode
}

export default function PageShell({ children, hero }: PageShellProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-white">
      <Daylight horizon className="pb-12">
        <div className="mx-auto w-full max-w-4xl">
          <AppHeader />
          {hero}
        </div>
      </Daylight>

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-4xl flex-1 flex-col pb-24 lg:pb-8"
      >
        {children}
      </main>
    </div>
  )
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-5 pt-3">
      <h1 className="text-[29px] leading-tight">{title}</h1>
      {subtitle && <p className="mt-1 text-[15px]">{subtitle}</p>}
    </div>
  )
}
