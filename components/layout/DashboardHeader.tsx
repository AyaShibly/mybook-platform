interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  return (
    <header className="surface rounded-2xl p-5">
      <h1 className="font-[var(--font-heading)] text-3xl font-semibold text-[var(--accent)]">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p> : null}
    </header>
  )
}
