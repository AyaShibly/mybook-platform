import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request)

    if (!user) {
      return fail('Unauthorized', 401, 'UNAUTHORIZED')
    }

    return ok('Authenticated user fetched successfully', { user })
  } catch (error) {
    return serverError(error)
  }
}
