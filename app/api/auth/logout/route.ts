import { ok } from '@/lib/api-response'
import { AUTH_COOKIE_NAME } from '@/lib/constants'

export async function POST() {
  const response = ok('Logout successful', { loggedOut: true })

  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  })

  return response
}
