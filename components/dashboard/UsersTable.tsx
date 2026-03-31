'use client'

import { useMemo, useState } from 'react'
import EmptyState from '@/components/ui/EmptyState'

interface Row {
  id: string
  name: string
  email: string
  role?: { name: string }
}

interface RoleOption {
  id: string
  name: 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'
}

interface UsersTableProps {
  users: Row[]
  roles: RoleOption[]
}

export default function UsersTable({ users, roles }: UsersTableProps) {
  const [selectedRoleByUser, setSelectedRoleByUser] = useState<Record<string, string>>({})
  const [statusByUser, setStatusByUser] = useState<Record<string, string>>({})
  const [savingByUser, setSavingByUser] = useState<Record<string, boolean>>({})

  const defaultRoleMap = useMemo(() => {
    const map: Record<string, string> = {}
    for (const user of users) {
      const role = roles.find((r) => r.name === (user.role?.name ?? 'USER'))
      if (role) map[user.id] = role.id
    }
    return map
  }, [users, roles])

  if (!users.length) {
    return <EmptyState title="No Users Found" description="Users will appear here when accounts are created." />
  }

  async function assignRole(userId: string) {
    const roleId = selectedRoleByUser[userId] || defaultRoleMap[userId]
    if (!roleId) return

    setSavingByUser((prev) => ({ ...prev, [userId]: true }))
    setStatusByUser((prev) => ({ ...prev, [userId]: '' }))

    try {
      const response = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, roleId }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to assign role')

      setStatusByUser((prev) => ({ ...prev, [userId]: 'Role updated. Ask user to logout/login again.' }))
    } catch (error) {
      setStatusByUser((prev) => ({ ...prev, [userId]: (error as Error).message }))
    } finally {
      setSavingByUser((prev) => ({ ...prev, [userId]: false }))
    }
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
      <table className="min-w-full text-sm">
        <thead className="bg-[var(--paper)] text-left text-[var(--text-muted)]">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Current Role</th>
            <th className="px-4 py-3">Assign Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => {
            const selectedRole = selectedRoleByUser[u.id] ?? defaultRoleMap[u.id] ?? ''
            const saving = Boolean(savingByUser[u.id])
            const status = statusByUser[u.id]

            return (
              <tr key={u.id} className="border-t border-[var(--line)] align-top">
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">{u.role?.name || 'USER'}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <select
                        value={selectedRole}
                        onChange={(event) => {
                          const value = event.target.value
                          setSelectedRoleByUser((prev) => ({ ...prev, [u.id]: value }))
                        }}
                        className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1.5"
                      >
                        {roles.map((role) => (
                          <option key={role.id} value={role.id}>{role.name}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => assignRole(u.id)}
                        disabled={saving}
                        className="rounded-lg bg-[var(--accent)] px-3 py-1.5 font-semibold text-white disabled:opacity-70"
                      >
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                    </div>
                    {status ? <p className="text-xs text-[var(--text-muted)]">{status}</p> : null}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
