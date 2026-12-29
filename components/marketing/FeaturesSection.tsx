import Link from 'next/link'
import { Landmark, ArrowLeftRight, BarChart3, ShieldCheck } from 'lucide-react'

export default function FeaturesSection() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <p className="mb-4 text-xs font-semibold" style={{ color: '#0a7a70' }}>
            What&apos;s inside
          </p>
          <h2 className="mb-5 text-4xl font-medium tracking-tight lg:text-5xl">
            Four things. Done right.
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: '#56647b' }}>
            No bloat. No 47 features you&apos;ll never use. Just the four things that actually
            matter when money&apos;s involved.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Banking — wide */}
          <Link
            href="/product"
            className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:scale-[1.015] lg:col-span-2"
            style={{
              background: 'linear-gradient(135deg, #ebf6f3 0%, #ebf6f3 100%)',
              border: '1px solid #c4ddd8',
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(ellipse at 20% 20%, #ebf6f3 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    background: '#ebf6f3',
                    boxShadow: 'none',
                  }}
                >
                  <Landmark size={22} color="#0a7a70" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-navy">Banking</h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: '#56647b', maxWidth: '300px' }}
                  >
                    Your balance, statements, and multiple accounts on one screen. No switching
                    apps, no logging in twice.
                  </p>
                </div>
              </div>
              {/* Mini balance widget */}
              <div
                className="hidden shrink-0 rounded-2xl p-4 sm:block"
                style={{
                  background: '#f1f5f4',
                  border: '1px solid #e2e7e8',
                  minWidth: '152px',
                }}
              >
                <p className="mb-1 text-[10px] font-semibold" style={{ color: '#56647b' }}>
                  Balance
                </p>
                <p
                  className="mb-0.5 text-2xl font-medium text-navy"
                  style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.03em' }}
                >
                  ₦487K
                </p>
                <p className="text-xs font-semibold" style={{ color: '#0a7a70' }}>
                  +12.6% this month
                </p>
              </div>
            </div>
            <div
              className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-semibold"
              style={{ color: '#0a7a70' }}
            >
              Learn more
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Security — tall (row-span-2) */}
          <Link
            href="/security"
            className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:scale-[1.015] lg:row-span-2"
            style={{
              background: 'linear-gradient(160deg, #ece8fa 0%, #ece8fa 100%)',
              border: '1px solid #d9d2f3',
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(ellipse at 50% 20%, #ece8fa 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10 flex h-full flex-col gap-5">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: '#ece8fa',
                  boxShadow: 'none',
                }}
              >
                <ShieldCheck size={22} color="#6a55cf" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-navy">Security</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#56647b' }}>
                  Biometrics, 2FA, and real-time alerts. You set the thresholds — Paylio watches.
                </p>
              </div>
              <ul className="flex flex-col gap-3">
                {[
                  'Biometric login',
                  '2-factor auth',
                  'Active device list',
                  'Configurable alerts',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: '#6a55cf', boxShadow: '0 0 6px #6a55cf' }}
                    />
                    <span className="text-sm font-medium" style={{ color: '#0b1e3d' }}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-auto flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: '#6a55cf' }}
              >
                Learn more
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Transfers */}
          <Link
            href="/features"
            className="group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:scale-[1.015]"
            style={{
              background: 'linear-gradient(135deg, #ece8fa 0%, #ece8fa 100%)',
              border: '1px solid #d9d2f3',
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(ellipse at 80% 80%, #ece8fa 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10 flex flex-col gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: '#ece8fa',
                  boxShadow: '0 0 24px #ece8fa',
                }}
              >
                <ArrowLeftRight size={22} color="#6a55cf" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="mb-1.5 text-base font-semibold text-navy">Transfers</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#56647b' }}>
                  Any Nigerian bank. Under ten seconds. No cut-off times.
                </p>
              </div>
              <div
                className="flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: '#6a55cf' }}
              >
                Learn more
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* Insights */}
          <Link
            href="/insights"
            className="group relative overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:scale-[1.015]"
            style={{
              background: 'linear-gradient(135deg, #ece8fa 0%, #ece8fa 100%)',
              border: '1px solid #d9d2f3',
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: 'radial-gradient(ellipse at 20% 80%, #ece8fa 0%, transparent 70%)',
              }}
            />
            <div className="relative z-10 flex flex-col gap-4">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
                style={{
                  background: '#ece8fa',
                  boxShadow: 'none',
                }}
              >
                <BarChart3 size={22} color="#6a55cf" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <h3 className="mb-1.5 text-base font-semibold text-navy">Insights</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#56647b' }}>
                  Category charts updated after every transaction. Know exactly where it&apos;s
                  going.
                </p>
              </div>
              <div
                className="flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: '#6a55cf' }}
              >
                Learn more
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
