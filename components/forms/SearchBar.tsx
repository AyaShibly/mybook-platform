'use client'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = 'Search...' }: SearchBarProps) {
  return (
    <div className="surface flex items-center gap-2 rounded-xl px-3 py-2">
      <span className="text-[var(--text-muted)]">⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-[#9a9186]"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          className="rounded-full border border-[var(--line)] px-2 py-0.5 text-xs text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
        >
          Clear
        </button>
      ) : null}
    </div>
  )
}
