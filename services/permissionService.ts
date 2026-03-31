import { db } from '@/lib/db'

export async function listPermissions() {
  return db.permission.findMany({
    include: { role: true },
    orderBy: { name: 'asc' },
  })
}

export async function createPermission(input: { name: string; roleId: string }) {
  return db.permission.create({
    data: {
      name: input.name as
        | 'MANAGE_BOOKS'
        | 'MANAGE_BLOG'
        | 'MANAGE_NEWS'
        | 'MANAGE_PAGES'
        | 'MANAGE_MESSAGES'
        | 'MANAGE_INTERESTS'
        | 'MANAGE_USERS'
        | 'MANAGE_ROLES'
        | 'MANAGE_PERMISSIONS',
      roleId: input.roleId,
    },
  })
}
