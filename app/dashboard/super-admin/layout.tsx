import { redirect } from 'next/navigation'
import { getCurrentUserFromServer } from '@/lib/auth'
import { isAdminRole } from '@/lib/rbac'

export default async function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFromServer()
  if (!user) redirect('/login?next=/dashboard/super-admin')

  if (user.role !== 'SUPER_ADMIN') {
    if (isAdminRole(user.role)) redirect('/dashboard/admin')
    redirect('/dashboard/user')
  }

  return <>{children}</>
}
