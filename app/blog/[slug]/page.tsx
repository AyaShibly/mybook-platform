'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import BlogDetails from '@/components/blog/BlogDetails'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

interface BlogResponse {
  success: boolean
  message?: string
  data?: Blog
}

async function parseBlogResponse(response: Response): Promise<BlogResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const raw = await response.text()
    if (raw.trimStart().startsWith('<!DOCTYPE')) {
      throw new Error('Received HTML instead of API JSON. Verify /api/blog route and auth/redirects.')
    }
    throw new Error('Server returned an invalid response format.')
  }

  return (await response.json()) as BlogResponse
}

export default function BlogDetailsPage() {
  const params = useParams<{ slug: string }>()
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!params?.slug) return

    setLoading(true)
    setError('')
    fetch(`/api/blog?slug=${params.slug}`, { cache: 'no-store' })
      .then(parseBlogResponse)
      .then((payload) => {
        if (payload.success && payload.data) setBlog(payload.data)
        else setError(payload.message || 'Blog article not found.')
      })
      .catch((error) => setError((error as Error).message || 'Failed to load this blog article.'))
      .finally(() => setLoading(false))
  }, [params?.slug])

  if (loading) {
    return <main className="page-shell max-w-5xl py-10"><Loader label="Loading blog article..." /></main>
  }

  if (error || !blog) {
    return (
      <main className="page-shell max-w-5xl py-10">
        <EmptyState title="Article Unavailable" description={error || 'This blog article could not be found.'} />
      </main>
    )
  }

  return (
    <main className="page-shell max-w-5xl py-10">
      <BlogDetails blog={blog} />
    </main>
  )
}
