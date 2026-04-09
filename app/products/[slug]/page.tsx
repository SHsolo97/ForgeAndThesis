import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getProducts } from '@/lib/lemonsqueezy'
import { getCategoryStyle, formatPriceDollars } from '@/lib/utils'
import BuyButton from '@/components/product/BuyButton'
import ResearchCallout from '@/components/product/ResearchCallout'
import GoldDivider from '@/components/ui/GoldDivider'
import type { ProductPageProps } from '@/types'

export const revalidate = 3600

// ─── Static Params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Book Not Found' }

  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | The Forge & Thesis Co.`,
      description: product.description.slice(0, 160),
    },
  }
}

// ─── Placeholder gradient map ──────────────────────────────────────────────────

const PLACEHOLDER_GRADIENTS: Record<string, string> = {
  'biological-edge': 'from-emerald-950 via-emerald-900/30 to-obsidian',
  'strategic-dominance': 'from-blue-950 via-blue-900/30 to-obsidian',
  'asymmetric-returns': 'from-amber-950 via-amber-900/30 to-obsidian',
  'systems-mastery': 'from-violet-950 via-violet-900/30 to-obsidian',
  'human-influence': 'from-rose-950 via-rose-900/30 to-obsidian',
}

const CATEGORY_SYMBOLS: Record<string, string> = {
  'biological-edge': '⬡',
  'strategic-dominance': '◈',
  'asymmetric-returns': '△',
  'systems-mastery': '⊕',
  'human-influence': '◉',
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const categoryStyle = getCategoryStyle(product.category)
  const lowestPrice = Math.min(...product.variants.map((v) => v.price))
  const gradientClass = PLACEHOLDER_GRADIENTS[product.category] ?? PLACEHOLDER_GRADIENTS['strategic-dominance']
  const symbol = CATEGORY_SYMBOLS[product.category] ?? '◆'

  return (
    <div className="min-h-screen bg-obsidian pt-20">
      {/* ── Breadcrumb ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 font-mono text-xs text-ivory/30">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ivory/60 truncate max-w-[200px]">{product.name}</li>
          </ol>
        </nav>
      </div>

      {/* ── Main Product Section ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* ── Left Column: Image + Research Callout ── */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Image */}
            <div className="sticky top-28">
              {product.thumbUrl ? (
                <div className="relative rounded-lg overflow-hidden border border-dark-border shadow-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.thumbUrl}
                    alt={product.name}
                    className="w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className={`relative w-full aspect-[3/4] bg-gradient-to-br ${gradientClass} rounded-lg border border-dark-border overflow-hidden flex items-center justify-center shadow-card`}
                >
                  {/* Neural pattern */}
                  <div className="absolute inset-0 neural-pattern opacity-70" aria-hidden="true" />

                  {/* Book spine */}
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-gold/30 via-gold/15 to-transparent" aria-hidden="true" />

                  {/* Corner decorations */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/20" aria-hidden="true" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/20" aria-hidden="true" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/20" aria-hidden="true" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/20" aria-hidden="true" />

                  {/* Central content */}
                  <div className="relative flex flex-col items-center gap-6 px-8 text-center">
                    <span className="text-8xl text-gold/8 font-mono select-none" aria-hidden="true">
                      {symbol}
                    </span>
                    <div>
                      <p className="font-mono text-[10px] text-gold/40 tracking-[0.2em] uppercase mb-2">
                        {product.categoryLabel}
                      </p>
                      <p className="font-display text-xl font-semibold text-ivory/50 leading-snug">
                        {product.name}
                      </p>
                    </div>
                    <div className="w-12 h-px bg-gold/20" aria-hidden="true" />
                    <p className="font-mono text-xs text-gold/30 tracking-widest uppercase">
                      F&amp;T Co.
                    </p>
                  </div>
                </div>
              )}

              {/* Guarantee badge below image */}
              <div className="flex items-start gap-3 p-4 border border-dark-border rounded-lg bg-dark-surface/60 mt-4">
                <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <div>
                  <p className="font-mono text-xs font-semibold text-gold tracking-wide uppercase mb-0.5">
                    10-Insight Guarantee
                  </p>
                  <p className="font-serif text-sm text-ivory/50">
                    Find 10 actionable insights you&rsquo;ve never encountered, or get a full refund.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Product Info ── */}
          <div className="lg:col-span-3 space-y-8">
            {/* Category Badge */}
            <span className={`inline-block font-mono text-xs font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-sm ${categoryStyle.badgeClass}`}>
              {product.categoryLabel}
            </span>

            {/* Product Name */}
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-ivory leading-[1.1] tracking-tight">
              {product.name}
            </h1>

            {/* Price preview */}
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-sm text-ivory/30">From</span>
              <span className="font-display text-3xl font-bold text-gold">
                {formatPriceDollars(lowestPrice)}
              </span>
            </div>

            <GoldDivider />

            {/* Research Callout */}
            <ResearchCallout
              studiesCited={product.studiesCited}
              topics={product.topics}
              productName={product.name}
            />

            {/* Description */}
            <div>
              <p className="font-serif text-base text-ivory/65 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Buy Button (variant selector + CTA) */}
            <div className="p-6 bg-dark-surface border border-dark-border rounded-lg">
              <BuyButton variants={product.variants} productName={product.name} />
            </div>

            {/* What You'll Discover */}
            {product.features.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  What You&rsquo;ll Discover
                </h2>
                <ul className="space-y-3" role="list">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center border border-gold/30 rounded-sm bg-gold/5 mt-0.5">
                        <span className="font-mono text-[10px] font-bold text-gold">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="font-serif text-sm text-ivory/70 leading-relaxed">{feature}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <GoldDivider />

            {/* Who This Book Is For */}
            {product.targetAudience.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  Who This Book Is For
                </h2>
                <ul className="space-y-2.5" role="list">
                  {product.targetAudience.map((audience, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg
                        className="w-4 h-4 text-gold flex-shrink-0 mt-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <p className="font-serif text-sm text-ivory/60 leading-relaxed">{audience}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Back to shop */}
            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-sans text-sm font-medium text-ivory/40 hover:text-ivory/70 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
