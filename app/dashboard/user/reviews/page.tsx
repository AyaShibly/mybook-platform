'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import EmptyState from '@/components/ui/EmptyState'
import Loader from '@/components/ui/Loader'

interface MyReview {
  id: string
  rating: number
  comment: string
  book?: {
    id: string
    title: string
    image: string
    author: string
    category: string
  }
}

interface ReviewsPayload {
  success: boolean
  data?: { reviews: MyReview[] }
  message?: string
}

export default function UserReviewsDashboardPage() {
  const [reviews, setReviews] = useState<MyReview[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/reviews?mine=1', { cache: 'no-store' })
      .then(async (response) => {
        const payload = (await response.json()) as ReviewsPayload
        if (!response.ok || !payload.success) {
          throw new Error(payload.message || 'Could not load your reviews')
        }
        setReviews(payload.data?.reviews ?? [])
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="My Reviews" subtitle="Track your submitted book reviews and ratings." />

      {loading ? <Loader label="Loading your reviews..." /> : null}

      {!loading && error ? (
        <article className="surface rounded-2xl p-5">
          <p className="text-sm text-red-700">{error}</p>
        </article>
      ) : null}

      {!loading && !error && reviews.length === 0 ? (
        <EmptyState
          title="No Reviews Yet"
          description="You have not submitted any reviews yet. Start from the books page."
        />
      ) : null}

      {!loading && !error && reviews.length > 0 ? (
        <section className="space-y-3">
          {reviews.map((review) => (
            <article key={review.id} className="surface rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {review.book?.title ?? 'Book'} • {review.rating}/5
                </p>
                {review.book?.id ? (
                  <Link
                    href={`/books/${review.book.id}`}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
                  >
                    View Book
                  </Link>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{review.comment}</p>
            </article>
          ))}
        </section>
      ) : null}
    </main>
  )
}
