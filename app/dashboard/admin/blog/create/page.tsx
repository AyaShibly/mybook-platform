import DashboardHeader from '@/components/layout/DashboardHeader'
import BlogForm from '@/components/blog/BlogForm'

export default function CreateBlogPage() {
  return (
    <main className="space-y-4">
      <DashboardHeader title="Create Blog" subtitle="Publish a new blog article with title, excerpt, content, and image." />
      <BlogForm submitLabel="Create Blog" />
    </main>
  )
}
