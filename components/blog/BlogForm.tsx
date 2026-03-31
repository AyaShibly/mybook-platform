'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface BlogFormProps {
  initial?: {
    title?: string
    slug?: string
    excerpt?: string
    content?: string
    image?: string
  }
  submitLabel?: string
  apiUrl?: string
  method?: 'POST' | 'PUT'
  successMessage?: string
  redirectPath?: string
}

export default function BlogForm({
  initial,
  submitLabel = 'Save Blog',
  apiUrl = '/api/blog',
  method = 'POST',
  successMessage = 'Blog created successfully',
  redirectPath = '/dashboard/admin/blog',
}: BlogFormProps) {
  const router = useRouter()
  const [title, setTitle] = useState(initial?.title ?? '')
  const [slug, setSlug] = useState(initial?.slug ?? '')
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [image, setImage] = useState(initial?.image ?? '')
  const [status, setStatus] = useState('')
  const [isError, setIsError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('')
    setIsError(false)
    setSubmitting(true)

    try {
      const response = await fetch(apiUrl, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, excerpt, content, image }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to save blog')

      setStatus(successMessage)
      setIsError(false)
      router.refresh()
      setTimeout(() => router.push(redirectPath), 800)
    } catch (error) {
      setStatus((error as Error).message)
      setIsError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-4 rounded-2xl p-5">
      <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Blog Details</h2>

      <div className="space-y-1.5">
        <label htmlFor="blog-title" className="text-sm font-semibold text-[var(--text-muted)]">Title</label>
        <input id="blog-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-slug" className="text-sm font-semibold text-[var(--text-muted)]">Slug (optional)</label>
        <input id="blog-slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="my-blog-title" className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-image" className="text-sm font-semibold text-[var(--text-muted)]">Image URL</label>
        <input id="blog-image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-excerpt" className="text-sm font-semibold text-[var(--text-muted)]">Excerpt</label>
        <textarea id="blog-excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={3} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-content" className="text-sm font-semibold text-[var(--text-muted)]">Content</label>
        <textarea id="blog-content" value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <button disabled={submitting} className="rounded-xl bg-[var(--accent)] px-4 py-2 font-semibold text-white hover:bg-[#173246] disabled:opacity-70">
        {submitting ? 'Saving...' : submitLabel}
      </button>

      {status ? <p className={`text-sm ${isError ? 'text-red-700' : 'text-green-700'}`}>{status}</p> : null}
    </form>
  )
}
