import type { MockProduct, MockVariant } from '@/types'

// ---------------------------------------------------------------------------
// Mock data — used when LEMONSQUEEZY_API_KEY is not set
// ---------------------------------------------------------------------------

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 'mock-1',
    name: 'The Sleep Architecture Protocol',
    slug: 'the-sleep-architecture-protocol',
    description:
      'A clinical deep-dive into the neuroscience of sleep, circadian biology, and performance recovery. Synthesizes the latest research on sleep staging, cortisol regulation, adenosine clearance, and evidence-based protocols used by elite athletes and neuroscientists to engineer restorative sleep.',
    category: 'biological-edge',
    categoryLabel: 'Biological Edge',
    studiesCited: 312,
    topics: ['circadian biology', 'sleep neuroscience', 'cortisol regulation', 'recovery protocols', 'performance science'],
    variants: [
      { id: 'mock-1-digital', name: 'Digital', price: 24, priceFormatted: '$24' },
      { id: 'mock-1-print', name: 'Print', price: 34, priceFormatted: '$34' },
    ],
    thumbUrl: null,
    features: [
      'The 4-phase sleep architecture map used by military recovery units',
      'Adenosine clearance protocols that cut sleep latency by 60%',
      'Cortisol rhythm engineering using light, temperature, and timing',
      'The overlooked REM amplification techniques from elite sport science',
      'Evidence-based stack: what actually works vs. what the industry sells you',
    ],
    targetAudience: [
      'High-performers struggling with poor sleep quality despite doing everything right',
      'Athletes and coaches looking for the final performance edge',
      'Founders and executives whose cognitive performance depends on recovery',
      'Anyone tired of generic sleep advice that doesn\'t account for the science',
    ],
  },
  {
    id: 'mock-2',
    name: 'Asymmetric Leverage: The Operator\'s Playbook',
    slug: 'asymmetric-leverage-the-operators-playbook',
    description:
      'A rigorous framework for identifying and exploiting asymmetric opportunities in business, investing, and career. Draws from game theory, behavioral economics, and documented case studies of operators who achieved disproportionate outcomes through strategic leverage — not harder work.',
    category: 'strategic-dominance',
    categoryLabel: 'Strategic Dominance',
    studiesCited: 287,
    topics: ['game theory', 'behavioral economics', 'decision science', 'strategic leverage', 'operator frameworks'],
    variants: [
      { id: 'mock-2-digital', name: 'Digital', price: 27, priceFormatted: '$27' },
      { id: 'mock-2-print', name: 'Print', price: 37, priceFormatted: '$37' },
    ],
    thumbUrl: null,
    features: [
      'The Asymmetry Matrix: a decision framework for finding 10x opportunities',
      'How top operators use optionality theory to stay antifragile',
      'The leverage stack: time, capital, code, and people — in the right order',
      'Game theory applied to negotiation and competitive positioning',
      'Case studies: 12 documented examples of asymmetric outcomes and how they happened',
    ],
    targetAudience: [
      'Operators and founders looking to identify non-obvious competitive advantages',
      'Investors wanting a first-principles approach to asymmetric bets',
      'Executives who feel like they\'re working hard but not compounding',
      'Anyone who senses there\'s a smarter way to play the game',
    ],
  },
  {
    id: 'mock-3',
    name: 'The Compounding Return',
    slug: 'the-compounding-return',
    description:
      'A first-principles examination of compounding across every domain — wealth, knowledge, relationships, and skill. Synthesizes research from complexity science, behavioral finance, and network theory to reveal the hidden mechanics of exponential growth and how to engineer compounding into your life.',
    category: 'asymmetric-returns',
    categoryLabel: 'Asymmetric Returns',
    studiesCited: 198,
    topics: ['complexity science', 'behavioral finance', 'network theory', 'exponential growth', 'compounding mechanics'],
    variants: [
      { id: 'mock-3-digital', name: 'Digital', price: 22, priceFormatted: '$22' },
      { id: 'mock-3-print', name: 'Print', price: 32, priceFormatted: '$32' },
    ],
    thumbUrl: null,
    features: [
      'The 5 domains where compounding is most powerful — and least understood',
      'The Compounding Threshold: why most people quit right before returns accelerate',
      'Network effects in knowledge: how to build an intellectual moat',
      'The time-leverage equation that changes how you evaluate every decision',
      'Anti-compounding patterns: the 7 habits that systematically destroy returns',
    ],
    targetAudience: [
      'Investors and builders who think in decades, not quarters',
      'Knowledge workers who want their expertise to compound like capital',
      'Anyone frustrated by putting in effort without seeing exponential returns',
      'Strategic thinkers who want a unified theory of long-term advantage',
    ],
  },
  {
    id: 'mock-4',
    name: 'Systems That Scale',
    slug: 'systems-that-scale',
    description:
      'An engineering-first approach to building organizations, processes, and personal systems that grow without you. Synthesizes systems theory, organizational science, and operational research to give you a rigorous framework for designing leverage into everything you build.',
    category: 'systems-mastery',
    categoryLabel: 'Systems Mastery',
    studiesCited: 241,
    topics: ['systems theory', 'organizational science', 'operational research', 'process design', 'scalable architecture'],
    variants: [
      { id: 'mock-4-digital', name: 'Digital', price: 25, priceFormatted: '$25' },
      { id: 'mock-4-print', name: 'Print', price: 35, priceFormatted: '$35' },
    ],
    thumbUrl: null,
    features: [
      'The Systems Audit: a diagnostic framework for identifying your biggest bottlenecks',
      'Feedback loop engineering: designing systems that self-correct and improve',
      'The Delegation Stack: when, what, and how to systematize vs. automate vs. delegate',
      'Organizational design principles from complexity science and military logistics',
      'The Operator\'s Playbook for building processes that compound across time',
    ],
    targetAudience: [
      'Founders hitting the ceiling of personal capacity',
      'Engineers who want to apply systems thinking beyond code',
      'Managers building teams and processes that need to survive their own absence',
      'Anyone who wants to build things that work better without them',
    ],
  },
  {
    id: 'mock-5',
    name: 'The Influence Architecture',
    slug: 'the-influence-architecture',
    description:
      'A scientific dissection of human influence, persuasion, and social dynamics. Synthesizes social psychology, evolutionary biology, and communication research to reveal the unconscious mechanisms that drive human decision-making — and how to work with, not against, them.',
    category: 'human-influence',
    categoryLabel: 'Human Influence',
    studiesCited: 329,
    topics: ['social psychology', 'evolutionary biology', 'communication science', 'persuasion research', 'decision science'],
    variants: [
      { id: 'mock-5-digital', name: 'Digital', price: 26, priceFormatted: '$26' },
      { id: 'mock-5-print', name: 'Print', price: 36, priceFormatted: '$36' },
    ],
    thumbUrl: null,
    features: [
      'The Influence Stack: the 7 psychological levers that move people at the unconscious level',
      'Status signaling decoded: how social hierarchy shapes every interaction',
      'The Trust Architecture: how to build credibility faster than anyone in the room',
      'Conversational dominance: the linguistic patterns of people who command rooms',
      'Ethical influence vs. manipulation: a clear, evidence-based framework',
    ],
    targetAudience: [
      'Leaders and executives who need to inspire action from others',
      'Sales professionals who want to understand what actually drives decisions',
      'Anyone who feels overlooked or under-valued in professional contexts',
      'Communicators who want to lead conversations rather than follow them',
    ],
  },
]

