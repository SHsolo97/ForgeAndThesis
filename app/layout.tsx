import type { Metadata } from 'next'
import { Playfair_Display, Inter, Lora, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

// ─── Font Definitions ────────────────────────────────────────────────────────

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

// ─── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: 'The Forge & Thesis Co. | Intelligence, Distilled.',
    template: '%s | The Forge & Thesis Co.',
  },
  description:
    'AI-curated, peer-reviewed books on human performance, wealth, and influence. Built for people who refuse to be average. Zero filler. Every page delivers testable protocols and frameworks.',
  keywords: [
    'research books',
    'human performance',
    'biohacking',
    'strategic thinking',
    'influence',
    'systems mastery',
    'peer-reviewed',
    'actionable insights',
    'The Forge and Thesis Co',
  ],
  authors: [{ name: 'The Forge & Thesis Co.' }],
  creator: 'The Forge & Thesis Co.',
  publisher: 'The Forge & Thesis Co.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'The Forge & Thesis Co.',
    title: 'The Forge & Thesis Co. | Intelligence, Distilled.',
    description:
      "The world's most research-dense books on human performance, wealth, and influence. AI-curated. Peer-reviewed. Zero filler.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Forge & Thesis Co. | Intelligence, Distilled.',
    description:
      "The world's most research-dense books on human performance, wealth, and influence.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

// ─── Root Layout ─────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-obsidian text-ivory font-serif antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
