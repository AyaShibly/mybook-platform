import type { PermissionName } from '@/types/permission'
import type { RoleName } from '@/types/role'

export const ADMIN_ROLE_NAMES = ['ADMIN', 'ADMIN_BOOKS', 'ADMIN_BLOG', 'ADMIN_NEWS'] as const

export function isSuperAdminRole(role: string) {
  return role === 'SUPER_ADMIN'
}

export function isAdminRole(role: string) {
  return ADMIN_ROLE_NAMES.includes(role as (typeof ADMIN_ROLE_NAMES)[number])
}

export function isUserRole(role: string) {
  return role === 'USER'
}

export function getRolePresetPermissions(role: string): PermissionName[] {
  if (isSuperAdminRole(role)) {
    return [
      'MANAGE_BOOKS',
      'MANAGE_BLOG',
      'MANAGE_NEWS',
      'MANAGE_PAGES',
      'MANAGE_MESSAGES',
      'MANAGE_INTERESTS',
      'MANAGE_USERS',
      'MANAGE_ROLES',
      'MANAGE_PERMISSIONS',
    ]
  }

  if (role === 'ADMIN') {
    return [
      'MANAGE_BOOKS',
      'MANAGE_BLOG',
      'MANAGE_NEWS',
      'MANAGE_PAGES',
      'MANAGE_MESSAGES',
      'MANAGE_INTERESTS',
    ]
  }

  if (role === 'ADMIN_BOOKS') {
    return ['MANAGE_BOOKS', 'MANAGE_INTERESTS']
  }

  if (role === 'ADMIN_BLOG') {
    return ['MANAGE_BLOG']
  }

  if (role === 'ADMIN_NEWS') {
    return ['MANAGE_NEWS']
  }

  return []
}

export function normalizeRole(role: string): RoleName {
  if (isSuperAdminRole(role)) return 'SUPER_ADMIN'
  if (isAdminRole(role)) return role as RoleName
  return 'USER'
}
