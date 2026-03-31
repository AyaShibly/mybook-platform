export type RoleName = 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER'

export interface User {
  id: string
  name: string
  email: string
  password: string
  roleId?: string | null
  roleName?: RoleName
  createdAt?: Date | string
  updatedAt?: Date | string
}
