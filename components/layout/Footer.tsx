import Link from 'next/link'
import GoldDivider from '@/components/ui/GoldDivider'

const CATEGORY_LINKS = [
  { label: 'Biological Edge', href: '/shop?category=biological-edge' },
  { label: 'Strategic Dominance', href: '/shop?category=strategic-dominance' },
  { label: 'Asymmetric Returns', href: '/shop?category=asymmetric-returns' },
  { label: 'Systems Mastery', href: '/shop?category=systems-mastery' },
  { label: 'Human Influence', href: '/shop?category=human-influence' },
]

const STATS = [
  { value: '14,200+', label: 'Sources Cited' },
  { value: '500 hrs', label: 'Research per Book' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '10x', label: 'Insight Guarantee' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border">
      {/* Stats bar */}
      <div className="border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center gap-1">
                <span className="font-display text-2xl md:text-3xl font-bold text-gold">{stat.value}</span>
                <span className="font-mono text-xs text-ivory/40 tracking-wide uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand column */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 border border-gold/60 flex items-center justify-center rounded-sm">
                  <span className="font-display text-sm font-bold text-gold leading-none">F</span>
                </div>
                <span className="font-display text-lg font-bold text-gold">F&amp;T Co.</span>
              </div>
              <p className="font-mono text-xs text-ivory/40 tracking-[0.15em] uppercase mb-3">
                The Forge &amp; Thesis Co.
              </p>
              <p className="font-display text-lg italic text-ivory/60 leading-snug">
                &ldquo;Intelligence, Distilled.&rdquo;
              </p>
            </div>
            <p className="font-serif text-sm text-ivory/40 leading-relaxed max-w-xs">
              Research-dense books built for people who refuse to be average. Every page delivers testable protocols and frameworks.
            </p>
          </div>

          {/* Shop links */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs font-semibold text-gold tracking-[0.15em] uppercase">
              The Collection
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/shop"
                  className="font-sans text-sm text-ivory/60 hover:text-gold transition-colors"
                >
                  All Books
                </Link>
              </li>
              {CATEGORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-ivory/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="space-y-4">
            <h4 className="font-mono text-xs font-semibold text-gold tracking-[0.15em] uppercase">
              Company
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="font-sans text-sm text-ivory/60 hover:text-gold transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about#methodology" className="font-sans text-sm text-ivory/60 hover:text-gold transition-colors">
                  Methodology
                </Link>
              </li>
              <li>
                <Link href="/shop" className="font-sans text-sm text-ivory/60 hover:text-gold transition-colors">
                  Browse Collection
                </Link>
              </li>
            </ul>

            <div className="pt-4">
              <p className="font-mono text-xs text-ivory/30 tracking-wide uppercase mb-2">Guarantee</p>
              <p className="font-serif text-sm text-ivory/50 italic leading-relaxed">
                &ldquo;10 actionable insights or your money back. No questions. No time limit.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-ivory/30">
            &copy; 2026 The Forge &amp; Thesis Co. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-gold/60" aria-hidden="true" />
            <span className="font-mono text-xs text-gold/60 tracking-wide">
              Read the Research. Own the Edge.
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
