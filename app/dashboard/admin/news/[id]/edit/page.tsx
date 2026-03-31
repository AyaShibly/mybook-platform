'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import DashboardHeader from '@/components/layout/DashboardHeader'
import NewsForm from '@/components/news/NewsForm'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { News } from '@/types/news'

interface NewsDetailsApiResponse {
  success: boolean
  data?: { news: News }
  message?: string
}

export default function EditNewsPage() {
  const params = useParams<{ id: string }>()
  const [news, setNews] = useState<News | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!params?.id) return

    fetch(`/api/news/${params.id}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = (await response.json()) as NewsDetailsApiResponse
        if (!response.ok || !payload.success || !payload.data?.news) {
          throw new Error(payload.message || 'Could not load news')
        }
        setNews(payload.data.news)
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false))
  }, [params?.id])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Edit News" subtitle="Update news details and save changes." />
      {loading ? <Loader label="Loading news..." /> : null}
      {!loading && error ? <EmptyState title="Failed to load news" description={error} /> : null}
      {!loading && !error && news ? (
        <NewsForm
          initial={news}
          submitLabel="Update News"
          apiUrl={`/api/news/${news.id}`}
          method="PUT"
          successMessage="News updated successfully"
          redirectPath="/dashboard/admin/news"
        />
      ) : null}
    </main>
  )
}
