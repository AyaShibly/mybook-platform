'use client'

import Link from 'next/link'
import { useAuthUser } from '@/hooks/useAuth'

const HIGHLIGHTS = [
  { label: 'Books Curated', value: '2k+' },
  { label: 'Monthly Readers', value: '12k+' },
  { label: 'Editorial Notes', value: '350+' },
]

export default function HeroSection() {
  const { data: user } = useAuthUser()

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[linear-gradient(145deg,var(--surface)_0%,var(--paper)_100%)] text-[var(--fg)] shadow-[0_16px_34px_rgba(33,29,24,0.1)]">
      <div className="pointer-events-none absolute -left-20 top-[-140px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(47,66,88,0.1)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-24 bottom-[-140px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(47,66,88,0.08)_0%,transparent_72%)]" />

      <div className="relative grid gap-8 p-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:p-10">
        <div className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">Editorial Book Platform</p>
          <h1 className="max-w-3xl font-[var(--font-heading)] text-4xl leading-[1.05] md:text-6xl">
            The more that you read, the more things you will know.
          </h1>
          <p className="max-w-xl text-base leading-7 text-[var(--text-muted)]">
            Discover thoughtful books, refined categories, and beautifully presented editorial content in a premium bookstore experience.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/books" className="btn-primary">
              Explore Books
            </Link>
            {!user ? (
              <Link href="/register" className="btn-secondary">
                Create Account
              </Link>
            ) : (
              <Link href="/dashboard" className="btn-secondary">
                Open Dashboard
              </Link>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <article key={item.label} className="surface-muted rounded-xl p-3">
                <p className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">{item.value}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">{item.label}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="flex items-end">
          <article className="surface-muted w-full rounded-2xl p-4">
            <div className="overflow-hidden rounded-xl border border-[var(--line)]">
              <img src="/assets/hero-books-pile.jpeg" alt="Bookstore reading visual" className="h-64 w-full object-cover md:h-[22rem]" />
            </div>
            <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
              <p className="text-sm font-semibold text-[var(--accent)]">Read with intention</p>
              <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                A calm premium reading flow inspired by modern editorial bookstores.
              </p>
            </div>
          </article>
        </aside>
      </div>
    </section>
  )
}
