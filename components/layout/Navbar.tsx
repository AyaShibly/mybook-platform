'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { isAdminRole } from '@/lib/rbac'
import { AUTH_USER_QUERY_KEY, useAuthUser } from '@/hooks/useAuth'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const queryClient = useQueryClient()
  const { data: user } = useAuthUser()

  const links = [
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/books', label: 'Books' },
    { href: '/blog', label: 'Blog' },
    { href: '/news', label: 'News' },
    { href: '/contact', label: 'Contact' },
  ]

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const accountHref = user?.role === 'SUPER_ADMIN' ? '/dashboard/super-admin' : isAdminRole(user?.role ?? '') ? '/dashboard/admin' : '/dashboard/user'
  const accountLabel = user?.role === 'SUPER_ADMIN' ? 'Super Admin' : isAdminRole(user?.role ?? '') ? 'Admin Dashboard' : 'Your Account'

  async function onLogout() {
    if (loggingOut) return

    setLoggingOut(true)
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
      queryClient.setQueryData(AUTH_USER_QUERY_KEY, null)
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY })
      router.push('/login')
      router.refresh()
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color:rgba(248,246,239,0.9)] backdrop-blur-xl">
      <div className="page-shell flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 rounded-full px-1 py-1">
          <Image
            src="/images/book-platform-mark.svg"
            alt="Book Platform logo"
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-full border border-[var(--line)] bg-[var(--surface)]"
          />
          <span className="font-[var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--accent)]">
            Book Platform
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                isActive(link.href)
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 text-sm md:flex">
          {user ? (
            <>
              <Link
                href={accountHref}
                className="rounded-full bg-[var(--accent)] px-4 py-2 font-semibold text-white transition hover:bg-[#173246] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {accountLabel}
              </Link>
              <button
                type="button"
                onClick={onLogout}
                disabled={loggingOut}
                className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[var(--text-muted)] hover:bg-[var(--surface-muted)] disabled:opacity-60"
              >
                {loggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[var(--text-muted)] hover:bg-[var(--surface-muted)]">
                Login
              </Link>
              <Link href="/register" className="rounded-full bg-[var(--brand)] px-4 py-2 font-semibold text-white hover:bg-[var(--brand-strong)]">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm md:hidden"
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      {menuOpen ? (
        <div className="page-shell space-y-2 border-t border-[var(--line)] bg-[var(--paper)] py-3 md:hidden">
          <nav className="grid gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm ${
                  isActive(link.href)
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="grid gap-2 pt-1">
            {user ? (
              <>
                <Link href={accountHref} className="rounded-lg bg-[var(--accent)] px-3 py-2 text-center text-sm font-semibold text-white">
                  {accountLabel}
                </Link>
                <button
                  type="button"
                  onClick={onLogout}
                  disabled={loggingOut}
                  className="rounded-lg border border-[var(--line)] px-3 py-2 text-center text-sm text-[var(--text-muted)] disabled:opacity-60"
                >
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-lg border border-[var(--line)] px-3 py-2 text-center text-sm">
                  Login
                </Link>
                <Link href="/register" className="rounded-lg bg-[var(--brand)] px-3 py-2 text-center text-sm font-semibold text-white">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
