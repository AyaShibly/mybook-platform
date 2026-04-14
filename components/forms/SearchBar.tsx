'use client'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export default function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="surface flex items-center gap-2 rounded-2xl px-3 py-2.5">
      <span className="text-[var(--text-muted)]"><SearchIcon /></span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
      />
      {value ? (
        <button type="button" onClick={() => onChange('')} className="btn-secondary px-3 py-1 text-xs">
          Clear
        </button>
      ) : null}
    </div>
  )
}
