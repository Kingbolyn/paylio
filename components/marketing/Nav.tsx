'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useLight } from '@/components/ui'
import PayloLogo from '@/components/marketing/PayloLogo'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Product', href: '/product' },
  { label: 'Features', href: '/features' },
  { label: 'Security', href: '/security' },
  { label: 'Cards', href: '/cards' },
  { label: 'Insights', href: '/insights' },
  { label: 'Developers', href: '/developers' },
  { label: 'About', href: '/about' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Only the home page puts the header over the evening light
  const overEvening = useLight() === 'evening' && pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-line bg-white/95 backdrop-blur-md'
            : open
              ? 'bg-white'
              : 'bg-transparent',
          overEvening ? 'text-white' : 'text-navy'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 lg:h-[72px] lg:px-8">
          {/* Logo */}
          <Link href="/" aria-label="Paylio home" className="text-current hover:text-current">
            <PayloLogo size={32} wordmark />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            {links.map((link) => {
              const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-150',
                    'text-current hover:text-current hover:underline hover:underline-offset-4',
                    active && 'underline underline-offset-4'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/demo/home"
              className={cn(
                'hidden h-9 items-center justify-center rounded-[14px] px-5 text-sm font-semibold transition-all duration-150 active:scale-[0.97] sm:inline-flex',
                overEvening
                  ? 'bg-white text-navy hover:bg-white hover:text-navy'
                  : 'bg-navy text-white hover:bg-navy-soft hover:text-white'
              )}
            >
              Get Started
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg transition-colors hover:bg-line lg:hidden"
            >
              <span
                className={cn(
                  'h-[1.5px] w-5 rounded-full bg-current transition-all duration-200',
                  open && 'translate-y-[6.5px] rotate-45'
                )}
              />
              <span
                className={cn(
                  'h-[1.5px] w-5 rounded-full bg-current transition-all duration-200',
                  open && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'h-[1.5px] w-5 rounded-full bg-current transition-all duration-200',
                  open && '-translate-y-[6.5px] -rotate-45'
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" />
          <nav
            id="mobile-nav"
            className="absolute left-0 right-0 top-16 flex flex-col gap-1 overflow-y-auto border-b border-line bg-white px-5 py-4"
            style={{ maxHeight: 'calc(100vh - 4rem)' }}
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            {links.map((link) => {
              const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-xl px-4 py-3 text-sm font-medium transition-all duration-150',
                    active ? 'bg-wash text-teal' : 'text-navy hover:bg-line hover:text-navy'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="mt-2 border-t border-line pt-2">
              <Link
                href="/demo/home"
                className="flex h-11 items-center justify-center rounded-[14px] bg-navy text-sm font-semibold text-white transition-all hover:bg-navy-soft"
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
