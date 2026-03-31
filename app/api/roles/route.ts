import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { requireRole } from '@/lib/permissions'
import { createRole, listRoles, setRolePermissions } from '@/services/roleService'

export async function GET(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const roles = await listRoles()
    return ok('Roles fetched successfully', { roles })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { name?: string; permissions?: string[] }
    if (!body.name) return fail('name is required', 400, 'VALIDATION_ERROR')

    const role = await createRole(body.name)

    if (body.permissions && body.permissions.length > 0) {
      await setRolePermissions(role.id, body.permissions as never)
    }

    return created('Role created successfully', { role })
  } catch (error) {
    return serverError(error)
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const body = (await request.json()) as { roleId?: string; permissions?: string[] }
    if (!body.roleId || !body.permissions) {
      return fail('roleId and permissions are required', 400, 'VALIDATION_ERROR')
    }

    const permissions = await setRolePermissions(body.roleId, body.permissions as never)
    return ok('Role permissions updated successfully', { permissions })
  } catch (error) {
    return serverError(error)
  }
}
