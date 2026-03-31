'use client'

import Link from 'next/link'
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
    fetch('/api/books?page=1&limit=4', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: BooksResponse | null) => {
        if (payload?.success && payload.data?.items) setBooks(payload.data.items)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-[var(--font-heading)] text-3xl">Featured Books</h2>
        <Link href="/books" className="text-sm font-semibold text-[var(--accent)] hover:underline">View all books</Link>
      </div>

      {loading ? <p className="text-sm text-[var(--text-muted)]">Loading featured books...</p> : null}

      {!loading && books.length === 0 ? (
        <div className="surface rounded-2xl p-8 text-sm text-[var(--text-muted)]">
          No featured books available yet.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {books.map((book) => (
          <Link key={book.id} href={`/books/${book.id}`} className="surface rounded-2xl p-3 transition hover:-translate-y-0.5 hover:shadow-lg">
            <img src={book.image || '/images/placeholder-book.jpg'} alt={book.title} className="h-48 w-full rounded-xl object-cover" />
            <p className="mt-3 line-clamp-2 font-[var(--font-heading)] text-xl font-semibold leading-tight">{book.title}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--brand)]">{book.category}</p>
            <p className="mt-1 line-clamp-2 text-sm text-[var(--text-muted)]">By {book.author}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
