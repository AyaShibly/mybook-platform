import Link from 'next/link'

export default function AdminPagesPage() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Editable Pages</h1>
      <div className="grid gap-3 md:grid-cols-3">
        <Link href="/dashboard/admin/pages/home" className="rounded-lg border border-slate-200 bg-white p-4">Edit Home</Link>
        <Link href="/dashboard/admin/pages/about" className="rounded-lg border border-slate-200 bg-white p-4">Edit About</Link>
        <Link href="/dashboard/admin/pages/services" className="rounded-lg border border-slate-200 bg-white p-4">Edit Services</Link>
      </div>
    </main>
  )
}
