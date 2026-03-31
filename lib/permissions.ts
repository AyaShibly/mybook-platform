import type { NextRequest } from 'next/server'
import { fail } from '@/lib/api-response'
import { getCurrentUser } from '@/lib/auth'
import { db } from '@/lib/db'
import { getRolePresetPermissions, isAdminRole, isSuperAdminRole } from '@/lib/rbac'
import type { PermissionName } from '@/types/permission'
import type { RoleName } from '@/types/role'

export interface AuthorizedUser {
  id: string
  name: string
  email: string
  role: RoleName
  permissions?: PermissionName[]
}

export function hasAnyRole(userRole: string, allowedRoles: RoleName[]) {
  if (allowedRoles.includes('ADMIN') && isAdminRole(userRole)) return true
  return allowedRoles.includes(userRole as RoleName)
}

export function isSuperAdmin(userRole: string) {
  return isSuperAdminRole(userRole)
}

export async function getUserPermissions(userId: string): Promise<PermissionName[]> {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      role: {
        include: {
          permissions: true,
        },
      },
    },
  })

  if (!user?.role) return []

  return Array.from(
    new Set<PermissionName>([
      ...getRolePresetPermissions(user.role.name),
      ...user.role.permissions.map((permission) => permission.name as PermissionName),
    ]),
  )
}

export async function userHasPermission(userId: string, permission: PermissionName) {
  const permissions = await getUserPermissions(userId)
  return permissions.includes(permission)
}

export async function requireAuth(request: NextRequest): Promise<
  | { ok: true; user: AuthorizedUser }
  | { ok: false; response: ReturnType<typeof fail> }
> {
  const user = await getCurrentUser(request)

  if (!user) {
    return {
      ok: false,
      response: fail('Unauthorized', 401, 'UNAUTHORIZED'),
    }
  }

  return {
    ok: true,
    user,
  }
}

export async function requireRole(
  request: NextRequest,
  allowedRoles: RoleName[],
): Promise<
  | { ok: true; user: AuthorizedUser }
  | { ok: false; response: ReturnType<typeof fail> }
> {
  const authResult = await requireAuth(request)

  if (!authResult.ok) return authResult

  if (!hasAnyRole(authResult.user.role, allowedRoles)) {
    return {
      ok: false,
      response: fail('Forbidden', 403, 'FORBIDDEN'),
    }
  }

  return authResult
}

export async function requirePermission(
  request: NextRequest,
  permission: PermissionName,
): Promise<
  | { ok: true; user: AuthorizedUser }
  | { ok: false; response: ReturnType<typeof fail> }
> {
  const authResult = await requireAuth(request)
  if (!authResult.ok) return authResult

  if (isSuperAdmin(authResult.user.role)) {
    return authResult
  }

  const hasPermission = await userHasPermission(authResult.user.id, permission)
  if (!hasPermission) {
    return {
      ok: false,
      response: fail('Forbidden', 403, 'FORBIDDEN'),
    }
  }

  return authResult
}
