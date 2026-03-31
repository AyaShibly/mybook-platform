import Link from 'next/link'
import type { Book } from '@/types/book'

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <article className="surface rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <img
        src={book.image || '/images/placeholder-book.jpg'}
        alt={book.title}
        className="h-56 w-full rounded-xl object-cover"
      />
      <div className="mt-3 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{book.category}</p>
        <h3 className="line-clamp-2 font-[var(--font-heading)] text-2xl font-semibold leading-tight">{book.title}</h3>
        <p className="text-sm text-[var(--text-muted)]">By {book.author}</p>
        <p className="line-clamp-3 text-sm text-[var(--text-muted)]">{book.description}</p>
      </div>
      <Link
        href={`/books/${book.id}`}
        className="mt-4 inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]"
      >
        View Details
      </Link>
    </article>
  )
}
