import Link from 'next/link'
import MockIcon, { type MockIconName } from './MockIcon'

const bullets = [
  'Instant Transfers — Any Nigerian bank, under ten seconds.',
  'Spending Breakdown — Category-level charts updated after every transaction.',
  'Bill Payments — DSTV, EKEDC, airtime. No switching apps.',
  'Virtual Cards — Separate card per service. Freeze or delete in one tap.',
  'Live Alerts — Threshold-based notifications you configure, not us.',
]

export default function ProductShowcase() {
  return (
    <section className="overflow-hidden py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Dual phone mockup */}
          <div className="relative order-2 flex justify-center lg:order-1 lg:justify-start">
            <div
              className="pointer-events-none absolute inset-0 opacity-25 blur-3xl"
              style={{
                background: 'radial-gradient(ellipse at center, #ebf6f3, transparent 70%)',
              }}
            />
            <div className="relative flex items-end gap-4">
              <div
                className="relative hidden w-[190px] translate-y-8 overflow-hidden rounded-[34px] sm:block"
                style={{
                  background: '#ffffff',
                  border: '5px solid #0b1e3d',
                }}
              >
                <div className="min-h-[380px] bg-white px-3 pb-4 pt-7">
                  <p className="text-[8px] text-soft">Spent this month</p>
                  <p className="mb-5 text-lg font-medium tabular-nums text-navy">₦163.4K</p>
                  {[
                    ['Shopping', '#6a55cf', 59],
                    ['Food', '#0a7a70', 18],
                    ['Transport', '#0b1e3d', 13],
                    ['Bills', '#8fa3b8', 10],
                  ].map(([label, colour, share]) => (
                    <div key={label} className="mb-4">
                      <div className="mb-1.5 flex justify-between text-[8px] font-medium text-navy">
                        <span>{label}</span>
                        <span className="tabular-nums">{share}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-mist">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${share}%`, background: String(colour) }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div
                className="relative z-10 w-[210px] overflow-hidden rounded-[38px]"
                style={{
                  background: '#ffffff',
                  border: '5px solid #0b1e3d',
                  boxShadow: '0 30px 60px -28px rgb(11 30 61 / 0.4)',
                }}
              >
                <div className="min-h-[420px] bg-white px-3.5 pb-4 pt-8">
                  <div className="mb-4 flex items-center gap-1.5">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-[8px] font-semibold text-white">
                      AO
                    </div>
                    <p className="text-[10px] font-semibold text-navy">Adebayo</p>
                  </div>
                  <div
                    className="mb-3 rounded-xl p-3"
                    style={{
                      background: 'linear-gradient(#cfe9e0, #fce6c2)',
                    }}
                  >
                    <p className="mb-0.5 text-[7px] text-navy">Total Balance</p>
                    <p
                      className="text-xl font-medium text-navy"
                      style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                      ₦2,560,450.50
                    </p>
                    <p className="mt-0.5 text-[7px] text-teal">+12.6% from last month</p>
                    <div className="mt-2.5 flex gap-2">
                      <div className="flex h-6 flex-1 items-center justify-center rounded-lg bg-navy text-[7px] font-semibold text-white">
                        Send Money
                      </div>
                      <div className="flex h-6 flex-1 items-center justify-center rounded-lg bg-white/65 text-[7px] font-semibold text-navy">
                        Add Money
                      </div>
                    </div>
                  </div>
                  <p className="mb-2 text-[8px] font-semibold text-navy">Recent Transactions</p>
                  {(
                    [
                      { n: 'Netflix', a: '-₦4,500', c: '#0b1e3d', icon: 'subscription' },
                      { n: 'Salary', a: '+₦450K', c: '#0a7a70', icon: 'income' },
                      { n: 'Shoprite', a: '-₦12.5K', c: '#0b1e3d', icon: 'shopping' },
                    ] satisfies { n: string; a: string; c: string; icon: MockIconName }[]
                  ).map((t) => (
                    <div
                      key={t.n}
                      className="flex items-center justify-between border-b border-line py-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex h-5 w-5 items-center justify-center rounded-lg bg-mist">
                          <MockIcon name={t.icon} color="#56647b" size={9} />
                        </div>
                        <p className="text-[7px] text-navy">{t.n}</p>
                      </div>
                      <p
                        className="text-[8px] font-semibold"
                        style={{ color: t.c, fontVariantNumeric: 'tabular-nums' }}
                      >
                        {t.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <p className="text-xs font-semibold" style={{ color: '#0a7a70' }}>
              Product
            </p>
            <h2 className="text-4xl font-medium leading-tight tracking-tight lg:text-5xl">
              Every naira, <br className="hidden sm:block" />
              <span>one screen.</span>
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#56647b' }}>
              Income, transactions, and spending patterns — one dashboard. Quick actions up front,
              full history one tap away. No app-switching.
            </p>
            <ul className="mt-1 flex flex-col gap-3.5">
              {bullets.map((item) => {
                const [title, desc] = item.split(' — ')
                return (
                  <li key={title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-wash">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0a7a70"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-navy">{title}</span>
                      <span className="text-sm text-soft"> — {desc}</span>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="mt-2 flex gap-3">
              <Link
                href="/demo/home"
                className="inline-flex h-11 items-center justify-center rounded-[14px] bg-navy px-6 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
              >
                Get Started
              </Link>
              <Link
                href="/product"
                className="inline-flex h-11 items-center justify-center rounded-[14px] border border-line px-6 text-sm font-semibold text-navy transition-all hover:bg-line hover:text-navy"
              >
                View Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
