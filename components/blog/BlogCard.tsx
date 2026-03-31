import Link from 'next/link'
import type { Blog } from '@/types/blog'

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="surface rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <img src={blog.image || '/images/placeholder-book.jpg'} alt={blog.title} className="h-52 w-full rounded-xl object-cover" />
      <h3 className="mt-3 font-[var(--font-heading)] text-2xl font-semibold leading-tight">{blog.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm text-[var(--text-muted)]">{blog.excerpt}</p>
      <Link href={`/blog/${blog.slug}`} className="mt-4 inline-block rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173246]">
        Read More
      </Link>
    </article>
  )
}
