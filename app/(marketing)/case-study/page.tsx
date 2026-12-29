import Link from 'next/link'

export const metadata = {
  title: 'Case Study — Paylio',
  description: 'How Paylio was designed and built, from first principles to final product.',
}

const phases = [
  {
    number: '01',
    phase: 'Problem definition',
    duration: '2 weeks',
    body: 'Started by mapping the failure modes of existing Nigerian banking apps. Three consistent problems emerged: transfer delays with no feedback, zero spending visibility, and card management locked behind bank branches. These became the product brief.',
    detail:
      'Ran informal interviews with 20 people across Lagos. Common pain: "I send money and I do not know if it went." The anxiety of uncertainty was as damaging as actual delays.',
  },
  {
    number: '02',
    phase: 'Design system',
    duration: '3 weeks',
    body: 'Paylio now runs on its second look. The first was dark navy. This one is white and spacious, with navy text, teal for money coming in, and a panel of light behind the balance that follows the hour of the day. The typeface is Host Grotesk.',
    detail:
      'The constraint of a locked design system forced every later decision to be deliberate. No one-off colours, no ad-hoc sizing. This is why the finished product feels visually consistent across every screen.',
  },
  {
    number: '03',
    phase: 'App screens',
    duration: '4 weeks',
    body: 'Five screens: Home, Transfer, Insights, Security, Cards. Each treated as a separate design and engineering problem. The transfer flow went through six iterations before the three-step model (recipient, amount, confirm) was settled.',
    detail:
      'Insights now opens with a plain sentence about where most of the money went, then shows each category as a bar with its share. Bars are easier to compare than slices.',
  },
  {
    number: '04',
    phase: 'Marketing site',
    duration: '3 weeks',
    body: 'Nine-page full-width marketing site built after the app was complete. The brief: sell the product clearly, show the product honestly, never mislead about what Paylio actually is as a portfolio piece.',
    detail:
      'The phones on the marketing site are drawn in code with the same colours, type and light as the app, not pasted screenshots. The site and the demo share one codebase.',
  },
]

const techStack = [
  { label: 'Framework', value: 'Next.js 16 App Router' },
  { label: 'Language', value: 'TypeScript' },
  { label: 'Styling', value: 'Tailwind CSS v3.4' },
  { label: 'Runtime', value: 'React 19' },
  { label: 'Build', value: 'Turbopack' },
  { label: 'Routing', value: 'Route groups (marketing), (app)' },
  { label: 'Deploy target', value: 'Vercel' },
  { label: 'Custom tokens', value: 'navy, teal, violet, daylight' },
]

const metrics = [
  { value: '9', label: 'Marketing pages' },
  { value: '5', label: 'App screens' },
  { value: '40+', label: 'Components' },
  { value: '1', label: 'Codebase' },
]

