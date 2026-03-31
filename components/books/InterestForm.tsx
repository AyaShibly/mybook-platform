'use client'

import { useState } from 'react'

export default function InterestForm({ bookId }: { bookId: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('')

    try {
      const response = await fetch('/api/interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, bookId }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to submit interest')

      setName('')
      setEmail('')
      setMessage('')
      setStatus('Interest submitted successfully')
    } catch (err) {
      setStatus((err as Error).message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-3 rounded-2xl p-4">
      <h3 className="font-[var(--font-heading)] text-xl font-semibold text-[var(--accent)]">Interested in this book?</h3>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Message (optional)"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 outline-none transition focus:border-[var(--accent)]"
        rows={3}
      />
      <button className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-strong)]">
        Submit Interest
      </button>
      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
    </form>
  )
}
