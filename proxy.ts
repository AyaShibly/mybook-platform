import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { AUTH_COOKIE_NAME } from '@/lib/constants'

function isProtectedDetailsRoute(pathname: string) {
  if (/^\/books\/[^/]+$/.test(pathname)) return true
  if (/^\/blog\/[^/]+$/.test(pathname)) return true
  if (/^\/news\/[^/]+$/.test(pathname)) return true
  return false
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value
  const isAuthenticated = Boolean(token)

  const isAuthPage = pathname === '/login' || pathname === '/register'
  const isDashboardRoute = pathname.startsWith('/dashboard')
  const isProtectedDetails = isProtectedDetailsRoute(pathname)

  if (!isAuthenticated && (isDashboardRoute || isProtectedDetails)) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('next', `${pathname}${search}`)
    return NextResponse.redirect(loginUrl)
  }

  if (isAuthenticated && isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
