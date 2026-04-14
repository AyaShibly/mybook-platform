'use client'

import { useEffect, useState } from 'react'
import type { Book } from '@/types/book'

interface BooksResponse {
  success: boolean
  data?: {
    items: Book[]
  }
}

export default function FeaturedBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/books?page=1&limit=8', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: BooksResponse | null) => {
        if (payload?.success && payload.data?.items) setBooks(payload.data.items)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">What Will You Discover?</p>
          <h2 className="font-[var(--font-heading)] text-3xl text-[var(--accent)] md:text-4xl">Featured Books</h2>
        </div>
      </div>

      {loading ? <p className="text-sm text-[var(--text-muted)]">Loading featured books...</p> : null}

      {!loading && books.length === 0 ? (
        <div className="surface-muted rounded-2xl p-8 text-sm text-[var(--text-muted)]">No featured books available yet.</div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <a key={book.id} href={`/books/${book.id}`} className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[0_10px_20px_rgba(24,27,35,0.06)] transition hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(24,27,35,0.12)]">
            <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]">
              <img src={book.image || '/images/placeholder-book.jpg'} alt={book.title} className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--brand)]">{book.category}</p>
            <p className="mt-1 line-clamp-2 font-[var(--font-heading)] text-2xl leading-tight text-[var(--accent)]">{book.title}</p>
            <p className="mt-1 line-clamp-1 text-sm text-[var(--text-muted)]">{book.author}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
