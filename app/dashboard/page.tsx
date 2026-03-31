import { redirect } from 'next/navigation'
import { getCurrentUserFromServer } from '@/lib/auth'
import { isAdminRole } from '@/lib/rbac'

export default async function DashboardPage() {
  const user = await getCurrentUserFromServer()
  if (!user) {
    redirect('/login?next=/dashboard')
  }

  if (user.role === 'SUPER_ADMIN') {
    redirect('/dashboard/super-admin')
  }

  if (isAdminRole(user.role)) {
    redirect('/dashboard/admin')
  }

  redirect('/dashboard/user')
}
