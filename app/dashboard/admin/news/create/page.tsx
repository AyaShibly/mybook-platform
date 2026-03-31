import DashboardHeader from '@/components/layout/DashboardHeader'
import NewsForm from '@/components/news/NewsForm'

export default function CreateNewsPage() {
  return (
    <main className="space-y-4">
      <DashboardHeader title="Create News" subtitle="Add a news item with title, content, and image URL." />
      <NewsForm submitLabel="Create News" />
    </main>
  )
}
