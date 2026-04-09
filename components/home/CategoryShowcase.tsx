import Link from 'next/link'
import GoldDivider from '@/components/ui/GoldDivider'

const CATEGORIES = [
  {
    slug: 'biological-edge',
    label: 'Biological Edge',
    headline: 'Upgrade your hardware.',
    description: 'Protocols backed by clinical data.',
    href: '/shop?category=biological-edge',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    color: 'from-emerald-500/20 to-transparent',
    borderColor: 'group-hover:border-emerald-500/60',
    iconColor: 'text-emerald-400',
    labelColor: 'text-emerald-400',
  },
  {
    slug: 'strategic-dominance',
    label: 'Strategic Dominance',
    headline: 'Frameworks the 0.1% use.',
    description: 'Operators think in systems, not tactics.',
    href: '/shop?category=strategic-dominance',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
    color: 'from-steel-blue/20 to-transparent',
    borderColor: 'group-hover:border-steel-blue/60',
    iconColor: 'text-[#4A6FA5]',
    labelColor: 'text-[#4A6FA5]',
  },
  {
    slug: 'asymmetric-returns',
    label: 'Asymmetric Returns',
    headline: 'Do less. Achieve more.',
    description: 'The science of 100x leverage.',
    href: '/shop?category=asymmetric-returns',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
    color: 'from-amber-500/20 to-transparent',
    borderColor: 'group-hover:border-amber-500/60',
    iconColor: 'text-amber-400',
    labelColor: 'text-amber-400',
  },
  {
    slug: 'systems-mastery',
    label: 'Systems Mastery',
    headline: 'Build systems that compound.',
    description: 'Engineering that works while you sleep.',
    href: '/shop?category=systems-mastery',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495" />
      </svg>
    ),
    color: 'from-violet-500/20 to-transparent',
    borderColor: 'group-hover:border-violet-500/60',
    iconColor: 'text-violet-400',
    labelColor: 'text-violet-400',
  },
  {
    slug: 'human-influence',
    label: 'Human Influence',
    headline: 'Command any room.',
    description: 'The science of social architecture.',
    href: '/shop?category=human-influence',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    color: 'from-rose-500/20 to-transparent',
    borderColor: 'group-hover:border-rose-500/60',
    iconColor: 'text-rose-400',
    labelColor: 'text-rose-400',
  },
]

export default function CategoryShowcase() {
  return (
    <section className="py-20 md:py-28 bg-obsidian" aria-labelledby="categories-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">Five Disciplines</p>
          <h2 id="categories-heading" className="font-display text-4xl md:text-5xl font-bold text-ivory mb-4">
            Five Disciplines.{' '}
            <span className="text-gold-gradient">One Edge.</span>
          </h2>
          <p className="font-serif text-lg text-ivory/50 max-w-xl mx-auto">
            Every category is a domain where the research is clear and the mainstream advice is wrong.
          </p>
          <div className="mt-6">
            <GoldDivider />
          </div>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className={`group relative flex flex-col gap-4 p-6 bg-dark-surface border border-dark-border rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-gold ${cat.borderColor}`}
              aria-label={`Browse ${cat.label} books`}
            >
              {/* Top gold border accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/40 to-transparent rounded-t-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

              {/* Icon */}
              <div className={`${cat.iconColor} transition-colors`} aria-hidden="true">
                {cat.icon}
              </div>

              {/* Label */}
              <div>
                <p className={`font-mono text-xs font-semibold tracking-wide uppercase mb-2 ${cat.labelColor}`}>
                  {cat.label}
                </p>
                <h3 className="font-display text-base font-semibold text-ivory leading-snug mb-1 group-hover:text-gold transition-colors">
                  {cat.headline}
                </h3>
                <p className="font-serif text-sm text-ivory/40 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="mt-auto flex items-center gap-1 text-gold/30 group-hover:text-gold/70 transition-colors">
                <span className="font-mono text-xs tracking-wide">Explore</span>
                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
