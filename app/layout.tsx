import type { Metadata, Viewport } from 'next'
import { Host_Grotesk, Inter } from 'next/font/google'
import { env } from '@/lib/env'
import './globals.css'

const hostGrotesk = Host_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
})

// Host Grotesk has no naira sign, so that one character comes from here
const naira = Inter({
  subsets: ['latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-naira',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: 'Paylio — Money, made simple.',
  description: 'A fintech experience designed to feel as trustworthy as it is simple.',
  keywords: ['fintech', 'banking', 'transfers', 'money management'],
  authors: [{ name: 'Apex Code Studio' }],
  creator: 'Apex Code Studio',
  openGraph: {
    type: 'website',
    siteName: 'Paylio',
    title: 'Paylio — Money, made simple.',
    description:
      'Banking, transfers, and insights built around you. A portfolio fintech concept by Apex Code Studio.',
    locale: 'en_NG',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
        alt: 'Paylio — Money, made simple.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paylio — Money, made simple.',
    description:
      'Banking, transfers, and insights built around you. A portfolio fintech concept by Apex Code Studio.',
    creator: '@apexcodestudio',
    images: ['/api/og'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#8FD0CA',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${naira.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
