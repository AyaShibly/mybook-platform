import Link from 'next/link'
import type { News } from '@/types/news'

export default function NewsCard({ news }: { news: News }) {
  return (
    <article className="surface rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <img src={news.image || '/images/placeholder-book.jpg'} alt={news.title} className="h-52 w-full rounded-xl object-cover" />
      <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-semibold leading-tight text-[var(--accent)]">{news.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-[var(--text-muted)]">{news.content}</p>
      <Link href={`/news/${news.id}`} className="btn-primary mt-4 inline-block bg-[linear-gradient(135deg,var(--brand),var(--brand-strong))]">
        Read News
      </Link>
    </article>
  )
}
