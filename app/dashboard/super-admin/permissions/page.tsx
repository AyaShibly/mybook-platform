'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import EmptyState from '@/components/ui/EmptyState'
import Loader from '@/components/ui/Loader'

interface Permission {
  id: string
  name: string
  role?: { name: string }
}

export default function SuperAdminPermissionsPage() {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/permissions', { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload) => {
        if (payload.success) setPermissions(payload.data.permissions)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Permissions" subtitle="Review permission matrix and linked role ownership." />

      {loading ? <Loader label="Loading permissions..." /> : null}

      {!loading && permissions.length === 0 ? <EmptyState title="No Permissions Found" description="Permissions will appear after role configuration." /> : null}

      {!loading && permissions.length > 0 ? (
        <div className="space-y-2">
          {permissions.map((permission) => (
            <article key={permission.id} className="surface rounded-2xl p-4 text-sm">
              <p className="font-medium text-[var(--accent)]">{permission.name}</p>
              <p className="text-[var(--text-muted)]">Role: {permission.role?.name || '-'}</p>
            </article>
          ))}
        </div>
      ) : null}
    </main>
  )
}
