'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import BlogDetails from '@/components/blog/BlogDetails'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

interface BlogResponse {
  success: boolean
  data?: Blog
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
      .then((res) => res.json())
      .then((payload: BlogResponse) => {
        if (payload.success && payload.data) setBlog(payload.data)
        else setError('Blog article not found.')
      })
      .catch(() => setError('Failed to load this blog article.'))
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
