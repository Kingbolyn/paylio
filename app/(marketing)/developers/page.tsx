import Link from 'next/link'

export const metadata = {
  title: 'Developers — Paylio',
  description: 'Build payments into your product with the Paylio API.',
}

const endpoints = [
  { method: 'POST', path: '/v1/transfers', desc: 'Initiate a bank transfer' },
  { method: 'GET', path: '/v1/transactions', desc: 'List account transactions' },
  { method: 'POST', path: '/v1/cards/virtual', desc: 'Create a virtual card' },
  { method: 'GET', path: '/v1/accounts/:id', desc: 'Retrieve account details' },
  { method: 'POST', path: '/v1/webhooks', desc: 'Register a webhook endpoint' },
  { method: 'GET', path: '/v1/balance', desc: 'Get real-time balance' },
]

const sdks = [
  { name: 'Node.js', icon: '⬡', install: 'npm install @paylio/node' },
  { name: 'Python', icon: '🐍', install: 'pip install paylio' },
  { name: 'Go', icon: '◈', install: 'go get github.com/paylio/go' },
  { name: 'PHP', icon: '🐘', install: 'composer require paylio/paylio-php' },
]

export default function DevelopersPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,#ebf6f3,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <div className="pt-4">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-wash px-3.5 py-1.5 text-xs font-semibold text-teal">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
                Developers
              </div>
              <h1 className="mb-6 text-5xl font-medium leading-[0.95] tracking-tight lg:text-6xl">
                Payments in your product.{' '}
                <span className="bg-gradient-to-r from-teal to-teal bg-clip-text text-transparent">
                  A few lines of code.
                </span>
              </h1>
              <p className="mb-8 max-w-lg text-lg leading-relaxed text-soft">
                The Paylio API is RESTful, predictable, and built for developers who value clarity
                over clever. One SDK, full coverage.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#sdks"
                  className="inline-flex h-11 items-center rounded-[14px] bg-navy px-6 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
                >
                  Get the SDK
                </Link>
                <Link
                  href="#sandbox"
                  className="inline-flex h-11 items-center rounded-[14px] border border-line px-6 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
                >
                  Try the Sandbox
                </Link>
              </div>
            </div>

            {/* Code sample */}
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
              <div className="flex items-center gap-2 border-b border-line bg-white px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="ml-2 text-xs text-soft">transfer.js</span>
              </div>
              <pre className="overflow-x-auto p-5 text-xs leading-relaxed">
                <code>
                  <span className="text-violet">const</span>
                  <span className="text-navy"> paylio </span>
                  <span className="text-violet">=</span>
                  <span className="text-navy"> </span>
                  <span className="text-violet">require</span>
                  <span className="text-navy">(</span>
                  <span className="text-teal">&apos;@paylio/node&apos;</span>
                  <span className="text-navy">){'\n'}</span>
                  <span className="text-navy">{'\n'}</span>
                  <span className="text-violet">const</span>
                  <span className="text-navy"> client </span>
                  <span className="text-violet">=</span>
                  <span className="text-navy"> </span>
                  <span className="text-violet">new</span>
                  <span className="text-navy"> paylio.</span>
                  <span className="text-navy">Client</span>
                  <span className="text-navy">({'\n'}</span>
                  <span className="text-navy"> apiKey: </span>
                  <span className="text-teal">process.env.PAYLIO_KEY{'\n'}</span>
                  <span className="text-navy">
                    {'}'}
                    {')'}
                    {'\n'}
                    {'\n'}
                  </span>
                  <span className="text-violet">const</span>
                  <span className="text-navy"> transfer </span>
                  <span className="text-violet">=</span>
                  <span className="text-violet"> await</span>
                  <span className="text-navy"> client.transfers.</span>
                  <span className="text-navy">create</span>
                  <span className="text-navy">({'\n'}</span>
                  <span className="text-navy"> amount: </span>
                  <span className="text-amber-800">2500000</span>
                  <span className="text-soft">
                    , {/* ₦25,000 in kobo */}
                    {'\n'}
                  </span>
                  <span className="text-navy"> currency: </span>
                  <span className="text-teal">&apos;NGN&apos;</span>
                  <span className="text-navy">,{'\n'}</span>
                  <span className="text-navy">
                    {' '}
                    recipient: {'{'}accountNumber, bankCode{'}'},{'\n'}
                  </span>
                  <span className="text-navy"> reference: </span>
                  <span className="text-teal">&apos;txn_01J9X4...&apos;{'\n'}</span>
                  <span className="text-navy">
                    {'}'}
                    {')'}
                    {'\n'}
                    {'\n'}
                  </span>
                  <span className="text-soft">
                    // ✓ transfer.status === &apos;success&apos;{'\n'}
                  </span>
                  <span className="text-soft">
                    // ✓ transfer.completedAt: &apos;2024-06-23T...&apos;
                  </span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold text-teal">API Reference</p>
            <h2 className="text-4xl font-medium tracking-tight">Core endpoints</h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            {endpoints.map((ep, i) => (
              <div
                key={ep.path}
                className={`flex flex-col gap-3 p-5 transition-colors hover:bg-line sm:flex-row sm:items-center ${i < endpoints.length - 1 ? 'border-b border-line' : ''}`}
              >
                <span
                  className={`w-14 flex-shrink-0 rounded-md px-2.5 py-1 text-center text-xs font-medium ${ep.method === 'POST' ? 'bg-wash text-teal' : 'bg-blue-400/15 text-violet'}`}
                >
                  {ep.method}
                </span>
                <code className="flex-1 font-mono text-sm text-navy">{ep.path}</code>
                <p className="text-sm text-soft">{ep.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section id="sdks" className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold text-teal">SDKs</p>
            <h2 className="text-4xl font-medium tracking-tight">
              Start in your language of choice.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sdks.map((sdk) => (
              <div
                key={sdk.name}
                className="rounded-2xl border border-line bg-mist p-6 transition-all duration-200 hover:border-teal/25"
              >
                <p className="mb-3 text-3xl">{sdk.icon}</p>
                <p className="mb-3 text-base font-semibold text-navy">{sdk.name}</p>
                <code className="rounded bg-wash px-2 py-1 text-xs text-teal">{sdk.install}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sandbox */}
      <section id="sandbox" className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-semibold text-teal">Sandbox</p>
              <h2 className="mb-5 text-4xl font-medium tracking-tight">
                Build and test with no real money involved.
              </h2>
              <p className="mb-8 leading-relaxed text-soft">
                The sandbox environment mirrors production exactly. Every endpoint, every webhook,
                every error code. Flip one environment variable when you are ready to go live.
              </p>
              <ul className="space-y-3">
                {[
                  'Full API parity with production',
                  'Pre-loaded test accounts and recipients',
                  'Trigger any transaction status (pending, success, failed)',
                  'Webhook delivery with replay and inspection',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-teal/25 bg-wash">
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="#0a7a70"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-sm text-navy">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              <div className="flex items-center gap-2 border-b border-line bg-white px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="h-2.5 w-2.5 rounded-full bg-mist" />
                <span className="ml-2 text-xs text-soft">.env</span>
              </div>
              <pre className="p-5 text-xs leading-relaxed">
                <code>
                  <span className="text-soft"># Sandbox{'\n'}</span>
                  <span className="text-teal">PAYLIO_KEY</span>
                  <span className="text-soft">=</span>
                  <span className="text-teal">pk_test_4xK9m2...{'\n'}</span>
                  <span className="text-teal">PAYLIO_ENV</span>
                  <span className="text-soft">=</span>
                  <span className="text-teal">
                    sandbox{'\n'}
                    {'\n'}
                  </span>
                  <span className="text-soft"># Production{'\n'}</span>
                  <span className="text-teal">PAYLIO_KEY</span>
                  <span className="text-soft">=</span>
                  <span className="text-teal">pk_live_9mN3x7...{'\n'}</span>
                  <span className="text-teal">PAYLIO_ENV</span>
                  <span className="text-soft">=</span>
                  <span className="text-teal">production</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Webhooks */}
      <section id="webhooks" className="border-t border-line py-24">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <p className="mb-4 text-xs font-semibold text-teal">Webhooks</p>
          <h2 className="mb-5 text-4xl font-medium tracking-tight">
            React to events in real time.
          </h2>
          <p className="mx-auto mb-12 max-w-2xl leading-relaxed text-soft">
            Paylio sends a signed webhook to your endpoint the moment a transfer completes, a card
            is frozen, or a fraud flag is raised. No polling. No missed events.
          </p>
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {[
              { event: 'transfer.success', desc: 'Fires when a transfer clears successfully' },
              { event: 'transfer.failed', desc: 'Fires when a transfer is declined or reversed' },
              {
                event: 'card.frozen',
                desc: 'Fires when a card is frozen by the user or the system',
              },
            ].map((w) => (
              <div key={w.event} className="rounded-xl border border-line bg-mist p-5">
                <code className="mb-2 block font-mono text-xs text-teal">{w.event}</code>
                <p className="text-xs leading-relaxed text-soft">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
