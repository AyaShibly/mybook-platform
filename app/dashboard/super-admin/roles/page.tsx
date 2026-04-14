'use client'

import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import RolesTable from '@/components/dashboard/RolesTable'
import Loader from '@/components/ui/Loader'

export default function SuperAdminRolesPage() {
  const [roles, setRoles] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/roles', { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload) => {
        if (payload.success) setRoles(payload.data.roles)
      })
      .catch(() => undefined)
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Roles" subtitle="Create and organize role definitions across the platform." />
      {loading ? <Loader label="Loading roles..." /> : <RolesTable roles={roles as never[]} />}
    </main>
  )
}
