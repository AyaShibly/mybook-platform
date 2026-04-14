'use client'

import { useEffect, useState } from 'react'
import SearchBar from '@/components/forms/SearchBar'
import BlogList from '@/components/blog/BlogList'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

interface BlogApiResponse {
  success: boolean
  message?: string
  data?: {
    items: Blog[]
  }
}

async function parseBlogResponse(response: Response): Promise<BlogApiResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const raw = await response.text()
    if (raw.trimStart().startsWith('<!DOCTYPE')) {
      throw new Error('Received HTML instead of API JSON. Verify /api/blog route and auth/redirects.')
    }
    throw new Error('Server returned an invalid response format.')
  }

  return (await response.json()) as BlogApiResponse
}

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const query = new URLSearchParams()
    if (search) query.set('search', search)

    setLoading(true)
    setError('')
    fetch(`/api/blog?${query.toString()}`, { cache: 'no-store' })
      .then(parseBlogResponse)
      .then((payload) => {
        if (payload.success && payload.data?.items) {
          setBlogs(payload.data.items)
        } else {
          setError(payload.message || 'Unable to load blog posts.')
        }
      })
      .catch((error) => setError((error as Error).message || 'Unable to load blog posts.'))
      .finally(() => setLoading(false))
  }, [search])

  return (
    <main className="page-shell space-y-6 py-10">
      <section className="surface rounded-3xl p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Blog</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)] md:text-5xl">Reading Insights</h1>
        <p className="mt-3 max-w-2xl text-sm text-[var(--text-muted)]">Explore stories, recommendations, and editorial perspectives from the Book Platform team.</p>
        <div className="mt-5">
          <SearchBar value={search} onChange={setSearch} placeholder="Search blog posts" />
        </div>
      </section>

      {loading ? <Loader label="Loading blog posts..." /> : null}
      {error ? <EmptyState title="Could Not Load Blog" description={error} /> : null}
      {!loading && !error ? <BlogList blogs={blogs} /> : null}
    </main>
  )
}
