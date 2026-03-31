'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import NewsDetails from '@/components/news/NewsDetails'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { News } from '@/types/news'

interface NewsDetailsResponse {
  success: boolean
  data?: {
    news: News
  }
}

export default function NewsDetailsPage() {
  const params = useParams<{ id: string }>()
  const [news, setNews] = useState<News | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!params?.id) return

    setLoading(true)
    setError('')
    fetch(`/api/news/${params.id}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((payload: NewsDetailsResponse) => {
        if (payload.success && payload.data?.news) setNews(payload.data.news)
        else setError('News article not found.')
      })
      .catch(() => setError('Failed to load this news article.'))
      .finally(() => setLoading(false))
  }, [params?.id])

  if (loading) {
    return <main className="page-shell max-w-5xl py-10"><Loader label="Loading news article..." /></main>
  }

  if (error || !news) {
    return (
      <main className="page-shell max-w-5xl py-10">
        <EmptyState title="News Unavailable" description={error || 'This news article could not be found.'} />
      </main>
    )
  }

  return (
    <main className="page-shell max-w-5xl py-10">
      <NewsDetails news={news} />
    </main>
  )
}
