'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import UsersTable from '@/components/dashboard/UsersTable'
import Loader from '@/components/ui/Loader'

interface RoleOption {
  id: string
  name: 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'
}

export default function SuperAdminDashboardPage() {
  const [users, setUsers] = useState<unknown[]>([])
  const [roles, setRoles] = useState<RoleOption[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/users', { cache: 'no-store' }).then((res) => (res.ok ? res.json() : null)),
      fetch('/api/roles', { cache: 'no-store' }).then((res) => (res.ok ? res.json() : null)),
    ])
      .then(([usersPayload, rolesPayload]) => {
        if (usersPayload?.success) setUsers(usersPayload.data.users)
        if (rolesPayload?.success) setRoles(rolesPayload.data.roles)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-4">
      <DashboardHeader title="Super Admin Dashboard" subtitle="Govern users, roles, permissions, and platform-wide access." />
      {loading ? <Loader label="Loading users..." /> : <UsersTable users={users as never[]} roles={roles} />}
    </div>
  )
}
