'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import type { Book } from '@/types/book'

interface BooksPayload {
  success: boolean
  data?: {
    items: Book[]
  }
}

interface MePayload {
  success: boolean
  data?: {
    user?: {
      name?: string
    }
  }
}

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3 10.5 12 3l9 7.5V21H3z" />
    </svg>
  )
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" />
      <path d="M4 5.5V20" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.8v4.6l3.2 1.8" />
    </svg>
  )
}

function BookmarkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M6 4h12v17l-6-3.5L6 21z" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2h.1a1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9h.1a1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1v.1a1 1 0 0 0 .9.6H20a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6z" />
    </svg>
  )
}

const WEEK = [
  { day: 'Sun', date: 11 },
  { day: 'Mon', date: 12 },
  { day: 'Tue', date: 13, active: true },
  { day: 'Wed', date: 14 },
  { day: 'Thu', date: 15 },
  { day: 'Fri', date: 16 },
  { day: 'Sat', date: 17 },
]

export default function ReadingHome() {
  const [books, setBooks] = useState<Book[]>([])
  const [search, setSearch] = useState('')
  const [readerName, setReaderName] = useState('Reader')

  useEffect(() => {
    fetch('/api/books?page=1&limit=8', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: BooksPayload | null) => {
        if (payload?.success && payload.data?.items) setBooks(payload.data.items)
      })
      .catch(() => undefined)

    fetch('/api/auth/me', { cache: 'no-store', credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: MePayload | null) => {
        const name = payload?.data?.user?.name?.trim()
        if (name) setReaderName(name)
      })
      .catch(() => undefined)
  }, [])

  const filteredBooks = useMemo(() => {
    if (!search.trim()) return books
    const lower = search.toLowerCase()
    return books.filter((book) => {
      const haystack = `${book.title} ${book.author} ${book.category}`.toLowerCase()
      return haystack.includes(lower)
    })
  }, [books, search])

  const featuredBook = filteredBooks[0]
  const popularBooks = filteredBooks.slice(0, 4)

  return (
    <main className="page-shell py-6 md:py-10">
      <section className="reading-shell grid min-h-[780px] overflow-hidden rounded-[28px] border border-[var(--line)] bg-[var(--paper)]">
        <aside className="hidden border-r border-[var(--line)] bg-[#f4f1e9] p-4 md:flex md:w-[86px] md:flex-col md:items-center md:justify-between">
          <div className="space-y-4">
            <button className="rail-icon text-[#26221e]"><BookIcon /></button>
            <Link href="/" className="rail-icon rail-icon-active"><HomeIcon /></Link>
            <Link href="/books" className="rail-icon"><BookIcon /></Link>
            <Link href="/blog" className="rail-icon"><ClockIcon /></Link>
            <Link href="/books/favorites" className="rail-icon"><BookmarkIcon /></Link>
            <Link href="/dashboard" className="rail-icon"><SettingsIcon /></Link>
          </div>
          <button className="rail-icon text-xs">≡</button>
        </aside>

        <div className="grid min-h-full md:grid-cols-[1.6fr_1fr]">
          <section className="p-5 md:p-8">
            <div className="mb-6 flex items-center gap-3 rounded-full border border-[var(--line)] bg-white px-4 py-2.5">
              <span className="text-[var(--text-muted)]">⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search book name, author, edition ..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#99928a]"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-[1fr_320px]">
              <article className="animate-enter-up">
                <h1 className="font-[var(--font-heading)] text-4xl leading-tight md:text-5xl">
                  Happy reading,
                  <br />
                  {readerName}
                </h1>
                <p className="mt-4 max-w-md text-sm leading-6 text-[var(--text-muted)]">
                  Stay focused on your reading journey. Continue your active title, discover new picks, and keep your weekly schedule balanced.
                </p>
                <div className="mt-6 flex gap-3">
                  <Link href={featuredBook ? `/books/${featuredBook.id}` : '/books'} className="pill-btn">
                    Start reading ↗
                  </Link>
                  <Link href="/books" className="pill-btn-light">
                    Browse library
                  </Link>
                </div>
              </article>

              <article className="surface animate-enter-up rounded-2xl p-3 [animation-delay:120ms]">
                <img
                  src={featuredBook?.image || '/images/hero-books.jpg'}
                  alt={featuredBook?.title || 'Featured book'}
                  className="h-52 w-full rounded-xl object-cover"
                />
              </article>
            </div>

            <section className="mt-9 animate-enter-up [animation-delay:180ms]">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-[var(--font-heading)] text-3xl">Popular Now</h2>
                <Link href="/books" className="text-sm text-[var(--accent)]">View all</Link>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {popularBooks.map((book) => (
                  <Link key={book.id} href={`/books/${book.id}`} className="group rounded-xl">
                    <img
                      src={book.image || '/images/placeholder-book.jpg'}
                      alt={book.title}
                      className="h-40 w-full rounded-xl object-cover shadow-sm transition group-hover:scale-[1.02]"
                    />
                    <p className="mt-2 line-clamp-2 text-sm font-semibold">{book.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{book.author}</p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="surface mt-8 animate-enter-up rounded-2xl p-4 [animation-delay:240ms]">
              <div className="flex items-center justify-between">
                <h3 className="font-[var(--font-heading)] text-2xl">New Series Collection</h3>
                <span className="text-sm text-[var(--text-muted)]">2 vol</span>
              </div>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                A curated multi-volume series for readers who enjoy immersive fantasy worlds.
              </p>
            </section>
          </section>

          <aside className="border-t border-[var(--line)] bg-[#fcfaf5] p-5 md:border-l md:border-t-0 md:p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-[var(--surface-muted)]" />
                <p className="text-sm font-semibold">{readerName}</p>
              </div>
              <span className="text-lg">◌</span>
            </div>

            <section className="mt-8">
              <h3 className="font-[var(--font-heading)] text-4xl leading-tight">
                {featuredBook?.title || 'The Chambers of Secrets'}
              </h3>
              <p className="mt-3 text-sm font-semibold text-[#b75e5e]">154 / 300 pages</p>
              <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">
                {featuredBook?.description || 'A mysterious journey through hidden rooms, old myths, and magical conflicts.'}
              </p>
              <p className="mt-4 text-right text-sm text-[var(--text-muted)]">- {featuredBook?.author || 'J.K. Rowlings'}</p>
            </section>

            <section className="mt-8">
              <h4 className="font-[var(--font-heading)] text-3xl">Schedule Reading</h4>
              <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                {WEEK.map((item) => (
                  <div key={item.day} className="space-y-2">
                    <p className="text-[11px] text-[var(--text-muted)]">{item.day}</p>
                    <p className={`mx-auto w-8 rounded-full py-1 text-sm ${item.active ? 'bg-[var(--surface-muted)] font-semibold' : ''}`}>{item.date}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h4 className="font-[var(--font-heading)] text-3xl">Reader Friends</h4>
              <div className="mt-4 space-y-5">
                <article className="rounded-xl border border-[var(--line)] bg-white p-3">
                  <p className="font-semibold">Roberto Jordan</p>
                  <p className="mt-1 text-sm italic text-[var(--text-muted)]">
                    What a delightful and magical chapter it is. It transports readers to the wizarding world.
                  </p>
                </article>
                <article className="rounded-xl border border-[var(--line)] bg-white p-3">
                  <p className="font-semibold">Anna Henry</p>
                  <p className="mt-1 text-sm italic text-[var(--text-muted)]">
                    I finished reading the chapter last night and loved the pacing.
                  </p>
                </article>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  )
}
