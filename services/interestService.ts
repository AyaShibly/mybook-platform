import { db } from '@/lib/db'

export async function createInterest(input: {
  name: string
  email: string
  message?: string
  userId?: string
  bookId: string
}) {
  return db.interest.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      message: input.message?.trim() || null,
      userId: input.userId || null,
      bookId: input.bookId,
    },
  })
}

export async function listInterests() {
  return db.interest.findMany({
    include: {
      book: {
        select: { id: true, title: true },
      },
      user: {
        select: { id: true, name: true, email: true },
      },
    },
    orderBy: { id: 'desc' },
  })
}
