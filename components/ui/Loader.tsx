interface LoaderProps {
  label?: string
  className?: string
}

export default function Loader({ label = 'Loading...', className = '' }: LoaderProps) {
  return (
    <div className={`surface rounded-2xl p-8 text-center ${className}`.trim()}>
      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[var(--line)] border-t-[var(--accent)]" />
      <p className="mt-3 text-sm text-[var(--text-muted)]">{label}</p>
    </div>
  )
}
