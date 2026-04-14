'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { AUTH_USER_QUERY_KEY } from '@/hooks/useAuth'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const queryClient = useQueryClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const payload = await response.json()
      if (!response.ok) {
        throw new Error(payload.message || 'Login failed')
      }

      queryClient.setQueryData(AUTH_USER_QUERY_KEY, payload.data?.user ?? null)
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY })

      const next = searchParams.get('next') || '/'
      router.push(next)
      router.refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface space-y-5 rounded-3xl p-7 md:p-8">
      <h2 className="font-[var(--font-heading)] text-3xl font-semibold text-[var(--accent)]">Login</h2>

      <div className="space-y-1.5">
        <label htmlFor="login-email" className="text-sm font-semibold text-[var(--text-muted)]">Email</label>
        <input
          id="login-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="login-password" className="text-sm font-semibold text-[var(--text-muted)]">Password</label>
        <input
          id="login-password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 outline-none transition focus:border-[var(--accent)]"
          required
        />
      </div>

      <div className="min-h-5">
        {error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-[var(--text-muted)]">Enter your account credentials to continue.</p>}
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-white transition hover:bg-[#1b354c] active:bg-[#24425d] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  )
}
