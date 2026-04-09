export default function Guarantee() {
  return (
    <section
      className="py-20 md:py-28 bg-obsidian relative overflow-hidden"
      aria-labelledby="guarantee-heading"
    >
      {/* Background gold gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201, 168, 76, 0.04) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Neural pattern */}
      <div className="absolute inset-0 neural-pattern opacity-60" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 mb-10">
          {/* Shield Icon */}
          <div className="w-10 h-10 flex items-center justify-center border border-gold/40 rounded-sm bg-gold/5">
            <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <div className="text-left">
            <span className="font-mono text-xs font-semibold text-gold tracking-[0.2em] uppercase block">
              Our Guarantee
            </span>
            <span className="font-mono text-[10px] text-ivory/30 tracking-wide">
              No questions. No time limit.
            </span>
          </div>
        </div>

        {/* Quote */}
        <blockquote className="relative">
          {/* Left border accent */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/60 via-gold/30 to-transparent rounded-full hidden md:block" aria-hidden="true" />

          <p
            className="font-display text-2xl md:text-3xl lg:text-4xl font-medium text-ivory leading-[1.3] md:pl-10"
            id="guarantee-heading"
          >
            &ldquo;Read any book cover to cover. If you don&rsquo;t find at least{' '}
            <span className="text-gold">10 actionable insights</span> you&rsquo;ve never encountered before,
            email us for a full refund. No questions. No time limit.&rdquo;
          </p>
        </blockquote>

        {/* Supporting points */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              ),
              title: '10 Minimum Insights',
              desc: 'Per book. Measurable. Testable. Not vague ideas.',
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: 'No Time Limit',
              desc: 'Read it in a month. Read it in a year. The guarantee stands.',
            },
            {
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              ),
              title: 'One Email',
              desc: 'Just email us. No forms. No hoops. Full refund.',
            },
          ].map((point) => (
            <div
              key={point.title}
              className="flex flex-col items-center gap-3 p-5 bg-dark-surface/60 border border-dark-border rounded-lg hover:border-gold/20 transition-colors"
            >
              <div className="text-gold">{point.icon}</div>
              <div className="text-center">
                <p className="font-mono text-xs font-semibold text-gold tracking-wide uppercase mb-1">
                  {point.title}
                </p>
                <p className="font-serif text-sm text-ivory/50">{point.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tagline */}
        <p className="mt-10 font-mono text-xs text-ivory/20 tracking-[0.2em] uppercase">
          We build this way because we believe in the work.
        </p>
      </div>
    </section>
  )
}
