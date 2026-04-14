import Link from 'next/link'
import { redirect } from 'next/navigation'
import DashboardHeader from '@/components/layout/DashboardHeader'
import { getCurrentUserFromServer } from '@/lib/auth'
import { isAdminRole } from '@/lib/rbac'
import type { PermissionName } from '@/types/permission'

const LINKS: Array<{
  href: string
  label: string
  description: string
  permission: PermissionName
}> = [
  { href: '/dashboard/admin/books', label: 'Manage Books', description: 'Create, update, and organize all book entries.', permission: 'MANAGE_BOOKS' },
  { href: '/dashboard/admin/blog', label: 'Manage Blog', description: 'Publish and maintain editorial blog content.', permission: 'MANAGE_BLOG' },
  { href: '/dashboard/admin/news', label: 'Manage News', description: 'Control publishing updates and announcements.', permission: 'MANAGE_NEWS' },
  { href: '/dashboard/admin/messages', label: 'Contact Messages', description: 'Review user contact submissions.', permission: 'MANAGE_MESSAGES' },
  { href: '/dashboard/admin/interests', label: 'Book Interests', description: 'Track interest requests per book.', permission: 'MANAGE_INTERESTS' },
  { href: '/dashboard/admin/pages', label: 'Editable Pages', description: 'Update static page content dynamically.', permission: 'MANAGE_PAGES' },
]

export default async function AdminDashboardPage() {
  const user = await getCurrentUserFromServer()
  if (!user) redirect('/login?next=/dashboard/admin')

  if (!isAdminRole(user.role) && user.role !== 'SUPER_ADMIN') {
    redirect('/dashboard/user')
  }

  const permissionSet = new Set((user.permissions ?? []) as PermissionName[])
  const visibleLinks = user.role === 'SUPER_ADMIN' ? LINKS : LINKS.filter((item) => permissionSet.has(item.permission))

  return (
    <div className="space-y-4">
      <DashboardHeader title="Admin Dashboard" subtitle="Manage content modules based on your assigned permissions." />
      <div className="grid gap-4 md:grid-cols-2">
        {visibleLinks.map((item) => (
          <Link key={item.href} href={item.href} className="surface rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">{item.label}</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{item.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
