import EmptyState from '@/components/ui/EmptyState'

interface MessageRow {
  id: string
  name: string
  email: string
  subject: string
  message: string
}

export default function MessagesTable({ messages }: { messages: MessageRow[] }) {
  if (!messages.length) {
    return <EmptyState title="No Messages Yet" description="Contact submissions will appear here." />
  }

  return (
    <div className="space-y-3">
      {messages.map((m) => (
        <article key={m.id} className="surface rounded-2xl p-4">
          <p className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">{m.subject}</p>
          <p className="text-sm text-[var(--text-muted)]">
            {m.name} • {m.email}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{m.message}</p>
        </article>
      ))}
    </div>
  )
}
