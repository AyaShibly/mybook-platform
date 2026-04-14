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
      <h3 className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">Edit {page} page content</h3>

      <div className="space-y-1.5">
        <label htmlFor={`title-${page}`} className="form-label">
          Title
        </label>
        <input id={`title-${page}`} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Section title" className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`content-${page}`} className="form-label">
          Content
        </label>
        <textarea id={`content-${page}`} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write page content" rows={6} className="form-textarea" required />
      </div>

      <button className="btn-primary">Save</button>

      {status ? <p className={`text-sm ${isSuccess ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>{status}</p> : null}
    </form>
  )
}
