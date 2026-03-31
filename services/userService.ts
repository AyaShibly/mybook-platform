import { db } from '@/lib/db'

export async function listUsers() {
  return db.user.findMany({
    include: { role: true },
    orderBy: { id: 'desc' },
  })
}

export async function assignUserRole(userId: string, roleId: string) {
  const [user, role] = await Promise.all([
    db.user.findUnique({ where: { id: userId } }),
    db.role.findUnique({ where: { id: roleId } }),
  ])

  if (!user) {
    throw new Error('User not found')
  }

  if (!role) {
    throw new Error('Role not found')
  }

  return db.user.update({
    where: { id: userId },
    data: { roleId },
    include: { role: true },
  })
}
