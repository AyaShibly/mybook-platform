import type { PermissionName } from '@/types/permission'
import type { RoleName } from '@/types/role'

export const APP_NAME = 'Book Platform'

export const ROLES: Record<string, RoleName> = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  ADMIN_BOOKS: 'ADMIN_BOOKS',
  ADMIN_BLOG: 'ADMIN_BLOG',
  ADMIN_NEWS: 'ADMIN_NEWS',
  USER: 'USER',
}

export const PERMISSIONS: PermissionName[] = [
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

export const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/contact',
  '/login',
  '/register',
  '/books',
  '/blog',
  '/news',
]

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 10,
}

export const JWT_EXPIRES_IN = '7d'
export const AUTH_COOKIE_NAME = 'book_platform_token'