// ---------------------------------------------------------------------------
// LemonSqueezy API wrappers
// ---------------------------------------------------------------------------

function isApiConfigured(): boolean {
  return Boolean(process.env.LEMONSQUEEZY_API_KEY)
}

async function setupLS() {
  const { lemonSqueezySetup } = await import('@lemonsqueezy/lemonsqueezy.js')
  lemonSqueezySetup({ apiKey: process.env.LEMONSQUEEZY_API_KEY! })
}

export async function getProducts(): Promise<MockProduct[]> {
  if (!isApiConfigured()) {
    return MOCK_PRODUCTS
  }

  try {
    await setupLS()
    const { listProducts } = await import('@lemonsqueezy/lemonsqueezy.js')
    const response = await listProducts({
      filter: { storeId: process.env.LEMONSQUEEZY_STORE_ID },
    })

    if (!response.data?.data) {
      return MOCK_PRODUCTS
    }

    // Map LS products to our MockProduct shape for compatibility
    return response.data.data.map((product) => {
      const attrs = product.attributes
      const slug = attrs.slug ?? slugifyName(attrs.name)
      const category = getCategoryFromName(attrs.name, attrs.description ?? '')
      return {
        id: product.id,
        name: attrs.name,
        slug,
        description: attrs.description ?? '',
        category,
        categoryLabel: CATEGORY_LABELS[category],
        studiesCited: 0,
        topics: [],
        variants: [
          {
            id: `${product.id}-default`,
            name: 'Digital',
            price: (attrs.price ?? 0) / 100,
            priceFormatted: formatCents(attrs.price ?? 0),
          },
        ],
        thumbUrl: attrs.large_thumb_url ?? attrs.thumb_url ?? null,
        features: [],
        targetAudience: [],
      } satisfies MockProduct
    })
  } catch (err) {
    console.error('[LemonSqueezy] getProducts error:', err)
    return MOCK_PRODUCTS
  }
}

