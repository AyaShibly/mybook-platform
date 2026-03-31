import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { requireRole } from '@/lib/permissions'
import { createPermission, listPermissions } from '@/services/permissionService'

export async function GET(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const permissions = await listPermissions()
    return ok('Permissions fetched successfully', { permissions })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { name?: string; roleId?: string }
    if (!body.name || !body.roleId) {
      return fail('name and roleId are required', 400, 'VALIDATION_ERROR')
    }

    const permission = await createPermission({ name: body.name, roleId: body.roleId })
    return created('Permission created successfully', { permission })
  } catch (error) {
    return serverError(error)
  }
}
