import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const ADMIN_PERMISSIONS = [
  'MANAGE_BOOKS',
  'MANAGE_BLOG',
  'MANAGE_NEWS',
  'MANAGE_PAGES',
  'MANAGE_MESSAGES',
  'MANAGE_INTERESTS',
]

async function ensureRole(name) {
  const existing = await prisma.role.findUnique({ where: { name } })
  if (existing) return existing
  return prisma.role.create({ data: { name } })
}

async function setAdminPermissions(adminRoleId) {
  for (const permissionName of ADMIN_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { name: permissionName },
      create: { name: permissionName, roleId: adminRoleId },
      update: { roleId: adminRoleId },
    })
  }
}

async function main() {
  console.log('[RBAC] Bootstrapping roles and permissions...')

  const superAdminRole = await ensureRole('SUPER_ADMIN')
  const adminRole = await ensureRole('ADMIN')
  const adminBooksRole = await ensureRole('ADMIN_BOOKS')
  const adminBlogRole = await ensureRole('ADMIN_BLOG')
  const adminNewsRole = await ensureRole('ADMIN_NEWS')
  const userRole = await ensureRole('USER')

  await setAdminPermissions(adminRole.id)

  console.log('[RBAC] Roles ready:')
  console.log(`  SUPER_ADMIN: ${superAdminRole.id}`)
  console.log(`  ADMIN:       ${adminRole.id}`)
  console.log(`  ADMIN_BOOKS: ${adminBooksRole.id}`)
  console.log(`  ADMIN_BLOG:  ${adminBlogRole.id}`)
  console.log(`  ADMIN_NEWS:  ${adminNewsRole.id}`)
  console.log(`  USER:        ${userRole.id}`)
  console.log('[RBAC] Admin permissions configured.')
}

main()
  .catch((error) => {
    console.error('[RBAC] Failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
