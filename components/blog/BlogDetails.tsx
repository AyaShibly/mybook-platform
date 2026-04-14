import Link from 'next/link'
import type { Blog } from '@/types/blog'
import ArticleReader from '@/components/ui/ArticleReader'

export default function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <article className="surface space-y-5 rounded-3xl p-6 md:p-8">
      <Link href="/blog" className="btn-secondary inline-flex text-xs uppercase tracking-[0.08em]">
        Back to Blog
      </Link>
      <img src={blog.image || '/images/placeholder-book.jpg'} alt={blog.title} className="h-80 w-full rounded-2xl object-cover" />
      <h1 className="font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)]">{blog.title}</h1>
      <ArticleReader content={blog.content} />
    </article>
  )
}
