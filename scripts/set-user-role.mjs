import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function parseArgs(argv) {
  const args = {}
  for (let i = 2; i < argv.length; i += 1) {
    const item = argv[i]
    if (!item.startsWith('--')) continue
    const key = item.slice(2)
    const value = argv[i + 1]
    args[key] = value
    i += 1
  }
  return args
}

async function main() {
  const args = parseArgs(process.argv)
  const email = (args.email || '').trim().toLowerCase()
  const role = (args.role || '').trim().toUpperCase()

  if (!email || !role) {
    console.log('Usage: node scripts/set-user-role.mjs --email user@example.com --role SUPER_ADMIN|ADMIN|ADMIN_BOOKS|ADMIN_BLOG|ADMIN_NEWS|USER')
    process.exit(1)
  }

  if (!['SUPER_ADMIN', 'ADMIN', 'ADMIN_BOOKS', 'ADMIN_BLOG', 'ADMIN_NEWS', 'USER'].includes(role)) {
    console.log('Invalid role. Use SUPER_ADMIN, ADMIN, ADMIN_BOOKS, ADMIN_BLOG, ADMIN_NEWS, or USER.')
    process.exit(1)
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    console.log(`[RBAC] User not found: ${email}`)
    process.exit(1)
  }

  const roleRecord = await prisma.role.findUnique({ where: { name: role } })
  if (!roleRecord) {
    console.log(`[RBAC] Role "${role}" not found. Run: npm run rbac:bootstrap`)
    process.exit(1)
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { roleId: roleRecord.id },
  })

  console.log(`[RBAC] Assigned role "${role}" to ${email}`)
}

main()
  .catch((error) => {
    console.error('[RBAC] Failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
