import Script from 'next/script'
import { env } from '@/lib/env'
import { Nav, Footer } from '@/components/marketing'
import {
  HeroSection,
  StatsStrip,
  FeaturesSection,
  ProductShowcase,
  SecuritySection,
  DeveloperTeaser,
  CtaBanner,
} from '@/components/marketing'

function buildJsonLd(base: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: base,
        name: 'Paylio',
        description:
          'Modern Nigerian banking — instant transfers, smart insights, and virtual cards, all in one app.',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${base}/#app`,
        name: 'Paylio',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        url: base,
        description:
          'A portfolio fintech app demonstrating instant transfers, spending analytics, virtual cards, and enterprise-grade security.',
        screenshot: `${base}/og-image.png`,
        featureList: [
          'Instant bank transfers',
          'Spending insights & analytics',
          'Virtual card management',
          'Biometric & 2FA security',
          'Real-time transaction alerts',
        ],
      },
    ],
  }
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#08091A] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy focus:shadow-teal"
      >
        Skip to main content
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(env.appUrl)) }}
      />
      <Nav />
      <main id="main-content">
        <HeroSection />
        <StatsStrip />
        <FeaturesSection />
        <ProductShowcase />
        <SecuritySection />
        <DeveloperTeaser />
        <CtaBanner />
        <section className="bg-[#0B1E3D] py-20">
          <div className="mx-auto max-w-lg px-6 text-center">
            <p className="mb-3 text-sm uppercase tracking-widest text-teal-400">Free resource</p>
            <h2 className="mb-2 text-2xl font-semibold text-white">
              Get the source code breakdown
            </h2>
            <p className="text-slate-400 mx-auto mb-8 max-w-sm">
              A free walkthrough of how this fintech UI was built — stack, structure, and decisions.
            </p>
            <Script
              async
              data-uid="fbd7832bdf"
              src="https://apex-code-studio.kit.com/fbd7832bdf/index.js"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
