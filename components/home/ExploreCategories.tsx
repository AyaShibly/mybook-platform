'use client'

import { useEffect, useMemo, useState } from 'react'

interface BooksResponse {
  success: boolean
  data?: {
    items: Array<{ category?: string }>
  }
}

const FALLBACK_CATEGORIES = [
  'Art & Design',
  'Business',
  'Technology',
  'Biography',
  'Fiction',
  'History',
  'Education',
  'Travel',
]

function categoryIcon(index: number) {
  const icons = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  return icons[index % icons.length]
}

function categoryImage(category: string) {
  return `https://picsum.photos/seed/book-category-${encodeURIComponent(category)}/320/200`
}

export default function ExploreCategories() {
  const [apiCategories, setApiCategories] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/books?page=1&limit=60', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: BooksResponse | null) => {
        if (!payload?.success || !payload.data?.items) return
        const set = new Set<string>()
        payload.data.items.forEach((item) => {
          const value = item.category?.trim()
          if (value) set.add(value)
        })
        setApiCategories(Array.from(set))
      })
      .catch(() => undefined)
  }, [])

  const categories = useMemo(() => {
    const merged = [...apiCategories, ...FALLBACK_CATEGORIES]
    return Array.from(new Set(merged)).slice(0, 8)
  }, [apiCategories])

  return (
    <section className="surface rounded-3xl p-6 md:p-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Browse Collection</p>
          <h2 className="font-[var(--font-heading)] text-3xl text-[var(--accent)] md:text-4xl">Explore Categories</h2>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">Premium picks</p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <article key={category} className="group rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--surface)]">
              <img
                src={categoryImage(category)}
                alt={`${category} books`}
                className="h-24 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <p className="mt-3 inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line-strong)] text-xs font-semibold text-[var(--brand)]">{categoryIcon(index)}</p>
            <h3 className="mt-3 font-[var(--font-heading)] text-xl text-[var(--accent)]">{category}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">Curated shelf</p>
          </article>
        ))}
      </div>
    </section>
  )
}
