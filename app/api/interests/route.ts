import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { getCurrentUser } from '@/lib/auth'
import { requirePermission } from '@/lib/permissions'
import { createInterest, listInterests } from '@/services/interestService'
import { isValidObjectId } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_INTERESTS')
    if (!permissionCheck.ok) return permissionCheck.response

    const interests = await listInterests()
    return ok('Interests fetched successfully', { interests })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      message?: string
      bookId?: string
    }

    if (!body.name || !body.email || !body.bookId || !isValidObjectId(body.bookId)) {
      return fail('name, email, valid bookId are required', 400, 'VALIDATION_ERROR')
    }

    const currentUser = await getCurrentUser(request)

    const interest = await createInterest({
      name: body.name,
      email: body.email,
      message: body.message,
      bookId: body.bookId,
      userId: currentUser?.id,
    })

    return created('Interest submitted successfully', { interest })
  } catch (error) {
    return serverError(error)
  }
}
