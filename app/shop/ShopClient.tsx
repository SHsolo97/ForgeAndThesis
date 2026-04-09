'use client'

import { useState } from 'react'
import ProductCard from '@/components/shop/ProductCard'
import CategoryFilter from '@/components/shop/CategoryFilter'
import type { MockProduct } from '@/types'

interface ShopClientProps {
  products: MockProduct[]
  initialCategory: string
}

export default function ShopClient({ products, initialCategory }: ShopClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)

  const filtered =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory)

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />
        <p className="font-mono text-xs text-ivory/30 tracking-wide whitespace-nowrap">
          {filtered.length} {filtered.length === 1 ? 'book' : 'books'}
        </p>
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 border border-dark-border rounded-sm flex items-center justify-center">
            <svg className="w-7 h-7 text-ivory/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <p className="font-display text-xl text-ivory/30">No books in this category yet.</p>
          <button
            onClick={() => setSelectedCategory('all')}
            className="font-mono text-xs text-gold hover:text-gold-light transition-colors tracking-wide"
          >
            View all books →
          </button>
        </div>
      )}
    </div>
  )
}
