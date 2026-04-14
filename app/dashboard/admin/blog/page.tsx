'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import DashboardHeader from '@/components/layout/DashboardHeader'
import EmptyState from '@/components/ui/EmptyState'
import Loader from '@/components/ui/Loader'

interface Blog {
  id: string
  title: string
  slug: string
}

interface BlogsResponse {
  success: boolean
  message?: string
  data?: { items?: Blog[] }
}

async function parseBlogsResponse(response: Response): Promise<BlogsResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const raw = await response.text()
    if (raw.trimStart().startsWith('<!DOCTYPE')) {
      throw new Error('Received HTML instead of API JSON. Verify /api/blog route and auth/redirects.')
    }
    throw new Error('Server returned an invalid response format.')
  }

  return (await response.json()) as BlogsResponse
}

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [status, setStatus] = useState('')

  function loadBlogs() {
    fetch('/api/blog', { cache: 'no-store' })
      .then(parseBlogsResponse)
      .then((payload) => {
        if (payload.success && payload.data?.items) setBlogs(payload.data.items)
        else setStatus(payload.message || 'Unable to load blog posts.')
      })
      .catch((error) => setStatus((error as Error).message || 'Unable to load blog posts.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadBlogs()
  }, [])

  async function onDelete(blogId: string) {
    const confirmed = window.confirm('Delete this blog post? This action cannot be undone.')
    if (!confirmed) return

    setDeletingId(blogId)
    setStatus('')
    try {
      const response = await fetch(`/api/blog/${blogId}`, { method: 'DELETE' })
      const payload = await parseBlogsResponse(response)
      if (!response.ok) throw new Error(payload.message || 'Failed to delete blog')

      setBlogs((prev) => prev.filter((blog) => blog.id !== blogId))
      setStatus('Blog deleted successfully.')
    } catch (error) {
      setStatus((error as Error).message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="space-y-4">
      <DashboardHeader title="Manage Blog" subtitle="Publish and review blog articles from one place." />

      <div>
        <Link href="/dashboard/admin/blog/create" className="btn-primary inline-flex">
          + Add New Blog
        </Link>
      </div>

      {loading ? <Loader label="Loading blog posts..." /> : null}

      {!loading && blogs.length === 0 ? <EmptyState title="No Blog Posts Yet" description="Create your first blog post from the button above." /> : null}

      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}

      {blogs.map((blog) => (
        <article key={blog.id} className="surface flex flex-wrap items-start justify-between gap-3 rounded-2xl p-4">
          <div>
            <p className="font-semibold text-[var(--accent)]">{blog.title}</p>
            <p className="text-sm text-[var(--text-muted)]">Slug: {blog.slug}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={`/dashboard/admin/blog/${blog.id}/edit`} className="btn-secondary px-3 py-1.5 text-xs">
              Edit
            </Link>
            <button type="button" disabled={deletingId === blog.id} onClick={() => onDelete(blog.id)} className="btn-danger px-3 py-1.5 text-xs disabled:opacity-70">
              {deletingId === blog.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </article>
      ))}
    </main>
  )
}
