export type PermissionName =
  | 'MANAGE_BOOKS'
  | 'MANAGE_BLOG'
  | 'MANAGE_NEWS'
  | 'MANAGE_PAGES'
  | 'MANAGE_MESSAGES'
  | 'MANAGE_INTERESTS'
  | 'MANAGE_USERS'
  | 'MANAGE_ROLES'
  | 'MANAGE_PERMISSIONS'

export interface Permission {
  id: string
  name: PermissionName
  roleId: string
}
