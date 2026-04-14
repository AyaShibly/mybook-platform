'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import UsersTable from '@/components/dashboard/UsersTable'
import Loader from '@/components/ui/Loader'

interface RoleOption {
  id: string
  name: 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'
}

export default function SuperAdminUsersPage() {
  const [users, setUsers] = useState<unknown[]>([])
  const [roles, setRoles] = useState<RoleOption[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/users', { cache: 'no-store' }).then((res) => res.json()),
      fetch('/api/roles', { cache: 'no-store' }).then((res) => res.json()),
    ])
      .then(([usersPayload, rolesPayload]) => {
        if (usersPayload.success) setUsers(usersPayload.data.users)
        if (rolesPayload.success) setRoles(rolesPayload.data.roles)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Users" subtitle="Manage all registered users and assign their roles." />
      {loading ? <Loader label="Loading users..." /> : <UsersTable users={users as never[]} roles={roles} />}
    </main>
  )
}
