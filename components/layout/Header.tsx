'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
]

const CATEGORY_LINKS = [
  { label: 'Biological Edge', href: '/shop?category=biological-edge', desc: 'Upgrade your hardware.' },
  { label: 'Strategic Dominance', href: '/shop?category=strategic-dominance', desc: 'Frameworks the 0.1% use.' },
  { label: 'Asymmetric Returns', href: '/shop?category=asymmetric-returns', desc: 'Do less. Achieve more.' },
  { label: 'Systems Mastery', href: '/shop?category=systems-mastery', desc: 'Build systems that compound.' },
  { label: 'Human Influence', href: '/shop?category=human-influence', desc: 'Command any room.' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  function openCategories() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setCategoriesOpen(true)
  }

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setCategoriesOpen(false), 150)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-obsidian/95 backdrop-blur-md border-b border-dark-border shadow-[0_1px_20px_rgba(0,0,0,0.6)]'
            : 'bg-obsidian border-b border-charcoal/50'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="The Forge & Thesis Co. Home">
              <div className="flex items-center gap-2">
                {/* Monogram mark */}
                <div className="w-8 h-8 border border-gold/60 flex items-center justify-center rounded-sm group-hover:border-gold transition-colors">
                  <span className="font-display text-sm font-bold text-gold leading-none">F</span>
                </div>
                <div className="hidden sm:block">
                  <span className="font-display text-lg font-bold text-gold tracking-tight">F&amp;T Co.</span>
                  <p className="font-mono text-[10px] text-ivory/40 tracking-[0.15em] uppercase leading-none mt-0.5">
                    The Forge &amp; Thesis Co.
                  </p>
                </div>
                <span className="sm:hidden font-display text-lg font-bold text-gold">F&amp;T Co.</span>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/shop"
                className="font-sans text-sm font-medium text-ivory/70 hover:text-ivory transition-colors tracking-wide"
              >
                Shop
              </Link>

              {/* Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={openCategories}
                onMouseLeave={scheduleClose}
              >
                <button
                  className="flex items-center gap-1.5 font-sans text-sm font-medium text-ivory/70 hover:text-ivory transition-colors tracking-wide"
                  aria-expanded={categoriesOpen}
                  aria-haspopup="true"
                >
                  Categories
                  <svg
                    className={cn('w-3.5 h-3.5 transition-transform duration-200', categoriesOpen && 'rotate-180')}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Panel — pt-2 bridges the gap so onMouseLeave doesn't fire mid-travel */}
                <div
                  className={cn(
                    'absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 transition-all duration-200 origin-top',
                    categoriesOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  )}
                  onMouseEnter={openCategories}
                  onMouseLeave={scheduleClose}
                >
                <div className="bg-dark-surface border border-dark-border rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
                  <div className="p-2">
                    {CATEGORY_LINKS.map((cat) => (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="flex flex-col gap-0.5 px-3 py-2.5 rounded-md hover:bg-obsidian/60 transition-colors group"
                        onClick={() => setCategoriesOpen(false)}
                      >
                        <span className="font-sans text-sm font-medium text-ivory/90 group-hover:text-gold transition-colors">
                          {cat.label}
                        </span>
                        <span className="font-mono text-[10px] text-ivory/40 tracking-wide">{cat.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                </div>
              </div>

              <Link
                href="/about"
                className="font-sans text-sm font-medium text-ivory/70 hover:text-ivory transition-colors tracking-wide"
              >
                About
              </Link>
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/shop"
                className="btn-gold text-sm px-5 py-2.5"
              >
                Browse Collection
              </Link>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 rounded-md hover:bg-dark-surface transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span
                className={cn(
                  'block h-0.5 w-5 bg-ivory/80 transition-all duration-200',
                  mobileOpen && 'rotate-45 translate-y-2'
                )}
              />
              <span
                className={cn(
                  'block h-0.5 w-5 bg-ivory/80 transition-all duration-200',
                  mobileOpen && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'block h-0.5 w-5 bg-ivory/80 transition-all duration-200',
                  mobileOpen && '-rotate-45 -translate-y-2'
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-obsidian/90 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Slide-in Panel */}
        <div
          className={cn(
            'absolute top-16 right-0 left-0 bg-dark-surface border-b border-dark-border transition-transform duration-300',
            mobileOpen ? 'translate-y-0' : '-translate-y-full'
          )}
        >
          <div className="px-4 py-6 space-y-1">
            <Link
              href="/shop"
              className="flex items-center justify-between px-4 py-3 rounded-md hover:bg-obsidian/60 transition-colors group"
              onClick={() => setMobileOpen(false)}
            >
              <span className="font-sans font-medium text-ivory/90 group-hover:text-ivory">Shop</span>
              <svg className="w-4 h-4 text-ivory/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <div>
              <button
                className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-obsidian/60 transition-colors"
                onClick={() => setCategoriesOpen(!categoriesOpen)}
              >
                <span className="font-sans font-medium text-ivory/90">Categories</span>
                <svg
                  className={cn('w-4 h-4 text-ivory/30 transition-transform', categoriesOpen && 'rotate-180')}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {categoriesOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l border-dark-border pl-4">
                  {CATEGORY_LINKS.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block px-3 py-2 rounded-md hover:bg-obsidian/60 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="font-sans text-sm font-medium text-ivory/80 hover:text-gold transition-colors">
                        {cat.label}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="flex items-center justify-between px-4 py-3 rounded-md hover:bg-obsidian/60 transition-colors group"
              onClick={() => setMobileOpen(false)}
            >
              <span className="font-sans font-medium text-ivory/90 group-hover:text-ivory">About</span>
              <svg className="w-4 h-4 text-ivory/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <div className="pt-4 px-4">
              <Link
                href="/shop"
                className="btn-gold w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
