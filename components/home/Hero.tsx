import Link from 'next/link'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden neural-pattern"
      aria-label="Hero section"
    >
      {/* ── Layered Backgrounds ── */}
      <div className="absolute inset-0 bg-obsidian" aria-hidden="true" />

      {/* Radial gold glow at top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201, 168, 76, 0.10) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, #0D1117 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Decorative corner lines */}
      <div className="absolute top-20 left-8 w-16 h-16 border-t border-l border-gold/10" aria-hidden="true" />
      <div className="absolute top-20 right-8 w-16 h-16 border-t border-r border-gold/10" aria-hidden="true" />
      <div className="absolute bottom-20 left-8 w-16 h-16 border-b border-l border-gold/10" aria-hidden="true" />
      <div className="absolute bottom-20 right-8 w-16 h-16 border-b border-r border-gold/10" aria-hidden="true" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 mb-10 border border-gold/30 rounded-sm bg-gold/5 animate-fade-in"
          style={{ animationFillMode: 'forwards' }}
        >
          <div className="w-1 h-1 rounded-full bg-gold" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-gold tracking-[0.25em] uppercase">
            AI&#8209;Researched &bull; Peer&#8209;Reviewed &bull; Zero Filler
          </span>
          <div className="w-1 h-1 rounded-full bg-gold" aria-hidden="true" />
        </div>

        {/* H1 */}
        <h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-ivory leading-[1.08] tracking-tight mb-8 animate-fade-in-up delay-200"
          style={{ animationFillMode: 'forwards' }}
        >
          The World&rsquo;s Most{' '}
          <span className="text-gold-gradient">Research&#8209;Dense</span>{' '}
          Books on Human Performance, Wealth, and Influence.
        </h1>

        {/* Sub-headline */}
        <p
          className="font-serif text-lg sm:text-xl md:text-2xl text-ivory/60 leading-relaxed max-w-3xl mx-auto mb-12 animate-fade-in-up delay-300"
          style={{ animationFillMode: 'forwards' }}
        >
          AI&#8209;curated. Peer&#8209;reviewed. Zero filler. Built for people who refuse to be average.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up delay-400"
          style={{ animationFillMode: 'forwards' }}
        >
          <Link
            href="/shop"
            className="btn-gold text-base px-8 py-4 w-full sm:w-auto"
          >
            Browse the Collection
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/about#methodology"
            className="btn-ghost text-base px-8 py-4 w-full sm:w-auto"
          >
            See the Science
          </Link>
        </div>

        {/* Campaign Tagline */}
        <div
          className="animate-fade-in delay-600"
          style={{ animationFillMode: 'forwards' }}
        >
          <p className="font-mono text-xs text-ivory/25 tracking-[0.3em] uppercase">
            Read the Research. Own the Edge.
          </p>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-800" style={{ animationFillMode: 'forwards' }}>
        <span className="font-mono text-[10px] text-ivory/20 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" aria-hidden="true" />
      </div>
    </section>
  )
}
