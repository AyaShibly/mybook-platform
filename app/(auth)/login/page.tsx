import { Suspense } from 'react'
import LoginForm from '@/components/forms/LoginForm'

export default function LoginPage() {
  return (
    <main className="page-shell py-12">
      <section className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_1.1fr]">
        <article className="surface rounded-3xl p-7 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Welcome Back</p>
          <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold">Sign in to your reader account</h1>
          <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">
            Access protected details pages, manage favorites, track reviews, and continue your reading activity dashboard.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--text-muted)]">
            <li>• Protected access to book, blog, and news details</li>
            <li>• Favorites and review tools for members</li>
            <li>• Role-based dashboard access for admins</li>
          </ul>
        </article>
        <Suspense fallback={<div className="surface rounded-3xl p-7 text-sm text-[var(--text-muted)]">Loading login form...</div>}>
          <LoginForm />
        </Suspense>
      </section>
    </main>
  )
}
