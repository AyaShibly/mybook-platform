import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { requireAuth } from '@/lib/permissions'
import { listUserFavorites, removeFavorite, toggleFavorite } from '@/services/favoriteService'
import { isValidObjectId } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const authCheck = await requireAuth(request)
    if (!authCheck.ok) return authCheck.response

    const favorites = await listUserFavorites(authCheck.user.id)
    return ok('Favorites fetched successfully', { favorites })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const authCheck = await requireAuth(request)
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { bookId?: string }
    if (!body.bookId || !isValidObjectId(body.bookId)) {
      return fail('Valid bookId is required', 400, 'VALIDATION_ERROR')
    }

    const result = await toggleFavorite(authCheck.user.id, body.bookId)
    return ok('Favorite updated successfully', result)
  } catch (error) {
    return serverError(error)
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const authCheck = await requireAuth(request)
    if (!authCheck.ok) return authCheck.response

    const bookId = request.nextUrl.searchParams.get('bookId')
    if (!bookId || !isValidObjectId(bookId)) {
      return fail('Valid bookId is required', 400, 'VALIDATION_ERROR')
    }

    const removed = await removeFavorite(authCheck.user.id, bookId)
    return ok('Favorite removed successfully', { removed })
  } catch (error) {
    return serverError(error)
  }
}
