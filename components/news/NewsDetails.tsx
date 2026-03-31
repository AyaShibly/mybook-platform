import Link from 'next/link'
import type { News } from '@/types/news'
import ArticleReader from '@/components/ui/ArticleReader'

export default function NewsDetails({ news }: { news: News }) {
  return (
    <article className="surface space-y-5 rounded-3xl p-6 md:p-8">
      <Link href="/news" className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] hover:bg-[var(--surface-muted)]">
        Back to News
      </Link>
      <img src={news.image || '/images/placeholder-book.jpg'} alt={news.title} className="h-80 w-full rounded-2xl object-cover" />
      <h1 className="font-[var(--font-heading)] text-4xl font-semibold">{news.title}</h1>
      <ArticleReader content={news.content} />
    </article>
  )
}
