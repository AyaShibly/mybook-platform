'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.message || 'Failed to send message')

      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setStatus('Message sent successfully.')
    } catch (err) {
      setStatus((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-4 rounded-3xl p-7">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Message"
        rows={5}
        className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
        required
      />
      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
      <button
        disabled={loading}
        className="rounded-xl bg-[var(--accent)] px-5 py-2.5 font-semibold text-white transition hover:bg-[#173246] disabled:opacity-70"
      >
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
