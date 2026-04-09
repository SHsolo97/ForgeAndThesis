import type { Metadata } from 'next'
import Link from 'next/link'
import GoldDivider from '@/components/ui/GoldDivider'

export const metadata: Metadata = {
  title: 'About',
  description:
    'The Forge & Thesis Co. was built because the world needed books that treat readers as intelligent adults. Our methodology: AI research + expert verification + actionable density.',
}

const METHODOLOGY = [
  {
    step: '01',
    title: 'AI Research Engine',
    description:
      'Every book begins with our proprietary AI engine scanning and synthesizing hundreds of peer-reviewed papers, meta-analyses, and clinical trials. We don\'t summarize summaries. We go to the source — PubMed, Cochrane, Google Scholar, preprint servers — and extract what actually holds up under scrutiny.',
    metric: '500+ hours',
    metricLabel: 'of research per book',
  },
  {
    step: '02',
    title: 'Expert Verification',
    description:
      'Every chapter goes through domain expert review before it reaches you. These aren\'t generalists. We use field-specific reviewers — neuroscientists reviewing sleep chapters, behavioral economists reviewing decision science, operators reviewing business frameworks. The result: zero misinterpretation, practitioner-grade context.',
    metric: '100%',
    metricLabel: 'expert reviewed',
  },
  {
    step: '03',
    title: 'Actionable Density',
    description:
      'We measure success differently. Not by how many pages a book has. Not by how much it costs. By how many things you actually do differently after reading it. We use the 10-Insight Standard as our floor — every book must contain at least 10 testable protocols you can implement immediately. We\'ve never shipped a book that didn\'t clear 30.',
    metric: '30+',
    metricLabel: 'actionable protocols per book',
  },
]

const USPS = [
  'Primary literature, not secondary sources',
  'Testable protocols, not motivational frameworks',
  'Expert-verified, not AI-generated alone',
  'Density over decoration — no filler chapters',
  'The 10-Insight Floor: our minimum guarantee per book',
  'No storytelling padding — every paragraph earns its place',
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-obsidian pt-20">
      {/* ── Hero / Opening ── */}
      <section className="relative py-20 md:py-28 border-b border-dark-border overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(201, 168, 76, 0.05) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 neural-pattern opacity-40" aria-hidden="true" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-6">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ivory leading-[1.1] mb-8">
            We started this company because we were tired of reading{' '}
            <span className="text-gold-gradient">300-page books</span>{' '}
            with 30 pages of actual insight.
          </h1>
          <p className="font-serif text-xl text-ivory/60 leading-relaxed max-w-2xl">
            There&rsquo;s an entire industry built on making average ideas feel profound. We built F&amp;T Co. to be its opposite.
          </p>
        </div>
      </section>

      {/* ── Mission Statement ── */}
      <section className="py-16 md:py-24 bg-dark-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">Mission</p>
              <div className="h-px bg-gradient-to-r from-gold/60 to-transparent mb-6" aria-hidden="true" />
            </div>
            <div className="md:col-span-2 space-y-5">
              <p className="font-serif text-lg text-ivory/80 leading-relaxed">
                Our mission is simple: give people who are serious about performance, wealth, and influence direct access to the research that actually drives outcomes — without the noise, the stories, or the padding.
              </p>
              <p className="font-serif text-base text-ivory/55 leading-relaxed">
                We believe the best books are databases, not narratives. They should function like weapons, not entertainment. Every framework should be traceable. Every protocol should be testable. Every claim should have a citation.
              </p>
              <p className="font-serif text-base text-ivory/55 leading-relaxed">
                We exist for people who read to change their behavior, not to feel good about having read.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Methodology (with ID for anchor) ── */}
      <section id="methodology" className="py-16 md:py-24 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">
              How We Build
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-ivory mb-4">
              The Methodology
            </h2>
            <p className="font-serif text-lg text-ivory/50 max-w-xl mx-auto">
              A three-stage process that treats the primary literature as the only valid starting point.
            </p>
            <div className="mt-6">
              <GoldDivider />
            </div>
          </div>

          <div className="space-y-6">
            {METHODOLOGY.map((item, i) => (
              <div
                key={item.step}
                className={`grid grid-cols-1 md:grid-cols-12 gap-6 p-8 border border-dark-border rounded-lg bg-dark-surface hover:border-gold/20 transition-colors group ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Step number */}
                <div className="md:col-span-2 flex md:flex-col items-center md:items-start gap-4">
                  <span className="font-display text-5xl font-black text-gold/12 group-hover:text-gold/18 transition-colors leading-none select-none">
                    {item.step}
                  </span>
                  <div className="hidden md:block h-px w-full bg-gradient-to-r from-gold/40 to-transparent mt-2" aria-hidden="true" />
                  <div className="md:mt-auto">
                    <span className="font-display text-xl font-bold text-gold block">{item.metric}</span>
                    <span className="font-mono text-[10px] text-ivory/30 tracking-wide uppercase">{item.metricLabel}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-10 space-y-3">
                  <h3 className="font-display text-2xl font-semibold text-ivory group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-serif text-base text-ivory/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Brand Promise ── */}
      <section className="py-16 md:py-24 bg-dark-surface border-y border-dark-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-8">
            The Promise
          </p>
          <blockquote className="relative">
            <div className="font-display text-3xl md:text-4xl font-medium italic text-ivory leading-[1.3]">
              &ldquo;Intelligence, Distilled. Not simplified — distilled. There&rsquo;s a difference. Simplification removes complexity. Distillation preserves it, but makes it usable.&rdquo;
            </div>
          </blockquote>
          <div className="mt-8">
            <GoldDivider label="The Forge & Thesis Co." />
          </div>
        </div>
      </section>

      {/* ── What Sets Us Apart ── */}
      <section className="py-16 md:py-24 bg-obsidian">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">
                Our Standards
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory mb-6">
                What sets us apart
              </h2>
              <p className="font-serif text-base text-ivory/55 leading-relaxed">
                The book publishing industry has an information density problem. Most non-fiction books could be a well-researched essay. We decided to build what we wish existed: books that are 10x denser, 10x more actionable, and built on traceable research.
              </p>
            </div>
            <div>
              <ul className="space-y-4" role="list">
                {USPS.map((usp, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="font-serif text-base text-ivory/70">{usp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-dark-surface border-t border-dark-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs text-gold tracking-[0.2em] uppercase mb-4">
            Read the Research. Own the Edge.
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory mb-6">
            See the collection.
          </h2>
          <p className="font-serif text-base text-ivory/50 mb-8">
            Five disciplines. One standard. Zero filler.
          </p>
          <Link href="/shop" className="btn-gold text-base px-8 py-4">
            Browse the Collection
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  )
}
