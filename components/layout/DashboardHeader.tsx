interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  return (
    <header className="surface rounded-2xl p-5 md:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">Dashboard</p>
      <h1 className="mt-1 font-[var(--font-heading)] text-3xl font-semibold text-[var(--accent)] md:text-4xl">{title}</h1>
      {subtitle ? <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--text-muted)]">{subtitle}</p> : null}
    </header>
  )
}
