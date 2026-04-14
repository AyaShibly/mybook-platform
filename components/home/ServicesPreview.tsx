import Link from 'next/link'

const SERVICES = [
  {
    title: 'Curated Discovery',
    description: 'Search and filter books with clean metadata and focused category browsing.',
  },
  {
    title: 'Reader Community',
    description: 'Add favorites, submit reviews, and track books you want to read next.',
  },
  {
    title: 'Editorial Content',
    description: 'Follow blog insights and publishing news in a reliable and organized format.',
  },
]

export default function ServicesPreview() {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">What You Get</p>
          <h2 className="font-[var(--font-heading)] text-3xl text-[var(--accent)] md:text-4xl">Platform Services</h2>
        </div>
        <Link href="/services" className="btn-secondary">
          Learn more
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SERVICES.map((service, index) => (
          <article
            key={service.title}
            className="surface animate-enter-up rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_32px_rgba(16,20,30,0.12)]"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <h3 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
