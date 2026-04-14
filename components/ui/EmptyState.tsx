interface EmptyStateProps {
  title: string
  description?: string
  className?: string
}

export default function EmptyState({ title, description, className = '' }: EmptyStateProps) {
  return (
    <div className={`surface-muted rounded-2xl border-dashed p-10 text-center ${className}`.trim()}>
      <p className="font-[var(--font-heading)] text-2xl font-semibold text-[var(--accent)]">{title}</p>
      {description ? <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">{description}</p> : null}
    </div>
  )
}
