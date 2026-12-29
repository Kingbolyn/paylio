import Link from 'next/link'

const apiFeatures = [
  ['REST API', 'Endpoints for every operation'],
  ['Webhooks', 'Real-time event notifications'],
  ['SDKs', 'Node, Python, Go, and more'],
  ['Sandbox', 'Test safely before going live'],
]

export default function DeveloperTeaser() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 90% 50%, #ece8fa 0%, transparent 60%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Code block */}
          <div
            className="overflow-hidden rounded-3xl"
            style={{ background: '#ffffff', border: '1px solid #e2e7e8' }}
          >
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <div className="h-3 w-3 rounded-full bg-line" />
              <div className="h-3 w-3 rounded-full bg-line" />
              <div className="h-3 w-3 rounded-full bg-line" />
              <p className="ml-3 font-mono text-xs text-soft">POST /api/v1/transfer</p>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-xs leading-relaxed">
              <code>
                <span className="text-violet">const</span>{' '}
                <span className="text-navy">response</span> <span className="text-soft">=</span>{' '}
                <span className="text-violet">await</span> <span className="text-teal">paylio</span>
                <span className="text-soft">.</span>
                <span className="text-navy">transfer</span>
                <span className="text-soft">{'({'}</span>
                {'\n'}
                {'  '}
                <span className="text-navy">amount</span>
                <span className="text-soft">:</span> <span className="text-amber-800">50000</span>
                <span className="text-soft">,</span>
                {'\n'}
                {'  '}
                <span className="text-navy">currency</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-teal">&apos;NGN&apos;</span>
                <span className="text-soft">,</span>
                {'\n'}
                {'  '}
                <span className="text-navy">recipient</span>
                <span className="text-soft">:</span> <span className="text-soft">{'{'}</span>
                {'\n'}
                {'    '}
                <span className="text-navy">bank</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-teal">&apos;Harmattan Bank&apos;</span>
                <span className="text-soft">,</span>
                {'\n'}
                {'    '}
                <span className="text-navy">account</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-teal">&apos;0123456789&apos;</span>
                {'\n'}
                {'  '}
                <span className="text-soft">{'}'}</span>
                {'\n'}
                <span className="text-soft">{'});'}</span>
                {'\n\n'}
                <span className="text-soft">{'// Response'}</span>
                {'\n'}
                <span className="text-soft">{'{'}</span>
                {'\n'}
                {'  '}
                <span className="text-navy">status</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-teal">&apos;success&apos;</span>
                <span className="text-soft">,</span>
                {'\n'}
                {'  '}
                <span className="text-navy">reference</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-teal">&apos;PAY-2024-8A3F&apos;</span>
                <span className="text-soft">,</span>
                {'\n'}
                {'  '}
                <span className="text-navy">timestamp</span>
                <span className="text-soft">:</span>{' '}
                <span className="text-amber-800">&apos;2024-06-21T09:14:00Z&apos;</span>
                {'\n'}
                <span className="text-soft">{'}'}</span>
              </code>
            </pre>
          </div>

          {/* Copy */}
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold text-teal">Developers</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              Build with Paylio APIs
            </h2>
            <p className="text-lg leading-relaxed text-soft">
              Powerful APIs and tools to help you build the future of finance. Clean documentation,
              sandbox testing, and SDKs for every stack.
            </p>
            <div className="mt-1 grid grid-cols-2 gap-4">
              {apiFeatures.map(([l, d]) => (
                <div key={l} className="rounded-2xl border border-line bg-mist p-4">
                  <p className="mb-1 text-sm font-semibold text-navy">{l}</p>
                  <p className="text-xs text-soft">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-1 flex gap-3">
              <Link
                href="/developers"
                className="inline-flex h-11 items-center justify-center rounded-[14px] bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-soft hover:text-white"
              >
                View Docs
              </Link>
              <Link
                href="/developers#sandbox"
                className="inline-flex h-11 items-center justify-center rounded-[14px] border border-line px-6 text-sm font-semibold text-navy transition-all hover:bg-line hover:text-navy"
              >
                Get API Key
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
