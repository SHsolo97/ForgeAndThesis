import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { CategorySlug } from '@/types'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

export function formatPriceDollars(dollars: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(dollars)
}

export function getCategoryFromProduct(name: string, description: string): CategorySlug {
  const text = `${name} ${description}`.toLowerCase()

  if (
    text.includes('sleep') ||
    text.includes('biohack') ||
    text.includes('biological') ||
    text.includes('protocol') ||
    text.includes('body') ||
    text.includes('health') ||
    text.includes('biology')
  ) {
    return 'biological-edge'
  }

  if (
    text.includes('leverage') ||
    text.includes('asymmetric') ||
    text.includes('return') ||
    text.includes('compound') ||
    text.includes('80/20') ||
    text.includes('pareto')
  ) {
    return 'asymmetric-returns'
  }

  if (
    text.includes('business') ||
    text.includes('strategic') ||
    text.includes('dominance') ||
    text.includes('operator') ||
    text.includes('playbook') ||
    text.includes('framework') ||
    text.includes('strategy')
  ) {
    return 'strategic-dominance'
  }

  if (
    text.includes('system') ||
    text.includes('engineering') ||
    text.includes('scale') ||
    text.includes('automat') ||
    text.includes('build')
  ) {
    return 'systems-mastery'
  }

  if (
    text.includes('influence') ||
    text.includes('charisma') ||
    text.includes('persuasion') ||
    text.includes('human') ||
    text.includes('social') ||
    text.includes('communication') ||
    text.includes('architecture')
  ) {
    return 'human-influence'
  }

  return 'strategic-dominance'
}

interface CategoryStyle {
  label: string
  badgeClass: string
  borderClass: string
  textClass: string
  gradientClass: string
}

export function getCategoryStyle(category: CategorySlug): CategoryStyle {
  const styles: Record<CategorySlug, CategoryStyle> = {
    'biological-edge': {
      label: 'Biological Edge',
      badgeClass: 'bg-emerald-900/40 text-emerald-400 border border-emerald-700/50',
      borderClass: 'border-emerald-700/50',
      textClass: 'text-emerald-400',
      gradientClass: 'from-emerald-900/20 to-transparent',
    },
    'strategic-dominance': {
      label: 'Strategic Dominance',
      badgeClass: 'bg-steel-blue/20 text-steel-blue border border-steel-blue/50',
      borderClass: 'border-steel-blue/50',
      textClass: 'text-steel-blue',
      gradientClass: 'from-steel-blue/10 to-transparent',
    },
    'asymmetric-returns': {
      label: 'Asymmetric Returns',
      badgeClass: 'bg-amber-900/30 text-amber-400 border border-amber-700/50',
      borderClass: 'border-amber-700/50',
      textClass: 'text-amber-400',
      gradientClass: 'from-amber-900/20 to-transparent',
    },
    'systems-mastery': {
      label: 'Systems Mastery',
      badgeClass: 'bg-violet-900/30 text-violet-400 border border-violet-700/50',
      borderClass: 'border-violet-700/50',
      textClass: 'text-violet-400',
      gradientClass: 'from-violet-900/20 to-transparent',
    },
    'human-influence': {
      label: 'Human Influence',
      badgeClass: 'bg-rose-900/30 text-rose-400 border border-rose-700/50',
      borderClass: 'border-rose-700/50',
      textClass: 'text-rose-400',
      gradientClass: 'from-rose-900/20 to-transparent',
    },
  }

  return styles[category] ?? styles['strategic-dominance']
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '…'
}
