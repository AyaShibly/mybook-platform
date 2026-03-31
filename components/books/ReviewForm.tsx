'use client'

import { useState } from 'react'

export default function ReviewForm({ bookId, onSuccess }: { bookId: string; onSuccess: () => void }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState('')
  const [isError, setIsError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('')
    setIsError(false)
    setSubmitting(true)

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId, rating, comment }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to submit review')

      setComment('')
      setRating(5)
      setStatus('Review submitted')
      setIsError(false)
      onSuccess()
    } catch (err) {
      setStatus((err as Error).message)
      setIsError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-3 rounded-2xl p-4">
      <h3 className="font-[var(--font-heading)] text-xl font-semibold text-[var(--accent)]">Leave a Review</h3>
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]"
      >
        {[5, 4, 3, 2, 1].map((value) => (
          <option key={value} value={value}>{value} stars</option>
        ))}
      </select>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]"
        rows={4}
        required
      />
      <button
        disabled={submitting}
        className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246] disabled:opacity-70"
      >
        {submitting ? 'Submitting...' : 'Submit Review'}
      </button>
      {status ? (
        <p className={`text-sm ${isError ? 'text-red-700' : 'text-green-700'}`}>{status}</p>
      ) : null}
    </form>
  )
}
