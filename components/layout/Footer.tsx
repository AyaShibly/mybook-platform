import Image from 'next/image'
import Link from 'next/link'

const footerLinks = [
  { href: '/books', label: 'Books' },
  { href: '/blog', label: 'Blog' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

const accountLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/login', label: 'Login' },
  { href: '/register', label: 'Register' },
]

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-[var(--line)] bg-[var(--surface)] text-[var(--fg)]">
      <div className="page-shell grid gap-9 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/assets/logo.png" alt="Book Platform logo" width={34} height={34} className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1" />
            <p className="font-[var(--font-heading)] text-lg font-semibold text-[var(--accent)]">Book Platform</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
            A polished reading platform for discovery, editorial content, and role-based collaboration across public and internal workflows.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">Explore</p>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-muted)]">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-[var(--accent)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">Platform</p>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-muted)]">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-[var(--accent)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">Member Access</p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
            Readers can save favorites, submit reviews, and access role-specific dashboards for content and permissions management.
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--line)] py-3 text-center text-xs text-[var(--text-muted)]">Book Platform | Built for modern reading teams</div>
    </footer>
  )
}
