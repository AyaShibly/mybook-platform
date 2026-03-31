import BlogCard from '@/components/blog/BlogCard'
import EmptyState from '@/components/ui/EmptyState'
import type { Blog } from '@/types/blog'

export default function BlogList({ blogs }: { blogs: Blog[] }) {
  if (blogs.length === 0) {
    return <EmptyState title="No Blog Posts Found" description="Try another keyword to discover more articles." />
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  )
}
