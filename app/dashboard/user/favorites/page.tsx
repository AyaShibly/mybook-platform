import Link from 'next/link'
import DashboardHeader from '@/components/layout/DashboardHeader'

export default function UserFavoritesDashboardPage() {
  return (
    <main className="space-y-4">
      <DashboardHeader title="My Favorites" subtitle="Open your saved book collection and continue reading quickly." />
      <article className="surface rounded-2xl p-5">
        <p className="text-sm text-[var(--text-muted)]">Use the dedicated favorites page to manage your saved books.</p>
        <Link href="/books/favorites" className="mt-4 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]">
          Open Favorites Page
        </Link>
      </article>
    </main>
  )
}
