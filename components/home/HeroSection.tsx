'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useAuthUser } from '@/hooks/useAuth'

export default function HeroSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const { data: user } = useAuthUser()

  const transformStyle = useMemo(
    () => ({ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }),
    [tilt],
  )

  return (
    <section className="surface overflow-hidden rounded-3xl">
      <div className="grid gap-8 p-6 md:grid-cols-[1.25fr_0.75fr] md:p-10">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Editorial Book Platform</p>
          <h1 className="max-w-3xl font-[var(--font-heading)] text-4xl leading-tight md:text-5xl">
            Discover books with clarity, context, and confidence.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-[var(--text-muted)]">
            Book Platform helps readers explore titles, follow insights, and track publishing news in one structured reading experience.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/books" className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173246]">
              Explore Books
            </Link>
            {!user ? (
              <Link href="/register" className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]">
                Create Account
              </Link>
            ) : null}
          </div>
        </div>

        <aside className="grid gap-3">
          <article
            className="group rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4 transition"
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              const x = ((event.clientY - rect.top) / rect.height - 0.5) * -8
              const y = ((event.clientX - rect.left) / rect.width - 0.5) * 8
              setTilt({ x, y })
            }}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="overflow-hidden rounded-xl border border-[var(--line)]">
              <img
                src="/images/hero-books.svg"
                alt="Open book visual"
                style={transformStyle}
                className="h-44 w-full origin-center object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Interactive Preview</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Move your cursor over the image to interact with the featured reading scene.
            </p>
          </article>
          <article className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Member Benefits</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Members can comment, rate books, submit interests, and access protected content pages.</p>
          </article>
        </aside>
      </div>
    </section>
  )
}
