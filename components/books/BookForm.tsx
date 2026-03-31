'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface BookFormProps {
  initial?: {
    title?: string
    description?: string
    author?: string
    image?: string
    category?: string
  }
  submitLabel?: string
  apiUrl?: string
  method?: 'POST' | 'PUT'
  successMessage?: string
  redirectPath?: string
}

export default function BookForm({
  initial,
  submitLabel = 'Save Book',
  apiUrl = '/api/books',
  method = 'POST',
  successMessage = 'Book created successfully',
  redirectPath = '/dashboard/admin/books',
}: BookFormProps) {
  const router = useRouter()
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [author, setAuthor] = useState(initial?.author ?? '')
  const [image, setImage] = useState(initial?.image ?? '')
  const [category, setCategory] = useState(initial?.category ?? '')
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
        body: JSON.stringify({ title, description, author, image, category }),
      })

      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to save book')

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
      <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Book Details</h2>

      <div className="space-y-1.5">
        <label htmlFor="book-title" className="text-sm font-semibold text-[var(--text-muted)]">Title</label>
        <input id="book-title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="book-author" className="text-sm font-semibold text-[var(--text-muted)]">Author</label>
        <input id="book-author" value={author} onChange={(e) => setAuthor(e.target.value)} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="book-category" className="text-sm font-semibold text-[var(--text-muted)]">Category</label>
        <input id="book-category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="book-image" className="text-sm font-semibold text-[var(--text-muted)]">Image URL</label>
        <input id="book-image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="book-description" className="text-sm font-semibold text-[var(--text-muted)]">Description</label>
        <textarea id="book-description" value={description} onChange={(e) => setDescription(e.target.value)} rows={5} className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]" required />
      </div>

      <button disabled={submitting} className="rounded-xl bg-[var(--accent)] px-4 py-2 font-semibold text-white hover:bg-[#173246] disabled:opacity-70">
        {submitting ? 'Saving...' : submitLabel}
      </button>

      {status ? <p className={`text-sm ${isError ? 'text-red-700' : 'text-green-700'}`}>{status}</p> : null}
    </form>
  )
}
