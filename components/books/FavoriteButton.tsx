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
    <div className="surface space-y-3 rounded-2xl p-5">
      <p className="form-label">Favorites</p>
      <button onClick={onToggle} disabled={loading} className="btn-primary">
        {loading ? 'Updating...' : 'Toggle Favorite'}
      </button>
      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
    </div>
  )
}
