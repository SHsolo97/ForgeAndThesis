'use client'

import { useState } from 'react'
import { purchaseProduct } from '@/app/actions'
import { cn, formatPriceDollars } from '@/lib/utils'
import type { MockVariant } from '@/types'

interface BuyButtonProps {
  variants: MockVariant[]
  productName: string
}

export default function BuyButton({ variants, productName }: BuyButtonProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants[0]?.id ?? ''
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0]

  async function handlePurchase() {
    if (!selectedVariant) return
    setIsLoading(true)
    setError(null)

    try {
      // Parse the numeric variant ID from the string ID
      // For mock data, this will fail gracefully; for real LS data it's a numeric string
      const numericId = parseInt(selectedVariant.id, 10)

      if (isNaN(numericId)) {
        // Mock mode — redirect to shop
        setError('Connect LemonSqueezy to enable checkout. See .env.example.')
        setIsLoading(false)
        return
      }

      await purchaseProduct(numericId, productName)
    } catch (err) {
      if (err instanceof Error && err.message.includes('NEXT_REDIRECT')) {
        // This is expected — the server action redirects
        return
      }
      setError('Failed to create checkout. Please try again.')
      setIsLoading(false)
    }
  }

  if (!variants || variants.length === 0) {
    return (
      <div className="p-4 border border-dark-border rounded-lg bg-dark-surface">
        <p className="font-mono text-xs text-ivory/40 text-center">No variants available</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Variant Selector */}
      {variants.length > 1 && (
        <div>
          <p className="font-mono text-xs text-ivory/40 tracking-wide uppercase mb-3">Format</p>
          <div className="flex gap-3 flex-wrap" role="radiogroup" aria-label="Select book format">
            {variants.map((variant) => (
              <button
                key={variant.id}
                role="radio"
                aria-checked={selectedVariantId === variant.id}
                onClick={() => setSelectedVariantId(variant.id)}
                className={cn(
                  'flex flex-col items-start gap-1 px-5 py-3 border rounded-md transition-all duration-200 min-w-[120px]',
                  selectedVariantId === variant.id
                    ? 'border-gold bg-gold/8 shadow-gold'
                    : 'border-dark-border bg-dark-surface hover:border-gold/30'
                )}
              >
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      'w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-colors',
                      selectedVariantId === variant.id ? 'border-gold' : 'border-dark-border'
                    )}
                  >
                    {selectedVariantId === variant.id && (
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    )}
                  </div>
                  <span
                    className={cn(
                      'font-sans text-sm font-medium transition-colors',
                      selectedVariantId === variant.id ? 'text-ivory' : 'text-ivory/60'
                    )}
                  >
                    {variant.name}
                  </span>
                </div>
                <span
                  className={cn(
                    'font-display text-lg font-bold ml-5 transition-colors',
                    selectedVariantId === variant.id ? 'text-gold' : 'text-ivory/40'
                  )}
                >
                  {formatPriceDollars(variant.price)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Price Display (single variant) */}
      {variants.length === 1 && (
        <div className="flex items-baseline gap-2">
          <span className="font-display text-4xl font-bold text-ivory">
            {formatPriceDollars(selectedVariant?.price ?? 0)}
          </span>
          <span className="font-mono text-sm text-ivory/40">
            {selectedVariant?.name}
          </span>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 border border-amber-700/50 rounded-md bg-amber-900/20">
          <p className="font-mono text-xs text-amber-400">{error}</p>
        </div>
      )}

      {/* Buy Button */}
      <form action={handlePurchase}>
        <button
          type="submit"
          disabled={isLoading || !selectedVariant}
          className={cn(
            'w-full btn-gold text-base py-4 relative overflow-hidden',
            isLoading && 'opacity-80 cursor-not-allowed'
          )}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-3 justify-center">
              <svg
                className="w-4 h-4 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Creating checkout…
            </span>
          ) : (
            <span className="flex items-center gap-2 justify-center">
              Get the Book
              {selectedVariant && (
                <span className="font-display font-bold">
                  — {formatPriceDollars(selectedVariant.price)}
                </span>
              )}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          )}
        </button>
      </form>

      {/* Trust signals */}
      <div className="flex items-center justify-center gap-4 pt-2">
        <div className="flex items-center gap-1.5 text-ivory/30">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <span className="font-mono text-[10px] tracking-wide">Secure checkout</span>
        </div>
        <div className="w-px h-3 bg-dark-border" aria-hidden="true" />
        <div className="flex items-center gap-1.5 text-ivory/30">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <span className="font-mono text-[10px] tracking-wide">10-insight guarantee</span>
        </div>
        <div className="w-px h-3 bg-dark-border" aria-hidden="true" />
        <div className="flex items-center gap-1.5 text-ivory/30">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
          <span className="font-mono text-[10px] tracking-wide">Full refund available</span>
        </div>
      </div>
    </div>
  )
}