export async function getProductBySlug(slug: string): Promise<MockProduct | null> {
  if (!isApiConfigured()) {
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null
  }

  try {
    const products = await getProducts()
    return products.find((p) => p.slug === slug) ?? null
  } catch (err) {
    console.error('[LemonSqueezy] getProductBySlug error:', err)
    return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null
  }
}

export async function getProductVariants(productId: string): Promise<MockVariant[]> {
  if (!isApiConfigured()) {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId)
    return product?.variants ?? []
  }

  try {
    await setupLS()
    const { listVariants } = await import('@lemonsqueezy/lemonsqueezy.js')
    const response = await listVariants({
      filter: { productId },
    })

    if (!response.data?.data) return []

    return response.data.data.map((v) => ({
      id: v.id,
      name: v.attributes.name,
      price: (v.attributes.price ?? 0) / 100,
      priceFormatted: formatCents(v.attributes.price ?? 0),
    }))
  } catch (err) {
    console.error('[LemonSqueezy] getProductVariants error:', err)
    return []
  }
}

// ---------------------------------------------------------------------------
// Helpers (private)
// ---------------------------------------------------------------------------

function formatCents(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

import type { CategorySlug } from '@/types'

const CATEGORY_LABELS: Record<CategorySlug, string> = {
  'biological-edge': 'Biological Edge',
  'strategic-dominance': 'Strategic Dominance',
  'asymmetric-returns': 'Asymmetric Returns',
  'systems-mastery': 'Systems Mastery',
  'human-influence': 'Human Influence',
}

function getCategoryFromName(name: string, description: string): CategorySlug {
  const text = `${name} ${description}`.toLowerCase()
  if (text.includes('sleep') || text.includes('biohack') || text.includes('biological') || text.includes('health')) {
    return 'biological-edge'
  }
  if (text.includes('leverage') || text.includes('asymmetric') || text.includes('return') || text.includes('compound')) {
    return 'asymmetric-returns'
  }
  if (text.includes('system') || text.includes('scale') || text.includes('engineering')) {
    return 'systems-mastery'
  }
  if (text.includes('influence') || text.includes('charisma') || text.includes('persuasion') || text.includes('architecture')) {
    return 'human-influence'
  }
  return 'strategic-dominance'
}
