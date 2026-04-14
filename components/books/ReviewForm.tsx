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
    <form onSubmit={onSubmit} className="surface space-y-3 rounded-2xl p-5">
      <h3 className="font-[var(--font-heading)] text-xl font-semibold text-[var(--accent)]">Leave a Review</h3>
      <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="form-select w-full">
        {[5, 4, 3, 2, 1].map((value) => (
          <option key={value} value={value}>
            {value} stars
          </option>
        ))}
      </select>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="form-textarea" rows={4} required />
      <button disabled={submitting} className="btn-primary disabled:opacity-70">
        {submitting ? 'Submitting...' : 'Submit Review'}
      </button>
      {status ? <p className={`text-sm ${isError ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>{status}</p> : null}
    </form>
  )
}
