import type { NextRequest } from 'next/server'
import { ok, serverError } from '@/lib/api-response'
import { requireRole } from '@/lib/permissions'
import { getDashboardStats } from '@/services/dashboardService'

export async function GET(request: NextRequest) {
  try {
    const authCheck = await requireRole(request, ['ADMIN', 'SUPER_ADMIN'])
    if (!authCheck.ok) return authCheck.response

    const stats = await getDashboardStats()
    return ok('Dashboard stats fetched successfully', { stats })
  } catch (error) {
    return serverError(error)
  }
}
