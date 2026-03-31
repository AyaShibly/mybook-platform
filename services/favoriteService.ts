import { db } from '@/lib/db'

export async function listUserFavorites(userId: string) {
  return db.favorite.findMany({
    where: { userId },
    include: {
      book: true,
    },
    orderBy: { id: 'desc' },
  })
}

export async function toggleFavorite(userId: string, bookId: string) {
  const existing = await db.favorite.findFirst({ where: { userId, bookId } })

  if (existing) {
    await db.favorite.delete({ where: { id: existing.id } })
    return { favorite: null, isFavorite: false }
  }

  const favorite = await db.favorite.create({ data: { userId, bookId } })
  return { favorite, isFavorite: true }
}

export async function removeFavorite(userId: string, bookId: string) {
  const existing = await db.favorite.findFirst({ where: { userId, bookId } })
  if (!existing) return false

  await db.favorite.delete({ where: { id: existing.id } })
  return true
}
