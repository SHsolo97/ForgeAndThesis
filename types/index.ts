export interface LSProduct {
  id: string
  type: string
  attributes: {
    store_id: number
    name: string
    slug: string
    description: string
    status: string
    status_formatted: string
    thumb_url: string | null
    large_thumb_url: string | null
    price: number
    price_formatted: string
    from_price: number | null
    to_price: number | null
    pay_what_you_want: boolean
    buy_now_url: string
    from_price_formatted: string | null
    to_price_formatted: string | null
    created_at: string
    updated_at: string
  }
  relationships?: {
    variants?: {
      data: Array<{ id: string; type: string }>
    }
  }
}

export interface LSVariant {
  id: string
  type: string
  attributes: {
    product_id: number
    name: string
    slug: string
    description: string | null
    price: number
    is_subscription: boolean
    interval: string | null
    interval_count: number | null
    has_free_trial: boolean
    trial_interval: string | null
    trial_interval_count: number | null
    pay_what_you_want: boolean
    min_price: number | null
    suggested_price: number | null
    product_id_formatted: string
    price_formatted: string
    status: string
    status_formatted: string
    created_at: string
    updated_at: string
    sort: number
  }
}

export type CategorySlug =
  | 'biological-edge'
  | 'strategic-dominance'
  | 'asymmetric-returns'
  | 'systems-mastery'
  | 'human-influence'

export interface Category {
  slug: CategorySlug
  label: string
  headline: string
  description: string
  icon: string
  color: string
  accentColor: string
}

export interface MockProduct {
  id: string
  name: string
  slug: string
  description: string
  category: CategorySlug
  categoryLabel: string
  studiesCited: number
  topics: string[]
  variants: MockVariant[]
  thumbUrl: string | null
  features: string[]
  targetAudience: string[]
}

export interface MockVariant {
  id: string
  name: string
  price: number
  priceFormatted: string
}

export interface CheckoutData {
  variantId: number
  productName: string
  customData?: Record<string, string>
}

export interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export interface CategoryFilterProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}
