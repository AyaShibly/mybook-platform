export default function ServicesPage() {
  return (
    <main className="page-shell py-10">
      <section className="surface rounded-3xl p-7 md:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Services</p>
        <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold">Everything you need to run a book platform</h1>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="font-semibold text-[var(--accent)]">Book Discovery Engine</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Search, category filters, and related books to keep reading journeys connected.</p>
          </article>
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="font-semibold text-[var(--accent)]">Editorial Content</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Structured blog/news modules with access control for public and member views.</p>
          </article>
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="font-semibold text-[var(--accent)]">Community Features</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Ratings, comments, favorites, and interest submissions for deeper engagement.</p>
          </article>
          <article className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="font-semibold text-[var(--accent)]">Role-Based Dashboard</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Granular permissions for admins and full governance for super admins.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
