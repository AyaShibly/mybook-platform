'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import DashboardHeader from '@/components/layout/DashboardHeader'
import BookForm from '@/components/books/BookForm'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Book } from '@/types/book'

interface BookDetailsApiResponse {
  success: boolean
  data?: { book: Book }
  message?: string
}

export default function EditBookPage() {
  const params = useParams<{ id: string }>()
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!params?.id) return

    fetch(`/api/books/${params.id}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = (await response.json()) as BookDetailsApiResponse
        if (!response.ok || !payload.success || !payload.data?.book) {
          throw new Error(payload.message || 'Could not load book')
        }
        setBook(payload.data.book)
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false))
  }, [params?.id])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Edit Book" subtitle="Update book details and save changes." />
      {loading ? <Loader label="Loading book..." /> : null}
      {!loading && error ? <EmptyState title="Failed to load book" description={error} /> : null}
      {!loading && !error && book ? (
        <BookForm
          initial={book}
          submitLabel="Update Book"
          apiUrl={`/api/books/${book.id}`}
          method="PUT"
          successMessage="Book updated successfully"
          redirectPath="/dashboard/admin/books"
        />
      ) : null}
    </main>
  )
}
