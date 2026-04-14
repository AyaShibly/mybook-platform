import Link from 'next/link'
import BookCard from '@/components/books/BookCard'
import type { Book } from '@/types/book'

interface BookDetailsProps {
  book: Book
  relatedBooks: Book[]
}

export default function BookDetails({ book, relatedBooks }: BookDetailsProps) {
  return (
    <div className="space-y-8">
      <section className="surface grid gap-6 rounded-3xl p-6 lg:grid-cols-[340px_1fr] lg:p-8">
        <div className="lg:col-span-2">
          <Link href="/books" className="btn-secondary inline-flex text-xs uppercase tracking-[0.08em]">
            Back to Books
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]">
          <img src={book.image || '/images/placeholder-book.jpg'} alt={book.title} className="h-80 w-full object-cover" />
        </div>
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{book.category}</p>
          <h1 className="font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)]">{book.title}</h1>
          <p className="text-[var(--text-muted)]">By {book.author}</p>
          <p className="leading-7 text-[var(--text-muted)]">{book.description}</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-heading)] text-3xl font-semibold text-[var(--accent)]">Related Books</h2>
        {relatedBooks.length === 0 ? <p className="text-sm text-[var(--text-muted)]">No related books yet.</p> : null}
        {relatedBooks.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedBooks.map((related) => (
              <BookCard key={related.id} book={related} />
            ))}
          </div>
        ) : null}
      </section>
    </div>
  )
}
