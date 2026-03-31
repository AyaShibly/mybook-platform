export default function AboutPage() {
  return (
    <main className="page-shell py-10">
      <section className="surface rounded-3xl p-7 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">About Book Platform</p>
        <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold">Built for serious readers and modern teams</h1>
        <p className="mt-4 max-w-3xl leading-7 text-[var(--text-muted)]">
          Book Platform combines discovery, editorial content, and role-based management in one system. Public visitors can browse
          key content, while members unlock details, reviews, favorites, and personalized activity.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <h2 className="font-semibold text-[var(--accent)]">Reader First</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Search and filter tools help users find books quickly and confidently.</p>
          </article>
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <h2 className="font-semibold text-[var(--accent)]">Content Driven</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Blog and news sections keep users informed with curated, structured updates.</p>
          </article>
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <h2 className="font-semibold text-[var(--accent)]">Scalable Roles</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Admin and super admin workflows support controlled content operations.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
