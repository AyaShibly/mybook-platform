import DashboardHeader from '@/components/layout/DashboardHeader'
import BookForm from '@/components/books/BookForm'

export default function CreateBookPage() {
  return (
    <main className="space-y-4">
      <DashboardHeader title="Create Book" subtitle="Add a new book with title, description, author, category, and image URL." />
      <BookForm submitLabel="Create Book" />
    </main>
  )
}
