import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
  return (
    <main className="page-shell py-10">
      <section className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <article className="surface rounded-3xl p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Contact</p>
          <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold">Let's talk about books</h1>
          <p className="mt-4 text-[var(--text-muted)]">
            Send your question, suggestion, or partnership request. Your message is securely stored and visible in the admin dashboard.
          </p>
        </article>
        <ContactForm />
      </section>
    </main>
  )
}
