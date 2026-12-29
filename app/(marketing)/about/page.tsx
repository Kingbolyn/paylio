import Link from 'next/link'

export const metadata = {
  title: 'About — Paylio',
  description: 'The thinking behind Paylio and the team that built it.',
}

const values = [
  {
    title: 'Clarity first',
    body: 'Every decision in Paylio starts with the same question: does this make the user more or less certain about what is happening to their money? If the answer is less certain, we do not ship it.',
  },
  {
    title: 'Speed is respect',
    body: 'A 3-second transfer is not a technical feature. It is a statement that your time matters. We have never accepted "processing" as an acceptable state when the technology for instant exists.',
  },
  {
    title: 'Security without friction',
    body: 'Security that annoys people gets turned off. We built Paylio so that the most secure path is also the easiest one. Face ID is faster than a password. That is not an accident.',
  },
  {
    title: 'Design as function',
    body: 'Every visual choice is a functional one. If it does not help the user understand their money better, it does not belong in the interface. This is why Paylio looks the way it does.',
  },
]

const timeline = [
  {
    year: '2023',
    label: 'Concept and research',
    body: 'Started by identifying the three biggest friction points in Nigerian personal banking: slow transfers, no spending visibility, and no card control.',
  },
  {
    year: 'Early 2024',
    label: 'Foundation built',
    body: 'Design system, component library, and the five core app screens all shipped. First interactive prototype tested with 40+ users.',
  },
  {
    year: 'Mid 2024',
    label: 'Marketing site and public demo',
    body: 'Full public launch of the demo app and marketing website. Open to anyone who wants to experience the product without signing up.',
  },
  {
    year: 'Q4 2026',
    label: 'Physical cards and business accounts',
    body: 'Physical card fulfilment and business account tools. The same calm principles, applied to teams and SMEs.',
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,#ebf6f3,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-5 text-center lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-wash px-3.5 py-1.5 text-xs font-semibold text-teal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
            About
          </div>
          <h1 className="mx-auto mb-6 max-w-4xl text-5xl font-medium leading-[0.95] tracking-tight lg:text-7xl">
            Built by people who were frustrated with{' '}
            <span className="bg-gradient-to-r from-teal to-teal bg-clip-text text-transparent">
              existing banking apps.
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-soft">
            Paylio started as a question: what would a Nigerian fintech look like if it was built by
            designers and engineers who cared equally about how it worked and how it felt?
          </p>
        </div>
      </section>

      {/* Mission statement */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="rounded-2xl border border-teal/25 bg-gradient-to-br from-teal/[0.07] to-transparent p-10 text-center lg:p-14">
            <p className="text-2xl font-medium leading-tight tracking-tight text-navy lg:text-3xl">
              &ldquo;Money should be simple to understand, fast to move, and completely within your
              control. That is the whole idea.&rdquo;
            </p>
            <p className="mt-6 text-sm text-soft">Paylio founding principle</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">What we believe</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              Four principles. Every decision runs through them.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="rounded-2xl border border-line bg-mist p-8 transition-all duration-200 hover:border-teal/25"
              >
                <p className="mb-4 text-5xl font-medium leading-none text-teal/10">0{i + 1}</p>
                <h3 className="mb-3 text-xl font-semibold text-navy">{v.title}</h3>
                <p className="text-sm leading-relaxed text-soft">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="mb-16 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">How we got here</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              The build, in order.
            </h2>
          </div>
          <div className="relative">
            <div className="absolute bottom-0 left-[19px] top-0 w-px bg-mist" />
            <div className="flex flex-col gap-12 pl-12">
              {timeline.map((item, i) => (
                <div key={item.year} className="relative">
                  <div
                    className={`absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 ${i === 0 ? 'border-teal bg-wash' : i === 1 ? 'border-teal/25 bg-white' : 'border-line bg-white'}`}
                  >
                    {i <= 1 && (
                      <div
                        className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-teal' : 'bg-teal/40'}`}
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <span
                      className={`w-20 flex-shrink-0 text-sm font-medium ${i <= 1 ? 'text-teal' : 'text-soft'}`}
                    >
                      {item.year}
                    </span>
                    <div>
                      <p className="mb-1 text-base font-semibold text-navy">{item.label}</p>
                      <p className="text-sm leading-relaxed text-soft">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio note */}
      <section className="border-t border-line py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div className="rounded-2xl border border-line bg-mist p-8 text-center">
            <p className="mb-3 text-xs font-semibold text-soft">Note</p>
            <p className="text-sm leading-relaxed text-soft">
              Paylio is a portfolio concept built by{' '}
              <Link
                href="https://apexcodestudio.com.ng"
                className="text-teal transition-colors hover:text-teal"
              >
                Apex Code Studio
              </Link>
              . It demonstrates product thinking, design execution, and full-stack engineering. It
              does not process real transactions or hold real funds.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="mb-5 text-4xl font-medium tracking-tight">See what we built.</h2>
          <p className="mb-10 text-soft">The full product is interactive in the demo.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/demo/home"
              className="inline-flex h-12 items-center rounded-[14px] bg-navy px-8 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
            >
              Open the Demo
            </Link>
            <Link
              href="/case-study"
              className="inline-flex h-12 items-center rounded-[14px] border border-line px-8 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
            >
              Read the Case Study
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
