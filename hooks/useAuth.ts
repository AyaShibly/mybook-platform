'use client'

import { useQuery } from '@tanstack/react-query'

export const AUTH_USER_QUERY_KEY = ['authUser'] as const

export interface AuthUser {
  id: string
  name: string
  role: string
}

interface MeResponse {
  success: boolean
  data?: {
    user?: AuthUser
  }
  message?: string
}

async function fetchAuthUser(): Promise<AuthUser | null> {
  const response = await fetch('/api/auth/me', {
    cache: 'no-store',
    credentials: 'include',
  })

  if (response.status === 401) return null

  const payload = (await response.json()) as MeResponse
  if (!response.ok) {
    throw new Error(payload.message || 'Failed to load authenticated user')
  }

  return payload.data?.user ?? null
}

export function useAuthUser() {
  return useQuery({
    queryKey: AUTH_USER_QUERY_KEY,
    queryFn: fetchAuthUser,
  })
}
