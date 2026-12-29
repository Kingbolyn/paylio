import Link from 'next/link'

export const metadata = {
  title: 'Product — Paylio',
  description: 'A complete look at everything Paylio does. Built for real life.',
}

const pillars = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 10h18" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="7" cy="15" r="1" fill="currentColor" />
      </svg>
    ),
    title: 'Smart Accounts',
    body: 'One account that holds, moves, and grows your money. Naira-native, with multi-currency wallets on the roadmap.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12h14M12 5l7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Instant Transfers',
    body: 'Send to any Nigerian bank in under 3 seconds. Track every transfer with real-time status and full receipt history.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9 12l2 2.5 4-4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: 'Bank-Grade Security',
    body: 'Biometric lock, fraud monitoring, and 256-bit encryption on every transaction. Built with zero-trust principles.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 3h18v5H3zM3 11h18v5H3zM3 19h18v2H3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M7 6h1M7 14h1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Spending Insights',
    body: 'Auto-categorised expenses, weekly summaries, and trend charts that actually explain where your money goes.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 15h10M7 11h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: 'Virtual & Physical Cards',
    body: 'Create unlimited virtual cards for online spending. Order a physical card that works worldwide.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    ),
    title: 'API Access',
    body: 'Integrate Paylio into your own product. RESTful API, webhooks, and sandbox environment available to all developers.',
  },
]

const timeline = [
  { phase: 'Launched', label: 'Personal accounts, transfers, virtual cards, spending insights' },
  { phase: 'Q4 2026', label: 'Physical cards shipping, biometric auth upgrade' },
  { phase: 'Q1 2027', label: 'Business accounts, team spending, invoice tools' },
  { phase: '2027', label: 'Multi-currency wallets, international transfers' },
]

export default function ProductPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,#ebf6f3,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-wash px-3.5 py-1.5 text-xs font-semibold text-teal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
            Product Overview
          </div>
          <h1 className="mb-6 text-5xl font-medium leading-[0.95] tracking-tight lg:text-7xl">
            Everything you need,{' '}
            <span className="bg-gradient-to-r from-teal to-teal bg-clip-text text-transparent">
              nothing you don&apos;t.
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-soft">
            Paylio is a complete financial platform built for clarity. No hidden fees, no confusing
            dashboards, no unnecessary complexity.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/demo/home"
              className="inline-flex h-12 items-center rounded-[14px] bg-navy px-7 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
            >
              Try the Demo
            </Link>
            <Link
              href="/features"
              className="inline-flex h-12 items-center gap-1.5 rounded-[14px] border border-line px-7 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
            >
              See Features
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard mockup */}
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-line bg-white px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-mist" />
              <span className="h-3 w-3 rounded-full bg-mist" />
              <span className="h-3 w-3 rounded-full bg-mist" />
              <div className="mx-4 flex h-6 flex-1 items-center rounded bg-mist px-3">
                <span className="text-[11px] text-soft">paylio-taupe.vercel.app/demo</span>
              </div>
            </div>
            {/* Dashboard layout */}
            <div className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-3">
              {/* Balance card */}
              <div className="rounded-xl bg-gradient-to-br from-[#cfe9e0] to-[#fce6c2] p-6 lg:col-span-2">
                <p className="mb-1 text-xs font-semibold text-navy">Total Balance</p>
                <p
                  className="mb-6 text-4xl font-medium tracking-tight text-navy"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  ₦487,350.00
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {['Send', 'Receive', 'Top Up'].map((a) => (
                    <div key={a} className="rounded-lg bg-white/65 p-3 text-center">
                      <p className="text-xs font-medium text-navy">{a}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Stats */}
              <div className="flex flex-col gap-4">
                <div className="rounded-xl border border-line bg-mist p-4">
                  <p className="mb-1 text-xs text-soft">Income this month</p>
                  <p
                    className="text-2xl font-semibold text-teal"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    +₦770K
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-mist p-4">
                  <p className="mb-1 text-xs text-soft">Spent this month</p>
                  <p
                    className="text-2xl font-semibold text-navy"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    ₦163.4K
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-mist p-4">
                  <p className="mb-1 text-xs text-soft">Active cards</p>
                  <p className="text-2xl font-semibold text-navy">3</p>
                </div>
              </div>
              {/* Transactions */}
              <div className="rounded-xl border border-line bg-mist p-4 lg:col-span-3">
                <p className="mb-3 text-xs font-semibold text-soft">Recent Transactions</p>
                {[
                  { name: 'Bolt', time: '8:14 AM', amount: '-₦2,800', neg: true },
                  {
                    name: 'Salary — Tech Corp',
                    time: 'Yesterday',
                    amount: '+₦450,000',
                    neg: false,
                  },
                  { name: 'Shoprite', time: '2 days ago', amount: '-₦12,500', neg: true },
                  { name: 'Netflix', time: '3 days ago', amount: '-₦4,200', neg: true },
                ].map((tx) => (
                  <div
                    key={tx.name}
                    className="flex items-center justify-between border-b border-line py-2.5 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-line" />
                      <div>
                        <p className="text-sm text-navy">{tx.name}</p>
                        <p className="text-xs text-soft">{tx.time}</p>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-semibold tabular-nums ${tx.neg ? 'text-navy' : 'text-teal'}`}
                    >
                      {tx.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product pillars */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">Six core pillars</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              One product. Six things it does well.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl border border-line bg-mist p-7 transition-all duration-200 hover:border-teal/25 hover:bg-line"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-teal/25 bg-wash text-teal">
                  {p.icon}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-navy">{p.title}</h3>
                <p className="text-sm leading-relaxed text-soft">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">Roadmap</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              Where we&apos;re headed
            </h2>
          </div>
          <div className="relative">
            <div className="absolute bottom-0 left-[15px] top-0 w-px bg-mist" />
            <div className="flex flex-col gap-10 pl-10">
              {timeline.map((item, i) => (
                <div key={item.phase} className="relative">
                  <div
                    className={`absolute -left-[34px] top-0.5 h-4 w-4 rounded-full border-2 ${i === 0 ? 'border-teal bg-wash' : 'border-line bg-white'}`}
                  />
                  <p
                    className={`mb-1 text-sm font-semibold ${i === 0 ? 'text-teal' : 'text-soft'}`}
                  >
                    {item.phase}
                  </p>
                  <p className="text-sm leading-relaxed text-navy">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="mb-5 text-4xl font-medium tracking-tight lg:text-5xl">Ready to try it?</h2>
          <p className="mb-10 text-lg text-soft">
            The full product is interactive in the demo. No signup, no friction.
          </p>
          <Link
            href="/demo/home"
            className="inline-flex h-12 items-center rounded-[14px] bg-navy px-8 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
          >
            Open the Demo App
          </Link>
        </div>
      </section>
    </div>
  )
}
