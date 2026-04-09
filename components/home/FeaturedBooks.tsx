import Link from 'next/link'
import ProductCard from '@/components/shop/ProductCard'
import GoldDivider from '@/components/ui/GoldDivider'
import type { MockProduct } from '@/types'
import { MOCK_PRODUCTS } from '@/lib/lemonsqueezy'

interface FeaturedBooksProps {
  products: MockProduct[]
}

export default function FeaturedBooks({ products }: FeaturedBooksProps) {
  // Use provided products or fall back to first 4 mock products
  const displayProducts = (products && products.length > 0 ? products : MOCK_PRODUCTS).slice(0, 4)

  return (
    <section className="py-20 md:py-28 bg-obsidian relative" aria-labelledby="featured-books-heading">
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-dark-surface to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">The Collection</p>
          <h2 id="featured-books-heading" className="font-display text-4xl md:text-5xl font-bold text-ivory mb-4">
            Every Book Is a{' '}
            <span className="text-gold-gradient">Weapon</span>
          </h2>
          <p className="font-serif text-lg text-ivory/50 max-w-xl mx-auto">
            Of asymmetric advantage. Built on research. Designed for implementation.
          </p>
          <div className="mt-6">
            <GoldDivider />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-sans font-semibold text-gold hover:text-gold-light transition-colors group"
          >
            View Full Collection
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
