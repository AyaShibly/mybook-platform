'use client'

import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

export default function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onEsc)
    return () => window.removeEventListener('keydown', onEsc)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-[color:rgba(15,22,29,0.5)] p-4" onClick={onClose}>
      <section className="surface w-full max-w-lg rounded-2xl p-5" onClick={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3">
          {title ? <h2 className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">{title}</h2> : <span />}
          <button type="button" className="btn-secondary px-3 py-1" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}
