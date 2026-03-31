'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import BookDetails from '@/components/books/BookDetails'
import FavoriteButton from '@/components/books/FavoriteButton'
import InterestForm from '@/components/books/InterestForm'
import ReviewForm from '@/components/books/ReviewForm'
import ReviewList from '@/components/books/ReviewList'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Book, BookDetailsResult } from '@/types/book'
import type { Review } from '@/types/review'

interface BookDetailsApiResponse {
  success: boolean
  data?: BookDetailsResult
  message?: string
}

interface ReviewsApiResponse {
  success: boolean
  data?: { reviews: Review[] }
}

export default function BookDetailsPage() {
  const params = useParams<{ id: string }>()
  const [book, setBook] = useState<Book | null>(null)
  const [relatedBooks, setRelatedBooks] = useState<Book[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [reviewsError, setReviewsError] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadReviews(bookId: string) {
    setReviewsError('')
    try {
      const response = await fetch(`/api/reviews?bookId=${bookId}`, { cache: 'no-store' })
      const payload = (await response.json()) as ReviewsApiResponse
      if (response.ok && payload.success && payload.data?.reviews) {
        setReviews(payload.data.reviews)
      } else {
        setReviewsError('Could not load reviews for this book.')
      }
    } catch {
      setReviewsError('Could not load reviews for this book.')
    }
  }

  useEffect(() => {
    if (!params?.id) return

    const controller = new AbortController()

    async function loadDetails() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`/api/books/${params.id}`, {
          signal: controller.signal,
          cache: 'no-store',
        })

        const payload = (await response.json()) as BookDetailsApiResponse
        if (!response.ok || !payload.success || !payload.data) {
          throw new Error(payload.message ?? 'Failed to fetch book details')
        }

        setBook(payload.data.book)
        setRelatedBooks(payload.data.relatedBooks)
        await loadReviews(params.id)
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        setError('Could not load book details')
      } finally {
        setLoading(false)
      }
    }

    loadDetails()
    return () => controller.abort()
  }, [params?.id])

  if (loading) {
    return <main className="page-shell py-10"><Loader label="Loading book details..." /></main>
  }

  if (error || !book) {
    return (
      <main className="page-shell py-10">
        <EmptyState title="Book Not Available" description={error || 'This book could not be found.'} />
      </main>
    )
  }

  return (
    <main className="page-shell space-y-8 py-10">
      <BookDetails book={book} relatedBooks={relatedBooks} />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <FavoriteButton bookId={book.id} />
          <InterestForm bookId={book.id} />
        </div>
        <ReviewForm bookId={book.id} onSuccess={() => loadReviews(book.id)} />
      </section>

      <section className="space-y-3">
        <h2 className="font-[var(--font-heading)] text-3xl font-semibold">Reviews</h2>
        {reviewsError ? <p className="text-sm text-red-700">{reviewsError}</p> : null}
        <ReviewList reviews={reviews} />
      </section>
    </main>
  )
}
