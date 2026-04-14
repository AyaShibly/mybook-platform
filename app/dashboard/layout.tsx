import { redirect } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import { getCurrentUserFromServer } from '@/lib/auth'
import type { PermissionName } from '@/types/permission'
import type { RoleName } from '@/types/role'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUserFromServer()
  if (!user) {
    redirect('/login?next=/dashboard')
  }

  return (
    <main className="page-shell py-6 md:py-10">
      <section className="reading-shell overflow-hidden rounded-[28px] border border-[var(--line)] bg-[linear-gradient(160deg,var(--surface),var(--paper))] p-4 md:p-6">
        <div className="grid gap-5 md:grid-cols-[255px_1fr]">
          <Sidebar role={user.role as RoleName} permissions={(user.permissions ?? []) as PermissionName[]} />
          <section className="surface min-h-[640px] rounded-3xl p-4 md:p-6">{children}</section>
        </div>
      </section>
    </main>
  )
}
