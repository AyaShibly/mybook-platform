'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { News } from '@/types/news'

interface NewsResponse {
  success: boolean
  data?: {
    items: News[]
  }
}

export default function HomeNewsPreview() {
  const [news, setNews] = useState<News[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/news?page=1&limit=3', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: NewsResponse | null) => {
        if (payload?.success && payload.data?.items) setNews(payload.data.items)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="surface rounded-3xl p-6 md:p-7">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-[var(--font-heading)] text-3xl">Latest News</h2>
        <Link href="/news" className="text-sm font-semibold text-[var(--accent)] hover:underline">See all</Link>
      </div>

      {loading ? <p className="text-sm text-[var(--text-muted)]">Loading news...</p> : null}

      {!loading && news.length === 0 ? <p className="text-sm text-[var(--text-muted)]">No news updates yet.</p> : null}

      <div className="space-y-3">
        {news.map((item) => (
          <Link
            key={item.id}
            href={`/news/${item.id}`}
            className="grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3 transition hover:bg-[var(--surface)] sm:grid-cols-[120px_1fr]"
          >
            <img
              src={item.image || '/images/placeholder-book.jpg'}
              alt={item.title}
              className="h-24 w-full rounded-lg object-cover sm:h-full"
            />
            <div>
              <h3 className="line-clamp-2 font-[var(--font-heading)] text-2xl font-semibold leading-tight">{item.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-[var(--text-muted)]">{item.content}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
