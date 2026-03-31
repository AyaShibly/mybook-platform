export default function StatsCards({ stats }: { stats: Record<string, number> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Object.entries(stats).map(([key, value]) => (
        <article key={key} className="surface rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">{key.replaceAll('_', ' ')}</p>
          <p className="mt-2 font-[var(--font-heading)] text-4xl font-semibold text-[var(--accent)]">{value}</p>
        </article>
      ))}
    </div>
  )
}
