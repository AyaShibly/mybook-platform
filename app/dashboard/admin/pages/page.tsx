import Link from 'next/link'
import DashboardHeader from '@/components/layout/DashboardHeader'

export default function AdminPagesPage() {
  return (
    <main className="space-y-4">
      <DashboardHeader title="Editable Pages" subtitle="Update static content blocks for public pages." />
      <div className="grid gap-3 md:grid-cols-3">
        <Link href="/dashboard/admin/pages/home" className="surface rounded-2xl p-4 font-semibold text-[var(--accent)] transition hover:-translate-y-0.5">
          Edit Home
        </Link>
        <Link href="/dashboard/admin/pages/about" className="surface rounded-2xl p-4 font-semibold text-[var(--accent)] transition hover:-translate-y-0.5">
          Edit About
        </Link>
        <Link href="/dashboard/admin/pages/services" className="surface rounded-2xl p-4 font-semibold text-[var(--accent)] transition hover:-translate-y-0.5">
          Edit Services
        </Link>
      </div>
    </main>
  )
}
