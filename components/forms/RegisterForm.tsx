'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { AUTH_USER_QUERY_KEY } from '@/hooks/useAuth'

export default function RegisterForm() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name, email, password }),
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(payload.message || 'Register failed')
      }

      queryClient.setQueryData(AUTH_USER_QUERY_KEY, payload.data?.user ?? null)
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY })

      router.push('/')
      router.refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-5 rounded-3xl p-7 md:p-8">
      <h2 className="font-[var(--font-heading)] text-3xl font-semibold text-[var(--accent)]">Create Account</h2>

      <div className="space-y-1.5">
        <label htmlFor="register-name" className="text-sm font-semibold text-[var(--text-muted)]">Full Name</label>
        <input
          id="register-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="register-email" className="text-sm font-semibold text-[var(--text-muted)]">Email</label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="register-password" className="text-sm font-semibold text-[var(--text-muted)]">Password</label>
        <input
          id="register-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a secure password"
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="min-h-5">
        {error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-[var(--text-muted)]">Your account will be ready immediately after registration.</p>}
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-[var(--brand)] px-4 py-2.5 font-semibold text-white transition hover:bg-[#3a5068] active:bg-[#48627e] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Creating account...' : 'Register'}
      </button>
    </form>
  )
}
