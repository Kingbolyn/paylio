import Link from 'next/link'

export const metadata = {
  title: 'Cards — Paylio',
  description: 'Virtual and physical cards built for total control.',
}

const cardFeatures = [
  {
    title: 'Create a virtual card in seconds',
    body: 'Name it, set a limit, and start using it. Virtual cards work everywhere online that accepts Mastercard, and they keep your real account number completely hidden.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 9v6M9 12h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Per-card spending limits',
    body: 'Cap what each card can spend per day, per transaction, or in total. Create a card for your Netflix subscription that literally cannot be used anywhere else.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: 'Freeze any card instantly',
    body: 'See a charge you do not recognise? Freeze that card in one tap. Nothing else is affected. Your account stays live, every other card keeps working.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2v20M2 7l10 5 10-5M2 17l10-5 10 5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Physical card, worldwide',
    body: 'Order a physical Mastercard from the app. Ships to any address in Nigeria. Works at ATMs and POS terminals in over 150 countries.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
  },
]

export default function CardsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,#ebf6f3,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-wash px-3.5 py-1.5 text-xs font-semibold text-teal">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
                Cards
              </div>
              <h1 className="mb-6 text-5xl font-medium leading-[0.95] tracking-tight lg:text-6xl">
                Control every card.{' '}
                <span className="bg-gradient-to-r from-teal to-teal bg-clip-text text-transparent">
                  From one place.
                </span>
              </h1>
              <p className="mb-10 max-w-lg text-lg leading-relaxed text-soft">
                Virtual cards for online spending. A physical card for everywhere else. Each one
                fully controllable from the app, no bank branch required.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/demo/cards"
                  className="inline-flex h-12 items-center rounded-[14px] bg-navy px-7 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
                >
                  See the Cards Screen
                </Link>
                <Link
                  href="/demo/home"
                  className="inline-flex h-12 items-center rounded-[14px] border border-line px-7 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
                >
                  Try the Demo
                </Link>
              </div>
            </div>

            {/* Card stack visual */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative h-64 w-80">
                {/* Card 3 (back) */}
                <div className="absolute left-8 top-8 h-40 w-64 rotate-6 transform rounded-2xl bg-violet shadow-lift" />
                {/* Card 2 (mid) */}
                <div className="absolute left-4 top-4 h-40 w-64 rotate-3 transform rounded-2xl bg-navy shadow-lift" />
                {/* Card 1 (front) */}
                <div className="absolute left-0 top-0 h-40 w-64 overflow-hidden rounded-2xl bg-teal shadow-lift">
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
                  <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-white/10" />
                  <div className="relative flex h-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <div className="h-6 w-8 rounded bg-white/40" />
                      <svg width="28" height="18" viewBox="0 0 28 18" fill="none">
                        <circle cx="10" cy="9" r="9" fill="white" fillOpacity="0.3" />
                        <circle cx="18" cy="9" r="9" fill="white" fillOpacity="0.3" />
                      </svg>
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-white">•••• •••• •••• 4291</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-white">Adebayo Okafor</p>
                        <p className="text-xs text-white">09/27</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">What you get</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              Cards built around control.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cardFeatures.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-line bg-mist p-8 transition-all duration-200 hover:border-teal/25 hover:bg-line"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-teal/25 bg-wash text-teal">
                  {f.icon}
                </div>
                <h3 className="mb-3 text-lg font-semibold text-navy">{f.title}</h3>
                <p className="text-sm leading-relaxed text-soft">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison: virtual vs physical */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">Virtual vs Physical</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                type: 'Virtual Card',
                badge: 'Instant',
                color: 'border-teal/25 bg-wash',
                badgeColor: 'bg-wash text-teal',
                points: [
                  'Ready in under 10 seconds',
                  'Unique number per card, real account hidden',
                  'Set a spending cap on creation',
                  'Delete and replace at any time',
                  'Works on any online Mastercard merchant',
                ],
              },
              {
                type: 'Physical Card',
                badge: 'Ships to you',
                color: 'border-line bg-mist',
                badgeColor: 'bg-mist text-soft',
                points: [
                  'Ships to any Nigerian address',
                  'Works at ATMs globally',
                  'Contactless NFC payments',
                  'Freeze from the app without cutting the card',
                  'Linked directly to your Paylio balance',
                ],
              },
            ].map((card) => (
              <div key={card.type} className={`rounded-2xl border ${card.color} p-8`}>
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-xl font-medium text-navy">{card.type}</h3>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${card.badgeColor}`}
                  >
                    {card.badge}
                  </span>
                </div>
                <ul className="space-y-3">
                  {card.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border border-teal/25 bg-wash">
                        <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2 6l3 3 5-5"
                            stroke="#0a7a70"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-sm text-soft">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="mb-5 text-4xl font-medium tracking-tight">
            Your first virtual card takes 10 seconds.
          </h2>
          <p className="mb-10 text-soft">
            Try it now in the demo. No signup, no real card required.
          </p>
          <Link
            href="/demo/cards"
            className="inline-flex h-12 items-center rounded-[14px] bg-navy px-8 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
          >
            Open the Cards Screen
          </Link>
        </div>
      </section>
    </div>
  )
}
