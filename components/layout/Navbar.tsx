'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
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

  const links = useMemo(
    () => [
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/books', label: 'Books' },
      { href: '/blog', label: 'Blog' },
      { href: '/news', label: 'News' },
      { href: '/contact', label: 'Contact' },
    ],
    [],
  )

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const accountHref =
    user?.role === 'SUPER_ADMIN'
      ? '/dashboard/super-admin'
      : isAdminRole(user?.role ?? '')
        ? '/dashboard/admin'
        : '/dashboard/user'

  const accountLabel =
    user?.role === 'SUPER_ADMIN'
      ? 'Super Admin'
      : isAdminRole(user?.role ?? '')
        ? 'Admin Dashboard'
        : 'Your Account'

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
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--surface)] text-[var(--fg)]">
      <div className="page-shell flex items-center justify-between gap-3 py-3 md:py-4">
        <Link href="/" className="group flex items-center gap-2 rounded-full px-1 py-1">
          <Image src="/assets/logo.png" alt="Book Platform logo" width={36} height={36} className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-sm transition group-hover:rotate-3" />
          <span className="font-[var(--font-heading)] text-xl font-semibold tracking-tight text-[var(--accent)]">Book Platform</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                isActive(link.href)
                  ? 'bg-[rgba(74,49,36,0.12)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:bg-[rgba(74,49,36,0.08)] hover:text-[var(--accent)]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {user ? (
            <>
              <Link href={accountHref} className="rounded-full border border-[var(--line-strong)] bg-transparent px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
                {accountLabel}
              </Link>
              <button type="button" onClick={onLogout} disabled={loggingOut} className="rounded-full border border-[var(--line-strong)] bg-transparent px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)] disabled:opacity-60">
                {loggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full border border-[var(--line-strong)] px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
                Login
              </Link>
              <Link href="/register" className="rounded-full border border-[var(--line-strong)] bg-transparent px-4 py-2 text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg border border-[var(--line-strong)] bg-transparent px-3 py-2 text-sm font-semibold text-[var(--accent)] md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {menuOpen ? (
        <div className="page-shell grid gap-2 border-t border-[var(--line)] bg-[var(--surface)] pb-4 pt-3 md:hidden">
          <nav className="grid gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${
                  isActive(link.href)
                    ? 'bg-[rgba(74,49,36,0.12)] text-[var(--accent)]'
                    : 'bg-[var(--surface-muted)] text-[var(--text-muted)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="grid gap-2 pt-1">
            {user ? (
              <>
                <Link href={accountHref} className="rounded-xl border border-[var(--line-strong)] bg-transparent px-3 py-2 text-center text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
                  {accountLabel}
                </Link>
                <button type="button" onClick={onLogout} disabled={loggingOut} className="rounded-xl border border-[var(--line-strong)] px-3 py-2 text-center text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)] disabled:opacity-60">
                  {loggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-xl border border-[var(--line-strong)] px-3 py-2 text-center text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
                  Login
                </Link>
                <Link href="/register" className="rounded-xl border border-[var(--line-strong)] bg-transparent px-3 py-2 text-center text-sm font-semibold text-[var(--accent)] transition hover:bg-[rgba(74,49,36,0.08)] active:bg-[rgba(74,49,36,0.14)]">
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
