import BookCard from '@/components/books/BookCard'
import EmptyState from '@/components/ui/EmptyState'
import type { Book } from '@/types/book'

interface BookListProps {
  books: Book[]
}

export default function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return <EmptyState title="No Books Found" description="Try changing your search text or category filter." />
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}
