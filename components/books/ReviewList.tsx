import type { Review } from '@/types/review'

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-[var(--text-muted)]">No reviews yet.</p>
  }

  return (
    <div className="space-y-3">
      {reviews.map((review) => (
        <article key={review.id} className="surface rounded-2xl p-4">
          <p className="text-sm font-semibold text-[var(--accent)]">
            {review.user?.name ?? 'User'} • {review.rating}/5
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{review.comment}</p>
        </article>
      ))}
    </div>
  )
}
