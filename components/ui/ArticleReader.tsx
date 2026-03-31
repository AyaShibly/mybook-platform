'use client'

import { useEffect, useMemo, useState } from 'react'

interface ArticleReaderProps {
  content: string
}

interface ReaderPreferences {
  fontSize: number
  relaxedLineHeight: boolean
  darkMode: boolean
}

const STORAGE_KEY = 'book_platform_reader_preferences'
const DEFAULT_PREFERENCES: ReaderPreferences = {
  fontSize: 18,
  relaxedLineHeight: true,
  darkMode: false,
}
const MIN_FONT_SIZE = 14
const MAX_FONT_SIZE = 24

export default function ArticleReader({ content }: ArticleReaderProps) {
  const [preferences, setPreferences] = useState<ReaderPreferences>(DEFAULT_PREFERENCES)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return

      const parsed = JSON.parse(raw) as Partial<ReaderPreferences>
      setPreferences({
        fontSize:
          typeof parsed.fontSize === 'number'
            ? Math.min(MAX_FONT_SIZE, Math.max(MIN_FONT_SIZE, parsed.fontSize))
            : DEFAULT_PREFERENCES.fontSize,
        relaxedLineHeight:
          typeof parsed.relaxedLineHeight === 'boolean'
            ? parsed.relaxedLineHeight
            : DEFAULT_PREFERENCES.relaxedLineHeight,
        darkMode: typeof parsed.darkMode === 'boolean' ? parsed.darkMode : DEFAULT_PREFERENCES.darkMode,
      })
    } catch {
      setPreferences(DEFAULT_PREFERENCES)
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  }, [loaded, preferences])

  const articleStyle = useMemo(
    () => ({
      fontSize: `${preferences.fontSize}px`,
      lineHeight: preferences.relaxedLineHeight ? 1.95 : 1.75,
    }),
    [preferences.fontSize, preferences.relaxedLineHeight],
  )

  function increaseFontSize() {
    setPreferences((prev) => ({ ...prev, fontSize: Math.min(MAX_FONT_SIZE, prev.fontSize + 1) }))
  }

  function decreaseFontSize() {
    setPreferences((prev) => ({ ...prev, fontSize: Math.max(MIN_FONT_SIZE, prev.fontSize - 1) }))
  }

  function resetPreferences() {
    setPreferences(DEFAULT_PREFERENCES)
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">Reading Options</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={increaseFontSize}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--surface-muted)]"
            aria-label="Increase article font size"
          >
            A+
          </button>
          <button
            type="button"
            onClick={decreaseFontSize}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--surface-muted)]"
            aria-label="Decrease article font size"
          >
            A-
          </button>
          <button
            type="button"
            onClick={resetPreferences}
            className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--surface-muted)]"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={() => setPreferences((prev) => ({ ...prev, relaxedLineHeight: !prev.relaxedLineHeight }))}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
              preferences.relaxedLineHeight
                ? 'border-[var(--accent)] bg-[var(--surface-muted)] text-[var(--accent)]'
                : 'border-[var(--line)] bg-[var(--surface)]'
            }`}
          >
            Line Height
          </button>

          <button
            type="button"
            onClick={() => setPreferences((prev) => ({ ...prev, darkMode: !prev.darkMode }))}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${
              preferences.darkMode
                ? 'border-[#1f2937] bg-[#1f2937] text-white'
                : 'border-[var(--line)] bg-[var(--surface)]'
            }`}
          >
            Dark Reading
          </button>
        </div>
      </div>

      <div
        className={`reader-content select-text rounded-2xl border p-5 md:p-6 ${
          preferences.darkMode
            ? 'reader-dark border-slate-700 bg-slate-900 text-slate-100'
            : 'border-[var(--line)] bg-[var(--surface)] text-[var(--text-muted)]'
        }`}
        style={articleStyle}
      >
        <p className="whitespace-pre-line">{content}</p>
      </div>
    </section>
  )
}
