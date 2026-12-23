import type { ReactNode } from 'react'

/** Keeps the contact list and keypad at a comfortable width on desktop. */
export default function TransferLayout({ children }: { children: ReactNode }) {
  return <div className="w-full lg:mx-auto lg:max-w-xl">{children}</div>
}
