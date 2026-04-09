interface ResearchCalloutProps {
  studiesCited: number
  topics: string[]
  productName: string
}

export default function ResearchCallout({
  studiesCited,
  topics,
  productName,
}: ResearchCalloutProps) {
  const topicsText = topics.length > 0
    ? topics.slice(0, 4).join(', ')
    : 'human performance, behavioral science, and applied psychology'

  return (
    <div
      className="relative border border-gold/30 rounded-lg p-6 bg-gold/3 overflow-hidden"
      aria-label="Research summary"
    >
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-gold/60 to-transparent rounded-l-lg" aria-hidden="true" />

      {/* Icon + Title */}
      <div className="flex items-start gap-3 mb-4">
        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gold/10 border border-gold/30 rounded-sm mt-0.5">
          <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold text-gold tracking-[0.15em] uppercase mb-1">
            Research Foundation
          </p>
          <h3 className="font-display text-base font-semibold text-ivory leading-snug">
            {studiesCited > 0
              ? `This book synthesizes ${studiesCited} peer-reviewed studies`
              : `Built on an extensive body of peer-reviewed research`}
          </h3>
        </div>
      </div>

      {/* Topics */}
      {topics.length > 0 && (
        <p className="font-serif text-sm text-ivory/60 leading-relaxed ml-11 mb-4">
          Spanning research across{' '}
          <span className="text-ivory/80">{topicsText}</span>
          {topics.length > 4 ? `, and ${topics.length - 4} other domains.` : '.'}
        </p>
      )}

      {/* Stats row */}
      <div className="ml-11 flex flex-wrap gap-4">
        {studiesCited > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-lg font-bold text-gold">{studiesCited}</span>
            <span className="font-mono text-xs text-ivory/40 tracking-wide">Studies</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-lg font-bold text-gold">500+</span>
          <span className="font-mono text-xs text-ivory/40 tracking-wide">Research hours</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-lg font-bold text-gold">100%</span>
          <span className="font-mono text-xs text-ivory/40 tracking-wide">Expert verified</span>
        </div>
      </div>
    </div>
  )
}
