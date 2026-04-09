import type { Metadata } from 'next'
import { getProducts } from '@/lib/lemonsqueezy'
import ShopClient from './ShopClient'

export const metadata: Metadata = {
  title: 'The Collection',
  description:
    'Browse the complete F&T Co. library. Research-dense books on biohacking, strategic thinking, leverage, systems engineering, and human influence.',
}

export const revalidate = 3600

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const products = await getProducts()
  const { category } = await searchParams
  const initialCategory = category ?? 'all'

  return (
    <div className="min-h-screen bg-obsidian pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="py-12 md:py-16 border-b border-dark-border mb-10">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-3">
            The Complete Library
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mb-4 relative inline-block">
            The Collection
            <span
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold via-gold-light to-transparent"
              aria-hidden="true"
            />
          </h1>
          <p className="font-serif text-lg text-ivory/50 max-w-2xl mt-6">
            Every book is a weapon of asymmetric advantage. AI-curated. Peer-reviewed. Actionable on page one.
          </p>
        </div>

        {/* Client component handles filtering + rendering */}
        <ShopClient products={products} initialCategory={initialCategory} />
      </div>
    </div>
  )
}
