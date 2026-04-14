'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { Book } from '@/types/book'

interface FavoriteRow {
  id: string
  book: Book
}

interface FavoritesResponse {
  success: boolean
  data?: {
    favorites: FavoriteRow[]
  }
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteRow[]>([])

  useEffect(() => {
    fetch('/api/favorites', { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload: FavoritesResponse) => {
        if (payload.success && payload.data?.favorites) {
          setFavorites(payload.data.favorites)
        }
      })
      .catch(() => undefined)
  }, [])

  return (
    <main className="page-shell space-y-6 py-10">
      <section className="surface rounded-3xl p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Your Library</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)]">My Favorites</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">Saved books appear here so you can quickly return to what matters.</p>
      </section>

      {favorites.length === 0 ? (
        <article className="surface-muted rounded-2xl p-7 text-sm text-[var(--text-muted)]">No favorite books yet.</article>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((item) => (
            <article key={item.id} className="surface rounded-2xl p-4">
              <h3 className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">{item.book.title}</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{item.book.author}</p>
              <Link href={`/books/${item.book.id}`} className="btn-secondary mt-3 inline-block">
                Open book
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
