interface EmptyStateProps {
  title: string
  description?: string
  className?: string
}

export default function EmptyState({ title, description, className = '' }: EmptyStateProps) {
  return (
    <div className={`surface rounded-2xl border-dashed p-10 text-center ${className}`.trim()}>
      <p className="font-[var(--font-heading)] text-2xl font-semibold">{title}</p>
      {description ? <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-muted)]">{description}</p> : null}
    </div>
  )
}
