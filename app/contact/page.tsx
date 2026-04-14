import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
  return (
    <main className="page-shell py-10">
      <section className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <article className="surface rounded-3xl p-7 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Contact</p>
          <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)] md:text-5xl">Let's talk about books</h1>
          <p className="mt-4 text-[var(--text-muted)]">
            Send your question, suggestion, or partnership request. Your message is securely stored and visible in the admin dashboard.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <article className="surface-muted rounded-xl p-3">
              <p className="form-label">Response Time</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">Usually within 24-48 hours</p>
            </article>
            <article className="surface-muted rounded-xl p-3">
              <p className="form-label">Audience</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">Readers, authors, and partners</p>
            </article>
          </div>
        </article>
        <ContactForm />
      </section>
    </main>
  )
}
