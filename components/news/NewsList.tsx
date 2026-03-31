import NewsCard from '@/components/news/NewsCard'
import EmptyState from '@/components/ui/EmptyState'
import type { News } from '@/types/news'

export default function NewsList({ items }: { items: News[] }) {
  if (items.length === 0) {
    return <EmptyState title="No News Found" description="Try another search term to find recent updates." />
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((news) => (
        <NewsCard key={news.id} news={news} />
      ))}
    </div>
  )
}
