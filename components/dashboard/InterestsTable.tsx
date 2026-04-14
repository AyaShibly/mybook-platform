import EmptyState from '@/components/ui/EmptyState'

interface InterestRow {
  id: string
  name: string
  email: string
  message?: string | null
  book?: { title: string }
}

export default function InterestsTable({ interests }: { interests: InterestRow[] }) {
  if (!interests.length) {
    return <EmptyState title="No Interests Yet" description="Book interest submissions will appear here." />
  }

  return (
    <div className="space-y-3">
      {interests.map((i) => (
        <article key={i.id} className="surface rounded-2xl p-4">
          <p className="font-medium text-[var(--accent)]">
            {i.name} • {i.email}
          </p>
          <p className="text-sm text-[var(--text-muted)]">Book: {i.book?.title || 'N/A'}</p>
          {i.message ? <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{i.message}</p> : null}
        </article>
      ))}
    </div>
  )
}
