import Link from 'next/link'
import type { Blog } from '@/types/blog'
import ArticleReader from '@/components/ui/ArticleReader'

export default function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <article className="surface space-y-5 rounded-3xl p-6 md:p-8">
      <Link href="/blog" className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] hover:bg-[var(--surface-muted)]">
        Back to Blog
      </Link>
      <img src={blog.image || '/images/placeholder-book.jpg'} alt={blog.title} className="h-80 w-full rounded-2xl object-cover" />
      <h1 className="font-[var(--font-heading)] text-4xl font-semibold">{blog.title}</h1>
      <ArticleReader content={blog.content} />
    </article>
  )
}
