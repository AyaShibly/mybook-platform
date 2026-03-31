'use client'

import { useState } from 'react'

export default function PageContentForm({ page }: { page: string }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('')

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('')

    try {
      const response = await fetch('/api/page-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, title, content }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to save')
      setStatus('Saved successfully')
    } catch (err) {
      setStatus((err as Error).message)
    }
  }

  const isSuccess = status.toLowerCase().includes('saved')

  return (
    <form onSubmit={onSubmit} className="surface space-y-4 rounded-2xl p-5">
      <h3 className="font-[var(--font-heading)] text-2xl font-semibold">Edit {page} page content</h3>

      <div className="space-y-1.5">
        <label htmlFor={`title-${page}`} className="text-sm font-semibold text-[var(--text-muted)]">Title</label>
        <input
          id={`title-${page}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Section title"
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`content-${page}`} className="text-sm font-semibold text-[var(--text-muted)]">Content</label>
        <textarea
          id={`content-${page}`}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write page content"
          rows={6}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none focus:border-[var(--accent)]"
          required
        />
      </div>

      <button className="rounded-xl bg-[var(--accent)] px-4 py-2 font-semibold text-white hover:bg-[#173246]">Save</button>

      {status ? (
        <p className={`text-sm ${isSuccess ? 'text-green-700' : 'text-red-700'}`}>{status}</p>
      ) : null}
    </form>
  )
}
