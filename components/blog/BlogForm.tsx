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

interface BlogMutationResponse {
  message?: string
}

async function parseBlogMutationResponse(response: Response): Promise<BlogMutationResponse> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    const raw = await response.text()
    if (raw.trimStart().startsWith('<!DOCTYPE')) {
      throw new Error('Received HTML instead of API JSON. Verify /api/blog route and auth/redirects.')
    }
    throw new Error('Server returned an invalid response format.')
  }

  return (await response.json()) as BlogMutationResponse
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
      const payload = await parseBlogMutationResponse(response)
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
      <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">Blog Details</h2>

      <div className="space-y-1.5">
        <label htmlFor="blog-title" className="form-label">Title</label>
        <input id="blog-title" value={title} onChange={(e) => setTitle(e.target.value)} className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-slug" className="form-label">Slug (optional)</label>
        <input id="blog-slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="my-blog-title" className="form-input" />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-image" className="form-label">Image URL</label>
        <input id="blog-image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-excerpt" className="form-label">Excerpt</label>
        <textarea id="blog-excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={3} className="form-textarea" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="blog-content" className="form-label">Content</label>
        <textarea id="blog-content" value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="form-textarea" required />
      </div>

      <button disabled={submitting} className="btn-primary disabled:opacity-70">
        {submitting ? 'Saving...' : submitLabel}
      </button>

      {status ? <p className={`text-sm ${isError ? 'text-[var(--danger)]' : 'text-[var(--success)]'}`}>{status}</p> : null}
    </form>
  )
}
