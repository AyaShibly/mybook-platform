import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const roles = await prisma.role.findMany({
    include: { permissions: true },
    orderBy: { name: 'asc' },
  })

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: { select: { name: true } },
    },
    orderBy: { email: 'asc' },
  })

  console.log('\n[RBAC] Roles and permissions')
  for (const role of roles) {
    const perms = role.permissions.map((p) => p.name).sort()
    console.log(`- ${role.name}: ${perms.length ? perms.join(', ') : '(no permissions)'}`)
  }

  console.log('\n[RBAC] Users and roles')
  for (const user of users) {
    console.log(`- ${user.email} => ${user.role?.name ?? 'NO_ROLE'}`)
  }
}

main()
  .catch((error) => {
    console.error('[RBAC] Verify failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
