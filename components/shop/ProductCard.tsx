import Link from 'next/link'
import { cn, getCategoryStyle, formatPriceDollars } from '@/lib/utils'
import type { MockProduct } from '@/types'

interface ProductCardProps {
  product: MockProduct
}

// Category-based gradient placeholder colors
const PLACEHOLDER_GRADIENTS: Record<string, string> = {
  'biological-edge': 'from-emerald-950 via-emerald-900/40 to-dark-surface',
  'strategic-dominance': 'from-blue-950 via-blue-900/40 to-dark-surface',
  'asymmetric-returns': 'from-amber-950 via-amber-900/40 to-dark-surface',
  'systems-mastery': 'from-violet-950 via-violet-900/40 to-dark-surface',
  'human-influence': 'from-rose-950 via-rose-900/40 to-dark-surface',
}

const CATEGORY_SYMBOLS: Record<string, string> = {
  'biological-edge': '⬡',
  'strategic-dominance': '◈',
  'asymmetric-returns': '△',
  'systems-mastery': '⊕',
  'human-influence': '◉',
}

export default function ProductCard({ product }: ProductCardProps) {
  const categoryStyle = getCategoryStyle(product.category)
  const lowestPrice = Math.min(...product.variants.map((v) => v.price))
  const gradientClass = PLACEHOLDER_GRADIENTS[product.category] ?? PLACEHOLDER_GRADIENTS['strategic-dominance']
  const symbol = CATEGORY_SYMBOLS[product.category] ?? '◆'

  return (
    <article className="group flex flex-col bg-dark-surface border border-dark-border rounded-lg overflow-hidden hover:border-gold/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      {/* Product Image / Placeholder */}
      <Link href={`/products/${product.slug}`} className="block relative overflow-hidden" tabIndex={-1} aria-hidden="true">
        {product.thumbUrl ? (
          <div className="relative w-full aspect-[4/3] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.thumbUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-transparent" />
          </div>
        ) : (
          <div className={cn('relative w-full aspect-[4/3] bg-gradient-to-br', gradientClass, 'flex items-center justify-center')}>
            {/* Decorative symbol */}
            <span className="text-6xl text-gold/10 select-none font-mono" aria-hidden="true">
              {symbol}
            </span>

            {/* Neural pattern overlay */}
            <div className="absolute inset-0 neural-pattern opacity-60" aria-hidden="true" />

            {/* Corner decorations */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold/20" aria-hidden="true" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold/20" aria-hidden="true" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold/20" aria-hidden="true" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold/20" aria-hidden="true" />

            {/* Book spine effect */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-gold/20 via-gold/10 to-transparent" aria-hidden="true" />

            {/* "F&T Co." watermark */}
            <div className="absolute bottom-3 right-3">
              <span className="font-mono text-[10px] text-gold/20 tracking-widest">F&amp;T Co.</span>
            </div>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/3 transition-colors duration-300" aria-hidden="true" />
      </Link>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        {/* Category Badge */}
        <div className="flex items-center justify-between">
          <span className={cn('font-mono text-[10px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm', categoryStyle.badgeClass)}>
            {product.categoryLabel}
          </span>
          {product.studiesCited > 0 && (
            <span className="font-mono text-[10px] text-gold tracking-wide">
              {product.studiesCited} studies
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-display text-lg font-semibold text-ivory leading-snug group-hover:text-gold transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Description excerpt */}
        <p className="font-serif text-sm text-ivory/50 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Research stat */}
        {product.studiesCited > 0 && (
          <div className="flex items-center gap-2 py-2 border-t border-b border-dark-border">
            <svg className="w-3.5 h-3.5 text-gold/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
            <span className="font-mono text-xs text-gold">
              {product.studiesCited} peer-reviewed studies synthesized
            </span>
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-mono text-xs text-ivory/30 block mb-0.5">From</span>
            <span className="font-display text-xl font-bold text-ivory">
              {formatPriceDollars(lowestPrice)}
            </span>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="btn-gold text-sm px-4 py-2.5"
          >
            Get the Book
          </Link>
        </div>
      </div>
    </article>
  )
}
