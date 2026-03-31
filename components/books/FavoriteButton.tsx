'use client'

import { useState } from 'react'

export default function FavoriteButton({ bookId }: { bookId: string }) {
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function onToggle() {
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to update favorite')

      setStatus(payload.data?.isFavorite ? 'Added to favorites' : 'Removed from favorites')
    } catch (err) {
      setStatus((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="surface space-y-3 rounded-2xl p-4">
      <p className="text-sm font-semibold text-[var(--accent)]">Favorites</p>
      <button
        onClick={onToggle}
        disabled={loading}
        className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
      >
        {loading ? 'Updating...' : 'Toggle Favorite'}
      </button>
      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
    </div>
  )
}
