interface BookFilterProps {
  value: string
  options: string[]
  onChange: (value: string) => void
}

export default function BookFilter({ value, options, onChange }: BookFilterProps) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value)} className="form-select rounded-2xl">
      <option value="">All categories</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
