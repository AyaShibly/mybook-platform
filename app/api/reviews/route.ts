import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { requireAuth } from '@/lib/permissions'
import { bookExists, createReview, listReviewsByBook, listReviewsByUser } from '@/services/reviewService'
import { isValidObjectId } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const mine = request.nextUrl.searchParams.get('mine')
    if (mine === '1') {
      const authCheck = await requireAuth(request)
      if (!authCheck.ok) return authCheck.response

      const reviews = await listReviewsByUser(authCheck.user.id)
      return ok('Your reviews fetched successfully', { reviews })
    }

    const bookId = request.nextUrl.searchParams.get('bookId')
    if (!bookId || !isValidObjectId(bookId)) {
      return fail('Valid bookId is required', 400, 'VALIDATION_ERROR')
    }

    const reviews = await listReviewsByBook(bookId)
    return ok('Reviews fetched successfully', { reviews })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const authCheck = await requireAuth(request)
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { bookId?: string; rating?: number; comment?: string }
    if (!body.bookId || !isValidObjectId(body.bookId) || body.rating === undefined || !body.comment) {
      return fail('bookId, rating, comment are required', 400, 'VALIDATION_ERROR')
    }

    const rating = Number(body.rating)
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return fail('rating must be between 1 and 5', 400, 'VALIDATION_ERROR')
    }

    const exists = await bookExists(body.bookId)
    if (!exists) {
      return fail('Book not found', 404, 'NOT_FOUND')
    }

    const review = await createReview({
      userId: authCheck.user.id,
      bookId: body.bookId,
      rating,
      comment: body.comment,
    })

    return created('Review created successfully', { review })
  } catch (error) {
    return serverError(error)
  }
}
