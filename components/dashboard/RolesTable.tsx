'use client'

import { useMemo, useState } from 'react'
import EmptyState from '@/components/ui/EmptyState'
import { PERMISSIONS } from '@/lib/constants'
import type { PermissionName } from '@/types/permission'

interface RoleRow {
  id: string
  name: 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'
  permissions?: Array<{ id: string; name: PermissionName }>
}

export default function RolesTable({ roles }: { roles: RoleRow[] }) {
  const [selectedPermissionsByRole, setSelectedPermissionsByRole] = useState<Record<string, PermissionName[]>>({})
  const [statusByRole, setStatusByRole] = useState<Record<string, string>>({})
  const [savingByRole, setSavingByRole] = useState<Record<string, boolean>>({})

  const defaultPermissionsByRole = useMemo(() => {
    const map: Record<string, PermissionName[]> = {}
    for (const role of roles) {
      map[role.id] = role.permissions?.map((permission) => permission.name) ?? []
    }
    return map
  }, [roles])

  if (!roles.length) {
    return <EmptyState title="No Roles Found" description="Roles will appear here after RBAC bootstrap." />
  }

  function togglePermission(roleId: string, permission: PermissionName) {
    setSelectedPermissionsByRole((prev) => {
      const current = prev[roleId] ?? defaultPermissionsByRole[roleId] ?? []
      const next = current.includes(permission) ? current.filter((value) => value !== permission) : [...current, permission]
      return { ...prev, [roleId]: next }
    })
  }

  async function saveRolePermissions(roleId: string) {
    const permissions = selectedPermissionsByRole[roleId] ?? defaultPermissionsByRole[roleId] ?? []
    setSavingByRole((prev) => ({ ...prev, [roleId]: true }))
    setStatusByRole((prev) => ({ ...prev, [roleId]: '' }))

    try {
      const response = await fetch('/api/roles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId, permissions }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to update permissions')

      setStatusByRole((prev) => ({ ...prev, [roleId]: 'Permissions updated successfully.' }))
    } catch (error) {
      setStatusByRole((prev) => ({ ...prev, [roleId]: (error as Error).message }))
    } finally {
      setSavingByRole((prev) => ({ ...prev, [roleId]: false }))
    }
  }

  return (
    <div className="space-y-4">
      {roles.map((role) => {
        const savedPermissions = defaultPermissionsByRole[role.id] ?? []
        const selectedPermissions = selectedPermissionsByRole[role.id] ?? savedPermissions
        const saving = Boolean(savingByRole[role.id])
        const status = statusByRole[role.id]
        const canEditPermissions = role.name === 'ADMIN'

        return (
          <article key={role.id} className="surface rounded-2xl border border-[var(--line)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-[var(--font-heading)] text-xl font-semibold">{role.name}</h3>
              {!canEditPermissions ? (
                <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                  Fixed by system
                </span>
              ) : null}
            </div>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {role.name === 'SUPER_ADMIN'
                ? 'Super Admin is always fully privileged.'
                : role.name === 'USER'
                  ? 'User role has no management permissions.'
                  : 'Select which content areas Admin users can manage.'}
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PERMISSIONS.map((permission) => {
                const checked = selectedPermissions.includes(permission)
                return (
                  <label
                    key={permission}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
                      checked
                        ? 'border-[var(--accent)] bg-[var(--surface-muted)]'
                        : 'border-[var(--line)] bg-[var(--surface)]'
                    } ${canEditPermissions ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!canEditPermissions}
                      onChange={() => togglePermission(role.id, permission)}
                    />
                    <span>{permission}</span>
                  </label>
                )
              })}
            </div>

            {canEditPermissions ? (
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => saveRolePermissions(role.id)}
                  disabled={saving}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
                >
                  {saving ? 'Saving...' : 'Save Permissions'}
                </button>
                {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
              </div>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
