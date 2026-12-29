'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type Light = 'morning' | 'afternoon' | 'evening'

export function lightAt(hour: number): Light {
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  return 'evening'
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000)
  return () => clearInterval(timer)
}

/** Morning on the server, then the visitor's own hour once the page is running. */
export function useLight(): Light {
  return useSyncExternalStore(
    subscribe,
    () => lightAt(new Date().getHours()),
    () => 'morning'
  )
}

interface DaylightProps {
  children?: ReactNode
  className?: string
  horizon?: boolean
  swell?: boolean
}

export default function Daylight({ children, className, horizon, swell }: DaylightProps) {
  const light = useLight()
  return (
    <div
      data-light={light}
      className={cn(
        'daylight',
        horizon && 'daylight-horizon',
        swell && 'daylight-swell',
        className
      )}
    >
      <span className="daylight-layer daylight-morning" aria-hidden="true" />
      <span className="daylight-layer daylight-afternoon" aria-hidden="true" />
      <span className="daylight-layer daylight-evening" aria-hidden="true" />
      {children}
    </div>
  )
}
