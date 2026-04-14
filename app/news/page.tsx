'use client'

import { useEffect, useState } from 'react'
import SearchBar from '@/components/forms/SearchBar'
import NewsList from '@/components/news/NewsList'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { News } from '@/types/news'

interface NewsResponse {
  success: boolean
  data?: {
    items: News[]
  }
}

export default function NewsPage() {
  const [search, setSearch] = useState('')
  const [items, setItems] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const query = new URLSearchParams()
    if (search) query.set('search', search)

    setLoading(true)
    setError('')
    fetch(`/api/news?${query.toString()}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload: NewsResponse) => {
        if (payload.success && payload.data?.items) setItems(payload.data.items)
        else setError('Unable to load news updates.')
      })
      .catch(() => setError('Unable to load news updates.'))
      .finally(() => setLoading(false))
  }, [search])

  return (
    <main className="page-shell space-y-6 py-10">
      <section className="surface rounded-3xl p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">News</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)] md:text-5xl">Publishing Updates</h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">Follow announcements and platform updates from publishing and editorial teams.</p>
        <div className="mt-5">
          <SearchBar value={search} onChange={setSearch} placeholder="Search news" />
        </div>
      </section>
      {loading ? <Loader label="Loading news..." /> : null}
      {error ? <EmptyState title="Could Not Load News" description={error} /> : null}
      {!loading && !error ? <NewsList items={items} /> : null}
    </main>
  )
}
