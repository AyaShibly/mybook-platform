import { redirect } from 'next/navigation'
import { getCurrentUserFromServer } from '@/lib/auth'
import { isAdminRole } from '@/lib/rbac'

export default async function UserLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFromServer()
  if (!user) redirect('/login?next=/dashboard/user')

  if (user.role !== 'USER') {
    if (isAdminRole(user.role)) redirect('/dashboard/admin')
    if (user.role === 'SUPER_ADMIN') redirect('/dashboard/super-admin')
  }

  return <>{children}</>
}
