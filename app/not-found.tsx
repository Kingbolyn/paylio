import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'

export const metadata = {
  title: '404 — Paylio',
  description: 'This page does not exist.',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-5">
          {/* Atmosphere */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,#ebf6f3,transparent)]" />
          </div>

          <div className="relative max-w-lg text-center">
            {/* Large ghost number */}
            <p className="mb-6 select-none font-medium leading-none">404</p>

            <h1 className="mb-4 text-3xl font-medium tracking-tight sm:text-4xl">
              Page not found.
            </h1>
            <p className="mx-auto mb-10 max-w-sm leading-relaxed text-soft">
              This page does not exist or has been moved. The rest of Paylio is right where you left
              it.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex h-11 items-center rounded-[14px] bg-navy px-6 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
              >
                Back to Home
              </Link>
              <Link
                href="/demo/home"
                className="inline-flex h-11 items-center rounded-[14px] border border-line px-6 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
              >
                Open Demo
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
