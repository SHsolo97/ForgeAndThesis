import GoldDivider from '@/components/ui/GoldDivider'

const PILLARS = [
  {
    number: '01',
    title: 'AI Research Engine',
    description:
      'Every book begins with our proprietary AI engine scanning and synthesizing hundreds of peer-reviewed papers, meta-analyses, and clinical trials. We start where others stop — with the primary literature, not secondary summaries.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Expert Verification',
    description:
      'Domain experts review every chapter to ensure accuracy, eliminate misinterpretation, and add practitioner context. The science is validated. The application is tested. Nothing ships until it passes both filters.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Actionable Density',
    description:
      'No stories for entertainment. No padding. Every page delivers testable protocols and frameworks you can implement today. We measure success by how many things you actually do differently — not by how good you feel reading it.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function ValueProps() {
  return (
    <section className="py-20 md:py-28 bg-dark-surface neural-pattern relative overflow-hidden" aria-labelledby="value-props-heading">
      {/* Decorative gold accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">The Methodology</p>
          <h2 id="value-props-heading" className="font-display text-4xl md:text-5xl font-bold text-ivory mb-4">
            Why Our Books Are{' '}
            <span className="text-gold-gradient">Different</span>
          </h2>
          <p className="font-serif text-lg text-ivory/50 max-w-xl mx-auto">
            Three-stage process. One standard: every claim must be traceable to primary literature.
          </p>
          <div className="mt-6">
            <GoldDivider />
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="relative flex flex-col gap-6 p-8 bg-obsidian/60 border border-dark-border rounded-lg hover:border-gold/20 transition-colors group"
            >
              {/* Number */}
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl font-black text-gold/10 group-hover:text-gold/15 transition-colors leading-none select-none" aria-hidden="true">
                  {pillar.number}
                </span>
                <div className="text-gold/50 group-hover:text-gold transition-colors mt-1">
                  {pillar.icon}
                </div>
              </div>

              {/* Separator */}
              <div className="h-px bg-gradient-to-r from-gold/40 to-transparent" aria-hidden="true" />

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-ivory group-hover:text-gold transition-colors">
                  {pillar.title}
                </h3>
                <p className="font-serif text-sm text-ivory/55 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom quote */}
        <div className="mt-16 text-center">
          <p className="font-display text-lg md:text-xl italic text-ivory/40 max-w-2xl mx-auto">
            &ldquo;We don&rsquo;t summarize. We synthesize. There&rsquo;s a fundamental difference between telling you what the research says and showing you how to weaponize it.&rdquo;
          </p>
          <p className="font-mono text-xs text-gold/40 tracking-widest mt-4 uppercase">— The Forge &amp; Thesis Co.</p>
        </div>
      </div>
    </section>
  )
}
