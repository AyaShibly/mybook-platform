import { db } from '@/lib/db'

export async function listReviewsByBook(bookId: string) {
  return db.review.findMany({
    where: { bookId },
    include: {
      user: {
        select: { id: true, name: true },
      },
    },
    orderBy: { id: 'desc' },
  })
}

export async function listReviewsByUser(userId: string) {
  return db.review.findMany({
    where: { userId },
    include: {
      book: {
        select: {
          id: true,
          title: true,
          image: true,
          author: true,
          category: true,
        },
      },
    },
    orderBy: { id: 'desc' },
  })
}

export async function bookExists(bookId: string) {
  const book = await db.book.findUnique({
    where: { id: bookId },
    select: { id: true },
  })

  return Boolean(book)
}

export async function createReview(input: {
  userId: string
  bookId: string
  rating: number
  comment: string
}) {
  return db.review.create({
    data: {
      userId: input.userId,
      bookId: input.bookId,
      rating: input.rating,
      comment: input.comment.trim(),
    },
  })
}
