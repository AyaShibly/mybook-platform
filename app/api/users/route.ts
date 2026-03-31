import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { requireRole } from '@/lib/permissions'
import { assignUserRole, listUsers } from '@/services/userService'

export async function GET(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const users = await listUsers()
    return ok('Users fetched successfully', { users })
  } catch (error) {
    return serverError(error)
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { userId?: string; roleId?: string }
    if (!body.userId || !body.roleId) {
      return fail('userId and roleId are required', 400, 'VALIDATION_ERROR')
    }

    const user = await assignUserRole(body.userId, body.roleId)
    return ok('User role updated successfully', { user })
  } catch (error) {
    if (error instanceof Error && error.message === 'User not found') {
      return fail('User not found', 404, 'NOT_FOUND')
    }
    if (error instanceof Error && error.message === 'Role not found') {
      return fail('Role not found', 404, 'NOT_FOUND')
    }
    return serverError(error)
  }
}