export default function CaseStudyPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,#ebf6f3,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-wash px-3.5 py-1.5 text-xs font-semibold text-teal">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
              Case Study
            </div>
            <h1 className="mb-6 text-5xl font-medium leading-[0.95] tracking-tight lg:text-6xl">
              Building a fintech product from scratch.{' '}
              <span className="bg-gradient-to-r from-teal to-teal bg-clip-text text-transparent">
                Every decision documented.
              </span>
            </h1>
            <p className="mb-6 text-lg leading-relaxed text-soft">
              Paylio took twelve weeks from problem definition to a live, interactive product. This
              is the process: what worked, what was rebuilt, and why.
            </p>
            <div className="flex items-center gap-4 text-sm text-soft">
              <span>Apex Code Studio</span>
              <span>·</span>
              <span>2026</span>
              <span>·</span>
              <span>Fintech / Product Design / Engineering</span>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics bar */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-line bg-mist p-6 text-center">
                <p className="mb-1 text-4xl font-medium text-teal">{m.value}</p>
                <p className="text-sm text-soft">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build phases */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-16">
            <p className="mb-3 text-xs font-semibold text-teal">The process</p>
            <h2 className="text-4xl font-medium tracking-tight lg:text-5xl">
              Four phases, twelve weeks.
            </h2>
          </div>
          <div className="space-y-5">
            {phases.map((phase) => (
              <div
                key={phase.number}
                className="rounded-2xl border border-line bg-mist p-8 transition-all duration-200 hover:border-teal/25"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[auto_1fr_1fr] lg:gap-10">
                  <div className="flex-shrink-0">
                    <p className="text-5xl font-medium leading-none text-teal/10">{phase.number}</p>
                  </div>
                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-semibold capitalize text-navy">{phase.phase}</h3>
                      <span className="rounded-full bg-mist px-2.5 py-1 text-xs text-soft">
                        {phase.duration}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-soft">{phase.body}</p>
                  </div>
                  <div className="rounded-xl border border-teal/25 bg-wash p-5">
                    <p className="mb-2 text-xs font-semibold text-teal">Key insight</p>
                    <p className="text-sm leading-relaxed text-soft">{phase.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-semibold text-teal">Tech stack</p>
              <h2 className="mb-5 text-4xl font-medium tracking-tight">
                One codebase, two experiences.
              </h2>
              <p className="mb-6 leading-relaxed text-soft">
                The marketing site and the demo app live in the same Next.js project, separated by
                route groups. The app components are used directly inside the marketing mockups, so
                the two never go out of sync visually.
              </p>
              <p className="text-sm leading-relaxed text-soft">
                Route group{' '}
                <code className="rounded bg-wash px-1.5 py-0.5 text-teal">(marketing)</code> handles
                the nine full-width pages. Route group{' '}
                <code className="rounded bg-wash px-1.5 py-0.5 text-teal">demo/(app)</code>{' '}
                constrains the mobile UI to a 430px shell with its own layout and bottom nav. Both
                share one design system and one globals.css.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              {techStack.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between px-6 py-4 ${i < techStack.length - 1 ? 'border-b border-line' : ''}`}
                >
                  <p className="text-sm text-soft">{item.label}</p>
                  <p className="text-sm font-semibold text-navy">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Design decisions */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold text-teal">Design decisions</p>
            <h2 className="text-4xl font-medium tracking-tight">
              Three choices that defined the result.
            </h2>
          </div>
          <div className="space-y-6">
            {[
              {
                decision: 'Light that follows the day',
                why: 'The balance sits in a panel of light that is warm in the morning, clear in the afternoon and deep in the evening. Everything else stays white and quiet, so the balance is the first thing you see on every visit.',
              },
              {
                decision: 'Tabular numerals on all monetary figures',
                why: 'Numbers in financial interfaces shift horizontally when they change value, which creates visual instability. Setting fontVariantNumeric to tabular-nums on every monetary display keeps columns aligned and eliminates jitter.',
              },
              {
                decision: 'Phones drawn in code',
                why: 'The phones on the landing and features pages are built from the same colours, type and light as the app. They stay sharp at any size and there are no image files to replace when the look changes.',
              },
            ].map((item) => (
              <div key={item.decision} className="rounded-2xl border border-line bg-mist p-8">
                <h3 className="mb-3 text-lg font-semibold text-navy">{item.decision}</h3>
                <p className="text-sm leading-relaxed text-soft">{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <h2 className="mb-5 text-4xl font-medium tracking-tight">See the finished product.</h2>
          <p className="mb-10 text-soft">
            The demo is live. Every screen, every interaction, fully built.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/demo/home"
              className="inline-flex h-12 items-center rounded-[14px] bg-navy px-8 text-sm font-semibold text-white transition-all hover:bg-navy-soft"
            >
              Open the Demo
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-[14px] border border-line px-8 text-sm font-medium text-navy transition-all hover:border-line hover:text-navy"
            >
              Work with Apex Code Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
