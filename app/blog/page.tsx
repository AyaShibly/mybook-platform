'use client'

import { useEffect, useState } from 'react'
import SearchBar from '@/components/forms/SearchBar'
import BlogList from '@/components/blog/BlogList'
import Loader from '@/components/ui/Loader'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

interface BlogApiResponse {
  success: boolean
  data?: {
    items: Blog[]
  }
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
      .then((res) => res.json())
      .then((payload: BlogApiResponse) => {
        if (payload.success && payload.data?.items) {
          setBlogs(payload.data.items)
        } else {
          setError('Unable to load blog posts.')
        }
      })
      .catch(() => setError('Unable to load blog posts.'))
      .finally(() => setLoading(false))
  }, [search])

  return (
    <main className="page-shell space-y-6 py-10">
      <section className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Blog</p>
        <h1 className="font-[var(--font-heading)] text-4xl font-semibold">Reading Insights</h1>
      </section>
      <SearchBar value={search} onChange={setSearch} placeholder="Search blog posts" />
      {loading ? <Loader label="Loading blog posts..." /> : null}
      {error ? <EmptyState title="Could Not Load Blog" description={error} /> : null}
      {!loading && !error ? <BlogList blogs={blogs} /> : null}
    </main>
  )
}
