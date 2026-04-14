interface LoaderProps {
  label?: string
  className?: string
}

export default function Loader({ label = 'Loading...', className = '' }: LoaderProps) {
  return (
    <div className={`surface rounded-2xl p-10 text-center ${className}`.trim()}>
      <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-[var(--line)] border-t-[var(--accent)]" />
      <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">{label}</p>
    </div>
  )
}
