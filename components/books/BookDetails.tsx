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
      <section className="surface grid gap-6 rounded-3xl p-6 lg:grid-cols-[320px_1fr]">
        <div className="lg:col-span-2">
          <Link href="/books" className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] hover:bg-[var(--surface-muted)]">
            Back to Books
          </Link>
        </div>
        <img
          src={book.image || '/images/placeholder-book.jpg'}
          alt={book.title}
          className="h-80 w-full rounded-2xl object-cover"
        />
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{book.category}</p>
          <h1 className="font-[var(--font-heading)] text-4xl font-semibold">{book.title}</h1>
          <p className="text-[var(--text-muted)]">By {book.author}</p>
          <p className="leading-7 text-[var(--text-muted)]">{book.description}</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-[var(--font-heading)] text-3xl font-semibold">Related Books</h2>
        {relatedBooks.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">No related books yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedBooks.map((related) => (
              <BookCard key={related.id} book={related} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
