interface BookSearchProps {
  value: string
  onChange: (value: string) => void
}

export default function BookSearch({ value, onChange }: BookSearchProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5">
      <span className="text-[var(--text-muted)]">⌕</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, author, or description"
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
