import RegisterForm from '@/components/forms/RegisterForm'

export default function RegisterPage() {
  return (
    <main className="page-shell py-12">
      <section className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_1.1fr]">
        <article className="surface rounded-3xl p-7 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Get Started</p>
          <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold">Create your Book Platform account</h1>
          <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">
            Join to unlock protected content, save favorites, submit reviews, and personalize your reading journey.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[var(--text-muted)]">
            <li>• Read full details for books, blog, and news</li>
            <li>• Build your own favorites collection</li>
            <li>• Participate with ratings and comments</li>
          </ul>
        </article>
        <RegisterForm />
      </section>
    </main>
  )
}
