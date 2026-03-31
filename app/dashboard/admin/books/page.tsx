'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import EmptyState from '@/components/ui/EmptyState'
import Loader from '@/components/ui/Loader'

interface Book {
  id: string
  title: string
  author: string
  category: string
}

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [status, setStatus] = useState('')

  function loadBooks() {
    fetch('/api/books', { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload) => {
        if (payload.success) setBooks(payload.data.items)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadBooks()
  }, [])

  async function onDelete(bookId: string) {
    const confirmed = window.confirm('Delete this book? This action cannot be undone.')
    if (!confirmed) return

    setDeletingId(bookId)
    setStatus('')
    try {
      const response = await fetch(`/api/books/${bookId}`, { method: 'DELETE' })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to delete book')

      setBooks((prev) => prev.filter((book) => book.id !== bookId))
      setStatus('Book deleted successfully.')
    } catch (error) {
      setStatus((error as Error).message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="space-y-4">
      <DashboardHeader title="Manage Books" subtitle="Create and review books available on the platform." />

      <div>
        <Link href="/dashboard/admin/books/create" className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]">
          + Add New Book
        </Link>
      </div>

      {loading ? <Loader label="Loading books..." /> : null}

      {!loading && books.length === 0 ? (
        <EmptyState title="No Books Yet" description="Create your first book from the button above." />
      ) : null}

      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}

      <div className="space-y-2">
        {books.map((book) => (
          <article key={book.id} className="surface flex flex-wrap items-start justify-between gap-3 rounded-2xl p-4">
            <div>
              <p className="font-semibold">{book.title}</p>
              <p className="text-sm text-[var(--text-muted)]">{book.author} • {book.category}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/dashboard/admin/books/${book.id}/edit`}
                className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
              >
                Edit
              </Link>
              <button
                type="button"
                disabled={deletingId === book.id}
                onClick={() => onDelete(book.id)}
                className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-70"
              >
                {deletingId === book.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
