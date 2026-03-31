import { db } from '@/lib/db'
import type { PermissionName } from '@/types/permission'

const ADMIN_PERMISSIONS: PermissionName[] = [
  'MANAGE_BOOKS',
  'MANAGE_BLOG',
  'MANAGE_NEWS',
  'MANAGE_PAGES',
  'MANAGE_MESSAGES',
  'MANAGE_INTERESTS',
]

export async function ensureCoreRbac() {
  const superAdminRole = await db.role.upsert({
    where: { name: 'SUPER_ADMIN' },
    update: {},
    create: { name: 'SUPER_ADMIN' },
  })

  const adminRole = await db.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN' },
  })

  const userRole = await db.role.upsert({
    where: { name: 'USER' },
    update: {},
    create: { name: 'USER' },
  })

  await db.role.upsert({
    where: { name: 'ADMIN_BOOKS' },
    update: {},
    create: { name: 'ADMIN_BOOKS' },
  })

  await db.role.upsert({
    where: { name: 'ADMIN_BLOG' },
    update: {},
    create: { name: 'ADMIN_BLOG' },
  })

  await db.role.upsert({
    where: { name: 'ADMIN_NEWS' },
    update: {},
    create: { name: 'ADMIN_NEWS' },
  })

  for (const permissionName of ADMIN_PERMISSIONS) {
    await db.permission.upsert({
      where: { name: permissionName },
      update: { roleId: adminRole.id },
      create: { name: permissionName, roleId: adminRole.id },
    })
  }

  return {
    superAdminRole,
    adminRole,
    userRole,
  }
}

export async function listRoles() {
  await ensureCoreRbac()

  return db.role.findMany({
    include: { permissions: true },
    orderBy: { name: 'asc' },
  })
}

export async function createRole(name: string) {
  return db.role.create({
    data: { name: name as 'SUPER_ADMIN' | 'ADMIN' | 'ADMIN_BOOKS' | 'ADMIN_BLOG' | 'ADMIN_NEWS' | 'USER' },
  })
}

export async function setRolePermissions(roleId: string, permissionNames: PermissionName[]) {
  await db.permission.deleteMany({
    where: {
      roleId,
      name: { notIn: permissionNames },
    },
  })

  for (const permissionName of permissionNames) {
    await db.permission.upsert({
      where: { name: permissionName },
      update: { roleId },
      create: { name: permissionName, roleId },
    })
  }

  return db.permission.findMany({ where: { roleId } })
}
