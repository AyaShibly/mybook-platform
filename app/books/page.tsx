'use client'

import { useEffect, useMemo, useState } from 'react'
import BookFilter from '@/components/books/BookFilter'
import BookList from '@/components/books/BookList'
import BookSearch from '@/components/books/BookSearch'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Book, BookListResult } from '@/types/book'

interface BooksResponse {
  success: boolean
  data?: BookListResult
  message?: string
}

export default function BooksPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [books, setBooks] = useState<Book[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const query = useMemo(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category) params.set('category', category)
    params.set('page', String(page))
    params.set('limit', '9')
    return params.toString()
  }, [search, category, page])

  useEffect(() => {
    const controller = new AbortController()

    async function loadBooks() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`/api/books?${query}`, {
          signal: controller.signal,
          cache: 'no-store',
        })

        const payload = (await response.json()) as BooksResponse

        if (!response.ok || !payload.success || !payload.data) {
          throw new Error(payload.message ?? 'Failed to fetch books')
        }

        setBooks(payload.data.items)
        setCategories(payload.data.categories)
        setTotalPages(payload.data.totalPages)
        setTotal(payload.data.total)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setError('Failed to load books. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
    return () => controller.abort()
  }, [query])

  return (
    <main className="page-shell space-y-6 py-10">
      <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[linear-gradient(145deg,var(--surface),var(--paper))] p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Books Library</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)] md:text-5xl">Discover Books</h1>
        <p className="mt-3 text-[var(--text-muted)]">Search, filter, and explore your next favorite read. {total > 0 ? `${total} books found.` : ''}</p>

        <section className="mt-5 grid gap-3 md:grid-cols-[1fr_240px]">
          <BookSearch
            value={search}
            onChange={(value) => {
              setPage(1)
              setSearch(value)
            }}
          />
          <BookFilter
            value={category}
            options={categories}
            onChange={(value) => {
              setPage(1)
              setCategory(value)
            }}
          />
        </section>
      </section>

      {loading ? <Loader label="Loading books..." /> : null}
      {error ? <EmptyState title="Could Not Load Books" description={error} /> : null}
      {!loading && !error ? <BookList books={books} /> : null}

      <section className="flex items-center justify-between">
        <button onClick={() => setPage((old) => Math.max(1, old - 1))} disabled={page <= 1} className="btn-secondary disabled:opacity-50">
          Previous
        </button>
        <p className="text-sm font-medium text-[var(--text-muted)]">
          Page {page} of {totalPages}
        </p>
        <button onClick={() => setPage((old) => Math.min(totalPages, old + 1))} disabled={page >= totalPages} className="btn-secondary disabled:opacity-50">
          Next
        </button>
      </section>
    </main>
  )
}
