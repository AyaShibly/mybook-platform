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
      <div className="flex items-center justify-between">
        <h2 className="font-[var(--font-heading)] text-3xl">Platform Services</h2>
        <Link href="/services" className="text-sm font-semibold text-[var(--accent)] hover:underline">Learn more</Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => (
          <article key={service.title} className="surface rounded-2xl p-5">
            <h3 className="font-[var(--font-heading)] text-2xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
