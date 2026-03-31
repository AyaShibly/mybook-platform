export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function safeNumber(value: string | null, fallback: number): number {
  if (!value) return fallback
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export function sanitizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

export function isValidObjectId(value: string): boolean {
  return /^[a-fA-F0-9]{24}$/.test(value)
}
