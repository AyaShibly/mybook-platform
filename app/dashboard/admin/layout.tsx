import { redirect } from 'next/navigation'
import { getCurrentUserFromServer } from '@/lib/auth'
import { isAdminRole } from '@/lib/rbac'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFromServer()
  if (!user) redirect('/login?next=/dashboard/admin')

  if (!isAdminRole(user.role) && user.role !== 'SUPER_ADMIN') {
    redirect('/dashboard/user')
  }

  return <>{children}</>
}
