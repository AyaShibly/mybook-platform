import type { PermissionName } from './permission'

export type RoleName = 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'

export interface Role {
  id: string
  name: RoleName
  permissions?: PermissionName[]
}
