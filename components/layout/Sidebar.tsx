'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { RoleName } from '@/types/role'
import type { PermissionName } from '@/types/permission'
import { isAdminRole } from '@/lib/rbac'

interface SidebarProps {
  role: RoleName
  permissions?: PermissionName[]
}

const ADMIN_LINKS: Array<{ href: string; label: string; permission: PermissionName }> = [
  { href: '/dashboard/admin/books', label: 'Books', permission: 'MANAGE_BOOKS' },
  { href: '/dashboard/admin/blog', label: 'Blog', permission: 'MANAGE_BLOG' },
  { href: '/dashboard/admin/news', label: 'News', permission: 'MANAGE_NEWS' },
  { href: '/dashboard/admin/messages', label: 'Messages', permission: 'MANAGE_MESSAGES' },
  { href: '/dashboard/admin/interests', label: 'Interests', permission: 'MANAGE_INTERESTS' },
  { href: '/dashboard/admin/pages', label: 'Pages', permission: 'MANAGE_PAGES' },
]

export default function Sidebar({ role, permissions = [] }: SidebarProps) {
  const pathname = usePathname()
  const links =
    role === 'SUPER_ADMIN'
      ? [
          { href: '/dashboard/super-admin', label: 'Super Admin' },
          { href: '/dashboard/super-admin/users', label: 'Users' },
          { href: '/dashboard/super-admin/roles', label: 'Roles' },
          { href: '/dashboard/super-admin/permissions', label: 'Permissions' },
          { href: '/dashboard/admin', label: 'Content Admin' },
        ]
      : isAdminRole(role)
        ? [
            { href: '/dashboard/admin', label: 'Admin Panel' },
            ...ADMIN_LINKS.filter((link) => permissions.includes(link.permission)).map((link) => ({ href: link.href, label: link.label })),
          ]
        : [
            { href: '/dashboard/user', label: 'Your Account' },
            { href: '/books/favorites', label: 'Favorites' },
            { href: '/dashboard/user/reviews', label: 'Your Reviews' },
          ]

  return (
    <aside className="surface rounded-3xl p-4 md:p-5">
      <div className="mb-4 rounded-2xl bg-[linear-gradient(145deg,rgba(15,34,56,0.1),rgba(17,43,67,0.1))] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Workspace</p>
        <h2 className="mt-1 font-[var(--font-heading)] text-2xl text-[var(--accent)]">
          {role === 'SUPER_ADMIN' ? 'Super Admin' : isAdminRole(role) ? 'Admin Control' : 'Reader Area'}
        </h2>
      </div>
      <nav className="space-y-1.5 text-sm">
        {links.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`block rounded-xl px-3 py-2.5 font-semibold transition ${
                active
                  ? 'border border-[rgba(15,34,56,0.2)] bg-[rgba(15,34,56,0.12)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:bg-[rgba(15,34,56,0.08)] hover:text-[var(--accent)]'
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
