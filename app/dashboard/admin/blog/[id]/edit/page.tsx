'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import DashboardHeader from '@/components/layout/DashboardHeader'
import BlogForm from '@/components/blog/BlogForm'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

interface BlogDetailsApiResponse {
  success: boolean
  data?: { blog: Blog }
  message?: string
}

async function parseBlogDetailsResponse(response: Response): Promise<BlogDetailsApiResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const raw = await response.text()
    if (raw.trimStart().startsWith('<!DOCTYPE')) {
      throw new Error('Received HTML instead of API JSON. Verify /api/blog route and auth/redirects.')
    }
    throw new Error('Server returned an invalid response format.')
  }

  return (await response.json()) as BlogDetailsApiResponse
}

export default function EditBlogPage() {
  const params = useParams<{ id: string }>()
  const [blog, setBlog] = useState<Blog | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!params?.id) return

    fetch(`/api/blog/${params.id}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = await parseBlogDetailsResponse(response)
        if (!response.ok || !payload.success || !payload.data?.blog) {
          throw new Error(payload.message || 'Could not load blog')
        }
        setBlog(payload.data.blog)
      })
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false))
  }, [params?.id])

  return (
    <main className="space-y-4">
      <DashboardHeader title="Edit Blog" subtitle="Update blog content and save changes." />
      {loading ? <Loader label="Loading blog..." /> : null}
      {!loading && error ? <EmptyState title="Failed to load blog" description={error} /> : null}
      {!loading && !error && blog ? (
        <BlogForm
          initial={blog}
          submitLabel="Update Blog"
          apiUrl={`/api/blog/${blog.id}`}
          method="PUT"
          successMessage="Blog updated successfully"
          redirectPath="/dashboard/admin/blog"
        />
      ) : null}
    </main>
  )
}
