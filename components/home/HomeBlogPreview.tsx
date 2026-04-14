'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { Blog } from '@/types/blog'

interface BlogResponse {
  success: boolean
  message?: string
  data?: {
    items: Blog[]
  }
}

async function parseBlogResponse(response: Response): Promise<BlogResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    return { success: false, message: 'Invalid response format from server.' }
  }

  return (await response.json()) as BlogResponse
}

export default function HomeBlogPreview() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/blog?page=1&limit=3', { cache: 'no-store' })
      .then(parseBlogResponse)
      .then((payload: BlogResponse) => {
        if (payload?.success && payload.data?.items) setBlogs(payload.data.items)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="surface rounded-3xl p-6 md:p-7">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Editorial</p>
          <h2 className="font-[var(--font-heading)] text-3xl text-[var(--accent)]">From The Blog</h2>
        </div>
        <Link href="/blog" className="btn-secondary">
          See all
        </Link>
      </div>

      {loading ? <p className="text-sm text-[var(--text-muted)]">Loading blog posts...</p> : null}
      {!loading && blogs.length === 0 ? <p className="text-sm text-[var(--text-muted)]">No blog posts published yet.</p> : null}

      <div className="space-y-3">
        {blogs.map((blog) => (
          <Link
            key={blog.id}
            href={`/blog/${blog.slug}`}
            className="grid gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 transition hover:bg-[var(--surface)] sm:grid-cols-[120px_1fr]"
          >
            <img src={blog.image || '/images/placeholder-book.jpg'} alt={blog.title} className="h-24 w-full rounded-lg object-cover sm:h-full" />
            <div>
              <h3 className="line-clamp-2 font-[var(--font-heading)] text-2xl font-semibold leading-tight">{blog.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-[var(--text-muted)]">{blog.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
