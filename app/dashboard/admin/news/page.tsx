'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import EmptyState from '@/components/ui/EmptyState'
import Loader from '@/components/ui/Loader'

interface News { id: string; title: string }

export default function AdminNewsPage() {
  const [items, setItems] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [status, setStatus] = useState('')

  function loadNews() {
    fetch('/api/news', { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload) => {
        if (payload.success) setItems(payload.data.items)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadNews()
  }, [])

  async function onDelete(newsId: string) {
    const confirmed = window.confirm('Delete this news item? This action cannot be undone.')
    if (!confirmed) return

    setDeletingId(newsId)
    setStatus('')
    try {
      const response = await fetch(`/api/news/${newsId}`, { method: 'DELETE' })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to delete news')

      setItems((prev) => prev.filter((news) => news.id !== newsId))
      setStatus('News deleted successfully.')
    } catch (error) {
      setStatus((error as Error).message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="space-y-4">
      <DashboardHeader title="Manage News" subtitle="Publish and review platform news updates." />

      <div>
        <Link href="/dashboard/admin/news/create" className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]">
          + Add New News
        </Link>
      </div>

      {loading ? <Loader label="Loading news items..." /> : null}

      {!loading && items.length === 0 ? (
        <EmptyState title="No News Items Yet" description="Create your first news item from the button above." />
      ) : null}

      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}

      {items.map((news) => (
        <article key={news.id} className="surface flex flex-wrap items-start justify-between gap-3 rounded-2xl p-4">
          <p className="font-semibold">{news.title}</p>
          <div className="flex items-center gap-2">
            <Link
              href={`/dashboard/admin/news/${news.id}/edit`}
              className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
            >
              Edit
            </Link>
            <button
              type="button"
              disabled={deletingId === news.id}
              onClick={() => onDelete(news.id)}
              className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-70"
            >
              {deletingId === news.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </article>
      ))}
    </main>
  )
}
