import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="page-shell grid gap-8 py-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Image
              src="/images/book-platform-mark.svg"
              alt="Book Platform logo"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full border border-[var(--line)]"
            />
            <p className="font-[var(--font-heading)] text-lg font-semibold text-[var(--accent)]">Book Platform</p>
          </div>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            A clean and focused place to discover books, follow editorial insights, and stay updated with curated publishing news.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">Explore</p>
          <ul className="mt-2 space-y-1 text-sm text-[var(--text-muted)]">
            <li><Link href="/books" className="hover:text-[var(--accent)]">Books</Link></li>
            <li><Link href="/blog" className="hover:text-[var(--accent)]">Blog</Link></li>
            <li><Link href="/news" className="hover:text-[var(--accent)]">News</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--accent)]">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">Platform</p>
          <ul className="mt-2 space-y-1 text-sm text-[var(--text-muted)]">
            <li><Link href="/about" className="hover:text-[var(--accent)]">About</Link></li>
            <li><Link href="/services" className="hover:text-[var(--accent)]">Services</Link></li>
            <li><Link href="/login" className="hover:text-[var(--accent)]">Login</Link></li>
            <li><Link href="/register" className="hover:text-[var(--accent)]">Register</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">For Members</p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Registered readers can access protected details pages, add favorites, and participate with reviews and interest forms.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--line)] py-3 text-center text-xs text-[var(--text-muted)]">
        Book Platform · 
      </div>
    </footer>
  )
}
