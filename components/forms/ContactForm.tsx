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
    <form onSubmit={onSubmit} className="surface space-y-4 rounded-3xl p-7 md:p-8">
      <div className="space-y-1.5">
        <label htmlFor="contact-name" className="form-label">Name</label>
        <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-email" className="form-label">Email</label>
        <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="form-label">Subject</label>
        <input id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="form-input" required />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="form-label">Message</label>
        <textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" rows={5} className="form-textarea" required />
      </div>

      {status ? <p className="text-sm text-[var(--text-muted)]">{status}</p> : null}
      <button disabled={loading} className="btn-primary disabled:opacity-70">
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
