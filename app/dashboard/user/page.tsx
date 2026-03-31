import Link from 'next/link'
import DashboardHeader from '@/components/layout/DashboardHeader'

export default function UserDashboardPage() {
  return (
    <div className="space-y-4">
      <DashboardHeader title="User Dashboard" subtitle="Manage your personal reading activity and saved content." />
      <div className="grid gap-4 md:grid-cols-2">
        <article className="surface rounded-2xl p-5">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Favorites</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">Access your saved books and continue reading without losing track.</p>
          <Link href="/books/favorites" className="mt-4 inline-block rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]">
            Go to Favorites
          </Link>
        </article>
        <article className="surface rounded-2xl p-5">
          <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Reviews</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">Track your ratings and comments as this section grows with your activity.</p>
          <Link href="/dashboard/user/reviews" className="mt-4 inline-block rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]">
            Open Reviews
          </Link>
        </article>
      </div>
    </div>
  )
}
