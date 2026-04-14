import Link from 'next/link'
import DashboardHeader from '@/components/layout/DashboardHeader'

export default function UserDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader title="User Dashboard" subtitle="Manage your personal reading activity and saved content." />
      <div className="grid gap-4 md:grid-cols-2">
        <article className="surface rounded-2xl p-5">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">Favorites</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">Access your saved books and continue reading without losing track.</p>
          <Link href="/books/favorites" className="btn-primary mt-4 inline-flex">
            Go to Favorites
          </Link>
        </article>
        <article className="surface rounded-2xl p-5">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">Reviews</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">Track your ratings and comments as this section grows with your activity.</p>
          <Link href="/dashboard/user/reviews" className="btn-secondary mt-4 inline-flex">
            Open Reviews
          </Link>
        </article>
      </div>
    </div>
  )
}
