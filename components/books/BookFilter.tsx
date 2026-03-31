interface BookFilterProps {
  value: string
  options: string[]
  onChange: (value: string) => void
}

export default function BookFilter({ value, options, onChange }: BookFilterProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--accent)]"
    >
      <option value="">All categories</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
