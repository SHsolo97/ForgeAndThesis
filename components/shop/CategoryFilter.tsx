'use client'

import { cn } from '@/lib/utils'

const CATEGORIES = [
  { slug: 'all', label: 'All Books' },
  { slug: 'biological-edge', label: 'Biological Edge' },
  { slug: 'strategic-dominance', label: 'Strategic Dominance' },
  { slug: 'asymmetric-returns', label: 'Asymmetric Returns' },
  { slug: 'systems-mastery', label: 'Systems Mastery' },
  { slug: 'human-influence', label: 'Human Influence' },
]

interface CategoryFilterProps {
  selected: string
  onChange: (category: string) => void
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div
      className="flex items-center gap-2 flex-wrap"
      role="group"
      aria-label="Filter by category"
    >
      {CATEGORIES.map((cat) => {
        const isActive = selected === cat.slug
        return (
          <button
            key={cat.slug}
            onClick={() => onChange(cat.slug)}
            aria-pressed={isActive}
            className={cn(
              'font-mono text-xs font-medium tracking-wide uppercase px-4 py-2 rounded-sm border transition-all duration-200',
              isActive
                ? 'bg-gold text-obsidian border-gold shadow-gold'
                : 'bg-transparent text-ivory/50 border-dark-border hover:border-gold/40 hover:text-ivory/80'
            )}
          >
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
