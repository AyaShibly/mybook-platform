import Link from 'next/link'
import type { Book } from '@/types/book'

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <article className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_10px_20px_rgba(24,27,35,0.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(24,27,35,0.11)]">
      <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-muted)]">
        <img src={book.image || '/images/placeholder-book.jpg'} alt={book.title} className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">{book.category}</p>
        <h3 className="line-clamp-2 font-[var(--font-heading)] text-2xl font-semibold leading-tight text-[var(--accent)]">{book.title}</h3>
        <p className="text-sm text-[var(--text-muted)]">By {book.author}</p>
        <p className="line-clamp-3 text-sm text-[var(--text-muted)]">{book.description}</p>
      </div>
      <Link href={`/books/${book.id}`} className="btn-primary mt-4 inline-flex">
        View Details
      </Link>
    </article>
  )
}
