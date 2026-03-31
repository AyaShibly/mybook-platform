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
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-900">My Favorites</h1>
      {favorites.length === 0 ? (
        <p className="text-slate-500">No favorite books yet.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favorites.map((item) => (
            <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <h3 className="font-semibold text-slate-900">{item.book.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.book.author}</p>
              <Link href={`/books/${item.book.id}`} className="mt-3 inline-block text-sm text-amber-700 hover:underline">
                Open book
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
